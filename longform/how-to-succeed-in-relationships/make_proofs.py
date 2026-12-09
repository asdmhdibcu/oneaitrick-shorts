"""Proof crops for the evidence beats: one sentence from each real page, rendered from the PDFs in Asad's stage-2 pack.

Usage: python3 -I make_proofs.py PACKDIR
For each proof: find the phrase in the PDF (pdftotext -bbox), render that page at 3x, crop a band around the sentence,
and record where the highlight words sit (as fractions of the crop) in assets/proofs.js for the engine's highlight sweep.
Output: assets/m/PR_*.png and assets/proofs.js (window.PROOFS = {id: {src, w, h, hl: [[x0, y0, x1, y1], ...], src_line}}).
"""
import html
import json
import os
import re
import subprocess
import sys

from PIL import Image

PACK = sys.argv[1]
OUT = "assets/m"
os.makedirs(OUT, exist_ok=True)
SC = {"PR_KD": 6.0, "PR_YOUTUBE": 6.0, "PR_MACBETH": 4.0}  # render scale per proof (3.0 = 216 dpi)

# id: (pdf, phrase that locates the sentence, highlight phrase, lines of context above, below, source line)
PROOFS = {
    "PR_GUINNESS": ("captures/guinness-record.pdf", "with 110,789,073 views, and was achieved by", "110,789,073 views", 1, 2, "GUINNESS WORLD RECORDS · VERIFIED 20 AUG 2024"),
    "PR_YOUTUBE": ("captures/youtube-episode-page.pdf", "167,636,575 views Nov 16, 2022", "167,636,575 views", 0, 0, "YOUTUBE · CHECKED 9 DEC 2026"),
    "PR_KD": ("kruger-dunning-1999.pdf", "12th percentile, they estimated themselves to be in the 62nd.", "12th percentile, they estimated themselves to be in the 62nd.", 1, 0, "KRUGER & DUNNING · J PERS SOC PSYCHOL · 1999"),
    "PR_MACBETH": ("captures/macbeth-gumley-2012.pdf", "compassion and psychopathology of r=-0.54", "r=-0.54", 1, 0, "MACBETH & GUMLEY · CLIN PSYCHOL REV · 2012"),
    "PR_MANN": ("captures/mann-2022.pdf", "pooled adjusted odds ratio of 2.33 (95% CI 1.62–3.34)", "2.33 (95% CI 1.62–3.34)", 0, 2, "MANN ET AL. · SOC PSYCHIATRY PSYCHIATR EPIDEMIOL · 2022"),
    "PR_HOLT": ("captures/holt-lunstad-2010.pdf", "Across 148 studies (308,849 participants), the random effects weighted average effect size was OR = 1.50", "OR = 1.50", 0, 2, "HOLT-LUNSTAD, SMITH & LAYTON · PLOS MEDICINE · 2010"),
}


def norm(s):
    return re.sub(r"[^a-z0-9.,%=–\-]", "", s.lower().replace("−", "-")).rstrip(".,;:")


def words(pdf):
    raw = subprocess.run(["pdftotext", "-bbox", pdf, "-"], capture_output=True, text=True).stdout
    pages = []
    for pg in re.findall(r"<page width=\"([\d.]+)\" height=\"([\d.]+)\">(.*?)</page>", raw, re.S):
        W, H, body = float(pg[0]), float(pg[1]), pg[2]
        ws = [(float(a), float(b), float(c), float(d), html.unescape(t)) for a, b, c, d, t in
              re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*?)</word>', body)]
        pages.append((W, H, ws))
    return pages


def find(pages, phrase):
    toks = [norm(t) for t in phrase.split()]
    for pi, (W, H, ws) in enumerate(pages):
        ns = [norm(w[4]) for w in ws]
        for i in range(len(ws) - len(toks) + 1):
            if all(ns[i + j] == toks[j] for j in range(len(toks))):
                return pi, ws[i:i + len(toks)]
    raise SystemExit(f"not found: {phrase}")


man = {}
for pid, (pdf, loc, hi, up, down, src_line) in PROOFS.items():
    pages = words(os.path.join(PACK, pdf))
    pi, seg = find(pages, loc)
    W, H, ws = pages[pi]
    _, hseg = find([pages[pi]], hi)
    # whole text lines only: group the page's words into lines, take the sentence's lines plus `up` above and `down` below
    xl, xr = min(w[0] for w in seg) - 400, max(w[2] for w in seg) + 400
    mh = sorted(w[3] - w[1] for w in seg)[len(seg) // 2]
    col = sorted([w for w in ws if w[2] > xl and w[0] < xr and (w[3] - w[1]) < 2.2 * mh and (w[2] - w[0]) < 40 * mh], key=lambda w: w[1])
    rows = []
    for w in col:
        if rows and abs(w[1] - rows[-1][0]) < mh * 0.5:
            rows[-1][1].append(w)
        else:
            rows.append([w[1], [w]])
    first = next(i for i, r in enumerate(rows) if seg[0] in r[1])
    last = next(i for i, r in enumerate(rows) if seg[-1] in r[1])
    a, b = max(0, first - up), min(len(rows) - 1, last + down)
    band = [w for r in rows[a:b + 1] for w in r[1]]
    top, bot = min(w[1] for w in band), max(w[3] for w in band)
    gap_up = (top - max(w[3] for w in rows[a - 1][1])) if a > 0 else 12
    gap_dn = (min(w[1] for w in rows[b + 1][1]) - bot) if b + 1 < len(rows) else 12
    y0, y1 = top - max(1.5, gap_up * 0.22), bot + max(1.5, gap_dn * 0.22)
    x0 = max(0, min(w[0] for w in band) - 14)
    x1 = min(W, max(w[2] for w in band) + 14)
    SCALE = SC.get(pid, 3.0)
    png = f"/tmp/proof_{pid}"
    subprocess.run(["pdftoppm", "-f", str(pi + 1), "-l", str(pi + 1), "-r", str(int(72 * SCALE)), "-png", "-singlefile", os.path.join(PACK, pdf), png], check=True)
    im = Image.open(png + ".png").convert("RGB")
    box = [int(v * SCALE) for v in (x0, y0, x1, y1)]
    crop = im.crop(box)
    # trim slivers of cut-off neighbouring lines at the top and bottom edges
    import numpy as np
    g = np.asarray(crop.convert("L"), dtype=float)
    ink = (g < 150).sum(1) > 0
    runs, i = [], 0
    while i < len(ink):
        j = i
        while j < len(ink) and ink[j] == ink[i]:
            j += 1
        runs.append((bool(ink[i]), i, j)); i = j
    texts = [r for r in runs if r[0]]
    if texts:
        mh_px = sorted(r[2] - r[1] for r in texts)[len(texts) // 2]
        top_cut, bot_cut = 0, len(ink)
        if texts[0][1] == 0 and texts[0][2] - texts[0][1] < 0.6 * mh_px:
            top_cut = texts[0][2]
        if texts[-1][2] == len(ink) and texts[-1][2] - texts[-1][1] < 0.6 * mh_px:
            bot_cut = texts[-1][1]
        if top_cut or bot_cut < len(ink):
            box = [box[0], box[1] + top_cut, box[2], box[1] + bot_cut]
            crop = im.crop(box)
    crop.save(f"{OUT}/{pid}.png")
    cw, ch = crop.size
    # highlight rectangles, one per line of the highlight phrase
    lines = {}
    for w in hseg:
        key = round(w[1])
        lines.setdefault(key, []).append(w)
    hl = []
    for ln in lines.values():
        hl.append([round((min(w[0] for w in ln) * SCALE - box[0]) / cw, 4), round((min(w[1] for w in ln) * SCALE - box[1]) / ch, 4),
                   round((max(w[2] for w in ln) * SCALE - box[0]) / cw, 4), round((max(w[3] for w in ln) * SCALE - box[1]) / ch, 4)])
    man[pid] = {"src": f"assets/m/{pid}.png", "w": cw, "h": ch, "hl": hl, "src_line": src_line, "page": pi + 1}
    print(pid, "page", pi + 1, "crop", cw, "x", ch, "highlights", len(hl))
open("assets/proofs.js", "w").write("window.PROOFS=" + json.dumps(man) + ";")
