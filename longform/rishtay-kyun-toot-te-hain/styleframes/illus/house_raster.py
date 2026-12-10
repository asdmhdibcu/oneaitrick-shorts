"""Rasterize the layered pressure house into one PNG per layer (full 1920x1080, transparent), so the pages animate
plain images instead of re-filtering ~80 SVG filters every frame (the live SVG timed out HyperFrames' check).
Usage: python3 -I styleframes/illus/house_raster.py  -> assets/illus/house/{base,L_*,M_*,A_*}.png"""
import copy, os, subprocess, xml.etree.ElementTree as ET
SRC = "assets/illus/house_layers.svg"; OUT = "assets/illus/house"; os.makedirs(OUT, exist_ok=True)
NS = "http://www.w3.org/2000/svg"; ET.register_namespace("", NS); ET.register_namespace("xlink", "http://www.w3.org/1999/xlink")
LAYERS = ["L_crack", "L_ammi", "L_sahara", "M_kid", "M_care", "M_roof", "L_susraal", "L_behen", "L_bubble", "A_ammi", "A_behen", "A_susraal"]
def hide(e): e.set("style", (e.get("style") or "") + ";display:none")
def render(tree, name):
    p = f"/tmp/house_{name}.svg"; tree.write(p); subprocess.run(["rsvg-convert", "-w", "1920", "-h", "1080", p, "-o", f"{OUT}/{name}.png"], check=True)
# base: everything except the animated layers (the couple stays in)
t = ET.parse(SRC)
for e in t.getroot().iter():
    if e.get("id") in LAYERS: hide(e)
render(t, "base")
for L in LAYERS:
    t = ET.parse(SRC); r = t.getroot(); parent = {c: p for p in r.iter() for c in p}
    tgt = next(e for e in r.iter() if e.get("id") == L)
    keep = set(); e = tgt
    while e is not None: keep.add(e); e = parent.get(e)
    for anc in list(keep):  # at every level on the path, hide the siblings (defs stay)
        for c in list(anc):
            if c not in keep and c.tag != f"{{{NS}}}defs" and c is not tgt and anc is not tgt: hide(c)
    if L == "L_sahara":
        for e in tgt.iter():
            if e.get("id") in ("M_kid", "M_care", "M_roof"): hide(e)
    render(t, L)
print("ok", sorted(os.listdir(OUT)))
