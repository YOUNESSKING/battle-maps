# Longstreet #22: "James Longstreet's Top 3 Legendary Tactical Moves"

Finished 2026-12-02 (brief: `research/START_BATTLE_22_LONGSTREET.md`). Style W borrow look lock v2 (r22), voice A, 11:08 (10:52 narration +
16 s clean end-screen tail), 1080p30, -14.1 LUFS. **v2 SHARP (2026-12-02, owner: "the maps are low quality"): the 3D tilt is off in every scene.** Master + 720p + PDF + thumbnails A/B:
https://gofile.io/d/RftUOY2d (1080p md5 6cef16a9208f11fc51686bb7e477025f). v1 (tilt on, soft): https://gofile.io/d/DSzW0wfo.

## Moves
1. THE WAIT: Second Manassas, 29-30 Aug 1862. 2. THE GAP: Chickamauga, 20 Sep 1863. 3. THE HIDDEN ROAD: the Wilderness, 6 May 1864.
Bridge: Fredericksburg (map) + Gettysburg (one archive beat). Facts: `research/FACT_NOTES.md`; decisions: `OWNER_DECISIONS.md`.

## Critics (full film)
| Round | Critic A (look vs r22 / realism) | Critic B (story+sync / sound+readability) |
|---|---|---|
| 1 | 7.5 / 7.0 NO | 6.5 / 7.0 NO |
| 2 | 8.3 / 8.4 YES | 8.5 / 8.5 YES |
| 3 | 8.3 / 8.6 YES | (round 2 stands) |
Drift sheet vs r22: `build/drift_full_r2.jpg` (24 golden ids). Reports: `critics/full_r*_critic*.md`.

## Gate (final film)
`check_look_lock.py`: LOOK LOCK OK + lint; `--mp4 --film --shots`: 431/432 shot frames with their flash on the frame (one marginal miss at
m3d frame 17598: 4 new px vs a 5 px threshold, from the assembly re-encode; the scene's own render passes 24/24); dark-frame hits = the
kit's own dark card panels only (name slam, method card, MOVE title, checked by eye). SOUND LOCK OK.

## Pipeline (from `longstreet/`)
- Build a scene: the command is in each `scenes-src/<scene>.js` header (`python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow`), then
  `python3 tools/flag_dates.py SCENE` for the 1863-64 scenes (US 35-star).
- Render on RunPod: `SCENES_DIR=... WORKERS=1 bash ../research/style_tests/stylew_borrow/tools/render_pod_bw.sh OUT scene:0-DUR ...`.
- Opening (dive + hook-a splice): the chain in this README's history (`/tmp/claude-0/op/run.sh` pattern: render hook-a with KEEP=1,
  `tools/pod_dive.sh`, `plate_track_r22.py`, `opening_seam_r22.py`, `tools/splice_opening.py`).
- Finish: `bash tools/finalize_ls.sh` (assembly, music bed with TAIL, film mix, end-screen tail, 720p).
- Gate: shots file from `build/film_audio.log` windows (`make_shots.py`, ABSOLUTE scene paths, round(start*30)), then `--mp4 --film`.

## Lessons
1. **A bad pod host renders black ovals** (the GPU smoke canvas fails) over whole scenes with WORKERS=2: 2 of 6 A5000 SECURE pods did it.
   Scan every returned scene for dark frames at once (`dark.py` pattern: centre pixels near (26,20,16)); WORKERS=1 rendered clean every time.
2. **Assembly must be frame-exact**: cutting paragraphs with `-t seconds` + concat drifted scenes 2-5 frames vs the voice (flash-sync
   fails + lip of the sync). `assemble_full.py` now cuts every paragraph to round(start*30) frames, and encodes at crf 17 so the flashes
   survive.
3. **Rebuild every scene after a re-voice** and diff `scenes/*/timing.js`: m1b and m2a still carried the old timing (picture 2.5 s ahead of
   the voice, cannon booms on the wrong words) until critic B caught it.
4. **Flash-sync gate, locally**: `local_gate.py`-style emulation (hyperframes snapshot at n-2, n-1, n + the gate's rule) predicts the
   render; map snapshot files by the time in their name (lexical sort breaks past 100 frames). A clump of the locked 4-clump volley that
   fires over many frames on one spot fails: shorter span or another seed fixes it.
5. **Night LIGHT needs a start value**: tweening the CSS filter of #pins/#overlay without one starts from brightness(0) (1 s black snap).
6. **Fixed-length re-voice**: new paragraph audio fitted into its old slot (pad, or atempo <= 1.06) keeps every scene's timing.
7. End-screen tail: `tools/add_tail.py` (last frame held, music matched to the mix and faded) + `TAIL=16 make_music_bed.py`.

8. **`BW.tilt` blurs the whole picture** (owner 2026-12-02): the perspective rotateX + scale on the page wrapper makes Chrome draw the
   frame flat and resample it, so maps, units and text all go soft (`build/sharpness_fix.jpg`). It is optional in the lock ("as v1");
   v2 has it off everywhere (hook-a keeps it through the dive and eases flat after the landing). A higher-res bake (MW=11520) did not
   help (`build/hires_test.jpg`); the bake chain keeps that MW/MAP_S option (default output byte-identical). Check a 100% crop of a
   rendered close shot before every full render.
9. v2 gate: 429/432 flash (three ripple-first shots show 24-49 px one frame early vs the 20 px limit: hook-a 698, m1a 3165, m1c 5677;
   not visible at speed); dark = card panels; SOUND LOCK OK; -14.1 LUFS. RunPod total $2.18.

## Open (owner's call)
- Woods style differs between the hook (`nva` ink clusters) and move 1 (`manassas` soft blobs): a manassas re-bake + re-render of move 1
  (critic A: ~+0.3 LOOK).
- Banner name plates and casualty ledgers are small on a phone at wide scale (locked kit sizes).
- The locked dive shows the two blue flag pins east of Pope from frame 0 (no start time on flag pins).
- Hook line "But on the twenty-ninth of August" after the 30 Aug payoff: "the day before" needs a hook re-voice + re-render.
- Runtime 10:52 of narration (brief: ~12-14 min).

## Custer #23 result (2026-12-06)
**CURRENT MASTER = `custer-v2-flagfix` (2026-12-23): v2 with the Confederate pennants swapped to the First National, nothing else changed (OWNER_DECISIONS 27; sheet `build/sheet-flagfix.jpg`). The v2 master before it shows the battle flag: do not publish it.**
Full film after 3 critic rounds: A 7.8/7.3 -> 8.3/8.1 -> **8.6/8.5 YES**; B 8.0/8.0 -> 8.7/8.4 -> **8.8/8.7 YES** (`critics/full_r*_critic*.md`).
Gate: LOOK LOCK OK, flash 225/225, SOUND LOCK OK, -14.2 LUFS, TP -2.5 dBTP. Drift sheets `build/drift_full_r1..r3.jpg`. RunPod ~$1.32.
Lessons: run two pods in parallel (separate CTL_TOKEN_FILEs) when capacity allows; a marching box on the frame before a ripple-first shot fails
flash sync (moving pink X edges = warm px): end marches >= 0.3 s before a volley; archive.json focus works on the crop box, so pre-crop a tall
photo to the subject; cards that announce captures go in the lower third. Open polish: OWNER_DECISIONS 25.

Gofile (uploaded 2026-12-06): https://gofile.io/d/Qy8Hb5Aj (1080p master custer.mp4 703 MB, md5 7050ec6c2fbc98db3c8849d139749ad1; 720p preview; publishing guide PDF; thumbnails A/B).

v2 (stakes opening, 2026-12-06): https://gofile.io/d/C5vDm3bd (custer-v2.mp4 1080p md5 3c1d2c1c786e36bcb835dd665c28b6fa, 720p, PDF guide, thumbnails A/B). Critic B v2 opening: stakes PASS, 8 / 8.5, SHIP (`critics/v2_opening_criticB.md`).
Fresh Gofile 2026-12-22: https://gofile.io/d/3Of57RBz
Delivery 2026-12-24: `custer-v2-flagfix` (1080p md5 9e577a1f73da23efe6779ad8fbfbd8f2, 720p md5 8be2701928d3c71ce8c79a3814ca1aab) + film-look thumbnails + corrected guide, in one new folder (link sent to the owner, not kept here). The older folders listed above hold the OLD master with the wrong Confederate flag: do not publish their videos.
