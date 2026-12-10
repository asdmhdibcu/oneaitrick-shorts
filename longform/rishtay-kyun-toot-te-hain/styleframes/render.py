"""Render the styleframes: python3 -I render.py OUTDIR name [name ...]  (renders at 2x, saves 1920x1080 PNG)."""
import os, sys, time
from playwright.sync_api import sync_playwright
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]; names = sys.argv[2:]
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-file-access-from-files"])
    for n in names:
        t0 = time.time()
        pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=2)
        msgs = []
        pg.on("console", lambda m: msgs.append(m.text))
        pg.on("pageerror", lambda e: msgs.append("PAGEERROR " + str(e)))
        pg.goto("file://" + os.path.join(here, "frame.html") + "#" + n)
        pg.wait_for_function("window.READY !== undefined", timeout=600000)
        st = pg.evaluate("window.READY")
        pg.evaluate("document.fonts.ready.then(()=>1)")
        pg.wait_for_timeout(400)
        big = os.path.join(out, f"{n}@2x.png")
        pg.screenshot(path=big, full_page=False)
        Image.open(big).convert("RGB").resize((1920, 1080), Image.LANCZOS).save(os.path.join(out, f"{n}.png"), optimize=True)
        os.makedirs(os.path.join(out, "qa2x"), exist_ok=True)
        os.replace(big, os.path.join(out, "qa2x", f"{n}@2x.png"))
        print(n, st, f"{time.time() - t0:.1f}s", [m for m in msgs if "WebGL" not in m][:6], flush=True)
        pg.close()
    b.close()
