# Buford FULL r3: CRITIC B (story + sync / sound + readability incl. phone), final round

Film: `buford/build/buford.mp4` (1080p30, 790.57 s incl. end tail; built 21 Dec 15:14).
Method: faster-whisper small.en (beam 5, word times) on clips of the film mix (0-20, 180-195, 455-465, 586-594, 620-635, 655-685) and of
`audio/voice_owner.wav` (84-120, 682-687, 726-742). Active-speech level (50 ms frames above -40 dB) of each re-voiced phrase against its
neighbours, in the voice track and in the mix, plus a 50 ms envelope and the largest sample step at every splice edge. Mix vs voice
envelopes (voice +4.5 dB, as in r2) at 590.4-592.2, 609.5-611, 612-613.6, 675.4-676.6. 1 fps contact sheets: hook 0-16, m1c 183-195,
archive 84-120 (0.5 fps), 424-440, m3a 455-465, m3d 586-594, m3e 624-640, m3f 656-684, e1 728-744, end 766-790. Frame strips at 10 fps
or every frame: 187.5-191.5 (zoomed on McDowell), 189.7-190.5 (courier box), 590.6-591.8 (volley), 733.3-734.5 (cut to "Today").
Whole-film blackdetect. Phone sheet: 9 frames at 640 px (188.4, 461.5, 590.0, 627.8, 634.5, 663.9, 677.5, 682.5, 736.8). ffmpeg ebur128.
Scratch: `/tmp/claude-0/s/817947058975/scratchpad/critB3/`.

## STAKES TEST
First spoken sentence (0.00-8.16 s, whisper): **"In 1863, whoever held the ten roads of one small town would hold the ground for the biggest
battle of the war: Gettysburg."** Unchanged from r2. **PASS.** It is written for this story, says what was about to be won, and ends on
the place name, over one continuous dive onto Gettysburg (TEN ROADS stamp 3.0 s, the cloud dive 5.5-7.5 s, 2,700 card 12.0 s on "2,700"
11.86). Same caveat as before, and still not a fail: the promise ("fought on foot") lands at 16.06 s, 1 s past the 10-15 s rule.

## Scores
- **STORY + SYNC: 8.8/10** (r2 8.5). The cold-read hole in move 1 is closed. "The note went to the nearest general, then on to Irvin
  McDowell, but instead of sending it on to Pope, McDowell held on to it." (183.46-190.82) now has a clear contrast, and the picture follows
  it: a gold road draws NE from McDowell's banner on "sending it on to Pope" (188.0-188.9), stops and fades by 189.5, and the note greys on
  "held on to it" (190.2-190.8). Porter is gone from both picture and words. "Ten roads met at Gettysburg." (460.36-461.9) is clean, and
  the ten roads draw out of the town on it (7:41). The A. P. Hill quote is one smooth phrase now ("A. P. Hill's force" 628.38-629.6, no
  hitch), and its quote card is up by 627.0 on "I am positive" (626.84). The archive is now cut to the words: Buford from "He was" (84.0),
  Heth on "Henry Heth" (97.5), the Waud Manassas sketch on "The war split his own family" (101.8), Pope's portrait on "an old friend" (112)
  with its label after "John Pope" (114.06). m3f: the dispatch card is up at 662.0, after "no directing person" (661.84). Its second line
  comes on "help now" (663.5). The card is in the lower right, with no boxes under it, and Heth's volley at 664 is clearly visible on the
  left. On "fell back with them" (674.96-675.64) the boxes ride round, and the ring and label land on "Cemetery Hill" (678.78). The result
  card's CONFEDERATE VICTORY row arrives on its words (681.3). e1: "Does he mean it?" card on its words. The black cut to "Today" is
  intentional: 3 black frames at 733.97-734.07, the same snap cut as hook-b. The plaque rolls to "Today" on the word (734.2), and the
  McPherson's Ridge label and ring land on "McPherson's ridge" (735.9). I found nothing on screen before its word. Held back by: the gold
  road to Pope runs off the top of the frame toward a Pope who is not on screen until 193.5. It reads as "away to someone", which is enough.
  The promise is still at 16 s.
- **SOUND: 8.7/10** (r2 8.5). Loudness passes: **-14.2 LUFS integrated, true peak -2.5 dBTP, LRA 2.7**.
  - **The three re-voiced lines match their neighbours.** Active-speech level in the voice track: -23.6 vs -22.6 / -23.0 dB around it
    (187.3-192.1), -23.7 vs -25.1 / -23.1 dB (460.3-461.9), and -24.0 vs -23.2 / -21.9 dB (626.7-630.6). All are within about 1 dB, and the
    p90 matches within 0.5 dB.
  - **No clicks or steps at the splices.** The largest sample steps fall inside voiced syllables. Every splice sits in a pause of 0.6-1.3 s,
    and the music bed stays at -43..-47 dB through each one, so there is no hole.
  - **Prosody fits.** "McDowell," ends on a comma rise, and "but instead" follows after a 0.6 s pause, so it is heard as one sentence.
  - **m3d is fixed.** The 590.27 ripple is gone. "breech-loading carbines, quick to reload." is fully clean, and the merged volley starts
    at 591.45, in the 0.8 s pause. Its flash is visible from 591.5-591.6, in sync.
  - **609.7 cannon tail:** now in the pause. When "Then" returns (610.35), the mix is within 1 dB of the voice alone, so it is clean.
  - **675.87 ripple:** clean when "onto" returns.
  - **Left, all declined audio nice-to-haves:** the 612.45 / 612.65 kit cue in two short gaps (about 15-25 dB over the gap, but under the
    words). The 1.4 s near-silence at the hook end (83.3-84.75).
- **READABILITY: 8.4/10** (r2 8.3). The dispatch card in the lower right reads at 640 px, and its first line is crisp. The A. P. Hill quote
  card, 3 OF EVERY 4, CONFEDERATE VICTORY, Cemetery Hill, RICKETTS and McPherson's Ridge (e1, now off the gun ticks) all read at phone
  size. In m3e the top red box is now inside the frame (about 40-60 px down at 632-636), and the 637 volley is fully visible. THE ARMIES
  key is gone for the end-screen tail (absent from 772.9 on). Still small on a phone (declined: locked banner kit): the general-banner name
  tags. The second dispatch line, "We need help now", is a pale red italic, and on a phone it only firms up about 0.5 s after it lands.
- **OVERALL: 8.7/10** (r2 8.4). Every round-2 must-fix landed, and I found no regression. The film is ready to ship from the
  story/sync/sound side.

## Round-2 must-fix verification
| # | R2 must-fix | Status |
|---|---|---|
| 1 | 590.27 ripple in a 0.35 s gap under "quick to reload" | **FIXED**: dropped. The merged volley at 591.45 sits in the pause, flash in sync |
| 2a | Move-1 "But instead" contrasts with nothing | **FIXED**: "...but instead of sending it on to Pope, McDowell held on to it." The picture draws the road to Pope, then greys the note |
| 2b | 460.4 "Ten roads met him at town" | **FIXED**: "Ten roads met at Gettysburg.", clean, roads draw on it |
| 2c | 628.5 A. P. Hill hitch | **FIXED**: one smooth phrase, level-matched |
| nice | THE ARMIES on end tail | **FIXED** |
| nice | m3e top-edge clip at 637 | **FIXED** |
| nice | 609.73 tail | **Effectively fixed**: clean when "Then" returns |
| nice | 612 cue, promise / hook-end pauses, banner tags | Declined (OWNER_DECISIONS 20). Not re-asked |

## NEW must-fixes
None.

## Optional (quick, only if m1c is re-rendered for any other reason)
- **3:10.23 (190.23), m1c:** the small courier box next to McDowell's corps box flips to **pure black for one frame**, then sits navy-black
  instead of grey (`tl.to(B.units.cr.el.querySelector(".blk"), { filter: "grayscale(1) brightness(.75)" }, W_.held + 0.2)` tweens from an
  unset filter). It is about 25 px and a single frame, so not worth a re-render alone. Fix: make it a `fromTo` from
  `filter: "grayscale(0) brightness(1)"`.
