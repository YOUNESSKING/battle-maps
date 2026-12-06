# LOOK LOCK: the Style W "borrow" look — lock v2 = test r22 (owner 2026-11-30: "Ok lets do it")

**STAKES TEST (owner 2026-12-06):** the hook's first spoken sentence must name what is about to be lost or won (STYLE_LOCK 1a); a date, an
event or a number alone fails, and critic B blocks a YES on it. Examples: `research/HOOK_STAKES_AUDIT.md`.

**What this is.** The owner approved test r22 as THE reference for Style W films that borrow elements from our 3D films:
`research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4` (76.7 s). Both critics scored it 9: critic A on realism and cool,
critic B on sync. Lock v2 replaces lock v1 (= r15, owner 2026-11-28; still in git history: commit `be7eb30b`). Every round r1-r22,
with its parameters and measurements, is in `research/style_tests/stylew_borrow/NOTES.md`.

**Why a lock.** The owner's goal, in his words: "make a system that this version would be repeatable in longer videos and not getting
worse like we did in 3D movie, like we keep drifting. I want everything to be up to the quality of the test."
The 3D films drifted because each session re-tuned the look by eye and compared it with the PREVIOUS film, not with the approved test.
This lock stops that. Every film is compared with r22 itself, through the golden frames and the numbers. No session may tune the look.

## 1. What is locked (v2 = r22)

All of it is the DEFAULT of `kit/build_scene.py ... --borrow`. There are no flags to add.

| block | what you see | where it lives |
|---|---|---|
| **opening dive** (new in v2) | the gm3d v6 clip's real 3D world, cumulus and dive (deck, inside the cloud, white-out, emerge, stratus) over the film's own Style W map, retimed so v6's swap lands on the film's SW and v6's landing 1.4 s later; the film's overlays pinned in the 3D world (boxes hidden under cloud and in the white-out, wagons gone before a frame edge); the r22 seam: the dive is warped onto the 2D scene's framing over SW..SW+1.4, its date plaque is tracked onto the 2D plate's box, the 2D plate dissolves in over SW+1.0..+1.3, then a 0.2 s crossfade into the 2D scene | `research/style_tests/stylew_borrow/dive_v6copy/` (index.html, world.js, fx.js, overlay.js, vendor/, cloudtex/, tools/make_assets.py, tools/frames18.mjs) + `stylew_borrow/tools/plate_track_r22.py` + `opening_seam_r22.py` |
| **gun smoke** (new in v2: the 3D films' engine smoke, ex `--smoke3d`) | muskets at the film's scale (PPU 60): per-muzzle engine haze, about 20 px in front of the line and gone by about 5 s. On top: r15's tongues and white bursts on the logged shot frames. Flashes are driven from the audio shot list and snapped to frames. Cannon: r15's fireball on its sound frame (frames 1 and 2 at 100 / 60 %); a 5-lobe engine cloud at the gun, drifting AWAY from the target, capped at 0.75 with boxes cut out; a short dark impact dust on open ground beside the target | `marion/kit/js/bwgl.mjs` regions `smoke3d`, `smoke3d-r15filter`, `smoke3d-draw` (r15's flash layer + white bursts stay; r15's own haze and cannon cloud are filtered out) |
| **auto-aim** (new in v2) | every `BW.musketShot` / `BW.musketVolley` without `aim` aims at its declared target, else the nearest enemy box at the shot time (positions follow every `B.move`) | `marion/kit/js/borrow.js` region `autoaim` (`window.BW_AIM`) |
| effect of fire | `BW.hit`, `BW.wipe`, `BW.rout`, `BW.captured` (as v1) | borrow.js |
| focus light circle | as v1 | `BW.LOCK.focus` + the kit's focus block |
| **date plate = the pocket-watch plaque** | ivory plaque top-left, rolls on each spoken date. **The owner chose it for borrow-look films (as in r22): it REPLACES the black date plate (CLAUDE.md "DATE PLATE") in these films. It is not missing.** | borrow.js + `vicksburg/engine/overlay.js` |
| **side key = THE ARMIES** | bottom-left key with both sides' colours. **The owner chose it for borrow-look films (as in r22): it REPLACES the top-right side-colour key plate (CLAUDE.md "SIDE COLOUR KEY"). Critics must not flag "black plate / side key missing" on a borrow film.** | same |
| wax-seal timeline, parchment ledger | as v1 | same |
| 3D gold title | name slam (map dimmed 35 %) + title card with its subtitle | `BW.LOCK.gold` + borrow.js |
| sound | as v1: the 3D-film gun + boom + fire, the Jackson flintlock set (one shot per flash), the r14j mix, -14.0 LUFS, true peak <= -1.5 dBTP. The r22 audio is r15's, stream-copied: the same numbers | `stylew_borrow/tools/make_test_audio.py` + the sound files in `lock.json` |

The exact values are in `lock.json`. `params.blocks` holds `BW.LOCK` (v: 2). `params.smoke3d` holds the gun-smoke defaults: PPU 60, cannon
size 2.1 / alpha 0.42 / tint 0.70 / look billow, lobes `[[0,0,0,1],[34,-24,0.04,0.9],[30,26,0.07,0.95],[70,2,0.1,0.85],[-24,6,0.02,0.8]]`,
lobe size 1.2 / jet 0.04 / tint 0.8 / alpha 0.75. `params.dive` holds the dive's locked constants. `params.audio` holds the mix and the
r15 = r22 measurements. `lock.json` also records the sha256 of every locked source and sound file.

**Superseded (kept in the code, NOT for films):**
- the r15-only smoke path (`--smoke-r15`);
- the r13g engine-cloud dive (`dive` / `diveOff` / `stratus` / `fair` in a scene's `BW.gl`): **FORBIDDEN for films**;
- the r16 painted clouds (`--paint`);
- the r17 engine clouds (`--cloud3d`);
- the old CSS sprite clouds (`BW.clouds`).

These code regions stay marked `LOOK-LOCK pending-begin/-end clouds` and are not hashed. `build_scene.py` stops a `--borrow` build that
uses `--paint`, `--cloud3d`, `--smoke-r15` or any `--var smoke3d*` tuning, unless it is an owner look test (`--look-test`). The lint
treats the superseded calls as errors in a film scene. In the reference test scenes (`test-bw-*`) they are only warnings, because the
r22 splice covers those frames.

## 2. The reference clip and the golden frames (v2)

r22 frame map, 30 fps:

| frames | content |
|---|---|
| 0-257 | the dive + the seam (252-257 crossfade) |
| 258-525 | hook-a |
| 526-739 | hook-b windows (name slam, title) |
| 732-1169 | m3d, the Fort Motte cannon |
| 1162-2301 | m3f, Parker's Ferry |

`golden/` holds 24 stills from r22, each as an effect crop (`<id>_crop.png`; crops wider than 1000 px are stored at half size) plus
the whole frame at 960 x 540. `golden.json` records for each still: the r22 frame, the window, the test scene and its own time, the
block, the crop, and whether it is compared `local`, `local-dive` or `mp4`. `golden/shots_r22.json` holds the 55 logged shots (frame, screen x/y)
for the flash-sync check.

| id | frame | compare | shows |
|---|---|---|---|
| dive_1s0, dive_4s0, dive_5s9, dive_6s3, dive_6s6, dive_7s0 | 30, 120, 177, 189, 198, 210 | local-dive | the dive: field, ONE ROAD, push, deck, inside, white-out |
| seam_7s6, seam_8s2, seam_8s6 | 228, 246, 258 | mp4 | emerge; plate tracked onto r15's box + label; after the crossfade (the seam is a per-film warp of two renders) |
| guard_flash1, guard_flash2 | 450, 457 | local | the night guard's flashes on their sound frames |
| gold_title | 705 | mp4 | gold title + subtitle (the hook-b scene crashes in the local snapshot) |
| plaque_key_day | 900 | local | pocket-watch plaque + THE ARMIES |
| cannon_flash, cannon_1s, cannon_3s | 1039, 1069, 1129 | local | r15 fireball on the sound frame; the 5-lobe cloud at +1 s / +3 s |
| focus_circle | 1368 | local | focus light circle |
| volley_0s1, volley_0s5, volley_2s, haze_5s | 1904, 1916, 1961, 2051 | local | tongues + white bursts (auto-aimed), jets, engine haze, haze gone |
| wipe_out, rout, ledger | 2142, 2219, 2290 | local | effect of fire, the ledger |

`golden/local/` holds the same `local` / `local-dive` moments rendered locally from the locked code (20 stills). That is tier 2
(section 4). Local rendering:
- the dive page renders locally with `frames18.mjs` (r22's own dive frames are such local renders);
- hook-a renders locally with its superseded r13 cloud systems switched off in the throwaway copy (none on screen at the guard);
- hook-b crashes in the local snapshot ("Target closed"), so the gold title is compared only against a rendered mp4;
- the seam frames are a per-film warp of two renders, so they too are compared only against a rendered mp4.

## 3. The building blocks (how a film calls them)

Build with `python3 kit/build_scene.py SCENE BASE FIRST LAST --borrow`. A scene passes **content only**: positions, times, unit lists,
the camera scale `K`, and the wind direction.

```js
// gun smoke: the r22 engine smoke is automatic for every logged shot / cannon (no BW.gl smoke tuning). One smoke preset per scene:
BW.gl({ mpu: 16, volley: BW.smoke("musket.day", { K: 1 / 3.1, wind: [42, -6] }) });   // K = 1 / the camera scale at the shots
BW.gl({ mpu: 16, volley: BW.smoke("cannon", { K: 1 / 3.6, cwind: [16, -5], capBoxes: [BW.capBox("target", box, t0, t1)] }) });
// muskets: NO aim -> auto-aim at the declared / nearest enemy box (pass `aim` only for a deliberate direction)
BW.musketVolley(pts, t0, span, n, { seed, shake: ["unitId"] });
BW.musketShot(p, t);
// cannon: flash + lobed cloud + impact dust; impactOff [dx, dy] map px = the dust on open ground beside the target
BW.cannon(muzzle, tFlash, aim, { unit: "gun", impact: 0.5, target: aim, impactOff: [-46, 10] });
BW.soot(p, t0, t1, { wind: [12, -6] });
BW.hit / BW.wipe / BW.rout / BW.captured, focus(...), BW.date / BW.dateNow / BW.time, BW.legend (THE ARMIES), BW.O.timeline, BW.O.ledger +
BW.rowParts, BW.goldSlam / BW.goldTitle, BW.tilt                                                   // as v1
```

**The opening dive (block).** A film supplies ONE file, `dive_v6copy/films/<film>.json`, with:
- `maps`: the wide map, its size, the close (landing) map and its inset box;
- `K`: the wide map's px per v6 unit;
- `target`: the dive target in wide-map px;
- `sw`: the swap time, in the film's seconds;
- `dur`;
- `landKey`: the 2D scene's framing at the hand-off, in v6 units;
- `gradeMatch`: the landed 3D frame and the 2D frame, mean and sd per channel over the centre 900 x 600;
- `plaque`: time and text;
- `roads`;
- `pins`: box / wagon / flag / stamp / label, each with times;
- `trace`.

Everything else is locked. That includes the v6 world and clouds, the retime (landing = SW + 1.4 s), the seam offsets (SW-1.0, +0.5,
+0.6, +0.8..+1.4, +1.0..+1.3) and the overlay fades. The reference is `films/marion_r22.json`.

Pipeline (each step is a locked tool):
1. `python3 tools/make_assets.py films/<film>.json` writes `assets/` (ground textures, world_data.js, film.js). For Marion it is
   byte-identical to r22.
2. Render the film's opening 2D scene; the seam needs it from SW+1.0 s.
3. Render the dive frames: `VW=1280 VH=720 N0=0 N1=<dur*30> node tools/frames18.mjs . OUT`.
4. Make the plate track: `DIVE_SW=<sw> python3 ../tools/plate_track_r22.py DIVE_FRAMES SCENE.mp4 S0 plate_track.json`. Then re-render
   the dive frames from SW-1.0 s with `PLQ=plate_track.json`.
5. Make the seam: `DIVE_SW=<sw> python3 ../tools/opening_seam_r22.py DIVE_FRAMES SCENE.mp4 S0 SEAMDIR`.
6. Splice: dive frames up to the seam (lanczos to 1080p), the seam frames, then the 2D scene, as `splice_r22.py`.
7. Run `check_look_lock.py --mp4` on the result. It is required.

Lint the film file with `check_look_lock.py --lint-dive films/<film>.json`.

**Limits of the dive block in v2 (the first new film is the pilot, section 5):**
- Not proven yet on a second film.
- The dive's camera motion lasts about 7 s: v6's clip time at the film's t = 0 is 16.4 - SW / TA (r22: -0.35 s). With a later SW, v6's
  first camera key is held until about SW - 7.35 s, so put SW near 7 s after the opening line.
- `landKey` and `gradeMatch` are measured inputs, with no tool yet. Take `landKey` from the 2D camera's framing at the hand-off (NOTES r18).
  Take `gradeMatch` as the mean and sd per channel over the centre 900 x 600 of the landed 3D frame and of the 2D frame.
- `make_assets.py` reads the maps from `marion/assets/` only.
- `splice_r22.py` is the r22 splice itself: a film's splice copies its pattern (dive frames, seam frames, then the scene).

## 4. The gate: `tools/check_look_lock.py`

`build_scene.py --borrow` runs (a) and (b) automatically and stops on LOOK LOCK BROKEN or a lint error.

```bash
python3 research/look_lock_stylew/tools/check_look_lock.py --lint marion/scenes-src/<every scene>.js --lint-dive <dive film file>
python3 research/look_lock_stylew/tools/check_look_lock.py --frames                     # local SwiftShader, the 'local' golden moments
python3 research/look_lock_stylew/tools/make_shots.py shots.json marion/scenes/<scene>:<first share frame>:<scene start s> ...
python3 research/look_lock_stylew/tools/check_look_lock.py --mp4 <render>.mp4 --film --shots shots.json   # REQUIRED on every render
python3 research/look_lock_stylew/tools/check_look_lock.py --audio <render>.mp4 --cues cannon=T,impact=T,volley=T,later=T --voice A-B
```

- **(a) Hashes and locked values.** The gate prints **LOOK LOCK OK** or **LOOK LOCK BROKEN: <file>**. It checks:
  - the sha256 of every locked file (the dive block included; kit files with their superseded cloud regions cut out);
  - `BW.LOCK` against `params.blocks`;
  - the smoke3d defaults against `params.smoke3d`;
  - the mix defaults;
  - that no audio override is set in the environment.
- **(b) Lint.** It fails on:
  - a literal smoke config, or a locked key in `BW.smoke`;
  - a wind speed more than 25 % off the locked speed;
  - `BW.volley` / `BW.shot` / `BW.gold`;
  - `K.FOCUS_* =`, a write to `BWGL_CFG.v*` or to `GD.var` (look switches are build-time), or `.gmo` CSS;
  - locked effect sizes: `recoil`, `dust`, `hold`, `back`;
  - the superseded clouds and dive (in film scenes).

  `--lint-dive` checks that a film's dive file holds content only. `landDur` 1.4 and the pins' fades and sizes are locked.
- **(c) Frames.** `--frames` renders the `local` golden moments from throwaway `looklock-*` builds of the test scenes, and the
  `local-dive` moments with `frames18.mjs` (about 30 min for all 20). It checks two tiers:
  1. **Against r22:** SSIM, colour and tone percentiles on the crop and the whole frame. This tier is coarse, because GPU h264 and
     SwiftShader never match exactly. Thresholds are in `lock.json`, calibrated on v2. Measured worst values:
     - m3f: an even colour offset of 3-4 levels (the ledger at 4.0 against a limit of 5.0);
     - the dive: SSIM 0.93, because r22's dive frames went through up to five x264 generations.
  2. **Against `golden/local/`:** the same renderer, deterministic (0.0 on all 20 in two separate runs); a blurred difference of more
     than 3 levels on more than 0.1 % of the crop (or p99.5 over 6) fails. This is the drift detector. v2 drift tests: each one
     passed tier 1 and FAILED tier 2:
     - musket haze alpha 0.30 -> 0.40: 2.4-2.8 % of the crop changed;
     - cannon lobe alpha 0.75 -> 0.60: 1.6 %;
     - the dive's sun direction (-0.7 -> -0.55): 3.8 %.
     One caution: in one of eleven proof stills, the flag image differed by up to 33 levels, and a re-run of the same build gave 0.
     If one still fails tier 2 on a flag only, re-run before calling it drift.
  An owner look test of a changed value runs `--frames --look-test`. That builds the changed look anyway and shows what moved; it is
  never a film check.
- **`--mp4` (required on every rendered mp4):**
  - **Dark-frame detector:** a frame is bad when more than 15 % of its centre pixels (the middle 960 x 540) are within 4 of (26,20,16).
    That is the Chrome compositor checkerboarding seen in the first r21 render. It must find 0.
  - **Flash sync:** every logged shot (`--shots`: [frame, x, y]) must show new bright warm pixels within 90 px on ITS frame. An isolated
    shot, or the first shot of a ripple, must also show none on the frame before. r22: 35 / 35 shot frames (55 logged shots); a test
    clip with a drawn (26,20,16) block and the shots moved 2 frames late FAILS both checks.
  - Without `--film`, the 24 golden frames are also compared (only for renders in the r22 layout; the self-test on r22 is SSIM 1.0).
  - Without `--shots` the gate prints "WARNING: flash sync NOT checked". `tools/make_shots.py` writes the file from the built scenes
    (their `data-shots` + `data-cannon`) and each window's first share frame.
- **Audio.** As v1. r22 = r15: cannon +9.7, impact +5.6, first ripple +4.7, later ripple -0.2 dB vs the voice-only stretch (+-1.5),
  -14.0 LUFS (+-0.3), true peak <= -1.5 dBTP.

## 5. Pilot first (any film over ~5 minutes)

1. Build every scene with `--borrow`: LOOK LOCK OK, lint ok. Lint the dive film file.
2. `--frames`: the kit still renders r22 exactly (PASS).
3. Render a **~60 s pilot window**: the opening dive + seam, a volley and a cannon shot, with the full mix.
4. Run `--mp4 --film --shots` on the pilot (0 dark frames, every flash on its frame) and `--audio` with its cue times.
5. Two critic agents compare the pilot with `golden/` and the r22 clip, side by side at matching moments:
   - the dive at 1 / 4 / 6.3 / 6.6 / 7.0 s from its start;
   - the seam at SW + 0.6 / 1.2 / 1.6 s;
   - smoke at +0.1 / +0.5 / +2 / +5 s;
   - the cannon at +0 / +1 / +3 s;
   - the plaque, THE ARMIES, the ledger and the gold title.

   They judge against r22, never against an earlier film. The plaque and THE ARMIES are the chosen HUD, not missing pieces.
6. Only then render the full film. Run `--mp4 --film` on every rendered window. If any frame is dark, re-render that window with fewer
   workers (r21: WORKERS=2).

## 6. Known polish backlog (NOT applied: each changes the approved look and needs an owner-approved test first)

- (a) One "Nelson's Ferry" (place-label) style across the seam: the dive's v6 `.pl` label and the 2D carved label differ.
- (b) Varied cannon lobe sizes (the 5 lobes read similar).
- (c) An optional 2nd fireball frame. Local snapshots also miss the 60 % second frame that the GPU render shows.
- (d) The effects-only limiter / a voice bypass under a cannon, so the final limiter never pulls the voice down (critic B, v1 (b)).
- (e) The haze lift: the darkest second-volley haze tone from about (110,112,115) to about (140,143,148) (critic A, v1 (a)).

## 7. Open owner decision (not part of this lock)

- v14 soldiers vs the professional unit boxes: this is for the 3D films. Style W uses the unit boxes, so this lock is not affected.

## 8. Who may change the lock: ONLY the owner

- No session may change a locked value, preset, constant or file "to improve it", even if a critic asks. Critics' ideas go to the backlog.
- A change needs an owner-approved test (a clip against r22), then a NEW lock version, in these steps:
  1. Update the code.
  2. Run `check_look_lock.py --relock "owner YYYY-MM-DD: '<his exact words>'"`. It writes v(N+1) and keeps the old version in `history`.
  3. Bump `BW.LOCK.v`.
  4. Re-extract the golden frames (`tools/make_golden_v2.py` as the model) and refresh `golden/local/` with `--frames --save-local-refs`.
  5. Note the change in STYLE_LOCK 2g.

  Never re-lock without the owner's words.

## 9. Files

- `lock.json`: version 2, approvals (+ v1 in `history`), locked files + sha256, `params.blocks` / `smoke3d` / `dive` / `audio`,
  superseded items, frame thresholds.
- `golden/`: 24 r22 stills + `golden.json` + `shots_r22.json`; `golden/local/`: local references (tier 2).
- `tools/check_look_lock.py`: the gate. `tools/make_golden_v2.py`: how the golden frames were cut.
- Code:
  - `marion/kit/js/borrow.js`
  - `marion/kit/js/bwgl.mjs`
  - `marion/kit/build_scene.py --borrow`
  - `research/style_tests/stylew_borrow/dive_v6copy/`
  - `stylew_borrow/tools/plate_track_r22.py`, `opening_seam_r22.py`, `splice_r22.py`
