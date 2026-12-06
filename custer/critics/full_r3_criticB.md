# Custer #23 FULL FILM, ROUND 3 (final): CRITIC B (story + retention, sync + sound + readability incl. phone)

I judged `custer/build/custer.mp4` (711.7 s, 1080p30: 695.7 s of narration plus a 16 s clean tail).

Method:
- **Contact sheets:** 1 fps for the whole film (12 sheets of 64).
- **Full-res frames:** at every round-2 item (R1-R5 and the smaller notes) and at every fix named in the brief.
- **Fine steps:** 0.3 s steps through the casualty card, the Woodstock card and the "running" arrow.
- **Static scan:** frame differences on the 1 fps frames.
- **Voice activity:** numpy, 20 ms frames, -40 dB, on `audio/voice_owner.wav`.
- **Effects over words:** the 300-3000 Hz band of the mix compared with the voice, the same script as in round 2.
- **Loudness:** ebur128 with true peak.

Scratch files are in `/tmp/claude-0/criticB_full_r3/`.

## Scores
- **(1) STORY + RETENTION: 8.8 / 10** (round 2: 8.7)
- **(2) SYNC + SOUND + READABILITY: 8.7 / 10** (round 2: 8.4)
- **Ship: YES.** Every blocking item from round 2 is fixed, I found no regressions, and the mix is unchanged and clean. The notes below are optional polish and are not reasons to hold the film.

## Round-2 items: status
| # | item | status |
|---|---|---|
| R1 | archive shot 4: Libbie under a Custer caption | **FIXED.** From 91.0 the shot is a Custer-only crop that opens on his face, labelled "CUSTER IN NEW YORK · 1864". No woman appears under a Custer label. The crop is a little soft (upscaled) and holds one face for about 7.5 s (91-98.5), but it pushes in slowly, so this is acceptable. |
| R2 | m1a: Stuart's boxes flash black at 153.4 | **FIXED.** Frames 152.8 / 153.2 / 153.4 / 153.5 / 153.7 / 154.0 show a smooth dim to maroon, with no black frame. |
| R3 | m2c: the watch said 4:00 PM through "Near dark" | **FIXED.** By 431.5 the plaque reads "19 OCTOBER 1864 · Dusk", and the light goes to night. |
| R4 | bridge break and "trapped" too small | **FIXED.** The camera is closer, and a big red X sits on the bridge from 434.2. On a phone it is about 25 px, so it reads. The jam goes captured-grey at about 437.5, on "trapped". |
| R5 | "running" arrow late and running into THE ARMIES | **FIXED.** The arrow draws from 474.0 to 474.6 on "running" (the voice ends at 474.36). Its head stops about 80 px clear of the key. It is thin on a phone but readable. |
| note | m3c ledger only about 2.5 s before the method card | **FIXED.** The ledger runs 620-624.5 ("ABOUT 28,000 OF LEE'S MEN / LAID DOWN THEIR ARMS"), and its Confederate boxes turn grey. The method card follows at 625. |
| note | end-1 opening sparse (630-636) | **unchanged** (optional): see N4. |

## Other fixes in the brief: verified
- **hook-d (28.8-36):**
  - The column holds as one 2 x 4 block coming straight down off Cress Ridge through "straight at the Union guns" (29-33).
  - The flank boxes open fire at about 33.5 and close on its sides at 35, on "Only one fresh Union regiment".
- **m2a Tom's Brook (305-323):**
  - MOVE 2 · THE SWEEP, then Custer's banner, then Rosser's banner on his name, then the clash, smoke and recoil (318).
  - Blue chases red off south-west, and the small fugitive boxes scatter (320.5).
  - THE WOODSTOCK RACES card sits in the lower third from about 321.3 to 323.5, on its words.
- **m3b (538-575):**
  - Four trains appear. One escapes west, and three are captured: they turn grey with red borders by 546.5.
  - The captured trains roll off south-east along the line (548), on "drove them off".
  - The lower-third card reads ABOUT 25 GUNS on "took the guns" (569.5), and · NEARLY 1,000 PRISONERS is added on its word (571.5). The card is gone by 574.5, before the next paragraph.

## Regression sweep
- **Contact sheets (0-711):** no stray frames, no element on screen before its word, and no leftover cards. The order of the archive, hook, cuts and title is the same as in round 2.
- **Static scan:** the only hold over 4 s is the end tail (696-711), which is intended.
- **Effects over words:** the only band excesses are the same two voice tails as in round 2 (214.2 and 241.0, voice below -38 dB). The new bridge "hit" and the Dusk "tick" do not mask any word.
- **Loudness:** -14.2 LUFS integrated, LRA 2.8 LU, true peak -2.5 dBTP. This is identical to round 2.
- **Little Bighorn ending:**
  - The key reads "Lakota · Cheyenne · Arapaho / the village", and the line "warriors who came out to defend their village won one of the greatest Native American victories".
  - ABOUT 210 KILLED is a quiet card, and THE BLACK HILLS TAKEN follows.
  - The film never says "massacre" and never treats the death as glory. It is respectful.

## Remaining notes (optional polish, none blocking)
- **N1. 438-445, m2c casualty card (top right, small):**
  - "CONFEDERATES: ABOUT 3,000" fills in at 443.7, at the end of "thousand".
  - The card is gone by 444.9, so the Confederate number is on screen only about 1.2 s.
  - On a phone the text is about 8 px tall.
  - **Cheapest fix:** hold the card through the voice gap (443.9-444.6) to about 446, or move it to the lower third like the other m2c cards.
- **N2. 323.5-324.5, m2a to m2b handover:**
  - The plate flips to "19 October" while the 9 October Tom's Brook boxes are still on screen (bottom left) for about 1 s.
  - **Fix:** fade those boxes before the plate rolls.
- **N3. 293-304, sub:**
  - The big carved "Washington" sits right beside the Sheridan, Custer and Early banners, while "Shenandoah Valley" is small, which may suggest the fight is at Washington.
  - This is pre-existing and minor; the date and the narration carry the meaning.
- **N4. 630-636, end-1:**
  - About 6 s of a nearly empty map (the village tipis and the plaque) under "Eleven years later ... Little Bighorn in Montana".
  - The Lakota · Cheyenne · Arapaho label and Custer's banner arrive around 640.
  - This is borderline, but it suits the quieter tone.
- **N5. 91-98.5, archive shot 4:** a soft crop held for 7.5 s. A cut at about 95 to the Harper's engraving would add energy, but it is not needed.

## Verdict
**SHIP: YES.**
- Story + retention: 8.8.
- Sync + sound + readability: 8.7.
- No re-voice, re-mix or re-render is needed.
- N1 and N2 are the only notes worth a cheap m2c / m2a touch if a render pass happens anyway.
