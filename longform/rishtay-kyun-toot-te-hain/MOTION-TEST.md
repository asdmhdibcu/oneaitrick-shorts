# 30-second motion test · plan

> Script v2 (locked 10 Dec): times are from v1 and shift by a second or two; the final map is made from the approved test take's word timings.

**What it is:** the first block of the video (T01, the hook and the Lahore numbers), built and rendered at full quality, using the approved voice-test take as its audio. One generation serves both gates: you judge the Urdu voice and the motion in the same 30 s. Optional 8 s tail: the reset into Ch.3 and the pressure-house build, music only, to prove a diagram build.

**Runs after:** your edited, locked script and the priced voice test (T01) is approved and generated. Nothing renders before that.

**Spec:** 1920×1080, 30 fps, H.264, −14 LUFS, true peak ≤ −1.5 dBTP, Urdu karaoke captions burned in. Built in HyperFrames/HTML-GSAP; the cup is rendered frame by frame in three.js (as in Short #8's `render3d.py`), so every frame matches the styleframes.

## What it must prove (the quality bar's six checks)

| Check | Where in the 30 s | Pass if |
|---|---|---|
| Counter easing | 0:20–0:21 | 16,000+ rolls in ≤ 0.8 s on easeOutExpo and lands on "solah hazaar", then holds |
| Diagram build | 0:15–0:21 (bars) and the optional tail (house) | elements build in the order the voice names them, 80–140 ms apart, one idea finishing before the next |
| Evidence highlight sweep | 0:20–0:21 | the sweep crosses "more than 16,000 in 2024" in about 0.9 s, ending as the counter lands |
| Digest pause | 0:11.5 (1.2 s) and 0:24.5 (1.8 s) | nothing new appears; the score lifts about 6 dB, then ducks back as the voice returns |
| Caption timing | throughout | each Urdu word turns lime within ±80 ms of the voice; never more than 2 lines |
| Music breath | 0:07 "zyada dair tak khamoshi" | the score drops away for about 0.5 s under "khamoshi", then returns |

## Timing map (times from a 132 wpm estimate; final times come from the take)

| Time | Voice | Picture | Sound |
|---|---|---|---|
| 0:00.0 | (silence) | Frame 1 = styleframe 1: cup macro, steam, title «رشتے کیوں ٹوٹتے ہیں؟» already readable (thumbnail-safe) | Sub-bass hit, room tone |
| 0:00.0–0:00.8 | | Title words settle (easeOutCubic, 120 ms stagger); slow push-in starts (runs to 0:11) | |
| 0:01.0 | | «__ / 10» bubble pops (overshoot) | soft pop |
| 0:00.3–0:02.8 | "Zyada tar rishtay ek din mein nahi toot-te." | Captions start; on "toot-te" a hairline crack draws down the cup in 0.4 s | porcelain tick |
| 0:03.0 | "Woh roz... thora thora toot-te hain." | Title fades out over 0.6 s; camera begins a slow orbit (8°) | score enters low |
| 0:06.0 | "Ek taana." | Crack takes one kink | tick |
| 0:07.0 | "zyada dair tak khamoshi." | Steam slows; grade dims 10 % | score drops out for 0.5 s (music breath) |
| 0:08.5 | "wo ik raat, jab phone, baat se zyada zaroori lagne laga." | A cold blue phone-light sweeps across the cup on "phone" | faint phone buzz |
| 0:11.5 | D 1.2 | Hold; only steam and drift move | score lifts |
| 0:12.7 | [serious] "Aur yeh sirf ehsaas nahi." | Grade cools; camera pulls back; on "nahi" the evidence card slides in over the table and settles (tilt 20° → 9°) | paper slide |
| 0:15.0 | "Lahore ki Union Councils ne" | Card's source lines readable; bars area fades in | |
| 0:16.5 | "twenty twenty one yani do hazaar ikkees mein gyarah hazaar se zyada khula certificates jaari kiye..." | 2021 bar grows to 11,000+ on "gyarah hazaar" (0.6 s) | tick |
| 0:20.0 | "aur do hazaar chaubees mein, solah hazaar se zyada." | 2022 and 2023 bars grow (120 ms apart); 2024 bar turns lime; counter rolls to 16,000+ on "solah hazaar"; sweep crosses the quote | counter ticks, then a soft impact |
| 0:21.0 | | Caveat chip «ایک شہر کا ریکارڈ · قومی شرح نہیں» slides in 0.4 s after the counter lands | |
| 0:24.5 | D 1.8 | Slow 3 % push on the card; nothing new | score lifts, then ducks |
| about 0:27–0:30 | (end of T01) | Card holds; out | |
| optional 0:30–0:38 | (music only) | RESET: the cup returns with crack 3 forming; cut to the pressure house; foundation glows, walls, two chairs, then three weights enter one by one with their labels | chapter phrase, three soft weights landing |

## QA before you see it

`npx hyperframes check`; contact sheets of every second and ±0.1 s around each cut; the six checks above measured, not eyeballed (counter landing frame vs the word's timestamp, caption offsets, LUFS and true peak on the MP4); frames pulled from the rendered file itself. Reject on: a near-empty frame, a box with pasted text, a static graphic held over 2 s with no motion, unreadable evidence, text over the cap.
