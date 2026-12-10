"""Stitch the real page captures (stage-2 pack, Express Tribune) into evidence cards: masthead logo + headline, deck and
byline + the one figures paragraph, with an excerpt marker between. The ad over each story photo and the capture-date
line under the masthead are left out. Highlight boxes come from tesseract word boxes on the same captures.
Usage: python3 -I make_captures_rk.py CAPTURE_DIR   -> assets/pages/*.png + *.json (w, h, highlight boxes 0..1)"""
import json, os, sys
from PIL import Image, ImageDraw
C = sys.argv[1].rstrip("/") + "/"
os.makedirs("assets/pages", exist_ok=True)


def card(name, p1, p2, head_box, para_box, hls):
    logo = p1.crop((396, 10, 662, 86)); head = p1.crop(head_box); para = p2.crop(para_box)
    W, pad = 760, 12
    H = 18 + logo.height + 14 + 4 + 22 + head.height + 10 + 30 + para.height + 18
    im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
    y = 18; im.paste(logo, ((W - logo.width) // 2, y)); y += logo.height + 14
    d.rectangle((pad, y, W - pad, y + 3), fill=(17, 17, 17)); y += 4 + 22
    im.paste(head, (pad, y)); y += head.height + 10
    for k in range(3):
        d.ellipse((W // 2 - 22 + k * 20 - 3, y + 12, W // 2 - 22 + k * 20 + 3, y + 18), fill=(150, 150, 150))
    y += 30; fy = y; im.paste(para, (pad, fy))
    im.save(f"assets/pages/{name}.png")
    R = {k: [round((pad + (x0 - para_box[0])) / W, 4), round((fy + (y0 - para_box[1])) / H, 4), round((pad + (x1 - para_box[0])) / W, 4), round((fy + (y1 - para_box[1])) / H, 4)]
         for k, (x0, y0, x1, y1) in hls.items()}
    json.dump({"w": W, "h": H, "hl": R}, open(f"assets/pages/{name}.json", "w")); print(name, W, H, R)


L1 = Image.open(C + "tribune-lahore-khula-2025-06-18-1.png").convert("RGB"); L2 = Image.open(C + "tribune-lahore-khula-2025-06-18-2.png").convert("RGB")
card("P_LAHORE_KHULA", L1, L2, (12, 360, 750, 584), (10, 1198, 750, 1394), {"y2021": (363, 1238, 700, 1260), "y2024": (376, 1270, 612, 1294)})
R1 = Image.open(C + "tribune-rawalpindi-sulah-2025-04-05-1.png").convert("RGB"); R2 = Image.open(C + "tribune-rawalpindi-sulah-2025-04-05-2.png").convert("RGB")
card("P_RWP_SULAH", R1, R2, (12, 612, 750, 808), (10, 1058, 750, 1096), {"s55": (220, 1063, 410, 1088)})
card("P_RWP_SOCIAL", R1, R2, (12, 612, 750, 808), (10, 1110, 750, 1205), {"fb": (517, 1116, 714, 1141), "tt": (13, 1148, 74, 1173)})
