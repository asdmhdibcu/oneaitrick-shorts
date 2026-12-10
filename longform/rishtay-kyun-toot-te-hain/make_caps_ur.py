"""Urdu karaoke captions from word timings (page time).

The voice says numbers the way Asad wrote them ("ٹونٹی ٹونٹی ون یعنی دو ہزار اکیس", "سولہ ہزار"); the captions show the
figure once, in digits, spanning the whole spoken phrase (Asad's caption plan: digits, English words in Urdu script).
Chunks: one line, at most 5 words or 24 letters, broken at Urdu punctuation (۔ ، ؟ …), at a pause over 0.45 s and at every
cadence pause; a lone short word joins its neighbour. EMPH words get the lime box.
Usage (module): caps(words, emph=set()) -> [{t0, t1, w: [{d, s, e, emph}]}]
"""
import re
import unicodedata

PUNCT = "۔،؟!?,.…"


def norm(s):
    s = unicodedata.normalize("NFC", s)
    s = "".join(ch for ch in s if not unicodedata.category(ch).startswith("M"))
    return "".join(ch for ch in s if unicodedata.category(ch)[0] in "LN").lower()


# spoken number phrase (normalised words) -> digits shown. Longest phrases first.
NUMS = [
    ("ٹونٹی ٹونٹی ون یعنی دو ہزار اکیس", "2021"), ("دو ہزار اکیس", "2021"), ("دو ہزار بائیس", "2022"), ("دو ہزار تئیس", "2023"),
    ("دو ہزار چوبیس", "2024"), ("دو ہزار پچیس", "2025"), ("گیارہ ہزار", "11,000"), ("سولہ ہزار", "16,000"), ("پچاسی ہزار", "85,000"),
    ("اکانوے ہزار", "91,000"), ("ایک لاکھ", "100,000"), ("ایک سو چوبیس", "124"), ("چار سو چھیاسی", "486"), ("تین سو", "300"),
    ("ففٹی فائیو", "55"), ("نائنٹی ڈیز", "90 days"), ("چوبیس گھنٹے", "24 گھنٹے"), ("پانچ سے سات", "5 سے 7"), ("پولیس پندرہ", "پولیس 15"), ("ایک صفر نو نو", "1099"), ("ون زیرو نائن نائن", "1099"),
]
NUMS = sorted([([norm(x) for x in p.split()], d) for p, d in NUMS], key=lambda x: -len(x[0]))


def merge_numbers(words):
    out, i = [], 0
    while i < len(words):
        hit = None
        for parts, disp in NUMS:
            n = len(parts)
            if [norm(w["text"]) for w in words[i:i + n]] == parts:
                hit = (n, disp)
                break
        if hit:
            n, disp = hit
            last = words[i + n - 1]["text"]
            tail = "".join(ch for ch in last if ch in PUNCT)
            out.append({"d": disp + ("،" if "،" in tail else ""), "s": words[i]["start"], "e": last and words[i + n - 1]["end"], "punct": bool(tail), "lat": True, "brk": words[i + n - 1].get("brk")})
            i += n
        else:
            w = words[i]
            t = w["text"].replace("...", "…")
            out.append({"d": t.rstrip("…").strip() or t, "s": w["start"], "e": w["end"], "punct": any(ch in PUNCT for ch in w["text"][-3:]), "brk": w.get("brk")})
            i += 1
    return out


def caps(words, emph=()):
    toks = merge_numbers(words)
    emph = {norm(e) for e in emph}
    chunks, cur = [], []

    def flush():
        if cur:
            chunks.append(list(cur))
            cur.clear()
    for k, t in enumerate(toks):
        cur.append(t)
        nxt = toks[k + 1] if k + 1 < len(toks) else None
        letters = sum(len(norm(x["d"])) for x in cur)
        gap = (nxt["s"] - t["e"]) if nxt else 9
        if t["punct"] or t.get("brk") or gap > 0.45 or len(cur) >= 5 or letters >= 24:
            flush()
    flush()
    # a lone short word joins its neighbour (unless a cadence pause sits between them)
    merged = []
    for ch in chunks:
        if merged and len(ch) == 1 and len(norm(ch[0]["d"])) <= 4 and not merged[-1][-1].get("brk") and len(merged[-1]) < 6 and ch[0]["s"] - merged[-1][-1]["e"] < 0.45:
            merged[-1].extend(ch)
        else:
            merged.append(ch)
    out = []
    for ch in merged:
        out.append({"t0": round(ch[0]["s"], 3), "t1": round(ch[-1]["e"] + 0.18, 3),
                    "w": [{"d": x["d"].rstrip("۔").rstrip("،") if not x.get("lat") else x["d"].rstrip("،"), "s": round(x["s"], 3), "e": round(x["e"], 3),
                           "emph": norm(x["d"]) in emph, **({"lat": True} if x.get("lat") else {})} for x in ch]})
    # never overlap the next chunk
    for a, b in zip(out, out[1:]):
        a["t1"] = min(a["t1"], b["t0"] - 0.02)
    return out
