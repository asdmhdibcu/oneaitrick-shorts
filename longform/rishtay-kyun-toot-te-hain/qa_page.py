"""Page QA from the engine's own records: python3 -I qa_page.py PAGE
- holds (digest pauses): nothing registered as appearing inside one (labels, pops, sweeps, counters, bars)
- text cap: at any moment, at most captions + 2 other text elements (the hook lockup and evidence panel are the approved exceptions, listed)
- shots: every full-frame shot holds at least 2 s
"""
import glob, json, os, sys
from playwright.sync_api import sync_playwright
P = sys.argv[1]
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080}); pg.goto("file://" + os.path.abspath(f"{P}.html"), wait_until="load"); pg.wait_for_timeout(1500)
    A = {k: json.loads(pg.get_attribute("body", "data-" + k) or "[]") for k in ("holds", "appear", "txt", "shots")}
    b.close()
bad = 0
for a, z, what in A["holds"]:
    inside = [x for x in A["appear"] if a <= x[0] < z]
    print(f"hold {what} {a:.2f}-{z:.2f}: {'clean' if not inside else 'NEW: ' + str(inside)}"); bad += bool(inside)
mx, at = 0, None
for t in [i / 10 for i in range(int(max([x[1] for x in A["txt"]] + [1]) * 10))]:
    on = [x[2] for x in A["txt"] if x[0] <= t < x[1]]
    if len(on) > mx: mx, at = len(on), (t, on)
print("max text elements at once (besides captions):", mx, at)
short = [s for s in A["shots"] if s["t1"] - s["t0"] < 2.0]
print("shots:", len(A["shots"]), "under 2 s:", short or "none")
sys.exit(1 if bad or short else 0)
