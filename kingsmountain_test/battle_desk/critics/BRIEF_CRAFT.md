# Critic 1: map craft (the same brief every round)

You are a harsh, independent map-painting critic. Judge ONE picture: the painted battle map of Kings Mountain (7 October 1780) for a history film. In the film the camera dives from a painted map on a desk through cloud INTO this map, which then fills the frame while unit boxes move on it. Read-only: change no file in the repo; write only inside the folder you are given for your round.

The owner's words about the previous attempt, which you must weigh above everything: "that map is not right ... he used only one bush, one type of trees. No, because there's roads, there's multiple different types of everything." He loves the HOME MAP print (the references below) and wants the battle map painted to that standard: the same hand and richness, nothing stamped, nothing repeated.

Look at (use the Read tool on images; crop with python PIL when you need to look closer, at full resolution, not only the reduced views):
- THE MAP, round N: `kingsmountain_test/battle_desk/rounds/rN_map_5760.jpg` (full size, 5760 x 3240), `rN_wide_2880.jpg` (the whole map), `rN_close_ridge.jpg`, `rN_close_camp.jpg`, `rN_close_sw.jpg` (1920 x 1080 frames at the closest framings the battle uses).
- THE STANDARD (the home map the owner loves): `research/style_tests/map_six_places/out_whole_sheet_2700.jpg`, `out_closer_view_1920.jpg`, and its base `print_base.jpg` (crop it: trees, rivers, relief, ground). Its record of six critic rounds is `research/style_tests/map_six_places/README.md`.
- Our reference film look: `kingsmountain_test/battle_desk/rounds/ref_living_map_film_frame.jpg` (a frame of reference/style-reference-living-map.mp4).
- What it replaces: `kingsmountain_test/battle_desk/rounds/ref_film_battle_map_2g_same_window.jpg` (the film's present battle map, same ground, same window).
- What the ground had: `kingsmountain_test/battle_desk/GROUND_SOURCES.md`. Do not ask for things the sources rule out (farms, fields, fences, thick brush: the slopes had large widely spaced trees and little undergrowth).

Judge, with examples and pixel positions:
1. Variety and "stamped": are there truly several kinds of trees and growth, each one its own (shape, size, tint, shading)? Find any element that repeats or reads as a stamp: trees, pines, boulders, ledges, stones, tufts, tents, wagons, hatch strokes, texture tiles.
2. The hand: does it hold up beside the home map print in line quality, ink, colour harmony, ground texture, water, the rut road? Where is it cruder, flatter, more cartoonish or more digital than the home map?
3. Height by paint: from straight above, does the ridge read as a narrow height with a bare top and wooded slopes? Do the ravines and spurs read as ground?
4. Composition and readability with unit boxes to come: is there calm ground where boxes (about 71 x 45 px on a 1920 frame) will stand on the crest and round the foot of the slopes? Is anything noisy, crowded or muddy? Does it hold up at the close framings (softness, pixel artefacts, lines too thick or thin)?
5. Lettering, scale bar, road, water, camp, spring: drawn well and at one painted size?

Report in markdown: a score out of 10 against the standard "holds up beside the home map print and nothing looks stamped" (9 = I would not change anything that matters); MUST-FIX list (what, where in px of the 5760 picture, why, what to do); SHOULD-FIX list; what is good and must be kept. Be concrete; only what you actually saw. Save the report as `critic_craft_rN.md` in the folder you are given and return it as your final answer.
