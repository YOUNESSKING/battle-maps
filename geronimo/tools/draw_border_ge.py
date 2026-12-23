"""Battle 29: the US - Mexico boundary (the Gadsden line of 1853/54, surveyed 1855: today's line; places.py BORDER = research/GEO.json
lines.us_mexico_border) as a faint dashed line, baked into a map's _m art AFTER make_m (copy of tools/draw_border.py, generalised from the straight
49th parallel to a polyline; east of El Paso the boundary is the Rio Grande itself, so no line is drawn there).
usage (from geronimo/): python3 tools/draw_border_ge.py <map>   (border, skel, apacheria, usa; run right after make_m, before relief_ge / any scene)
Writes into assets/<map>_m.jpg + _m_close.jpg in place. Faint warm-charcoal dashes, a light under-stroke, cut out over water; dash/gap in SCREEN px."""
import sys, os, math, numpy as np
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from PIL import Image, ImageDraw, ImageFilter
from proj import ll2px
import places as PL
Image.MAX_IMAGE_PIXELS = None
m = sys.argv[1]; S = PL.MAPS[m]["s"]
for suf in ("", "_close"):
    f = f"assets/{m}_m{suf}.jpg"; im = Image.open(f).convert("RGB"); W, H = im.size; k = W / 2880; us = k / S   # image px per screen px
    wf = f"assets/{m}_m_water.png"
    wat = np.asarray(Image.open(wf).convert("RGBA").getchannel("A").resize((W, H))) > 127 if os.path.exists(wf) else np.zeros((H, W), bool)
    # densify the polyline in image px (mercator: straight in lat/lon parallels stay straight; the 1855 oblique to the Colorado is a great-circle-ish
    # straight line on the ground: densified in lat/lon, which at this length differs < 1 map px)
    pts = []
    for (la0, lo0), (la1, lo1) in zip(PL.BORDER, PL.BORDER[1:]):
        n = 200
        for i in range(n): t = i / n; pts.append(ll2px(m, la0 + (la1 - la0) * t, lo0 + (lo1 - lo0) * t))
    pts.append(ll2px(m, *PL.BORDER[-1])); pts = [(x * k, y * k) for x, y in pts]
    dash, gap, w = 14 * us, 9 * us, max(2, round(2.2 * us))
    under = Image.new("L", (W, H), 0); ink = Image.new("L", (W, H), 0); du, di = ImageDraw.Draw(under), ImageDraw.Draw(ink)
    on, left, cur = True, dash, [pts[0]]
    for a, b in zip(pts, pts[1:]):
        L = math.hypot(b[0] - a[0], b[1] - a[1]); pos = 0.0
        while L - pos > left:
            pos += left; p = (a[0] + (b[0] - a[0]) * pos / L, a[1] + (b[1] - a[1]) * pos / L)
            if on:
                cur.append(p); du.line(cur, fill=255, width=w + max(2, round(2 * us))); di.line(cur, fill=255, width=w)
            on = not on; left = dash if on else gap; cur = [p]
        left -= L - pos
        if on: cur.append(b)
    if on and len(cur) > 1: du.line(cur, fill=255, width=w + max(2, round(2 * us))); di.line(cur, fill=255, width=w)
    u = np.asarray(under.filter(ImageFilter.GaussianBlur(0.8 * us))).astype(np.float32) / 255 * (~wat)
    a = np.asarray(ink.filter(ImageFilter.GaussianBlur(0.5 * us))).astype(np.float32) / 255 * (~wat)
    rgb = np.asarray(im).astype(np.float32)
    rgb = rgb * (1 - 0.22 * u[..., None]) + np.array([214, 206, 170], np.float32) * 0.22 * u[..., None]
    rgb = rgb * (1 - 0.55 * a[..., None]) + np.array([52, 44, 30], np.float32) * 0.55 * a[..., None]
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(f, quality=93); print("border ->", f, "ink px", int((a > 0.3).sum()))
