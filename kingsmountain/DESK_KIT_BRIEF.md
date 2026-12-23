# Desk kit brief (Battle 30, Kings Mountain): turn the test's one-off V5/V6 composition into a small reusable kit

Work ONLY in `/home/user/battle-maps/kingsmountain/desk/` (create it). Read freely everywhere; never edit `marion/`, `research/`,
`kingsmountain_test/`, other films, or `kingsmountain/kit` (the Style W kit). Do not git commit or push.

## Why
The owner approved "THE MIX" (read `research/START_BATTLE_30_KINGS_MOUNTAIN.md` section 0, all of it, and look at
`kingsmountain_test/build/sheets/v6_proof.jpg`): HOME = our painted overview map lying on a desk as a sheet (paper margin, lamp light,
shadow, vignette, grain); a travelling camera; pins and red thread; a date slip; paper slips and counters; raised lettering on spoken
names; unit boxes (STYLE_LOCK 2h: `units.json`); painted town symbols with carved names; readings from REAL printed pages with a marker
running over the line as it is spoken. The 2-minute test did this as ONE hand-written hyperframes composition:
`kingsmountain_test/v5/src/index.tpl.html` + `v5/build_v5.py` (CSS taken from `v3/src/index.tpl.html`), places baked by
`tools/make_sheet_km.py` (`v5/places.json`), land check `v5/dump_land.cjs` + `tools/land_check.py`. The film is 20-24 minutes with about
8 chapters: it needs a KIT so that chapter scenes are short data-like scripts written by scene agents.

## Deliver
1. `desk/kit/desk.css` + `desk/kit/desk.js`: the look of V6, UNCHANGED (same desk, sheet margin, lamp, vignette, grain, slips, fonts,
   pins, thread, boxes; copy the CSS and helpers, do not restyle), as an API `D`:
   - `D.init({sheet, places, home})`: sheet image + its pixel size, the places list, the home camera. Sheets can differ in size per scene
     (the film has `kmwide` 2x plate as in the test, a new wide `carolinas` sheet and an `east` sheet; all baked at 2880x1620 and shown on
     the desk as a 5760x3240 plate, i.e. 2x map px). Map px (kit/PLACES.md) -> plate px must be ONE helper `D.px(mapname_or_xy)`.
   - time: `D.P(para, phrase[, nth])` = start of a spoken phrase in SCENE seconds, `D.W(para, word[, nth])`, from the word-times file
     (same matching as the test's P/WD, but phrases are looked up from the words, so no separate cues.json is needed; throw on a miss);
     `D.land(id, t, what)` records the landing for the land check.
   - camera: `D.cam(t, dur, {x,y,s,tilt,rot}, ease)`, `D.home(t, dur)`, `D.to(place_or_xy, t, dur, s)`; a slow drift helper so no shot is
     ever static for more than ~2 s.
   - map things (map space, constant screen size where the test did so): `D.unit(side, xy, {type})`, `D.drop`, `D.move(unit, pts, t, dur)`,
     `D.column(sides[], path, ...)` (the prisoner column along a path by distance, as in the test), `D.pin(xy, colour)`, `D.pinLand`,
     `D.thread(path, t, dur)` (red thread; also a blue variant), `D.tag(xy, text)` (carved lettering), `D.place` symbols + names from the
     places list with the test's `clearNames()` rule (a name is fully readable or not there), `D.ring(xy)`, `D.night(t, on)`, `D.torch(xy)`,
     `D.rain(t0, t1)` and `D.snow(t0, t1)` (subtle, deterministic by frame), `D.arrow(path, side)` only if needed.
   - paper (screen space): `D.date(t, text)` (the date slip, flip as in the test), `D.time(t, text)`, `D.key(t0, t1, [rows])` (the side
     key in the new look, as `build/v5furn` showed it in the test: recreate it as DOM in the same style), `D.slip(t0, t1, text, opts)`,
     `D.line(t0, t1, text, opts)` (raised lettering line), `D.num(t0, t1, {n, caption, from, to, ring, colour})` (counter slips incl.
     count-up and the red ring), `D.tally(...)`, `D.quote(t0, t1, {text, by})` (a paper quote card; the attribution line always present),
     `D.doc(t0, t1, {img, pageW, crop:[x,y], scale, cap, marks:[{rect:[x,y,w,h], t, dur}], scrollTo:[{t,y}]})` (a real printed page in a
     paper window with the yellow marker; the text must be sized for a PHONE: at most ~7 lines visible, the marked line at least 34 px
     x-height on the 1920 frame; a `D.doc` variant `full:true` showing the whole page small for 1 s before it pushes in is welcome),
     `D.picture(t0, t1, {img, cap, credit, kenburns})` (a framed engraving / painting / park photograph lying on the desk as a print,
     slow push; caption + date + source line), `D.chapter(t, {kicker, title})` (the chapter card as in the test, incl. the light leak),
     `D.cardDark(...)` if the test has one.
   - commanders: `D.banner(xy, {side, name, portrait|null, t})`: a banner on a pole in the side's 2h colour with the portrait (or, when
     `portrait` is null, the NAME only and no face), large enough to read on a phone. Another session is finishing the approved version of
     this ("V7"); build a sensible first version following STYLE_LOCK.md 2f item 1 and
     `research/style_tests/banners_units_camps/banners/banner.js`, keep it in ONE file `desk/kit/banner.js` so it can be swapped for V7's.
   - all paper/text entrances follow the test's land rule: a fade of <= 4 frames that ENDS on the cue; hits (pin, block) end 2 frames
     before it. Everything is a pure function of the timeline time (seek-safe, deterministic; no Math.random without a seed, no Date).
2. `desk/build_desk.py SCENE SHEET FIRST_PARA LAST_PARA`: builds a hyperframes project `desk/scenes/SCENE/` (index.html + assets
   hard-linked/copied + hyperframes.json) from `desk/scenes-src/SCENE.js` (the scene script: plain JS using `D`), with the scene duration
   = from the start of FIRST_PARA to the start of the paragraph after LAST_PARA in `audio/timing.json`, word times from
   `audio/word_times.json` made scene-relative. An optional `--pre S` / `--post S` to start earlier or run longer (the opening needs a
   1.0 s lead-in). It runs `hyperframes lint` and prints the duration and frame count. GSAP and fonts are LOCAL files (as in the test).
3. `desk/make_sheet.py MAP`: generalise `tools/make_sheet_km.py`: bakes the place symbols/names config for a map from a small JSON
   (`desk/places_<map>.json`: key, map px, symbol town|home|ford|fort|court|mill, name, label side), the compass rose, the scale bar
   (from the map's px per km) and an optional title cartouche onto the sheet plate, and writes the sheet jpg + places json the scene
   loads. Towns = our painted town sprite + carved arced name; a smaller symbol for what was not a town; never bare ground.
4. `desk/land_check.py SCENE`: the land sheet (the frame 4 before each landing beside the landing frame, with the spoken words), as
   `tools/land_check.py` + `v5/dump_land.cjs` do, plus a machine check that prints every landing whose text is visible before its word.
5. `desk/proof.py SCENE t1 t2 ...`: one contact sheet of snapshots (1920 stills scaled, plus a 640 px phone row).
6. PROOF that the kit reproduces the test: port the test's desk parts as `desk/scenes-src/demo.js` on the test's audio timing
   (`kingsmountain_test/audio/*.json`; the wavs are not in git: timing only) and the `kmwide` map. The map agent is re-baking the maps
   right now into `kingsmountain/assets/` (`kmwide.jpg` etc.); until `kingsmountain/assets/kmwide*.jpg` exists use
   `marion/assets/kmwide_m.jpg` (the dive plate of the same map) as the sheet, exactly as the test did. Make a proof sheet
   `kingsmountain/build/sheets/deskkit_proof.jpg` with the same six moments as `kingsmountain_test/build/sheets/v6_proof.jpg` plus:
   a `D.quote`, a `D.picture`, a `D.banner` with and without a portrait (any public-domain test image you already have on disk, or a grey
   placeholder clearly marked), `D.key`, rain. LOOK at it (Read the image) next to the V6 sheet and fix drift until they match.
7. `desk/README.md`: the API (one line each with an example), the px convention, how to build/lint/snapshot/render one scene
   (`hyperframes` version 0.10.63 is the global one; see `tools/doc_kit/README.md` section 1 for the render queue), render speed measured
   on a 10 s piece, and the known limits.

## Known flaws of the test to fix in the kit (from the brief)
General name tags and small boxes must read on a phone; carved place names large enough; diary text sized for a phone; no seconds of bare
map (give scenes a drift + something new every 2-4 s); every text lands on its word (0 to +2 frames); names never half-covered.

## Report (under 300 words)
What exists, the proof sheet path, render speed, anything that does not match V6, and the open points for scene writers.
