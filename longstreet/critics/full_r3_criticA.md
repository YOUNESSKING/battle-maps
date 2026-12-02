# Full film, round 3 (final), critic A: the look against r22, realism and "cool"

Film: `longstreet/build/longstreet.mp4` (667.9 s). I checked the round-2 items with frames in `/tmp/claude-0/criticA_r3/`.
There is no new drift sheet: none of the locked blocks or the drift-sheet moments changed since round 2, so
`build/drift_full_r2.jpg` still stands.

## Scores
- **(1) LOOK MATCH vs r22: 8.3 / 10** (same as round 2). The locked blocks match r22, and the smoke is at r22's size. The only drift left is
  the woods style changing between the hook and move 1 (deferred re-bake) and banner plates that are small at wide scale (locked).
- **(2) REALISM + COOL: 8.6 / 10** (round 2: 8.4). The Gettysburg label now fits its photo, and the Wilderness lead-in has motion.

## Round-2 items: status
- **R1 FIXED.** At 4:12 the farmhouse photo reads "CEMETERY RIDGE · 3 JULY 1863".
- **R2 FIXED (enough).** Between 516 and 532 s:
  - the camera drifts continuously from the road front down toward the grade;
  - the red boxes step west and back (about 519-523 s);
  - the railroad trace and its label pulse (about 525-527 s).

  There is no dead stretch any more. Starting the brigades' march at "with several brigades" (536.3 s) is correct under STYLE_LOCK 1c.
- **R3 ACCEPTED AS IS.** "Manassas" is spoken at 10.07 s, after the landing, so carving it on its word is the right call. The landing has
  its two Jackson boxes.
- **Gate.** The one flash miss (m3d frame 17598, 4 px against a 5 px threshold) is marginal and not visible at play speed. The dark hits are the
  kit's card panels.

## Remaining items (owner backlog; none blocks shipping)
1. The woods style on the Manassas ground (hook `nva` ink clusters vs move 1 `manassas` soft blobs). Re-bake `manassas` the next time
   move 1 is rendered. This is worth about +0.3 on LOOK.
2. Banner name plates at wide scale are hard to read on a phone. They are locked kit size, so only camera framing can help.

## Verdict: YES, ship.
