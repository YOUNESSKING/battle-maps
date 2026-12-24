# Kings Mountain (#30)

"Kings Mountain: what happened to both armies after" — an In The Margins-format film (cold open + 8 named chapters, about 23 min).
Brief: `research/START_BATTLE_30_KINGS_MOUNTAIN.md`. Every decision taken on the owner's behalf: `OWNER_DECISIONS.md`.

## What is where

| Path | What |
|---|---|
| `script.md` | The script (v1.1). `[DESK: ...]` paragraphs are desk scenes, `[MAP: ...]` paragraphs are Style W battle scenes |
| `research/` | FACT_NOTES (two parts), the fact check, GEO.json, road traces |
| `audio/timing.json`, `word_times.json` | Paragraph and word times (the voice files are not in git) |
| `desk/` | The desk kit (home map on the desk, STYLE_LOCK 2i/2j): `README.md`, `SHEETS.md`, `scenes-src/`, `plate_tools/` |
| `scenes-src/`, `units.json`, `build/furniture.json` | Battle scenes (STYLE_LOCK 2g look lock r22, 2h unit boxes) |
| `tools/` | Narration, render queues, assembly (`assemble_km.py`, `edit_km.py`), mixes, gates |
| `build/sheets/` | Still proof sheets |
| `critics/` | Critic brief and reports |
| `youtube/` | Titles, thumbnails, description, tags, chapters, publishing guide |
| `assets/media/archive/SOURCES.md`, `sound/SOURCES.md` | Where every archive picture and sound comes from |

## Build order

0. Maps (not in git): `bash kingsmountain/tools/clone_pipeline.sh`, then `python3 tools/film_maps/make_maps.py kingsmountain` from the repo root (about 25 min); `python3 tools/check_map_lock.py kingsmountain` must print `MAP LOCK OK` (STYLE_LOCK 2k).
1. `tools/narrate.py` (Kokoro), then voice A with `tts/convert_voice.py`; word times with `tools/doc_kit/word_times.py`.
2. Battle scenes: `kit/build_scene.py --borrow`, `tools/apply_units_km.py`, `check_look_lock.py`, render with the pinned hyperframes 0.10.4.
3. Desk scenes: `PLATES=1 bash tools/desk_rq_km.sh <scene>` (plates from the 3D desk; see `desk/README.md`). Drawn desk = fallback.
4. `python3 ../tools/check_v9_lock.py kingsmountain` must print `V9 LOCK OK`.
5. `tools/edit_km.py` + `tools/assemble_km.py`, `tools/mix_a_km.py`, `tools/finalize_km2.sh`, `tools/gates_km.py`.

## Not in this repo

Videos, voice and music files, the licensed 3D kit and its renders, map bakes, upload state. The repo is public: code, notes and
still sheets only.
