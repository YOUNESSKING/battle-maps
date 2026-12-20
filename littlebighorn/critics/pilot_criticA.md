# Pilot critic A: look vs r22 + realism

Pilots: `littlebighorn/build/pilot.mp4` (57.43 s, 1920x1080, 30 fps; c1 0-18.93, c2 18.93-38.06, c3 38.06-57.44) and
`littlebighorn/build/pilot_k5d.mp4` (25.07 s, Wolf Mountain). Compared with `research/look_lock_stylew/golden/` and `build/drift_pilot.jpg`.
Frames inspected: every 0.5 s across both files (contact sheets), the seam frames 288-323 one by one (plaque crop), and full-res frames at 9.6, 10.0, 10.3, 10.5,
10.7, 11.0, 14.0, 20.0, 25.3, 29.0, 36.7, 39.3, 41.7, 44.3, 48.0, 50.0, 52.0, 55.3 s, plus k5d at 12.0, 13.1 and 23.8 s.

## Scores
- **LOOK (match to r22): 6 / 10.** The locked engine pieces render as in r22: the v6 cumulus, deck, inside the cloud, white-out and emerge; the pocket-watch
  plaque and its roll to "1876 / 25 June"; THE ARMIES; the general banners; the ledger; the wax seal; engine haze and white bursts; the cannon cloud drifting
  away from the target; the vignette. What pulls the score down: (a) the plaque flies off screen during the seam; (b) the maps are much emptier than r22 (no
  roads, no painted towns, no relief, almost no woods), so the 2D frames look like bare felt next to the golden stills; (c) the c3 territory hatch is clipped
  to a rectangle and is brown, not red; (d) small artefacts (pink-washed hit boxes, an orphan glow square, loose blue route strokes in k5d).
- **REALISM: 5 / 10.** The broad geography is right: the village is on the west bank, Custer rides north along the east side, Reno is at the south end in
  the timber, Reno Hill is east of the river on the 26th, and the Belle Fourche and Cheyenne forks wrap the Black Hills. But the ground that explains the
  battle is missing: no bluffs, no Battle Ridge or Last Stand Hill, no coulees. Custer's banner stands outside the warriors' ring. The c2 close-up drops the
  village. The warriors fight in two parallel drill ranks. The k5d "blizzard" is a summer-green map with a few white specks, and red and blue boxes are mixed
  together.

## Verdict: **YES-with-fixes.**
The locked look itself is intact (the gate pass is consistent with what I see). Fixes 1-6 are content and scene fixes. Make them before the full render,
then re-pilot the seam (c1 9-12 s), c2 and k5d.

## Drift sheet (r22 golden vs ours, `build/drift_pilot.jpg`)
- dive_1s0 / dive_4s0: matches r22's camera and clouds. r22's wide map carries roads, labelled towns, dense woods and a coast; ours carries one river, three
  tree clumps and no labels or roads. The flatness is in the map content, not the engine.
- dive_6s6: r22 is inside the cumulus at 6.6 s. Ours is still wide and enters the cloud at about 9 s. That follows from SW 9.6 (r22 SW about 7) and the first
  camera key being held to about 2.25 s. It is acceptable under LOCK 3, but the first 8 s show almost no push: only a slow drift.
- seam_8s6 vs our 11.0 s: r22 lands on a dense painted wood with a road and a carved town name. Ours lands on bare grass with faint tipis fading in.
- volley_0s1 / 0s5 / 2s: tongues, bursts and haze match. The bursts sit on the target boxes, and the hit wash turns the blue boxes lavender-pink.
- ledger / plaque_key_day: the plaque, ledger and key match in style and placement.

## Fixes (most important first)
1. **c1, 9.9-10.7 s (frames 297-320): the date plaque slides up and left off the frame and is gone for about 0.5 s.** At frame 300 it reads "une 1876" at
   y = 0. From about frame 304 to 319 there is no plaque, then the 2D plaque fades in at a larger size (frames 320-330). In r22 the dive's plaque is tracked
   onto the 2D plate's box and grows into it. The date must never disappear (STYLE_LOCK 1c). Fix: re-run `plate_track_r22.py` against c1's actual 2D plate
   box (the dive plaque is drawn about 0.5x the 2D size, so the track must scale as well as move), then re-render the dive frames from SW-1.0 with `PLQ=` and
   re-run the seam. Check frames 295-335 one by one. Release blocker.
2. **All Little Bighorn maps (c1 2D 10.5-18.9, c2, and the lbwide dive): no relief and no living-map detail (STYLE_LOCK 2e/2f).** The east bluffs (Weir
   Point, Medicine Tail Coulee, Calhoun Hill to Last Stand Hill along Battle Ridge, Deep Ravine) and the benches west of the river are flat green. Fix:
   bake painted relief for the bluffs and the ridge into `lbh` and `lbwide` (then rebuild the dive assets from the same base so the seam still matches). Add the
   valley trail and Reno Creek trail as rut roads, the Wolf Mountains/divide relief on `lbwide`, and carved names (LITTLE BIGHORN on its word, as the script
   asks; I saw no carved river name at 17.4 s).
3. **c2, 20-29 s: Custer's last fight has no ground, and the geometry is wrong.** (a) The five blue companies stand in one straight diagonal on featureless
   plain. Place them along Battle Ridge on the new relief: Calhoun Hill (L) at the south end, Keogh in the middle, Last Stand Hill at the north end.
   (b) Custer's banner (about 600,210 px) stands outside and behind the red ring, about 250 px from his men. Pin it on Last Stand Hill at the north end of
   the blue line. (c) The red boxes form two perfectly parallel ranks of 5-6 boxes sandwiching the line: a drill formation (2f: NO block formations). Bring
   them in as irregular groups from the coulees: Gall up Medicine Tail/Deep Coulee from the south-west, Crazy Horse round the north end, Lame White Man up from
   Deep Ravine, staggered over the 20-27 s window. (d) The village vanishes in the close-up, yet it lay just across the river. Keep the tipis visible on the
   west bank in the c2 framing (or pan so the north end of the village is in the frame).
4. **c3, 38.5-43.5 s: the Black Hills hatching is brown, and it is clipped to a rectangle.** Its left and right edges are straight verticals at about
   x 840 and 1080 (full res, 41.7 s). Script and 2c/2d: red hatching for Lakota ground that turns blue on "taken". Fix: hatch in the locked territory red,
   clip it to the Black Hills outline polygon (the 1877 Act's line between the forks), then dissolve to blue on "taken". The blue tint at 44-49 s is also
   clipped to a rectangle: same fix.
5. **k5d, whole scene: there is no blizzard.** The map stays summer green with sparse white specks (12-24 s). The script sources the snow, so show it: a
   snow-light grade (desaturate, whiten the ground about 40-60 % toward snow), denser falling snow streaks driven by wind, and snow on the relief. Keep the
   boxes and the banner readable.
6. **k5d, 11-17 s: red and blue boxes are mixed together.** A red box sits inside Miles's square (13.1 s: red at about 1405,317 half-scale, between the
   blue boxes), and CRAZY HORSE sits on a river line. Put the infantry and the gun on a hilltop as the script says (the relief south-west of "Wolf Mountain"
   is right there; the gun now sits in a creek bottom). Keep the red attackers outside the perimeter on the ridges, 40-60 px off, and move "Wolf Mountain" onto
   that relief.
7. **k5d, 22.5-25 s: two thin blue strokes with no arrowheads.** One runs from the red group's south flank out into empty ground (about 485,910 to
   620,960 half-scale), and one runs north to a lone blue box that slides away unexplained. They read as debug traces. Fix: remove them. If the pursuit is
   meant, draw one proper kit arrow on the blue side with the box, and draw the script's beat: the red boxes drawing off into the snow, moving away and fading
   (now they stay put and only ghost).
8. **k5d, about 19.5 s: Miles's banner disappears mid-fight while his troops are still firing.** Keep it until the red boxes draw off.
9. **c2, 24.9-26.5 s: the BW.hit wash turns the blue boxes lavender-pink** (25.3 s full res). In r22 the hit reads as a white burst plus a brief flash on
   the box. Check that the hit tint is the locked white flash, not a red/blue mix (it could be the hit flash composited over the blue fill at the wrong
   alpha). The same lavender shows on the red boxes in k5d at 12.5 s.
10. **c2, 33-38 s: the wider shot shows the Custer-field red block straddling the river** (top-left, 36.7 s), on the west bank. The Custer field is east of
    the river. Shift the block east of the river line. The block there is again in drill ranks (see fix 3c).
11. **c1, 13-16 s: Reno's arrow points west into the timber, and the village sits far north of where he goes.** Reno crossed at Ford A and rode north
    down the valley at the south end of the village. Bend his arrow north toward the tipis and stop it short of the village, at the timber edge. Shorten
    Benteen's arrow at the bottom-right edge so it is not cut by the frame, or drop it.
12. **c1, 15.5-18.5 s: the "Montana Territory" label floats in the middle of the valley at battle scale.** It labels nothing visible. Move it to the
    wide dive map, or replace it with the carved LITTLE BIGHORN river name on its word.
13. **c3, about 52 s: an orphan glowing beige square with no box in it** (about 400,940 at half scale = 800,1880 full-res logic; the bottom-left quarter of
    the frame). It looks like a box's glow left behind after a move or wipe. Remove it or tie it to its box.
14. **c3, 50-55 s: a red box sits on top of the painted camp/structure cluster west of the Black Hills** (about 690,1700 full res at 50 s). Nothing goes on
    painted towns: offset it by 40 px. The blue "agency" boxes use an unexplained star-wheel symbol, and the three greyed red boxes are identical, although
    the narration splits "dead / in prison / on charity". Give each a small tag, or at least use one consistent explained symbol.
15. **c1 dive, 0-9.2 s: the 7th Cavalry column is static** (flag pins take no times). The script asks for a column crossing the divide. Under the lock, the
    trace on "United States Army" (7.6-8.7 s) is the only motion. Acceptable, but the RC trace overshoots past the column toward the bottom-right edge
    (8.5 s). Trim it to start at the column's rear box.
16. **c1, about 10.3 s (frame 309): a cloud has a hard straight-edged notch** at the right edge (about 1740-1920 x 320-500). That is a cloud sprite or
    seam-warp clip. Check the seam warp's edge mask there. Minor.
17. **Lock conflict to note for the owner (not a defect of this pilot):** the c1 village is drawn as hundreds of painted tipis. 2f says "NO camps", but
    here the village is the subject of the story. Recommend the owner confirms this exception once.
