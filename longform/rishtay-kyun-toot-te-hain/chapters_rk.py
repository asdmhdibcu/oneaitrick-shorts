"""YouTube chapter times from the final timing: each chapter starts where its English chapter card starts (the reset at the
end of the page before), page starts from the rendered lengths when renders exist. Usage: python3 -I chapters_rk.py"""
import glob, json, os, subprocess
from playwright.sync_api import sync_playwright
plan = json.load(open("work/plan.json")); pages = [f"c{k}" for k in range(7)]
TITLES = ["Why do relationships break? (a small test)", "Ego vs love", "Mobile & comparison", "Family pressure",
          "Money, fatigue, silence", "How to save it: three habits", "Recap & SULAH"]
off, t = {}, 0.0
for p in pages:
    d = plan[p]["dur"]; r = f"renders/{p}.mp4"
    if os.path.exists(r):
        n = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", r], capture_output=True, text=True).stdout.strip()
        if n: d = int(n) / 30
    off[p] = t; t += d
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
starts = [0.0]
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path=exe, args=["--allow-file-access-from-files"])
    for p in pages[:-1]:
        pg = b.new_page(viewport={"width": 1920, "height": 1080}); pg.goto("file://" + os.path.abspath(f"{p}.html"), wait_until="load"); pg.wait_for_timeout(1000)
        ph = max(e["t"] for e in pg.evaluate("window.__SFX || []") if e["type"] == "phrase")
        starts.append(off[p] + ph); pg.close()
    b.close()
for s, ti in zip(starts, TITLES):
    print(f"{int(s // 60)}:{int(s % 60):02d} {ti}")
print(f"total {int(t // 60)}:{t % 60:04.1f}")
