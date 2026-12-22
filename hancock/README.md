# Hancock #26: "Winfield Scott Hancock's Top 3 Legendary Tactical Moves"

Finished 2026-12-19 (brief: `research/START_BATTLE_26_HANCOCK.md`; every decision in `OWNER_DECISIONS.md`). Style W borrow look lock v2
(r22), voice A, 12:10 (714.4 s narration + 16 s clean end-screen tail), 1080p30, -14.1 LUFS, TP -1.8 dBTP.

**Gofile:** https://gofile.io/d/QDtDW5jl (hancock.mp4 1080p 784 MB md5 a473789d4ab908c8974b73ae5711c5d0; hancock-720p.mp4 md5
4ef673a566eea5c0cccd0d5fe2a304fc; Hancock-publishing-guide.pdf; Hancock-thumb_A.jpg; Hancock-thumb_B.jpg).
Fresh Gofile 2026-12-22: https://gofile.io/d/zNQYkJ3V

## Moves
1. THE DAM: Williamsburg, 5 May 1862. Hancock crosses a narrow dam on the far end of the line and takes an unguarded redoubt (Custer rides
   with him); ordered to fall back, he holds on in the rain, then turns his men about and Early's brigade breaks (23 minutes; ~130 vs ~500).
2. THE FIVE MINUTES: Gettysburg, 1-2 July 1863. 1 July: Meade sends him to decide whether to fight there; he rallies the line on Cemetery Hill
   ("one hill away"). 2 July: the 1st Minnesota charge buys the minutes.
3. THE WALL: Pickett's Charge, 3 July 1863. Hancock rides the line under the guns, the angle holds, the flank fire, Armistead (one sourced
   beat: the message as remembered, "a grievous injury, which he would always regret"), Hancock wounded. Mule Shoe / Spotsylvania as one line.
Method card THE HANCOCK METHOD: TAKE WHAT THEY LEAVE · BUY THE MINUTES · STAND WHERE IT HITS. End CTA -> Longstreet #22. Consistent with
Longstreet #22, Custer #23 and Stuart #25.

**Stakes line (critic B PASS in every round):** "On the first of July, eighteen sixty-three, the Union army was one hill away from losing the
battle of Gettysburg."

## Critics
| Round | Critic A (look vs r22 / realism) | Critic B (story+sync / sound+readability) |
|---|---|---|
| pilot | 6.5 / 4.5 | 6.0 / 6.0 |
| 1 | 7.4 / 6.8 | 7.5 / 7.0 |
| 2 | 8.1 / 8.2 YES (fixes) | 8.1 / 7.6 YES (fixes) |
| 3 | **8.5 / 8.3 YES (fixes)** | **8.6 / 7.9 SHIP YES** |
After round 3 the top fix from both critics (m3a PETTIGREW / TRIMBLE tags) and critic A's m2a trail rays were fixed and re-rendered (final
build). Reports: `critics/`. Drift sheets vs r22: `build/drift_full_r2.jpg`, `build/drift_full_r3.jpg`.

## Gate (final film)
LOOK LOCK OK + lint on every scene; SOUND LOCK OK; -14.1 LUFS; TP -1.8 dBTP (true-peak limiter on the master audio, video stream-copied).
Flash sync 161 / 167: the 6 fails (m2d 12139, m3b 15897-16356) are camera-pan false positives (real muzzle flash on the frame, checked by
eye). Dark-frame hits (11) = the method-card panels (checked by eye).

## Open issues (owner backlog, not fixed: locked or would need a re-voice / kit change)
- Audio holes at cuts, section gaps and the 16 s tail (SOUND LOCK; music bed in gaps needs the owner).
- Hook: 0-4 s static, the promise at 17.8 s, the plaque shows no day; 1.06 s pause after "1863".
- Move 3 has no "But... instead" line; "Seminary Ridge" can be heard as "Cemetery Ridge" on the mix (re-voice).
- Banner name plates ~5 px on a phone; Grant quote small (kit change for the next film).
- m2a conifer stands (map), ridge east shading, Round Tops not framed, Emmitsburg Road hugs the wall, short charge advance.
- m2c blue box over the W of Hancock's tag (376-386 s); grey markers in the salient (412 s); m1f clock 5:10 under "That night".
- m3e 4.7 s static close-up before the Armistead note; LA lithograph held 7.5 s; faint rain in m1e; e1 Grant card size.

## Packaging (`youtube/`)
Titles (vidIQ): A "Winfield Scott Hancock's Top 3 Legendary Tactical Moves | The Ridge Where Pickett's Charge Died" 88 (MAIN, locked
format); B "Who Really Stopped Pickett's Charge? Hancock at Gettysburg, the General Lee Aimed At" 91; C "Pickett's Charge Was Aimed at
Hancock's Line. Here's How He Broke It" 93. Word: **HE CHOSE IT.** Thumbnails A (Back Door, critics 8.1 / 6.6) and B (Grand Maneuver, 8.6 /
8.3, RECOMMENDED MAIN). A competitor "Hancock's 3 Greatest Tactical Moves" exists (decision 15). Description (no links), tags, chapters,
metadata (AI disclosure) and `Hancock-publishing-guide.pdf`. Recommended publish: Sun 2026-12-27 14:00 UTC (only if the previous films did
not flop).

## RunPod
Not used: every render was LOCAL (SwiftShader). Balance untouched (~$0.50), no pods started.

## Pipeline (from `hancock/`; = stuart/ + these)
- Maps: `tools/bake_hc.sh` (wburg, gettys, gburg; hills `tools/hills_hc.py`).
- Scenes: `python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow`; lint `check_look_lock.py --lint`; stills via hyperframes snapshot.
- Local render: `tools/render_local.sh renders_full scene ...` (detached, at most 2 queues on 4 cores).
- Opening: `tools/opening_chain.sh` (dive SW 8.0) -> `tools/opening_seam_hc.py` -> `tools/splice_opening.py`.
- Finish: `bash tools/finalize_hc.sh`, then the true-peak limiter, 720p. Gate as Stuart (make_shots `scene:<round(start*30)>:0`).

## Lessons
1. The seam plate mask must keep only the largest component (the plaque): a cream place label next to it inflated the box (dark box + stray "G").
2. Archive insert timing is by character position: move the `from` phrase, not the duration, to clear a volley from under a photo.
3. A tag fix must go where the tag first appears (m3a), not only in later scenes that reuse it.
4. `march(..., {trail: true})` leaves long rays from off-screen start points: use dust only.
5. A scene that uses `scr0` must define it (m3e crashed silently after the note: no camera, no light).
6. A single local render queue is ~4-5x faster per scene than two parallel queues on this box.
