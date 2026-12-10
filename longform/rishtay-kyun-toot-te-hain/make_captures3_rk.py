"""Stage-3 evidence cards (Muse's captures, 10 Dec): each card = the page's title/byline crop, then the key sentence crop(s)
from the same document, joined by an excerpt marker; highlight boxes are found from tesseract word boxes, never typed.
Usage: python3 -I make_captures3_rk.py OCRDIR   (OCRDIR holds the 150 dpi page PNGs + tesseract TSVs: PID-N.png/.tsv)
Writes assets/pages/P*.png + .json (w, h, hl: {key: [x0,y0,x1,y1] as 0..1})."""
import csv, json, os, sys
from PIL import Image, ImageDraw
D = sys.argv[1].rstrip("/") + "/"
W = 1000


def words(page):
    return [r for r in csv.DictReader(open(D + page + ".tsv"), delimiter="\t", quoting=csv.QUOTE_NONE) if r["text"].strip()]


def span(page, box, first, last, k=1):
    """bbox (page px) from the k-th line-word `first` to the next `last` on the same line, inside box"""
    ws = [w for w in words(page) if box[0] <= int(w["left"]) and int(w["left"]) + int(w["width"]) <= box[2] + 4 and box[1] <= int(w["top"]) <= box[3]]
    c = 0
    for i, w in enumerate(ws):
        if w["text"] == first:
            c += 1
            if c < k: continue
            for j in range(i, len(ws)):
                if ws[j]["line_num"] != w["line_num"] or ws[j]["block_num"] != w["block_num"]: break
                if ws[j]["text"] == last:
                    sel = ws[i:j + 1]
                    return (min(int(x["left"]) for x in sel) - 3, min(int(x["top"]) for x in sel) - 4, max(int(x["left"]) + int(x["width"]) for x in sel) + 3, max(int(x["top"]) + int(x["height"]) for x in sel) + 5)
    raise SystemExit(f"highlight not found: {page} {first}..{last}")


def card(name, parts, hls):
    """parts: [(page, box)], first is the header; hls: {key: (part_index, first, last, k)}"""
    ims = []
    for page, box, *fl in parts:
        im = Image.open(D + page + ".png").convert("RGB").crop(box); s = (W - 24) / im.width
        ims.append((im.resize((W - 24, round(im.height * s)), Image.LANCZOS), s, page, box, bool(fl)))
    H = 16 + sum(i[0].height for i in ims) + 14 + 4 + 18 + max(0, len(ims) - 2) * 30 + 30 + 16
    out = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(out); y = 16; pos = []
    for n, (im, s, page, box, nomark) in enumerate(ims):
        if n == 1:
            d.rectangle((12, y + 6, W - 12, y + 9), fill=(17, 17, 17)); y += 4 + 18 + 14
        elif n > 1 and not nomark:
            for kk in range(3): d.ellipse((W // 2 - 22 + kk * 20 - 3, y + 12, W // 2 - 22 + kk * 20 + 3, y + 18), fill=(150, 150, 150))
            y += 30
        out.paste(im, (12, y)); pos.append((12, y, s)); y += im.height
    out = out.crop((0, 0, W, y + 16)); H = y + 16
    R = {}
    for key, (pi, a, b, k) in hls.items():
        page, box = parts[pi][:2]; x0, y0, x1, y1 = span(page, box, a, b, k); ox, oy, s = pos[pi]
        R[key] = [round((ox + (x0 - box[0]) * s) / W, 4), round((oy + (y0 - box[1]) * s) / H, 4), round((ox + (x1 - box[0]) * s) / W, 4), round((oy + (y1 - box[1]) * s) / H, 4)]
    os.makedirs("assets/pages", exist_ok=True)
    out.save(f"assets/pages/{name}.png"); json.dump({"w": W, "h": H, "hl": R}, open(f"assets/pages/{name}.json", "w")); print(name, W, H, R)


card("P3_PSSR", [("P3_PSSR-1", (95, 270, 1185, 478)), ("P3_PSSR-1", (95, 1252, 1185, 1334))],
     {"resort": (1, "as", "last", 1), "untenable": (1, "resort", "untenable.", 1)})
card("P4_PUBMED", [("P4_PUBMED-1", (70, 285, 1200, 470)), ("P4_PUBMED-1", (70, 634, 1200, 805))],
     {"c124": (1, "124", "couples", 1), "m3": (1, "outcome", "minutes", 1)})
card("P5_UMT", [("P5_UMT-02", (140, 112, 905, 181)), ("P5_UMT-02", (140, 421, 905, 683))],
     {"n300": (1, "N", "individuals", 1), "neg": (1, "negatively", "with", 1), "sat": (1, "marital", "satisfaction.", 1)})
card("P6_TRIBUNE", [("P6_TRIBUNE-1", (100, 535, 900, 745)), ("P6_TRIBUNE-2", (100, 748, 900, 852))],
     {"apps": (1, "Facebook,", "Messenger,", 1), "night": (1, "exchanging", "night.", 1)})
card("P7_PU2026", [("P7_PU2026-01", (140, 145, 900, 326)), ("P7_PU2026-01", (140, 505, 900, 541)), ("P7_PU2026-01", (140, 968, 900, 1036))],
     {"n486": (1, "486", "women", 1), "joint": (2, "joint", "greater", 1), "sat": (2, "marital", "satisfaction.", 1)})
card("P8_PJPR", [("P8_PJPR-1", (95, 700, 1180, 1010)), ("P8_PJPR-1", (95, 1262, 1180, 1340)), ("P8_PJPR-1", (95, 1543, 1180, 1588)), ("P8_PJPR-2", (95, 60, 1180, 140), "nomark")],
     {"n12": (1, "12", "women", 1), "hap1": (3, "They", "be", 1), "hap2": (3, "happier", "than", 1)})
card("P9_THENEWS", [("P9_THENEWS-2", (75, 88, 700, 180)), ("P9_THENEWS-3", (75, 655, 625, 835))],
     {"y23": (1, "reportedly", "2023,", 1), "y24": (1, "increased", "2024,", 1), "y25": (1, "exceeded", "2025.", 1)})
card("P10_MFLO", [("P10_MFLO-04", (285, 680, 1065, 803)), ("P10_MFLO-04", (285, 970, 1065, 1258))],
     {"ninety": (1, "ninety", "days", 1), "arb": (1, "Arbitration", "Council", 1), "rec": (1, "bringing", "reconciliation,", 1)})
