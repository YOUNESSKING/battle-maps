# Scene agent brief: Stuart #25 (Style W borrow look, LOCK v2 = r22)

You write map scenes for "Jeb Stuart's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/hancock/`
(your scene sources in `scenes-src/`, your built scenes in `scenes/`, sheets in `build/`). Never edit anything under `marion/`, `research/`,
`vicksburg/` or the symlinked kit (`stuart/kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's LOCKED files).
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
4. `stuart/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan), `stuart/audio/timing.json` (paragraph times),
   `stuart/research/FACT_NOTES.md` (+ FACTCHECK_A/B/C) + `stuart/research/GEO.json` (facts, coordinates), `stuart/OWNER_DECISIONS.md`.
5. STYLE_LOCK rules that still apply (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or
   after its word via `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big
   card at a time; generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols (infantry X, cavalry slash,
   artillery = the kit gun box), several boxes per army (max ~12 per side), >= ~60 px apart, never crossing each other, no idle units in
   action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides (Longstreet #22 pattern):** Confederates (Stuart's side) are BLUE = unit side `"allies"`, banner/flag nation `"sc"` (its files hold the
  Confederate First National, 13 stars). The Union is RED = unit side `"british"`, nation `"gb"` (its file holds the US 34-star; the coordinator runs
  `python3 tools/flag_dates.py SCENE` for 1864 scenes (e2, end) after the build). Never use nation `"us"` (it would draw a BLUE Union banner).
  (Done by the coordinator: `assets/media/moultrie_flag.png` = the First National, `gb_flag_1606.png` = the US 34-star, as Longstreet.)
- **THE ARMIES** (BW.legend): `[{ name: "Confederates", sub: "<e.g. Stuart's cavalry>", color: "#2c57b7" }, { name: "Union", sub: "<e.g. McClellan's army>", color: "#bc2528" }]`
  in EVERY scene with units (the colour swap must be clear). The pocket-watch plaque replaces the date plate: `BW.dateNow(...)`, `B.date(text, t)` /
  `BW.date`, `BW.time`; year only until a day is spoken ("June 1862" style until "the eleventh of June" is said). Step THE ARMIES out around big
  cards / the ledger as test-bw-m3f does.
- **Banners** (`BANNER(key, name, nation, unitIdOr[x,y], t, { side })`): portraits in assets/media/<key>_head.png: stuart, lee, jackson, hampton
  (blue, nation "sc"); hooker, sickles, gregg, sheridan (red, nation "gb"); mcclellan, pleasonton may be added by the coordinator (missing ones show
  initials: prefer a name TAG on the unit for them if the file is missing when you build). Stuart's banner only on/after "Stuart" is spoken in the
  body (in the hook: the "?" mystery banner with `o.myst` until the name slam in hook-b). Minor people as name TAGS on units (COOKE, PORTER,
  LATANÉ, BURKE, ALEXANDER, A. P. HILL, BUFORD, MCCLELLAN (the adjutant, m3-4), JONES, PLEASONTON if no portrait).
- **Unit types:** cavalry boxes (slash) for Stuart's brigades and all Union cavalry (Cooke, the Old Church squadron, Pleasonton, Buford, Gregg,
  Sheridan); infantry boxes (X) for McClellan's corps, Lee's and Jackson's infantry at Chancellorsville and Hooker's corps; artillery = the kit gun box
  (Stuart's two guns on the ride, the Hazel Grove and Fairview guns, the single gun on Fleetwood Hill, Union guns at Brandy). Supply = wagon (the
  burned wagons at Garlick's, the 125 wagons in e-1). A train on the railroad at Tunstall's = a moving red supply/wagon mark along the baked railroad.
  **Cavalry charges are boxes moving with dust; carbine and pistol fire uses BW.musketVolley / BW.musketShot (auto-aim)** in voice pauses.
  Spread each volley's shots along the WHOLE front of the firing boxes (~28 shots per ~300 screen px, as r22 m3f). Muzzle-to-target ~65-85 screen px.
  End every march >= 0.3 s before a volley's first shot. Run `python3 tools/shot_risk.py SCENE` after each build. Cannon = `BW.cannon` with the
  "cannon" smoke preset (ONE smoke preset per scene).
- **Maps** (`kit/data/places.py`; build BASE): `penwide` (z11 Peninsula, the dive start), `rich` (z14 Richmond - Chickahominy - Mechanicsville, the dive
  landing; m1a, m1g), `ride` (z12 the ride + Yellow Tavern), `chanc` (z14 Chancellorsville), `brandy` (z13 Brandy Station), `east` (z8 overview).
  PLACE keys and notes: `kit/PLACES.md` + `research/GEO.json` + `research/GEO_NOTES.md`. Baked towns/labels are fixed art: keep units, banners
  and cards >= 20 px off them. Use `LYT(lat, lon)` for anything else. Live story labels (`PLACE_LABEL`) only on their spoken word.
- **NO TILT** (Longstreet lesson 8): never call `BW.tilt` in any scene.
- **Night LIGHT needs a start value** (Longstreet lesson 5). Night scenes: m1d end (the night ride), m2c (moonlight 2 May; it ends at dawn 3 May).
- **Weather/time** only where confirmed: the flooded Chickahominy (14 Jun 1862: draw it as wider water shimmer + the broken bridge, no rain);
  bright moonlight at Chancellorsville (night 2 May); fog at Beverly's Ford at dawn 9 Jun 1863 (a light pale wash near the ford only, gone by the
  church fight). Nothing else (no rain, no snow).
- **Facts:** `research/FACT_NOTES.md` (+ FACTS_A/B, FACTCHECK_C). Politics: the military story only (no Lost Cause framing, no glorification).
- **Build** (from `stuart/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print `LOOK LOCK OK`
  and no lint error. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end`, make ONE contact sheet per scene (PIL) ->
  `build/sheet-SCENE.jpg`. Look at every frame: overlapping labels, units on baked town names, empty frame edges (camera clamped inside
  2880x1620), anything appearing before its word, idle units in action shots, boxes crossing each other. Up to 3 rounds per scene. Delete
  `.hyperframes/` snapshot folders after.
- **Scene duration** = from FIRST_TAG start to the next paragraph start (automatic). Times in a scene are scene seconds.
- **Models:** the Custer #23 scenes (Civil War cavalry, the newest Civil War film in this look) are in `scenes-src-custer-ref/` (built for custer's
  maps; copy their PATTERNS: the musketVolley wrapper + `_camH` camera holds at the top of hook-a.js / hook-d.js, camera(), the ledger + method card
  in m1e/m2c/m3c, E.decide in m2b2, E.subscribe in sub, E.final in end, the name slam / snap cuts in hook-b, BW.cannon in hook-c / m1d); Wayne's in
  `scenes-src-wayne-ref/` (m1e/m2d/m3d method card with dim placeholders: the m2d-style method card needs the m1e pattern or it shows an empty slot).
- **Do not repeat earlier critic defects** (`custer/critics/full_r*`, `longstreet/critics/full_r*`, `wayne/critics/full_r*`): no 8-16 s stretches
  with nothing new; near-empty scene openings; labels on their words, not before; archive labels must match the picture; no static holds > 4 s;
  one woods style per region; cards that announce captures in the lower third; method card + ledger each alone for ~4 s; boxes never interleave
  with enemy boxes (a charge stops ~40 px short, then BW.rout / BW.hit); a unit's commander tag on its OWN side's box.

## Scenes (scene: tags, map)
hook-a: hook-1..hook-2, penwide + `--inset rich` (the dive; cannon preset: one red gun on the Union line in the pause after "was weak") ·
hook-c: hook-3, ride (musket: the charge through the Union squadron; flooded Chickahominy) · hook-d: hook-3b, ride (Cooke tag, "?" banner) ·
hook-b: hook-4, rich (gold name slam + 3 snap cuts THE RIDE / THE GUNS / THE HILL + gold title; the snap cuts may show other maps' looks only
through this scene's own map: draw them on `rich` or as cards, as Custer/Wayne hook-b did) · m1a: m1-1, rich · m1b: m1-2, ride · m1c: m1-3..m1-4,
ride (Old Church volley) · m1d: m1-5, ride (Garlick's, Tunstall's train volley, night ride) · m1e: m1-6..m1-7, ride (E.decide + the bridge) ·
m1f: m1-8, ride (the loop, ledger, method row 1) · m1g: m1-9, rich (Seven Days, cliffhanger) · sub: sub, east · m2a: m2-1, chanc · m2b: m2-2,
chanc (Jackson's flank attack, musket.day volleys) · m2c: m2-3..m2-4, chanc (musket.night: Jackson shot; Stuart takes over; dawn) · m2d: m2-5,
chanc (Hazel Grove taken, the guns roll in; no fire or a musket preset) · m2e: m2-6, chanc (cannon: Hazel Grove guns vs Fairview) · m2f:
m2-7..m2-8, chanc (the reunion, ledger, method row 2, Jackson's death, cliffhanger) · m3a: m3-1..m3-2, brandy · m3b: m3-3, brandy (musket: Buford
at dawn, St. James Church) · m3c: m3-4..m3-5, brandy (cannon: the single gun on Fleetwood) · m3d: m3-6, brandy (musket: the fight for the hill) ·
m3e: m3-7, brandy (withdrawal, ledger, method row 3) · e1: e-1, east (the Gettysburg ride) · e2: e-2, ride (Yellow Tavern, 1864 flags) ·
end: end, ride (E.final, method recap).

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words), a passing `--borrow` build, and
`build/sheet-<scene>.jpg` (frames every ~2.5 s). Then report: scene list, build lines, anything you could not do, any fact you were unsure of.
