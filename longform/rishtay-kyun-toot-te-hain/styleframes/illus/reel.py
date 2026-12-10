"""Styleframe 4 v2 · the reel-life side: a glossy rich-lifestyle reel drawn in code.
Writes reel_main.svg (the phone screen: penthouse terrace dinner over a night skyline,
a couple in designer clothes seen from behind, jewellery glints) and two feed cards
(card_car.svg: a supercar under city lights; card_lux.svg: designer bags and a necklace).
No real people, no faces, no brands, no platform names."""
import random

# ---------------- main reel: 392 x 822 ----------------
RW, RH = 392, 822


def skyline(rnd, x0, x1, base, hmin, hmax, col, win_col, win_p, needle=None):
    s = []
    x = x0
    while x < x1:
        w = rnd.randint(16, 34)
        h = rnd.randint(hmin, hmax)
        s.append(f'<rect x="{x}" y="{base - h}" width="{w}" height="{h}" fill="{col}"/>')
        if rnd.random() < .35:
            s.append(f'<path d="M{x},{base - h} L{x + w / 2:.0f},{base - h - rnd.randint(8, 22)} L{x + w},{base - h} Z" fill="{col}"/>')
        for wy in range(base - h + 5, base - 4, 7):
            for wx in range(x + 3, x + w - 3, 5):
                if rnd.random() < win_p:
                    s.append(f'<rect x="{wx}" y="{wy}" width="2.2" height="3" fill="{win_col}" opacity="{rnd.uniform(.5, 1):.2f}"/>')
        x += w + rnd.randint(1, 5)
    if needle:
        nx, nh = needle
        s.append(f'<path d="M{nx - 16},{base} L{nx - 9},{base - nh * .55} L{nx - 5},{base - nh * .8} L{nx - 2},{base - nh} L{nx + 2},{base - nh} L{nx + 5},{base - nh * .8} L{nx + 9},{base - nh * .55} L{nx + 16},{base} Z" fill="{col}"/>')
        for k in range(26):
            yy = base - 8 - k * nh / 30
            s.append(f'<rect x="{nx - 6 + rnd.uniform(-3, 3):.0f}" y="{yy:.0f}" width="12" height="1.6" fill="{win_col}" opacity=".55"/>')
        s.append(f'<circle cx="{nx}" cy="{base - nh}" r="2.4" fill="#ff5a6a"/>')
    return "".join(s)


def reel_main():
    rnd = random.Random(9)
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{RW}" height="{RH}" viewBox="0 0 {RW} {RH}"><defs>',
         '<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#140a2e"/><stop offset=".38" stop-color="#3b1452"/><stop offset=".55" stop-color="#9a2f62"/><stop offset=".66" stop-color="#f08a4b"/><stop offset=".72" stop-color="#ffc27a"/></linearGradient>',
         '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".35" stop-color="#e8b84a"/><stop offset=".7" stop-color="#b9802a"/><stop offset="1" stop-color="#ffe08a"/></linearGradient>',
         '<linearGradient id="tux" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0c0c10"/><stop offset=".55" stop-color="#1f2028"/><stop offset="1" stop-color="#0a0a0d"/></linearGradient>',
         '<linearGradient id="skinB" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b9805a"/><stop offset=".5" stop-color="#d9a07a"/><stop offset="1" stop-color="#a86f4c"/></linearGradient>',
         '<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe3ff" stop-opacity=".22"/><stop offset="1" stop-color="#bfe3ff" stop-opacity=".05"/></linearGradient>',
         '<linearGradient id="deck" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a2230"/><stop offset="1" stop-color="#120a12"/></linearGradient>',
         '<linearGradient id="cloth" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f7efe6"/><stop offset="1" stop-color="#d9cbbd"/></linearGradient>',
         '<radialGradient id="candle"><stop offset="0" stop-color="#fff3c4"/><stop offset=".25" stop-color="#ffc466" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a30" stop-opacity="0"/></radialGradient>',
         '<radialGradient id="sun"><stop offset="0" stop-color="#ffe6b0" stop-opacity=".9"/><stop offset="1" stop-color="#ff9a5a" stop-opacity="0"/></radialGradient>',
         '<filter id="b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2"/></filter>',
         '<filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>',
         '<filter id="b14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>',
         '<filter id="sparkle" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
         '<filter id="sequin" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="3"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 .95  0 0 0 0 .7  0 0 0 2.2 -1.15"/><feComposite in2="SourceGraphic" operator="in"/></filter>',
         '</defs>']
    o.append(f'<rect width="{RW}" height="{RH}" fill="url(#sky)"/>')
    o.append('<circle cx="250" cy="520" r="150" fill="url(#sun)"/>')
    for _ in range(40):
        o.append(f'<circle cx="{rnd.uniform(0, RW):.0f}" cy="{rnd.uniform(0, 230):.0f}" r="{rnd.uniform(.5, 1.4):.1f}" fill="#fff" opacity="{rnd.uniform(.3, .9):.2f}"/>')
    # far skyline (hazy), near skyline with a needle tower
    o.append(f'<g opacity=".55">{skyline(rnd, -10, RW + 10, 560, 60, 140, "#4a2350", "#ffcf8a", .15)}</g>')
    o.append(skyline(rnd, -10, RW + 10, 580, 70, 230, "#170c22", "#ffd28a", .32, needle=(300, 420)))
    # city glow and bokeh
    o.append('<rect x="0" y="540" width="392" height="60" fill="#ffb36b" opacity=".35" filter="url(#b14)"/>')
    for _ in range(26):
        x, y, r = rnd.uniform(0, RW), rnd.uniform(470, 600), rnd.uniform(4, 13)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r:.0f}" fill="{rnd.choice(["#ffcf7a", "#ff8fb1", "#ffe1a8", "#9fd2ff"])}" opacity="{rnd.uniform(.25, .6):.2f}" filter="url(#b2)"/>')
    # string lights
    o.append('<path d="M-10,70 C100,130 290,130 402,60" fill="none" stroke="#2a1630" stroke-width="1.5"/>')
    for i in range(15):
        t = i / 14
        x = -10 + t * 412
        y = 70 * (1 - t) ** 2 + 2 * (1 - t) * t * 155 + 60 * t ** 2
        o.append(f'<circle cx="{x:.0f}" cy="{y + 6:.0f}" r="9" fill="#ffcf7a" opacity=".45" filter="url(#b6)"/><circle cx="{x:.0f}" cy="{y + 6:.0f}" r="3" fill="#fff3c4"/>')
    # deck and glass railing
    o.append('<path d="M0,640 L392,640 L392,822 L0,822 Z" fill="url(#deck)"/>')
    o.append('<path d="M0,642 L392,642" stroke="#ffcf9a" stroke-width="1.2" opacity=".5"/>')
    o.append('<rect x="0" y="500" width="392" height="142" fill="url(#glass)"/>')
    o.append('<path d="M0,500 L392,500" stroke="#f6e1c0" stroke-width="3"/>')
    for x in (70, 196, 322):
        o.append(f'<path d="M{x},500 L{x},642" stroke="#f6e1c0" stroke-width="1.2" opacity=".5"/>')
    o.append('<path d="M20,510 L60,630 M150,510 L170,560" stroke="#fff" stroke-width="2" opacity=".18"/>')
    # the couple, from behind, at the railing
    # man: black tux, short hair, arm around her waist
    o.append('<path d="M132,808 L134,600 L162,600 L164,808 Z" fill="#0b0b0e"/><path d="M168,808 L170,600 L200,600 L202,808 Z" fill="#111116"/>')
    tux = 'M126,604 C124,560 120,500 114,452 C112,428 126,414 146,408 L166,404 L186,408 C206,414 220,428 218,452 C212,500 208,560 206,604 Z'
    o.append(f'<path d="{tux}" fill="url(#tux)"/>')
    o.append('<path d="M114,452 C112,428 126,414 146,408" fill="none" stroke="#ff9ab8" stroke-width="2.4" opacity=".55"/>')
    o.append('<path d="M218,452 C220,428 206,414 186,408" fill="none" stroke="#ffb07a" stroke-width="2.4" opacity=".55"/>')
    o.append('<path d="M166,410 L166,604 M150,600 L166,560 L182,600" fill="none" stroke="#000" stroke-width="1.6" opacity=".55"/>')
    o.append('<path d="M154,396 C152,382 156,372 166,370 C176,372 180,382 178,396 Z" fill="#a86f4c"/>')  # neck
    o.append('<ellipse cx="143" cy="354" rx="5" ry="9" fill="#a86f4c"/><ellipse cx="189" cy="354" rx="5" ry="9" fill="#a86f4c"/>')  # ears
    o.append('<path d="M144,352 C142,328 152,316 166,316 C180,316 190,328 188,352 C188,366 182,376 174,380 L158,380 C150,376 144,366 144,352 Z" fill="#140d0a"/>')  # back of the head
    o.append('<path d="M150,326 C158,318 174,318 182,326" fill="none" stroke="#4a3328" stroke-width="2.4" opacity=".6"/>')
    o.append('<path d="M158,378 C162,382 170,382 174,378 L174,384 L158,384 Z" fill="#a86f4c"/>')  # nape
    o.append('<path d="M150,398 C158,402 174,402 182,398 L184,408 C174,412 158,412 148,408 Z" fill="#f2f2f2"/>')  # shirt collar
    # woman: gold sequin gown with an open back, long hair, earrings and a bracelet glint
    gown = 'M214,812 C206,760 214,700 222,640 C226,600 224,560 228,520 C230,490 232,470 236,456 L300,456 C304,470 306,490 308,520 C312,560 310,600 314,640 C322,700 334,760 330,812 Z'
    o.append(f'<path d="{gown}" fill="url(#gold)"/>')
    o.append(f'<path d="{gown}" fill="#fff" filter="url(#sequin)"/>')
    o.append('<path d="M240,456 C254,486 260,508 268,520 C276,508 284,486 296,456 Z" fill="url(#skinB)"/>')  # open back
    o.append('<path d="M232,460 C230,430 238,412 252,406 L284,406 C298,412 306,430 304,460 Z" fill="url(#skinB)"/>')  # shoulders
    o.append('<path d="M232,460 C226,500 222,540 226,560 L236,560 C236,540 238,500 242,466 Z" fill="url(#skinB)"/>')  # arm near
    o.append('<path d="M304,460 C312,500 318,520 324,540 L334,536 C328,512 322,484 314,456 Z" fill="url(#skinB)"/>')  # arm raised slightly
    o.append('<path d="M329,540 L336,470" stroke="#e9f3ff" stroke-width="3" opacity=".85"/><path d="M330,500 L342,500 L336,470 Z" fill="#ffd68a" opacity=".85"/>')  # champagne flute
    o.append('<circle cx="336" cy="484" r="1" fill="#fff"/><circle cx="337" cy="492" r="1" fill="#fff"/>')
    o.append('<path d="M226,556 L238,556" stroke="#fff6d0" stroke-width="4" filter="url(#sparkle)"/>')  # bracelet
    o.append('<path d="M256,404 C254,386 258,376 268,374 C278,376 282,386 280,404 Z" fill="#b9805a"/>')
    o.append('<path d="M238,368 C236,334 252,318 268,318 C288,318 302,334 300,368 C304,400 300,440 296,476 C290,454 288,440 286,420 C282,436 276,450 268,462 C260,450 254,436 250,420 C248,440 244,456 238,476 C234,440 232,400 238,368 Z" fill="#1a0f0b"/>')  # long hair
    o.append('<path d="M252,330 C262,322 276,322 286,330" fill="none" stroke="#6a4a3a" stroke-width="3" opacity=".6"/>')
    o.append('<path d="M246,360 C244,400 246,430 250,450 M288,360 C292,400 290,430 286,448" fill="none" stroke="#3a2620" stroke-width="2" opacity=".7"/>')
    o.append('<circle cx="239" cy="376" r="3" fill="#fff" filter="url(#sparkle)"/><circle cx="299" cy="376" r="3" fill="#fff" filter="url(#sparkle)"/>')
    # his arm around her waist
    o.append('<path d="M206,520 C222,526 236,528 250,528 C254,534 252,540 246,542 C232,544 214,540 200,534 Z" fill="#14151b"/>')
    o.append('<path d="M244,527 C252,525 258,528 258,534 C256,540 250,542 246,541 Z" fill="#a86f4c"/>')
    o.append('<path d="M240,525 L244,542" stroke="#f2f2f2" stroke-width="3"/>')
    # foreground: table corner with candles, champagne in an ice bucket, roses
    o.append('<path d="M-10,700 C60,676 130,670 196,676 L210,822 L-10,822 Z" fill="url(#cloth)"/>')
    o.append('<path d="M-10,700 C60,676 130,670 196,676" fill="none" stroke="#fff" stroke-width="2" opacity=".7"/>')
    for cx, cy in ((40, 668), (150, 660)):
        o.append(f'<circle cx="{cx}" cy="{cy - 20}" r="34" fill="url(#candle)"/>')
        o.append(f'<rect x="{cx - 10}" y="{cy - 14}" width="20" height="30" rx="4" fill="#fff" opacity=".35"/><rect x="{cx - 6}" y="{cy - 6}" width="12" height="20" fill="#fff8e8"/>')
        o.append(f'<path d="M{cx},{cy - 18} C{cx - 4},{cy - 12} {cx + 4},{cy - 10} {cx},{cy - 6}" fill="#ffe08a"/>')
    o.append('<path d="M74,640 L112,640 L106,700 L80,700 Z" fill="#c9d2dc"/><path d="M74,640 L112,640" stroke="#fff" stroke-width="2"/>')
    o.append('<path d="M86,642 L90,596 L94,590 L98,596 L102,642 Z" fill="#1d3b2a"/><path d="M90,596 L98,596 L97,584 L91,584 Z" fill="#e8b84a"/>')
    for i in range(6):
        o.append(f'<circle cx="{124 + i * 9}" cy="{702 + (i % 2) * 6}" r="{5 + i % 2}" fill="#d0244a"/>')
    o.append('<path d="M150,690 L156,640 M176,694 L182,646" stroke="#e9f3ff" stroke-width="2.4" opacity=".8"/>')
    o.append('<path d="M150,654 L162,654 L156,640 Z" fill="#ffd68a"/><path d="M176,660 L188,660 L182,646 Z" fill="#ffd68a"/>')
    # gloss: sparkle on the gown, golden flare, soft bloom, vignette
    for _ in range(26):
        x = rnd.uniform(222, 318); y = rnd.uniform(470, 800)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{rnd.uniform(.8, 1.8):.1f}" fill="#fff" opacity="{rnd.uniform(.6, 1):.2f}" filter="url(#sparkle)"/>')
    for x, y in ((262, 600), (296, 700), (236, 520)):
        o.append(f'<path d="M{x},{y - 9} L{x + 1.5},{y - 1.5} L{x + 9},{y} L{x + 1.5},{y + 1.5} L{x},{y + 9} L{x - 1.5},{y + 1.5} L{x - 9},{y} L{x - 1.5},{y - 1.5} Z" fill="#fff" filter="url(#sparkle)"/>')
    o.append('<circle cx="330" cy="120" r="90" fill="#ffd9a0" opacity=".16" filter="url(#b14)"/>')
    o.append('<path d="M330,120 L60,520" stroke="#ffe8c0" stroke-width="10" opacity=".07" filter="url(#b6)"/>')

    o.append('<rect width="392" height="822" fill="#ff7ab0" opacity=".06"/>')
    o.append('<rect width="392" height="822" fill="none" stroke="#000" stroke-width="80" opacity=".25" filter="url(#b14)"/>')
    o.append('</svg>')
    return "".join(o)


def card_car():
    W, H = 300, 560
    rnd = random.Random(4)
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>',
         '<linearGradient id="n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#090b1e"/><stop offset=".6" stop-color="#2a1240"/><stop offset="1" stop-color="#0b0710"/></linearGradient>',
         '<linearGradient id="body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".45" stop-color="#e9edf5"/><stop offset=".55" stop-color="#9aa3b5"/><stop offset="1" stop-color="#d9dfea"/></linearGradient>',
         '<linearGradient id="win" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b0d14"/><stop offset=".5" stop-color="#2b3550"/><stop offset="1" stop-color="#0b0d14"/></linearGradient>',
         '<filter id="b4" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="4"/></filter>',
         '<filter id="b10" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>',
         '</defs>']
    o.append(f'<rect width="{W}" height="{H}" fill="url(#n)"/>')
    o.append(skyline(rnd, -10, W + 10, 300, 60, 200, "#120a20", "#ffcf8a", .3, needle=(220, 280)))
    for _ in range(18):
        o.append(f'<circle cx="{rnd.uniform(0, W):.0f}" cy="{rnd.uniform(240, 330):.0f}" r="{rnd.uniform(5, 14):.0f}" fill="{rnd.choice(["#ff7ab0", "#7cc4ff", "#ffcf7a"])}" opacity=".4" filter="url(#b4)"/>')
    o.append('<rect x="0" y="330" width="300" height="230" fill="#0a0810"/>')
    o.append('<rect x="0" y="330" width="300" height="230" fill="#7cc4ff" opacity=".06"/>')
    # neon streaks on the wet road
    o.append('<path d="M0,420 L300,400" stroke="#ff4fa0" stroke-width="3" opacity=".7" filter="url(#b4)"/><path d="M0,470 L300,455" stroke="#4fc3ff" stroke-width="3" opacity=".6" filter="url(#b4)"/>')
    # supercar, low wedge, 3/4 side
    car = 'M24,430 C30,404 60,392 96,386 C120,370 150,352 186,350 C214,350 238,362 254,378 C272,382 284,392 286,410 L286,432 C280,440 270,442 262,442 L40,442 C30,442 24,438 24,430 Z'
    o.append('<ellipse cx="156" cy="446" rx="140" ry="12" fill="#000" opacity=".7" filter="url(#b4)"/>')
    o.append(f'<path d="{car}" fill="url(#body)"/>')
    o.append('<path d="M108,386 C132,366 158,356 186,356 C206,356 224,364 236,376 Z" fill="url(#win)"/>')
    o.append('<path d="M40,404 C90,396 200,392 280,404" fill="none" stroke="#fff" stroke-width="2" opacity=".9"/>')
    o.append('<path d="M36,420 L82,416" stroke="#ff3b5c" stroke-width="4" filter="url(#b4)"/><path d="M36,420 L82,416" stroke="#ff8a9c" stroke-width="2"/>')
    o.append('<path d="M262,404 L284,402" stroke="#e9f6ff" stroke-width="4"/><path d="M262,404 L300,398" stroke="#bfe6ff" stroke-width="8" opacity=".5" filter="url(#b10)"/>')
    for cx in (82, 236):
        o.append(f'<circle cx="{cx}" cy="438" r="26" fill="#0c0c10"/><circle cx="{cx}" cy="438" r="18" fill="none" stroke="#e8b84a" stroke-width="4"/>')
        for a in range(0, 360, 45):
            import math
            o.append(f'<path d="M{cx},438 L{cx + 16 * math.cos(math.radians(a)):.1f},{438 + 16 * math.sin(math.radians(a)):.1f}" stroke="#e8b84a" stroke-width="2.5"/>')
        o.append(f'<circle cx="{cx}" cy="438" r="4" fill="#e8b84a"/>')
    o.append(f'<path d="{car}" fill="#fff" opacity=".35" transform="translate(0,900) scale(1,-1)" filter="url(#b4)"/>')
    o.append('</svg>')
    return "".join(o)


def card_lux():
    W, H = 300, 560
    o = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><defs>',
         '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6e6dc"/><stop offset="1" stop-color="#d8b9a8"/></linearGradient>',
         '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1b8"/><stop offset=".5" stop-color="#d9a640"/><stop offset="1" stop-color="#ffe08a"/></linearGradient>',
         '<filter id="sp" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.4" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>',
         '<filter id="b6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>',
         '</defs>']
    o.append(f'<rect width="{W}" height="{H}" fill="url(#bg)"/>')
    o.append('<rect x="0" y="380" width="300" height="180" fill="#c9a291"/>')
    # three designer bags (no logos), rope handles, a ribbon
    for x, y, w, h, col, hcol in ((30, 230, 120, 160, "#151417", "#e8b84a"), (130, 200, 130, 190, "#f2a7bd", "#fff"), (90, 290, 110, 120, "#f4efe6", "#151417")):
        o.append(f'<rect x="{x + 6}" y="{y + 10}" width="{w}" height="{h}" fill="#000" opacity=".25" filter="url(#b6)"/>')
        o.append(f'<path d="M{x + w * .25},{y} C{x + w * .25},{y - 50} {x + w * .75},{y - 50} {x + w * .75},{y}" fill="none" stroke="{hcol}" stroke-width="5"/>')
        o.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="3" fill="{col}"/>')
        o.append(f'<rect x="{x}" y="{y}" width="{w * .18}" height="{h}" fill="#fff" opacity=".12"/>')
    o.append('<path d="M150,330 C170,320 186,330 196,342 C206,330 222,320 242,330" fill="none" stroke="#c0392b" stroke-width="7"/>')
    # a necklace in an open box
    o.append('<rect x="40" y="440" width="220" height="90" rx="10" fill="#1d1a24"/><rect x="52" y="452" width="196" height="66" rx="6" fill="#3a2a4a"/>')
    o.append('<path d="M70,460 C100,512 200,512 230,460" fill="none" stroke="url(#gold)" stroke-width="3"/>')
    for i in range(13):
        t = i / 12
        x = 70 + t * 160
        y = 460 + 4 * 39 * t * (1 - t)
        o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{3 + (1 if i == 6 else 0)}" fill="#ffffff" filter="url(#sp)"/>')
    o.append('<path d="M150,500 L156,512 L150,524 L144,512 Z" fill="#cfe9ff" filter="url(#sp)"/>')
    for x, y in ((210, 150), (60, 180), (250, 420)):
        o.append(f'<path d="M{x},{y - 10} L{x + 2},{y - 2} L{x + 10},{y} L{x + 2},{y + 2} L{x},{y + 10} L{x - 2},{y + 2} L{x - 10},{y} L{x - 2},{y - 2} Z" fill="#fff" filter="url(#sp)"/>')
    o.append('</svg>')
    return "".join(o)


if __name__ == "__main__":
    open("reel_main.svg", "w").write(reel_main())
    open("card_car.svg", "w").write(card_car())
    open("card_lux.svg", "w").write(card_lux())
