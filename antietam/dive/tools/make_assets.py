"""LOOK LOCK v2 building block: the OPENING DIVE (the gm3d v6 clip's 3D world + clouds + dive, retimed onto a film; owner 2026-11-30).
A film supplies ONLY a film file (films/<film>.json: its maps, the dive target, its times and its overlays); everything else in
index.html / world.js / fx.js is the locked v6 dive. This tool writes assets/ for index.html:
  ground_wide.jpg  = the film's wide Style W basemap (marion/assets/<maps.wide>_m*.jpg), as v6's wide ground texture
  ground_close.jpg = the close basemap (<maps.close>), as v6's close ground texture (the landing)
  height_*.png     = flat (our maps are painted flat; world.js decodes h = (R*256+G)/200 - 20 m -> R 15, G 160 = 0 m)
  world_data.js    = GM3D_DATA: v6's geo; the two regions placed so that the film's target sits on v6's dive target (1518, 706) and the
                     wide map is scaled by 1/K into v6's map units (K = 2.9 for a 2880 x 1620 map: it fills v6's 1000 x 640 wide box), the
                     close inset at its true place inside it; no rivers / trees / houses / bridge (the painted maps carry them)
  pins.js          = (r18 format, kept) our overlay anchors in v6 units
  film.js          = window.DIVE: the film file converted to v6 units (read by index.html: times, land key, grade match, plaque, pins)
usage: python3 tools/make_assets.py [films/<film>.json]   (run from dive_v6copy/; default films/marion_r22.json = the r22 reference)"""
import json, os, sys
from PIL import Image
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
M = "/home/user/battle-maps/marion/assets"
FILM = json.load(open(os.path.join(HERE, sys.argv[1] if len(sys.argv) > 1 else "films/marion_r22.json")))
K = FILM["K"]              # our map px per v6 unit
ANCHOR = (1518.0, 706.0)   # v6's dive target (its deck centre / landing look-at)
NFL = FILM["target"]
def V(p): return [round(ANCHOR[0] + (p[0] - NFL[0]) / K, 3), round(ANCHOR[1] + (p[1] - NFL[1]) / K, 3)]
def ver(m):
    for v in range(9, 1, -1):
        if os.path.exists(f"{M}/{m}_m{v}.jpg"): return f"{m}_m{v}"
    return f"{m}_m"
A = os.path.join(HERE, "assets"); os.makedirs(A, exist_ok=True)
LW, LH = FILM["maps"]["wideSize"]        # wide map px (texture 5760 x 3240 = 2x)
SAN = FILM["maps"]["closeBox"]           # the close inset box in wide-map px (INSET(close), k 1/8)
wide = V((0, 0)) + [round(LW / K, 3), round(LH / K, 3)]
close = V((SAN[0], SAN[1])) + [round(SAN[2] / K, 3), round(SAN[3] / K, 3)]
Image.open(f"{M}/{ver(FILM['maps']['wide'])}.jpg").convert("RGB").save(f"{A}/ground_wide.jpg", quality=90)
Image.open(f"{M}/{ver(FILM['maps']['close'])}.jpg").convert("RGB").save(f"{A}/ground_close.jpg", quality=90)
for n, (w, h) in (("wide", (600, 338)), ("close", (480, 270))):
    Image.new("RGB", (w, h), (15, 160, 0)).save(f"{A}/height_{n}.png")
D = {"geo": {"zoom": 10, "origin": [63513, 105473], "mpu": 129.36}, "towns": {"Vicksburg": ANCHOR}, "towns_wide": {},
     "regions": {"wide": {"box": wide, "hm": [600, 338], "tex": [5760, 3240], "rivers": [], "trees": [], "houses": []},
                 "close": {"box": close, "hm": [480, 270], "tex": [5760, 3240], "rivers": [], "trees": [], "houses": [], "pontoons": [], "breastworks": [],
                           "bridge": {"x": ANCHOR[0], "z": ANCHOR[1], "angle": 0, "len": 1, "deck": 0, "wl": 0, "hidden": True}}}}
open(f"{A}/world_data.js", "w").write("window.GM3D_DATA=" + json.dumps(D) + ";\n")
R15 = os.path.join(HERE, "tools", "r15_hook_data.json")   # r18 pins.js (kept for the r18-r22 tools; index.html reads film.js)
if FILM.get("r15data"):
    R = json.load(open(os.path.join(HERE, FILM["r15data"])))
    P = {"K": K, "units": {k: V(v[:2]) for k, v in R["units"].items()}, "roadCN": [V(p) for p in R["R_CN"]], "roadNC": [V(p) for p in R["R_NC"]],
         "gb": V(R["gb"]), "sc": V(R["sc"]), "stamp": V((860, 1110)), "nfl": V(NFL), "T": R["T"]}
    open(f"{A}/pins.js", "w").write("window.PINS=" + json.dumps(P) + ";\n")
# film.js: the film's content in v6 units (positions) and its own seconds (times); the seam constants follow its swap time SW
SW = FILM["sw"]; r6 = lambda x: round(x, 6)
DIVE = {k: FILM[k] for k in ("sw", "landDur", "dur", "landKey", "gradeMatch", "plaque", "flagsOffBeforeSwap")}
if "view" in FILM: DIVE["view"] = FILM["view"]
DIVE["seam"] = {"edgeAfter": r6(SW - 1.0), "cloudUntil": r6(SW + 0.5), "wagonEnd": r6(SW + 0.6), "handoff": [r6(SW + 1.0), r6(SW + 1.3)], "gradeIn": [r6(SW + 0.8), r6(SW + 1.4)]}
DIVE["roads"] = {k: [V(p) for p in v] for k, v in FILM["roads"].items()}
DIVE["pins"] = []
for q in FILM["pins"]:
    q = dict(q)
    if "p" in q: q["p"] = V(q["p"])
    if q["kind"] == "label": q["p"] = [q["p"][0], q["p"][1] + q.pop("dy", 0)]
    DIVE["pins"].append(q)
DIVE["trace"] = FILM["trace"]
open(f"{A}/film.js", "w").write("window.DIVE=" + json.dumps(DIVE) + ";\n")
print("wide box", wide, "close box", close, "NFL", V(NFL))
