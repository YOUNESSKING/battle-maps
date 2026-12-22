# Stuart #25: "Jeb Stuart's Top 3 Legendary Tactical Moves"

Finished 2026-12-10 (brief: `research/START_BATTLE_25_STUART.md`). Style W borrow look lock v2 (r22), voice A, 12:51 (12:35 narration + 16 s
clean end-screen tail), 1080p30, -14.1 LUFS, TP -1.7 dBTP.

Fresh Gofile 2026-12-22: https://gofile.io/d/6a7NJ4zX

**Gofile:** https://gofile.io/d/X9UXrjrt (stuart.mp4 1080p 776 MB md5 2c9540fbda26213a4f0517c25a0a1943; stuart-720p.mp4 md5
38af529c851469043be1d059d660bbbf; Stuart-publishing-guide.pdf; Stuart-thumb_A.jpg; Stuart-thumb_B.jpg).

## Moves
1. THE RIDE: around McClellan, 12-15 Jun 1862 (set-up: Lee's "do not unnecessarily risk the command" -> Stuart goes on, one man killed).
2. THE GUNS: Chancellorsville, 3 May 1863 (chosen over Catlett's Station, decision 5): Stuart takes Jackson's corps, Hazel Grove, ~30 guns.
3. THE HILL: Brandy Station, 9 Jun 1863: surprised at dawn, the single gun on Fleetwood Hill, the brigades turned back, the hill held.
Ending: the Gettysburg ride (balanced, consistent with Custer #23) and Yellow Tavern (11 May 1864). Method card THE STUART METHOD: KEEP GOING ·
MASS THE GUNS · HOLD THE HILL. Facts: `research/FACT_NOTES.md` (+ FACTS_A/B, FACTCHECK_C, GEO.json).

**Stakes line (critic B PASS in the pilot and all 3 rounds):** "In June eighteen sixty-two, the Confederacy was close to losing its capital."

## Critics
| Round | Critic A (look vs r22 / realism) | Critic B (story+sync / sound+readability) |
|---|---|---|
| pilot | 7.5 / 6.5 YES (fixes) | 7.5 / 7.5 YES (fixes) |
| 1 | 7.8 / 7.6 NO | 8.0 / 8.0 NO |
| 2 | 8.6 / 8.4 NO | 8.7 / 8.5 YES |
| 3 | **8.7 / 8.6 YES** | **8.8 / 8.6 YES** |
Drift sheets vs r22: `build/drift_pilot.jpg`, `build/drift_full_r1..r3.jpg`. Reports: `critics/`. Owner backlog: `critics/full_r3_critic*.md`.

## Gate (final film)
LOOK LOCK OK + lint; flash sync 101 / 101; dark-frame hits (9) = the name-slam dim and the method-card panels (checked by eye, as Longstreet /
Custer / Wayne); SOUND LOCK OK; -14.1 LUFS; TP -1.7 dBTP (final true-peak limiter on the master audio, video stream-copied).

## Packaging
Titles (vidIQ): A "Jeb Stuart's Top 3 Legendary Tactical Moves | The Raider McClellan's Army Couldn't Catch" 90 (MAIN); B "Brandy Station: How
Jeb Stuart Held Fleetwood Hill in the Civil War's Biggest Cavalry Fight" 93; C "Jeb Stuart Before Gettysburg: The Ride, the Guns of Hazel Grove
and the Fight for Fleetwood Hill" 89 (alt "Everyone Knows Where Jeb Stuart Was at Gettysburg..." 93). Word: **ONE MAN LOST.** Thumbnails A (Back
Door) / B (Grand Maneuver), 3 critic rounds: final A 8.2 / 8.5, B 8.2 / 8.6 (references / competitors); vidIQ A 81, B 56. `youtube/` holds the
description (no links), tags, chapters, metadata and the PDF guide. Recommended publish: Wed 2026-12-16 14:00 UTC (if Wayne/Custer/Longstreet did not flop).

## RunPod
Start $1.382 -> end $0.508: **$0.874 spent** (pilot + full render on 3 pods + one fix pod, WORKERS=1); pod list empty. Round-2/3 fixes rendered LOCALLY.

## Pipeline (from `stuart/`; = wayne/ + these)
- Maps: `tools/bake_st.sh` (penwide, rich, ride, chanc, brandy, east; slots `tools/map_slots.py`), final `_m*` force-added; dive copies in marion/assets.
- Scenes: build line in each `scenes-src/<scene>.js` header (`--borrow`). Pod render: `tools/render_st.sh OUT scene ...` (WORKERS=1, retry on
  SUPPLY_CONSTRAINT, ABSOLUTE OUT). Local render: `tools/render_local.sh OUT scene ...` (SwiftShader, ~11x real time, same look).
- Opening: `dive/films/stuart.json` (SW 7.4, K 2.0) -> make_assets -> frames18.mjs (local, ~6 min) -> plate_track_r22.py -> PLQ re-render >= 192 ->
  opening_seam_r22.py -> tools/splice_opening.py.
- Finish: `bash tools/finalize_st.sh`, then the true-peak limiter, 720p. Gate: `make_shots.py` with `scene:<round(start*30)>:0` (the third field is
  the scene's own time at the window start = 0), `check_look_lock.py --mp4 --film --shots`, `tools/check_sound_lock.py`.

## Lessons
1. `render_pod_bw.sh` downloads with paths relative to research/runpod: pass an ABSOLUTE output folder (the first pilot download failed).
2. `make_shots.py`: the third field is the scene time at the window start (0), not the film time (a wrong value checked shots inside the dive).
3. Local SwiftShader renders are ~11x real time on this box and match the pod look: once the pod budget is spent, fix rounds can render locally.
4. A container restart kills background renders: the queue tool skips nothing, so restart it from the last finished scene.
5. Red boxes with a white X read as the Confederate battle flag when the Union is red: no X on red blocks in thumbnails.
6. Night LIGHT tweens still need explicit start values (m1d black snap again; Longstreet lesson 5).
