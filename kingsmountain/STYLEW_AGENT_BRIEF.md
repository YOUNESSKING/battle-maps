# Style W battle scene agent brief (Battle 30, Kings Mountain: the battle parts of the MIX look)

The film: "Kings Mountain: what happened to both armies after", ~23 min, In The Margins format. THE MIX look (owner 2026-12-23):
the home view is our painted map on a desk (desk scenes, other agents); the BATTLE is shown by a cloud dive from the sheet down onto our
Style W battle map, the fight in the locked Style W look (`kit/build_scene.py ... --borrow`: unit boxes, engine gun smoke with auto-aim),
then a rise back to the desk. Work in `/home/user/battle-maps/kingsmountain/` only. Never edit `marion/` (kit/js and kit/yt_kit.js are
symlinks to marion's LOCKED files), `research/`, `kingsmountain_test/`, `desk/` (other agents), `script.md`, `audio/`, other films.
Do not git commit or push.

## Read first
1. `research/START_BATTLE_30_KINGS_MOUNTAIN.md` section 0 (binding) + section 2; `CLAUDE.md` (STYLE W, look lock, UNIT BOXES lines).
2. `kingsmountain_test/NOTES.md` (V1, V5, V6, V7 sections: what exists, what was NOT fixed), `kingsmountain_test/OWNER_DECISIONS.md`
   (items 5, 9, 14-16, 21-26), `kingsmountain_test/SPEC_V1.md`, `kingsmountain/SCENE_AGENT_BRIEF.md` (the test's scene brief: the kit
   rules for these very scenes), `kingsmountain/scenes-src/s1.js .. s7.js` (the test's Style W scenes for the cold open),
   `kingsmountain/dive/films/kingsmountain_test.json`, `tools/run_v1_km.sh`, `tools/opening_chain_km.sh`, `tools/apply_units_km.py`
   (unit setting + V7 banners + furniture hidden), `tools/assemble_v5_km.sh`, `units.json`,
   `kingsmountain_test/build/sheets/v6_proof.jpg`, `v7_proof.jpg`, `v5_proof2.jpg`.
3. `research/look_lock_stylew/LOCK.md` (all; the gate `check_look_lock.py`, the dive block, pilot-first) and `STYLE_LOCK.md` 2f, 2g, 2h.
4. `kingsmountain/script.md` (your paragraphs' `[MAP: id | map | notes]` tags = the visual brief), `audio/timing.json`,
   `audio/word_times.json` (word-accurate times: `tools/doc_kit/README.md` section 2; use measured onsets, the `W_ = {...}` pattern of
   the test scenes), facts `research/FACT_NOTES_part1.md` (chapter 2-3 tables: who stood where on the ridge, D 243-244) and
   `kingsmountain_test/FACT_NOTES.md`; places `kit/PLACES.md`, `research/GEO.json` (ridge crest polyline, the camp end, the cairn).
5. `geronimo/OWNER_DECISIONS.md` items 11, 14 and `geronimo/README.md` "Lessons" (Chrome symlink for the dive renderer, make_shots
   start time, serialize renders with flock).

## Rules for these scenes
- Build with `python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow`; it must print LOOK LOCK OK + pass lint. Then
  `python3 tools/apply_units_km.py SCENE...` makes `scenes_v5/SCENE` (2h boxes 1.5x vermilion/navy, the V7 banner, the Style W plaque /
  pocket watch / THE ARMIES key hidden: the new look's date slip, time slip and side key are laid over in assembly). Extend
  `apply_units_km.py` for your scenes (its V7 table) rather than hand-editing built scenes. The look-lock check runs on the `--borrow`
  build BEFORE the unit setting; lines it would flag only because of the 2h boxes / hidden furniture are expected: report them, never
  edit lock files.
- For the assembly write `build/furniture.json`: for every Style W scene a list of the furniture events in SCENE seconds:
  `{"scene": "h1", "date": [[t, "7 OCTOBER 1780"]], "time": [[t, "3 IN THE AFTERNOON"]], "key": [[t0, t1]], "hide": [[t0, t1]]}`
  (date changes on the spoken date; the key appears when the sides are first named and steps away while a big card or a close-up needs
  the corner). Keep the scene's own `BW.date / BW.time / BW.legend` calls in the source (the lock expects them); they are hidden by CSS.
- Sides: Patriot militia = kit "allies"/blue, Loyalist militia = kit "british"/red. NO flags on units. Kings Mountain had NO cannon:
  only `BW.musketVolley` / `BW.musketShot` with targets (auto-aim), shots spread along the whole front, red volleys in the voice pauses,
  every shot on a visible unit, each flash logged so the build adds its sound.
- COMMANDERS = the kit BANNER on a pole at `units.json` banner_scale (V7): Ferguson with his authentic miniature
  (`assets/media/archive/ferguson_miniature_250.jpg` -> `assets/media/ferguson_head.png`; make the head cut the kit expects), on his
  spoken name, riding with his box, falling on "shot from the saddle"; William Campbell: NAME + side colour, NO face (no likeness
  exists; `assets/media/campbell_noface.png`: make it as V7 did: a plain cloth in the side colour). Shelby and Sevier: portrait banners
  only if `assets/media/archive/SOURCES.md` lists an authentic, cleared portrait file for them by the time you build (an archive agent is
  fetching them: check the file; if absent use a name banner without a face and say so in the report, so it can be swapped later).
  Other colonels (Cleveland, Williams, Winston) = name tags large enough for a phone. Pennants as V7 (open and LOOK at any flag file
  before use: `assets/media/gb_flag_1606.png` must be the 1606 Union flag, `us_flag_13star.png` the 13-star flag; a Confederate flag
  must never appear).
- Known flaws of the test to FIX: name tags and small boxes in close-ups must read on a phone (use a closer camera K or bigger tags, not
  smaller boxes); the carved "Kings Mountain" too small; bayonet charges too short (make each charge a clear push down the slope and a
  clear return); the red army must not jump back in one cut; no faded grey boxes left standing (a defeat is a short move, units leave
  fast); no seconds of bare map; no old-size boxes inside the dive (see the dive job).
- On-screen text: nothing before its spoken word; each card on its word (0 to +2 frames; the land rule); one big card at a time; cards
  and tags sized for a phone. Units on screen in the first second of every scene; no idle units in an action shot; every paragraph has
  motion; something new every 2-4 s.
- Stills first: per scene ONE contact sheet (about one still per 4-5 s + key moments, 640x360 tiles) made from `scenes_v5/SCENE`
  (the look the viewer sees) -> `build/sheets/<scene>_proof.jpg`; READ it; at most 3 rounds.
- Renders: only when the stills are right, ONE render at a time, through the queue
  (`PRODUCER_PAGE_UNRESPONSIVE_TIMEOUT_MS=240000 DETACH=1 bash ../tools/doc_kit/render_queue.sh renders_v5 scenes_v5/a scenes_v5/b ...`;
  the Style W scenes render with the pinned hyperframes 0.10.4 in `/root/hf0104/node_modules/.bin` put first on PATH, as the test did;
  the machine is shared: wrap renders in `flock /tmp/render.lock`). After each render: `check_look_lock.py --mp4` (dark frames, flash
  sync) with the scene's shots.

## Report (under 300 words)
Per scene: map, duration, render path, LOOK LOCK / lint / --mp4 results (the expected 2h lines listed), proof sheet path, what from
the script notes you changed and why, banners with or without faces, open issues.
