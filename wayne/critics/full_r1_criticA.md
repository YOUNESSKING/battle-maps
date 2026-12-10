# Full film, round 1, critic A: the look against r22, drift and realism (Anthony Wayne #24)

Film: `wayne/build/wayne.mp4` (12:27, 1080p30). Reference: r22 + `research/look_lock_stylew/golden/`; drift sheet `build/drift_full_r1.jpg`.
Frames: every 2 s from the 720p copy (13 contact sheets `/tmp/claude-0/critA/s0..s12.jpg`), full-res pulls at every suspect beat
(`/tmp/claude-0/critA/hr/A.jpg` Green Spring + Legion, `B.jpg` St. Clair / Paoli / Stony assault / Miamis, `C.jpg`, `D.jpg` seam + hook-c/d cut,
`m2d.jpg` method card 2, `end.jpg` end cards).
Gate taken as given (LOOK LOCK OK, flash 77/77, SOUND LOCK OK, -14.0 LUFS, TP -1.6). Not flagged: the plaque + THE ARMIES HUD (chosen),
OWNER_DECISIONS 12 (the 0.3 s "Summer 1779" ghost at 8.4-8.9 s, still visible at 8.6 s: owner backlog), the dark method-card panels.

## Scores
- **LOOK vs r22: 8.0 / 10.**
  - **Matches r22 / the drift sheet:** the dive, the white-out, the seam brightness, the gold title, the hook-c fireball and its 5-lobe cloud,
    the volleys, the plaque rolls, THE ARMIES, the parchment ledgers (Stony Point, Green Spring, Fallen Timbers), the Netflix archive
    block (headline card, 3D-depth portrait, the British plan, projector frame) and the 3 inserts, the WHAT WOULD YOU DO poll, the end poll
    and a clean tail (plaque and key hidden, subscribe CTA). Sharp everywhere. Night contrast at Stony Point (3:44-4:46) reads well.
  - **Below r22:** boxes crossing / interleaved in two action beats (Green Spring charge, Fallen Timbers contact); method card 2 shows a
    lone empty "3" slot; the British commander's label on a Confederacy box; the Maumee woods change style inside m3c (9:42 -> 9:44) and
    again at the m3d cut (10:35); a few stale keys and faint recap labels.
- **REALISM: 7.6 / 10.**
  - **Right:** Stony Point (the neck on the west, the two abatis rows, the works on the summit, the coves, the north/south columns, the
    centre party, Fleury, capture greyed, 15 / 83 / 20 / 74 / 472 ledger); the Hudson dive (West Point, Peekskill, Haverstraw, King's Ferry);
    Paoli (Grey vs Wayne at night); Green Spring on the James with the Jamestown crossing and the Yorktown cliffhanger; the Maumee flowing
    NE to Lake Erie with the Legion on the NW bank, the tangle across their path and Fort Miamis downstream on the same bank; the
    Confederacy is red, flagless and named "Shawnee - Miami - Lenape - allies" (respectful, no caricature); the ledger gives their losses.
  - **Weak:** the Legion is a ring round Wayne, not the two lines that made the move; the Green Spring charge is a melee, not a line
    halted 70 yards off; St. Clair's defeat sits just west of Pittsburgh instead of on the Wabash headwaters near today's Indiana line;
    "Campbell" is a red (Confederacy-coloured) box outside the fort, so the "closed gate" beat is unreadable.

## Verdict: NO (round 2 needed)
Both scores are under 8.5. Fixes 1-5 alone should lift realism above 8.5 and look to about 8.5. All are content-only re-renders of
m2c, m2d, m3a, m3c, m3d (+ small edits in hook-b, end).

## Pilot fixes: status
| Pilot item | Status |
|---|---|
| F1 plaque ghost | Known, OWNER_DECISIONS 12 (backlog). Still visible at 8.6 s. |
| F2 KF trace over cloud | FIXED (no trace on the in-cloud frames 7.0-7.4 s). |
| F3 cannon cloud pop at 37.17 | PARTLY: at 37.05 a white billow, at 37.3 a dark grey smudge on the gun (soot carried, colour/size does not match). See 9. |
| F4 dust in water | FIXED in the hook; small tan puffs return on the coves in m1d (4:24-4:27). See 10. |
| F5 works on the rock | FIXED (rampart ring from 9.6 s, carried into m1c/m1d/m1e). |
| F6 banner in river | FIXED (0:50 banner on land). |
| F7 bare landing | Acceptable (boxes and abatis at 9.6 s). |
| F8 British flag in hook-c/d | FIXED. |

## Defects, ranked (content fixes)

1. **HIGH (realism) 10:00-10:34, m3c (`scenes-src/m3c.js`), the Legion.** The Legion is a loose ring of ~10 boxes round Wayne's banner
   (10:12, 10:16), then its boxes mix into the red line (10:24-10:32). The move is "front line charge with the bayonet"; Wayne's Legion
   advanced in two lines. **Fix:** on "Legion of about two thousand men" form two parallel blue lines (5-6 boxes each, >= 70 px apart,
   second line ~90 px behind), facing the tangle NE; dragoons (cavalry boxes) on the river flank (SE), the Kentucky mounted volunteers on
   the far (NW) flank; on "charge with the bayonet" only the FRONT line moves into the tangle (stop ~40 px short of the red boxes, then
   `BW.rout` the red); the second line follows; on "swung around the far flank" the mounted boxes arc round the NW end. No blue box may
   pass through a red one.

2. **HIGH (look + realism) 6:53-7:16, m2c (`scenes-src/m2c.js`), the Green Spring charge.** Blue boxes are interleaved with the red line
   (7:00-7:12: blue at both ends and inside the red arc), which reads as a melee. Script: "got within about seventy yards, and stood there
   in the fire for about fifteen minutes". **Fix:** the blue line halts as one line ~70-80 px in front of the red arc (no box crossing),
   one grapeshot blast from the blue gun box on "one blast of grapeshot", then volleys both ways across the gap; red overlaps the blue
   flanks (the danger), not the centre.

3. **HIGH (realism) 10:36-10:47, m3d (`scenes-src/m3d.js`), Fort Miamis.** "CAMPBELL" is a red box in the warriors' line outside the fort
   (red = Western Confederacy in THE ARMIES); the fort is a ~25 px square with no name; the 5 red boxes overlap each other (spacing
   ~30 px). **Fix:** draw Fort Miamis as a bastioned earthwork (same ink trace as the Stony Point works) with a carved "Fort Miamis"
   label on "Fort Miamis"; put Campbell as a banner/pin INSIDE the fort with the 1606 flag (not a red unit box); the warriors stop
   outside the wall at >= 60 px spacing; on "kept the gates shut" draw a closed-gate bar / X on the gate side and the warrior boxes turn
   away west.

4. **MEDIUM (look) 7:45-7:52, m2d (`scenes-src/m2d.js` line 84), method card 2.** The card opens with only a grey "3" slot and an empty
   space where "2" will be (7:46-7:49), so it reads as a missing item; it also covers the Cornwallis banner label and the Yorktown arrow.
   **Fix:** draw a dim "2" placeholder like m1e's card (1:"plan", 2 and 3 dim) or drop the "3" placeholder until line 2 lands;
   set `MC.style.top` so the card sits lower-right (clear of the banner at x 230-290 and the arrow), e.g. bottom third as m1e.

5. **MEDIUM (realism) 8:02-8:31, m3a (`scenes-src/m3a.js`), St. Clair's defeat.** The defeat is drawn ~1/3 frame west of Pittsburgh
   (8:28), i.e. eastern Ohio; it was on the upper Wabash near the later Indiana line, ~280 miles west. No place label. **Fix:** move the
   column + attacker boxes to the longitude of the west end of Lake Erie (south of the Maumee mouth, where Fort Recovery is placed at
   9:18), carve "St. Clair's defeat" or "Wabash" on its words; keep Pittsburgh off-frame right. (Also 9:16-9:30 Fort Recovery: same
   longitude check.)

6. **MEDIUM (look) 9:32-9:44 and 10:35, m3c/m3d, woods style on `maumee`.** m3c opens on the Maumee with dark ink-cluster woods
   (9:32-9:42), cuts at 9:44 to the close framing with painted rounded canopies, and m3d (10:36) returns to ink clusters + spiky pines.
   One region, two woods styles across cuts. **Content fix:** keep m3c's opening and m3d at the same camera scale as the battle
   (painted tier), or dissolve with a continuous camera move instead of a cut. The bake itself is backlog B2.

7. **LOW 0:51-0:55, hook-b (`scenes-src/hook-b.js`), stale key.** "TWO YEARS EARLIER" (Paoli 1777) shows THE ARMIES "the light infantry /
   the Stony Point garrison". **Fix:** subtitles "Wayne's division / Grey's troops" (as m1b), or hide the key for this 4 s beat.

8. **LOW 11:36-11:47, end (`scenes-src/end.js`), the recap labels.** "Stony Point", "Green Spring", "Fallen Timbers" are faint, small
   and appear late as the narrator names them, almost unreadable at feed size. **Fix:** carve each on its word at the normal place-label
   size and keep it 3.5 s; pulse the place.

9. **LOW 37.2 s, hook-d (`scenes-src/hook-d.js`), carried cannon cloud.** The carried soot is a dark grey smudge, not the white billow of
   37.05 s. **Fix:** carry it with the hook-c cloud's look (`BW.soot` -> the same billow preset/alpha used in hook-c, fade 2 s).

10. **LOW 4:24-4:27, m1d (`scenes-src/m1d.js`), dust on the coves.** Tan dust puffs over the north cove water as the columns wade.
    **Fix:** `{ dust: false, trail: false }` on the wading legs (as in hook-d); dust only on the climb into the works.

11. **LOW 2:00-2:08, m1b (`scenes-src/m1b.js`).** The Paoli map opens under "JUNE 1779" and only rolls to 1777 / 20 September at 2:08.
    Acceptable (spoken order), but the 2:10 blue boxes sit clipped on the bottom edge: frame them 40 px higher.

12. **LOW 5:42-5:58, m2a (`scenes-src/m2a.js`).** Blue boxes enter clipped at the top edge for ~16 s while the British column is
    the subject; either keep them fully off-frame until "Lafayette" or fully in frame.

## Owner backlog (look tuning, no scene action)
- B1. OWNER_DECISIONS 12: plaque ghost in the seam (8.4-8.9 s).
- B2. `maumee` bake: two woods tiers (ink clusters at wide scale, painted canopies close); one tier per region would match r22.
- B3. Plaque format mixes single-line month rolls ("JUNE 1779", "AUG. 1794", "DEC. 1796") and two-line year/day rolls ("1794 / 20
  August"); r22 only shows the two-line form. Owner to choose.
- B4. Night musket bursts still read fainter than r22's day bursts (pilot B2).
