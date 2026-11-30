"""LOOK LOCK v2: how lock.json v2 was written (the locked file list + values; run from the repo root). Kept as the model for a v3: --relock
alone re-hashes the files already listed but cannot add new ones."""
import glob, json, subprocess, sys
sys.path.insert(0, "research/look_lock_stylew/tools"); import check_look_lock as C
L = json.load(open("research/look_lock_stylew/lock.json"))
v1 = L["history"][0] if L.get("version") == 2 else {"version": 1, "approved": L["approved"], "reference": L["reference"], "commit": "be7eb30b"}
keep = [d for d in L["locked_files"] if not d["path"].startswith("research/look_lock_stylew/golden/")]
F = []
for d in keep:
    d = {k: v for k, v in d.items() if k not in ("sha256", "pending", "not_committed")}; F.append(d)
W = {"marion/kit/js/borrow.js": "the BW module: BW.LOCK (v2), named blocks, auto-aim, plaque, key, ledger, gold title, shots, effect of fire, cannon (superseded CSS clouds unhashed)",
     "marion/kit/js/bwgl.mjs": "the 3D layer: r22 engine gun smoke (smoke3d) + r15 flashes / white bursts, camera solve (superseded r13 clouds unhashed)",
     "marion/kit/build_scene.py": "the --borrow build: smoke3d default, stops tuning / superseded switches, runs the gate (superseded --paint/--cloud3d code unhashed)"}
for d in F:
    if d["path"] in W: d["what"] = W[d["path"]]
DV = "research/style_tests/stylew_borrow/dive_v6copy"
for f, w in [(f"{DV}/index.html", "the dive block page (v6 camera, clouds, white-out, grade; film content from assets/film.js)"), (f"{DV}/world.js", "v6 3D world"),
             (f"{DV}/fx.js", "v6 engine fx (clouds)"), (f"{DV}/overlay.js", "GM overlay (dive plaque)"), (f"{DV}/cloudtex/noise128.bin", "cloud noise"),
             (f"{DV}/tools/make_assets.py", "film file -> dive assets"), (f"{DV}/tools/frames18.mjs", "dive frame renderer (local, SwiftShader)"),
             ("research/style_tests/stylew_borrow/tools/plate_track_r22.py", "dive plaque -> 2D plate track (seam)"),
             ("research/style_tests/stylew_borrow/tools/opening_seam_r22.py", "the seam: warp onto the 2D framing, plate dissolve, crossfade"),
             ("research/style_tests/stylew_borrow/tools/splice_r22.py", "r22 splice (the model for a film's opening splice)")] + \
            [(f, "dive vendor") for f in sorted(glob.glob(f"{DV}/vendor/*"))] + [(f, "dive fonts") for f in sorted(glob.glob(f"{DV}/assets/fonts/*.woff2"))]:
    F.append({"path": f, "mode": "file", "what": w})
G = "research/look_lock_stylew/golden"
for f in sorted(glob.glob(f"{G}/*.json") + glob.glob(f"{G}/*.png") + glob.glob(f"{G}/local/*.png")): F.append({"path": f, "mode": "file", "what": "golden reference (r22 / local)"})
seen = set(); F = [d for d in F if not (d["path"] in seen or seen.add(d["path"]))]
tracked = set(subprocess.run(["git", "ls-files"], capture_output=True, text=True).stdout.split("\n"))
for d in F:
    h, pend = C.digest(d); assert h, d["path"]; d["sha256"] = h
    if pend: d["pending"] = pend
    if d["path"] not in tracked and not d["path"].startswith(G): d["not_committed"] = True
L.update({"version": 2, "approved_short": "r22, owner 2026-11-30 (clouds + opening dive approved)",
 "approved": "owner 2026-11-30: \"Ok lets do it\" (approves the r22 look as the locked look: the copied v6 opening dive, the engine gun smoke, auto-aim; critics A 9 realism/cool, B 9 sync)",
 "reference": "research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4", "history": [v1], "locked_files": F})
L["params"]["blocks"] = {k: v for k, v in C.node_lock().items() if k != "v"}
L["params"]["smoke3d"] = C.smoke3d_defaults()
L["params"]["dive"] = {"retime": "ours = TA * v6 + TB, TA = landDur / 3.35, TB = sw - TA * 16.4 (v6 SW 16.4 -> sw, v6 land 19.75 -> sw + landDur)", "landDur": 1.4,
  "flagsOffBeforeSwap": 0.2, "seam_offsets_s": {"edgeAfter": -1.0, "cloudUntil": 0.5, "wagonEnd": 0.6, "handoff": [1.0, 1.3], "gradeIn": [0.8, 1.4],
  "warp_easeIn": [0.0, 1.4], "plate_track": [0.3, 0.95], "plate_dissolve": [1.0, 1.3], "crossfade": [1.4, 1.6]}, "render": "1280 x 720 (frames18.mjs), lanczos to 1920 x 1080",
  "reference_film": "dive_v6copy/films/marion_r22.json (sw 7.0)"}
L["params"]["audio"]["reference_r22"] = "the r22 audio = r15's (stream-copied since r18): reference_r15 applies"
L["pending"] = {"superseded": {"status": "SUPERSEDED in v2 (not for films): the r13g dive / r13 engine + sprite clouds, --paint (r16), --cloud3d (r17), the r15-only smoke (--smoke-r15); kept in unhashed 'pending' regions for the reference test scenes"},
  "soldiers_vs_boxes": L["pending"]["soldiers_vs_boxes"]}
json.dump(L, open("research/look_lock_stylew/lock.json", "w"), indent=1)
print(len(F), "files;", sum(1 for d in F if d.get("not_committed")), "not committed")
