# Scene agent brief: Battle 27 "After the Little Bighorn" (Style W borrow look, LOCK v2 = r22)

You write map scenes for our first In The Margins-format film, "The Lakota Won at Little Bighorn — So Why Did They Lose Everything?"
(a ~28 min documentary: the battle in short, then what happened after, to both sides, 1876-1881, plus 1980). Work ONLY in
`/home/user/battle-maps/littlebighorn/` (your scene sources in `scenes-src/`, built scenes in `scenes/`, sheets in `build/`). Never edit anything
under `marion/`, `research/`, `hancock/`, `custer/` or the symlinked kit (`kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are symlinks to marion's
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
4. The newest film with this kit = Hancock #26: `scenes-src-hancock-ref/*.js` (hook-a = dive scene + `_camH` + musketVolley wrapper; m1a =
   the title card HTML pattern "MOVE 1 / THE DAM" -> ours "CHAPTER 1 / THE GREASY GRASS"; m1f/m3f = ledger; m2e = BW.cannon; end = E.final),
   `hancock/SCENE_AGENT_BRIEF.md` (the same rules, longer), `hancock/OWNER_DECISIONS.md` items 12, 20, 22 and `hancock/critics/full_r*` (defects
   NOT to repeat). Custer #23's Little Bighorn scene `custer/scenes-src/end.js` has the `lbh` coordinates, the 7th Cavalry / village look and
   THE ARMIES for this battle.
5. OUR FILM: `littlebighorn/script.md` (the words; your paragraphs' `[MAP: ...]` notes are the plan, adapt them sensibly if the kit can't do
   something), `littlebighorn/audio/timing.json` (paragraph times; the voice is `audio/voice_kokoro.wav`, voice A has the same timing),
   `littlebighorn/research/FACT_NOTES.md` + `FACTCHECK_A.md`, `littlebighorn/OWNER_DECISIONS.md`, `kit/PLACES.md` + `research/GEO.json`
   (place px per map).
6. STYLE_LOCK rules (`STYLE_LOCK.md` 1c, 2d-2f): nothing on screen before it is said (every label/card/banner/tag on or after its word via
   `at(para, "exact phrase")`; the phrase MUST exist verbatim in the paragraph text); something new every 2-4 s; one big card at a time;
   generals as BANNERS on poles (only after their name is spoken); unit boxes with type symbols, several boxes per side (max ~12), >= ~60 px
   apart, never crossing each other, no idle units in action shots; territory hatching (HATCH, FORM 1) only when ground changes hands; arrows
   solid and thin, never dashed; labels <= ~3.5 s.

## Our specifics
- **Sides:** the 7th Cavalry / US Army BLUE = unit side `"allies"`, banner/flag nation `"us"` (`assets/media/us_flag_13star.png` is ALREADY the
  37-star flag of 1876 in this film: no flag_dates step). The Lakota, Cheyenne and Arapaho RED = unit side `"british"`, and **NO flag, no
  SIDEFLAG, no nation banner for the red side** (no invented tribal flags). THE ARMIES (BW.legend) in every scene with units:
  `[{ name: "7th Cavalry" (or "US Army" outside the battle), sub: "...", color: "#2c57b7" }, { name: "Lakota · Cheyenne · Arapaho" (or "Lakota",
  "Northern Cheyenne" as fits), sub: "...", color: "#bc2528" }]`. Pocket-watch plaque (`BW.dateNow`, `B.date`, `BW.date`) = the dates; year/month
  only until a day is spoken.
- **People:** US officers as BANNERS with portraits (`BANNER(key, name, "us", ...)`), only after their name is spoken: custer, sheridan, gibbon
  heads exist in `assets/media/`; for reno, terry, crook, miles, mackenzie make `<key>_head_flat.png` from `assets/media/arch_<key>.jpg` (tight
  head-and-shoulders crop, like the existing *_head_flat.png) and run `python3 tools/cutout_heads.py <key>`. If no photo exists, use a name TAG.
  **Native leaders: name TAGS on red boxes/marks only (SITTING BULL, CRAZY HORSE, GALL, TWO MOONS, LAME WHITE MAN, AMERICAN HORSE, DULL KNIFE,
  LAME DEER), never a banner, never a portrait on the map** (no flag for the red side, and no photograph of Crazy Horse exists).
- **Unit types:** 7th Cavalry companies = cavalry boxes (slash) ; infantry boxes (X) for Gibbon's / Miles's infantry; the kit gun box only for
  Miles's two guns at Wolf Mountain (ch5-5). The warriors = red boxes with the cavalry slash (mounted), several, moving fast; the village =
  lodge marks (Custer #23 end.js pattern). Columns on the march = boxes + wagon marks; the steamer Far West = a wagon mark on the river with a
  label (or a small drawn boat mark if you can make one with the kit's drawing helpers; no new kit code). Volleys = BW.musketVolley /
  BW.musketShot (auto-aim) in voice pauses only; spread each volley along the WHOLE front of the firing boxes (~28 shots per ~300 screen px);
  muzzle-to-target ~65-85 screen px; end every march >= 0.3 s before a volley's first shot; run `python3 tools/shot_risk.py SCENE`. Cannon =
  `BW.cannon` with the "cannon" preset (ONE smoke preset per scene). No idle units in action shots; a charge stops ~40 px short, then BW.rout/hit.
- **Maps** (build BASE): `lbwide` (z11 the Little Bighorn region, dive start), `lbh` (z14 the battlefield close, no roads, no baked names),
  `plains` (z7 the Great Sioux War theatre 1876-81, dashed 49th parallel), `hills` (z9 the Black Hills + Camp Robinson / the agencies at the south),
  `usa` (z6 Montana to the East coast). Px: `kit/PLACES.md`. Live labels (`PLACE_LABEL`) only on their spoken word; keep units/cards >= 20 px off
  baked painted towns. Use `LYT(lat, lon)` for anything else. On `plains` (1.17 px/km) camera zooms of 2-4x onto one place are fine (the art is
  HD-lifted): check the 100% crop on your sheet.
- **Chapter title cards:** the first scene of each chapter opens on the Hancock m1a title-card HTML with "CHAPTER n" / the chapter name, alone over
  the map until the first voice pause (owner: the title card is on screen from frame 0 of the chapter scene; nothing else competes).
- **Ledger / result cards** where the script's tags put them (numbers as spoken). Parchment note cards for quotes (the spoken words, verbatim).
  Seal stamps (wax seals) for treaty/act moments. No method cards, no "MOVE", no "Top 3" anywhere.
- **Hatching:** the Black Hills / Great Sioux Reservation: red hatching = Lakota land by the 1868 treaty; it turns BLUE (FORM 1, slow) only when
  the 1877 act takes it (c-3, ch4-7), and stays blue in later `hills` scenes (p-2, p-3). ch4-1 shows the 1868 reservation red.
- **NO TILT** (never `BW.tilt`). **Night/dusk LIGHT needs a start value.** Weather only where sourced: snow/blizzard at Wolf Mountain (ch5-5),
  the grass-fire smoke (ch2-4, ch8-4b), cold night (ch5-4). Nothing else.
- **Respect:** the warriors WON the battle; no "massacre" text on screen (except inside a quoted 1876 headline if a scene shows one), no
  glorifying hits on either side: deaths shown as boxes fading (BW.wipe), not slams. Crazy Horse's death (ch6-4): restrained (the mark falls, the
  light narrows, the quote card), no hit-shake.
- **Build** (from `littlebighorn/`): `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]`. It must print `LOOK LOCK OK`
  and no lint error. Snapshot: `cd scenes/SCENE && hyperframes snapshot . --at "t1,t2,..." --no-end`, ONE contact sheet per scene (PIL) ->
  `build/sheet-SCENE.jpg`. Look at every frame: overlapping labels, units on painted towns, empty frame edges (camera clamped inside 2880x1620),
  anything before its word, idle units, boxes crossing. Up to 3 rounds per scene. Delete `.hyperframes/` snapshot folders after. The CPU is
  shared (a voice job and other agents run): snapshot sparingly (one sheet per round, ~8-12 frames).
- **Scene duration** = FIRST_TAG start to the next paragraph start (automatic; archive paragraphs between scenes are NOT part of any scene).
- **Do not repeat earlier critic defects:** no 8-16 s stretches with nothing new; no near-empty openings; labels on their words; no static holds
  > 4 s; ledger alone ~4 s; boxes never interleave with enemy boxes; flag pins with start times; tags placed where the unit first appears.

## Scenes (scene: tags, map) — each agent gets its own subset from the coordinator
Opening (agent A, PILOT FIRST): **c1**: c-1, lbwide + `--inset lbh` (the dive: write `dive/films/littlebighorn.json` from
`dive/films/hancock.json`: maps wide lbwide / close lbh, closeBox [1035.12, 429.12, 360, 202.5] (map agent), target = the village / Reno-Custer
split point on lbwide, sw chosen from the voice onsets (stamp A GREAT VICTORY on "greatest victories", plaque JUNE 1876 on "eighteen seventy-six",
the landing on "a river called the Little Bighorn" or just before), blue box pins = the 7th Cavalry crossing the Wolf Mountains divide from the
east (stepped), red box pins = the village; no flag pins; asset `dive/assets/blue_box.png` exists from Hancock) · **c2**: c-2, lbh (musket.day:
warriors' fire on Custer's ridge in the pauses; ledger) · **c3**: c-3, plains (hatching red -> blue on the Black Hills) · **c5**: c-5, lbh (gold
title THE LAKOTA WON / SO WHY DID THEY LOSE EVERYTHING?, the hancock hook-b gold-title pattern, no slam) · **k5d**: ch5-5, plains (cannon: Miles's
guns at Wolf Mountain, snow).
Chapters 1-2 (agent B): **k1a**: ch1-1..ch1-2, lbwide · **k1b**: ch1-4, lbh (musket) · **k1c**: ch1-5, lbh (musket) · **k1d**: ch1-7, lbh ·
**k2a**: ch2-1..ch2-2, lbh (musket) · **k2b**: ch2-3..ch2-4, lbh (musket) · **k2c**: ch2-5, lbh (or lbwide) · **k2d**: ch2-7, lbwide.
Chapters 3-4 (agent C): **k3a**: ch3-1, plains · **k3b**: ch3-3, usa · **k3c**: ch3-5..ch3-6, plains · **k4a**: ch4-1, plains · **k4b**: ch4-3..ch4-4,
hills · **k4c**: ch4-5..ch4-6, plains · **k4d**: ch4-7, hills.
Chapters 5-8 + payoff (second wave): **k5a**: ch5-1..ch5-2, plains (musket) · **k5b**: ch5-2b, plains · **k5c**: ch5-4, plains · **k5e**: ch5-6, plains ·
**k6a**: ch6-1, hills · **k6b**: ch6-3..ch6-4, hills · **k7a**: ch7-1..ch7-2, plains · **k7b**: ch7-4, plains · **k7c**: ch7-6, plains · **k8a**: ch8-1,
usa · **k8b**: ch8-4b, lbh · **k8c**: ch8-5, lbh · **p2**: p-2..p-3, hills (E.final end card on the last line; the corner subscribe pattern of
hancock end.js; clean map for the end screen after the last word).

## Deliver
For each scene: `scenes-src/<scene>.js` (header comment: paragraphs, map, beats with their spoken words, the build command), a passing `--borrow`
build, and `build/sheet-<scene>.jpg` (frames every ~2.5 s). Report (under 300 words): scene list, build lines, anything you could not do, any
fact you were unsure of, any shared-file change you need.
