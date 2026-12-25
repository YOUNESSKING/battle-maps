"""THE HOME MAP check (STYLE_LOCK 2j; rules and the worked example: research/style_tests/home_map_rules/RULES.md).
usage (repo root): python3 tools/check_home_map.py FILM [SHEET]        SHEET = the film's home sheet, default "home"
Prints HOME MAP OK, or HOME MAP BROKEN with every finding (exit 1). It counts and measures what the rules can put in numbers:
the zoom 9 recipe, the home window, how many places, towns that differ, sourced roads that end somewhere, fords, the border,
the key plate, the scale. It cannot see whether the map is handsome: make the still (show_home.py) and LOOK at it beside
research/style_tests/map_six_places/out_whole_sheet_2700.jpg, then the two critics.
An exception is written in desk/places_<SHEET>.json under "accept": {"rule id": "why"} and is printed, never silent."""
import hashlib, importlib.util, json, math, os, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if len(sys.argv) < 2: sys.exit(__doc__)
film = sys.argv[1]; S = sys.argv[2] if len(sys.argv) > 2 else "home"; F = f"{R}/{film}"; bad, note = [], []
WIN = (540, 237.5, 1800, 1145)                                   # the home window in map px: the middle of the 2880 x 1620 map (about 450 x 290 km at zoom 9)
def load(p):
    try: return json.load(open(f"{F}/{p}"))
    except Exception as e: bad.append(f"[files] {film}/{p} cannot be read ({type(e).__name__})"); return None
J = load("maps.json"); C = load(f"desk/places_{S}.json"); G = load("research/GEO.json")
ACC = (C or {}).get("accept", {})
if C and "TODO" in json.dumps({k: v for k, v in C.items() if not k.startswith("_")}): bad.append(f"[files] TODO left in desk/places_{S}.json")
def fail(rule, msg):
    if rule in ACC: note.append(f"accepted [{rule}] {msg}  <- {ACC[rule]}")
    else: bad.append(f"[{rule}] {msg}")
if J and S not in J.get("maps", {}): bad.append(f'[R1] maps.json has no map "{S}": the home map is its own zoom 9 map (never the dive\'s zoom 11 map)'); J = None
if J and C and G:
    M = J["maps"][S]; km_px = 40075.016686 * math.cos(math.radians(M["lat"])) / (256 * 2 ** M["zoom"])
    wy = lambda la: (1 - math.asinh(math.tan(math.radians(la))) / math.pi) / 2 * 256 * 2 ** M["zoom"]
    px = lambda ll: ((ll[1] - M["lon"]) / 360 * 256 * 2 ** M["zoom"] + 1440, wy(ll[0]) - wy(M["lat"]) + 810)
    pt = {k.split("/")[-1]: px(v["ll"]) for k, v in G["points"].items()}; dkm = lambda a, b: math.dist(a, b) * km_px
    # R1 the recipe
    if M.get("zoom") != 9: fail("R1", f"the home map is zoom {M.get('zoom')}; the look is the zoom 9 recipe (a zoom 11 sheet has too few rivers and woods and comes out bare)")
    if M.get("relief_as", S) != "carolinas" or M.get("smooth") != 2.2: fail("R1", 'maps.json: the home map needs "relief_as": "carolinas" and "smooth": 2.2')
    if S not in J.get("sheets", []): fail("R1", f'maps.json "sheets" does not list "{S}"')
    sp = importlib.util.spec_from_file_location("places", f"{F}/kit/data/places.py"); P = importlib.util.module_from_spec(sp)
    try:
        sp.loader.exec_module(P); pm = P.MAPS[S]
        if abs(pm["w_args"]["forest"] - .54) > 1e-6 or pm["s"] != .8: fail("R1", "kit/data/places.py: the home map does not carry the zoom 9 numbers (_Z9, woods 0.54, 5 patches)")
        if len(pm["rivers"]) < 20: fail("R3", f"only {len(pm['rivers'])} rivers named for the home map; the reference names every river of the region (the Carolinas: 84). Few rivers = a bare sheet")
    except Exception as e: fail("R1", f"kit/data/places.py has no usable entry for {S} ({type(e).__name__}: {e})")
    # R2, R4 places and the window
    if C.get("look") != "2j": fail("R4", 'desk config: "look" is not "2j"')
    if C.get("fs", 1) != 1 or C.get("town_k", 1) != 1: fail("R11", f"fs {C.get('fs')} / town_k {C.get('town_k')}: painted things are one size, 1.0, on a zoom 9 home map")
    named = [p for p in C.get("places", []) if p.get("name") and not p.get("hidden")]; hero = C.get("hero") or (C["places"][0]["key"] if C.get("places") else None)
    if not 5 <= len(named) <= 7: fail("R4", f"{len(named)} printed names ({', '.join(p['name'] for p in named)}); the look is a handful: 5 to 7 (others: \"hidden\": true, they land on their spoken word)")
    towns = C.get("towns", {}); xy = lambda k: tuple(next((p["xy"] for p in C["places"] if p["key"] == k and p.get("xy")), pt.get(k, (None, None))))
    for p in named:
        x, y = xy(p["key"])
        if x is None: fail("R4", f"{p['key']}: no point in research/GEO.json (no place without a source)"); continue
        u, v = (x - WIN[0]) / WIN[2], (y - WIN[1]) / WIN[3]
        if not (.08 <= u <= .92 and .10 <= v <= .90): fail("R2", f"{p['name']} sits at {u:.0%}, {v:.0%} of the home window: move the map's centre so every named place is well inside it")
        if p["key"] != hero and p["key"] not in towns and p.get("sym") != "dot": fail("R5", f"{p['name']} has a name but no painted town and no dot")
    if hero and xy(hero)[0] is not None and not (.2 <= (xy(hero)[0] - WIN[0]) / WIN[2] <= .8): fail("R2", "the battle is not in the middle 60% of the home window's width")
    # R5 towns
    art = {k: f"{F}/desk/towns_2j/{t['art']}.png" for k, t in towns.items()}; miss = [k for k, f in art.items() if not os.path.exists(f)]
    if miss: fail("R5", f"town pictures missing: {miss} (one line per town in desk/towns_2j/make_towns_2j.py, then run it)")
    md = {}; [md.setdefault(hashlib.md5(open(f, "rb").read()).hexdigest(), []).append(k) for k, f in art.items() if os.path.exists(f)]
    if any(len(v) > 1 for v in md.values()): fail("R5", f"the same town picture is used twice: {[v for v in md.values() if len(v) > 1]} (each town is different)")
    if len([k for k in towns if any(p["key"] == k for p in named)]) < 3: fail("R5", "fewer than 3 named painted towns: a home sheet with one or two places reads as empty")
    # R6 roads: sourced, joined, no end in the open
    RD = load(C["roads_file"]) if C.get("roads_file") else None; lines = {}
    if not RD: fail("R6", 'no "roads_file": the home map prints the sourced roads between its towns (research/ROADS_<name>.json; no source, no road)')
    else:
        for r in C.get("roads", []):
            e = RD.get(r["id"])
            if not e or not str(e.get("source", "")).strip() or len(e.get("ll", [])) < 2: fail("R6", f"road {r['id']}: not in the roads file with a source and a trace"); continue
            l = [px(v) for v in e["ll"]]
            if r.get("cut_at") and r["cut_at"] in RD: u = px(RD[r["cut_at"]]["ll"][0]); l = l[:min(range(len(l)), key=lambda i: math.dist(l[i], u)) + 1]
            if r.get("drop"): l = [v for i, v in enumerate(l) if i not in r["drop"]]
            lines[r["id"]] = l
        if len(lines) < 3: fail("R6", f"{len(lines)} roads: a home map shows the road network between its towns")
        def seg(p, a, b):
            t = max(0, min(1, ((p[0] - a[0]) * (b[0] - a[0]) + (p[1] - a[1]) * (b[1] - a[1])) / (math.dist(a, b) ** 2 or 1))); return math.dist(p, (a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])))
        near = lambda p, skip=None: min([seg(p, a, b) for k, l in lines.items() if k != skip for a, b in zip(l, l[1:])] or [1e9]) * km_px
        for k in towns:
            if xy(k)[0] is not None and near(xy(k)) > 12 and not towns[k].get("no_road"): fail("R6", f"town {k} is {near(xy(k)):.0f} km from the nearest printed road: put it on the network or write \"no_road\": \"why\" in its town entry")
        for k, l in lines.items():                                # R2: a road may leave the home window; it may not run along its edge
            run = 0.0
            for a_, b_ in zip(l, l[1:]):
                n = max(1, int(math.dist(a_, b_) // 4))
                for i in range(n):
                    x, y = a_[0] + (b_[0] - a_[0]) * i / n, a_[1] + (b_[1] - a_[1]) * i / n; m_ = min(x - WIN[0], WIN[0] + WIN[2] - x, y - WIN[1], WIN[1] + WIN[3] - y)
                    if 0 <= m_ < 30: run += math.dist(a_, b_) / n
            if run > 90: fail("R2", f"road {k} runs {run:.0f} map px along an edge of the home window: move the map's centre a little")
        for k, l in lines.items():
            for e in (l[0], l[-1]):
                edge = not (40 < e[0] < 2840 and 40 < e[1] < 1580); town = any(xy(t)[0] is not None and dkm(e, xy(t)) < 12 for t in towns)
                if not (edge or town or near(e, k) < 12): fail("R6", f"road {k} ends in the open at map px {e[0]:.0f}, {e[1]:.0f}: a road ends at a town, a junction or the sheet's edge")
    # R7 fords, R8 border
    if lines and not C.get("big_rivers"): fail("R7", '"big_rivers" is empty: name the rivers that were forded or ferried on the date, so the road bed stops at each bank')
    if G.get("lines") and not C.get("border"): fail("R8", f"research/GEO.json holds lines {list(G['lines'])} but the sheet prints no border")
    # R10 the key plate
    K = C.get("key")
    if not K: fail("R10", "no key plate")
    else:
        kw, kh = 568 * K.get("k", 1.2), 196.7 * K.get("k", 1.2) * (len(K.get("rows", [])) + 1 + 1.76) / 4.76; kx, ky = K["xy"]      # about the size desk/sheet2j.py prints (map px)
        if not (WIN[0] <= kx and kx + kw <= WIN[0] + WIN[2] and WIN[1] <= ky and ky + kh <= WIN[1] + WIN[3]): fail("R10", f"the key plate (map px {kx:.0f},{ky:.0f} + {kw:.0f} x {kh:.0f}) is not inside the home window {WIN}")
        if min(kx - WIN[0], WIN[0] + WIN[2] - kx - kw) > 80 or min(ky - WIN[1], WIN[1] + WIN[3] - ky - kh) > 80: fail("R10", "the key plate is not in a corner of the home window")
        for p in C.get("places", []):
            x, y = xy(p["key"])
            if x is not None and kx - 60 < x < kx + kw + 60 and ky - 60 < y < ky + kh + 60: fail("R10", f"the key plate sits on or against {p['key']}")
        if abs(K.get("px_per_km", 0) * km_px - 1) > .01: fail("R10", f"scale bar: px_per_km {K.get('px_per_km')} but this map is {1 / km_px:.3f} map px per km")
        if not K.get("title") or not any(c.isdigit() for c in K["title"]): fail("R10", "the key's title names the region and the year")
    for f in ("sheet.jpg", "sheet_nokey.jpg"):
        if not os.path.exists(f"{F}/desk/sheets/{S}/{f}"): fail("files", f"desk/sheets/{S}/{f} is not made: python3 tools/film_maps/make_maps.py {film} {S}")
[print(" ", n) for n in note]
if bad: print(f"HOME MAP BROKEN ({film}, sheet {S}): {len(bad)} findings"); [print("  -", b) for b in bad]; sys.exit(1)
print(f"HOME MAP OK ({film}, sheet {S})" + (f", {len(note)} accepted" if note else "") + ". Now LOOK: tools/film_maps/show_home.py, beside the reference picture.")
