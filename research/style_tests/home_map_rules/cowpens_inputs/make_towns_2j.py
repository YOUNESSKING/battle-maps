"""The painted places of the 2j sheets that the look test did not have (same tool, same house size: ppu 6). Each by what it WAS in autumn 1780
(research/GEO.json, FACT_NOTES). usage: python3 desk/towns_2j/make_towns_2j.py   -> <name>.png beside this file"""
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
def palisade(im, c):             # Ninety Six in autumn 1780: a stockade of logs round the village and jail. The earthen Star Fort was only begun that winter, so it is NOT drawn
    S = Image.new("RGBA", im.size, (0, 0, 0, 0)); d = ImageDraw.Draw(S); sh = Image.new("RGBA", im.size, (0, 0, 0, 0)); ds = ImageDraw.Draw(sh); a = math.radians(-14); w, h = 176, 138; rng = np.random.default_rng(96)
    pt = lambda x, y: (c[0] + x * math.cos(a) - y * math.sin(a), c[1] + x * math.sin(a) + y * math.cos(a)); q = [(-w, -h), (w, -h), (w, h), (-w, h)]
    for (x0, y0), (x1, y1) in zip(q, q[1:] + q[:1]):
        n = int(math.hypot(x1 - x0, y1 - y0) // 9)
        for i in range(n):
            t = i / n
            if y0 == h and y1 == h and .42 < t < .58: continue      # the gate on the road side
            x, y = pt(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t); r = 5.6 + rng.uniform(-.7, .7); v = int(rng.uniform(-14, 14)); ds.ellipse((x - r + 5, y - r + 7, x + r + 5, y + r + 7), fill=(20, 16, 8, 150)); d.ellipse((x - r, y - r, x + r, y + r), fill=(126 + v, 98 + v, 66 + v, 255), outline=(44, 32, 20, 255), width=2)
    im.alpha_composite(sh.filter(ImageFilter.GaussianBlur(2.5))); im.alpha_composite(S.filter(ImageFilter.GaussianBlur(.9))); return im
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
    town("camden", 1780, 30, 38, [line(-88, 95), line(-5, 195)])                 # a small market town and British post on the wagon road
    town("winnsboro", 21, 19, 33, [line(-70, 105)])                              # "about twenty houses" (Fairfield County marker): one street
    town("ninety_six", 12, 11, 23, [line(-14, 166)], palisade)     # village, court house and jail inside a stockade
    town("cowpens", 8, 1, 13, [line(20, 200)])                                   # a cattle pasture: one herdsman's cabin
    town("quaker_meadows", 5, 2, 15, [line(-20, 160)])                           # the McDowell farm
    town("biggerstaffs", 14, 2, 15, [line(60, 240)])                             # a farm
    # east sheet
    town("philadelphia", 1682, 95, 58, [line(0, 180), line(90, 270)], lobes=False)      # the largest town of the thirteen states
    town("new_york", 1664, 70, 52, [line(-60, 120), line(-20, 200)])                     # the town at the island's south end
    town("charleston", 1670, 58, 48, [line(-45, 135), line(45, 225)])                    # Charles Town on its neck of land
    town("yorktown", 1691, 22, 33, [line(-40, 140)])                                     # a small tobacco port: one main street above the river
    town("guilford_courthouse", 1774, 4, 17, [line(-15, 165)])                           # a court house and a few houses in the woods
    town("jonesborough", 1779, 7, 20, [line(-25, 155)])                                  # log houses along one street
    # January 1781 (the home map test): what the two British posts were that winter
    town("camden_1781", 1780, 30, 38, [line(-88, 95), line(-5, 195)], palisade2(0, 235, 290, [(3, .86, 1.01), (0, -.01, .07)], 1781, 30, 17))   # the town inside its log palisade (begun summer 1780; the redoubts outside it are not drawn at this size): American Battlefield Trust, Historic Camden. One opening, at the north-west corner, where the Charlotte road and the ferry road arrive
    town("ninety_six_1781", 12, 11, 23, [line(-14, 166)], palisade2(-14, 176, 138, [(1, .57, .75)], 96))   # the same village, court house and jail inside the stockade; the gate now on the Congarees road (east). The Star Fort was still being dug: not drawn
