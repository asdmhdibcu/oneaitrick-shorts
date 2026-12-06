# Short #21 'The AI that screamed': build notes

84.2 s, 1080x1920, 30 fps, -14 LUFS. Voice: the creator's Instant clone in ElevenLabs (Eleven v4), take
`jvOkJZxalM5DkUg3h67W`, transcribed word for word; the Professional clone wasn't fine-tuned yet (both its takes failed,
not charged). ElevenLabs flow "Short #21 The AI that screamed": voice, score and two Veo clips, about 9,900 credits.

## The picture follows the voice (new from #21)

The creator's note (6 Dec): the tone keeps changing in a short, so the picture must change with it. Every Eleven v4 tag
in `script.txt` is a mood in `edl21.py`, and the change lands on the first word of the new tag:

| Tag | Grade (make_plate21.GRADES) | Overlay (index_template21.tpl, MOOD) | Sound (make_audio21.py) |
|---|---|---|---|
| serious (hook, loop) | cold steel, low saturation | icy caption, cold edge glow, slow sway | quiet build, sub hit |
| curious | clean, neutral | white captions, lime keywords, normal sway | full score |
| amused | warm, saturated | warm flash, bouncy captions, more sway | warm shimmer |
| (the breakdown) eerie | red, sick, RGB split growing | red edge, jittering captions, the A's corrupt | score drops out; the real call |
| softly | soft pastel, lifted blacks, glow | warm light leak, slow sway, captions fade in | soft part of the score, low-passed |
| surprised | bright, crisp | white flash, punch-in, bouncy captions | bright part of the score, pops |
| serious (the catch) | amber threat, dark | amber edge, shake on the stamp | score thinned, low room tone |
| warmly | golden, soft glow | golden leak, gentle sway | the score's rise |
| playful | vivid | lime flash, bouncy captions | the lift under the end card |

Moments inside a mood: the sigh drains the colour for a breath and everything settles; the chuckle bounces the chip.
The last 0.25 s blends back to the hook's cold look so the last frame matches frame one.

## Sources (work/src/, git-ignored)

viral.mov (the creator's recording of the call, 720x850, black bar cropped), nuance.mp4 (Nuance Labs' launch film; only
the shots that show Emma), veoa.mp4 / veob.mp4 (this short's Veo 3.1 Lite clips), flow01 / flow02 (#20's Google Flow
green-phone clips). Pages: the creator's Safari PDFs in src/ (nuance, complex, goffney = The Root), cut into strips by
`make_pages21.py` with every ad, print footer and sticky bar cropped out; The Root's subhead is cut with its ad.

## Rebuild

```
python3 align21.py work/voice16k.wav script.txt work/words_take.json   # word timings of the kept take
python3 make_voice21.py            # opens the 1.5 s gap after "LAUGH." -> assets/voice_edit.wav, words.json
python3 make_pages21.py            # page strips, Nuance Labs logo
python3 make_plate21.py            # assets/plate.mp4 (caches first; about 2 min a half with --from/--to, two halves in parallel)
python3 make_audio21.py            # score re-cut by mood (music.json), sfx.json, cc0.json, assets/mix.wav
python3 make_index21.py            # captions.js + index.html
python3 ../../tools/srt_from_words.py words.json short21-captions.srt && python3 make_srt_tr21.py
python3 make_cover21.py            # short21-cover.png
npx --yes hyperframes@0.8.162 check
npx --yes hyperframes@0.8.162 render -f 30 -q high -w 2 -o renders/short21-raw.mp4
```

Then remux the mix (AAC 320k) over the render, and make the phone copy.

## Notes

- The real call: its sound sits in the voice stem, so the score ducks under it. Hook: 0.7 s of the real scream as
  the frozen frame unfreezes. Breakdown: picture and sound in sync (VSYNC in edl21.py), under the narration and up in
  its pauses; the laugh plays alone in the 1.5 s gap.
- Hidden word NUPLEX: a lime sticker on Nuance's page whenever the phone shows it.
- Phone screens: the quad is pushed 2.5 % past the green edge so no green rim shows on the dark chat screen.
- The grade is one 3x4 colour matrix per frame (all steps but the glow are affine), so the plate renders at about
  0.1 s a frame.
- No ElevenLabs sound effects this time: their files can't reach this workspace (elevenlabsusercontent.com is blocked),
  so the sound pass is our synth hits plus the CC0 library.
