# Battle scene agent brief: Antietam: what happened to the 23,000 who fell

The locked battle look (STYLE_LOCK 2g, lock v2; `research/look_lock_stylew/LOCK.md`) with the 2h boxes. **The smoke is not touched. Never edit a lock file or `marion/`.** Examples to read, never to copy: `kingsmountain/scenes-src/`. No commits.
- Build: `python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow` (must print LOOK LOCK OK and pass the lint), then `python3 tools/apply_units_km.py SCENE` -> `scenes_v5/SCENE`.
- Every shot on a visible unit, spread along the front, red volleys in the voice's pauses; cannon only where history has them. No idle units in an action shot. No bare map. A defeat is a short move and the units leave fast.
- `build/furniture.json`: date, time, key and hide windows per scene, in scene seconds. No old-size boxes.
- Stills first (`python3 tools/snap_km.py`), then one render at a time through `../tools/doc_kit/render_queue.sh` with hyperframes 0.10.4 first on PATH, inside `flock /tmp/render.lock`.
Report: per scene map, length, LOOK LOCK, lint, dark frames and flash sync, proof path, what is not solved.
