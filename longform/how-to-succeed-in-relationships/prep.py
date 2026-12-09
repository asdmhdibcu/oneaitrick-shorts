"""Prepare every chapter for rendering.

Usage: python3 -I prep.py [K]   (no K = all chapters)
Copies the engine and styles into assets/, writes assets/words/chKK.js (timing words + mood tags) and assets/caps/chKK.js
(karaoke captions, with the on-screen spellings), works out each chapter's length (lead + take + tail) into
work/chapters.json, and writes chKK.html from shared/_tpl.html.

Pace (Asad, 9 Dec): the takes stay exactly as generated; the breath room is added only at the chapter joins:
a tail after each take and a lead before the next one, under the chapter card.
"""
import json
import os
import re
import shutil
import subprocess
import sys

N = 7
LEAD = {0: 0.6}          # every other chapter: 3.2 s for its chapter card, voice silent
LEAD_CARD = 3.2
TAIL, LAST_TAIL = 0.8, 4.2
# caption emphasis (lime box + soft pop): a few key words per chapter
EMPH = {0: "PEOPLE.@5.05,SCORE,FOUR", 1: "NEED.,SUFFERING,SEEN.,FAITH", 2: "CONFIDENCE,ARROGANCE,SELF-CONTEMPT,12TH,62ND,LINK.",
        3: "SWORD,SHEATH,VIOLENCE.,WEAKNESS.,INTERPRETATION.", 4: "LEAKS.,CONTRACTS.,BALLOON.,POP", 5: "LIVING,WARNING:,2.33,50%",
        6: "SCORE,HAPPINESS."}
# spellings: the script spells names for the voice; captions and cards use the episode's own spellings (Asad's fix 3)
SPELL = {"finjan": "Fnjan", "finjan,": "Fnjan,", "al-huzaimi.": "Alhozaiemy.", "al-huzaimi": "Alhozaiemy", "al-huzaimi,": "Alhozaiemy,"}

shutil.copy("shared/hr.js", "assets/js/hr.js")
shutil.copy("shared/gfx.js", "assets/js/gfx.js")
shutil.copy("shared/hr.css", "assets/base.css")


def adur(k):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f"assets/audio/ch{k:02d}.wav"]).decode())


chs, start = [], 0.0
for k in range(N):
    lead = LEAD.get(k, LEAD_CARD)
    d = round(lead + adur(k) + (LAST_TAIL if k == N - 1 else TAIL), 3)
    d = round(round(d * 30) / 30, 4)  # whole frames, so the voice stays on the picture after the concat
    chs.append({"ch": k, "start": round(start, 4), "dur": d, "lead": lead})
    start += d
json.dump(chs, open("work/chapters.json", "w"), indent=1)


def moods(k, words):
    txt = open(f"script/ch{k:02d}.txt").read()
    out, n = [], 0
    for tok in re.findall(r"\[[^\]]+\]|\S+", txt):
        if tok.startswith("["):
            if n < len(words):
                out.append({"t": words[n]["start"], "tag": tok[1:-1]})
            continue
        n += 1
    assert n == len(words), (k, n, len(words))
    return out


TPL = open("shared/_tpl.html").read()
subprocess.run(["mkdir", "-p", "assets/words", "assets/caps", "work"])
ks = [int(sys.argv[1])] if len(sys.argv) > 1 else range(N)
for k in ks:
    kk = f"{k:02d}"
    w = json.load(open(f"words/ch{kk}.json"))
    open(f"assets/words/ch{kk}.js", "w").write("window.WORDS=" + json.dumps(w) + ";window.MOODS=" + json.dumps(moods(k, w)) + ";")
    cw = [dict(x, text=SPELL.get(x["text"].lower(), x["text"])) for x in w]
    json.dump(cw, open(f"work/capwords_ch{kk}.json", "w"))
    subprocess.run(["python3", "../../tools/make_captions.py", f"work/capwords_ch{kk}.json", f"assets/caps/ch{kk}.js", EMPH.get(k, "")], check=True, capture_output=True)
    c = chs[k]
    page = TPL.replace("{KK}", kk).replace("{DUR}", f"{c['dur']:.4f}").replace("{LEAD}", str(c["lead"])).replace("{K}", str(k))
    # the chapter's <video> tags, written statically (make_static_media.py): the renderer only extracts frames for
    # video it finds in the HTML; hr.js adopts each tag by id and moves it into its shot
    vids = f"assets/vids/ch{kk}.html"
    if os.path.exists(vids):
        page = page.replace('<div id="stage" class="cam"></div>', '<div id="stage" class="cam">' + open(vids).read() + '</div>')
    open(f"ch{kk}.html", "w").write(page)
    print(f"ch{kk}: {c['dur']:.2f}s  starts {c['start']:.2f}s  lead {c['lead']}")
print("total", round(start, 2), "s =", f"{int(start // 60)}:{start % 60:05.2f}")
