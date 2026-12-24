"""Build v5/index.html: V5 "the mix" = V3's staging (travelling camera, pins, threads, paper slips, real diary pages) on OUR painted overview
map (kmwide, the dive plate marion/assets/kmwide_m.jpg). The battle itself is V1's Style W film, cut in by tools/assemble_v5_km.sh.
usage: python3 build_v5.py   (CSS of the paper family is taken from v3/src/index.tpl.html so both stay one family)"""
import json, os, re
R = os.path.dirname(os.path.abspath(__file__)); A = os.path.join(R, "..", "audio")
W = json.load(open(f"{A}/word_times.json")); C = json.load(open(f"{A}/cues.json"))
wt = [[p["key"], w["w"], round(w["start"], 3), round(w["end"], 3)] for p in W["paragraphs"] for w in p["words"]]
v3 = open(os.path.join(R, "..", "v3", "src", "index.tpl.html")).read()
css = re.search(r"<style>(.*?)</style>", v3, re.S).group(1)
s = open(f"{R}/src/index.tpl.html").read()
U = json.load(open(os.path.join(R, "..", "units.json")))   # the ONE unit setting (size + side colours), shared with the battle scenes
X = lambda c: f"linear-gradient(to top right,rgba(0,0,0,0) 45%,{c} 45%,{c} 55%,rgba(0,0,0,0) 55%),linear-gradient(to top left,rgba(0,0,0,0) 45%,{c} 45%,{c} 55%,rgba(0,0,0,0) 55%),"
wood = "linear-gradient(168deg,rgba(255,255,255,.14),rgba(0,0,0,0) 55%,rgba(0,0,0,.14)),"
# the desk pieces = the battle's unit boxes as wooden blocks: same two colours, same cream edge and cross (critic A: one kind of unit in the film)
css += f""".fx .blk{{box-sizing:border-box;border:3px solid {U["edge"]};border-radius:2px;box-shadow:1px 1px 0 rgba(0,0,0,.6),2px 2px 0 rgba(0,0,0,.6),3px 4px 0 rgba(0,0,0,.55),9px 12px 9px rgba(20,10,0,.5)}}
.fx .blk.b{{background:{X(U["edge"])}{wood}{U["blue"]}}} .fx .blk.r{{background:{X(U["edge"])}{wood}{U["red"]}}} .fx .blk i{{display:none}}
.fx .blk{{width:54px;height:36px;margin:-18px 0 0 -27px}}"""
DATEHTML = '(d)=>d||"1780"'
if os.environ.get("V8"):   # V8: ONE set of furniture with the kit's 3D desk: its date card (day over the year numerals) and its raised cream lettering, drawn in CSS
    import shutil; KF = "/home/user/kits/first-light/kit/First Light/Blender/assets/fonts"      # the kit's two faces are read at build time, never committed
    for a_, b_ in (("Tower", "kit_tower"), ("Press", "kit_press")): shutil.copy(f"{KF}/{a_}.ttf", os.path.join(R, "assets", "fonts", b_ + ".ttf"))
    DATEHTML = '(d)=>d?("<small>"+d.replace(/ 1780$/,"")+"</small><b>1780</b>"):"<b>1780</b>"'
    css += """@font-face{font-family:"KitTower";src:url("assets/fonts/kit_tower.ttf") format("truetype")} @font-face{font-family:"KitPress";src:url("assets/fonts/kit_press.ttf") format("truetype")}
.dslip{left:60px;top:52px;min-width:290px;padding:14px 20px 16px;text-align:center;border:3px solid #78624a;border-left:3px solid #78624a;outline:1px solid #78624a;outline-offset:-8px;background:#eee3c9;transform:rotate(-1.5deg);box-shadow:0 10px 20px rgba(0,0,0,.6)}
.dslip small{display:block;font:400 40px/1 "KitPress",sans-serif;letter-spacing:1px;color:#342c26;margin-bottom:6px}
.dslip b{display:block;font:400 92px/0.95 "KitTower",sans-serif;letter-spacing:2px;color:#5c6864;text-shadow:4px 5px 0 #b28e4c}
.carve{background:none;box-shadow:none;padding:0;font-family:"KitTower",sans-serif;font-weight:400;letter-spacing:3px;color:#efe4c4;text-shadow:0 1px 0 #cdbf9c,0 2px 0 #b0a27e,0 3px 0 #8f8263,0 4px 0 #6a6048,0 5px 0 #4a4232,3px 12px 10px rgba(0,0,0,.75)}
.carve{font-size:78px}
"""
s = s.replace("__DATEHTML__", DATEHTML)
PLATE = "null"
if os.environ.get("V8"):   # the 3D desk plate (rendered outside the repo) + the homography from its four flat print corners
    import numpy as np; from PIL import Image
    PW = os.environ.get("PLATE_PREFIX", "/home/user/kits/first-light/work_kingsmountain/plates/km_whole")
    if os.path.exists(PW + ".png"):
        Image.MAX_IMAGE_PIXELS = None; im = Image.open(PW + ".png").convert("RGB")
        # V9: even out the lamp light a little (the plate's far side was dark): a gentle flat-field from a very wide blur of the picture
        import cv2; pa = np.asarray(im, np.float32); lo = cv2.cvtColor(cv2.resize(pa, (960, 540), interpolation=cv2.INTER_AREA), cv2.COLOR_RGB2GRAY)
        bl = cv2.GaussianBlur(lo, (0, 0), 70); gn = cv2.resize(np.clip((np.median(bl) / bl) ** 0.55, 0.85, 1.6), (im.width, im.height), interpolation=cv2.INTER_CUBIC)
        im = Image.fromarray(np.clip(pa * gn[..., None], 0, 255).astype(np.uint8)); del pa
        im.save(os.path.join(R, "assets", "plate_km.jpg"), quality=93)
        CO = json.load(open(PW + ".corners.json")); dst = CO["print_corners_flat"]; src = [(0, 0), (5760, 0), (5760, 3240), (0, 3240)]
        Am, bm = [], []
        for (x, y), (u, v) in zip(src, dst): Am += [[x, y, 1, 0, 0, 0, -u * x, -u * y], [0, 0, 0, x, y, 1, -v * x, -v * y]]; bm += [u, v]
        h = list(np.linalg.solve(np.array(Am, float), np.array(bm, float))) + [1.0]
        mp = lambda x, y: ((h[0] * x + h[1] * y + h[2]) / (h[6] * x + h[7] * y + 1), (h[3] * x + h[4] * y + h[5]) / (h[6] * x + h[7] * y + 1))
        a0, a1 = mp(2880, 1620), mp(2881, 1620); hs = ((a1[0] - a0[0]) ** 2 + (a1[1] - a0[1]) ** 2) ** 0.5     # plate px per sheet px at the centre
        PLATE = json.dumps(dict(src="assets/plate_km.jpg", W=im.width, Hh=im.height, H=h, hs=hs)); print("plate mode:", im.size, "hs %.4f" % hs)
s = s.replace("__PLATE__", PLATE)
s = s.replace("__UK__", str(round(1.15 * U["scale"], 3)))
s = s.replace("__PLACES__", json.dumps(json.load(open(os.path.join(R, "places.json")))))
s = s.replace("__V3CSS__", css).replace("__WT__", json.dumps(wt)).replace("__CUES__", json.dumps(C)).replace("__DUR__", "121.5")
open(f"{R}/index.html", "w").write(s); print("built", len(s))
