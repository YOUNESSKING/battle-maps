# THE V9 LOCK: the recipe (STYLE_LOCK 2i)

Owner, 2026-12-23: "The v9 should be a lock one now and make sure no future vidoe get it wrong."
The reference is the Kings Mountain test **V9** (2 min; the owner has the film, it is not in this repo because it holds kit renders).
Reference frames: `v9_reference_sheet.jpg` in this folder. The gate: `python3 tools/check_v9_lock.py <film>` must print `V9 LOCK OK`.
The reusable opening: `tools/first_light/opening_v9/` (driver `opening_v9.py`, the reference spec `kingsmountain.json`).
Everything below was built in `kingsmountain_test/` (notes of the whole road V1-V9: `kingsmountain_test/NOTES.md`, decisions: `OWNER_DECISIONS.md`).

## 1. What the film is, shot by shot (V9, 30 fps, 1920x1080)

| film time | what is on screen | made with |
|---|---|---|
| 0.00-5.50 s | the title from space: the kit's Orbit shot. 1780 lands 1.02 s, THE CAROLINAS 2.28 s, THE AMERICAN SOUTH 5.24 s, each on its spoken word | kit render (2) |
| 5.50-7.20 s | THE DIVE: the camera drops on the ring over the Carolinas, goes through our cloud, comes out above OUR map on the desk and settles | `opening_v9.py pictures` (dive1) |
| 7.20-9.47 s | home view: our painted sheet on the kit's 3D desk, unit boxes set down, the card AMERICANS WHO WOULD FIGHT FOR THE KING on "Americans" (8.04 s) | our composition on the desk plate (3) |
| 9.47-10.50 s | ONE camera move to the kit's desk shot | `opening_v9.py pictures` (move) |
| 10.50-17.00 s | the kit's real 3D desk with our sheet: date card 7 OCTOBER 1780, pin and thread land on "Kings Mountain" 15.80 s, raised name down 16.1 s | kit render (2) |
| 17.00-19.30 s | push-in on the pin, our cloud, out above the ridge: the dive into the battle | `opening_v9.py pictures` (dive2) + the battle film's own dive after its white frames |
| 19.30-77.30 s | the battle: the Style W borrow look (STYLE_LOCK 2g) with the 2h unit boxes, banners on poles, the new look's date card / time card / side key | the battle scenes, graded (6) |
| 77.30-77.97 s | the rise back through the cloud | the battle film's dive reversed, without its white frames |
| 77.63 s-end | the desk again: counters, the diary reading with the passage marked, the prisoners' column, the next place named, the chapter card | our composition on the desk plate (3) |

## 2. The kit shots (First Light kit; each film session downloads the kit and renders its own; nothing of the kit is in this repo)

Blender 4.4.1 official build (check its sha256 against download.blender.org). Kit files are opened only with `--background --factory-startup --disable-autoexec`; Python that reads kit files runs with `-I`. Drivers (ours): `tools/first_light/kingsmountain/` (`render_hero.sh`, `render_plate.sh`, `tools/km_shot.py`, `tools/km_plate.py`). Build each scene once with `BLENDER=<blender> KIT="<kit folder>" python3 -I tools/first_light/fl.py editable km_orbit | km_atlas | km_plate` (the BLENDER variable is needed).

- **Orbit title**: `bash render_hero.sh orbit --dur 7.0` (driver defaults `--land 1.02 --land-place 2.28 --land-third 5.24`; give the film's own word times). 210 frames, 1280x720, 8 samples, about 1 h 35 min on 4 cores. Only its first 5.5 s play before the dive takes over.
- **Desk shot** (the Atlas set with OUR sheet as the print): print = `kingsmountain_test/tools/make_atlas_print_km.py OUT.jpg <names left off>`; the place the film is about sits exactly under the kit's fixed pin (51 % across, 45 % down of a 6000x4500 canvas, written out at 5400x4050). **Leave off every name that the frame edge or a desk prop would cut** (V9 leaves off Charlotte, Cowpens, Alexander's Ford). Render: `bash render_hero.sh atlas --res 1920x1080 --name-color 0.93,0.87,0.70 --hide "Typeset,Wax underline,Draughtsman pencil" --loupe 2.3,-1.3` (driver defaults `--dur 6.5`, pin lands 5.30 s into the shot, `--thread-sag 0.55`). 195 frames. At 1920x1080 a frame takes about 100-150 s on 4 cores (5-7 h); at 1280x720 about 40 s (2 h) but it is visibly softer than our own parts. The pale name colour is needed on a green map.
- **The sheet's position in the desk shot**: `bash render_hero.sh atlas <the same options> --check --dump-uv build/v9_atlas_uv.json` (no render, seconds). The move into the desk shot and the gate's name check both need it.
- **Desk plate** (the home view's background): print = `kingsmountain_test/tools/make_plate_print_km.py` (the sheet 1:1, symbols printed, names left off because our composition draws them). `bash render_plate.sh plates/km_print.jpg plates/km_whole --res 5760x3240 --samples 16 --sheet print --props loupe,notes` (13.5 min). `km_whole.corners.json` (`print_corners_flat`) says where the sheet is in the picture.

**The look of the map itself is governed by STYLE_LOCK 2j** (owner: "Yes the film shoud take the new look"; reference `research/style_tests/map_six_places/`). V9's sheet predates 2j and was not re-rendered for it. The sheet is only an input here: the prints (`make_atlas_print_km.py`, `make_plate_print_km.py`) and the opening block (`clips.sheet`, `clips.plate` in the spec) take any map image, so a film passes its own 2j sheet.

## 3. Our composition on the plate (plate mode)

`V8=1 python3 kingsmountain_test/v5/build_v5.py` builds the desk composition with the plate still as its background: everything that lives on the sheet (unit boxes, names, town symbols, the column, slips) is glued to the printed sheet through the homography from `print_corners_flat`, and the camera stays inside the plate. The plate's light is evened a little at build time (a flat-field from a very wide blur, exponent 0.55, gain 0.85-1.6). Render with `tools/doc_kit/render_queue.sh`.

## 4. The dive block (globe -> map), and the other two pictures

`python3 tools/first_light/opening_v9/opening_v9.py pictures SPEC.json` (reference spec: `kingsmountain.json`).

- **dive1 (5.50-7.20 s, 51 frames)**. The orbit shot keeps playing; zoom = 12^(u^1.8) about the ring (0.507, 0.795 of the frame), u running 0..1 over 25.5 frames: 1.9x at 5.9 s, 12x at 6.35 s. Cloud in from frame 180, only once space has left the picture. Globe swapped for our map under the thickest cloud (frames 189-192). The map falls from 1.9x to rest over 25.5 frames: first the bare plate still, from frames 199-203 the composition's own frames at their own film time.
- **The cloud** is the cloud of our v6 dive: the film's own rendered cloud dive (V9: V1 film frames 294-344), keyed by the blue channel (cloud is grey-white, ground is green), mirrored, the source film's date plate painted out. **Its white inside is never shown** (V1 frames 306-323 are flat near-white): the block uses the frames coming in (294-305) and thinning out (325-344) and crosses between them in 3 frames.
- **move (9.47-10.50 s, 31 frames)**. One camera move from our whole-sheet view to the desk shot's first frame, computed on the paper: sheet -> plate (corners file), sheet -> our frame (feature matching; expect about 1000 agreeing matches), sheet -> kit frame 0 (`--dump-uv`). Four sheet points travel smoothly from one view to the other; the plate still carries the move, our frame rides on it and fades in the first half, the kit frame comes up in the second half and is exact on the last frame.
- **dive2 (17.00-18.47 s, 44 frames)**. The desk shot's last frame pushed in on the pin (1 + 3u^2 about 0.505, 0.39), cloud in from frame 525. The assembly dissolves its last 4 frames (18.33-18.47 s) into the battle film's dive from the first frame after its white inside (V1 frame 325); the battle map is reached at 19.30 s.
- **The rise (77.30-77.97 s)**: the same dive reversed at 1.95x, again without the white frames (351-325, then 305-294), dissolving into the desk composition.
- Do not judge a geometric match by eye on a side-by-side sheet: use a checkerboard mix, or two independent methods that agree.

## 5. Sound of the opening (the film is never voice and music only there)

`python3 tools/first_light/opening_v9/opening_v9.py sfx SPEC.json` writes the effects stem; it is added to the mix before the loudness step. All are library recordings from Epidemic Sound (the owner: the licence covers it); none is synthesized by our code. Each effect is placed by its own measured peak (loudest 10 ms). Levels are peak dBFS against the film at -14 LUFS.

| film time | kind | Epidemic Sound title | peak | on screen |
|---|---|---|---|---|
| 0.0-7.2 s | bed | Ambience, Scifi, Space, Dark, Airy Tone, Drone | -27 | low bed under the globe, fading out through the dive |
| 1.02 s | hit | Designed, Boom, Cinematic Hit, Low Boom | -11 | 1780 lands |
| 2.28 s | hit | Designed, Boom, Cinematic, Deep, Boom, Impact | -15 | THE CAROLINAS lands |
| 5.24 s | hit | Designed, Boom, Cinematic, Deep, Boom, Impact | -14 | THE AMERICAN SOUTH lands |
| peak 6.30 s | rise | Designed, Riser, Transition, Whoosh, Fast, Short 02 | -15 | rise into the dive |
| peak 6.45 s | wind | Swooshes, Whoosh, Wind Pass By 18 | -13 | wind through the cloud, dive 1 |
| 6.95 s | landing | Cloth, Impact, Coat, Childs, Land On Floor 01 | -15 | soft landing on our map |
| peak 18.30 s | wind | Swooshes, Whoosh, Wind, Crisp, Cinematic 03 | -13 | wind through the cloud, dive 2 |
| 19.30 s | landing | Cloth, Impact, Coat, Childs, Land On Floor 01 | -12 | soft landing on the battle map |

Also: the card's paper sound on 8.04 s and the pin's tap on 15.80 s (the test's free mix); the battle's locked mix (19.3-77.3 s) is untouched. Film loudness -14 LUFS, true peak under -1.5 dBTP. The levels were set by measurement; a session that can listen should confirm the balance.

## 6. Joins, the grade, the furniture

- Every join between a kit shot and our own shot is a MOVE: the dive (5.5 s), the camera move (9.47 s), the dive into the battle (17.0 s), the rise (77.3 s). No bloom, no fade to white, no dissolve between two framings. Each join is shown as a group of frames on the proof sheet.
- Pieces that are continuous pictures are cut frame to frame (V9: 165 + 51 + 68 + 31 frames = 315 = 10.5 s). Before any `xfade`, every piece must be at least offset + duration long: a short piece silently slides every later join.
- A push-in made with ffmpeg must compute its crop from `t` (a crop after an `eval=frame` scale stays top-left).
- **Grade**: the battle and the rise are graded toward the lamp-lit desk: `colorbalance=rs=0.05:gs=0.02:bs=-0.06:rm=0.06:gm=0.02:bm=-0.07:rh=0.03:bh=-0.05,eq=brightness=0.035:contrast=0.97:saturation=1.06`. The plate parts are not graded.
- **Battle furniture**: flat twins of the kit's date card, time card and side key in the kit's fonts (`kingsmountain_test/tools/make_furn_v8_km.py`), so the same cards are on the desk and over the battle.
- Assembly of the reference: `kingsmountain_test/tools/assemble_v9_km.sh`; sound: `tools/mix_v9_km.py`.

## 7. On the word

Titles, cards, pins and counters land inside their own spoken words, never before the first of them (`kingsmountain_test/tools/land_check.py` makes the sheet; the gate checks the opening cues in numbers). A card naming a thing lands on the first word of that thing, not at the start of the sentence.

## 8. What V8 got wrong (the gate fails each of these)

1. A silent opening: voice and music only (gate A1).
2. A bloom to white from the globe to the map (B1, B3).
3. A dissolve between two different desk framings at 10.5 s (B2).
4. Half a second of flat near-white inside the cloud of the dive into the battle, and three such frames in the rise (B3).
5. No wind on the dive (A4).
6. A place name ("Charlotte") cut by the frame edge on the desk shot (D3).
7. The first card landed 38 frames before its own words (C2). (My V8 note "the 65 MINUTES card lands 5 frames early" was wrong: it lands inside "sixty-five"; the check sheet had compared it with the next word.)

## 9. The gate

`python3 tools/check_v9_lock.py FILM.mp4` on the finished film; `python3 tools/check_v9_lock.py v9_lock_manifest.json --plan` before assembly. The manifest is written by `opening_v9.py manifest SPEC.json`. Run on V8 (described in `kingsmountain_test/v8_lock_manifest.json`) it reports the seven flaws above; on V9 it prints `V9 LOCK OK`. The Style W battle keeps its own check (`check_look_lock.py`, STYLE_LOCK 2g).

## 10. Known limits of the reference (say so in a new film's notes if they remain)

See the end of `kingsmountain_test/NOTES.md` (V9 section) for the list that was true when V9 was delivered.
