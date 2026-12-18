# Scene agent brief: Hancock #26 (Style W borrow look, LOCK v2 = r22)

You write map scenes for "Winfield Scott Hancock's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/hancock/`
(your scene sources in `scenes-src/`, your built scenes in `scenes/`, sheets in `build/`). Never edit anything under `marion/`, `research/`,
`vicksburg/` or the symlinked kit (`hancock/kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's LOCKED files).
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
4. `hancock/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan), `hancock/audio/timing.json` (paragraph times),
   `hancock/research/FACT_NOTES.md` (+ FACTCHECK_A/B/C) + `hancock/research/GEO.json` (facts, coordinates), `hancock/OWNER_DECISIONS.md`.
5. STYLE_LOCK rules that still apply (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or
   after its word via `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big
   card at a time; generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols (infantry X, cavalry slash,
   artillery = the kit gun box), several boxes per army (max ~12 per side), >= ~60 px apart, never crossing each other, no idle units in
   action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides (Custer #23 pattern):** Hancock and the Union are BLUE = unit side `"allies"`, banner/flag nation `"us"` (the kit draws
  `assets/media/us_flag_13star.png` = the US 34-star). The Confederates are RED = unit side `"british"`, nation `"gb"` (`gb_flag_1606.png` = the
  Confederate battle flag). The coordinator runs `python3 tools/flag_dates.py e1` (1864+ = 35-star) after building e1.
- **THE ARMIES** (BW.legend): `[{ name: "Union", sub: "<e.g. Hancock's brigade / Hancock's corps>", color: "#2c57b7" }, { name: "Confederates",
  sub: "<e.g. Lee's army>", color: "#bc2528" }]` in EVERY scene with units. The pocket-watch plaque replaces the date plate: `BW.dateNow(...)`,
  `B.date(text, t)` / `BW.date`, `BW.time`; year/month only until a day is spoken. Step THE ARMIES out around big cards / the ledger (test-bw-m3f).
- **Banners** (`BANNER(key, name, nation, unitIdOr[x,y], t, { side })`), portraits in assets/media/<key>_head.png: hancock, meade, mcclellan,
  howard, sickles, gibbon, hunt (blue, nation "us"); lee, longstreet, pickett, armistead, early, pettigrew, trimble (red, nation "gb"). Hancock's
  banner only on/after "Hancock" is spoken in the body; in the hook the "?" mystery banner (`o.myst`) until the name slam in hook-b. Minor people
  as name TAGS on units: SUMNER, 1ST MINNESOTA, VERMONT, CUSTER (m1-3, a tag on a small blue rider/box), WILCOX (optional).
- **Unit types:** infantry boxes (X) for both sides (Hancock's brigade/corps, Early's brigade, the Alabamians, Pickett's/Pettigrew's/Trimble's line);
  artillery = the kit gun box (Hancock's battery at Williamsburg, the Union guns on Cemetery Ridge, the ~150 Confederate guns on Seminary Ridge as a
  row of gun boxes, a Confederate gun in Fort Magruder). Wagons for the Confederate trains (m1-1). Redoubts/earthworks: small drawn marks (ink
  outline) unless the kit has a fort mark. Volleys = BW.musketVolley / BW.musketShot (auto-aim) in voice pauses; spread each volley along the WHOLE
  front of the firing boxes (~28 shots per ~300 screen px, r22 m3f). Muzzle-to-target ~65-85 screen px. End every march >= 0.3 s before a volley's
  first shot. Run `python3 tools/shot_risk.py SCENE` after each build. Cannon = `BW.cannon` with the "cannon" preset (ONE smoke preset per scene).
  Pickett's Charge: a long red front (9 boxes, ~1 mile) crossing open ground under the guns; RED volleys only in voice pauses, spread along the front.
- **Maps** (`kit/data/places.py`; build BASE): `gwide` (z11 Gettysburg area, the dive start), `gettys` (z14 Gettysburg incl. the town + Cemetery
  Hill, the dive landing; hook scenes, m2a-m2b), `gburg` (z15 the battlefield close: Cemetery Hill .. Round Tops, Seminary Ridge; moves 2-3),
  `wburg` (z14 Williamsburg: Fort Magruder, the redoubts, Cub Dam Creek dam), `penwide` (z11 the Peninsula), `east` (z8 overview).
  PLACE keys + px: `kit/PLACES.md` + `research/GEO.json` + `research/GEO_NOTES.md`. Baked towns/labels are fixed art: keep units, banners
  and cards >= 20 px off them. Use `LYT(lat, lon)` for anything else. Live story labels (`PLACE_LABEL`) only on their spoken word.
- **NO TILT** (Longstreet lesson 8): never call `BW.tilt` in any scene.
- **Night/evening LIGHT needs a start value** (Longstreet lesson 5). Light: rain/cool grey at Williamsburg (5 May 1862: drenching rain is sourced;
  if the kit has a rain LIVING effect use it lightly, else a cool grey light); evening light allowed for m1-10, m2-3 (1 Jul evening), m2-5/m2-7
  (~7 pm 2 Jul). Nothing else (no fog except the e1 Mule Shoe mention, which needs none).
- **Facts:** `research/FACT_NOTES.md` (+ FACTS_A/B, FACTCHECK_C). Use the words in script.md; never put unspoken text on screen.
- **Build** (from `hancock/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print `LOOK LOCK OK`
  and no lint error. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end`, make ONE contact sheet per scene (PIL) ->
  `build/sheet-SCENE.jpg`. Look at every frame: overlapping labels, units on baked town names, empty frame edges (camera clamped inside
  2880x1620), anything appearing before its word, idle units in action shots, boxes crossing each other. Up to 3 rounds per scene. Delete
  `.hyperframes/` snapshot folders after. The CPU is shared with other jobs: snapshot sparingly.
- **Scene duration** = from FIRST_TAG start to the next paragraph start (automatic). Times in a scene are scene seconds.
- **Models:** Stuart #25 scenes in `scenes-src-stuart-ref/` (the newest film; same kit): hook-a (dive scene + `_camH` + musketVolley wrapper at the
  top), hook-b (name slam / snap cuts / gold title), m1e (E.decide), m1f/m2f/m3e (ledger + method card rows), sub (E.subscribe), end (E.final),
  m2e (BW.cannon rows). Custer #23 (`../custer/scenes-src/`) has the Gettysburg maps (gwide/gettys), Pickett's Charge in its hook and THE ARMIES with
  the Union blue: reuse its patterns and coordinates.
- **Do not repeat earlier critic defects** (`stuart/critics/full_r*`, `custer/critics/full_r*`, `longstreet/critics/full_r*`): no 8-16 s stretches
  with nothing new; near-empty scene openings; labels on their words, not before; archive labels must match the picture; no static holds > 4 s;
  one woods style per region; cards that announce captures in the lower third; method card + ledger each alone for ~4 s; boxes never interleave
  with enemy boxes (a charge stops ~40 px short, then BW.rout / BW.hit); a unit's commander tag on its OWN side's box; flag pins with start times.

## Scenes (scene: tags, map)
hook-a: hook-1, gwide + `--inset gettys` (the dive: `dive/films/hancock.json`, landing on Cemetery Hill on "toward a cemetery on that hill") ·
hook-c: hook-2, gettys (flash-forward 3 Jul: the red line, cannon preset: blue guns fire at it) · hook-d: hook-3..hook-3b, gettys (1 Jul again; musket:
red skirmish volley at the retreating blue boxes in a pause; "?" banner; WE CAN FIGHT HERE) · hook-b: hook-4, gettys (gold name slam + 3 snap cuts
THE DAM / THE FIVE MINUTES / THE WALL + gold title) · m1a: m1-1, penwide · m1b: m1-2..m1-3, wburg (cannon: the Fort Magruder gun) · m1c: m1-4..m1-5,
wburg (cannon: Hancock's battery) · m1d: m1-6..m1-7, wburg (E.decide) · m1e: m1-8, wburg (musket: the two volleys + charge) · m1f: m1-9..m1-10, wburg
(ledger, method row 1) · sub: sub, east · m2a: m2-1, gettys (musket) · m2b: m2-2, gettys · m2c: m2-3, gburg · m2d: m2-4..m2-5, gburg (cannon) ·
m2e: m2-6..m2-7, gburg (musket: the 1st Minnesota) · m2f: m2-8, gburg (ledger, method row 2) · m3a: m3-1, gburg · m3b: m3-2, gburg (cannon: the
cannonade) · m3c: m3-3, gburg (cannon: Union guns on the advancing line) · m3d: m3-4..m3-5, gburg (musket: the wall + Vermont flank; Hancock hit) ·
m3e: m3-6..m3-7, gburg (musket: the Angle, Armistead) · m3f: m3-8, gburg (ledger, method row 3) · e1: e-1, east (Spotsylvania, 1880, 1886) ·
end: end, gburg (E.final, method recap).

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words), a passing `--borrow` build, and
`build/sheet-<scene>.jpg` (frames every ~2.5 s). Then report: scene list, build lines, anything you could not do, any fact you were unsure of.
