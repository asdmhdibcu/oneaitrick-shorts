# How to Succeed in Relationships · build notes

9 Dec 2026 · Asad Mehdi · long-form #2, the trial video. 16:9, 1920×1080, 30 fps, 10:53. Seven chapters, each its own
HyperFrames page, rendered silent and joined with hard cuts (every transition happens inside a chapter), then the
soundtrack is muxed on top.

**Status: draft built for Asad's check. Nothing posts without his approval.**

## Voice

Asad's seven takes (`ch00`–`ch06`, the Instant clone, Eleven v4; flow `UTzvxOIvG7uUBmouqRA9`, generations in `BRIEF.md`)
are used exactly as supplied: no regeneration, no edits inside a take. The takes run 160–185 wpm (not 138), so, as Asad
asked, the breath room is added only at the joins: 0.8 s after each take, then 3.2 s of silence under the next chapter
card (0.6 s before the cold open, 4.2 s after the last line). Chapter lengths are whole frames, so the voice stays in
sync after the concat. Words aligned with pocketsphinx (`align_all.py`), every word matched.

## Trial rules, as built

| # | Trial rule | How it is built | Where |
|---|---|---|---|
| 1 | Participant hook: 3-question test, scored /10, in the first 60 s | "Three questions" at 0:19.6, one B-roll shot per question, the "_ / 10" score card at 0:40.5; paid off in ch06 (the same three rings, the before → after score) | ch00, ch06 |
| 2 | Delayed label | the framework is named only at 0:52 ("THE FOUR PILLARS"), after the test; the map builds unlabelled first, then one label per pillar on its name | ch00 0:52, ch01 1:31 |
| 3 | Chapter cards every 90 s–3 min, mini-hook, same beat order | six cards (0:56, 2:40, 4:53, 6:12, 7:30, 9:43), each a question or a hook; each chapter runs scene → his claim → evidence → caveat → link to the next. **Flag:** at the takes' pace ch03 runs 79 s and ch04 78 s, under the 90 s floor (see "Open points") | every chapter |
| 4 | Motion, not emojis; real playing video in every chapter (4 s+); stills only for evidence | abstract shapes drawn in code, no emoji or Fluent art; real video in every chapter (13.8–45.8 s each, 194 s in all, `MATERIAL.md`); stills only for proof pages and the people quoted (episode cover, host portrait, show cover) | all |
| 5 | Captions plus ONE other text element | checked on every page by `qa.py` (text events sampled every 0.1 s): 0 overlaps. B-roll carries only its tag; labels and cards sit on graphic shots | all |
| 6 | Shots 4 s+, a new visual every 4–7 s, evidence readable 3 s after it builds | every shot is 4.0 s or more (`qa.py`, visible time after the cards); every proof and number card stays 3 s+ after its highlight or count. Longer graphic shots change inside every 2–4 s (a node, a label, a line, a callout): the map recap 23 s, the map build 20 s, the quartile chart 18 s, the balloon 15 s | all |
| 7 | Voice flow | takes untouched (above); the score turns 0.6 s after each new expression tag and crossfades over 2.5 s, with no hit on mood changes; the background grade crossfades with the same tags; a new key per chapter, the close back in the cold open's key | `make_soundtrack.py`, `score.py` |
| 8 | Evidence standard | link language on screen ("A LINK, NOT A CAUSE", "ASSOCIATION, NOT CAUSE", "OBSERVATIONAL, NOT PROOF"); "+50% HIGHER ODDS OF SURVIVAL"; the Dunning-Kruger beat shows empty axes and "NOT IN THE PAPER", then the paper's own sentence and the real quartile pattern redrawn from Figure 2 (never the folk curve); his faith shown on his pillar with "HIS FAITH · NOT TESTED HERE", no verdict | ch01, ch02, ch05 |
| 9 | Close the loop | the same three questions, the before → after score, "COMMENT “SCORE”", the credit, and the first frame again (the same crowd, wider and warmer) on the last line | ch06 |

## Clips must play: the renderer fix (9 Dec)

The first full render failed the brief: every B-roll shot and episode clip was close to frozen. HyperFrames 0.8.162
only extracts video frames for `<video>` tags it finds in the page's HTML; the clips here were made at run time by
`hr.js`, so the renderer screenshotted the live elements, which never advanced (a frozen frame under the zoom; the host
shot even showed the guest, from the wrong part of the clip). Snapshots looked right because they seek the live element.
Fix, in two steps: `make_cuts.py` cuts each window that starts past 0 s into its own file (`assets/m/cut/`), and
`make_static_media.py` writes every chapter's video tags into its page (`assets/vids/chNN.html`, injected by `prep.py`);
`hr.js` adopts each tag by id and moves it into its shot. `verify_motion.py` then measures frame-to-frame change inside
every clip window of the rendered chapters against the same span of the source file (results under "Checks"). A 6.6 s
test render confirmed the fix before the full render: the clips' motion matched their sources (the old render ran at
about a third of it), and the host shot showed the host.

## Where the trial and the permanent files differ (not edited; flagged)

- MOTION.md "The picture follows the voice" (a hit on each new tag) and the hub's long-form rule say the same: the trial's
  crossfades win here (rule 7), as agreed.
- CLAUDE.md long-form: about 150 wpm and 11–13 minutes. The takes give 10:53 (Asad's call: keep the takes).
- CLAUDE.md long-form: close on the credit and a subscribe call to action. SCORE is the only call to action (Asad's call).
- CLAUDE.md long-form: "a new visual or angle every 2–4 s". The trial's 4 s+ holds and 4–7 s rhythm win here.
- Project instructions name the Professional clone; the Instant clone was used (Asad's call: the Professional clone is not fine-tuned).
- Name the show, host and guest in the first minute: show and host at 0:10, the guest at 0:59.6 (just inside).

## On-screen choices worth knowing

- Names on screen use the episode's spellings, Fnjan and Yasser Alhozaiemy; the script's Finjan / Al-Huzaimi are for
  pronunciation only (captions and SRTs use the on-screen spellings).
- Episode clips play muted under the narration with their episode timestamp (FNJAN · 6:14, 6:29, 33:33, 2:32:29), 4–5 s
  each. The tag sits below the show's own logo in the footage. The host appears on his only on-camera stretch in the
  supplied clips (34:37–34:41), with a name card; his claim is then shown on his portrait with "HIS CLAIM · FNJAN 0:48".
- The record is one dated card, once (ch00): the count rolls to 167,636,575 views (the episode page, 9 Dec 2026), with
  "MOST-VIEWED PODCAST EPISODE ON YOUTUBE · GUINNESS WORLD RECORDS" and the YouTube count strip.
- The quartile chart is redrawn from Kruger & Dunning 1999, Figure 2: the ends from the paper's text (12th/62nd,
  86th/68th), the middle quarters measured from the figure's pixels (actual ≈ 33, 56; guessed ≈ 64, 53). The chart says
  "REDRAWN FROM FIGURE 2".
- The Jeddah fountain clip is unused (a portrait night shot that is a thin strip on a black frame at 16:9); see `MATERIAL.md`.

## Files

| File | What |
|---|---|
| `script/chNN.txt`, `script.txt` | the voiced script, one file per chapter (v2, as in Asad's takes) |
| `assets/audio/chNN.*` | Asad's takes (not in git) |
| `align_all.py` | pocketsphinx word alignment → `words/chNN.json` |
| `make_media.py`, `make_proofs.py` | the packs' B-roll, clips and stills → `assets/m/`, `assets/media.js`; one sentence from each PDF → `assets/m/PR_*.png`, `assets/proofs.js` |
| `shared/hr.js`, `shared/gfx.js`, `shared/hr.css`, `shared/_tpl.html` | the engine (shots, the one text element, chapter cards, proof and number cards, the anchor map, karaoke captions, mood grade) and the graphics |
| `scenes/chNN.js` | one scene file per chapter; every visual is keyed to a spoken word with `W()` / `P()` |
| `prep.py` | chapter timing (`work/chapters.json`), words, moods and captions → `chNN.html` (with the static video tags) |
| `make_cuts.py`, `make_static_media.py` | trimmed copies of clip windows (`assets/m/cut/`, `assets/cuts.js`); every page's video tags → `assets/vids/` |
| `verify_motion.py` | checks every clip moves in the rendered chapters, against its source |
| `finish.sh` | after the render: soundtrack, concat + mux, levels, delivery copies, SRTs, `MATERIAL.md`, `PICTURES.md` |
| `qa.py` | the trial checks on every page: shot length, one text element, evidence readable, console errors |
| `snap.py`, `snapch.sh`, `snapcuts.sh`, `sheet.py`, `framegrid.py` | contact sheets (page and HyperFrames), ±0.1 s around every cut, frame grids from a rendered file |
| `make_coverage.py`, `make_pictures.py` | `MATERIAL.md` and `PICTURES.md`, read back from the built pages |
| `render_all.sh` | silent render of every chapter → `renders/chNN.mp4` |
| `dump_sfx.py`, `score.py`, `make_soundtrack.py`, `measure_levels.py` | sound cues, the score, the mix, the level check |
| `make_srt.py`, `make_srt_tr.py`, `subs/*.json` | English SRT and sentence units; the es, pt, hi, id translations (one per sentence) and their SRTs |
| `thumb.html` | three thumbnail options (`#a`, `#b`, `#c`), 1280×720 |

## Rebuild

```bash
cd longform/how-to-succeed-in-relationships
python3 -I prep.py && python3 -I make_cuts.py && python3 -I make_static_media.py && python3 -I prep.py
                                            # pages, clip cuts, the static video tags
python3 qa.py                               # the trial checks
./snapch.sh 02 3.0 && ./snapcuts.sh         # HyperFrames contact sheets; ±0.1 s around every cut
python3 -I make_coverage.py && python3 -I make_pictures.py
./render_all.sh                             # or ./render_all.sh 03 05 (keep the session active: about 100 min)
python3 -I verify_motion.py                 # every clip moves in the render
./finish.sh                                 # soundtrack, master, delivery copies, levels, SRTs, MATERIAL.md, PICTURES.md
```

`render_all.sh` needs `HYPERFRAMES_BROWSER_PATH` pointed at the installed chrome-headless-shell (set in the script).

## Sound

Score: original and synthesised (`score.py`), 72 BPM, one section per expression tag (23 sections), each turning 0.6 s
after the voice and crossfading over 2.5 s; a new key per chapter; silent in the `[pause]` before "it isn't in the
original study" (the one silence before the biggest reveal); a sub-bass hit under frame one; the end chord from the last
line. SFX: the cues the scenes record (CC0 library swipes, pops, pins, ticks, risers, impacts, a crack and drops, plus
synthesised swells and the sub), one on every visual hit. Levels measured on the stems as mixed (`measure_levels.py`,
music gain 0.55, SFX 0.40): the score sits 18.2 dB under speech and lifts 4.5 dB in the pauses; SFX sit 13.7 dB under
the voice at their hits.

## Checks

The finished file (`work/how-to-succeed-in-relationships-1080p.mp4`, from the 790 MB master):

- 1920×1080, 30 fps, 19,590 frames, 653.0 s (10:53); integrated loudness −14.0 LUFS, true peak −2.2 dBTP (both
  measured on the file with ffmpeg `ebur128`).
- Every clip plays: `verify_motion.py` on the seven rendered chapters, 37 clip windows (every B-roll shot and all
  episode footage), all moving. Frame-to-frame change in the render is 0.7–1.6× the source's over the same span (the slow
  push-ins add a little to the near-still talking heads) and tracks it in time (correlation 0.45–1.00; the lowest are the two near-still bench shots). The broken first render had
  about a third of the source's motion and no correlation. Results: `work/motion.json`.
- Sync: the voice starts where the build expects in every chapter (5–15 dB rise at each chapter's first word, measured
  on the file); captions and SRTs come from the same word timings.
- Frame grids pulled from every rendered chapter and from the finished file (every 11 s) were checked by eye: the host
  shot shows the host, the clips show the right moments, captions read Fnjan and Alhozaiemy.

- Every page builds with no console error. `npx hyperframes check` on each chapter (as a single-page project):
  runtime 0 errors, layout 0 issues, contrast all pass; the only warnings are the page-structure notes (one page per
  chapter by design). It found one real bug, fixed: one-word caption chunks under 0.4 s could stay on screen; they now
  join the next chunk.
- `qa.py` on all seven pages: no shot under 4 s, no second text element, every proof readable 3 s+.
- Contact sheets of every chapter (page snapshots, then HyperFrames snapshots for the real video frames) and ±0.1 s
  around all 174 cuts. Fixed from them: SVG groups that jumped to the corner when animated (the rings, the sword, the
  balloon, the replace graphic), emphasis words drawn at 120 % before their time (captions ran together), the Dunning-Kruger
  callouts that sat on the lines (now in one slot above the plot, the named dot pulses), the anchor labels that covered their
  own nodes, the episode-clip tag over the show's logo, and the Jeddah clip (dropped).

## Open points for Asad

1. **Card spacing (trial rule 3).** At the takes' pace ch03 (Sword and sheath) runs 79 s and ch04 (Why your score leaks)
   78 s, under the 90 s floor. If you want the rule kept exactly, the ch04 card can go (ch03 and ch04 then run as one
   157 s chapter; the score-leak line still opens the second half). I left both cards in, because ch04 is the
   mid-video reset the outline asked for.
2. **Real video share.** Real footage is on screen for about 30% of the running time (every chapter has some; the
   people quoted always appear as real photos or episode footage). The ideas themselves are carried by drawn graphics, as
   in the Himeesh style. More B-roll would mean reusing the same seven clips more often.
