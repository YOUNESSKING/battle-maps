"""Kings Mountain TEST: the North Carolina / South Carolina line (surveyed 1764 / 1772) as a faint dashed line (copy of draw_border.py, polyline).
usage: python3 tools/draw_border_km.py kmwide   right after make_m, before relief_km.py backs the art up. places.py NCSC."""
import sys, json, numpy as np
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from PIL import Image, ImageDraw, ImageFilter
from proj import ll2px
import places as PL
Image.MAX_IMAGE_PIXELS = None
m = sys.argv[1]; S = PL.MAPS[m]["s"]
for suf in ("", "_close"):
    f = f"assets/{m}_m{suf}.jpg"; im = Image.open(f).convert("RGB"); W, H = im.size; k = W / 2880; us = k / S   # image px per screen px
    wat = np.asarray(Image.open(f"assets/{m}_m_water.png").convert("RGBA").getchannel("A").resize((W, H))) > 127 if __import__("os").path.exists(f"assets/{m}_m_water.png") else np.zeros((H, W), bool)
    dash, gap, w = 14 * us, 9 * us, max(2, round(2.2 * us))
    under = Image.new("L", (W, H), 0); ink = Image.new("L", (W, H), 0); du, di = ImageDraw.Draw(under), ImageDraw.Draw(ink)
    for LINE in PL.BORDERS[m]:                              # full film: one or more lines per map
        L = [tuple(v * k for v in ll2px(m, la, lo)) for la, lo in LINE]
        pts, acc = [L[0]], [0.0]
        for p in L[1:]:
            d_ = ((p[0] - pts[-1][0]) ** 2 + (p[1] - pts[-1][1]) ** 2) ** 0.5
            if d_ > 0: pts.append(p); acc.append(acc[-1] + d_)
        P_, A_ = np.array(pts), np.array(acc); t = 0.0
        while t < A_[-1]:
            q = np.linspace(t, min(t + dash, A_[-1]), 8); c = list(zip(np.interp(q, A_, P_[:, 0]), np.interp(q, A_, P_[:, 1])))
            du.line(c, fill=255, width=w + max(2, round(2 * us)), joint="curve"); di.line(c, fill=255, width=w, joint="curve"); t += dash + gap
    u = np.asarray(under.filter(ImageFilter.GaussianBlur(0.8 * us))).astype(np.float32) / 255 * (~wat)
    a = np.asarray(ink.filter(ImageFilter.GaussianBlur(0.5 * us))).astype(np.float32) / 255 * (~wat)
    rgb = np.asarray(im).astype(np.float32)
    rgb = rgb * (1 - 0.22 * u[..., None]) + np.array([214, 206, 170], np.float32) * 0.22 * u[..., None]
    rgb = rgb * (1 - 0.55 * a[..., None]) + np.array([52, 44, 30], np.float32) * 0.55 * a[..., None]
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(f, quality=93); print("border ->", f)
