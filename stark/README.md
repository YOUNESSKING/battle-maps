# John Stark's Top 3 Legendary Tactical Moves

Made by `tools/new_film.sh`. Order of work, commands, gates: `PIPELINE.md` at the repo root. Brief: `BRIEF.md`. Decisions: `OWNER_DECISIONS.md`.

## Set by hand before the first render (the cloned tools carry no film content)
| File | What |
|---|---|
| `script.md` | the script, format in its header |
| `tools/tts_names.py` | names the voice says wrong |
| `maps.json`, `kit/data/places.py`, `kit/river_lines.py`, `research/GEO.json`, `desk/places_<sheet>.json` | the maps: `tools/film_maps/README.md` |
| `dive/films/stark_clean.json` | the clean cloud dive: the wide and the close map, the target |
| `desk/scenes.txt` | one line per desk scene: name, sheet, first and last paragraph |
| `desk/build_desk.py` `KEYBOX` | the printed key plate's box on each sheet; without it the check that the frame never cuts the key is off |
| `first_light/tools/render_move.py` `SHOTS`, `tools/v9_rise_km.py` | which desk scene the 3D rise lands on and which one the last pull-back leaves |
| `skeletons/` | the first film's own scenes and the shape of its edit: start every scene from the one that does the same job (`skeletons/README.md`); delete the folder before delivery |
| `build/v9_spec.json` | THE OPENING, one config: `"kit"` (the title words, where the globe looks, the desk shot's raised name, date card, print sheet and pin place), `"opening_plan"` (the phrases as they are spoken: `opening_kit.py plan` works out every time and frame number from the word times), then labels, joins, flags. No tool holds a word, a date or a frame number of the film |
| `build/edit.json`, `build/furniture.json` | the edit, the key rows, the slips |
| `pipeline.json` | findings a person has looked at and accepted, each with its reason |

`_km` in a tool's name is the pipeline's name, not this film's. `assets/media/sfx/*.wav` are not in git here: after a fresh clone `cp -n goosegreen/assets/media/sfx/*.wav stark/assets/media/sfx/` and the same for `candidates/`.
