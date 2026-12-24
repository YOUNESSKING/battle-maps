"""Kings Mountain test: the unit boxes on the baked ridge, for the owner's choice. Option 1 = the desk scenes' box (2h colours, cream edge, soft shadow);
option 2 = the same box as a thin counter (thickness away from the light, linen grain, pressed cross). Two framings: straight down, and a slight tilt
(a perspective view of the same flat sheet with the boxes lying on it: no desk, no props, daylight). Each at full size and at phone size (640 px).
usage (from kingsmountain_test/): python3 battle_desk/boxes_panel.py MAP.jpg OUT.jpg"""
import json, sys, os
import numpy as np, cv2
from PIL import Image, ImageDraw, ImageFont
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import stage
mp = Image.open(sys.argv[1]).convert("RGB"); M = json.load(open(f"{stage.K}/moments.json")); m = next(q for q in M["moments"] if q["id"] == "charge"); f = ImageFont.truetype(stage.GAR, 30)
def flat(style, wmap=520, c=(1445, 815)): stage.STYLE = style; return stage.moment(stage.Frame(mp, c[0], c[1], wmap), m, names=M["names"])
def tilt(style):
    """the camera leans back about 35 degrees: the far edge narrows, the near ground comes closer; boxes lie on the ground (they are warped with it)"""
    stage.STYLE = style; stage.FW, stage.FH, stage.BOXK = 2600, 1900, 1.5; im = stage.moment(stage.Frame(mp, 1445, 752, 650), m, names=None); stage.FW, stage.FH, stage.BOXK = 1920, 1080, 1.0      # boxes keep their screen size in the middle of the tilted view
    a = np.asarray(im); src = np.float32([[330, 80], [2270, 80], [2600, 1900], [0, 1900]]); dst = np.float32([[0, 0], [1920, 0], [1920, 1080], [0, 1080]])
    return Image.fromarray(cv2.warpPerspective(a, cv2.getPerspectiveTransform(src, dst), (1920, 1080), flags=cv2.INTER_AREA))
tiles = [("OPTION 1, straight down: the desk scenes' box", flat("desk")), ("OPTION 2, straight down: the same box as a thin counter", flat("counter")),
         ("OPTION 1, slight tilt (boxes lie on the ground)", tilt("desk")), ("OPTION 2, slight tilt", tilt("counter"))]
PW, PH = 1500, 844; S = Image.new("RGB", (2 * PW + 60, 2 * (PH + 56) + 70 + 420), (16, 16, 16)); d = ImageDraw.Draw(S)
d.text((20, 14), "UNIT BOXES on the baked ridge (the bayonet charge): two box options, two framings. Mock-up: boxes composed on the still map, not the engine.", font=f, fill=(236, 226, 196))
for i, (t, a) in enumerate(tiles):
    x, y = 20 + (i % 2) * (PW + 20), 64 + (i // 2) * (PH + 56); S.paste(a.resize((PW, PH), Image.LANCZOS), (x, y)); d.text((x, y + PH + 8), t, font=f, fill=(240, 200, 120))
y = 64 + 2 * (PH + 56) + 6; d.text((20, y), "AT PHONE SIZE (640 px wide):", font=f, fill=(236, 226, 196))
for i, (t, a) in enumerate(tiles): S.paste(a.resize((640, 360), Image.LANCZOS), (20 + i * 660, y + 46))
S.save(sys.argv[2], quality=90); print(sys.argv[2], S.size)
