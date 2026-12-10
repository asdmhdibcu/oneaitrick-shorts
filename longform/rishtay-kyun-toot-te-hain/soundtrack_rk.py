"""Soundtrack for a page: voice (when its take is in hand), score and the scene's sound cues.

Usage: python3 -I soundtrack_rk.py PAGE   (PAGE = mt for the motion test)
1. voice: assets/audio/T01.* (Asad's downloaded take, untouched) split at the digest-pause word ends recorded by
   prep (work/mt_timing.json) and laid on the page timeline, so each pause is real silence  -> work/PAGE_voice.wav
   With no take yet, the voice slot stays empty and the mix is a guide only (no loudness claims).
2. score: score.py, one section per voice tag (minor/major and energy by mood), a 0.5 s music breath under "خاموشی",
   the end chord on the last hold -> work/PAGE_music.wav
3. SFX: the page's cues (window.__SFX) mapped to the CC0 library (.claude/skills/sound-effects/sfx) and a few
   synthesised sounds -> work/PAGE_sfx.wav
4. mix: with the voice, ../../tools/mix.py (voice -16 LUFS, score ducked "deep", final -14 LUFS, TP -1.5) and a 4x
   oversampled limiter -> work/PAGE_mix.wav. Without it: score + SFX at bed level (-24 LUFS) -> work/PAGE_mix.wav
"""
import glob
import json
import os
import subprocess
import sys

import numpy as np
from playwright.sync_api import sync_playwright
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

PAGE = sys.argv[1]
SR = 48000
LIB = "../../.claude/skills/sound-effects/sfx/"
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.goto("file://" + os.path.abspath(f"{PAGE}.html"), wait_until="load"); pg.wait_for_timeout(1500)
    SFXL = pg.evaluate("window.__SFX || []"); DUR = pg.evaluate("window.__timelines.main.duration()")
    MOODS = pg.evaluate("window.MOODS || []"); WORDS = pg.evaluate("window.WORDS || []")
    b.close()
N = int((DUR + 1) * SR)


def decode(path, mono=False):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1" if mono else "2", "-ar", str(SR), "-"], capture_output=True, check=True)
    a = np.frombuffer(r.stdout, dtype=np.float32)
    return a if mono else a.reshape(-1, 2)


def wtime(word, k=1, edge="s"):
    c = 0
    for w in WORDS:
        if w["text"].strip("۔،.…") == word:
            c += 1
            if c == k:
                return w["start"] if edge == "s" else w["end"]
    raise SystemExit("missing " + word)


# ---------- 1. voice ----------
take = sorted(glob.glob("assets/audio/T01.*")) if PAGE == "mt" else []
voice = np.zeros(N, dtype=np.float32)
if take:
    tm = json.load(open(f"work/{PAGE}_timing.json"))
    a = decode(take[0], mono=True)
    cuts = [0.0] + [s["after_voice"] + 0.04 for s in tm["splits"]] + [len(a) / SR]
    off = tm["lead"]
    for i in range(len(cuts) - 1):
        seg = a[int(cuts[i] * SR): int(cuts[i + 1] * SR)]
        j = int((cuts[i] + off) * SR); voice[j:j + len(seg)] += seg[: N - j]
        if i < len(tm["splits"]):
            off += tm["splits"][i]["pause"]
    print("voice:", take[0], "split at", [round(c, 2) for c in cuts[1:-1]])
else:
    print("voice: none yet (assets/audio/T01.* missing) -> guide mix")
wavfile.write(f"work/{PAGE}_voice.wav", SR, voice)

# ---------- 2. score ----------
TAG = {"softly": ("MIN", 0), "warmly": ("MAJ", 1), "serious": ("MIN", 2), "calm": ("MAJ", 1), "curious": ("MIN", 1), "slowly": ("MIN", 0),
       "thoughtful": ("MIN", 1), "amused": ("MAJ", 2), "gently": ("MAJ", 0), "sighs": ("MIN", 0), "hopeful": ("MAJ", 1), "warm": ("MAJ", 1)}
END = DUR - 1.4
cuts = [(0.0 if i == 0 else m["t"] + 0.15, m["tag"]) for i, m in enumerate(MOODS)]
sec = []
for i, (t, tag) in enumerate(cuts):
    t1 = cuts[i + 1][0] if i + 1 < len(cuts) else END
    mm, en = TAG.get(tag, ("MIN", 1))
    sec.append([round(t, 2), round(min(t1, END), 2), mm, en, 0])
breath = [wtime("خاموشی") - 0.05, wtime("خاموشی") + 0.5]
plan = {"bpm": 70, "transpose": 1, "xfade": 1.2, "sections": sec, "silence": [breath], "hits": [], "risers": [], "end": END, "end_tr": 0}
json.dump(plan, open(f"work/{PAGE}_score_plan.json", "w"), indent=1)
subprocess.run(["python3", "score.py", f"work/{PAGE}_score_plan.json", f"work/{PAGE}_music.wav", str(DUR)], check=True)
print("score", sec, "breath", [round(x, 2) for x in breath])

# ---------- 3. SFX ----------
L = np.zeros((N, 2), dtype=np.float32)
cache = {}


def sample(rel):
    if rel not in cache:
        a = decode(LIB + rel); a = a / (np.max(np.abs(a)) + 1e-9); cache[rel] = a.astype(np.float32)
    return cache[rel]


def put(sig, t, g, pan=0.0):
    if sig.ndim == 1:
        sig = np.stack([sig * np.sqrt(0.5 * (1 - pan)), sig * np.sqrt(0.5 * (1 + pan))], 1)
    i = int(max(t, 0) * SR)
    if i >= N:
        return
    s = sig[: N - i] * g; k = min(96, len(s)); s = s.copy(); s[:k] *= np.linspace(0, 1, k)[:, None]
    L[i:i + len(s)] += s


def tt(d):
    return np.arange(int(d * SR)) / SR


rng = np.random.default_rng(71)


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)


def porcelain():
    # a thin porcelain crack: a bright click, a short glassy ring and a dry tick
    s = np.zeros(int(0.7 * SR))
    for f, d, a in ((3150, 0.09, 0.5), (4720, 0.05, 0.35), (6900, 0.03, 0.25)):
        s[: int(0.5 * SR)] += np.sin(2 * np.pi * f * tt(0.5)) * np.exp(-tt(0.5) / d) * a
    s[: int(0.012 * SR)] += bp(rng.standard_normal(int(0.012 * SR)), 2000, 9000) * 0.9
    return s


def paper():
    d = 0.55; n = bp(rng.standard_normal(int(d * SR)), 600, 6000)
    return n * np.sin(np.pi * tt(d) / d) ** 1.5 * 0.6


def marker():
    d = 0.8; n = bp(rng.standard_normal(int(d * SR)), 2500, 9000) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * tt(d)))
    return n * np.minimum(1, tt(d) / 0.05) * np.minimum(1, (d - tt(d)) / 0.1) * 0.25


def ticks(d):
    out = np.zeros(int((d + 0.1) * SR)); tk = sample("tick/fs528561.ogg")[:, 0][: int(0.05 * SR)]
    # odometer: ticks slow down as the counter eases out (expo)
    ts = [d * (1 - (1 - x) ** 0.35) for x in np.linspace(0, 1, max(4, int(d * 18)))]
    for x in ts:
        i = int(x * SR); out[i:i + len(tk)] += tk[: len(out) - i] * 0.5
    return out


syn = {"sub": lambda: np.sin(2 * np.pi * (50 - 12 * tt(1.6)) * tt(1.6)) * np.exp(-tt(1.6) / 0.5),
       "crack": porcelain, "paper": paper, "marker": marker,
       "buzz": lambda: np.concatenate([np.sin(2 * np.pi * 168 * tt(0.28)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 24 * tt(0.28)))) * 0.35, np.zeros(int(0.1 * SR)),
                                       np.sin(2 * np.pi * 168 * tt(0.28)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 24 * tt(0.28)))) * 0.35]),
       "turn": lambda: bp(rng.standard_normal(int(0.9 * SR)), 200, 2500) * np.sin(np.pi * tt(0.9) / 0.9) ** 2 * 0.3}
FILE = {"swipe": ("transition/fs-702773-swipe-wav.ogg", 0.6), "pop": ("pop/fs-824189-pop-in-sfx.ogg", 0.7), "tick": ("kit/tick.ogg", 0.7),
        "impact": ("impact/kenney-impact-impactsoft-heavy-000.ogg", 0.9), "card": ("transition/fs-683096-woosh.ogg", 0.45),
        "whoosh": ("whoosh/fs-683101-quick-woosh.ogg", 0.5), "rise": ("riser/fs-685256-riser-sound-effect-short-wav.ogg", 0.5)}
used = {}
for e in SFXL:
    t, g, k = e["t"], e.get("g", 0.3), e["type"]
    if g <= 0:
        continue
    used[k] = used.get(k, 0) + 1
    if k == "room":
        r = sample("ambience/fs-426767-apartment-room-tone-wav.ogg"); d = e.get("d", DUR); reps = int(np.ceil(d * SR / len(r)))
        rr = np.concatenate([r] * reps)[: int(d * SR)].copy(); f = int(1.0 * SR); rr[:f] *= np.linspace(0, 1, f)[:, None]; rr[-f:] *= np.linspace(1, 0, f)[:, None]
        put(rr, t, g * 0.5)
    elif k == "ticks":
        put(ticks(e.get("d", 0.8)), t, g)
    elif k in syn:
        put(syn[k](), t, g)
    elif k in FILE:
        f, m = FILE[k]; put(sample(f), t, g * m)
    else:
        print("unmapped", k)
L = sosfilt(butter(1, 35, btype="high", fs=SR, output="sos"), L, axis=0)
L = np.tanh(L * 1.2) / 1.2
wavfile.write(f"work/{PAGE}_sfx.wav", SR, (L / (np.max(np.abs(L)) + 1e-9) * 0.9).astype(np.float32))
print("sfx", sum(used.values()), "cues", used)

# ---------- 4. mix ----------
MG, SG = os.environ.get("RK_MG", "0.62"), os.environ.get("RK_SG", "0.32")
if take:
    subprocess.run(["python3", "../../tools/mix.py", f"work/{PAGE}_voice.wav", f"work/{PAGE}_music.wav", f"work/{PAGE}_sfx.wav", f"work/{PAGE}_mix0.wav", str(round(DUR, 3)), MG, SG, "deep"], check=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"work/{PAGE}_mix0.wav", "-af", "aresample=192000,alimiter=limit=0.75:attack=0.5:release=40:level=false,aresample=48000",
                    "-c:a", "pcm_s24le", f"work/{PAGE}_mix.wav"], check=True)
else:
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"work/{PAGE}_music.wav", "-i", f"work/{PAGE}_sfx.wav", "-filter_complex",
                    f"[0:a]volume={MG}[m];[1:a]volume={SG}[s];[m][s]amix=inputs=2:normalize=0,atrim=0:{DUR},loudnorm=I=-24:TP=-3:LRA=11",
                    "-ar", "48000", "-ac", "2", "-c:a", "pcm_s24le", f"work/{PAGE}_mix.wav"], check=True)
print("wrote", f"work/{PAGE}_mix.wav", "(final mix)" if take else "(guide: score + SFX only)")
