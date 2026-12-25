# Kings Mountain hero shots (private test) - work folder

Two Blender (Cycles, CPU) shots made with the "First Light" kit plus our own scripts. Everything lives here, outside the git
repository. The kit is untrusted outside content: `.blend` files are opened only with `--background --factory-startup
--disable-autoexec`; kit texts were read as data. `First Light/` is a copy of the pristine kit (`../kit/`); only two things in it
were changed: the Orbit Earth plates in `Blender/assets/maps/01` (re-baked for Kings Mountain) and our two projects
`projects/km_orbit`, `projects/km_atlas`.

## The two shots and their cues (narration final, 2026-12-23)

| Shot | Length | Cues (seconds from the shot start -> frame at 30 fps) |
|---|---|---|
| 1 ORBIT TITLE `out/shot1_orbit.mp4` | 10.5 s, 315 frames | 1.02 s the year "1780" has landed -> f30; 2.28 s "THE CAROLINAS" upright -> f68 (marker ring closes on the same frame, one pulse after it); 5.24 s "THE AMERICAN SOUTH" upright -> f157; nothing new after that; slow drift to the end |
| 2 DESK ATLAS `out/shot2_atlas.mp4` | 6.5 s, 195 frames | 0.30 s the card "7 OCTOBER / 1780" is on screen from frame 0 (f9 checked); 5.30 s the pin touches the paper and the thread is complete -> f159; the raised "KINGS MOUNTAIN" starts to drop on f159 and is down on f168 (5.60 s) |

A cue at T seconds lands on frame floor(T x fps): the frame on screen at that moment shows the finished state.

## Render (resumable)

```
cd /home/user/kits/first-light/work_kingsmountain
setsid nohup bash render_hero.sh both >> logs/final_render.log 2>&1 < /dev/null &     # atlas first, then orbit; safe to run again
tail -f logs/final_render.log          # progress; per shot: logs/atlas.log, logs/orbit.log
```
- One PNG per frame in `frames/<shot>_<res>_s<samples>_<fps>fps_<key>/`; complete PNGs are skipped, so the same command continues
  after a stop or a container restart. `<key>` hashes every setting, `tools/km_shot.py` and the built scene: a changed cue (or a
  changed driver) starts a new folder and never mixes with old frames. Do not edit `tools/km_shot.py` while a render is running.
- When a shot's frames are complete: H.264, crf 16, 30 fps, video only, 1280x720 scaled to 1920x1080 with lanczos, then the marker
  `out/shot2.DONE` / `out/shot1.DONE` (written last).
- Other timings or settings:
  `bash render_hero.sh orbit --dur 10.5 --land 1.02 --land-place 2.28 --land-third 5.24 --fps 30 --res 1280x720 --samples 8`
  `bash render_hero.sh atlas --dur 6.5 --land 5.30 [--land-name 5.60] --fps 30 --res 1280x720 --samples 8`
  `--frames 9,159,194` renders only those frames (proof stills, no encode); `--check` prints the plan and the landing check, no render.
- Measured here (4 CPU cores, nothing else running): atlas 32-38 s per frame, orbit 35-40 s per frame at 1280x720, 8 samples
  (denoiser on, motion blur on): about 2.0 h + 3.1 h. 16 samples would roughly double that (not used).

## How the timing works (no video conversion)

The kit animates at 24 fps. `tools/km_shot.py` renders every 30 fps output frame at its own exact (fractional) source time, and keys
the events on the output clock, so the landings fall on the frames above:
- Orbit: the kit's camera drift (source frames 0-62: dawn, the sun coming over the limb) runs evenly over the whole shot (0.25x).
  The title is ours: the year rises from behind the Earth; the two small lines stand up from lying flat; ring, pulse, pass of light.
- Atlas: the kit's own time map (start -> pin contact at source 233 -> end): 0.50x before the landing, kit speed after it. The pin
  fall, the thread and the raised name run at their natural speed on the output clock; motion-blur shutter follows the output frame.
`shot_plan.json` in each frames folder holds the plan and the landing check in numbers.

## Rebuild from nothing (about 2 minutes, no render)

On the build machine (checked 2026-12-25) the unzipped kit is `$K/kit` itself, with no `First Light` folder inside: read `"$K/kit/First Light"` below as `$K/kit`. A new film's work folder and its plate scene: `PIPELINE.md` stage 5.

```
K=/home/user/kits/first-light; W=$K/work_kingsmountain
cp -a "$K/kit/First Light" "$W/First Light"                                   # only if the copy is missing
LIGHTS=0 LAND_SCALE=1.5e-5 python3 -I $K/tools/bake_orbit_plate.py "$K/kit/First Light/doc_machine/data/earth" \
   "$K/kit/First Light/Blender/assets/maps/01" "$W/First Light/Blender/assets/maps/01" -81.377 35.141
cp "$W/sources/loc_mouzon_74692513/"*.jpg "$W/First Light/projects/km_atlas/photos/map.jpg"
python3 -I $W/tools/km_atlas_art.py cards "$W/First Light/projects/km_atlas/photos" "$W/First Light/Blender/assets/fonts"
KIT="$W/First Light" python3 -I $K/tools/fl.py editable km_orbit           # the kit's own plan + scene build (spec.py, timing.json placeholder)
KIT="$W/First Light" python3 -I $K/tools/fl.py editable km_atlas
```
(A rebuilt scene has a new hash, so a render after a rebuild starts a new frames folder.)

## Proof stills (`proofs/`, 1280x720, 8 samples, the final settings)

`shot1_orbit_1.02s_year_f030.png`, `shot1_orbit_2.28s_place_f068.png`, `shot1_orbit_5.24s_third_line_f157.png`,
`shot1_orbit_10.47s_end_f314.png`; `shot2_atlas_0.30s_date_f009.png`, `shot2_atlas_5.30s_pin_touches_f159.png`,
`shot2_atlas_5.60s_name_down_f168.png`, `shot2_atlas_6.47s_end_f194.png`; three `motion_test_*.png` sheets (640x360, 4 samples).

## What was fixed against the Sharpsburg proof

- No prop hides the printed name: the pin stands between the printed words "King" and "Mountain"; the thread hangs lower
  (`--thread-sag 0.55`) so it passes under "King"; the date card and the raised lettering are clear of both words.
- Nothing odd under the lens: the reading glass now shows creeks and the words "Pacolet Springs" (it can be moved or removed:
  `--loupe X,Y[,ROT]` / `--loupe off`).
- 16:9 shows more of the desk than the kit's portrait frame: the pin no longer waits in the air inside the frame (it comes in from
  outside), and the raised name is not on screen before its cue.
- Orbit: no city lights; the kit's second slate and its gold route line are removed; the small lines keep natural letter
  proportions (the kit stretches a line to a fixed width).

## Limits

- The kit's studio sets have no licence: private test only (see `SOURCES.md`).
- The pin is fixed in the set; the map is placed under it. See the note in `SOURCES.md` about the printed name versus the battle ridge.
- The printed words "King" / "Mountain" are small at this crop scale (about 9 px tall at 720p); the raised lettering carries the name.

## Plate mode (added 2026-12-23): the desk as a still background with ANY map as the print

One still of the Atlas desk with any image as the map print, the whole sheet in view, plus a file that says where the print is in
the picture (for gluing unit boxes, pins and slips onto the sheet later in HTML). New files only; the hero-shot driver
(`tools/km_shot.py`, `render_hero.sh`) and the `km_orbit` / `km_atlas` projects are not touched.

```
cd /home/user/kits/first-light/work_kingsmountain
bash render_plate.sh PRINT.jpg OUT_PREFIX [--res 1920x1080] [--samples 16] [--view whole|close] [--props on|off|kit|LIST]
     [--fit pad|crop] [--margin 0.03] [--sheet 4:3|print] [--threads N] [--no-render]
```
Files: `render_plate.sh` (wrapper), `tools/km_plate.py` (Blender driver), `tools/km_plate_art.py` (fits the print, draws the check
image, test print + measurement), the kit project `First Light/projects/km_plate` (a copy of `km_atlas` whose print is a blank
placeholder; the real print is swapped in at render time), `plate_work/` (cache of fitted prints, safe to delete), `proofs/plate/`.
Build the scene once (5 s): `KIT="$W/First Light" python3 -I $K/tools/fl.py editable km_plate`.

**What it writes.** `OUT_PREFIX.png` (the still), `OUT_PREFIX.check.jpg` (the still with the outline and corner points drawn on it;
`OUT_PREFIX.check_zoom.jpg` = the eight corners enlarged 8 times) and `OUT_PREFIX.corners.json`:
- `width`, `height`; pixels are x to the right, y down, (0,0) = top-left corner of the picture.
- `print_corners` = the four corners of the PRINTED map area, `paper_corners` = the four corners of the sheet; order top-left,
  top-right, bottom-right, bottom-left as you read the map. They are the real corners on the (slightly curved) sheet, projected
  through the scene camera.
- `print_corners_flat` = the corners of the best FLAT sheet through the print: use these four to glue overlays (a flat 4-corner
  mapping cannot follow the folds; the file gives the remaining error). `print_grid` = a 17x10 lattice of real points for a finer warp.
  `print_edge` / `paper_edge` = the outlines. `print` = how the image was fitted. `view`, `depth_of_field`, `props`, `look`, `render`.

**How the image is fitted (never stretched).** The kit's print slot is 4:3 (5400x4050). `--fit pad` (default): the whole image, as
large as it fits inside a paper margin of 3 % of the sheet width, centred; the rest of the sheet stays blank paper (a 16:9 map
leaves a blank band of about 15 % of the sheet height above and below). `--fit crop`: the image is cut, centred, to the sheet
(a 16:9 map loses 12 % on the left and on the right). `--sheet print` (our addition, not the kit's slot): the sheet itself is
shortened to the shape of the image, nothing blank and nothing cut; the best choice for a 16:9 map in a 16:9 film.

**Views.** `--view whole`: our own camera on the kit camera's side of the desk, 21 degrees off the vertical, 50 mm, the distance
solved so that the whole sheet is in the frame with 6 % of the frame height free (`--tilt --azimuth --bank --lens --frame-margin`).
`--view close`: the kit's own camera, lens and focus at its still frame (source frame 258; `--close-frame`).
`--mix T` (0 = whole ... 1 = close) gives any pose in between, one still per call.

**What is removed, what stays.** Always removed: pin, thread and its eyelet, raised lettering, date card with its book, clip and
numerals, the words on the note card. Kept: the kit's lamps and window flags (shutter shadows), the wood desk, the sheet with its
folds and the paper under it, glow, lens reflections, vignette, the AgX grade. Props: `--props on` (default) lays the reading
glass, the pencils and the stack of notes on the DESK beside the sheet, so none of them covers the print (in the close view they are
out of frame); `off` = bare desk; `kit` = everything where the kit puts it, ON the map (loupe, pencils, pencil3, notes, card);
or a list such as `loupe,pencils` / `loupe@kit,card@kit`.

**Plate defaults that differ from the kit film** (each has a switch back): no room haze (`--haze 1`), no floating dust (`--dust 1`),
no dot screen (`--grain 1`), no colour fringing (`--fringe 1`; it would move the edges), light frozen at source frame 207
(`--light-frame`; fewest shadow bars over the sheet), the window flags cut off 2 units above the desk (`--flag-clear 0` = kit),
depth of field in the whole view stopped down until the sheet corners blur by under 1 px at 1080p (`--dof kit|sharp|off|F`).

**Measured (4 CPU cores, nothing else running, denoiser on, plate defaults).**

| Still | Time |
|---|---|
| whole, 1920x1080, 16 samples | 51.8 s |
| close, 1920x1080, 16 samples | 56.1 s |
| whole, 3840x2160, 16 samples | 210.4 s |
| whole, `--sheet print`, 1920x1080, 16 samples | 54.5 s |
| whole, 1920x1080, 8 samples, no props | 30.9 s (with `--haze 1`: 52.1 s) |
| whole, 960x540, 4 samples (test size) | 5.7 s (with `--haze 1`: 9.1 s) |
| corners only (`--no-render`) | 2 s |

**Corner accuracy** (test print with dots and a dark field, `km_plate_art.py calib` / `measure`, 1920x1080): whole view: exported
lattice points against the rendered dots mean 0.05 px, worst 0.16 px (120 points); exported print outline against the rendered edge
mean 0.17 px, worst 0.46 px (84 points). Close view: dots mean 0.14 px, worst 0.31 px (31 in frame); edge 0.6-0.7 px (3 points in
frame). Flat 4-corner gluing against the curved sheet: whole view mean 0.45 px, worst 3.5 px (at the curled top-right corner);
close view mean 1.3 px, worst 8.9 px. For less: `--relief 0.3` (flatter sheet), `--relief 0` (flat, exact) or the `print_grid`.

**Limits.**
- The set is lit from the left: the left of the map is bright and warm, the right third darker and cooler; the desk is nearly
  black on the right and in the corners. The blank paper round a padded 16:9 map is the brightest thing in the picture.
- The kit's window flags run through the desk top left of the sheet (out of the kit's frame, inside ours): uncut they leave hard
  black wedges on the desk and on the top-left corner of the print. `--flag-clear 2` (default) removes them and leaves two or three
  soft bars; `--flag-clear 4` leaves almost none.
- The kit's room air is a box that stops below our whole-view camera: with `--haze 1` the light beams end in blunt stubs on the
  desk at the left, and the map gets a milky veil. Hence no haze by default.
- Close view: the kit's shallow focus softens the far (top) edge of the frame and the near corners (`--dof sharp` for a sharp
  plate); the frame is turned about 5 degrees against the sheet and a corner of blank paper shows at the top right.
- `--sheet print` leaves little desk at the sides: pencils, notes and reading glass are cut by the frame edge
  (`--frame-margin 0.10` or a shorter props list).
- For a camera move give `--dof sharp` (or one f-stop) on every frame: `auto` switches to the kit focus only at `--mix 1`.
- Print resolution: the slot is 5400 px wide = about 2 print pixels per screen pixel in the whole view at 3840x2160.
- Private test only, like the hero shots (the kit's sets have no licence).

**Cannot be changed by options.** The sheet's size on the desk (15 x 11.25 units; `--sheet print` only shortens it), its fold lines
and curl pattern (only their strength, `--relief`), the desk top and its wood, the position and colour of the lamps and of the
window (only the moment, `--light-frame`, and the flag cut), the shapes of the props. The pin, the thread and the cards are fixed
kit geometry: plate mode removes them; overlays replace them later.

**A real camera move from whole to close.** Possible: `--mix T` renders any pose on the straight path between the two views
(position straight, rotation the short way, lens 50 -> 44 mm), and `--no-render` gives the corners of every frame in 2 s each.
Cost at 1920x1080, 16 samples: 52-56 s per frame here, so 3 s at 30 fps (90 frames) is about 80 min and 5 s (150 frames) about
2.2 h (one still per call; not rendered, estimated from the stills; motion blur would add a little). Because the sheet is nearly
flat, the same move can be made from ONE large whole-view plate with the per-frame corners (a 4-corner warp): identical on the
sheet up to its 0.13-unit curl, no parallax on the props, and the close end enlarges a 3840x2160 plate about 1.15 times.

**Proofs** (`proofs/plate/`, print = our painted map `marion/assets/blackmingo_m.jpg`, 5760x3240, `--fit pad`):
`blackmingo_whole_1920x1080_s16`, `blackmingo_close_1920x1080_s16`, `blackmingo_whole_3840x2160_s16`,
`extra_blackmingo_whole_sheet-print_1920x1080_s16` (each `.png`, `.check.jpg`, `.check_zoom.jpg`, `.corners.json`, `.log`);
`calibration_whole_1920x1080_s8`, `calibration_close_1920x1080_s8` (test print, with `.measure.txt`).
