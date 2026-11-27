"""Short #20: index_template.tpl + edl20.py + words.json (+ captions.js from tools/make_captions.py, the Coca-Cola logo,
stills for the AI-frames tiles) -> index.html.
Usage: python3 make_index.py
"""
import json
import os
import re
import subprocess

import edl20 as E

W = json.load(open("words.json"))
WS = [round(x["start"], 3) for x in W]


def idx(word, after=0.0):
    return next(i for i, x in enumerate(W) if x["text"] == word and x["start"] >= after - 1e-6)


# ---------- the Coca-Cola logo (Simple Icons, CC0 data; the mark is Coca-Cola's trademark)
svg = open("assets/logos/cocacola.svg").read()
svg = re.sub(r"<title>.*?</title>", "", svg).replace("<svg ", '<svg fill="currentColor" ', 1)

# ---------- stills for "AI makes the shots": frames from the AI ads themselves (2024, 2025)
os.makedirs("assets/tiles", exist_ok=True)
TILE_SRC = [("work/src/rec2_ai2024.mp4", 1.6), ("work/src/rec2_ai2024.mp4", 3.2), ("work/src/rec3_ai2025.mp4", 11.0),
            ("work/src/rec3_ai2025.mp4", 16.0), ("work/src/rec3_ai2025.mp4", 46.0), ("work/src/rec3_ai2025.mp4", 31.0)]
TILES = []
for i, (f, t) in enumerate(TILE_SRC):
    out = f"assets/tiles/t{i + 1}.jpg"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(t), "-i", f, "-frames:v", "1", "-vf",
                    "scale=600:400:force_original_aspect_ratio=increase,crop=600:400", "-q:v", "3", out], check=True)
    TILES.append(out)

# ---------- keyword pops: the word bounces on a coloured box (red for the backlash, lime for the good news, amber for the catch)
RED, LIME, AMBER = "#ff6b6b", "#c8ff4d", "#ffb547"
POPS = [{"t": WS[idx("HATES")], "col": RED}, {"t": WS[idx("LIKED")], "col": LIME}, {"t": WS[idx("SOULLESS.")], "col": RED},
        {"t": WS[idx("HAPPY.")], "col": LIME}, {"t": WS[idx("WEEK...")], "col": RED}, {"t": WS[idx("PROPS...")], "col": AMBER},
        {"t": WS[idx("REAL", 54.0)], "col": LIME}, {"t": WS[idx("LESS")], "col": AMBER}, {"t": WS[idx("WHY")], "col": RED}]

# ---------- captions: fresh chunks from tools/make_captions.py, then regroup a few so numbers and phrases stay in one piece
subprocess.run(["python3", "../../tools/make_captions.py", "words.json", "captions.js",
                "HATES,LIKED,SOULLESS,EVER,THREE,HUNDRED,HAPPY,WEEK,PROPS,REAL@54.7,LESS,WHY"], check=True)
caps = json.loads(open("captions.js").read().split("=", 1)[1].rstrip().rstrip(";"))
flat = [x for ch in caps for x in ch["w"]]
groups, k = [], 0
for ch in caps:
    groups.append(list(range(k, k + len(ch["w"])))); k += len(ch["w"])
assert k == len(W), (k, len(W))
REGROUP = [(idx("Here's"), idx("part."), [2, 2]),                       # HERE'S THE / WEIRD PART
           (idx("to", 25.0), idx("people.", 26.0), [3, 1]),             # TO 300 (THREE HUNDRED merged below) / PEOPLE
           (idx("It", 27.0), idx("stars..."), [2, 2]),                  # IT SCORED / 5.7 STARS
           (idx("About"), idx("HAPPY."), [4, 2]),                       # ABOUT 2 IN 3 / FELT HAPPY
           (idx("And", 63.7), idx("switched."), [2, 2, 3]),             # AND COKE / HASN'T SAID / WHY IT SWITCHED
           (idx("Follow"), idx("this.", 79.0), [2, 2, 1, 2]),           # FOLLOW FOR / MORE AI / EXPLAINED / LIKE THIS
           (idx("Because"), idx("back..."), [1, 2, 2, 2])]              # BECAUSE / EVERY YEAR / THE TRUCKS / COME BACK
for a, b, sizes in REGROUP:
    hit = [g for g in groups if g[0] <= b and g[-1] >= a]
    assert [i for g in hit for i in g] == list(range(a, b + 1)), (a, b, hit)
    assert sum(sizes) == b - a + 1, (a, b, sizes)
    i0 = groups.index(hit[0])
    new, j = [], a
    for n in sizes:
        new.append(list(range(j, j + n))); j += n
    groups[i0:i0 + len(hit)] = new
caps = []
for g in groups:
    caps.append({"t0": round(flat[g[0]]["s"] - 0.06, 3), "w": [dict(flat[i]) for i in g]})
# THREE HUNDRED shows as 300 (one word spanning both)
for ch in caps:
    ws_ = ch["w"]
    for i in range(len(ws_) - 1):
        if ws_[i]["d"] == "3" and ws_[i + 1]["d"] == "HUNDRED":
            ws_[i]["d"], ws_[i]["e"] = "300", ws_[i + 1]["e"]
            del ws_[i + 1]
            break
for gi, ch in enumerate(caps):
    end = ch["w"][-1]["e"] + 0.55
    ch["t1"] = round(min(caps[gi + 1]["t0"], end) if gi + 1 < len(caps) else end, 3)
open("captions.js", "w").write("window.CAPS = " + json.dumps(caps) + ";\n")

# ---------- assemble
edl = E.dump()
keys = dict(edl["keys"])
html = open("index_template.tpl").read()
html = (html.replace("%DUR%", str(E.DUR)).replace("%KEYS%", json.dumps(keys)).replace("%SEG%", json.dumps(E.SEG))
        .replace("%LOGO%", json.dumps(svg)).replace("%POPS%", json.dumps(POPS)).replace("%TILES%", json.dumps(TILES)))
# word lookups used by the timeline (K.ws("word", n, after)) are resolved from words.json in the page
html = html.replace("const K = ", "const WORDS = " + json.dumps([[x["text"], round(x["start"], 3), round(x["end"], 3)] for x in W]) + ";\n      const K = ", 1)
open("index.html", "w").write(html)
print("index.html", len(html), "bytes;", len(caps), "caption chunks; pops", [round(p["t"], 2) for p in POPS])
