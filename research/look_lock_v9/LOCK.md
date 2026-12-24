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
| 5.50-7.20 s | THE DIVE: the title rests 0.45 s, then the camera drops on the ring over the Carolinas (from 5.70 s), goes through our cloud, comes out above OUR map on the desk and settles | `opening_v9.py pictures` (dive1) |
| 7.20-10.33 s | home view: our painted sheet on the kit's 3D desk, the year slip from 7.35 s, unit boxes set down, the card AMERICANS WHO WOULD FIGHT FOR THE KING on "Americans" (8.04 s) | our composition on the desk plate (3) |
| 10.33-10.80 s | ONE fast camera swing to the kit's desk shot (its frame 9), a soft whoosh on it | `opening_v9.py pictures` (move) |
| 10.80-17.00 s | the kit's real 3D desk with our sheet: date card 7 OCTOBER 1780, pin and thread land on "Kings Mountain" 15.80 s, raised name down 16.1 s | kit render (2) |
| 17.00-19.30 s | push-in on the pin, our cloud, out above the ridge: the dive into the battle | `opening_v9.py pictures` (dive2) + the battle film's own dive after its white frames |
| 19.30-77.30 s | the battle: the Style W borrow look (STYLE_LOCK 2g) with the 2h unit boxes, banners on poles, the new look's date card / time card / side key | the battle scenes, graded (6) |
| 77.30-78.17 s | the rise back through the cloud onto the desk | the battle film's dive reversed up to its cloud, then `opening_v9.py pictures` (rise) |
| 78.17 s-end | the desk again: counters, the diary reading with the passage marked, the prisoners' column, the next place named, the chapter card | our composition on the desk plate (3) |

## 2. The kit shots (First Light kit; each film session downloads the kit and renders its own; nothing of the kit is in this repo)

Blender 4.4.1 official build (check its sha256 against download.blender.org). Kit files are opened only with `--background --factory-startup --disable-autoexec`; Python that reads kit files runs with `-I`. Drivers (ours): `tools/first_light/kingsmountain/` (`render_hero.sh`, `render_plate.sh`, `tools/km_shot.py`, `tools/km_plate.py`). Build each scene once with `BLENDER=<blender> KIT="<kit folder>" python3 -I tools/first_light/fl.py editable km_orbit | km_atlas | km_plate` (the BLENDER variable is needed).

- **Orbit title**: `bash render_hero.sh orbit --dur 7.0` (driver defaults `--land 1.02 --land-place 2.28 --land-third 5.24`; give the film's own word times). 210 frames, 1280x720, 8 samples, about 1 h 35 min on 4 cores. Only its first 5.5 s play before the dive takes over.
- **Desk shot** (the Atlas set with OUR sheet as the print): print = `kingsmountain_test/tools/make_atlas_print_km.py OUT.jpg <names left off>`; the place the film is about sits exactly under the kit's fixed pin (51 % across, 45 % down of a 6000x4500 canvas, written out at 5400x4050). **Leave off every name that the frame edge or a desk prop would cut** (V9 leaves off Charlotte, Cowpens, Alexander's Ford). Render: `bash render_hero.sh atlas --res 1920x1080 --name-color 0.93,0.87,0.70 --hide "Typeset,Wax underline,Draughtsman pencil" --loupe 2.3,-1.3` (driver defaults `--dur 6.5`, pin lands 5.30 s into the shot, `--thread-sag 0.55`). 195 frames. At 1920x1080 a frame takes about 100-150 s on 4 cores (5-7 h); at 1280x720 about 40 s (2 h) but it is visibly softer than our own parts. The pale name colour is needed on a green map.
- **The sheet's position in the desk shot**: `bash render_hero.sh atlas <the same options> --check --dump-uv build/v9_atlas_uv.json` (no render, seconds). The move into the desk shot and the gate's name check both need it.
- **Where to render them**: on a rented RunPod GPU, the standard for every film (about 5-15 s a frame instead of 60-220 s; steps, costs and safety rules: `tools/first_light/README.md`, last section; scripts `research/runpod/`).
- **Desk plate** (the home view's background): print = `kingsmountain_test/tools/make_plate_print_km.py` (the sheet 1:1, symbols printed, names left off because our composition draws them). `bash render_plate.sh plates/km_print.jpg plates/km_whole --res 5760x3240 --samples 16 --sheet print --props loupe,notes` (13.5 min). `km_whole.corners.json` (`print_corners_flat`) says where the sheet is in the picture.

**The look of the map itself is governed by STYLE_LOCK 2j** (owner: "Yes the film shoud take the new look"; reference `research/style_tests/map_six_places/`). V9's sheet predates 2j and was not re-rendered for it. The sheet is only an input here: the prints (`make_atlas_print_km.py`, `make_plate_print_km.py`) and the opening block (`clips.sheet`, `clips.plate` in the spec) take any map image, so a film passes its own 2j sheet.

## 3. Our composition on the plate (plate mode)

`V8=1 python3 kingsmountain_test/v5/build_v5.py` builds the desk composition with the plate still as its background: everything that lives on the sheet (unit boxes, names, town symbols, the column, slips) is glued to the printed sheet through the homography from `print_corners_flat`, and the camera stays inside the plate. The plate's light is evened a little at build time (a flat-field from a very wide blur, exponent 0.55, gain 0.85-1.6). Render with `tools/doc_kit/render_queue.sh`.

## 4. The dive block (globe -> map), and the other two pictures

`python3 tools/first_light/opening_v9/opening_v9.py pictures SPEC.json` (reference spec: `kingsmountain.json`).

- **dive1 (5.50-7.20 s, 51 frames)**. The orbit shot keeps playing; from frame 171 (5.70 s) zoom = 12^(u^1.8) about the ring (0.507, 0.795 of the frame), u running 0..1 over 20 frames. Cloud in from frame 182, only once space has left the picture. Globe swapped for our map under the thickest cloud (frames 190-193). The map falls from 1.9x to rest over 24 frames: first the bare plate still, from frames 196-200 the composition's own frames at their own film time. In the plate build the composition draws no title slips of its own in this stretch (an old slip flickered at 6.7 s in the first draft) and its year slip comes in at 7.35 s, after the fall.
- **The cloud** is the cloud of our v6 dive: the film's own rendered cloud dive (V9: V1 film frames 294-344), keyed by the blue channel (cloud is grey-white, ground is green), mirrored, the source film's date plate painted out. **Its white inside is never shown** (V1 frames 306-323 are flat near-white): the block uses the frames coming in (294-305) and thinning out (325-344) and crosses between them in 3 frames.
- **move (10.33-10.80 s, 15 frames): a fast camera swing.** The two desk views have almost the same scale and differ in tilt, light and what lies on the desk, so any blend of them shows ghost cards (first draft; the critic rejected it) and a purely geometric move has nothing to travel. The block therefore swings the camera: the sheet still travels exactly from our view to the kit view (sheet -> plate from the corners file, sheet -> our frame by feature matching with about 1000 agreeing matches, sheet -> kit frame from `--dump-uv --dump-frames 9`), the picture leaves sideways with real motion blur (up to about 250 px a frame), the plate is graded toward the kit frame's light as it goes, and the two pictures are exchanged on the two fastest frames. First frame = our frame, last frame = the kit desk shot's frame 9, both exact; the desk shot then plays from its frame 10, so its frame k is film frame 315 + k and the pin still lands 15.80 s. `"style": "blend"` in the spec builds the earlier mixed version.
- **dive2 (17.00-18.47 s, 44 frames)**. The desk shot's last frame pushed in on the pin (1 + 3u^2 about 0.505, 0.39), cloud in from frame 525. The assembly dissolves its last 4 frames (18.33-18.47 s) into the battle film's dive from the first frame after its white inside (V1 frame 325). The battle film's dive ends on a soft, empty map: the battle scene comes in over an 8-frame dissolve (19.30-19.57 s), never in one frame, and the battle's date card is up from 18.45 s.
- **The rise (77.30-78.17 s)**: the battle film's dive reversed up to its cloud (V1 frames 351-325 in 11 frames), a 3-frame dissolve into the block's rise piece (film frames 2327-2344: our cloud thinning away over the composition's own pull-back from the place), then the composition. Never a dissolve between the battle map and the desk map themselves.
- Do not judge a geometric match by eye on a side-by-side sheet: use a checkerboard mix, or two independent methods that agree.

## 5. Sound of the opening (the film is never voice and music only there)

`python3 tools/first_light/opening_v9/opening_v9.py sfx SPEC.json` writes the effects stem; it is added to the mix before the loudness step. All are library recordings from Epidemic Sound (the owner: the licence covers it); none is synthesized by our code. Each effect is placed by its own measured peak (loudest 10 ms). Levels are peak dBFS against the film at -14 LUFS.

| film time | kind | Epidemic Sound title | peak | on screen |
|---|---|---|---|---|
| 0.0-7.2 s | bed | Ambience, Scifi, Space, Dark, Airy Tone, Drone | -27 | low bed under the globe, fading out through the dive |
| 1.02 s | hit | Designed, Boom, Cinematic Hit, Low Boom (tail cut 1.6 s after the peak) | -12 | 1780 lands |
| 2.28 s | hit | Designed, Boom, Cinematic, Deep, Boom, Impact (tail cut 0.9 s after the peak) | -17 | THE CAROLINAS lands |
| 5.24 s | hit | Designed, Boom, Cinematic, Deep, Boom, Impact (tail cut 0.9 s after the peak) | -17 | THE AMERICAN SOUTH lands |
| peak 6.30 s | rise | Designed, Riser, Transition, Whoosh, Fast, Short 02 | -15 | rise into the dive |
| peak 6.45 s | wind | Swooshes, Whoosh, Wind Pass By 18 | -13 | wind through the cloud, dive 1 |
| 6.95 s | landing | Cloth, Impact, Coat, Childs, Land On Floor 01 | -15 | soft landing on our map |
| peak 10.57 s | whoosh | Swooshes, Whoosh, Wind Pass By 18 (0.5 s after its peak, then cut) | -19 | the camera swings to the desk shot |
| peak 18.30 s | wind | Swooshes, Whoosh, Wind, Crisp, Cinematic 03 | -13 | wind through the cloud, dive 2 |
| 19.30 s | landing | Cloth, Impact, Coat, Childs, Land On Floor 01 | -12 | soft landing on the battle map |

Also: the card's paper sound on 8.04 s and the pin's tap on 15.80 s (the test's free mix); the battle's locked mix (19.3-77.3 s) is untouched. The hits' tails are cut short so they do not lie on the next words; in the speech band (300-4000 Hz) the effects stay at least 6 dB under the voice on every word (the gate measures it). Film loudness -14 LUFS, true peak under -1.5 dBTP. The levels were set by measurement; a session that can listen should confirm the balance.

## 6. Joins, the grade, the furniture

- Every join between a kit shot and our own shot is a MOVE: the dive (5.5 s), the camera swing (10.33 s), the dive into the battle (17.0 s), the rise (77.3 s). No bloom, no fade to white, no dissolve between two framings. Each join is shown as a group of frames on the proof sheet.
- Pieces that are continuous pictures are cut frame to frame (V9: orbit 165 + dive 51 + composition 94 + swing 15 frames = 325, then the desk shot from its frame 10). Before any `xfade`, every piece must be at least offset + duration long: a short piece silently slides every later join.
- A push-in made with ffmpeg must compute its crop from `t` (a crop after an `eval=frame` scale stays top-left).
- **Grade**: the battle and the rise are graded toward the lamp-lit desk: `colorbalance=rs=0.05:gs=0.02:bs=-0.06:rm=0.06:gm=0.02:bm=-0.07:rh=0.03:bh=-0.05,eq=brightness=0.035:contrast=0.97:saturation=1.06`. The plate parts are not graded.
- **Battle furniture**: flat twins of the kit's date card, time card and side key in the kit's fonts (`kingsmountain_test/tools/make_furn_v8_km.py`), so the same cards are on the desk and over the battle. The key shows a side only once it is named: the Patriot line alone from "Patriot militia" (23.93 s), both lines from "Loyalists" (35.79 s).
- **Unit boxes in the battle** keep the 2h size through every scene. Set the size with CSS `zoom` on `.unit .blk`, never with `scale`: GSAP takes over the element's own `scale` as soon as it animates a box (a pulse, a hit), which dropped the boxes back to the kit's size for the rest of a scene and made them jump at the next one (`kingsmountain_test/tools/apply_units_km.py`).
- **Edit an assembly script only when it is not running**: bash reads a script as it goes, and an edit during a 10-minute encode broke the steps after it.
- Assembly of the reference: `kingsmountain_test/tools/assemble_v9_km.sh`; sound: `tools/mix_v9_km.py`.

## 7. On the word

Titles, cards, pins and counters land inside their own spoken words, never before the first of them (`kingsmountain_test/tools/land_check.py` makes the sheet; the gate checks the opening cues in numbers). A card naming a thing lands on the first word of that thing, not at the start of the sentence. A fade must START on the word (one frame before it at most), not end on it: a card whose fade ended on the word was readable 2-5 frames early. A pin or name must be in the frame when it lands (the camera arrives first). The kit's title words are the one exception by design: they begin to stand up before their word and STOP on it. A card beside a reading must agree with the passage shown (V9: THIRTY OR MORE CONDEMNED beside Allaire's "condemned thirty").

## 8. What V8 got wrong (the gate fails each of these)

1. A silent opening: voice and music only (gate A1).
2. A bloom to white from the globe to the map (B1, B3).
3. A dissolve between two different desk framings at 10.5 s (B2).
4. Half a second of flat near-white inside the cloud of the dive into the battle, and three such frames in the rise (B3).
5. No wind on the dive (A4).
6. A place name ("Charlotte") cut by the frame edge on the desk shot (D3).
7. The first card landed 38 frames before its own words (C2).

And what the two critics found on the first V9 draft, all put right in V9: a one-frame pop from the dive into the battle (gate F1); ghost cards in a blended desk join and a double-exposed rise; an old slip flickering under the dive; cards readable 2-5 frames before their words (G1); the end pin landing off screen; unit boxes dropping to the kit size after a pulse and jumping at the next scene; Campbell's quote card 8 frames early; the key naming the Loyalists before the narrator; a card and a reading that disagreed; effect tails lying on the next words (A11); map lettering ghosting through the chapter card. (My V8 note "the 65 MINUTES card lands 5 frames early" was wrong: it lands inside "sixty-five".) The critics' reports are in this folder (`critic_*.md`).

## 9. The gate

**Beside it, the map gate (STYLE_LOCK 2k): `python3 tools/check_map_lock.py FILM` must print `MAP LOCK OK`** before the scenes are built and before assembly: every map and desk sheet came out of the locked chain (`tools/film_maps/README.md`).

`python3 tools/check_v9_lock.py FILM.mp4` on the finished film; `python3 tools/check_v9_lock.py v9_lock_manifest.json --plan` before assembly. The manifest is written by `opening_v9.py manifest SPEC.json`. It needs `tesseract` (`apt-get install -y tesseract-ocr`) for the label check and fails, with that instruction, when it is missing. It reads the picture as a stream, so a long film is safe: 1.4 GB of memory at most and 5 minutes on the 23-minute Kings Mountain master (before 2026-12-24 it took about 9.5 GB there). A working cut smaller than 1920x1080 is enlarged for the label check.

| group | what it checks |
|---|---|
| A | sound on the opening: the cue kinds (bed, a hit per title landing, rise, wind in each dive, landing after each), no synthesized source, energy in the stem at every cue, the stem really in the film's audio, and (A11) effects at least 6 dB under the voice on every word, speech band |
| B | globe to map is the dive block; every join is declared as a move; no near-white frame in the opening or in any join |
| C | every opening cue lands inside its spoken words; the picture changes there |
| D | no printed name cut by the frame edge on the desk shot's first and last frame |
| E | loudness -14 LUFS +/- 1 |
| F | no one-frame pop in or just after a join |
| G | a card with a box in the manifest is not visible before its words |
| H | every label in the manifest reads back by OCR exactly as written |
| F2 | no one-frame light step anywhere in the film outside the cuts the manifest lists (`"cuts"`) |
| I | the film is tagged bt709 (one colour matrix for kit clips, our renders, the block's pieces and the overlays) |
| J | the md5 of every flag file the film draws (the spec's `"flags"`: file + side, and the film's year) is on `allowed_flags.json` in this folder for that side and year; it catches a slot name holding another picture, it does not prove a flag right |
| K | the bed never drops out: no 0.3 s under -45 dBFS between 1 s and 2 s before the end |
| A12 | the voice is not doubled or hollowed out (two mixes crossfaded with the voice in both) |

Not measured, and why: a ghost or double exposure inside a join. The best linear mix of the frames before and after fitted a ghosted join no better than a clean dive, so it would prove nothing; it is left to rule B and to the join frames on the proof sheet. Run on V8 (`kingsmountain_test/v8_lock_manifest.json`) the gate reports eight failures; on V9 it prints `V9 LOCK OK`. The Style W battle keeps its own check (`check_look_lock.py`, STYLE_LOCK 2g).

### Round 2 of the critics (on the first final), all rules from now on

- **The cloud source is cropped** (`"cloud": {"crop": [...]}`) so the source film's own furniture and frame edge never enter the cloud layer; no painting out. Cloud frames are mixed between source frames, so the cloud moves on every film frame.
- **The dive into the battle ends in closed cloud**: nothing of the desk (label, thread, cards) may be visible in the frames that dissolve into the battle film's own cloud.
- **One date slip.** The battle's slip is the desk part's own slip (cut out of the rendered composition), in the same place, held across the rise; a slip never doubles or changes design at a join.
- **One colour matrix, bt709.** The kit's clips are bt601 data and are converted in the assembly; the block writes bt709; the film is tagged (gate I).
- **Two mixes are never crossfaded with the voice in both unless the voices are sample-aligned** (gate A12). The music bed carries on under the battle.
- **A join between two battle scenes on the same framing is a short dissolve**, not a cut (different vignettes pop); a real change of framing is a cut and is listed in `"cuts"`.
- **Open and look at every flag file** (CLAUDE.md): the kit's `us_flag_13star.png` slot held a many-star flag in this folder; a 1780 film flies the 13-star flag. The gate cannot see this; a critic must.
- A card lands on ITS key word (AMERICANS - ON BOTH SIDES on "American", not on the phrase before it) and stays until the phrase is finished.

### Round 3 of the critics, rules from now on

- **Read and write frames exactly.** OpenCV's video reader rounds down by about a level and ffmpeg's default RGB to YUV conversion rounds again: a piece made that way is about 3 % darker than the render it continues, a one-frame lift at the join. The block reads through ffmpeg with accurate rounding and converts to bt709 itself.
- **The dive into the battle never stops**: the push runs to the last frame and the closed cloud keeps coming at the camera; nothing is held while it dissolves.
- **Anything of the battle film's wide map that shows a hard edge inside a cloud passage is covered by cloud** (`kingsmountain_test/tools/make_entry_v9_km.py` for this film) or kept out of frame (the rise uses the part of the frame without it).
- **Box overlays take the box's zoom.** The kit's overlay helper sizes them from `offsetWidth`, which ignores CSS zoom: the grey "captured" panel sat up and left of its box. `apply_units_km.py` gives every overlay the same zoom.
- **When two mixes are joined, slide one onto the voice as it sits in the other MIX**, not onto a stem (the free mix's voice sat 95 samples behind its own stem). Gate A12 looks in two bands.
- A dissolve between two battle scenes on the same framing is 5 frames at most (longer shows twin boxes).

### Round 4 of the critics

- **Where cloud is closed by force, its colour is cloud.** A keyed cloud frame still holds the source film's ground wherever its cloud had a gap; forcing the alpha up showed that ground as hard-edged dark holes for single frames. The block fills gaps with the colour of the cloud around them before it closes the cloud.
- A furniture plate that comes back after a camera move comes back when the boxes are clear of its place (the side key at 60.9 s).

### Scores of the reference

Final build (md5 in the delivery report): critic A (picture) 8.5 / 10 in round 5, critic B (timing, text, sound) 8.5 / 10 in round 4, no must-fix from either. Rounds: A 5.5, 5.5, 7, 7.5, 8.5; B 5, 6, 7.5, 8.5. The critics were told to treat a list of points as settled; some of those are choices of the building session, not the owner's (listed in `kingsmountain_test/NOTES.md`, V9 section, for the owner to confirm).

## 10. Known limits of the reference (say so in a new film's notes if they remain)

See the end of `kingsmountain_test/NOTES.md` (V9 section) for the list that was true when V9 was delivered.
