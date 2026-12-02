# Scene agent brief: Longstreet #22 (Style W borrow look, LOCK v2 = r22)

You write map scenes for "James Longstreet's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/longstreet/`
(your scene sources in `scenes-src/`, your built scenes in `scenes/`, sheets in `build/`). Never edit anything under `marion/`, `research/`,
`vicksburg/` or the symlinked kit (`longstreet/kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's LOCKED files).
Do not commit or push (the coordinator does). Disk is tight: delete snapshot folders after making a sheet.

## Read first (in this order)
1. `research/look_lock_stylew/LOCK.md` sections 1 and 3 (what is locked, how a film calls the blocks). The look is LOCKED: scenes pass
   CONTENT only (positions, times, units, camera scale, wind direction). Never set smoke values, never `--var smoke3d*`, `--paint`,
   `--cloud3d`, `--smoke-r15`, `--look-test`; never `BW.gl({ dive / diveOff / stratus / fair ... })`, `BW.volley`, `BW.shot`, `BW.gold`,
   `K.FOCUS_* =`, `GD.var` writes, effect sizes (`recoil`, `dust`, `hold`, `back`). `BW.gl({ mpu, shadowK, volley: BW.smoke(preset, {K, wind}) })`
   with ONE smoke preset per scene ("musket.day" / "musket.night" / "cannon") is the whole smoke API.
2. `marion/kit/README.md` (the kit API: UNIT, march, BANNER, SIDEFLAG, PLACE_LABEL, RIVER, HATCH, focus, inkTrace, camera, LIGHT, LIVING, at()).
3. The r22 reference scenes, your models (copy their patterns, NOT their superseded cloud/dive branches):
   `marion/scenes-src/test-bw-m3f.js` (musket volleys, BW.hit/wipe/rout, ledger, timeline, THE ARMIES, plaque),
   `marion/scenes-src/test-bw-m3d.js` (cannon: BW.cannon + BW.smoke("cannon") + capBox),
   `marion/scenes-src/test-bw-hook-a.js` / `test-bw-hook-b.js` (opening, gold name slam, gold title, snap cuts).
   Watch `research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4` stills if you need the look (golden stills in
   `research/look_lock_stylew/golden/*_full.png`).
4. `longstreet/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan), `longstreet/audio/timing.json` (paragraph times),
   `longstreet/research/FACTCHECK_A/B/C.md` + `research/GEO.json` (facts, coordinates), `longstreet/OWNER_DECISIONS.md`.
5. STYLE_LOCK rules that still apply (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or
   after its word via `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big
   card at a time; generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols (infantry X, cavalry slash,
   artillery = the kit gun box), several boxes per army (max ~12 per side), >= ~60 px apart, never crossing each other, no idle units in
   action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides:** Confederates (Longstreet's side) are BLUE = unit side `"allies"`, banner/flag nation `"sc"` (its files hold the Confederate
  First National, 13 stars). The Union is RED = unit side `"british"`, nation `"gb"` (its file holds the US 34-star; the coordinator swaps
  in the 35-star for 1863-64 scenes after the build). Never use nation `"us"` (it would draw a BLUE Union banner).
- **THE ARMIES** (BW.legend): `[{ name: "Confederates", sub: "<e.g. Longstreet's wing>", color: "#2c57b7" }, { name: "Union", sub: "<e.g. Pope's army>", color: "#bc2528" }]`
  (it replaces the side key; the pocket-watch plaque replaces the date plate: `BW.dateNow(...)`, `B.date(text, t)` / `BW.date`, `BW.time`).
  Step THE ARMIES out around big cards / the ledger as test-bw-m3f does.
- **Banners** (`BANNER(key, name, nation, unitIdOr[x,y], t, { side })`): portraits exist for longstreet, lee, jackson, pope, hood, thomas,
  rosecrans, grant, hancock (assets/media/<key>_head.png). Others (porter, jenkins, wood, bragg, sorrel) show initials automatically: prefer a
  name TAG on the unit (UNIT name/nameAt) for minor people instead of a banner.
- **Maps** (`kit/data/places.py`; build BASE): `nva` (wide Virginia, s ~0.75-0.8), `manassas` (z13, s ~1.6), `fredsburg` (z14, s ~1.6),
  `wilderness` (z14, s ~1.6; dense woods = the Wilderness), `chicka` (z13, s ~1.6), `southeast` (z8 rail-journey map, s ~0.8).
  `PLACE("<key>")` keys are in `places.py` PLACES; baked roads are in `GD.bake.roads` (ids per map in places.py), the baked railroads in
  `GD.bake.rails` (`{id, kind: "rail"|"grade", path: [[x, y], ...]}` map px): e.g. manassas `unfinished` (Jackson's line), wilderness
  `unfinished` (Sorrel's route). Baked towns/labels are fixed art: keep units, banners and cards >= 20 px off them.
  Use `LYT(lat, lon)` for anything not in PLACES.
- **Weather:** none, except smoke/brush fires in the Wilderness on 6 May (move 3) and dusk/night light where the script says dark.
- **Build** (from `longstreet/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print
  `LOOK LOCK OK` and no lint error. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end` then copy the frames
  to `scenes/SCENE/snapshots/` and make ONE contact sheet per scene: `python3 kit/make_sheet.py ...` (or PIL) -> `build/sheet-SCENE.jpg`.
  Look at every frame: overlapping labels, units on baked town names, empty frame edges (camera clamped inside 2880x1620), anything
  appearing before its word. Up to 3 rounds per scene. Delete `.hyperframes/` snapshot folders after.
- **Scene duration** = from FIRST_TAG start to the next paragraph start (automatic). Times in a scene are scene seconds.

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words), a passing `--borrow` build, and
`build/sheet-<scene>.jpg` (frames every ~2.5 s). Then report: scene list, build lines, anything you could not do, any fact you were unsure of.
