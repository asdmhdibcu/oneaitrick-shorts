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
