#!/usr/bin/env python3
"""Count a script's natural-speech habits against the limits for a 60-90 s short.

Usage: python3 tools/script_check.py script.txt [--long MINUTES]

The limits come from the hub's "Natural voice scripts" tab (measured on 6 Dec 2026 from three real
interviews and a podcast). A short gets about half the dose of real talk. With --long, the limits
scale to long-form (per 2 minutes). Prints a check table and exits 1 when something is over.
"""
import re
import sys

SMALL = set("""i a an the and to of that it it's that's we you he she they is was in on so but or my our
your this there be just for with as at what i'm we're they're if then because when""".split())
TAG = re.compile(r"\[([^\]]+)\]")
REACTIONS = {"laughs", "chuckles", "laughs softly", "sighs", "exhales", "gasps", "clears throat", "snorts", "giggles"}
PAUSES = {"short pause", "pause", "long pause"}
HEDGES = r"\b(i think|honestly|maybe|probably|i guess|my gut says|i don't know)\b"
SIGNPOSTS = r"\b(here's the (weird |crazy |strange )?(part|thing)|think about (it|that)|imagine|picture this|the thing is|here's what)\b"
WPM = 160  # the creator's clone read #20 (225 words) in 83.8 s
CLOSING = ("there's one word in this video", "follow for more ai")

# (name, short limit (lo, hi), long-form per 2 min (lo, hi))
LIMITS = {
    "small-word repeats": ((2, 3), (4, 5)),
    "doubled word for emphasis": ((0, 1), (1, 2)),
    "um / uh": ((0, 1), (1, 2)),
    "you know": ((0, 1), (2, 3)),
    "hedges": ((1, 2), (2, 3)),
    "like, (filler)": ((0, 1), (1, 2)),
    "question answered straight away": ((0, 1), (1, 2)),
    "signposts": ((0, 1), (1, 2)),
    "mid-sentence restarts": ((0, 1), (0, 1)),
    "reactions ([laughs], [sighs]...)": ((1, 2), (2, 3)),
    "[long pause]": ((0, 1), (0, 1)),
    "[whispers]": ((0, 1), (0, 1)),
}


def words(text):
    return re.findall(r"[A-Za-z0-9']+", text.lower())


def main():
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    path = sys.argv[1]
    long_min = float(sys.argv[sys.argv.index("--long") + 1]) if "--long" in sys.argv else None
    raw = open(path, encoding="utf-8").read()
    paras = [p for p in re.split(r"\n\s*\n|\n(?=\[)", raw) if p.strip()]
    tags = [t.strip().lower() for t in TAG.findall(raw)]
    spoken = TAG.sub(" ", raw)
    w = words(spoken)
    n = len(w)
    low = spoken.lower()

    reps = [a for a, b in zip(w, w[1:]) if a == b]
    pairs = [w[i] + " " + w[i + 1] for i in range(len(w) - 3)
             if w[i] == w[i + 2] and w[i + 1] == w[i + 3] and w[i] != w[i + 1] and w[i] in SMALL]
    small_reps = [a for a in reps if a in SMALL] + pairs
    doubled = [a for a in reps if a not in SMALL and a not in ("um", "uh")]
    counts = {
        "small-word repeats": len(small_reps),
        "doubled word for emphasis": len(doubled),
        "um / uh": len(re.findall(r"\b(um|uh)\b", low)),
        "you know": len(re.findall(r"\byou know\b", low)),
        "hedges": len(re.findall(HEDGES, low)),
        "like, (filler)": len(re.findall(r",\s*like,", low)),
        "signposts": len(re.findall(SIGNPOSTS, low)),
        "mid-sentence restarts": len(re.findall(r"\w[—-]\s", spoken)),
        "reactions ([laughs], [sighs]...)": sum(1 for t in tags if t in REACTIONS),
        "[long pause]": tags.count("long pause"),
        "[whispers]": sum(1 for t in tags if t.startswith("whisper")),
    }
    sents = [s.strip() for s in re.split(r"(?<=[.?!])\s+", " ".join(spoken.split())) if words(s)]
    counts["question answered straight away"] = sum(
        1 for a, b in zip(sents, sents[1:])
        if a.endswith("?") and not b.endswith("?") and 4 <= len(words(a)) <= 14
        and not re.search(r"(right|you know|okay|honestly)\?$", a.lower()))

    scale = None
    if long_min:
        scale = long_min / 2.0
    over = False
    print(f"{path}: {n} words, about {n / WPM * 60:.0f} s at {WPM} words a minute (the clone read #20 at 161)")
    print(f"{'habit':38} {'count':>5}  limit")
    for name, (short_lim, long_lim) in LIMITS.items():
        lo, hi = short_lim if not scale else (round(long_lim[0] * scale), round(long_lim[1] * scale))
        c = counts[name]
        flag = "OVER" if c > hi else ("low" if c < lo else "")
        over |= c > hi
        print(f"{name:38} {c:>5}  {lo}-{hi} {flag}")

    lens = [len(words(s)) for s in sents]
    share = lambda f: sum(1 for s in sents if f(s)) / max(1, len(sents))
    print(f"\nsentences {len(sents)}: <=5 words {share(lambda s: len(words(s)) <= 5):.0%} (aim ~25%), "
          f"25+ words {sum(1 for x in lens if x >= 25)} (aim 1-2), "
          f"start And/So/But {share(lambda s: words(s)[0] in ('and', 'so', 'but')):.0%} (aim ~33%), "
          f"questions {sum(1 for s in sents if s.endswith('?'))} (aim 2-3)")

    emo = [t for t in tags if t not in REACTIONS and t not in PAUSES]
    print(f"tags: {len(emo)} emotion/delivery (aim about one per paragraph, {len(paras)} paragraphs), "
          f"{sum(1 for t in tags if t in PAUSES)} pauses")
    caps = [(i + 1, re.findall(r"\b[A-Z]{2,}\b", TAG.sub(" ", p))) for i, p in enumerate(paras)]
    caps = [(i, [c for c in cs if c not in ("AI", "OK", "US", "UK", "TV")]) for i, cs in caps]
    for i, cs in caps:
        if len(cs) > 1:
            over = True
            print(f"OVER: paragraph {i} has {len(cs)} CAPS words: {', '.join(cs)}")

    # clean zones: the first sentence and the closing lines carry no stumbles
    def stumbles(text):
        ws = words(TAG.sub(" ", text))
        return [a for a, b in zip(ws, ws[1:]) if a == b] + re.findall(r"\b(um|uh)\b", text.lower())

    if sents and stumbles(sents[0]):
        over = True
        print(f"OVER: the hook stumbles: {sents[0]}")
    close_idx = next((i for i, s in enumerate(sents) if s.lower().startswith(CLOSING)), None)
    if close_idx is not None:
        tail = " ".join(sents[close_idx:])
        if stumbles(tail):
            over = True
            print("OVER: a stumble in the closing lines")
    elif not long_min:
        print("note: no hidden-word line found")
    return 1 if over else 0


if __name__ == "__main__":
    sys.exit(main())
