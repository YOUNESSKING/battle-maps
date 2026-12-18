# Hancock #26: decisions taken under the owner's pre-approval (brief research/START_BATTLE_26_HANCOCK.md)

Each decision: what, why. The owner pre-approved everything ("start creating, control the quality, and give it all the approval. I want a ready
video."); these are logged so he can overrule any of them.

1. **Pipeline = a copy of `stuart/`** (the newest film in the locked look; itself wayne -> custer -> longstreet): tools (paths repointed to
   hancock/; `finalize_hc.sh`, `render_hc.sh`), kit (`kit/js` + `kit/yt_kit.js` symlinks to marion's LOCKED files), lib, vendor, dive block.
   Stuart's scenes kept as patterns in `scenes-src-stuart-ref/`. Portraits copied from meade/ (hancock, meade, armistead, pickett, early, longstreet,
   gibbon, hunt, pettigrew, trimble, reynolds) and jackson/ (howard); lee, mcclellan, sickles, jackson from stuart.
2. **Sides and flags (Custer #23 pattern):** Hancock and the Union BLUE = kit side `"allies"`, nation `"us"` (the kit reads
   `us_flag_13star.png` = the US 34-star; `tools/flag_dates.py` swaps the 35-star into any 1864+ scene); Confederates RED = side `"british"`, nation
   `"gb"` (`gb_flag_1606.png` = the Confederate battle flag). THE ARMIES names both: "Union" blue, "Confederates" red.
3. **Move 3 = Pickett's Charge, 3 Jul 1863** (the brief's default; it is the searched topic and keeps moves 2-3 on one battlefield map). The
   Spotsylvania Mule Shoe (12 May 1864) gets one line in the ending.
4. **Maps (six slots of the locked builder):** lowcountry = `gwide` (Custer's z11, the dive start), santee = `gettys` (Custer's z14, the dive
   landing on Cemetery Hill), blackriver = `gburg` (NEW z15 battlefield close: Cemetery Hill to the Round Tops, Seminary Ridge), blackmingo = `wburg`
   (NEW z14 Williamsburg), congaree = `penwide` (Stuart's z11 Peninsula), edisto = `east` (Stuart's z8 overview). Brief: `MAP_BRIEF.md`.
   Reusing Custer's Gettysburg dive maps (already in marion/assets) keeps the Gettysburg look consistent with Custer #23 and saves a bake.
5. **Rendering:** local SwiftShader by default (brief: RunPod balance ~$0.50).
