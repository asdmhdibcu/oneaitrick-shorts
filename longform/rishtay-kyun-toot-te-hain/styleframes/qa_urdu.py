"""200% zoom check: crop every Urdu text element (with padding) from the 2x render of each frame."""
import os, sys, json
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
here = os.path.dirname(os.path.abspath(__file__)); out = sys.argv[1]; names = sys.argv[2:]
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--allow-file-access-from-files"])
    for n in names:
        pg = b.new_page(viewport={"width": 1920, "height": 1080}, device_scale_factor=1)
        pg.goto("file://" + os.path.join(here, "frame.html") + "#" + n)
        pg.wait_for_function("window.READY !== undefined", timeout=600000)
        boxes = pg.evaluate("""() => [...document.querySelectorAll('[lang=ur]')].map(e => {const r=e.getBoundingClientRect(); return {t:e.innerText, x:r.x, y:r.y, w:r.width, h:r.height}})""")
        pg.close()
        im = Image.open(os.path.join(out, "qa2x", f"{n}@2x.png"))
        crops = []
        for bx in boxes:
            pad = 40
            c = im.crop((int(2 * bx["x"]) - pad, int(2 * bx["y"]) - pad, int(2 * (bx["x"] + bx["w"])) + pad, int(2 * (bx["y"] + bx["h"])) + pad))
            crops.append(c)
        Wd = max(c.width for c in crops); Ht = sum(c.height + 16 for c in crops)
        sheet = Image.new("RGB", (Wd, Ht), "#30343c"); y = 0
        for c in crops:
            sheet.paste(c, (0, y)); ImageDraw.Draw(sheet).rectangle((0, y, c.width - 1, y + c.height - 1), outline="#ff3b5c"); y += c.height + 16
        sheet.save(f"/tmp/qa_{n}.png")
        print(n, len(boxes), [bx["t"][:30] for bx in boxes])
    b.close()
