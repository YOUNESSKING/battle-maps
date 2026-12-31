# Wayne #24: "Anthony Wayne's Top 3 Legendary Tactical Moves"

Finished 2026-12-10 (brief: `research/START_BATTLE_24_WAYNE.md`). Style W borrow look lock v2 (r22), voice A, 12:27 (12:11 narration + 16 s
clean end-screen tail), 1080p30, -14.1 LUFS, TP -2.0 dBTP.

**Gofile:** https://gofile.io/d/NMcR7r7A (wayne.mp4 1080p 610 MB md5 daa851451d8ccaa37b644bff4f536449; wayne-720p.mp4 md5
5570580b8fa4b0a46355b16a1602a7dd; Wayne-publishing-guide.pdf; thumb_A.jpg; thumb_B.jpg).
Fresh Gofile 2026-12-22: https://gofile.io/d/tILn2lyW
New thumbnails 2026-12-31 (owner: the first pair looked cheap): youtube/thumb_A.jpg + thumb_B.jpg = v4, caption THEY CALLED HIM MAD / HE TOOK IT IN 30 MINUTES, our usual layout (sepia Peale portrait on the red disc + vidIQ-painted Stony Point; B navy). Independent critics A 8.7, B 8.6; vidIQ A 87, B 76. Added to the same Gofile folder (thumb_A_v4.jpg, thumb_B_v4.jpg, thumbs_sheet_v4.jpg, Wayne-publishing-guide-v2.pdf). Old pair kept as *_v1_rejected.jpg.

## Moves
1. THE NIGHT ASSAULT: Stony Point, 15-16 Jul 1779 (set-up: Paoli, 20-21 Sep 1777 -> "Paoli in reverse").
2. THE CHARGE: Green Spring, 6 Jul 1781 (chosen over Monmouth: Wayne's own decision; research B).
3. THE FALLEN TIMBERS: St. Clair 1791 -> the Legion -> Fallen Timbers, 20 Aug 1794 -> Fort Miamis -> Greenville 1795; ending: his death, Dec 1796.
Method card THE WAYNE METHOD: PLAN EVERY STEP · ATTACK THE TRAP · TRAIN FIRST. Facts: `research/FACT_NOTES.md` (+ FACTS_A/B, FACTCHECK_C).

**Stakes line (critic B PASS in the pilot and all 3 rounds):** "In the summer of seventeen seventy-nine, the Revolution was losing its road
across the Hudson, the ferry between New England and the rest of the states, to a British fort on a rock called Stony Point."

## Critics (full film)
| Round | Critic A (look vs r22 / realism) | Critic B (story+sync / sound+readability) |
|---|---|---|
| pilot | 7 / 6.5 YES (conditions) | 8 / 7 YES |
| 1 | 8.0 / 7.6 NO | 8.2 / 8.2 NO |
| 2 | 8.6 / 8.7 YES | 8.7 / 8.5 YES |
| 3 | 8.6 / 8.6 YES | 8.8 / 8.6 YES |
Drift sheets vs r22: `build/drift_pilot.jpg`, `build/drift_full_r1..r3.jpg`. Reports: `critics/`.

## Gate (final film)
LOOK LOCK OK + lint; flash sync 78 / 78; dark-frame hits (9) = the kit's dark method-card / ledger panels and hook-b's intended dark 1777 hold
(checked by eye, as Longstreet / Custer); SOUND LOCK OK; -14.1 LUFS; TP -2.0 dBTP (a final true-peak limiter on the master audio, decision 14).

## Packaging
Titles (vidIQ): A "Anthony Wayne's Top 3 Legendary Tactical Moves | The Man Who Took Stony Point in the Dark" 92; B "Battle of Stony Point: How
Mad Anthony Wayne Took a British Fort at Night With Bayonets" 96; C "Anthony Wayne: How He Took Stony Point, Charged Cornwallis and Won at Fallen
Timbers" 91. Word: **HE PLANNED.** Thumbnails A (Back Door) / B (Grand Maneuver): own critics 8.7/8.6 and 8.6/8.5; external critics after fixes
A 8.6/8.5, B 8.5/8.5; vidIQ A 88, B 84. `youtube/` holds the description (no links), tags, chapters, metadata and the PDF guide.

## Pipeline (from `wayne/`; = custer/ + these)
- Maps: `tools/bake_wy.sh` (six maps; slots in `tools/map_slots.py`); final `_m*` basemaps are force-added to git so scenes can be rebuilt.
- Scenes: the build line is in each `scenes-src/<scene>.js` header (`--borrow`). Render: `/tmp`-style `pod_retry.sh` wrapper around
  `research/style_tests/stylew_borrow/tools/render_pod_bw.sh OUT scene:0-DUR ...` (WORKERS=1; it needs explicit `scene:0-DUR` ranges).
- Opening: `dive/films/wayne.json` (SW 7.4, K 2.2) -> `dive/tools/make_assets.py` (maps staged in marion/assets: hwide_m, stony_m, stony_m2) ->
  `frames18.mjs` -> `plate_track_r22.py` -> re-render >= frame 192 with PLQ -> `opening_seam_r22.py` -> `tools/splice_opening.py`.
- Finish: `bash tools/finalize_wy.sh`, then the true-peak limiter (`alimiter=limit=0.76:level=disabled`, video stream-copied), 720p from it.
- Gate: shots file from the SCENES windows (`make_shots.py`), `check_look_lock.py --mp4 --film --shots`, `tools/check_sound_lock.py`.

## Lessons
1. RunPod supply ran out (SUPPLY_CONSTRAINT on every A5000/A4000 option): a retry wrapper (deploy every 3 min) got SECURE pods within minutes.
2. The pilot render failed instantly without `scene:0-DUR` ranges (render_pod_bw.sh passes an empty --end).
3. Wikimedia Commons rate-limited the session (HTTP 429) on `upload.wikimedia.org` originals while `/thumb/.../1920px-` URLs sometimes worked.
4. The engine draws a white cannon cloud only from a cannon shot with the "cannon" preset: a cloud cannot be carried over a cut into a musket scene.
5. The m2d-style method card needs the m1e pattern (dim placeholders) or it shows an empty slot.
6. Brightening a night engraving with autocontrast darkened its centre; a gamma lift (0.55) fixed it.
7. True peak can exceed -1.5 dBTP after the AAC mux: measure the final mp4, not the wav.

## Open (owner's call, v2 list)
Plaque ghost ~0.3 s mid-seam (dive v6 plaque vs 2D plate letter spacing); Maumee wide/close woods styles; one-line vs two-line plaque dates
("AUG. 1795" ~2 s before "A year later"); night musket bursts fainter than r22's day volley; ledger and stamp text sizes (locked kit sizes);
frame 0 = the locked dive's dark fade-in (r22's own); the hook-c cannon cloud ends at the cut; m1d faint dust at 4:26; m3d burn marks without
flame; the move-2 insert reuses the Peale portrait; edge-clipped units in m3c/m3d; A's HUDSON RIVER tag over hills.
