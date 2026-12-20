"""Battle 27: the US - Canada boundary (the 49th parallel, surveyed 1872-74) as a faint dashed line, baked into a map's _m art AFTER make_m
(places.py BORDER_49). usage (from littlebighorn/): python3 tools/draw_border.py plains [v=]
Writes into assets/<map>_m.jpg + _m_close.jpg in place (run right after make_m, before any scene hard-links them). Faint warm-charcoal dashes,
a light under-stroke, cut out over water; dash/gap sized in SCREEN px at the map's camera scale."""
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
    (la0, lo0), (la1, lo1) = PL.BORDER_49
    x0, y = ll2px(m, la0, lo0); x1, _ = ll2px(m, la1, lo1); x0, x1, y = max(x0 * k, 0), min(x1 * k, W), y * k
    dash, gap, w = 14 * us, 9 * us, max(2, round(2.2 * us))
    under = Image.new("L", (W, H), 0); ink = Image.new("L", (W, H), 0); du, di = ImageDraw.Draw(under), ImageDraw.Draw(ink)
    x = x0
    while x < x1:
        e = min(x + dash, x1); du.line([(x, y), (e, y)], fill=255, width=w + max(2, round(2 * us))); di.line([(x, y), (e, y)], fill=255, width=w); x = e + gap
    u = np.asarray(under.filter(ImageFilter.GaussianBlur(0.8 * us))).astype(np.float32) / 255 * (~wat)
    a = np.asarray(ink.filter(ImageFilter.GaussianBlur(0.5 * us))).astype(np.float32) / 255 * (~wat)
    rgb = np.asarray(im).astype(np.float32)
    rgb = rgb * (1 - 0.22 * u[..., None]) + np.array([214, 206, 170], np.float32) * 0.22 * u[..., None]
    rgb = rgb * (1 - 0.55 * a[..., None]) + np.array([52, 44, 30], np.float32) * 0.55 * a[..., None]
    Image.fromarray(np.clip(rgb, 0, 255).astype(np.uint8)).save(f, quality=93); print("border ->", f, f"y={y / k:.0f} map px")
