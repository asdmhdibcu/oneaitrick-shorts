# Short #20: build notes

"The ad the internet hates". 9:16, 1080×1920, 30 fps, 83.78 s (voice 83.84 s, last word ends 83.68; the video cuts
0.1 s after the last "year", so a replay runs into "The internet HATES this Christmas ad."). The first brand story and
the first short in the UGC look (CLAUDE.md, "From #20").

## How it is built: a footage plate under a graphics layer

- **`edl20.py`** is the edit list: 20 segments with their times (from `words.json`), kind (phone, tv, full, band, split,
  blur, freeze), source, media in-point, speed or speed ramp, and the transition into each one. `make_plate.py` and
  `make_index.py` both read it, so a retake only needs those two run again.
- **`make_plate.py`** renders `assets/plate.mp4` (silent): 
  - sources in `work/src/` (git-ignored) are cached once as 60 fps JPEG frames, only the ranges the edit uses. The
    Coca-Cola ads go through ffmpeg `minterpolate` (mci, about 30× real time on 2 CPUs) so the slow motion stays smooth;
    the Flow clips are frame-blended up from 24 fps;
  - green screens (the phone in flow01/02, the TV in flow03) are keyed per frame (HSV), the screen's four corners come
    from the convex hull of the largest green contour (so the thumb doesn't bend them), smoothed over 7 frames, and the
    insert is warped in; only green pixels are replaced, so the thumb and fingers stay on top, with a despill on the edge;
  - the phone shows the 2026 AI ad full screen (it is a vertical TikTok cut), or a scrolling feed of real headlines
    re-set in our type (`FEEDS`), with the hidden word FIZZ as a lime sticker in the top corner of the screen;
  - speed ramps (the slow motion from "But in a real test?"), whips with motion blur, the glitch match cut, zoom-throughs,
    cross-zooms and the freeze that drains to grey are all built here;
  - the loop: the last segment (73.3 s to the end, 0.37× slow motion) ends on the same flow01 and ad frames that frame
    one starts on (`M1`, `R1`).
- **`index_template.tpl` + `make_index.py`** → `index.html`: the plate as one muted `<video>` inside `#hand`, which a
  seek-safe painter sways by hand (a few px, a fraction of a degree, from summed sines) and zooms (`ZOOM`: punches on
  "But", "WEEK", "The catch?" and "WHY", slow pushes on the quote, the TV and the question). Over it: the claim card and
  the red headline cards, the test card, the chips (REAL · source on Coca-Cola's footage, AI ILLUSTRATION on the Flow
  shots), "Holidays are coming" typed in serif, the year odometer, the People plan it card and the six AI-frame tiles,
  the quote card, the 300 dots, the star meter, the happy bars, Tindall's card with the ✕ → ✓, REAL? → PROPS, Coke's
  own sentence, the 3 PROPS and 30,000+ counters, the ILM chip, the Enjoy Joy and UK chips, the warmth bars, the WHY?
  stamp, the poll buttons, THE WORD? slot, the end card, and karaoke captions with keyword pops.

## Sound

- Score `make_score20.py`: original, D major, 104 bpm, I–vi–IV–V; music box, sleigh bells, pad, bass, soft kick and snap,
  each with its own automation: a low-pass dip through the slow motion, a record stop on "Here's the weird part", a thin
  bed under the numbers, B minor with no bells for the catch, and bells into the cut so the loop carries on.
- The one silence: from just before "They weren't real either" (44.6 s) to the fairy lights (46.37 s): no score, no SFX.
- Our synth hits (`sfx.json`, tools/make_sfx.py) and 46 CC0 sounds (`cc0.json`, credits inside), one on each move.
- Mix: `tools/mix.py … deep`, score gain 0.6, SFX 0.4. Measured −14.0 LUFS, true peak −1.5 dBTP.

## Rebuild

```
python3 gen_placeholders.py        # dev only: stand-ins for any missing source (never overwrites a real one)
python3 make_plate.py              # assets/plate.mp4 (about 15 min the first time; --frames t1,t2 for stills)
python3 make_audio20.py            # work/music.wav, sfx.json, cc0.json, assets/mix.wav
python3 ../../tools/make_captions.py words.json captions.js "HATES,LIKED,SOULLESS,EVER,THREE,HUNDRED,HAPPY,WEEK,PROPS,REAL@54.7,LESS,WHY"
python3 make_index.py              # index.html (regroups the captions, makes the tiles)
python3 ../../tools/srt_from_words.py words.json short20-captions.srt && python3 make_srt_tr.py
npx --yes hyperframes@0.8.162 render -f 30 -q high -w 2 -o renders/short20-raw.mp4
```
