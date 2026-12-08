"""Fetch the Fluent Emoji 3D art (MIT licence) this video needs, at 256 px, into assets/3d/."""
import subprocess
from pathlib import Path
from urllib.parse import quote
BASE = "https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets"
ITEMS = [("pill","Pill",None),("pig","Pig",None),("passport","Passport control",None),("moneybag","Money bag",None),
 ("dollar","Dollar banknote",None),("ship","Ship",None),("herb","Herb",None),("apple","Red apple",None),("cart","Shopping cart",None),
 ("testtube","Test tube",None),("alembic","Alembic",None),("sun","Sun",None),("rain","Cloud with rain",None),
 ("woman","Woman","Medium-Light"),("glasses","Glasses",None),("detective","Detective","Default"),("bust","Bust in silhouette",None),
 ("busts","Busts in silhouette",None),("siren","Police car light",None),("chains","Chains",None),("link","Link",None),
 ("stop","Stop sign",None),("check","Check mark button",None),("cross","Cross mark",None),("brokenheart","Broken heart",None),
 ("redheart","Red heart",None),("loveletter","Love letter",None),("chartup","Chart increasing",None),("chartdown","Chart decreasing",None),
 ("beach","Beach with umbrella",None),("hibiscus","Hibiscus",None),("coin","Coin",None),("idcard","Identification card",None),
 ("beer","Beer mug",None),("balance","Balance scale",None),("asia","Globe showing Asia-Australia",None),
 ("americas","Globe showing Americas",None),("europe","Globe showing Europe-Africa",None),("calendar","Calendar",None),
 ("clipboard","Clipboard",None),("worried","Worried face",None),("pensive","Pensive face",None),("mask","Face with medical mask",None),
 ("goggles","Goggles",None),("labcoat","Lab coat",None),("chair","Chair",None),("eyes","Eyes",None),("thought","Thought balloon",None),
 ("derelict","Derelict house",None),("phonearrow","Mobile phone with arrow",None),("package","Package",None),("truck","Delivery truck",None),
 ("handshake","Handshake",None),("drop","Droplet",None),("thermo","Thermometer",None),("candle","Candle",None),("crown","Crown",None),
 ("magnifyr","Magnifying glass tilted right",None),("pushpin","Round pushpin",None),("cityscape","Cityscape at dusk",None),
 ("nightcity","Night with stars",None),("store","Convenience store",None),("anger","Anger symbol",None),("prohibited","Prohibited",None),
 ("speaker","Speaking head",None),("silhouettewoman","Woman","Default")]
out = Path("assets/3d"); out.mkdir(parents=True, exist_ok=True)
miss = []
for local, folder, tone in ITEMS:
    s = folder.lower().replace(" ", "_")
    rel = f"{folder}/{tone}/3D/{s}_3d_{tone.lower()}.png" if tone else f"{folder}/3D/{s}_3d.png"
    r = subprocess.run(["curl","-sS","-m","60","-o",str(out/f"{local}.png"),"-w","%{http_code}",f"{BASE}/{quote(rel)}"],capture_output=True,text=True)
    if r.stdout.strip() != "200":
        miss.append((local, folder, r.stdout.strip())); (out/f"{local}.png").unlink(missing_ok=True)
print("missing:", miss)
