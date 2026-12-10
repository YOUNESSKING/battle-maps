# Stuart #25: decisions taken under the owner's pre-approval (brief research/START_BATTLE_25_STUART.md)

Each decision: what, why. The owner pre-approved everything ("I'm very busy and I want it approved. I want it ready."); these are logged so he
can overrule any of them.

1. **Pipeline = a copy of `wayne/`** (the newest film in the locked look; itself custer -> longstreet): tools, kit (`kit/js` + `kit/yt_kit.js`
   symlinks to marion's LOCKED files), lib, vendor, dive block. Custer's scenes (Civil War cavalry, Confederate flags) are kept as patterns in
   `scenes-src-custer-ref/`, Wayne's in `scenes-src-wayne-ref/`. Portraits/flags copied from custer (stuart, lee, sheridan, gregg, custer, the First
   National 13-star `csa1_13_flag.png`, US 34/35-star), jackson (jackson), meade (hooker, sickles), sherman (hampton).
2. **Sides and flags (Longstreet pattern):** Confederates (Stuart) BLUE = kit side `"allies"`, nation `"sc"` holding the First National (Stars and
   Bars, 13 stars: STYLE_LOCK 2f item 1 allows only the Stars and Bars for Confederates; the brief allows "First National as appropriate"); the Union
   RED = side `"british"`, nation `"gb"` holding the US 34-star (35-star swapped in by `tools/flag_dates.py` for scenes after 4 Jul 1863: Yellow
   Tavern 1864). THE ARMIES names both sides so the colour swap is clear.
3. **RunPod at start:** balance $1.382, pod list empty. Budget $1.0 or less; floor ~$0.3 (then render locally).
4. **Maps (six slots of the locked builder):** lowcountry = `penwide` (z11 Peninsula, the dive start), santee = `rich` (z14 Richmond - Chickahominy -
   Mechanicsville, the dive landing), blackriver = `ride` (z12, the Ride around McClellan + Yellow Tavern), blackmingo = `chanc` (z14 Chancellorsville),
   congaree = `brandy` (z13 Brandy Station), edisto = `east` (z8 overview Virginia - Pennsylvania for Gettysburg). Brief: `MAP_BRIEF.md`.
5. **Move 2 = Chancellorsville** (FACTS_A: Catlett's Station is a second night raid too close to move 1, with weak sources: no prisoner count, the
   "$350,000" is unsourced). Move names 1 THE RIDE, 2 THE GUNS, 3 THE HILL; method card THE STUART METHOD: KEEP GOING · MASS THE GUNS · HOLD THE HILL.
   Hook human detail = the Union pursuer was his father-in-law (Philip St. George Cooke). Ending: Gettysburg (balanced: discretionary orders,
   blocked by the Union army, "historians still argue") + Yellow Tavern.
6. **Script v1.1** after FACTCHECK_C (0 WRONG, 9 HEDGE applied). Narration 755.2 s (12:35) + 16 s tail. The stakes frame is 13.3 s and the promise
   ("all the way around the Union army ... They lost one man") lands at ~25-32 s (Wayne's pattern; critic B passed it). Archive: LoC only (Commons
   429); no PD print of the ride exists, so m1-8 has no insert; the Forbes "Brandy Station" sketch is signed Rappahannock Station 1864, so m3-6 uses
   Stuart's 1863 photograph instead; e-2 gets the Frank Leslie's Yellow Tavern print (1864).
7. **Opening:** dive file `dive/films/stuart.json` SW 7.4, K 2.0 (no void above penwide, checked on the local dive frames), landing 8.8 s on the
   Union lines east of Richmond while "a hundred thousand men" is spoken; "Richmond" itself is spoken at ~12.6 s (the ring pulses on it in 2D). The
   dive stamp is LOSING ITS CAPITAL (spoken words). Dive frames rendered locally (frames18.mjs, ~6 min), plate track + PLQ re-render >= frame 192,
   seam, splice: 192 dive + 78 seam + 718 scene frames. Known: ~0.3 s plaque ghost at the hand-off (= Wayne's backlog item, locked seam code).
8. **Pilot** (hook-a + hook-c + hook-d, 0-55.67 s; one RTX A4000 SECURE pod after SUPPLY_CONSTRAINT retries, WORKERS=1, ~$0.04): LOOK LOCK OK,
   0 dark frames, flash sync 12/12 (PASS). Audio: cannon +8.4 (r22 +9.7) ok, impact +6.3 ok, first ripple +2.7 (r22 +4.7, gate FAIL by number:
   our volleys fire in voice pauses so the locked voice-duck does not act = Custer decision 15 / Wayne 9; mix unchanged), later ripple +0.1 ok,
   -14.1 LUFS, TP -1.8 dBTP. render_st.sh lesson: render_pod_bw.sh downloads with relative paths from research/runpod -> pass an ABSOLUTE OUT.
9. **Pilot critics: A 7.5 / 6.5 YES-with-fixes, B 7.5 / 7.5 YES-with-fixes, stakes line PASS** (`critics/pilot_critic*.md`). Hook fixes applied
   (army as staggered corps east of Richmond, Porter north of the Chickahominy, boxes in at SW+0.9, Richmond clear of THE ARMIES, hook-c volley
   along a 3-box front, pursuers held back, FATHER-IN-LAW stamp on its word, COOKE on its word). Not changed (locked): the second report inside the
   locked cannon sample `cand1_hit.wav` (~2.7 s after the shot, B1) and the cannon cloud lifetime (B2): sound/smoke lock, owner backlog; the
   seam's plaque ghost (B7). Body scenes rendered in parallel with the hook fixes (both critics said YES for the full render).
10. **Thumbnails round 1:** critic 1 (vs references) A 5.5 / B 6.5, critic 2 (vs competitors) A 7.8 / B 6.7. Round-2 fixes: no white X on red blocks
    (it read as the Confederate battle flag on Union units), McClellan's army as a dense mass, 2 tags, warm fade behind the portrait, B sub-line
    "100,000 MEN" larger, bridge feathered, label clear of the duration badge. vidIQ A 81, B 56.
11. **Full film v1** (26 scenes on 3 RunPod pods, WORKERS=1; renders_full/): 12:51 (755.2 s narration + 16 s tail). Gate: LOOK LOCK OK + lint,
    flash sync 100/100 (181 logged shots), dark-frame hits 12 = the name-slam dim (hook-b) and the method-card panels (checked by eye, as Longstreet /
    Custer / Wayne), SOUND LOCK OK, -14.1 LUFS; true peak came out -1.0 dBTP -> the final true-peak limiter on the master's audio only (Wayne decision
    14: alimiter 0.76, video stream-copied) -> TP -1.9 dBTP. RunPod after the full render: balance $0.560 (spent $0.82; budget $1.0, floor ~$0.3):
    from here, re-renders go LOCAL (SwiftShader) unless tiny.
12. **Full film round 1: critic A 7.8 / 7.6 NO, critic B 8.0 / 8.0 NO** (stakes PASS). Archive fixes (re-assembly only): the m2-7 insert moved to
    m2-8 (it hid the reunion), the m3-6 insert moved to m3-7 "Richmond papers mocked" (it hid the climax), background shot lengths 2/8.5/6/3.73 s so
    the Harpers Ferry label lands on its words. Scene fixes in two agents (F1: m1d night snap + volley in the pause, e1, e2, end, hook-a;
    F2: Fleetwood Hill relief, H. B. McCLELLAN tag, Brandy cloud shadows halved, Hazel Grove clearing, m2c night, m3e method card). One pod batch.
13. **v2 (round-1 fixes):** 15 scenes re-rendered: m3c, m3d, m2e, m3a on one RunPod pod (A4000 community, terminated, list empty; balance $0.508,
    total spend $0.874), the other 11 LOCAL (SwiftShader, ~11x real time: hyperframes render --workers 2; the local look matched the pod render on a
    side-by-side frame). A container restart stopped the local queue once; it was resumed from the last finished scene. hook-a's opening kept the
    seam computed from the pod render (its first 9 s are unchanged; a re-fit on the local render drifted to -105 px). Gate: LOOK LOCK OK, flash
    100/100, dark hits = name-slam dim + method-card panels, SOUND LOCK OK, -14.1 LUFS, TP -1.7 dBTP (final limiter).
14. **Full film round 2: critic A 8.6 / 8.4 NO (by 0.1), critic B 8.7 / 8.5 YES** (stakes PASS). Last fix round (10 scenes, rendered LOCAL to stay
    under the $1.0 budget): end (1862 boxes out before the recap banners; the three method items together >= 2 s), Fleetwood Hill as a slim N-S
    ridge (m3a-m3e), m3b volley out of "they stopped", e1 Harrisburg in frame, m2f dusk capped, sub labels, m2a push arrow + Sedgwick on its words.
    Declined: B's m3-7 insert swap to the Forbes sketch (it is Rappahannock Station 1864, not Brandy Station). Milestone merged to main (PR #172).
15. **Round 3 (last): critic A 8.7 / 8.6 YES, critic B 8.8 / 8.6 YES** (stakes PASS). Final: 12:51, flash 101/101, SOUND LOCK OK, -14.1 LUFS,
    TP -1.7. Thumbnails after 3 rounds: A 8.2 / 8.5, B 8.2 / 8.6 (just under 8.5 vs the published references: the red blocks still read a little
    like stickers next to Grant's painted army; owner backlog). Gofile https://gofile.io/d/X9UXrjrt (md5-verified). RunPod total $0.874 (balance
    $0.508), pod list empty. Publish recommendation: Wednesday 2026-12-16, 14:00 UTC, 3-4 days after Wayne (planned Sat 12-12), IF Wayne / Custer /
    Longstreet did not flop (CHANNEL_LOG has no numbers yet); otherwise hold until the channel is hot again.
