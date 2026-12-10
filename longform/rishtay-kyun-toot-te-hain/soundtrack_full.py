"""The whole soundtrack: voice (Asad's takes, split only at the cadence marks), score and every page's sound cues.

Usage: python3 -I soundtrack_full.py   -> work/full_voice.wav, work/full_music.wav, work/full_sfx.wav, work/full_mix.wav
Voice: assets/audio/TNN.* (the take as downloaded, untouched) cut at the word ends listed in work/plan.json and laid on
the page timeline (page starts = the rendered lengths when renders exist, else plan durations). Missing takes -> guide.
Score: score.py, one section per voice tag, a new key per chapter; silent from each "music_out" cue (the red line, the
silence) to the next reset's "phrase"; a 0.5 s breath under the T01 "خاموشی"; the end chord on the last line.
Mix: ../../tools/mix.py (voice -16 LUFS, score ducked "deep", -14 LUFS, TP -1.5) + 4x oversampled limiter.
"""
import glob, json, os, subprocess, sys
import numpy as np
from playwright.sync_api import sync_playwright
from scipy.io import wavfile
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import sfxlib_rk
SR = 48000
plan = json.load(open("work/plan.json")); pages = [f"c{k}" for k in range(7)]
off, t = {}, 0.0
for p in pages:
    r = f"renders/{p}.mp4"
    d = plan[p]["dur"]
    if os.path.exists(r):
        n = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", r], capture_output=True, text=True).stdout.strip()); d = n / 30
    off[p] = t; t += d
TOTAL = t; N = int((TOTAL + 1) * SR)
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
EV, MO = [], []
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=exe, args=["--allow-file-access-from-files"])
    for p in pages:
        pg = b.new_page(viewport={"width": 1920, "height": 1080}); pg.goto("file://" + os.path.abspath(f"{p}.html"), wait_until="load"); pg.wait_for_timeout(1200)
        EV += [dict(e, t=e["t"] + off[p], page=p) for e in pg.evaluate("window.__SFX || []")]
        MO += [dict(m, t=m["t"] + off[p], page=p) for m in pg.evaluate("window.MOODS || []")]
        pg.close()
    b.close()
# 1. voice
voice = np.zeros(N, dtype=np.float32); have = missing = 0
for p in pages:
    for blk in plan[p]["blocks"]:
        f = sorted(glob.glob(f"assets/audio/{blk['block']}.*"))
        if not f or blk["src"] != "take":
            missing += 1; continue
        a = sfxlib_rk.decode(f[0], SR, mono=True); have += 1
        for va, vb, pt in blk["segments"]:
            seg = a[int(va * SR): int(vb * SR)]; i = int((pt + off[p]) * SR); voice[i:i + len(seg)] += seg[: N - i]
wavfile.write("work/full_voice.wav", SR, voice)
print(f"voice: {have} takes placed, {missing} missing")
# 2. score
TAG = {"softly": ("MIN", 0), "warmly": ("MAJ", 1), "serious": ("MIN", 2), "calm": ("MAJ", 1), "curious": ("MIN", 1), "slowly": ("MIN", 0),
       "thoughtful": ("MIN", 1), "amused": ("MAJ", 2), "gently": ("MAJ", 0), "sighs": ("MIN", 0)}
KEY = {"c0": 0, "c1": 2, "c2": -3, "c3": 0, "c4": 5, "c5": -2, "c6": 0}
END = TOTAL - 1.6
cuts = sorted([(0.0 if i == 0 else m["t"] + 0.15, m["tag"], m["page"]) for i, m in enumerate(MO)])
sec = [[round(c[0], 2), round(min(cuts[i + 1][0] if i + 1 < len(cuts) else END, END), 2), *TAG.get(c[1], ("MIN", 1)), KEY[c[2]]] for i, c in enumerate(cuts)]
sil = []
outs = sorted(e["t"] for e in EV if e["type"] == "music_out"); backs = sorted(e["t"] for e in EV if e["type"] in ("phrase",))
for o in outs:
    nxt = [x for x in backs if x > o + 0.5]
    sil.append([round(o, 2), round(nxt[0] if nxt else END, 2)])
for e in EV:
    if e["type"] == "breath": sil.append([round(e["t"] - 0.05, 2), round(e["t"] + 0.5, 2)])
plan_s = {"bpm": 70, "transpose": 1, "xfade": 1.4, "sections": sec, "silence": sil, "hits": [], "risers": [], "end": END, "end_tr": 0}
json.dump(plan_s, open("work/full_score_plan.json", "w"), indent=1)
subprocess.run(["python3", "score.py", "work/full_score_plan.json", "work/full_music.wav", str(TOTAL)], check=True)
print("score sections", len(sec), "silences", sil)
# 3. SFX
L, used = sfxlib_rk.render(EV, TOTAL, SR)
wavfile.write("work/full_sfx.wav", SR, (L / (np.max(np.abs(L)) + 1e-9) * 0.9).astype(np.float32)); print("sfx", sum(used.values()), used)
# 4. mix
MG, SG = os.environ.get("RK_MG", "0.62"), os.environ.get("RK_SG", "0.32")
if have and not missing:
    subprocess.run(["python3", "../../tools/mix.py", "work/full_voice.wav", "work/full_music.wav", "work/full_sfx.wav", "work/full_mix0.wav", str(round(TOTAL, 3)), MG, SG, "deep"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "work/full_mix0.wav", "-af", "aresample=192000,alimiter=limit=0.75:attack=0.5:release=40:level=false,aresample=48000", "-c:a", "pcm_s24le", "work/full_mix.wav"], check=True)
    print("wrote work/full_mix.wav (final)")
else:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "work/full_music.wav", "-i", "work/full_sfx.wav", "-filter_complex",
                    f"[0:a]volume={MG}[m];[1:a]volume={SG}[s];[m][s]amix=inputs=2:normalize=0,atrim=0:{TOTAL},loudnorm=I=-24:TP=-3:LRA=11", "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", "work/full_mix.wav"], check=True)
    print("wrote work/full_mix.wav (GUIDE: score + SFX only, the voice is missing)")
