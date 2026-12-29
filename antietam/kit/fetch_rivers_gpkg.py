"""KINGS MOUNTAIN: the same output as kit/fetch_rivers.py (kit/data/rivers_<map>.json) from the USGS NHD High Resolution bulk files (the same
flowlines as MapServer layer 6) instead of the NHD MapServer, which timed out on every query on 2026-12-23.
Source: prd-tnm.s3.amazonaws.com StagedProducts/Hydrography/NHD/HU4/GPKG/NHD_H_<HU4>_HU4_GPKG.zip (one subregion at a time, the zip is deleted after
the named rivers are taken out of it). Only the names in places.py `nhd` (all maps) are kept.
usage (from kingsmountain/): python3 kit/fetch_rivers_gpkg.py CACHEDIR get 0305 0304 ...      -> CACHEDIR/<HU4>.json {name: [[[lat, lon], ...], ...]}
                             python3 kit/fetch_rivers_gpkg.py CACHEDIR map <map>              -> kit/data/rivers_<map>.json (+ the county-line rivers)"""
import glob, json, math, os, sqlite3, struct, subprocess, sys, zipfile
import numpy as np
sys.path.insert(0, "kit"); sys.path.insert(0, "kit/data")
from places import MAPS   # noqa
D, mode, args = sys.argv[1], sys.argv[2], sys.argv[3:]
NAMES = sorted({n for C in MAPS.values() for n in C.get("nhd", [])})
def wkb(b):
    """GeoPackage blob -> [array (n, 2) lon/lat, ...]"""
    env = {0: 0, 1: 32, 2: 48, 3: 48, 4: 64}[(b[3] >> 1) & 7]; o = 8 + env; out = []
    def rd(o):
        e = "<" if b[o] == 1 else ">"; t = struct.unpack_from(e + "I", b, o + 1)[0]; o += 5
        hz, hm = bool(t & 0x80000000) or t % 0x20000000 // 1000 in (1, 3), bool(t & 0x40000000) or t % 0x20000000 // 1000 in (2, 3); g = t % 0x20000000 % 1000; dim = 2 + hz + hm
        if g == 2:
            n = struct.unpack_from(e + "I", b, o)[0]; o += 4; out.append(np.frombuffer(b, e + "f8", n * dim, o).reshape(n, dim)[:, :2].copy()); return o + 8 * n * dim
        n = struct.unpack_from(e + "I", b, o)[0]; o += 4
        for _ in range(n): o = rd(o)
        return o
    rd(o); return out
if mode == "get":
    for hu in args:
        dst = f"{D}/{hu}.json"
        if os.path.exists(dst): continue
        z = f"{D}/{hu}.zip"; u = f"https://prd-tnm.s3.amazonaws.com/StagedProducts/Hydrography/NHD/HU4/GPKG/NHD_H_{hu}_HU4_GPKG.zip"
        subprocess.run(["curl", "-sf", "--retry", "4", "--retry-delay", "10", "-A", "map-kit", "-o", z, u], check=True)
        zf = zipfile.ZipFile(z); g = [n for n in zf.namelist() if n.endswith(".gpkg")][0]; f = f"{D}/{hu}.gpkg"
        with zf.open(g) as a, open(f, "wb") as b:
            while (c := a.read(1 << 24)): b.write(c)
        os.remove(z); db = sqlite3.connect(f); cols = [r[1] for r in db.execute("pragma table_info(NHDFlowline)")]
        nc = [c for c in cols if c.lower() == "gnis_name"][0]; gc = db.execute("select column_name from gpkg_geometry_columns where table_name='NHDFlowline'").fetchone()[0]
        out = {}
        for nm, gb in db.execute(f"select {nc}, {gc} from NHDFlowline where {nc} in ({','.join('?' * len(NAMES))})", NAMES):
            out.setdefault(nm, []).extend([[[round(la, 5), round(lo, 5)] for lo, la in l] for l in wkb(gb)])
        db.close(); os.remove(f); json.dump(out, open(dst, "w")); print(hu, {k: len(v) for k, v in out.items()}, flush=True)
else:
    import cv2
    def merge(ls):
        """join the short reach-to-reach flowlines end to end (flow order), so the simplification sees whole rivers"""
        st = {}
        for i, l in enumerate(ls): st.setdefault(tuple(l[0]), []).append(i)
        ends = {tuple(l[-1]) for l in ls}; used = set(); out = []
        for i in [i for i, l in enumerate(ls) if tuple(l[0]) not in ends] + list(range(len(ls))):
            if i in used: continue
            used.add(i); c = list(ls[i])
            while (n_ := next((j for j in st.get(tuple(c[-1]), []) if j not in used), None)) is not None: used.add(n_); c += ls[n_][1:]
            out.append(c)
        return out
    m = args[0]; J = json.load(open(f"assets/{m}.json")); C = MAPS[m]; z = J["zoom"]; ox, oy = J["origin_world_px"]; n = 256 * 2 ** z
    p2l = lambda x, y: (math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (oy + y) / n)))), (ox + x) / n * 360 - 180)
    la1, lo0 = p2l(-200, -200); la0, lo1 = p2l(3080, 1820); eps = J["meters_per_px"] / 111000 / 3 * 2   # x2 = the smoothness of the MapServer lines in the test art (fitted on kmwide)
    H = [json.load(open(f)) for f in sorted(glob.glob(f"{D}/[0-9]*.json"))]; out = {}
    for nm in C.get("nhd", []):
        segs = []
        for h in H:
            for s in merge(h.get(nm, [])):
                a = np.array(s)
                if a[:, 0].max() < la0 or a[:, 0].min() > la1 or a[:, 1].max() < lo0 or a[:, 1].min() > lo1: continue
                q = cv2.approxPolyDP(((a - a[0]) * 1000).astype(np.float32)[:, None], eps * 1000, False)[:, 0] / 1000 + a[0] if len(a) > 2 else a
                segs.append([[round(float(x), 5), round(float(y), 5)] for x, y in q])
        gaps = []                                              # a hole between two reaches of one river (an unnamed reach at a dam, < 6 km): bridged with a straight piece
        for i, a in enumerate(segs):
            if J["zoom"] > 10: break
            c = [(math.hypot((a[-1][0] - b[0][0]) * 111, (a[-1][1] - b[0][1]) * 91), j) for j, b in enumerate(segs) if j != i]
            if c and 0 < min(c)[0] < 6: gaps.append([a[-1], segs[min(c)[1]][0]]); print("  bridged", nm, "%.2f km" % min(c)[0], gaps[-1])
        segs += gaps
        out[nm] = segs; print("nhd", nm, len(segs), sum(len(s) for s in segs), flush=True)
    if C.get("county"):                                        # copy of kit/fetch_rivers.py: shared county boundary runs = the channel before the dams
        from scipy.spatial import cKDTree
        R = {f["properties"]["BASENAME"]: [np.array(r) for r in (f["geometry"]["coordinates"] if f["geometry"]["type"] == "Polygon" else [r for p in f["geometry"]["coordinates"] for r in p])]
             for f in json.load(open("kit/data/tiger_counties.json"))["features"]}; CK = math.cos(math.radians(33.5))
        for nm, pairs in C["county"].items():
            segs = []
            for a, b in pairs:
                t = cKDTree(np.vstack(R[b]) * [CK, 1])
                for ring in R[a]:
                    cur = []
                    for p, o in zip(ring.tolist() + [None], list(t.query(ring * [CK, 1])[0] < 0.0006) + [False]):
                        if o: cur.append([round(p[1], 5), round(p[0], 5)])
                        else:
                            if len(cur) > 5: segs.append(cur)
                            cur = []
            out[nm] = segs; print("county", nm, len(segs), sum(len(s) for s in segs))
    json.dump(out, open(f"kit/data/rivers_{m}.json", "w"))
