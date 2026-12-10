"""Contact sheet of a rendered draft: one frame every STEP seconds, labelled with its time and chapter.
Usage: python3 -I make_contact_rk.py VIDEO OUT.jpg [STEP=6] [COLS=8]"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
V, OUT = sys.argv[1], sys.argv[2]
STEP = float(sys.argv[3]) if len(sys.argv) > 3 else 6.0
COLS = int(sys.argv[4]) if len(sys.argv) > 4 else 8
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", V]).decode())
plan = json.load(open("work/plan.json")); names = ["Cold open", "Ch.1 Ana", "Ch.2 Mobile", "Ch.3 Ghar walay", "Ch.4 Paisay/Khamoshi", "Ch.5 Bachao", "Recap"]
edges, t = [], 0.0
for k in range(7): edges.append(t); t += plan[f"c{k}"]["dur"]
chap = lambda x: names[max(i for i, e in enumerate(edges) if e <= x + 1e-6)]
tmp = tempfile.mkdtemp()
subprocess.run(["ffmpeg", "-v", "error", "-i", V, "-vf", f"fps=1/{STEP},scale=320:180", f"{tmp}/f%04d.png"], check=True)
fr = sorted(os.listdir(tmp)); W, H, PAD = 320, 180, 22
rows = (len(fr) + COLS - 1) // COLS
sheet = Image.new("RGB", (COLS * W, rows * (H + PAD)), (18, 18, 22)); d = ImageDraw.Draw(sheet)
try: font = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 13)
except Exception: font = ImageFont.load_default()
for i, f in enumerate(fr):
    x, y = (i % COLS) * W, (i // COLS) * (H + PAD); tt = i * STEP
    sheet.paste(Image.open(f"{tmp}/{f}"), (x, y + PAD))
    d.text((x + 4, y + 4), f"{int(tt // 60)}:{tt % 60:04.1f}  {chap(tt)}", fill=(200, 255, 77), font=font)
sheet.save(OUT, quality=82); print(OUT, len(fr), "frames", sheet.size)
