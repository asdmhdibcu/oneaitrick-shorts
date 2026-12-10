"""Render an SVG file to PNG with Chromium: python3 -I snap.py in.svg out.png [scale] [w h]"""
import sys, os
from playwright.sync_api import sync_playwright
src, out = sys.argv[1], sys.argv[2]
sc = float(sys.argv[3]) if len(sys.argv) > 3 else 1
w, h = (int(sys.argv[4]), int(sys.argv[5])) if len(sys.argv) > 5 else (1920, 1080)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=sc)
    pg.goto("file://" + os.path.abspath(src))
    pg.wait_for_timeout(300)
    pg.screenshot(path=out)
    b.close()
