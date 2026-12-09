# One AI Trick: Shorts studio

This repo makes the vertical Shorts for **One AI Trick** (@oneaitrick): AI explained through short stories and examples, posted on YouTube Shorts, TikTok and Instagram Reels.

**History is part of One AI Trick, not a separate channel (the creator's decision, 8 Dec 2026).** History stories and "what if" history videos (started with "Wake Up In… the Great Pyramid", 7 Dec) post on the same accounts in their own playlist. They keep the channel's rules (true sources, the creator's voice, the clean template) plus their own: the recurring 3D hero (`characters/hero.json` in the history workspace) as still renders with camera moves, and a different kind of story each time. Their pitches are history topics, not the three AI-news pitches.

Read `README.md` before building anything. It has the full pipeline, commands, style rules and known gotchas.

## Where things live

- **Content Hub** (a Claude doc): https://claude.ai/artifact/4jAqayBZERE2sH6SkepU5Q. Read its Overview for the brand kit and visual playbook. **From 8 Dec 2026 (the creator's rule, to save tokens) it is not edited per short:** no new tabs, tracker rows, log rows or scorecards. Edit it only when the brand kit itself changes. There is one hub; never start a second.
- **What is kept up to date:** the brand kit, the instructions (this file, README.md, MOTION.md, and the project instructions, via the creator) and the skills. Nothing else is tracked.
- **This repo**: the sources. Each short's `shorts/NN-slug/` folder holds its brief, script, material, build notes and upload pack.
- **Finished files** (MP4 and phone copy, cover, SRTs) go to the creator as files, never into git.

## Every short, step by step

Before writing anything for a short (pitch, script, scene sheet), read this file, `README.md`, the hub's Overview (brand kit) and the repo folders of the last two shorts. Then write it the way those were written.

Ask the creator before you pick a topic, use ElevenLabs for anything, spend vidIQ or HeyGen credits, post or publish anything, or delete files.

**From 8 Dec 2026, the creator's strict rule (it overrides every "no sign-off" line below, in MOTION.md, the hub and the project instructions): never start any ElevenLabs generation without asking the creator first and getting a yes.** That covers voice, music, sound effects, images, clips and transcription, for Shorts and long-form alike, even within budget. Check the balance (`account_get_usage`), price the batch with `estimate_only`, then ask with the credit cost and wait. Once a topic is picked, the script is written without sign-off; then stop and ask before the voice.

1. **Pitch.** From 6 Dec 2026 topics come from what people are already talking about, never from papers or research (the paper-led shorts didn't get views; a paper can only be evidence inside a story). Each round, one pitch from each of:
   - **the most controversial AI news** of the last 7–14 days: a lawsuit, a scandal, a backlash, a ban, a firing, a safety failure, a fight between companies or with a government;
   - **the most important technology news or invention**: a launch or breakthrough that millions of people will use, pay for or feel;
   - **the biggest buzz in AI or tech right now**: what is spiking on Google Trends, YouTube, TikTok, X, Reddit and Hacker News this week.

   Check the trend signals every round with free sources (Google Trends daily and 7-day, Google News, Reddit's r/technology, r/artificial and r/singularity, Hacker News, YouTube and X search). vidIQ's rising keywords and outliers cost 5 credits a call: use them only when the creator has said yes. Each pitch gives a one-line hook, the real thing that happens in one plain sentence, who it happens to, the trend signal (what shows it is hot, with a date), the controversy or stakes, the primary source (the company's own post, the filing, the official statement or the original report) and why it matters in any country. Frame it around a mystery or what's at stake for ordinary people (money, family, privacy, safety, jobs), never the technical term. In a controversy, say what is alleged and what is proven, give the other side's answer (the company's statement or a named critic), and leave the verdict to the viewer. Wait for the pick.
2. **Folder.** Once a topic is picked, add `shorts/NN-slug/` (no hub tab, no tracker row).
3. **Script.** In `BRIEF.md`, in this order:
   - the title, then the date · creator byline;
   - a bold status line (what is waiting, and for whom);
   - `## The story`: Hook, The real thing (said plainly), Whose story, Evidence, Twist, Catch, Takeaway, Hidden word, First frame;
   - `## Script vN (N words, about N s)` as a code block;
   - from #18, `## Script with pictures`: a two-column table (Spoken line | On screen and sound), one row per sentence, a new visual cue at least every 4 s, so no line is talk over a still picture;
   - `## Fact check`: a table (Script says | The source says | Source), then a "Left out on purpose" line.

   Add the pitches not picked at the end of `BRIEF.md`, and put the tagged lines only in `script.txt`. No sign-off on the script, but ask the creator before generating the voice (8 Dec rule above). A rewrite is v2, v3… and the old version stays in git history.
4. **Voice.** Only after the creator says yes to the priced estimate, generate it with the ElevenLabs connector (`creative_generate_speech`, model `eleven_v4`) in the creator's Professional Voice Clone "Asad Mehdi" (`lJwUPShfTLtDI5ZInSkd`; the Instant clone `GikVzLs4gqx07FuQ5OmI` is the fallback), with `script.txt` as the prompt. On 6 Dec the Professional clone failed with "not fine-tuned and cannot be used" (the failed takes were not charged): use the Instant clone until the creator finishes its fine-tuning in ElevenLabs. A failed run shows only in `creative_get_flow_run_status`, so check it once a minute after starting the voice. **Always generate one take only (`generations_count: 1`), never two (the creator's rule, 8 Dec 2026).** Never call it again to retry without the creator's yes. Check the take matches the script word for word (align it locally with `tools/align.py`; ElevenLabs transcription only with a yes) and pin it on the flow (`creative_add_flow_asset_node`). The files live on elevenlabsusercontent.com, which this workspace could not reach on 6 Dec: until that domain is allowed, ask the creator to download the pinned take (and every other ElevenLabs file) from the flow link and attach it. Gemini TTS only if the creator asks for it.
5. **Scene sheet and material.** From the take's word timings, write the scene table (# | Time (s) | Line | What moves | Into it | Source), with a real page, logo, clip or graphic for every line, and the material table (Need | File name | What | Link), each row marked NEEDED, OPTIONAL or DONE, in `MATERIAL.md`.
6. **Build** with README's pipeline. Put the notes and rebuild commands in `BUILD.md`.
7. **Deliver** the MP4 and phone copy, the cover, the English SRT and the es, pt, hi and id SRTs. Put the upload pack in `UPLOAD.md`.
8. **Push** sources straight to `main`, with no pull requests. Commit message: `Short #NN 'Title': what changed`.
9. **Analytics** only when the creator asks: read their screenshots or Windsor.ai and say what to change next. No scorecard upkeep.

Script standards, on top of the Rules below:

- Length: 60–90 s unless the creator asks for longer (#15 ran 2:56). The best-held shorts are 84–87 s, and retention falls apart past 110 s. Never go past 3:00. #18 tests a 45–60 s package (hub Experiments): the 2-minute shorts keep only 10–25 % of viewers for their last 15 s.
- The first frame shows the claim. Seconds 4–12 carry the conflict and why it matters, never definitions or backstory (that is where the $1M math and brain-research shorts lost a quarter of their viewers). By 0:10 the viewer knows the real thing that happens, said plainly, and whose story it is. Add a twist every 15–20 s. Include the catch: what the headline leaves out. End on something the viewer can do or say.
- Read every number and quote on the primary page: the paper, the official post or the filing. A search snippet or press summary is not a source. Anything not yet read there goes in the fact-check table marked as a gap, and is settled before the voice is made.
- A company that is named gets its logo on screen. Real news gets real footage or real documents, never generated stand-ins. A page is proof, not reading: one sentence on a dark card, 2–3 s, with the result carried by a chart or counter (MOTION.md, "Proof on screen").
- From #21 (the creator's rule, 6 Dec), the picture follows the voice: every Eleven v4 emotion tag is a mood in the edit list, and the grade, motion, captions, transitions and score turn suddenly on the first word of each new tag, with a hit on the change (MOTION.md, "The picture follows the voice").
- From #18, the visual, motion and sound techniques from YouTube's retention notes (12 Nov) are in MOTION.md: threat vs normal colours, keyword pops, a 0.2 s zoom into the conflict, odometer numbers, the 60/40 split for abstract parts, a sub-bass hit on the open, tactile UI sounds, deeper music ducking, and an end card over the mirrored first frame so the short loops.

## Long-form podcast breakdowns (v2, from 8 Dec 2026)

The creator's format for videos of 10 minutes or more, updated to v2 on 8 Dec 2026 (the hub tab "Long-form podcast breakdowns" holds the same rules in full). Where it clashes with the Shorts steps and rules (news pitches, 60–90 s length, the natural-voice caps, the clean template's no-overlay rule, the hidden word and loop line, ElevenLabs music, sound effects, images and clips), this section wins for long-form. Shorts are unchanged.

- **The one rule:** real material carries the story; code-drawn graphics support it and never replace it. A beat about a real person, place, document, product or event shows the real photo, page, logo, footage or data. Emoji, cartoon icons and generic illustrated scenes are never the main visual for a real beat; 3D Fluent art only as a small accent (a prop in a diagram, an icon in a card), never the scene or a stand-in for a real person.
- **Topic:** one episode of an expert podcast (The Diary of a CEO, Raj Shamani's Figuring Out and shows like them). The creator sends the transcript, and that is the topic pick: no pitches.
- **Script:** natural speech modeled on the host and guest, Eleven v4 tags wherever the mood changes, every idea landed in the viewer's life, a real-life example for every term, evidence shown on screen as it is said (a claim with no evidence is flagged, not presented as proven), never an invented experience for the creator's voice. No hidden-word line or loop-back; close on the credit and a subscribe call to action.
- **Structure:** cold open 0:00–0:30, setup to 1:30, 5–7 chapters, recap, close. About 150 words a minute: 1,600–2,000 words, 11–13 minutes. Every chapter: an explainer motion graphic, evidence (real page or animated chart) and a real-life example scene; a twist or reset every 15–20 s. Name the show, host and guest in the first minute; episode link in the description.
- **Materials:** list every supplied asset in `MATERIAL.md` chapter by chapter; each is used on screen or listed unused with a reason. Missing files: say so and stop before rendering, never stand-ins. Evidence beats use real assets (proof page = one highlighted sentence on a dark card for 2–3 s). The guest's introduction uses the episode's own cover or frames, never a studio still from another episode with a different guest (FO591 correction, 8 Dec). Generated media is labelled `AI ILLUSTRATION`; illustrative B-roll keeps its tag and warnings. Numbers keep their source's exact scope.
- **Look:** the Shorts system at 16:9: `#0B0C10` background, `#14161D` cards, `#F5F5F2` text, lime `#C8FF4D` for the one thing that matters, blue `#7CC4FF` context, amber `#FFB547` the catch, pink `#FF7AC6` examples, red `#FF6B6B` danger. Inter 900 uppercase headlines, JetBrains Mono labels, karaoke captions (active word lime, emphasis words in a lime box with a soft pop). At most the caption plus one number, label or proof card. Chain diagrams, data charts, pinned maps, timelines, kinetic type, odometers, logo draw-ons. The show's logo when named; a name card when the guest is quoted; no numbered boxes or chapter trackers (chapters as description timestamps).
- **Motion:** every visual holds at least 2 s, something moves in every line, a new visual or angle every 2–4 s, no near-empty frame. Each mood tag changes grade, accent, transition and score energy with a hit; transitions by meaning; effects stay inside the stage (no full-frame flashes).
- **Sound:** score 18–20 dB under speech, flaring in pauses; SFX 12–14 dB under the voice; a sound on every visual hit; sub-bass under the cold open; one silence before the biggest reveal; music changes per chapter. Final mix −14 LUFS and true peak ≤ −1.5 dBTP, both measured on the file.
- **Media:** ElevenLabs makes only the voiceover (step 4's rules; ask first with the credit estimate, one take, stop if the cost comes back higher; no new voice work when approved takes exist). Everything else is free: code, Canva, real footage, pages and logos, our synth tools and the CC0 library. Episode clips stay short (copyright and reused-content risk).
- **QA and delivery:** `npx hyperframes check`, snapshots of every scene and ±0.1 s around every cut, fixes before the one render; frame-check the rendered file; captions spot-checked against the audio. 16:9, 1920×1080, 30 fps. Deliver the master MP4 and phone copy, thumbnail (channel system), EN/es/pt/hi/id SRTs, UPLOAD pack and the material-coverage table (chapter × asset × timestamp, or unused + reason) as files; sources in `longform/<slug>/` (BRIEF.md, script, PICTURES.md, MATERIAL.md, BUILD.md, UPLOAD.md). Nothing posts without the creator's approval.

## Layout

- `tools/`: voice alignment, captions, SRT, 3D art fetch/upscale, music, SFX, mix
- `template/`: the HyperFrames composition every short starts from (Short #1's 14-scene build)
- `library/3d/`: upscaled 1024 px 3D art. Reuse it before fetching or upscaling anything new
- `brand/`: logo, profile image, cover template
- `shorts/NN-slug/`: one folder per short (e.g. `shorts/02-…/`) holding script, `words.json`, `captions.js`, `index.html`, `sfx.json`, `music.json`, SRT and cover
- `longform/<slug>/`: one folder per long-form video, same files plus `PICTURES.md` (the script with pictures)

## Rules

- **From 8 Dec 2026, the clean template (the creator's rule after the "Wake Up In Egypt" pilot; it applies to the AI shorts and the history playlist, and overrides anything below, in MOTION.md, the hub or the project instructions):**
  - The picture is clean shots, one after another, and the only thing laid over them is the word-by-word captions. No @handle or channel name, no labels, word pops, source chips, proof cards, counters, bars, trackers, progress lines or end cards. Sources go in the description and the pinned comment.
  - Shots can be footage, real pages, Canva designs and animated Canva slides (the Canva connector), or graphics drawn in code (HTML canvas or HyperFrames). A graphic or a logo that is the shot itself is fine; anything stacked on top of a shot is not.
  - Fast to make: every shot renders in minutes. No hours-long 3D renders; a 3D character appears as still renders animated with camera moves in code.
  - Clear, clean takes: each shot holds at least 2 s, with one simple transition per cut. Grade, music and sound still follow the voice's mood (the #21 rule).
  - Because nothing but captions is on screen, the hidden-word ending is off until the creator brings it back. The script ends on "Follow for more AI, explained like this." and the loop line.
- **From 8 Dec 2026, staying clear of YouTube's demonetisation labels (the creator's rule, from a Dec 2026 review of 15 faceless niches hit for "generic or repetitive" and "unsatisfying or off-putting" content; the reviewer judges the channel page, so every video must look like nobody else's):**
  - Clean is not the same. Every video gets its own visual idea (a different mix of footage, pages, Canva designs, code graphics or the 3D hero). Never the same run of slides from one video to the next, and never a slideshow of stills with a voice over them.
  - Vary title shapes. No two videos in a row use the same title formula (a question, a claim, a number, a name, a "what if"), and no fixed series template in every title.
  - Hooks are strong but true. No shock opening, bait title or thumbnail the story doesn't pay off.
  - History playlist: the recurring 3D hero in every episode (still renders with camera moves), real sources and a real twist, the creator's voice, and a different kind of story each time (survival, a real close call, a what-if, a person's story). Not one "Wake Up In…" formula forever.
  - Keep the proof that a person made each video: script versions in git, the fact-check table, BUILD.md and the ElevenLabs flow. Never delete them; they are what gets a channel reinstated on appeal.
- Story first, never an information dump. 60–90 s unless the creator asks for longer (see Script standards). Something moves on screen in every line, and every cut has a transition.
- The voice is the creator's own cloned voice in ElevenLabs, generated by Claude from #21 (so the AI labels stay on). Video timing follows the kept take, aligned word by word.
- Before rendering, check `npx hyperframes check` and snapshot contact sheets of every scene **and** ±0.1 s around every cut. Fix anything cramped, overlapping or empty.
- Render with `-f 30 -q high`. Verify the MP4: 1080×1920, 30 fps, −14 LUFS. Look at frames pulled from the file itself.
- Keep the session active while a render runs (watch it with a monitor). An idle session once killed a background render.
- Commit sources and new library art. Never commit MP4, WAV or model weights. Deliver those as files.
- No ads, pop-ups, cookie banners, subscribe boxes or browser chrome in any PDF, page crop or screenshot we show. Ask for pages saved from Safari Reader (or the site's print view), check every crop at full size, and crop past or recapture anything that slipped in.
- Real photos: the workspace can't download from Unsplash, Pexels or Hugging Face. Ask the creator to attach them. Never work around a network block.
- Credit "3D art: Microsoft Fluent Emoji (MIT licence)" in every YouTube description that uses it.
- From Short #7: at most 10 generated videos and 5 generated images per short. Everything else is stock (Pexels, Pixabay, Unsplash, Mixkit, Coverr), public-domain or Creative Commons footage, screen recordings, screenshots and our own graphics. The Content Hub's "Visual playbook" lists the techniques.
- Scripts from #21 (6 Dec 2026) are written the way people really talk, measured from three real interviews and a podcast the creator shared. The hub's "Natural voice scripts" tab holds the full table, the tag list and the script-writer prompt. In a 60–90 s short, at most:
  - 2–3 small-word repeats ("the the", "and and", "that's, that's"), on the small word right before the word that carries the idea, never on the key word, a name or a number;
  - one doubled word for emphasis ("very, very", "no, no"), one "um" after a comma at the start of a phrase, one "you know", 1–2 hedges ("I think", "honestly"), 0–1 "like," as a filler;
  - one question the voice answers straight away, one signpost ("Here's the weird part:"), 0–1 acted-out thought framed as "you", 0–1 run of three, 0–1 mid-sentence restart;
  - sentence shape: about 1 in 4 has 5 words or fewer, 1–2 longer run-ons joined with "and", about 1 in 3 starts with "And", "So" or "But", 2–3 questions;
  - Eleven v4 tags: an emotion or delivery tag where the mood changes (about one per paragraph, it holds until the next), 1–2 reactions ([laughs] or [chuckles]; at most one of [sighs], [exhales], [gasps], [clears throat]), [short pause] before a reveal, [long pause] and [whispers] at most once each, and one CAPS word per paragraph;
  - the hook, every name and number, and the last three lines (hidden word, "Follow for more AI, explained like this.", the loop line) stay clean.
  This replaces the #7 rule of a tag on almost every line.
- Scripts from #18 are spoken, not written (YouTube's script notes, 12 Nov):
  - three beats: the paradox hook (0–3 s, one sentence: an anomaly or a high-stakes question); rapid escalation (the obstacle, the data and the tension, no background); the takeaway that rolls back into the hook;
  - about a 6th-grade reading level: short sentences (about 12 words, one breath), active voice, no essay words ("Furthermore", "In addition", "It is important to"), no buzzwords;
  - natural turns a narrator would say: "Here's the weird part:", "Wait, how does that work?";
  - from the source, find the single most surprising finding for an everyday person, and explain what actually happens in plain words, the way you would tell a friend (see the 16 Nov rules below: no stand-in pictures);
  - before voicing the script, read it at speaking speed: split any sentence that runs out of breath, and cut any sentence that only gives background.
- The skills in `.claude/skills/` (HyperFrames, motion graphics, sound effects) are technique libraries. Read `MOTION.md` before animating anything; this file, README.md and the project instructions decide the workflow. `.claude/skills/README.md` lists where they clash with our rules. Before hand-building a transition, title or chart, look for a block in `hyperframes-registry`. Every short gets a sound pass with the `sound-effects` skill's CC0 library on top of our own SFX, uses `MOTION.md`'s signature visuals, and passes its quality pass (choreography, motionmaxxing taste and render gates, `review-animations`, an independent critic) before the full render.
- From #9: the first 1–2 seconds lead with the surprising result or a high-stakes question (the brain-research short held 70.8%), never background, a greeting or a slow title card. Every script runs Hook → evidence → twist → takeaway, 60–90 s. Story-led explainers, not how-to tutorials.
- From #12, the hidden word: every short hides one on-screen word that the voice never says. The line before "Follow for more AI, explained like this." is "There's one word in this video I never said out loud. Spotted it? Comment it." From #18 (the creator's pick, 12 Nov) these two lines are no longer the end: one last line follows them and rolls straight back into the hook, so the short loops when spoken (e.g. "So next time your phone rings and it says Mom…" into "Nearly one in three people…"). The video cuts on that last word.
- From #17, engagement means the viewer can follow and remember the whole story, not fast cuts: every visual holds at least 2 s, one new thing at a time, and the last frame mirrors the first. (The chapter tracker, pinned-fact boxes and pin recap from MOTION.md's "The storyboard" are dropped: see the 16 Nov rules.)
- From 16 Nov 2026 (the creator's review of what killed views; these override anything above, in MOTION.md or in the project instructions):
  1. No on-screen numbered boxes, chapter trackers or pinned-fact columns that keep track of the narration.
  2. The script sounds like a real person talking from experience, not generated narration: feelings, reactions and thinking out loud ("I didn't believe it either.", "Honestly? This one got to me."), and real people's documented stories in their own words. Never invent an experience for the creator's voice: ask for theirs, or tell a documented person's story and say who they are.
  3. Explain the real thing itself, plainly, as it happens. No stand-in objects or metaphors (the coin, the training wheels, the hospital).
- Full videos (YouTube long-form) follow "Long-form podcast breakdowns" above from 8 Dec 2026. A Short is cut from one only when the creator asks.
- From #20 (27 Nov 2026), the channel focuses on brands, so brands see the work and pay for videos like it:
  - each short is the true, sourced story of one brand's AI (what the brand did, who it happened to, the catch), pitched as three ideas for the creator's one tap; from #21 the topic rules in step 1 decide the story, and a brand leads it whenever the news is about one;
  - visuals look like UGC told as a whole story: phone-in-hand shots, a thumb scrolling real pages, phone-style captions, handheld sway, more sound effects and our own background score (never the brand's music);
  - the brand's own footage, pages and logo carry every brand picture; generated clips are only generic phone and room shots with no logos, within the limit of 10;
  - it stays narration with AI labels on, never a fake first-person review or testimonial; a sponsored video is marked #ad / paid partnership.
- From #21 (6 Dec 2026), Claude makes the media in ElevenLabs (the connector is in this session). From 8 Dec 2026 every generation needs the creator's yes first, with its credit estimate (the strict rule at the top; it replaces the old "no other sign-off"):
  - voice: step 4 above;
  - score: one instrumental track per short from ElevenLabs Music (`creative_generate_in_flow`, node `music`, model `eleven_music_v2_5`), prompted by sound only (genre, mood, instruments, tempo, how the energy moves), never a named artist or the brand's music; the CC0 library and our synth tools stay for extra hits;
  - sound effects: ElevenLabs (`creative_generate_in_flow`, node `sfx`, model `eleven_text_to_sound_v3`), one clear sound per prompt, on top of the CC0 sound pass;
  - images and clips: within the limits of 5 images and 10 clips; Veo 3.1 Lite by default (`veo-3.1-lite-generate-001`, 9:16, 8 s), Veo 3.1 Fast only for a hero shot, an image as the start frame when a look must hold across shots; generic phone, room and street shots only, never a logo, a real person or a stand-in for real news;
  - one flow per short (`creative_create_flow`), named for the short, so every take sits in one place for the creator;
  - set node parameters before running (read `creative_get_model_schema` first): a music node defaults to lyrics "auto" with vocals, so set `lyrics_type: instrumental`, `instrumental: true` and `duration_seconds`; a Veo node defaults to 16:9, so set `aspect_ratio: 9:16`, `duration_secs: 8`, `resolution: 1080p`, `generate_audio: false`. The convenience tools (`creative_generate_video`, `creative_generate_in_flow`) take no parameters: create the node with `estimate_only`, `creative_update_node` it, then `creative_run_flow_nodes` (#21 lost one 900-credit score to the vocal default);
  - estimates on 6 Dec: voice about 1 credit a character for one take (a 13-minute long-form voice is about 11,700), a score about 1,650, a sound about 55, an image about 190, a Lite clip about 2,400, a Fast clip about 7,300. The Creator plan gives about 166,000 a month.
- From #17, titles are written for the person searching: the human stakes, never the technical term. The YouTube title (main keyword in the first 40 characters) and the description's first line answer a question people search ("how to tell if it's really Mom calling"), then the hook follows. The Shorts feed still brings about 90% of views, so the first 2 seconds matter most (hub Overview, rule 9).
- From #14, one short per episode, posted as it is on YouTube, TikTok and Instagram. No carousels, no Trial Reel variants and no Instagram-only posts (the creator dropped them on 30 Oct).
- No face on camera for now.
- From #13, every short is made for a worldwide audience, not just the UK:
  - Pick stories that matter in any country: global tools (ChatGPT, Gemini, WhatsApp, Gmail), studies with worldwide results. A one-country story only when the mechanism happens everywhere; name the country once, as one example.
  - Plain international English that non-native viewers follow: short words, no idioms or slang, US spelling on screen (math, color). Say "phone", "mail", "mom or dad"; avoid local institutions (NHS, ICO, Parliament) unless the story needs one, then say what it is in a few words.
  - Money in US dollars, or no currency at all. Numbers rounded and said simply ("about one in eight").
  - Every key idea readable from the picture alone, so it lands even with the sound off or for a weaker English speaker.
  - Titles and hashtags in plain English with no local references. Upload translated title, description and subtitles (Spanish, Portuguese, Hindi, Indonesian) for every short.
  - Post at about 14:00 UTC (US morning, UK afternoon, India evening).
