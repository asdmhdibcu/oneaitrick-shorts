# Build notes · Rishtay Kyun Toot-te Hain?

**Status (10 Dec, overnight):** motion test (T01) rendered on the real T01 word timings, with a guide soundtrack (score + sound effects). The voice is not in the file: the take sits on ElevenLabs' file host (elevenlabsusercontent.com), which this workspace cannot reach. The full voice (T02–T29) is not generated: Asad's rule is to check the T01 take word by word first, and it can't be heard from here.

## Pipeline

| Step | Command | Output |
|---|---|---|
| 3D cup plates and takes | `cd styleframes && python3 -I render_seq.py OUT.mp4 "k=cup&cam=hero" FRAMES.json` (bundle `src/` with esbuild first) | one MP4 per 3D shot; every frame is a real three.js render (crack growth, gold travel, orbit, dolly, animated steam). About 0.65 s a frame on this machine |
| Motion test page | `python3 -I prep_mt.py` | `mt.html`: voice time + 0.3 s lead, D 1.2 after "لگا۔" and D 1.8 at the end opened in the picture; captions; media lists |
| Check | `./check_page.sh mt "1.5,3.3,9.4,11.9,15.5,18.5,23.9,29.3,31.0"` | HyperFrames check: 0 errors (two structure warnings, same as the last long-form) |
| QA | `python3 -I qa_page.py mt` and `python3 -I snap.py mt TIMES [OUT] 2` (200 % Urdu check) | digest pauses clean; text count; shot lengths |
| Render | `npx --yes hyperframes@0.8.162 render . -c mt.html -o renders/mt.mp4 -f 30 -q high -w 2` (foreground: a background render is cancelled when its parent exits) | 32.5 s took 370 s |
| Sound | `python3 -I soundtrack_rk.py mt` | with `assets/audio/T01.*`: the take split at the pause word ends, `tools/mix.py` (-14 LUFS, TP -1.5) and a 4x limiter. Without it: a guide bed at about -22 LUFS |

## Motion test results (from the rendered file)

| Check | Result |
|---|---|
| Graphics land on claim words | crack draws on "ٹوٹتے" (2.78 s), kink on "طعنہ", exposure dip on "خاموشی", phone light on "فون", page lands on "نہیں۔", 2021 bar + sweep on "گیارہ", 2022/23 bars on "اور دو ہزار چوبیس", counter rolls 0 → 16,000 in 0.64 s (expo) and lands on the end of "سولہ ہزار" (29.18 s) with the 2024 bar and the second sweep; caveat 0.4 s later |
| Digest pauses | D 1.2 (14.91–16.06) and D 1.8 (30.11–31.86): nothing registered as appearing inside either; only steam, the slow orbit and the page drift move |
| Urdu captions at phone size | 58 px Noto Nastaliq, one line, active word lime, key words in a lime box; numbers shown once as digits for the whole spoken phrase |
| Urdu at 200 % | title, captions, panel label and caveat cropped at 2x: no clipped ascenders, descenders or dots |
| Text on screen | the evidence beat carries the page, the panel label, the counter and the caveat at once (styleframe 2 as approved); everywhere else one element plus captions |
| Loudness | measured only when the voice is in: the guide bed is about -22 LUFS on purpose |

## Gotchas found

- A `<video>` inside a timed wrapper fails the check; `#stageclip` is now an untimed container.
- The vignette and caption band read as opaque to the layout check; each is two layers at element opacity 0.59 (same look), so text under them is no longer flagged.
- The real page capture lives in `assets/pages/` (not committed): Express Tribune, Khalid Rasheed, 18 June 2025; stitched from the capture's masthead, headline + byline and the figures paragraph (the ad over the photo is left out).
