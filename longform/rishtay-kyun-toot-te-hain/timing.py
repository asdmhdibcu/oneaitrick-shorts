import re, sys, json
src = open(sys.argv[1], encoding="utf-8").read()
blocks = re.split(r"^### ", src, flags=re.M)[1:]
SPOKEN = {"91000": "ikyaanve hazaar", "2023": "do hazaar teyees", "2024": "do hazaar chaubees", "2025": "do hazaar pachees", "486": "chaar sau chhiyaasi", "24": "chaubees", "15": "pandrah", "90": "ninety"}
WPM = float(sys.argv[2]) if len(sys.argv) > 2 else 132
rows, t = [], 0.0
for b in blocks:
    head, body = b.split("\n", 1)
    body = body.split("\n## ")[0]
    marks = re.findall(r"⟨([^⟩]+)⟩", body)
    pause = 0.0
    for m in marks:
        n = float(re.findall(r"[\d.]+", m)[0]); pause += n
    spoken = re.sub(r"⟨[^⟩]+⟩", " ", body)
    tags = re.findall(r"\[[^\]]+\]", spoken)
    spoken = re.sub(r"\[[^\]]+\]", " ", spoken)
    # digits are spoken as Asad says them (PRONUNCIATION.md, v2 changes)
    for d, w in SPOKEN.items():
        spoken = re.sub(r"(?<![\d])" + d + r"(?![\d])", " " + w + " ", spoken)
    words = re.findall(r"[A-Za-z']+(?:-[A-Za-z']+)*", spoken)
    sp = len(words) / WPM * 60
    rows.append(dict(block=head.split(" · ")[0], title=head, words=len(words), speech=round(sp,1), pauses=round(pause,1), start=round(t,1), tags=tags))
    t += sp + pause
tw = sum(r["words"] for r in rows)
for r in rows:
    m, s = divmod(r["start"], 60)
    print(f'{r["block"]:4} {int(m)}:{s:04.1f}  {r["words"]:3}w  speech {r["speech"]:5.1f}s  +pause {r["pauses"]:4.1f}  {",".join(r["tags"])}')
print("total words", tw, "| speech", round(tw/WPM*60/60,2), "min | total", round(t/60,2), "min at", WPM, "wpm")
json.dump(rows, open(sys.argv[1].replace(".md", ".timing.json"), "w"), ensure_ascii=False, indent=1)
