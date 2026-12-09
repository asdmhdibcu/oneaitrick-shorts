"""Trial-rule checks for chapter pages, without a render.

Usage: python3 qa.py [K ...]      (no K = all chapters)
For each chapter page: build errors, shots shorter than 4 s (visible time, after any chapter card), more than one
text element on screen at once (captions aside), evidence readable for less than 3 s after it builds, and the longest
stretch without a new shot. Prints one line per problem and a summary per chapter.
"""
import glob
import json
import os
import sys

from playwright.sync_api import sync_playwright

ks = [int(x) for x in sys.argv[1:]] or list(range(7))
chs = json.load(open("work/chapters.json"))
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe)
    for k in ks:
        pg = b.new_page(viewport={"width": 1920, "height": 1080})
        errs = []
        pg.on("console", lambda m: errs.append(m.text) if m.type in ("error", "warning") else None)
        pg.goto("file://" + os.path.abspath(f"ch{k:02d}.html"), wait_until="commit")
        pg.wait_for_timeout(2500)
        if pg.title().startswith("BUILD_ERROR"):
            print(f"ch{k:02d} BUILD ERROR:", pg.inner_text("#builderr")[:800]); bad += 1; continue
        get = lambda a: json.loads(pg.get_attribute("body", a) or "[]")
        shots, txt, read = get("data-shots"), get("data-txt"), get("data-read")
        lead = chs[k]["lead"]; dur = chs[k]["dur"]
        card_end = lead - 0.35 + 0.55 if k else 0.0
        probs = []
        for s in shots:
            vis = s["t1"] - max(s["t0"], card_end if s["t0"] < card_end else s["t0"])
            if vis < 3.95:
                probs.append(f"short shot {s['name']} {s['t0']}-{s['t1']} visible {vis:.2f}s")
        # text elements on screen at once: sample every 0.1 s; chapter cards stand alone
        ev = [t for t in txt]
        t = 0.0
        last = None
        while t < dur:
            on = [w for (a, z, w) in ev if a + 0.25 <= t <= z - 0.25]
            if len(on) > 1:
                key = tuple(sorted(on))
                if key != last:
                    probs.append(f"{len(on)} text elements at {t:.1f}s: {' | '.join(on)}")
                last = key
            else:
                last = None
            t += 0.1
        for r in read:
            if r["readable"] < 2.95:
                probs.append(f"evidence {r['id']} readable only {r['readable']}s")
        cuts = sorted(s["t0"] for s in shots) + [dur]
        gap = max(b2 - a for a, b2 in zip(cuts, cuts[1:]))
        for e in errs:
            probs.append("console: " + e[:160])
        bad += len(probs)
        print(f"ch{k:02d} dur {dur:.2f}s  shots {len(shots)}  longest shot {gap:.1f}s  text events {len(txt)}  problems {len(probs)}")
        for x in probs:
            print("   -", x)
        pg.close()
    b.close()
sys.exit(1 if bad else 0)
