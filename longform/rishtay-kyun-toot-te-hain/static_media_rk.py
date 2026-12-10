"""Clip cuts and static <video> tags for the pages (HyperFrames 0.8.162 renders frames only for video tags present in
the HTML, and honours a start offset reliably only from 0).

Usage: python3 -I static_media_rk.py [PAGE ...]   (then python3 -I prep_full.py again so the tags are written in)
1. every clip window that starts past 0 s gets a trimmed copy in assets/m/cut/ and an entry in assets/cuts.js;
2. every page's video tags (id, timing, source) are saved to assets/vids/PAGE.html.
"""
import glob, json, os, subprocess, sys
from playwright.sync_api import sync_playwright
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
pages = sys.argv[1:] or [f"c{k}" for k in range(7)]
MED = json.loads(open("assets/media.js").read().split("=", 1)[1].rstrip().rstrip(";"))


def load(p):
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=exe, args=["--allow-file-access-from-files"])
        pg = b.new_page(viewport={"width": 1920, "height": 1080}); pg.goto("file://" + os.path.abspath(f"{p}.html"), wait_until="load"); pg.wait_for_timeout(1500)
        if pg.title().startswith("BUILD_ERROR"):
            raise SystemExit(p + ": " + pg.title())
        muse = json.loads(pg.get_attribute("body", "data-muse") or "[]")
        tags = pg.evaluate("""[...document.querySelectorAll('video')].map(v => { const c = v.cloneNode(false); c.removeAttribute('style'); c.removeAttribute('class'); c.className = 'clip mfill'; return c.outerHTML; })""")
        b.close()
    return muse, tags


cuts = json.loads(open("assets/cuts.js").read().split("=", 1)[1].rstrip().rstrip(";")) if os.path.exists("assets/cuts.js") else {}
os.makedirs("assets/m/cut", exist_ok=True); os.makedirs("assets/vids", exist_ok=True)
for p in pages:
    muse, _ = load(p)
    for e in muse:
        if e.get("ms") and e["id"] in MED and MED[e["id"]].get("v"):
            key = f"{e['id']}@{e['ms']}"; L = e["t1"] - e["t0"] + 1.2
            dst = f"assets/m/cut/{e['id']}_{str(e['ms']).replace('.', 'p')}.mp4"
            if key not in cuts or cuts[key]["d"] < L - 0.05:
                subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(e["ms"]), "-i", MED[e["id"]]["src"], "-t", f"{L:.2f}", "-an", "-c:v", "libx264", "-preset", "veryfast",
                                "-crf", "16", "-pix_fmt", "yuv420p", "-r", "30", "-g", "15", "-movflags", "+faststart", dst], check=True)
                d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", dst]).decode())
                cuts[key] = {"src": dst, "d": round(d, 2)}; print("cut", key, round(d, 2))
open("assets/cuts.js", "w").write("window.MEDIA_CUTS = " + json.dumps(cuts) + ";\n")
for p in pages:
    _, tags = load(p)
    open(f"assets/vids/{p}.html", "w").write("".join(tags)); print(p, len(tags), "video tags")
