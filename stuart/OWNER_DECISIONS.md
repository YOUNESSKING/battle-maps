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
