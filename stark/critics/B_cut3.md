# Critic B: cut 3, whole film (21:40), round 3 of 3

Looked at: `build/Stark_cut3_A_720p.mp4`, one frame every 2 s from 0:28 to the end at 480 px wide; 3 to 10 frames a second at eleven joins, cards and names. The film's clock is the voice's clock (voice 1284.17 s + 16 s tail = 1300.17 s). Sound was measured, nobody listened. Not scored: the stand-in opening (0:00 to 0:28).

## Against the first film
- **1_armies.** First film 3:54 to 5:48, Stark 9:15 to 10:40. READY TO FIGHT / BAUM WAS NOT now lie in an empty corner (10:01 to 10:09). Marching equal, rain and night better. **Weaker:** Baum's banner comes in with its name above the frame (9:22.75 to 9:24.75); the first film shows each name whole when it is spoken (4:05). MUST 2.
- **2_dive.** First film 5:46 to 5:52, Stark 10:38 to 10:44. The fall is as good; both commanders and the river's name are there 2 s after landing. Equal.
- **3_battle.** First film 6:31 to 6:54, Stark 13:36 to 15:25. Better in its turns of fortune; Baum's guns now arrive red and turn blue. **Weaker:** Warner's name is cut by the frame on its word (14:20); the first film never cuts a name. MUST 2.
- **4_rise.** First film 8:58 to 9:02, Stark 15:25 to 15:30. Pin and name on landing, the lesson readable before it. Equal.
- **5_end.** First film 22:43, Stark 21:20 to 21:38. The final screen is clear now and three pins are the better idea. NEXT still names nobody; it matches the spoken question, so I count it as the owner's choice, not a fault. **Weaker:** the slip on the Saratoga pin just before it (21:17.6). MUST 4.

`check_first_film.py stark`, last line: `FIRST FILM OK`

## Stakes test
"In the summer of seventeen seventy-seven, in New York, the American Revolution was about to be cut in two." **PASS.**

## Scores
- STORY + SYNC **8.3 / 10**
- SOUND + READABILITY **8.0 / 10** (sound measured, not heard)
- FORMAT **8.5 / 10**
- Verdict: **YES-with-fixes.** Four small, local faults are left; none touches the story or the script.

## The MUST points of round 2
1. **Guns over words: PARTLY.** Up to 6:24, words with a peak more than 6 dB over them fell from 28 to 18. Still loud at 14:40 and 19:31 to 19:47. MUST 1.
2. **Derryfield and Concord: FIXED** (1:12, 8:03).
3. **Lessons too short: FIXED.** 6:26.3 to 6:29; 15:22.25 to 15:25, complete for 2.2 s and clear of STARK.
4. **Captured guns: FIXED.** They enter red at 14:37.3 and turn blue at 14:39.5. New: the tag BAUM'S GUNS crosses the name STARK (14:38.0 to 14:38.5), NICE 1.
5. **Surrender in the hook: FIXED** (0:51 to 0:55, October 1777, red to grey).
6. **Slips on names and units: PARTLY.** Clear now: Medford (3:00), Bunker Hill card (6:08 to 6:12), STARK (1:24, 6:18), Hudson order (8:26), READY TO FIGHT (10:02), 3 in the afternoon (12:02), the glowing road (17:28), BURGOYNE (20:00), Digby's page (20:18). Left: the key still clips a red box (18:08), and the date slip clips the top of the name BAUM, still readable (12:33 to 12:36.5). NICE 4 and 13.
7. **Double pictures at joins: PARTLY.** 5:48 is clean, 13:36 is a real swing. About one doubled frame is left at 4:30.5. The same short overlap shows at 11:44.7 and 12:33.1. NICE 2.
8. **Marker on "regiment of dragoons": FIXED** (9:32).
9. **"The hottest I ever saw" lit: FIXED** (12:26.2 to 12:28).
10. **End screen: PARTLY.** The last screen is clear (21:24 to 21:38); WHICH COMMANDER NEXT? still covers a pin (21:17.6 to 21:20.7). MUST 4.
11. **Battle comes back after THE OTHER HALF: PARTLY.** 1 s became about half a second (20:33.0 to 20:33.5). MUST 3.

## Sound, measured
-14.1 LUFS, true peak -1.8 dBFS, LRA 4.9. No clipping. No silence over 0.6 s under -50 dB except the last 1.8 s. Under speech without guns the bed (music and effects) sits at -32.8 dB, the voice at -16.4: about 16 dB apart, good.
**Guns:** voice taken out of the mix, loudest 50 ms against each word's mean level. About 57 words of 2,737 have something louder than themselves for half their length or more; 17 of them lie between 19:31 and 19:47. Some of the largest numbers are word ends where the word times may include silence, so I rely on the full-voiced words: "cannon" +5.9 dB (0:35.8), "Henry" +5.2 (3:31.7), "Breymann" +6.2 (14:40.1), "officers" +5.1 (19:31.8), "camp" +7.2 (19:35.8), "cannon" +5.7 (19:37.0), "fortunate" +5.1 (19:40.5).

## Holds over 4 s with little new
12:56 to 13:05 (Peters); 14:30 to 14:37 (ONE FRESH MAN); 16:52 to 16:56; 21:24 to 21:38 (end screen, acceptable).

## Respect and truth
Nothing disrespectful. Tradition, family stories, the counts and the walk-out are marked honestly. One slip is wrong by the calendar (NICE 3).

## MUST
1. **14:40 to 14:48 and 19:31 to 19:47 (also 0:35.8, 3:31.7): guns still 5 to 7 dB over full-voiced words.** Fix in `tools/mix_a_km.py`: `GUN_OVER` from 2.5 to about -2; let the guard also work on quiet word ends (its -30 dB floor skips them) and allow more than 9 dB of reduction. Or move the shots of 19:31 to 19:47 into the rests at 19:33.8, 19:39.0 and 19:43.8. Audio only, no render. Then a person listens.
2. **9:22.75 to 9:24.75 and 14:19.75 to 14:22.75: BAUM and WARNER are cut off by the top of the frame while their names are spoken** (9:23.3, 14:20.4); Warner's is clipped again at 14:26 to 14:27.2. Fix: plant both banners about 60 px lower (720p), or start the camera that much higher.
3. **20:33.0 to 20:33.5: after THE OTHER HALF the Saratoga surrender flashes back before the clouds.** Fix: hold the card until the clouds are full (its `until` from e-1 -1.1 to about -0.4), or start the cloud pass under the card.
4. **21:17.6 to 21:20.7: WHICH COMMANDER NEXT? covers the head of the Saratoga pin.** Fix: put both slips bottom left, where the three moves stood until 21:15.

## NICE
1. 14:38.0 to 14:38.5: BAUM'S GUNS crosses STARK; hang the tag left of the guns.
2. 4:30.5, 11:44.7, 12:33.1: boxes or banners doubled for a few frames; hard cut on matching positions.
3. 16:28 to 16:41: 18 SEPTEMBER with FIVE MINUTES PAST MIDNIGHT is by the calendar the 19th; write NIGHT OF 18 SEPTEMBER.
4. 18:08: the key clips a red box; move it 30 px left or down.
5. 12:56 to 13:05: Peters is charged and nothing moves; send one small blue box at him.
6. 16:42 to 16:47 and 17:08 to 17:14: battles "heard" without smoke or a shot; add two distant ones.
7. 14:29 to 14:37: the card says TIRED, the voice says "fatigued"; print FATIGUED.
8. 19:20 to 19:25: Riedesel's page is about half the size of the others, unreadable at 640 px; enlarge it.
9. 20:28 to 20:30: FRANCE JOINS THE WAR touches the prisoners, and France is never seen.
10. 0:31 to 0:41: a banner BAUM stands in the hook, though his name is first spoken at 9:23; leave it off.
11. 3:28 to 3:40: the firing ships slide out at the bottom edge; hold the camera a little lower.
12. 21:24 to 21:38: NEXT names nobody; a real name if the owner has chosen one.
13. 12:33 to 12:36.5: the date slip clips the top of the name BAUM; banner 20 px lower.

**Joins to check again when the real opening is in:** 28.25 to 28.4 s goes from the desk to the battle under broken cloud within about four frames; the clouds should be full there.

**A person must listen to:** every gun in MUST 1; "ten fatigued ones" (3:41), "Wasmus" (11:25), "Peters, you damned Tory" (12:55), "Wolfenbüttel" (13:34), "Riedesel" (18:19), "Death is not the worst of evils" (20:59).
