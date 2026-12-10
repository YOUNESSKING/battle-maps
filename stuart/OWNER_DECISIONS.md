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
