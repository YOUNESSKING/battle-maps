# Geronimo FULL FILM, ROUND 1: CRITIC B (story + sync / sound + readability + In The Margins format)

Judged: `build/geronimo.mp4` (1614.33 s = 26:54, 1920x1080, 30 fps). I took frames from `build/geronimo-720p.mp4` (same build) at 2 fps and used the 1080p master for crops.

How I checked it:
- **Words:** faster-whisper base.en word timestamps over `audio/voice_owner.wav` (voice A, 4,153 words; the paragraph starts match `timing.json`, so film time = voice time).
- **Frames:** six 3-s overview sheets of the whole film, plus 0.5-s sheets of every suspect spot.
- **Motion:** a 10 fps motion map (96x54 grey diff).
- **Gunfire:** the shots in `full_shots.json`, with a 50 ms RMS of the mix around them.
- **Loudness:** ffmpeg ebur128 with true peak.

The bar is #27's final round (8.9 / 8.6). #27's round 1 scored 8.0 / 8.5.

## STAKES TEST: PASS

The first spoken sentence (0.00-10.10 s): *"In eighteen eighty-six, about five thousand American soldiers were hunting fewer than forty Chiricahua Apaches along the
Mexican border, and they were about to fail."*

Why it passes:
- The main clause names an outcome that is about to happen: the largest manhunt of the Indian Wars was about to fail.
- The 5,000 vs fewer than 40 ratio makes the stake concrete.
- It passes the swap test: the line belongs to this story only.
- The paradox is complete by 17.3 s ("never caught ... died a prisoner of war"), and the title's promise is spoken by 11.3-15.3 s (PASS).
- Since the pilot, "died a prisoner of war" has its own picture: a PRISONER OF WAR stamp at 14.6 s and MORE THAN 22 YEARS at 16.4 s, on their words.

## Scores

| | r1 | |
|---|---|---|
| STORY + SYNC | **8.3 / 10** | The script is the best of our In The Margins films. One promise is planted at 0:57 and 1:35, kept alive at every chapter end, and paid off at 25:23. It uses real primary quotes, and the legend is kept apart from the record. Almost every card, tag, plaque roll and seal lands on its word. Points come off for: a misplaced yellow "border" highlight that appears five times; a one-frame black-silhouette glitch at 5:14; a cold open that runs to 1:56 and gives away chapter 2; a headline card shown 3-5 s before its words; and four or five near-frozen holds of 4-7 s. |
| SOUND + READABILITY | **8.4 / 10** | -14.1 LUFS and TP -1.6 dBTP: both pass, with TP right on the limit again. The single carbine ripple sits in a clean pause. Frame 0 is clean (luma 91). The MEXICAN TROOPS tag is now grey and readable. Points come off for: chapter title cards that flash for only 1.5-2 s; tiny italic sub-lines in THE ARMIES key; a few low-contrast grey tags and carved names; "Chiricahua" heard as "Chiracala" 8 times (check by ear); and a 17 s frozen end screen. |
| FORMAT (In The Margins) | **8.6 / 10** | Every element of the recipe is there: a paradox cold open; ONE open loop that is paid off; 8 named chapter cards, each with an end teaser; exact numbers (3,041 miles, 459 visitors, 119 of 498 dead, 30 / 1,880 / 55 acres); primary quotes on quote cards; two subscribe asks framed as research (5:53, 19:40); a comment prompt and a next-film link. There are no Top-3 leftovers (no "moves", no method cards, no "legendary"). The length of 26:54 is inside 26-30 and not padded. Points come off for: the long cold open, which repeats chapter 2 (mirrors, Mexican troops, "three thousand miles"); chapter cards too brief to work as chapter breaks; and chapter 3 is short (2:13). |

## Verdict: YES-with-fixes

The stakes test passes. The respect rules pass:
- There is no hero and no villain.
- The violence on every side is told factually: Janos 1851, the scalp bounty, Ulzana's 38 killed, the settlers killed on the breakout, Cleveland's "if we cannot hang him".
- There are no "savages".
- Legends are flagged as legends: Roosevelt's "good show" is "said to have", the last words are "second-hand", the skull gets a NEVER PROVED card, and Lozen has no confirmed photo.
- The 1886 surrender is never called a capture ("instead of being captured, surrendered" is quoted, and the only capture is Clum's in 1877).
- Every person shown is in a real photograph.

Fixes 1-4 are scene or encode problems that a viewer will notice. They should go in before round 2.

## Measurements

- **Loudness:** integrated **-14.1 LUFS** (PASS), true peak **-1.6 dBTP** (PASS, 0.1 dB inside the limit; the pilot note asked for ≤ -1.8), LRA 2.4 LU.
- **Gunfire:** there is one ripple, c2, at 30.87-31.37 s (18 shots, peaks -8 to -9 dBFS).
  - "shooting." ends at about 30.8 and "Then" starts at 31.3-31.45. The tail is at -23 dB by 31.30, so **no word sits under the guns. PASS** (tight, about 0.1 s).
  - There is no cannon, which is correct for 1886.
  - k2d (13 July, "surprised the camp") correctly shows no fire.
- **Music bed:** -45 to -48 dBFS in voice pauses (33.0-33.35). That is the same quiet bed as #27 and inside the lock.
- **Frame 0:** luma 91.2, the same as frame 1. The pilot's black-pop fix 2 **landed**.
- **Dive:** the fall still starts at about 7.8-8.0 s, with the white-out at about 9.0 s. Pilot fix 3 did not land (the rule is about 6 s). It is the locked dive block, so this is noted, not blocking.
- **Static holds (motion < 0.25 for more than 4 s):**

| Time | Motion | What is on screen / said | Verdict |
|---|---|---|---|
| 135.7-141.9 | 0.10-0.20 | Janos: Mexican troops creep toward the camp under "attacked his people's camp" | slow, borderline |
| 167.0-172.5 | 0.09-0.18 | 1835 map, "raided Apache camps on both sides of the border" | slow |
| 242.3-248.6 | 0.02 | Crook's banner arrives at 244.5, then nothing until the scouts at 249 | 4 s hold |
| 391.7-401.9 | 0.02-0.06 | heliograph glints pop (small) | OK, the glints read |
| 424.6-429.3 | 0.02 | frozen under the Miles orders note card (read-along) | borderline |
| **465.8-473.0** | 0.01-0.04 | the Yaqui River close: the red camp just vanishes about 2 s after "got away over the ridges"; nothing moves for "horses and supplies" | **7 s frozen (fix 5)** |
| 525.5-530.2 | 0.10-0.19 | Gatewood and the two scouts named | slow |
| 607.2-611.4 | 0.01-0.04 | "had already been sent to Florida ... not yet true" | 4 s frozen |
| 867.4-872.2 | 0.15-0.21 | Pensacola gulf map, the boat mark | slow |
| **894.9-901.1** | 0.05-0.12 | the cut to the Florida map: no Fort Marion label or ring under "the old Spanish fortress of Fort Marion was filling up" | **6 s, the place named but not shown (fix 6)** |
| 1301.5-1306.5 | 0.19 | the parade chiefs' tags popping | OK |
| 1597-1614 | 0.00 | end screen | standard; see fix 12 |

## Pilot fixes: did they land?

| Pilot fix | Status |
|---|---|
| 1. Picture for "died a prisoner of war" | **LANDED.** PRISONER OF WAR at 14.6 s, MORE THAN 22 YEARS at 16.4 s, and the units stay on screen to the cut. |
| 2. Frame-0 black pop | **LANDED** (luma 91). |
| 3. Dive ~2 s late | **NOT LANDED** (fall at about 8 s). It is locked, so accept it or move it with the next dive edit. |
| 4. "He chose to stop" frozen | **LANDED.** The red boxes come down the canyon at 52-54.5 s, grey out at about 57 s, and the seal lands at 58 s. |
| 5. THE ARMIES subtitles early and too small | **PARTLY.** The early ones are gone, but the italic sub-lines ("Crook's column + scouts", "the band") are still about 11-12 px at 1080p and unreadable on a phone. |
| 6. MEXICAN TROOPS tag blue | **LANDED.** It is now grey, about 22 px caps, and readable. |
| 7. Phone text sizes | **MOSTLY.** Stamps and cards are about 30-40 px caps. Tags are 18-22 px. Grey tags (ROBERT TRIBOLET · TRADER) and carved names (Fort Marion, Lawton) are still thin and low-contrast. |
| 8. "Twice that May" shows one fight | not changed (accepted, low priority) |
| 9. c2 opens on an empty map | **LANDED** (units are on screen at 19.5 s). |
| 10. TP ≤ -1.8 | **NOT LANDED** (-1.6). |

## Sync log (whisper word time vs on-screen event, ±0.25 s)

| Film t | Event | Word (whisper) | Result |
|---|---|---|---|
| 0.5 | plaque 1886 | "1886" 0.1 | OK |
| 2.5-4.5 | blue pursuit trace | "five thousand American soldiers" 1.9-3.4 | OK |
| 5.0 | FEWER THAN 40 | "fewer than 40" 4.6-5.4 | OK |
| 13.5 | GERONIMO tag | "Geronimo" 12.3 | OK |
| 14.6 / 16.4 | PRISONER OF WAR / MORE THAN 22 YEARS | 14.6 / 16.4 | OK |
| 47 | MORE THAN 3,000 MILES | "3,000" about 45.5 | OK |
| 53.5 / 58 | *Skeleton Canyon* / seal A PROMISE | 53.0 / "promise" 57.6 | OK |
| 68 | ABOUT 500 PEOPLE | "500" | OK |
| 71 | photo GERONIMO · PHOTOGRAPH, 1886 | "Here is what ..." 71.0 | OK |
| **76.5-84** | **headline PRISONERS OF WAR with dek FLORIDA · ALABAMA · OKLAHOMA** | "prisoner of war" 77.1; **"Florida" 79.8, "Alabama" 80.9, "Oklahoma" 82.3** | **the dek is 3-6 s early (fix 3)** |
| 85.5 / 89 | parade photo / world's fair photo | "inaugural parade" 85.3 / "world's fair" 89.0 | OK |
| 95-105.4 | one Gerhard Sisters portrait, slow push-out, 10.4 s | "hold on to that promise from Skeleton Canyon" 95.1-104 | the open-loop line has no promise picture (fix 7) |
| 110 / 113 | gold title / subtitle | "how it really ended" 107.6-109.8 | OK |
| 119 | CHAPTER 1 card | "His name was" 117.0 | OK, but about 2 s on screen |
| 197 | THE ONLY CAPTURE · 1877 | "only time ... captured him" | OK |
| 209 / 230 / 233 | ABOUT 140 PEOPLE / ABOUT 1,200 MILES / ULZANA'S RAID · 38 KILLED | on their words | OK |
| 240 | MORE THAN 400 STAYED HOME | "more than 400" 239.2 | OK |
| 244.5 | Crook's banner | "George Crook" 244.3 | OK |
| 249 | APACHE SCOUTS tag | "Apache scouts" 248.9 | OK |
| **259-261** | **yellow stepped "border" line drawn across the lower map, far from the painted dashed border** | "both sides of the line" | **wrong place (fix 1)** |
| **314.0** | **all units and Crook's banner flash BLACK on a sepia map for about 0.3-0.5 s** (the night LIGHT tween starting) | "two nights" 314.0 | **render glitch (fix 2)** |
| 316 | ROBERT TRIBOLET · TRADER | "Robert" 315.9 | OK (low-contrast grey) |
| **323** | **yellow line box at the top of the frame** | "across the border" 321.5 | **fix 1** |
| 329 | ABOUT 40 PEOPLE | "about forty" | OK |
| 338-341 | seal TERMS REJECTED / UNCONDITIONAL SURRENDER | "rejected ... unconditional" | OK |
| 353 | CHAPTER 2 card | "Before we go on" 352.7 | OK (brief) |
| 359-365 | note: the reports · the telegrams · the prisoners' own words | spoken 356-360 | OK; a good research frame for the subscribe ask |
| 377 / 383 | ABOUT 5,000 SOLDIERS / 1 IN 5 OF THE WHOLE US ARMY | "five thousand" / "one in five" 380.9 | OK |
| 389 | THE BAND: FEWER THAN 40 | "fewer than 40" 386.1 | about 2.5 s late (fine) |
| 404 / 410 | 27 STATIONS / ARIZONA POSTS · 2,000+ MESSAGES | 401.4 / "two thousand" | OK |
| **416-419** | **yellow stepped line again** | "watched only the American side" | **fix 1** |
| 425 | note "continue a pursuit until capture" | 424.6 | OK |
| 455 | RIDGES TO 9,000-10,000 FEET · LAWTON | "nine and ten thousand" | OK |
| 473 | THE INFANTRY: 14 MEN LEFT | "14" 472.6 | OK |
| 479-482 | ledger card (3,041 miles) | "three thousand and forty-one" | OK |
| **488** | **yellow stepped line** + US TROOPS MAY CROSS INTO MEXICO | "cross the border" | the card is OK; **the line is fix 1** |
| 506 | ABOUT 400 PEOPLE | "nearly four hundred" | OK |
| 539 | CHAPTER 3 card | 536.8 | OK |
| 578-603 | Gatewood photo, Fly portrait, two quote cards (11 s and 4 s) | read along | OK |
| 614 | THE TRAINS: STILL WEEKS AWAY | "trains would not leave for weeks" 612.3 | OK |
| **635** | **yellow stepped line** | "on the American side" | **fix 1** |
| 671 | CHAPTER 4 card | 669.2 | OK |
| 689-725 | *Story of His Life* title page, stone quote, Miles photo, "wiped out" quote, Naiche, "five days" quote | on their lines | OK, strong |
| 734-737 | note: Miles's report "prisoners of war" | 727 | OK |
| 743-758 | seal UNCONDITIONAL SURRENDER; the plaque steps back to AUG. 1886 for "two weeks before"; Cleveland note | on the words | OK |
| 764 / 770 / 776 | 3 MEN AND 3 WOMEN SLIPPED AWAY / "fourth time" note / MILES: THE LAST TIME | on the words | OK |
| 791 / 800-806 | SIX WEEKS / seal TRIED AND HANGED · THE PRESIDENT: TRIED TOO | on the words | OK |
| 809-820 | Drum telegram quote card, 12 s | read along | OK |
| 833 | headline TO FLORIDA, BUT NOT TOGETHER | "Florida, but not together" 831.9-833.0 | OK |
| 836 / 842-854 | CHAPTER 5 card / 15 MEN · FORT PICKENS · CLOSE CUSTODY · 11 WOMEN · 6 CHILDREN · 2 SCOUTS, built line by line | on the words | OK |
| 875 / 884 | "an attraction" note / 459 VISITORS IN ONE DAY | 872.3 / 883.3 | OK |
| 908 / 914 / 923 / 929 | ABOUT 380 / ABOUT 500 HELD IN FLORIDA / ROOM FOR ABOUT 150 / MORE THAN 20 DEAD WITHIN SIX MONTHS | on the words | OK |
| 932 | Harper's 1886 engraving "Indian scouts on Geronimo's trail" | "Among them were the scouts" | OK, labelled |
| 956 / 959 | Crook photo / Chatto quote card | "General Crook" | OK |
| 968 | 5 DAYS → ABOUT 6 MONTHS LATE | "five days ... six months late" | OK |
| 990.3-992.3 | CHAPTER 6 card (**2.0 s**, faded out by 992.5) | "In November" 990.2 | brief (fix 4) |
| 1001 / 1007 / 1013 | MORE THAN 700 MILES TO THE NORTH / ABOUT 110 SENT · SOME MARRIED / ALMOST NONE BY CHOICE | on the words | OK |
| 1016-1043 | Carlisle school, Pratt quote, Choate before/after photos | on the lines | OK, strong |
| 1076 | ABOUT 350 PEOPLE | "three hundred and fifty" | OK |
| 1091 | MOSQUITOES · MALARIA | on the words | OK |
| 1133 | Walter Reed photo | "Walter Reed" 1132.3 | OK |
| 1142 / 1145-1154 | AN ARMY REPORT COUNTS THE DEAD / ledger 498 / 119 / 1 IN 4 | on the words | OK |
| 1157 | LOZEN card, "no confirmed photograph of her is known" | "Lozen" | OK, exemplary |
| 1166-1169 | Crook quote note | on the words | OK |
| 1178 | BUT NOT HOME | "But not home." | OK |
| 1181 / 1190 / 1196 / 1205 | CHAPTER 7 card / SUBSCRIBE chip / 296 PEOPLE / ITS LEADERS WOULD NOT HAVE THEM BACK | on the words | OK |
| 1211 / 1217 / 1226 | KIOWA + COMANCHE LAND, SHARED / A DOZEN VILLAGES / STILL PRISONERS OF WAR | on the words | OK |
| 1232-1268 | Omaha, Buffalo and St. Louis photos, a signed portrait | "Omaha" 1234.5, "Buffalo" 1238.8 | OK |
| 1280-1289 | Fair quote card | read along | OK |
| 1298-1310 | five chiefs' tags, one per name | 1299-1308 | OK |
| **1319** | **parade photo "SIX CHIEFS OF THE INAUGURAL PARADE"** | **"A few days later, Geronimo was brought to see the President" 1318.7** | the parade photo arrives on the next beat (fix 9) |
| 1325-1334 / 1337 | "Great Father" quote / Roosevelt photo | "Roosevelt said no" | OK |
| 1349 / 1355 / 1361-1370 | Barrett photo / seal GERONIMO'S STORY OF HIS LIFE / "my fathers' land" note / THREE MORE WINTERS | on the words | OK |
| 1374-1375.5 | CHAPTER 8 card (**about 1.5 s**) | "In February" 1373.5 | brief (fix 4) |
| 1377.5 / 1397 | *Lawton* / ABOUT 80 YEARS OLD | "Lawton" 1377.4 / "eighty" | OK |
| 1400-1409 | Daily Ardmoreite "DEATH OF OLD GERONIMO" | "buried the next day" | OK |
| 1421-1431 / 1433 | grave photo (labelled 2020) / NEVER PROVED card | the skull story | OK, legend vs record handled well |
| 1448 / 1451 / 1457 | "A permanent home" note / ARIZONA AND NEW MEXICO: NO RETURN WEST / seal ACT OF CONGRESS | on the words | OK |
| 1466 / 1475 | ABOUT 180 / ABOUT 80 | on the words | OK |
| 1484 / 1490-1499 | Naiche photo / ledger 500 out → 260 → 27 years | on the words | OK |
| 1508-1520 | paratroopers 1942 photo / "GERONIMO!" FORT BENNING 1940 card | "Fort Benning" | OK |
| 1532 / 1538 | THE FAMILIES CAME, MONTHS LATE / HIS PEOPLE WAITED A CENTURY LONGER | on the words | OK |
| 1544 / 1553 / 1559 / 1565 | seal PROCLAIMED / 30 ACRES / 125 YEARS / Haozous quote | on the words | OK |
| 1568 / 1574 / 1586 | ABOUT 1,880 ACRES / 55 ACRES / stamp NEVER CAUGHT · 1886 | on the words / "never caught him" 1585.8 | OK |
| 1589 | SHOULD HE HAVE KEPT RUNNING? · NEXT: AFTER THE LITTLE BIGHORN | 1589.3 | OK |

Apart from the headline dek, nothing appears before its word. That is again cleaner than #27's round 1.

## FORMAT check (In The Margins, study 11 section 6)

- **Cold open paradox:** strong. It runs 5,000 vs fewer than 40 → never caught → died a prisoner, then the turn at Skeleton Canyon, then 500 sent east.
- **Cold open length:** 1:56, against the brief's ch1 by ~1:00-1:30 (#27's title came at 1:25). It is too long, and the cause is clear:
  - c-2 (18.5-50.2) tells the whole hunt that chapter 2 tells again: the mirrors, the Mexican troops, and "more than three thousand miles", which returns as "three thousand and forty-one miles" at 7:55.
  - Trimming c-2 brings the title to about 1:35-1:40 (fix 8).
- **ONE open loop, paid off:** PASS. It is planted at 0:57 ("on a promise") and stated at 1:35-1:44 ("Whether it was ever kept is the very last thing we'll come to"). It is re-armed at 11:02, 12:06, 13:47 and 16:03. It is paid off at 25:23: "So, was the promise kept? ... The families came, months late. The home did not come in his lifetime". The closing line, "Five thousand soldiers never caught him. A promise did.", is excellent.
- **8 named chapter cards and end teasers:** PASS on content. Every chapter ends on a forward line: "a very different kind of general", "to do what five thousand could not", "argued over for the next twenty-seven years", "but not together", "their children", "closer to home. But not home.", "three more winters". The cards themselves are on screen for only about 1.5-2.5 s, with no voice gap, so a viewer barely registers a chapter break (fix 4). The chapter lengths run 2:13 to 3:56, all fine; ch3 at 2:13 is under the 3-5 min guide but earns it.
- **Primary quotes and exact numbers:** excellent. There are 13 quote cards with sources in the credit lines (Gatewood's terms, the stone treaty, Stanley's "five days", the Drum telegram, Cleveland's "hang him", Pratt, Eugene Chihuahua, Chatto, Crook, the Fair, "Great Father", "my fathers' land", Haozous), plus three ledgers.
- **Subscribe asks:** at 5:53 (in the brief's ~4-5 window, a little late) and 19:40 (~20). Both are framed as research ("the reports, the telegrams and the prisoners' own words"; "pays for the next stack of reports"). PASS.
- **No padding, no Top-3 leftovers:** PASS. I found no "moves", method cards, "legendary" or "tactical" in the script or on screen.
- **Respect / truth:** PASS (see the verdict).

## Numbered fixes (most important first)

1. **Misplaced yellow border highlight, five times: 259-261, 323, 416-419, 488, 635 s.** A thin gold stepped line (the real AZ/NM border shape with the bootheel step) is drawn far from the painted dashed border, cutting across empty ground or boxing the top of the frame. On a viewer's screen it reads as a stray UI line, and on "both sides of the line" / "only the American side" it points at the wrong place. Project it with the same transform as the painted border (it looks like a basemap-vs-overlay offset in the `border` scenes, k1d/k1e/k2b/k2e/k3d), or drop it and pulse the painted dashed border instead.
2. **314.0 s (ch1-6 start): every unit and Crook's banner flash solid BLACK on a sepia-tinted map for about 0.3-0.5 s.** The night LIGHT tween's start value is applied for a few frames before the scene light settles. Set the start value at frame 0 of the scene, or start the tween at t=0 with no gap, then re-render k1f only. Check the other night/evening scenes too (c-5, ch8-1).
3. **76.5-84 s: the headline card's dek "FLORIDA · ALABAMA · OKLAHOMA" shows at 76.5, but the words come at 79.8 / 80.9 / 82.3 (1c: nothing before its word).** Either drop the dek (keep PRISONERS OF WAR on "prisoner of war" 77.1), or bring the headline in at 79.5 with the dek words revealed one by one on their words.
4. **Chapter title cards are on screen about 1.5-2.5 s, over running speech (ch6 990.3-992.3, ch8 1374.0-1375.5, the others similar).** In this format the card is the chapter break. Hold each card ≥ 3 s, and give the voice a 0.6-0.8 s gap before the chapter's first line (an audio-only pause insert at the 8 chapter starts, then re-time). At minimum, hold the card through the first spoken clause.
5. **465.8-473.0 s (k2d, the Yaqui River): a 7 s frozen frame.** The red camp just disappears about 2 s after "got away over the ridges", and nothing shows "horses and supplies". Have the red marks slip east over the ridge on "got away" (465.2), and turn the camp mark into a small captured-supply mark beside the blue column on "horses and supplies" (468.2). Start a slow camera drift from 466.
6. **894.9-901.1 s (ch5-3): 6 s near-frozen on the Florida map, and Fort Marion is named at 898.6 but not shown.** Put the St. Augustine label and gold ring on "Fort Marion" (898.6) and start the camera zoom then. The label now only appears around 908-911.
7. **95-105.4 s: the open-loop line "So hold on to that promise from Skeleton Canyon ... the very last thing we'll come to" plays over a single portrait pushing out for 10.4 s.** This is the line that has to stick. Cut at "promise" (96.3) to the 1886 A PROMISE seal over the Skeleton Canyon map (re-use the c-3 frame), or at least a 2nd photo (Fly, Embudos), so the loop has a picture.
8. **Cold open runs to 1:56 (brief: ch1 by ~1:00-1:30) and pre-tells chapter 2.** Trim c-2 (18.5-50.2) by about 15-18 s:
   - cut "with a chain of mirrors flashing signals from mountaintop to mountaintop" and "One column alone reported more than three thousand miles of marching and scouting", which are both told in full at 6:28 and 7:55;
   - keep "women and children", "five months", "Twice that May ... soldiers died", "gone again", "Mexican troops hunted them from the south", "It never managed to catch them".

   This brings the gold title to about 1:38. It is a voice edit plus a c2 re-render: worth doing only if round 2 re-voices anyway. Otherwise accept and log it.
9. **1319 s: the parade photo "SIX CHIEFS OF THE INAUGURAL PARADE" arrives on "A few days later, Geronimo was brought to see the President".** Move it 2-3 s earlier, onto the end of the parade map (ch7-4, over "a good show" 1316-1318), or swap it for a White House / Roosevelt image on this line.
10. **True peak -1.6 dBTP again (the pilot asked for ≤ -1.8).** Lower the limiter ceiling by 0.3 dB in the `--audio-only` pass (no re-render).
11. **Phone readability:**
    - THE ARMIES italic sub-lines ("Crook's column + scouts", "the band", "Lawton's column") are about 11-12 px at 1080p: drop them or set them ≥ 18 px.
    - The grey ROBERT TRIBOLET · TRADER tag is about 16 px with grey-on-dark contrast: use the standard dark plate and white text.
    - The carved *Fort Marion*, *Lawton* and *Oklahoma Territory* names are thin and pale: about +25 % size and a darker halo.
12. **"Chiricahua" is heard by whisper as "Chiracala" 8 of 15 times (for example 5.7 s, 525.1 s, 992.8 s).** Listen to it once. If voice A really says "-cala", fix the lexicon spelling (for example "Chiri-cah-wah") and re-voice those words only. It is the people's name, so it matters.
13. **242.3-248.6 s and 607.2-611.4 s: 4-6 s holds at motion 0.01-0.02.**
    - At 244.5 have Crook's blue boxes start moving south from Fort Bowie as soon as the banner lands.
    - At 608.8 start the TO FLORIDA trace on "sent to Florida", not after "not yet true".
14. **Small, optional:**
    - The end screen is 17 s of a dead-still frame (1597-1614). Add a slow drift or the cloud layer, since YouTube end-screen elements sit on top.
    - The c2 "Twice that May" still shows one fight (pilot fix 8, accepted).
    - The dive fall still starts at about 8 s (locked block; log it).

## What works (keep)

- **The script.** It is factual, restrained and humane. Violence is told on every side without glorification. The scouts' betrayal (Chatto's medal: "to wear in the guard-house?") and Carlisle (Pratt's "thoroughly soaked", then the before/after photos) are the emotional peaks, and they are earned.
- **The open loop.** The promise is planted, kept alive and paid off, and the last line inverts the title ("A promise did").
- **Legend vs record.** The Lozen card ("no confirmed photograph"), NEVER PROVED for the skull, "second-hand" last words and "is said to have" for Roosevelt are the right handling, and the way to do it in every future film.
- **Sync discipline.** About 120 cards, tags, seals and plaque rolls checked; all but one land on or just after their word. Ledger lines are built on their numbers, and the plaque even steps back in time when the narration does (AUG. 1886 for "two weeks before", NOV. 1886 for Carlisle).
- **Archive.** Every photo is real and labelled, from the Fly Embudos set, the *Story of His Life* title page and the Choate before/after to the Ardmoreite death notice and the 1942 paratroopers. The 3D-depth and projector frame are consistent throughout.
- **Sound.** On the lock, one clean ripple in a pause, and no fire anywhere it wasn't historically there.
