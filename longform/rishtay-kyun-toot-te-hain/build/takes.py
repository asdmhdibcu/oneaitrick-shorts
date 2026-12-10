"""All 3D cup takes for the full build (frame-accurate three.js renders, 30 fps). Takes are time-independent: word-keyed
events happen in the page (2D), so these never need re-rendering when the real voice timings arrive.
Crack index -> pressure: 0 anaa, 1 mobile, 2 ghar walay, 3 khamoshi (hairline), 4 paisay/thakan.
Usage: python3 takes.py [name ...]   (renders into takes/NAME.mp4)"""
import json, subprocess, sys
def ss(a, b, t):
    if t <= a: return 0.0
    if t >= b: return 1.0
    x = (t - a) / (b - a); return x * x * (3 - 2 * x)
def eo(a, b, t):
    if t <= a: return 0.0
    if t >= b: return 1.0
    x = (t - a) / (b - a); return 1 - (1 - x) ** 3
G = "0,1,2,3,4"
TAKES = {
  # resets: 3.4 s. A slow orbit and push; the chapter's crack lands at 0.6-1.1 s (porcelain tick in the page)
  "R0": ("center", 3.4, lambda t: {"c": 2, "grow": 0.5, "orb": -10 + 8 * ss(0, 3.4, t), "dz": 1.08 - 0.1 * ss(0, 3.4, t), "exp": 1.08}),
  "R1": ("center", 3.4, lambda t: {"c": 2, "grow": 0.5, "deep": 1 + 1.3 * eo(0.6, 1.1, t), "orb": 8 - 10 * ss(0, 3.4, t), "dz": 0.95 - 0.12 * ss(0, 3.4, t), "exp": 1.06}),
  "R2": ("center", 3.4, lambda t: {"c": 2, "grow": 0.5 + 0.5 * eo(0.6, 1.1, t), "deep": 2.3, "orb": -6 + 9 * ss(0, 3.4, t), "dz": 0.92 - 0.1 * ss(0, 3.4, t), "exp": 1.06}),
  "R3": ("center", 3.4, lambda t: {"c": 3, "grow": eo(0.6, 1.15, t), "deep": 2.3, "orb": 4 - 9 * ss(0, 3.4, t), "dz": 0.92 - 0.1 * ss(0, 3.4, t), "exp": 1.04}),
  # end of ch.4: LAND 3.5 in silence (the khamoshi hairline creeps in), then the reset: the money/tiredness crack lands with the music
  "R4": ("close", 6.9, lambda t: ({"c": 4, "grow": 0.9 * ss(0.4, 3.3, t)} if t < 3.9 else {"c": 5, "grow": eo(3.9, 4.4, t)}) | {"deep": 2.3, "orb": -4 + 10 * ss(0, 6.9, t), "dz": 1.0 - 0.12 * ss(0, 6.9, t), "exp": 1.0 - 0.06 * ss(0, 3.5, t) + 0.06 * ss(3.8, 4.6, t), "g": "0"} ),
  # gold runs in as each habit is named (2.6 s each); end state carries into the next
  "G1": ("close", 2.6, lambda t: {"c": 5, "g": "-1,", "ts": "3,1", "tr": eo(0.3, 2.1, t), "deep": 2.3, "orb": -6 + 6 * ss(0, 2.6, t), "dz": 0.96 - 0.06 * ss(0, 2.6, t), "exp": 1.08}),
  "G2": ("close", 2.6, lambda t: {"c": 5, "g": "1,3", "ts": "0,4", "tr": eo(0.3, 2.1, t), "deep": 2.3, "orb": 2 - 6 * ss(0, 2.6, t), "dz": 0.96 - 0.06 * ss(0, 2.6, t), "exp": 1.1}),
  "G3": ("close", 2.6, lambda t: {"c": 5, "g": "0,1,3,4", "ts": "2", "tr": eo(0.3, 2.1, t), "orb": -4 + 6 * ss(0, 2.6, t), "dz": 0.96 - 0.06 * ss(0, 2.6, t), "exp": 1.12}),
  # after the safety card: the cup returns whole in gold
  "R5": ("center", 3.4, lambda t: {"c": 5, "g": G, "orb": -12 + 10 * ss(0, 3.4, t), "dz": 1.1 - 0.12 * ss(0, 3.4, t), "exp": 1.14}),
  # recap: a long, slow orbit of the gold cup (the page names each crack and seam over it)
  "RECAP": ("center", 34.0, lambda t: {"c": 5, "g": G, "orb": -16 + 30 * ss(0, 34, t), "dz": 1.02 - 0.14 * ss(0, 34, t), "exp": 1.15}),
  # the last shot mirrors frame one: hero camera, title side free, now sealed in gold
  "FINAL": ("hero", 14.0, lambda t: {"c": 5, "g": G, "orb": 6 - 8 * ss(0, 14, t), "dz": 0.86 + 0.14 * ss(0, 14, t), "exp": 1.14}),
}
names = sys.argv[1:] or list(TAKES)
for n in names:
    cam, d, f = TAKES[n]
    fr = []
    for i in range(int(round(d * 30))):
        t = i / 30; p = f(t); p["st"] = round(t + 3.7 * len(n), 3)
        if "sa" not in p: p["sa"] = 1
        fr.append({k: (round(v, 4) if isinstance(v, float) else v) for k, v in p.items()})
    json.dump(fr, open(f"/home/claude/rk3d/takes/{n}.json", "w"))
    warm = "1.12" if n in ("R5", "RECAP", "FINAL", "G2", "G3") else "1"
    subprocess.run(["python3", "-I", "/home/claude/sf/render_seq.py", f"/home/claude/rk3d/takes/{n}.mp4", f"k=cup&cam={cam}&warm={warm}&seed={len(n)}", f"/home/claude/rk3d/takes/{n}.json"], check=True)
print("ALLTAKES")
