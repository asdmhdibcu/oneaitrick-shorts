# Build notes · Rishtay Kyun Toot-te Hain?

**Status (10 Dec, overnight):** every page of the full video is built and passes `hyperframes check` (0 errors), on **placeholder word timing** (estimated from T01's real pace; T01 itself is real). A silent-voice draft render is the review copy. Blocked on: (1) the voice: the T01 test take (Instant clone) exists in ElevenLabs flow `yuZWUlb5UUfZ3qXijyft` but its file host, elevenlabsusercontent.com, is blocked here, so it can't be heard, checked word for word, mixed or rendered; T02–T29 are not generated (Asad's rule: test take first, checked clean). (2) seven real page captures (red slots, list in COVERAGE.md).

## When the voice is in (one command each)

1. Each take's word timing: `creative_get_flow_run_status` gives the alignment → `build/words/TNN.json` (as T01). The take files (downloaded from the flow by Asad, or once the domain is allowed) → `assets/audio/TNN.mp3`.
2. `./finish_full.sh render`: media → pages (the cadence pauses open at the marked words; takes are cut only at those word ends) → cuts + static video tags → pages → render each page → soundtrack (`soundtrack_full.py`: voice, score with mood sections and the music-out windows, SFX; `tools/mix.py` -14 LUFS, TP -1.5) → concat + mux → 1080p + phone copies → SRTs (`make_srt_rk.py`: Urdu script, Roman Urdu, English) → levels printed from the files.
3. `python3 -I make_coverage_rk.py` refreshes COVERAGE.md with the real times; `UPLOAD.md` chapter times are replaced from `work/plan.json`.

## Pages and pictures

| Page | Blocks | Pictures (all in code unless named) |
|---|---|---|
| c0 Cold open | T01–T05 | 3D hook take (motion test), real Tribune page + bars + counter; scope graphic (one city vs no national record); P3 slot; family B-roll; the test (three dots); real room (3D plate); three questions as kinetic type held through their D 1.5; score pill; no-blame chips; five crack lines and three gold lines; red-line card; reset R0 |
| c1 Ana vs Mohabbat | T06–T09 | "انا" title; brass balance scale (tilts on "جیتے گا کون", levels on "سمجھنا"); escalation type; two ledgers; 124 counter; 3:00 timer + six-year line; P4 slot + caveat; conversation B-roll; reset R1 (crack 1 deepens) |
| c2 Mobile aur Muqabla | T10–T13 | phone joke; conversation B-roll; room with phone glow; "فَبنگ"; 300 counter; correlation concept (no data points, labelled) + P5 slot; which-came-first arrow; real Rawalpindi page (platforms swept); "مقابلہ"; reel life vs real room split; reset R2 |
| c3 Ghar Walon | T14–T17 | wedding + family B-roll (strength); pressure house with tags as named; two lists + paper slips; opposite arrows; P7/P8 slots + 486 counter; team ring + tags pushed out; boundary quote; reset R3 |
| c4 Paisay, Thakan, Khamoshi | T18–T21 | month grid + draining pocket; P9 slot + odometer 85,000 → 91,000 → 100,000+ (REPORTEDLY); "not only divorce" cards, lawyers' view labelled رائے; squeezed type; room with two chairs lit in turn; "تم ٹھیک ہو؟"; waveform to flat line; alone B-roll; two worlds in one room; R4 (khamoshi hairline in silence, then the money crack with the music) |
| c5 Bachao Kaise | T22–T26 | "نہیں"; habit cards; 10:00 timer; conversation B-roll; struck chips; reflect-back quote; speaker/listener swap; gold takes G1, G2, G3 as habits land; blame vs feeling cards; 3:00 timer callback; mediator diagram; P10 slot + law timeline (90 days); real Rawalpindi page + 55 counter; conditions and danger chips; safety card (پہلے حفاظت · پولیس 15 · 1099) held to the end of T26, no music; reset R5 (whole gold cup) |
| c6 Recap | T27–T29 | 34 s 3D orbit of the gold cup with each crack and seam named; questions again; score + SULAH 5 → 7; hands B-roll; share/subscribe chip; the last line on the mirror of frame one (gold cup), "ٹوٹتے" turns gold on "جڑتے" |

3D takes (`build/takes.py`, real three.js frames): HOOK, R0–R5, G1–G3, RECAP, FINAL. Word-keyed events are drawn in the page, so the takes never need re-rendering when the voice timing changes.

## QA run on every page

`check_page.sh` (HyperFrames check: 0 errors on all seven), `qa_page.py` (digest and land pauses: nothing new appears; every shot 2 s+), `snap.py` contact sheets of each page every 2.5 s, 200 % Urdu crops on the motion test. Every visual holds 2 s+; something moves in every line.

## Gotchas found

- A `<video>` inside a timed wrapper fails the check; `#stageclip` is an untimed container.
- The vignette and caption band read as opaque to the layout check; each is two layers at element opacity 0.59 (same look).
- Background renders are cancelled when their parent shell exits: render in the foreground or as a tracked background task, under 2 h per command (c0–c3, then c4–c6).
- The NOWNESS clip has burned-in subtitles from about 14.5 s: only 0–14.2 s is used; short windows play at 0.8–0.85x to hold their shot.
- `E.count` tweens use `immediateRender: false`, or a later counter on the same element shows its value early.
- The room plate needs a view offset (`off=0.25`) to centre the two chairs.

## Stage 3 visual rebuild (10 Dec 2026, Asad's draft review)

- **Rule now enforced by `qa_page.py`:** captions plus at most ONE other text element at any moment (ILLUSTRATIVE tags
  exempt, fade tails ignored); holds stay clean; every shot at least 2 s. It also prints screen time by kind.
- **Beat helpers (`shared/kit.js`):** `K.vid` (real B-roll, ILLUSTRATIVE, filmic grade, slow push), `K.take` (3D cup or
  room take), `K.over` (a designed beat over the picture itself, dimmed), `K.back` (a designed beat over a blurred moving
  picture), `K.ev` (real page, large and centred, highlight sweeps with a push-in on each), `K.counter`, `K.house2`
  (pressure house), `K.split2` (reel life vs the rendered room).
- **B-roll windows:** `make_media_rk.py` cuts 6–12 s windows; second uses get their own moment and a mirrored or
  re-cropped framing (V_TALK_W2/W3/F2/F3/H2, V_HANDS_D/E, V_WED_D, V_FAM_D, V_ALONE_C/D) so no shot repeats.
- **3D takes:** `styleframes/takes2.py` (copied from the render box) renders CUP_CM0–CM6 (close/low cup takes, cracks,
  gold) and RM_HOME/PHONE/QUIET/WARM (the room with dolly, lamp, moon and phone-glow animation; `window.SETP` room mode
  in `styleframes/src/frames.js`). `make_media_rk.py` copies RM_* as `room3d`, the rest as `CUP_*`.
- **Pressure house:** `styleframes/illus/house_layers.py` builds the layered SVG; `styleframes/illus/house_raster.py`
  rasterizes each layer to `assets/illus/house/*.png`. The live SVG (about 80 filters, two copies on the T14/T17 page)
  timed out HyperFrames' check; the images pass and render fast. Layers build on the claim words (sahara + medallions,
  wall crack, Ammi + bubble, the sister's call, the in-laws' list, push into the couple).
- **Stage-3 captures:** `make_captures3_rk.py /home/claude/s3ocr` stitches P3–P10 from the pack's PDFs (150 dpi PNG +
  tesseract TSV per page) into one card each, highlight boxes found by OCR.
- **Stock clips:** the free-licence hosts are blocked here, so the lifestyle reel, the phone at night and the chai close-ups
  are code scenes or our 3D takes (see COVERAGE.md). No Lahore street beat.
- **Coverage:** `make_coverage_rk.py` -> COVERAGE.md with real-video seconds per chapter. Contact sheet:
  `python3 -I make_contact_rk.py VIDEO OUT.jpg 6 8`.
- **Gotchas:** a beat longer than its clip freezes on the last frame (the engine warns "clip short": pick CUP_HOOK or
  CUP_RECAP, 32–34 s, for long blurred backgrounds); clear `assets/vids/*.html` before `static_media_rk.py` or stale
  video tags survive; with 2 CPUs, never run checks
  while 3D takes render (checks time out).

## Final render (10–11 Dec 2026)

- Voice: Asad's zip of T01–T29 (MP3, cut from the joined file), trimmed to each take's exact length (lead-in offsets in `work/voice/user_offsets.json`) into `assets/audio/TNN.wav`. Speech starts within 0.2 s of the first aligned word in every take.
- `qa_page.py` and `npx hyperframes check` on all 7 pages, then three render batches (c0 c1 c2 · c3 c4 c6 · c5), about 14–17 s of compute per second of video on 2 CPUs.
- `soundtrack_full.py` was run again once every page was rendered: c3 and c6 each came out one frame longer than the plan, so page starts come from the rendered lengths. `make_srt_rk.py`, `make_coverage_rk.py` and `chapters_rk.py` use the rendered lengths too.
- Join, mux, encode: `work/finish_final.sh` (the `finish_full.sh` commands without the media and prep steps). Measured: 1080p −14.0 LUFS / −2.3 dBTP; phone −14.1 LUFS / −1.6 dBTP.
- Thumbnails: `thumbs/thumb.html`, English title; `python3 -I thumbs/render_thumbs.py OUTDIR`.
- QA results: `QA.md`. Chapter times: `python3 -I chapters_rk.py`.
