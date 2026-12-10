# Wayne #24 FULL FILM, ROUND 2: CRITIC B (story + sync, sound + readability incl. phone)

Judged: `wayne/build/wayne.mp4` v2 (746.6 s) and `wayne-720p.mp4` (phone view). Method: 2 fps frames of the whole film (1493), contact
sheets at 0.5-2 s steps over every scene, 5 fps strip round the CHIEF card, 720p/1080p crops of the m2a flash, hook-c labels, m3a opening and
the Greenville cards. Word times: `audio/voice.wav` silencedetect (-38 dB / 0.12 s; identical pauses to round 1) + character interpolation
between pauses (+-0.3 s). Masking: film audio vs `voice_owner.wav`, 300-3000 Hz, 40 ms windows, gain +5.06 dB. Loudness: ebur128.
Scratch: `/tmp/claude-0/s/447378330611/scratchpad/fr2/`.

## Scores
- **STORY + SYNC: 8.7 / 10** (round 1: 8.2)
- **SOUND + READABILITY: 8.5 / 10** (round 1: 8.2)
- **Verdict: YES (ships), stakes PASS.** Both HIGH items from round 1 are fixed (Greenville wrong picture gone; method line 2 now held
  ~3.5 s), the background archive now cuts every 2-7 s, the empty Fallen Timbers ground has a drawn tangle with the warriors in it, and the mix
  is spotless (zero masking events, the m2b ripple fixed). What is left is small; fixes 1-3 below are cheap and worth doing if any scene is
  re-rendered anyway, but none is a ship-blocker.

## STAKES TEST (mandatory)
First spoken sentence (0.00-12.09): **"In the summer of seventeen seventy-nine, the Revolution was losing its road across the Hudson, the ferry
between New England and the rest of the states, to a British fort on a rock called Stony Point."**
- **PASS.** Concrete stake of THIS story (the Revolution losing its road across the Hudson), true to FACT_NOTES ("losing"), swap test PASS
  (King's Ferry / a fort on a rock belong only here), ends on the place name; the STONY POINT label lands on it (~11.5-12.0, word 11.43);
  one continuous dive (clouds 7-8, landed 9). The hard number 600+ follows on "six hundred" (14.0).

## Round-1 fix check
| r1 # | item | status | evidence (film s) |
|---|---|---|---|
| 1 | Greenville words over the Zogbaum plate | **FIXED** | map stays; parchment TREATY OF GREENVILLE · 1795 / "the Confederacy gave up most of Ohio" 668.0-671.5 on "signed a treaty" (668.4); quote card "THE LAST TO SIGN" 673.0, "... THE LAST TO BREAK IT" 675.0 (word 674.8); method card at 676.5 after "That was the third part" (676.3). Facts match FACT_NOTES (3 Aug 1795, ~two-thirds of Ohio). |
| 2 | method line 2 ATTACK THE TRAP 1.3 s | **FIXED** | line on 470.0 (word 469.7), card holds to ~473.5 then fades; THE ARMIES back after. |
| 3 | background: two 9-10 s stills | **FIXED** (one small mismatch, see 4) | headline 78.0-80.0, portrait 80-86, Stony Point print 1780 86-91, light-infantry engraving 91-98.5. |
| 4 | hook-c 27-33 no new beat | **FIXED** | SOUTHERN COLUMN tag 30.0 (word 29.82), carved "flooded marsh" ~31.6 (word 32.06, ~0.4 early, within error), WAIST-DEEP 33.3. |
| 5 | m3d burned / closed gate empty 8 s | **FIXED** | round and striped scorch patches + soot round the fort from 656.5 (word 656.6), visible on the phone; fort flash on the gate. |
| 6 | ledger size on a phone | **OWNER BACKLOG** (decision 13: locked kit size). The Fallen Timbers rows no longer wrap ("LEGION: 33 KILLED / ABOUT 100 WOUNDED / CONFEDERACY: 20-40 DEAD"): that part FIXED. |
| 7 | m3c one box on an empty map | **FIXED** | warriors on the ground from ~574, Fort Miamis whip-pan 583 (word 582.5), the tangle drawn 586 (word 584.7) with the red line in it, BLUE JACKET / CANADIAN MILITIA tags 597-599 (word 597.8). Woods style constant. |
| 8 | m2a "whole army" no visible beat | **FIXED** (arrow still thin) | blue arrow down the causeway + hidden army and Cornwallis banner flash to full at 363.5 (word 363.43). |
| 9 | 1c text early: headline sub-line; COURT-MARTIAL · CLEARED | **PARTLY** | CLEARED now ~151.3 on "cleared" (measured k-closure 151.18): FIXED. Headline sub-line "Washington gives him a new corps of light infantry" still on screen 78.0-80.0, ~9-11 s before it is said (88.9): NOT. |
| 10 | stamps small (WAIST-DEEP, IN SILENCE, TWO YEARS EARLIER) | **NOT** | unchanged ~180-240 px wide at 1080p. |
| 11 | m2b ripple 60 ms into the next word | **FIXED** | no excess > 3 dB after 372.5 in the speech band. |
| 12 | m2d cliffhanger static | **FIXED** | slow drift 474-478.5. |
| 13 | frame 0 dark; m2-5 reuses the Peale portrait; CHIEF card ~2 s | **NOT / WORSE** | frame 0 YAVG 38 vs 100 (backlog). m2-5 still the same Peale engraving (454-461). CHIEF card now readable only ~571.4-572.8 (~1.4 s) before the cut to m3c (see fix 1). |

## Cards / labels / banners vs their words (sample 48; word = interpolated onset, on = first visible frame)
Round-1 table re-verified on v2 where the scene was re-rendered; unchanged scenes spot-checked. All within +-0.5 s except as noted.
| item | word | on | ok |
|---|---|---|---|
| plaque Summer 1779 / STONY POINT / 600+ / 15 CANNON | 0.99 / 11.43 / 13.77 / 16.26 | 1.0 / ~11.8 / 14.0 / ~17 | OK |
| SOUTHERN COLUMN / flooded marsh / WAIST-DEEP | 29.82 / 32.06 / 33.19 | 30.0 / ~31.6 / 33.3 | OK |
| cannon (pause after "worse,") / volleys (pause 40.64-40.99, 42.58-43.23) | - | 34.57 / 40.70-40.90 / 42.50-42.87 | OK, in pauses |
| IN SILENCE / "?" / TWO YEARS EARLIER / slam / snap cuts / gold title | as r1 | as r1 | OK |
| headline + sub-line | 78.6 / 88.9 | 78.0 / 78.0 | sub-line 11 s early (fix 3) |
| portrait / print 1780 / light infantry | 80 / "Brandywine" 84.7 / "Washington gave" 88.9 | 80 / 86 / 91 | print 1780 lands on "Brandywine and Germantown" (fix 4); light infantry 2 s after its words |
| MOVE 1 / Clinton / Washington / 20 SEPT / Paoli / Grey | as r1 | as r1 | OK |
| FLINTS TAKEN OUT | ~139.5 | ~140 | OK |
| COURT-MARTIAL · CLEARED | 151.18 (measured) | ~151.3 | OK (fixed) |
| UNLOADED | ~191.5 | ~192 | OK |
| THE FORT'S OUR OWN / $500 / 15 July / MIDNIGHT | 215.4 / 219.7 / 227.7 / 238.0 | 215.8 / 220 / ~228 / ~238.5 | OK |
| m1d volleys | pauses | 246.3-246.8 / 251.7-252.0 | OK |
| ledger Stony Point / method 1 | 271.1 / 297.6 | 271.0 / 297.6 | OK |
| subscribe / NEXT: GREEN SPRING | 320.6 | 320.9 / ~323.5 | OK |
| MOVE 2 / Cornwallis / Jamestown | 326.1 / 328.4 / 335.6 | 326-328 / 328.4 / 335.8 | OK |
| "whole army" flash | 363.43 | 363.5 | OK |
| m2b volleys / ABOUT 800 MEN | pauses / 379.1 | 372.3-372.5, 377.0-377.2 / 379.3 | OK |
| decide A / B / reveal B on "he attacked" | 405.5 / 407.5 / ~413.5 | 406 / 407.5 / ~416 | OK |
| m2c volleys | pauses | 421.6-422.0 / 427.4-427.8 | OK |
| Green Spring ledger / m2-5 archive | 443.3 / "Wayne called it" ~453.5 | 443-444 / 454 | OK |
| Yorktown arrow | 463.71 | ~464 | OK |
| method 2 | 469.70 | 470.0-473.5 | OK (fixed) |
| MOVE 3 / plaque 4 November 1791 / St. Clair banner | 479.0 / ~480 / 486.54 | 479.5 / 479.5 / 487 | OK |
| Ohio carved name | 482.77 | ~483 but clipped at the bottom edge | fix 2 |
| red boxes / BLUE JACKET / LITTLE TURTLE | 489.2 / 495.3 / 496.2 | 490 / 496 / 497 | OK |
| 600+ KILLED / A QUARTER OF THE U.S. ARMY | 501.12 / 505.7 | 501.5 / 506 | OK |
| St. Clair's field placed W of Pittsburgh, SW of Lake Erie's west end | - | pull-back 507-512 | OK (r1 FACT fix holds) |
| Washington banner / Legionville / 1792-1794 plaque roll | 532.6 / ~538 / years | 533 / ~538 / 538-560 | OK |
| Fort Recovery label | 558.2 | ~557.6 | OK (tiny on a phone) |
| CHIEF WHO NEVER SLEEPS | 570.93 | 571.4, cut at 572.8 | **~1.4 s** (fix 1) |
| AUG. 1794 / Fort Miamis / tangle / 1,100-1,500 / CANADIAN MILITIA | 573 / 582.48 / 584.71 / 594.67 / 597.84 | 573 / 583 / 586 / ~595 / 598 | OK |
| 20 August plaque | ~603 | 603 | OK |
| m3c red volley before "Fire from the timber" | 611.75 | 611.10-611.47 (pause 611.03-611.75) | **OK, judged below** |
| Zogbaum insert | 615.55 "But instead" | 615.6-620.9 | on its words; wrong action (fix 5) |
| bayonet charge (dust, no flashes) | 621.61 | 622-624 | OK |
| dragoons / far flank / line broke | 625.2 / ~628 / 631.8 | 626 / 629-631 / 633-636 | OK |
| fell back to Fort Miamis / CAMPBELL | ~636 / ~642 | 637 / 642.5 | OK |
| Fallen Timbers ledger rows | 649 / 650 / ~653.5 | 649 / 650.5 / 655 | OK |
| scorch / treaty card / quote card / method 3 | 656.6 / 668.4 / 672.9-674.8 / 678.98 | 656.5 / 668.0 / 673.0-675.0 / 679.0 | OK |
| DEC. 1796 / Presque Isle / MAD ANTHONY / recap labels | 685 / 686.9 / 694.9 / ~697-705 | 686 / 688 / 695.5 / 697-707 | OK |
| final 1 / 2 / 3 / 1, 2 OR 3? / subscribe | 715.0 / 717.5 / 719.9 / 722.9 / ~727 | 716 / 717.5 / 720 / 722 / 726.5-729 | OK |

**m3c red volley (scene ~38.1 s = film 611.10-611.47):** it fires inside the voice pause after "came down the river." and its last shot is
0.28 s before "Fire from the timber" (611.75). Show-then-tell by under a second reads as cause and effect, not as an early card; the mounted
boxes recoil from 612 to 615 under the words "drove back the mounted men at the front". Speech band: no excess > 3 dB from 611.5 on. **PASS,
better than firing after the line.** (The flash is small on a phone at this scale; acceptable.)

## Sound
- -14.1 LUFS integrated, LRA 2.6, true peak -2.1 dBFS. Speech-band scan of the whole film (voice > -36 dB, mix > voice + 4.5 dB): **zero
  events**. Loose scan round every volley (voice > -45 dB, excess > 3 dB): only weak-onset tails at 34.80 / 40.96 (voice -44 dB, breath level,
  no word masked) and 41.00 / 41.44 (+3.2-3.7 dB on the onset of "to draw", "draw" clean) = the known later-ripple exception (decision 13-14).
  m2b (372.5), m2c, m1d and m3c clean. All 10 volleys + the cannon fire in voice pauses. SOUND LOCK OK (gate).

## Remaining defects and exact fixes (ranked; none blocks shipping)
1. **MEDIUM-LOW, 9:31 (571.4-572.8), m3b: "A CHIEF WHO NEVER SLEEPS" readable ~1.4 s** (round 1 had ~2 s). The card starts ~0.5 s after
   its word (570.93) and the scene cuts to m3c at 572.8. Fix in `m3b.js`: start the quote tag at B.at "a chief who never" + 0.0 (570.9),
   and if the hand-off allows, let m3c open on the same card for 1.0 s (or hold m3b's last frame 0.6 s into the pause 572.36-572.96).
   Target >= 2.5 s readable.
2. **LOW-MEDIUM, 8:03 (482.8-486), m3a: the carved "Ohio" name sits clipped on the bottom edge** of the close frame (only "Oh" tips
   visible at 720p) and the Ohio itself is barely in frame, so "in the Ohio country" lands on an empty green map for ~3 s after the title.
   Fix `m3a.js`: `RIVER("ohio", ..., { near: [520, 1050], side: "above" })` or frame camera key 0 ~60 map px further south so the river and
   its name are inside the frame on 482.8.
3. **LOW, 1c text before its word (r1 #9, half open): headline sub-line** "Washington gives him a new corps of light infantry" on screen
   78.0-80.0, said at 88.9. Fix `archive.json` headline: sub-line -> "THE HUDSON HIGHLANDS · JULY 1779" is already the kicker, so drop the
   sub-line or make it "A PENNSYLVANIAN, THIRTY-FOUR".
4. **LOW, 1:26-1:31 (86-91): the 1780 Stony Point print plays on "He had fought at Brandywine and at Germantown. That summer, Washington..."**,
   and it is a tight crop of a plan (letters "A", hatching) that reads as texture on a phone; the light-infantry engraving (91-98.5) is very
   dark (YAVG low) and starts 2 s after "Washington gave him a new corps". Fix `archive.json`: swap order/durations so the print sits on
   "That summer" (87.95) only if its label can name Stony Point in words said; simpler: portrait 80-88.9, light infantry 88.9-98.5 with
   brightness +15 %, print dropped (it is never spoken).
5. **LOW, 10:15-10:21 (615.6-620.9), m3-5 archive: the Zogbaum plate (a dragoon sabring a warrior) plays on "But instead of a firefight
   in the trees, where the warriors were at home"**: it takes the twist off the map and shows cavalry while the words set up the infantry
   bayonet charge. Fix `archive_inserts.json` "m3-5": from "His dragoons rode along the river bank," to "the far flank." (625.2-~630),
   where the picture matches the words; keep the twist ("But instead ... charge with the bayonet") on the map.
6. **LOW (r1 #10, NOT): stamps still small** (WAIST-DEEP 33.3, IN SILENCE 44.0, TWO YEARS EARLIER 52.0, FLINTS TAKEN OUT 140, UNLOADED 192):
   ~6-7 px letters on a phone. If locked kit size, log as owner backlog with the ledgers; else font 32 -> 46.
7. **LOW, 2:00-2:08 (122-129), m1b Paoli opening:** dark, five boxes drifting, nothing new until the 20 SEPTEMBER roll (~128.6).
   Optional: bring the PAOLI label / plaque roll forward to the first second of the scene.
8. **Backlog (unchanged):** frame 0 YAVG 38 (dive-block fade, owner backlog with Custer); m2-5 reuses the background Peale engraving
   (a second Wayne portrait or a Green Spring image would be fresher); ledgers at locked kit size; Fort Recovery / Campbell labels tiny.

## Story read cold / engagement / ending / pacing
- Reads cold: the stakes, the hook promise spoken as a result by ~25 s, the twist as action (Paoli flashback 52-55), name slam ~60, move 1
  at 1:39. Each move: enemy plan + "In other words" (1:39 / 5:26 / 8:33), "But instead" (2:59 / 6:54 / 8:55 + 10:15), the Paoli set-up paid
  off ("Paoli in reverse", "given quarter"), cliffhangers at each move end; no dangling references (the r1 "southern column" cold-read item is
  now covered by the on-screen SOUTHERN COLUMN tag).
- Engagement beats all present once: subscribe in the bridge (320.9), WHAT WOULD YOU DO? 396-416 with B lighting blue on "he attacked",
  E.final 1/2/3 + "1, 2 OR 3?" + corner subscribe 726.5-729.
- Facts on screen vs FACT_NOTES: all match (600+ / 15 cannon / $500 / 15-83 / 20-74-470+ / 800 / ~140 + 2 guns / ~75 / 600+ killed · a
  quarter / 33 killed · ~100 wounded / 20-40 dead / Aug 1795 Greenville, most of Ohio / Dec 1796, 51). St. Clair's field now reads as the
  upper Wabash region (west of Pittsburgh, south-west of Lake Erie) on the pull-back: the r1 FACT fix holds.
- Ending calm and factual; recap labels on their words; tail 730-746.6 clean map, music fading.
- Retention risks left: 80-98 is better (four shots), 122-129 dark Paoli open, 482-486 empty map after the move 3 title. No stretch > 4 s
  without a new beat elsewhere in the sample.
