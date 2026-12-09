"""How to Succeed in Relationships: build the soundtrack from the 7 chapter takes, the score and the scenes' sound cues.

1. voice: each take Asad supplied (assets/audio/chNN.wav, untouched) placed at its chapter start + that chapter's lead
   (0.6 s for the cold open, 3.2 s under every chapter card): the breath room is only at the joins -> work/voice.wav
2. score: score.py with one section per expression tag. A section starts 0.6 s after the voice turns and crossfades over
   2.5 s (the trial's voice flow: no hits on mood changes); a new key per chapter; one silence at the [pause] before
   "it isn't in the original study"; the end chord from the last line -> work/music.wav
3. SFX:   the cues each scene recorded (work/sfx_chNN.json, from dump_sfx.py), mapped to CC0 samples
          (.claude/skills/sound-effects/sfx) and a few synthesised sounds (the sub-bass under frame one)   -> work/sfx.wav
4. mix:   ../../tools/mix.py (voice -16 LUFS, music ducked under it, final -14 LUFS) -> work/mix.wav,
          then a 4x-oversampled limiter -> work/mix_tp.wav (true peak <= -1.5 dBTP after AAC)
Usage: python3 make_soundtrack.py
"""
import json
import os
import re
import subprocess

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
CH = json.load(open("work/chapters.json"))
# use the rendered lengths (whole frames at 30 fps) so the voice stays on the picture after the concat
if all(os.path.exists(f"renders/ch{c['ch']:02d}.mp4") for c in CH):
    t = 0.0
    for c in CH:
        n = int(subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets",
                                "-of", "csv=p=0", f"renders/ch{c['ch']:02d}.mp4"], capture_output=True, text=True).stdout.strip())
        c["start"], c["dur"] = t, n / 30.0; t += n / 30.0
    json.dump(CH, open("work/chapters_rendered.json", "w"), indent=0)
TOTAL = CH[-1]["start"] + CH[-1]["dur"]
N = int((TOTAL + 1) * SR)
LIB = "../../.claude/skills/sound-effects/sfx/"
norm = lambda s: re.sub(r"[^a-z0-9']", "", s.lower())


def decode(path, mono=False):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1" if mono else "2", "-ar", str(SR), "-"],
                       capture_output=True, check=True)
    a = np.frombuffer(r.stdout, dtype=np.float32)
    return a if mono else a.reshape(-1, 2)


def wt(k, phrase, n=1, edge="start"):
    """Global time of the n-th occurrence of a phrase in chapter k (edge "end": the end of its last word)."""
    W = json.load(open(f"words/ch{k:02d}.json")); ws = [norm(w["text"]) for w in W]; ps = [norm(p) for p in phrase.split()]
    c = 0
    for i in range(len(ws) - len(ps) + 1):
        if ws[i:i + len(ps)] == ps:
            c += 1
            if c == n:
                w = W[i + len(ps) - 1]["end"] if edge == "end" else W[i]["start"]
                return round(CH[k]["start"] + CH[k]["lead"] + w, 3)
    raise SystemExit(f"missing {phrase} in ch{k}")


# ---------- 1. voice ----------
voice = np.zeros(N, dtype=np.float32)
for c in CH:
    a = decode(f"assets/audio/ch{c['ch']:02d}.wav", mono=True)
    i = int((c["start"] + c["lead"]) * SR); voice[i:i + len(a)] += a[: N - i]
wavfile.write("work/voice.wav", SR, voice)
print("voice", round(TOTAL, 2), "s")

# ---------- 2. score ----------
TAG = {"warm and curious": ("MAJ", 1), "quietly intrigued": ("MIN", 1), "calm and clear": ("MAJ", 1), "calm and grounded": ("MIN", 1),
       "softly, a little slower": ("MAJ", 0), "quiet and reflective": ("MIN", 0), "a little more serious": ("MIN", 2), "sober but fair": ("MIN", 1),
       "warming a little": ("MAJ", 1), "warm and practical": ("MAJ", 2), "a little rueful": ("MIN", 1), "quietly resolved": ("MIN", 1),
       "calm and steady": ("MAJ", 1), "steadier, more serious": ("MIN", 2), "sober and caring": ("MIN", 1), "gently, warming": ("MAJ", 1),
       "warm and settled": ("MAJ", 1)}
KEY = [0, 2, -3, 0, 5, -2, 0]          # a new key per chapter; the close returns to the cold open's key
XF, AFTER = 2.5, 0.6
END = wt(6, "Most of your")
cuts = []                               # (time, tag, chapter)
for c in CH:
    k = c["ch"]; W = json.load(open(f"words/ch{k:02d}.json")); n = 0
    for tok in re.findall(r"\[[^\]]+\]|\S+", open(f"script/ch{k:02d}.txt").read()):
        if tok.startswith("["):
            tag = tok[1:-1]
            if tag in TAG:
                t = c["start"] if n == 0 else c["start"] + c["lead"] + W[n]["start"] + AFTER
                cuts.append((round(t, 3), tag, k))
            continue
        n += 1
sec = []
for i, (t, tag, k) in enumerate(cuts):
    t1 = cuts[i + 1][0] if i + 1 < len(cuts) else END
    sec.append([round(t, 2), round(min(t1, END), 2), TAG[tag][0], TAG[tag][1], KEY[k]])
pause = [wt(2, "slow climb back", edge="end") + 0.12, wt(2, "it isn't in the original") - 0.06]
plan = {"bpm": 72, "transpose": 3, "xfade": XF, "sections": sec, "silence": [pause], "hits": [], "risers": [], "end": END, "end_tr": KEY[6]}
json.dump(plan, open("work/score_plan.json", "w"), indent=1)
subprocess.run(["python3", "score.py", "work/score_plan.json", "work/music.wav", str(TOTAL)], check=True)
print("score sections", len(sec), "silence", [round(x, 2) for x in pause])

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


def bp(x, lo, hi):
    return sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)


rng = np.random.default_rng(91)
syn = {
    "buzz": lambda: np.concatenate([np.sin(2 * np.pi * 170 * tt(0.32)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 26 * tt(0.32)))) * 0.5, np.zeros(int(0.12 * SR)),
                                    np.sin(2 * np.pi * 170 * tt(0.32)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 26 * tt(0.32)))) * 0.5]),
    "sub": lambda: np.sin(2 * np.pi * (52 - 14 * tt(1.4)) * tt(1.4)) * np.exp(-tt(1.4) / 0.45),
    "swell": lambda: bp(rng.standard_normal(int(1.3 * SR)), 300, 4000) * (tt(1.3) / 1.3) ** 2 * 0.5,
    "merge": lambda: bp(rng.standard_normal(int(0.8 * SR)), 300, 3000) * np.sin(np.pi * tt(0.8) / 0.8) ** 2 * 0.5,
    "zap": lambda: np.sin(2 * np.pi * np.cumsum(1800 * np.exp(-tt(0.25) / 0.07) + 120) / SR) * np.exp(-tt(0.25) / 0.09) * 0.6,
    "boing": lambda: np.sin(2 * np.pi * np.cumsum(330 + 160 * np.sin(2 * np.pi * 9 * tt(0.5)) * np.exp(-tt(0.5) / 0.2)) / SR) * np.exp(-tt(0.5) / 0.18) * 0.6,
    "dread": lambda: (np.sin(2 * np.pi * 55 * tt(2.2)) + 0.5 * np.sin(2 * np.pi * 58.3 * tt(2.2))) * np.sin(np.pi * tt(2.2) / 2.2) * 0.5,
    "clank": lambda: sum(np.sin(2 * np.pi * f * tt(0.6)) * np.exp(-tt(0.6) / d) for f, d in ((420, 0.25), (1130, 0.12), (2380, 0.06))) * 0.35,
}


def clinks(n=3):
    out = np.zeros(int(0.6 * SR))
    for j in range(n):
        f = 2600 + 300 * j; s = (np.sin(2 * np.pi * f * tt(0.3)) + 0.5 * np.sin(2 * np.pi * f * 2.7 * tt(0.3))) * np.exp(-tt(0.3) / 0.06)
        i = int(j * 0.11 * SR); out[i:i + len(s)] += s[: len(out) - i] * 0.4
    return out


def ticks(d):
    out = np.zeros(int((d + 0.1) * SR)); tk = sample("tick/fs528561.ogg")[:, 0][: int(0.05 * SR)]
    for j in range(int(d * 14)):
        i = int(j / 14 * SR); out[i:i + len(tk)] += tk[: len(out) - i] * 0.5
    return out


ROT = {"whoosh": ["whoosh/fs-169867-swoosh.ogg", "whoosh/fs-264777-swoosh.ogg", "whoosh/fs-683101-quick-woosh.ogg", "whoosh/fs393811.ogg", "whoosh/fs810485.ogg"],
       "pop": ["pop/fs-824189-pop-in-sfx.ogg", "pop/fs202230.ogg", "pop/fs323738.ogg", "pop/fs527522.ogg"],
       "blip": ["ui-blip/kenney-digital-pepsound1.ogg", "ui-blip/kenney-digital-pepsound2.ogg", "ui-blip/kenney-ui-rollover1.ogg"]}
cnt = {}


def rot(kind):
    cnt[kind] = cnt.get(kind, -1) + 1; return ROT[kind][cnt[kind] % len(ROT[kind])]


FILE = {"swipe": ("transition/fs-702773-swipe-wav.ogg", 0.7), "hit": ("kit/impact.ogg", 0.8), "thud": ("impact/kenney-impact-impactsoft-heavy-000.ogg", 0.9),
        "stamp": ("impact/kenney-impact-impactpunch-heavy-000.ogg", 0.8), "boom": ("impact/fs-177242-cinematic-impact.ogg", 0.8),
        "pin": ("pop/fs-824189-pop-in-sfx.ogg", 0.6), "card": ("transition/fs-683096-woosh.ogg", 0.45), "tick": ("kit/tick.ogg", 0.7),
        "rise": ("riser/fs-685256-riser-sound-effect-short-wav.ogg", 0.5), "drop": ("pop/fs-447910-plop.ogg", 0.7),
        "rewind": ("riser/fs-174363-rewind.ogg", 0.5), "tangle": ("glitch/kenney-interface-glitch-002.ogg", 0.6),
        "crack": ("impact/kenney-impact-impactpunch-heavy-001.ogg", 0.9)}
used = {}
for c in CH:
    for e in json.load(open(f"work/sfx_ch{c['ch']:02d}.json")):
        t = c["start"] + e["t"]; g = e.get("g", 0.3); k = e["type"]; used[k] = used.get(k, 0) + 1
        if k == "whoosh":
            put(sample(rot("whoosh"))[: int(0.9 * SR)], t - 0.12, g * 0.55)
        elif k == "pop":
            put(sample(rot("pop")), t, g * 0.8)
        elif k == "pops":
            for j in range(3):
                put(sample(rot("pop")), t + j * 0.09, g * 0.7)
        elif k == "blip":
            put(sample(rot("blip")), t, g * 0.6)
        elif k == "type":
            d = e.get("d", 1.0); s = sample("typing/fs-416777-digital-typing-wav.ogg")[: int(d * SR)].copy(); s[-int(0.05 * SR):] *= np.linspace(1, 0, int(0.05 * SR))[:, None]
            put(s, t, g * 0.6)
        elif k == "ticks":
            put(ticks(e.get("d", 1.0)), t, g * 0.9)
        elif k == "coins":
            put(clinks(), t, g * 0.9, 0.2)
        elif k in syn:
            put(syn[k](), t, g * 0.9)
        elif k in FILE:
            f, m = FILE[k]; put(sample(f), t, g * m)
        else:
            print("unmapped", k)
L = sosfilt(butter(1, 40, btype="high", fs=SR, output="sos"), L, axis=0)
L = np.tanh(L * 1.2) / 1.2
wavfile.write("work/sfx.wav", SR, (L / (np.max(np.abs(L)) + 1e-9) * 0.9).astype(np.float32))
print("sfx", sum(used.values()), "cues", used)

# ---------- 4. mix ----------
# v2 levels (LONGFORM-INSTRUCTIONS-V2): score 18-20 dB under speech, flaring in pauses; SFX 12-14 dB under the voice.
# Gains set from measure_levels.py on these stems (see BUILD.md); then a true-peak limiter (4x oversampled) so the
# delivered AAC stays at or below -1.5 dBTP.
MG, SG = os.environ.get("HT_MG", "0.86"), os.environ.get("HT_SG", "0.28")
subprocess.run(["python3", "../../tools/mix.py", "work/voice.wav", "work/music.wav", "work/sfx.wav", "work/mix.wav", str(round(TOTAL, 3)), MG, SG, "deep"], check=True)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", "work/mix.wav", "-af",
                "aresample=192000,alimiter=limit=0.75:attack=0.5:release=40:level=false,aresample=48000", "-c:a", "pcm_s24le", "work/mix_tp.wav"], check=True)
print("wrote work/mix_tp.wav")
