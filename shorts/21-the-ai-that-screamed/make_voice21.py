"""Short #21: the kept take with one gap opened after "LAUGH." so Emma's real laugh plays alone (1.5 s).

work/voice_clean.wav (the kept take, 48 kHz mono) -> assets/voice_edit.wav; work/words_take.json (align21.py on the take)
-> words.json (every word after the cut moved by the gap). Run align21.py first, then this, then everything else.
Usage: python3 make_voice21.py
"""
import json

import numpy as np
from scipy.io import wavfile

CUT, GAP = 24.92, 1.5            # in the pause between "LAUGH." (ends 24.77) and "So" (25.07)

sr, v = wavfile.read("work/voice_clean.wav")
i = int(CUT * sr)
f = int(0.01 * sr)                                     # 10 ms fades either side of the cut, no clicks
a, b = v[:i].astype(np.float64), v[i:].astype(np.float64)
a[-f:] *= np.linspace(1, 0, f)
b[:f] *= np.linspace(0, 1, f)
out = np.concatenate([a, np.zeros(int(GAP * sr)), b])
wavfile.write("assets/voice_edit.wav", sr, out.astype(v.dtype))

W = json.load(open("work/words_take.json"))
for x in W:
    if x["start"] >= CUT:
        x["start"] = round(x["start"] + GAP, 3)
        x["end"] = round(x["end"] + GAP, 3)
json.dump(W, open("words.json", "w"), indent=1)
print("voice", round(len(out) / sr, 2), "s; last word ends", W[-1]["end"])
