#!/usr/bin/env python3
"""Our 2j Carolinas sheet as the print for the First Light kit's Atlas set (V9 opening, STYLE_LOCK 2i). Adapted from the test
branch's kingsmountain_test/tools/make_atlas_print_km.py.
The kit's print is 4:3 (5400x4050) and its pin is fixed at 51 % across / 45 % down. Here the print is a 4740x3555 window of the sheet
(sheet px = 5760x3240 plate px, 1:1) with Kings Mountain exactly under the pin. The map fills the print to its left, top and right
edges; the paper strip under it (from 88 % down) is outside the shot's camera at every frame (it sees 79 % at most).
For opening_v9.py: "print_canvas": [4740, 3555], "print_offset": [5, 116]  (sheet px = uv * canvas + offset).
KINGS MOUNTAIN is never printed: the raised name lands on its word.
  make_atlas_print.py OUT.jpg [key,key]          print, with only these names (default: PRINT below)
  make_atlas_print.py --check UV.json [key,key]  every name against the frame edge at every dumped frame (km_shot.py --dump-uv)
Write OUT and UV outside the repository (kit work folder)."""
import sys, os, json
import numpy as np
from PIL import Image, ImageDraw
D = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'sheets', os.environ.get('ATLAS_SHEET', 'carolinas'))      # the film's opening config: kit.atlas.sheet
CW, CH, PX, PY = 4740, 3555, 0.51, 0.45
PRINT = []       # none: checked on the proof stills, every name is cut by the frame edge, the date card, the paper stack or the raised name
J = json.load(open(os.path.join(D, 'places.json'))); KX, KY = [2 * v for v in J['xy'][os.environ.get('ATLAS_PLACE', 'kings_mountain')]]      # kit.atlas.pin_place: the place under the kit's fixed pin
OX, OY = int(round(KX - PX * CW)), int(round(KY - PY * CH))
names = {p['key']: p for p in J['places'] if p.get('label')}
def box(p):                                            # printed name, sheet px (as desk.js lays it)
    x = p['x'] + p['lab'][0] - p['ax'] + p['ldx']; y = p['y'] + p['lab'][1] - p['ay'] + p['ldy']
    return x, y, x + p['lw'], y + p['lh']
if sys.argv[1] == '--check':
    import cv2
    uv = json.load(open(sys.argv[2])); keys = sys.argv[3].split(',') if len(sys.argv) > 3 else list(names); out = {}
    for f, pts in uv.items():
        P = np.float32(pts); H, _ = cv2.findHomography(np.float32(np.c_[P[:, 0] * CW + OX, (1 - P[:, 1]) * CH + OY]), P[:, 2:4], cv2.RANSAC, 3.0)
        for k in keys:
            im = Image.open(os.path.join(D, names[k]['label'])).convert('RGBA'); x0, y0, _, _ = box(names[k]); s = names[k]['lw'] / im.width
            a, b, c, d = im.getchannel('A').point(lambda v: 255 if v > 40 else 0).getbbox()   # the ink only, not the sprite's soft edge
            q = cv2.perspectiveTransform(np.float32([[[x0 + u * s, y0 + v * s] for u, v in ((a, b), (c, b), (c, d), (a, d))]]), H)[0]
            m = float(min(q[:, 0].min(), q[:, 1].min(), 1920 - q[:, 0].max(), 1080 - q[:, 1].max()))
            gone = q[:, 0].max() < 0 or q[:, 1].max() < 0 or q[:, 0].min() > 1920 or q[:, 1].min() > 1080
            out.setdefault(k, []).append((int(f), round(m), 'out' if gone else 'CUT' if m < 0 else 'in', q.round().astype(int).tolist()))
    for k, r in out.items():
        r.sort(); w = min(r, key=lambda z: z[1]); st = {s: [z[0] for z in r if z[2] == s] for s in ('in', 'CUT', 'out')}
        print('%-16s %s  smallest margin %5d px at f%d ' % (k, 'OK ' if not st['CUT'] and not st['out'] else 'OUT' if not st['CUT'] and not st['in'] else 'CUT', w[1], w[0]), {s: '%d..%d (%d)' % (v[0], v[-1], len(v)) for s, v in st.items() if v})
    sys.exit()
keys = [k for k in sys.argv[2].split(',') if k] if len(sys.argv) > 2 else PRINT
sheet = Image.open(os.path.join(D, 'sheet_nokey.jpg')).convert('RGBA'); assert sheet.size == (5760, 3240)
for p in J['places']:
    if p.get('sym') == 'pl_dot.png' and p['key'] in keys:
        im = Image.open(os.path.join(D, p['sym'])).convert('RGBA').resize((p['w'], int(p['w'] * p.get('ar', 1))), Image.LANCZOS)
        sheet.alpha_composite(im, (int(p['x'] - im.width / 2), int(p['y'] - im.height / 2)))
for k in keys:
    x0, y0, x1, y1 = box(names[k]); im = Image.open(os.path.join(D, names[k]['label'])).convert('RGBA').resize((int(names[k]['lw']), int(names[k]['lh'])), Image.LANCZOS)
    sheet.alpha_composite(im, (int(round(x0)), int(round(y0))))
paper = Image.new('RGBA', (CW, CH), (233, 223, 198, 255))
noise = Image.effect_noise((CW // 4, CH // 4), 14).resize((CW, CH)).convert('L')
paper = Image.blend(paper, Image.merge('RGBA', [noise] * 3 + [Image.new('L', (CW, CH), 255)]), 0.05)
X0, Y0 = max(0, OX), max(0, OY); part = sheet.crop((X0, Y0, min(5760, OX + CW), min(3240, OY + CH))); paper.paste(part, (X0 - OX, Y0 - OY)); d = ImageDraw.Draw(paper); ink = (58, 46, 30, 255); PB = Y0 - OY + part.height      # where the window leaves the sheet the print is bare paper, never black
d.line((0, PB, CW, PB), fill=ink, width=6); d.line((0, PB + 20, CW, PB + 20), fill=ink, width=2)
paper.convert('RGB').resize((5400, 4050), Image.LANCZOS).save(sys.argv[1], quality=93)
print('atlas print', sys.argv[1], 'names', keys, 'canvas', (CW, CH), 'offset', (OX, OY), 'the pin place at', round((KX - OX) / CW, 4), round((KY - OY) / CH, 4))
