"""Short #22: the cover (short22-cover.png, 1080x1920). The 16 lit chips from frame one and the title's question,
everything inside y 240-1680 (the area Instagram's grid shows).
Usage: python3 make_cover22.py
"""
from PIL import ImageDraw

import edl22 as E
import make_plate22 as P


def main():
    sh = dict(E.SHOTS[0])
    g = P.shot_grid(sh, 1.2, 0.0).crop((0, 230, P.W, 1170))
    g = g.resize((int(g.width * 0.86), int(g.height * 0.86)), P.Image.LANCZOS)
    im = P.bg()
    im.paste(g, ((P.W - g.width) // 2, 420))
    im = P.vig(im, 0.3)
    d = ImageDraw.Draw(im)
    f1, f2 = P.font(P.FB, 128), P.font(P.FB, 86)
    P.text_center(d, 250, "16 CHIPS.", f1, P.INK)
    y = 1270
    for ln, col in (("DID THEY HELP", P.INK), ("IRAN SPY ON", P.INK), ("US BASES?", P.LIME)):
        P.text_center(d, y, ln, f2, col)
        y += 104
    im.save("short22-cover.png")


if __name__ == "__main__":
    main()
