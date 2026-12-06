"""Short #21 audio: the ElevenLabs score shaped to the voice's moods, the real sound of the viral call where the
picture shows it, our synth hits (tools/make_sfx.py) and a CC0 pass (the sound-effects skill library), mixed with the
creator's voice at -14 LUFS (tools/mix.py ... deep) -> assets/mix.wav. Writes sfx.json and cc0.json (committed).

The tone changes are heard as well as seen (edl21.py, "mood"): the score is re-cut so each mood gets its own part of
it, and it drops out when Emma's voice falls apart and stays out for her real laugh, comes back thin under the
question, goes soft and low-passed for "her face is real", bright for "Oh, she can see you", thin under the catch, and
warm for the ending.
The viral call's own audio goes into the voice stem, so the score ducks under it like under the narration.
Usage: python3 make_audio21.py
"""
import json
import os
import subprocess

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

import edl21 as K

T = "../../tools/"
LIB = "../../.claude/skills/sound-effects/sfx/"
SR = 48000
DUR = K.DUR
ws, we = K.ws, K.we
os.makedirs("work", exist_ok=True)


def run(cmd):
    print(" ".join(cmd), flush=True)
    subprocess.run(cmd, check=True)


def load(path, ch=2, ss=None, t=None):
    tmp = "work/_tmp.wav"
    cmd = ["ffmpeg", "-v", "error", "-y"] + (["-ss", str(ss)] if ss is not None else []) + ["-i", path] + (["-t", str(t)] if t else []) + \
          ["-ar", str(SR), "-ac", str(ch), tmp]
    subprocess.run(cmd, check=True)
    _, x = wavfile.read(tmp)
    os.remove(tmp)
    x = x.astype(np.float64) / 32768.0
    return x if x.ndim == 2 else x[:, None]


def env(points, n):
    """a gain curve from [(t, value), ...], linear between points"""
    ts = np.arange(n) / SR
    return np.interp(ts, [p[0] for p in points], [p[1] for p in points])


N = int((DUR + 0.2) * SR)

# ---------------------------------------------------------------- the score, re-cut and shaped to the moods
# The ElevenLabs score has its own arc (a quiet build, a full middle, a soft drop at 64-82 s, a lift at 84-88 s).
# It is re-cut so each mood gets the part of the score that fits it, the cuts land on the first word of the new tag,
# on the score's beat (about 96 bpm), under a hit, with a 0.12 s crossfade.
src = load("src/score.mp3")
BEAT = 0.625
on = np.abs(np.diff(src.mean(1)[::480]))                         # a rough onset curve at 100 Hz
PHI = max(np.arange(0, BEAT, 0.01), key=lambda ph: on[(np.arange(ph, len(on) / 100 - 0.1, BEAT) * 100).astype(int)].sum())
ARR = [  # (video t0, video t1, score start s)
    (0.0, K.t_part + 0.08, 0.0),           # [serious, curious, amused]: the quiet build
    (K.t_why, K.t_face, 20.0),             # [curious]: the full middle (from under the question on black)
    (K.t_face, K.t_oh, 64.0),              # [softly]: the soft drop
    (K.t_oh, K.t_catch, 40.0),             # [surprised]: bright
    (K.t_catch, K.t_so3, 48.0),            # [serious / threat]: thinned below
    (K.t_so3, K.t_word, 76.0),             # [warmly]: the rise begins
    (K.t_word, DUR + 0.2, 79.6),           # [playful -> end]: the lift peaks under the end card, then falls into frame one
]
m = np.zeros((N, 2))
XF = int(0.12 * SR)
prev_end_src = None
for i, (t0, t1, s0) in enumerate(ARR):
    if prev_end_src is not None:                                  # keep the beat: match the outgoing piece's phase
        d = ((prev_end_src - PHI) - (s0 - PHI)) % BEAT
        s0 += d if d < BEAT / 2 else d - BEAT
    a, b = int(t0 * SR), min(N, int(t1 * SR) + XF)
    seg = src[int(s0 * SR):int(s0 * SR) + (b - a)].copy()
    if len(seg) < b - a:
        seg = np.concatenate([seg, np.zeros((b - a - len(seg), 2))])
    if i:
        seg[:XF] *= np.linspace(0, 1, XF)[:, None]
    if t1 < DUR:
        seg[-XF:] *= np.linspace(1, 0, XF)[:, None]
    m[a:b] += seg
    prev_end_src = s0 + (t1 - t0)
lp = sosfilt(butter(2, 1500, "low", fs=SR, output="sos"), m, axis=0)
db = lambda x: 10 ** (x / 20)  # noqa: E731
# (t, gain dB, low-pass mix 0..1)
G = [(0, 3, 0), (K.t_so1, 4, 0), (K.t_part - 0.05, 4, 0), (K.t_part + 0.6, -12, 0.6), (we("apart.") + 0.1, -60, 1),
     (K.t_why - 0.01, -60, 1), (K.t_why + 0.05, -9, 0.9), (K.t_weird - 0.1, -9, 0.9), (K.t_weird + 0.3, -2, 0),
     (K.t_face - 0.01, -2, 0), (K.t_face + 0.05, 6, 0.6), (K.t_oh - 0.01, 6, 0.6), (K.t_oh + 0.02, 0, 0),
     (K.t_catch - 0.01, 0, 0), (K.t_catch + 0.05, -3, 0.5), (K.t_honest, -3, 0.5), (K.t_honest + 0.6, -9, 0.8),
     (K.t_choice - 0.1, -9, 0.8), (K.t_choice + 0.2, -4, 0.4), (K.t_so3 - 0.01, -4, 0.4), (K.t_so3 + 0.05, 6, 0.1),
     (K.t_word - 0.01, 6, 0.1), (K.t_word + 0.05, 3, 0), (DUR + 0.2, 3, 0)]
gain = env([(t, db(g)) for t, g, _ in G], N)[:, None]
mixlp = env([(t, x) for t, _, x in G], N)[:, None]
music = (m * (1 - mixlp) + lp * mixlp) * gain
wavfile.write("work/music.wav", SR, (np.clip(music, -1, 1) * 32767).astype(np.int16))
json.dump({"beat": BEAT, "phase": round(float(PHI), 2), "arrangement": [[round(a, 2), round(b, 2), c] for a, b, c in ARR]},
          open("music.json", "w"), indent=1)

# ---------------------------------------------------------------- the voice stem: the take + the viral call's real sound
sr, v = wavfile.read("assets/voice_edit.wav")
v = v.astype(np.float64) / 32768.0
v = np.concatenate([v, np.zeros(max(0, N - len(v)))])[:N]
vir = load("src/viral_clip.mov", ch=1)[:, 0]
vrms = np.sqrt(np.mean(v[np.abs(v) > 0.02] ** 2))
xr = vir[int(44 * SR):int(74 * SR)]
irms = np.sqrt(np.mean(xr[np.abs(xr) > 0.02] ** 2))
norm = vrms / irms                                               # the call at the narration's level before the gains below
phone = butter(2, [300, 3400], "band", fs=SR, output="sos")


def place(t0, t1, m0, pts, band=False):
    """the call's audio from media time m0, at video time t0..t1, with a gain curve in dB relative to the narration"""
    a, b = int(t0 * SR), int(t1 * SR)
    x = vir[int(m0 * SR):int(m0 * SR) + (b - a)] * norm
    if band:
        x = sosfilt(phone, x)
    g = env([(t - t0, db(d)) for t, d in pts], len(x))
    f = int(0.012 * SR)
    g[:f] *= np.linspace(0, 1, f); g[-f:] *= np.linspace(1, 0, f)
    v[a:a + len(x)] += x * g


# 1. the hook: the frozen call unfreezes into her real scream for 0.7 s, cut hard on the glitch into "Her name is Emma"
place(K.t_scream + 0.43, K.t_her, K.VF, [(K.t_scream + 0.43, -2), (K.t_her, -2)])
# 2. "So a woman tries it": the request, faint, as if from the phone's speaker
place(K.t_so1 + 0.1, K.t_push - 0.05, 1.6 + 0.1, [(K.t_so1 + 0.1, -26), (K.t_push - 0.05, -26)], band=True)
# 3. the breakdown, in sync with the picture: under the narration, up in its pauses, then the laugh alone in the gap
place(K.t_part, K.t_why, K.t_part + K.VSYNC,
      [(K.t_part, -22), (we("through...") - 0.05, -18), (we("through...") + 0.05, -9), (ws("her", 1, 21.5) - 0.05, -9),
       (ws("her", 1, 21.5) + 0.05, -16), (we("apart.") - 0.05, -16), (we("apart.") + 0.05, -8), (ws("Then") - 0.05, -8),
       (ws("Then") + 0.05, -15), (we("LAUGH.") - 0.1, -12), (we("LAUGH.") + 0.08, -1), (K.t_why, -1)])
wavfile.write("work/voice_stem.wav", SR, (np.clip(v, -1, 1) * 32767).astype(np.int16))

# ---------------------------------------------------------------- synth hits (tools/make_sfx.py), on the frame of each effect
ev = []
E = lambda kind, t, **kw: ev.append(dict({"type": kind, "t": round(t, 3)}, **kw))  # noqa: E731
E("sub", 0.0, g=1.0)                                                            # frame one
E("glitch", K.t_scream + 0.4, dur=0.25, g=0.6); E("boom", K.t_scream + 0.42, g=0.5)
E("glitch", K.t_her - 0.06, dur=0.2, g=0.7)                                     # [serious] -> [curious]: the glitch cut
E("pop", ws("Emma,") - 0.02, pitch=1.2, g=0.6); E("pop", ws("Nuance") - 0.02, pitch=1.0, g=0.55)
E("whoosh", K.t_listens - 0.12, rise=0.1, fall=0.3, g=0.5)
E("scan", K.t_listens + 0.1, dur=1.2, g=0.18)                                   # the live lanes
E("whoosh", K.t_so1 - 0.12, rise=0.1, fall=0.25, g=0.5); E("shimmer", K.t_so1, g=0.3)   # [amused]: a warm lift
E("pop", ws('"Say') - 0.03, pitch=1.3, g=0.75)                                  # the request bubble
E("whoosh", K.t_push - 0.12, rise=0.1, fall=0.3, g=0.45)
for k in range(int((K.t_part - (K.t_push + 0.55)) / 0.09)):                     # the A's tick on, quick and bright
    E("tick", K.t_push + 0.55 + 0.09 * k, g=0.32)
E("zap", K.t_part - 0.02, g=0.45)                                               # the 0.2 s zoom into the breakdown
for k in range(14):                                                             # the ticks slow and drop in pitch as she breaks
    E("pop", K.t_part + 0.25 + 0.27 * k, pitch=1.2 - 0.045 * k, g=0.22)
E("glitch", ws("apart.") - 0.05, dur=0.4, g=0.45)
E("boom", ws("LAUGH."), g=0.45)
E("glitch", K.t_why - 0.05, dur=0.12, g=0.7)                                    # hard cut to black
E("pop", ws("simplest") + 0.05, pitch=1.4, g=0.6)
E("tick", K.t_weird - 0.05, g=1.0)
E("whoosh", K.t_weird - 0.12, rise=0.08, fall=0.25, g=0.5)
E("pop", ws("warned") - 0.05, pitch=0.9, g=0.6)
E("whoosh", K.t_their - 0.1, rise=0.1, fall=0.25, g=0.4)
for k in range(4):                                                              # the four E's light up
    E("pop", ws("miscounting") + 0.15 + 0.17 * k, pitch=1.3 + 0.1 * k, g=0.45)
E("ding", ws("miscounting") + 0.85, base=1568, g=0.35)
E("swell", K.t_face - 0.4, dur=0.8, g=0.3)                                      # [softly]: a breath in, no hits
E("shimmer", K.t_face + 0.1, g=0.25)
E("swell", K.t_actress - 0.3, dur=0.6, g=0.2)
for w in ("race,", "religion,", "politics."):
    E("clink", ws(w) + 0.1, pitch=0.8, g=0.35)                                  # soft marks for the rules
E("swell", K.t_sigh - 0.2, dur=1.0, g=0.3)                                    # the breath out into her photo
E("swell", K.ws("surreal.") - 0.3, dur=0.9, g=0.25)
E("zap", K.t_oh - 0.03, g=0.5); E("pop", K.t_oh, pitch=1.5, g=0.8)              # [surprised]: bright and sudden
E("ding", K.t_see, base=1320, g=0.35)
E("whoosh", K.t_kai - 0.12, rise=0.1, fall=0.25, g=0.5)
E("pop", ws("Kai") - 0.03, pitch=1.2, g=0.6); E("ding", ws("color.") - 0.03, base=1760, g=0.4)
for k in range(3):
    E("pop", K.t_chuckle + 0.09 * k, pitch=1.6, g=0.3)                         # the chuckle: the chip bounces
E("glitch", K.t_catch - 0.04, dur=0.25, g=0.6); E("boom", K.t_catch, g=0.6); E("sub", K.t_catch, g=0.9)   # [serious, threat]
E("boom", ws("said") - 0.02, g=0.45)
E("rumble", K.t_honest, dur=3.0, g=0.18)                                        # music thins: a low room under "honestly"
E("pop", ws("claim") - 0.05, pitch=1.1, g=0.6)
E("pop", ws("CHOICE,") - 0.08, pitch=0.9, g=0.6)
E("glitch", ws("not", 1, K.t_choice) - 0.02, dur=0.15, g=0.4)
E("swell", K.t_so3 - 0.5, dur=0.6, g=0.3); E("shimmer", K.t_so3 + 0.1, g=0.3) # [warmly]
E("whoosh", K.t_ask - 0.12, rise=0.08, fall=0.2, g=0.4)
E("pop", we("AI?", 1, 69.0) + 0.25, pitch=1.4, g=0.55)                          # sent
E("pop", K.t_small + 0.25, pitch=0.7, g=0.5)                                    # the bubble shrinks to a dot
E("whoosh", K.t_word - 0.12, rise=0.1, fall=0.25, g=0.45); E("shimmer", K.t_word, g=0.35)   # [playful]
E("pop", ws("Spotted") + 0.05, pitch=1.3, g=0.9); E("tick", ws("Comment"), g=1.2)
E("swell", K.t_follow - 0.5, dur=0.55, g=0.3); E("shimmer", K.t_follow, g=0.35)
E("pop", K.t_follow + 0.85, pitch=1.2)
E("whoosh", K.t_or - 0.12, rise=0.1, fall=0.25, g=0.35)                     # the end card drops; frame one comes back
E("swell", DUR - 0.9, dur=0.9, g=0.35)                                          # into frame one's sub hit
ev.sort(key=lambda e: e["t"])
json.dump({"length": DUR, "events": ev}, open("sfx.json", "w"), indent=0)
run(["python3", T + "make_sfx.py", "sfx.json", "work/sfx.wav"])

# ---------------------------------------------------------------- the CC0 pass
CC0 = [
    ("impact/kenney-sci-lowfrequency-explosion-000.ogg", 0.0, 0.35, 1.2),                      # the braam under the open
    ("glitch/kenney-interface-glitch-002.ogg", K.t_her - 0.07, 0.5, 0.5),                      # the glitch cut
    ("ui-blip/kenney-digital-twotone1.ogg", ws("Emma,") - 0.03, 0.3, 0.5),                     # EMMA chip
    ("transition/fs-683096-woosh.ogg", K.t_listens - 0.15, 0.4, 0.8),
    ("transition/fs-683096-woosh.ogg", K.t_so1 - 0.15, 0.4, 0.8),
    ("pop/fs-824189-pop-in-sfx.ogg", ws('"Say') - 0.05, 0.45, 0.6),                            # message bubble
    ("glitch/fs-402451-fast-forward.ogg", K.t_push, 0.22, K.t_part - K.t_push),                # she pushes back, then tries (2x)
    ("glitch/kenney-sci-computernoise-001.ogg", ws("apart.") - 0.4, 0.3, 1.2),                 # the voice falls apart
    ("riser/fs-396161-scary-hits-risers-001.ogg", ws("Then") - 0.1, 0.25, 1.4),                # into the laugh
    ("typing/fs-416777-digital-typing-wav.ogg", K.t_why + 0.2, 0.35, 3.4),                     # the question types out
    ("riser/fs-174363-rewind.ogg", K.t_weird - 0.05, 0.45, 0.9),                               # record scratch: the weird part
    ("transition/kenney-interface-scroll-001.ogg", K.t_weird + 0.3, 0.5, 0.5),                 # scrolling the page
    ("transition/kenney-interface-scroll-002.ogg", ws("warned") - 0.3, 0.45, 0.5),
    ("transition/fs-702773-swipe-wav.ogg", K.t_their + 0.05, 0.35, 0.8),                       # the card
    ("ding/fs-349504-triangle-open-04.ogg", K.t_face + 0.05, 0.18, 1.6),                       # [softly]: a soft bell
    ("transition/kenney-interface-scroll-001.ogg", K.t_actress + 0.35, 0.35, 0.5),
    ("click/kenney-interface-toggle-001.ogg", K.t_see - 0.02, 0.55, 0.4),                      # the webcam comes on
    ("impact/kenney-impact-impactsoft-heavy-000.ogg", K.t_oh, 0.3, 0.8),
    ("transition/kenney-interface-scroll-002.ogg", K.t_kai + 0.3, 0.45, 0.5),
    ("ding/kenney-interface-confirmation-001.ogg", ws("color.") - 0.02, 0.3, 0.9),             # HOODIE COLOR ✓
    ("impact/fs-222517-dramatic-hit.ogg", K.t_catch, 0.3, 1.6),                                # THE CATCH
    ("impact/kenney-impact-impactpunch-heavy-000.ogg", ws("said") - 0.02, 0.4, 0.9),           # stamp: not confirmed
    ("ambience/fs-329569-roomtone-bedroom-yew.ogg", K.t_honest, 0.5, K.t_never - K.t_honest),  # quiet: honestly
    ("pop/kenney-interface-pluck-001.ogg", ws("claim") - 0.02, 0.5, 0.6),                     # the check
    ("click/kenney-interface-toggle-002.ogg", ws("CHOICE,") - 0.05, 0.5, 0.4),                 # the switch shows
    ("click/kenney-interface-toggle-001.ogg", ws("not", 1, K.t_choice), 0.55, 0.4),            # ... and flips off
    ("ding/fs-571513-soft-notifications-bell-ding-d.ogg", K.t_so3 + 0.1, 0.22, 0.8),           # [warmly]
    ("typing/fs-447909-keyboard-typing.ogg", K.t_ask + 0.05, 0.4, we("AI?", 1, 69.0) - K.t_ask),   # thumb types
    ("transition/kenney-interface-minimize-001.ogg", we("AI?", 1, 69.0) + 0.25, 0.45, 0.5),    # sent
    ("transition/kenney-interface-maximize-005.ogg", ws("never", 1, 73.9), 0.35, 0.6),         # THE WORD? slides in
    ("pop/fs-824189-pop-in-sfx.ogg", ws("Comment"), 0.45, 0.6),                                # comment bubble
    ("ding/kenney-interface-confirmation-002.ogg", K.t_follow + 0.85, 0.3, 1.0),               # FOLLOW
]
manifest = json.load(open(LIB + "manifest.json"))
credits = {e["file"]: e.get("attribution") or e.get("credit") for e in manifest["bundled"] + manifest["default_kit"] if "file" in e}
layer = np.zeros((N, 2))
for f, t, g, mx in CC0:
    if not os.path.exists(LIB + f):
        raise FileNotFoundError(f)
    x = load(LIB + f, t=mx)
    if x.shape[1] == 1:
        x = np.repeat(x, 2, axis=1)
    fade = min(len(x), int(0.05 * SR)); x[-fade:] *= np.linspace(1, 0, fade)[:, None]
    fi = min(len(x), int(0.01 * SR)); x[:fi] *= np.linspace(0, 1, fi)[:, None]
    i = int(max(t, 0) * SR); j = min(N, i + len(x)); layer[i:j] += g * x[: j - i]
json.dump({"length": DUR, "sounds": [{"file": f, "t": round(t, 2), "gain": g, "credit": credits.get(f, "")} for f, t, g, _ in CC0]},
          open("cc0.json", "w"), indent=1)
sr, s = wavfile.read("work/sfx.wav")
s = s.astype(np.float64) / 32768.0
if s.ndim == 1:
    s = np.stack([s, s], axis=1)
k = min(len(s), N)
both = layer.copy()
both[:k] += s[:k]
both[int(K.t_gap0 * SR):int(K.t_why * SR)] *= 0.25          # the laugh is heard alone
both /= max(1.0, np.max(np.abs(both)) / 0.9)
wavfile.write("work/sfx_all.wav", SR, (both * 32767).astype(np.int16))

MG = os.environ.get("MG", "0.6")
SG = os.environ.get("SG", "0.4")
run(["python3", T + "mix.py", "work/voice_stem.wav", "work/music.wav", "work/sfx_all.wav", "assets/mix.wav", str(DUR), MG, SG, "deep"])
run(["ffmpeg", "-v", "error", "-y", "-i", "assets/mix.wav", "-af", f"apad=whole_dur={DUR + 0.1}", "-c:a", "pcm_s16le", "work/mix_pad.wav"])
os.replace("work/mix_pad.wav", "assets/mix.wav")
