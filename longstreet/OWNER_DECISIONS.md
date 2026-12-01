# Longstreet #22: decisions taken under the owner's pre-approval (brief research/START_BATTLE_22_LONGSTREET.md)

Each decision: what, why. The owner pre-approved everything ("give it my approval for everything"); these are logged so he can overrule any of them.

1. **Hook = Second Manassas (move 1's story), not Gettysburg, not the Wilderness wounding.** Stakes: Lee splits his army in front of a bigger
   enemy; the promise (the hidden 25,000 smash Pope) spoken by ~17 s; back into the danger (Jackson pinned on 29 Aug); the turn = the general
   who refuses to attack; human detail = three children lost to scarlet fever in Jan-Feb 1862 (FACTCHECK_A, Hollywood Cemetery dates).
   Never "warned Lee" / "blamed" / "Old War Horse" (copycat angle).
2. **Move names:** 1 THE WAIT (Second Manassas), 2 THE GAP (Chickamauga), 3 THE HIDDEN ROAD (the Wilderness). Method card:
   WAIT FOR THE MISTAKE · HIT ONE POINT · FIND THE HIDDEN ROAD.
3. **Bridge** between moves 1 and 2: Fredericksburg (Marye's Heights, "defence first") as one map scene + Gettysburg as ONE archive beat
   ("by his own account he urged Lee to swing around the flank"; neutral, no blame).
4. **Set-up -> pay-off:** Grant's wedding (background) -> Grant is the enemy in the Wilderness -> Grant's friend after the war (ending).
5. **Politics:** one human line after the war ("stayed friends with Grant, many old comrades never forgave him"); no party name, no Lost Cause.
6. **Chickamauga** wording matches our Thomas film (the Wood order verbatim, quarter-mile gap, ~10,000 in 8 brigades, a third of the army,
   16,170 / 18,454, "bloodiest battle in the West"). Unverified "nearly captured by pickets" story NOT used.
7. **Maps** (Style W, baked with the Marion kit pipeline copied to longstreet/kit): `nva` (z10 wide), `manassas` (z13, the dive landing,
   8x inside nva), `fredsburg` (z14), `wilderness` (z14), `chicka` (z13), `southeast` (z8, the rail journey). The unfinished railroads are
   baked as a pale graded bank (new `rails` key in our make_m copy: kind "grade"); working railroads as iron lines with ties.
8. **Locked builder reused unchanged:** `longstreet/kit/build_scene.py`, `yt_kit.js` and `js/` are symlinks to `marion/kit` (the gate hashes
   them there). The builder's map-name regex only knows Marion's six names, so `tools/map_slots.py` writes Marion-named projection files
   (`assets/lowcountry.json` = nva, ...) whose `name` field is our real map name: GD.maps gets our maps without touching a locked file.
9. **Length:** ~1,700 words, ~12 min (brief: ~12-14 min).
