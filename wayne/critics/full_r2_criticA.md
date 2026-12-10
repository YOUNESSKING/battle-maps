# Full film, round 2, critic A: the look against r22, drift and realism (Anthony Wayne #24)

Film v2: `wayne/build/wayne.mp4` (746.6 s, 1080p30). Reference: r22 + `research/look_lock_stylew/golden/`; drift sheet `build/drift_full_r2.jpg`.
Frames: every 2 s from the 720p copy (13 sheets `/tmp/claude-0/critA2/s0..s12.jpg`); full-res pulls at every round-1 beat and suspect frame
(`/tmp/claude-0/critA2/hr/A..O.jpg`, `cut.jpg` = hook-c/d cut at 36.95-38.0 s, `seq.jpg` = Legion contact 623.4-625.6 s at 5 fps,
`sc.jpg` = m3a every 1.5 s). Gate taken as given (LOOK LOCK OK, flash 78/78, SOUND LOCK OK, -14.1 LUFS, TP -2.1).
Not flagged (OWNER_DECISIONS 13-14, owner backlog): plaque ghost in the seam, Maumee wide/close woods, one-line vs two-line plaque dates,
night musket bursts, ledger text size, the dark method-card panels, the plaque + THE ARMIES HUD (chosen, LOCK v2).

## Scores
- **LOOK vs r22: 8.6 / 10** (r1 8.0). The drift sheet holds through dive, white-out, seam, gold title, hook-c fireball, volleys, plaque
  rolls, ledgers and the archive block. The two action beats that read as melees in r1 (Green Spring, Fallen Timbers) now read as lines.
  Method card 2 sits lower right with dim 2/3 slots like m1e. End recap labels are full carved place labels. Hook-b Paoli beat has no stale key.
  Below r22: the hook-c cannon cloud now vanishes in one frame at the hook-d cut (37.15 s); small edge clips (8:28, 9:16, 10:58).
- **REALISM: 8.7 / 10** (r1 7.6). The Legion is two parallel lines facing the tangle, with the dragoons on the river flank and the
  mounted volunteers arcing round the NW end (10:12-10:32). Green Spring has a blue line halted ~80 px off the red arc, grapeshot from the
  gun boxes, and the red line overlapping the blue flanks (6:58-7:16). Fort Miamis is a bastioned work with the 1606 flag, a carved name and
  a MAJ. CAMPBELL tag. The warriors stop outside at good spacing and turn away (10:38-10:48). St. Clair's defeat is now at ~84.8 W, south of
  the west end of Lake Erie, on the Fort Recovery longitude (8:33 wide; 9:18 Fort Recovery agrees).
  Weak: the St. Clair close-up (8:04-8:27) carries no place name at all.

## Verdict: YES (both >= 8.5)
The remaining items are LOW. Fixes 1-3 are worth a quick content pass if a re-render of hook-d / m3a is cheap. None blocks the film.

## Round-1 fix check
| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | m3c Legion two lines, no crossing | FIXED | 10:12-10:32 two lines + flanks. For ~0.4 s at 10:23.8 the front line overshoots into the tangle band (blue 25-40 px from red, one red pink-flashed) before the camera reframes onto the edge. No box passes through a red one. |
| 2 | m2c Green Spring gap | FIXED | 6:58-7:16 one halted blue line, clear gap, volleys across it, red overlaps the flanks |
| 3 | m3d Fort Miamis / Campbell / gate | FIXED | star earthwork + 1606 flag + "Fort Miamis" (10:38), MAJ. CAMPBELL tag (10:42), gate bar on the W face (10:44, thin), warriors >= 60 px apart, turn away |
| 3b | m3d scorch (villages + cornfields) | FIXED, see 4 | scorch blots + burnt-field patches on "burned the villages and cornfields" |
| 4 | m2d method card | FIXED | 7:46 lower right, dim 2 + 3, clear of the Cornwallis banner and the Yorktown arrow |
| 5 | m3a St. Clair location | FIXED (place) / PARTLY (label) | wide at 8:33 puts it on the Fort Recovery longitude. The 23 s close-up has no "Ohio country" / "Wabash" / river label. See 2. |
| 6 | m3c/m3d woods across cuts | Backlog (OD 13), looks consistent now | 9:32, 9:46, 10:36 all painted canopies on the sheets |
| 7 | hook-b stale key | FIXED | 0:51-0:55 key hidden |
| 8 | end recap labels | FIXED | 11:40-11:46 Stony Point / Green Spring / Fallen Timbers carved at place-label size, readable |
| 9 | hook-d carried cannon cloud | NOT | the grey smudge is gone, but the white billow now pops off in one frame at 37.15 s (cut.jpg). See 1. |
| 10 | m1d dust on coves | PARTLY | 4:26-4:28 tan puffs still on the north-cove shore line and the south-cove edge (smaller than r1) |
| 11 | m1b clipped boxes | FIXED | 2:10 boxes well inside the frame |
| 12 | m2a clipped boxes | FIXED | 5:38-5:56 blue boxes fully in frame with the Lafayette banner |

## Remaining defects (content fixes)
1. **LOW-MED 37.15 s, hook-d (`scenes-src/hook-d.js`), the cannon cloud pops.** The hook-c billow (36.9-37.1 s) disappears in one frame on
   the cut, in the first 40 s of the film. **Fix:** start hook-d with the same cloud preset at the gun box (alpha 0.85 -> 0 over 1.5-2 s), or
   end hook-c's cloud with a 0.5 s fade before the cut.
2. **LOW 8:04-8:27, m3a (`scenes-src/m3a.js`), no place on the close-up.** The ambush plays on blank grass with streams and no name. The
   tag asked for the OHIO on "Ohio country". **Fix:** carve "Wabash" (or "St. Clair's defeat") on its words near the column (3.5 s), and/or
   the carved "Ohio" river name on "Ohio country".
3. **LOW 8:28-8:31, m3a.** Stale echelon ticks ("II") float where the blue boxes were wiped (8:28). Two surviving blue boxes enter clipped
   at the bottom edge and pass under the "600+ KILLED" card (8:30-8:31). **Fix:** remove the ticks with their boxes. Keep the survivors
   above the card or off-frame.
4. **LOW 10:56-11:12, m3d.** The burnt-field patches and two scorch blots sit cut by the top edge. The ruled rectangles read as plain farm
   fields (STYLE_LOCK 2f: no farms/fields) unless they burn. **Fix:** move them inside the frame near the fort. Show them as action (flame +
   smoke on "burned", then charred), not as standing striped fields.
5. **LOW 4:26-4:28, m1d (`scenes-src/m1d.js`), dust on the cove shores.** **Fix:** `{ dust: false }` on every wading/shore leg. Dust only
   on the climb into the works.
6. **LOW 4:04-4:28, m1d, Wayne's banner.** The banner's pole stands on the river just off the south tip of the point, next to the British
   ship. It is defensible (the right column waded), but it reads like the old banner-in-river defect. **Fix:** set the banner on the marsh/shore
   edge of the south cove, 30-40 px inland.
7. **LOW 9:16, m3b.** The Fort Miamis flag pin is clipped by the top edge for ~2 s. **Fix:** frame it inside or hide it until the Maumee shot.
8. **LOW 10:23.8, m3c.** The front line's 0.4 s overshoot into the tangle (fix-check 1). **Fix:** clamp the front-line target 40 px short
   of the red boxes so the camera reframe does not snap it back.

## Owner backlog (look tuning, no scene action)
- Unchanged from OWNER_DECISIONS 13: plaque ghost in the seam (still visible 8.4-8.9 s), Maumee woods tiers, plaque one-line vs two-line
  dates, night musket bursts, ledger text size.
- The m2d method-card slide-in shows the new line's text sliding from below-left for ~0.3 s (7:50). It is the kit animation and the same in
  m1e. Owner to decide if it should snap like r22.
