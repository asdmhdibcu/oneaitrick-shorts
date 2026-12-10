"""Prepare the seven pages of the full video (c0 cold open ... c6 recap) from the locked Urdu script.

Usage: python3 -I prep_full.py [K ...]
Words: build/words/TNN.json (the take's ElevenLabs alignment, voice time) when it exists; otherwise an estimate fitted on
T01's real pace (marked "est" in work/plan.json, so nothing estimated is ever mistaken for the take).
Cadence: every mark in script-urdu.md is opened in the picture exactly where it sits: ⟨0.6⟩ micro-breath, ⟨D x⟩ digest
pause, ⟨LAND x⟩ let-it-land beat, ⟨RESET x⟩ chapter reset (the cup beat at the end of a page). The take is never
re-timed: the soundtrack splits it at the same word ends (work/plan.json lists every split).
Writes: assets/words/cK.js (WORDS with block ids, MOODS, PAUSES, BLOCKS), assets/caps/cK.js, cK.html, work/plan.json.
"""
import json
import os
import re
import shutil
import sys

import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from make_caps_ur import caps, norm  # noqa: E402

PAGES = [("c0", 1, 5), ("c1", 6, 9), ("c2", 10, 13), ("c3", 14, 17), ("c4", 18, 21), ("c5", 22, 26), ("c6", 27, 29)]
LEAD = {"c0": 0.3}
LEAD_DEF, GAP, TAIL_LAST = 0.5, 0.35, 1.2
VOICE_TAGS = {"short pause": 0.35, "pause": 0.9, "chuckles": 0.7, "sighs": 0.8}
EMPH = {"c0": ["ٹوٹتے", "خاموشی", "فون", "16,000", "ریکارڈ", "حفاظت"], "c1": ["انا", "کون", "کمزور", "دونوں", "124", "سمجھنا"],
        "c2": ["موبائل", "فبنگ", "300", "تعلق", "مقابلہ", "کمی"], "c3": ["طاقت", "آخر", "486", "ٹیم", "حد"],
        "c4": ["پیسے", "100,000", "تھکن", "ٹھیک", "خاموشی", "توڑتی"], "c5": ["سننا", "الزام", "احساس", "صلح", "90 days", "55", "حفاظت", "1099"],
        "c6": ["کپ", "انجام", "صلح", "سن", "جڑتے"]}
LEAD_DEF, GAP, TAIL_LAST = 0.5, 0.35, 1.2
VOICE_TAGS = {"short pause": 0.35, "pause": 0.9, "chuckles": 0.7, "sighs": 0.8}
EMPH = {"c0": ["ٹوٹتے", "خاموشی", "فون", "16,000", "حفاظت", "ریکارڈ"], "c1": ["انا", "جیتےگا", "کمزور", "دونوں", "124", "سمجھنا"],
        "c2": ["موبائل", "فبنگ", "300", "تعلق", "مقابلہ", "کمی"], "c3": ["گھر", "طاقت", "آخر", "486", "ٹیم", "حد"],
        "c4": ["پیسے", "100,000", "تھکن", "ٹھیک", "خاموشی", "توڑتی"], "c5": ["سننا", "ایلزام", "احساس", "صلح", "90 days", "55", "حفاظت", "15", "1099"],
        "c6": ["کپ", "انجام", "SULAH", "سن", "جڑتے"]}

# ---------- parse the locked Urdu script ----------
SRC = open("script-urdu.md").read()
blocks = {}
for m in re.finditer(r"^### (T\d\d)[^\n]*\n(.*?)(?=^##|\Z)", SRC, re.S | re.M):
    toks = re.findall(r"\[[^\]]+\]|⟨[^⟩]+⟩|\S+", m.group(2))
    words, marks, tags, vt = [], [], [], []
    for tok in toks:
        if tok.startswith("⟨"):
            body = tok[1:-1].split()
            kind = {"D": "digest", "LAND": "land", "RESET": "reset"}.get(body[0], "breath")
            marks.append({"after": len(words) - 1, "kind": kind, "dur": float(body[-1])})
        elif tok.startswith("["):
            t = tok[1:-1]
            (vt if t in VOICE_TAGS else tags).append({"at": len(words), "tag": t})
        else:
            words.append(tok)
    blocks[m.group(1)] = {"words": words, "marks": marks, "tags": tags, "vtags": vt}
assert len(blocks) == 29, len(blocks)

# ---------- timing: the take's alignment, or an estimate fitted on T01 ----------
T01 = json.load(open("build/words/T01.json"))
w1 = T01["words"]
X = np.array([[1, len(norm(w["text"])), int(any(c in w["text"] for c in "۔،؟,…."))] for w in w1[:-1]], float)
Y = np.array([w1[i + 1]["start"] - w1[i]["start"] for i in range(len(w1) - 1)])
COEF = np.linalg.lstsq(X, Y, rcond=None)[0]


def words_for(bid):
    f = f"build/words/{bid}.json"
    if os.path.exists(f):
        d = json.load(open(f)); return d["words"], "take", d.get("duration")
    B = blocks[bid]; t = 0.15; out = []
    for i, w in enumerate(B["words"]):
        t += sum(VOICE_TAGS[v["tag"]] for v in B["vtags"] if v["at"] == i)
        slot = float(COEF @ [1, len(norm(w)), int(any(c in w for c in "۔،؟,…."))])
        out.append({"text": w, "start": round(t, 3), "end": round(t + slot * 0.86, 3)}); t += slot
    return out, "est", round(t + 0.2, 3)


plan = {}
os.makedirs("assets/words", exist_ok=True); os.makedirs("assets/caps", exist_ok=True); os.makedirs("work", exist_ok=True)
for js in ("rk.js", "kit.js"):
    shutil.copy("shared/" + js, "assets/js/" + js)
shutil.copy("shared/rk.css", "assets/base.css")
TPL = open("shared/_tpl.html").read()
want = sys.argv[1:] or [p[0] for p in PAGES]
for pid, b0, b1 in PAGES:
    t = LEAD.get(pid, LEAD_DEF)
    W, MO, PA, BL, AUD = [], [], [], [], []
    for n in range(b0, b1 + 1):
        bid = f"T{n:02d}"; B = blocks[bid]
        ws, src, vdur = words_for(bid)
        assert len(ws) == len(B["words"]), (bid, len(ws), len(B["words"]))
        off = t; segs = []; seg_a = 0.0; bt0 = t
        mk = {}
        for m in B["marks"]:
            mk.setdefault(m["after"], []).append(m)
        for i, w in enumerate(ws):
            W.append({"text": w["text"], "start": round(w["start"] + off, 3), "end": round(w["end"] + off, 3), "b": bid})
            for tg in B["tags"]:
                if tg["at"] == i:
                    MO.append({"t": round(w["start"] + off, 3), "tag": tg["tag"], "b": bid})
            if i in mk and i < len(ws) - 1:          # a pause inside the block: split the take here
                d = sum(m["dur"] for m in mk[i]); a = round(w["end"] + off, 3)
                for m in mk[i]:
                    PA.append({"k": m["kind"], "a": a, "b": round(a + m["dur"], 3), "blk": bid}); a = round(a + m["dur"], 3)
                W[-1]["brk"] = True
                cut = round(w["end"] + 0.04, 3); segs.append([seg_a, cut, round(seg_a + off, 3)]); seg_a = cut; off += d
        end_v = ws[-1]["end"]
        segs.append([seg_a, round(max(vdur or 0, end_v + 0.1), 3), round(seg_a + off, 3)])
        t = round(end_v + off, 3)
        W[-1]["brk"] = True
        endm = mk.get(len(ws) - 1, [])
        for m in endm:
            PA.append({"k": m["kind"], "a": t, "b": round(t + m["dur"], 3), "blk": bid}); t = round(t + m["dur"], 3)
        if not endm:
            t = round(t + GAP, 3)
        BL.append({"id": bid, "t0": round(bt0, 3), "t1": t, "src": src})
        AUD.append({"block": bid, "src": src, "segments": segs})
    dur = t + (TAIL_LAST if pid == "c6" else 0)
    dur = round(round(dur * 30) / 30, 4)
    plan[pid] = {"dur": dur, "blocks": AUD}
    if pid not in want:
        continue
    open(f"assets/words/{pid}.js", "w").write("window.WORDS=" + json.dumps(W, ensure_ascii=False) + ";window.MOODS=" + json.dumps(MO) +
                                               ";window.PAUSES=" + json.dumps(PA) + ";window.BLOCKS=" + json.dumps(BL) + ";")
    C = caps(W, emph=EMPH.get(pid, []))
    open(f"assets/caps/{pid}.js", "w").write("window.CAPS=" + json.dumps(C, ensure_ascii=False) + ";")
    page = TPL.replace("{KK}", pid).replace("{DUR}", f"{dur:.4f}").replace("{K}", pid[1:])
    vids = f"assets/vids/{pid}.html"
    if os.path.exists(vids):
        page = page.replace('<div id="stage" class="cam"></div>', '<div id="stage" class="cam">' + open(vids).read() + "</div>")
    open(f"{pid}.html", "w").write(page)
    est = sum(1 for b in BL if b["src"] == "est")
    print(f"{pid}: {dur:7.2f}s  blocks {b0:02d}-{b1:02d}  pauses {len(PA)}  caps {len(C)}  estimated blocks {est}/{len(BL)}")
old = json.load(open("work/plan.json")) if os.path.exists("work/plan.json") else {}
old.update(plan); json.dump(old, open("work/plan.json", "w"), indent=1, ensure_ascii=False)
tot = sum(p["dur"] for p in plan.values())
print("total", round(tot, 2), "s =", f"{int(tot // 60)}:{tot % 60:05.2f}")
