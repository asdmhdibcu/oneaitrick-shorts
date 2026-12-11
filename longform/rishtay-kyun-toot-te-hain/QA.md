# QA · Rishtay Kyun Toot-te Hain? (final render)

11 Dec 2026 · Asad Mehdi

**Status: final render delivered. Waiting for: Asad's approval. Nothing is posted.**

## The files (measured on the files themselves)

| File | Picture | Length | Loudness | True peak | Size |
|---|---|---|---|---|---|
| `rishtay-kyun-toot-te-hain-1080p.mp4` (the master to upload) | 1920×1080, 30 fps, H.264 yuv420p, 23,218 frames | 12:53.9 | **−14.0 LUFS** (LRA 4.5 LU) | **−2.3 dBTP** | 350 MB |
| `rishtay-kyun-toot-te-hain-phone.mp4` (phone check) | 1280×720, 30 fps | 12:53.9 | −14.1 LUFS | −1.6 dBTP | 49 MB |

Both are within the brief (−14 LUFS ±0.5, true peak ≤ −1.5 dBTP). The mix before encoding measured −14.0 LUFS and −2.5 dBFS peak.

## Voice

- Asad's zip, T01–T29 MP3s, used as downloaded and only trimmed: each file's lead-in from the joined-file cut is removed, and each take keeps exactly its original length (`work/voice/user_offsets.json`).
- The voice lines up with the aligned words: in every take, speech starts within 0.2 s of the first aligned word. Of 1,655 caption words, 1,622 have the voice under them. The other 33 are soft sentence-final syllables where the alignment runs a little long.
- All 29 takes are placed by the locked plan (cadence pauses as cut), with none missing. The score and SFX are as locked. Music is out under the T05 red line and the T26 safety card, as locked.

## Checks before the render

- `qa_page.py`, all 7 pages: at most one text element on screen besides the captions, every hold clean, and no shot under 2 s.
- `npx hyperframes check`, all 7 pages: passed with 0 errors. The warnings are two structural notes (`bg`/`ui` nesting) on every page, as in every earlier build. c6 also warns that the recap's blurred cup backdrop overflows the stage. The stage clips it, and the rendered frames at those times are clean.

## Checks on the rendered file

- Contact sheets of every page at 4 s steps, plus 17 frames pulled from the delivered 1080p file. Every heading is in English, as confirmed: "WHY DO RELATIONSHIPS BREAK?" plus "YOUR SCORE", "A SMALL TEST", "QUESTION 1–3", "3 QUESTIONS · 1 SCORE", "FIVE PRESSURES", "THREE HABITS", "PRESSURE 1–5", "EXPECTED OF THE HUSBAND / WIFE", "THREE HABITS · SMALL, DAILY", "HABIT 1–3", "THE CONDITION", "FIVE CRACKS / THREE SOLUTIONS", "THE SAME 3 QUESTIONS, AGAIN", and the six chapter cards.
- Black frames (blackdetect over the whole file): only the six designed 0.2 s crack blinks at the chapter cards (2:20.4, 3:54.4, 5:39.8, 7:16.4, 8:52.3, 11:36.3). Nothing else.
- Captions: 12 random Urdu SRT cues checked against the voice in the file. Cues that follow a pause start on the voice.

## Guardrails (unchanged, as locked)

- The safety card is headed **SAFETY FIRST**, with **Police 15** and the **1099** Ministry of Human Rights helpline, held on the plain background with no music (about 11:18–11:35).
- Islamabad figures: the "khabron ke mutabiq" wording, with "REPORTEDLY" on the counter and the page.
- Lahore: "one city's record, not a national rate" (cold open).
- Every B-roll shot carries its ILLUSTRATIVE tag and is never presented as the real people or events.

## Real-video seconds per chapter (final timing)

The rows are the seven pages. Each page ends on the next chapter's English card (about 3 s of the cup, no B-roll), so these are also the per-chapter real-video seconds.

| Chapter (starts) | Real video (s) | 3D cup | 3D room | Illustrated | Designed graphics | Evidence | Length (s) |
|---|---|---|---|---|---|---|---|
| Cold open (0:00) | **33.8** | 39.5 | 16.8 | 0.0 | 30.3 | 21.8 | 142.2 |
| Ego vs Love (2:19) | **32.3** | 25.6 | 0.0 | 0.0 | 31.3 | 4.8 | 94.0 |
| Mobile & Comparison (3:53) | **16.8** | 6.4 | 9.9 | 18.6 | 31.2 | 22.4 | 105.4 |
| Family Pressure (5:38) | **31.3** | 3.0 | 0.0 | 28.7 | 12.1 | 21.6 | 96.7 |
| Money, Fatigue, Silence (7:15) | **13.3** | 28.4 | 19.6 | 0.0 | 26.2 | 8.5 | 96.1 |
| How to Save It (8:51) | **36.2** | 34.0 | 12.7 | 0.0 | 69.1 | 11.8 | 163.8 |
| Recap & SULAH (11:35) | **12.1** | 44.9 | 8.1 | 0.0 | 10.7 | 0.0 | 75.8 |
| **Total** | **175.8 (23%)** | 181.8 (23%) | 67.1 (9%) | 47.3 (6%) | 210.9 (27%) | 90.9 (12%) | 773.9 |

Real or cinematic 61%, designed graphics 27%, evidence 12% (target about 60 / 25 / 15). `COVERAGE.md` lists every clip window, capture and rendered asset with its timestamps.

## Still open

- **Credit for `couple-holding-hands.mp4` (CC BY 3.0):** the author's name isn't in the stage-2 pack. Muse needs to send its Commons page before upload; the placeholder is in UPLOAD.md. The wedding clip is now credited: Mohammad Murtaza Zaidi, "Pakistani Marriage Culture Video", Wikimedia Commons, CC BY-SA 4.0.
- Alignment can't catch a mispronounced word. Asad checked every take by ear.
