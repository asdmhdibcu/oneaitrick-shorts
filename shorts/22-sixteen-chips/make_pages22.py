"""Short #22: page strips from the real PDFs (the creator's asset pack in work/src/, git-ignored).

Each strip is the lines that hold one sentence, rendered at 216 dpi straight from the PDF (no ads, no player bars, no
masthead), with the words that matter marked in lime behind the text. Writes work/pages/<name>.png and
work/pages/<name>.json (the marked boxes, in strip pixels, for the camera).
Usage: python3 make_pages22.py
"""
import html
import json
import os
import re
import subprocess

from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, OUT = os.path.join(HERE, "work/src"), os.path.join(HERE, "work/pages")
DPI = 216
CNBC = "cnbc-nvidia-china-iran-satellite-attack-2026-12-03.pdf"
STATE = "state-dept-fact-sheet-2026-05-08.pdf"
FT = "scenes-assets/ft-tee01b-investigation-2026-04-15.pdf"
PAPER = "cgeartheye-arxiv-2507.00356.pdf"

# name: (pdf, whole text to crop, the part to mark or None)
STRIPS = {
    "cnbc_legal": (CNBC, "The Nvidia chips in question were legal to sell in China during parts of 2022 and 2023 for commercial use, but were prohibited to export if the end user was a military entity.",
                   "legal to sell in China during parts of 2022 and 2023 for commercial use, but were prohibited to export if the end user was a military entity."),
    "cnbc_unclear": (CNBC, "It isn't clear when the chips involved in training the satellite's AI were purchased.", "It isn't clear when the chips involved in training the satellite's AI were purchased."),
    "cnbc_nvidia": (CNBC, "In a statement to CNBC, Nvidia said that the A800 chip is a four-generation-old product that Nvidia has not sold since 2023, the year it was put under export controls. The chips were delivered to customers in China in compliance with U.S. export controls, the company said.",
                    "The chips were delivered to customers in China in compliance with U.S. export controls,"),
    "cnbc_china": (CNBC, "The Chinese Foreign Ministry denied the FT report, calling it untrue.", "The Chinese Foreign Ministry denied the FT report, calling it untrue."),
    "state_line": (STATE, "Chang Guang Satellite Technology Co., Ltd. (Chang Guang) is a China-based commercial satellite company that has collected satellite imagery of U.S. and allied military facilities to support Iranian imagery requests during Operation Epic Fury.",
                   "has collected satellite imagery of U.S. and allied military facilities to support Iranian imagery requests during Operation Epic Fury."),
    "ft_earth_eye": (FT, "TEE-01B was built and launched by Earth Eye Co, a Chinese company that says it offers “in-orbit delivery”,",
                     "TEE-01B was built and launched by Earth Eye Co,"),
    "ft_head": (FT, "Iran used Chinese spy satellite to target US bases Leaked documents show IRGC secretly acquired system and used it to guide strikes during war in March", None),
    "ft_docs": (FT, "The records show the satellite, known as TEE-01B, was acquired by the Islamic Revolutionary Guard Corps’ Aerospace Force in late 2024 after it was launched into space from China.",
                "was acquired by the Islamic Revolutionary Guard Corps’ Aerospace Force in late 2024"),
    "p16": (PAPER, "The experiment was conducted over 150 days using 16 NVIDIA A800 GPUs (80GB), with the hardware environment detailed in Table 2.",
            "The experiment was conducted over 150 days using 16 NVIDIA A800 GPUs (80GB),"),
}


def norm(t):
    t = html.unescape(t).replace("’", "'").replace("“", '"').replace("”", '"')
    return re.sub(r"[^a-z0-9]", "", t.lower())


def bbox_words(pdf):
    out = subprocess.run(["pdftotext", "-bbox", os.path.join(SRC, pdf), "-"], capture_output=True, text=True, check=True).stdout
    pages, cur = [], None
    for line in out.splitlines():
        m = re.search(r'<page width="([\d.]+)" height="([\d.]+)"', line)
        if m:
            cur = {"w": float(m.group(1)), "h": float(m.group(2)), "words": []}
            pages.append(cur)
            continue
        m = re.search(r'xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">(.*)</word>', line)
        if m and cur is not None:
            cur["words"].append((float(m.group(1)), float(m.group(2)), float(m.group(3)), float(m.group(4)), m.group(5)))
    return pages


def find_run(words, text):
    target = norm(text)
    for i in range(len(words)):
        acc = ""
        for j in range(i, min(len(words), i + 200)):
            acc += norm(words[j][4])
            if not target.startswith(acc):
                break
            if acc == target:
                return i, j
    return None


def strip(name, pdf, whole, mark):
    pages = bbox_words(pdf)
    for pi, pg in enumerate(pages):
        r = find_run(pg["words"], whole)
        if r:
            break
    else:
        raise SystemExit(f"{name}: sentence not found in {pdf}")
    i, j = r
    run = pg["words"][i:j + 1]
    sc = DPI / 72.0
    x0 = min(w[0] for w in run) - 14
    y0 = min(w[1] for w in run) - 10
    x1 = max(w[2] for w in run) + 14
    y1 = max(w[3] for w in run) + 12
    # whole lines: widen to the text column of those lines
    ry0, ry1 = min(w[1] for w in run), max(w[3] for w in run)
    linewords = [w for w in pg["words"] if ry0 - 2 <= (w[1] + w[3]) / 2 <= ry1 + 2]
    x0 = min(x0, min(w[0] for w in linewords) - 14)
    x1 = max(x1, max(w[2] for w in linewords) + 14)
    tmp = os.path.join(OUT, f"_{name}")
    subprocess.run(["pdftoppm", "-r", str(DPI), "-f", str(pi + 1), "-l", str(pi + 1), "-png", "-singlefile",
                    os.path.join(SRC, pdf), tmp], check=True)
    page = Image.open(tmp + ".png").convert("RGB")
    os.remove(tmp + ".png")
    box = (int(x0 * sc), int(y0 * sc), int(x1 * sc), int(y1 * sc))
    im = page.crop(box)
    # blank anything inside the crop that isn't part of these lines (other columns, ads)
    keep = Image.new("L", im.size, 0)
    dk = ImageDraw.Draw(keep)
    for w in linewords:
        dk.rectangle([(w[0] - x0) * sc - 6, (w[1] - y0) * sc - 6, (w[2] - x0) * sc + 6, (w[3] - y0) * sc + 6], fill=255)
    white = Image.new("RGB", im.size, (255, 255, 255))
    im = Image.composite(im, white, keep)
    marks = []
    if mark:
        r2 = find_run(pg["words"], mark)
        assert r2, f"{name}: mark not found"
        hl = Image.new("RGB", im.size, (255, 255, 255))
        dh = ImageDraw.Draw(hl)
        lines = {}
        for w in pg["words"][r2[0]:r2[1] + 1]:
            key = round((w[1] + w[3]) / 2 / 4)
            b = lines.setdefault(key, [w[0], w[1], w[2], w[3]])
            b[0], b[1], b[2], b[3] = min(b[0], w[0]), min(b[1], w[1]), max(b[2], w[2]), max(b[3], w[3])
        for w in lines.values():
            b = [(w[0] - x0) * sc - 8, (w[1] - y0) * sc - 4, (w[2] - x0) * sc + 8, (w[3] - y0) * sc + 5]
            dh.rounded_rectangle(b, radius=8, fill=(214, 255, 120))
            marks.append([round(v) for v in b])
        from PIL import ImageChops
        im = ImageChops.multiply(im, hl)
    im.save(os.path.join(OUT, f"{name}.png"))
    json.dump({"size": im.size, "marks": marks, "page": pi + 1}, open(os.path.join(OUT, f"{name}.json"), "w"))
    print(name, "page", pi + 1, im.size, len(marks), "marked words")


def main():
    os.makedirs(OUT, exist_ok=True)
    for name, (pdf, whole, mark) in STRIPS.items():
        strip(name, pdf, whole, mark)
    # whole paper pages for the paper shots (page 10 of the PDF is printed page 16, the hardware line)
    for n in (1, 6, 10):
        subprocess.run(["pdftoppm", "-r", "150", "-f", str(n), "-l", str(n), "-png", "-singlefile", os.path.join(SRC, PAPER),
                        os.path.join(OUT, f"paper{n}")], check=True)


if __name__ == "__main__":
    main()
