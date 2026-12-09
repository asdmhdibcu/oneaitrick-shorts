"""Write each chapter's <video> tags into its page, so the renderer extracts their frames.

HyperFrames 0.8.162 renders frames for <video> only when the tag is in the page's HTML; tags made at run time are
screenshotted live and show a stale frame (found 9 Dec: the host shot showed the guest). This loads every page, copies
the video tags the scene makes (id, timing, source; no style) to assets/vids/chKK.html; prep.py writes them into the
page, and hr.js adopts each by id. Usage: python3 -I prep.py && python3 -I make_static_media.py && python3 -I prep.py
"""
import glob
import os

from playwright.sync_api import sync_playwright

exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
os.makedirs("assets/vids", exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe)
    for k in range(7):
        pg = b.new_page(viewport={"width": 1920, "height": 1080})
        pg.goto("file://" + os.path.abspath(f"ch{k:02d}.html"), wait_until="commit"); pg.wait_for_timeout(2500)
        tags = pg.evaluate("""[...document.querySelectorAll('video')].map(v => { const c = v.cloneNode(false); c.removeAttribute('style'); return c.outerHTML; })""")
        open(f"assets/vids/ch{k:02d}.html", "w").write("".join(tags))
        print(f"ch{k:02d}: {len(tags)} video tags")
        pg.close()
    b.close()
