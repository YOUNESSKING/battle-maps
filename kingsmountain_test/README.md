# Kings Mountain TEST: four 2-minute versions of one opening (2026-12-23)

Brief `research/START_TEST_KINGS_MOUNTAIN.md`. A test for the owner to compare looks; nothing is published. Read `NOTES.md` (what each
version is, cost, licences, ranking), `OWNER_DECISIONS.md`, `FACT_NOTES.md`, `SPEC.md` (land on the word), `critics/`.

- `script.md`: the one script (312 words). `audio/`: paragraph times, word times, cue phrase times (the wavs are not in git).
- **V1 OURS** (locked r22 look): `scenes-src/s1..s7.js`, `dive/films/kingsmountain_test.json`, `tools/run_v1_km.sh` (queue, dive chain, finalize, gates).
- **V2 DOCUMENTARY MIX:** `tools/assemble_v2.py` (+ `tools/make_cards_km.py`), sources `assets/media/archive/SOURCES.md`.
- **V3 FREE STYLE** (the desk atlas): `v3/src/index.tpl.html` + `v3/build_v3.py` + `v3/dump_land.cjs`, sound `tools/mix_free_km.py`.
- **V4 KIT** (private): `tools/splice_v4_km.sh` (V3 + the parent session's two Blender shots).
- The folder is a working copy of `littlebighorn/`'s pipeline; only our own files are committed: `tools/clone_pipeline.sh` rebuilds it.
- Rendered with hyperframes 0.10.4 (V1, V2) and 0.10.63 (V3), Chrome for Testing 159.0.8154.112, locally.
