"""Paragraph-by-paragraph alignment for chapters the whole-chapter pass can't align.

Usage: python3 align_split.py ch04 ch06
Splits the script at blank lines, snaps each paragraph boundary to the nearest pause in the
take (ffmpeg silencedetect), aligns each paragraph to its slice, and writes words/chNN.json.
"""
import json
import re
import subprocess
import sys
import wave

from pocketsphinx import Decoder

# re-use the spoken-form table and tokenizer from align_all.py without running its main loop
SRC = open("align_all.py").read()
ns = {}
exec(SRC.split('LAUGH = {')[0], ns)
tokens_for = ns["tokens_for"]
SPOKEN = ns["SPOKEN"]
SPOKEN["ha"] = "ha"


def silences(path):
    out = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "silencedetect=noise=-38dB:d=0.28", "-f", "null", "-"],
                         capture_output=True, text=True).stderr
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", out)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", out)]
    return [((s + e) / 2, e - s) for s, e in zip(starts, ends)]


def align(audio_bytes, words, offset):
    d = Decoder(samprate=16000, bestpath=False)
    toks = [tokens_for(w, d) for w in words]
    text = " ".join(t for ts in toks for t in ts)
    d.set_align_text(text)
    d.start_utt(); d.process_raw(audio_bytes, full_utt=True); d.end_utt()
    d.set_alignment()
    d.start_utt(); d.process_raw(audio_bytes, full_utt=True); d.end_utt()
    segs = [s for s in d.get_alignment() if s.name not in ("<s>", "</s>", "<sil>") and not s.name.startswith("+")]
    out, k = [], 0
    for w, ts in zip(words, toks):
        if not ts:
            continue
        sg = segs[k:k + len(ts)]
        k += len(ts)
        if w == "(ha)" or not sg:
            continue
        out.append({"text": w, "start": round(offset + sg[0].start / 100, 3), "end": round(offset + (sg[-1].start + sg[-1].duration) / 100, 3)})
    return out


for ch in sys.argv[1:]:
    raw = open(f"script/{ch}.txt").read()
    raw = re.sub(r"\[(laughs|chuckles)\]", " (ha) ", raw)
    paras = [re.sub(r"\[[^\]]+\]", " ", p).split() for p in raw.strip().split("\n\n")]
    wav = f"assets/audio/{ch}.16k.wav"
    with wave.open(wav, "rb") as wf:
        audio = wf.readframes(wf.getnframes())
        dur = wf.getnframes() / 16000
    sil = sorted(s[0] for s in silences(wav) if s[1] >= 0.2)
    total = sum(len(p) for p in paras)
    words, start, acc = [], 0.0, 0
    for i, p in enumerate(paras):
        acc += len(p)
        last = i == len(paras) - 1
        guess = dur if last else dur * acc / total
        cands = [dur] if last else sorted((c for c in sil if start + 1 < c < dur - 0.5 and abs(c - guess) < 12), key=lambda c: abs(c - guess))
        status = None
        for end in cands:
            try:
                got = align(audio[int(start * 16000) * 2:int(end * 16000) * 2], p, start)
            except RuntimeError:
                continue
            # the paragraph's last word must finish close to the cut, or the slice holds the next sentence too
            if not last and end - got[-1]["end"] > 0.9:
                continue
            words += got
            status = f"ok, cut {end:.2f}"
            break
        if status is None:
            end = guess
            n = len([w for w in p if w != "(ha)"])
            step = (end - start) / max(n, 1)
            words += [{"text": w, "start": round(start + j * step, 3), "end": round(start + (j + 1) * step, 3), "approx": True}
                      for j, w in enumerate([w for w in p if w != "(ha)"])]
            status = "APPROX"
        print(f"{ch} para {i}: {start:6.2f}-{end:6.2f}s {len(p)} words {status}")
        start = end
    json.dump(words, open(f"words/{ch}.json", "w"), indent=0)
    print(ch, len(words), "words written")
