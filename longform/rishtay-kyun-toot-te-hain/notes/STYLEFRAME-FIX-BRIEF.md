# Styleframe fix brief — Asad's verdict 2026-12-10 01:36 GMT

Asad: "Styleframe is not good! Some urdu words are not completely visible like 'Q' in title is half cut from above. And house illustration is somehow good but the ingredients are not i wanted, Mian bewi, or any character should be illustrated very well, and life style of instagram videos should be hi fi of rich people video"

Muse zoom-check of hook.png title confirms it: Nastaliq shaping is broken — letters disconnected/misjoined (کیوں، ٹوٹتے render in pieces), tops/dots clipped. This is a text-shaping + line-box failure, not a style choice. Muse's earlier PASS missed it at contact-sheet size — QA from now on includes a 200% zoom check on every Urdu text element.

## Fix 1 — Urdu typography (all frames, captions included)
- Render Urdu with a proper Nastaliq shaping engine (Noto Nastaliq Urdu or equivalent), letters correctly joined, nuqtas/diacritics intact.
- Line-height ≥ 2.4× font size for Nastaliq; top/bottom padding so ascenders (ٹ، ق، ک tops) and dots never clip; title safe margins on all sides.
- QA gate: every Urdu word checked at 200% zoom — fully visible, correctly joined, no floating fragments. Any clipped or broken word fails the frame.

## Fix 2 — Pressure house: real Mian Biwi characters
- Keep the house concept (Asad: "house illustration is somehow good"), replace the ingredients.
- Centre: a well-illustrated Pakistani couple — Mian and Biwi — detailed, warm, premium illustration (faces, expressions, clothing: shalwar kameez / dupatta), sitting together at a small table with the chai cup between them. They are the heart of the frame, large and clear.
- Around them, the pressure elements as illustrated, labelled elements (not plain orbs/thin rings): Ammi ki raaye (mother figure at the door), behen ka mashwara (sister on phone), susraal ki umeedein (family expectations), plus support element (sahara). Urdu labels large enough for phone size.
- Warm interior light, textured walls/floor, soft shadows. The crack stays on one wall. No empty chairs as the "couple".

## Fix 3 — Reel side: hi-fi rich lifestyle
- Left side (reel life) must look like rich people's Instagram lifestyle videos: luxury penthouse/restaurant dinner, designer outfits, luxury car, skyline (Dubai-style), jewellery, perfect rich couple aesthetic — glossy, hi-fi, aspirational. Illustrative B-roll style, no real influencers, no identifiable real faces, generic UI (no "Reels" text, no platform logos).
- Right side (real room) stays a simple middle-class room at night — two chairs, one glowing phone/cup — so the contrast hits harder. Lift brightness slightly for phone viewing.

## Keep
- Hook cup and recap gold cup compositions (fix only the Urdu title typography on them).
- Evidence card (real Tribune capture swap still required before render; check 17 vs 18 Jun 2025 date on capture).
- Brand colours, caption style (with Fix 1 shaping), extreme visual bar.

## Deliverables requested from Claude
Revised styleframes: hook (fixed title), house v2 (Mian Biwi), split v2 (rich reel life), plus recap/evidence only if typography touched them. New contact sheet. Stop for approval before motion test.
