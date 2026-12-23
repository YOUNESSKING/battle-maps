# Geronimo FULL FILM, ROUND 2: CRITIC B (story + sync / sound + readability + In The Margins format)

Judged: `build/geronimo.mp4` (1608.1 s = 26:48, 1920x1080, 30 fps; voice ends 1592.1 s, then a 16 s end screen). The 720p copy was still being encoded during this review, so every frame here comes from the 1080p master: 2 fps overview sheets of the whole film, 10 fps strips at suspect spots, full-res crops for text sizes.

How I checked it:
- **Words:** faster-whisper base.en word timestamps over `audio/voice_owner.wav` (4,126 words). Paragraph starts match `timing.json`, so film time = voice time.
- **Motion:** a 10 fps motion map (96x54 grey diff). A hold = motion below 0.25 for more than 4 s.
- **Gunfire:** the `film_audio_log.json` volley, checked against the voice-only RMS.
- **Loudness:** ffmpeg ebur128 with true peak, run on the master.

**Mapping r1 times to r2 times:** r2 = r1 − 14.3 s + 0.9 s × (the number of chapter starts passed). For example, r1 ch2 at 352.7 s is now 339.9 s.

## STAKES TEST: PASS

The first spoken sentence (0.0-10.1 s): *"In eighteen eighty-six, about five thousand American soldiers were hunting fewer than forty Chiricahua Apaches along the Mexican border, and they were about to fail."*

Why it passes:
- The main clause names what is about to be lost: the biggest manhunt of the Indian Wars is about to fail.
- The 5,000 vs fewer than 40 ratio makes the stake concrete.
- It passes the swap test: the line belongs to this story only.
- The title's promise is spoken at 11.1-17.3 s ("That army never caught Geronimo. And yet he died a prisoner of war, more than twenty-two years later"). It has its own pictures: the PRISONER OF WAR stamp at 15.0 (word 14.6) and MORE THAN 22 YEARS at 16.5 (word 16.4).

## Scores

| | r1 | r2 | Why |
|---|---|---|---|
| STORY + SYNC | 8.3 | **8.8** | The tighter cold open now flows: 5,000 vs 40 → never caught → died a prisoner → women and children → the May fights → Skeleton Canyon → 500 sent east → what gets left out → the A PROMISE card → title at 1:36 → chapter 1 at 1:42. The open-loop line finally has its own picture (the A PROMISE · SKELETON CANYON card, 82-87 s, on "promise" 81.9). The closing "A promise did." now lands on THE PROMISE seal (1581, word 1580.7). Every r1 sync defect is gone: the stray yellow border line, the black-unit flash, the early dek, and the unshown Fort Marion. About 130 events checked; only one is a hair early (fix 6). Points come off for: chapter cards that arrive with the first word rather than in the new silence; a 6 s frozen hold under Crook (229-235); and two late or loose cues (horses and supplies; the parade photo). |
| SOUND + READABILITY | 8.4 | **8.6** | Loudness **-14.2 LUFS** and true peak **-2.6 dBTP** (r1 -1.6): solidly inside the limit now. The one carbine ripple sits in a voice gap. The Tribolet tag is now white on a dark plate, and Fort Marion is labelled in bright carved type. Chapter cards hold 2.5-4 s (r1: 1.5-2). Still open: "Chiricahua" is still heard as "Chiri-cala" 9 of 18 times; italic key sub-lines survive in a few scenes ("prisoners in Florida", about 11 px); the 16 s end screen is frozen. |
| FORMAT (In The Margins) | 8.6 | **9.0** | Every element of the recipe is there and better paced: the cold open is 1:42 and no longer pre-tells chapter 2; ONE open loop is planted, re-armed and paid off; 8 named chapter cards, each with an end teaser; primary quotes on cards; exact numbers; subscribe asks framed as research at 5:40 and 19:32; a comment prompt and a next-film link. The length of 26:48 is inside 26-30 with no padding, and there are no Top-3 leftovers. |

**Verdict: SHIP YES.** The stakes test passes, nothing on screen comes before its word in a way a viewer would notice, and the sound is on the lock. The fixes below are polish. Do 1-3 if one more scene/audio pass is planned anyway, but none of them blocks shipping.

Respect and truth still pass:
- There is no hero and no villain.
- Violence on every side is told factually: Janos 1851, the scalp bounty, settlers killed on the breakout, Ulzana's 38, Cleveland's "if we cannot hang him".
- There are no "savages".
- Legend is kept apart from the record: Roosevelt's "is said to have", the second-hand last words, the NEVER PROVED card, and Lozen's "no confirmed photograph".
- The 1886 surrender is never called a capture. Clum's 1877 arrest is the only capture, and it is set up as such.
- Mexican troops are grey and labelled.
- Every photograph is real and labelled.

## Measurements

- **Loudness:** I **-14.2 LUFS**, TP **-2.6 dBTP**, LRA 2.5 LU. PASS (r1 fix 10 landed).
- **Gunfire:** there is one volley, c2, with 18 shots at 33.13-33.60 s.
  - The voice gap runs from the end of "shooting." at 33.10 (voice -48 dB) to "Each" at 33.62.
  - The shots fit the gap exactly, with 0.02 s to spare at the far end. No word sits under the guns. PASS, but tight.
  - There is no cannon anywhere, which is correct for 1886.
- **Frame 0:** clean. The dive whites out at about 9.5-10 s (the locked block, as in r1).
- **Holds (motion below 0.25 for more than 4 s), with the new elements that appear in each:**

| Time | Motion | On screen / said | Verdict |
|---|---|---|---|
| 122.3-127.5 | 0.16 | Janos: Mexican troops creep in | slow, OK |
| 152.6-159.3 | 0.15 | bounty card, then the raid arrows | slow, OK |
| **228.8-235.1** | **0.05** | Crook's banner lands at 231, then nothing until APACHE SCOUTS at 237 | **frozen 6 s (fix 2; r1 #13 not done)** |
| 379-389 | 0.03-0.06 | heliograph stars pop one by one | OK, new glints every second |
| 412.0-416.8 | 0.02 | the Miles orders note card | borderline (read-along) |
| 509.5-517.6 | 0.17 | Gatewood's banner, then the KAYITAH / MARTINE tags at about 516 | slow, 6 s between new elements |
| 740-745 | 0.20 | the Cleveland note, built line by line | OK |
| 1582-1591 | 0.15 | SHOULD HE HAVE KEPT RUNNING? card | OK |
| **1592-1608** | **0.00** | end screen | **16 s frozen (fix 5)** |

The archive blocks all carry the slow push, so none of them registers as frozen. Long single images are listed under fix 8.

## Round 1 checklist (critic B)

| r1 fix | Status |
|---|---|
| 1. Misplaced yellow border line ×5 | **FIXED.** At 403-408 the gold dashed border now runs along the real line (with the bootheel step), and every blue box sits north of it on "only the American side". The other four spots show no stray line. |
| 2. Black-unit flash (now about 300.6) | **FIXED.** 10 fps strip 299.5-301: the warm light start is applied cleanly, and the units keep their colours. |
| 3. Headline dek 3-6 s early | **FIXED.** The dek is dropped. PRISONERS OF WAR lands at 62.5 on "prisoner of war" 62.8 (0.3 s early, fix 6). |
| 4. Chapter cards too brief | **PARTLY.** 0.9 s of silence was added, and the cards now hold ch1 103.0-105.3, ch2 339.5-342.3, ch3 524.5-528.3, ch4 657.5-661.5 (0.8 s alone before the voice), ch5 824.5-828.8, ch6 980.5-983.2, ch7 about 1171.8-1175, ch8 about 1366.5-1369.5. But except on ch4 the card cuts in with the first word, and the added silence plays under the outgoing scene. Fix 1. |
| 5. Yaqui River frozen | **PARTLY.** The red camp now slips off over the ridge by 459, and a HORSES · SUPPLIES mark appears, but about 3 s after its words (fix 3). |
| 6. Fort Marion named, not shown | **FIXED.** The bright carved *Fort Marion* / *St. Augustine* label and the prisoner marks are on screen at 885-890 on "Fort Marion" 888.7. |
| 7. Open-loop line without a picture | **FIXED.** The A PROMISE · SKELETON CANYON · SEPTEMBER 1886 card at 82-87 is on "promise" 81.9. |
| 8. Cold open too long / pre-tells ch2 | **FIXED.** The cold open is 1:42 (title 1:36). The mirrors and "3,000 miles" lines are gone, and "3,041 miles" now first lands in ch2. |
| 9. Parade photo one beat late | **PARTLY.** The photo is at about 1310.0, on the seam between "good show" (1309.4) and "A few days later" (1310.6). Fix 7. |
| 10. True peak | **FIXED** (-2.6 dBTP). |
| 11. Phone readability | **MOSTLY.** The Tribolet tag is now white on a dark plate (about 20 px caps). Fort Marion is bright. THE ARMIES sub-lines are gone in most scenes but remain in the Florida scenes ("prisoners in Florida", italic, about 11 px). St. Augustine and a few carved names are still pale. |
| 12. "Chiricahua" heard as "Chiri-cala" | **NOT DONE.** Whisper hears 8 "Chiricala", 1 "Chiracala", 1 "Chirica" and 8 near-correct "Chirakawa / Chiricawa". It is the people's name, so check it by ear (fix 4). |
| 13. Holds at 242/607 (now 229/596) | **PARTLY.** The 596-600 hold is gone (the TO FLORIDA trace and NOT YET TRUE are on their words). The Crook hold remains (fix 2). |
| 14. End screen frozen | **NOT DONE** (fix 5). |

## Round 1 checklist (critic A items that touch story or readability)

| A fix | Status as seen here |
|---|---|
| 1. Railroad and modern border on the 1820s-1850s maps | **NOT FIXED** (look). The Gadsden-shape dashed border is still drawn under 1835 at 144-150 s. Critic A's call. |
| 2. Parade at street scale | **FIXED.** A ring on Washington, the PENNSYLVANIA AVENUE tag, and the chiefs listed in a side box on their names (1292-1301). |
| 3. Fort Sill label inside New Mexico | **PARTLY.** At 1541 and 1577 "Fort Sill, Oklahoma" is still carved inside the upper right of the apacheria frame, not as an edge pointer (fix 9). |
| 7. Buffalo archive | The Buffalo 1901 C. B. Arnold portrait is on "Pan-American ... Buffalo" (1229-1231). OK. |
| 10. Two lower cards dissolving over each other at 16:50 | **FIXED.** "ABOUT 110 SENT" is fully out at 1003.0 before "ALMOST NONE BY CHOICE" comes in at 1003.5. |
| 13. Quote cards held more than 10 s | **NOT CHANGED.** Gatewood's terms run 575-587 and the Drum telegram 798-811. They are read-along, so this is acceptable (fix 8). |

## Sync log (whisper word vs on-screen event; ±0.25 s tolerance; "late" is fine unless more than 2 s)

| Film t | Event | Word (whisper) | Result |
|---|---|---|---|
| 0.5 | plaque 1886 | "1886" 0.1 | OK |
| 5.0 | FEWER THAN 40 | 4.6 | OK |
| 13.5 / 15.0 / 16.5 | GERONIMO / PRISONER OF WAR / MORE THAN 22 YEARS | 12.3 / 14.6 / 16.4 | OK |
| 26 / 28 | *Sierra Madre* / MEXICAN TROOPS | 23.9 / 25.5 | OK |
| 30 | plaque MAY 1886 | "Twice that May" 27.6-28.9 | OK |
| 33.13-33.6 | carbine volley | gap 33.10-33.62 | OK (tight) |
| 40 / 44 | *Skeleton Canyon* / seal A PROMISE | 38.6 / 43.3 | OK |
| 46.5 / 48 / 52 / 56 | train mark / ALMOST EVERY CHIRICAHUA / ABOUT 500 PEOPLE / NEVER JOINED THE BREAKOUT | 45.9 / 47.5 / 52.0 / 54.6 | OK |
| 62.5 | headline PRISONERS OF WAR | "prisoner of war" 62.8 | 0.3 s early (fix 6) |
| 70 / 74 / 78 | parade / world's fair / 1907 portrait | 69.5-71.3 / 74.7 / 77.2 | OK |
| 82-87 | A PROMISE card | "promise" 81.9 | OK (new) |
| 96 | title GERONIMO WAS NEVER CAUGHT | after "really ended" 95.5 | OK |
| 103.0 | CHAPTER 1 card | "His" 103.2 | OK, but no lead-in (fix 1) |
| 118 / 138 / 148 | MEDICINE MAN · WAR LEADER / "I had no purpose left" / 100 pesos card | 116.9 / 137.4 / 146.8 | OK |
| 168 / 180 | HOT · LOW · MALARIA / THE ONLY CAPTURE · 1877 | whisper gap / 181.1 | OK |
| 195 / 216 / 222 / 228 | ABOUT 140 / ABOUT 1,200 MILES / ULZANA'S RAID · 38 KILLED / MORE THAN 400 STAYED HOME | 194.4 / 214.9 / 218.8 / 226.2 | OK |
| 231 / 237 | Crook banner / APACHE SCOUTS | 230.8 / 235.6 | OK (frozen gap between them, fix 2) |
| 303 / 315 / 318 | TRIBOLET · TRADER / ABOUT 40 PEOPLE / CHIHUAHUA'S PEOPLE | 302.4 / 314.0 / 315.8 | OK |
| 321 / 324 / 327 | to Florida trace / TERMS REJECTED / UNCONDITIONAL SURRENDER | 318.9 / 322.4 / 325.7 | OK |
| 339.5 | CHAPTER 2 card | "Before" 339.9 | OK (fix 1) |
| 345-351 | note: the reports · the telegrams · the prisoners' own words | 344.1-347.0 | OK |
| 357 | SUBSCRIBE chip | "subscribing" 353.7 | OK |
| 366 / 369 / 375 | ABOUT 5,000 SOLDIERS / 1 IN 5 / THE BAND: FEWER THAN 40 | 363.3 / 368.3 / 373.6 | OK |
| 381-387 / 390 / 396 | heliograph stars / 27 STATIONS / ARIZONA POSTS · 2,000+ | 379.8 / 388.8 / 395.4 | OK |
| 405-408 | gold border, blue boxes north of it | "only the American side" 400.4, "never crossed into Mexico" 403.8 | OK (fixed) |
| 414 | note "continue a pursuit until capture" | 411.4 | OK |
| 423 / 429 | CAPT. HENRY LAWTON / LEONARD WOOD · APACHE SCOUTS | 421.7 / 430.6 | OK |
| 459 | HORSES · SUPPLIES | 455.7 | about 3 s late (fix 3) |
| 462 / 468-471 | THE INFANTRY: 14 MEN LEFT / Lawton's ledger 3,041 / 0 prisoners | 460.1 / 465.7-470.0 | OK |
| 477 | US TROOPS MAY CROSS INTO MEXICO | 475.5-476.9 | OK |
| 492 / 498 | FORT APACHE, FARTHER NORTH · ABOUT 400 PEOPLE / APACHE SCOUTS | 489.3-490.7 / 496.9 | OK |
| 524.5 | CHAPTER 3 card | "In August" 524.8 | OK |
| 531 / 543 | *Fronteras* / MEXICAN OFFICIALS | 530.2 / 541.4 | OK |
| 567-591 | Gatewood photo / Fly portrait / two quote cards | on their lines | OK |
| 600 / 603 | NOT YET TRUE / THE TRAINS: STILL WEEKS AWAY | 599.2 / 600.7-602.3 | OK |
| 621 / 630 / 639 | *the American side* / MEXICAN TROOPS / GERONIMO | 620.8 / 630.4 / 638.7 | OK |
| 651 | *Skeleton Canyon* | 650.1 | OK |
| 657.5 | CHAPTER 4 card | "Miles" 658.3 | OK, and the best card: 0.8 s alone |
| 663 / 669 | plaque 3 September / 4 September | 660.6 / 668.3 | OK |
| 678-715 | *Story of His Life* page, stone quote, Miles photo, "wiped out", Naiche, "five days" | on their lines | OK |
| 723-729 / 732 | Miles report note / UNCONDITIONAL SURRENDER · WHAT THE PRESIDENT WAS TOLD | 716-726 / 731.0 | OK |
| 738 / 741-747 | plaque steps back to AUG. / Cleveland note built to "hang him" | "two weeks before" 733.7 / 747.2 | OK |
| 753 / 762 / 765 | 3 MEN AND 3 WOMEN / "fourth time" note / MILES: THE LAST TIME | 752.3 / 759.7 / 764.0 | OK |
| 771 / 780 / 789-792 | Bowie Station / SIX WEEKS / TRIED AND HANGED · THE PRESIDENT: TRIED TOO | 769.1 / 778.9 / 788.3-790.9 | OK |
| 798-811 | Drum telegram quote card | 798.1 | OK (12 s read-along) |
| 822 / 824.5 | TO FLORIDA, BUT NOT TOGETHER / CHAPTER 5 card | 821.2 / 824.7 | OK |
| 831-847 | 15 MEN · FORT PICKENS · CLOSE CUSTODY / 11 WOMEN · 6 CHILDREN · 2 SCOUTS · FORT MARION | 829.7-845.8 | OK |
| 864.5 / 871.5 / 875 | "an attraction" / PASS · BOAT TRIP / 459 VISITORS | 862.4 / 869.5 / 873.5 | OK |
| 885-890 | *Fort Marion* / *St. Augustine* + marks | 888.7 | OK (fixed) |
| 899.5 / 903 / 913.5 | ABOUT 380 / ABOUT 500 HELD IN FLORIDA / ROOM FOR ABOUT 150 | 897.7 / 902.2 / 909.9 | OK |
| 920-952 | Harper's scouts, Kayitah and Martine, Fort Marion, Chatto, Crook, Chatto quote | on their lines | OK |
| 959 | 5 DAYS → ABOUT 6 MONTHS LATE | 955.0-957.9 | OK |
| 980.5 | CHAPTER 6 card | "In November" 980.6 | OK (fix 1) |
| 997.5 / 1001 / 1003.5 | ABOUT 110 SENT / SOME MARRIED · SOME IN THEIR TWENTIES / ALMOST NONE BY CHOICE | 996.4 / 999.7-1001.7 / 1002.6 | OK |
| 1008-1033 | Carlisle, Pratt quote, before/after photos | on their lines | OK |
| 1036 / 1043 / 1052 | TUBERCULOSIS IN THE DORMITORIES / Carlisle ledger / officer's note | 1034.3 / 1039.6 / 1047.4 | OK |
| 1062.5 / 1082.5 | ABOUT 350 PEOPLE / MOSQUITOES · MALARIA | 1061.1 / 1081.4 | OK |
| 1085-1128 | Mount Vernon photos, Eugene Chihuahua quote, Company I, Walter Reed | on their lines | OK |
| 1132.5 / 1135-1145 | AN ARMY REPORT COUNTS THE DEAD / ledger 498 · 119 · 1 IN 4 | 1132.8 / 1134.6-1144.8 | OK |
| 1147.5 / 1157-1160 | LOZEN card / Crook note | 1147.7 / 1155.6 | OK |
| 1169 / 1172 | BUT NOT HOME / CHAPTER 7 card | 1169.2 / 1172.0 | OK |
| 1181 / 1187 / 1196 | SUBSCRIBED chip / 296 PEOPLE / STILL CLOSED TO THEM | 1179.6 / 1185.8 / 1194.4 | OK |
| 1202 / 1211 / 1217 | KIOWA + COMANCHE LAND, SHARED / A DOZEN VILLAGES / STILL PRISONERS OF WAR | 1202.3 / 1206.7 / 1214.8 | OK |
| 1223-1247 | 1898 portrait, Omaha, Buffalo 1901, St. Louis 1904 | 1224.6 / 1230.8 / 1235.3 | OK |
| 1250-1261 | Omaha 1898 Rinehart portrait, 11 s | "met Nelson Miles again ... asked to go home" | one image too long (fix 8) |
| 1262-1271 / 1274-1282 | Apache Mission, Fort Sill / Fair quote | 1261.8 / 1271.4 | OK |
| 1286-1301 | Washington ring / PENNSYLVANIA AVENUE / five chiefs listed by name | 1285.2 / 1291.1-1300.2 | OK |
| 1310 | parade photo SIX CHIEFS (E. S. Curtis) | "good show" 1309.4 / "A few days later" 1310.6 | on the seam (fix 7) |
| 1319-1336 | "Great Father" quote / Roosevelt photo | 1316.9 / 1327.6 | OK |
| 1340 / 1346-1349 | Barrett and Daklugie 1906 / seal 1906 STORY OF HIS LIFE · DEDICATED TO THEODORE ROOSEVELT | 1341.3 / 1345.3-1348.2 | OK; the seal covers the GERONIMO tag (fix 10) |
| 1352-1361 / 1364 | "my fathers' land" note / THREE MORE WINTERS | 1352.2 / 1363.1 | OK |
| 1367 / 1373 / 1385 / 1388 | CHAPTER 8 card / BOWS AND ARROWS · *Lawton* / POST HOSPITAL / plaque 17 February | 1366.4 / 1370.1-1371.2 / 1382.1 / 1384.6 | OK |
| 1391 / 1394 | STILL A PRISONER OF WAR / Daily Ardmoreite | 1390.5 / 1392.7 | OK |
| 1403 / 1415 / 1424 | Daklugie family photo / grave 2020 / NEVER PROVED | 1402.9 / 1413.9 / 1423.4 | OK |
| 1436 / 1439 / 1442 | ARTILLERY SCHOOL / "A permanent home." / NO RETURN WEST | 1434.8 / 1439.2 / 1441.3 | OK |
| 1451 / 1457 / 1466 | seal ACT OF CONGRESS 1912 / ABOUT 180 / ABOUT 80 | 1449.0 / 1457.1 / 1465.4 | OK |
| 1475 / 1481-1493 | Naiche / ledger 500 → 260 → 27 YEARS → SOME BORN PRISONERS | 1474.3 / 1480.2-1493.2 | OK |
| 1499 / 1508 | paratroopers 1942 photo / "GERONIMO!" card | 1499.2 / 1507.5 | OK |
| 1526 / 1532 / 1538 | THE FAMILIES CAME, MONTHS LATE / HIS PEOPLE WAITED A CENTURY LONGER / PROCLAIMED 2011 | 1524.4 / 1529.7 / 1536.8 | OK |
| 1547 / 1553 / 1557.5 | 30 ACRES / 125 YEARS / Haozous quote | 1544.8 / 1550.2 / 1556.8 | OK |
| 1562 / 1568 / 1571 | ABOUT 1,880 ACRES / 55 ACRES / Cochise Stronghold ring | 1561.7 / 1567.4 / 1570.3 | OK |
| 1580 / 1581 | NEVER CAUGHT · 1886 stamp / seal THE PROMISE | 1579.2 / "A promise did" 1580.7 | OK (new; excellent) |
| 1583 / 1589 | SHOULD HE HAVE KEPT RUNNING? / NEXT: AFTER THE LITTLE BIGHORN | 1583.2 / 1587.8 | OK |

## FORMAT check (In The Margins, study 11 section 6)

- **Cold open:** 1:42, with the title at 1:36. #27's was 1:25 and the brief asks for about 1:00-1:30, so this is close enough given the paradox it has to set up. There is no repetition of chapter 2 now.
- **ONE open loop:** PASS.
  - It is planted at 43 s ("laid down his rifle on a promise") and stated at 81-90 s with its own card.
  - It is re-armed at the ch3 teaser ("argued over for the next twenty-seven years") and in ch4 (the stone, "five days", Drum's "conditions and promises").
  - It is paid off at 25:16 ("So, was the promise kept?") and closed on "A promise did." with the seal.
- **Chapters:** 8 named cards plus the payoff. The chapter lengths are 3:57 / 3:05 / 2:13 / 2:47 / 2:36 / 3:11 / 3:14 / 2:30, and the payoff is 1:16. Every chapter ends on a teaser. The cards hold 2.5-4 s, which is now enough to register as chapter breaks.
- **Quotes and numbers:** 13 quote cards with source lines; ledgers for 3,041, 498/119, Carlisle and 500→260; exact figures throughout. PASS.
- **Subscribe asks:** 5:40 (the brief says ~4-5; a little late but acceptable) and 19:32. Both are framed as research ("the reports, the telegrams and the prisoners' own words"; "pays for the next stack of reports"). PASS.
- **No padding, no Top-3 leftovers:** PASS. I found no "moves", method cards, "legendary" or "tactical".
- **Length:** 26:48. PASS.

## Remaining fixes (numbered, most important first; all polish, none blocking)

1. **Chapter cards should own the new 0.9 s silence (ch1 103.0, ch2 339.5, ch3 524.5, ch5 824.5, ch6 980.5, ch7 about 1171.8, ch8 about 1366.5).**
   - Now the outgoing scene plays through the silence, and the card cuts in with the first word.
   - Move each chapter scene's start (its card) 0.9 s earlier, to the start of the silence, as ch4 already does (card 657.5, voice 658.3). Then each card has a beat of its own before the narrator speaks.
   - This is a scene-boundary shift in the assembly list, so no voice change is needed.
2. **228.8-235.1: a 6 s frozen frame under "General George Crook. Crook trusted one weapon above all others."**
   - Have Crook's blue boxes start south from Fort Bowie as soon as the banner lands (231.4).
   - Or bring the scout boxes in on "one weapon" (233.1) and keep APACHE SCOUTS on 235.6.
3. **459: HORSES · SUPPLIES arrives about 3 s after "horses and supplies" (455.7).** Pop the mark at 455.7, and slip the red camp marks east over the ridge on "got away" (452.7). At 457.5 they are still sitting in the camp.
4. **"Chiricahua" is heard as "Chiri-cala" in 9 of 18 places (e.g. 5.7, 48.3, 110.1, 163.3, 224.6, 486.7, 1573.0 s).**
   - Listen once. If voice A really drops the "-hua", respell it in the lexicon (e.g. "Chiri-CAH-wah") and re-voice those words only.
   - It is the people's name, and the film says it 18 times.
5. **1592-1608: the end screen is 16 s of a dead-still map.** Give it a slow drift or the cloud layer. The YouTube end-screen elements sit on top either way.
6. **62.5: the headline PRISONERS OF WAR comes 0.3 s before "prisoner of war" (62.8).** Delay the cut by 0.4 s (1c: nothing before its word).
7. **1310: the SIX CHIEFS parade photo sits on the seam into "A few days later, Geronimo was brought to see the President."** Bring it in 1.5 s earlier, on "I wanted to give the people a good show" (1308.2), and hold it to 1311. Then the Geronimo 1903 portrait carries the White House line.
8. **Long single images (polish).**
   - At 1249.2 ("met Nelson Miles again"), cut from the Omaha portrait (1250-1261) to the Miles photo already used at 693. Two images then cover the two newspaper versions.
   - Optional: trim the Gatewood terms card (575-587) and the Drum card (798-811) to a single entry each with a slow push, so neither holds a dead frame past its last word.
9. **1541 and 1577: "Fort Sill, Oklahoma" is carved inside the apacheria frame (upper right), which reads as a place in New Mexico** (critic A r1 #3, partly). Make it an edge pointer ("→ FORT SILL, OKLAHOMA") at the right frame edge, with the ring on the pointer.
10. **Small readability items.**
    - The italic sub-line "prisoners in Florida" in THE ARMIES key in the Florida scenes (885-990) is about 11 px at 1080p: drop it, as in the other scenes.
    - The carved *St. Augustine* is pale: add a darker halo.
    - At 1346-1349 the 1906 STORY OF HIS LIFE seal covers the red GERONIMO tag: lift the seal about 60 px or hide the tag while the seal shows.
11. **33.13-33.60: the carbine volley fills the voice gap exactly (0.02 s to spare before "Each").** It passes, but if c2 is ever re-voiced, give the gap 0.3 s more.
12. **For critic A:** the modern (Gadsden-shape) border is still drawn on the 1835 map (144-150 s). Look only; there is no story impact.

## What works (keep)

- The re-voiced cold open: shorter, still paradox-first, and it no longer gives away chapter 2.
- The open loop now has three pictures: the 43 s seal, the 82 s A PROMISE card, and the 1581 seal on "A promise did". It is the strongest hook-to-payoff arc of our two Margins films.
- Sync discipline: about 130 events checked, with one hair-early cut. The plaque follows the narration back and forth in time (AUG. for "two weeks before", NOV. 1886 for Carlisle, 17 February on its day).
- Legend vs record, the scouts' betrayal (Chatto's medal), Carlisle before and after, and the 498/119 ledger all remain earned emotional peaks, told without a hero or a villain.
- The sound sits on the lock with real headroom (TP -2.6), and the only gunfire in the film is where history put it.
