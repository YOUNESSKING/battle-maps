# Scene agent brief: Buford #28 (Style W borrow look, LOCK v2 = r22)

You write map scenes for "John Buford's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/buford/`
(your scene sources in `scenes-src/`, your built scenes in `scenes/`, sheets in `build/`). Never edit anything under `marion/`, `research/`,
`vicksburg/` or the symlinked kit (`buford/kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's LOCKED files).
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
4. `buford/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan), `buford/audio/timing.json` (paragraph times),
   `buford/research/FACT_NOTES.md` (+ FACTCHECK_A/B/C) + `buford/research/GEO.json` (facts, coordinates), `buford/OWNER_DECISIONS.md`.
5. STYLE_LOCK rules that still apply (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or
   after its word via `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big
   card at a time; generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols (infantry X, cavalry slash,
   artillery = the kit gun box), several boxes per army (max ~12 per side), >= ~60 px apart, never crossing each other, no idle units in
   action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides:** Buford and the Union are BLUE = unit side `"allies"`, banner/flag nation `"us"` (US 34-star; every scene is before 4 Jul 1863: NO
  flag_dates swap needed). The Confederates are RED = unit side `"british"`, nation `"gb"` (the Confederate battle flag).
- **THE ARMIES** (BW.legend): `[{ name: "Union", sub: "<e.g. Buford's brigade / Buford's division / Pope's army>", color: "#2c57b7" },
  { name: "Confederates", sub: "<e.g. Lee's army / Heth's division / Stuart's cavalry>", color: "#bc2528" }]` in EVERY scene with units. Pocket-watch
  plaque replaces the date plate (`BW.dateNow`, `B.date`, `BW.time`); year/month only until a day is spoken. Step THE ARMIES out around big cards.
- **Banners** (`BANNER(key, name, nation, unitIdOr[x,y], t, { side })`, portraits `assets/media/<key>_head.png`): buford, pope, mcdowell, porter,
  pleasonton, reynolds, meade (blue, "us"); lee, longstreet, jackson, stuart, heth, aphill (red, "gb"). Check the file exists; if a head is missing use
  a name TAG instead. Buford's banner only on/after "Buford" is spoken in the body; in the hook the "?" mystery banner (`o.myst`) until the name slam
  (hook-b). Minor people as name TAGS on units: RICKETTS, ROBERTSON, GREGG, DAVIS, ROONEY LEE, DEVIN, GAMBLE, CALEF (only on their spoken word;
  GAMBLE/CALEF are not spoken: do not show them as text).
- **Unit types:** Buford's men = CAVALRY boxes (slash). Dismounted troopers stay cavalry boxes in a firing line (spread wider, flatter); a horse-holder
  beat = one small cavalry marker per box stepping ~30 px back behind the ridge. Union infantry (I Corps, McDowell, Pope's army) + all Confederate
  infantry (Longstreet, Jackson, Heth, Ewell) = infantry boxes (X). Stuart's men, Robertson's, Rooney Lee's = red cavalry boxes. Calef's horse artillery
  and every battery = the kit gun box. Volleys (carbine or musket) = BW.musketVolley / BW.musketShot (auto-aim) in voice pauses; spread each volley along
  the WHOLE front of the firing boxes (~28 shots per ~300 screen px, r22 m3f). Muzzle-to-target ~65-85 screen px. End every march >= 0.3 s before a
  volley's first shot. Run `python3 tools/shot_risk.py SCENE` after each build. Cannon = `BW.cannon` with the "cannon" preset (ONE smoke preset per scene).
  Red volleys only in voice pauses.
- **Maps** (build BASE = slot name): `lowcountry` = gwide (z11 Gettysburg area, the dive start), `santee` = gettys (z14 Gettysburg + the ridges west of
  town; hook + move 3), `blackriver` = manassas (z13; move 1 close), `blackmingo` = brandy (z13; move 2), `congaree` = nva (z10; move 1 wide),
  `edisto` = east (z8 overview). PLACE keys + px: `kit/PLACES.md` (+ `research/GEO.json`). **gettys caveat:** the Chambersburg Pike BAKED into the art
  runs 300-600 m south of the real pike west of the Seminary. Keep the picture self-consistent: march Heth's column ALONG THE BAKED ROAD you can see,
  and draw Herr Ridge / McPherson's Ridge as live N-S ink lines crossing the baked road (at the PLACES.md x positions); put the Herr Ridge / McPherson's
  Ridge / Marsh Creek labels near where those lines cross the baked road. Never have units walk off the visible road. Fairfield / Mummasburg / Carlisle
  roads are not baked: draw them live (thin ink) only when spoken or needed.
  Baked towns/labels are fixed art: keep units, banners and cards >= 20 px off them. Live labels (`PLACE_LABEL`) only on their spoken word, <= ~3.5 s.
- **NO TILT** (never `BW.tilt`). **Night/dusk LIGHT needs a start value** (Longstreet lesson 5). Light: fog wash only at Beverly's Ford at dawn (m2-3);
  night for hook-4, m3-3, m3-4 (30 June night) and pre-dawn->dawn in m3-5/m3-6; dusk at Lewis Ford (m1-7) and late afternoon m2-6; evening m3-12, end.
  Nothing else (no rain, no snow).
- **Facts:** `research/FACT_NOTES.md` (+ FACTS_A/B, FACTCHECK_C). Use the words in script.md; never put unspoken text on screen.
- **Build** (from `buford/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print `LOOK LOCK OK`
  and no lint error. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end`, ONE contact sheet per scene (PIL) ->
  `build/sheet-SCENE.jpg`. Look at every frame: overlapping labels, units on baked town names, empty frame edges (camera inside 2880x1620), anything
  before its word, idle units in action shots, boxes crossing each other. Up to 3 rounds per scene. Delete `.hyperframes/` snapshot folders after.
  The CPU (4 cores) is shared with two other scene agents: snapshot sparingly (<= ~10 frames per round).
- **Scene duration** = FIRST_TAG start to the next paragraph start (automatic). Times in a scene are scene seconds. `at(para, "exact phrase")`.
- **Models:** Hancock #26 scenes in `scenes-src-hancock-ref/` (the newest Top 3 film; same kit and the same gettys/gwide maps): hook-a (dive scene +
  `_camH` + musketVolley wrapper), hook-b (name slam / snap cuts / gold title), m1d (E.decide), m1f/m2f/m3f (ledger + method card rows), sub (E.subscribe),
  end (E.final), m2d/m3b (BW.cannon), m3d (volleys). Longstreet #22 (`../longstreet/scenes-src/m1*.js`) has Second Manassas on these exact
  manassas/nva maps (Longstreet's men there are BLUE, Pope's RED: SWAP the colours/sides for our film). Stuart #25 (`../stuart/scenes-src/m3*.js`) has
  Brandy Station on this exact brandy map (Stuart there BLUE, Union RED: SWAP). Reuse their coordinates; tell each beat from Buford's side.
- **Do not repeat earlier critic defects** (`hancock/critics/full_r*`, `stuart/critics/full_r*`, `longstreet/critics/full_r*`): no stretches > 4 s
  with nothing new; near-empty scene openings; labels on their words; archive labels must match the picture; one woods style per region; ledger + method
  card each alone for ~4 s; boxes never interleave with enemy boxes (a charge stops ~40 px short, then BW.rout / BW.hit); a commander tag on its OWN
  side's box; tags never covered by boxes (Hancock m3a PETTIGREW); no `march(..., {trail:true})` rays from off-screen (dust only); a scene using `scr0`
  must define it; the pocket watch (not the stub date plate) when a time is spoken (Hancock m1c CLOCK0 bug: find the watch via .hh as hancock m2e).

## Scenes (scene: tags, base)
hook-a: hook-1, lowcountry --inset gettys (the dive; `dive/films/buford.json` = a copy of hancock.json re-aimed: target = the Chambersburg Pike just
west of the town (gettys ~950,560 -> gwide coords via the closeBox), red box pins converging on the roads from the W (Chambersburg Pike) and N
(Carlisle Road), blue cavalry pins at the town, plaque "June 1863" on "eighteen sixty-three", stamp TEN ROADS on "ten roads" OR road traces (traces
= the roads into the town); the 2D scene lands west of the town as "Gettysburg" is spoken; sw near 7 s after the opening; re-measure landKey from the
2D camera) · hook-c: hook-2..hook-3, santee (Heth column, the dismount, ON FOOT stamp, flash-forward, Cemetery Hill) · hook-d: hook-4, santee (night)
· hook-b: hook-5, santee (gold name slam JOHN BUFORD + snap cuts THE WARNING (manassas inset or a drawn crossroads) / THE FORD / THE RIDGES + gold title)
· m1a: m1-1, congaree · m1b: m1-2..m1-3, blackriver · m1c: m1-4..m1-5, blackriver (musket) · m1d: m1-6..m1-7, blackriver (musket) · m1e: m1-8..m1-9,
blackriver (ledger, method row 1) · sub: sub, edisto · m2a: m2-1..m2-2, blackmingo · m2b: m2-3..m2-4, blackmingo (cannon) · m2c: m2-5..m2-6,
blackmingo (musket) · m2d: m2-7, blackmingo (ledger, method row 2) · m2e: m2-8, edisto · m3a: m3-1..m3-2, santee · m3b: m3-3..m3-4, santee (E.decide)
· m3c: m3-5..m3-6, santee (one musketShot) · m3d: m3-7, santee (musket: the dismount + carbine volleys) · m3g: m3-8, santee (cannon: the one Calef gun; the step back to McPherson's Ridge) · m3e: m3-9..m3-10, santee (musket) · m3f: m3-11..m3-12, santee (musket; ledger, method row 3)
· e1: e-1, edisto · end: end, santee (E.final, method recap).

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words, the build command), a passing `--borrow`
build, and `build/sheet-<scene>.jpg`. Then report: scene list, build lines, anything you could not do, any fact you were unsure of.
