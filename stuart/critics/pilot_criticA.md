# Stuart #25 PILOT: Critic A (look and drift vs r22, realism, "cool")

Pilot: `stuart/build/pilot/pilot.mp4` (55.7 s). Drift sheet: `stuart/build/drift_pilot.jpg`. Compared against r22 `golden/*.png` at the LOCK section 5 moments. Scratch frames are in `/tmp/claude-0/critA_pilot/`.

## Scores
- **LOOK vs r22: 7.5 / 10.** The dive, the white-out, the cannon fireball, the plaque and THE ARMIES all match r22. The seam landing and the hook-c volley fall below r22.
- **REALISM: 6.5 / 10.** The Chickahominy and the Day 3 geography are right. The Union army layout is wrong in the two wide hook shots.
- **VERDICT: YES for the full render, on condition that fixes 1-4 go in first.** They are all content-only. Re-check them on a re-cut pilot or on frames.

## What matches r22 (keep)
- **Dive 1 / 4 / 6.3 / 6.6 / 7.0 s (+0.4 s offset).** The cumulus, the stamp moment (LOSING ITS CAPITAL is the counterpart of ONE ROAD), the push, the in-deck stage and the flat ivory white-out all track r22.
- **Cannon at 19.0 s (frame 570).** The fireball is on its frame and the same size and colour as `cannon_flash`. The +1 s cloud has 5 lobes round the gun (`cannon_1s`). At +3 s it has drifted east, away from the blue target.
- **HUD.** The cream plaque rolls JUNE 1862, then JUNE 1862 / Day 2, then Day 3. THE ARMIES subtitles change per scene. The cards (100,000+, 1,200 RIDERS, 100+ MILES IN 3 DAYS, 1 MAN LOST) are in the r22 card style and land on their words.
- **Day 3 (41-55 s).** The flooded Chickahominy shimmer, the carved river name on its word, the X on the gone bridge and the riders arriving from the north all look strong. This is the best-looking stretch.

## Fixes, ranked by impact

### 1. HIGH (look + story): the dive lands on empty ground (about 8.4-10.0 s)
- **What.** r22's `seam_8s2` / `seam_8s6` land on a busy frame: woods, river, the Nelson's Ferry label and units. Ours lands on a bare green field with one copse. There are no units and no name for about 1.5 s. The red line appears only at the right edge around 10 s.
- **Also.** In the dive, the red corps pins vanish at about 6.4 s, before the cloud deck. The fall is onto Richmond with only the blue boxes and a US flag pin. So the "army so near" is missing exactly while it is spoken.
- **Fix: `stuart/scenes-src/hook-a.js`.** Bring the RC/BC fade-ins forward from `SW + 1.6 / 1.7` to `SW + 0.9` (under the last stratus), so the landing frame shows the two armies.
- **Fix: `dive/films/stuart.json`.** Keep the red pins until the deck (about 6.9 s), as r22 keeps its boxes until they fade under cloud at 6.6.
- **Pass.** The frames at 8.6 s and 9.0 s show the red line and the blue line.

### 2. HIGH (realism): the Union corps sit inside Richmond in the loop shot (24-33 s)
- **What.** In the Peninsula pull-out, the four red XXX boxes (`WR` wa/wb/wd) and the two blue XX boxes (`WB`) are stacked on and beside the city, interleaved red/blue/red. At the 16:9 frame, McClellan's army reads as *in* Richmond. It does not read as 6-9 miles east, astride the Chickahominy.
- **What else.** Porter (`wc`, 1290,650) sits on the river line, not clearly north of it.
- **Fix: `stuart/scenes-src/hook-a.js`.**
  - Move `WR` east and north-east, along the true R&YR line toward Fair Oaks and Bottom's Bridge. Leave at least one box width of clear map between Richmond and the first red box.
  - Put `wc` clearly north of the Chickahominy, toward Mechanicsville / Beaver Dam Creek.
  - Hide `WB` in the loop shot (the blue rider is the blue side). Or set one blue box just east of the city, so the order west to east reads city, blue, river, red.
- **Pass.** At 26 s Richmond's ring area has no box on it, and one red box is clearly across the river.

### 3. HIGH (look): Richmond is jammed into the THE ARMIES corner (12.6-23 s)
- **What.** On "the church bells of Richmond" the gold ring pulses on a city half cut off by the bottom-left frame edge. The "Richmond" name is clipped or covered by THE ARMIES key (13.3 s, 22 s: "...ichmond").
- **Fix: `stuart/scenes-src/hook-a.js`.** Shift `CRI` (and the hook-2 widen frame) so the city sits at about x 22-28 %, y 60-65 %, clear of the key (for example `PP(1030, 1060)`). Or step the legend out from 12.4 to 14.0, as STYLE_LOCK 1c allows for one big moment.
- **Pass.** The ring and the full "Richmond" name are fully visible, with no overlap with the key.

### 4. MEDIUM-HIGH (realism + look): the Union line is a picket fence, Porter is off frame (11-23 s)
- **What.** Eight identical XX boxes are in an evenly spaced vertical file (`RC` r1-r8, x 1600-1760, 90 px steps), running off the bottom edge. It reads as a drill formation, not an army astride a river.
- **What else.** Porter's three boxes (p1-p3) are clipped at the top edge in every hook-2 frame. The "one north of the river" fact is invisible.
- **Fix: `stuart/scenes-src/hook-a.js`.**
  - Group RC into four clusters of two (the corps: Sumner, Franklin, Keyes, Heintzelman), staggered in depth (x jitter of about 40-80 px, gaps between corps). Drop r8 off-frame.
  - Lower p1-p3 by about 120 rich px, or widen the hook-2 framing. That way Porter shows north of the swamp band with both edges in frame.
- **Pass.** At 20 s, Porter's boxes are fully on screen above the river, and the south line shows four groups.

### 5. MEDIUM (look vs r22 `volley_0s1` / `0s5`): the carbine volley is one blob (36.6-37.2 s)
- **What.** r22 shows per-muzzle tongues and white bursts along a firing line. Ours fires from one box (the third blue X): one flash, then one smoke mass. The two other lead boxes stay silent.
- **Fix: `stuart/scenes-src/hook-c.js`.** Fire the musket preset from the two front boxes, using the same preset and auto-aim. Stagger the muzzles about 2-3 frames apart, aimed at the red squadron. Content only: the shot list and times.
- **Pass.** The frames at 36.7 s and 37.1 s show two or more muzzle jets.

### 6. MEDIUM: Day 2 debris and a basemap jump in the pull-out (39.5-40.6 s)
- **What.**
  - Grey and red rout pieces, a US flag pin and a smoke wisp from the Day 2 fight are still on screen under the Day 3 plaque at 40.0 s.
  - The camera pulls out to the darker wide basemap (pine and brown clumps). "...mond" is clipped at the left edge.
  - The blue column teleports from top-left to bottom-right, and no Union army is shown on the wide map.
- **Fix: `stuart/scenes-src/hook-c.js`.**
  - Fade the rout pieces, the flag and the smoke by 39.3 s.
  - Draw a short blue ink trace (Old Church, Tunstall's, Talleysville) during the pull-out, so the jump reads as a ride.
  - Or cut straight to the Day 3 close-up and skip the wide.
- **Pass.** No Day 2 pieces show after 39.4 s, and the column's move is traced.

### 7. LOW: the plaque format flips within a second (33.0 to 34.0 s)
- **What.** The one-line "June 1862" plaque at the start of hook-c turns into "JUNE 1862 / Day 2".
- **Fix: `stuart/scenes-src/hook-c.js`.** Start the scene on the two-line plaque.
- **Also (STYLE_LOCK 1d, day-by-day dates).** Use the real dates, as r22 does ("12 May"): "13 June" for the charge at Linney's Corner, "14 June" for the Chickahominy (FACT_NOTES lines 22-26).

### 8. LOW (realism): Cooke is glued to the rear of the column (49-55 s)
- **What.** The COOKE lead box nearly touches the last blue box. That reads as contact, but Cooke trailed by hours.
- **Fix: `stuart/scenes-src/hook-d.js`.** Hold the red column 2-3 box lengths back. Keep the TAG on the lead box.

### 9. LOW: the flags read alike at the wide scale
- **What.** Under Lee's banner and on the wide pins, the First National (red/white/red, blue canton) reads almost like the US pin at small size.
- **Fix: `stuart/scenes-src/hook-a.js`.** No look change. Keep the two pins well apart (the sc pin west of the city, the gb pin east of the river) so position tells them apart.

## Not counted (already logged or locked)
- The plaque ghost at the hand-off (8.4-8.9 s): locked seam code, on the owner's backlog.
- The dive's flag pins from frame 0: locked format.
- Blue Confederates and red Union: deliberate.

## Earlier critic defects: not repeated
- No trace on solid cloud: the "union advance" trace has finished before the deck.
- No cannon-cloud pop at a cut.
- No dust on water: the Day 3 riders are on the road.
