# The opening as a pipeline, proven on a dummy film (2026-12-25)

The owner (24 Dec): "And make sure nothing is lost and the whole process like the globe, the dive, everything. And make sure it is safe. I want [it] to be a pipeline."
The first proof (`NOTES.md`) could not make the opening or the clean cloud dive from the document. This one did, on a new dummy
(`zz_opening_proof`: the Cowpens, 17 January 1781, two paragraphs, 30 s of voice), with `PIPELINE.md` stages 5 and 8 as they are now written.
The dummy folder is not in git; kept here: `opening_proof_sheet.jpg` (18 frames of the assembled dummy film), `dive_pair_proof.jpg`, the dummy's
config `dummy_v9_spec.json`, the two gate outputs, `gate_clean_fail.md`.

## What was built
| | What | Where |
|---|---|---|
| A | ONE config per film drives the opening: the title words, where the globe looks, the desk shot's raised name, date card, print sheet and pin place, every frame number, the effects cue times | `FILM/build/v9_spec.json` blocks `"kit"` and `"opening_plan"`; tool `tools/first_light/opening_v9/opening_kit.py` (plan, work, render, uv, finish, assemble, numbers, args) |
| B | the cloud dive's wide and close map from the map chain itself, the close one exactly 8x inside the wide one, checked | `tools/film_maps/make_maps.py` (`"dive"` in `maps.json`), prints `DIVE PAIR OK` |
| C | the recordings: a list per film and a check that names every missing file with the step that gets it | `FILM/sound/recordings.json`, `tools/check_recordings.py`, a gate in `tools/pipeline_check.py` |
| D | the V9 gate fails with a plain line on an unfilled skeleton (M2) and on a film shorter than its manifest (M3) | `tools/check_v9_lock.py`; `gate_clean_fail.md` |

## Kings Mountain still gives its own opening
Nothing of the delivered film was rendered again (its clips are not on the build machine). Shown from its own config and word times:
- `opening_kit.py numbers kingsmountain/build/v9_spec.json`: 165, 216:310, 10:195, 558: the numbers its hand-written `assemble_v9_km.sh` had.
- `opening_kit.py args`: `orbit --dur 7.0 --land 1.02 --land-place 2.28 --land-third 5.24 --res 1920x1080` and `atlas ... --name-color 0.93,0.87,0.70 --hide "Typeset,Wax underline,Draughtsman pencil" --loupe 2.3,-1.3`: the settings of its `v9/orbit.sh` and `v9/atlas.sh`.
- `opening_kit.py plan` on its word times gives back every number of its `dive1`, `move` and `dive2` blocks, its desk shot's start and end and the times of its eight effects cues after the title; the title times follow the phrase that is named ("In seventeen eighty" = 1.02 s).
- its manifest, written again after the opening block's change (`"rise"` may be null): byte for byte the same.
- the gate, old against new, on nine Kings Mountain runs (plan, finished test film, a film that breaks the lock, missing clips): identical output and exit code.
- the helper scripts that took a film's word (`km_atlas_art.py` date, `make_atlas_print.py` sheet and place, `v9_cloudsrc_km.py` frames) keep Kings Mountain's values as their defaults.

## The dummy, as it ran (4-core machine, nothing rented, about 2 h 40 min elapsed with three workers; renders at proof size)
| Step | Command | Time | Result |
|---|---|---|---|
| folder | `bash tools/new_film.sh zz_opening_proof ...` | 1 s | 269 files |
| voice | stage 3 as written | Kokoro seconds, word times 17 s, voice A a few minutes | 66 words, 65 heard |
| maps | `make_maps.py zz_opening_proof field / wide / close / home` | about 6 min each | `DIVE PAIR OK: close is exactly 8x inside wide`, `MAP LOCK OK (zz_opening_proof): 4 maps, 1 desk sheets, ... all from the chain` |
| plan | `opening_kit.py plan` | 1 s | title 1.18 / 2.66 / 4.72 s, drop at frame 149, home view 200..407, desk shot 423..607, pin on "Cowpens" 19.09 s, dive 2 at 608, 656 frames |
| kit folder | `opening_kit.py work` | 21 to 43 s | globe over the Cowpens, words, date card, print, scenes built |
| title | `opening_kit.py render ... orbit --proof 640x360` | 50 min (beside map bakes) | 194 frames: 1781 / SOUTH CAROLINA / THE AMERICAN SOUTH |
| desk shot | `opening_kit.py render ... atlas --proof 640x360`, `uv`, `finish --proof` | 24 min | 195 frames: 17 JANUARY 1781, the pin, THE COWPENS |
| plates, home view | stage 5 item 1, stage 6 | two plates 482 s + 429 s; scene render 2 min 49 s | `desk/renders_p/v9_home_0-14.mp4` |
| battle scene | stage 7 | 5 to 7 min a render | `LOOK LOCK OK`, 2h boxes, engine smoke |
| recordings | `check_recordings.py` | seconds | seven of the eight opening recordings copied from the test film's local folder, the eighth fetched from the Epidemic Sound connector by its id: `RECORDINGS OK (22 files)` |
| clean dive | stage 8, at 640x360 | 5.5 min | 291 frames |
| opening | `opening_kit.py assemble` | 3 min 21 s | `opening.mp4` (656 frames); gate: A11 only (no voice stem yet) |
| first cut | `finalize_km2.sh` at 720p | 1 min 5 s | `V9 opening: effects stem in, voice stem written`, -14.1 LUFS |

## The gate on the dummy, verbatim
Plan (`check_v9_lock.py v9_lock_manifest.json --plan`), last line: `V9 LOCK OK`. Full text: `dummy_v9_gate_plan.txt`.
Film (`check_v9_lock.py build/ZzOpeningProof_cut1_A_720p.mp4`), full text in `dummy_v9_gate_film.txt`:
```
V9 LOCK CHECK  film: build/ZzOpeningProof_cut1_A_720p.mp4  manifest: /home/user/battle-maps/zz_opening_proof/build/../v9_lock_manifest.json
  ok    sound: 8 cues in the first 20 s (bed x1, hit x3, rise x1, wind x1, landing x1); stem has energy at every cue; all found in the film's audio
  ok    joins: dive 4.97 s, move 13.60 s, dive 20.27 s; no near-white frame in the opening or in any join
  ok    on the word: 4 opening cues, each inside its spoken words
  ok    desk shot: 0 printed names, none cut by the frame edge on its first or last frame
  ok    effects stay at least 6 dB under the voice on every word of the opening (speech band)
  ok    flags: 2 drawn flag files, each an allowed picture for its side in 1781
  ok    no one-frame pop in or just after any join
  ok    no one-frame light step outside the 0 listed cut(s)
  ok    colour: the film is tagged bt709
  ok    voice: not doubled or hollowed out anywhere (against the voice stem, 180-900 Hz and 400-700 Hz)
  ok    bed: no gap of 0.3 s or more under -45 dBFS anywhere in the film
  ok    loudness -14.1 LUFS
V9 LOCK OK
```
On the way there the film gate failed twice, rightly: M3 (the skeleton still named Kings Mountain's rise at 77 s: `"rise"` is now null in a new film) and
A10 (the camera swing's whoosh was buried under spoken words: its level raised in the dummy's config).

## Still handwork, or not proven
- **Proof size.** The title and the desk shot were rendered at 640x360 and enlarged; a film renders them at 1920x1080 (hours here, minutes on a rented GPU: the owner's word each time). The desk shot's 2j grade (`finish` without `--proof`) was not run on the dummy.
- **The 3D rise and the last pull-back** (`render_move.py` `SHOTS`, `tools/v9_rise_km.py`): still set by hand, not part of this proof.
- **The pin's place on the sheet**: the dummy's Cowpens lay too near the sheet's left edge, so the left of the print is bare paper (the tool warns and says how far in the place must lie). A film must bake its home sheet with that in mind.
- **The home view scene** (`v9_home`), the battle scene, the edit and the flags are written by hand as before; a battle map needs a slot and a new film has no flag pictures (now said in stages 4 and 7).
- **The dive's `gradeMatch` and `landKey`** in `dive/films/FILM_clean.json` are still Kings Mountain's measured values; no tool makes them.
- **Levels on a new script**: the effects keep the lock's levels; where a cue falls on speech the gate says so and the level is changed in the config by hand.
- **Recordings**: fetching still needs a session with the Epidemic Sound connector; the check only says what is missing and how to get it. The music's file names for Kings Mountain were never written down (patterns only).
- **Kings Mountain's own dive pair** was not made by the chain (pictures baked by the test film); only new films use the `dive` key.
- The home sheet has no roads, the dummy's facts and layout are not checked, no portrait banners: it is a dummy.
- Facts, the ear, critics, packaging: handwork, as the document says.
