"""Short #21: index_template21.tpl + edl21.py + words.json (+ captions.js from tools/make_captions.py, the Nuance Labs
logo from make_pages21.py) -> index.html.
Usage: python3 make_index21.py
"""
import base64
import json
import subprocess

import edl21 as E

W = json.load(open("words.json"))
WS = [round(x["start"], 3) for x in W]


def idx(word, after=0.0):
    return next(i for i, x in enumerate(W) if x["text"] == word and x["start"] >= after - 1e-6)


LOGO = "data:image/png;base64," + base64.b64encode(open("assets/logos/nuance.png", "rb").read()).decode()

# keyword pops: the CAPS word of each paragraph, in the colour of its mood (MOOD in the template), plus SURREAL
POPS = [{"t": WS[idx("SCREAMING.")], "col": "#ff6b6b"}, {"t": WS[idx("LAUGH.")], "col": "#ff6b6b"},
        {"t": WS[idx("surreal.")], "col": "#ffc2d6"}, {"t": WS[idx("CHOICE,")], "col": "#ff6b6b"}]

# captions: chunks from tools/make_captions.py, a few regrouped so phrases stay whole
subprocess.run(["python3", "../../tools/make_captions.py", "words.json", "captions.js",
                "SCREAMING,EMMA@7.27,LAUGH,MISCOUNTING,REAL@36.98,SURREAL,CHOICE,AI?@70.59,NUPLEX"], check=True)
caps = json.loads(open("captions.js").read().split("=", 1)[1].rstrip().rstrip(";"))
flat = [x for ch in caps for x in ch["w"]]
assert len(flat) == len(W), (len(flat), len(W))
groups, k = [], 0
for ch in caps:
    groups.append(list(range(k, k + len(ch["w"])))); k += len(ch["w"])
REGROUP = [(idx('"Say'), idx('times."'), [2, 3]),                    # SAY A / ONE HUNDRED TIMES
           (idx("Follow"), idx("this.", 79.0), [2, 2, 1, 2]),        # FOLLOW FOR / MORE AI / EXPLAINED / LIKE THIS
           (idx("never", 60.0), idx("human."), [5])]                  # NEVER TO CLAIM SHE'S HUMAN, never "SHE'S HUMAN" alone
for a, b, sizes in REGROUP:
    hit = [g for g in groups if g[0] <= b and g[-1] >= a]
    assert [i for g in hit for i in g] == list(range(a, b + 1)), (a, b, hit)
    assert sum(sizes) == b - a + 1, (a, b, sizes)
    i0 = groups.index(hit[0])
    new, j = [], a
    for n in sizes:
        new.append(list(range(j, j + n))); j += n
    groups[i0:i0 + len(hit)] = new
# the letter A reads as a letter: “A” (never the article in "a very, very small question")
for i, x in enumerate(W):
    if x["text"].strip('",') == "A" and i and W[i - 1]["text"] in ("letter", '"Say', "the"):
        flat[i]["d"] = "“A”"
UM = {i for i, x in enumerate(W) if x["text"].strip(",.").lower() == "um"}       # the "um" is heard, not read
groups = [[i for i in g if i not in UM] for g in groups]
groups = [g for g in groups if g]
caps = [{"t0": round(flat[g[0]]["s"] - 0.06, 3), "w": [dict(flat[i]) for i in g]} for g in groups]
for gi, ch in enumerate(caps):
    end = ch["w"][-1]["e"] + 0.55
    ch["t1"] = round(min(caps[gi + 1]["t0"], end) if gi + 1 < len(caps) else end, 3)
open("captions.js", "w").write("window.CAPS = " + json.dumps(caps) + ";\n")

edl = E.dump()
html = open("index_template21.tpl").read()
html = (html.replace("%DUR%", str(E.DUR)).replace("%KEYS%", json.dumps(edl["keys"])).replace("%SEG%", json.dumps(E.SEG))
        .replace("%LOGO%", json.dumps(LOGO)).replace("%POPS%", json.dumps(POPS)))
html = html.replace("const K = ", "const WORDS = " + json.dumps([[x["text"], round(x["start"], 3), round(x["end"], 3)] for x in W]) + ";\n      const K = ", 1)
open("index.html", "w").write(html)
print("index.html", len(html), "bytes;", len(caps), "caption chunks")
