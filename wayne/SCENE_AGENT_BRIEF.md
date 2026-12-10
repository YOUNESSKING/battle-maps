# Scene agent brief: Wayne #24 (Style W borrow look, LOCK v2 = r22)

You write map scenes for "Anthony Wayne's Top 3 Legendary Tactical Moves". Work ONLY in `/home/user/battle-maps/wayne/`
(your scene sources in `scenes-src/`, your built scenes in `scenes/`, sheets in `build/`). Never edit anything under `marion/`, `research/`,
`vicksburg/` or the symlinked kit (`wayne/kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's LOCKED files).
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
4. `wayne/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan), `wayne/audio/timing.json` (paragraph times),
   `wayne/research/FACT_NOTES.md` (+ FACTCHECK_A/B/C) + `wayne/research/GEO.json` (facts, coordinates), `wayne/OWNER_DECISIONS.md`.
5. STYLE_LOCK rules that still apply (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or
   after its word via `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big
   card at a time; generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols (infantry X, cavalry slash,
   artillery = the kit gun box), several boxes per army (max ~12 per side), >= ~60 px apart, never crossing each other, no idle units in
   action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides:** Americans (Wayne's side) BLUE = unit side `"allies"`, banner/flag nation `"us"` (assets/media/us_flag_13star.png = the real 13-star,
  right for every scene 1777-1796). British RED = `"british"`, nation `"gb"` (gb_flag_1606.png = the period Union flag). At Fallen Timbers / St. Clair
  (scenes m3a, m3b, m3c, m3d): the Legion / US army BLUE, the Western Confederacy RED (`"british"` side colour) with NO flag (never SIDEFLAG("gb")
  for them) and no banner/portrait: name TAGS only (BLUE JACKET, LITTLE TURTLE). Fort Miamis is British: one `gb` flag pin on the fort (neutral,
  it never fires), tag FORT MIAMIS / CAMPBELL. Respectful framing: no "savages", no glorification; red boxes of the Confederacy are drawn like any army.
- **THE ARMIES** (BW.legend): Revolution scenes `[{ name: "Americans", sub: "<e.g. Wayne's light infantry>", color: "#2c57b7" }, { name: "British", sub: "<e.g. the Stony Point garrison>", color: "#bc2528" }]`;
  1791-94 scenes `[{ name: "United States", sub: "<St. Clair's army / Wayne's Legion>", ... blue }, { name: "Western Confederacy", sub: "Shawnee · Miami · Lenape · allies", ... red }]`.
  The pocket-watch plaque replaces the date plate: `BW.dateNow(...)`, `B.date(text, t)` / `BW.date`, `BW.time`. Step THE ARMIES out around big cards / the ledger as test-bw-m3f does.
- **Banners** (`BANNER(key, name, nation, unitIdOr[x,y], t, { side })`): portraits in assets/media/<key>_head.png: wayne, washington, lafayette,
  cornwallis, clinton, grey, stclair (check the folder; missing ones show initials). Wayne's banner only on/after "Wayne" is spoken (hook: the "?"
  mystery banner with `o.myst` until the name slam in hook-b). Minor people as name TAGS on units (Fleury, Butler, Murfree, Johnson, Knox, Campbell).
- **Unit types:** infantry boxes (X) for the light infantry, the Continentals, the British regiments, the Legion infantry and the Confederacy's
  warriors; cavalry boxes (slash) for the Legion dragoons and Scott's mounted Kentucky volunteers; artillery = the kit gun box (Stony Point's 15 guns,
  Wayne's 3 guns at Green Spring); ship = the sloop Vulture off Stony Point; supply = Cornwallis's baggage wagons.
  **Bayonet charges = boxes moving with dust and NO muzzle flash.** At Stony Point the two columns NEVER fire (muskets unloaded): only the centre
  feint party (Murfree, blue, on the causeway) and the British in the works fire. Musket fire = `BW.musketVolley` / `BW.musketShot` (auto-aim).
  Spread each volley's shots along the WHOLE front of the firing boxes (~28 shots per ~300 screen px, as r22 m3f; Longstreet's pilot-1 bug was all
  shots from one spot = a blob 4-5x r22's size). Muzzle-to-target ~65-85 screen px (Custer pilot fix). Volley onsets and cannon in voice pauses
  (never on a word). End every march >= 0.3 s before a volley's first shot (a moving box on the frame before a ripple-first shot fails flash sync).
  Run `python3 tools/shot_risk.py SCENE` after each build (flash-sync gate pre-check).
- **Maps** (`kit/data/places.py`; build BASE): `hwide` (z12 Hudson Highlands wide: the dive + m1a), `stony` (Stony Point close), `paoli` (Paoli close),
  `green` (Green Spring close), `maumee` (Fallen Timbers + Fort Miamis close), `east` (overview New York - Virginia - Ohio). PLACE keys and map notes:
  `kit/PLACES.md` + `kit/PLACES_NOTES.md` + `research/GEO.json`. Baked towns/labels are fixed art: keep units, banners and cards >= 20 px off them.
  Use `LYT(lat, lon)` for anything else. Live story labels (`PLACE_LABEL`) only on their spoken word.
- **NO TILT** (Longstreet lesson 8): never call `BW.tilt` in any scene. Check a 100 % crop of one close frame per scene.
- **Night LIGHT needs a start value** (Longstreet lesson 5): a LIGHT("night") tween of #pins/#overlay without a start value starts from
  brightness(0) = a 1 s black snap. Stony Point (hook-c, hook-d, m1d, m1e) and Paoli (m1b) are NIGHT scenes; check unit/label contrast at night.
- **Weather/time** only where confirmed: night + the flooded marsh at Stony Point; late afternoon -> sunset at Green Spring; the storm-felled
  timber at Fallen Timbers (draw the tangle as a band of thin dark fallen-trunk strokes ON the existing ground, no new art style). Nothing else (no rain, no fog).
- **Build** (from `wayne/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print `LOOK LOCK OK`
  and no lint error. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end`, copy the frames to `scenes/SCENE/snapshots/`
  and make ONE contact sheet per scene (PIL) -> `build/sheet-SCENE.jpg`. Look at every frame: overlapping labels, units on baked town names,
  empty frame edges (camera clamped inside 2880x1620), anything appearing before its word, idle units in action shots, boxes crossing each other.
  Up to 3 rounds per scene. Delete `.hyperframes/` snapshot folders after.
- **Scene duration** = from FIRST_TAG start to the next paragraph start (automatic). Times in a scene are scene seconds.
- **Models:** the Custer #23 scenes (the newest film in this look, after 3 critic rounds) are in `wayne/scenes-src-custer-ref/` (built for
  custer's maps; copy their PATTERNS: the musketVolley wrapper at the top of hook-a.js / hook-d.js, camera(), the ledger + method card in m1e/m2c/m3c,
  E.decide in m2b2, E.subscribe in sub, E.final in end, the name slam / snap cuts in hook-b, BW.cannon in hook-c / m1d).
- **Do not repeat earlier critic defects** (`custer/critics/full_r*_critic*.md`, `longstreet/critics/full_r*_critic*.md`): no 8-16 s stretches
  with nothing new; near-empty scene openings; labels on their words, not before; archive labels must match the picture; no static holds > 4 s;
  one woods style per region; cards that announce captures in the lower third; method card + ledger each alone for ~4 s.

## Scenes (scene: tags, map)
hook-a: hook-1..hook-2, hwide + `--inset stony` (the dive; coordinator + agent A) · hook-c: hook-3, stony (night, ONE British cannon into the marsh)
· hook-d: hook-3b, stony (night; the centre feint fires, the works answer; columns silent; "?" banner) · hook-b: hook-4..hook-5, stony (twist
dark + gold name slam + 3 snap cuts + gold title) · m1a: m1-1, hwide · m1b: m1-2, paoli (night, bayonets, no flashes) · m1c: m1-3..m1-4, stony
(day: the fort, abatis, the plan as ink arrows; no fire) · m1d: m1-5..m1-6, stony (dusk -> night: white paper, watchword, march, the marsh, red
volleys, the centre feint, Wayne hit) · m1e: m1-7, stony (night: Fleury, capture, ledger, quote, method card 1) · sub: sub, east ·
m2a: m2-1, green (the trap set) · m2b: m2-2..m2-3, green (skirmish, 800, the British come out, E.decide) · m2c: m2-4, green ("musket.day" preset: the bayonet charge with dust and NO blue flashes, then red volleys into the halted blue line; the grapeshot = the 3 blue gun boxes' exchange pulse as Custer m1b did, NOT fired: one smoke preset per scene) · m2d: m2-5, green (withdrawal, ledger, quote, method card 2) · m3a: m3-1..m3-2,
east (St. Clair 1791, the Confederacy's plan) · m3b: m3-3, east (the Legion, Legionville, forts, Fort Recovery) · m3c: m3-4..m3-5, maumee (the
timber, the battle: red volleys, bayonet charge, dragoons, flank) · m3d: m3-6, maumee (Fort Miamis gates, ledger, the burned villages, Greenville
card, method card 3) · end: end-1..end-2, east (Presque Isle, E.final).

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words), a passing `--borrow` build, and
`build/sheet-<scene>.jpg` (frames every ~2.5 s). Then report: scene list, build lines, anything you could not do, any fact you were unsure of.
