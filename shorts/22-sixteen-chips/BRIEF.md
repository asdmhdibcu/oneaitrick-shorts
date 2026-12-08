# Short #22: Sixteen chips

8 Dec 2026 · Asad Mehdi (One AI Trick), written with Claude

**Status: waiting for the creator: CNBC's article (Safari Reader PDF) and the Senate clip, to settle the five gaps in the fact check before the voice is made. Score and sound effects are made (flow "Short #22 Sixteen chips").**

Picked from the second pitch round of 8 Dec (the backup slot: the most controversial AI story of the last two weeks).

## The story

- **Hook:** "Sixteen Nvidia chips trained a Chinese company's AI. And the US says that company photographed American bases... for Iran." Every word of it is on a primary page (the company's own paper, the State Department's fact sheet).
- **The real thing (said plainly):** a Chinese satellite company trained the AI that reads its satellite photos on 16 Nvidia chips, wrote that down in a public paper, and the US government says the same company photographed American bases for Iran during this year's war.
- **Whose story:** Chang Guang Satellite Technology; Nvidia and its CEO Jensen Huang; the US troops at the bases; Iran's Revolutionary Guard (IRGC).
- **Evidence:** Chang Guang's paper on arXiv (1 Jul 2025); the State Department fact sheet (8 May 2026); the Financial Times' leaked-documents report (15 Apr 2026, via Reuters); CNBC's report (3 Dec 2026); the Senate Banking hearing (3 Dec 2026).
- **Twists:** ~0:13 the proof came from the company itself; ~0:22 the chips were legal when made; ~0:30 Iran's IRGC bought a satellite (FT), and CNBC ties it to the same network; ~0:44 Huang: "Terrible, sir." / "I don't know."
- **Catch:** no report shows this AI looked at the attack photos (CNBC calls that unclear); Nvidia says the chips reached China legally; China called the satellite story fabricated.
- **Takeaway:** once a chip is sold, it is very hard to follow what it trains next. When a company says "we followed the rules", ask: and then where did it go?
- **Hidden word:** off (clean template, 8 Dec).
- **First frame:** sixteen real Nvidia A800 chips in a 4×4 grid, seen from straight above. The claim is carried by the voice and the captions only.
- **Visual idea (its own, for the demonetisation rules):** "Seen from above". Every shot looks straight down, the way a satellite does: the chips, the paper, the satellite photo of a base, the globe with the orbits. The Senate hearing is the only shot at eye level, so Huang's answer lands as the one human face in the film.
- **Titles:** short title "Sixteen chips" (a number; #20 and #21 were "The ... that ..." shapes). YouTube title (search question, keyword first): "How did Nvidia chips end up helping Iran watch US bases?"

## Script v1 (236 words, about 88 s)

Tagged lines are in `script.txt`. `python3 tools/script_check.py shorts/22-sixteen-chips/script.txt` passes.

```
Sixteen Nvidia chips trained a Chinese company's AI. And the US says that company photographed American bases... for Iran.

The company is Chang Guang. It runs a HUGE fleet of camera satellites, and its AI reads their photos: buildings, cranes, what changed.

Here's the weird part: its own scientists put a paper online, and and they listed EVERYTHING. Sixteen Nvidia A800 chips. A hundred and fifty days of training.

And back THEN, those chips were legal. Nvidia built them to fit the the US rules for China. But the US blocked them in 2023.

Then it gets worse. Leaked Iranian documents, reported by the Financial Times, say Iran's Revolutionary Guard bought a Chinese satellite and used it to watch US bases before and after strikes. And CNBC says it came from that same network. So a senator asked Nvidia's boss how that felt. "Terrible, sir." And how? "I don't know."

But here's the catch. No report shows this AI looked at those photos; even CNBC calls that unclear. Nvidia says its chips reached China legally. And China called the satellite story fabricated.

Honestly? This one stuck with me. Once a chip is sold, it's very, very hard to follow what it trains next, you know? So when a company says, um, "we followed the rules," ask one more question: and then where did it GO?

Follow for more AI, explained like this.

Because it all started with...
```

The last line rolls into the hook ("...Sixteen Nvidia chips"), so the short loops.

## Script with pictures

Clean template: shots one after another, word-by-word captions only, every shot at least 2 s, one simple transition per cut. Grade, score and sound turn on the first word of each new v4 tag.

| Spoken line | On screen and sound |
| --- | --- |
| Sixteen Nvidia chips trained a Chinese company's AI. | Frame one: 16 real A800 chips in a 4×4 grid, top-down, slow push in. Cold grade. Sub-bass hit on "Sixteen". |
| And the US says that company photographed American bases... | Cut to a real satellite photo of a US air base (Sentinel-2), drifting slowly like a satellite pass. Satellite-pass whoosh. |
| ...for Iran. | Same photo; the grade drops to threat red-black on "Iran"; shutter click. |
| The company is Chang Guang. | Crosszoom to Chang Guang's logo, on its own, centered. Curious grade. |
| It runs a HUGE fleet of camera satellites, | Globe drawn in code, top-down, with satellite dots tracing their orbits. |
| and its AI reads their photos: buildings, cranes, what changed. | The paper's own result figures (buildings, cranes, change maps), a slow pan across them; shutter click per figure. |
| Here's the weird part: its own scientists put a paper online, | Page turn into the arXiv page: title and "Chang Guang Satellite Technology" affiliation, slow scroll. Playful grade. |
| and and they listed EVERYTHING. | Zoom into section 3.1. |
| Sixteen Nvidia A800 chips. | One sentence on a dark card: "16 NVIDIA A800 GPUs (80GB)". |
| A hundred and fifty days of training. | Code graphic: a 150-square calendar fills, top-down. Chuckle under it. |
| And back THEN, those chips were legal. | Cut to Nvidia's A800 product photo, top-down. Serious grade. |
| Nvidia built them to fit the the US rules for China. | Code timeline, top-down: 2022, A800 made for China. |
| But the US blocked them in 2023. | Timeline runs to 2023; a red bar closes across it. |
| Then it gets worse. | Hard cut, dark swell into a hit; the globe again, darker. Tense grade. |
| Leaked Iranian documents, reported by the Financial Times, say Iran's Revolutionary Guard bought a Chinese satellite | FT headline crop (or the Reuters report), 2–3 s, then the globe: one orbit lights up. |
| and used it to watch US bases before and after strikes. | Code map of the region, top-down; base dots in Saudi Arabia and Jordan pulse as the orbit passes. |
| And CNBC says it came from that same network. | CNBC's article headline, slow scroll; CNBC logo is in the crop. |
| So a senator asked Nvidia's boss how that felt. | The real Senate hearing footage: Sen. Banks asking. Hearing room tone under it. Eye level for the first time. |
| "Terrible, sir." | Huang answering, real footage (option: his own words from the clip instead of our voice). |
| And how? "I don't know." | Huang, slow push in. |
| But here's the catch. | Cut to black-red, the satellite photo frozen. Thoughtful grade. |
| No report shows this AI looked at those photos; even CNBC calls that unclear. | One sentence on a dark card from CNBC's page (the "unclear" line). |
| Nvidia says its chips reached China legally. | Nvidia's logo on its own, then the chip photo. |
| And China called the satellite story fabricated. | China's foreign ministry statement as reported (Reuters page crop), 2–3 s. Sigh under it. |
| Honestly? This one stuck with me. | One chip alone, top-down, warm grade, slow drift. |
| Once a chip is sold, it's very, very hard to follow what it trains next, you know? | Code graphic: the chip moves along a line from box to box (maker, seller, buyer...), and the line goes faint. |
| So when a company says, um, "we followed the rules," ask one more question: | The line runs off the edge of the frame. |
| and then where did it GO? | The camera follows it into empty space; hold. |
| Follow for more AI, explained like this. | The 16-chip grid returns, mirroring frame one. |
| Because it all started with... | Push into the grid; cut on "with" straight back to frame one. |

## Fact check

| Script says | The source says | Source |
| --- | --- | --- |
| Sixteen Nvidia A800 chips; a hundred and fifty days of training | "The experiment was conducted over 150 days using 16 NVIDIA A800 GPUs (80GB)" (section 3.1) | Chang Guang and Jilin University, "CGEarthEye", arXiv 2507.00356, 1 Jul 2025 (read) |
| Its own scientists put a paper online | Authors from Chang Guang Satellite Technology Co., Ltd and Jilin University | same paper (read) |
| A huge fleet of camera satellites | Jilin-1 is "the world's largest sub-meter-level commercial" remote-sensing constellation, operated by Chang Guang | same paper (read) |
| Its AI reads their photos: buildings, cranes, what changed | Tested on building extraction, crane detection and building change detection (section 4.6) | same paper (read) |
| The US says that company photographed American bases for Iran | Chang Guang "has collected satellite imagery of U.S. and allied military facilities to support Iranian imagery requests during Operation Epic Fury" | State Department fact sheet, 8 May 2026 (read on IranWatch's copy; state.gov page to be saved for the shot) |
| Nvidia built them to fit the US rules for China | Nvidia, Nov 2022: the A800 is "another alternative product to the Nvidia A100 GPU for customers in China" that meets the US test for reduced export control | Nvidia statement to Reuters, Nov 2022 (reported) |
| The US blocked them in 2023 | **GAP.** Reported by CNBC ("placed under export controls in 2023") and others; read on CNBC's page or Nvidia's 8-K of Oct 2023 before voicing | CNBC, 3 Dec 2026 |
| Leaked Iranian documents, reported by the FT: IRGC bought a Chinese satellite and used it to watch US bases before and after strikes | FT: TEE-01B was acquired by the IRGC Aerospace Force after launch from China (late 2024); images taken in March before and after drone and missile strikes. Reuters could not verify | Reuters report of the FT story, 15 Apr 2026 (read via Business Recorder and Geo); FT itself is paywalled |
| CNBC says it came from that same network | **GAP.** Reported that CNBC ties the chips to TEE-01B, a Jilin-1 satellite. Note: the FT named Earth Eye Co as its builder; the wording must follow CNBC's page | CNBC, 3 Dec 2026 |
| "Terrible, sir." / "I don't know." | **GAP.** Sen. Banks asked how it made him feel: "Terrible, sir." Asked how it happened: "I don't know. It is possible that old chips are used in certain circumstances." | Senate Banking hearing, 3 Dec 2026 (reported by several outlets; check on the hearing video) |
| Even CNBC calls that unclear | **GAP.** CNBC said it remained unclear whether the Nvidia-trained model analysed the specific images linked to the attacks | CNBC, 3 Dec 2026 (reported by Gulf News) |
| Nvidia says its chips reached China legally | **GAP.** Nvidia told CNBC the A800 is four generations old, not sold since 2023, and reached Chinese customers in line with US export rules | CNBC, 3 Dec 2026 (reported by several outlets) |
| China called the satellite story fabricated | China's foreign ministry to Reuters: "some forces have been keen on fabricating rumours and maliciously associating them with China"; spokesperson Lin Jian called the reports "purely fabricated" | Reuters, 15 Apr 2026 (read via Prothom Alo and Financial Express) |

Left out on purpose: the satellite's price (only seen on an aggregator), the base names and damaged aircraft (not read on a primary page), Tesari (the firm that found the documents: one more name), the Houthi claim in the fact sheet, Huang's wider testimony about smuggling, the paper's line about "national security surveillance" (cut for length), and when the chips were bought (unknown; Nvidia's side is given instead).

## Pitches not picked (8 Dec)

- **1. The lawyer whose phone did the talking.** Tom Applewhite read AI answers in a federal court in Illinois (Huffman v. U.S. Steel); Judge Nancy Rosenstengel's order has a footnote for AI agents and she banned AI while arguing. Sources: the order (30 Nov), Reuters, TechCrunch (1 Dec).
- **2. An $89,000 robot nanny on Fifth Avenue.** Faraday Future's Futurist walked Fifth Avenue on 3 Dec, pitched as a parenting assistant and future café worker; about a dozen sold. Sources: AFP, Euronews, Faraday Future.
- **3. The real woman behind Emma.** Courtney Goffney on licensing her face to Nuance Labs (Newsweek). A follow-up to #21.
- First round (8 Dec), turned down as not interesting enough: the CIA/ARTEX hack, AI cracking encryption, YouTube's AI-music payouts.
