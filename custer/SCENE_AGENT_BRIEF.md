# Scene agent brief: Custer #23 (Style W borrow look, LOCK v2 = r22)

You write map scenes for "George Armstrong Custer's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/custer/`
(your scene sources in `scenes-src/`, your built scenes in `scenes/`, sheets in `build/`). Never edit anything under `marion/`, `research/`,
`vicksburg/` or the symlinked kit (`custer/kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's LOCKED files).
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
4. `custer/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan), `custer/audio/timing.json` (paragraph times),
   `custer/research/FACT_NOTES.md` (+ FACTCHECK_A/B/C) + `custer/research/GEO.json` (facts, coordinates), `custer/OWNER_DECISIONS.md`.
5. STYLE_LOCK rules that still apply (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or
   after its word via `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big
   card at a time; generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols (infantry X, cavalry slash,
   artillery = the kit gun box), several boxes per army (max ~12 per side), >= ~60 px apart, never crossing each other, no idle units in
   action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides:** the Union (Custer's side) is BLUE = unit side `"allies"`, banner/flag nation `"us"` (its file holds the US 34-star; the
  coordinator's `tools/flag_dates.py` swaps the scene copy to the 35-star for 1864-65 and the 37-star for 1876 after the build). Confederates
  are RED = unit side `"british"`, nation `"gb"` (its file holds the Confederate battle flag). At the Little Bighorn (scene `end`): the 7th
  Cavalry BLUE ("allies"/"us"), the Lakota / Cheyenne / Arapaho RED ("british") with NO flag (never SIDEFLAG("gb") there) and no banner.
- **THE ARMIES** (BW.legend): `[{ name: "Union", sub: "<e.g. Gregg + Custer>", color: "#2c57b7" }, { name: "Confederates", sub: "<e.g. Stuart's cavalry>", color: "#bc2528" }]`;
  in `end`: `[{ name: "7th Cavalry", sub: "Custer", ... blue }, { name: "Lakota · Cheyenne · Arapaho", sub: "the village", ... red }]`.
  The pocket-watch plaque replaces the date plate: `BW.dateNow(...)`, `B.date(text, t)` / `BW.date`, `BW.time`. Step THE ARMIES out around big cards / the ledger as test-bw-m3f does.
- **Banners** (`BANNER(key, name, nation, unitIdOr[x,y], t, { side })`): portraits in assets/media/<key>_head.png for custer, lee, grant and
  (being fetched now; check the folder) gregg, stuart, sheridan, early, rosser, pickett. Missing portraits show initials automatically: prefer a
  name TAG on the unit (UNIT name/nameAt) for minor people (Rosser, Ramseur, Walker, Town). Custer's banner only on/after "Custer" is spoken
  (hook: the "?" mystery banner with `o.myst` until the name slam in hook-b).
- **Unit types:** cavalry boxes (slash) for every cavalry unit (almost all units in moves 1-3), infantry (X) for Pickett / the corps at Cedar
  Creek / Ord's infantry, artillery = the kit gun box (Pennington's battery, Walker's park), supply = wagons / the trains (Appomattox Station).
  Charges = boxes moving with dust (`march`); carbine and pistol fire = `BW.musketVolley` / `BW.musketShot` (auto-aim). Spread each volley's
  shots along the WHOLE front of the firing boxes (~28 shots per ~300 screen px, as r22 m3f; Longstreet's pilot-1 bug was all shots from one
  spot = a blob 4-5x r22's size). Volley onsets in voice pauses (never on a word); cannon shots in pauses (the limiter dips the voice).
  Run `python3 tools/shot_risk.py SCENE` after each build (flash-sync gate pre-check: a ripple's first shot alone on its frame).
- **Maps** (`kit/data/places.py`; build BASE): `gwide` (z11 wide Gettysburg region, s ~0.8; only the dive/hook-a), `gettys` (z14: Gettysburg town,
  Cemetery Ridge AND East Cavalry Field 5 km east, s ~1.6-3), `east` (z9 PA-MD-VA overview, s ~0.8), `cedar` (z13, s ~1.6), `appo` (z14, s ~1.6),
  `lbh` (z14, s ~1.6, open plains, no roads). `PLACE("<key>")` keys are in places.py PLACES (rummel_farm, cress_ridge, lott_farm, hanover_lowdutch,
  cemetery_ridge, copse_of_trees, seminary_ridge, belle_grove, middletown, strasburg, cedar_creek_bridge, hupps_hill, fishers_hill, newtown,
  appomattox_station, walker_park, courthouse, mclean_house, new_hope, petersburg, amelia, sailors_creek, farmville, lynchburg, last_stand_hill,
  reno_hill, ford_a, ford_b, weir_point, calhoun_hill, village_south / village_centre / village_north ...); baked roads in `GD.bake.roads`
  (ids per map in places.py: gettys hanover / lowdutch / lane / baltpike / york ...; cedar pike / back / middle / frontroyal; appo stage /
  stationrd / legrand), rails in `GD.bake.rails` (appo `southside` = the South Side Railroad; east `southside`, `danville`). Baked towns/labels are
  fixed art: keep units, banners and cards >= 20 px off them. Use `LYT(lat, lon)` for anything else (GEO.json has 138 checked points).
- **NO TILT** (Longstreet lesson 8, owner "the maps are low quality"): never call `BW.tilt` in any scene (it blurs the whole frame). Check a
  100 % crop of one close frame per scene.
- **Night LIGHT needs a start value** (Longstreet lesson 5): a LIGHT("night") tween of #pins/#overlay without a start value starts from
  brightness(0) = a 1 s black snap.
- **Weather/time** only where confirmed: fog over Cedar Creek before dawn 19 Oct 1864 (m2b), bright moonlight at Appomattox Station 8 Apr ~9 PM
  (m3b), dusk/night where the script says dark. Nothing else.
- **Build** (from `custer/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print
  `LOOK LOCK OK` and no lint error. Then `python3 tools/flag_dates.py SCENE` for every 1864-76 scene. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end`,
  copy the frames to `scenes/SCENE/snapshots/` and make ONE contact sheet per scene (PIL) -> `build/sheet-SCENE.jpg`.
  Look at every frame: overlapping labels, units on baked town names, empty frame edges (camera clamped inside 2880x1620), anything
  appearing before its word, idle units in action shots, boxes crossing each other. Up to 3 rounds per scene. Delete `.hyperframes/` snapshot folders after.
- **Scene duration** = from FIRST_TAG start to the next paragraph start (automatic). Times in a scene are scene seconds.
- **Models:** the Longstreet #22 scenes (the first full film in this look) are in `custer/scenes-src-longstreet-ref/` (built for longstreet's
  maps; copy their PATTERNS: the musketVolley wrapper at the top of hook-a.js, camera(), the ledger + method card in m1c/m2c/m3d, E.decide in
  m3b2, E.subscribe in sub, E.final in end, the name slam / snap cuts in hook-b, BW.cannon in hook-c / m1b).
- **Do not repeat Longstreet's critic defects** (`longstreet/critics/full_r*_critic*.md`): no 8-16 s stretches with nothing new; labels on their
  words, not before; archive labels must match what the picture shows; no static holds >4 s; one woods style per region.

## Scenes (scene: tags, map)
hook-a: hook-1..hook-2, gwide + `--inset gettys` (the dive; coordinator + agent A) · hook-c: hook-3, gettys (ONE cannon) · hook-d: hook-3b, gettys
(musket volleys) · hook-b: hook-4..hook-5, gettys (night twist + gold name slam + 3 snap cuts + gold title) · m1a: m1-1..m1-2, gettys ·
m1b: m1-3, gettys (carbine volleys) · m1c: m1-4, gettys (the 7th Michigan charge, pistols = musketShot) · m1d: m1-5, gettys (cannon preset:
Union guns into the column; the head-on collision + flank charges, no volleys) · m1e: m1-6, gettys (ledger, quote, method card 1) ·
sub: sub, east · m2a: m2-1, cedar · m2b: m2-2, cedar (fog, volleys) · m2b2: m2-3..m2-3b, cedar (Sheridan, E.decide) · m2c: m2-4..m2-5, cedar
(volleys, the sweep, night bridge, ledger, method card 2) · m3a: m3-1, east · m3b: m3-2..m3-3, appo (cannon preset: Walker's park) ·
m3c: m3-4..m3-5, appo (volleys at dawn, truce, ledger, method card 3) · end: end-1..end-2, lbh (37-star; respectful, no slam, no hatching; E.final).

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words), a passing `--borrow` build, and
`build/sheet-<scene>.jpg` (frames every ~2.5 s). Then report: scene list, build lines, anything you could not do, any fact you were unsure of.
