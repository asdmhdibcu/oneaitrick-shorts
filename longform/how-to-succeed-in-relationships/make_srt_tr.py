"""Translated SRTs from work/units.json (English sentences with times) and subs/LANG.json (one translation per sentence).
A sentence longer than 84 characters or 7 seconds is split into two cues at the space nearest its middle, timed by length.
Usage: python3 make_srt_tr.py LANG OUT.srt
"""
import json
import sys

units = json.load(open("work/units.json"))
tr = json.load(open(f"subs/{sys.argv[1]}.json"))
assert len(tr) == len(units), (len(tr), len(units))


def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def halves(text):
    ws = text.split(); best = None
    for i in range(1, len(ws)):
        a, b = " ".join(ws[:i]), " ".join(ws[i:]); sc = abs(len(a) - len(b))
        if best is None or sc < best[0]:
            best = (sc, a, b)
    return best[1:] if best else (text, "")


def lines(text):
    if len(text) <= 42:
        return text
    a, b = halves(text)
    return a + "\n" + b if b else a


cues = []
for (a, b, _), t in zip(units, tr):
    if (len(t) > 84 or b - a > 7.0) and len(t.split()) > 3:
        x, y = halves(t); m = a + (b - a) * len(x) / max(1, len(x) + len(y))
        cues += [[a, m, x], [m, b, y]]
    else:
        cues.append([a, b, t])
out = []
for k, (a, b, t) in enumerate(cues):
    nb = cues[k + 1][0] if k + 1 < len(cues) else b + 2
    b = min(max(b + 0.3, a + 1.0), nb - 0.05)
    out.append(f"{k + 1}\n{ts(a)} --> {ts(b)}\n{lines(t)}\n")
open(sys.argv[2], "w").write("\n".join(out))
print(sys.argv[1], len(cues), "cues ->", sys.argv[2])
