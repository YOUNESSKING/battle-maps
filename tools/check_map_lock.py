"""THE MAP LOCK (STYLE_LOCK 2k): did this film's maps come out of the locked chain?   prints MAP LOCK OK, or says plainly what is wrong (exit 1).
usage (repo root):  python3 tools/check_map_lock.py FILM            the check, about 5 s
                    python3 tools/check_map_lock.py FILM --deep     also paints the relief again from the flat map and every desk sheet from its base, and compares byte for byte (about 3 min)
                    python3 tools/check_map_lock.py FILM --record   writes FILM/maps_record.json from the files on disk; does the --deep test first and refuses when it fails (make_maps.py calls this)
                    python3 tools/check_map_lock.py FILM --lock-painter   ONLY with the owner's approval: takes this film's painter code as the locked one
What it checks: 1 the painter code of the film = the locked one (tools/film_maps/locked_painter.json); 2 FILM/maps.json names every map, and each has a bake record with the same
window; 3 every file the chain writes is there and is the recorded one (sha256), and so are the inputs (rivers, places, GEO.json, sheet configs); 4 no map picture without a record;
5 the map inside every built scene is the recorded one; 6 the proof sheet exists and is the recorded one.
What it cannot see: a flat map (before the relief) painted over by hand and then recorded. Only a fresh run of make_maps.py on the recorded rivers shows that. A person must still LOOK at the proof."""
import argparse, datetime, glob, hashlib, importlib, json, os, subprocess, sys, tempfile
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); LOCK = f"{R}/tools/film_maps/locked_painter.json"
PAINTER = ["kit/make_w.py", "kit/make_m.py", "kit/water.py", "kit/swamp.py", "kit/proj.py", "kit/lib/make_texture.py", "tools/bake.py", "tools/bake_hd.py", "tools/make_land.py", "tools/fetch_3dep_km.py", "tools/draw_border_km.py", "tools/relief_km.py", "desk/make_sheet.py", "desk/sheet2j.py"]
SHARED = ["research/style_tests/roads_towns/hills/make_hill.py", "research/style_tests/roads_towns/towns/make_town.py"]
a = argparse.ArgumentParser(); a.add_argument("film"); [a.add_argument("--" + f, action="store_true") for f in ("deep", "record", "lock-painter")]; a = a.parse_args()
F = os.path.abspath(os.path.join(R, a.film)); film = os.path.basename(F); REC = f"{F}/maps_record.json"; bad = []
sha = lambda p: hashlib.sha256(open(p, "rb").read()).hexdigest()
def code(p):
    """hash of a script without the film's own folder name"""
    b = open(p, "rb").read()
    for n in {film, "kingsmountain", "littlebighorn"}: b = b.replace(n.encode(), b"FILM")
    return hashlib.sha256(b).hexdigest()
def painter():
    o = {p: code(f"{F}/{p}") if os.path.exists(f"{F}/{p}") else None for p in PAINTER + sorted("kit/lib/towns/" + os.path.basename(x) for x in glob.glob(f"{F}/kit/lib/towns/*.py"))}
    return {**o, **{p: code(f"{R}/{p}") for p in SHARED}}
def end(ok_text):
    if bad: print(f"MAP LOCK BROKEN ({film}): {len(bad)} problem(s)"); [print(" -", b) for b in bad[:40]]; print("What to do: tools/film_maps/README.md, \"When the check fails\". Never fix a map by hand."); sys.exit(1)
    print(ok_text); sys.exit(0)
if a.lock_painter: json.dump({"_": "sha256 of the locked map painter, film folder names taken out (tools/check_map_lock.py --lock-painter; only with the owner's approval)", "code": painter()}, open(LOCK, "w"), indent=1); print("wrote", LOCK); sys.exit(0)
if not os.path.exists(f"{F}/maps.json"): bad.append("no maps.json: the maps were not made by tools/film_maps/make_maps.py"); end("")
J = json.load(open(f"{F}/maps.json")); M = J["maps"]; SH = J.get("sheets", [])
# 1 ---- the painter
L = json.load(open(LOCK))["code"]; P = painter()
for p in sorted(set(L) | set(P)):
    if P.get(p) != L.get(p): bad.append(f"{p} is " + ("missing" if P.get(p) is None else "not the locked painter (it was changed, or is a new one)"))
def files(m, c):
    f = [f"assets/{m}.json", f"assets/{m}_m.jpg", f"assets/{m}_m_close.jpg", f"assets/{m}_m.json", f"assets/{m}_m_water.png", f"assets/{m}_m_land.png", f"assets/{m}_m_swamp.png", f"kit/data/{m}_bake.json"] + [f"kit/data/masks_{m}/{x}.png" for x in ("rivers_w", "woods_w", "towns", "labels", "roads")]
    return f + ([] if c.get("art") else [f"assets/{m}_w.jpg", f"assets/{m}_w_close.jpg", f"assets/src/{m}_hd_elev.npy", f"build/relief_src/{m}_m.jpg", f"build/relief_src/{m}_m_close.jpg"])
inputs = lambda: ["maps.json", "kit/data/places.py", "research/GEO.json"] + [f"kit/data/rivers_{m}.json" for m in M] + [f"desk/places_{s}.json" for s in SH] + sorted(os.path.relpath(p, F) for p in glob.glob(f"{F}/desk/towns_2j/*.png")) + sorted(os.path.relpath(p, F) for p in glob.glob(f"{F}/research/ROADS*.json")) + (["kit/data/ne_lakes.json"] if any(c.get("natural_earth") for c in M.values()) else [])
sheet = lambda s: sorted(os.path.relpath(p, F) for p in glob.glob(f"{F}/desk/sheets/{s}/*"))
def window(m, c):
    p = f"{F}/assets/{m}.json"
    if os.path.exists(p):
        q = json.load(open(p))
        if [q["center"], q["zoom"]] != [[c["lat"], c["lon"]], c["zoom"]]: bad.append(f"{m}: baked for centre {q['center']} zoom {q['zoom']}, maps.json says {[c['lat'], c['lon']]} zoom {c['zoom']}")
def deep():
    """what can be made again from the files on disk is made again: the painted relief and the desk sheets must come out identical"""
    for m, c in M.items():
        if c.get("art"):
            for suf, src in c["art"].items():
                if not os.path.exists(f"{F}/assets/{m}_m{suf}.jpg") or sha(f"{F}/assets/{m}_m{suf}.jpg") != sha(f"{R}/{src}"): bad.append(f"{m}: assets/{m}_m{suf}.jpg is not the committed {src}")
            continue
        if not all(os.path.exists(f"{F}/{f}") for f in files(m, c)): continue
        e = {k: v for k, v in (("RELIEF_AS", c.get("relief_as")), ("RELIEF_CREST", "0" if c.get("crest") is False else None)) if v}
        r = subprocess.run([sys.executable, "tools/relief_km.py", m, "preview"], cwd=F, env={**os.environ, **e}, capture_output=True, text=True)
        if r.returncode: bad.append(f"{m}: relief_km.py failed: {r.stderr.strip().splitlines()[-1]}"); continue
        for suf in ("", "_close"):
            t = f"{F}/build/relief_preview_{m}{suf}.jpg"
            if sha(t) != sha(f"{F}/assets/{m}_m{suf}.jpg"): bad.append(f"{m}: assets/{m}_m{suf}.jpg is not what relief_km.py paints from the flat map: it was changed after the chain")
            os.remove(t)
        print("deep:", m, "relief painted again", flush=True)
    sys.path.insert(0, f"{F}/desk"); os.chdir(F)
    for s in SH:
        if not os.path.exists(f"{F}/desk/sheets/{s}/sheet.jpg"): continue
        with tempfile.TemporaryDirectory(dir=f"{F}/build") as t:
            code_ = f"import sys,json;sys.path.insert(0,{F + '/desk'!r});import make_sheet as K,sheet2j as S;C=json.load(open({F + '/desk/places_' + s + '.json'!r}));S.main({s!r},C,K.places_md({s!r}),{t!r});C=json.load(open({F + '/desk/places_' + s + '.json'!r}));S.nokey({s!r},C,K.places_md({s!r}),{t!r})"
            r = subprocess.run([sys.executable, "-c", code_], cwd=F, capture_output=True, text=True)
            if r.returncode: bad.append(f"sheet {s}: sheet2j.py failed: {r.stderr.strip().splitlines()[-1]}"); continue
            for x in sorted(os.listdir(t)):
                p = f"{F}/desk/sheets/{s}/{x}"
                if x == "sheet_nokey.jpg" and not os.path.exists(p): continue
                if not os.path.exists(p) or sha(p) != sha(f"{t}/{x}"): bad.append(f"sheet {s}: desk/sheets/{s}/{x} is not what make_sheet.py makes from its base")
        print("deep: sheet", s, "made again", flush=True)
for m, c in M.items():
    window(m, c)
    for f in files(m, c):
        if not os.path.exists(f"{F}/{f}"): bad.append(f"{m}: {f} is missing (the chain writes it; maps are not in git, so a fresh checkout has to run make_maps.py)")
for s in SH:
    if not os.path.exists(f"{F}/desk/sheets/{s}/sheet.jpg"): bad.append(f"sheet {s}: desk/sheets/{s}/sheet.jpg is missing (python3 desk/make_sheet.py {s})")
if not os.path.exists(f"{F}/build/maps_proof.jpg"): bad.append("build/maps_proof.jpg is missing: no proof sheet, nobody can have looked at the maps")
for p in glob.glob(f"{F}/assets/*_m.jpg"):
    if os.path.basename(p)[:-6] not in M: bad.append(f"assets/{os.path.basename(p)} is a map that maps.json does not name: where does it come from?")
def blank(f):  # a map with no river or creek bakes black (kit/water.py); a black or flat picture is no map (the film's maps: mean 74-89, spread 17-23)
    import numpy as np; from PIL import Image; Image.MAX_IMAGE_PIXELS = None
    im = Image.open(f); im.draft("L", (600, 600)); g = np.asarray(im.convert("L").resize((400, 400))).astype(float); return g.mean() < 25 or g.std() < 5
for f in [f"assets/{m}_m.jpg" for m in M] + [f"desk/sheets/{s}/sheet.jpg" for s in SH]:
    if os.path.exists(f"{F}/{f}") and blank(f"{F}/{f}"): bad.append(f"{f} is black or blank: not a map (a map with no river or creek bakes black: name a creek in maps.json and bake again)")
if a.record:
    if not bad: deep()
    if bad: print("no record written"); end("")
    ver = {n: getattr(importlib.import_module(n), "__version__", "?") for n in ("numpy", "scipy", "cv2", "PIL", "skimage")}
    q = lambda f: {"sha256": sha(f"{F}/{f}"), "bytes": os.path.getsize(f"{F}/{f}")}
    json.dump({"_": "Written by: python3 tools/check_map_lock.py %s --record (never by hand). The bake record of every map: STYLE_LOCK 2k." % film, "film": film, "recorded": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%MZ"), "python_packages": ver,
        "inputs": {f: q(f) for f in inputs() if os.path.exists(f"{F}/{f}")}, "maps": {m: {"window": {k: c[k] for k in ("lat", "lon", "zoom")}, "made_by": ("committed art " + ", ".join(c["art"].values()) if c.get("art") else f"python3 tools/film_maps/make_maps.py {film} {m}"), "files": {f: q(f) for f in files(m, c)}} for m, c in M.items()},
        "sheets": {s: {"made_by": f"python3 desk/make_sheet.py {s}", "files": {f: q(f) for f in sheet(s)}} for s in SH}, "proof": {"build/maps_proof.jpg": q("build/maps_proof.jpg")}}, open(REC, "w"), indent=1); print("wrote", REC)
if not os.path.exists(REC): bad.append("no maps_record.json: the maps have no bake record (make_maps.py writes it)"); end("")
B = json.load(open(REC)); good = {}
def same(group, fs, why):
    for f, r in fs.items():
        good[f] = r["sha256"]; p = f"{F}/{f}"
        if os.path.exists(p) and sha(p) != r["sha256"]: bad.append(f"{group}: {f} {why}")
        elif not os.path.exists(p) and not any(f in b for b in bad): bad.append(f"{group}: {f} is missing")
same("input", B["inputs"], "changed after the maps were made: make the maps again")
for m, c in M.items():
    if m not in B["maps"]: bad.append(f"{m}: no bake record"); continue
    w = B["maps"][m]
    if w["window"] != {k: c[k] for k in ("lat", "lon", "zoom")}: bad.append(f"{m}: the record is for another window {w['window']}")
    same(m, w["files"], "is not the file the chain wrote (changed by hand, or from another run)")
for m in B["maps"]:
    if m not in M: bad.append(f"{m}: recorded, but no longer in maps.json")
for s in SH:
    if s not in B["sheets"]: bad.append(f"sheet {s}: no record"); continue
    same(f"sheet {s}", B["sheets"][s]["files"], "is not the file make_sheet.py wrote"); [bad.append(f"sheet {s}: {f} has no record") for f in sheet(s) if f not in B["sheets"][s]["files"]]
same("proof", B["proof"], "is not the sheet of these maps")
# 5 ---- what the scenes really show
seen = {}; n = 0
def inode(p):
    st = os.stat(p); k = (st.st_dev, st.st_ino); seen.setdefault(k, None); seen[k] = seen[k] or sha(p); return seen[k]
for suf in ("", "_close"):                             # a battle scene holds its map as assets/relief.jpg + relief_close.jpg
    known = {v for k, v in good.items() if k.startswith("assets/") and k.endswith(f"_m{suf}.jpg")}
    for p in glob.glob(f"{F}/scenes*/*/assets/relief{suf}.jpg"):
        n += 1
        if inode(p) not in known: bad.append(f"{os.path.relpath(p, F)}: the scene shows a map that is not one of the recorded maps")
for p in glob.glob(f"{F}/desk/scenes*/*/scene.json"):
    d = os.path.dirname(p); s = json.load(open(p)).get("sheet")
    for x in ("sheet.jpg", "sheet_nokey.jpg"):
        if os.path.basename(d) != "demo" and s in SH and os.path.exists(f"{d}/assets/{x}"):
            n += 1
            if inode(f"{d}/assets/{x}") != good.get(f"desk/sheets/{s}/{x}"): bad.append(f"{os.path.relpath(d, F)}: the desk scene shows another version of the {s} sheet ({x})")
if a.deep and not a.record: deep()
end(f"MAP LOCK OK ({film}): {len(M)} maps, {len(SH)} desk sheets, {n} map pictures in built scenes, all from the chain" + (", relief and sheets made again byte for byte" if a.deep or a.record else ""))
