# Preservation of the John Stark film (#32)

What the film needs and this repository does not hold, and how each item is made again. Paths are relative to `stark/`.
"Backup" = the project's private shared folder (`stark/work/`). Checksums: `python3 tools/preserve_list.py` writes `research/preserved_files.md5`; run it on the delivered film.

| Item | Backup | Made again with |
|---|---|---|
| Nine maps (`home`, `hudson`, `bayside`, `closeb`, `closew`, `closes`, `charlestown`, `walloomsac`, `saratoga`) and three desk sheets | no | `python3 research/make_geo.py` (from the repo root), `../tools/film_maps/README.md`: `make_maps.py stark`, then `../tools/check_map_lock.py stark` = `MAP LOCK OK`. River files are in git; `kit/data/rivers_closeb.json` is cut by `make_geo.py` where the water of 1775 begins |
| Dives (`build/dive/{clean,s,b}`, frames 176 to 222; `clean` 0 to 291 for the opening's cloud) | `dives.tar` | in `dive/`: `python3 tools/make_assets.py films/stark_<name>.json`, then `VW=1280 VH=720 PR=1.5 N0=176 N1=223 node tools/frames18.mjs . ../build/dive/<name>`, one at a time (shared assets). Needs `/root/.cache/hyperframes/chrome/chrome-headless-shell/v` linked to a headless shell |
| Voice (`audio/voice.wav`, `voice_doc.parts/`) | `voice_doc_parts.tar`, `narration.mp3` | keep the backup: the tool gives the same rules, not the same reading. Direction in `audio/voice_lines.txt` |
| Battle renders (`renders_v5`, 14) | `battle/` | `bash scenes-src/build.sh NAME`, `bash ../tools/doc_kit/render_queue.sh renders_v5 scenes_v5/<scene>` with hyperframes 0.10.4 first in PATH |
| Desk renders (`desk/renders_p`, 12 files) | `desk/` | `python3 desk/scenes-src/make.py NAME`, `PLATES=1 bash tools/desk_rq_km.sh NAME` |
| 18 desk plates | `plates/` | `python3 desk/plate_tools/render_plates.py` (list in `desk/plates.json`) |
| Title, desk shot, rise, pull-back | `kit_shots/` | `../tools/first_light/opening_v9/opening_kit.py work/render/uv/finish build/v9_spec.json`; `first_light/tools/render_move.py`; `tools/v9_rise_km.py` |
| Music and effects (`sound/es`, Epidemic Sound, licensed) | no | list and ids in `sound/recordings.json`, check with `python3 tools/check_recordings.py stark`; the same eight tracks as Kings Mountain |
| Portraits and page strips | in git | sources in `assets/media/archive/SOURCES.md` |

## What a later reader should know
- `ALIVE()` in the battle scenes lets waiting boxes take small steps toward the enemy and back. It raises the count of unit moves in `check_first_film.py`; it is movement on the screen, not marching, and the critics were told so.
- The upper Charles and Mystic of 1775 in `WATER_1775.json` have widths of our own estimate; the west bank road north of 43.160 is sourced as a road (Drake), its exact course is ours.

- Desk scenes render with hyperframes 0.10.65, battle scenes with 0.10.4 (one machine lock, so they take turns). Generals without a true portrait use `desk/assets/noface_head.png`. The rise and pull-back are set in `desk/moves.json`; `node tools/plate_view.cjs d6 3.6` and `d9 end` print the views they must join, so print them again if those cameras change. Sound spellings for the voice: `audio/voice_say.json`.
- Unit boxes keep a gap: `node tools/box_overlap_km.mjs scenes_v5/NAME` lists boxes and banners that lie on each other, `node tools/spread_boxes_km.mjs NAME` writes the shifts to `scenes-src/spread.json`, and `bash scenes-src/build.sh NAME` puts them in. Run the list again after any change to a scene's boxes or camera, before rendering. Seven overlaps of about a second are left on purpose.
- The first film's sound, dive timing and desk pages are kept as they were: free replacements and a changed dive were tried in cuts 1 to 4 and youness rejected them on 31 Dec.

## Not saved
The First Light kit and its work folder (licence), map bakes, working cuts.
