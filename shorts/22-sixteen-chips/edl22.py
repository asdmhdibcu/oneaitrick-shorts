"""Short #22: the edit list, shared by make_plate22.py (the picture), make_audio22.py (the sound) and make_index22.py
(the captions).

The edited timeline is the kept voice take (voice time v) with the real Senate clip dropped in after "to Nvidia's boss.":
  video time T = v                for v < CUT          (part A: hook to the senator)
  T = CUT + (clip time - CLIP_IN) for the clip         (part C: the voice is silent, the clip plays with its own sound)
  T = v + CLIP_D                  for v >= CUT         (part B: the catch to the loop line)

Every shot is [t0, t1) of video time, at least 2 s, with one simple transition `into` it (cut, fade, zoom, slide).
`mood` is the voice's Eleven v4 tag for the line (script.txt): the grade, the score and the caption colour turn on the
first word of each new tag (CLAUDE.md, "the picture follows the voice"). The clip keeps its own natural look.
"""
import json
import os

HERE = os.path.dirname(os.path.abspath(__file__))
RAW = json.load(open(os.path.join(HERE, "words_take1_raw.json")))
VW = [x for x in RAW["words"] if x["type"] == "word" and "[" not in x["text"] and "]" not in x["text"]]
CW = json.load(open(os.path.join(HERE, "clip_words.json")))

CUT = 78.50                       # voice time: after "boss." (78.32), before "But" (78.66)
CLIP_IN, CLIP_OUT = 1.20, 45.53   # the clip: 0.4 s of room before Banks speaks, to the end of Huang's answer
CLIP_D = round(CLIP_OUT - CLIP_IN, 3)
VOICE_END = VW[-1]["end"]


def T(v):
    """voice time -> video time"""
    return v if v < CUT else v + CLIP_D


def TC(c):
    """clip time -> video time"""
    return CUT + (c - CLIP_IN)


DUR = round(T(VOICE_END) + 0.12, 2)
C0, C1 = CUT, CUT + CLIP_D        # the clip's span in the video


def vw(text, n=1, after=0.0):
    """the n-th voice word `text` at or after voice time `after` -> (start, end) in VIDEO time"""
    k = 0
    for x in VW:
        if x["text"] == text and x["start"] >= after - 1e-6:
            k += 1
            if k == n:
                return T(x["start"]), T(x["end"])
    raise KeyError(text)


def s(text, n=1, after=0.0):
    return vw(text, n, after)[0]


def e(text, n=1, after=0.0):
    return vw(text, n, after)[1]


# moods by video time (start of the first word of each new tag)
MOODS = [
    (0.0, "serious"),
    (s("The", 1, 8.8), "curious"),
    (s("Here's"), "amused"),
    (s("And", 1, 34.0), "serious"),
    (s("Then", 1, 52.9), "tense"),
    (C0, "clip"),
    (C1, "thoughtful"),
    (s("Honestly?"), "warmly"),
    (s("Because"), "curious"),
]


def mood_at(t):
    m = MOODS[0][1]
    for t0, name in MOODS:
        if t >= t0 - 1e-6:
            m = name
    return m


# Shots. kind and its fields are read by make_plate22.py; times in video seconds.
def build_shots():
    t_and_us, t_iran = s("And", 1, 4.0), s("Iran.")
    t_co, t_runs, t_and_its = s("The", 1, 8.8), s("It", 1, 10.8) + 0.1, s("and", 1, 13.0)
    t_so, t_said = s("So", 1, 18.0), s("The", 1, 21.0)
    t_here, t_and2, t_16 = s("Here's"), s("and", 1, 26.0), s("Sixteen", 2)
    t_150, t_filing, t_quote, t_own = s("A", 1, 31.0), s("And", 1, 34.0), s("global"), s("Its", 1, 41.0)
    t_now, t_legal, t_nv, t_blocked = s("Now,"), s("legal"), s("Nvidia", 1, 47.0), s("But", 1, 50.0)
    t_worse, t_leaked, t_say, t_used = s("Then", 1, 52.9), s("Leaked"), s("say", 1, 58.0), s("used")
    t_strike, t_cnbc, t_morning = s("One", 1, 65.0), s("And", 1, 69.9), s("That", 1, 73.8)
    t_catch, t_ft, t_noreport, t_nobody = s("But", 1, 78.6), s("The", 1, 79.8), s("No"), s("And", 1, 87.2)
    t_nvlegal, t_china, t_hon = s("Nvidia", 1, 89.2), s("And", 1, 91.6), s("Honestly?")
    t_once, t_sowhen, t_starts, t_send = s("Once"), s("So", 1, 102.3), s("It's", 1, 107.3), s("Send")
    t_follow, t_because = s("Follow"), s("Because")
    pre = 0.12   # cuts land just before the word
    S = [
        dict(t0=0.0, t1=t_and_us - pre, kind="grid", into="cut"),
        dict(t0=t_and_us - pre, t1=t_and_us + 2.1, kind="page", img="state_line", into="fade"),
        dict(t0=t_and_us + 2.1, t1=t_co - pre, kind="photo", img="prince_sultan", into="zoom", drift=(0.5, 0.45, 1.05, 1.18),
             shutter=t_iran),
        dict(t0=t_co - pre, t1=t_runs - pre, kind="logo", img="cg_logo", into="fade"),
        dict(t0=t_runs - pre, t1=t_and_its - pre, kind="globe", into="zoom", spin=0.0),
        dict(t0=t_and_its - pre, t1=t_so - pre, kind="figs", into="slide"),
        dict(t0=t_so - pre, t1=t_said - pre, kind="photo", img="jilin_sample", into="fade", drift=(0.62, 0.55, 1.0, 1.25)),
        dict(t0=t_said - pre, t1=t_16 - pre - 3.0, kind="paper", into="slide", pages=["p1", "p6"]),
        dict(t0=t_16 - pre - 3.0, t1=t_16 - pre, kind="paper_zoom", img="p16", into="zoom"),
        dict(t0=t_16 - pre, t1=t_150 - pre, kind="page", img="table2", into="fade"),
        dict(t0=t_150 - pre, t1=t_filing - pre, kind="calendar", into="slide"),
        dict(t0=t_filing - pre, t1=t_quote - pre, kind="photo", img="cg_hq", into="fade", drift=(0.5, 0.42, 1.0, 1.16)),
        dict(t0=t_quote - pre, t1=t_now - pre, kind="quote", into="zoom",
             text="“a global database of key military targets”", src="Chang Guang stock filing, as quoted by CNBC",
             reveal=(s("global"), e("targets.\"") if any(x["text"] == 'targets."' for x in VW) else e("targets"))),
        dict(t0=t_now - pre, t1=t_legal + 0.9, kind="chip", into="fade"),
        dict(t0=t_legal + 0.9, t1=t_nv - pre, kind="page", img="cnbc_legal", into="fade"),
        dict(t0=t_nv - pre, t1=t_blocked - pre, kind="logo", img="nv_logo", into="zoom", dark=True),
        dict(t0=t_blocked - pre, t1=t_worse - pre, kind="timeline", into="slide", block=s("2023.") if any(x["text"] == "2023." for x in VW) else s("2023")),
        dict(t0=t_worse - pre, t1=t_say - pre, kind="globe", into="cut", dark=True, spin=40.0, hot=t_leaked),
        dict(t0=t_say - pre, t1=t_used - pre, kind="page", img="ft_head", into="fade"),
        dict(t0=t_used - pre, t1=t_strike - pre, kind="map", into="zoom"),
        dict(t0=t_strike - pre, t1=t_cnbc - pre, kind="photo", img="prince_sultan", into="fade", drift=(0.47, 0.5, 1.12, 1.4)),
        dict(t0=t_cnbc - pre, t1=t_morning - pre, kind="page", img="cnbc_head", into="slide"),
        dict(t0=t_morning - pre, t1=C0, kind="photo", img="banks_still", into="fade", drift=(0.62, 0.45, 1.0, 1.22)),
        dict(t0=C0, t1=C1, kind="clip", into="cut"),
        dict(t0=C1, t1=t_noreport - pre, kind="page", img="ft_earth_eye", into="cut"),
        dict(t0=t_noreport - pre, t1=t_nobody - pre, kind="chain", into="fade"),
        dict(t0=t_nobody - pre, t1=t_nvlegal - pre, kind="page", img="cnbc_unclear", into="fade"),
        dict(t0=t_nvlegal - pre, t1=t_china - pre, kind="page", img="cnbc_nvidia", into="fade"),
        dict(t0=t_china - pre, t1=t_hon - 0.3, kind="page", img="cnbc_china", into="fade"),
        dict(t0=t_hon - 0.3, t1=t_once - pre, kind="chip", into="fade", warm=True),
        dict(t0=t_once - pre, t1=t_sowhen - pre, kind="path", into="zoom", phase=0),
        dict(t0=t_sowhen - pre, t1=t_send - pre, kind="path", into="cut", phase=1, light=t_starts),
        dict(t0=t_send - pre, t1=t_follow - pre, kind="chip", into="fade", send=True),
        dict(t0=t_follow - pre, t1=DUR, kind="grid", into="zoom", loop=t_because),
    ]
    for a, b in zip(S, S[1:]):
        assert abs(a["t1"] - b["t0"]) < 1e-6, (a, b)
    return S


SHOTS = build_shots()


def words_edited():
    """every caption word in video time: the voice (part A and B) and the clip's speakers"""
    out = []
    for x in VW:
        out.append({"text": x["text"], "start": round(T(x["start"]), 3), "end": round(T(x["end"]), 3), "who": "voice"})
    for x in CW:
        if x["start"] < CLIP_IN - 0.05:
            continue
        out.append({"text": x["text"], "start": round(TC(x["start"]), 3), "end": round(TC(x["end"]), 3), "who": x["who"]})
    out.sort(key=lambda w: w["start"])
    return out


if __name__ == "__main__":
    print("DUR", DUR, "clip", C0, C1)
    for sh in SHOTS:
        d = sh["t1"] - sh["t0"]
        print(f"{sh['t0']:7.2f}-{sh['t1']:7.2f} {d:5.2f} {mood_at(sh['t0'] + 0.01):10} {sh['kind']:10} {sh.get('img', '')}{'  SHORT' if d < 2.0 else ''}")
    json.dump(words_edited(), open(os.path.join(HERE, "words.json"), "w"), indent=1)
