"""Seek a page and save frames + a contact sheet, without a full render (videos are seeked to match).

Usage: python3 -I snap.py PAGE t1,t2,...|auto [OUTDIR] [SCALE]   (PAGE = mt or ch03 ...; SCALE 2 for the 200 % Urdu check)
Prints any build error, console warnings and the page's recorded SFX count.
"""
import glob
import os
import sys

from PIL import Image, ImageDraw
from playwright.sync_api import sync_playwright

page = sys.argv[1]
out = sys.argv[3] if len(sys.argv) > 3 else f"work/snap_{page}"
scale = float(sys.argv[4]) if len(sys.argv) > 4 else 1
os.makedirs(out, exist_ok=True)
for f in glob.glob(f"{out}/*.png"):
    os.remove(f)
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
SEEK = """async (t) => { window.__timelines.main.seek(t, false);
  const vs = [...document.querySelectorAll('video')];
  await Promise.all(vs.map(v => new Promise(res => { const s = +v.dataset.start || 0, ms = +v.dataset.mediaStart || 0, d = +v.dataset.duration || 1e9;
    const lt = t - s + ms; if (t < s || t > s + d) return res(); if (Math.abs(v.currentTime - lt) < 0.02) return res();
    const done = () => { v.removeEventListener('seeked', done); res(); }; v.addEventListener('seeked', done); v.currentTime = Math.max(0, lt); setTimeout(res, 1500); })));
  return 0; }"""
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--allow-file-access-from-files", "--autoplay-policy=no-user-gesture-required"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=scale)
    errs = []
    pg.on("console", lambda m: errs.append(m.text) if m.type in ("error", "warning") else None)
    pg.on("pageerror", lambda e: errs.append("PAGEERROR " + str(e)))
    pg.set_default_timeout(30000)
    pg.goto("file://" + os.path.abspath(f"{page}.html"), wait_until="load")
    pg.wait_for_timeout(1500)
    pg.evaluate("document.fonts.ready.then(()=>1)")
    title = pg.title()
    if title.startswith("BUILD_ERROR"):
        print(title); print(pg.inner_text("#builderr")[:1500]); sys.exit(1)
    dur = pg.evaluate("window.__timelines.main.duration()")
    times = sys.argv[2]
    ts = [round(x * 2.5, 2) for x in range(int(dur / 2.5) + 1)] if times == "auto" else [float(x) for x in times.split(",")]
    files = []
    for t in ts:
        pg.evaluate(SEEK, t)
        pg.wait_for_timeout(80)
        f = f"{out}/t{t:07.2f}.png"
        pg.screenshot(path=f)
        files.append((t, f))
    print("duration", round(dur, 2), "frames", len(files), "sfx", pg.evaluate("(window.__SFX||[]).length"))
    for e in errs[:8]:
        print("console:", e[:200])
    b.close()
cols = 4
rows = (len(files) + cols - 1) // cols
sheet = Image.new("RGB", (cols * 480, rows * 290), "#222")
d = ImageDraw.Draw(sheet)
for i, (t, f) in enumerate(files):
    im = Image.open(f).convert("RGB").resize((480, 270))
    x, y = (i % cols) * 480, (i // cols) * 290
    sheet.paste(im, (x, y))
    d.text((x + 6, y + 272), f"{t:.2f}s", fill="#fff")
sheet.save(f"{out}/sheet.jpg", quality=88)
print("sheet", f"{out}/sheet.jpg")
