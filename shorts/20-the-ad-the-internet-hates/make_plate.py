"""Short #20: build the footage plate (assets/plate.mp4, 1080x1920, 30 fps, silent) from the edit list (edl20.py).

Sources go in work/src/ (git-ignored): rec1_1995.mp4, rec2_ai2024.mp4, rec3_ai2026.mp4, rec4_enjoyjoy.mp4 (the creator's
screen recordings of Coca-Cola's own ads) and flow01..flow06 (the creator's Flow clips). Each source is cached once as
60 fps JPEG frames (black bars cropped, motion-interpolated with ffmpeg minterpolate, so slow motion stays smooth).
Green screens (the phone in flow01/02, the TV in flow03) are found per frame (HSV key, largest 4-corner contour,
smoothed over time) and the insert is warped into them: a Coke ad letterboxed on a black phone screen, the ad filling
the TV, or a scrolling feed of real headlines re-set in our type. The thumb stays on top (only green pixels are replaced).
The hidden word FIZZ is a small sticker in the top corner of every phone screen.
Transitions (whip, glitch, zoom-through, cross-zoom) and speed ramps are built here; the handheld sway, zoom punches,
cards and captions are in index.html.
Usage: python3 make_plate.py [--from T --to T] [--frames t1,t2,...]   (--frames writes stills to work/plate_stills/)
"""
import argparse
import json
import math
import os
import subprocess
import sys

import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

import edl20

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, CACHE = os.path.join(HERE, "work/src"), os.path.join(HERE, "work/cache")
FILES = {"rec1": "rec1_1995", "rec2": "rec2_ai2024", "rec3": "rec3_ai2025", "rec4": "rec4_enjoyjoy",
         "rec5v": "rec5_ai2026", "rec5w": "rec5_ai2026",
         "flow01": "flow01_phone_hold", "flow02": "flow02_thumb_scroll", "flow03": "flow03_tv_glow",
         "flow04": "flow04_lights_slowmo", "flow05": "flow05_snow_street", "flow06": "flow06_phone_down"}
# the 2026 TikTok cut is vertical for its first 10.5 s (rec5v), then a 16:9 picture inside the vertical frame (rec5w)
CROPS = {"rec5v": "", "rec5w": "1080:608:0:656"}
FPS, CF = 30, 60                     # output fps, cache fps
W, H = 1080, 1920
BAND_Y = 446                         # the 16:9 band: 1080x608, centred in the visual zone (y 280-1220)
FONT_B = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FONT_X = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
FONT_M = os.path.join(HERE, "assets/fonts/mono-700.woff2")


def sh(cmd):
    subprocess.run(cmd, check=True)


def src_path(name):
    for ext in (".mp4", ".mov", ".MP4", ".MOV", ".webm", ".m4v"):
        p = os.path.join(SRC, FILES[name] + ext)
        if os.path.exists(p):
            return p
    raise FileNotFoundError(f"work/src/{FILES[name]}.mp4 is missing")


class Src:
    """60 fps JPEG cache of the parts of one source the edit uses (RANGES), sampled at any media time, blended between
    frames. The Coke ads are motion-interpolated (minterpolate mci: smooth slow motion, about 30x real time on 2 CPUs,
    so only the used ranges are cached); the Flow clips are frame-blended up from 24 fps (framerate filter)."""
    def __init__(self, name):
        self.name = name
        p = src_path(name)
        self.full = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                                         capture_output=True, text=True).stdout)
        self.crop = None
        self.chunks = []
        for a, b in RANGES.get(name, [(0.0, self.full)]):
            a, b = max(0.0, a), min(self.full - 0.05, b)
            d = os.path.join(CACHE, name, f"{a:07.2f}_{b:07.2f}")
            stamp = os.path.join(d, "_src.txt")
            key = f"{p} {os.path.getsize(p)} v2"
            if not (os.path.exists(stamp) and open(stamp).read() == key):
                self.build(p, d, a, b)
                open(stamp, "w").write(key)
            n = len([f for f in os.listdir(d) if f.endswith(".jpg")])
            self.chunks.append((a, a + n / CF, d, n))
        self.dur = self.full
        self.mem = {}

    def detect_crop(self, p):
        if self.crop is None and self.name in CROPS:
            self.crop = CROPS[self.name]
        if self.crop is None and self.name.startswith("flow"):
            self.crop = ""                          # Flow clips are full 9:16: their dark corners are picture, not bars
        if self.crop is None:
            out = subprocess.run(["ffmpeg", "-hide_banner", "-ss", str(min(10, self.full / 3)), "-i", p, "-t", "8", "-vf", "cropdetect=24:2:0",
                                  "-f", "null", "-"], capture_output=True, text=True).stderr
            crops = [l.split("crop=")[-1].strip() for l in out.splitlines() if "crop=" in l]
            self.crop = max(set(crops), key=crops.count) if crops else ""
        return self.crop

    def build(self, p, d, a, b):
        os.makedirs(d, exist_ok=True)
        for f in os.listdir(d):
            os.remove(os.path.join(d, f))
        flow = self.name.startswith("flow")
        crop = self.detect_crop(p)
        vf = [f"crop={crop}"] if crop else []
        if flow:
            vf.append("scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920")
        else:
            vf.append("scale='if(gt(iw,ih),min(1280,iw),-2)':'if(gt(iw,ih),-2,min(1280,ih))'")
        vf.append(f"framerate=fps={CF}" if flow else f"minterpolate=fps={CF}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1")
        print(f"[cache] {self.name} {a:.2f}-{b:.2f} crop {crop}", flush=True)
        sh(["ffmpeg", "-v", "error", "-y", "-ss", f"{a:.3f}", "-t", f"{b - a:.3f}", "-i", p, "-an", "-vf", ",".join(vf), "-q:v", "3",
            os.path.join(d, "%05d.jpg")])

    def locate(self, t):
        for a, b, d, n in self.chunks:
            if a - 1e-6 <= t <= b:
                return d, n, (t - a) * CF
        a, b, d, n = min(self.chunks, key=lambda c: min(abs(t - c[0]), abs(t - c[1])))
        return d, n, min(max(0.0, (t - a) * CF), n - 1)

    def frame(self, d, n, i):
        i = int(min(max(0, i), n - 1))
        k = (d, i)
        f = self.mem.get(k)
        if f is None:
            f = cv2.imread(os.path.join(d, f"{i + 1:05d}.jpg"))
            if len(self.mem) > 40:
                self.mem.clear()
            self.mem[k] = f
        return f

    def at(self, t):
        d, n, x = self.locate(t % self.full)
        i = math.floor(x)
        a = x - i
        f0 = self.frame(d, n, i)
        if a < 0.08 or i + 1 >= n:
            return f0
        return cv2.addWeighted(f0, 1 - a, self.frame(d, n, i + 1), a, 0)


RANGES = {}


def compute_ranges(pad=0.35):
    """the media ranges each source needs, from every segment (and the transition windows around it)"""
    need = {}
    for seg in edl20.SEG:
        if seg["kind"] == "freeze":
            continue
        for key, src in (("m0", seg.get("src")), ("i0", seg.get("ins")), ("m02", seg.get("src2"))):
            if not src or src.startswith("feed") or key not in seg:
                continue
            ts = np.linspace(seg["t0"] - 0.25, seg["t1"] + 0.25, 40)
            ms = [media_time(seg, t, key) for t in ts]
            need.setdefault(src, []).append((min(ms) - pad, max(ms) + pad))
    for src, rs in need.items():
        rs.sort()
        merged = [list(rs[0])]
        for a, b in rs[1:]:
            if a <= merged[-1][1] + 1.0:
                merged[-1][1] = max(merged[-1][1], b)
            else:
                merged.append([a, b])
        RANGES[src] = [(round(a, 2), round(b, 2)) for a, b in merged]
    return RANGES


SOURCES = {}


def S(name):
    if name not in SOURCES:
        SOURCES[name] = Src(name)
    return SOURCES[name]


# ------------------------------------------------------------------ green screens
def green_mask(img):
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    m = cv2.inRange(hsv, (35, 70, 50), (90, 255, 255))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    return cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))


def order(pts):
    pts = np.array(pts, np.float32).reshape(-1, 2)
    s, d = pts.sum(1), np.diff(pts, axis=1).ravel()
    return np.array([pts[np.argmin(s)], pts[np.argmin(d)], pts[np.argmax(s)], pts[np.argmax(d)]], np.float32)  # TL TR BR BL


def find_quad(img):
    m = green_mask(img)
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cs:
        return None
    c = max(cs, key=cv2.contourArea)
    if cv2.contourArea(c) < 0.01 * img.shape[0] * img.shape[1]:
        return None
    hull = cv2.convexHull(c)            # the thumb cuts into the screen: the hull keeps the screen's corners
    ap = cv2.approxPolyDP(hull, 0.02 * cv2.arcLength(hull, True), True)
    if len(ap) == 4:
        return order(ap)
    return order(cv2.boxPoints(cv2.minAreaRect(hull)))


QUADS = {}


def chunk_quads(src, d, n):
    """one smoothed quad per cached frame of one chunk of a green-screen clip"""
    jp = os.path.join(d, "_quads.json")
    if os.path.exists(jp) and json.load(open(jp)).get("n") == n:
        return np.array(json.load(open(jp))["q"], np.float32)
    raw = [find_quad(src.frame(d, n, i)) for i in range(n)]
    good = [r for r in raw if r is not None]
    if not good:
        raise RuntimeError(f"{src.name}: no green screen found in {d}")
    last, q = good[0], []
    for r in raw:                                       # fill gaps; reject jumps over 6 % of the frame
        if r is not None and np.abs(r - last).max() < 0.06 * W:
            last = r
        q.append(last)
    q = np.array(q, np.float32)
    k = 7                                               # centred moving average
    pad = np.concatenate([q[:1].repeat(k // 2, 0), q, q[-1:].repeat(k // 2, 0)])
    q = np.stack([pad[i:i + len(q)] for i in range(k)]).mean(0)
    json.dump({"n": n, "q": q.tolist()}, open(jp, "w"))
    return q


def quad_at(name, t):
    s = S(name)
    d, n, x = s.locate(t % s.full)
    if d not in QUADS:
        QUADS[d] = chunk_quads(s, d, n)
    q = QUADS[d]
    i = int(min(max(0, math.floor(x)), n - 1))
    a = min(1.0, max(0.0, x - i))
    return q[i] * (1 - a) + q[min(i + 1, n - 1)] * a


# ------------------------------------------------------------------ screen contents
def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf", size)


def wrap(d, text, f, width):
    words, lines, cur = text.split(), [], ""
    for w_ in words:
        t = (cur + " " + w_).strip()
        if d.textlength(t, font=f) <= width:
            cur = t
        else:
            lines.append(cur)
            cur = w_
    lines.append(cur)
    return lines


FEEDS = {   # real headlines, re-set in our type (not the sites' designs); outlet + date on each card
    "feed1": [("TECHRADAR · NOV 2024", "Coca-Cola's iconic 'Holidays Are Coming' ad is now a soulless and creepy dystopian nightmare made by AI", "soulless"),
              ("VNEXPRESS · NOV 2025", "Coca-Cola slammed again for 'soulless' AI-generated Christmas ad", "soulless"),
              ("CREATIVE BLOQ · NOV 2025", "Coca-Cola's AI ad just ruined Christmas... again", None)],
    "feed2": [("MARKETING DIVE · 19 NOV 2026", "Coca-Cola pivots from divisive AI-generated ads for holiday campaign", None),
              ("DESIGNRUSH · 20 NOV 2026", "Coca-Cola Hands Ogilvy Its Holiday Ads After 2 Years of AI Trucks", None)],
}
FEED_IMG = {}


def feed_image(name, sw=720):
    """a tall dark feed of headline cards, sw wide"""
    if (name, sw) in FEED_IMG:
        return FEED_IMG[(name, sw)]
    cards = FEEDS[name]
    img = Image.new("RGB", (sw, 3000), (12, 13, 18))
    d = ImageDraw.Draw(img)
    fm, fh = font(FONT_M, 26), font(FONT_X, 50)
    y = 220
    for src, head, hot in cards:
        lines = wrap(d, head, fh, sw - 120)
        hgt = 70 + 62 * len(lines) + 40
        d.rounded_rectangle([30, y, sw - 30, y + hgt], 28, fill=(24, 26, 34), outline=(52, 56, 70), width=2)
        d.text((60, y + 28), src, font=fm, fill=(255, 107, 107) if hot else (163, 168, 182))
        yy = y + 76
        for ln in lines:
            x = 60
            for w_ in ln.split():
                bare = w_.strip("'.,").lower()
                col = (255, 107, 107) if hot and bare == hot else (245, 245, 242)
                d.text((x, yy), w_, font=fh, fill=col)
                x += d.textlength(w_ + " ", font=fh)
            yy += 62
        y += hgt + 34
    out = cv2.cvtColor(np.array(img.crop((0, 0, sw, y + 400))), cv2.COLOR_RGB2BGR)
    if len(FEED_IMG) > 8:
        FEED_IMG.clear()
    FEED_IMG[(name, sw)] = out
    return out


STICKER = None


def sticker():
    """the hidden word: a small lime sticker reading FIZZ, slightly turned, with a soft shadow"""
    global STICKER
    if STICKER is None:
        im = Image.new("RGBA", (220, 120), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([14, 18, 206, 106], 26, fill=(0, 0, 0, 90))
        d.rounded_rectangle([8, 10, 200, 98], 26, fill=(200, 255, 77, 255))
        f = font(FONT_B, 58)
        tw = d.textlength("FIZZ", font=f)
        d.text((104 - tw / 2, 18), "FIZZ", font=f, fill=(11, 12, 16, 255))
        STICKER = np.array(im.rotate(-8, resample=Image.BICUBIC, expand=True))
    return STICKER


def paste_rgba(dst, rgba, x, y):
    h, w = rgba.shape[:2]
    x0, y0, x1, y1 = max(0, x), max(0, y), min(dst.shape[1], x + w), min(dst.shape[0], y + h)
    if x1 <= x0 or y1 <= y0:
        return
    sub = rgba[y0 - y:y1 - y, x0 - x:x1 - x]
    a = sub[:, :, 3:4].astype(np.float32) / 255
    bgr = sub[:, :, 2::-1].astype(np.float32)
    dst[y0:y1, x0:x1] = (dst[y0:y1, x0:x1] * (1 - a) + bgr * a).astype(np.uint8)


def screen_content(seg, t, sw, sh, mt_ins):
    """what the phone shows: black, the ad letterboxed in the middle, or the scrolling feed; plus the FIZZ sticker"""
    scr = np.full((sh, sw, 3), 8, np.uint8)
    ins = seg["ins"]
    if ins.startswith("feed"):
        f = feed_image(ins, sw)
        u = (t - seg["t0"]) / max(0.1, seg["t1"] - seg["t0"])
        off = int((f.shape[0] - sh) * min(1, 0.15 + 0.6 * (1 - (1 - u) ** 2)) * 0.55)
        part = f[off:off + sh]
        scr[:part.shape[0]] = part
    else:
        fr = S(ins).at(mt_ins)
        if fr.shape[0] > fr.shape[1]:               # a vertical ad fills the phone, as it would in the app
            scr = cover(fr, sw, sh).copy()
            st = sticker()
            k = sw / 900
            st = cv2.resize(st, (int(st.shape[1] * k), int(st.shape[0] * k)), interpolation=cv2.INTER_AREA)
            paste_rgba(scr, st, sw - st.shape[1] - int(26 * k), int(40 * k))
            return scr
        vh = int(sw * fr.shape[0] / fr.shape[1])
        y = (sh - vh) // 2 - int(sh * 0.04)
        scr[y:y + vh] = cv2.resize(fr, (sw, vh), interpolation=cv2.INTER_AREA)
        cv2.rectangle(scr, (int(sw * 0.04), y + vh + 18), (int(sw * 0.96), y + vh + 22), (70, 70, 70), -1)   # a plain scrub line
        p = ((mt_ins % S(ins).full) / S(ins).full)
        cv2.rectangle(scr, (int(sw * 0.04), y + vh + 18), (int(sw * (0.04 + 0.92 * p)), y + vh + 22), (235, 235, 235), -1)
    st = sticker()
    k = sw / 900
    st = cv2.resize(st, (int(st.shape[1] * k), int(st.shape[0] * k)), interpolation=cv2.INTER_AREA)
    paste_rgba(scr, st, sw - st.shape[1] - int(26 * k), int(40 * k))
    return scr


def composite_screen(bg, quad, content, keep_thumb=True):
    sh_, sw_ = content.shape[:2]
    M = cv2.getPerspectiveTransform(np.array([[0, 0], [sw_, 0], [sw_, sh_], [0, sh_]], np.float32), quad)
    warped = cv2.warpPerspective(content, M, (W, H), flags=cv2.INTER_LINEAR)
    area = np.zeros((H, W), np.uint8)
    cv2.fillConvexPoly(area, quad.astype(np.int32), 255)
    if keep_thumb:
        g = green_mask(bg)
        g = cv2.dilate(g, np.ones((3, 3), np.uint8))
        m = cv2.bitwise_and(g, cv2.dilate(area, np.ones((15, 15), np.uint8)))
    else:
        m = area
    m = cv2.GaussianBlur(m, (5, 5), 0).astype(np.float32)[:, :, None] / 255
    out = bg.astype(np.float32)
    b, g_, r = out[:, :, 0], out[:, :, 1], out[:, :, 2]          # despill the green edge
    g_[:] = np.minimum(g_, np.maximum(r, b) * 1.05)
    gl = warped.astype(np.float32) * 1.03 + 4                    # the screen glows a little
    out = out * (1 - m) + gl * m
    return np.clip(out, 0, 255).astype(np.uint8)


# ------------------------------------------------------------------ segment renderers
def cover(img, w=W, h=H):
    ih, iw = img.shape[:2]
    k = max(w / iw, h / ih)
    r = cv2.resize(img, (math.ceil(iw * k), math.ceil(ih * k)), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_LINEAR)
    y, x = (r.shape[0] - h) // 2, (r.shape[1] - w) // 2
    return r[y:y + h, x:x + w]


def blurred(img, dim, grade=None):
    small = cv2.resize(cover(img, 270, 480), (270, 480))
    small = cv2.GaussianBlur(small, (0, 0), 9)
    out = cv2.resize(small, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32) * dim
    if grade == "cold":
        out *= np.array([1.18, 1.0, 0.82])
    elif grade == "amber":
        out = out * np.array([0.7, 0.95, 1.2]) + np.array([0, 6, 18])
    return np.clip(out, 0, 255).astype(np.uint8)


def band(fr, y=BAND_Y, w=W, x=0, bg=None):
    out = blurred(fr, 0.42) if bg is None else bg
    h = int(w * 9 / 16)
    out[y:y + h, x:x + w] = cv2.resize(cover(fr, 1280, 720), (w, h), interpolation=cv2.INTER_AREA)
    return out


def speed_at(seg, t):
    if "ramp" in seg:
        pts = seg["ramp"]
        if t <= pts[0][0]:
            return pts[0][1]
        for (a, sa), (b, sb) in zip(pts, pts[1:]):
            if t <= b:
                return sa + (sb - sa) * (t - a) / max(1e-6, b - a)
        return pts[-1][1]
    return seg.get("speed", 1.0)


def media_time(seg, t, key="m0"):
    """m0 + the integral of the speed from t0 to t (exact for piecewise-linear ramps on a fine grid)"""
    n = max(2, int(abs(t - seg["t0"]) * 120))
    xs = np.linspace(seg["t0"], t, n)
    sp = np.array([speed_at(seg, x) for x in xs])
    return seg[key] + float(np.trapezoid(sp, xs)) if n > 1 else seg[key]


LAST = {}


def render_seg(seg, t):
    k = seg["kind"]
    if k == "freeze":
        prev = SEG[SEG.index(seg) - 1]
        fr = render_seg(prev, seg["t0"] - 1 / FPS)
        u = min(1, (t - seg["t0"]) / 0.35)
        gray = cv2.cvtColor(cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY), cv2.COLOR_GRAY2BGR)
        fr = cv2.addWeighted(fr, 1 - 0.85 * u, gray, 0.85 * u, 0)
        z = 1 + 0.04 * (t - seg["t0"]) / (seg["t1"] - seg["t0"])
        M = cv2.getRotationMatrix2D((W / 2, 750), 0, z)
        return cv2.warpAffine(fr, M, (W, H), borderMode=cv2.BORDER_REFLECT)
    mt = media_time(seg, t)
    if k == "full":
        return cover(S(seg["src"]).at(mt))
    if k == "blur":
        return blurred(S(seg["src"]).at(mt), seg.get("dim", 0.4), seg.get("grade"))
    if k == "band":
        return band(S(seg["src"]).at(mt))
    if k == "split":
        a, b = S(seg["src"]).at(mt), S(seg["src2"]).at(media_time(seg, t, "m02"))
        out = blurred(b, 0.3)
        out = band(a, y=300, w=800, x=140, bg=out)
        return band(b, y=770, w=800, x=140, bg=out)
    if k in ("phone", "tv"):
        bg = S(seg["src"]).at(mt).copy()
        bg = cover(bg)
        q = quad_at(seg["src"], mt)
        sw_ = int(max(np.linalg.norm(q[1] - q[0]), np.linalg.norm(q[2] - q[3])))
        sh_ = int(max(np.linalg.norm(q[3] - q[0]), np.linalg.norm(q[2] - q[1])))
        if k == "tv":
            content = cv2.resize(cover(S(seg["ins"]).at(media_time(seg, t, "i0")), 1280, 720), (max(2, sw_), max(2, sh_)))
        else:
            content = screen_content(seg, t, max(2, sw_), max(2, sh_), media_time(seg, t, "i0"))
        return composite_screen(bg, q, content)
    raise ValueError(k)


# ------------------------------------------------------------------ transitions
def ease(u):
    u = min(1, max(0, u))
    return u * u * (3 - 2 * u)


def mblur(img, k, vertical=False):
    k = int(k)
    if k < 3:
        return img
    return cv2.blur(img, (1, k) if vertical else (k, 1))


def frame_at(t):
    i = next(i for i, s in enumerate(SEG) if s["t0"] <= t < s["t1"] or i == len(SEG) - 1)
    seg = SEG[i]
    nxt = SEG[i + 1] if i + 1 < len(SEG) else None
    prev = SEG[i - 1] if i > 0 else None
    # windows around each cut: [t0 - a, t0 + b]
    for (a_seg, b_seg, tc) in ((prev, seg, seg["t0"]), (seg, nxt, nxt["t0"] if nxt else None)):
        if a_seg is None or b_seg is None or tc is None:
            continue
        kind = b_seg.get("into", "cut")
        if kind == "cut":
            continue
        win = {"whip": 0.14, "whipr": 0.14, "whipd": 0.14, "glitch": 0.08, "zoom": 0.12, "crosszoom": 0.18}[kind]
        if not (tc - win <= t < tc + win):
            continue
        A, B = render_seg(a_seg, t), render_seg(b_seg, t)
        if kind.startswith("whip"):
            vert = kind == "whipd"
            L = H if vert else W
            sgn = -1 if kind in ("whip", "whipd") else 1
            if t < tc:
                u = ease((t - (tc - win)) / win)
                off = int(sgn * L * 0.5 * u)
                img = np.roll(A, off, axis=0 if vert else 1)
                return mblur(img, 4 + 160 * u, vert)
            u = ease((t - tc) / win)
            off = int(-sgn * L * 0.5 * (1 - u))
            img = np.roll(B, off, axis=0 if vert else 1)
            return mblur(img, 4 + 160 * (1 - u), vert)
        if kind == "glitch":
            src = A if int(t * FPS) % 2 == 0 and t < tc else B
            out = src.copy()
            sh_ = int(18 * (1 - abs(t - tc) / win))
            out[:, :, 2] = np.roll(src[:, :, 2], sh_, axis=1)
            out[:, :, 0] = np.roll(src[:, :, 0], -sh_, axis=1)
            rng = np.random.default_rng(int(t * 1000))
            for _ in range(7):
                y = int(rng.integers(0, H - 80)); h = int(rng.integers(12, 80)); dx = int(rng.integers(-60, 60))
                out[y:y + h] = np.roll(out[y:y + h], dx, axis=1)
            return out
        if kind == "zoom":
            if t < tc:
                u = ease((t - (tc - win)) / win)
                M = cv2.getRotationMatrix2D((W / 2, 760), 0, 1 + 0.25 * u)
                img = cv2.warpAffine(A, M, (W, H), borderMode=cv2.BORDER_REFLECT)
            else:
                u = ease((t - tc) / win)
                M = cv2.getRotationMatrix2D((W / 2, 760), 0, 1.18 - 0.18 * u)
                img = cv2.warpAffine(B, M, (W, H), borderMode=cv2.BORDER_REFLECT)
            return cv2.addWeighted(img, 1, img, 0, 40 * (1 - abs(t - tc) / win))
        if kind == "crosszoom":
            u = ease((t - (tc - win)) / (2 * win))
            Ma = cv2.getRotationMatrix2D((W / 2, 760), 0, 1 + 0.08 * u)
            Mb = cv2.getRotationMatrix2D((W / 2, 760), 0, 1.08 - 0.08 * u)
            a_ = cv2.warpAffine(A, Ma, (W, H), borderMode=cv2.BORDER_REFLECT)
            b_ = cv2.warpAffine(B, Mb, (W, H), borderMode=cv2.BORDER_REFLECT)
            return cv2.addWeighted(a_, 1 - u, b_, u, 0)
    return render_seg(seg, t)


SEG = edl20.SEG


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="t0", type=float, default=0)
    ap.add_argument("--to", dest="t1", type=float, default=edl20.DUR)
    ap.add_argument("--frames", default="")
    ap.add_argument("--out", default=os.path.join(HERE, "assets/plate.mp4"))
    a = ap.parse_args()
    edl20.dump()
    compute_ranges()
    for k, v in RANGES.items():
        print("range", k, v, flush=True)
    if a.frames:
        os.makedirs(os.path.join(HERE, "work/plate_stills"), exist_ok=True)
        for t in [float(x) for x in a.frames.split(",")]:
            cv2.imwrite(os.path.join(HERE, f"work/plate_stills/p{t:06.2f}.jpg"), frame_at(t), [cv2.IMWRITE_JPEG_QUALITY, 88])
        print("stills ->", os.path.join(HERE, "work/plate_stills"))
        return
    n0, n1 = int(round(a.t0 * FPS)), int(round(a.t1 * FPS))
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-g", "30", "-keyint_min", "30", "-pix_fmt", "yuv420p", "-movflags", "+faststart", a.out],
                         stdin=subprocess.PIPE)
    for n in range(n0, n1):
        p.stdin.write(frame_at(n / FPS).tobytes())
        if n % 150 == 0:
            print(f"plate {n / FPS:6.2f} s", flush=True)
    p.stdin.close()
    p.wait()
    print("wrote", a.out)


if __name__ == "__main__":
    sys.exit(main())
