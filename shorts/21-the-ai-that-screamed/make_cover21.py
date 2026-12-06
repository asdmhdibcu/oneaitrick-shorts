"""Short #21 cover: frame one's picture (the hand-held phone on Emma's frozen scream, from the real call) with the claim.
Everything that matters sits inside y 240-1680 (Instagram's grid crop). Writes cover21.html and short21-cover.png.
Usage: python3 make_cover21.py   (needs assets/plate.mp4)
"""
import base64
import subprocess

from playwright.sync_api import sync_playwright

subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", "0.6", "-i", "assets/plate.mp4", "-frames:v", "1", "-q:v", "2", "work/cover_bg.jpg"], check=True)
bg = base64.b64encode(open("work/cover_bg.jpg", "rb").read()).decode()
logo = '<img style="height:36px;width:auto" src="data:image/png;base64,' + base64.b64encode(open("assets/logos/nuance.png", "rb").read()).decode() + '">'
html = f"""<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="assets/base.css"><style>
html, body {{ margin: 0; width: 1080px; height: 1920px; font-family: "InterV", sans-serif; }}
.st {{ position: relative; width: 1080px; height: 1920px; overflow: hidden; background: #04050a url(data:image/jpeg;base64,{bg}) center/cover; }}
.sh {{ position: absolute; inset: 0; background: linear-gradient(180deg, rgba(4,5,10,0.92) 0%, rgba(4,5,10,0.55) 30%, rgba(4,5,10,0) 45%, rgba(4,5,10,0) 70%, rgba(4,5,10,0.85) 100%); }}
.tag {{ position: absolute; left: 70px; top: 270px; display: inline-flex; align-items: center; gap: 14px; padding: 12px 24px 12px 18px; border-radius: 999px;
  border: 2px solid rgba(255,255,255,0.2); background: rgba(8,9,14,0.7); font-family: Mono, monospace; font-weight: 700; font-size: 30px; letter-spacing: 0.08em; color: #f5f5f2; }}
.tag .lg {{ display: inline-flex; padding: 4px 6px; }}
.t {{ position: absolute; left: 70px; top: 350px; font-weight: 900; font-size: 128px; line-height: 0.95; letter-spacing: -0.05em; color: #fff; text-transform: uppercase;
  text-shadow: 0 10px 50px rgba(0,0,0,0.8); }}
.t .r {{ display: inline-block; background: #ff6b6b; color: #0b0c10; padding: 0 20px; border-radius: 20px; }}
.p {{ position: absolute; left: 50%; transform: translateX(-50%); top: 1500px; white-space: nowrap; padding: 18px 34px; border-radius: 20px; background: rgba(11,12,16,0.88);
  border: 4px solid #c8ff4d; color: #c8ff4d; font-weight: 900; font-size: 56px; letter-spacing: -0.02em; }}
.s {{ position: absolute; left: 0; width: 1080px; text-align: center; top: 1620px; font-family: Mono, monospace; font-weight: 700; font-size: 28px; letter-spacing: 0.1em; color: #d6d8e0; }}
</style></head><body><div class="st"><div class="sh"></div>
<div class="tag"><span class="lg">{logo}</span>AI VIDEO CALL</div>
<div class="t">The AI started<br><span class="r">screaming</span></div>
<div class="p">Asked to say “A” 100 times</div>
<div class="s">AI × STORY · REAL CLIP</div>
</div></body></html>"""
open("cover21.html", "w").write(html)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={"width": 1080, "height": 1920})
    pg.goto("file://" + __import__("os").path.abspath("cover21.html"))
    pg.evaluate("document.fonts.ready")
    pg.wait_for_timeout(900)
    pg.screenshot(path="short21-cover.png")
    b.close()
print("short21-cover.png")
