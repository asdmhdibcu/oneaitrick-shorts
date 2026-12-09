"""Seek a chapter page and save frames + a contact sheet, without a full render.

Usage: python3 snap.py KK t1,t2,...  [OUTDIR]     (KK = chapter number; times in chapter seconds; "auto" = every 2.5 s)
Also prints any build error and the page's recorded SFX count.
"""
import glob
import os
import sys

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

kk = f"{int(sys.argv[1]):02d}"
out = sys.argv[3] if len(sys.argv) > 3 else f"work/snap{kk}"
os.makedirs(out, exist_ok=True)
for f in glob.glob(f"{out}/*.png"):
    os.remove(f)
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe)
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type in ("error", "warning") else None)
    pg.set_default_timeout(20000)
    pg.goto("file://" + os.path.abspath(f"ch{kk}.html"), wait_until="commit")
    pg.wait_for_timeout(2500)
    title = pg.title()
    if title.startswith("BUILD_ERROR"):
        print(title); print(pg.inner_text("#builderr")[:1500]); sys.exit(1)
    dur = pg.evaluate("window.__timelines.main.duration()")
    times = sys.argv[2]
    ts = [round(x * 2.5, 2) for x in range(int(dur / 2.5) + 1)] if times == "auto" else [float(x) for x in times.split(",")]
    files = []
    for t in ts:
        pg.evaluate(f"window.__timelines.main.seek({t}, false); 0")
        pg.wait_for_timeout(60)
        f = f"{out}/t{t:07.2f}.png"
        pg.screenshot(path=f)
        files.append((t, f))
    print("duration", round(dur, 2), "frames", len(files), "sfx", pg.evaluate("(window.__SFX||[]).length"))
    for e in errs[:8]:
        print("console:", e[:200])
    b.close()
# contact sheet, 4 across at 480x270
cols = 4
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * 480, rows * 290), "#222")
d = ImageDraw.Draw(sheet)
for i, (t, f) in enumerate(files):
    im = Image.open(f).resize((480, 270))
    x, y = (i % cols) * 480, (i // cols) * 290
    sheet.paste(im, (x, y))
    d.text((x + 6, y + 272), f"{t:.2f}s", fill="#fff")
sheet.save(f"{out}/sheet.png")
print("sheet", f"{out}/sheet.png")
