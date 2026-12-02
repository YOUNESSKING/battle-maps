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
10. **Pilot round 1 (critics A 5/5, B 5/6, both NO)** -> fixes before the full render: script v2 (re-voiced 8 paragraphs, voice A
    spliced paragraph-by-paragraph with `tools/splice_voiceA.py`): "the other half" (hook-2), hook-3 split into hook-3 (the cannon, in the
    pause after "gambled and lost") + hook-3b (the musket waves) because a scene has ONE smoke preset; "urged to attack" (not an order);
    the flashback cut to one sentence (no unsourced "would not be rushed"); "and then be shot by his own men" (it was ~1 h, not minutes);
    the 25,000 figure only once (hook); "The Union plan was to hold on" / Grant "meant to march" (no triple "plan was simple"); m3-1 gets a
    real stake ("an army almost twice his size in open country").
11. **Smoke size**: our volleys fired 24-33 shots from ~20-120 px lines -> one blob 4-5x r22's size. Fix = content only: fire along the
    whole front of the firing boxes (~28 shots per ~300 screen px, as r22's m3f), from where the boxes are at the shot time.
12. **Flash-sync gate**: added `tools/shot_risk.py` (pre-render check of the gate's ripple-first rule) and run it on every scene.
13. **Dive blue units**: the locked dive page draws every box red; blue Confederate units are added as image pins (`kind: flag`,
    `assets/blue_box.png`) through the film file only (no locked file touched).
14. Thumbnail word **HE WAITED.**; titles A (vidIQ 92) / B 93 / C 91 (youtube/youtube_metadata.md).
15. **Critic B round 1 script fixes (fixed-length splice):** br-1 "But Longstreet was just as dangerous on defense."; m2-2 "The Union plan was to stand firm."; m3-1 date
    moved to the front ("On the fourth of May, eighteen sixty-four, ..."); m3-3 "another unfinished railroad bed, just like at Manassas" and
    "his chief of staff, Moxley Sorrel". Re-voiced only these 4 paragraphs, converted to voice A and fitted into their OLD slots (m3-3 atempo 1.012,
    the rest padded with silence); starts unchanged, br-1/m2-2/m3-1 ends shortened; voice_owner.wav still 651.864 s, so no scene timing shifts.
