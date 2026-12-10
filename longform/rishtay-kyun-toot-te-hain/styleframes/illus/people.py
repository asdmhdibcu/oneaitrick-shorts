"""Illustrated Mian and Biwi (and Ammi), drawn as SVG in code.
Every head is drawn facing right in local coordinates (head centre at 0,0, about 110 px tall);
a figure facing left is the same drawing mirrored."""

SKIN_M = dict(base="#b57a52", sh="#8a5434", deep="#6e3f26", hi="#d39a70", lip="#8b4a3a")
SKIN_W = dict(base="#c48a62", sh="#99603f", deep="#7a4a30", hi="#e0aa82", lip="#a4514a")
SKIN_A = dict(base="#b98260", sh="#90593c", deep="#734429", hi="#d6a07c", lip="#94504a")


def defs():
    return """
  <linearGradient id="kameezM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4ecdd"/><stop offset=".55" stop-color="#e6d9c2"/><stop offset="1" stop-color="#bfae94"/></linearGradient>
  <linearGradient id="vestM" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#58603f"/><stop offset="1" stop-color="#2f3522"/></linearGradient>
  <linearGradient id="kameezW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2a7480"/><stop offset=".6" stop-color="#1d5861"/><stop offset="1" stop-color="#123c44"/></linearGradient>
  <linearGradient id="dupW" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e07a8c"/><stop offset=".5" stop-color="#c4566f"/><stop offset="1" stop-color="#8e3550"/></linearGradient>
  <linearGradient id="dupB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b79cf0"/><stop offset=".5" stop-color="#8e6bd0"/><stop offset="1" stop-color="#5e4596"/></linearGradient>
  <linearGradient id="dupA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f6f1e8"/><stop offset="1" stop-color="#cfc6b6"/></linearGradient>
  <linearGradient id="shalM" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9cdb6"/><stop offset=".5" stop-color="#efe6d4"/><stop offset="1" stop-color="#c9bba2"/></linearGradient>
  <linearGradient id="shalW" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d8c8ad"/><stop offset=".5" stop-color="#f0e4cc"/><stop offset="1" stop-color="#c7b493"/></linearGradient>
  <linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7b4f30"/><stop offset="1" stop-color="#4a2d1a"/></linearGradient>
  <linearGradient id="woodTop" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#6a4228"/><stop offset=".5" stop-color="#9a6a42"/><stop offset="1" stop-color="#5a3620"/></linearGradient>
  <radialGradient id="cheek"><stop offset="0" stop-color="#d0745a" stop-opacity=".55"/><stop offset="1" stop-color="#d0745a" stop-opacity="0"/></radialGradient>
  <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.2"/></filter>
  <filter id="soft6" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="soft14" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="cloth" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .10 0"/><feComposite in2="SourceGraphic" operator="in"/></filter>
"""


def _eye(cx, cy, w, h, iris_dx, iris_dy, r, lid_drop, cid, lashes=False, look_down=False):
    """Almond eye; lid_drop lowers the upper lid (tired / looking down)."""
    x0, x1 = cx - w / 2, cx + w / 2
    top = cy - h + lid_drop
    shape = f"M{x0},{cy} C{x0 + w * .22},{top} {x1 - w * .25},{top - 1} {x1},{cy - 1} C{x1 - w * .28},{cy + h * .55} {x0 + w * .25},{cy + h * .6} {x0},{cy} Z"
    ix, iy = cx + iris_dx, cy + iris_dy
    s = f'<clipPath id="{cid}"><path d="{shape}"/></clipPath>'
    s += f'<path d="{shape}" fill="#f3ece4"/>'
    s += f'<g clip-path="url(#{cid})"><circle cx="{ix}" cy="{iy}" r="{r}" fill="#3a2316"/><circle cx="{ix}" cy="{iy}" r="{r * .62}" fill="#140b07"/>'
    s += f'<circle cx="{ix + r * .35}" cy="{iy - r * .4}" r="{r * .28}" fill="#fff" opacity=".9"/>'
    s += f'<path d="M{x0},{cy} C{x0 + w * .22},{top} {x1 - w * .25},{top - 1} {x1},{cy - 1} L{x1},{cy - 6 - h} L{x0},{cy - 6 - h} Z" fill="#000" opacity=".18"/></g>'
    lw = 2.6 if lashes else 2.2
    s += f'<path d="M{x0 - 1},{cy + .5} C{x0 + w * .22},{top - .5} {x1 - w * .25},{top - 1.5} {x1 + 1.5},{cy - 1.5}" fill="none" stroke="#1a100b" stroke-width="{lw}" stroke-linecap="round"/>'
    if lashes:
        s += f'<path d="M{x1 + 1.5},{cy - 1.5} l4,-2.2" stroke="#1a100b" stroke-width="2" stroke-linecap="round"/>'
    s += f'<path d="M{x0 + w * .2},{cy + h * .45} C{x0 + w * .45},{cy + h * .62} {x1 - w * .3},{cy + h * .55} {x1 - 2},{cy + h * .2}" fill="none" stroke="#5a3322" stroke-width="1" opacity=".55"/>'
    return s


def head(kind, uid):
    """kind: 'mian' | 'biwi' | 'ammi'. Faces right."""
    if kind == "mian":
        k = SKIN_M
        sil = ("M-38,-14 C-40,-40 -22,-58 4,-58 C28,-58 42,-42 42,-22 C42,-14 41,-10 42,-6 C44,0 48,6 51,12 "
               "C52,15 50,17 46,18 C45,21 44,23 44,25 C45,28 43,31 41,33 C41,38 38,45 32,49 C24,55 12,56 2,52 "
               "C-10,48 -20,40 -26,30 C-30,24 -32,18 -34,12 C-38,6 -39,-4 -38,-14 Z")
    else:
        k = SKIN_W if kind == "biwi" else SKIN_A
        sil = ("M-36,-14 C-38,-40 -20,-56 4,-56 C26,-56 40,-42 40,-22 C40,-14 39,-10 40,-6 C42,0 45,6 47,11 "
               "C48,14 46,15 43,16 C42,19 42,21 42,23 C43,26 41,29 40,31 C39,37 35,44 28,48 C20,53 10,53 2,49 "
               "C-8,44 -18,36 -24,26 C-30,16 -36,2 -36,-14 Z")
    s = f'<g class="head-{kind}">'
    # neck
    s += f'<path d="M-16,30 C-14,50 -16,66 -20,82 L26,84 C21,68 20,52 22,38 Z" fill="{k["sh"]}"/>'
    s += f'<path d="M-6,40 C2,52 14,56 22,52 L22,40 Z" fill="{k["deep"]}" opacity=".45"/>'
    dup = "dupB" if kind == "behen" else "dupW"
    if kind in ("biwi", "behen"):
        # dupatta falls behind the head first
        s += ('<path d="M-46,8 C-52,-34 -30,-70 6,-70 C34,-70 50,-52 52,-34 C40,-44 24,-48 8,-48 C-12,-48 -26,-36 -30,-18 '
              f'C-34,0 -30,22 -22,40 C-16,54 -22,72 -36,92 C-48,70 -48,36 -46,8 Z" fill="url(#{dup})"/>')
    if kind == "ammi":
        s += ('<path d="M-48,10 C-54,-36 -30,-72 6,-72 C36,-72 52,-52 54,-30 C42,-44 26,-50 8,-50 C-12,-50 -26,-38 -30,-18 '
              'C-34,0 -30,22 -22,40 C-16,54 -24,74 -40,96 C-52,72 -50,38 -48,10 Z" fill="url(#dupA)"/>')
    # ear
    s += f'<path d="M-36,-6 C-44,-10 -48,2 -45,12 C-43,20 -36,22 -31,18 Z" fill="{k["base"]}"/>'
    s += f'<path d="M-37,0 C-41,0 -42,8 -39,12" fill="none" stroke="{k["deep"]}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>'
    # face
    s += f'<path d="{sil}" fill="{k["base"]}"/>'
    # form shading: back of the face, under the cheekbone, eye socket
    s += f'<path d="M-38,-14 C-38,4 -32,20 -26,30 C-18,40 -8,48 2,52 C-6,40 -12,24 -14,8 C-16,-4 -18,-14 -22,-24 Z" fill="{k["sh"]}" opacity=".55" filter="url(#soft)"/>'
    s += f'<path d="M-2,-10 C4,-14 18,-14 24,-10 C22,-4 10,-2 -2,-6 Z" fill="{k["sh"]}" opacity=".35" filter="url(#soft)"/>'
    s += f'<path d="M26,-12 C30,-12 36,-10 40,-6 C38,-2 32,-2 27,-4 Z" fill="{k["sh"]}" opacity=".35" filter="url(#soft)"/>'
    s += f'<path d="M10,22 C16,30 24,36 30,38 C22,40 14,36 8,30 Z" fill="{k["sh"]}" opacity=".3" filter="url(#soft)"/>'
    # light: forehead, nose bridge, cheekbone
    s += f'<ellipse cx="12" cy="-34" rx="20" ry="11" fill="{k["hi"]}" opacity=".45" filter="url(#soft)"/>'
    s += f'<path d="M32,-4 C35,4 40,9 44,12 C40,12 36,8 33,3 Z" fill="{k["hi"]}" opacity=".7"/>'
    s += f'<ellipse cx="20" cy="12" rx="11" ry="6" fill="url(#cheek)"/>'
    s += f'<ellipse cx="38" cy="8" rx="5" ry="4" fill="url(#cheek)" opacity=".8"/>'
    # nose
    s += f'<path d="M36,4 C38,8 41,11 45,13" fill="none" stroke="{k["deep"]}" stroke-width="1.2" opacity=".3"/>'
    s += f'<path d="M34,15 C37,18 41,18 44,16" fill="none" stroke="{k["deep"]}" stroke-width="1.8" stroke-linecap="round" opacity=".8"/>'
    s += f'<path d="M30,-2 C30,6 33,13 37,16 C33,16 30,14 28,10 Z" fill="{k["sh"]}" opacity=".35"/>'
    if kind == "mian":
        # concerned, gentle: inner brows lifted, soft closed smile, eyes on her
        s += _eye(6, -4, 24, 9, 3.5, -.3, 4.8, 0, f"e1{uid}")
        s += _eye(33.5, -5, 12, 7, 2.2, -.2, 3.8, 0, f"e2{uid}")
        s += '<path d="M-10,-14 C-2,-17 8,-20 18,-20" fill="none" stroke="#1b120d" stroke-width="5" stroke-linecap="round"/>'
        s += '<path d="M27,-20 C32,-21 37,-19 41,-16" fill="none" stroke="#1b120d" stroke-width="4" stroke-linecap="round"/>'
        # forehead worry lines
        s += f'<path d="M4,-26 C10,-28 16,-28 22,-27" fill="none" stroke="{k["deep"]}" stroke-width="1" opacity=".35"/>'
        # trimmed beard along the jaw, soft edge on the cheek
        bd = ("M-31,6 C-31,22 -22,38 -6,47 C6,54 20,55 30,49 C36,45 40,39 41,34 C38,36 35,36 33,35 C30,39 25,41 19,41 "
              "C13,41 10,38 9,36 C2,36 -6,33 -12,28 C-18,23 -22,16 -24,8 Z")
        s += f'<path d="{bd}" fill="#2a1c15" opacity=".55" filter="url(#soft)" transform="translate(0,-2)"/>'
        s += f'<path d="{bd}" fill="#1f1510"/>'
        s += '<path d="M-24,8 C-22,16 -18,23 -12,28 C-6,33 2,36 9,36" fill="none" stroke="#5a4033" stroke-width="1.2" opacity=".5" stroke-dasharray="1.5 2.5"/>'
        # moustache and lips
        s += '<path d="M23,23 C28,19 37,19 44,22 C42,26 37,26 33,25 C29,26 25,26 23,23 Z" fill="#1d1511"/>'
        s += f'<path d="M27,30 C32,33 38,33 42,29 C39,31 33,31 27,30 Z" fill="{k["lip"]}"/>'
        s += '<path d="M26,28 C31,29.5 37,29.5 43,27" fill="none" stroke="#4a2418" stroke-width="1.6" stroke-linecap="round"/>'
        # hair
        s += ('<path d="M-39,-8 C-46,-30 -36,-58 -6,-64 C20,-68 42,-58 46,-38 C46,-31 43,-28 40,-28 C34,-36 22,-41 10,-39 '
              'C0,-38 -10,-36 -17,-30 C-23,-24 -25,-12 -26,-2 L-30,6 C-34,2 -37,-3 -39,-8 Z" fill="#17110e"/>')
        s += '<path d="M-20,-50 C-6,-58 16,-60 32,-52" fill="none" stroke="#4a3a30" stroke-width="3" stroke-linecap="round" opacity=".55"/>'
        s += '<path d="M-27,-4 C-30,2 -31,6 -31,8" fill="none" stroke="#17110e" stroke-width="5" stroke-linecap="round"/>'
    elif kind in ("biwi", "behen"):
        if kind == "biwi":
            # tired, looking down at the cup: lowered lids, brows gently knitted, lips pressed
            s += _eye(6, -3, 23, 9, 2.6, 2.4, 4.6, 3.4, f"e1{uid}", lashes=True)
            s += _eye(32.5, -4, 11, 7, 1.6, 2.2, 3.6, 2.6, f"e2{uid}", lashes=True)
            s += '<path d="M-8,-15 C-1,-19 9,-19 18,-16" fill="none" stroke="#1b120d" stroke-width="3.4" stroke-linecap="round"/>'
            s += '<path d="M27,-17 C32,-19 37,-18 41,-14" fill="none" stroke="#1b120d" stroke-width="3" stroke-linecap="round"/>'
            s += f'<path d="M26,26 C31,23 38,23 42,25 C38,27 31,27.5 26,26 Z" fill="{k["lip"]}"/>'
            s += f'<path d="M27,28 C32,32 38,32 41,28 C37,29.5 31,29.5 27,28 Z" fill="#b8605a"/>'
            s += '<path d="M25.5,26.6 C31,27.6 37,27.6 42.5,25.6" fill="none" stroke="#5a2620" stroke-width="1.4" stroke-linecap="round"/>'
            s += '<circle cx="41.5" cy="14.2" r="1.7" fill="#ffd36b"/><circle cx="41" cy="13.7" r=".6" fill="#fff"/>'
        else:
            # the sister, mid-advice: bright eyes, brows up, open smile
            s += _eye(6, -4, 23, 9.5, 4, -.6, 4.6, 0, f"e1{uid}", lashes=True)
            s += _eye(32.5, -5, 11, 7.5, 2.4, -.4, 3.6, 0, f"e2{uid}", lashes=True)
            s += '<path d="M-8,-17 C-1,-22 9,-23 18,-20" fill="none" stroke="#1b120d" stroke-width="3.2" stroke-linecap="round"/>'
            s += '<path d="M27,-21 C32,-23 37,-22 41,-18" fill="none" stroke="#1b120d" stroke-width="2.8" stroke-linecap="round"/>'
            s += '<path d="M24,24 C30,22 38,22 43,23 C42,31 36,35 31,34 C27,33 25,29 24,24 Z" fill="#6a2a26"/>'
            s += '<path d="M25,24.5 C31,24 37,24 42,23.6 L41,26 C36,26.5 30,26.5 26,26 Z" fill="#fff"/>'
            s += f'<path d="M23,23.5 C30,21.5 38,21.5 44,22.6" fill="none" stroke="{k["lip"]}" stroke-width="2.2" stroke-linecap="round"/>'
        # hair under the dupatta, centre parting
        s += ('<path d="M-28,-16 C-26,-34 -12,-50 10,-51 C28,-51 40,-44 46,-34 C40,-36 32,-38 24,-38 C18,-40 13,-44 10,-48 '
              'C6,-42 -6,-36 -14,-28 C-20,-22 -24,-12 -25,-4 Z" fill="#160f0c"/>')
        s += '<path d="M-20,-30 C-12,-40 0,-46 8,-48" fill="none" stroke="#4a3328" stroke-width="1.4" opacity=".7"/>'
        # dupatta front edge with gold border, over the crown
        s += ('<path d="M-31,-20 C-27,-42 -10,-60 10,-60 C30,-60 44,-50 52,-38 C44,-44 30,-52 12,-52 C-6,-52 -20,-40 -27,-16 Z" '
              f'fill="url(#{dup})"/>')
        s += '<path d="M-28,-17 C-22,-40 -8,-54 12,-54 C28,-54 42,-46 50,-38" fill="none" stroke="#f2c25c" stroke-width="2.4" stroke-dasharray="1 3.2" stroke-linecap="round"/>'
        # jhumka peeking under the dupatta
        s += '<path d="M-33,18 l0,6" stroke="#e8b54a" stroke-width="1.6"/><path d="M-37,24 C-37,30 -29,30 -29,24 Z" fill="#e8b54a"/>'
    else:  # ammi: talking, one brow up, glasses, grey hair line
        s += _eye(6, -3, 22, 8, 3.4, 0, 4.4, 1.0, f"e1{uid}")
        s += _eye(32.5, -4, 11, 6.5, 2.2, 0, 3.4, .8, f"e2{uid}")
        s += '<path d="M-8,-17 C0,-23 9,-23 18,-19" fill="none" stroke="#8c847c" stroke-width="3.6" stroke-linecap="round"/>'
        s += '<path d="M27,-19 C32,-20 37,-19 41,-16" fill="none" stroke="#8c847c" stroke-width="3" stroke-linecap="round"/>'
        s += '<rect x="-7" y="-12" width="27" height="17" rx="7" fill="#fff" fill-opacity=".08" stroke="#3b2a1f" stroke-width="2"/>'
        s += '<rect x="26" y="-12" width="15" height="16" rx="6" fill="#fff" fill-opacity=".08" stroke="#3b2a1f" stroke-width="2"/>'
        s += '<path d="M20,-6 L26,-6" stroke="#3b2a1f" stroke-width="2"/><path d="M-7,-6 L-30,-4" stroke="#3b2a1f" stroke-width="1.6"/>'
        s += f'<path d="M-6,4 C-2,10 4,12 10,12" fill="none" stroke="{k["deep"]}" stroke-width="1" opacity=".45"/>'
        s += f'<path d="M26,26 C32,22 38,22 42,24 C42,30 38,34 33,34 C29,34 27,31 26,26 Z" fill="#5a2620"/>'
        s += f'<path d="M28,32 C31,33 36,33 39,31" fill="none" stroke="{k["lip"]}" stroke-width="2"/>'
        s += '<path d="M-28,-14 C-28,-32 -14,-44 6,-46 C24,-47 38,-40 44,-30 C36,-34 26,-36 16,-36 C6,-34 -4,-32 -12,-26 C-18,-20 -22,-10 -24,0 Z" fill="#8f8780"/>'
        s += ('<path d="M-30,-18 C-26,-38 -10,-54 10,-54 C30,-54 44,-44 52,-32 C42,-38 30,-44 12,-44 C-6,-44 -20,-34 -26,-14 Z" fill="url(#dupA)"/>')
    s += "</g>"
    return s
