"""The painted places of this film's home sheet (STYLE_LOCK 2j, rule R5): one line per town, each by what it WAS on the film's date
(house count, streets, a palisade if it was a fortified post), with the source in the comment. A camp, a ford or a pasture is a dot on
the sheet, never a town. Each town is a different picture. usage: python3 desk/towns_2j/make_towns_2j.py   -> <name>.png beside this file
Worked examples: kingsmountain/desk/towns_2j/make_towns_2j.py and research/style_tests/home_map_rules/cowpens_inputs/make_towns_2j.py."""
import math, os, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
H = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, f"{H}/../../../research/style_tests/roads_towns/towns")
import make_town as T
line = lambda a, b: [(math.cos(math.radians(q)) * r, math.sin(math.radians(q)) * r) for q, r in ((a, 1.5), (a, .7), (a, 0), (b, .7), (b, 1.5))]   # in town radii
def town(name, seed, n, R, lines, extra=None, lobes=True):
    T.SIZES["x"] = dict(R=R, n=n, lanes=0, bs=1.3); im, c = T.render_town(seed, "x", roads=[], ppu=6.0, road_lines=[[(x * R, y * R) for x, y in l] for l in lines], lobes=lobes, soft=0.1, feather=5)
    if extra: im = extra(im, c)
    im.save(f"{H}/{name}.png"); print(name, im.size)
def palisade2(a_deg, w, h, gates, seed, ox=0, oy=0):   # a log stockade, half sizes w x h in town px, turned a_deg; gates = [(side, t0, t1)] where a road or street passes: side 0 north (t west to east), 1 east (north to south), 2 south (east to west), 3 west (south to north)
    def f(im, c):
        S = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(S); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(sh); a = math.radians(a_deg); rng = np.random.default_rng(seed)
        pt = lambda x, y: (c[0] + ox + x * math.cos(a) - y * math.sin(a), c[1] + oy + x * math.sin(a) + y * math.cos(a)); q = [(-w, -h), (w, -h), (w, h), (-w, h)]
        for si, ((x0, y0), (x1, y1)) in enumerate(zip(q, q[1:] + q[:1])):
            n = int(math.hypot(x1 - x0, y1 - y0) // 9)
            for i in range(n):
                t = i / n
                if any(g == si and t0 < t < t1 for g, t0, t1 in gates): continue
                x, y = pt(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t); r = 5.6 + rng.uniform(-.7, .7); v = int(rng.uniform(-14, 14)); ds.ellipse((x - r + 5, y - r + 7, x + r + 5, y + r + 7), fill=(20, 16, 8, 150)); d.ellipse((x - r, y - r, x + r, y + r), fill=(126 + v, 98 + v, 66 + v, 255), outline=(44, 32, 20, 255), width=2)
        im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(2.5))); im.alpha_composite(S.filter(ImageFilter.GaussianBlur(.9))); return im
    return f
if __name__ == "__main__":
    # town("NAME", seed, houses, radius, [line(angle_in, angle_out), ...])                       # what it was on the date; the source
    # town("NAME", seed, houses, radius, [...], palisade2(turn, half_w, half_h, [(side, t0, t1)], seed))   # a fortified post: open only where a road passes
    pass
