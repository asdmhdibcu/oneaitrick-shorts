"""Frame grid pulled from a rendered file: python3 -I framegrid.py IN.mp4 OUT.jpg STEP [cols]"""
import subprocess, sys
from PIL import Image, ImageDraw
src, out, step = sys.argv[1], sys.argv[2], float(sys.argv[3]); cols = int(sys.argv[4]) if len(sys.argv) > 4 else 5
dur = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", src]).decode())
ts = [round(t * step + step / 2, 2) for t in range(int(dur / step))]
W, H = 384, 216
sh = Image.new("RGB", (cols * W, ((len(ts) + cols - 1) // cols) * (H + 18)), "#222"); d = ImageDraw.Draw(sh)
for i, t in enumerate(ts):
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", src, "-frames:v", "1", "-vf", f"scale={W}:{H}", "/tmp/_fg.jpg"], check=True)
    x, y = (i % cols) * W, (i // cols) * (H + 18); sh.paste(Image.open("/tmp/_fg.jpg"), (x, y)); d.text((x + 4, y + H + 3), f"{int(t//60)}:{t%60:04.1f}", fill="#fff")
sh.save(out, quality=85); print(out, len(ts))
