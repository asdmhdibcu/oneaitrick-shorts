"""Short #21: build the footage plate (assets/plate.mp4, 1080x1920, 30 fps, silent) from the edit list (edl21.py).

Sources are linked in work/src/ (git-ignored): viral.mov (the creator's recording of the viral call, 720x850 with a
black bar under it), nuance.mp4 (Nuance Labs' own launch film), veoa/veob (this short's two Veo clips) and the #20 Flow
clips flow01 (a hand holding a green phone) and flow02 (a thumb scrolling one). Each source is cached once as 60 fps
JPEG frames: the launch film motion-interpolated (it plays slowed), the rest frame-blended. The green phone screen is
found per frame (#20's HSV key and smoothed quad) and the insert is warped into it: Emma's call filling the screen,
a real page strip scrolling (make_pages21.py, with the hidden word NUPLEX as a sticker on Nuance's page), or a chat.
Every segment is then graded for its mood (GRADES: the voice's v4 tag for the line, see edl21.py), so the picture
turns when the voice turns. Transitions (whip, glitch, zoom-through, cross-zoom) are built here; handheld sway, punches,
cards and captions are in index.html.
Usage: python3 make_plate21.py [--from T --to T] [--frames t1,t2,...]   (--frames writes stills to work/plate_stills/)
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

import edl21

HERE = os.path.dirname(os.path.abspath(__file__))
SRC, CACHE = os.path.join(HERE, "work/src"), os.path.join(HERE, "work/cache")
FILES = {"viral": "viral", "nuance": "nuance", "veoa": "veoa", "veob": "veob",
         "flow01": "flow01_phone_hold", "flow02": "flow02_thumb_scroll", "flow06": "flow06_phone_down"}
CROPS = {"viral": "720:632:0:2", "nuance": "", "veoa": "", "veob": ""}   # the viral recording has a black bar under the call
VERTICAL = ("flow01", "flow02", "flow06", "veoa", "veob")
INTERP = ("nuance",)                 # slowed to 0.35-0.8x: motion-interpolated
FPS, CF = 30, 60
W, H = 1080, 1920
FONT_B = "/usr/share/fonts/opentype/inter/Inter-Black.otf"
FONT_X = "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf"
FONT_R = "/usr/share/fonts/opentype/inter/Inter-Medium.otf"


def sh(cmd):
    subprocess.run(cmd, check=True)


def src_path(name):
    for ext in (".mp4", ".mov"):
        p = os.path.join(SRC, FILES[name] + ext)
        if os.path.exists(p):
            return p
    raise FileNotFoundError(f"work/src/{FILES[name]}.mp4 is missing")


class Src:
    """60 fps JPEG cache of the parts of one source the edit uses (RANGES), sampled at any media time, blended"""
    def __init__(self, name):
        self.name = name
        p = src_path(name)
        self.full = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                                         capture_output=True, text=True).stdout)
        self.chunks = []
        for a, b in RANGES.get(name, [(0.0, self.full)]):
            a, b = max(0.0, a), min(self.full - 0.05, b)
            d = os.path.join(CACHE, name, f"{a:07.2f}_{b:07.2f}")
            stamp = os.path.join(d, "_src.txt")
            key = f"{os.path.realpath(p)} {os.path.getsize(p)} v21"
            if not (os.path.exists(stamp) and open(stamp).read() == key):
                self.build(p, d, a, b)
                open(stamp, "w").write(key)
            n = len([f for f in os.listdir(d) if f.endswith(".jpg")])
            self.chunks.append((a, a + n / CF, d, n))
        self.mem = {}

    def build(self, p, d, a, b):
        os.makedirs(d, exist_ok=True)
        for f in os.listdir(d):
            os.remove(os.path.join(d, f))
        crop = CROPS.get(self.name, "")
        vf = [f"crop={crop}"] if crop else []
        if self.name in VERTICAL:
            vf.append("scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920")
        else:
            vf.append("scale='min(1280,iw)':-2")
        vf.append(f"minterpolate=fps={CF}:mi_mode=mci:mc_mode=aobmc:me_mode=bidir:vsbmc=1" if self.name in INTERP else f"framerate=fps={CF}")
        print(f"[cache] {self.name} {a:.2f}-{b:.2f}", flush=True)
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
        d, n, x = self.locate(min(max(t, 0.0), self.full - 0.06))
        i = math.floor(x)
        a = x - i
        f0 = self.frame(d, n, i)
        if a < 0.08 or i + 1 >= n:
            return f0
        return cv2.addWeighted(f0, 1 - a, self.frame(d, n, i + 1), a, 0)


SEG = edl21.SEG
RANGES = {}


def speed_at(pts, t):
    if t <= pts[0][0]:
        return pts[0][1]
    for (a, sa), (b, sb) in zip(pts, pts[1:]):
        if t <= b:
            return sa + (sb - sa) * (t - a) / max(1e-6, b - a)
    return pts[-1][1]


def integ(m0, pts, t0, t):
    n = max(2, int(abs(t - t0) * 120))
    xs = np.linspace(t0, t, n)
    return m0 + float(np.trapezoid([speed_at(pts, x) for x in xs], xs))


def media_time(seg, t):
    return seg["m0"] + (t - seg["t0"]) * seg.get("speed", 1.0)


def ins_time(seg, t):
    if "iramp" in seg:
        return integ(seg["i0"], seg["iramp"], seg["t0"], t)
    return seg["i0"] + (t - seg["t0"]) * seg.get("ispeed", 1.0)


def compute_ranges(pad=0.35):
    need = {}
    for seg in SEG:
        ts = np.linspace(seg["t0"] - 0.25, seg["t1"] + 0.25, 40)
        if seg.get("src"):
            ms = [media_time(seg, t) if seg["kind"] != "still" else seg["m0"] for t in ts]
            need.setdefault(seg["src"], []).append((min(ms) - pad, max(ms) + pad))
        if seg.get("ins") == "viral":
            ms = [ins_time(seg, t) for t in ts]
            need.setdefault("viral", []).append((min(ms) - pad, max(ms) + pad))
    for src, rs in need.items():
        rs.sort()
        merged = [list(rs[0])]
        for a, b in rs[1:]:
            if a <= merged[-1][1] + 1.0:
                merged[-1][1] = max(merged[-1][1], b)
            else:
                merged.append([a, b])
        RANGES[src] = [(round(max(0, a), 2), round(b, 2)) for a, b in merged]
    return RANGES


SOURCES = {}


def S(name):
    if name not in SOURCES:
        SOURCES[name] = Src(name)
    return SOURCES[name]


# ------------------------------------------------------------------ green screens (#20)
def green_mask(img):
    hsv = cv2.cvtColor(img, cv2.COLOR_BGR2HSV)
    m = cv2.inRange(hsv, (35, 70, 50), (90, 255, 255))
    m = cv2.morphologyEx(m, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    return cv2.morphologyEx(m, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))


def order(pts):
    pts = np.array(pts, np.float32).reshape(-1, 2)
    s, d = pts.sum(1), np.diff(pts, axis=1).ravel()
    return np.array([pts[np.argmin(s)], pts[np.argmin(d)], pts[np.argmax(s)], pts[np.argmax(d)]], np.float32)


def find_quad(img):
    m = green_mask(img)
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    if not cs:
        return None
    c = max(cs, key=cv2.contourArea)
    if cv2.contourArea(c) < 0.01 * img.shape[0] * img.shape[1]:
        return None
    hull = cv2.convexHull(c)
    ap = cv2.approxPolyDP(hull, 0.02 * cv2.arcLength(hull, True), True)
    if len(ap) == 4:
        return order(ap)
    return order(cv2.boxPoints(cv2.minAreaRect(hull)))


QUADS = {}


def chunk_quads(src, d, n):
    jp = os.path.join(d, "_quads.json")
    if os.path.exists(jp) and json.load(open(jp)).get("n") == n:
        return np.array(json.load(open(jp))["q"], np.float32)
    raw = [find_quad(src.frame(d, n, i)) for i in range(n)]
    good = [r for r in raw if r is not None]
    if not good:
        raise RuntimeError(f"{src.name}: no green screen found in {d}")
    last, q = good[0], []
    for r in raw:
        if r is not None and np.abs(r - last).max() < 0.06 * W:
            last = r
        q.append(last)
    q = np.array(q, np.float32)
    k = 7
    pad = np.concatenate([q[:1].repeat(k // 2, 0), q, q[-1:].repeat(k // 2, 0)])
    q = np.stack([pad[i:i + len(q)] for i in range(k)]).mean(0)
    json.dump({"n": n, "q": q.tolist()}, open(jp, "w"))
    return q


def quad_at(name, t):
    s = S(name)
    d, n, x = s.locate(min(max(t, 0.0), s.full - 0.06))
    if d not in QUADS:
        QUADS[d] = chunk_quads(s, d, n)
    q = QUADS[d]
    i = int(min(max(0, math.floor(x)), n - 1))
    a = min(1.0, max(0.0, x - i))
    return (q[i] * (1 - a) + q[min(i + 1, n - 1)] * a).astype(np.float32)


def composite_screen(bg, quad, content):
    c = quad.mean(0)
    quad = (c + (quad - c) * 1.025).astype(np.float32)     # a touch past the green edge, so no green rim shows on dark screens
    sh_, sw_ = content.shape[:2]
    M = cv2.getPerspectiveTransform(np.array([[0, 0], [sw_, 0], [sw_, sh_], [0, sh_]], np.float32), quad)
    warped = cv2.warpPerspective(content, M, (W, H), flags=cv2.INTER_LINEAR)
    area = np.zeros((H, W), np.uint8)
    cv2.fillConvexPoly(area, quad.astype(np.int32), 255)
    g = cv2.dilate(green_mask(bg), np.ones((3, 3), np.uint8))
    m = cv2.bitwise_and(g, cv2.dilate(area, np.ones((25, 25), np.uint8)))
    m = cv2.GaussianBlur(m, (5, 5), 0).astype(np.float32)[:, :, None] / 255
    out = bg.astype(np.float32)
    b, g_, r = out[:, :, 0], out[:, :, 1], out[:, :, 2]
    g_[:] = np.minimum(g_, np.maximum(r, b) * 1.05)
    gl = warped.astype(np.float32) * 1.03 + 4
    out = out * (1 - m) + gl * m
    return np.clip(out, 0, 255).astype(np.uint8)


# ------------------------------------------------------------------ screen contents
def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf", size)


def cover(img, w=W, h=H, fy=0.5):
    ih, iw = img.shape[:2]
    k = max(w / iw, h / ih)
    r = cv2.resize(img, (math.ceil(iw * k), math.ceil(ih * k)), interpolation=cv2.INTER_AREA if k < 1 else cv2.INTER_LINEAR)
    y, x = int((r.shape[0] - h) * fy), (r.shape[1] - w) // 2
    return r[y:y + h, x:x + w]


STRIP = {}


def strip(name, sw):
    if (name, sw) not in STRIP:
        im = cv2.imread(os.path.join(HERE, f"work/strips/{name}.png"))
        k = sw / im.shape[1]
        STRIP[(name, sw)] = cv2.resize(im, (sw, int(im.shape[0] * k)), interpolation=cv2.INTER_AREA)
        if len(STRIP) > 6:
            STRIP.clear()
            return strip(name, sw)
    return STRIP[(name, sw)]


STICKER = None


def sticker():
    """the hidden word: a small lime sticker reading NUPLEX 1.0, slightly turned, with a soft shadow"""
    global STICKER
    if STICKER is None:
        im = Image.new("RGBA", (360, 130), (0, 0, 0, 0))
        d = ImageDraw.Draw(im)
        d.rounded_rectangle([14, 20, 346, 116], 28, fill=(0, 0, 0, 90))
        d.rounded_rectangle([8, 12, 340, 108], 28, fill=(200, 255, 77, 255))
        f = font(FONT_B, 54)
        tw = d.textlength("NUPLEX 1.0", font=f)
        d.text((174 - tw / 2, 24), "NUPLEX 1.0", font=f, fill=(11, 12, 16, 255))
        STICKER = np.array(im.rotate(-7, resample=Image.BICUBIC, expand=True))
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


def ease(u):
    u = min(1, max(0, u))
    return u * u * (3 - 2 * u)


def chat_screen(t, sw, sh):
    """a plain dark message screen (no brand): the thumb types "are you an AI?", sends it, and it shrinks to a dot"""
    K = edl21
    img = Image.new("RGB", (sw, sh), (11, 12, 17))
    d = ImageDraw.Draw(img)
    k = sw / 480
    d.rectangle([0, 0, sw, int(118 * k)], fill=(22, 24, 31))
    d.ellipse([int(20 * k), int(40 * k), int(70 * k), int(90 * k)], fill=(70, 74, 88))
    d.text((int(84 * k), int(46 * k)), "Video call", font=font(FONT_X, int(26 * k)), fill=(235, 236, 240))
    d.text((int(84 * k), int(78 * k)), "live now", font=font(FONT_R, int(18 * k)), fill=(150, 154, 166))
    msg = "are you an AI?"
    ty0, ty1 = K.ws("ask") + 0.05, K.we("AI?", 1, 69.0) + 0.05
    sent = K.we("AI?", 1, 69.0) + 0.25
    n = int(round(len(msg) * ease((t - ty0) / (ty1 - ty0)))) if t < ty1 else len(msg)
    fb = font(FONT_X, int(34 * k))
    kb_top = int(sh - 300 * k)
    if t < sent:
        # the input field and keyboard while typing
        d.rectangle([0, kb_top - int(86 * k), sw, sh], fill=(22, 24, 31))
        d.rounded_rectangle([int(16 * k), kb_top - int(72 * k), sw - int(80 * k), kb_top - int(16 * k)], int(28 * k), fill=(40, 43, 54))
        txt = msg[:n] + ("|" if int(t * 3) % 2 == 0 else "")
        d.text((int(36 * k), kb_top - int(62 * k)), txt, font=fb, fill=(245, 245, 242))
        d.ellipse([sw - int(66 * k), kb_top - int(70 * k), sw - int(16 * k), kb_top - int(20 * k)], fill=(200, 255, 77) if n == len(msg) else (70, 74, 88))
        kw = (sw - int(20 * k)) / 10
        for r, row in enumerate(("qwertyuiop", "asdfghjkl", "zxcvbnm")):
            x0 = int(10 * k) + (r * kw / 2)
            for c, ch in enumerate(row):
                x = x0 + c * kw
                y = kb_top + int(14 * k) + r * int(70 * k)
                d.rounded_rectangle([x + 3 * k, y, x + kw - 3 * k, y + 58 * k], int(8 * k), fill=(52, 55, 68))
                d.text((x + kw / 2 - 8 * k, y + 12 * k), ch, font=font(FONT_R, int(26 * k)), fill=(230, 231, 236))
        d.rounded_rectangle([int(10 * k) + 2 * kw, kb_top + int(224 * k), int(10 * k) + 8 * kw, kb_top + int(282 * k)], int(8 * k), fill=(52, 55, 68))
    else:
        # the sent bubble rises, then shrinks to a dot on "a very, very small question"
        u = ease((t - sent) / 0.35)
        s = 1.0 - 0.45 * ease((t - K.t_small - 0.15) / 0.55)
        bw, bh = d.textlength(msg, font=fb) + 56 * k, 78 * k
        xr, cy = sw - 30 * k, sh * (0.78 - 0.32 * u)
        w2, h2 = max(24 * k, bw * s), max(24 * k, bh * s)
        d.rounded_rectangle([xr - w2, cy - h2 / 2, xr, cy + h2 / 2], int(h2 / 2), fill=(200, 255, 77))
        if s > 0.4:
            f2 = font(FONT_X, max(8, int(34 * k * s)))
            tw = d.textlength(msg, font=f2)
            d.text((xr - w2 / 2 - tw / 2, cy - 21 * k * s), msg, font=f2, fill=(11, 12, 16))
        d.text((xr - int(100 * k), cy + h2 / 2 + 10 * k), "Delivered", font=font(FONT_R, int(18 * k)), fill=(150, 154, 166))
        if t > K.t_small + 1.1:                                           # the other side starts typing
            yy = cy + h2 / 2 + 70 * k
            d.rounded_rectangle([30 * k, yy, 150 * k, yy + 64 * k], int(32 * k), fill=(44, 47, 58))
            for j in range(3):
                a_ = 0.45 + 0.55 * abs(math.sin((t * 4 - j * 0.6)))
                c = int(120 + 120 * a_)
                d.ellipse([52 * k + j * 30 * k, yy + 24 * k, 68 * k + j * 30 * k, yy + 40 * k], fill=(c, c, c + 6))
    return cv2.cvtColor(np.array(img), cv2.COLOR_RGB2BGR)


def screen_content(seg, t, sw, sh):
    ins = seg["ins"]
    if ins == "viral":
        fr = S("viral").at(ins_time(seg, t))
        scr = cover(fr, sw, sh, fy=0.35).copy()
        g = np.linspace(0.55, 1.0, int(sh * 0.12))[:, None, None]      # a soft top shade, like a call screen
        scr[:len(g)] = (scr[:len(g)] * g).astype(np.uint8)
        if "glitch" in seg:                                               # frame one (and the last frame): the frozen call, torn
            mt = ins_time(seg, t)
            scr = rgb_split(scr, speed_at(seg["glitch"], t), t, seed=int(mt * 30))
        return scr
    if ins == "chat":
        return chat_screen(t, sw, sh)
    if ins.startswith("strip:"):
        st = strip(ins.split(":")[1], sw)
        mx = max(0, st.shape[0] - sh)
        u = speed_at(seg["scroll"], t)                                  # 0..1 of the scroll range
        off = int(mx * min(1, max(0, u)))
        scr = np.full((sh, sw, 3), 255, np.uint8)
        part = st[off:off + sh]
        scr[:part.shape[0]] = part
        if seg.get("sticker"):
            s_ = sticker()
            kk = sw / 820
            s_ = cv2.resize(s_, (int(s_.shape[1] * kk), int(s_.shape[0] * kk)), interpolation=cv2.INTER_AREA)
            paste_rgba(scr, s_, sw - s_.shape[1] - int(14 * kk), int(st.shape[0] * 300 / 3098) - off)   # right of the date, under the title
        return scr
    raise ValueError(ins)


# ------------------------------------------------------------------ segment renderers
def blurred(img, dim):
    small = cv2.resize(cover(img, 270, 480), (270, 480))
    small = cv2.GaussianBlur(small, (0, 0), 9)
    return np.clip(cv2.resize(small, (W, H), interpolation=cv2.INTER_CUBIC).astype(np.float32) * dim, 0, 255).astype(np.uint8)


def rounded(img, r):
    m = np.zeros(img.shape[:2], np.uint8)
    h, w = m.shape
    cv2.rectangle(m, (r, 0), (w - r, h), 255, -1)
    cv2.rectangle(m, (0, r), (w, h - r), 255, -1)
    for cx, cy in ((r, r), (w - r, r), (r, h - r), (w - r, h - r)):
        cv2.circle(m, (cx, cy), r, 255, -1, cv2.LINE_AA)
    return m


def place(bg, fr, x, y, w, r=28):
    h = int(fr.shape[0] * w / fr.shape[1])
    f = cv2.resize(fr, (w, h), interpolation=cv2.INTER_AREA)
    m = rounded(f, r).astype(np.float32)[:, :, None] / 255
    y0, y1 = max(0, y), min(H, y + h)
    sub = f[y0 - y:y1 - y]
    mm = m[y0 - y:y1 - y]
    bg[y0:y1, x:x + w] = (bg[y0:y1, x:x + w] * (1 - mm) + sub * mm).astype(np.uint8)
    return bg


def rgb_split(img, px, t, seed=None):
    if px < 0.5:
        return img
    out = img.copy()
    p = int(px)
    out[:, :, 2] = np.roll(img[:, :, 2], p, axis=1)
    out[:, :, 0] = np.roll(img[:, :, 0], -p, axis=1)
    rng = np.random.default_rng(int(t * 30) if seed is None else seed)
    hh = img.shape[0]
    for _ in range(int(px / 3)):                       # torn rows, more of them as the voice breaks
        y = int(rng.integers(0, hh - 60)); h = int(rng.integers(6, 50)); dx = int(rng.integers(-3 * p, 3 * p + 1))
        out[y:y + h] = np.roll(out[y:y + h], dx, axis=1)
    return out


VIS_Y, VIS_H = 280, 940                  # the visual zone above the captions


def render_seg(seg, t):
    k = seg["kind"]
    if k == "black":
        return np.full((H, W, 3), (10, 5, 4), np.uint8)
    if k == "still":
        fr = S(seg["src"]).at(seg["m0"])
        out = blurred(fr, 0.3)
        z = 1.0 + 0.06 * (t - seg["t0"]) / (seg["t1"] - seg["t0"])
        w = int(1000 * z)
        out = place(out, fr, (W - w) // 2, VIS_Y + (VIS_H - int(fr.shape[0] * w / fr.shape[1])) // 2 - 20, w)
        if seg.get("rgb"):
            out = rgb_split(out, seg["rgb"], t, seed=int(seg["m0"] * 30))
        if seg.get("dim"):
            out = (out.astype(np.float32) * seg["dim"]).astype(np.uint8)
        return out
    if k == "crop":
        st = cv2.imread(os.path.join(HERE, f"work/strips/{seg['strip']}.png"))[seg["y0"]:seg["y1"], seg.get("x0", 0):seg.get("x1", 99999)]
        out = blurred(st, 0.32)
        u = (t - seg["t0"]) / (seg["t1"] - seg["t0"])
        w = int(1000 * (1.08 - 0.08 * ease(u * 1.6)))                     # the breath out: a slow push-out that settles
        return place(out, st, (W - w) // 2, VIS_Y + (VIS_H - int(st.shape[0] * w / st.shape[1])) // 2 - 40, w)
    mt = media_time(seg, t)
    if k == "full":
        return cover(S(seg["src"]).at(mt))
    if k == "blur":
        return blurred(S(seg["src"]).at(mt), seg.get("dim", 0.4))
    if k == "band":
        fr = S(seg["src"]).at(mt)
        out = blurred(fr, 0.38)
        y = 214 if seg.get("top") else 330
        out[y:y + 810] = cv2.resize(cover(fr, 1280, 960), (1080, 810), interpolation=cv2.INTER_AREA)
        return out
    if k == "frame":
        fr = S(seg["src"]).at(mt)
        out = blurred(fr, 0.34)
        out = place(out, fr, 40, VIS_Y + (VIS_H - int(fr.shape[0] * 1000 / fr.shape[1])) // 2 - 20, 1000)
        if "rgb" in seg:
            out = rgb_split(out, speed_at(seg["rgb"], t), t)
        return out
    if k == "phone":
        bg = cover(S(seg["src"]).at(mt))
        q = quad_at(seg["src"], mt)
        sw_ = int(max(np.linalg.norm(q[1] - q[0]), np.linalg.norm(q[2] - q[3])))
        sh_ = int(max(np.linalg.norm(q[3] - q[0]), np.linalg.norm(q[2] - q[1])))
        return composite_screen(bg, q, screen_content(seg, t, max(2, sw_), max(2, sh_)))
    raise ValueError(k)


# ------------------------------------------------------------------ the mood grades: the picture follows the voice's tag
# mul: RGB gain; sat: saturation; con: contrast around mid-grey; bri: brightness; lift: RGB added to the shadows;
# bloom: soft glow of the highlights. Every value is checked on contact sheets (BUILD.md).
GRADES = {
    "serious":   dict(mul=(0.88, 0.98, 1.10), sat=0.70, con=1.12, bri=0.92, lift=(0, 4, 12), bloom=0.0),
    "curious":   dict(mul=(0.97, 1.00, 1.04), sat=0.98, con=1.04, bri=1.00, lift=(0, 0, 4), bloom=0.0),
    "amused":    dict(mul=(1.10, 1.02, 0.86), sat=1.28, con=1.06, bri=1.13, lift=(8, 4, 0), bloom=0.12),
    "eerie":     dict(mul=(1.16, 0.80, 0.84), sat=0.62, con=1.22, bri=0.86, lift=(14, 0, 4), bloom=0.0),
    "softly":    dict(mul=(1.05, 0.99, 0.96), sat=0.82, con=0.90, bri=1.03, lift=(16, 12, 14), bloom=0.25),
    "surprised": dict(mul=(1.00, 1.02, 1.06), sat=1.22, con=1.10, bri=1.10, lift=(0, 0, 0), bloom=0.10),
    "threat":    dict(mul=(1.14, 0.80, 0.74), sat=0.50, con=1.26, bri=0.72, lift=(6, 0, 0), bloom=0.0),
    "warmly":    dict(mul=(1.12, 1.00, 0.90), sat=1.08, con=0.95, bri=1.08, lift=(16, 9, 5), bloom=0.25),
    "playful":   dict(mul=(1.04, 1.00, 1.04), sat=1.30, con=1.08, bri=1.06, lift=(0, 0, 6), bloom=0.05),
}
# moments inside a mood: the sigh (a breath out: the colour drains a little) and the chuckle (a quick lift)
MOMENTS = [(edl21.t_sigh, 1.1, dict(sat=0.75, bri=0.94)), (edl21.t_chuckle, 0.5, dict(bri=1.06, sat=1.08))]


def mix_grade(a, b, u):
    A, B = GRADES[a], GRADES[b]
    out = {}
    for k in A:
        if isinstance(A[k], tuple):
            out[k] = tuple(x + (y - x) * u for x, y in zip(A[k], B[k]))
        else:
            out[k] = A[k] + (B[k] - A[k]) * u
    return out


def grade(img, t):
    a, b, u = edl21.mood_at(t)
    G = mix_grade(a, b, ease(u))
    for tm, dur, ch in MOMENTS:
        w = math.sin(math.pi * min(1, max(0, (t - tm) / dur))) if tm <= t <= tm + dur else 0.0
        for k, v in ch.items():
            G[k] = G[k] * (1 + (v - 1) * w)
    # every step but the glow is affine, so the whole grade is one 3x4 colour matrix on the 8-bit frame (BGR)
    wl = np.array([0.114, 0.587, 0.299], np.float32)
    S_ = G["sat"] * np.eye(3, dtype=np.float32) + (1 - G["sat"]) * np.outer(np.ones(3, np.float32), wl)
    mul = np.array(G["mul"][::-1], np.float32) * G["bri"]
    lift = np.array(G["lift"][::-1], np.float32) / 255.0
    A = ((1 - lift) * mul)[:, None] * (G["con"] * S_)
    off = 255 * ((1 - lift) * mul * 0.5 * (1 - G["con"]) + lift)
    out = cv2.transform(img, np.hstack([A, off[:, None]]).astype(np.float32))
    if G["bloom"] > 0.01:
        small = cv2.resize(out, (W // 8, H // 8), interpolation=cv2.INTER_AREA).astype(np.float32) / 255
        glow = cv2.GaussianBlur(np.clip(small - 0.6, 0, 1) * 2.5, (0, 0), 6) * G["bloom"] * 255
        out = cv2.add(out, cv2.resize(np.clip(glow, 0, 255).astype(np.uint8), (W, H), interpolation=cv2.INTER_LINEAR))
    return out


def graded(seg, t):
    return grade(render_seg(seg, t), t)


# ------------------------------------------------------------------ transitions (#20)
def mblur(img, k, vertical=False):
    k = int(k)
    if k < 3:
        return img
    return cv2.blur(img, (1, k) if vertical else (k, 1))


WIN = {"whip": 0.14, "whipr": 0.14, "whipd": 0.14, "glitch": 0.08, "zoom": 0.12, "crosszoom": 0.22}


def frame_at(t):
    i = next(i for i, s in enumerate(SEG) if s["t0"] <= t < s["t1"] or i == len(SEG) - 1)
    seg = SEG[i]
    nxt = SEG[i + 1] if i + 1 < len(SEG) else None
    prev = SEG[i - 1] if i > 0 else None
    for (a_seg, b_seg, tc) in ((prev, seg, seg["t0"]), (seg, nxt, nxt["t0"] if nxt else None)):
        if a_seg is None or b_seg is None or tc is None:
            continue
        kind = b_seg.get("into", "cut")
        if kind == "cut":
            continue
        win = WIN[kind]
        if not (tc - win <= t < tc + win):
            continue
        A, B = graded(a_seg, min(t, a_seg["t1"] - 1e-3)), graded(b_seg, max(t, b_seg["t0"]))
        if kind.startswith("whip"):
            vert = kind == "whipd"
            L = H if vert else W
            sgn = -1 if kind in ("whip", "whipd") else 1
            if t < tc:
                u = ease((t - (tc - win)) / win)
                return mblur(np.roll(A, int(sgn * L * 0.5 * u), axis=0 if vert else 1), 4 + 160 * u, vert)
            u = ease((t - tc) / win)
            return mblur(np.roll(B, int(-sgn * L * 0.5 * (1 - u)), axis=0 if vert else 1), 4 + 160 * (1 - u), vert)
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
                img = cv2.warpAffine(A, cv2.getRotationMatrix2D((W / 2, 760), 0, 1 + 0.25 * u), (W, H), borderMode=cv2.BORDER_REFLECT)
            else:
                u = ease((t - tc) / win)
                img = cv2.warpAffine(B, cv2.getRotationMatrix2D((W / 2, 760), 0, 1.18 - 0.18 * u), (W, H), borderMode=cv2.BORDER_REFLECT)
            return cv2.addWeighted(img, 1, img, 0, 40 * (1 - abs(t - tc) / win))
        if kind == "crosszoom":
            u = ease((t - (tc - win)) / (2 * win))
            a_ = cv2.warpAffine(A, cv2.getRotationMatrix2D((W / 2, 760), 0, 1 + 0.08 * u), (W, H), borderMode=cv2.BORDER_REFLECT)
            b_ = cv2.warpAffine(B, cv2.getRotationMatrix2D((W / 2, 760), 0, 1.08 - 0.08 * u), (W, H), borderMode=cv2.BORDER_REFLECT)
            return cv2.addWeighted(a_, 1 - u, b_, u, 0)
    return graded(seg, t)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--from", dest="t0", type=float, default=0)
    ap.add_argument("--to", dest="t1", type=float, default=edl21.DUR)
    ap.add_argument("--frames", default="")
    ap.add_argument("--out", default=os.path.join(HERE, "assets/plate.mp4"))
    ap.add_argument("--cache-only", action="store_true")
    a = ap.parse_args()
    edl21.dump()
    compute_ranges()
    for k, v in RANGES.items():
        print("range", k, v, flush=True)
    for k in RANGES:
        S(k)
    if a.cache_only:
        return
    if a.frames:
        os.makedirs(os.path.join(HERE, "work/plate_stills"), exist_ok=True)
        for t in [float(x) for x in a.frames.split(",")]:
            cv2.imwrite(os.path.join(HERE, f"work/plate_stills/p{t:06.2f}.jpg"), frame_at(t), [cv2.IMWRITE_JPEG_QUALITY, 88])
        print("stills ->", os.path.join(HERE, "work/plate_stills"))
        return
    n0, n1 = int(round(a.t0 * FPS)), int(round(a.t1 * FPS))
    p = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-g", "30", "-keyint_min", "30", "-pix_fmt", "yuv420p",
                          "-movflags", "+faststart", a.out], stdin=subprocess.PIPE)
    for n in range(n0, n1):
        p.stdin.write(frame_at(n / FPS).tobytes())
        if n % 150 == 0:
            print(f"plate {n / FPS:6.2f} s", flush=True)
    p.stdin.close()
    p.wait()
    print("wrote", a.out)


if __name__ == "__main__":
    sys.exit(main())
