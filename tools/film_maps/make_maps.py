"""Make a film's maps with the one locked chain (STYLE_LOCK 2k), in the right order, and record them. Reads <film>/maps.json + <film>/kit/data/places.py.
usage (repo root):  python3 tools/film_maps/make_maps.py FILM [MAP ...] [--fetch-rivers] [--sheets-only] [--finish-only]
  MAP ...          only these maps (default: all of maps.json); a map with "art" (a committed picture) gets that picture, the chain makes only its masks
  --fetch-rivers   fetch the river data again although <film>/kit/data/rivers_<map>.json exists (this moves the woods: see README, "What repeats")
  --sheets-only    only the desk sheets; --finish-only: only the lists, the dive pair, the proof and the record
A map with "dive": {"wide": W, "onto": B} is the cloud dive's close map: its window is computed (B's centre, W's zoom + 3 = exactly 8x) and written into maps.json; when
every map is made the pair is checked (DIVE PAIR OK), copied to marion/assets/<FILM>_<map>_m*.jpg and its closeBox + target written into dive/films/<FILM>_clean.json.
Per map: 1 relief (bake.py, bake_hd.py, make_land.py, fetch_3dep_km.py)  2 rivers  3 make_w.py + make_m.py  4 border  5 relief_km.py. Then slots, PLACES.md, the desk
sheets, maps_proof.jpg and maps_record.json (tools/check_map_lock.py --record). Logs: <film>/logs/map_<map>.log. About 5 min and 3 GB a map; one map at a time."""
import argparse, glob, importlib.util, json, math, os, shutil, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
a = argparse.ArgumentParser(); a.add_argument("film"); a.add_argument("maps", nargs="*"); [a.add_argument("--" + f, action="store_true") for f in ("fetch-rivers", "sheets-only", "finish-only")]; a = a.parse_args()
F = os.path.abspath(os.path.join(R, a.film)); os.chdir(F); J = json.load(open("maps.json")); M = J["maps"]; [os.makedirs(d, exist_ok=True) for d in ("logs", "assets/src", "build")]
miss = [p for p in ("numpy", "scipy", "cv2", "PIL", "skimage", "fontTools") if not importlib.util.find_spec(p)]
if miss: sys.exit(f"missing python packages {miss}: pip install scikit-image opencv-python-headless scipy pillow fonttools brotli")
bad = [m for m in a.maps if m not in M]
if bad: sys.exit(f"{bad} not in {a.film}/maps.json (it has {list(M)})")
DV = {m: c["dive"] for m, c in M.items() if c.get("dive")}           # the cloud dive's close map: {"dive": {"wide": the wide map, "onto": the map whose centre it lands on}}
for m, d in DV.items():                                              # its window is computed, never typed: three zoom steps (exactly 8x) inside the wide map, centred on "onto"
    if d.get("wide") not in M or d.get("onto") not in M or M[d["wide"]].get("dive"): sys.exit(f'{m}: "dive" must name two other maps of maps.json: {{"wide": ..., "onto": ...}} (it has {list(M)})')
    w = dict(lat=M[d["onto"]]["lat"], lon=M[d["onto"]]["lon"], zoom=M[d["wide"]]["zoom"] + 3)
    if {k: M[m].get(k) for k in w} != w:
        M[m].update(w); print(f"{m}: the dive's close map, window written into maps.json: {w}")
        open("maps.json", "w").write("{\n" + ",\n".join(f" {json.dumps(k)}: " + ("{\n" + ",\n".join(f"  {json.dumps(n)}: {json.dumps(c)}" for n, c in v.items()) + "\n }" if k == "maps" else json.dumps(v)) for k, v in J.items()) + "\n}\n")
    o = lambda c: [int((c["lon"] + 180) / 360 * 256 * 2 ** c["zoom"] - 1440), int((1 - math.asinh(math.tan(math.radians(c["lat"]))) / math.pi) / 2 * 256 * 2 ** c["zoom"] - 810)]   # tools/bake.py: the window's corner
    b = [o(M[m])[i] / 8 - o(M[d["wide"]])[i] for i in (0, 1)]
    if not (0 <= b[0] <= 2520 and 0 <= b[1] <= 1417.5): sys.exit(f"{m}: its window would start at {b} of the wide map {d['wide']} (2880 x 1620, the window is 360 x 202.5): it leaves the map. Move the centre of {d['wide']} nearer to the centre of {d['onto']}")
def dive(m, d):
    """Check the pair (close exactly 8x inside wide, neither black), put the four pictures where the dive page reads them, write the geometry into the dive's film file."""
    from PIL import Image; Image.MAX_IMAGE_PIXELS = None
    w, film, MA = d["wide"], os.path.basename(F), f"{R}/marion/assets"; A, B = (json.load(open(f"assets/{n}.json")) for n in (w, m))
    box = [(B["origin_world_px"][i] / 8 - A["origin_world_px"][i]) for i in (0, 1)] + [B["size"][0] / 8, B["size"][1] / 8]
    if B["zoom"] - A["zoom"] != 3 or A["size"] != B["size"]: sys.exit(f"DIVE PAIR BROKEN: {m} (zoom {B['zoom']}, {B['size']}) is not exactly 8x inside {w} (zoom {A['zoom']}, {A['size']}): bake both again with make_maps.py")
    if box[0] < 0 or box[1] < 0 or box[0] + box[2] > A["size"][0] or box[1] + box[3] > A["size"][1]: sys.exit(f"DIVE PAIR BROKEN: the close window {box} (in {w} map px) leaves the wide map {A['size']}: move the wide map's centre nearer to the centre of {d['onto']}")
    cp = [(f"assets/{w}_m.jpg", f"{film}_{w}_m.jpg"), (f"assets/{w}_m_close.jpg", f"{film}_{w}_m_close.jpg"), (f"assets/{m}_m.jpg", f"{film}_{m}_m.jpg"), (f"assets/{m}_m_close.jpg", f"{film}_{m}_m2.jpg")]
    for src, _ in cp:
        if not os.path.exists(src): sys.exit(f"DIVE PAIR BROKEN: {src} is missing: python3 tools/film_maps/make_maps.py {a.film} {src.split('/')[1].split('_m')[0]}")
        if Image.open(src).convert("L").resize((64, 36)).getextrema()[1] < 8: sys.exit(f"DIVE PAIR BROKEN: {src} is black (no river or creek inside the map: see the README)")
    for src, dst in cp: shutil.copy(src, f"{MA}/{dst}")              # the names carry the film: no other film's art is touched
    f = f"dive/films/{d.get('film', film + '_clean')}.json"; tgt = [box[0] + box[2] / 2, box[1] + box[3] / 2]
    if os.path.exists(f):
        q = json.load(open(f)); q["maps"].update(wide=f"{film}_{w}", wideSize=A["size"], close=f"{film}_{m}", closeBox=box); q["target"] = tgt; json.dump(q, open(f, "w"), indent=1)
    print(f"DIVE PAIR OK: {m} is exactly 8x inside {w}: closeBox {box}, target {tgt} ({w} map px)" + (f", written into {f}" if os.path.exists(f) else f"; no {f} to write them into") + f"; pictures: marion/assets/{film}_{w}_m.jpg, _m_close.jpg, {film}_{m}_m.jpg, _m2.jpg", flush=True)
def run(m, *c, env=None):
    log = open(f"logs/map_{m}.log", "a"); s = " ".join([f"{k}={v}" for k, v in (env or {}).items()] + ["python3", *c]); print("  " + s, flush=True); log.write(f"\n$ {s}\n"); log.flush()
    if subprocess.run([sys.executable, *c], stdout=log, stderr=log, env={**os.environ, **(env or {})}).returncode: sys.exit(f"STOPPED at: {s}\nsee {F}/logs/map_{m}.log")
def rivers(m, c):
    f = f"kit/data/rivers_{m}.json"
    if os.path.exists(f) and not a.fetch_rivers: print("  rivers: the recorded", f); return
    names = subprocess.run([sys.executable, "-c", "import sys,hashlib;sys.path.insert(0,'kit/data');from places import MAPS;print(hashlib.md5(repr(sorted({n for C in MAPS.values() for n in C.get('nhd',[])})).encode()).hexdigest()[:8])"], capture_output=True, text=True, check=True).stdout.strip()
    D = f"assets/src/nhd/{names}"; os.makedirs(D, exist_ok=True)      # the fetcher keeps only the names of places.py: other names = another cache
    if c.get("hu4"): run(m, "kit/fetch_rivers_gpkg.py", D, "get", *c["hu4"]); run(m, "kit/fetch_rivers_gpkg.py", D, "map", m)
    else: json.dump({}, open(f, "w"))                                # no river named: a dry map
    if c.get("natural_earth"): run(m, "kit/fetch_rivers_ne.py", m)
    if c.get("smooth"): run(m, "kit/smooth_rivers.py", m, str(c["smooth"]))
    run(m, "kit/river_lines.py")
    dry = [k for k, v in json.load(open(f)).items() if not v]
    if dry: print(f"  WARNING: no line found for {dry}: wrong GNIS name, or its subregion is not in hu4")
def bake(m, c):
    print(m, flush=True); open(f"logs/map_{m}.log", "w").close()
    run(m, "tools/bake.py", m, str(c["lat"]), str(c["lon"]), str(c["zoom"]), str(c.get("exag", 2.0))); run(m, "tools/bake_hd.py", m, env={"LIFT": "1"})
    shutil.copy(f"assets/{m}_hd_lift.jpg", f"assets/{m}_hd_lift_plain.jpg"); run(m, "tools/make_land.py", m)
    if c.get("survey_dem"): run(m, "tools/fetch_3dep_km.py", m)
    rivers(m, c); run(m, "kit/make_w.py", m, f"assets/{m}_w.jpg", f"close=assets/{m}_w_close.jpg"); run(m, "kit/make_m.py", m)
    from PIL import Image; Image.MAX_IMAGE_PIXELS = None
    if Image.open(f"assets/{m}_m.jpg").convert("L").resize((64, 36)).getextrema()[1] < 8: sys.exit(f"STOPPED: assets/{m}_m.jpg is black. The painter needs at least one river or creek inside the map: name one in places.py (nhd + rivers) and its subregion in maps.json hu4, delete kit/data/rivers_{m}.json, run again")
    if c.get("border"): run(m, "tools/draw_border_km.py", m)
    if c.get("art"):                                                 # a committed picture IS the map: the chain made only its masks and projection
        for suf, src in c["art"].items(): t = f"assets/{m}_m{suf}.jpg"; os.path.lexists(t) and os.remove(t); shutil.copy(f"{R}/{src}", t); print("  copied", src)
        return
    for f in glob.glob(f"build/relief_src/{m}_m*.jpg"): os.remove(f)  # relief_km.py keeps a copy of the flat art and always starts from it: a stale copy = the OLD map
    e = {k: v for k, v in (("RELIEF_AS", c.get("relief_as")), ("RELIEF_CREST", "0" if c.get("crest") is False else None)) if v}; run(m, "tools/relief_km.py", m, env=e or None)
def finish():
    if os.path.exists("tools/map_slots.py"): run("finish", "tools/map_slots.py")
    else:
        for slot, m in [(x, y) for x, y in J.get("slots", {}).items() if os.path.exists(f"assets/{y}.json")]: q = json.load(open(f"assets/{m}.json")); q["name"] = m; json.dump(q, open(f"assets/{slot}.json", "w"), indent=1)
    if os.path.exists("tools/places_md_km.py"): run("finish", "tools/places_md_km.py")
    else: places_md()
def places_md():
    sys.path[:0] = ["kit", "kit/data"]; from proj import ll2px; from places import PLACES
    G = json.load(open("research/GEO.json"))["points"]; note = {k.split("/")[-1]: v for k, v in G.items()}
    L = ["# Places (lat/lon -> map px)", "", "Map px = the 2880 x 1620 world. Generated by tools/film_maps/make_maps.py. No name is baked: every name is a live label.", ""]
    for m in M:
        if not os.path.exists(f"assets/{m}.json"): continue
        L += [f"## {m}", "", "| PLACE key | lat, lon | map px | acc | what it was |", "|---|---|---|---|---|"]
        for k, (la, lo) in PLACES.items():
            x, y = ll2px(m, la, lo)
            if 0 <= x <= 2880 and 0 <= y <= 1620: L.append(f"| `{k}` | {la:.5f}, {lo:.5f} | {x:.0f}, {y:.0f} | {note[k].get('acc_m', '?')} m | {note[k].get('note', '')} |")
        L.append("")
    open("kit/PLACES.md", "w").write("\n".join(L))
def proof():
    if os.path.exists("tools/maps_proof.py"): return run("finish", "tools/maps_proof.py")
    sys.path[:0] = ["kit", "kit/data"]; from PIL import Image, ImageDraw, ImageFont; from proj import ll2px; from places import PLACES; Image.MAX_IMAGE_PIXELS = None
    T = ImageFont.truetype("tools/cinzel-600.ttf", 20); ms = [m for m in M if os.path.exists(f"assets/{m}_m.jpg")]; S = Image.new("RGB", (2900, 830 * len(ms) + 10), (20, 20, 20))
    for i, m in enumerate(ms):
        for j, suf in enumerate(("", "_close")):
            b = Image.open(f"assets/{m}_m{suf}.jpg").convert("RGB"); b = b.resize((1440, 810), Image.LANCZOS) if not j else b.crop((2160, 1215, 3600, 2025)); d = ImageDraw.Draw(b)
            for k, ll in PLACES.items():
                x, y = ll2px(m, *ll); x, y = (x / 2, y / 2) if not j else (x * 2 - 2160, y * 2 - 1215)
                if 0 < x < 1440 and 0 < y < 810: d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(220, 30, 30), outline="white"); d.text((x + 7, y - 9), k, font=T, fill=(255, 245, 200), stroke_width=2, stroke_fill=(20, 20, 20))
            d.text((10, 8), f"{m}  " + ("close look, centre, 1:1" if j else "whole"), font=T, fill="white", stroke_width=3, stroke_fill="black"); S.paste(b, (j * 1450 + 5, i * 830 + 10))
    S.save("build/maps_proof.jpg", quality=88)
if not a.sheets_only and not a.finish_only:
    for m in a.maps or M:
        bake(m, M[m])
if not a.sheets_only: finish()
if not a.finish_only:
    for s in J.get("sheets", []):
        if not a.maps or s in a.maps: print("sheet", s, flush=True); run(s, "desk/make_sheet.py", s); run(s, "desk/make_sheet.py", s, "--no-key")
absent = [m for m in M if not os.path.exists(f"assets/{m}_m.jpg")] + [s for s in J.get("sheets", []) if not os.path.exists(f"desk/sheets/{s}/sheet.jpg")]
if absent: sys.exit(f"done, but still missing: {absent}. No proof sheet and no record until every map of maps.json is made.")
[dive(m, d) for m, d in DV.items()]
proof(); print("LOOK at", f"{F}/build/maps_proof.jpg"); sys.exit(subprocess.run([sys.executable, f"{R}/tools/check_map_lock.py", a.film, "--record"]).returncode)
