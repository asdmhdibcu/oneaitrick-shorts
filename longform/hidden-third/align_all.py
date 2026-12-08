"""Force-align each chapter's voice take to its script (pocketsphinx) and write words per chapter.

Usage: python3 align_all.py
Reads script/chNN.txt and assets/audio/chNN.16k.wav, writes words/chNN.json
(one entry per display word: text, start, end in seconds) and prints a sanity report.
"""
import json
import os
import re
import wave

from pocketsphinx import Decoder

# Spoken forms for words the dictionary lacks (timing only; the display word is kept).
SPOKEN = {
    "1990s": "nineteen nineties", "1999": "nineteen ninety nine", "2001": "two thousand one",
    "2025": "twenty twenty five", "ak-47": "a k forty seven", "cjng": "c j n g", "ftc": "f t c",
    "imf": "i m f", "un's": "u n's", "adderall": "adder all", "clooneys": "clooney s",
    "fentanyl": "fenton ill", "hazmat": "has mat", "hitmen": "hit men", "mariana's": "mariana",
    "opioid": "opie oid", "oxycontin": "oxy content", "sextortion": "sex torsion",
    "shamani": "sha mani", "shamani's": "sha mani's", "sinaloa": "sin a lower", "tacs": "tax",
    "trafficked": "trafficking",
}


EMPHASIS = {"IS", "SAFE", "A", "I"}  # capitals used for stress, not acronyms


def tokens_for(word, d):
    core = re.sub(r"[^A-Za-z]", "", word.split("'")[0])
    if core.isupper() and len(core) >= 2 and core not in EMPHASIS and word.lower() not in SPOKEN:
        tail = ["'s"] if word.endswith("'s") else []
        return [c for c in core.lower()] if not tail else [c for c in core.lower()[:-1]] + [core.lower()[-1] + "'s"]
    w = re.sub(r"[^a-z0-9' \-]", "", word.lower()).strip("'")
    if not w:
        return []
    if w in SPOKEN:
        w = SPOKEN[w]
    out = []
    for t in w.replace("-", " ").split():
        if d.lookup_word(t):
            out.append(t)
        elif t in SPOKEN:
            out.extend(SPOKEN[t].split())
        else:
            # last resort: spell it out
            out.extend(list(t))
    return [t for t in out if d.lookup_word(t)]


LAUGH = {"ch04", "ch07"}  # takes where the voice laughs out loud; "(ha)" lets the aligner absorb it
SPOKEN["ha"] = "ha"

os.makedirs("words", exist_ok=True)
for ch in [f"ch{i:02d}" for i in range(10)]:
    raw = open(f"script/{ch}.txt").read()
    if ch in LAUGH:
        raw = re.sub(r"\[(laughs|chuckles)\]", " (ha) ", raw)
    raw = re.sub(r"\[[^\]]+\]", " ", raw)
    disp = raw.split()
    d = Decoder(samprate=16000, bestpath=False)
    toks = [tokens_for(w, d) for w in disp]
    text = " ".join(t for ts in toks for t in ts)
    with wave.open(f"assets/audio/{ch}.16k.wav", "rb") as wf:
        audio = wf.readframes(wf.getnframes())
        dur = wf.getnframes() / 16000
    d.set_align_text(text)
    d.start_utt(); d.process_raw(audio, full_utt=True); d.end_utt()
    try:
        d.set_alignment()
        d.start_utt(); d.process_raw(audio, full_utt=True); d.end_utt()
        segs = [s for s in d.get_alignment() if s.name not in ("<s>", "</s>", "<sil>") and not s.name.startswith("+")]
    except RuntimeError as e:
        print(ch, "ALIGN FAILED:", e)
        continue
    out, k = [], 0
    for w, ts in zip(disp, toks):
        if w == "(ha)":
            k += len(ts)
            continue
        if not ts:
            continue
        sg = segs[k:k + len(ts)]
        k += len(ts)
        if not sg:
            break
        out.append({"text": w, "start": round(sg[0].start / 100, 3), "end": round((sg[-1].start + sg[-1].duration) / 100, 3)})
    json.dump(out, open(f"words/{ch}.json", "w"), indent=0)
    # sanity: gaps longer than 2.5 s inside speech hint at an extra or missing phrase
    gaps = [(round(a["end"], 2), round(b["start"] - a["end"], 2), a["text"], b["text"]) for a, b in zip(out, out[1:]) if b["start"] - a["end"] > 1.6]
    tiny = sum(1 for w in out if w["end"] - w["start"] < 0.05)
    print(f"{ch}: {len(out)}/{len(disp)} words, tokens {k}/{len(segs)}, audio {dur:.1f}s, speech {out[0]['start']:.2f}-{out[-1]['end']:.2f}, tiny {tiny}, long gaps {gaps}")
