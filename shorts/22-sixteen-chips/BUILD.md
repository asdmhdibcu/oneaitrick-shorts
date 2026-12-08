# Short #22 'Sixteen chips': build notes

2:40.7, 1080x1920, 30 fps, -14 LUFS. First short on the clean template (8 Dec): clean shots one after another, one
simple transition per cut, and nothing over the picture but the word-by-word captions. Voice: the creator's Instant
clone in ElevenLabs (Eleven v4), take 1 of 2 (116.2 s); the voice stops for the real 44.3 s Senate clip (the creator's
rule of 8 Dec: when original footage runs, the narration pauses so its own sound is heard). ElevenLabs flow
"Short #22 Sixteen chips": voice 2 takes 3,940 credits, score 2 takes 2,850, six sound effects x 2 takes 112, two free
transcriptions; about 6,900 credits in all.

## This short's own look: "Seen from above"

Every shot looks straight down, the way a satellite does: the 16 chips, the paper, the satellite photo of the base, the
globe, the map, the calendar. The hearing is the only shot at eye level. Graphics are drawn in code (PIL, in
`make_plate22.py`); the region map and the globe use world-atlas outlines (Natural Earth data, `work/geo/`).

Pages are proof cards: the sentence that matters set large, the real strip under it, cut from the PDF itself by
`make_pages22.py` (whole lines only, other text blanked, the marked words in lime). A full page strip at phone width was
too small to read in the first pass, so every page shot became a card.

## The picture follows the voice

| Tag | Grade (make_plate22.GRADES) | Score (make_audio22.py) | Caption accent |
|---|---|---|---|
| serious (hook, the filing, the rules) | cool, low saturation | the score as written | blue |
| curious | neutral | the score as written | lime |
| amused | warm | the score as written | amber |
| tense ("Then it gets worse") | red, darker | the score's tension section, then room tone into the hearing | red |
| (the clip) | untouched | none; the hearing's own sound at the voice's loudness | Banks white, Huang lime |
| thoughtful (the catch) | desaturated, amber | the score's reflective section | amber |
| warmly (the takeaway, the calls to action) | golden | the score's warm ending, which returns to its opening pulse | gold |

The last shot pushes back to frame one's grid and its cold grade, so the short loops on "Because it all started with...".

## Sources (work/, git-ignored)

`work/src/`: the creator's asset pack (CNBC PDF, FT text, State fact sheet, the paper, the Senate clip and its SRT,
photos, logos). `work/audio/`: the ElevenLabs takes. `work/clipframes/`: the clip's frames (ffmpeg, once).

## Rebuild

```
python3 make_pages22.py                      # page strips + paper pages -> work/pages/
python3 edl22.py                             # lists the shots; words.json (voice + clip words on the edited timeline)
python3 make_plate22.py --from 0 --to 80 --out work/plate/a.mp4 &   # two halves in parallel, ~9 min each on 2 CPUs
python3 make_plate22.py --from 80 --to 160.69 --out work/plate/b.mp4
ffmpeg -f concat -safe 0 -i work/plate/list.txt -c copy assets/plate.mp4
python3 make_audio22.py                      # voice_edit + score by mood + sfx -> assets/mix.wav (-14 LUFS)
python3 make_index22.py                      # captions.js + index.html (captions only)
python3 ../../tools/srt_from_words.py words.json short22-captions.srt && python3 make_srt_tr22.py
python3 make_cover22.py
npx --yes hyperframes@0.8.162 check --timeout 150000 --range 0,40     # and 40,80 / 80,120 / 120,160.6
npx --yes hyperframes@0.8.162 render -f 30 -q high -w 2 -o renders/short22-raw.mp4
```

Then remux the mix over the render (`-map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k`), check -14 LUFS, and make the
phone copy.

## Notes

- Clip word timings: pocketsphinx (`tools/align.py`) could not align Huang's 24 s answer in one piece; it aligned
  sentence by sentence between the pauses (silencedetect) and is in `clip_words.json`. `align.py` gained cnbc and
  nvidia in its word map.
- The clip opens on Huang for 0.6 s and ends on Banks for 0.6 s: the picture holds Banks' first frame and Huang's last
  frame instead, so no shot is shorter than 2 s; the sound runs untouched.
- ElevenLabs' transcription of a generated take returns the script text aligned to the audio, so it gives word timings
  but can't confirm the take reads the script word for word: listen to it.
- Clip frames are read from JPEGs extracted once: seeking the MP4 per frame made the second half ~10x slower.
- Render: HyperFrames, 2 workers, about 11 min for 4,821 frames. Delivered: short22-sixteen-chips.mp4 (145 MB) and
  short22-sixteen-chips-phone.mp4 (56 MB, CRF 20, 10 Mbps cap), both -14.0 LUFS, -1.5 dBTP, checked on frames pulled from the files.
- Check runtime windows 0-40 and 80-120 timed out (heavy video seeking), with no errors; lint, layout and motion pass.
