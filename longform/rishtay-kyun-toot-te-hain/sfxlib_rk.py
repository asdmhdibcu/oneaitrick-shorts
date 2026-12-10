"""The sound-cue library for the pages (CC0 samples from .claude/skills/sound-effects/sfx plus synthesised sounds).
render(events, length, SR) -> stereo float32 array. Cues with g 0 are markers for the score (music_out, phrase, breath)."""
import subprocess
import numpy as np
from scipy.signal import butter, sosfilt
LIB = "../../.claude/skills/sound-effects/sfx/"
_cache = {}


def decode(path, SR, mono=False):
    r = subprocess.run(["ffmpeg", "-v", "error", "-i", path, "-f", "f32le", "-ac", "1" if mono else "2", "-ar", str(SR), "-"], capture_output=True, check=True)
    a = np.frombuffer(r.stdout, dtype=np.float32)
    return a if mono else a.reshape(-1, 2)


def render(events, length, SR=48000):
    N = int((length + 1) * SR); L = np.zeros((N, 2), dtype=np.float32); rng = np.random.default_rng(71)
    tt = lambda d: np.arange(int(d * SR)) / SR
    bp = lambda x, lo, hi: sosfilt(butter(2, [lo, hi], btype="band", fs=SR, output="sos"), x)

    def sample(rel):
        if rel not in _cache:
            a = decode(LIB + rel, SR); _cache[rel] = (a / (np.max(np.abs(a)) + 1e-9)).astype(np.float32)
        return _cache[rel]

    def put(sig, t, g, pan=0.0):
        if sig.ndim == 1:
            sig = np.stack([sig * np.sqrt(0.5 * (1 - pan)), sig * np.sqrt(0.5 * (1 + pan))], 1)
        i = int(max(t, 0) * SR)
        if i >= N: return
        s = sig[: N - i] * g; k = min(96, len(s)); s = s.copy(); s[:k] *= np.linspace(0, 1, k)[:, None]; L[i:i + len(s)] += s

    def porcelain():
        s = np.zeros(int(0.7 * SR))
        for f, d, a in ((3150, 0.09, 0.5), (4720, 0.05, 0.35), (6900, 0.03, 0.25)):
            s[: int(0.5 * SR)] += np.sin(2 * np.pi * f * tt(0.5)) * np.exp(-tt(0.5) / d) * a
        s[: int(0.012 * SR)] += bp(rng.standard_normal(int(0.012 * SR)), 2000, 9000) * 0.9
        return s

    def shimmer():
        s = np.zeros(int(1.4 * SR))
        for j, f in enumerate((1568, 2093, 2637, 3136)):
            x = np.sin(2 * np.pi * f * tt(1.2)) * np.exp(-tt(1.2) / 0.5) * 0.25; i = int(j * 0.06 * SR); s[i:i + len(x)] += x
        return s

    def ticks(d, slow=True):
        out = np.zeros(int((d + 0.1) * SR)); tk = sample("tick/fs528561.ogg")[:, 0][: int(0.05 * SR)]
        ts = [d * (1 - (1 - x) ** 0.35) for x in np.linspace(0, 1, max(4, int(d * 18)))] if slow else list(np.arange(0, d, 1.0))
        for x in ts:
            i = int(x * SR); out[i:i + len(tk)] += tk[: len(out) - i] * 0.5
        return out
    syn = {"sub": lambda: np.sin(2 * np.pi * (50 - 12 * tt(1.6)) * tt(1.6)) * np.exp(-tt(1.6) / 0.5),
           "crack": porcelain, "shimmer": shimmer,
           "paper": lambda: bp(rng.standard_normal(int(0.55 * SR)), 600, 6000) * np.sin(np.pi * tt(0.55) / 0.55) ** 1.5 * 0.6,
           "marker": lambda: bp(rng.standard_normal(int(0.8 * SR)), 2500, 9000) * (0.6 + 0.4 * np.sin(2 * np.pi * 7 * tt(0.8))) * np.minimum(1, tt(0.8) / 0.05) * np.minimum(1, (0.8 - tt(0.8)) / 0.1) * 0.25,
           "buzz": lambda: np.concatenate([np.sin(2 * np.pi * 168 * tt(0.28)) * (0.6 + 0.4 * np.sign(np.sin(2 * np.pi * 24 * tt(0.28)))) * 0.35, np.zeros(int(0.1 * SR)), np.sin(2 * np.pi * 168 * tt(0.28)) * 0.3]),
           "turn": lambda: bp(rng.standard_normal(int(0.9 * SR)), 200, 2500) * np.sin(np.pi * tt(0.9) / 0.9) ** 2 * 0.3,
           "swell": lambda: bp(rng.standard_normal(int(1.3 * SR)), 300, 4000) * (tt(1.3) / 1.3) ** 2 * 0.5,
           "boing": lambda: np.sin(2 * np.pi * np.cumsum(330 + 160 * np.sin(2 * np.pi * 9 * tt(0.5)) * np.exp(-tt(0.5) / 0.2)) / SR) * np.exp(-tt(0.5) / 0.18) * 0.6,
           "clank": lambda: sum(np.sin(2 * np.pi * f * tt(0.6)) * np.exp(-tt(0.6) / d) for f, d in ((420, 0.25), (1130, 0.12), (2380, 0.06))) * 0.35,
           "creak": lambda: bp(rng.standard_normal(int(1.2 * SR)), 300, 900) * (0.5 + 0.5 * np.sin(2 * np.pi * 11 * tt(1.2))) * np.sin(np.pi * tt(1.2) / 1.2) * 0.3,
           "weight": lambda: np.sin(2 * np.pi * 90 * tt(0.4)) * np.exp(-tt(0.4) / 0.12) * 0.8}
    FILE = {"swipe": ("transition/fs-702773-swipe-wav.ogg", 0.6), "pop": ("pop/fs-824189-pop-in-sfx.ogg", 0.7), "tick": ("kit/tick.ogg", 0.7),
            "impact": ("impact/kenney-impact-impactsoft-heavy-000.ogg", 0.9), "thud": ("impact/kenney-impact-impactsoft-heavy-001.ogg", 0.9),
            "card": ("transition/fs-683096-woosh.ogg", 0.45), "whoosh": ("whoosh/fs-683101-quick-woosh.ogg", 0.5), "rise": ("riser/fs-685256-riser-sound-effect-short-wav.ogg", 0.5),
            "pin": ("pop/fs-824189-pop-in-sfx.ogg", 0.5), "drop": ("pop/fs-447910-plop.ogg", 0.7), "flick": ("click/kenney-interface-scroll-001.ogg", 0.6) if False else ("transition/kenney-interface-scroll-001.ogg", 0.6),
            "clatter": ("impact/kenney-impact-impactpunch-heavy-000.ogg", 0.5)}
    used = {}
    for e in events:
        t, g, k = e["t"], e.get("g", 0.3), e["type"]
        if g <= 0: continue
        used[k] = used.get(k, 0) + 1
        if k == "room":
            r = sample("ambience/fs-426767-apartment-room-tone-wav.ogg"); d = e.get("d", length); reps = int(np.ceil(d * SR / len(r)))
            rr = np.concatenate([r] * reps)[: int(d * SR)].copy(); f = int(1.0 * SR); rr[:f] *= np.linspace(0, 1, f)[:, None]; rr[-f:] *= np.linspace(1, 0, f)[:, None]; put(rr, t, g * 0.5)
        elif k == "ticks": put(ticks(e.get("d", 0.8)), t, g)
        elif k == "tickloop": put(ticks(e.get("d", 3), slow=False), t, g)
        elif k == "pops":
            for j in range(3): put(sample(FILE["pop"][0]), t + j * 0.12, g * 0.6)
        elif k in syn: put(syn[k](), t, g)
        elif k in FILE: f, m = FILE[k]; put(sample(f), t, g * m)
        else: print("unmapped", k)
    L = sosfilt(butter(1, 35, btype="high", fs=SR, output="sos"), L, axis=0)
    return (np.tanh(L * 1.2) / 1.2).astype(np.float32), used
