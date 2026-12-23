# Scene agent brief: Kings Mountain TEST, version V1 "OURS" (Style W borrow look, LOCK v2 = r22, untouched)

You write the 7 map scenes of a 2-minute test opening (the In The Margins format) about Kings Mountain, 7 Oct 1780. Work ONLY in
`/home/user/battle-maps/kingsmountain_test/` (scene sources `scenes-src/`, built scenes `scenes/`, sheets `build/`). Never edit `marion/`,
`research/`, other films, or the symlinked kit (`kit/build_scene.py`, `kit/yt_kit.js`, `kit/js/` are marion's LOCKED files). Do not touch
`v3/`. Do not commit or push. No `pkill -f`. Before any hyperframes command: `export PATH=/root/hf0104/node_modules/.bin:$PATH`
(V1 renders with hyperframes 0.10.4, the version the shipped films used).

## Read first
1. `littlebighorn/SCENE_AGENT_BRIEF.md`: ALL of its rules apply here (look lock, kit API, 1c rules, build + sheet routine). Its "Read first"
   list is yours too (LOCK.md sections 1 and 3, `marion/kit/README.md`, the r22 reference scenes, `littlebighorn/scenes-src/c1.js c2.js c3.js
   c5.js k1a.js` as the newest patterns: dive scene, musket volleys, ledger, gold title, chapter title card, measured onsets `W_ = {...}`).
2. OUR FILM: `script.md` (the words + [MAP: ...] plans), `FACT_NOTES.md`, `audio/timing.json` (paragraph times; `audio/voice.wav` is the
   Kokoro voice, voice A has the same timing; the narration has a 1.0 s lead-in), `audio/cues.json` (measured phrase starts, film seconds),
   `kit/PLACES.md` + `research/GEO.json` + the map agent's notes (px per map; crest polyline on `kmridge`), `OWNER_DECISIONS.md`.

## LAND ON THE WORD (the point of this test)
Every key action FINISHES on its spoken word (the date lands, a box arrives, a card is readable, a number reaches its value).
- Cue times come from `python3 ../tools/doc_kit/word_times.py phrase audio/word_times.json k-2 "At about three" --rel k-2` (scene seconds;
  exact to ~30 ms on phrase starts after a pause; mid-sentence words +-0.2 s). Type them into the scene as measured onsets (`W_ = {...}`),
  never use estimated `at()` alone for a key cue.
- An action with a lead (a march, a camera move, a counter) STARTS early so that it ENDS on the cue. Hits (a box arriving, a stamp) may land
  2 frames early; text lands on the word or up to 3 frames after. Nothing appears before its word (STYLE_LOCK 1c).
- For every scene write its rows into `SPEC_V1.md` (one table): scene, spoken phrase, cue word, what lands, scene second, film frame,
  check frames (the landing frame and 4 frames earlier). Snapshot those two frames for at least 2 cues per scene and look at them.

## Our specifics
- **Sides:** Patriot militia BLUE = unit side "allies"; Loyalist militia RED = unit side "british". THE ARMIES (BW.legend) in every scene with
  units: `[{ name: "Patriot militia", sub: "...", color: "#2c57b7" }, { name: "Loyalist militia", sub: "...", color: "#bc2528" }]`.
  **NO nation flags, no SIDEFLAG for either side** in this test (both sides were Americans; do not put a Union flag over Loyalist militia or
  a US flag over 1780 militia). Ferguson: a red name TAG / banner WITHOUT portrait unless `assets/media/ferguson_head.png` exists (it does
  not yet); no banner or portrait for Campbell (no authentic portrait exists): a blue name tag only, after his name is spoken.
- **Units:** infantry boxes; the Patriots rode to the field and fought on foot (infantry boxes). About 8-9 blue boxes (the eight columns:
  Campbell, Shelby, Sevier, McDowell, Winston, Cleveland, Chronicle/Hambright, Williams/Lacey) ring the ridge; 6-8 red boxes along the crest
  (the crest polyline in PLACES.md, SW to NE; Ferguson's camp at the NE end). Boxes >= ~60 px apart on screen, never interleaved.
- **Respect:** deaths as BW.wipe / fades, no hit-slams, no glory for either side; the firing after the white flags is shown plainly.
- **Maps:** `kmwide` (z11, 16 px/km: dive start, the march north-west, Biggerstaff's), `km14` (z14 dive landing), `kmridge` (z16, the crest is
  only ~265 px long: camera scale ~2.4 so the ridge fills about 1/3 of the screen). NO TILT. Weather: none (rain fell the night before, not
  during the battle). Night for k-6 (LIGHT needs a start value).
- **Scenes (scene: paragraph, map):**
  - **s1**: k-1, `kmwide` + `--inset km14` = THE DIVE. Write `dive/films/kingsmountain_test.json` from `dive/films/lb_ref.json` (Little Bighorn's)
    + the LOCK.md section 3 list: maps wide kmwide / close km14, closeBox [1607.125, 938.25, 360, 202.5], target = the ridge on kmwide
    (1787, 1040), `sw` so that the LANDING (sw + 1.4) is ON "Kings Mountain" (film 15.80 s -> sw 14.4; the dive camera then starts moving at
    about 7 s, on "and the plan rested"), red box pins on the ridge from frame 0, blue box pins west of it, plaque "1780" on "In seventeen
    eighty" (1.02). After the landing: carved label KINGS MOUNTAIN on its word, plaque 7 OCTOBER 1780 (only after "On the seventh of October"
    10.80), and on "One hour later" (17.24) the blue boxes ring the red ones. Run `check_look_lock.py --lint-dive`. Set `gradeMatch` from a
    snapshot if you can (km14 is slightly darker than kmwide), else copy lb_ref's and say so.
  - **s2**: k-2, `kmridge` (musket.day; plaque time 3 PM on "At about three"; surround finished on "the riflemen surrounded" + its clause;
    climb; red charges downhill on "The Loyalists charged" and "again and again"; blue back on "then came back"; volleys in voice pauses).
  - **s3**: k-3, `kmridge` (Ferguson tag on his name; on "Every other man" both keys/side boxes pulse; his box rides for the gap on "Ferguson
    tried", shots, the tag falls / BW.wipe on "and was shot").
  - **s4**: k-4, `kmridge` (white flag marks on "White flags"; shots go on at "The firing did not stop" and "kept shooting"; red boxes
    BW.wipe / BW.captured; Campbell blue tag on his name; parchment quote card IT IS MURDER TO KILL THEM NOW on "It is murder").
  - **s5**: k-5, `kmwide` (ledger card KINGS MOUNTAIN · 7 OCTOBER 1780 · 65 MINUTES on "In sixty-five minutes"; on "More than six hundred" a
    red prisoner column between blue boxes leaves the ridge north-west along the road toward Gilbert Town, number card MORE THAN 600 PRISONERS;
    plaque DECEMBER 1780 on "Two months later"; number card ONLY ABOUT 130 on "only about a hundred and thirty").
  - **s6**: k-6, `kmwide` zoomed on Biggerstaff's, dusk -> night (plaque 14 OCTOBER 1780 on "One week after the battle"; place label
    BIGGERSTAFF'S on "Biggerstaff's"; card MORE THAN THIRTY CONDEMNED on "More than thirty"; ledger NINE HANGED on "Nine were hanged").
  - **s7**: k-7, `kmwide` wide (gold title WHAT HAPPENED NEXT / TO BOTH ARMIES on "what happened next" (BW.goldTitle pattern of
    littlebighorn c5, no slam); chapter title card CHAPTER 1 / FIRE AND SWORD on "fire and sword" (littlebighorn k1a card pattern)). The scene
    runs to the end of the film (timing.json duration 121.46 s; give it a 0.5 s tail).
- **Build:** `python3 kit/build_scene.py SCENE BASE FIRST_TAG LAST_TAG --borrow [--inset MAP]` must print LOOK LOCK OK and no lint error.
  One contact sheet per scene (`build/sheet-<scene>.jpg`, a frame every ~2.5 s): look at every frame. Up to 2 rounds per scene (time-box:
  about 3 hours for everything). Delete `.hyperframes/` snapshot folders after. Do NOT render mp4s (the coordinator renders with the queue).

## Deliver
`scenes-src/s1..s7.js` (header: paragraph, map, beats, the build command), passing builds, `dive/films/kingsmountain_test.json`,
`build/sheet-s*.jpg`, `SPEC_V1.md`. Report (under 300 words): build lines, the landing cues you checked (frame pairs), anything you could not
do, any fact you were unsure of.
