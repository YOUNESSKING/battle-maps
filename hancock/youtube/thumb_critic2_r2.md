# Hancock #26 thumbnails: critic 2, round 2 (vs the COMPETITORS in the feed), 2026-12-18
Mock feed: `hancock/youtube/thumb_feed_mock.jpg` (watch-page sidebar at 168x94 with A, then with B, a competitors-only column, and a 360x202 home-grid row for each, built from the real mqdefault thumbnails).
Competitors pulled from YouTube search pages ("pickett's charge hancock", "armistead hancock gettysburg", "winfield scott hancock"), 2026-12-18.

## The competitor feed (what ours sits next to)
| Video | Views | Thumbnail |
|---|---|---|
| **Gabriel Moulin, "Winfield Hancock's 3 Greatest Tactical Moves \| The General Who Broke Pickett's Charge"** (kaEA7IxObac, 3 Nov 2026) | 12.5k | **Nearly our thumb A:** brown aerial battle map on the left with parchment tags (PICKETT / CEMETERY RIDGE / HANCOCK), red Confederate mass + blue line on the wall, 3 white sweep arrows, **big white Anton "HE HELD" on a red torn brush band bottom-left**, colour Hancock portrait on the right. **Its title subtitle is word for word our title A subtitle.** |
| Jeffrey the Librarian, "Pickett's Charge: ... attack Hancock at Cemetery Ridge" (UkLbuSbGBxA) | 611k | Flat game-engine screenshot: green field, tiny troop lines, no face, no text. Weak tile, big views (search-driven). |
| The History Underground, "General Armistead's Death at the Spangler Farm" (6s5oGhrUCA8) | 630k | Grey/brown barn photo, thin white condensed caps text, episode badge. |
| History Gone Wilder, "Hancock on Pickett's Charge \| Eyewitness Account" (t9kZJQkHEXw) | 405k | Tan painted landscape, huge red serif "Hancock On" + white "Pickett's Charge", B/W Hancock photo on the right. |
| History Gone Wilder, "Winfield Scott Hancock: The Superb" (-B6AvIZpwS8) | 446k | Painted battle left, B/W Hancock right, blue/white label boxes. |
| American Archives and Dose Of History, "What Winfield Scott Hancock Said After Lewis Armistead Died" (mP2k5kq_E0U) | 15k | AI colour Hancock face left, stormy blue sky, figure at a grave, **white text on a red band bottom: "I UNDERSTOOD TOO LATE..."**. |
| Beyond the Monument, "50 Minutes, 6,500 Casualties — Armistead's ... Last Words" (pggx5GYrkMY) | 16k | White/red Anton numbers top-left, AI Confederate general right. |
| Gettysburg History, "The REAL Story of Armistead and Hancock" (YDy__6TzlqI) | 25k | Parchment, red/black serif headline, two B/W faces. |
| Biographics, Hancock (Mni9DHyxhDY) | 12k | Solid red field, white/yellow block caps, Hancock right. |

**Feed pattern:** almost every tile is warm tan/sepia/brown with **Hancock on the RIGHT** and a red accent. Red-band-bottom-left + white word is already used twice (Moulin "HE HELD", Dose of History "I UNDERSTOOD TOO LATE..."). The only cool, dark tile in the whole feed is ours, B.

## Scores (click appeal in THIS feed, target 8.5+)
| | Contrast | Face pop | Word at 168 | Curiosity vs title | Distinct from competitors | **Total** |
|---|---|---|---|---|---|---|
| **A (MAIN)** | 6 | 6 | 8 | 7 | **3** | **6.0 / 10** |
| **B** | 8.5 | 7.5 | 9 | 7.5 | 9 | **7.8 / 10** |

A on its own would be about 7.3. In this feed it loses a full point and more, because it reads as a copy of Moulin's tile (same layout, same red band, same white word, same right-hand portrait, same tags and arrows), and with title A it is **the same subtitle as well**. A viewer who has seen Moulin's video will think it is the same video, and one who hasn't will see two identical tiles and pick the one with views. B is the stand-out tile in every row of the mock.

## Fixes: A (MAIN)
1. **Change title A's subtitle. It is identical to Moulin's live video ("The General Who Broke Pickett's Charge").** Suggestion: `Winfield Scott Hancock's Top 3 Legendary Tactical Moves | The Ridge Where Pickett's Charge Died`. "Ridge" + HE CHOSE IT. gives the "how?" gap, it is true (the charge was repulsed at Cemetery Ridge), and it doesn't give the word away. Re-score with vidIQ and check FACT_NOTES. Also check whether "HE HELD" vs "HE CHOSE IT." needs its own note in TITLES.md.
2. **Break the Moulin silhouette while keeping the 0c recipe.** Today both tiles have the same structure: tan map left, red band bottom-left, white word, portrait right. Inside the recipe:
   - (a) Make the scene clearly darker and cooler than the tan feed: an early-light blue-grey ground with only the sky warm, ground value about -25%.
   - (b) Make the arrow the hero: a bright off-white arrow about 1.5x wider, running from the left (Cemetery Hill, 1 July) up onto the ridge so it tells "he chose this ground". Today it rises out of the band and reads as decoration.
   - (c) Shorten the band so it ends at about x=560 and make the word taller, so the band reads as a slab rather than Moulin's full-width strip.
   - If the owner won't move off the recipe, **make B the MAIN for this video** (owner's call): it is the only tile in the feed that doesn't look like a competitor.
3. **Face pop.** The sepia face sits on a tan/sepia background, the same as History Gone Wilder's B/W Hancock tiles. Darken the right third behind the head to near-black (vignette about 85%). Raise the local contrast and clarity of the face, add catchlights, and warm the skin slightly off pure sepia. Scale the head up about 10% so the face is at least 1/3 of the height (it is about 0.3 now).
4. **Troops and tags at feed size.**
   - At 168x94 the 36 red blocks turn into red speckle and the blue wall line disappears. Use fewer, bigger blocks (about 3 rows of 7-8 at 1.8x the size) and a thicker blue line on the wall.
   - The **PICKETT'S CHARGE tag sits between the two blue rows, on Union ground**. Move it onto the red mass.
   - Next to that tag, "HE CHOSE IT." can read as "Hancock chose Pickett's Charge". The arrow must clearly land on the CEMETERY RIDGE tag, so that "IT" = the ridge.

## Fixes: B
1. **Strongest tile in the feed.** Recommend the owner consider B as MAIN or as the first Test & Compare slot. Pair it with title C (or the new title A), not the old title A.
2. **The payoff icon is a blob at 168.** Scale the copse+wall island about 25% bigger, give it a brighter warm glow ring, and pull it slightly left so it doesn't crowd the right edge. Make the glowing arrow about 1.3x thicker so the seal → ridge move reads at sidebar size.
3. **Face size.** The face is about 1/4 of the frame height. Scale the portrait about 12-15% bigger (crop the shoulders, keep the hair inside the frame) and lift the skin warmth a little against the navy. The face is what wins the click next to the AI faces of Dose of History and Beyond the Monument.
4. **The twist line and labels can't be read below 360.**
   - Set WHERE PICKETT'S CHARGE DIED about 20% larger and heavier, with a dark drop shadow.
   - Note that TITLES.md/THUMB_NOTES list the twist line as "THE GROUND PICKETT'S CHARGE DIED ON". Make the docs and the image say the same thing.
   - The CEMETERY HILL / RIDGE labels are fine at 360. Drop the dates' gold to cream if they look muddy.
5. Minor: the crossed sabres on the Cemetery Hill seal suggest a sword battle there on 1 July. Hancock rallied and posted troops there rather than fighting a sabre action. Acceptable as a "start" icon, but a plain wax seal with a "II" corps trefoil would be more truthful. Check that the trefoil isn't counted as insignia under the 0b rules before changing it.

## Notes for the owner
- The Moulin video (Nov 2026, 12.5k views) is a "3 Greatest Tactical Moves" clone. It already published the Hancock story with our A layout and our A subtitle. That is the main risk for this upload. Decide on the title and the MAIN thumbnail with this in mind.
- vidIQ search was not used (paid credits need your approval). Competitors came from YouTube search pages, plus thumbnails from i.ytimg.com.
