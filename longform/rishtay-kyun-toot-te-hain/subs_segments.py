"""Roman Urdu subtitle segments: each block's locked Roman text, split at sentence ends (a "..." stays inside its sentence).
Imported by make_srt_rk.py; run alone to list the segments (the English translation in subs/en.json follows this order)."""
import re
def blocks(path="script-roman.md"):
    S = open(path).read(); out = {}
    for m in re.finditer(r"^### (T\d\d)[^\n]*\n(.*?)(?=^##|\Z)", S, re.S | re.M):
        t = re.sub(r"\[[^\]]+\]|⟨[^⟩]+⟩", "", m.group(2)); out[m.group(1)] = re.sub(r"\s+", " ", t).strip()
    return out
def segments(t):
    parts = [s for s in re.split(r'(?<=[.?!"])\s+(?=[A-Z"])', t) if s.strip()]
    out = []
    for s in parts:
        if out and out[-1].endswith("..."):
            out[-1] += " " + s
        else:
            out.append(s)
    return out
if __name__ == "__main__":
    B = blocks()
    for k in sorted(B):
        for i, s in enumerate(segments(B[k])):
            print(f"{k}.{i} {s}")
