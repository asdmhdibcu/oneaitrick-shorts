"""Render the thumbnails: python3 -I thumbs/render_thumbs.py OUTDIR -> 16:9 at 1920x1080 and 1280x720, cover at 1080x1920."""
import glob, os, sys
from playwright.sync_api import sync_playwright
from PIL import Image
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
here = os.path.dirname(os.path.abspath(__file__))
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe, args=["--allow-file-access-from-files"])
    for k, (w, h) in {"h": (1920, 1080), "v": (1080, 1920)}.items():
        pg = b.new_page(viewport={"width": w, "height": h})
        pg.goto("file://" + os.path.join(here, "thumb.html") + "#" + k, wait_until="load"); pg.evaluate("document.fonts.ready.then(()=>1)"); pg.wait_for_timeout(600)
        f = os.path.join(out, "rishtay-thumbnail-16x9.png" if k == "h" else "rishtay-cover-9x16.png"); pg.screenshot(path=f); pg.close()
        if k == "h":
            im = Image.open(f).convert("RGB"); im.save(f.replace(".png", ".jpg"), quality=92)
            im.resize((1280, 720), Image.LANCZOS).save(os.path.join(out, "rishtay-thumbnail-1280x720.jpg"), quality=92)
        else:
            Image.open(f).convert("RGB").save(f.replace(".png", ".jpg"), quality=92)
        os.remove(f)
    b.close()
print(sorted(os.listdir(out)))
