# The Hidden Third · build notes

16:9, 1920×1080, 30 fps, −14 LUFS, 12:30. Ten chapters, each its own HyperFrames page, rendered silent and joined with hard cuts
(every transition happens inside a chapter), then the soundtrack is muxed on top.

## Its own look

Not the Shorts template and not the swarm motif: a dark editorial desk. Cream source cards with a red SOURCE stamp (or a
gold HER REPORTING stamp for Mariana's own accounts), Natural Earth maps with pins and arcs, Fluent Emoji 3D props,
big counters, a mood-tinted background haze that changes with the voice, and karaoke word captions. No numbered boxes or
chapter trackers; chapters are in the description.

## Files

| File | What |
|---|---|
| `script/chNN.txt`, `script.txt` | the voiced script, one file per chapter (v1) |
| `assets/audio/chNN.mp3` | the kept ElevenLabs takes (not in git) |
| `align_all.py`, `align_split.py` | pocketsphinx word alignment → `words/chNN.json` |
| `shared/ht.js`, `shared/ht.css`, `shared/_tpl.html` | the long-form scene engine (beats, maps, evidence cards, counters, phone, captions) |
| `scenes/chNN.js` | one scene file per chapter: every visual is keyed to a spoken word with `W()` / `P()` |
| `make_maps.mjs` (run in `work/` after `npm i world-atlas@2 d3-geo topojson-client`) | Natural Earth → `assets/maps.js` (world, SE Asia, North America, Iberia, West Africa) |
| `fetch3d.py` | Fluent Emoji 3D art → `assets/3d/` |
| `prep.py` | chapter timing (`work/chapters.json`), words and captions → `chNN.html` |
| `snapch.sh`, `sheet.py` | HyperFrames snapshots and contact sheets for the checks |
| `render_all.sh` | silent render of every chapter → `renders/chNN.mp4` |
| `dump_sfx.py` | each chapter's sound cues → `work/sfx_chNN.json` |
| `score.py` | the original score (this video's own key, tempo, seed and motif) |
| `make_soundtrack.py` | voice + score + SFX → `work/mix.wav` via `../../tools/mix.py` |
| `make_srt.py` | English SRT and the sentence units for the translations |
| `thumb.html` | the thumbnail (1280×720) |

## Rebuild

```bash
cd longform/hidden-third
python3 -I prep.py                       # pages for all chapters
./snapch.sh 04 3.0                       # contact sheet of one chapter (work/hfsnap04/sheet.png)
./render_all.sh                          # or ./render_all.sh 03 07 for some chapters
python3 -I dump_sfx.py && python3 make_soundtrack.py
printf "file '%s'\n" renders/ch0*.mp4 > work/concat.txt
ffmpeg -f concat -safe 0 -i work/concat.txt -i work/mix.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest the-hidden-third.mp4
python3 make_srt.py the-hidden-third.en.srt
```

`render_all.sh` needs `HYPERFRAMES_BROWSER_PATH` pointed at the installed chrome-headless-shell (set in the script).

## Checks done

- Every chapter builds (a beat or statement that ends before it starts now throws), and every `W("word")` that matches a
  word said more than once was checked by hand. Two had picked the wrong occurrence (the 2½-hour clock in ch1, the
  Portugal map in ch6) and one had hidden a whole beat (ch5's WHO section): fixed.
- Contact sheets of every chapter. Fixed: empty openings (ch1, 3, 4, 5, 8), centred text drifting off-centre (the engine
  now centres with xPercent), sub-maps that drew the whole world (fit box winding), maps cut off at hard edges (now fade),
  cards over the captions (ch3, 5, 7), the "1 in 10" beat, overlapping props (ch4, 6, 8, 9).
- On-screen numbers follow the 8 Dec fact-check notes' scope: "at least / around / may be held" (UN), "estimated" (CFA),
  "reported Jan–Sep 2025" (FTC), "recovered and submitted for tracing" (guns), "main legal gun store", "may rival",
  the California bars marked illustrative, no opioid percentage. The voice already said these in scope; no new takes.
- Final file: 1920×1080, 30 fps, 12:30.2, −14.0 LUFS integrated, −1.4 dBTP. Chapters were rendered to whole frames and the
  voice is placed on the rendered lengths (`work/chapters_rendered.json`), so it stays in sync after the concat.
- Frames pulled from the final file: a 50-frame grid every 15 s and ±0.1 s around every chapter cut (each cut dips
  through the dark background for about 0.6 s). Two overlaps found there and fixed (ch5 stamp, ch7 labels), both re-rendered.
- Mix: the bed sits about 13 dB under the voice in pauses.

## Sound

Score: C minor / E-flat major, 78 BPM, changes at every chapter (and inside 4, 6 and 8): warm for who she is, driving for
the scam compounds, hushed inside the Sinaloa lab, silent for the long pause after the hitman's question, major for
Portugal and the recap. 324 sound cues from the scenes: CC0 whooshes, pops, impacts, risers and typing from
`.claude/skills/sound-effects`, plus synthesised phone buzz, sub hits, coin clinks and swells.

ElevenLabs was used for the voiceover only (one kept take per chapter; flow and take IDs in `VOICE.md`). Nothing else was generated.
