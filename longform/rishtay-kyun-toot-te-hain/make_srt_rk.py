"""Three SRTs from the pages' timing (page start = sum of the earlier pages' lengths, from work/plan.json):
  .ur.srt       Urdu script: the burned caption chunks (digits for numbers), as shown on screen
  .ur-Latn.srt  Roman Urdu: Asad's locked Roman text, one cue per segment (subs_segments.py), max two lines
  .en.srt       English: subs/en.txt, the same segments
Roman and English cues take their time from the Urdu words: segment i of a block spans the Urdu words in the same
proportion of the block (the two scripts are the same speech, word for word, give or take a hyphen).
Usage: python3 -I make_srt_rk.py OUTPREFIX   -> OUTPREFIX.ur.srt, .ur-Latn.srt, .en.srt
"""
import json, os, re, sys, textwrap
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from subs_segments import blocks, segments
out = sys.argv[1]
plan = json.load(open("work/plan.json")); pages = [f"c{k}" for k in range(7)]
off, t = {}, 0.0
for p in pages:  # page start = the rendered lengths when renders exist (as soundtrack_full.py), else the plan
    d = plan[p]["dur"]; r = f"renders/{p}.mp4"
    if os.path.exists(r):
        import subprocess
        n = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-count_packets", "-show_entries", "stream=nb_read_packets", "-of", "csv=p=0", r], capture_output=True, text=True).stdout.strip()
        if n: d = int(n) / 30
    off[p] = t; t += d
def js(path, var):
    s = open(path).read(); i = s.index("window." + var + "=") + len(var) + 8; return json.JSONDecoder().raw_decode(s[i:])[0]
def ts(x):
    ms = int(round(x * 1000)); return f"{ms // 3600000:02d}:{ms // 60000 % 60:02d}:{ms // 1000 % 60:02d},{ms % 1000:03d}"
def write(path, cues):
    with open(path, "w") as f:
        for i, (a, b, txt) in enumerate(cues, 1):
            f.write(f"{i}\n{ts(a)} --> {ts(b)}\n{txt}\n\n")
UR, words = [], []
for p in pages:
    for c in js(f"assets/caps/{p}.js", "CAPS"):
        UR.append((off[p] + c["t0"], off[p] + c["t1"], " ".join(w["d"] for w in c["w"])))
    for w in js(f"assets/words/{p}.js", "WORDS"):
        words.append(dict(w, start=w["start"] + off[p], end=w["end"] + off[p]))
write(out + ".ur.srt", UR)
R = blocks(); EN = {}
for line in open("subs/en.txt"):
    k, tx = line.rstrip("\n").split(" ", 1); EN.setdefault(k, []).append(tx)
RO, ENc = [], []
for k in sorted(R):
    wu = [w for w in words if w["b"] == k]; segs = segments(R[k])
    n = [len(s.split()) for s in segs]; tot = sum(n); acc = 0
    for i, s in enumerate(segs):
        a = wu[min(len(wu) - 1, round(acc / tot * len(wu)))]["start"]; acc += n[i]
        b = wu[max(0, min(len(wu) - 1, round(acc / tot * len(wu)) - 1))]["end"] + 0.15
        RO.append((a, b, "\n".join(textwrap.wrap(s, 44)[:3]))); ENc.append((a, b, "\n".join(textwrap.wrap(EN[k][i], 44)[:3])))
for L in (RO, ENc):
    for i in range(len(L) - 1):
        if L[i][1] > L[i + 1][0] - 0.02: L[i] = (L[i][0], L[i + 1][0] - 0.02, L[i][2])
write(out + ".ur-Latn.srt", RO); write(out + ".en.srt", ENc)
print(len(UR), "Urdu cues,", len(RO), "Roman,", len(ENc), "English; total", ts(t))
