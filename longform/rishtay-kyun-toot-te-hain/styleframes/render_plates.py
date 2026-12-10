"""Render 3D plates (no overlay) for the build: python3 -I render_plates.py OUTDIR name=query [name=query ...]
Each plate is rendered at 1.25x (2400x1350) and saved as a high-quality JPEG, so camera pushes up to ~1.2x stay sharp."""
import os, sys, time
from playwright.sync_api import sync_playwright
from PIL import Image

here = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]; items = [a.split("=", 1) for a in sys.argv[2:]]
os.makedirs(out, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-file-access-from-files"])
    for n, q in items:
        t0 = time.time()
        pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=float(os.environ.get("PLATE_SCALE", "1.25")))
        msgs = []
        pg.on("pageerror", lambda e: msgs.append("PAGEERROR " + str(e)))
        pg.goto("file://" + os.path.join(here, "frame.html") + "?" + q + "#plate")
        pg.wait_for_function("window.READY !== undefined", timeout=600000)
        pg.wait_for_timeout(200)
        tmp = os.path.join(out, n + ".png")
        pg.screenshot(path=tmp)
        Image.open(tmp).convert("RGB").save(os.path.join(out, n + ".jpg"), quality=93, subsampling=0)
        os.remove(tmp)
        print(n, f"{time.time() - t0:.1f}s", msgs[:3], flush=True)
        pg.close()
    b.close()
