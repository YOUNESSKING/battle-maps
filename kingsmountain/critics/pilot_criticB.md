# Kings Mountain PILOT: CRITIC B (story + sync / sound + readability / format)

Judged: `build/KM_pilot_A.mp4` (107.2 s, 1920x1080, 30 fps, 3216 frames), the cold open k-1 to k-6. The plain Kokoro voice was judged for timing only.
Method: every frame extracted; 1 fps contact sheets; the frame 4 before and the landing frame for all 28 desk entries of `land.json` before 107.2 s;
the battle cards frame by frame round their words; `word_times.json` cross-checked with whisper base.en on the mix; per-frame motion (192x108
grey diff); voice stem against mix in 0.1 s steps; ebur128; `qa_gates.py`; phone check at 640 px wide. I measured the sound; I did not listen to it.
Times are film seconds, `f` = film frame.

## STAKES TEST: PASS
First spoken sentence (1.02-9.93): *"In seventeen eighty, in the Carolinas, Britain was close to winning back the American South, and the plan
rested on Americans who would fight for the King."*
It names what is about to be lost (the American South) and what it hangs on. The date is only a lead-in, and the line cannot be moved to another film.

**Promise by 10-15 s: PARTLY.** The result ("One hour later, that army no longer existed") is spoken at 17.2-20.2. The film's question ("So where did
the rest go?") comes at 90.9, the hangings at 93-106, and the thesis ("what happened next, to both armies") at 110.5, after the pilot. The owner
approved this script, so this does not block. It does make the picture at 17-21 s more important, and that picture is wrong (fix 1).

## Scores
| | Score | Why |
|---|---|---|
| STORY + SYNC | **7.5 / 10** | Strong stakes, clear battle, excellent 600+ / 130 / hangings run. The desk lands almost everything on its word. The battle half does not: three cards are 6 to 20 frames early. The first reading is marked after its words. "That army no longer existed" is shown as an intact army. |
| SOUND + READABILITY | **8 / 10** | Levels pass, the bed is quiet, and nearly every volley sits in a voice pause. Big slips and diary text read on a phone. Source captions and the small unit tags do not. One white flag reads as the Patriots' flag. |
| FORMAT (cold open only) | **8 / 10** | Stakes, exact numbers, real printed pages, an open question, no Top-3 leftovers, plain and fair tone. "130" is shown as exact although the narration says "about". The 1930 stone loop is in k-7, outside this pilot, so not judged. |

**Verdict: YES-with-fixes.** Nothing needs a re-voice. Fixes 1-7 should go in before the full render.

## Sync log
### Desk: `land.json` checked against the picture
| Event | Word | Picture | Result |
|---|---|---|---|
| 1780 | 1.02 | full f31 (ghost at f27) | OK |
| THE CAROLINAS | 2.28 | f68 | OK |
| slip 1780 | said at 1.16 | f144 | OK |
| THE AMERICAN SOUTH | 5.34 | f160, absent at f156 | OK |
| AMERICANS WHO WOULD FIGHT... + first red box | 8.04 | f241, absent at f237 | OK (the test's early card is fixed) |
| slip 7 OCTOBER 1780 | 10.80 | f324 | OK |
| ABOUT 1,000 | 12.25 | f368; blurred but recognisable at f364 | OK, soft lead |
| pin, then KINGS MOUNTAIN | 15.80 | pin f472, tag f476 | OK (+2) |
| **65 MINUTES** | 77.63 (f2329) | about 15 % visible at f2329 inside the white-out; clear only at f2335-2337 | **+6 to +8 late** (listed as landed) |
| **marker "an hour and five minutes"** | 77.63-78.6 | page in at 78.8, marker 78.97-79.8 | **about 40 frames late**; it runs under "it was over" and the pause |
| 600+ | "six" 80.37 | 580 at f2407, 600 at f2411, "600+" by f2414 | OK |
| marker "about six hundred" | 80.37-80.87 | 80.4-81.1 | OK |
| column leaves the ridge | 81.99 | f2460 | OK |
| red ring | "Hold" 84.58 | f2537 | OK |
| slip DECEMBER 1780 | 86.35 | f2591 | OK |
| 130 | "hundred" 88.12 | f2644; blurred at f2640 | OK |
| WHERE DID THE REST GO? | 90.88 | f2726, still blurred | OK |
| slip 14 OCTOBER 1780 | 93.07 | f2792 | OK |
| pin, then BIGGERSTAFF'S | 95.46 | pin f2862, tag full f2866; ghost at f2862 | OK (+2) |
| boxes at the farm | "the victors" 96.78 | f2901-2923 | OK |
| THIRTY OR MORE CONDEMNED | 99.86 | f2996 | OK |
| marker "They condemed thirty" | 100.92 | f3028 | OK |
| NINE HANGED; 3 + 3 + 3 strokes | 102.52; 104.19 | f3076; done by about 105.5 | OK, the best beat in the pilot |
| marker "three at a time" | 104.19 | f3127 | OK |

### Battle: furniture and cards
| Event | Word | Picture | Result |
|---|---|---|---|
| side key | "Patriot" 23.93 | f718 | OK; its LOYALIST row precedes the spoken word "Loyalists" (35.79), as does the 1,000 slip |
| VIRGINIA / THE CAROLINAS / BEYOND THE MOUNTAINS | 25.07 / 26.13 / 27.53 | full about 2 frames after each | OK |
| **3 IN THE AFTERNOON** | "three" 29.75 (f892) | ghost f878, full f882 | **about 10 frames early** (cued on "At about") |
| FERGUSON banner | 47.05 | ghost f1412, full about f1418 | about +4, acceptable |
| **AMERICANS · ON BOTH SIDES** | "American" 52.79 (f1584) | readable f1564, full f1567 | **about 20 frames early** |
| banner falls | "shot" about 56.4, "saddle" 57.09 | starts f1701, down f1715 | OK |
| **HIT BY AT LEAST SIX BULLETS** | "hit" 57.95 (f1738), "six" 58.71 | readable f1732 | **6 frames early** (29 before "six") |
| white flags | 60.46 | first clear about f1820-1824, during a double-image dissolve | +6 to +10, soft |
| CAMPBELL banner | 72.38 | ghost f2171, full about f2177 | about +5, acceptable |
| **"It is murder to kill them now."** | 75.19 (f2256) | ghost f2246, full f2250 | **6 frames early** |

## Holds and pace
No frozen frames (`qa_gates`: 0 freeze, 0 black, 0 silence). Stretches where nothing NEW appears, only a slow creep:
- **47.3-52.1 (4.8 s): over the limit.** Ferguson's banner is up and the picture waits through "the only Briton on the field. Every other man".
- **65.1-67.7 (2.6 s)** inside 61.3-71.0, where one framing is held for almost 10 s. Shots and vanishing red boxes break it up, but it is the flattest part.
- 97.5-99.7 (2.2 s): the court at Biggerstaff's stands still after its boxes land.
- 22.2-23.8 (1.6 s), 58.0-60.3 (2.3 s), 75.2-77.2 (2.0 s, the quotation is being read), 91.0-92.7 (1.7 s): fine.
- **Opening move:** the desk only creeps for 11 s, the push starts at 11.1 and the dive at 17.0. The hook rule asks for a strong move by about 6 s.

## Story and picture
- **17.2-21.3.** On "that army no longer existed" the screen shows cloud, then white, then an empty ridge; at 19.9-20.9 the red army fades in
  complete, ringed by blue. At 21.0-21.3 the ring dissolves away and blue starts again from the west. The picture says the opposite of the line, and
  the encirclement is shown 11 s before it is spoken (31.9).
- **60.8-70.5.** The right-hand red box's white flag runs into the blue box beside it. At 640 px it looks as if the Patriots are surrendering,
  exactly while "the firing did not stop" is being told.
- **88.1-92.7.** The slip says 130 flat. The narration says "only about a hundred and thirty", and our own 1,000 slip carries ABOUT.
- **80.4-82.** The narrator says "more than six hundred" while the marked diary line reads "about six hundred". Both are sourced, but a careful viewer will notice.
- **89-92.7.** Under DECEMBER 1780 the last red box stands near Gilbert Town / Biggerstaff's, where the prisoners were in October.
- **Respect and truth: PASS.** "Only Briton", Americans on both sides, the killing after the flags and the hangings are told plainly; Campbell has no face; the
  quotation carries "as a soldier remembered it in 1823"; no flat 700.
- **Pennants.** Ferguson carries the 1606 Union flag and Campbell the 13-star flag, both the correct period files, as in V7. The script and
  OWNER_DECISIONS 2 still say the film shows no flags. A US pennant on one side only also weakens "every other man, on both sides, was an American".

## Sound
- **-14.1 LUFS integrated, true peak -2.2 dBTP, LRA 1.9 LU: PASS.**
- Bed in the voice pauses about -28 to -36 dBFS (0.1 s RMS) against speech at about -17: quiet, and no word is covered.
- Volleys start at 34.97, 39.83, 44.83, 53.57, 61.77, 64.0 and 69.9. All sit in pauses, and their tails are down before the next word. The shot list matches the
  flashes on the picture (offset 480 frames, the sharpest match of the offsets tried).
- Exception: the shots at **56.13-56.33** fall under "and was" (mix and voice both about -16 dB). Single shots at 64.97 and 68.97 touch words but are quiet.
- Paper and pin transients line up with visible landings. No stray effect found.

## Phone readability (640 px wide)
- **Good:** 1780, 1,000, 65, 600+, 130, KINGS MOUNTAIN, BIGGERSTAFF'S, date and time slips, the bottom cards, the side key, both banner names, all marked diary lines.
- **Too small:** the source line under every page (unreadable), VIRGINIA / THE CAROLINAS / BEYOND THE MOUNTAINS (marginal), the carved Cherokee Ford, Alexander's Ford and The Cowpens (marginal).
- The page crops cut words at the edge ("they beg", "six oth", "ferty, John McFall"). The marked phrase is always whole.
- At Biggerstaff's the torch tint turns the red boxes orange and the blue ones grey-blue, so the sides are weaker there.

## Fix list
**MUST**
1. **19.6-21.3** The picture contradicts "that army no longer existed". Have the red boxes on the ridge as the cloud clears and fade them out by "existed" (19.58-20.22), leaving the blue ring; then make a clean cut to k-2.
2. **52.13** AMERICANS · ON BOTH SIDES is about 20 frames early. Land it on "American" (52.79, f1584).
3. **29.27** 3 IN THE AFTERNOON is about 10 frames early. Land it on "three" (29.75, f892). Change the s2 time cue from 8.38 to about 8.78.
4. **57.73 and 74.9** HIT BY AT LEAST SIX BULLETS and "It is murder..." are readable 6 frames early. Move each so its 4-frame fade ENDS on the word (f1738, f2256).
5. **77.6-79.8** 65 is hidden in the white-out and the diary line is marked about 40 frames after its words. Start the rise about 8 frames earlier so 65 is clear at 77.63, bring the page in by about 78.0, and mark "an hour and five minutes" by about 78.7.
6. **88.12** Put ABOUT on the 130 slip, as on the 1,000 slip.
7. **60.8-70.5** The right-hand white flag touches the blue box. Fly it to the left or move that blue box about 60 px away.
8. **47.3-52.1** Break the 4.8 s hold: land a slip THE ONLY BRITON ON THE FIELD on "only" (48.37) and clear it before the next card.

**NICE**
9. **0-11** Start the push toward the border at about 6-7 s ("and the plan rested on"), so a strong move comes early.
10. **56.13-56.33** Lower these shots by about 6 dB or move them off "and was".
11. **All pages** Make the source line about 1.6x larger, and choose crops that do not cut words at the edges.
12. **25-29** Make the three origin tags about 1.4x larger.
13. **65.1-67.7** Add a slow push toward the flags so the long framing keeps moving.
14. **97.5-99.7** Give the trial a visible beat on "on trial" (98.40).
15. **89-92.7** Move the last red box out along the thread to the north-east for December.
16. **95.5-107** Reduce the torch tint on the unit boxes so red stays vermilion and blue stays navy.
17. **60.47-60.67** Shorten the dissolve into the white flags: every box is doubled for about 6 frames on the word "White".
18. **Pennants** Settle the "no flags" record: remove the two pennants or correct OWNER_DECISIONS 2 and the script header.
