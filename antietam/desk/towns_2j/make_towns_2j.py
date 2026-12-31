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
    # September 1862 (house counts are the painter's picture of the size, not a census; plan from the period maps named in research/GEO.json)
    town("sharpsburg", 1763, 22, 33, [line(20, 200)])                                # one long main street on the pike
    town("harpers_ferry", 1859, 20, 31, [line(-35, 150)])                            # the arsenal town on its point between two rivers
    town("frederick", 1745, 44, 42, [line(0, 180), line(90, 270)])                   # county town, square grid on the National Road
    town("hagerstown", 1762, 36, 39, [line(-20, 160), line(75, 255)])                # county town round its square
    town("washington", 1790, 88, 57, [line(-45, 135), line(0, 180), line(90, 270)], lobes=False)   # the capital
    town("baltimore", 1729, 95, 60, [line(0, 180), line(80, 260)], lobes=False)      # the largest city of the region
    town("harrisburg", 1785, 40, 41, [line(-50, 130), line(40, 220)])                # state capital on the river
    town("york", 1741, 30, 37, [line(5, 185), line(95, 275)])
    town("chambersburg", 1764, 26, 35, [line(-10, 170), line(85, 265)])
    town("carlisle", 1751, 25, 34, [line(0, 180), line(88, 268)])
    town("keedysville", 1768, 9, 21, [line(-40, 140)]); town("boonsboro", 1792, 17, 29, [line(-55, 125)]); town("shepherdstown", 1762, 21, 33, [line(-25, 155), line(65, 245)]); town("smoketown", 1750, 4, 16, [line(10, 190)])
