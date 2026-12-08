# Short #22: Sixteen chips

8 Dec 2026 · Asad Mehdi (One AI Trick), written with Claude

**Status: delivered 8 Dec: renders/short22-sixteen-chips.mp4 (2:40.7, 1080x1920, 30 fps, -14.0 LUFS, -1.5 dBTP) and the phone copy, cover, SRTs in 5 languages, UPLOAD.md. Waiting for the creator to post (14:00 UTC) and to confirm the source of the Chang Guang HQ photo.**

Picked from the second pitch round of 8 Dec (the backup slot: the most controversial AI story of the last two weeks).

## The story

- **Hook:** "Sixteen Nvidia chips trained a Chinese company's AI. And the US says that company photographed American bases... for Iran." Every word of it is on a primary page (the company's own paper, the State Department's fact sheet).
- **The real thing (said plainly):** a Chinese satellite company trained the AI that reads its satellite photos on 16 Nvidia chips, wrote that down in a public paper, and the US government says the same company photographed American bases for Iran during this year's war.
- **Whose story:** Chang Guang Satellite Technology; Nvidia and its CEO Jensen Huang; the US troops at the bases; Iran's Revolutionary Guard (IRGC).
- **Evidence:** Chang Guang's paper on arXiv (1 Jul 2025); the State Department fact sheet (8 May 2026); the Financial Times' leaked-documents report (15 Apr 2026, via Reuters); CNBC's report (3 Dec 2026); the Senate Banking hearing (3 Dec 2026).
- **Twists:** ~0:13 the proof came from the company itself; ~0:22 the chips were legal when made; ~0:30 Iran's IRGC bought a satellite (FT), and CNBC ties it to the same network; ~0:45 the real Senate clip, voice silent: Huang says "Terrible, sir." and "I don't know."
- **Catch:** no report shows this AI looked at the attack photos (CNBC calls that unclear); Nvidia says the chips reached China legally; China called the satellite story fabricated.
- **Takeaway:** once a chip is sold, it is very hard to follow what it trains next. "We followed the rules" is not the end of the story; it's where it starts.
- **Calls to action (no question at the end, the creator's rule of 8 Dec):** share ("Send this to someone who thinks a chip is just a chip."), follow, then the loop line.
- **Hidden word:** off (clean template, 8 Dec).
- **First frame:** sixteen real Nvidia A800 chips in a 4×4 grid, seen from straight above. The claim is carried by the voice and the captions only.
- **Visual idea (its own, for the demonetisation rules):** "Seen from above". Every shot looks straight down, the way a satellite does: the chips, the paper, the satellite photo of a base, the globe with the orbits. The Senate hearing is the only shot at eye level, so Huang's answer lands as the one human face in the film.
- **Titles:** short title "Sixteen chips" (a number; #20 and #21 were "The ... that ..." shapes). YouTube title (search question, keyword first): "How did Nvidia chips end up helping Iran watch US bases?"

## Script v3 (321 words of voice, about 2:00, plus the 45 s Senate clip: about 2:45 in all)

v3 (8 Dec): after reading CNBC's page and the FT text. Added the company's own "global database of key military targets" filing (quoted by CNBC), the "not to a military buyer" rule, the five damaged refueling planes (FT). The catch now says what the sources say: the FT names a different builder, Earth Eye, for the satellite; CNBC never says the AI looked at the attack photos, and it says the purchase date of the chips is unclear. "Fabricated" became "untrue" (CNBC's word). v2 added the real clip and the call-to-action ending. v1 and v2 are in git history.

Tagged lines are in `script.txt` (voice only). `python3 tools/script_check.py shorts/22-sixteen-chips/script.txt` passes.

```
Sixteen Nvidia chips trained a Chinese company's AI. And the US says that company photographed American bases... for Iran.

The company is Chang Guang. It runs a HUGE fleet of camera satellites, and its AI reads their photos: buildings, cranes, what changed. So how do we know Nvidia's chips trained it? The company said so itself.

Here's the weird part: its scientists put a paper online, and and they listed EVERYTHING. Sixteen Nvidia A800 chips. A hundred and fifty days of training. 

And in a stock filing, the company says this kind of AI helps build "a global database of key military targets." Its own words.

Now, back THEN, those chips were legal to sell in China, as long as the buyer wasn't military. Nvidia built them to fit the the US rules. But the US blocked them in 2023.

Then it gets worse. Leaked Iranian documents, reported by the Financial Times, say Iran's Revolutionary Guard bought a Chinese satellite and used it to watch US bases before and after strikes. One strike in Saudi Arabia damaged five US Air Force refueling planes. And CNBC says that satellite came from Chang Guang's network. That same morning, a senator read the story out loud... to Nvidia's boss.

>>> REAL CLIP, voice silent (45.5 s): Senate Banking Committee, 3 Dec 2026. Banks: "This morning, an article appeared on CNBC..." reads the headline, "How does that make you feel?" Huang: "Terrible, sir." Banks: "How does that happen?" Huang: "I don't know. It just depends on what chips are used... we'll look into it and I'll come back to you."

But here's the catch. The Financial Times says a different company, Earth Eye, built that satellite. No report shows this AI ever looked at those photos. And nobody knows when the chips were bought. Nvidia says they reached China legally. And China called the satellite story untrue. 

Honestly? This one stuck with me. Once a chip is sold, it's very, very hard to follow what it trains next, you know? So when a company says, um, "we followed the rules," that's not the end of the story. It's where it STARTS.

Send this to someone who thinks a chip is just a chip.

Follow for more AI, explained like this.

Because it all started with...
```

The last line rolls into the hook ("...Sixteen Nvidia chips"), so the short loops. In the edit the voice take is cut after "to Nvidia's boss." and the clip goes in whole; its words get word-by-word captions from the clip's own transcript (the creator's SRT, checked against the video).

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
| That same morning, a senator read the story out loud... to Nvidia's boss. | CNBC's headline holds; on "to Nvidia's boss" a slow push toward the hearing room. Hearing room tone fades up. |
| (REAL CLIP, voice silent, 20-25 s) | The Senate hearing footage, eye level for the first time: Banks reads the headline, Huang answers "Terrible, sir." and "I don't know..." Clip audio at full level, score almost silent, captions from the clip's transcript. |
| But here's the catch. | Cut to black-red, the satellite photo frozen. Thoughtful grade. |
| No report shows this AI looked at those photos; even CNBC calls that unclear. | One sentence on a dark card from CNBC's page (the "unclear" line). |
| Nvidia says its chips reached China legally. | Nvidia's logo on its own, then the chip photo. |
| And China called the satellite story fabricated. | China's foreign ministry statement as reported (Reuters page crop), 2–3 s. Sigh under it. |
| Honestly? This one stuck with me. | One chip alone, top-down, warm grade, slow drift. |
| Once a chip is sold, it's very, very hard to follow what it trains next, you know? | Code graphic: the chip moves along a line from box to box (maker, seller, buyer...), and the line goes faint. |
| So when a company says, um, "we followed the rules," that's not the end of the story. | The line runs off the edge of the frame. |
| It's where it STARTS. | The camera follows it; the line lights up warm. |
| Send this to someone who thinks a chip is just a chip. | The single chip again, top-down, a soft "send" whoosh as it slides out of frame. |
| Follow for more AI, explained like this. | The 16-chip grid returns, mirroring frame one. |
| Because it all started with... | Push into the grid; cut on "with" straight back to frame one. |

## Fact check

All rows read on the page named, 8 Dec. PDFs from the creator's asset pack, kept outside git.

| Script says | The source says | Source |
| --- | --- | --- |
| The US says that company photographed American bases for Iran | Chang Guang "has collected satellite imagery of U.S. and allied military facilities to support Iranian imagery requests during Operation Epic Fury" | State Department fact sheet, 8 May 2026 |
| A huge fleet of camera satellites | Jilin-1 is "the world's largest sub-meter-level commercial" remote-sensing constellation, operated by Chang Guang; CNBC: "China's largest commercial satellite network" | arXiv 2507.00356; CNBC 3 Dec 2026 |
| Its AI reads their photos: buildings, cranes, what changed | Building extraction, crane detection, building change detection (section 4.6, figs 6-8) | arXiv 2507.00356 |
| Its scientists put a paper online; sixteen Nvidia A800 chips; a hundred and fifty days | "The experiment was conducted over 150 days using 16 NVIDIA A800 GPUs (80GB)"; Table 2 "GPU: 16× NVIDIA A800 GPU / 80GB VRAM"; authors at Chang Guang; submitted 1 Jul 2025 | arXiv 2507.00356, p.16 |
| A stock filing: "a global database of key military targets" | "In a stock exchange filing, Chang Guang says the technology 'serves as a critical component in building a global database of key military targets for the Jilin-1 system'" | CNBC 3 Dec 2026 (CNBC's translation of the filing) |
| Legal to sell in China as long as the buyer wasn't military | "legal to sell in China during parts of 2022 and 2023 for commercial use, but were prohibited to export if the end user was a military entity" | CNBC 3 Dec 2026 |
| Nvidia built them to fit the US rules | Nvidia, Nov 2022: the A800 is "another alternative product to the Nvidia A100 GPU for customers in China" that meets the US test for reduced export control | Nvidia statement to Reuters, Nov 2022 |
| The US blocked them in 2023 | "placed under export controls in 2023"; Nvidia has not sold it "since 2023, the year it was put under export controls" | CNBC 3 Dec 2026; BIS rule of 17 Oct 2023 |
| Leaked Iranian documents, reported by the FT: the IRGC bought a Chinese satellite and watched US bases before and after strikes | TEE-01B acquired by the IRGC Aerospace Force in late 2024; images "taken in March before and after drone and missile strikes" | FT, 15 Apr 2026 (Irish Times syndication) |
| One strike in Saudi Arabia damaged five US Air Force refueling planes | Prince Sultan Air Base imaged 13-15 Mar; "Five US Air Force refuelling planes were damaged" | FT, 15 Apr 2026; CNBC repeats it |
| CNBC says that satellite came from Chang Guang's network | "bought a satellite known as TEE-01B from the Jilin-1 network"; "The satellite was built by China's Chang Guang" | CNBC 3 Dec 2026 |
| That same morning, a senator read the story out loud to Nvidia's boss | CNBC published 6:00 AM EST; the hearing was "after this story was first published"; Banks: "This morning, an article appeared on CNBC" | CNBC; the Senate clip |
| The clip: "Terrible, sir." / "I don't know..." | Word for word in the clip and in CNBC's article | Senate Banking hearing video, 3 Dec 2026 |
| The FT says a different company, Earth Eye, built that satellite | "TEE-01B was built and launched by Earth Eye Co" (the State Department sanctioned The Earth Eye too) | FT, 15 Apr 2026; State fact sheet |
| No report shows this AI ever looked at those photos | Neither CNBC, the FT nor the paper says CGEarthEye processed the March images; the paper never mentions Iran or TEE-01B | all three, read in full |
| Nobody knows when the chips were bought | "It isn't clear when the chips involved in training the satellite's AI were purchased" | CNBC 3 Dec 2026 |
| Nvidia says they reached China legally | "The chips were delivered to customers in China in compliance with U.S. export controls" | CNBC 3 Dec 2026 (Nvidia's statement) |
| China called the satellite story untrue | "The Chinese Foreign Ministry denied the FT report, calling it untrue" | CNBC 3 Dec 2026; Reuters 15 Apr 2026 |

Left out on purpose: the satellite's price ($36.6M, FT; one more number), the full list of sites the FT says the satellite watched (on screen as a map only if it stays readable), Tesari and CapitalOnline's 20,000 GPUs (a second thread), Emposat, Huang's wider testimony, the Houthi and Russia sanctions history.

## Pitches not picked (8 Dec)

- **1. The lawyer whose phone did the talking.** Tom Applewhite read AI answers in a federal court in Illinois (Huffman v. U.S. Steel); Judge Nancy Rosenstengel's order has a footnote for AI agents and she banned AI while arguing. Sources: the order (30 Nov), Reuters, TechCrunch (1 Dec).
- **2. An $89,000 robot nanny on Fifth Avenue.** Faraday Future's Futurist walked Fifth Avenue on 3 Dec, pitched as a parenting assistant and future café worker; about a dozen sold. Sources: AFP, Euronews, Faraday Future.
- **3. The real woman behind Emma.** Courtney Goffney on licensing her face to Nuance Labs (Newsweek). A follow-up to #21.
- First round (8 Dec), turned down as not interesting enough: the CIA/ARTEX hack, AI cracking encryption, YouTube's AI-music payouts.
