"""Styleframe 3 v2 · the pressure house, illustrated. Writes house.svg (1920x1080).
Mian and Biwi at a small table with the chai cup between them; Ammi at the door,
behen on the phone, susraal's expectations above the roof, sahara under the floor.
Labels are added in HTML (Noto Nastaliq) by frames.js, so the SVG holds no text."""
import random
import people as P

W, H = 1920, 1080
FX0, FX1, FY0, FY1 = 400, 1520, 300, 780          # front cut of the room
BX0, BX1, BY0, BY1 = 600, 1320, 350, 640          # back wall
out = []
add = out.append


def defs():
    return P.defs() + """
  <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a0d16"/><stop offset=".7" stop-color="#0d0f16"/><stop offset="1" stop-color="#08080b"/></linearGradient>
  <radialGradient id="houseGlow" cx=".5" cy=".55" r=".55"><stop offset="0" stop-color="#ffb35c" stop-opacity=".28"/><stop offset="1" stop-color="#ffb35c" stop-opacity="0"/></radialGradient>
  <radialGradient id="backWall" cx=".5" cy=".2" r=".9"><stop offset="0" stop-color="#f7e2bf"/><stop offset=".55" stop-color="#e2c194"/><stop offset="1" stop-color="#b78b5d"/></radialGradient>
  <linearGradient id="leftWall" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8f6a47"/><stop offset="1" stop-color="#cfa77a"/></linearGradient>
  <linearGradient id="rightWall" x1="1" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#8a6544"/><stop offset="1" stop-color="#c99f72"/></linearGradient>
  <linearGradient id="ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e4330"/><stop offset="1" stop-color="#8d6a4b"/></linearGradient>
  <linearGradient id="floorG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b5236"/><stop offset="1" stop-color="#5a3922"/></linearGradient>
  <linearGradient id="roofG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c4643c"/><stop offset="1" stop-color="#8c3f22"/></linearGradient>
  <linearGradient id="cutG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f1e1c6"/><stop offset="1" stop-color="#d2bb98"/></linearGradient>
  <linearGradient id="slabG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9c3a2"/><stop offset="1" stop-color="#a88a66"/></linearGradient>
  <radialGradient id="lampCone" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#ffe2a8" stop-opacity=".55"/><stop offset=".6" stop-color="#ffcf7d" stop-opacity=".12"/><stop offset="1" stop-color="#ffcf7d" stop-opacity="0"/></radialGradient>
  <radialGradient id="warmPool" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ffd089" stop-opacity=".45"/><stop offset="1" stop-color="#ffd089" stop-opacity="0"/></radialGradient>
  <radialGradient id="saharaGlow" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ffcf7a" stop-opacity=".95"/><stop offset=".5" stop-color="#ffab4a" stop-opacity=".35"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>
  <linearGradient id="handG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7ad7c"/><stop offset="1" stop-color="#b5784e"/></linearGradient>
  <linearGradient id="doorLight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe1a6"/><stop offset="1" stop-color="#e8a55a"/></linearGradient>
  <linearGradient id="nightWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#101d44"/><stop offset="1" stop-color="#2a3f78"/></linearGradient>
  <linearGradient id="phoneG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2b2d35"/><stop offset="1" stop-color="#0d0e12"/></linearGradient>
  <linearGradient id="callBg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a4a5e"/><stop offset="1" stop-color="#1b2230"/></linearGradient>
  <linearGradient id="scrollG" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9dcc0"/><stop offset=".5" stop-color="#f7eedb"/><stop offset="1" stop-color="#dccdaf"/></linearGradient>
  <linearGradient id="amberArrow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#ffb547" stop-opacity="0"/><stop offset="1" stop-color="#ffb547"/></linearGradient>
  <linearGradient id="greyArrow" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#cdd3df" stop-opacity="0"/><stop offset="1" stop-color="#cdd3df" stop-opacity=".85"/></linearGradient>
  <filter id="plaster" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="3" seed="7"/><feColorMatrix values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .15  0 0 0 .22 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="plasterBig" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".018" numOctaves="3" seed="3"/><feColorMatrix values="0 0 0 0 .3  0 0 0 0 .2  0 0 0 0 .1  0 0 0 .28 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="woodGrain" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".004 .35" numOctaves="2" seed="11"/><feColorMatrix values="0 0 0 0 .2  0 0 0 0 .12  0 0 0 0 .05  0 0 0 .35 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
  <filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="blur30" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="30"/></filter>
  <filter id="blur80" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="80"/></filter>
  <linearGradient id="handFade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".62" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <mask id="unusedMask" maskUnits="userSpaceOnUse" x="0" y="760" width="1920" height="200"><rect x="0" y="760" width="1920" height="150" fill="url(#handFade)"/></mask>
  <clipPath id="roomClip"><rect x="400" y="300" width="1120" height="480"/></clipPath>
"""


def poly(pts, fill, extra=""):
    return f'<path d="M{" L".join(f"{x},{y}" for x, y in pts)} Z" fill="{fill}" {extra}/>'


# ---------------- background, roof, shell ----------------
def background():
    add(f'<rect width="{W}" height="{H}" fill="url(#sky)"/>')
    rnd = random.Random(5)
    for _ in range(70):
        x, y = rnd.uniform(0, W), rnd.uniform(0, 520)
        if 330 < x < 1590 and y > 40 + (abs(x - 960) / 630) * 260 - 40:
            continue
        add(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(.6, 1.7):.1f}" fill="#dfe6ff" opacity="{rnd.uniform(.25, .8):.2f}"/>')
    add('<ellipse cx="960" cy="560" rx="720" ry="400" fill="#ffb35c" opacity=".09" filter="url(#blur80)"/>')
    add('<ellipse cx="960" cy="845" rx="760" ry="60" fill="#000" opacity=".55" filter="url(#blur30)"/>')


def roof():
    # lifted gable roof, a warm gap of light under it
    add('<path d="M372,290 L1548,290 L1520,300 L400,300 Z" fill="#ffd28a" opacity=".55" filter="url(#soft6)"/>')
    add(poly([(330, 282), (960, 44), (1590, 282), (1556, 292), (960, 74), (364, 292)], "url(#roofG)"))
    # tile rows
    for i in range(1, 9):
        t = i / 9
        y0 = 44 + t * 238
        xl, xr = 960 - t * 630, 960 + t * 630
        add(f'<path d="M{960 - (t * 630 - 6):.0f},{y0 + 4:.0f} L{xl + 8:.0f},{y0 + 4:.0f}" stroke="#7a3318" stroke-width="2" opacity=".0"/>')
    for k in range(-26, 27):
        x2 = 960 + k * 24.2
        add(f'<path d="M960,60 L{x2:.0f},286" stroke="#8a3a1d" stroke-width="1.3" opacity=".45"/>')
    for i in range(1, 10):
        t = i / 10
        add(f'<path d="M{960 - t * 616:.0f},{58 + t * 228:.0f} L{960 + t * 616:.0f},{58 + t * 228:.0f}" stroke="#7a2f14" stroke-width="2.2" opacity=".0"/>')
    # roof underside (thickness) and ridge cap
    add(poly([(364, 292), (960, 74), (1556, 292), (1540, 300), (960, 92), (380, 300)], "#5c2a16"))
    add('<path d="M330,282 L960,44 L1590,282" fill="none" stroke="#e08a5c" stroke-width="5" stroke-linejoin="round"/>')
    # gable wall triangle (inside the roof) with a small round vent
    add(poly([(380, 300), (960, 92), (1540, 300)], "#c9a27a"))
    add(poly([(380, 300), (960, 92), (1540, 300)], "#c9a27a", 'filter="url(#plasterBig)"'))
    add('<circle cx="960" cy="200" r="34" fill="#2a1a10"/><circle cx="960" cy="200" r="34" fill="none" stroke="#e9d2ae" stroke-width="7"/>')
    add('<path d="M926,200 L994,200 M960,166 L960,234" stroke="#e9d2ae" stroke-width="4"/>')


def shell():
    add(poly([(FX0, FY0), (FX1, FY0), (BX1, BY0), (BX0, BY0)], "url(#ceil)"))
    add(poly([(FX0, FY0), (BX0, BY0), (BX0, BY1), (FX0, FY1)], "url(#leftWall)"))
    add(poly([(FX0, FY0), (BX0, BY0), (BX0, BY1), (FX0, FY1)], "#000", 'filter="url(#plasterBig)"'))
    add(poly([(FX1, FY0), (BX1, BY0), (BX1, BY1), (FX1, FY1)], "url(#rightWall)"))
    add(poly([(FX1, FY0), (BX1, BY0), (BX1, BY1), (FX1, FY1)], "#000", 'filter="url(#plasterBig)"'))
    add(f'<rect x="{BX0}" y="{BY0}" width="{BX1 - BX0}" height="{BY1 - BY0}" fill="url(#backWall)"/>')
    add(f'<rect x="{BX0}" y="{BY0}" width="{BX1 - BX0}" height="{BY1 - BY0}" fill="#000" filter="url(#plasterBig)"/>')
    add(f'<rect x="{BX0}" y="{BY0}" width="{BX1 - BX0}" height="{BY1 - BY0}" fill="#000" filter="url(#plaster)" opacity=".7"/>')
    # skirting on the back wall
    add(f'<rect x="{BX0}" y="{BY1 - 14}" width="{BX1 - BX0}" height="14" fill="#7a5638"/>')
    # floor
    add(poly([(BX0, BY1), (BX1, BY1), (FX1, FY1), (FX0, FY1)], "url(#floorG)"))
    for i in range(1, 15):
        t = i / 15
        xb = BX0 + t * (BX1 - BX0); xf = FX0 + t * (FX1 - FX0)
        add(f'<path d="M{xb:.0f},{BY1} L{xf:.0f},{FY1}" stroke="#3e2615" stroke-width="1.6" opacity=".55"/>')
    add(poly([(BX0, BY1), (BX1, BY1), (FX1, FY1), (FX0, FY1)], "#000", 'filter="url(#woodGrain)"'))
    rug()
    # warm pool of lamp light on floor and wall
    add('<ellipse cx="960" cy="700" rx="430" ry="90" fill="url(#warmPool)"/>')
    add('<ellipse cx="960" cy="440" rx="380" ry="200" fill="url(#warmPool)" opacity=".7"/>')


def rug():
    # rug in perspective, deep red with an indigo border and a cream motif band
    def P(u, v):  # u across 0..1, v depth 0 (back) .. 1 (front)
        y = 662 + v * 104
        half = 330 + v * 150
        return 960 + (u - .5) * 2 * half, y
    corners = [P(0, 0), P(1, 0), P(1, 1), P(0, 1)]
    add(poly(corners, "#2a3466"))
    inner = [P(.05, .12), P(.95, .12), P(.95, .88), P(.05, .88)]
    add(poly(inner, "#8e2a2c"))
    inner2 = [P(.09, .26), P(.91, .26), P(.91, .74), P(.09, .74)]
    add(poly(inner2, "none", 'stroke="#e9c98f" stroke-width="2.5" stroke-dasharray="6 6" opacity=".8"'))
    for i in range(9):
        u = .14 + i * .09
        x, y = P(u, .5)
        add(f'<path d="M{x - 14:.0f},{y:.0f} L{x:.0f},{y - 9:.0f} L{x + 14:.0f},{y:.0f} L{x:.0f},{y + 9:.0f} Z" fill="#e9c98f" opacity=".75"/>')
        add(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="3" fill="#2a3466"/>')
    add(poly(corners, "#000", 'filter="url(#plaster)" opacity=".8"'))
    for u in [i / 22 for i in range(23)]:
        x, y = P(u, 1)
        add(f'<path d="M{x:.0f},{y:.0f} l0,7" stroke="#d8c39a" stroke-width="2"/>')


def back_wall_details():
    # window with night city
    add('<rect x="640" y="392" width="170" height="150" rx="4" fill="#5a3b25"/>')
    add('<rect x="650" y="402" width="150" height="130" fill="url(#nightWin)"/>')
    rnd = random.Random(2)
    for i in range(9):
        x = 652 + i * 17; h = rnd.randint(30, 80)
        add(f'<rect x="{x}" y="{532 - h}" width="15" height="{h}" fill="#0b1330"/>')
        for j in range(h // 14):
            if rnd.random() < .5:
                add(f'<rect x="{x + 4}" y="{532 - h + 6 + j * 13}" width="4" height="5" fill="#ffd48a" opacity=".8"/>')
    add('<circle cx="768" cy="428" r="11" fill="#e8ecff" opacity=".9"/>')
    add('<path d="M725,402 L725,532 M650,467 L800,467" stroke="#5a3b25" stroke-width="6"/>')
    add('<rect x="634" y="538" width="182" height="10" rx="2" fill="#6d4a30"/>')
    # curtain
    add('<path d="M628,384 C640,430 632,500 640,560 L606,560 C612,500 604,430 612,384 Z" fill="#9c4a3c"/>')
    add('<path d="M622,390 C628,440 622,500 626,556" stroke="#7a3329" stroke-width="3" fill="none"/>')
    # framed wedding photo (tiny silhouettes, no faces)
    add('<rect x="880" y="392" width="92" height="74" rx="3" fill="#c99b50"/><rect x="887" y="399" width="78" height="60" fill="#3b2a3c"/>')
    add('<circle cx="912" cy="420" r="8" fill="#e0b48c"/><path d="M900,459 C900,436 924,436 924,459 Z" fill="#b8323e"/>')
    add('<circle cx="940" cy="418" r="8" fill="#d9a983"/><path d="M928,459 C928,434 952,434 952,459 Z" fill="#efe1c4"/>')
    add('<path d="M896,412 C904,398 920,400 926,414" fill="none" stroke="#d64e60" stroke-width="5"/>')
    # wall clock
    add('<circle cx="1050" cy="420" r="26" fill="#f6ead2" stroke="#6d4a30" stroke-width="5"/><path d="M1050,420 L1050,402 M1050,420 L1063,428" stroke="#2a1a10" stroke-width="3" stroke-linecap="round"/>')
    # doorway with warm hallway light (Ammi stands in it)
    add('<rect x="1214" y="428" width="104" height="212" fill="#6d4a30"/>')
    add('<rect x="1223" y="437" width="88" height="203" fill="url(#doorLight)"/>')
    add('<path d="M1223,640 L1311,640 L1340,690 L1200,690 Z" fill="#ffd28a" opacity=".35" filter="url(#soft6)"/>')


def wall_crack():
    # crack on the left wall (the house's crack), dark with a lit lower lip
    pts = [(560, 352), (548, 392), (556, 420), (538, 462), (546, 488), (526, 530), (534, 552), (516, 600)]
    d = "M" + " L".join(f"{x},{y}" for x, y in pts)
    add(f'<path d="{d}" fill="none" stroke="#2b1a0f" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>')
    add(f'<path d="{d}" fill="none" stroke="#f0d2a6" stroke-width="1.6" transform="translate(2,2)" opacity=".7"/>')
    add('<path d="M538,462 L512,470 L500,486 M546,488 L568,506" fill="none" stroke="#2b1a0f" stroke-width="3" stroke-linecap="round"/>')


def lamp():
    add('<path d="M960,300 L960,334" stroke="#2a1a10" stroke-width="3"/>')
    add('<path d="M930,358 C930,338 990,338 990,358 Z" fill="#c07a2c"/><path d="M928,358 L992,358" stroke="#7a4a18" stroke-width="3"/>')
    add('<ellipse cx="960" cy="360" rx="14" ry="5" fill="#fff6d8" filter="url(#glow)"/>')
    add('<path d="M932,360 L988,360 L1210,780 L710,780 Z" fill="url(#lampCone)" opacity=".75"/>')


# ---------------- furniture and people ----------------
def chair(x, flip=False, dark="#4b2e1b", light="#7a4f30"):
    """Side-view chair, back at x, seat to the right (mirrored for Biwi by the group)."""
    g = []
    g.append(f'<path d="M{x},458 C{x - 6},520 {x - 2},600 {x + 4},772" stroke="{dark}" stroke-width="13" fill="none" stroke-linecap="round"/>')
    g.append(f'<path d="M{x + 18},462 C{x + 12},520 {x + 14},590 {x + 18},610" stroke="{dark}" stroke-width="8" fill="none" opacity=".6"/>')
    for yy in (478, 512, 546):
        g.append(f'<path d="M{x - 2},{yy} L{x + 18},{yy + 4}" stroke="{light}" stroke-width="7" stroke-linecap="round"/>')
    g.append(f'<path d="M{x - 6},606 L{x + 152},612 L{x + 150},626 L{x - 4},622 Z" fill="{light}"/>')
    g.append(f'<path d="M{x + 140},622 L{x + 146},772" stroke="{dark}" stroke-width="12" stroke-linecap="round"/>')
    g.append(f'<path d="M{x + 20},624 L{x + 26},760" stroke="{dark}" stroke-width="8" stroke-linecap="round" opacity=".55"/>')
    return "".join(g)


def mian():
    g = []
    g.append(chair(706))
    # far leg (behind)
    g.append('<path d="M862,640 C870,690 872,720 870,748 L840,750 C840,722 838,690 836,642 Z" fill="#c9bca3"/>')
    g.append('<path d="M836,748 L884,748 C890,752 892,758 890,762 L834,764 Z" fill="#4e321f"/>')
    # torso: kameez
    g.append('<path d="M790,458 C812,456 830,462 840,472 C856,494 864,530 866,572 C868,590 870,598 874,602 '
             'L916,604 C922,610 922,624 918,632 L906,642 C880,646 846,646 820,642 L744,630 C730,622 722,606 722,592 '
             'C720,560 722,520 730,490 C736,474 754,462 790,458 Z" fill="url(#kameezM)"/>')
    g.append('<path d="M790,458 C812,456 830,462 840,472 C856,494 864,530 866,572 C868,590 870,598 874,602 L916,604 C922,610 922,624 918,632 L906,642 C880,646 846,646 820,642 L744,630 C730,622 722,606 722,592 C720,560 722,520 730,490 C736,474 754,462 790,458 Z" fill="#000" filter="url(#cloth)"/>')
    g.append('<path d="M846,602 C870,606 896,610 914,614" fill="none" stroke="#b5a588" stroke-width="2" opacity=".8"/>')
    g.append('<path d="M760,626 C790,634 830,640 870,640" fill="none" stroke="#b5a588" stroke-width="2" opacity=".7"/>')
    # waistcoat
    g.append('<path d="M752,468 C770,462 790,462 806,466 L826,532 C830,560 832,584 832,598 L726,600 C724,566 724,520 732,492 C736,480 744,472 752,468 Z" fill="url(#vestM)"/>')
    g.append('<path d="M806,466 C820,470 832,478 838,488 C848,520 852,560 852,598 L832,598 C832,584 830,560 826,532 Z" fill="url(#vestM)"/>')
    g.append('<path d="M806,466 L826,532 L832,598" fill="none" stroke="#1e2316" stroke-width="2"/>')
    for yy in (500, 530, 560):
        g.append(f'<circle cx="{828 + (yy - 500) * .12:.1f}" cy="{yy}" r="3" fill="#c9b27a"/>')
    g.append('<path d="M784,462 C792,470 802,472 812,468" fill="none" stroke="#e9dcc4" stroke-width="5" stroke-linecap="round"/>')
    # near leg: shalwar and chappal
    g.append('<path d="M884,636 C908,632 930,636 934,646 C938,690 936,720 930,748 L890,750 C886,720 884,690 880,650 Z" fill="url(#shalM)"/>')
    g.append('<path d="M898,660 C902,690 900,720 902,746 M918,650 C922,690 920,720 920,746" fill="none" stroke="#bfae94" stroke-width="2" opacity=".8"/>')
    g.append('<path d="M888,748 L936,748 C950,752 958,758 956,766 L886,768 Z" fill="#5b3a24"/>')
    g.append('<path d="M900,752 C912,748 930,750 944,756" fill="none" stroke="#c48a62" stroke-width="6" stroke-linecap="round"/>')
    return "".join(g)


def mian_arm():
    g = []
    # near arm, forearm on the table, hand reaching toward the cup
    g.append('<path d="M826,476 C844,478 856,492 866,512 C874,528 880,534 890,534 L920,532 C926,540 926,552 920,558 '
             'L882,562 C864,562 852,554 844,540 C834,522 822,500 818,486 Z" fill="url(#kameezM)"/>')
    g.append('<path d="M846,540 C860,552 880,556 914,552" fill="none" stroke="#b5a588" stroke-width="2"/>')
    g.append('<path d="M912,532 L922,532 L924,558 L914,559 Z" fill="#d8ccb4"/>')
    k = P.SKIN_M
    g.append(f'<path d="M920,534 C932,532 944,534 950,540 C953,544 952,548 948,549 C946,553 940,556 932,556 L921,557 Z" fill="{k["base"]}"/>')
    g.append(f'<path d="M934,537 C942,537 948,541 950,545" fill="none" stroke="{k["deep"]}" stroke-width="1.2" opacity=".6"/>')
    g.append(f'<path d="M922,552 C930,555 940,555 946,550" fill="none" stroke="{k["sh"]}" stroke-width="2" opacity=".7"/>')
    g.append('<path d="M906,529 C912,528 918,529 921,531 L922,536 L906,537 Z" fill="#c9b27a" opacity=".0"/>')
    return "".join(g)


def biwi():
    """Drawn facing right in the man's space, then mirrored about x=960."""
    g = []
    g.append(chair(706, dark="#4b2e1b", light="#7a4f30"))
    # dupatta tail falling behind the back onto the seat
    g.append('<path d="M742,470 C722,520 714,580 720,622 L748,628 C744,590 748,540 760,492 Z" fill="url(#dupW)"/>')
    # far leg
    g.append('<path d="M860,644 C868,690 870,720 868,750 L840,752 C840,722 838,690 836,646 Z" fill="#cdbb9b"/>')
    g.append('<path d="M836,750 L882,750 C890,754 892,760 888,764 L834,766 Z" fill="#c7963c"/>')
    # torso: kameez, upright
    tor = ('M796,466 C816,464 832,470 842,480 C852,500 856,530 856,566 C856,588 860,600 868,606 '
           'L908,610 C916,616 916,632 910,640 L898,650 C874,654 844,652 818,648 L746,634 C732,626 726,612 726,598 '
           'C724,566 726,526 734,498 C740,480 760,468 796,466 Z')
    g.append(f'<path d="{tor}" fill="url(#kameezW)"/>')
    g.append(f'<path d="{tor}" fill="#000" filter="url(#cloth)"/>')
    # embroidered neckline and hem in gold
    g.append('<path d="M790,470 C796,490 808,500 822,492 C828,486 832,478 834,474" fill="none" stroke="#e7b552" stroke-width="3.2"/>')
    g.append('<path d="M790,470 C796,490 808,500 822,492 C828,486 832,478 834,474" fill="none" stroke="#fff0b8" stroke-width="1" stroke-dasharray="2 4"/>')
    g.append('<path d="M752,632 C790,642 840,650 896,648" fill="none" stroke="#e7b552" stroke-width="3" stroke-dasharray="5 4"/>')
    # dupatta across the chest from the far shoulder
    g.append('<path d="M760,476 C790,500 818,530 840,560 C848,572 852,586 852,600 L828,604 C822,580 806,548 784,522 C768,506 756,494 748,484 Z" fill="url(#dupW)"/>')
    g.append('<path d="M760,478 C790,502 818,532 840,562 C848,574 852,588 852,600" fill="none" stroke="#f2c25c" stroke-width="2.2" stroke-dasharray="1 3" stroke-linecap="round"/>')
    # near leg: shalwar and khussa
    g.append('<path d="M878,640 C902,636 924,640 928,650 C932,692 930,722 924,750 L884,752 C880,722 878,692 874,654 Z" fill="url(#shalW)"/>')
    g.append('<path d="M894,664 C898,694 896,722 898,748 M912,656 C916,694 914,722 914,748" fill="none" stroke="#bba783" stroke-width="2" opacity=".8"/>')
    g.append('<path d="M882,750 L928,750 C944,752 954,758 952,766 L880,768 Z" fill="#c7963c"/>')
    g.append('<path d="M896,756 L940,756" stroke="#8e2a2c" stroke-width="3" stroke-dasharray="3 3"/>')
    # hands in the lap, fingers laced, gold bangles
    k = P.SKIN_W
    g.append('<path d="M834,560 C846,574 854,590 860,602 L846,610 C836,596 826,580 818,566 Z" fill="url(#kameezW)"/>')
    g.append(f'<path d="M846,598 C858,594 874,596 884,602 C888,608 884,614 876,616 C866,618 852,616 846,612 Z" fill="{k["base"]}"/>')
    g.append(f'<path d="M856,600 C862,604 866,608 866,614 M866,598 C872,602 876,606 876,612" fill="none" stroke="{k["deep"]}" stroke-width="1.3" opacity=".7"/>')
    g.append('<path d="M842,596 C846,604 848,610 848,614" fill="none" stroke="#e7b552" stroke-width="3"/>')
    g.append('<path d="M838,598 C842,606 844,612 844,616" fill="none" stroke="#c4566f" stroke-width="2.6"/>')
    return "".join(g)


def table_and_cup():
    g = []
    g.append('<ellipse cx="960" cy="762" rx="90" ry="14" fill="#000" opacity=".45" filter="url(#soft6)"/>')
    g.append('<path d="M948,572 L972,572 L976,740 L944,740 Z" fill="url(#wood)"/>')
    g.append('<path d="M958,574 L962,574 L964,738 L956,738 Z" fill="#a0703f" opacity=".35"/>')
    g.append('<ellipse cx="960" cy="752" rx="58" ry="13" fill="#4a2d1a"/><ellipse cx="960" cy="748" rx="58" ry="12" fill="#6a4228"/>')
    g.append('<path d="M858,548 L1062,548 L1062,562 C1062,574 1016,582 960,582 C904,582 858,574 858,562 Z" fill="#5a3620"/>')
    g.append('<ellipse cx="960" cy="548" rx="102" ry="24" fill="url(#woodTop)"/>')
    g.append('<ellipse cx="960" cy="548" rx="102" ry="24" fill="#000" filter="url(#woodGrain)"/>')
    g.append('<ellipse cx="960" cy="546" rx="98" ry="21" fill="none" stroke="#c48a55" stroke-width="1.5" opacity=".5"/>')
    return "".join(g)


def cup():
    g = []
    g.append('<ellipse cx="962" cy="546" rx="34" ry="8" fill="#000" opacity=".35" filter="url(#soft)"/>')
    g.append('<ellipse cx="960" cy="542" rx="36" ry="9" fill="#efe9df"/><ellipse cx="960" cy="541" rx="36" ry="9" fill="none" stroke="#d6a54a" stroke-width="1.6"/>')
    g.append('<path d="M937,506 L983,506 C982,524 976,536 960,538 C944,536 938,524 937,506 Z" fill="#f6f2ea"/>')
    g.append('<path d="M937,506 C938,524 944,536 960,538 C948,532 944,522 943,506 Z" fill="#d9d2c6"/>')
    g.append('<path d="M983,512 C996,510 998,526 984,528" fill="none" stroke="#f0ebe2" stroke-width="5"/>')
    g.append('<ellipse cx="960" cy="506" rx="23" ry="5.5" fill="#f6f2ea" stroke="#d6a54a" stroke-width="1.6"/>')
    g.append('<ellipse cx="960" cy="506.5" rx="19" ry="4" fill="#a06a3c"/>')
    # two hairline cracks on the cup (chapter 3 state)
    g.append('<path d="M952,510 L955,518 L950,524 L953,532" fill="none" stroke="#3b2a20" stroke-width="1.3"/>')
    g.append('<path d="M970,510 L967,520 L971,528" fill="none" stroke="#3b2a20" stroke-width="1.1"/>')
    # steam
    for dx, o in ((-6, .4), (5, .3)):
        g.append(f'<path d="M{960 + dx},498 C{950 + dx},482 {970 + dx},470 {960 + dx},452 C{952 + dx},440 {966 + dx},430 {960 + dx},418" fill="none" stroke="#fff" stroke-width="5" opacity="{o}" stroke-linecap="round" filter="url(#soft)"/>')
    return "".join(g)


def ammi():
    # standing in the doorway, scale for depth; talking, finger raised
    g = ['<g transform="translate(1268,0)">']
    g.append('<ellipse cx="0" cy="640" rx="50" ry="8" fill="#000" opacity=".35" filter="url(#soft)"/>')
    # body: white chaddar over a lavender kameez
    g.append('<path d="M-38,482 C-24,470 24,470 38,482 C46,520 48,580 50,636 L-50,636 C-48,580 -46,520 -38,482 Z" fill="#8f7fa8"/>')
    g.append('<path d="M-40,476 C-20,464 20,464 40,476 C50,500 52,560 40,604 C24,590 10,560 4,530 C-4,560 -20,590 -44,604 C-52,560 -50,500 -40,476 Z" fill="url(#dupA)"/>')
    g.append('<path d="M-30,620 L-30,640 M30,620 L30,640" stroke="#cfc6b6" stroke-width="14"/>')
    # raised hand
    g.append('<path d="M34,512 C48,500 56,484 58,470 L68,472 C66,490 58,510 44,526 Z" fill="url(#dupA)"/>')
    k = P.SKIN_A
    g.append(f'<path d="M56,472 C54,462 58,452 64,450 L66,438 C67,434 71,434 71,438 L71,452 C76,456 76,466 70,474 Z" fill="{k["base"]}"/>')
    g.append(f'<g transform="translate(-2,442) scale(.62)">{P.head("ammi", "am")}</g>')
    g.append('</g>')
    return "".join(g)


# ---------------- pressures around the house ----------------
def arrow(x0, y0, x1, y1, hot=False, w=10):
    import math
    ang = math.degrees(math.atan2(y1 - y0, x1 - x0)); L = math.hypot(x1 - x0, y1 - y0)
    col = "#ffb547" if hot else "#cdd3df"
    grad = "amberArrow" if hot else "greyArrow"
    return (f'<g transform="translate({x0},{y0}) rotate({ang:.1f})" filter="url(#glow)">'
            f'<rect x="0" y="{-w / 2}" width="{L - 26:.0f}" height="{w}" rx="{w / 2}" fill="url(#{grad})"/>'
            f'<path d="M{L - 34:.0f},{-w * 1.6} L{L:.0f},0 L{L - 34:.0f},{w * 1.6} Z" fill="{col}" opacity="{1 if hot else .85}"/></g>')


def behen_phone():
    g = ['<g transform="translate(92,330) rotate(-7)">']
    g.append('<rect x="8" y="14" width="250" height="400" rx="34" fill="#000" opacity=".5" filter="url(#soft14)"/>')
    g.append('<rect x="0" y="0" width="250" height="400" rx="34" fill="url(#phoneG)" stroke="#3a3d47" stroke-width="3"/>')
    g.append('<rect x="12" y="12" width="226" height="376" rx="24" fill="url(#callBg)"/>')
    g.append('<rect x="100" y="20" width="50" height="10" rx="5" fill="#0b0c10"/>')
    # video call: the sister, smiling, talking
    g.append('<circle cx="125" cy="140" r="78" fill="#5c7186"/>')
    g.append('<clipPath id="callClip"><circle cx="125" cy="140" r="78"/></clipPath><g clip-path="url(#callClip)">')
    g.append('<path d="M40,240 C50,180 200,180 210,240 Z" fill="#6f3b7a"/>')
    g.append(f'<g transform="translate(121,138) scale(-1.05,1.05)">{P.head("behen", "bh")}</g>')
    g.append('<path d="M40,240 C60,196 100,192 125,196 C150,192 190,196 210,240 Z" fill="#6f3b7a"/>')
    g.append('</g>')
    g.append('<circle cx="125" cy="140" r="78" fill="none" stroke="#7cc4ff" stroke-width="3"/>')
    # chat bubbles and a voice note (no words)
    g.append('<rect x="24" y="236" width="150" height="40" rx="14" fill="#2f3a4a"/><rect x="38" y="250" width="110" height="5" rx="2.5" fill="#9fb1c7"/><rect x="38" y="261" width="70" height="5" rx="2.5" fill="#9fb1c7"/>')
    g.append('<rect x="60" y="286" width="166" height="44" rx="14" fill="#3f6d4c"/>')
    g.append('<circle cx="80" cy="308" r="11" fill="#d7f0dc"/><path d="M77,302 L86,308 L77,314 Z" fill="#3f6d4c"/>')
    for i in range(22):
        h = [6, 14, 9, 20, 12, 24, 10, 16, 22, 8, 18, 12, 26, 14, 9, 20, 11, 16, 7, 12, 18, 9][i]
        g.append(f'<rect x="{98 + i * 5.2:.1f}" y="{308 - h / 2:.1f}" width="2.8" height="{h}" rx="1.4" fill="#d7f0dc"/>')
    g.append('<rect x="24" y="340" width="120" height="34" rx="12" fill="#2f3a4a"/><rect x="38" y="354" width="84" height="5" rx="2.5" fill="#9fb1c7"/>')
    g.append('</g>')
    return "".join(g)


def susraal_scroll():
    g = ['<g transform="translate(84,26) rotate(-4) scale(.9)">']
    g.append('<rect x="8" y="16" width="290" height="270" rx="10" fill="#000" opacity=".5" filter="url(#soft14)"/>')
    # two small in-law portraits (oval frames) on a scroll head
    g.append('<rect x="-6" y="0" width="316" height="22" rx="11" fill="#8a5a2c"/>')
    g.append('<path d="M10,20 L294,20 L294,270 C250,262 200,282 150,272 C100,262 50,280 10,270 Z" fill="url(#scrollG)"/>')
    for cx, kind, col in ((96, "abba", "#efe1c4"), (210, "ammi2", "#8f7fa8")):
        g.append(f'<ellipse cx="{cx}" cy="78" rx="38" ry="44" fill="#c99b50"/><ellipse cx="{cx}" cy="78" rx="32" ry="38" fill="#3b2a3c"/>')
        g.append(f'<clipPath id="po{cx}"><ellipse cx="{cx}" cy="78" rx="32" ry="38"/></clipPath><g clip-path="url(#po{cx})">')
        g.append(f'<path d="M{cx - 34},120 C{cx - 30},96 {cx + 30},96 {cx + 34},120 Z" fill="{col}"/>')
        if kind == "abba":
            g.append(f'<g transform="translate({cx - 2},74) scale(.44)">{P.head("mian", "ab" + str(cx))}</g>')
            g.append(f'<ellipse cx="{cx - 2}" cy="52" rx="20" ry="7" fill="#e9e2d2"/>')  # topi
            g.append(f'<path d="M{cx - 15},84 C{cx - 8},96 {cx + 10},98 {cx + 18},88" fill="none" stroke="#e9e2d2" stroke-width="7" stroke-linecap="round" opacity=".9"/>')
        else:
            g.append(f'<g transform="translate({cx + 2},74) scale(-.44,.44)">{P.head("ammi", "a2" + str(cx))}</g>')
        g.append('</g>')
    # checklist of expectations: icons + lines, no words
    items = [("tea", True), ("ring", True), ("clock", False), ("home", False)]
    for i, (ic, done_) in enumerate(items):
        y = 146 + i * 30
        g.append(f'<rect x="30" y="{y - 10}" width="18" height="18" rx="4" fill="none" stroke="#6d4a30" stroke-width="2.2"/>')
        if done_:
            g.append(f'<path d="M33,{y - 1} L38,{y + 4} L46,{y - 7}" fill="none" stroke="#c0392b" stroke-width="3" stroke-linecap="round"/>')
        g.append(f'<rect x="62" y="{y - 3}" width="{150 - i * 18}" height="5" rx="2.5" fill="#9a8466"/>')
        ix = 250
        if ic == "tea":
            g.append(f'<path d="M{ix - 12},{y - 8} L{ix + 8},{y - 8} C{ix + 8},{y + 4} {ix + 2},{y + 8} {ix - 2},{y + 8} C{ix - 6},{y + 8} {ix - 12},{y + 4} {ix - 12},{y - 8} Z" fill="#6d4a30"/><path d="M{ix + 8},{y - 5} C{ix + 15},{y - 5} {ix + 15},{y + 3} {ix + 7},{y + 3}" fill="none" stroke="#6d4a30" stroke-width="2.5"/>')
        elif ic == "ring":
            g.append(f'<circle cx="{ix}" cy="{y + 2}" r="8" fill="none" stroke="#c99b50" stroke-width="3.5"/><path d="M{ix - 4},{y - 10} L{ix},{y - 5} L{ix + 4},{y - 10} Z" fill="#7cc4ff"/>')
        elif ic == "clock":
            g.append(f'<circle cx="{ix}" cy="{y}" r="9" fill="none" stroke="#6d4a30" stroke-width="2.5"/><path d="M{ix},{y} L{ix},{y - 6} M{ix},{y} L{ix + 5},{y + 2}" stroke="#6d4a30" stroke-width="2.2"/>')
        else:
            g.append(f'<path d="M{ix - 10},{y + 8} L{ix - 10},{y - 1} L{ix},{y - 9} L{ix + 10},{y - 1} L{ix + 10},{y + 8} Z" fill="none" stroke="#6d4a30" stroke-width="2.5"/>')
    g.append('</g>')
    return "".join(g)


def ammi_bubble():
    g = ['<g>']
    g.append('<path d="M1342,452 C1400,446 1470,436 1548,426" fill="none" stroke="#ffb547" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round" opacity=".9"/>')
    g.append('<path d="M1572,350 L1868,350 C1884,350 1894,360 1894,376 L1894,472 C1894,488 1884,498 1868,498 L1640,498 L1600,530 L1606,498 L1572,498 C1556,498 1546,488 1546,472 L1546,376 C1546,360 1556,350 1572,350 Z" fill="#ffb547" filter="url(#glow)"/>')
    g.append('</g>')
    return "".join(g)


def sahara():
    g = []
    g.append('<ellipse cx="960" cy="842" rx="660" ry="46" fill="#ffb24f" opacity=".55" filter="url(#blur30)"/>')
    # thick foundation: warm stone, lit from inside (the family's support)
    g.append(poly([(372, 780), (1548, 780), (1548, 842), (372, 842)], "url(#slabG)"))
    g.append(poly([(372, 780), (1548, 780), (1548, 842), (372, 842)], "#000", 'filter="url(#plaster)"'))
    for x in range(372, 1548, 98):
        g.append(f'<path d="M{x},780 L{x},811 M{x + 49},811 L{x + 49},842" stroke="#a07e58" stroke-width="2" opacity=".6"/>')
    g.append('<path d="M372,811 L1548,811" stroke="#a07e58" stroke-width="2" opacity=".6"/>')
    g.append('<path d="M372,842 L1548,842" stroke="#ffd28a" stroke-width="4" filter="url(#glow)"/>')
    g.append('<path d="M372,780 L1548,780" stroke="#fff0d0" stroke-width="2" opacity=".8"/>')
    # three medallions: children cared for, care in illness, a roof in hard times
    for cx, ic in ((760, "kid"), (960, "care"), (1160, "roof")):
        g.append(f'<g id="M_{ic}">')
        g.append(f'<circle cx="{cx}" cy="811" r="40" fill="#ffcf7a" opacity=".45" filter="url(#soft6)"/>')
        g.append(f'<circle cx="{cx}" cy="811" r="31" fill="#2a1a0e" stroke="#ffcf7a" stroke-width="4"/>')
        if ic == "kid":   # a small child's toy rattle and a hand-held heart
            g.append(f'<circle cx="{cx - 6}" cy="{805}" r="10" fill="#ffcf7a"/><circle cx="{cx - 9}" cy="{802}" r="2.4" fill="#2a1a0e"/><circle cx="{cx - 2}" cy="{802}" r="2.4" fill="#2a1a0e"/><path d="M{cx - 10},{809} C{cx - 7},{812} {cx - 4},{812} {cx - 1},{809}" stroke="#2a1a0e" stroke-width="1.8" fill="none"/>')
            g.append(f'<circle cx="{cx - 14}" cy="796" r="4" fill="#ffcf7a"/><circle cx="{cx + 2}" cy="796" r="4" fill="#ffcf7a"/>')
            g.append(f'<path d="M{cx - 16},816 C{cx - 16},830 {cx + 4},830 {cx + 4},816 Z" fill="#ffcf7a"/>')
            g.append(f'<path d="M{cx + 8},818 L{cx + 18},806" stroke="#ffcf7a" stroke-width="3" stroke-linecap="round"/><circle cx="{cx + 19}" cy="803" r="5" fill="none" stroke="#ffcf7a" stroke-width="3"/>')
        elif ic == "care":  # a bowl of soup with steam (looking after someone ill)
            g.append(f'<path d="M{cx - 18},809 L{cx + 18},809 C{cx + 18},822 {cx + 9},828 {cx},828 C{cx - 9},828 {cx - 18},822 {cx - 18},809 Z" fill="#ffcf7a"/>')
            g.append(f'<path d="M{cx - 22},809 L{cx + 22},809" stroke="#ffcf7a" stroke-width="3" stroke-linecap="round"/>')
            for dx in (-7, 0, 7):
                g.append(f'<path d="M{cx + dx},803 C{cx + dx - 4},798 {cx + dx + 4},794 {cx + dx},789" stroke="#ffcf7a" stroke-width="2.4" fill="none" stroke-linecap="round"/>')
        else:  # an umbrella / roof over two small figures
            g.append(f'<path d="M{cx - 22},806 C{cx - 20},790 {cx + 20},790 {cx + 22},806 C{cx + 15},802 {cx + 7},802 {cx},806 C{cx - 7},802 {cx - 15},802 {cx - 22},806 Z" fill="#ffcf7a"/>')
            g.append(f'<path d="M{cx},806 L{cx},826 C{cx},830 {cx + 6},830 {cx + 6},826" stroke="#ffcf7a" stroke-width="2.6" fill="none" stroke-linecap="round"/>')
            g.append(f'<circle cx="{cx - 9}" cy="814" r="3.2" fill="#ffcf7a"/><path d="M{cx - 13},828 C{cx - 13},819 {cx - 5},819 {cx - 5},828 Z" fill="#ffcf7a"/>')
        g.append('</g>')
    return "".join(g)


def cut_frame():
    # the cut edge of the walls, ceiling and floor (cross-section band)
    add(f'<path d="M{FX0 - 22},{FY0 - 4} L{FX1 + 22},{FY0 - 4} L{FX1 + 22},{FY1} L{FX1},{FY1} L{FX1},{FY0} L{FX0},{FY0} L{FX0},{FY1} L{FX0 - 22},{FY1} Z" fill="url(#cutG)"/>')
    add(f'<path d="M{FX0 - 22},{FY0 - 4} L{FX1 + 22},{FY0 - 4} L{FX1 + 22},{FY1} L{FX1},{FY1} L{FX1},{FY0} L{FX0},{FY0} L{FX0},{FY1} L{FX0 - 22},{FY1} Z" fill="#000" filter="url(#plaster)"/>')
    add(f'<path d="M{FX0},{FY0} L{FX0},{FY1} M{FX1},{FY0} L{FX1},{FY1} M{FX0},{FY0} L{FX1},{FY0}" stroke="#8a6a48" stroke-width="2" opacity=".6"/>')


def build():
    add(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>{defs()}</defs>')
    background()
    roof()
    add('<g clip-path="url(#roomClip)">')
    shell(); back_wall_details(); add('<g id="L_crack">'); wall_crack(); add('</g>')
    add(f'<g id="L_ammi">{ammi()}</g>')
    lamp()
    # floor shadows for chairs and table
    add('<ellipse cx="800" cy="770" rx="120" ry="12" fill="#000" opacity=".4" filter="url(#soft6)"/>')
    add('<ellipse cx="1120" cy="770" rx="120" ry="12" fill="#000" opacity=".4" filter="url(#soft6)"/>')
    # people
    add('<g id="L_couple">')
    add(mian())
    add(f'<g transform="translate(1920,0) scale(-1,1)">{biwi()}</g>')
    add(table_and_cup())
    add(f'<g transform="translate(808,404) scale(1.02)">{P.head("mian", "m")}</g>')
    add(f'<g transform="translate(1920,0) scale(-1,1)"><g transform="translate(806,410) scale(.98)">{P.head("biwi", "w")}</g></g>')
    add(mian_arm())
    add(cup())
    add('</g>')
    add('</g>')
    cut_frame()
    add(f'<g id="L_sahara">{sahara()}</g>')
    add(f'<g id="L_susraal">{susraal_scroll()}</g>')
    add(f'<g id="L_behen">{behen_phone()}</g>')
    add(f'<g id="L_bubble">{ammi_bubble()}</g>')
    # pressure arrows into the house
    add(f'<g id="A_ammi">{arrow(1545, 470, 1440, 500, hot=True, w=12)}</g>')
    add(f'<g id="A_behen">{arrow(356, 520, 452, 530, w=10)}</g>')
    add(f'<g id="A_susraal">{arrow(380, 196, 500, 214, w=10)}</g>')
    add('</svg>')
    open("house_layers.svg", "w").write("".join(out))


if __name__ == "__main__":
    build()
