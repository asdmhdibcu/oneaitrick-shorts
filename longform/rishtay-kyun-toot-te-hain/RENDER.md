# How to rebuild and render · Rishtay Kyun Toot-te Hain?

Run everything from this folder (`longform/rishtay-kyun-toot-te-hain/` inside the oneaitrick-shorts repo). The repo-level pieces it uses: `tools/mix.py` (final mix) and `.claude/skills/sound-effects/sfx/` (CC0 sound library).

## Names Muse asked for → the real files

| Asked for | Real file | What it does |
|---|---|---|
| prep_full.py | `prep_full.py` | Script → seven pages (c0–c6): word timing (real take or estimate), cadence pauses, moods, captions, HTML |
| render_draft.py | `render_pages.sh` | Renders the pages with HyperFrames 0.8.162 (no Python file by that name exists) |
| finalise.py | `finish_full.sh` | Media → pages → static video tags → pages → (render) → soundtrack → concat + mux → 1080p and phone copies → levels → SRTs (no Python file by that name exists) |
| subtitle texts | `script-urdu.md` (Urdu script, voice text), `script-roman.md` (Roman Urdu, locked v2), `subs/en.txt` (English, one line per Roman segment), `subs/draft/*.srt` (all three as SRT on **placeholder timing**) | |
| final script | `script-roman.md` + `script-urdu.md` (LOCKED v2 with Asad's three fixes) | |

## Requirements

Python 3.11+ with numpy, scipy, Pillow, playwright (Chromium); ffmpeg/ffprobe; Node 18+ (`npx hyperframes@0.8.162`); tesseract only if you re-measure highlight boxes. For the 3D cup: `cd styleframes && npm install && npx esbuild src/frames.js --bundle --outfile=bundle.js`.

## Steps

1. **Real page captures** → evidence cards: `python3 -I make_captures_rk.py PATH/TO/captures` (Lahore 18 Jun 2025; Rawalpindi 5 Apr 2025). New captures (P3–P10) get a `card(...)` line each, an entry in `make_media_rk.py`'s `SRC`, and replace their red slot automatically (the scene already asks for that ID).
2. **3D cup takes** (only if missing): `python3 build/takes.py` (edit its two absolute paths to your machine), then the motion-test hook take from `build/mt_hook_frames.json` via `styleframes/render_seq.py`. Room plate: `python3 -I styleframes/render_plates.py assets/plates room="k=room&off=0.25"`.
3. **Media**: `python3 -I make_media_rk.py` (edit `PACK` and `TAKES` at the top to where the stage-2 B-roll and the takes are).
4. **Voice** (after Asad decides): one take per block into `assets/audio/T01.mp3` … `T29.mp3`, and each take's ElevenLabs word alignment into `build/words/TNN.json` (same shape as `build/words/T01.json`). Blocks without a take stay on estimated timing.
5. **Everything but the render**: `./finish_full.sh` · **with the render**: `./finish_full.sh render` (about 2 hours on 2 CPUs). Or render in two batches: `./render_pages.sh c0 c1 c2 c3`, then `./render_pages.sh c4 c5 c6`, then `./finish_full.sh`.
6. **QA before the render**: `./check_page.sh cK` (HyperFrames check, all pages 0 errors on the draft), `python3 -I qa_page.py cK` (digest/land pauses clean, shots 2 s+), `python3 -I snap.py cK auto` (contact sheet), `python3 -I snap.py cK TIMES OUT 2` (200 % Urdu crops).
7. **Coverage**: `python3 -I make_coverage_rk.py` → `COVERAGE.md`. **SRTs**: `python3 -I make_srt_rk.py OUTPREFIX` → `.ur.srt`, `.ur-Latn.srt`, `.en.srt`.

Targets: 1920×1080, 30 fps, −14 LUFS integrated, true peak ≤ −1.5 dBTP (both printed by `finish_full.sh` from the files). The draft's guide bed is −24 LUFS on purpose (no voice).
