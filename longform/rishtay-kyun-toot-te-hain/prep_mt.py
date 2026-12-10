"""The 30-second motion test (T01): page timing, captions, media and the page itself.

Usage: python3 -I prep_mt.py
Voice time -> page time: a 0.3 s lead, then the cadence map's digest pauses are opened in the picture exactly where the
locked Urdu text marks them: D 1.2 after "لگا۔" and D 1.8 after the block's last word. The take itself is not cut:
when its audio is in hand, the soundtrack splits it at the same word ends (soundtrack_mt.py).
"""
import json
import os
import shutil
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from make_caps_ur import caps

LEAD, END_OUT = 0.3, 0.6
PAUSES = [("لگا۔", 1.2), ("زیادہ۔", 1.8)]   # after the k-th listed word (first match from the start)
T = json.load(open("build/words/T01.json"))
W = T["words"]
shift, out, splits = LEAD, [], []
pi = 0
for w in W:
    nw = dict(w, start=round(w["start"] + shift, 3), end=round(w["end"] + shift, 3))
    out.append(nw)
    if pi < len(PAUSES) and w["text"] == PAUSES[pi][0]:
        splits.append({"after_voice": w["end"], "pause": PAUSES[pi][1], "page_from": nw["end"], "page_to": round(nw["end"] + PAUSES[pi][1], 3)})
        out[-1]["brk"] = True
        shift += PAUSES[pi][1]
        pi += 1
assert pi == len(PAUSES), "pause anchors not found"
DUR = round(round((out[-1]["end"] + PAUSES[-1][1] * 0 + END_OUT) * 30) / 30, 4)
DUR = round(round((splits[-1]["page_to"] + END_OUT) * 30) / 30, 4)
moods = [{"t": round(x["t"] + LEAD + (PAUSES[0][1] if x["t"] > splits[0]["after_voice"] else 0), 3), "tag": x["tag"]} for x in T["tags"]]
os.makedirs("assets/words", exist_ok=True); os.makedirs("assets/caps", exist_ok=True); os.makedirs("work", exist_ok=True)
json.dump({"lead": LEAD, "splits": splits, "dur": DUR}, open("work/mt_timing.json", "w"), indent=1)
open("assets/words/mt.js", "w").write("window.WORDS=" + json.dumps(out, ensure_ascii=False) + ";window.MOODS=" + json.dumps(moods) + ";")
C = caps(out, emph=["ٹوٹتے", "خاموشی", "فون", "16,000"])
open("assets/caps/mt.js", "w").write("window.CAPS=" + json.dumps(C, ensure_ascii=False) + ";")
for c in C:
    print(f"{c['t0']:6.2f}-{c['t1']:6.2f}  " + " ".join(("[" + w["d"] + "]") if w["emph"] else w["d"] for w in c["w"]))

# media: the 3D hook shot (rendered by ../../../sf/render_seq.py from work/mt_hook.json) and the real capture
shutil.copy("shared/rk.js", "assets/js/rk.js")
shutil.copy("shared/rk.css", "assets/base.css")
MEDIA = {"CUP_HOOK": {"src": "assets/m/CUP_HOOK.mp4", "v": 1, "d": 32.5, "kind": "cup3d"}}
open("assets/media_mt.js", "w").write("window.MEDIA=" + json.dumps(MEDIA) + ";")
PJ = json.load(open("assets/pages/P_LAHORE_KHULA.json"))
PROOFS = {"LAHORE": {"src": "assets/pages/P_LAHORE_KHULA.png", "w": PJ["w"], "h": PJ["h"], "hl": PJ["hl"]}}
open("assets/proofs.js", "w").write("window.PROOFS=" + json.dumps(PROOFS) + ";")
VID = f'<video id="v_hook" class="clip mfill" src="assets/m/CUP_HOOK.mp4" data-start="0" data-duration="{DUR:.3f}" data-media-start="0" muted playsinline></video>'
page = open("shared/_tpl.html").read().replace("{KK}", "mt").replace("{DUR}", f"{DUR:.4f}").replace("{K}", "0").replace("assets/media.js", "assets/media_mt.js")
page = page.replace('<div id="stage" class="cam"></div>', '<div id="stage" class="cam">' + VID + '</div>')
open("mt.html", "w").write(page)
print("mt.html", DUR, "s", splits)
