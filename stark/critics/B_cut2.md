# Critic B: cut 2, whole film (21:36), round 2

Looked at: `build/Stark_cut2_A_720p.mp4`, one frame every second from 0:28 to the end, about 480 px wide on contact sheets; 8 frames a second at three scene joins, 4 a second at two method cards. Sound was measured, nobody listened. Not scored: the stand-in opening (0:00 to 0:28) and the faults the brief lists as already corrected.

## Against the first film
- **1_armies.** First film 3:54 to 5:48: each place is named as it is spoken, cards leave the units free. Stark 9:13 to 10:38: marching equal, rain and night better; the preacher slip no longer covers Stark's face. **Weaker:** the slip READY TO FIGHT / BAUM WAS NOT lies on Baum's own column (9:59 to 10:03; first film 5:07 puts its slip beside the unit). MUST 6.
- **2_dive.** First film 5:46 to 5:52: card, dive, name of the hill in 3 s. Stark 10:38 to 10:42: the fall is as good, night to sun is better. The hill's name comes at 10:49 (first film: 2 s after landing); its place is already being corrected. The chapter cards are now there, in the first film's style.
- **3_battle.** First film 6:31 to 6:54: ring whole in frame, nothing covers a commander. Stark 13:34 to 15:21: turns of fortune clearer (better), and the guns now sound. **Weaker:** the captured guns arrive as if they were Warner's (14:16 to 14:35), and the method card covers Stark's name (15:20). MUST 3 and 4.
- **4_rise.** First film 8:58 to 9:02: clean rise to pin and name. Stark 15:21 to 15:26: pin and BENNINGTON are there on landing, slip lower right. Equal now.
- **5_end.** First film 22:43: title, NEXT with a real name, lamp light. Stark 21:17 to 21:35: title and lamp are there, three pins are the better idea. **Weaker:** NEXT: THE COMMANDER YOU CHOOSE names nobody, and the date plate covers the Saratoga pin. MUST 10.

`check_first_film.py stark`, last line: `FIRST FILM OK`

## Stakes test
"In the summer of seventeen seventy-seven, in New York, the American Revolution was about to be cut in two." **PASS.**

## Scores
- STORY + SYNC **8.0**
- SOUND + READABILITY **7.5** (sound measured, not heard)
- FORMAT **8.0**
- Verdict: **YES-with-fixes.** The big faults of cut 1 are gone. What is left is local: gun level, short method cards, covered names, three soft joins.

## Round 1 list, checked
- **Fixed:** 1 chapter cards; 2 guns sound; 3 key at Bunker Hill; 4 captions, Stark in the third snap, title card; 5 "ten fatigued ones"; 6 the wall and its smoke; 7 MARCH 1776 and the marker; 8 names; 9 the sawmill ride; 10 the road glows, goes red, THE LAST GAP: CLOSED; 12 red to grey; 13 preacher slip; 15 "lost three fourths"; 16 ABOUT 150 MEN; 17 pin and name; 19 "Live free, or die" covered until spoken; 20 one time slip; 21 Langdon's silver and rider; 22 the pile; 23 SUBSCRIBE leaves, Stark comes; 25 MEET BEHIND HIM.
- **Partly:** 11 night light (banner readable, but it hides his men, NICE 12); 14 method cards (alone and large, but the first two are too short, MUST 3); 18 end (MUST 10); 24 date slip (STARK is still clipped at 1:25 and 6:18, MUST 6).

## Sound, measured
-14.1 LUFS, true peak -2.5 dBFS, LRA 5.4 (cut 1: 4.2). No clipping. No silence over 0.6 s under -50 dB except the closing fade.
**Guns:** the mixer placed them itself as "3D-film" shots at +2 dB. In the first 0.25 s of each of the 33 shots I measured, the mix stands at about -9 to -10 dB RMS; the median spoken word stands at -16. Many fall on words: "British ships were firing" (3:22.7), "turned them on Breymann" (14:37.5, 14:38.1), "my brave men" (14:41.2), "Burgoyne called his officers together again" (19:26 to 19:29).

## Holds over 4 s with nothing new
12:53 to 13:02 (Peters, 9 s); 14:28 to 14:35 (ONE FRESH MAN; only the boxes shift); 16:53 to 16:57 (road map); 21:21 to 21:34 (end screen, acceptable for end-screen videos).

## Respect and truth
Nothing disrespectful. "Molly Stark", the preacher, the 96 dead, the family stories and the walk-out are all marked honestly. One place name is on the wrong town (MUST 2).

## Fix list
1. **MUST, 3:22 to 3:33, 14:37 to 14:43, 19:26 to 19:39: guns louder than the words.** Fix: lower shots that fall on a word by about 6 dB, or move them into the pause beside it (3:23.9, 12:14.2 and 12:20.6 already sit in pauses). Keep the locked sound file. Then a person listens.
2. **MUST, 1:13 to 1:19 and 8:01 to 8:16: the two New Hampshire names are swapped.** Stark's farm shows CONCORD, N.H. beside it, though the film calls his home Derryfield at 2:01; when the voice says "At Concord" (8:00) the only name on the map is DERRYFIELD. Fix: DERRYFIELD at 1:13, CONCORD on its word at 8:00.
3. **MUST, 6:26 to 6:27 and 15:20 to 15:21: the lessons of moves 1 and 2 are full on screen for about 1 s;** the third has 4 s (20:19 to 20:22). SHOW THEM ONE THING, DO ANOTHER also covers the name STARK. Fix: 2.5 s each. Bring the first in as soon as the "sheep" page closes and let the rise start later; drop SENT FOR / LOST at 15:19.6 and place the method card above the banner.
4. **MUST, 14:16 to 14:35: two blue gun boxes come up the road with Warner,** so they read as his guns; "Baum's own cannon" is only said at 14:35.3. Fix: keep them out until 14:35, bring them from Baum's hill, red turning blue on "turned them" (14:37).
5. **MUST, 0:51 to 0:55: "the whole army laid down its guns" over a field of blue boxes only,** dated 16 AUGUST 1777. The army that surrenders is not there. Fix: red boxes going grey at Saratoga and date OCTOBER 1777 on "Two months later" (0:50.9).
6. **MUST, slips and cards on names and units:** MEDFORD on Stark's box (2:58 to 3:14); BUNKER HILL card where Stark's line stands (6:07 to 6:12); date slip on STARK (1:25, 6:17 to 6:19); ORDERS: TO THE HUDSON on Lincoln's face (8:23 to 8:24); READY TO FIGHT / BAUM WAS NOT on Baum's boxes (9:59 to 10:03); ABOUT 3 IN THE AFTERNOON on BAUM (12:02 to 12:03); TO THE LAKES, AND CANADA on Fort Edward and the glowing road (17:26 to 17:27); key on red boxes (18:03 to 18:05); date on BURGOYNE (20:00 to 20:01); Digby's page on Gates (20:13 to 20:18). Fix: move each to an empty corner, or shift the camera about 60 px.
7. **MUST, 4:30.6, 5:48.3, 13:33.9: two camera views lie over each other for about a quarter second;** every box and banner is seen twice. The V9 lock asks for continuous moves. Fix: end one scene and start the next on the same camera position, or use the desk's fast swing (as at 15:59).
8. **MUST, 9:29 to 9:31: the marker lights "the regiment of dragoons",** words not spoken, before "ought to be 1300". Fix: light only "ought to be 1300", on "thirteen hundred" (9:29.4).
9. **MUST, 12:24 to 12:27: "the hottest I ever saw in my life" is on the page but never lit;** the marker starts only at "it represented" (12:27.5). Fix: light it from 12:24.5 to 12:26.4.
10. **MUST, 21:14 to 21:35: end screen.** WHICH COMMANDER NEXT? and 1775 TO 1777 cover the Saratoga pin; NEXT names nobody. Fix: slips left of the map, date under the title clear of the pins, a real name for NEXT (the owner's choice).
11. **MUST, 20:29: after THE OTHER HALF card the film drops back to the surrender under FEBRUARY 1778 for about 1 s,** then goes to 1809. Fix: hold the card over the change and open on the 1809 desk.
12. **NICE, 16:30 to 16:36:** Stark's banner hides the three boxes he is leaving with. Put it above them.
13. **NICE, 16:38 to 16:47 and 17:04 to 17:12:** two battles and "still have heard the guns" without smoke or a shot. Add low smoke and two distant shots.
14. **NICE, 17:12 to 17:23:** "to Saratoga" has no name on the map. Print it on its word (17:13.6).
15. **NICE, 3:35 to 3:45:** the ships slide out of the bottom edge while under fire; "ten fatigued ones" is printed at 3:39, spoken at 3:41.8. Open the second line on its word.
16. **NICE, 12:53 to 13:02:** Peters is charged with a bayonet and nothing moves. Let one small blue box run at him.
17. **NICE, 20:22 to 20:26:** FRANCE JOINS THE WAR lies on the prisoners; France is never seen, though the script promises the rise to the globe.
18. **NICE, 2:31:** the name BUNKER HILL stands by the Neck while the lit fort is elsewhere. True to the ground, but add THE FORT beside the box.
19. **NICE, 15:04 to 15:13:** the result card touches the date slip. Move it 20 px right.

**A person must listen to:** every gun named in item 1; "ten fatigued ones" (3:42), "Wasmus" (11:23), "Peters, you damned Tory" (12:53), "Wolfenbüttel" (13:32), "Riedesel" (18:15), "Death is not the worst of evils" (20:55).
