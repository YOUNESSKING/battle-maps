# Buford #28: "John Buford's Top 3 Legendary Tactical Moves"

Finished 2026-12-21 (brief: `research/START_BATTLE_28_BUFORD.md`; every decision in `OWNER_DECISIONS.md`). Style W borrow look lock v2
(r22), voice A, 13:10 (774.6 s narration + 16 s clean end-screen tail), 1080p30, -14.2 LUFS, TP -2.5 dBTP.

**Gofile:** https://gofile.io/d/eCpQuI4w (buford.mp4 1080p 721 MB md5 cd89b24cf8fa36422de857708bbb223c; buford-720p.mp4 md5
5d7d2a2c6b9e0e9b4bd7a95bfa8eef3e; Buford-publishing-guide.pdf; Buford-thumb_A_MAIN.jpg, _B, _C; Buford-md5.txt).

Fresh Gofile 2026-12-22: https://gofile.io/d/wqWl2kDy

## Moves
1. THE WARNING: Second Manassas, 29-30 Aug 1862. Buford counts Longstreet's column at Gainesville ("seventeen regiments, one battery, five
   hundred cavalry"); the note stops with McDowell on the way up (Pope sees it only about 7 pm, NOT "Pope ignored it"); Lewis Ford rearguard.
2. THE FORD: Brandy Station, 9 June 1863. Beverly's Ford at ~4:30 in the fog, Davis killed, St. James Church, Yew Ridge vs Rooney Lee; about
   14 hours; "it made the Federal cavalry" (McClellan). Figures = Stuart #25.
3. THE RIDGES: Gettysburg, 30 June-1 July 1863. About 2,700 dismounted troopers in layers (Marsh Creek, Herr Ridge, McPherson's Ridge) hold
   Heth's division (~7,000) for about 2 hours until Reynolds's I Corps; the move-1 set-up pays off (the warning goes straight to a general who acts).
Short ending beat: typhoid, Lincoln's promotion dated 1 July, 16 Dec 1863 at 37, the statue among Calef's guns. Method card THE BUFORD
METHOD: COUNT, DON'T GUESS · HIT THEM IN CAMP · TRADE GROUND FOR TIME. Consistent with Longstreet #22, Stuart #25, Meade and Hancock #26.

**Stakes line (critic B PASS in every round):** "In eighteen sixty-three, whoever held the ten roads of one small town would hold the ground
for the biggest battle of the war: Gettysburg."

## Critics
| Round | Critic A (look / realism / cool / overall) | Critic B (story+sync / sound / readability / overall) |
|---|---|---|
| pilot (hook) | 7.5 look | 7.0 / 6.5 / 6.5 |
| 1 | 8.0 / 7.5 / 7.5 / 7.8 | 8.0 / 7.5 / 7.5 / 7.7 |
| 2 | 8.4 / 8.5 / 8.2 / 8.3 | 8.5 / 8.5 / 8.3 / 8.4 |
| 3 | **8.6 / 8.7 / 8.4 / 8.5** | **8.8 / 8.7 / 8.4 / 8.7** (no must-fixes) |
After round 3, critic A's one must-fix (m1c gold road speared McDowell's portrait) and critic B's optional one-frame black courier box were fixed
in m1c and re-rendered (final build). Reports: `critics/`. Drift sheets vs r22: `build/drift_full_r2.jpg`, `build/drift_full_r3.jpg`.

## Gate (final film)
LOOK LOCK OK + lint; SOUND LOCK OK; -14.2 LUFS; TP -2.5 dBTP (true-peak limiter, video stream-copied). Flash sync: 6 fails (m1d 6528/6957/7039,
m3e 19111/19294/19302), audibly in sync per critic B = camera-pan / smoke false positives. Dark-frame hits (13) = the method-card panels.

## Open issues (owner backlog)
- Hook promise lands at 16.06 s (1 s past the 10-15 s rule; re-voice of the hook).
- Gold ring over "urg" of the Gettysburg label at 8.1-8.5 s (hook-c re-render).
- The 2D Gettysburg map is barer than the dive's 3D map (new art declined).
- THE ARMIES shows ~2 s on the clean end map (771-773 s), by design.
- Declined in round 2/3: hook-c legend wording, hook-d sweep arrows, bigger banner tags (locked kit), small audio nice-to-haves.

## Packaging (`youtube/`)
Titles (vidIQ): A "John Buford's Top 3 Legendary Tactical Moves | The Cavalry That Fought on Foot at Gettysburg" 88 (MAIN, locked format);
B "Gettysburg's First Day: The Cavalry That Got Off Their Horses and Held the Roads" 93; C "2,700 Cavalrymen vs an Infantry Division: How
Buford Held Gettysburg Until the Army Came" 88. Word: **HE DISMOUNTED.** Thumbnails remade fully AI-made on 2026-12-28 (owner request; round 2 kept): A MAIN (critics 7.5 / 8),
B (7 / 6, shows two stars: Buford wore one), C (8 / 7); old hand-built set kept as `youtube/thumb_*_v1_handmade.jpg`. Description (no links), tags, chapters, metadata (AI disclosure) and
`Buford-publishing-guide.pdf`. Recommended publish: Sun 2027-01-03 14:00 UTC (only if the previous films did not flop).

## RunPod
Not used: every render was LOCAL. Balance untouched (~$0.50), no pods started.

## Pipeline (from `buford/`; = hancock/ + these)
- Scenes: `python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow` (line in each `scenes-src/*.js` header); lint `hyperframes lint .`.
- Local render: `tools/render_local.sh renders_full scene ...` (detached; queues `tools/queue_r*.sh`).
- Opening: `tools/opening_seam_hc.py` (DIVE_SW 6.6, BF_PLATE_CUT, BF_FLOW_ALIGN) -> `tools/splice_opening.py`.
- Finish: `bash tools/finalize_bf.sh`, then the true-peak limiter and the 720p (see `tools/queue_r5.sh`). Re-voice: Kokoro am_michael ->
  `tts/convert_voice.py` (voice A), spliced into `audio/voice_owner.wav` and whisper-checked.

## Lessons
1. A dive-to-2D seam with a doubled label needs a flow bend of the dive frames onto the 2D map (capped ~14 px), not just a plate cut.
2. Shifting SFX cues earlier can make a t=0 cue negative: clamp with max(0, ...) in make_film_audio.
3. Spell initials as "AP" for Kokoro ("A. P." makes a "pea." pause).
4. A gold "road" drawn as a straight line from a unit passes through its banner portrait: route it around the banner.
5. A GSAP filter tween from an unset filter can flash black for a frame: use fromTo.
