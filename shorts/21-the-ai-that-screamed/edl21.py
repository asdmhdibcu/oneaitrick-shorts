"""Short #21: the edit decision list, shared by make_plate21.py (the footage plate), make_index21.py (the overlays) and
make_audio21.py (the sound).

Each segment covers [t0, t1) of the video (the edited timeline: words.json, with the 1.5 s laugh gap). kind:
  phone  a Flow clip with a green phone screen; `ins` plays inside it: viral (Emma's call, filling the screen),
         a page strip (`strip:nuance|complex|root`, scrolled by `scroll` = [(t, 0..1), ...]) or `chat`
  full   a clip filling the frame
  band   a 4:3 clip in a band across the visual zone, over its own blurred frame
  frame  the viral clip big in the visual zone, over its own blurred frame (`rgb` = [(t, px), ...] colour split)
  blur   a clip blurred and dimmed, behind a card
  still  one frame of a clip (m0), held big, behind a stamp or a typed question (`dim`, `rgb`)
  crop   a piece of a page strip (`strip`, `y0`, `y1` in strip pixels) held big, with a slow push
  black  nothing
Speeds are source seconds per video second. `iramp` = [(t, speed), ...] is the speed of the phone's insert (0 = frozen).
`into` is the transition at t0: cut, whip, whipr, whipd, glitch, zoom, crosszoom.

`mood` is the voice's Eleven v4 tag for that line (script.txt). The tone changes suddenly in the take, so the picture
changes with it, on the first word of the new tag: the grade (make_plate21.GRADES), the handheld energy, the accent
colour of the captions and pops, the transition into the shot, the sound under it and the score's level and tone.
A list [(t, mood), ...] blends between two moods (the loop line goes back to frame one's look).
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(HERE, "words.json")))
DUR = round(W[-1]["end"] + 0.10, 2)          # cut 0.1 s after "week..."


def ws(word, n=1, after=0.0):
    """start of the n-th occurrence of `word` at or after time `after`"""
    k = 0
    for x in W:
        if x["text"] == word and x["start"] >= after - 1e-6:
            k += 1
            if k == n:
                return x["start"]
    raise KeyError(word)


def we(word, n=1, after=0.0):
    k = 0
    for x in W:
        if x["text"] == word and x["start"] >= after - 1e-6:
            k += 1
            if k == n:
                return x["end"]
    raise KeyError(word)


# key times (s), edited timeline
t_scream = ws("SCREAMING.")             # 5.49  the real scream unfreezes
t_her = ws("Her") - 0.06                # 6.64  [curious] Emma, Nuance Labs
t_listens = ws("and", 1, 10.0)          # 10.26 listens and talks at once
t_so1 = ws("So")                        # 13.94 [amused] a woman tries it
t_push = ws("Emma", 1, 17.5)            # 18.00 she pushes back, then tries
t_part = ws("And", 1, 20.0)             # 20.32 partway through: the voice falls apart (real audio, synced)
t_laugh = ws("LAUGH.")                  # 24.07
t_gap0, t_gap1 = 24.92, 26.42           # the laugh plays alone (make_voice21.py)
t_why = ws("So", 1, 26.0)               # 26.57 [curious] the question on black
t_weird = ws("Here's")                  # 30.55 the page: her makers warned us
t_their = ws("Their")                   # 33.39 proof: confident mistakes
t_face = we("letters.") + 0.06          # 37.35 [softly] her face is real (cut in the pause, before "And")
t_actress = ws("Actress")               # 39.37 The Root: Courtney Goffney
t_rules = ws("and", 1, 41.0)            # 41.40 no race, no religion, no politics
t_sigh = 45.45                          # [sighs]: a breath out into her photo
t_surreal = ws("She", 1, 46.0)          # 46.49 she called it surreal (same shot as the rules)
t_oh = ws("Oh,")                        # 48.16 [surprised] she can see you
t_see = ws("see")                       # 49.18 the webcam light comes on
t_kai = ws("streamer")                  # 50.39 Kai Cenat's hoodie (cut on "streamer", so the webcam shot holds 2 s)
t_chuckle = 52.55                       # [chuckles]
t_catch = ws("But")                     # 53.26 [serious] the catch
t_honest = ws("And", 1, 56.5)           # 56.85 honestly? the scream isn't the scary part
t_never = ws("Emma", 1, 59.5)           # 59.97 never claims to be human
t_choice = ws("That's,")                # 62.50 that's a CHOICE
t_so3 = ws("So", 1, 65.5)               # 65.85 [warmly] a face on a call
t_ask = ws("ask") - 0.1                 # 69.35 type it: are you an AI?
t_small = ws("A", 1, 71.0)              # 71.34 a very, very small question
t_word = ws("There's")                  # 73.80 [playful] the hidden word
t_follow = ws("Follow")                 # 78.32 [warmly] end card
t_or = ws("Or")                         # 81.03 [curious] the loop line
t_because = ws("Because")               # 83.09

# the loop: frame one is the phone (flow01 at M1) on Emma's frozen scream (viral at VF); the last frame is the same
M1, VF = 4.0, 58.0
S_END = 0.37                            # slow drift on the last shot, so flow01 arrives at M1 on the last frame
L_END = DUR - t_follow
VSYNC = 47.32 - t_part                  # viral media time = video time + VSYNC through the breakdown (sound and picture)

SEG = [
    dict(t0=0.0, t1=t_her, kind="phone", src="flow01", m0=M1, speed=0.5, ins="viral", i0=VF,
         iramp=[(0, 0.0), (t_scream + 0.42, 0.0), (t_scream + 0.43, 1.0)], glitch=[(0, 6), (t_scream + 0.42, 6), (t_scream + 0.43, 12), (t_her, 16)],
         mood="serious", into="cut"),
    dict(t0=t_her, t1=t_listens, kind="phone", src="flow02", m0=0.3, speed=0.9, ins="strip:nuance",
         scroll=[(t_her, 0.0), (t_her + 0.5, 0.0), (t_listens, 0.06)], mood="curious", into="glitch"),
    dict(t0=t_listens, t1=t_so1, kind="band", src="nuance", m0=43.4, speed=0.8, mood="curious", into="whip", top=True),
    dict(t0=t_so1, t1=t_push, kind="phone", src="flow01", m0=0.8, speed=0.8, ins="viral", i0=1.6, mood="amused", into="whipr"),
    dict(t0=t_push, t1=t_part, kind="frame", src="viral", m0=24.6, speed=2.0, mood="amused", into="whip"),
    dict(t0=t_part, t1=t_why, kind="frame", src="viral", m0=t_part + VSYNC, speed=1.0, mood=[(t_part, "amused"), (t_part + 1.0, "eerie")],
         rgb=[(t_part, 0), (ws("apart.") - 0.2, 4), (t_laugh, 10), (t_gap1, 22), (t_why, 30)], into="zoom"),
    dict(t0=t_why, t1=t_weird, kind="still", src="viral", m0=50.9, dim=0.32, rgb=7, mood="curious", into="cut"),
    dict(t0=t_weird, t1=t_their, kind="phone", src="flow02", m0=2.2, speed=0.9, ins="strip:nuance",
         scroll=[(t_weird, 0.22), (t_weird + 0.3, 0.22), (ws("warned"), 0.62), (t_their, 0.70)], mood="curious", into="whipd"),
    dict(t0=t_their, t1=t_face, kind="blur", src="nuance", m0=100.0, speed=0.5, dim=0.34, mood="curious", into="zoom"),
    dict(t0=t_face, t1=t_actress, kind="band", src="nuance", m0=0.15, speed=0.6, mood="softly", into="crosszoom"),
    dict(t0=t_actress, t1=t_rules, kind="phone", src="flow01", m0=2.0, speed=0.6, ins="strip:root",
         scroll=[(t_actress, 0.0), (t_actress + 0.35, 0.0), (t_rules - 0.2, 0.42)], mood="softly", into="crosszoom"),
    dict(t0=t_rules, t1=t_sigh, kind="blur", src="nuance", m0=12.6, speed=0.35, dim=0.46, mood="softly", into="crosszoom"),
    dict(t0=t_sigh, t1=t_oh, kind="crop", strip="root", y0=404, y1=1000, x0=20, x1=800, mood="softly", into="crosszoom"),
    dict(t0=t_oh, t1=t_kai, kind="full", src="veoa", m0=1.1 - (t_see - t_oh), speed=1.0, mood="surprised", into="zoom"),
    dict(t0=t_kai, t1=t_catch, kind="phone", src="flow02", m0=0.5, speed=0.9, ins="strip:complex",
         scroll=[(t_kai, 0.0), (t_kai + 0.3, 0.0), (ws("Kai") + 0.2, 0.74), (t_catch, 0.80)], mood="surprised", into="whip"),
    dict(t0=t_catch, t1=t_honest, kind="still", src="viral", m0=50.6, rgb=5, mood="threat", into="glitch"),
    dict(t0=t_honest, t1=t_never, kind="band", src="nuance", m0=127.6, speed=0.4, mood="threat", into="crosszoom"),
    dict(t0=t_never, t1=t_choice, kind="blur", src="nuance", m0=128.85, speed=0.4, dim=0.36, mood="threat", into="cut"),
    dict(t0=t_choice, t1=t_so3, kind="full", src="veob", m0=0.2, speed=0.6, mood="threat", into="glitch"),
    dict(t0=t_so3, t1=t_ask, kind="band", src="nuance", m0=104.0, speed=0.5, mood="warmly", into="cut"),
    dict(t0=t_ask, t1=t_word, kind="phone", src="flow02", m0=1.0, speed=0.7, ins="chat", mood="warmly", into="whipd"),
    dict(t0=t_word, t1=t_follow, kind="phone", src="flow02", m0=3.0, speed=0.8, ins="strip:nuance",
         scroll=[(t_word, 0.0), (t_follow, 0.03)], mood="playful", into="whip"),
    dict(t0=t_follow, t1=DUR, kind="phone", src="flow01", m0=M1 - S_END * L_END, speed=S_END, ins="viral", i0=VF,
         iramp=[(t_follow, 0.0)], glitch=[(t_follow, 6)],
         mood=[(t_follow, "warmly"), (t_or - 0.01, "warmly"), (t_or + 0.15, "curious"), (t_because, "curious"), (DUR, "serious")], into="crosszoom"),
]
# the hidden word NUPLEX is a sticker on the Nuance page whenever the phone shows it
for s in SEG:
    if s.get("ins") == "strip:nuance":
        s["sticker"] = True


def mood_at(t):
    """the mood name(s) and blend at time t: (a, b, u) with u = 0 -> a, 1 -> b"""
    s = next((s for s in SEG if s["t0"] <= t < s["t1"]), SEG[-1])
    m = s["mood"]
    if isinstance(m, str):
        return m, m, 0.0
    if t <= m[0][0]:
        return m[0][1], m[0][1], 0.0
    for (ta, a), (tb, b) in zip(m, m[1:]):
        if t <= tb:
            return a, b, (t - ta) / max(1e-6, tb - ta)
    return m[-1][1], m[-1][1], 0.0


def dump():
    out = dict(dur=DUR, seg=SEG, keys={k: round(v, 3) for k, v in globals().items() if k.startswith("t_")})
    os.makedirs(os.path.join(HERE, "work"), exist_ok=True)
    json.dump(out, open(os.path.join(HERE, "work", "edl.json"), "w"), indent=1)
    return out


if __name__ == "__main__":
    o = dump()
    print("DUR", DUR)
    for s in SEG:
        m = s["mood"] if isinstance(s["mood"], str) else "→".join(x[1] for x in s["mood"])
        print(f'{s["t0"]:6.2f}-{s["t1"]:6.2f} {s["t1"] - s["t0"]:5.2f}s {s["kind"]:6} {s.get("src", ""):7} {s.get("ins", ""):14} {m:22} {s["into"]}')
