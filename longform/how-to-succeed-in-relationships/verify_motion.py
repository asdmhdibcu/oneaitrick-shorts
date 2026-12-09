"""Check that every B-roll and episode clip actually plays as moving video in the rendered chapters.

For each video window a page logs (data-muse: id, ms, t0, t1), compares frame-to-frame change in the rendered chapter
(renders/chKK.mp4, inside the shot, 0.5 s in from each edge to skip the fades) with the same span of the source clip.
A clip that froze renders near-zero change while its source moves. Writes work/motion.json and prints one line per clip.
Usage: python3 -I verify_motion.py [K ...]
"""
import glob
import json
import os
import subprocess
import sys

import numpy as np
from playwright.sync_api import sync_playwright

ks = [int(x) for x in sys.argv[1:]] or list(range(7))
cuts = json.loads(open("assets/cuts.js").read().split("=", 1)[1].rstrip().rstrip(";"))
chs = json.load(open("work/chapters.json"))
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]


def frames(src, t0, dur, fps=10):
    out = subprocess.run(["ffmpeg", "-v", "error", "-ss", f"{t0:.3f}", "-t", f"{dur:.3f}", "-i", src, "-vf",
                          f"fps={fps},scale=192:108,format=gray", "-f", "rawvideo", "-"], capture_output=True).stdout
    return np.frombuffer(out, np.uint8).reshape(-1, 108, 192).astype(float)


def steps(a):
    return np.array([np.abs(a[i + 1] - a[i]).mean() for i in range(len(a) - 1)])


def motion(a):
    return float(steps(a).mean()) if len(a) > 1 else 0.0


def sync(r, s):
    """Correlation of the two step series: a clip that plays in step with its source tracks it; a frozen one does not."""
    a, b = steps(r), steps(s); n = min(len(a), len(b))
    return float(np.corrcoef(a[:n], b[:n])[0, 1]) if n > 3 and a[:n].std() > 0 and b[:n].std() > 0 else float("nan")


res, bad = [], 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe)
    for k in ks:
        pg = b.new_page(); pg.goto("file://" + os.path.abspath(f"ch{k:02d}.html"), wait_until="commit"); pg.wait_for_timeout(2500)
        muse = json.loads(pg.get_attribute("body", "data-muse")); pg.close()
        for e in muse:
            if e["id"][:2] not in ("V_", "C_"):
                continue
            ms = e.get("ms", 0)
            card = chs[k]["lead"] - 0.35 + 0.6 if k else 0.0     # the chapter card covers the first shot
            a, z = max(e["t0"] + 0.5, card), e["t1"] - 0.5
            cut = cuts.get(f"{e['id']}@{ms}")
            src, s0 = (cut["src"], a - e["t0"]) if cut else (f"assets/m/{e['id']}.mp4", ms + a - e["t0"])
            R = frames(f"renders/ch{k:02d}.mp4", a, z - a); S = frames(src, s0, z - a)
            r, s, c = motion(R), motion(S), sync(R, S)
            ok = r > 0.8 and (s < 1.0 or r > 0.4 * s) and not (c < 0.3)
            bad += not ok
            res.append({"ch": k, "id": e["id"], "ms": ms, "t0": e["t0"], "t1": e["t1"], "render": round(r, 2), "source": round(s, 2), "sync": round(c, 2), "ok": ok})
            print(f"ch{k:02d} {e['id']:16s} @{ms:<5} {e['t0']:7.2f}-{e['t1']:7.2f}  render {r:5.2f}  source {s:5.2f}  sync {c:5.2f}  {'moving' if ok else 'FROZEN?'}")
    b.close()
json.dump(res, open("work/motion.json", "w"), indent=1)
print(f"{len(res)} clips checked, {bad} flagged")
sys.exit(1 if bad else 0)
