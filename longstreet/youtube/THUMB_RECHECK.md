# Longstreet #22 thumbnails: re-check (critic 1, round 2)

Checked the rebuilt `thumb_A.jpg`, `thumb_B.jpg` and `thumb_sheet.jpg` against the fixes in `THUMB_CRITIC1.md` and `THUMB_CRITIC2.md` (as listed in
`THUMB_FIXES.md`). References were the same as round 1 (Grant "THE BACK DOOR", Marion A + B). I looked at full size, zoomed crops and a 168x94 strip;
the crops are in `/tmp/claude-0/thumbcrit1/r_*.png`. Title A now reads "| The General Who Smashed Pope at Second Manassas". It no longer repeats the
word, so "smashed" + HE WAITED. asks "how?" (0c item 2). The sheet is current: it shows the new A and B, the feed strip and the 360 px row.

| | Score | Verdict |
|---|---|---|
| A MAIN (Back Door) | **8 / 10** (was 6.5; Grant ref 9) | **SHIP** |
| B Test & Compare (Grand Maneuver) | **8 / 10** (was 7.5; Marion B 8.5) | **FIX** (one blocking item) |

## Round-1 and critic-2 fixes: status
- A portrait halo: gone at 200 % (hair, beard, shoulder). The face is now about 45 % of the height and as large as the TRAITOR? face at feed size. Done.
- A panel seam: the diagonal smoke fade leaves no vertical edge. Done.
- A side reading: POPE'S ARMY now sits on the red blocks and LONGSTREET on the blue wing, so blue cannot read as Pope. Done.
- A arrow: it is now one tapered, grungy sweep out of the blue wing into the red flank. It no longer makes a U-turn or crosses Jackson's line. Done.
- A blocks: they now shrink with distance, are matte, sit in the terrain and form one clean red ladder. Done.
- A scene: the storm sky, the smoke column and the smoke bank read as a battle. The grass fires are gone. Done.
- B payoff: the icon is now the STONE BRIDGE, which is true to the film (Pope crossed it that night). Done.
- B labels: they are out of the timestamp zone (baseline y~632) and no longer touch the portrait. Done.
- B arrow: it is longer and deeper blue. The seal and the payoff are bigger and pulled into the centre, so the middle is no longer empty. Done.
- Both thumbnails: spelling is correct (LONGSTREET / POPE'S ARMY / THOROUGHFARE GAP / STONE BRIDGE / THEN 25,000 MEN STRUCK). There are no flags and no insignia, and the face is fully in frame.

## Blocking issues
**B-1. The "glowing river" reads as a stray second arrow.** It is a thin bright pale-blue line that starts in empty navy at about (410, 365), just right
of the beard. It runs parallel to the move arrow, about 60-90 px above it, and stops at the bridge at about (850, 460). It begins in nothing, it
competes with the real arrow, and at 360 px it looks like a wire coming out of the face. Fix: delete it. Or bring it in from under the portrait at the
left edge (x<=0) and fade both ends over 80 px. Also cut its brightness to about 50 % of the move arrow's (core ~(80,120,180), glow <= 6 px), so the
arrow is the only bright blue shape.

No blocking issues on A.

## Not blocking (optional polish, does not hold the upload)
- A: at 168x94 the muted blue blocks almost disappear against the dark field, while the red ones still read. The arrow still carries the move. If it
  is cheap to do, lift the blue blocks' lightness by about 15 %, e.g. (70,104,165).
- A: the arrowhead tip at about (565, 360) sits about 10 px from the bottom-left corner of the POPE'S ARMY tag (x 558-800, y 297-350). If the tag is
  moved 20 px right, the strike point gets room.
- A: the red band's right edge (x~800-815, y 560-690) is a regular sawtooth, not a torn edge, and it almost touches the coat. Grant's band edge is
  irregular.
- A: the sky has a sunset glow, while the attack came at about 4 PM in late August. Accept it as mood; it fits "held until dark".
- B: the icon shows an intact multi-arch stone bridge. In Aug 1862 the original span had been blown in March and crossed on a repair, so a buff
  could nitpick it. The label is true. It is already in the AI disclosure as a generic bridge.
