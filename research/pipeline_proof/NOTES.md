# PIPELINE.md tried from the text alone (2026-12-25)

A dummy film (`zz_pipeline_proof`, the Cowpens, 17 January 1781, three sentences, 24.6 s of voice) was started with `tools/new_film.sh` and taken through every stage on a small sample, reading only `PIPELINE.md` and the files it names. About 45 minutes on the 4-core machine, nothing rented, nothing bought. The dummy folder is deleted; this note and `proof_sheet.jpg` (our own pictures only: two maps, a battle still, a frame of the assembly) are what is kept. The 3D desk still was rendered and looked at, and is not here: it is a kit render.

## Stage by stage
| Stage | Verdict | What happened |
|---|---|---|
| 0 start the folder | clean | 269 files, 1 s |
| 4 maps: battle map, lock check | after working something out | the first map was BLACK with `MAP LOCK OK` (no creek named); with creeks: field 4 to 6 min, zoom 11 map + sheet 5 min, `--deep` OK |
| 2, 3 script, Kokoro, word times, voice A | after working something out | `cd ../tts && ...` left the shell in `tts/`; the report gate needed its file. Kokoro 11 s, word times 18 s (43 of 43 words heard), voice A 4 min |
| 7 battle scene still | clean (after the map) | build, 2h boxes, three stills in 14 s, engine smoke on the still at 6.5 s; render of 15 s in 6.5 min beside a map bake |
| 6 desk scene | after working something out | the clone still asked for Kings Mountain's three book pages and knew `DESK:` keys only for scenes not called `d0` |
| 5 desk plate on the real 3D desk | after working something out | the work folder could not be made from the text (see below); then two 3840x2160 plates in 296 s and 189 s, the scene built on them, stills, word check, render 38 s |
| 8 opening plan gate | could not pass | got to one failure left (A11, the voice stem), which needs `build/v9/opening.mp4`, which needs the kit's title and desk-shot renders (hours, or a pod) |
| 9 assembly with sound | after working something out | the date slip's page found no fonts; then 40 s cut at 720p with its gates in 2 min, 1080p master in 2 min, and 10 s (9 to 19 s) in 19 s |
| `pipeline_check.py` | clean | 28 s; 7 gates ok, 3 broken and rightly so: plan (A11), V9 film (no opening), packaging (TODO) |

## What was wrong or missing, and the fix
1. **A map with no water is black, and the map lock passes it.** `hu4: []` was described as "a dry map". The locked painter (`kit/water.py`) divides by the distance to water. Fix: `make_maps.py` stops on a black map; README and PIPELINE say every map needs a creek. The painter and the lock check are not touched (owner's files). Tried again: a dry zoom 11 map now stops with the instruction.
2. **Stage 3 commands**: `cd ../tts && ...` now runs in brackets; the gate line carries its file name.
3. **`DESK:` keys**: `word_times.py` names a `[DESK: k-1 ...]` paragraph `DESK: k-1`. Kings Mountain's scenes each worked round it, and the build script added the prefix except for a scene called `d0`. Fix in the clone (`new_film.sh`): `build_desk.py` and the desk kit's `D.P` take the bare key; the `d0` rule is gone. PIPELINE stage 2 says which tool wants which form.
4. **Kings Mountain content left in the clone**: `build_desk.py` `ALIAS` and the desk kit's default desk papers (three Draper pages) stopped every build. Fix: both empty in a new film.
5. **The slips' fonts** were looked for in a built `demo` scene. Fix: `kit/fonts` as well.
6. **The kit work folder**: "Copy `FILM/first_light/` into `$W`" was not enough. Missing: the kit copy (and on this machine the kit is `$KIT/kit`, not `$KIT/kit/First Light`), the projects inside it, `render_plate_aim.sh`, the plate project's blank print and two blank cards (no script made them), the scene build. `new_film.sh` wrote `"place": "TODO"` into the plate project and the kit refuses that word. Fix: the exact block in PIPELINE stage 5; `new_film.sh` keeps `PLATE`. Run again from the fixed text in a fresh clone: scene built, corners file written.
7. **Order**: the plates plan reads BUILT desk scenes, so stage 6's build comes before stage 5's plates; the plan gate needs the first cut's voice stem, so stage 8 ends after stage 9. Both now said at the top and in the stages.
8. Smaller: `build_scene.py` prints nothing about the look lock when it passes; MAP is the name in `maps.json`; `box_overlap.cjs` usage; the desk-shot preparation (cards, print, `--dump-uv`) written out; the least desk sheet config; mix A's stand-in music.

## Still not possible from the text alone
- **The opening** (title from space, kit desk shot, the two dives, the plan gate to `V9 LOCK OK`): needs the two moving kit renders. Not run. `assemble_v9_km.sh` holds Kings Mountain's frame numbers.
- **The clean cloud dive** (stage 8, first command): needs a wide map and a close map exactly 8x inside it, copied by hand into `marion/assets`. Not run.
- **The recordings in `sound/es/`**: named in the spec, fetched by no script. For the effects stem the eight files were copied from Kings Mountain's local folder.
- **Two gate crashes instead of failures**, left as they are (the V9 gate is the lock's own tool): `check_v9_lock.py --plan` on an unfilled skeleton (IndexError), and on a film shorter than a join in its manifest (ValueError).
- `first_light/projects/km_atlas/spec.py` keeps Kings Mountain's `CAROLINA` / `BORDER` lines after `new_film.sh`; `tools/km_atlas_art.py` keeps `7 OCTOBER`. The film's README lists both files as set by hand.
- Roads, towns, sources, facts, the ear, the critics, packaging: handwork, as the document says.

## Run or only read
Run: everything in the table. Voice A was converted once (not repeated in the second clone). Only read: RunPod, delivery, critics, packaging, the moving-shot queue (`v9/chain.sh`), `v9_rise_km.py`, the voice patch tools.
