# Thumbnail critic 2, round 1: our thumbnails next to the real feed (2026-12-20)

**Files judged:** `thumb_A.jpg` (MAIN, the In The Margins merge) and `thumb_B.jpg` (Test & Compare, the Grand Maneuver navy recipe).
**Film:** "The Lakota Won at Little Bighorn — So Why Did They Lose Everything?"

## How I tested them

The web was reachable, so I tested against the real feed:

- **What I fetched (2026-12-20):**
  - the top YouTube results for "little bighorn", "custer last stand", "sitting bull" and "crazy horse";
  - the 6 latest long uploads from @InTheMarginsTV;
  - their thumbnails, from `i.ytimg.com/vi/<id>/mqdefault.jpg`.
- **Channels in the mock:**
  - **Little Bighorn and Custer:** Quillon, Uncovered, HISTORY ×2, Outlaw Archives, PBS America, Legends of the First Nations.
  - **Sitting Bull and Crazy Horse:** Extra History, Last Hearth, True Old West.
  - **In The Margins:** Saratoga, Union Army, Napoleon's officers, Hitler's gold, Vatican, Lincoln.
- **The mock:** `littlebighorn/youtube/thumb_feed_mock.jpg`. It has a 4×4 Browse grid at 360×202 and three Suggested rows at 168×94. Our tiles have a red frame.

### The feed our tiles land in

**The Little Bighorn search results are warm and loud:**
- sunset prairies, AI-painted warriors and Custers, colour action, big red "NO MERCY", HISTORY logos.
- Sepia and orange tones dominate.
- No other tile uses a real photograph of a Lakota leader.

**The In The Margins tiles are a uniform house style:**
- a dark map with a red route;
- a colour-painted portrait on a red (or yellow) circle;
- a cream-strip caption with **a number on line 1**.

## Scores (/10, target 8.5)

| Criterion | A (MAIN) | B |
|---|---|---|
| Stands out in the feed | 6.5 | 7.5 |
| Instantly clear (who, what, twist) | 6.5 | 6.5 |
| Face pop | 8.0 | 8.5 |
| Caption readable at phone size (168 px) | 8.0 (line 3 is mush) | 7.0 (the thin serif twist line) |
| Copy risk vs In The Margins (10 = safely its own) | **5.0** | 8.0 |
| Would I click | 7.0 | 7.0 |
| **Overall** | **6.9** | **7.3** |

**Neither thumbnail passes yet.**

## A (MAIN): verdict

**Next to Saratoga and the Union Army tile, A is a twin.** It shares all of these with them:
- the same layout and the same red circle on the right;
- the same 2+1 cream strips and the same third line, "WHAT HISTORY LEFT OUT · dates".

**In Suggested beside Margins videos, it reads as "another In The Margins upload".** That cuts two ways:
- It may borrow clicks.
- It is the copy risk the brief warns about. It gives our channel no identity, and it invites "rip-off" comments from his audience, which is exactly the audience we want.

**This is a copy, not a merge.** Our touches are invisible at feed size:
- **The background is not our map.** It is dark blue-grey relief that reads as a satellite map like his, not the painted Style W look.
- **The unit blocks are too small.** They are 6 px confetti at 360 and gone at 168.
- **The "LITTLE BIGHORN" label is unreadable** below 360 px.

**What works:**
- **The real Sitting Bull photograph is the best asset in the whole feed.** It is authentic and stern, and nobody else has it.
- The head breaks out of the circle, and the face holds at 168.
- **The caption is readable at 168.** The words "LOST IT ALL" in red carry the twist.

**What weakens it:**
- **The sepia face on red is lower contrast than his colour paintings.** At 168 the face goes slightly muddy against the red.
- **The middle is dead.** The route arrow ends in empty map. It points at nothing, so the eye gets no payoff (B solves this with the Black Hills).
- **"THEY WON" has no subject or number.** Every winning Margins caption leads with a number ("5,900 SURRENDERED", "1,000,000 WON").
  - "THEY" is vague when the tile sits next to six Custer faces. A viewer may read "they" as the 7th Cavalry.

## B: verdict

**B is more distinctive.** The navy field and the huge cream "THEY WON" separate it from both the warm search tiles and the Margins tiles. The big face on the left pops best of all our options.

**Problems:**
- **The twist line is too weak at 168.** "THEN LOST IT ALL" is a thin Cinzel serif, about a third of the headline's size, and the red on navy has low luminance contrast. The half of the message that matters most is the hardest half to read.
- **The payoff group is unreadable below 360.** The seal, the arrow and the island shrink to a red dot and a green blob, and the labels "LITTLE BIGHORN" and "BLACK HILLS" are unreadable at 168. The island reads as a bush or a hedge, not as sacred land.
- **The middle is empty.** A large navy area sits between the face and the payoff.

## Numbered fixes

1. **Name the winner and use the searched noun.** Change line 1 on both to **"THEY BEAT CUSTER"** (or "268 DEAD · THEY WON" for the number logic). Keep line 2 as "THEN **LOST IT ALL**".
   - "Custer" is the term people search, and it answers "who are 'they'?".
   - Keep the same words on A and B (rule 0c), check the spelling, and log the claim in FACT_NOTES.
2. **Make A a merge, not a clone (the biggest fix).**
   - Use the real painted Style W map: warm parchment and ink, the carved river, the painted relief, graded darker. Do not use the blue-grey satellite tone.
   - Make our unit blocks 3–4× bigger, so 4–6 bold boxes read at 168.
   - Add one of our identity marks, such as a gold hairline frame on the caption strip or a wax seal on the route start, so the tile cannot be mistaken for an In The Margins upload.
3. **Give A's route a destination.** End the arrow on a small, bold Black Hills silhouette, a wax seal "1877", or a big "BLACK HILLS" carved label. The eye should travel from the battle to the loss.
   - The arrow is symbolic. That is fine as long as the label says what it points at.
4. **Make the face pop on A.**
   - Lift the portrait's contrast and warmth, and add a thin cream or black rim between the cut-out and the red circle.
   - Alternatively, make the circle a deeper oxblood so the sepia skin separates from it.
   - Test at 168 px.
5. **B, twist line:** set "THEN LOST IT ALL" in a heavy condensed font (Anton) at about 60–70 % of the headline's height, in a brighter red (#ff3b2f) with a dark outline or shadow. It must read at 168.
6. **B, payoff group:** double the seal and the island.
   - Redraw the island as the recognisable dark-pine dome ("black" hills: near-black green with a gold rim light), not a bright green bush.
   - Drop the "LITTLE BIGHORN" label under the seal. The seal year plus the title is enough.
   - Move the whole group up into the empty navy, closer to the face.
7. **A, line 3:** cut it to "WHAT HISTORY LEFT OUT" (drop "1876-1980", which means nothing to a cold viewer) and set it bigger. If it stays, accept that it is decoration at 168.
8. **A, small label:** delete "LITTLE BIGHORN" in DejaVu Serif. Replace it with a big carved label, or nothing at all; the title carries the place.
9. **Test once more in this exact mock:** rebuild `thumb_feed_mock.jpg` with the fixed tiles. Pass condition: at 168 px, someone who knows nothing can say who won, who lost what, and that this is not an In The Margins video.

## Would I click?

- **Searching "Little Bighorn":** yes for B. It is the only tile with a real Lakota face and a twist. A is a maybe.
- **In Suggested after a Margins video:** A gets the click, but partly because it looks like his. That is the risk.
- **With fixes 1–4, A should reach about 8.5:** it keeps the format signal but has its own face.
