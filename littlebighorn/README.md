# Battle 27: "The Lakota Won at Little Bighorn — So Why Did They Lose Everything?"

Our first **In The Margins-format** film (owner 2026-12-19; brief `research/START_BATTLE_27_LITTLEBIGHORN.md`; every decision in
`OWNER_DECISIONS.md`). What happened after the Little Bighorn (25-26 June 1876), to both sides, 1876-1881, with the 1980 Supreme Court award
as the open loop. Style W borrow look lock v2 (r22), voice A, **28:05** (27:49 narration + 16 s clean end-screen tail), 1080p30,
-14.1 LUFS, true peak -2.0 dBTP.

**Fresh Gofile 2026-12-22:** https://gofile.io/d/1rObqTZY (all 5 files re-uploaded, md5 verified; master md5 3c2f4844c146d402be4b4239fa753dde).

**Gofile:** https://gofile.io/d/cp7GMPFw (1080p md5 3c2f4844c146d402be4b4239fa753dde; 720p md5 f8586961710eec21352ec5dd5809dacc) (littlebighorn.mp4 1080p, littlebighorn-720p.mp4, LittleBighorn-publishing-guide.pdf, LittleBighorn-thumb_A.jpg,
LittleBighorn-thumb_B.jpg).

## Structure (named chapters, `youtube/chapters.txt`)
0:00 Cold open (stakes -> 268 dead -> the Black Hills taken -> the 1980 account planted as the open loop) · 1:29 1. The Greasy Grass ·
4:27 2. Forty Hours on the Hill (subscribe ask 1) · 7:07 3. Fifty-Four Hours · 9:52 4. Sell or Starve · 13:10 5. The Winter War ·
16:06 6. Camp Robinson · 18:20 7. The Medicine Line · 21:38 8. The Last Stand (subscribe ask 2) · 25:37 The Account (payoff: US v. Sioux
Nation, 1980; the fund, by the latest public estimates well over a billion dollars, never touched).

**Stakes line (critic B PASS in every round):** "In the summer of eighteen seventy-six, the Lakota and Cheyenne were about to win one of the
greatest victories any Native people ever won over the United States Army, and within a year, lose the land they were fighting for."

## Critics
| Round | Critic A (look vs r22 / realism) | Critic B (story+sync / sound+readability) |
|---|---|---|
| pilot | 6 / 5 | 7 / 6.5 |
| 1 | 7.5 / 7.0 | 8.0 / 7.5 |
| 2 | 8.3 / 8.2 SHIP YES-with-fixes | 8.6 / 8.5 SHIP YES-with-fixes |
| 3 (final) | **8.7 / 8.6 SHIP YES-with-fixes** | **8.9 / 8.6 SHIP YES-with-fixes** |
Post-r3 fixes applied without a 4th round (max 3): archive framing + cue offsets, Reno card split, k5e tag, p2 push, dark cards lifted off
the gate's detector colour. Reports `critics/`; drift sheets `build/drift_pilot.jpg`, `build/drift_full_r1.jpg`.

## Packaging (`youtube/`)
Titles (vidIQ): A (MAIN) "The Lakota Won at Little Bighorn — So Why Did They Lose Everything?" 97; B "Custer Lost at Little Bighorn — So What
Happened to the Survivors?" 93; C "After Little Bighorn: What Happened to the Men Who Beat Custer?" 92. Caption on both thumbnails: THEY WON /
THEN LOST IT ALL / WHAT HISTORY LEFT OUT · 1876-1980. Thumbnail A (owner's choice: the Margins merge, real D. F. Barry c.1883 Sitting Bull
photograph on an oxblood circle with a gold ring, warm painted valley map, route to the Black Hills) critics 8.6 / 8.0; B (navy Grand
Maneuver) 8.3 / 8.7: critic 2 recommends B as the Test & Compare default (A's layout reads close to In The Margins); A stays MAIN per the
owner. Nothing AI-made in either. Description (no links, sources as text, AI-narration disclosure), tags, chapters, metadata, PDF guide.

## Gate (final film)
LOOK LOCK OK + lint on every scene; SOUND LOCK OK; -14.1 LUFS / TP -2.0 (true-peak limiter on the audio, video stream-copied); flash sync
190/191 (the miss, frame 24631 k5a, is visible on screen: critic A checked); dark-frame hits: 1 frame = the CHAPTER 5 title-card panel (intentional; the Crazy Horse cards were lifted off the detector colour).

## RunPod
Not used. Every render ran LOCALLY (SwiftShader). Balance untouched (~$0.50), no pods started.

## Open issues (owner backlog)
- ~0.2 s doubled "1876" plaque in the locked seam dissolve (~9.4 s); frame 0 = the locked dive fade-in from dark.
- Village lodges drawn in rows in c1/c2 (not camp circles); hook stamp, carved labels and banner name plates small on a phone (kit sizes).
- No portrait of James Walsh (Wikimedia Commons throttled this machine all session); no Far West photograph (a period drawing is used).
- "animadversion" not re-voiced (critic A heard it correctly; critic B flagged it as optional).

## Pipeline (from `littlebighorn/`; = hancock/ + these)
- Maps: `tools/bake_lb.sh` (lbwide, plains, hills, usa; lbh rebuilt from Custer's inputs), painted relief `tools/relief_lb.py`.
- Scenes: `python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow` (headers in `scenes-src/*.js`); the US flag is the 37-star everywhere.
- Opening: `tools/opening_chain_lb.sh` (dive `dive/films/littlebighorn.json`, sw 8.25).
- Re-voice without moving any timing: `tools/revoice_fixed.py` (FORCE= / PAUSE= options) + `tools/splice_fixed_A.py` (voice A for those
  paragraphs only); then copy `audio/voice_kokoro.wav` to `audio/voice.wav` (build_scene reads it for anchors) and rebuild those scenes.
- Archive: `tools/make_archive_lb.py` (cue phrases -> shot times; optional per-cue offsets; long shots split), cards
  `tools/make_headline_lb.py`, `tools/make_quote_cards_lb.py`.
- Finish: `bash tools/finalize_lb.sh` (segment cache: unchanged paragraphs are reused), then the true-peak limiter + 720p remux.

## Lessons
1. ECC seam / plaque-track fits can ALL fail when the 2D scene is full of units: the old fallback copied a bad fit (mirrored plaque,
   kaleidoscope clouds). When the landKey matches, a rejected fit = the identity (`opening_seam_hc.py`, `plate_track_hc.py`).
2. Scenes hard-link the map art at BUILD time: after any map art change, rebuild every scene on that map.
3. `make_film_audio.py` with direct `np.convolve` on long envelopes took 40+ min for a 57 s pilot: FFT convolution, same result, ~2 min.
4. A container restart kills setsid queues: restart them from the last finished scene (files survive).
5. The segment cache must include the photo files' mtimes, or a re-cropped photo silently keeps its old segment.
6. Wikimedia Commons can throttle a machine (429) for a whole day: fall back to LoC/NARA image services early.
