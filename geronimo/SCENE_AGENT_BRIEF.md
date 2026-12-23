# Scene agent brief: Battle 29 "Geronimo Was Never Caught" (Style W borrow look, LOCK v2 = r22)

You write map scenes for our second In The Margins-format film, "Geronimo Was Never Caught — So Why Did He Die a Prisoner?"
(a ~27 min documentary: the 1886 hunt, Skeleton Canyon, then the 27 prisoner years 1886-1914, plus 2011). Work ONLY in
`/home/user/battle-maps/geronimo/` (your scene sources in `scenes-src/`, built scenes in `scenes/`, sheets in `build/`). Never edit anything
under `marion/`, `research/`, `littlebighorn/`, `hancock/` or the symlinked kit (`kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's
LOCKED files). Do not commit or push (the coordinator does). Disk is tight: delete snapshot folders after making a sheet. Other agents work in
the same folder on OTHER scenes: touch only your own scenes' files (shared files below: ask the coordinator in your report instead).

## Read first (in this order)
1. `research/look_lock_stylew/LOCK.md` sections 1 and 3 (what is locked, how a film calls the blocks). The look is LOCKED: scenes pass
   CONTENT only (positions, times, units, camera scale, wind direction). Never set smoke values, never `--var smoke3d*`, `--paint`,
   `--cloud3d`, `--smoke-r15`, `--look-test`; never `BW.gl({ dive / diveOff / stratus / fair ... })`, `BW.volley`, `BW.shot`, `BW.gold`,
   `K.FOCUS_* =`, `GD.var` writes, effect sizes (`recoil`, `dust`, `hold`, `back`). `BW.gl({ mpu, shadowK, volley: BW.smoke(preset, {K, wind}) })`
   with ONE smoke preset per scene ("musket.day" / "musket.night" / "cannon") is the whole smoke API.
2. `marion/kit/README.md` (the kit API: UNIT, march, BANNER, SIDEFLAG, PLACE_LABEL, RIVER, HATCH, focus, inkTrace, camera, LIGHT, LIVING, at()).
3. The r22 reference scenes (copy their patterns): `marion/scenes-src/test-bw-m3f.js` (musket volleys, BW.hit/wipe/rout, ledger, THE ARMIES,
   plaque), `marion/scenes-src/test-bw-m3d.js` (cannon), `marion/scenes-src/test-bw-hook-a.js` / `test-bw-hook-b.js` (opening, gold title).
4. The newest film with this kit = Little Bighorn #27: `scenes-src-lb-ref/*.js` (c1 = the dive scene; c5 = gold title; k1a = chapter title card; ledgers, routes, hatching, archive-free map scenes) and `littlebighorn/OWNER_DECISIONS.md` + `littlebighorn/critics/full_r*` (defects NOT to repeat). Older: Hancock #26: `hancock/scenes-src/*.js` (hook-a = dive scene + `_camH` + musketVolley wrapper; m1a =
   the title card HTML pattern "MOVE 1 / THE DAM" -> ours "CHAPTER 1 / THE GREASY GRASS"; m1f/m3f = ledger; m2e = BW.cannon; end = E.final),
   `hancock/SCENE_AGENT_BRIEF.md` (the same rules, longer), `hancock/OWNER_DECISIONS.md` items 12, 20, 22 and `hancock/critics/full_r*` (defects
   NOT to repeat). Custer #23's Little Bighorn scene `custer/scenes-src/end.js` has the `lbh` coordinates, the 7th Cavalry / village look and
   THE ARMIES for this battle.
5. OUR FILM: `geronimo/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan, adapt them sensibly if the kit can't do
   something), `geronimo/audio/timing.json` (paragraph times; the voice is `audio/voice_kokoro.wav`, voice A has the same timing),
   `geronimo/research/FACT_NOTES_part1.md`, `FACT_NOTES_part2.md` + `FACTCHECK_A.md`, `geronimo/OWNER_DECISIONS.md`, `kit/PLACES.md` + `research/GEO.json`
   (place px per map).
6. STYLE_LOCK rules (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or after its word via
   `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big card at a time;
   generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols, several boxes per side (max ~12), >= ~60 px
   apart, never crossing each other, no idle units in action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows
   solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides:** the US Army BLUE = unit side `"allies"`, banner/flag nation `"us"` (`assets/media/us_flag_13star.png` is ALREADY the 38-star flag of
  1886 in this film). The Chiricahua Apache RED = unit side `"british"`, and **NO flag, no SIDEFLAG, no nation banner for the red side** (no
  invented tribal flags). **Mexican troops = a third, neutral side:** build them as `"allies"` boxes and make them clearly GREY (e.g. a CSS filter
  `grayscale(1) brightness(1.1)` set on the unit's own element after creation, if the lint allows; else whatever the kit offers to restyle one unit
  without touching locked files) with a MEXICAN TROOPS tag on their word; never the US flag next to them. THE ARMIES (BW.legend) in every scene with
  units: `[{ name: "US Army", sub: "...", color: "#2c57b7" }, { name: "Chiricahua Apache", sub: "...", color: "#bc2528" }]` + a third row
  `{ name: "Mexican troops", sub: "...", color: "#8d8a82" }` ONLY in scenes that show them. Pocket-watch plaque (`BW.dateNow`, `B.date`, `BW.date`) =
  the dates; year/month only until a day is spoken.
- **People:** US officers as BANNERS with portraits (`BANNER(key, name, "us", ...)`), only after their name is spoken: `crook`, `miles`, `sheridan`
  heads exist in `assets/media/`; for `lawton`, `gatewood` make `<key>_head_flat.png` from `assets/media/arch_<key>*.jpg` (tight head-and-shoulders
  crop, like the existing *_head_flat.png) and run `python3 tools/cutout_heads.py <key>`; if no photo, use a name TAG. **Chiricahua people: name TAGS
  on red boxes/marks only (GERONIMO, NAICHE, CHIHUAHUA, ULZANA, LOZEN; the scouts MARTINE / KAYITAH / CHATTO as tags on small blue-side marks), never
  a banner, never a portrait on the map.**
- **Unit types:** US cavalry = cavalry boxes (slash); infantry boxes (X) for Lawton's infantry; Apache scouts = blue-side boxes with a tag APACHE
  SCOUTS; the Chiricahua band = SMALL red boxes with the cavalry slash (mounted; a few, never many: the band was fewer than forty people), plus small
  red marks for families. Pack trains / trains / boats = wagon marks with a label (kit BOAT if it reads better on water). **No cannon anywhere** (none
  was used in 1886); at Fort Sill (ch8-3) the artillery school = kit gun boxes, no firing. Carbine fire = BW.musketVolley / BW.musketShot (auto-aim)
  in voice pauses only, spread along the whole front; muzzle-to-target ~65-85 screen px; end every march >= 0.3 s before a shot; run
  `python3 tools/shot_risk.py SCENE`. Fire only where the script says shooting happened (c-2 May fights, nowhere else unless told). No idle units in
  action shots; boxes never cross or interleave.
- **Maps** (build BASE): `border` (z9, the 1886 hunt borderland, dashed border, dive start), `skel` (z12, Skeleton Canyon, dive landing),
  `apacheria` (z7, AZ/NM/Sonora/Chihuahua), `usa` (z6, Arizona to the Atlantic), `gulf` (z9, Pensacola / Fort Pickens / Mobile / Mount Vernon),
  `sill` (z12, Fort Sill + the Wichita Mountains). Px: `kit/PLACES.md`. Live labels (`PLACE_LABEL`) only on their spoken word; keep units/cards
  >= 20 px off baked painted towns. Use `LYT(lat, lon)` for anything else. Railways and routes = `inkTrace` (solid, thin, steady speed).
- **Chapter title cards:** the first scene of each chapter opens on the title-card HTML (littlebighorn k1a pattern) with "CHAPTER n" / the chapter
  name, alone over the map until the first voice pause.
- **Ledger / result cards** where the script's tags put them (numbers as spoken). Parchment note cards for quotes (the spoken words, verbatim).
  Seal stamps (wax seals) for orders/acts. No method cards, no "MOVE", no "Top 3" anywhere.
- **Hatching:** only where the script says (San Carlos confinement ch1-2 optional; the 2011/2023 reservation p-1/p-2 red FORM 1).
- **NO TILT** (never `BW.tilt`). **Night/dusk LIGHT needs a start value.** Weather only where sourced: heavy rain at Skeleton Canyon on 4 Sept
  (ch4-1), night cold (ch8-1, ch1-6 night). Nothing else.
- **Respect:** no hero, no villain; deaths shown as boxes/marks fading (BW.wipe), never slams or hit-shake; no skull image; no "savages", no
  "massacre" text except a quoted source. The Chiricahua are the people of this film: name them on their words.
- **Build** (from `geronimo/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print `LOOK LOCK OK`
  and no lint error. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end`, ONE contact sheet per scene (PIL) ->
  `build/sheet-SCENE.jpg`. Look at every frame: overlapping labels, units on painted towns, empty frame edges (camera clamped inside 2880x1620),
  anything before its word, idle units, boxes crossing. Up to 3 rounds per scene. Delete `.hyperframes/` snapshot folders after. The CPU is
  shared (4 cores; renders and other agents run): snapshot sparingly (one sheet per round, ~8-12 frames).
- **Scene duration** = FIRST_TAG start to the next paragraph start (automatic; archive paragraphs between scenes are NOT part of any scene).
- **Do not repeat earlier critic defects:** no 8-16 s stretches with nothing new; no near-empty openings; labels on their words; no static holds
  > 4 s; ledger alone ~4 s; boxes never interleave with enemy boxes; flag pins with start times; tags placed where the unit first appears; a gold
  route line never passes through a banner portrait (route it around); GSAP filter tweens use fromTo (a tween from an unset filter flashes black).

## Scenes (scene: tags, map) — each agent gets its own subset from the coordinator
Opening (agent A, PILOT FIRST): **c1**: c-1, border + `--inset skel` (the dive: write `dive/films/geronimo.json` from
`dive/films/littlebighorn.json`: maps wide border / close skel, closeBox from kit/PLACES.md, target = Skeleton Canyon on border, sw from the voice
onsets so the landing falls in the pause after "about to fail" (and the camera moves from ~1 s; LOCK 3: dive under way by ~6 s), plaque 1886 on
"eighteen eighty-six", stamp FEWER THAN 40 on "fewer than forty", blue box pins = columns on the US side and over the line, red box pins = the band
in the Sierra Madre; flag pins with start times or none; asset `dive/assets/blue_box.png`) · **c2**: c-2, border (musket.day: the two May fights as
short carbine exchanges in voice pauses; heliograph glints; Mexican troops grey; card 3,041) · **c3**: c-3, skel (+ pull back) · **c5**: c-5, skel
(gold title GERONIMO WAS NEVER CAUGHT / SO WHY DID HE DIE A PRISONER?, littlebighorn c5 pattern, no slam).
Chapters 1-2 (agent B): **k1a**: ch1-1..ch1-2, apacheria · **k1b**: ch1-3, apacheria · **k1c**: ch1-4, border · **k1d**: ch1-6, border (night) ·
**k2a**: ch2-1..ch2-2, border · **k2b**: ch2-3..ch2-4, border · **k2c**: ch2-5..ch2-6, border.
Chapters 3-5 (agent C): **k3a**: ch3-1..ch3-2, border · **k3b**: ch3-4..ch3-5, border · **k4a**: ch4-1, skel · **k4b**: ch4-3, skel · **k4c**: ch4-4,
border · **k4d**: ch4-5, usa · **k5a**: ch5-1, usa · **k5b**: ch5-2, gulf · **k5c**: ch5-3, usa · **k5d**: ch5-5, gulf.
Chapters 6-7 (agent D): **k6a**: ch6-1, usa · **k6b**: ch6-3, usa · **k6c**: ch6-4, gulf · **k6d**: ch6-6, gulf · **k7a**: ch7-1, usa · **k7b**: ch7-2,
sill · **k7c**: ch7-4, usa · **k7d**: ch7-6, sill.
Chapter 8 + payoff (agent E): **k8a**: ch8-1, sill (night) · **k8b**: ch8-3, sill · **k8c**: ch8-4, usa · **p1**: p-1..p-2, apacheria (E.final end card on
the last line; the corner subscribe pattern of littlebighorn p2 / hancock end.js; clean map for the end screen after the last word).

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words, the build command), a passing `--borrow`
build, and `build/sheet-<scene>.jpg` (frames every ~2.5 s). Report (under 300 words): scene list, build lines, anything you could not do, any
fact you were unsure of, any shared-file change you need.
