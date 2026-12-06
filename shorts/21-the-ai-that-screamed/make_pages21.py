"""Short #21: the page strips the thumb scrolls on the phone, cut from the creator's Safari PDFs (src/*.pdf), and the
Nuance Labs logo for the chips.

Each strip is a column of crops from one article stacked top to bottom, with every ad, print header/footer, sticky bar
and embed control cropped out (CLAUDE.md: no ads or browser chrome). The Root's subhead is left out with its ad (it
names a debate the short leaves out on purpose, BRIEF.md). Crops are in 150 dpi page pixels.
Usage: python3 make_pages21.py   -> work/strips/{nuance,complex,root}.png, assets/logos/nuance.png
"""
import os
import subprocess

import numpy as np
from PIL import Image

X0, X1 = 90, 1150                     # the text column on every page
STRIPS = {
    "nuance": [("nuance", 1, 60, 680),      # logo, title, date, "built on Nuplex 1.0", the links (stops above the YouTube embed)
               ("nuance", 6, 500, 1572),    # "intentionally limited": always know it's an AI, never claims to be human ... heading
               ("nuance", 7, 112, 770)],    # What Emma can't do yet: confident mistakes, miscount
    "complex": [("complex", 1, 455, 780),   # headline, dek, byline, date (below the black top banner, above the share buttons)
                ("complex", 1, 905, 1500),  # the article's picture: the Nuance Labs logo on a phone
                ("complex", 4, 70, 460)],   # Kai Cenat: the colour of his hoodie
    "root": [("goffney", 1, 965, 1208),     # NEWS, the headline (the ad above and the subhead below cut away)
             ("goffney", 1, 1345, 1398),    # byline, date
             ("goffney", 2, 78, 668),       # the photo: Emma (left) and Courtney Goffney (right), with its caption
             ("goffney", 9, 78, 588)],      # her request: race, religion, politics off limits (the ad below cut away)
}
os.makedirs("work/strips", exist_ok=True)
os.makedirs("work/p150", exist_ok=True)
for name, crops in STRIPS.items():
    parts = []
    for pdf, page, y0, y1 in crops:
        png = f"work/p150/{pdf}-{page:02d}.png"
        if not os.path.exists(png):
            subprocess.run(["pdftoppm", "-r", "150", "-png", "-f", str(page), "-l", str(page), f"src/{pdf}.pdf", f"work/p150/{pdf}"], check=True)
        parts.append(Image.open(png).convert("RGB").crop((X0, y0, X1, y1)))
        parts.append(Image.new("RGB", (X1 - X0, 36), "white"))
    h = sum(p.height for p in parts) + 600          # white run-out below, so the last crop can scroll to the middle
    out = Image.new("RGB", (X1 - X0, h), "white")
    y = 40
    for p in parts:
        out.paste(p, (0, y))
        y += p.height
    out.save(f"work/strips/{name}.png")
    print(name, out.size)

# the Nuance Labs logo, from the top of its own page at 600 dpi, as white on transparent
subprocess.run(["pdftoppm", "-r", "600", "-png", "-f", "1", "-l", "1", "src/nuance.pdf", "work/p600"], check=True)
pg = np.array(Image.open("work/p600-01.png").convert("L")).astype(np.float32)
box = pg[400:700, 380:1600]
ys, xs = np.where(box < 140)
box = box[ys.min() - 8:ys.max() + 9, xs.min() - 8:xs.max() + 9]
a = np.clip((235 - box) / 200, 0, 1)
rgba = np.zeros(box.shape + (4,), np.uint8)
rgba[..., :3] = 255
rgba[..., 3] = (a * 255).astype(np.uint8)
os.makedirs("assets/logos", exist_ok=True)
Image.fromarray(rgba).save("assets/logos/nuance.png")
print("logo", rgba.shape)
