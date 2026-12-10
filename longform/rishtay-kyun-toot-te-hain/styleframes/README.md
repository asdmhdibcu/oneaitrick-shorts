# Styleframes

Five 1920×1080 stills: `hook.png`, `evidence.png`, `house.png`, `split.png`, `recap.png`, and `styleframes-contact-sheet.jpg`.

Rebuild (fonts: copy NotoNastaliqUrdu.ttf, JetBrainsMono.ttf, Inter-Black/ExtraBold/Medium.otf into `fonts/`; `npm i three@0.170.0 esbuild@0.24.0`):

    npx esbuild src/frames.js --bundle --format=iife --outfile=bundle.js
    python3 -I render.py out hook evidence house split recap

`src/world.js` holds the cup (lathe porcelain, five crack paths, gold seams), the chairs, table, phone and the label projection; `src/frames.js` holds the five scenes and their Urdu overlays; `frame.html` holds the type and card styles. Renders at 2× in headless Chromium (SwiftShader) and downsamples.

`broll/tulips.png` is a crop of `family-meal-together.mp4` at 0:01.92 (Oxlaey, CC BY-SA 3.0), used as the reel still. The evidence card shows a typeset excerpt; the final card holds Muse's capture of the real page.
