"""Short #20, dev only: stand-in sources for work/src/ so the plate and the overlays can be built and checked before the
creator's screen recordings and Flow clips arrive. Every stand-in is labelled STAND-IN; none of it ships.
Usage: python3 gen_placeholders.py   (skips any file that already exists, so real files are never overwritten)
"""
import math
import os
import subprocess

import cv2
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "work/src")
os.makedirs(SRC, exist_ok=True)


def write(name, frames, w, h, fps):
    p = os.path.join(SRC, name + ".mp4")
    if os.path.exists(p):
        print("keep", name)
        return
    pr = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgr24", "-s", f"{w}x{h}", "-r", str(fps), "-i", "-",
                           "-c:v", "libx264", "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", p], stdin=subprocess.PIPE)
    for f in frames:
        pr.stdin.write(f.tobytes())
    pr.stdin.close(); pr.wait()
    print("wrote", name)


def label(img, text, y=60, s=1.6):
    cv2.putText(img, text, (30, y), cv2.FONT_HERSHEY_SIMPLEX, s, (0, 0, 0), 8, cv2.LINE_AA)
    cv2.putText(img, text, (30, y), cv2.FONT_HERSHEY_SIMPLEX, s, (255, 255, 255), 3, cv2.LINE_AA)


def bokeh(img, t, rng_seed, n=40, warm=True):
    rng = np.random.default_rng(rng_seed)
    h, w = img.shape[:2]
    over = np.zeros_like(img, np.float32)
    for i in range(n):
        x = (rng.uniform(0, w) + 20 * math.sin(t * 0.7 + i)) % w
        y = rng.uniform(0, h)
        r = rng.uniform(12, 60) * (w / 720)
        col = (40, 160, 255) if warm and i % 3 else (80, 220, 255)
        cv2.circle(over, (int(x), int(y)), int(r), [c * rng.uniform(0.3, 0.8) for c in col], -1, cv2.LINE_AA)
    over = cv2.GaussianBlur(over, (0, 0), 6)
    return np.clip(img + over, 0, 255).astype(np.uint8)


def ad(name, txt, base):
    fr = []
    for i in range(30 * 20):
        t = i / 30
        img = np.zeros((720, 1280, 3), np.uint8)
        img[:] = base
        img = bokeh(img, t, hash(name) % 1000, 25)
        x = int((t * 160) % 1500) - 200                  # a red "truck" box crossing the frame
        cv2.rectangle(img, (x, 380), (x + 260, 520), (40, 40, 210), -1)
        for k in range(12):
            cv2.circle(img, (x + 10 + k * 22, 392), 6, (180, 240, 255), -1)
        label(img, f"STAND-IN {txt}  t={t:4.1f}")
        fr.append(img)
    write(name, fr, 1280, 720, 30)


def phone(name, scroll=False):
    fr = []
    for i in range(24 * 8):
        t = i / 24
        img = np.zeros((1280, 720, 3), np.uint8); img[:] = (18, 22, 34)
        img = bokeh(img, t, 7, 50)
        cx, cy, ang = 360 + 8 * math.sin(t * 1.3), 600 + 10 * math.sin(t * 0.9), 2.5 * math.sin(t * 0.8)
        body = cv2.boxPoints(((cx, cy), (380, 760), ang)).astype(np.int32)
        cv2.fillConvexPoly(img, body, (30, 30, 30))
        scr = cv2.boxPoints(((cx, cy), (348, 720), ang)).astype(np.int32)
        cv2.fillConvexPoly(img, scr, (40, 220, 40))
        cv2.ellipse(img, (int(cx + 150), int(cy + 300)), (120, 260), 20, 0, 360, (120, 150, 200), -1)       # a hand
        if scroll:
            ty = int(cy + 120 - 200 * ((t * 0.6) % 1))
            cv2.ellipse(img, (int(cx + 60), ty), (48, 80), -25, 0, 360, (130, 160, 210), -1)               # the thumb
        label(img, "STAND-IN " + name, 60, 1.0)
        fr.append(img)
    write(name, fr, 720, 1280, 24)


def tv(name):
    fr = []
    for i in range(24 * 8):
        t = i / 24
        img = np.zeros((1280, 720, 3), np.uint8); img[:] = (20, 24, 30)
        img = bokeh(img, t, 9, 40)
        z = 1 + 0.05 * t / 8
        w, h = int(560 * z), int(315 * z)
        cv2.rectangle(img, (360 - w // 2 - 12, 520 - h // 2 - 12), (360 + w // 2 + 12, 520 + h // 2 + 12), (15, 15, 15), -1)
        cv2.rectangle(img, (360 - w // 2, 520 - h // 2), (360 + w // 2, 520 + h // 2), (40, 220, 40), -1)
        label(img, "STAND-IN " + name, 60, 1.0)
        fr.append(img)
    write(name, fr, 720, 1280, 24)


def plain(name, base):
    fr = []
    for i in range(24 * 8):
        t = i / 24
        img = np.zeros((1280, 720, 3), np.uint8); img[:] = base
        img = bokeh(img, t, hash(name) % 100, 60)
        label(img, "STAND-IN " + name, 60, 1.0)
        fr.append(img)
    write(name, fr, 720, 1280, 24)


ad("rec1_1995", "1995 ORIGINAL", (60, 40, 20))
ad("rec2_ai2024", "AI 2024", (40, 30, 50))
ad("rec3_ai2026", "AI 2026", (50, 40, 30))
ad("rec4_enjoyjoy", "ENJOY JOY 2026", (30, 60, 40))
phone("flow01_phone_hold")
phone("flow02_thumb_scroll", scroll=True)
tv("flow03_tv_glow")
plain("flow04_lights_slowmo", (10, 14, 26))
plain("flow05_snow_street", (40, 30, 20))
plain("flow06_phone_down", (20, 24, 34))
