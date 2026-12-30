# Critic B: cut 1, whole film (21:36), round 1

Looked at: a frame every 2 s of the whole film, 640 px frames of the doubtful places. Measured: `Stark_cut1_A_720p.mp4` against the first film's preview. Nobody listened. 0:00 to 0:33 (stand-in) and the listed corrections are not scored.

## Against the first film
- **1_armies.** First film 3:54 to 5:48: armies and commanders move and every place is named as it is spoken. Stark 9:13 to 10:38 is equal on marching, and the rain and night are better. **Weaker:** 2:26 to 2:56 names neither Boston, Charlestown nor the hill; Medford (2:56) has no name. MUST. In Stark 10:28 to 10:33 a slip covers the commander's banner; the first film's cards at 4:56 and 5:17 leave the face free. MUST.
- **2_dive.** First film 5:46: chapter card, dive, name and length of the hill within 3 s. Stark 10:38 to 10:42 is as good a fall, and night turning to sun is better. **Lacks: a chapter card, here or anywhere.** Baum's hill has no name on landing. MUST.
- **3_battle.** First film 6:31 to 6:54: the whole ring in frame, three commanders beside their men. Stark 13:34 to 15:21 has clearer turns of fortune (better). **Weaker:** slips land on boxes (14:22 to 14:25), and the captured guns fire without a sound (14:38).
- **4_rise.** First film 8:58 to 9:02: clean rise to the pin and name KINGS MOUNTAIN. Stark 15:21 to 15:26 rises well and wider, but has no pin or name BENNINGTON; the first thing seen is a slip lying against the red boxes. Weaker, MUST (small).
- **5_end.** First film 22:43: film title, NEXT, next commander, lamp light. Stark 21:17 to 21:36: one SUBSCRIBE plate for 19 s, no title, no next film. Weaker, MUST. Three pins, one per move, is a better idea than the single pin.

`check_first_film.py stark`, last line: `FIRST FILM OK`

## Stakes test
"In the summer of seventeen seventy-seven, in New York, the American Revolution was about to be cut in two." **PASS.** Stand-in placing: its texts sit on their words; GIVEN UP, ALMOST WITHOUT A FIGHT covers the red column (0:16).

## Scores
- STORY + SYNC **7.0**
- SOUND + READABILITY **6.5** (measured, not heard)
- FORMAT **7.0**
- Verdict: **YES-with-fixes**, and a second round is needed. The story holds; the chapter structure, the gun sound and the look of moves 1 and 3 at their high points are not there yet.

## Sound, measured
-14.0 LUFS, peak -2.2 dBFS, LRA 4.2 (first film -14.1, -2.6, 2.6). No clipping. No hole under -50 dB longer than 0.6 s except the last 2.2 s (fade). Pauses between paragraphs sit at about -31 to -36 dB; quietest 14:35 (-42 dB before "He brought up Baum's own cannon") and 19:49 (-41 dB).
Musketry follows its pictures: first shots of the beach volley 5:17.5, word 5:17.6; Nichols' volley 11:50.8, word 11:50.7.
**Cannon stem is empty in all 25 segments (-120 dB, "kit cues 0").** At 14:39 the picture shows gun smoke and the mix sits at -30 dB.
`edit.json` `fx` is empty; the first film has its own list of placed sounds. The dives and rises do have air.

## Holds over 4 s with nothing new
1:36 to 1:41 (Saratoga); 1:54 to 2:00 (letter); 2:01 to 2:12 (empty road map, 11 s); 6:54 to 7:02 (SUBSCRIBE, 8 s); 7:36 to 7:47 (Langdon, slips only); 14:28 to 14:35; 19:20 to 19:25; 21:17 to 21:36.

## Respect and truth
Nothing disrespectful. "Molly Stark", the preacher, the 96 dead and the walk-out are all marked honestly. The Mellen card is now true to the source. Wrong: the key at Bunker Hill, and the date over the 1776 beach walk (items 3 and 7).

## Fix list
1. **MUST, 1:57 to 2:01, 7:00 to 7:03, 15:56 to 15:59, 20:27 to 20:30: no chapter cards.** The voice leaves 3.4 s for each and nothing comes. THE WALL ON THE BEACH, THE RING AROUND THE HILL and THE LAST ROAD are first printed at 21:02, at the end of the film. Fix: MOVE ONE, TWO, THREE and THE OTHER HALF as the first film's dark card, `D.chapter` on the desk and `cards` in `edit.json` over the battle.
2. **MUST, 0:36, 3:21, 5:50, 14:38, 19:09, 19:28: every gun is silent.** Smoke without a shot, in the scene about turning the guns round. Fix: give the gun boxes the kit's locked cannon cues; check that the cannon stem is no longer -120 dB.
3. **MUST, 3:20 to 3:30: key says BRITISH AND GERMANS at Bunker Hill,** where there were no Germans. It also covers CHARLESTOWN NECK and the only firing gun, which is cut by the bottom edge. Fix: key BRITISH in b1, placed top right; bring the ships fully into frame on "British ships" (3:21.8).
4. **MUST, 1:22 to 1:41: the promise has no words.** Three snaps without a caption, Stark missing from the third, then 5 s of still Saratoga under "John Stark's three greatest tactical moves". Fix: caption each snap, Stark's banner in the third, title card on 1:37.8.
5. **MUST, 3:39 to 3:45: the quotation stops at "is worth".** "ten fatigued ones" is not on the page strip, and it is the line that returns at 14:26. Fix: add the next line of the page, lit on 3:41.8.
6. **MUST, 4:36 to 5:20: the wall, the title of move 1, is about 20 px long.** The volley is one small puff. Fix: camera 1.8 to 2 times closer from 4:38 to 5:20, slip A WALL OF STONES on 4:40, a full bank of smoke along the wall at 5:17.6.
7. **MUST, 6:17 to 6:27: Stark walks the beach under 17 JUNE 1775,** while the page says 17 March 1776. Fix: roll the slip to MARCH 1776 on "Nine months later" (6:13.1). On the page, light only the quotation; "17th of" is lit by mistake.
8. **MUST, 2:26 to 3:00: no names.** Fix: BOSTON and CHARLESTOWN on arrival, BUNKER HILL on "hill" (2:30.5), MEDFORD on 2:56.4.
9. **MUST, 2:01 to 2:12: eleven seconds of empty map** during the liveliest family story. Fix: the lone box and banner at the sawmill on 2:05.6, LEXINGTON and a ring on 2:09.2, box leaves on 2:14.
10. **MUST, 18:33 to 19:25: the last road is never drawn.** Nothing shows a way out, so nothing closes; STARK'S KNOB floats well away from his boxes. Fix: road north glows from 18:05, goes dark on "covered the way north" (19:08.5), name beside the guns, slip THE LAST GAP: CLOSED on 19:22.9.
11. **MUST, 16:20 to 16:39: the lamp bleaches the blue boxes white** (they look like surrendered troops); Stark's banner is too dark to read at 16:30 and 16:35, as he "went too". Fix: boxes and banners outside the light layer. The same at 10:28 to 10:38.
12. **MUST, 20:03 to 20:04: black boxes flash** as the red ones turn grey. Fix: cross-fade from red to grey, not through black.
13. **MUST, 10:28 to 10:33: A PREACHER DEMANDS TO FIGHT lies over Stark's name and face.** Fix: slip to the left half.
14. **MUST, 15:19 to 15:21 and 20:25 to 20:29: the lesson is the smallest line** on a card about something else; TAKE THE ONE ROAD HE NEEDS stands under FRANCE JOINS THE WAR. Fix: method card alone, full size, as FIND THE GAP.
15. **MUST, 5:43 to 5:47: marker lights "the moment of presenting themselves",** words not spoken, while the voice says "lost three-fourths". Fix: light "lost three fourths" on 5:43.2 and "many nine tenths" on 5:45.4; crop to three lines, five are too small at 640 px.
16. **MUST, 14:22 to 14:25: a gun box covers the end of ABOUT 150 MEN.** Fix: slip above Warner's boxes.
17. **MUST, 15:22 to 15:31: no name or pin BENNINGTON after the rise; CONGRESS CONDEMNS HIS ORDERS touches the red boxes.** Fix: pin and name on landing, slip lower right.
18. **MUST, 21:17 to 21:36: bare end.** Fix: JOHN STARK title and NEXT line as in the first film, and clear room for the end-screen videos. The next film's name needs the owner.
19. **MUST, 1:43 and 20:45: "Live free, or die" is readable 6 s and 2.5 s before it is spoken.** Fix: cover the first half too, open it on 1:49.7 and on 20:48.1.
20. **NICE, 11:48 to 12:00 and 18:19 to 18:25:** the time stands twice on screen. Drop the big slip.
21. **NICE, 7:36 to 7:47:** a list and no movement; empty slot where HIS SILVER belongs (7:42.6). Fill it, let a small box ride to Stark.
22. **NICE, 6:48 to 6:53:** the pile shows Burgoyne's "gathering storm" of August 1777, the pay-off at 15:43. Use the British letter of 1775.
23. **NICE, 6:54 to 7:02:** SUBSCRIBE stays over "John Stark is about to quit" (6:57.7). Take it off at 6:57 and bring in his banner.
24. **NICE, 3:32 to 3:37 and 4:52 to 5:18:** the date slip clips the names DEARBORN and STARK. Move the camera a little.
25. **NICE, 10:55:** MEET BEHIND HIM touches Baum's boxes and is faint. Move it left, use a slip.

**A person must listen to:** "ten fatigued ones" (3:42), "Wasmus" (11:23), "Peters, you damned Tory" (12:53), "Wolfenbüttel" (13:32), "Riedesel" (18:15), "Death is not the worst of evils" (20:55), the two deep pauses at 14:34 and 19:49, and whether the music is felt at all (the quiet floor between words is -34 dB; the first film's is -32 dB).

## Thumbnails at 168 px
- **A: 8.0.** HE QUIT., the face and the blue ring round red all read; BENNINGTON sits like a town name on the wrong side of the hill, so move it or make it BATTLE OF BENNINGTON.
- **B: 8.0.** Cleanest word and face; the second line just reads, the dates do not; the skin colour stops in a hard line at the grey hair.
