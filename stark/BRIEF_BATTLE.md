# Battle scene agent brief: John Stark's Top 3 Legendary Tactical Moves

The locked battle look (STYLE_LOCK 2g, lock v2; `research/look_lock_stylew/LOCK.md`) with the 2h boxes. **The smoke is not touched. Never edit a lock file or `marion/`.** Start each scene from the first film's scene that does the same job, then change all its content: `skeletons/README.md`. No commits.
**Must have, as in the first film (`research/first_film/MUST_HAVE.md`; picture beside it: `3_battle.jpg`):**
- **At least one commander in EVERY battle scene, also when the camera is close**: his banner (`BANNER`) planted beside his own box, on screen for most of the scene; two or more where two sides or wings are named. No likeness = a name banner without a face.
- Many short scenes (the first film has 12, about 20 seconds each), never one long one. About 100 unit moves a minute of battle.
- The main battle is entered by the real dive clip (`"kind": "dive"` in `build/edit.json`) and left by the 3D rise. A cloud pass alone is not a dive.
**How:**
- Build: `python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow` (must print LOOK LOCK OK and pass the lint), then `python3 tools/apply_units_km.py SCENE` -> `scenes_v5/SCENE`.
- Every shot on a visible unit, spread along the front, red volleys in the voice's pauses; cannon only where history has them. No idle units in an action shot. No bare map. A defeat is a short move and the units leave fast.
- `build/furniture.json`: date, time, key and hide windows per scene, in scene seconds. No old-size boxes.
- Stills first (`python3 tools/snap_km.py`), then one render at a time through `../tools/doc_kit/render_queue.sh` with hyperframes 0.10.4 first on PATH, inside `flock /tmp/render.lock`.
Report: per scene map, length, LOOK LOCK, lint, dark frames and flash sync, proof path, what is not solved. Then `python3 tools/check_first_film.py stark` (root), its lines for your scenes.
