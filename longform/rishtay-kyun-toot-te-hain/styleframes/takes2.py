"""Stage-3 cinematic takes: chai close-ups of the cup in each chapter's state and real-room takes (dolly, lamp, phone glow).
All time-independent (no word-keyed events), so they never need re-rendering for the voice. Usage: python3 takes2.py [names]"""
import json, math, subprocess, sys
def ss(a, b, t):
    if t <= a: return 0.0
    if t >= b: return 1.0
    x = (t - a) / (b - a); return x * x * (3 - 2 * x)
G = "0,1,2,3,4"
CUP = {  # name: (cam, seconds, warm, params(t))
  "CM0": ("close", 10, "1", lambda t: {"c": 2, "grow": 0.5, "orb": -14 + 10 * ss(0, 10, t), "dz": 0.82 - 0.08 * ss(0, 10, t), "exp": 1.06}),
  "CM1": ("low", 10, "1", lambda t: {"c": 2, "grow": 0.5, "deep": 2.3, "orb": 10 - 12 * ss(0, 10, t), "dz": 0.9 - 0.1 * ss(0, 10, t), "exp": 1.02}),
  "CM2": ("close", 9, "1", lambda t: {"c": 2, "deep": 2.3, "orb": 18 - 12 * ss(0, 9, t), "dz": 0.78, "exp": 1.0}),
  "CM3": ("low", 9, "1", lambda t: {"c": 3, "deep": 2.3, "orb": -20 + 14 * ss(0, 9, t), "dz": 0.86 - 0.06 * ss(0, 9, t), "exp": 0.98}),
  "CM4": ("close", 10, "1", lambda t: {"c": 5, "deep": 2.3, "orb": 6 - 14 * ss(0, 10, t), "dz": 0.8 - 0.06 * ss(0, 10, t), "exp": 0.9, "sa": 0.6}),
  "CM5": ("close", 9, "1.12", lambda t: {"c": 5, "g": "0,1,3,4", "orb": -10 + 12 * ss(0, 9, t), "dz": 0.8, "exp": 1.12}),
  "CM6": ("low", 10, "1.12", lambda t: {"c": 5, "g": G, "orb": 14 - 20 * ss(0, 10, t), "dz": 0.92 - 0.1 * ss(0, 10, t), "exp": 1.16}),
}
ROOM = {  # name: (seconds, params(t))
  "RM_HOME": (11, lambda t: {"dz": 1.08 - 0.16 * ss(0, 11, t), "px": -0.05 + 0.1 * ss(0, 11, t), "lamp": 5.2, "ph": 0.75}),
  "RM_PHONE": (11, lambda t: {"dz": 1.0 - 0.3 * ss(0, 11, t), "px": 0.12 * ss(0, 11, t), "py": -0.08 * ss(0, 11, t), "lamp": 4.2, "ph": round(0.75 + 1.6 * (0.5 + 0.5 * math.sin(t * 2.2)) * ss(0.5, 2, t), 2)}),
  "RM_QUIET": (12, lambda t: {"dz": 0.92 - 0.1 * ss(0, 12, t), "px": 0.06 - 0.12 * ss(0, 12, t), "lamp": 5.2 - 3.8 * ss(1, 9, t), "moon": 10 + 8 * ss(1, 9, t), "ph": 0.4}),
  "RM_WARM": (10, lambda t: {"dz": 0.86 + 0.2 * ss(0, 10, t), "lamp": 6.5, "moon": 6, "ph": 0.3}),
}
names = sys.argv[1:] or list(CUP) + list(ROOM)
for n in names:
    if n in CUP:
        cam, d, warm, f = CUP[n]; q = f"k=cup&cam={cam}&warm={warm}&seed={len(n) + 3}"
        fr = [dict(f(i / 30), st=round(i / 30 + 11 * len(n), 3), sa=f(i / 30).get("sa", 1)) for i in range(int(d * 30))]
    else:
        d, f = ROOM[n]; q = "k=room&off=0.25"; fr = [f(i / 30) for i in range(int(d * 30))]
    json.dump(fr, open(f"/home/claude/rk3d/takes/{n}.json", "w"))
    subprocess.run(["python3", "-I", "/home/claude/sf/render_seq.py", f"/home/claude/rk3d/takes/{n}.mp4", q, f"/home/claude/rk3d/takes/{n}.json"], check=True)
print("ALLTAKES2")
