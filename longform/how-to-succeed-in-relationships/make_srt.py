"""English SRT for How to Succeed in Relationships from the aligned chapter words (global time = chapter start + the
chapter's lead + word time). Names use the episode's own spellings (Fnjan, Alhozaiemy), as on screen.
Cues break at a sentence end, or before 74 characters; two lines of at most 42. Emphasis caps (IS, SAFE) are
written normally; acronyms stay. Also writes work/cues.json (index, start, end, text) for the translations.
Fillers ("um") and small-word repeats ("the the") are dropped from the subtitles.
Also writes work/units.json: whole sentences with their times, for the translated SRTs (make_srt_tr.py).
Usage: python3 make_srt.py OUT.srt
"""
import json
import sys

EMPH = {}
SPELL = {"Finjan,": "Fnjan,", "Finjan": "Fnjan", "Al-Huzaimi.": "Alhozaiemy.", "Al-Huzaimi": "Alhozaiemy", "Al-Huzaimi,": "Alhozaiemy,"}
import os
CH = json.load(open("work/chapters_rendered.json" if os.path.exists("work/chapters_rendered.json") else "work/chapters.json"))
words = []
for c in CH:
    for w in json.load(open(f"words/ch{c['ch']:02d}.json")):
        t = SPELL.get(w["text"], w["text"])
        core = t.strip('".,?!:;…')
        if core in EMPH:
            t = t.replace(core, EMPH[core])
        if t.lower().strip(",") == "um":   # fillers stay in the voice, not in the subtitles
            if words and words[-1][2].lower() == "and,":
                words[-1] = (words[-1][0], words[-1][1], words[-1][2][:-1])
            continue
        if words and t.lower().strip(",") == words[-1][2].lower().strip(",") and t.lower().strip(",") in ("the", "that's", "and", "this"):
            words[-1] = (words[-1][0], c["start"] + c["lead"] + w["end"], t)   # "the the" -> "the"
            continue
        words.append((c["start"] + c["lead"] + w["start"], c["start"] + c["lead"] + w["end"], t))


def ts(t):
    ms = int(round(t * 1000)); h, ms = divmod(ms, 3600000); m, ms = divmod(ms, 60000); s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def lines(text):
    if len(text) <= 42:
        return text
    ws = text.split(); best = None
    for i in range(1, len(ws)):
        a, b = " ".join(ws[:i]), " ".join(ws[i:])
        if True:
            sc = abs(len(a) - len(b)) + (100 if max(len(a), len(b)) > 42 else 0)
            if best is None or sc < best[0]:
                best = (sc, a + "\n" + b)
    return best[1] if best else text


# a mid-sentence restart in the voice reads as a typo in subtitles
for i in range(len(words) - 1):
    if words[i][2] == "for," and words[i + 1][2] == "the":
        words[i] = (words[i][0], words[i][1], "for")

cues, cur = [], []
for i, w in enumerate(words):
    cur.append(w)
    txt = " ".join(x[2] for x in cur)
    nxt = words[i + 1] if i + 1 < len(words) else None
    end_sent = w[2].rstrip('"').endswith((".", "?", "!", "…", "...")) or w[2].endswith(":")
    gap = nxt is not None and nxt[0] - w[1] > 0.7
    too_long = nxt is not None and len(txt) + 1 + len(nxt[2]) > 74
    if nxt is None or (end_sent and len(txt) > 6) or gap or too_long:
        cues.append([cur[0][0], w[1], txt]); cur = []
out = []
for k, (a, b, t) in enumerate(cues):
    nb = cues[k + 1][0] if k + 1 < len(cues) else b + 2
    b = min(max(b + 0.3, a + 1.0), nb - 0.05)
    out.append(f"{k + 1}\n{ts(a)} --> {ts(b)}\n{lines(t)}\n")
    cues[k][1] = b
open(sys.argv[1], "w").write("\n".join(out))
json.dump([[k + 1, round(a, 3), round(b, 3), t] for k, (a, b, t) in enumerate(cues)], open("work/cues.json", "w"), ensure_ascii=False, indent=0)
print(len(cues), "cues ->", sys.argv[1])

# sentence units for translation
units, cur = [], []
for i, w in enumerate(words):
    cur.append(w)
    nxt = words[i + 1] if i + 1 < len(words) else None
    end_sent = w[2].rstrip('"').endswith((".", "?", "!", "...")) or w[2].endswith(":")
    if nxt is None or end_sent or (nxt[0] - w[1] > 0.9):
        units.append([round(cur[0][0], 3), round(w[1], 3), " ".join(x[2] for x in cur)]); cur = []
json.dump(units, open("work/units.json", "w"), ensure_ascii=False, indent=0)
print(len(units), "sentence units")
