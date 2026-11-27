"""Short #20: the edit decision list, shared by make_plate.py (the footage plate) and make_index.py (the overlays).

Each segment covers [t0, t1) of the video. kind:
  phone  flow clip with a green phone screen; `ins` plays inside it (a Coke ad letterboxed on a black screen, or `feed`)
  tv     flow clip with a green TV screen; `ins` fills it
  full   a flow clip filling the frame
  band   a Coke ad in a 16:9 band over its own blurred frame
  split  two Coke ads in two bands, top and bottom
  blur   a Coke ad or flow clip, blurred and dimmed, behind a card
  freeze the last frame of the previous segment, draining to grey
Speeds are source seconds per video second; `ramp` = [(t, speed), ...] in video time, linear between points.
`into` is the transition at t0: cut, whip (left), whipr (right), glitch, zoom, crosszoom.
Times come from the take (words.json), so a retake only needs make_plate.py and make_index.py run again.
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
W = json.load(open(os.path.join(HERE, "words.json")))
T = [x["text"] for x in W]
DUR = round(W[-1]["end"] + 0.10, 2)          # cut 0.1 s after the last "year"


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


# key times (s)
t_but = ws("But")                       # 2.84  speed ramp into slow motion
t_its = ws("It's")                      # 5.79  whip to 1995
t_since = ws("Since")                   # 9.34  glitch match cut to the 2024 AI ad
t_plan = ws("People", 1, 12.0)          # 12.35 split: people plan it
t_online = ws("Online?")                # 15.42 thumb scroll: headlines
t_boss = ws("A", 1, 17.5)               # 18.08 quote card
t_weird = ws("Here's")                  # 21.67 phone down, music cuts
t_an = ws("An", 1, 22.0)                # 23.27 the test: dots, stars, bars
t_andrew = ws("Andrew")                 # 36.22 Tindall
t_real = ws("And", 1, 42.5)             # 42.75 whip back to 1995
t_they = ws("They")                     # 44.95 freeze: weren't real
t_1995 = ws("In", 1, 46.0)              # 46.39 fairy lights, Coke's page
t_xmas = ws("And", 1, 51.5)             # 51.89 snowy street
t_us = ws("In", 1, 52.9)                # 53.01 Enjoy Joy
t_aitr = ws("The", 1, 55.8)             # 55.87 the TV
t_catch = ws("The", 1, 59.3)            # 59.38 the catch
t_why = ws("And", 1, 63.7)              # 63.80 thumb scroll: the US news
t_so = ws("So")                         # 66.04 back to the phone (mirror)
t_realtr = ws("Real", 1, 70.9)          # 71.03 split: real or AI
t_word = ws("There's")                  # 73.30 the phone, the hidden word
t_follow = ws("Follow")                 # 77.71 end card

# the loop: the last frame continues into frame one, so flow01 and the ad inside it end where frame one starts
M1, R1 = 4.0, 5.0                      # flow01 / rec3 media time on frame one
S_END = 0.37                            # slow motion from the hidden-word line to the cut (both segments run on into frame one)
L_END = DUR - t_word

SEG = [
    dict(t0=0.0, t1=t_its, kind="phone", src="flow01", m0=M1, ins="rec5v", i0=R1,
         ramp=[(0, 1.0), (t_but, 1.0), (t_but + 0.35, 0.35)], into="cut"),
    dict(t0=t_its, t1=t_since, kind="band", src="rec1", m0=13.0, speed=0.6, into="whip"),
    dict(t0=t_since, t1=t_plan, kind="band", src="rec2", m0=0.1, speed=0.8, into="glitch"),
    dict(t0=t_plan, t1=t_online, kind="blur", src="rec3", m0=8.0, speed=0.5, dim=0.35, into="zoom"),
    dict(t0=t_online, t1=t_boss, kind="phone", src="flow02", m0=0.4, ins="feed1", i0=0.0, speed=0.9, into="whipd"),
    dict(t0=t_boss, t1=t_weird, kind="blur", src="rec3", m0=11.0, speed=0.5, dim=0.4, into="crosszoom"),
    dict(t0=t_weird, t1=t_an, kind="full", src="flow06", m0=1.0, speed=0.75, into="cut"),
    dict(t0=t_an, t1=t_andrew, kind="blur", src="flow04", m0=0.2, speed=0.35, dim=0.5, into="zoom"),
    dict(t0=t_andrew, t1=t_real, kind="blur", src="rec2", m0=8.5, speed=0.5, dim=0.4, grade="cold", into="cut"),
    dict(t0=t_real, t1=t_they, kind="band", src="rec1", m0=41.0, speed=0.4, into="whip"),
    dict(t0=t_they, t1=t_1995, kind="freeze", into="cut"),
    dict(t0=t_1995, t1=t_xmas, kind="full", src="flow04", m0=0.0, speed=0.7, into="crosszoom"),
    dict(t0=t_xmas, t1=t_us, kind="full", src="flow05", m0=1.5, speed=0.6, into="cut"),
    dict(t0=t_us, t1=t_aitr, kind="band", src="rec4", m0=2.0, speed=0.8, into="whip"),
    dict(t0=t_aitr, t1=t_catch, kind="tv", src="flow03", m0=0.3, ins="rec5w", i0=14.0, speed=0.75, into="zoom"),
    dict(t0=t_catch, t1=t_why, kind="blur", src="rec2", m0=2.5, speed=0.45, dim=0.38, grade="amber", into="zoom"),
    dict(t0=t_why, t1=t_so, kind="phone", src="flow02", m0=2.5, ins="feed2", i0=0.0, speed=0.9, into="whipd"),
    dict(t0=t_so, t1=t_realtr, kind="phone", src="flow01", m0=0.4, ins="rec5v", i0=6.3, speed=0.6, into="crosszoom"),
    dict(t0=t_realtr, t1=t_word, kind="split", src="rec1", m0=46.5, src2="rec5w", m02=18.5, speed=0.6, into="glitch"),
    dict(t0=t_word, t1=DUR, kind="phone", src="flow01", m0=M1 - S_END * L_END, ins="rec5v", i0=R1 - S_END * L_END,
         speed=S_END, into="whip"),
]


def dump():
    out = dict(dur=DUR, seg=SEG, keys={k: round(v, 3) for k, v in globals().items() if k.startswith("t_")})
    json.dump(out, open(os.path.join(HERE, "work", "edl.json"), "w"), indent=1)
    return out


if __name__ == "__main__":
    o = dump()
    print("DUR", DUR)
    for s in SEG:
        print(f'{s["t0"]:6.2f}-{s["t1"]:6.2f} {s["kind"]:6} {s.get("src", ""):7} {s.get("ins", "")}')
