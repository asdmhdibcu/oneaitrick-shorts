"""Trimmed copies of every video window that starts past 0 s, so the renderer never needs data-media-start.

HyperFrames 0.8.162 honours data-media-start in snapshots but not in renders for <video> made at run time (found on
9 Dec: the host shot rendered the guest from the clip's first second). This reads every page's media log (data-muse:
id, ms, t0, t1), cuts assets/m/cut/<id>_<ms>.mp4 from the conformed clip (re-encoded, so the first frame is exact) and
writes assets/cuts.js (window.MEDIA_CUTS = {"<id>@<ms>": {src, d}}); hr.js plays those from 0.
Usage: python3 -I make_cuts.py   (then python3 -I prep.py)
"""
import glob
import json
import os
import subprocess

from playwright.sync_api import sync_playwright

exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
need = {}
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe)
    for k in range(7):
        pg = b.new_page(viewport={"width": 1920, "height": 1080})
        pg.goto("file://" + os.path.abspath(f"ch{k:02d}.html"), wait_until="commit"); pg.wait_for_timeout(2500)
        for e in json.loads(pg.get_attribute("body", "data-muse")):
            if e["id"][:2] in ("V_", "C_") and e.get("ms", 0):
                key = f"{e['id']}@{e['ms']}"
                need[key] = max(need.get(key, 0), e["t1"] - e["t0"] + 1.0)
        pg.close()
    b.close()
os.makedirs("assets/m/cut", exist_ok=True)
out = {}
for key, L in sorted(need.items()):
    vid, ms = key.split("@")
    dst = f"assets/m/cut/{vid}_{ms.replace('.', 'p')}.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", ms, "-i", f"assets/m/{vid}.mp4", "-t", f"{L:.2f}", "-an", "-c:v", "libx264",
                    "-preset", "veryfast", "-crf", "16", "-pix_fmt", "yuv420p", "-r", "30", "-g", "15", "-movflags", "+faststart", dst], check=True)
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst]).decode())
    out[key] = {"src": dst, "d": round(d, 2)}
    print(key, "->", dst, round(d, 2), "s")
open("assets/cuts.js", "w").write("window.MEDIA_CUTS = " + json.dumps(out, indent=0) + ";\n")
print(len(out), "cuts")
