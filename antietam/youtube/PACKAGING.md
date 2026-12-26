# Antietam (#31): packaging

Status: draft for the owner. Nothing here is scored with vidIQ (paid; not used). Line numbers refer to `antietam/research/FACT_NOTES_part1.md` (P1), `FACT_NOTES_part2.md` (P2) and `FACTCHECK_A.md` (FC).

## 1. Titles (each under 100 characters)

**A (recommended main; In The Margins format)**
`Antietam Was America's Bloodiest Day of Battle — So What Happened to the 23,000 Who Fell?`

- Bloodiest day of battle: P1 218-223. The words "of battle" are kept on purpose: P1 223 and P2 265 say plain "bloodiest day in American history" is not strictly true.
- 23,000 who fell: P1 184 and 196 (22,717, "some 23,000"). "Fell" means killed, wounded, missing or captured; the script defines it in k-3.
- The earlier study's shorter form ("America's Bloodiest Day", 79 characters) scored vidIQ 97. That score does NOT carry over to this wording.

**B (test; the famous battle first)**
`The Battle of Antietam Lasted 12 Hours — What Happened to the 23,000 Men Who Fell?`

- About twelve hours of combat: P1 166. 23,000: P1 184, 196.

**C (test; hybrid)**
`23,000 Fell at Antietam in One Day — Where Did the Wounded, the Dead and the Missing Go?`

- One day, 23,000: P1 184, 196. The three groups: P1 181-183 (3,654 killed, 17,292 wounded, 1,771 missing or captured). The film follows each group and says plainly that many of the missing were never accounted for.

## 2. Thumbnail words

Main word: **MOST LIVED.** Small line above it: **23,000 FELL.** (shortened from "23,000 FELL IN ONE DAY" after the critics, 26 Dec)

**Why it works:** most people hear "23,000 fell" as 23,000 graves. The word flips that, and title A then asks what happened to them.

**Why it is true:**
- The script says it: m-5, "Most of them lived." FC 226 marks it OK.
- 3,654 of 22,717 were counted killed, 16 % (P1 181, 184, 214).
- No count exists of the Antietam wounded who died later (P1 209, P2 158). The Park Service's war-wide figure is about one in seven (P1 210), which gives a rough total of 6,100 dead, about 27 % (P1 211).
- Margin for error (our arithmetic): even if every one of the 1,771 missing had died, more than a third of the 17,292 wounded would also have had to die before "most" became false.

**Limits:** never put "three in four survived" or "most were alive at sunset" on it; P1 216 rejects both. "Three of every four were listed as wounded, not killed" is the exact form.

**Rejected:**

| Words | Reason |
|---|---|
| MOST WERE STILL ALIVE | a claim about sunset that the notes do not support |
| MOST DID NOT DIE THAT DAY | true, but too long to read small, and it opens on a negation |
| NOT DEAD. | negation, and wrong for some |
| 5,844 GRAVES | gives away the end of the film and does not contradict anything |
| 3 IN 4 WOUNDED | exact, but no surprise |

## 3. Thumbnails (1280x720, script `antietam/tools/make_thumb_antietam.py`)

**`thumb_A.jpg` (recommended main; "Back Door" recipe with the In The Margins red circle and strip)**
- Background: our painted valley sheet, `antietam/desk/sheets/valley/sheet_nokey.jpg`, warmed and darkened at the edges.
- Unit boxes in the film's colours. They show the two lines in outline; they are not an exact order of battle.
- Arrow: from the field towards Keedysville, whose houses, churches and schools were hospitals (P1 257).
- Face: Clara Barton, `loc_93513625_clara-barton-a-war-time-photograph-by-brady.jpg`. She was on this field with supplies (P1 281-284, P2 174), looks straight at the viewer and is the best-known person in the aftermath.

**`thumb_B.jpg` (test; "Grand Maneuver" recipe)**
- Background: navy, with our own relief and rivers (`valley_hd_lift.jpg`, `valley_m_water.png`).
- Face: Oliver Wendell Holmes Jr., `loc_2016650153_colonel-oliver-wendell-holmes-jr-of-co-a-and.jpg`. He is one of the 23,000 and he lived.
- Seals: 1862 SHOT IN THE NECK, 1902 SUPREME COURT (P2 171: shot through the neck in the West Woods; Supreme Court 1902-1932).
- It gives away who the "young captain" is; the film names him in chapter 3.

Both faces are real photographs, cut out and toned to sepia. Nothing is redrawn, mirrored or AI-made. No flags, no bodies. Both thumbnails can sit with any of the three titles.

## 4. Description (paste-ready except the two bracketed items; no links)

```
About 23,000 men fell at Antietam on 17 September 1862, the bloodiest single day of battle in American history. Most of them lived.
So what happened to them, and to the ones who did not?

"Fallen" means killed, wounded, missing or captured. This film starts with the twelve hours of battle, from the Cornfield to Bloody Lane and Burnside's bridge, and then follows what came after: Clara Barton's lanterns, Jonathan Letterman's ambulances, a father searching for his wounded son, the burial details, the photographs of the dead shown in New York, a farm town of about 1,300 people, and the proclamation Abraham Lincoln issued five days later. It ends with an 1864 map of the graves that historians lost sight of for more than 150 years.

CHAPTERS
0:00 Antietam, 1862
1:48 Twelve Hours
5:45 The Longest Night
7:15 Seventeen Thousand
10:05 The Burial Details
11:57 The Dead of Antietam
13:36 A Town of Thirteen Hundred
15:44 Five Days Later
18:56 The Ones Left in the Fields
20:51 The Map

SOURCES
National Park Service, Antietam National Battlefield: casualty figures, the cemetery, the farms, photography at Antietam and the Elliott burial map
American Battlefield Trust: casualty table and the Elliott burial map
Official Records of the War of the Rebellion, volume 19
Jonathan Letterman, Medical Recollections of the Army of the Potomac (1866)
Rufus Dawes, Service with the Sixth Wisconsin Volunteers (1890)
Mary Bedinger Mitchell, A Woman's Recollections of Antietam, in Battles and Leaders of the Civil War
Oliver Wendell Holmes Sr., My Hunt After "The Captain" (1862) and Doings of the Sunbeam (1863), The Atlantic Monthly
William E. Barton, The Life of Clara Barton (1922)
Pennsylvania at Antietam (1906)
The New York Times, 23 September and 20 October 1862
Francis B. Carpenter, Six Months at the White House with Abraham Lincoln (1866)
Spencer Walpole, The Life of Lord John Russell (1889)

A NOTE ON THE NUMBERS
The casualty table used here adds up to 22,717: 3,654 killed, 17,292 wounded and 1,771 missing or captured. No exact count exists, and nobody recorded how many of the Antietam wounded died later. The film says so where it matters.

PICTURES AND DOCUMENTS
Library of Congress (photographs by Alexander Gardner and others); New York Public Library (S. G. Elliott, Map of the Battlefield of Antietam, 1864); Internet Archive book and newspaper scans. Maps and animation made with our own software. [map data credits: copy from the final maps record]

MUSIC AND SOUND EFFECTS
[tracks and artists: fill in from the final mix]

AI DISCLOSURE
The narration is AI-generated (synthetic voice). The maps are animated graphics. No AI-generated images of real people.

#Antietam #CivilWar #MilitaryHistory
```

**Chapter times** are the paragraph starts in `antietam/audio/word_times.json`, rounded down (h-1 108.67 s, n-1 345.14, w-1 435.79, b-1 605.29, p-1 717.44, t-1 816.94, e-1 944.34, c-1 1136.01, m-1 1251.14; the voice ends at 1398.6 s, 23:18). The final film may shift them by a second or more: re-check every one on the master.

## 5. Tags

```
antietam, battle of antietam, civil war, american civil war, sharpsburg, bloodiest day, bloody lane, the cornfield, burnside bridge, clara barton, jonathan letterman, oliver wendell holmes, alexander gardner, mathew brady, emancipation proclamation, elliott burial map, 1862, military history
```

Category: Education. Altered or synthetic content: Yes (AI narration).

## 6. Pinned comment

```
"Fallen" at Antietam meant killed, wounded, missing or captured, and most of the 23,000 lived. One was a young captain shot through the neck, who later sat on the Supreme Court. If it had been your farm at Sharpsburg, would you have stayed? And which battle's aftermath should we follow next?
```

## 7. Before publishing
- Owner picks the main title and thumbnail. vidIQ scoring is optional and paid.
- Clara Barton photograph: the Library of Congress rights field was empty (`SOURCES.md`, "check-by-hand"). Read the item page first.
- Elliott map: the New York Public Library rights statement was not read (`SOURCES.md`).
- The 0c recipe asks for two critic agents on the thumbnails; not done.
- Fill in the two brackets and re-check the chapter times. `titles.txt`, `description.txt` and `tags.txt` in this folder are still the TODO skeletons.
