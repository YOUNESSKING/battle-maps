# Pilot critic A: look / drift vs r22, and realism

Pilot: `buford/build/pilot.mp4` (105.7 s). Compared with r22 (`stylew_borrow_test_r22_share.mp4`), the golden stills and `drift_pilot.jpg`.
Frames checked: every 1 s, the seam at 10 fps (6.6-9.0 s), the volleys at 10 fps (16.8-18.4 s), the cannon at 10 fps (94.4-95.6 s), the dip at 10 fps (68.6-70.2 s), plus full frames at 6.0, 13, 22, 29, 34, 44, 54 and 102 s.

## Scores
- **LOOK (vs r22): 7.5 / 10.** These locked blocks match r22: the dive, clouds, white-out, plaque, THE ARMIES, the gold slam and title (84 s matches `gold_title`), the volley tongues and smoke (17-19 s matches `volley_0s5` / `volley_2s`) and the cannon cloud (95-98 s matches `cannon_1s` / `cannon_3s`). The drift is in the scene content: stray ruler lines, a weak seam hand-off, a bare landing map, a glitchy dip and an unexplained wash.
- **REALISM: 7 / 10.** The big picture is right: Heth on the Chambersburg Pike, Buford dismounted on the ridges, cavalry and infantry symbols, the Willoughby Run label. But the Union line sits in the creek, Herbst Woods and the ridges are missing, the boxes touch at the point of contact, the artillery count is wrong and the cannon shot has no direction.
- **Verdict: YES-with-fixes.** Fixes 1-5 must be done before the full render. With them it should reach 8.5+.

## Fixes (most important first)

1. **Stray ruler lines in hook-d (41-62 s).** A thin white vertical line runs from the top edge of the frame straight into Gettysburg from ~50.5 s to ~61 s, with no label and no arrowhead. It is still on screen when the name slam starts (61-62 s), and it reads as a debug guide. The blue arrow at 41-46 s runs ruler-straight across country, parallel to the road from Gettysburg south to the Union corps but not on it. The red "9 MILES" line (48-50 s) is fine as a measure, but it should fade before the white line appears. Fix: route each march along its real road (the Emmitsburg/Taneytown road for Reynolds and the corps to the south, the Carlisle/Harrisburg road for Ewell from the north), use the kit's sweep arrow with a head, label or name it on its word, and remove it before 60 s.

2. **Seam hand-off, dive to hook-c (6.0-8.6 s).** The 3D pins do not match the 2D landing. At 6.0 s the blue boxes carry the infantry saltire and sit on the town square, and the red XX boxes sit north and west. After landing, Buford's boxes are cavalry slashes in a line on the ridge west of town, and Heth comes in a column on the pike. On emergence (7.4-8.2 s) no box is on screen, and the boxes only fade in at 8.3-8.6 s. r22 `seam_8s2` keeps the plate and the boxes tracked through. Fix in `dive_v6copy/films/buford.json` `pins`: cavalry symbol for Buford, the same map positions as the 2D landKey framing, and the boxes visible from the emerge frame so nothing pops in afterwards.

3. **The landing / hook-c ground is bare, and the Union line sits in the creek (8-31 s).** The 3D world has pine woods and hamlets all round Gettysburg. The 2D close map west of town is an empty green plain, which is a visible content drop at the seam and much emptier than r22's 2D frames. Historically it also lacks the landmarks of this fight: Herbst (McPherson's) Woods, McPherson, Herr and Seminary ridges as painted relief, and the Lutheran Seminary. The Union boxes sit right on Willoughby Run (13 s, 22 s) instead of on McPherson Ridge behind it. In m3g (102 s) the two ridges are only thin brown sticks. Fix: add Herbst Woods, the relief of the three ridges (carved names on their word) and the seminary to the close map. Move Buford's line ~40-60 map px east onto the crest, with the creek in front of it.

4. **Boxes touch or overlap at contact.** At 27-31 s the red boxes sit directly against the blue boxes with no gap (29 s: red/blue pairs touching at x≈440-510 / 1280). One red box sits on the creek at the top of the frame. At 101-103 s two red boxes overlap each other (≈548,592 and ≈1030,575 in 1280 space). Fix: keep about one box width of open ground between the sides, and spread out the overlapping red pairs in the `B.move` targets.

5. **The first cannon shot (m3g, 94.67 s / frame 2840).** The flash is small, has no direction and hits nothing (it comes from a gun box behind the cavalry line). Seven artillery boxes stand east of the line, but Buford had one battery: Calef's six guns, deployed in sections. Fix: show 2-3 gun boxes. Put the firing section forward on the Chambersburg Pike at the McPherson crest, where the first shot was fired. Call `BW.cannon(muzzle, t, aim, {target: <leading Heth box>, impactOff: [...]})` so the r15 fireball points west, with the impact dust on open ground beside Heth's lead brigade. In this excerpt I could not see the "fall back across the creek" either. Make sure the move crosses Willoughby Run visibly before 105 s, or say that it happens later.

6. **Dip between the snap cuts (69.3-69.6 s, frame 2083).** It does not read as intended. For 2-3 frames the screen is near-black, but the Second Manassas label still ghosts on it and the Brandy Station haze ellipse is already fading in. The Brandy-to-Gettysburg transition (74.3-74.8 s) is a different dim-to-dark that keeps the map. Fix: make both transitions identical, either a clean 4-6 frame dip to pure black with every overlay out, or a hard snap cut with no dip.

7. **Brandy Station white blob (69.5-74 s).** A flat, soft-edged white ellipse around Buford's boxes reads as a render smear. If it is meant as morning mist on the Rappahannock (attested at Beverly's Ford on 9 June), lay it along the river as low haze through the locked haze/smoke path. Otherwise remove it.

8. **Full-frame grey wash in hook-c (≈22.0-22.4 s).** The whole frame lifts pale for about 10 frames, between the 7,000 card leaving and the legend coming back. Find the overlay or crossfade causing it and remove it.

9. **Flag clipped by the plaque (32-36 s, 3 July shot).** The Confederate flag is tucked half off screen behind the date plaque at top-left (≈8-40, 40-55 px). Move it inside the frame, clear of the plaque.

10. **Date continuity.** The plaque reads "June 1863" through the dive and the landing (0-10.5 s), although hook-c is 1 July. It then rolls 1 July, then 3 July (32 s), then back to 30 June (37 s, the night). The backwards roll reads as an error unless the narration says "the night before" on that word. Check the `B.at` sync. Year only ("1863") during the dive would follow the year-until-a-day-is-spoken rule.

11. **Mystery banner (52-61 s).** The general's banner shows a "?" silhouette and a "?" name tag, which looks like a missing asset. If it is deliberate (no name before the slam), use the real portrait darkened or backlit with a blank tag, not literal question marks.

12. Minor: the Union horse-holder companion boxes appear at 16-22 s and vanish without explanation. Either keep them on screen until the line falls back, or drop them.

Do not touch: the smoke, cloud and dive constants, the gold title, the plaque and THE ARMIES. They match r22 and the golden stills.
