# Styleframes (v2, 10 Dec 2026)

Five 1920×1080 stills: `hook.png`, `evidence.png`, `house.png`, `split.png`, `recap.png`, and `styleframes-contact-sheet.jpg`.

**v2 changes (Asad's fix round):**
- **Urdu type, every frame:** Noto Nastaliq Urdu shaped by Chromium's HarfBuzz, whole words only (never split into letters), solid fill (v1's gradient text clip cut the tops off tall letters like ک), line-height 2.45× with top and bottom padding, `lang="ur"` on every Urdu element. The hook title is on one line. Low dots between Urdu phrases are now a raised separator. The recap line follows script v2: «پانچ دراڑیں • تین سلوشنز».
- **House v2** (`illus/house.py` → `illus/house.svg`): an illustrated Mian and Biwi at a small table with the chai cup between them (`illus/people.py` draws the faces), Ammi at the door with her speech bubble, the sister on a video call, susraal's checklist with two in-law portraits above the roof, and sahara as the lit foundation with three medallions (children cared for, care in illness, a roof in hard times). The crack is on the left wall.
- **Split v2** (`illus/reel.py`): the reel is a rich-lifestyle illustration (penthouse terrace dinner over a night skyline, a couple in designer clothes seen from behind, jewellery glints), with two feed cards (a supercar, designer bags and a necklace). No real people, no faces, no brands, no platform names. The real room is the same 3D room, a little brighter.

QA: `qa_urdu.py` crops every Urdu element at 200% from the 2× render (`out/qa2x/`) for the zoom check.

Rebuild (fonts: copy NotoNastaliqUrdu.ttf, JetBrainsMono.ttf, Inter-Black/ExtraBold/Medium.otf into `fonts/`; `npm i three@0.170.0 esbuild@0.24.0`; Python Playwright and Pillow):

    (cd illus && python3 house.py && python3 reel.py)
    npx esbuild src/frames.js --bundle --format=iife --outfile=bundle.js
    python3 -I render.py out hook evidence house split recap
    python3 -I qa_urdu.py out hook evidence house split recap

`src/world.js` holds the cup (lathe porcelain, five crack paths, gold seams), the chairs, table, phone and the label projection; `src/frames.js` holds the five scenes and their Urdu overlays; `frame.html` holds the type and card styles. Renders at 2× in headless Chromium (SwiftShader) and downsamples.

`broll/tulips.png` (v1's reel still, a crop of `family-meal-together.mp4`) is no longer used. The evidence card still shows a typeset excerpt; the final card holds Muse's capture of the real Tribune page (check its date, 17 or 18 Jun 2025).
