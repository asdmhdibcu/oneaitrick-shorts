"""Short #20: an original festive score, synthesised here (never Coke's jingle): D major, 104 bpm, I-vi-IV-V.
Music box arpeggios, sleigh bells, a warm pad, a round bass, a soft kick and a brushed snap. Each layer has its own
gain automation, keyed to the story (edl20.py): a low-pass "underwater" dip on the slow motion, a thin bed under the
numbers, the catch in B minor with no bells, the one silence before "They weren't real either", and a full bell
section into the cut so the loop carries on into frame one.
Usage: python3 make_score20.py OUT.wav
"""
import sys

import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

import edl20 as E

SR = 48000
DUR = E.DUR + 0.6
BPM = 104
BEAT = 60 / BPM
N = int(DUR * SR)
t = np.arange(N) / SR
rng = np.random.default_rng(20)


def mtof(m):
    return 440 * 2 ** ((m - 69) / 12)


def lp(x, f):
    return sosfilt(butter(2, f, "low", fs=SR, output="sos"), x)


def hp(x, f):
    return sosfilt(butter(2, f, "high", fs=SR, output="sos"), x)


def env(points):
    """piecewise-linear automation [(time, gain), ...]"""
    xs, ys = zip(*points)
    return np.interp(t, xs, ys)


# chords per bar (4 beats): D, Bm, G, A in the major sections; Bm, G, Em, F#m in the catch
MAJ = [[62, 66, 69], [59, 62, 66], [55, 59, 62], [57, 61, 64]]
MIN = [[59, 62, 66], [55, 59, 62], [52, 55, 59], [54, 57, 61]]
ROOT_MAJ, ROOT_MIN = [38, 35, 31, 33], [35, 31, 28, 30]
CATCH0, CATCH1 = E.t_catch - 0.1, E.t_so


def chord_at(time):
    bar = int(time / (4 * BEAT)) % 4
    if CATCH0 <= time < CATCH1:
        return MIN[bar], ROOT_MIN[bar]
    return MAJ[bar], ROOT_MAJ[bar]


def add_note(buf, t0, f, dur, amp, kind):
    i0 = int(t0 * SR)
    n = int(dur * SR)
    if i0 >= N:
        return
    n = min(n, N - i0)
    tt = np.arange(n) / SR
    if kind == "box":       # music box: bell partials, fast attack, long decay
        sig = (np.sin(2 * np.pi * f * tt) + 0.45 * np.sin(2 * np.pi * 2 * f * tt) * np.exp(-tt * 6)
               + 0.18 * np.sin(2 * np.pi * 3.01 * f * tt) * np.exp(-tt * 9)) * np.exp(-tt * 3.2)
        sig *= np.minimum(1, tt / 0.004)
    elif kind == "bass":
        sig = (np.sin(2 * np.pi * f * tt) + 0.25 * np.sin(2 * np.pi * 2 * f * tt)) * np.exp(-tt * 2.2) * np.minimum(1, tt / 0.01)
    elif kind == "pad":     # soft detuned saws, low-passed later
        ph = 2 * np.pi * f * tt
        sig = sum(((ph * d) / np.pi % 2 - 1) for d in (0.997, 1.0, 1.004)) / 3
        a = np.minimum(1, tt / 0.6) * np.minimum(1, (dur - tt) / 0.5).clip(0, 1)
        sig *= a
    buf[i0:i0 + n] += amp * sig


box, bass, pad = np.zeros(N), np.zeros(N), np.zeros(N)
nbeats = int(DUR / BEAT) + 1
for b in range(nbeats):
    tb = b * BEAT
    ch, root = chord_at(tb + 0.01)
    if b % 4 == 0:
        for m in ch:
            add_note(pad, tb, mtof(m), 4 * BEAT + 0.4, 0.10, "pad")
    if b % 2 == 0:
        add_note(bass, tb, mtof(root), BEAT * 1.8, 0.55, "bass")
    # music box: an up-and-down arpeggio in 8ths, an octave up
    arp = [ch[0] + 12, ch[1] + 12, ch[2] + 12, ch[1] + 24]
    for k in range(2):
        m = arp[(2 * b + k) % 4]
        add_note(box, tb + k * BEAT / 2, mtof(m), 1.2, 0.16 if k == 0 else 0.11, "box")
pad = lp(pad, 1400)

# drums: soft kick on 1 and 3, a brushed snap on 2 and 4, sleigh bells in 8ths (accents on the off-beats)
kick, snap, bells = np.zeros(N), np.zeros(N), np.zeros(N)
for b in range(nbeats):
    tb = b * BEAT
    i0 = int(tb * SR)
    if i0 >= N:
        break
    if b % 2 == 0:
        n = min(int(0.35 * SR), N - i0)
        tt = np.arange(n) / SR
        f = 48 + 70 * np.exp(-tt * 30)
        kick[i0:i0 + n] += 0.9 * np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-tt * 9)
    else:
        n = min(int(0.25 * SR), N - i0)
        tt = np.arange(n) / SR
        snap[i0:i0 + n] += 0.5 * rng.normal(0, 1, n) * np.exp(-tt * 22)
    for k in range(2):
        j = int((tb + k * BEAT / 2) * SR)
        n = min(int(0.22 * SR), N - j)
        if n <= 0:
            continue
        tt = np.arange(n) / SR
        jingle = rng.normal(0, 1, n) * np.exp(-tt * (18 if k else 26))
        jingle += 0.6 * sum(np.sin(2 * np.pi * fj * tt + rng.uniform(0, 6)) for fj in rng.uniform(6500, 9800, 5)) * np.exp(-tt * 20) / 5
        bells[j:j + n] += (0.38 if k else 0.24) * jingle
snap = hp(lp(snap, 5000), 900)
bells = hp(bells, 5200)

# ---------------------------------------------------------------- automation (seconds)
K = E
OFF = 0.0
sil0, sil1 = K.ws("They") - 0.35, K.t_1995 - 0.02          # the one silence: before "They weren't real either"
full = [(0, 1), (sil0 - 0.05, 1), (sil0, 0), (sil1, 0), (sil1 + 0.05, 1)]
g_box = env([(0, 1), (K.t_weird, 1), (K.t_weird + 0.25, 0.15), (K.t_an, 0.15), (K.t_an + 0.3, 0.8), (sil0 - 0.05, 0.8), (sil0, 0),
             (sil1, 0), (sil1 + 0.05, 1), (K.t_xmas - 0.05, 1), (K.t_xmas, 0), (K.t_us, 0), (K.t_us + 0.1, 0.9),
             (K.t_catch, 0.9), (K.t_catch + 0.1, 0.55), (K.t_so, 0.55), (K.t_so + 0.4, 0.8), (DUR, 1)])
g_pad = env([(0, 1), (K.t_xmas - 0.05, 1), (K.t_xmas, 0.25), (K.t_us, 0.25), (K.t_us + 0.2, 1), (DUR, 1)]) * env(full)
g_bass = env([(0, 1), (K.t_weird, 1), (K.t_weird + 0.25, 0), (K.t_an, 0), (K.t_an + 0.5, 0.6), (K.t_andrew, 0.6), (K.t_andrew + 0.2, 1),
              (sil0 - 0.05, 1), (sil0, 0), (sil1, 0), (sil1 + 0.05, 1), (K.t_xmas - 0.05, 1), (K.t_xmas, 0), (K.t_us, 0), (K.t_us + 0.1, 1),
              (K.t_so, 1), (K.t_so + 0.3, 0.4), (K.t_realtr, 0.4), (K.t_realtr + 0.2, 1), (DUR, 1)])
g_drm = env([(0, 1), (K.t_weird, 1), (K.t_weird + 0.1, 0), (K.t_andrew, 0), (K.t_andrew + 0.1, 0.8), (sil0 - 0.05, 0.8), (sil0, 0),
             (sil1, 0), (sil1 + 0.05, 1), (K.t_xmas - 0.05, 1), (K.t_xmas, 0), (K.t_us, 0), (K.t_us + 0.1, 1), (K.t_catch, 1),
             (K.t_catch + 0.1, 0.5), (K.t_so, 0.5), (K.t_so + 0.1, 0), (K.t_realtr, 0), (K.t_realtr + 0.1, 1), (DUR, 1)])
g_bel = env([(0, 1), (K.t_weird, 1), (K.t_weird + 0.1, 0), (K.t_real, 0), (K.t_real + 0.3, 0.5), (sil0 - 0.05, 0.5), (sil0, 0),
             (sil1, 0), (sil1 + 0.05, 1.2), (K.t_xmas - 0.05, 1.2), (K.t_xmas, 0), (K.t_us, 0), (K.t_us + 0.1, 0.8), (K.t_catch, 0.8),
             (K.t_catch + 0.1, 0), (K.t_word, 0), (K.t_word + 1.0, 0.6), (K.ws("Because") - 0.4, 0.6), (K.ws("Because"), 1.2), (DUR, 1.2)])
mix = 0.9 * box * g_box + 0.8 * pad * g_pad + 0.5 * bass * g_bass + 0.55 * (kick + snap) * g_drm + 0.5 * bells * g_bel

# the slow-motion dip: low-pass from "But" until the card has landed, then open up again
dip = env([(0, 0), (K.t_but - 0.02, 0), (K.t_but + 0.25, 1), (K.t_its - 0.5, 1), (K.t_its - 0.05, 0), (DUR, 0)])
mix = mix * (1 - dip) + lp(mix, 520) * dip * 1.3
# the record stop on "Here's the weird part": the last 0.3 s before it drops in pitch (read the bed slower and slower)
a, b = int((K.t_weird - 0.32) * SR), int(K.t_weird * SR)
seg = mix[a:b].copy()
pos = np.cumsum(np.linspace(1.0, 0.15, b - a))
pos = np.clip(pos, 0, len(seg) - 1)
mix[a:b] = np.interp(pos, np.arange(len(seg)), seg) * np.linspace(1, 0.3, b - a)
mix = np.tanh(mix * 0.9) * 0.8
st = np.stack([mix, mix], 1)
st[:, 0] += 0.06 * box * g_box                        # a little width: the music box a touch left, the bells right
st[:, 1] += 0.08 * bells * g_bel
st /= max(1e-9, np.abs(st).max() / 0.85)
wavfile.write(sys.argv[1], SR, (st * 32767).astype(np.int16))
print("score", sys.argv[1], round(DUR, 2), "s; silence", round(sil0, 2), "-", round(sil1, 2))
