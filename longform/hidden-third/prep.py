"""Prepare every chapter for rendering.

Usage: python3 prep.py [K]   (no K = all chapters)
Copies the engine and styles into assets/, writes assets/words/chKK.js and assets/caps/chKK.js from words/chKK.json,
works out each chapter's length (lead + voice + tail) into work/chapters.json, and writes chKK.html from shared/_tpl.html.
"""
import json
import shutil
import subprocess
import sys

LEAD, TAIL, LAST_TAIL = 0.5, 0.7, 4.5
EMPH = {0: "EMMA,HURT,THIRD", 1: "TWENTY,HITMEN,12", 2: "GRAY,BLACK,THIRD,BIGGER", 3: "TANGLED,FORCED,TWO,STOP",
        4: "BAIT,THREE,GHANA,VICTIM", 5: "MEDICINE,SAFE,FENTANYL,METH", 6: "OFFICE,BILLIONS,RACING,MILLION,ILLNESS",
        7: "SOUTH,70,$700,BEER", 8: "$1,500,NEVER,UNDERSTOOD,MONSTERS", 9: "PRISONER,EMMA,SUBSCRIBE"}
shutil.copy("shared/ht.js", "assets/js/ht.js")
shutil.copy("shared/ht.css", "assets/base.css")


def adur(k):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"assets/audio/ch{k:02d}.mp3"]).decode())


ks = [int(sys.argv[1])] if len(sys.argv) > 1 else range(10)
chs = []
start = 0.0
for k in range(10):
    d = round(LEAD + adur(k) + (LAST_TAIL if k == 9 else TAIL), 3)
    chs.append({"ch": k, "start": round(start, 3), "dur": d, "lead": LEAD})
    start += d
json.dump(chs, open("work/chapters.json", "w"), indent=1)
# media manifest (asset pack, flattened to assets/m/<ID>): window.MEDIA = {id: {src, v, d}}
man = json.load(open("work/pack_manifest.json"))
MED = {}
for pid, v in man.items():
    if v["f"].lower().endswith(".mp4"):
        d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"assets/m/{pid}.mp4"]).decode())
        MED[pid] = {"src": f"assets/m/{pid}.mp4", "v": 1, "d": round(d, 2)}
    else:
        ext = ".png" if v["f"].lower().endswith(".png") else ".jpg"
        MED[pid] = {"src": f"assets/m/{pid}{ext}"}
        if v["kind"] == "card":
            MED[pid + "_c"] = {"src": f"assets/m/{pid}_c.jpg"}
open("assets/media.js", "w").write("window.MEDIA=" + json.dumps(MED) + ";")
MOOD_TAGS = {"serious", "softly", "curious", "warmly", "amused", "concerned", "whispers"}


def moods(k, words):
    import re
    txt = open(f"script/ch{k:02d}.txt").read()
    out, n = [], 0
    for tok in re.findall(r"\[[a-z ]+\]|\S+", txt):
        if tok.startswith("["):
            if tok[1:-1] in MOOD_TAGS and n < len(words):
                out.append({"t": words[n]["start"], "tag": tok[1:-1]})
            continue
        n += 1
    assert n == len(words), (k, n, len(words))
    return out


TPL = open("shared/_tpl.html").read()
subprocess.run(["mkdir", "-p", "assets/words", "assets/caps"])
for k in ks:
    kk = f"{k:02d}"
    w = json.load(open(f"words/ch{kk}.json"))
    open(f"assets/words/ch{kk}.js", "w").write("window.WORDS=" + json.dumps(w) + ";window.MOODS=" + json.dumps(moods(k, w)) + ";")
    subprocess.run(["python3", "../../tools/make_captions.py", f"words/ch{kk}.json", f"assets/caps/ch{kk}.js", EMPH.get(k, "")], check=True, capture_output=True)
    d = chs[k]["dur"]
    open(f"ch{kk}.html", "w").write(TPL.replace("{KK}", kk).replace("{DUR}", f"{d:.3f}").replace("{LEAD}", str(LEAD)))
    print(f"ch{kk}: {d:.2f}s  starts {chs[k]['start']:.2f}s")
print("total", round(start, 2), "s")
