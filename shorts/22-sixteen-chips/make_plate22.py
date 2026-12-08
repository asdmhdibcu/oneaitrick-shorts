"""Short #22: the picture (assets/plate.mp4, 1080x1920, 30 fps, silent), every shot drawn here from the edit list.

The clean template (CLAUDE.md, 8 Dec): clean shots one after another, one simple transition per cut, nothing laid over
them (the word-by-word captions are added in index.html). This short's own look is "Seen from above": everything is
shown straight down, the way a satellite sees it; the Senate hearing is the one shot at eye level.

Shots come from real material (the creator's asset pack in work/src/, page strips from make_pages22.py) and graphics
drawn in code (PIL): the 4x4 chip grid, the globe with its satellites, the 150-day calendar, the quote card, the
2022-2023 timeline, the region map (world-atlas outlines, Natural Earth data), the chain of evidence and the chip's path.
Each frame is graded for the voice's mood (edl22.MOODS): the picture turns when the voice turns.

Usage: python3 make_plate22.py [--from T --to T --out FILE] [--frames t1,t2,...]   (--frames writes stills to work/stills/)
"""
import argparse
import json
import math
import os
import subprocess

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

import edl22 as E

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, PAGES, OUT = os.path.join(HERE, "work/src"), os.path.join(HERE, "work/pages"), os.path.join(HERE, "assets")
FPS, W, H = 30, 1080, 1920
BG = (10, 12, 18)
LIME, RED, INK, MUTED, BLUE, AMBER = (200, 255, 77), (255, 107, 107), (245, 245, 242), (154, 156, 166), (124, 196, 255), (255, 181, 71)
FB = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FX = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
FM = "/usr/share/fonts/opentype/inter/Inter-Medium.otf"
VIS_Y0, VIS_Y1 = 170, 1230          # the visual zone, above the caption band (captions sit at y 1262)
_F = {}


def font(path, size):
    k = (path, size)
    if k not in _F:
        _F[k] = ImageFont.truetype(path, size)
    return _F[k]


def ease(u):
    u = min(max(u, 0.0), 1.0)
    return u * u * (3 - 2 * u)


def eout(u):
    u = min(max(u, 0.0), 1.0)
    return 1 - (1 - u) ** 3


_IMG = {}


def img(path, mode="RGB"):
    k = (path, mode)
    if k not in _IMG:
        _IMG[k] = Image.open(path).convert(mode)
    return _IMG[k]


def S(name):
    return os.path.join(SRC, name)


ASSET = {
    "prince_sultan": S("scenes-assets/prince-sultan-planetlabs.jpg"),
    "jilin_sample": S("scenes-assets/jilin1-sample-imagery-chengdu.jpg"),
    "cg_hq": S("scenes-assets/chang-guang-hq.jpg"),
    "banks_still": S("scenes-assets/banks-holding-cnbc-printout.jpg"),
    "cg_logo": S("chang-guang-logo.png"),
    "nv_logo": S("nvidia-logo-white.png"),
    "a800": S("nvidia-a800-photo.png"),
    "cnbc_head": S("scenes-assets/cnbc-headline.png"),
    "table2": S("scenes-assets/paper-table2-highlight.png"),
    "fig6": S("scenes-assets/fig6-cranes.png"), "fig7": S("scenes-assets/fig7-buildings.png"), "fig8": S("scenes-assets/fig8-change.png"),
}


def asset(name):
    if name in ASSET:
        return ASSET[name]
    return os.path.join(PAGES, name + ".png")


# ---------------------------------------------------------------- shared pieces
_CHIP = None


def chip_rgba():
    """the A800 product photo with its white background keyed out"""
    global _CHIP
    if _CHIP is None:
        im = img(ASSET["a800"])
        a = np.asarray(im).astype(np.int16)
        white = np.min(a, axis=2)
        alpha = np.clip((250 - white) * 12, 0, 255).astype(np.uint8)
        alpha = cv2.GaussianBlur(alpha, (3, 3), 0)
        rgba = np.dstack([np.asarray(im), alpha])
        _CHIP = Image.fromarray(rgba, "RGBA")
    return _CHIP


def bg(col=BG):
    return Image.new("RGB", (W, H), col)


def vignette_dark(im, k=0.55):
    a = np.asarray(im).astype(np.float32)
    yy, xx = np.mgrid[0:H, 0:W]
    r = np.sqrt(((xx - W / 2) / (W * 0.75)) ** 2 + ((yy - 700) / (H * 0.62)) ** 2)
    m = 1 - k * np.clip(r - 0.35, 0, 1)
    return Image.fromarray(np.clip(a * m[..., None], 0, 255).astype(np.uint8))


_VIG = None


def vig(im, k=0.5):
    global _VIG
    if _VIG is None:
        yy, xx = np.mgrid[0:H, 0:W]
        r = np.sqrt(((xx - W / 2) / (W * 0.8)) ** 2 + ((yy - 700) / (H * 0.6)) ** 2)
        _VIG = (1 - np.clip(r - 0.4, 0, 1))[..., None].astype(np.float32)
    a = np.asarray(im).astype(np.float32)
    return Image.fromarray(np.clip(a * (1 - k + k * _VIG), 0, 255).astype(np.uint8))


def text_center(d, y, s, f, fill):
    w = d.textlength(s, font=f)
    d.text(((W - w) / 2, y), s, font=f, fill=fill)


def wrap(d, s, f, maxw):
    words, lines, cur = s.split(), [], ""
    for w in words:
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= maxw:
            cur = t
        else:
            lines.append(cur)
            cur = w
    if cur:
        lines.append(cur)
    return lines


def blur_fill(src, dim=0.35, blur=40):
    """the source covering the frame, blurred and dimmed (behind a boxed picture)"""
    sw, sh = src.size
    sc = max(W / sw, H / sh)
    b = src.resize((int(sw * sc / 8) + 1, int(sh * sc / 8) + 1), Image.BILINEAR).filter(ImageFilter.GaussianBlur(blur / 8))
    b = b.resize((int(sw * sc) + 1, int(sh * sc) + 1), Image.BILINEAR)
    x, y = (b.width - W) // 2, (b.height - H) // 2
    b = b.crop((x, y, x + W, y + H))
    return Image.fromarray((np.asarray(b).astype(np.float32) * dim).astype(np.uint8))


_BF = {}


def window_shot(name, u, cx, cy, z0, z1, wh=1080, y=None):
    """a photo boxed in a window (full width, `wh` tall) over its own blurred fill, slow zoom z0->z1 about (cx, cy)"""
    src = img(asset(name))
    if name not in _BF:
        _BF[name] = blur_fill(src)
    out = _BF[name].copy()
    sw, sh = src.size
    z = z0 + (z1 - z0) * ease(u * 0.92 + 0.04)
    base = max(W / sw, wh / sh)
    sc = base * z
    vw, vh = W / sc, wh / sc
    x0 = min(max(cx * sw - vw / 2, 0), sw - vw)
    y0 = min(max(cy * sh - vh / 2, 0), sh - vh)
    crop = src.resize((W, wh), Image.LANCZOS, box=(x0, y0, x0 + vw, y0 + vh))
    if y is None:
        y = int((VIS_Y0 + VIS_Y1) / 2 - wh / 2)
    out.paste(crop, (0, y))
    return out


HEAD_CROP = {"cnbc_head": (0, 0, 1191, 185), "ft_head": None}


def head_card(name, u):
    """a headline, big, on white across the frame, slow push"""
    strip = img(asset(name))
    box = HEAD_CROP.get(name)
    if box:
        strip = strip.crop(box)
    out = bg()
    sc = 980 / strip.width * (1.0 + 0.08 * ease(u))
    s2 = strip.resize((int(strip.width * sc), int(strip.height * sc)), Image.LANCZOS)
    d = ImageDraw.Draw(out)
    cy = (VIS_Y0 + VIS_Y1) / 2 - 80
    y = int(cy - s2.height / 2)
    d.rectangle([0, y - 60, W, y + s2.height + 60], fill=(255, 255, 255))
    out.paste(s2, ((W - s2.width) // 2, y))
    src = {"cnbc_head": "CNBC, 3 DEC 2026", "ft_head": "FINANCIAL TIMES, 15 APR 2026"}[name]
    d.text((70, y + s2.height + 100), src, font=font(FX, 30), fill=LIME)
    return vig(out, 0.25)


def card_shot(name, u, push=0.06, maxw=980, y=None, light=False):
    """a page strip (white) on a dark frame, slow push in"""
    strip = img(asset(name))
    sw, sh = strip.size
    sc = min(maxw / sw, 760 / sh) * (1 + push * ease(u))
    cw, ch = int(sw * sc), int(sh * sc)
    s2 = strip.resize((cw, ch), Image.LANCZOS)
    out = bg((236, 236, 232) if light else BG)
    if not light:
        out = vig(out, 0.0)
    cy = (VIS_Y0 + VIS_Y1) / 2 if y is None else y
    pad = int(34 * sc / max(sc, 0.5))
    d = ImageDraw.Draw(out)
    x, yy = (W - cw) // 2, int(cy - ch / 2)
    d.rounded_rectangle([x - pad, yy - pad, x + cw + pad, yy + ch + pad], radius=26, fill=(255, 255, 255))
    out.paste(s2, (x, yy))
    return out


# proof cards: the sentence that matters set large, the real page strip under it as proof (README, #8's quote + proof)
CARDS = {
    "state_line": ("Chang Guang \u201chas collected satellite imagery of U.S. and allied military facilities to support Iranian imagery requests\u201d", "US State Department, 8 May 2026"),
    "table2": ("GPU: 16 \u00d7 NVIDIA A800, 80GB", "Chang Guang's paper, table 2"),
    "cnbc_legal": ("\u201clegal to sell in China during parts of 2022 and 2023 for commercial use, but were prohibited to export if the end user was a military entity\u201d", "CNBC, 3 Dec 2026"),
    "ft_earth_eye": ("\u201cTEE-01B was built and launched by Earth Eye Co\u201d", "Financial Times, 15 Apr 2026"),
    "cnbc_unclear": ("\u201cIt isn\u2019t clear when the chips involved in training the satellite\u2019s AI were purchased.\u201d", "CNBC, 3 Dec 2026"),
    "cnbc_nvidia": ("\u201cThe chips were delivered to customers in China in compliance with U.S. export controls\u201d", "Nvidia's statement to CNBC"),
    "cnbc_china": ("\u201cThe Chinese Foreign Ministry denied the FT report, calling it untrue.\u201d", "CNBC, 3 Dec 2026"),
}


def proof_card(name, u):
    big, src = CARDS[name]
    out = bg()
    d = ImageDraw.Draw(out)
    fsz = 66 if len(big) < 90 else 58
    f = font(FX, fsz)
    lines = wrap(d, big, f, 940)
    lh = int(fsz * 1.22)
    strip = img(asset(name))
    sw = 1000
    s2 = strip.resize((sw, int(strip.height * sw / strip.width)), Image.LANCZOS)
    total = len(lines) * lh + 70 + s2.height + 40 + 40
    y = int((VIS_Y0 + VIS_Y1) / 2 - total / 2) - int(14 * ease(u))
    rise = 1 - eout(u * 4)
    for i, ln in enumerate(lines):
        a = ease(u * 5 - i * 0.35)
        col = tuple(int(BG[k] + (INK[k] - BG[k]) * a) for k in range(3))
        d.text((70, y + i * lh + int(18 * rise)), ln, font=f, fill=col)
    y += len(lines) * lh + 34
    d.rounded_rectangle([40 - 16, y - 16, 40 + sw + 16, y + s2.height + 16], radius=18, fill=(255, 255, 255))
    out.paste(s2, (40, y))
    y += s2.height + 40
    d.text((70, y), src.upper(), font=font(FX, 30), fill=LIME)
    return vig(out, 0.3)


# ---------------------------------------------------------------- the graphics drawn in code
def shot_grid(sh, t, u):
    """16 A800s in a 4x4 grid from above; they light up one by one on "Sixteen"; the last shot pushes back to frame one"""
    out = bg()
    d = ImageDraw.Draw(out)
    chip = chip_rgba()
    tw = 228
    thh = int(chip.height * tw / chip.width)
    small = chip.resize((tw, thh), Image.LANCZOS)
    gx, gy = 22, 64
    total_w, total_h = 4 * tw + 3 * gx, 4 * thh + 3 * gy
    x0, y0 = (W - total_w) // 2, int((VIS_Y0 + VIS_Y1) / 2 - total_h / 2)
    lay = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ld = ImageDraw.Draw(lay)
    if sh.get("loop"):
        lit = 1.0
        tb = sh["loop"]
        z = 1.0 + 0.06 * ease((t - sh["t0"]) / max(tb - sh["t0"], 0.1))
        z = z - (z - 1.0) * ease((t - tb) / max(sh["t1"] - tb - 0.05, 0.1))     # back to frame one for the loop
        dimback = ease((t - tb) / max(sh["t1"] - tb - 0.05, 0.1))
    else:
        tb = None
        z = 1.0 + 0.07 * ease(u)
        dimback = 0.0
    for i in range(16):
        r, c = divmod(i, 4)
        x, y = x0 + c * (tw + gx), y0 + r * (thh + gy)
        on = ease((t - (0.16 + i * 0.03)) / 0.18) if not sh.get("loop") else 1.0 - 0.75 * dimback
        if not sh.get("loop") and t < 0.16:
            on = 0.0
        a = 0.28 + 0.72 * on
        ld.rounded_rectangle([x - 10, y - 10, x + tw + 10, y + thh + 10], radius=18, outline=LIME + (int(200 * on),), width=4)
        tile = small.copy()
        tile.putalpha(Image.fromarray((np.asarray(small.split()[3]) * a).astype(np.uint8)))
        lay.alpha_composite(tile, (x, y))
    if z != 1.0:
        cx, cy = W / 2, y0 + total_h / 2
        lay = lay.resize((int(W * z), int(H * z)), Image.BILINEAR)
        lay = lay.crop((int(cx * z - cx), int(cy * z - cy), int(cx * z - cx) + W, int(cy * z - cy) + H))
    out.paste(lay, (0, 0), lay)
    f = font(FX, 40)
    text_center(d, y0 - 120, "16 × NVIDIA A800", f, MUTED)
    return vig(out, 0.35)


# globe
_LAND = None


def land_rings(res="110m"):
    """world-atlas land polygons (topojson) as lists of (lon, lat) rings"""
    global _LAND
    if _LAND is not None and _LAND[0] == res:
        return _LAND[1]
    tj = json.load(open(os.path.join(HERE, f"work/geo/land-{res}.json")))
    sx, sy = tj["transform"]["scale"]
    tx, ty = tj["transform"]["translate"]
    arcs = []
    for arc in tj["arcs"]:
        x = y = 0
        pts = []
        for dx, dy in arc:
            x += dx
            y += dy
            pts.append((x * sx + tx, y * sy + ty))
        arcs.append(pts)
    rings = []

    def ring(idxs):
        pts = []
        for k in idxs:
            a = arcs[k] if k >= 0 else arcs[~k][::-1]
            pts.extend(a if not pts else a[1:])
        return pts
    for g in tj["objects"]["land"]["geometries"]:
        polys = g["arcs"] if g["type"] == "MultiPolygon" else [g["arcs"]]
        for p in polys:
            for r in p:
                rings.append(ring(r))
    _LAND = (res, rings)
    return rings


def ortho(lon, lat, lon0, lat0, R, cx, cy):
    lo, la, lo0, la0 = map(math.radians, (lon, lat, lon0, lat0))
    x = math.cos(la) * math.sin(lo - lo0)
    y = math.cos(la0) * math.sin(la) - math.sin(la0) * math.cos(la) * math.cos(lo - lo0)
    vis = math.sin(la0) * math.sin(la) + math.cos(la0) * math.cos(la) * math.cos(lo - lo0)
    return cx + R * x, cy - R * y, vis


ORBITS = [(97.5, i * 360 / 24 + (i % 3) * 4, (i * 37) % 360, 0.9 + (i % 5) * 0.04) for i in range(24)]


def shot_globe(sh, t, u):
    """the Earth from above with a fleet of camera satellites on polar orbits; dark: one satellite turns red"""
    dark = sh.get("dark")
    out = bg((6, 8, 14))
    d = ImageDraw.Draw(out, "RGBA")
    R, cx, cy = 430, W / 2, (VIS_Y0 + VIS_Y1) / 2
    lon0 = 78 + sh.get("spin", 0) * 0.0 + 14 * (t - sh["t0"]) / 5.0
    lat0 = 24
    d.ellipse([cx - R - 30, cy - R - 30, cx + R + 30, cy + R + 30], fill=(30, 60, 110, 40) if not dark else (110, 20, 20, 40))
    d.ellipse([cx - R, cy - R, cx + R, cy + R], fill=(12, 22, 40) if not dark else (22, 12, 16))
    for lon in range(-180, 180, 20):
        pts = [ortho(lon, la, lon0, lat0, R, cx, cy) for la in range(-90, 91, 5)]
        seg = [(x, y) for x, y, v in pts if v > 0]
        if len(seg) > 1:
            d.line(seg, fill=(255, 255, 255, 18), width=1)
    for la in range(-60, 61, 20):
        pts = [ortho(lo, la, lon0, lat0, R, cx, cy) for lo in range(-180, 181, 5)]
        seg = [(x, y) for x, y, v in pts if v > 0]
        if len(seg) > 1:
            d.line(seg, fill=(255, 255, 255, 18), width=1)
    landcol = (58, 74, 98) if not dark else (88, 46, 50)
    for r in land_rings():
        pts = [ortho(lo, la, lon0, lat0, R, cx, cy) for lo, la in r]
        if all(v <= 0 for _, _, v in pts):
            continue
        poly = [(x, y) for x, y, v in pts if v > -0.02]
        if len(poly) > 2:
            d.polygon(poly, fill=landcol)
    # satellites
    tt = t - sh["t0"]
    hot = sh.get("hot")
    for k, (inc, raan, ph, spd) in enumerate(ORBITS):
        ang = math.radians(ph + tt * 18 * spd)
        trail = []
        for j in range(0, 14):
            a2 = ang - math.radians(j * 2.2)
            x3 = math.cos(a2)
            y3 = math.sin(a2) * math.cos(math.radians(inc))
            z3 = math.sin(a2) * math.sin(math.radians(inc))
            lon = math.degrees(math.atan2(y3, x3)) + raan
            lat = math.degrees(math.asin(max(-1, min(1, z3))))
            trail.append(ortho(lon, lat, lon0, lat0, R * 1.07, cx, cy))
        x, y, v = trail[0]
        if v < 0:
            continue
        is_hot = dark and k == 5
        col = LIME if not dark else (255, 200, 200)
        if is_hot:
            col = RED
        for j in range(len(trail) - 1):
            if trail[j][2] > 0 and trail[j + 1][2] > 0:
                d.line([trail[j][:2], trail[j + 1][:2]], fill=col + (int(150 * (1 - j / 14)),), width=3 if is_hot else 2)
        rr = 7 if is_hot else 5
        d.ellipse([x - rr, y - rr, x + rr, y + rr], fill=col)
        if is_hot and hot and t > hot:
            p = ((t - hot) % 1.2) / 1.2
            rp = 10 + 50 * p
            d.ellipse([x - rp, y - rp, x + rp, y + rp], outline=RED + (int(220 * (1 - p)),), width=4)
    return vig(out, 0.3)


def shot_calendar(sh, t, u):
    """150 days, one square a day, filling in"""
    out = bg()
    d = ImageDraw.Draw(out)
    cols, rows, s, g = 10, 15, 52, 10
    gw, gh = cols * s + (cols - 1) * g, rows * s + (rows - 1) * g
    x0, y0 = (W - gw) // 2, VIS_Y0 + 150
    n = int(150 * eout((t - sh["t0"] - 0.15) / 2.2))
    for i in range(150):
        r, c = divmod(i, cols)
        x, y = x0 + c * (s + g), y0 + r * (s + g)
        if i < n:
            d.rounded_rectangle([x, y, x + s, y + s], radius=10, fill=LIME)
        else:
            d.rounded_rectangle([x, y, x + s, y + s], radius=10, outline=(54, 58, 70), width=3)
    f = font(FB, 92)
    text_center(d, y0 - 132, "150 DAYS", f, INK)
    return vig(out, 0.3)


def shot_quote(sh, t, u):
    """the company's own words, one sentence on a dark card, words landing as they are said"""
    out = bg()
    d = ImageDraw.Draw(out)
    f = font(FB, 98)
    lines = wrap(d, sh["text"], f, 900)
    words = sh["text"].split()
    r0, r1 = sh["reveal"]
    shown = len(words) if t >= r1 else max(1, int(len(words) * (t - r0) / max(r1 - r0, 0.1)) + 1) if t >= r0 else 0
    y = 420
    k = 0
    for ln in lines:
        x = (W - d.textlength(ln, font=f)) / 2
        for w in ln.split():
            col = LIME if k < shown else (40, 44, 54)
            d.text((x, y), w, font=f, fill=col)
            x += d.textlength(w + " ", font=f)
            k += 1
        y += 116
    fs = font(FM, 34)
    text_center(d, y + 40, sh["src"], fs, MUTED)
    return vig(out, 0.3)


def shot_timeline(sh, t, u):
    """2022: the A800, made for China inside the US rules. 2023: blocked."""
    out = bg()
    d = ImageDraw.Draw(out)
    xL = 250
    yA, yB = 470, 870
    grow = eout((t - sh["t0"]) / 0.7)
    d.line([(xL, yA - 120), (xL, yA - 120 + (yB + 160 - yA + 120) * grow)], fill=(60, 66, 82), width=8)
    fy, ft = font(FB, 84), font(FX, 46)
    # 2022
    d.ellipse([xL - 26, yA - 26, xL + 26, yA + 26], fill=LIME)
    d.text((xL + 70, yA - 56), "2022", font=fy, fill=INK)
    d.text((xL + 70, yA + 46), "A800: made for China,", font=ft, fill=MUTED)
    d.text((xL + 70, yA + 102), "inside the US rules", font=ft, fill=MUTED)
    tb = sh["block"]
    on = ease((t - tb + 0.15) / 0.35)
    if on > 0:
        col = tuple(int(60 + (c - 60) * on) for c in RED)
        d.ellipse([xL - 26, yB - 26, xL + 26, yB + 26], fill=col)
        d.text((xL + 70, yB - 56), "2023", font=fy, fill=INK)
        d.text((xL + 70, yB + 46), "Blocked", font=ft, fill=RED)
        bw = int(700 * eout((t - tb) / 0.4))
        if bw > 0:
            d.rounded_rectangle([xL - 60, yB + 128, xL - 60 + bw, yB + 148], radius=10, fill=RED)
    return vig(out, 0.3)


# region map
BASES = [("Prince Sultan Air Base", 47.58, 24.06, "SAUDI ARABIA", True), ("Muwaffaq Salti Air Base", 36.78, 32.36, "JORDAN", True),
         ("", 50.6, 26.2, "", False), ("", 43.96, 36.24, "", False), ("", 47.4, 29.7, "", False), ("", 43.15, 11.55, "", False),
         ("", 57.6, 19.5, "", False)]


def mproj(lon, lat):
    lon0, lat0, sc = 44.0, 26.0, 46.0
    x = W / 2 + (lon - lon0) * sc * math.cos(math.radians(lat0))
    y = (VIS_Y0 + VIS_Y1) / 2 - (lat - lat0) * sc
    return x, y


def shot_map(sh, t, u):
    out = bg((8, 12, 22))
    d = ImageDraw.Draw(out, "RGBA")
    for r in land_rings("50m"):
        if not any(25 < lo < 70 and 0 < la < 45 for lo, la in r[::5]):
            continue
        pts = [mproj(lo, la) for lo, la in r]
        d.polygon(pts, fill=(44, 58, 88), outline=(96, 118, 160))
    tt = t - sh["t0"]
    # the satellite's ground track sweeping across
    p = eout(tt / max(sh["t1"] - sh["t0"], 0.1))
    a = (30.0, 44.0)
    b = (62.0, 6.0)
    x0, y0 = mproj(*a)
    x1, y1 = mproj(*b)
    xm, ym = x0 + (x1 - x0) * p, y0 + (y1 - y0) * p
    d.line([(x0, y0), (xm, ym)], fill=RED + (150,), width=5)
    d.ellipse([xm - 11, ym - 11, xm + 11, ym + 11], fill=RED)
    fl = font(FX, 36)
    for i, (name, lo, la, ctry, big) in enumerate(BASES):
        x, y = mproj(lo, la)
        on = ease((tt - 0.3 - i * 0.18) / 0.3)
        if on <= 0:
            continue
        r = 13 if big else 9
        d.ellipse([x - r, y - r, x + r, y + r], fill=RED + (int(255 * on),), outline=(255, 255, 255, int(220 * on)), width=3)
        ph = ((tt - i * 0.18) % 1.4) / 1.4
        rp = r + 34 * ph
        d.ellipse([x - rp, y - rp, x + rp, y + rp], outline=RED + (int(170 * (1 - ph) * on),), width=3)
        if big:
            tw_ = max(d.textlength(name, font=fl), d.textlength(ctry, font=font(FM, 28)))
            tx = x + 26 if x + 26 + tw_ < W - 30 else x - 26 - tw_
            ty = y - 24
            d.text((tx, ty), name, font=fl, fill=(255, 255, 255, int(255 * on)))
            d.text((tx, ty + 42), ctry, font=font(FM, 28), fill=MUTED + (int(255 * on),))
    return vig(out, 0.3)


def shot_chain(sh, t, u):
    """what is shown and what isn't: the chips, the AI, the satellite network, the satellite, the bases"""
    out = bg()
    d = ImageDraw.Draw(out, "RGBA")
    nodes = [("16 Nvidia A800 chips", "", INK), ("Chang Guang's AI", "the company's own paper", LIME),
             ("Iran's satellite", "FT: built by Earth Eye", INK), ("Photos of US bases", "FT: leaked documents", INK)]
    x0, x1 = 150, 930
    ys = [250, 480, 760, 990]
    fN, fS = font(FB, 56), font(FM, 36)
    tt = t - sh["t0"]
    for i, (a, b, col) in enumerate(nodes):
        on = ease((tt - i * 0.25) / 0.3)
        if on <= 0:
            continue
        y = ys[i]
        d.rounded_rectangle([x0, y, x1, y + 150], radius=24, fill=(20, 23, 32, int(255 * on)), outline=col + (int(255 * on),), width=4)
        d.text((x0 + 40, y + 28), a, font=fN, fill=INK + (int(255 * on),))
        if b:
            d.text((x0 + 40, y + 94), b, font=fS, fill=MUTED + (int(255 * on),))
    cxm = (x0 + x1) / 2
    on = ease((tt - 0.4) / 0.3)
    if on > 0:
        d.line([(cxm, ys[0] + 150), (cxm, ys[1])], fill=LIME + (int(255 * on),), width=6)
    on2 = ease((tt - 0.9) / 0.3)
    if on2 > 0:
        d.line([(cxm, ys[2] + 150), (cxm, ys[3])], fill=(200, 200, 200, int(200 * on2)), width=6)
    # the missing link: the AI -> the satellite's photos, dashed red with a question mark
    on3 = ease((tt - 1.3) / 0.4)
    if on3 > 0:
        yA, yB = ys[1] + 150, ys[2]
        k = yA
        while k < yB:
            d.line([(cxm, k), (cxm, min(k + 16, yB))], fill=RED + (int(255 * on3),), width=6)
            k += 30
        blink = 0.6 + 0.4 * math.sin(tt * 6)
        fq = font(FB, 64)
        d.text((cxm + 30, (yA + yB) / 2 - 40), "?", font=fq, fill=RED + (int(255 * on3 * blink),))
        d.text((cxm - 380, (yA + yB) / 2 - 22), "not shown", font=font(FX, 36), fill=RED + (int(255 * on3),))
    return vig(out, 0.3)


def shot_chip(sh, t, u):
    """one chip from above; warm: golden; send: it slides away"""
    warm = sh.get("warm") or E.mood_at(t) == "warmly"
    out = bg((14, 12, 8) if warm else BG)
    chip = chip_rgba()
    tw = int(760 + 60 * ease(u))
    c2 = chip.resize((tw, int(chip.height * tw / chip.width)), Image.LANCZOS)
    rot = -6 + 4 * ease(u)
    c2 = c2.rotate(rot, resample=Image.BICUBIC, expand=True)
    x = (W - c2.width) // 2
    y = int((VIS_Y0 + VIS_Y1) / 2 - c2.height / 2)
    if sh.get("send"):
        p = ease((t - (sh["t1"] - 0.7)) / 0.6)
        x += int(1300 * p)
        y -= int(500 * p)
    glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    gd = ImageDraw.Draw(glow)
    gc = (255, 190, 90, 90) if warm else (200, 255, 77, 40)
    gd.ellipse([x + 60, y + 60, x + c2.width - 60, y + c2.height - 60], fill=gc)
    glow = glow.filter(ImageFilter.GaussianBlur(70))
    out.paste(glow, (0, 0), glow)
    out.paste(c2, (x, y), c2)
    return vig(out, 0.35)


def shot_path(sh, t, u):
    """the chip's road after the sale: maker, seller, buyer... then nobody can see"""
    out = bg((12, 11, 9))
    d = ImageDraw.Draw(out, "RGBA")
    stops = [("Nvidia", 0.08), ("Seller", 0.32), ("Buyer", 0.56), ("?", 0.8)]
    pts = [(540 + 300 * math.sin(i / 40 * math.pi * 1.6), VIS_Y0 + 40 + i * 21) for i in range(48)]
    tt = t - sh["t0"]
    light = sh.get("light")
    lit = ease((t - light) / 0.5) if light else 0.0
    if sh["phase"] == 0:
        p = eout(tt / max(sh["t1"] - sh["t0"], 0.1)) * 0.92
        off = 0.0
    else:
        p = 0.92 + 0.08 * ease(tt / 1.5)
        off = 420 * ease(tt / 3.0)
    pts = [(x, y - off) for x, y in pts]
    n = max(2, int(len(pts) * p))
    for i in range(n - 1):
        fade = 1.0 if i < len(pts) * 0.62 else max(0.12, 1 - (i - len(pts) * 0.62) / (len(pts) * 0.3))
        fade = fade + (1 - fade) * lit
        col = (255, 190, 90) if lit > 0 else LIME
        d.line([pts[i], pts[i + 1]], fill=col + (int(255 * fade),), width=8 + int(4 * lit))
    fN = font(FB, 52)
    for name, f in stops:
        k = int(f * len(pts))
        if k >= n:
            continue
        x, y = pts[k]
        unknown = name == "?"
        col = RED if unknown and lit == 0 else (LIME if lit == 0 else (255, 190, 90))
        d.ellipse([x - 22, y - 22, x + 22, y + 22], fill=col)
        d.text((x + 44 if x < 560 else x - 44 - d.textlength(name, font=fN), y - 32), name, font=fN, fill=INK)
    # the chip rides the line
    chip = chip_rgba()
    c2 = chip.resize((210, int(chip.height * 210 / chip.width)), Image.LANCZOS)
    x, y = pts[n - 1]
    out.paste(c2, (int(x - c2.width / 2), int(y - c2.height / 2)), c2)
    if lit > 0:
        glow = out.filter(ImageFilter.GaussianBlur(30))
        out = Image.blend(out, glow, 0.25 * lit)
    return vig(out, 0.35)


def shot_figs(sh, t, u):
    """the paper's own results: buildings, cranes, what changed; the camera moves down the three figures"""
    key = "figs_strip"
    if key not in _IMG:
        parts = []
        for n in ("fig7", "fig6", "fig8"):
            im = img(ASSET[n])
            sc = 940 / im.width
            parts.append(im.resize((940, int(im.height * sc)), Image.LANCZOS))
        hh = sum(p.height for p in parts) + 60 * (len(parts) + 1)
        strip = Image.new("RGB", (1000, hh), (255, 255, 255))
        y = 60
        for p in parts:
            strip.paste(p, (30, y))
            y += p.height + 60
        _IMG[key] = strip
    strip = _IMG[key]
    out = bg()
    winh = VIS_Y1 - VIS_Y0 + 60
    y0 = (strip.height - winh) * ease(u)
    crop = strip.crop((0, int(y0), 1000, int(y0) + winh))
    out.paste(crop, (40, VIS_Y0 - 30))
    return out


def shot_paper(sh, t, u):
    """page 1 of the paper: the title and the company's name under it"""
    pg = img(os.path.join(PAGES, "paper1.png"))
    out = bg((236, 236, 232))
    sc = 1060 / pg.width * (1.0 + 0.1 * ease(u))
    pw = pg.resize((int(pg.width * sc), int(pg.height * sc)), Image.LANCZOS)
    y = int(VIS_Y0 + 10 - 90 * ease(u))
    out.paste(pw, ((W - pw.width) // 2, y))
    return out


def shot_paper_zoom(sh, t, u):
    """page 16 (PDF page 10): a push toward the hardware line, then the marked strip settles over it"""
    pg = img(os.path.join(PAGES, "paper10.png"))
    meta = json.load(open(os.path.join(PAGES, "p16.json")))
    fy = meta.get("fy", 0.1)
    out = bg((236, 236, 232))
    z = 1.2 + 0.25 * ease(u)
    sc = W / pg.width * z
    pw = pg.resize((int(pg.width * sc), int(pg.height * sc)), Image.BILINEAR)
    cy = (VIS_Y0 + VIS_Y1) / 2
    y = int(cy - (fy + 0.012) * pw.height)
    out.paste(pw, ((W - pw.width) // 2, y))
    a = ease((u - 0.5) / 0.3)
    if a > 0:
        strip = img(os.path.join(PAGES, "p16.png"))
        s2 = strip.resize((1040, int(strip.height * 1040 / strip.width)), Image.LANCZOS)
        layer = out.copy()
        ImageDraw.Draw(layer).rectangle([0, int(cy - s2.height / 2) - 40, W, int(cy + s2.height / 2) + 40], fill=(255, 255, 255))
        layer.paste(s2, ((W - s2.width) // 2, int(cy - s2.height / 2)))
        out = Image.blend(out, layer, a)
    return out


def shot_logo(sh, t, u):
    im = img(asset(sh["img"]), "RGBA")
    dark = sh.get("dark")
    out = bg((6, 6, 8) if dark else (246, 246, 244))
    tw = int((700 if dark else 640) * (0.94 + 0.08 * eout(u)))
    l2 = im.resize((tw, int(im.height * tw / im.width)), Image.LANCZOS)
    out.paste(l2, ((W - l2.width) // 2, int((VIS_Y0 + VIS_Y1) / 2 - l2.height / 2)), l2)
    return out


# ---------------------------------------------------------------- the Senate clip
CLIP = None


def clip_frame(c):
    """the hearing at clip time c, framed 3:4 on the speaker, over its own blurred frame"""
    pc = min(max(c, 1.80), 44.94)           # hold Banks' first frame before the cut, Huang's last frame after his answer
    k = int(round(pc * 30)) + 1             # frames extracted once with ffmpeg (work/clipframes/%05d.jpg, 30 fps)
    fr = Image.open(os.path.join(HERE, f"work/clipframes/{k:05d}.jpg")).convert("RGB")
    cxp = 800 if pc < 21.8 else 610          # Banks (with the printout), then Huang
    cw = 540
    x0 = min(max(cxp - cw // 2, 0), 1280 - cw)
    crop = fr.crop((x0, 0, x0 + cw, 720)).resize((1080, 1440), Image.LANCZOS)
    crop = crop.filter(ImageFilter.UnsharpMask(radius=2, percent=60, threshold=2))
    out = blur_fill(fr, dim=0.3)
    out.paste(crop, (0, 110))
    return out


# ---------------------------------------------------------------- shots, transitions, grade
def render_shot(sh, t):
    u = (t - sh["t0"]) / max(sh["t1"] - sh["t0"], 0.01)
    k = sh["kind"]
    if k == "photo":
        cx, cy, z0, z1 = sh["drift"]
        wh = {"prince_sultan": 1000, "jilin_sample": 1060, "cg_hq": 1080, "banks_still": 900}.get(sh["img"], 1000)
        return window_shot(sh["img"], u, cx, cy, z0, z1, wh=wh)
    if k == "page":
        if sh["img"] in CARDS:
            return proof_card(sh["img"], u)
        return head_card(sh["img"], u)
    if k == "clip":
        return clip_frame(E.CLIP_IN + (t - E.C0))
    return globals()["shot_" + k](sh, t, u)


def shot_at(t):
    for i, sh in enumerate(E.SHOTS):
        if sh["t0"] - 1e-6 <= t < sh["t1"] or (i == len(E.SHOTS) - 1 and t >= sh["t0"]):
            return i, sh
    return len(E.SHOTS) - 1, E.SHOTS[-1]


TRANS = {"cut": 0.0, "fade": 0.3, "zoom": 0.32, "slide": 0.32}


def transform(im, scale=1.0, dx=0):
    if scale == 1.0 and dx == 0:
        return im
    if scale != 1.0:
        w2, h2 = int(W * scale), int(H * scale)
        im2 = im.resize((w2, h2), Image.BILINEAR)
        x, y = (w2 - W) // 2, (h2 - H) // 2
        if scale >= 1:
            im = im2.crop((x, y, x + W, y + H))
        else:
            base = Image.new("RGB", (W, H), BG)
            base.paste(im2, (-x, -y))
            im = base
    if dx:
        base = Image.new("RGB", (W, H), BG)
        base.paste(im, (dx, 0))
        im = base
    return im


GRADES = {   # (saturation, brightness, (r, g, b) multipliers, lift)
    "serious": (0.82, 0.97, (0.93, 1.0, 1.08), 0),
    "curious": (1.0, 1.0, (1.0, 1.0, 1.0), 0),
    "amused": (1.12, 1.03, (1.06, 1.01, 0.94), 0),
    "tense": (0.78, 0.9, (1.12, 0.92, 0.9), 0),
    "clip": (1.0, 1.0, (1.0, 1.0, 1.0), 0),
    "thoughtful": (0.7, 0.95, (1.04, 0.99, 0.92), 4),
    "warmly": (1.05, 1.02, (1.08, 1.0, 0.88), 3),
}


def grade_params(t):
    m = E.mood_at(t)
    g = GRADES[m]
    # blend 0.3 s from the previous mood into this one
    for t0, name in E.MOODS:
        if 0 <= t - t0 < 0.3 and t0 > 0:
            prev = E.mood_at(t0 - 0.01)
            a = (t - t0) / 0.3
            g0 = GRADES[prev]
            return (g0[0] + (g[0] - g0[0]) * a, g0[1] + (g[1] - g0[1]) * a,
                    tuple(g0[2][i] + (g[2][i] - g0[2][i]) * a for i in range(3)), g0[3] + (g[3] - g0[3]) * a)
    # the loop line drifts back to frame one's look
    if t > E.SHOTS[-1].get("loop", 1e9):
        a = ease((t - E.SHOTS[-1]["loop"]) / max(E.DUR - E.SHOTS[-1]["loop"], 0.1))
        g0 = g
        g = GRADES["serious"]
        return (g0[0] + (g[0] - g0[0]) * a, g0[1] + (g[1] - g0[1]) * a,
                tuple(g0[2][i] + (g[2][i] - g0[2][i]) * a for i in range(3)), g0[3] + (g[3] - g0[3]) * a)
    return g


def grade(im, t):
    sat, bri, mul, lift = grade_params(t)
    a = np.asarray(im).astype(np.float32)
    lum = a @ np.array([0.299, 0.587, 0.114], np.float32)
    a = lum[..., None] + (a - lum[..., None]) * sat
    a = a * np.array(mul, np.float32) * bri + lift
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))


def frame_at(t):
    i, sh = shot_at(t)
    cur = render_shot(sh, t)
    d = TRANS.get(sh["into"], 0.0)
    if i > 0 and d and t - sh["t0"] < d:
        prev = E.SHOTS[i - 1]
        old = render_shot(prev, min(t, prev["t1"] - 1e-3))
        p = ease((t - sh["t0"]) / d)
        if sh["into"] == "fade":
            cur = Image.blend(old, cur, p)
        elif sh["into"] == "zoom":
            o = transform(old, 1.0 + 0.25 * p)
            c = transform(cur, 0.92 + 0.08 * p)
            cur = Image.blend(o, c, p)
        elif sh["into"] == "slide":
            o = transform(old, 1.0, int(-W * p))
            c = transform(cur, 1.0, int(W * (1 - p)))
            base = o.copy()
            mask = Image.new("L", (W, H), 0)
            ImageDraw.Draw(mask).rectangle([int(W * (1 - p)), 0, W, H], fill=255)
            base.paste(c, (0, 0), mask)
            cur = base
    if sh["kind"] == "photo" and sh.get("shutter") and 0 <= t - sh["shutter"] < 0.12:
        cur = Image.blend(cur, Image.new("RGB", (W, H), (255, 255, 255)), 0.35 * (1 - (t - sh["shutter"]) / 0.12))
    return grade(cur, t)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="t0", type=float, default=0.0)
    ap.add_argument("--to", dest="t1", type=float, default=E.DUR)
    ap.add_argument("--out", default=os.path.join(OUT, "plate.mp4"))
    ap.add_argument("--frames", default="")
    a = ap.parse_args()
    if a.frames:
        os.makedirs(os.path.join(HERE, "work/stills"), exist_ok=True)
        for s in a.frames.split(","):
            t = float(s)
            frame_at(t).save(os.path.join(HERE, f"work/stills/f{t:07.2f}.jpg"), quality=88)
        return
    os.makedirs(os.path.dirname(a.out), exist_ok=True)
    n0, n1 = int(round(a.t0 * FPS)), int(round(a.t1 * FPS))
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS),
                          "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "14", "-pix_fmt", "yuv420p", a.out],
                         stdin=subprocess.PIPE)
    for n in range(n0, n1):
        p.stdin.write(frame_at(n / FPS).tobytes())
        if n % 150 == 0:
            print(f"{n / FPS:7.2f}", flush=True)
    p.stdin.close()
    p.wait()


if __name__ == "__main__":
    main()
