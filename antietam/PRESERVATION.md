# Preservation of the Antietam film (#31), the rework

What the film needs and this repository does not hold, and how each item is made again. Paths are relative to `antietam/`.
"Backup" = the project's private shared folder (`antietam/rework/work/`); licensed sounds and kit files are never in this public repository.
**Draft of 27 Dec 2026: the checksums are written by `python3 tools/preserve_list.py` to `research/preserved_files.md5`; run it again on the delivered film.**

| Item | Backup | Made again with |
|---|---|---|
| Five battle maps + `home`, `valley` (`assets/<map>*`, `kit/data`, `build/relief_src`) | no | `../tools/film_maps/README.md`: `make_maps.py`, then `../tools/check_map_lock.py antietam` = `MAP LOCK OK`. River files are in git; the bake is byte for byte |
| Dives (`build/dive_clean.mp4`, `build/dive/{lane,bridge,hill}`, frames 176 to 222) | no | in `dive/`: `python3 tools/make_assets.py films/antietam_<name>.json`, then `PR=1.5 VW=1280 VH=720 N0=176 N1=223 node tools/frames18.mjs . ../build/dive/<name>`; the first dive: `films/antietam_clean.json`, `N0=0 N1=291`, then `python3 tools/dive_open_km.py --clean` |
| Voice (`audio/voice_A.wav`, `voice_doc.parts/`) | `voice_doc_parts.tar`, `narration_v1.3.mp3` | keep the backup: `../tts/narrate_doc.py` gives the same rules, not the same reading. `audio/word_times.json` is in git; paragraph b-2 was heard again phrase by phrase, so never run `word_times.py make` over it. Check: `python3 ../tools/check_word_times.py antietam` |
| Battle renders (`renders_v5/s1 s2a s2 s3 s4 s5a s5.mp4`) | `battle/` | `bash ../tools/doc_kit/render_queue.sh renders_v5 scenes_v5/<scene> ...` with hyperframes 0.10.4 first in PATH |
| Desk renders (`desk/renders_p`, 20 scenes) | `desk/` | `WORKERS=3 PLATES=1 bash tools/desk_rq_km.sh <scene> ...` |
| 3D desk plates (20) | `plates/` | the plate list `desk/plates_plan.json`; `render_plate.sh` in the kit work folder |
| Archive pictures (21) | `archive/` holds only the Burnside bridge | `python3 ../tools/doc_kit/loc_fetch.py item <id> --out DIR`; ids and rights in `assets/media/archive/SOURCES.md`. The site often answers 503 for hours: try again later. Lincoln at Antietam and Sharpsburg came from the site's image server. The three page scans cut into whole phrases (`*_lines.jpg`): backup in `archive/`, made with `tools/rebreak_lines.py` |
| Page readings over the battles (`build/ovl`) | no | `python3 tools/overlay_km.py ovl_h2`, `ovl_h8` |
| Rise, pull-back, desk shot, title | no | `../tools/first_light/kingsmountain/tools/render_move.py rise` / `pullback`; `../tools/first_light/opening_v9/opening_kit.py render build/v9_spec.json atlas` / `orbit`; then `tools/v9_rise_km.py`, `opening_kit.py uv/finish/assemble`. Never `opening_kit.py work`: it bakes the print again |
| Music and effects (`sound/free`) | licence list only | `python3 tools/free_sounds_km.py` downloads everything again from its free source and cuts it; sources and licences in `sound/FREE_SOURCES.md`. Music CC BY 4.0 (Kevin MacLeod; the credit in the description is required), effects CC0. No Epidemic Sound is left. The opening's own effects: `../tools/first_light/opening_v9/opening_v9.py sfx build/v9_spec.json`, then `DUCK_DB=10.2 LOW_HZ=170 python3 tools/v9_stemduck_km.py` |
| Finished opening and kit shots, battle renders, voice parts, the three dives | no (kit renders never go into the public repository) | copies in the project folder `rework/work/` (`kit_shots/opening.mp4`, `shot1_orbit.mp4`, `shot2_atlas_2j.mp4`, `battle/`, `voice_doc_parts.tar`, `dives.tar`) |
| The dive wind (`build/air_curves.json`) | in git | `python3 tools/air_curves_km.py VIDEO`, always after the picture and before the mix (`tools/finalize_km2.sh` does it) |
| The edit | in git | `python3 tools/make_edit.py` from the word times |

## Tools
hyperframes 0.10.4 (battles, `/root/hf0104`) and the global one (desk), Chrome headless 159.0.8154.112, Blender 4.4.1, First Light kit by `../tools/first_light/get_kit.sh`, voice by `../tts/setup_clone.sh`.

## Not saved
The First Light kit and its work folder (licence), map bakes (made again byte for byte), working cuts.
