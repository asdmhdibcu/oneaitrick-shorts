"""Contact sheet from a folder of HyperFrames snapshots (at-Ts.png). Usage: python3 sheet.py DIR [cols]"""
import glob, re, sys
from PIL import Image, ImageDraw
d = sys.argv[1]; cols = int(sys.argv[2]) if len(sys.argv) > 2 else 3
fs = sorted(glob.glob(f"{d}/at-*.png"), key=lambda f: float(re.search(r"at-([\d.]+)s", f).group(1)))
W, H = 640, 360
rows = (len(fs) + cols - 1) // cols
sh = Image.new("RGB", (cols * W, rows * (H + 22)), "#222"); dr = ImageDraw.Draw(sh)
for i, f in enumerate(fs):
    x, y = (i % cols) * W, (i // cols) * (H + 22)
    sh.paste(Image.open(f).convert("RGB").resize((W, H)), (x, y)); dr.text((x + 6, y + H + 4), re.search(r"at-([\d.]+)s", f).group(1) + "s", fill="#fff")
sh.save(f"{d}/sheet.png"); print(f"{d}/sheet.png", len(fs))
