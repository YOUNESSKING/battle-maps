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
