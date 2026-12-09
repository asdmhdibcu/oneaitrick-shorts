"""How to Succeed in Relationships: material list and material-coverage table (MATERIAL.md) from the built chapter pages.

Every real asset on screen is logged by the engine into <body data-muse> ({id, t0, t1}); every shot into data-shots.
This reads both from each page, maps chapter time to final-video time (work/chapters_rendered.json once the chapters
are rendered, else work/chapters.json) and lists every supplied asset as used (timestamps + seconds on screen) or
unused with a reason, then every code-drawn graphic shot.
Usage: python3 -I make_coverage.py
"""
import glob
import json
import os

from playwright.sync_api import sync_playwright

CHF = "work/chapters_rendered.json" if os.path.exists("work/chapters_rendered.json") else "work/chapters.json"
CH = json.load(open(CHF))
TITLES = ["Cold open · the test", "Where pain comes from", "Confident, or arrogant?", "Sword and sheath", "Why your score leaks",
          "Is it still alive?", "Your score, again"]

# every supplied asset: id -> (type, file in Asad's packs, what it is, credit)
PACK = {
    "V_CROWD": ("VIDEO", "broll1/city-crowds-walking.mp4", "Pedestrians, Buchanan Street, Glasgow (not Saudi Arabia)", "Colin, CC BY-SA 4.0"),
    "V_RIYADH": ("VIDEO", "broll1/riyadh-wadi-hanifah.mp4", "Wadi Hanifah, Riyadh", "Abdulkwi, CC BY 3.0"),
    "V_JEDDAH": ("VIDEO", "broll1/jeddah-fountain-portrait.mp4", "Jeddah fountain at night (portrait)", "Mr X, CC BY 3.0"),
    "V_COFFEE": ("VIDEO", "broll1/arabic-coffee-pour.mp4", "Arabic coffee poured into a finjan", "Sarah Canbel, CC BY-SA 4.0"),
    "V_FAMILY_KIDS": ("VIDEO", "broll2/family-meal-together.mp4 (2.0–7.9 s)", "Children playing on a carpet", "Oxlaey, CC BY-SA 3.0"),
    "V_FAMILY_COOK": ("VIDEO", "broll2/family-meal-together.mp4 (14.0–19.9 s)", "Women preparing food together", "Oxlaey, CC BY-SA 3.0"),
    "V_FAMILY_ARRIVE": ("VIDEO", "broll2/family-meal-together.mp4 (33.6–37.6 s)", "Family in the kitchen", "Oxlaey, CC BY-SA 3.0"),
    "V_BENCH": ("VIDEO", "broll2/alone-among-people.mp4 (6.0–11.4 s)", "People side by side on a bench", "NOWNESS, CC BY 3.0"),
    "V_BENCH_FACE": ("VIDEO", "broll2/alone-among-people.mp4 (12.0–16.8 s)", "Two older women on a bench, close", "NOWNESS, CC BY 3.0"),
    "V_TALK": ("VIDEO", "broll2/people-in-conversation.mp4", "A man listening in a conversation, Kythnos", "AthanasiadisDim, CC BY-SA 4.0"),
    "C_0614": ("VIDEO", "stage2/episode-clips/clip-0614-suffering.mp4", "The guest, episode 6:10–6:35 (muted)", "Fnjan · Thmanyah"),
    "C_3333": ("VIDEO", "stage2/episode-clips/clip-3333.mp4", "Guest and host, episode 33:30–35:00 (muted)", "Fnjan · Thmanyah"),
    "C_23229": ("VIDEO", "stage2/episode-clips/clip-23229.mp4", "The guest, episode 2:32:20–2:32:50 (muted)", "Fnjan · Thmanyah"),
    "S_GUEST": ("STILL", "images/episode-cover-guest-yasser.jpg", "Official episode cover, the guest", "Thmanyah"),
    "S_HOST": ("STILL", "images/host-abdulrahman-abumalih.jpg", "The host's portrait", "Thmanyah"),
    "S_SHOW": ("STILL", "images/fnjan-show-cover.jpg", "Fnjan show cover", "Thmanyah"),
    "S_THUMB": ("STILL", "images/episode-thumbnail-youtube.jpg", "The episode's YouTube thumbnail", "Thmanyah"),
    "PR_YOUTUBE": ("STILL", "stage2/captures/youtube-episode-page.pdf", "The episode page's view count, 9 Dec 2026", "YouTube"),
    "PR_GUINNESS": ("STILL", "stage2/captures/guinness-record.pdf", "Guinness record wording", "Guinness World Records"),
    "PR_KD": ("STILL", "stage2/kruger-dunning-1999.pdf, abstract", "Kruger & Dunning 1999, the 12th / 62nd sentence", "J Pers Soc Psychol"),
    "PR_KDFIG": ("STILL", "stage2/kruger-dunning-1999.pdf, Figure 2", "Kruger & Dunning 1999, Figure 2", "J Pers Soc Psychol"),
    "PR_MACBETH": ("STILL", "stage2/captures/macbeth-gumley-2012.pdf", "MacBeth & Gumley 2012, the r = −0.54 sentence", "Clin Psychol Rev"),
    "PR_MANN": ("STILL", "stage2/captures/mann-2022.pdf", "Mann et al. 2022, the OR 2.33 sentence", "Soc Psychiatry Psychiatr Epidemiol"),
    "PR_HOLT": ("STILL", "stage2/captures/holt-lunstad-2010.pdf", "Holt-Lunstad, Smith & Layton 2010, the OR 1.50 sentence", "PLOS Medicine"),
}
UNUSED = {
    "V_JEDDAH": "a portrait night shot: padded to 16:9 it is a thin bright strip on a black frame (checked on the rendered frames); "
                "the trial's no-near-empty-frame rule wins. Replaced by V_CROWD (ch01) and V_TALK (ch04)",
    "S_THUMB": "its Arabic headline is not the episode's title and would need a translation on screen; the episode cover (S_GUEST) shows the same photo",
    "PR_GUINNESS": "the record stays one card, once (trial rule): the card names Guinness World Records and shows the YouTube count strip; the full wording is in the description",
    "PR_KDFIG": "the chart is redrawn from it (actual vs guessed by quartile), with the source on the chart; the scanned figure is too small to read at 1080p",
}
exe = glob.glob("/opt/pw-browsers/chromium_headless_shell-*/chrome-headless-shell-linux64/chrome-headless-shell")[0]
use, graphics = {}, []
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=exe)
    for c in CH:
        k = c["ch"]; pg = b.new_page(viewport={"width": 1920, "height": 1080})
        pg.goto("file://" + os.path.abspath(f"ch{k:02d}.html"), wait_until="commit"); pg.wait_for_timeout(2500)
        for e in json.loads(pg.get_attribute("body", "data-muse")):
            a, z = c["start"] + e["t0"], c["start"] + min(e["t1"], c["dur"])
            use.setdefault(e["id"], []).append((k, a, z))
        for s in json.loads(pg.get_attribute("body", "data-shots")):
            if s["kind"] in ("graphic", "proof"):
                graphics.append((k, c["start"] + s["t0"], c["start"] + min(s["t1"], c["dur"]), s["name"], s["kind"]))
        pg.close()
    b.close()


def mmss(t):
    return f"{int(t // 60)}:{t % 60:04.1f}"


rows = {"VIDEO": [], "STILL": []}
tot_used = 0
for aid, (typ, src, what, credit) in PACK.items():
    if aid in use:
        tot_used += 1
        sp = sorted(use[aid], key=lambda x: x[1])
        secs = sum(z - a for _, a, z in sp)
        when = "; ".join(f"ch{k:02d} {mmss(a)}–{mmss(z)}" for k, a, z in sp)
        rows[typ].append(f"| `{aid}` | {src} | {what} | {credit} | {when} | {secs:.1f} s ({len(sp)}×) |")
    else:
        rows[typ].append(f"| `{aid}` | {src} | {what} | {credit} | unused | {UNUSED.get(aid, 'NOT PLACED')} |")
gr = [f"| ch{k:02d} | {mmss(a)}–{mmss(z)} | {z - a:.1f} s | {name}{' (proof card)' if kind == 'proof' else ''} |" for k, a, z, name, kind in graphics]
vid_secs = sum(z - a for aid in use if aid[:2] in ("V_", "C_") for _, a, z in use[aid])
total = CH[-1]["start"] + CH[-1]["dur"]
per_ch = []
for c in CH:
    v = sum(z - a for aid in use if aid[:2] in ("V_", "C_") for k, a, z in use[aid] if k == c["ch"])
    per_ch.append(f"| ch{c['ch']:02d} {TITLES[c['ch']]} | {mmss(c['start'])} | {c['dur']:.1f} s | {v:.1f} s |")
out = f"""# How to Succeed in Relationships · material list and coverage

9 Dec 2026 · Asad Mehdi · generated by `make_coverage.py` from the built chapter pages (the engine logs every on-screen use).

**{len(PACK)} supplied assets: {tot_used} used on screen, {len(PACK) - tot_used} unused with a reason.** Times are final-video
times (m:ss.s), from `{CHF}`. Real video is on screen for {vid_secs:.0f} s of {total:.0f} s ({100 * vid_secs / total:.0f}%), in every chapter.

Rules kept on screen: every B-roll shot carries an ILLUSTRATIVE tag; episode footage carries its timestamp (FNJAN · m:ss)
and plays muted under the narration; the Glasgow crowd is never captioned as Saudi Arabia; no generated media anywhere.

## Real video per chapter

| Chapter | Starts | Length | Real video on screen |
|---|---|---|---|
""" + "\n".join(per_ch) + """

## VIDEO (B-roll and episode clips)

| ID | Pack file | What | Credit | Used at (chapter, final time) | On screen |
|---|---|---|---|---|---|
""" + "\n".join(rows["VIDEO"]) + """

## STILL (photos and evidence pages)

| ID | Pack file | What | Credit | Used at (chapter, final time) | On screen |
|---|---|---|---|---|---|
""" + "\n".join(rows["STILL"]) + """

## GRAPHIC (drawn in code, `shared/gfx.js` and `shared/hr.js`)

Abstract shapes only (no emoji, no Fluent art, no cartoon stand-ins). Each shot carries at most one text element besides
the captions. Proof cards show one real sentence from the paper with the key words highlighted.

| Chapter | Final time | On screen | Shot |
|---|---|---|---|
""" + "\n".join(gr) + "\n"
open("MATERIAL.md", "w").write(out)
print(f"MATERIAL.md: {tot_used}/{len(PACK)} used, {len(graphics)} graphic shots, real video {vid_secs:.0f}/{total:.0f} s")
