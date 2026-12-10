"""Render a 3D sequence from per-frame params: python3 -I render_seq.py OUT.mp4 "query" FRAMES.json
FRAMES.json is a list of param objects (one per frame, 30 fps) passed to window.SETP; the scene is built once."""
import json, os, subprocess, sys, tempfile, time
from playwright.sync_api import sync_playwright

here = os.path.dirname(os.path.abspath(__file__))
out, q, frames = sys.argv[1], sys.argv[2], json.load(open(sys.argv[3]))
tmp = tempfile.mkdtemp(prefix="seq_")
t0 = time.time()
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-angle=swiftshader", "--enable-unsafe-swiftshader", "--ignore-gpu-blocklist", "--allow-file-access-from-files"])
    pg = b.new_page(viewport={"width": 1920, "height": 1080})
    pg.goto("file://" + os.path.join(here, "frame.html") + "?" + q + "#plate")
    pg.wait_for_function("window.READY !== undefined", timeout=600000)
    for i, fr in enumerate(frames):
        pg.evaluate("(o) => window.SETP(o)", fr)
        pg.screenshot(path=f"{tmp}/f{i:04d}.jpg", type="jpeg", quality=94)
    b.close()
subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "30", "-i", f"{tmp}/f%04d.jpg", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16",
                "-pix_fmt", "yuv420p", "-g", "15", "-movflags", "+faststart", out], check=True)
subprocess.run(["rm", "-rf", tmp])
print(out, len(frames), "frames", f"{time.time() - t0:.0f}s", flush=True)
