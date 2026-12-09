"""PICTURES.md: the script with pictures, read back from the built chapter pages (what is actually on screen).

For every shot: its final-video time, the words spoken under it (from the aligned takes), and what is on screen (the
shot, its one text element and any media tag). Usage: python3 -I make_pictures.py (after prep.py).
"""
import glob
import json
import os

from playwright.sync_api import sync_playwright

CHF = "work/chapters_rendered.json" if os.path.exists("work/chapters_rendered.json") else "work/chapters.json"
CH = json.load(open(CHF))
TITLES = ["Cold open · the test", "WHERE PAIN COMES FROM", "CONFIDENT, OR ARROGANT?", "SWORD AND SHEATH", "WHY YOUR SCORE LEAKS",
          "IS IT STILL ALIVE?", "YOUR SCORE, AGAIN"]
NAMES = {"V_CROWD": "B-roll: crowd walking (Glasgow)", "V_RIYADH": "B-roll: Wadi Hanifah, Riyadh", "V_COFFEE": "B-roll: coffee poured into a finjan",
         "V_FAMILY_KIDS": "B-roll: children on a carpet", "V_FAMILY_COOK": "B-roll: women preparing food", "V_FAMILY_ARRIVE": "B-roll: family in the kitchen",
         "V_BENCH": "B-roll: people side by side on a bench", "V_BENCH_FACE": "B-roll: two older women, close", "V_TALK": "B-roll: a man listening",
         "C_0614": "Episode footage: the guest", "C_3333": "Episode footage", "C_23229": "Episode footage: the guest",
         "PR_KD": "Proof card: Kruger & Dunning 1999", "PR_MACBETH": "Proof card: MacBeth & Gumley 2012", "PR_MANN": "Proof card: Mann et al. 2022",
         "PR_HOLT": "Proof card: Holt-Lunstad et al. 2010"}
COUNTED = {(0, "0"): "167,636,575 (counting up)", (5, "0"): "308,849 (counting up)"}
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]


def mmss(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


out = ["# How to Succeed in Relationships · script with pictures", "",
       "9 Dec 2026 · Asad Mehdi · read back from the built pages by `make_pictures.py`: each row is one shot, with the words "
       "spoken under it and what is on screen. Captions (karaoke, lime active word) run under every row; the one text element "
       "per shot is in quotes. Times are final-video times.", ""]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe)
    for c in CH:
        k = c["ch"]; pg = b.new_page(viewport={"width": 1920, "height": 1080})
        pg.goto("file://" + os.path.abspath(f"ch{k:02d}.html"), wait_until="commit"); pg.wait_for_timeout(2500)
        shots = json.loads(pg.get_attribute("body", "data-shots")); txt = json.loads(pg.get_attribute("body", "data-txt"))
        pg.close()
        words = [(w["start"] + c["lead"], w["end"] + c["lead"], w["text"]) for w in json.load(open(f"words/ch{k:02d}.json"))]
        out += [f"## ch{k:02d} · {TITLES[k]} ({mmss(c['start'])}–{mmss(c['start'] + c['dur'])})", "",
                "| Time | Spoken | On screen |", "|---|---|---|"]
        shots.sort(key=lambda s: s["t0"])
        for i, s in enumerate(shots):
            a = s["t0"]; z = shots[i + 1]["t0"] if i + 1 < len(shots) else c["dur"]
            spoken = " ".join(t for (ws, we, t) in words if a - 0.05 <= ws < z - 0.05)
            shown = list(dict.fromkeys(w for (t0, t1, w) in txt if t0 < z - 0.2 and t1 - 0.45 > a + 0.1))
            texts = []
            for w in shown:
                kind, _, val = w.partition(":")
                if kind == "chapter":
                    texts.append(f"chapter card “{val}”")
                elif kind == "tag":
                    texts.append(f"tag {val}")
                elif kind in ("label", "title", "name"):
                    texts.append(f"“{val}”")
                elif kind == "num":
                    texts.append(f"number card “{COUNTED.get((k, val), val)}”")
                elif kind in ("score card", "chart"):
                    texts.append(w)
            name = NAMES.get(s["name"], s["name"]) if s["kind"] != "graphic" else f"Graphic: {s['name']}"
            out.append(f"| {mmss(c['start'] + a)} | {spoken.replace('|', '/') or '(card, voice silent)'} | {name}{' · ' + ', '.join(texts) if texts else ''} |")
        out.append("")
    b.close()
open("PICTURES.md", "w").write("\n".join(out))
print("PICTURES.md", len(out), "lines")
