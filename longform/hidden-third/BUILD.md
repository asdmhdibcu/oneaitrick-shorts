# The Hidden Third · build notes

16:9, 1920×1080, 30 fps, −14 LUFS, 12:30. Ten chapters, each its own HyperFrames page, rendered silent and joined with hard cuts
(every transition happens inside a chapter), then the soundtrack is muxed on top.

## The look (v2, 8 Dec 2026)

The Shorts system at 16:9 (LONGFORM-INSTRUCTIONS-V2, now in CLAUDE.md and the hub): `#0B0C10` background, `#14161D`
cards, lime `#C8FF4D` for the one thing that matters, blue context, amber the catch, red danger; Inter 900 headlines,
JetBrains Mono chips; karaoke captions with the active word in lime and emphasis words in a lime box with a soft pop.
Real material carries every evidence beat: the asset pack's 155 photos, B-roll, cards and the FO591 cover (`MATERIAL.md`
lists each with its timestamps). A dim photo track (`E.backdrop`) sits behind every beat so no frame is empty; 3D art is
only a small accent; drawn phones are gone wherever a real asset exists. Hits stay inside the stage (a brightness punch,
no full-frame flash). Every illustrative or generated shot keeps its on-screen tag.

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
| `snap_all.sh`, `snapcuts.sh` | contact sheets of every chapter, and of ±0.1 s around every beat cut (the engine records cuts in `<body data-cuts>`) |
| `make_coverage.py` | `MATERIAL.md`: every pack asset used (final-video timestamps, logged by the engine in `<body data-muse>`) or unused + reason |
| `measure_levels.py` | score and SFX levels under the voice, measured on the stems as mixed |
| `framegrid.py` | a frame grid pulled from a rendered MP4 (`python3 -I framegrid.py IN.mp4 OUT.jpg STEP`) |
| `render_all.sh` | silent render of every chapter → `renders/chNN.mp4` |
| `dump_sfx.py` | each chapter's sound cues → `work/sfx_chNN.json` |
| `score.py` | the original score (this video's own key, tempo, seed and motif) |
| `make_soundtrack.py` | voice + score + SFX → `work/mix.wav` via `../../tools/mix.py`, then the true-peak limiter → `work/mix_tp.wav` |
| `make_srt.py` | English SRT and the sentence units for the translations |
| `thumb.html` | the thumbnail (1280×720, channel system, Mariana's S03 portrait) |

## Rebuild

```bash
cd longform/hidden-third
python3 -I prep.py                       # pages for all chapters
./snapch.sh 04 3.0                       # contact sheet of one chapter (work/hfsnap04/sheet.png)
./snap_all.sh && ./snapcuts.sh          # every chapter, and ±0.1 s around every cut
python3 -I make_coverage.py              # MATERIAL.md
./render_all.sh                          # or ./render_all.sh 03 07 for some chapters
python3 -I dump_sfx.py && python3 make_soundtrack.py
printf "file '%s'\n" renders/ch0*.mp4 > work/concat.txt
ffmpeg -f concat -safe 0 -i work/concat.txt -i work/mix_tp.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 256k -shortest the-hidden-third.mp4
python3 make_srt.py the-hidden-third.en.srt
```

`render_all.sh` needs `HYPERFRAMES_BROWSER_PATH` pointed at the installed chrome-headless-shell (set in the script).

## Checks done (v2)

- Every chapter builds with no error; `npx hyperframes check` reports only the expected "multiple root compositions"
  (one page per chapter, rendered with `-c chNN.html`) and three layout warnings about the page structure.
- Contact sheets of every chapter, twice, and ±0.1 s around all 56 beat cuts. Fixed from them: near-empty frames (the
  backdrop track), emoji and drawn props as the main picture (swapped for real photos or removed), the hidden-element
  overlaps (old counters, cards and stamps left under the pack's cards), a call-centre clip that sat under the UN
  "forced to scam" numbers (now only "the promise: an ordinary office"), identifiable shop fronts under the fake-medicine
  beats, US-flag footage under "Mexico's strict laws", the media dim that never applied (a CSS bug), and the caption
  emphasis box that rendered black.
- FO591 correction (8 Dec): the Figuring Out studio stills with another guest (P015, P016, P017) are used nowhere; the
  Mariana introduction and the closing credit use the official episode cover (P153–P155). `MATERIAL.md` confirms it.
- On-screen numbers keep the fact-check scope wording exactly; no claim was strengthened.
- Final file (measured on the MP4 itself): 1920×1080, 30 fps, 22,507 frames, 12:30.2; −14.0 LUFS integrated, true
  peak −2.2 dBTP (target ≤ −1.5). Chapters keep their whole-frame lengths, so the voice stays in sync after the concat.
- Frames pulled from the rendered files: a grid of every chapter, a 50-frame grid every 15 s of the master, and ±0.1 s
  around every chapter cut. Three more fixes came from them (a clipped row in ch5, the UN counters peeking past their
  card in ch3, the old quote behind the recap card in ch9); those chapters were re-rendered.
- Captions against the voice, three lines (3:00 "The United Nations says…", 6:11 "Mariana's team visited…", 11:01 "He
  said he had never thought about that."): each cue starts on the voice onset (silence before, speech after), and the
  frame shows the words being said.
- Delivery copies: the 2.2 GB render is re-encoded to `the-hidden-third-1080p.mp4` (x264 veryfast, CRF 19 capped at
  4.8 Mbit/s so it fits the 500 MiB chat limit, AAC copied; same −14.0 LUFS / −2.2 dBTP) and a 1280×720 CRF 27 phone copy.

## Sound (v2)

Score: C minor / E-flat major, 78 BPM, a new section at every chapter (and inside 4, 6 and 8), silent in the long pause
after Mariana's question to the hitman (the one silence before the biggest reveal), a sub-bass hit under the cold open. Every mood tag
in the voice gives a grade and accent change, a stage punch and a hit. 457 sound cues from the scenes (CC0 library
whooshes, pops, ticks, impacts, risers, plus synthesised buzzes, subs and swells). Measured on the stems as mixed
(`measure_levels.py`): the score sits 18.9 dB under the voice in speech and rises 7.5 dB in the pauses; SFX hits sit
13.3 dB under the voice. Final −14.0 LUFS; a 4×-oversampled limiter at −2.5 dB keeps the true peak under −1.5 dBTP after
the AAC encode.

ElevenLabs was used for the voiceover only (one kept take per chapter; flow and take IDs in `VOICE.md`). Nothing else was generated.
