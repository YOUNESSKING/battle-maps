# Full film, round 1, critic A: the look against r22, realism and "cool"

Film: `longstreet/build/longstreet.mp4` (651.9 s, 1080p30). Reference: r22 share + `research/look_lock_stylew/golden/`.
Frames: every 2 s (contact sheets) plus 2-4 fps / frame-exact pulls at every battle moment, in `/tmp/claude-0/criticA_full/`.
**Drift sheet:** `longstreet/build/drift_full.jpg` (24 golden ids: dive 30/120/177/189/198/210, seam 228/246/258,
guard flashes = hook-a volley 611/613, cannon = hook-c 848/878/938, gold title 2100, plaque+key 3300, focus 12420,
volley/haze = br 6576/6588/6633/6723, wipe = m1c 5475, rout = br 6990, ledger = m1c 6000).
The plaque and THE ARMIES are the chosen HUD (not flagged). Confederates blue / Union red are deliberate. Known items (m1a/br/m1c flash
timing, the kit card panels hitting the dark-frame gate) are not re-reported.

## Scores
- **(1) LOOK MATCH vs r22: 7.5 / 10.**
  - Matches r22: the dive at 1 / 4 / 5.9 / 6.3 / 6.6 / 7.0 s (same cumulus, deck, white-out, plaque, ink stamp); the seam's brightness
    curve; the r15 fireball and lobed cannon cloud (hook-c 848/878/938, m1b 4738-4830); the gold slam and gold title; the plaque, the
    watch plaque, THE ARMIES, the ledger; rout splinters; the focus light; the volley tongues + white bursts at +0.1 s.
  - Drifts: (a) musket smoke at +0.5 / +2 s is still about 1.5-2x r22's band (br 6588/6633, m3c 16330: stacked lobes 2-3 boxes deep);
    (b) two different woods styles on the same Manassas ground (hook `nva` ink clusters vs m1a-m1c `manassas` soft blobs);
    (c) m2c's dusk grade carries on through the ledger, the archive and the method recap and turns the wide Chickamauga map sand-brown
    with brown woods (6:29-7:01), a look that exists nowhere in r22; (d) the "toward Washington" arrow is still a heavy dark pipe.
- **(2) REALISM + COOL: 7 / 10.**
  - Good: real attack-halt-fire-recoil waves at Manassas; Longstreet's wing hidden then sprung; Fredericksburg's waves breaking short of
    the wall; the rail journey; the gap at Brotherton; the Wilderness flank along the unfinished railroad, the fire in the woods.
  - Weak: an archive shot that slides off its picture (10:07-10:11), Fredericksburg shown under "30 August", a 20 s static stretch in
    m3c and ~16 s in m3a, the Chickamauga column drawn as an 8-box single-file "train", an empty landing frame after the dive.

## Pilot defects: status
- Pilot 1: D1 blur FIXED; D2 smoke MOSTLY FIXED (see fix 6); D3/N8 landing frame STILL EMPTY (8.2-8.6 s: no unit, no label; fix 8);
  D4 FIXED; D5 FIXED; D6 FIXED; D7 FIXED; D8 FIXED inside the hook (but see fix 7 for hook vs move 1); D9 plaque FIXED.
- Pilot 2: N1 upside-down label FIXED (35.5 s reads bottom-left to top-right); N2 cannon now fires at 28.27 s and lives ~3 s with the
  r22 1 s / 3 s states: FIXED; N3 aim FIXED; N4 smoke reduced (see fix 6); N5 trails FIXED (11 s clean); N6 key dip FIXED;
  **N7 arrow NOT FIXED** (25.4-26.6 s, fix 5); N9 smudges acceptable.

## Fixes (highest impact first; all content-only)

1. **10:07-10:11 (m3d window, archive insert `m3-6`): the Longstreet portrait slides off the bottom of the projector frame and the shot
   ends on ~2 s of blank paper with a hair (10:10 = forehead only).** `archive_inserts.json` `m3-6` uses `focus: [0.5, 0.2]` on a
   portrait-format image (809x1024), so the "in" move travels toward the empty top of the card. Fix: `focus: [0.5, 0.42]` (the face) and
   keep `move: "in"`; check a still at the first and last frame of the insert before re-render. Phone viewers will read this as a broken edit.
2. **3:34-3:40 (br, 214.6-220.5 s): Fredericksburg's map, units and first volley play under the plaque "1862 / 30 August";** it rolls to
   13 December only at ~220.5 s, after the first volley (219.1 s). Fix in `br.js`: at frame 0 set the plaque to the month-less
   `BW.date("1862", 0, null, true, { month: "1862", day: "" })` (year only until a day is spoken), then roll to 13 December on
   "thirteenth of December"; or hold the first volley until after that word. No Fredericksburg frame may show 30 August.
3. **8:36-8:56 (m3c, ~516-536 s): ~20 s where nothing moves** (the same boxes, camera near still), right after the 17 s "WHAT WOULD YOU
   DO?" card (8:18-8:35, m3b2). Together ~37 s of near-static map in the climax move. Fix in `m3c.js`: start the flank brigades' march
   along the unfinished-railroad cut (the cream line at the bottom) on the first sentence about the road, with `B.move` in 3-4 legs,
   the camera drifting with the head of the column (one `_camH` key every ~4 s), and a focus on the cut; in `m3b2.js` let the Union
   boxes on the Plank Road keep pressing west (2-3 short moves) under the card instead of freezing.
4. **6:29-7:01 (m2c, after "until dark"): the dusk light stays on through the ledger, the archive and the method-card recap, and the wide
   pull-back at 6:52 turns the map sand-brown with brown woods** (12420 in the drift sheet: no r22 frame looks like this). Fix in
   `m2c.js`: end the dusk with `LIGHT("day", T_UL - 0.6, 1.2, ...)` (or whatever the day preset is called in the scene's LIGHT helper)
   before the ledger, so the ledger and the "hit one point" recap sit on the normal green grade.
5. **25.4-26.6 s (hook-a, "toward Washington"): the retreat arrow is still a ~20 px dark-red pipe with no visible head running off frame
   (pilot N7).** Fix: width `AW(4.5, ...)` (half), end the arrow on screen west of Centreville so its head shows, and keep the three
   retreating boxes one box-width apart.
6. **Musket smoke at +0.5 / +2 s is ~1.5-2x r22** (br 219.6 / 221.1 s: four lobes stacked 2-3 boxes deep between the lines; m3c 544.3 s;
   m1a 105.5-113.8 s). The preset is locked, so reduce it by content: in `br.js`, `m1a.js`, `m3c.js` cut each ripple's shot count by about
   a third (e.g. 28 -> 18) or spread the same shots along the whole front instead of 3 boxes. Pass: +0.5 s whitish area 1.0-1.5x
   `volley_0s5`, +2 s a band about one box deep.
7. **1:35 cut (hook-d -> m1a): the same Manassas ground changes from dark ink-cluster woods to soft green blobs** (compare 0:44 and
   1:38). Fix: either open m1a on a slow push from the `nva`-style framing so the change reads as a zoom, or (better) bake the `manassas`
   map's woods with the same woods style as the `nva` bake used by hook-a/c/d (content: the map bake, not the kit). Same note, weaker,
   for br vs r22: r22's woods are dense individual crowns, ours are flat blobs.
8. **8.2-8.6 s (dive landing / hook-a): still an empty field with only the cream trace** (pilot D3/N8). r22 lands on its two markers and
   "Nelson's Ferry". Fix in `hook-a.js` + `dive/films/longstreet.json`: two blue column boxes already on the landed framing from SW+1.4
   (no trails) and the carved "Manassas" label at the landing.
9. **5:30-6:00 (m2b): "eight brigades ... in a deep column" is drawn as 8 boxes in one single-file row** (334 s), which reads as a train,
   not a hammer; historically Hood's column was about 2-3 brigades wide and 4-5 lines deep. Fix in `m2b.js`: form the column 2 wide x 4
   deep (box spacing ~1.1 box) on "one behind the other", aim its head at the Brotherton gap; keep the 8 BRIGADES card.
10. **2:26-2:30 (m1b, "ordered a pursuit"): the pursuit arrow is a thin red hairline with a pin head that starts in empty field and no
    unit follows it.** Fix: start it at a red box near Pope and march that box 60-80 px along it (`B.move`) as it draws; or drop the arrow
    and show the pursuit as the move alone.
11. **Banner name plates at wide scale are ~8-10 px tall and unreadable on a phone** (Longstreet at br 219-233 s, Thomas/Longstreet at
    6:52-7:01, Hancock 7:02-7:40). Fix: push the camera in 15-25 % on those beats, or show the banner only on the closer framings.
12. **3:02 (m1c, 182.3 s): the carved "Groveton" runs into Longstreet's banner.** Move the banner ~60 px west/south or the label
    ~80 px east.
13. **3:50-3:53 (br): the "~14 ASSAULTS" card covers and clips "Frede-ricksburg".** Move the card down 120 px or fade the town label
    under it.

## Target: what lifts each score to 8.5+
- **LOOK 8.5+:** fixes 4, 5, 6 and 7 (one ground look per place, no sand-brown dusk recap, r22-sized smoke, a light arrow); fix 8 so the
  seam lands on content like r22; the drift sheet's volley rows then match r22's band.
- **REALISM + COOL 8.5+:** fixes 1, 2, 3 and 9 (no broken archive, correct date, the Wilderness flank march shown as action, the deep
  column as a real hammer), plus 10-11 so every beat reads on a phone.

## Verdict: NO (not yet)
No systemic lock drift: the locked blocks (dive, seam, cannon, flashes, HUD, gold title, ledger) match r22. But fix 1 is a visibly broken
shot and fix 2 a wrong date over a battle; both are 5-minute content edits. Do 1-4 (+5 if m1a/hook-a is re-rendered anyway), re-render
m3d's archive insert, br, m2c and m3c/m3b2, re-run `--mp4 --film --shots`, and the film is shippable.
