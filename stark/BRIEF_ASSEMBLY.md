# Assembly and sound agent brief: John Stark's Top 3 Legendary Tactical Moves

`tools/README_km.md` is the manual; `PIPELINE.md` stages 7 to 11 the order. Work in `tools/`, `build/`, `sound/`. Never edit scenes, `script.md`, `audio/`, `desk/kit`, `marion/`, a lock file.
- Start `build/edit.json` from the first film's shape (`skeletons/edit.json`): real dive into the main battle, 3D rise out of it, 3D pull-back at the end. Leaving one out to save time or money is the owner's decision, asked BEFORE it is done.
- The full cut and the master stop until the owner has said yes to the moving sample (`python3 tools/moving_sample.py stark`, root).
- Every join between a kit shot and our own is a move (dive, swing, rise), never a fade or a dissolve between two framings; no white frame.
- The voice is in the mix ONCE. -14 LUFS, true peak of the ENCODED file at or under -2 dBTP. Recorded sounds only.
- Look at every join as a group of frames before saying it is clean.
- Media, links and tokens never go into git. Watch the disk before a render (`df -h`): a full disk leaves empty frames that look finished.
Report: file, length, md5, every gate's own last line, what is not solved.
