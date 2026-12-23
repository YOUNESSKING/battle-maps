# Judge A (the numbers) on study 13, the long-form event topics (22-23 Dec 2026)

**Job:** judge the scout's shortlist of 8 topics for our next LONG film (20-32 min, the In The Margins format) harshly and on my own, close the gaps the scout admitted, and name my top 5. I did not read judge B's file.

**All counts below were read between 22 Dec 23:23 UTC and 23 Dec 00:56 UTC.** "Views/hour" is my own measurement (two readings of each video's public view count, 49 minutes apart; method in section 1). "≈ per day" is that figure × 24.

---

## 0. Verdicts at a glance

| Scout's rank | Topic | My verdict | The evidence in one line | My score /60 | My rank |
|---|---|---|---|---|---|
| 3 | Kings Mountain: what happened after | **CONFIRMED, and stronger than claimed** | The scout missed the biggest video on the topic: 841k views in 7 days on two channels of 1.7k and 9.8k subs, still about 1,900 views/hour, and it stops at the surrender. Three aftermath clones exist (2, 7 and 13 views). | **48** | **1** |
| 4 | The Army of Tennessee after Franklin and Nashville | **CONFIRMED on the angle, WEAKER on the lead video** | No rival film found on our angle (4 phrasings). The Franklin film (39k) is alive at about 460/hour, but it is 3 days old and its channel gets 20-80k on almost everything. New: a copy of OUR Thomas Top 3 on a 47-sub channel is at about 1,240 views/hour right now. | **42** | **2** |
| 8 | Vicksburg: the 30,000 Grant let go | **STRONGER THAN CLAIMED (still a test)** | Angle empty: only four shorts of 11-14 seconds exist. Campaign demand is real (77k on a 4.5k channel, 20k on a 533-sub channel) and "siege of vicksburg" search is 9,281 a month, up 120%. Aftermath demand is unproven, and our own Vicksburg film has 1.5k. | **42** | **3** |
| 2 | The 23,000 of Antietam | **CONFIRMED on demand, WEAKER on competition** | Three films alive at 70-90 views/hour each. But the aftermath is told in at least 10 films, the two exact ones flopped (2.6k and 1.3k), and 50 Antietam uploads arrive every 5 days. | **40** | **4** |
| 1 | Georgia after Sherman's March | **WEAKER THAN CLAIMED** | The demand is alive (100/hour). But the scout's "edge" is false: the 448k film does not end when the army leaves; it tells the forty acres, the $100 million and the ruined counties. Title C is already taken by a clone. Only the 1879 return is new. | **37** | **5** |
| 5 | After the Fetterman fight | **BROKEN on competition** | Demand is the anniversary spike (850/hour on the newest film). Both of the scout's edges were taken this month with traction: the "eighty men" boast (16k on 303 subs) and the 1908 monument (37k in 1.5 days). | 33 | — |
| 7 | After St. Clair's Defeat | **BROKEN** | Every lead video is at 0 views/hour. The "part nobody has told" (the first investigation by Congress) is in a 125k film the scout missed, and that film already owns title B's idea. | 31 | — |
| 6 | Fort William Henry: the 2,300 | **BROKEN** | "0 aftermath films" is false: a 28-minute film from 12 Nov tells our exact open loop and payoff (the 1993 funeral, the 2012 report) and has 723 views. Every Fort William Henry video I measured is at 0 views/hour, including the 254k clip. | 28 | — |

**What changes against the scout's order:** Kings Mountain goes from 3rd to 1st, Sherman from 1st to 5th. Fetterman, St. Clair and Fort William Henry leave the list. Vicksburg, the wildcard, enters at 3rd.

---

## 1. What I measured, and how

**vidIQ credits: 150** (the budget).
- 1 `get_videos_by_ids` call: 50 lead and rival videos (5).
- 10 `youtube_search` calls ordered by view count, published since 1 June 2025, on our exact angle: one per topic, a second phrasing for Sherman, and one for Braddock's defeat (50). Long question-style phrases returned 0-5 results for nine of the ten (27 for the Army of Tennessee), so I ran the other phrasings directly on YouTube (below).
- 8 `youtube_search` calls ordered by date, published since 7 Nov 2026 (the last 45 days), one per topic, 50 results each (40).
- 8 `keyword_research` calls (40).
- 3 `video_transcript` calls (15).

**Direct YouTube readings (no credits).** YouTube's own search and view counters answer from this machine, so I used them for everything else:
- **About 45 searches on the eight topics**, 4 to 9 per topic (sorted by views within the last year, by relevance, and by date within the last month), plus 9 searches for the clone wave and about 15 for topics outside the eight.
- **18 channel lists** (Ameristoria, Pages of American History, Grounded Arms, Why They Lost, Struck From Record, Both Maps, Sword & Atlas, In The Margins, Quillon, Verdane, THE WAY OF WAR, Orders In Motion, Eagle Front, our own channel and others).
- **Exact view-count readings**: T0 at 23:23-23:26 (70 videos), R1 at 00:00 and R3 at 00:49 UTC (82 videos). A fourth reading at 00:56 gave the same rates within 10% for every video above 40 views/hour. "Views/hour" below is R1 to R3 (49 minutes, same counter). Where a slow video moved in one jump, I also give T0 to R3 (84 minutes).

**The measuring trap, re-tested.** The scout was right to distrust vidIQ's views-per-hour, and the trap goes one step further: **vidIQ's view counts themselves are snapshots that can be hours old.** The scout read 180,032 for the Brazil film at about 19:30; vidIQ gave me the same 180,032 four hours later, while the public counter read 180,809 and was rising by about 1,100 an hour. Compared with my readings:
- vidIQ was close (within about 30%) for the fast videos: Kings Mountain 1,642 against 1,863 measured; Franklin 564 against 464; Brazil 1,438 against 1,111.
- vidIQ was wrong for six: the Thomas Top 3 copy (no reading against 1,242), In The Margins' Union Army film (38 against 0: not one new view in 84 minutes), the 254k Fort William Henry clip (39 against 0), both Intellex Kings Mountain films (27 against 0), and McAllister's Sherman film (44 against 100).
- So "= avg" really does mean "no reading". I re-measured four of the scout's nine unknowns (the Fort William Henry clip, both Intellex films, Behind The Battle's Wabash film): all four are at 0.

**Limits of my own method:** 49 minutes in the US evening (7-8 pm Eastern) is a short window. The fast videos are solid; for videos under about 20 views/hour, treat 0 as "under 20". I summarised the vidIQ search files with `jq` (titles and numbers for every row) and read the descriptions only of the rivals named in this report. Transcripts: I read the Kings Mountain film (14:51) and Ameristoria's soldiers film (28:35) in full; for McAllister's Sherman film (58:50) I read the last 15 minutes in full and keyword-searched the rest.

---

## 2. Task 1: the lead demand videos, re-checked

Subs = the channel's subscribers. "Scout" = the scout's figure for views per day now. A dash means the scout did not have the video.

### Kings Mountain

| Video | Channel (subs) | Published | Views | Scout, now/day | vidIQ views/hour | Measured views/hour | ≈ per day |
|---|---|---|---|---|---|---|---|
| **How Untrained American Farmers Destroyed 1,100 British Soldiers in One Hour** (14:51, animated) | Quillon (1.66k) with Verdane (9.84k) | 15 Dec | **841,473** | **— (missed)** | 1,642 | **1,863** | **≈ 45,000** |
| The Genius Trap That Surrounded a Loyalist Army | Eagle Front (1.07k) | 22 Nov | 122,366 | 618 | 26 | 91 (51 over 84 min) | ≈ 1,200-2,200 |
| How 1,000 Militiamen Destroyed a British Force in 65 Minutes | Intellex (1.93k) | 17 Jul | 103,367 | = avg | 27 (= avg) | 0 | dead |
| American Revolution: The Battle of Kings Mountain | Forgotten Valor (1.18k) | 3 Nov | 93,929 | 72 (dead) | 8 | one jump of 95 in 84 min | low |
| How 900 Backwoodsmen Annihilated a British Army | Intellex (1.93k) | 1 Sep | 72,756 | = avg | 27 (= avg) | 0 | dead |
| The Army of Farmers Who Destroyed Britain (30 min) | Ravelin (33k) | 7 Jun | 261,995 | — | 0.9 | 0 | dead |

- **Reading:** this is the strongest and most repeated demand in the study: six battle films of 73k-841k from five channels since June, four of them on channels under 2k subs, and one is alive at about 45,000 views a day.
- **Caveats, stated plainly:**
  - The 841k comes from a channel pair in breakout. Their other films this week: Little Bighorn 931k, Isandlwana 205k in two days, a Rome-against-Persia battle 2.1M. The number measures the channel as much as the topic.
  - Eagle Front also gets 59k-180k on other battles (Chippawa 180k, Trenton 84k).
  - All of it is BATTLE demand. Nobody has proven demand for the aftermath (section 3).
- **Why it still counts:** the 841k film ends on the last line of the surrender ("Chesney stands among the prisoners"). It tells nothing of what came next. That is the same starting point In The Margins had with Saratoga.
- **A cause the scout did not name:** the final season of the TV series *Outlander* ended on 15 May 2026 with the Battle of Kings Mountain (its finale explainer has 506k views). Every small-channel Kings Mountain hit in the table above came after that date.

### The 23,000 of Antietam

| Video | Channel (subs) | Published | Views | Scout, now/day | vidIQ views/hour | Measured views/hour | ≈ per day |
|---|---|---|---|---|---|---|---|
| The Horrors of the Battle of Antietam | Pages of American History (283) | 17 Dec | 38,099 | 3,132 | 125 | 80 | ≈ 1,900 |
| He Thought the Dead Were Still Fighting at Antietam (retitled today: "Bloody Cornfield Dead Of Antietam") | History with Waffles (15.2k) | 19 Dec | 11,854 | 3,298 | 137 | 70 | ≈ 1,700 |
| Horrors of the Civil War Battle of Antietam | Paul McAllister (142k) | 16 Dec | 25,173 | 1,831 | 76 | 88 | ≈ 2,100 |
| How Lee's Outnumbered Army Survived Antietam (10 min) | Orders In Motion (4.5k) | 11 Dec | 22,486 | — | 7 | 0 | dead |
| The Unmarked Graves Of Antietam Battlefield... | The Silent Ruins (15.6k) | 28 Sep | 498,333 | 89 (dead) | 0.4 | 0 | dead |
| The Missing Dead of Antietam Battlefield... | Relics of America (380) | 2 Oct | 20,173 | 270 | 11 | 0 | dead |

- **Reading:** CONFIRMED. Three films from three channels are alive at once, one of them on 283 subs. They are cooling (two of the three are 40-50% under the scout's figures), and a fourth small-channel film (22k) died within 11 days.

### Georgia after Sherman's March

| Video | Channel (subs) | Published | Views | Scout, now/day | vidIQ views/hour | Measured views/hour | ≈ per day |
|---|---|---|---|---|---|---|---|
| Horrors of Sherman's Civil War March (59 min) | Paul McAllister (**142k**) | 14 Nov | 448,570 | 1,062 | 44 | 100 | ≈ 2,400 |
| 37 Days From Atlanta to the Sea, Day by Day (8 min) | The Battle Lens (5.8k) | 15 Dec | 15,819 | 2,340 | 98 | 98 | ≈ 2,400 |
| Horrors of Sherman's Civil War Campaign for Atlanta | Paul McAllister (142k) | 21 Dec | 15,318 | 5,656 | 183 | 133 | ≈ 3,200 |
| Horrors of Being a Freed Slave After the Civil War | Ameristoria (2.2k) | 9 Dec | 174,891 | 3,305 | 147 | 120 | ≈ 2,900 |
| What Happened to America's Plantation Owners... | Ameristoria (2.2k) | 12 Dec | 109,217 | 2,707 | — | 106 | ≈ 2,500 |

- **Reading:** alive, CONFIRMED. But look at where it comes from:
  - The 448k lead is on a 142k-sub channel, at the edge of the scout's own "under 150k" rule.
  - The two wave films are both Ameristoria's.
  - The small-channel proof is one 8-minute map film.
  - In the last 45 days the best LONG Sherman film on a small channel has 4,304 views (Forgotten Hardships, 93 subs, 64 min); the next have 4.2k (a 14-minute film), 2.3k, 275 and 259. The three I measured are at 0 views/hour.

### The Army of Tennessee after Franklin and Nashville

| Video | Channel (subs) | Published | Views | Scout, now/day | vidIQ views/hour | Measured views/hour | ≈ per day |
|---|---|---|---|---|---|---|---|
| Battle of Franklin: How the Confederates Lost 14 Generals in Five Hours | THE WAY OF WAR (3.99k) | 19 Dec | 39,186 | 13,537 | 564 | 464 | ≈ 11,000 |
| **George Thomas's Top 3 Greatest Moves — The Forgotten General Who Saved the Union Army** | Quiet Empire (**47**) | 6 Dec | 19,296 | — | 0 | **1,242** | **≈ 30,000** |
| What Became of Confederate Soldiers After the Civil War | Ameristoria (2.2k) | 13 Dec | 73,205 | 2,970 | 124 | 100 | ≈ 2,400 |
| Five Hours of Hell — The Battle of Franklin | History with Waffles (15.2k) | 5 Dec | 12,948 | — | 0 | 11 | low |
| Franklin, 1864 — The Confederate Disaster That Destroyed Hood's Army | Echoes of History (728) | 9 Oct 2025 | 32,050 | — | 0.5 | not measured | dead |

- **Reading:** the Franklin film is alive (CONFIRMED), but it is "a brand-new video with no track record", exactly as the scout warned.
- **Its channel is hot:** San Jacinto 82k, Cerro Gordo 43k, Zenta 20k, all in two weeks. So the 39k says less about Franklin than it seems. "Battle of franklin" is under 750 searches a month.
- **The new signal is ours:** a 47-subscriber channel copied our best film (title, format, the three moves: Mill Springs, Chickamauga, Nashville). It went from 17,493 to 19,296 views in the 85 minutes I watched, about 1,240 views an hour. Thomas at Nashville is being pushed to our kind of viewer tonight. The owner should know this in any case.

### After the Fetterman fight

| Video | Channel (subs) | Published | Views | Scout, now/day | vidIQ views/hour | Measured views/hour |
|---|---|---|---|---|---|---|
| 81 Men Went Over the Ridge. The Fort Could Only Listen (57 min) | Orders In Motion (4.5k) | 21 Dec | 36,678 | "34k in 1.5 days" | 667 | 850 |
| Give Me Eighty Men? The Fetterman Fight Case, Exhibit by Exhibit | Sundown Ledger (303) | 13 Dec | 16,084 | — | 154 | 89 |
| The Fetterman Fight: What the Warriors Said Happened Over the Ridge | Sheriff's Daybook (395) | 21 Dec | 4,171 | 3.5k views | — | 158 |
| Red Cloud: The Lakota Leader Who Closed the Bozeman Trail (71 min) | Frontier Lives Remembered (1.5k) | 21 Oct | 159,847 | 1,400 | 67 | 46 |
| The DARK History Of "The Fetterman Massacre" | History at The OK Corral (126k) | 12 Nov | 168,227 | 439 ("now?") | 20 | 9 (43 over 84 min) |

- **Reading:** demand CONFIRMED, and wide (five channels). It is the 160th-anniversary spike of 21 December: 50 uploads in 28 days, 25 of them long. Expect it to fall as fast as it rose.

### Fort William Henry

| Video | Channel (subs) | Published | Views | Scout | vidIQ views/hour | Measured views/hour |
|---|---|---|---|---|---|---|
| They Surrendered, Then The Slaughter Began (5-minute game clip) | The History Strategist (2.1k) | 25 Mar | 254,193 | = avg (unknown) | 39 (= avg) | **0** |
| The (Staggering) Siege of Fort William Henry (34 min) | SandRhoman History (528k) | 29 Jun 2025 | 679,050 | — (missed) | 6 | not measured |
| They Survived 6 Days of Siege... Then the Killing Began After Surrender | Ruin March (1.9k) | 28 Oct | 53,919 | — (missed) | 0.6 | 0 |
| They Ate The Men And Dragged Off The Women (56 min) | Unworthy History (92.5k) | 20 Jan | 85,469 | 66 | 2.7 | 0 |
| Last of The Mohicans: The Massacre Behind The Story | The History Chap (277k) | 16 Jul | 79,776 | — (missed) | 2 | 0 |

- **Reading:** BROKEN. Nothing is alive. The only six-figure number on a small channel is a 5-minute game clip from March, and it is dead. Apart from one October film on a 1.9k channel (54k, dead), the long films with views are on channels of 92k-528k subs.

### After St. Clair's Defeat

| Video | Channel (subs) | Published | Views | Scout, now/day | Measured views/hour |
|---|---|---|---|---|---|
| The Battle That Opened the American West - Fallen Timbers 1794 | BirdsEye History (4.1k) | 2 Nov | 243,703 | 78 (dead) | 0 |
| **Worse Than Little Bighorn: America's Forgotten Defeat at the Wabash** | ATG-AI (932) | 7 Jul | 125,459 | **— (missed)** | 0 |
| The Worst Defeat in U.S. Army History Left Hundreds of Skulls... | Anglo Origins (35.4k) | 19 Oct | 34,596 | 9 (dead) | 0 |
| The Day One-Quarter of the U.S. Army Was Erased... | Behind The Battle (6.3k) | 19 May | 35,557 | = avg | 0 |

- **Reading:** the scout's "dead now" is CONFIRMED for all four. There were 42 uploads on the battle in 45 days and the best has 4,183 views.

### Vicksburg after the surrender

| Video | Channel (subs) | Published | Views | Scout, now/day | vidIQ views/hour | Measured views/hour |
|---|---|---|---|---|---|---|
| How Grant Took Vicksburg by Marching Away From It (13 min) | Orders In Motion (4.5k) | 30 Nov | 76,929 | 283 ("now?") | 12 | 44 |
| Why Grant's Boldest Vicksburg Gamble Shouldn't Have Worked (61 min) | Powerbound History (533) | 11 Dec | 20,109 | — (missed) | 0 | 0 |
| The Real Turning Point of the Civil War — It Wasn't Gettysburg | Markets of the Past (128k) | 16 Nov | 93,777 | — (missed) | 1.7 | 0 |
| Grant Sat Down in the Dirt and Chewed a Cigar — While Pemberton Came in Full Dress Uniform | The Generals' Oath (12.7k) | 25 May | 56,773 | — (missed) | 0.6 | 0 |
| Grant's Masterpiece: The Vicksburg Campaign (All Parts) | Warhawk (52.4k) | 11 Sep | 175,650 | — | — | about 55 |

- **Reading:** better than the scout's "one film at 283 a day". Two small channels got 77k and 20k on the campaign within the last month, and one film is still alive at about 1,000 a day. It is campaign demand; nobody has tested the aftermath.

### Reference: the model and the wave, the same hour

| Video | Views | Scout, now/day | Measured views/hour | Reading |
|---|---|---|---|---|
| In The Margins, Saratoga | 580,108 | 24,810 | 593 | alive, ≈ 14,000/day |
| In The Margins, "What Happened to the Million Men Who Won the Civil War?" | 34,414 | 1,633 | **0 in 84 minutes** | dead; the scout's "verified" figure was stale |
| Ameristoria, Brazil | 182,550 | 37,170 | 1,111 | alive, ≈ 27,000/day |
| Ameristoria, Confederate leaders | 220,450 | 1,308 | about 24 (noisy) | nearly dead |
| Ameristoria, newest film (4 Slave States) | 3,190 | 3,634 | 86 | weak; the one before it has 443 views |
| Pages of American History, "Horrors of Coming Home From the Civil War" | 18,209 | — | 305 | a new aftermath film on 283 subs, alive |

---

## 3. Task 2: our exact angle. Every rival long film I found

"Phrasings" = different searches on our angle (vidIQ + direct). Views as of 23 Dec.

### Kings Mountain (5 phrasings + the 45-day date list)
| Channel (subs) | Film | Date | Views |
|---|---|---|---|
| Grounded Arms (2) | What Happened to the 700 Loyalists Who Surrendered at Kings Mountain? (32:43) | 22 Dec | 2 |
| Past Historical Events (4.2k) | Battle of Kings Mountain 1780: Why Were Loyalist Prisoners Hanged (15:23) | 20 Dec | 13 |
| Ancient Lives (63) | What It Really Cost to Be a Captured Loyalist (in 1780 Carolina) (19:00) | 20 Dec | 7 |
| Anglo Origins (35.4k) | Every Man Who Died at Kings Mountain Was American Except One. He's Still Buried There | 30 Oct | 4,653 |
| Discoveries | The Only British Soldier at Kings Mountain in 1780 — His Grave Is Still There (44 min) | late Nov | 66 |

- **Title taken?** Yes, the prisoner title, by a channel with 2 subscribers. Three prisoner films appeared within three days (20-22 Dec), five to seven days after the 841k film.
- **How much the big films tell:** almost nothing.
  - Quillon (841k): zero. It ends at the surrender (transcript read in full).
  - Forgotten Valor (94k): 26 seconds ("Bickerstaff's").
  - Ravelin (262k): about one minute ("The Brutal Aftermath").
  - Eagle Front (122k): "What it changed" and "The ridge today", about 2 minutes.
- **How much the clone tells:** nearly all of the prisoner story. Grounded Arms' chapters: the order against "slaughtering" the prisoners, Red Chimneys, three at a time, thirty-two miles of rain, "like cattle" (the Moravian town), "enlist and go free", "upwards of six hundred", and "A stone for the enemy" as its payoff. It is sourced from the same documents we would use. With 2 views it is not a competitor, but our film cannot claim "never told".
- **Two warnings:**
  - The topic is being flooded: 50 Kings Mountain uploads in 12 days, 21 of them long, and every long one but Quillon's is under 1,800 views.
  - Anglo Origins' grave-angle film got only 4.7k on a channel whose Valley Forge and St. Clair films got 35k each. That is the one real sign that a Kings Mountain aftermath can underperform.

### The Army of Tennessee (4 phrasings + the 45-day date list)
| Channel (subs) | Film | Date | Views |
|---|---|---|---|
| Unquiet Ground (276) | Franklin's Cemetery Is 269 Graves Short of the History Books (20:49; "Moving the dead", "One grave at a time") | 20 Dec | 217 |
| History Retold Productions (1.6k) | The Death of An Army, Battles of Franklin & Nashville 1864 (30:34) | 14 Dec | 175 |
| Time Flies Chronicles (161) | What General Hood Wrote After His Army Fell Apart in 1864 (29:24) | 6 Dec | 26 |

- **Title taken?** No. No film asks what became of the army. Searches for Bennett Place, Sam Watkins, Hood after the war and Carnton found no film on the army's fate. The nearest is a general one, "What Really Happened to Confederate Generals After the War" (Civil War Minutes, 67k, about four months old).
- **What the wave film tells** (Ameristoria, 73k, transcript read in full): about two minutes on Sam Watkins and the surrender in North Carolina (120 men in his company, 7 left; 65 in the regiment; a dollar of treasury silver each). Nothing on Franklin, the retreat to Tupelo or Bentonville.
- **What McAllister's Sherman film tells** (448k): about 3 minutes on Bentonville and Bennett Place ("fragments of the Army of Tennessee", "nearly 90,000", Johnston at Sherman's funeral).
- **One beat is gone:** the cemetery count (our open loop) was made on 20 Dec, with 217 views.
- **Flow:** 50 uploads on Franklin and Nashville in 22 days, 18 of them long; all battle films.

### Vicksburg (4 phrasings + the 45-day date list)
- **No long film.** The only items on the angle are four shorts of 11-14 seconds by History of Resilience (350 subs, June 2026; 87 to 1,260 views), among them "Grant's Shocking Parole Decision at Vicksburg Surrender".
- Searches for Pemberton after Vicksburg, the Fourth of July legend, and the parolees at Chattanooga returned nothing.
- **Title taken?** No.
- **Flow:** 7 uploads on the surrender in 45 days, none longer than 6 minutes.

### Antietam (4 phrasings + the 45-day date list)
| Channel (subs) | Film | Date | Views | Which of our chapters it tells |
|---|---|---|---|---|
| The Silent Ruins (15.6k) | The Unmarked Graves Of Antietam Battlefield Just Got Even Stranger | 28 Sep | 498,333 | the graves |
| Pages of American History (283) | The Horrors of the Battle of Antietam | 17 Dec | 38,099 | the last third: the wounded, "Burying Four Thousand Men", Gardner's camera, the soldier found in 2008 |
| Paul McAllister (142k) | Horrors of the Civil War Battle of Antietam | 16 Dec | 25,173 | the civilians (the scout's note) |
| Relics of America (380) | The Missing Dead of Antietam Battlefield... | 2 Oct | 20,173 | the 2008 find, the 1864 burial map |
| History with Waffles (15.2k) | He Thought the Dead Were Still Fighting at Antietam | 19 Dec | 11,854 | the burial map, the graves |
| Hardscrabble America (1.3k) | **Sharpsburg, 1862: The Town That Woke Up Inside a Hospital** (56 min) | 2 Dec | **2,599** | the town, the hospitals, the claims, the national cemetery: our chapters 2, 5 and 7 |
| Buried Evidence (101) | **Who Buried 4,000 Dead After America's Bloodiest Day at Antietam?** | 8 Oct | **1,286** | our chapter 3 |
| No Known Graves | They Opened a Grave of 4 Soldiers at Antietam, But the Rest Was Already Buried a Mile Away | 13 Dec | 437 | the reburials |
| TheWayTheyLived (40) | Why Antietam Survivors Died at Andersonville (65 min) | 19 Dec | 281 | survivors |
| Past Before Sleep (46) | What Happened to the Missing Soldiers of Antietam? | 22 Oct | 81 | the missing |

- **Title taken?** Not "23,000 ... what happened to them". But "what happened to the missing" and "who buried the dead" are taken, and they got 81 and 1,286 views.
- **The pattern:** on small channels the BATTLE with an aftermath ending wins (38k), and the "strange graves" hook won twice (498k, 20k). The plain aftermath film (the town, the burial) gets 1-3k.
- **Flow:** 50 Antietam uploads in 5.2 days, 10 of them long.

### Georgia after Sherman's March (6 phrasings + the 45-day date list)
| Channel (subs) | Film | Date | Views | What it already tells |
|---|---|---|---|---|
| Paul McAllister (142k) | Horrors of Sherman's Civil War March | 14 Nov | 448,570 | see below |
| Ameristoria (2.2k) | Horrors of Being a Freed Slave After the Civil War | 9 Dec | 174,891 | a 5-minute chapter: "40 Acres and a Mule: How Freedmen Lost Their Land" |
| The Union Atlas (631) | Crop Liens, Commissaries & Chain Gangs: Economy of the South After Slavery (92 min) | 8 Dec | 15,467 | opens on the Savannah meeting, Field Order 15 and "The Land Is Taken Back" |
| The Color Line Files (8.2k) | **Black Families Were Given 40 Acres Land in 1865 — So Who Took It Back?** | 6 Dec | 8,906 | the whole land story: Savannah, the order, Johnson's pardons, the Edisto Island letter |
| Forgotten Hardships (93) | The Horrors of Sherman's March to the Sea: Who Was Left Behind (64 min) | 30 Nov | 4,304 | Ebenezer Creek, "Twenty Ministers in Savannah", "What Georgia Kept" |
| Civil War Fine Print | How Sherman Took Atlanta, and How It Really Burned | early Dec | 4,211 | the legend against the record, for Atlanta |
| Hardscrabble America (1.3k) | Sherman Ordered Every Civilian Out of Atlanta | 7 Dec | 2,293 | the civilians |
| Powder & Ledger (242) | Sherman's March Ate Georgia - Here's What It Cost | 24 Sep | 1,110 | the cost |
| State Through Time (58) | The Real Reason Sherman's Christmas Gift to Lincoln Was Stained by Ebenezer Creek | 16 Dec | 259 | Ebenezer Creek |

- **Title taken?** The scout's title C is taken almost word for word (The Color Line Files, 6 Dec, 8.9k: a weak result for the best of the three titles). Titles A and B are free.
- **The scout's edge is false.** The report says of the 448k film: "that film ends when the army leaves. Ours starts there." It does not end there. Its last 15 minutes tell:
  - the Carolinas, Bentonville and Bennett Place;
  - the damage count (Sherman's $100 million, 300 miles of rail);
  - "Sherman horses" and a generation of ruined farming, with an economic study of the march counties;
  - Johnson rescinding Field Order 15 and the families evicted;
  - the chimneys left standing ("Sherman's Sentinels").
- **Set against our 8 chapters:** chapters 1-4 are the march (told everywhere), chapters 5-6 (the order and the land taken back) are told by five films, and chapter 7 (what Georgia counted) is half told.
- **What nobody has:** chapter 8. I found no video on Sherman's return to Atlanta in 1879 (0 results).
- **Flow:** 50 Sherman uploads in 8.3 days, 9 of them long.

### After the Fetterman fight (4 phrasings + the 45-day date list)
| Channel (subs) | Film | Date | Views | What it takes |
|---|---|---|---|---|
| Frontier Lives Remembered (1.5k) | Red Cloud: The Lakota Leader Who Closed the Bozeman Trail | 21 Oct | 159,847 | the forts burned, the treaty, his 40 years after, the 1980 ruling (as the scout said) |
| Orders In Motion (4.5k) | 81 Men Went Over the Ridge. The Fort Could Only Listen | 21 Dec | 36,678 | chapters "The forts are abandoned", "The eighty men", **"July 1908: the monument"**: the scout's payoff |
| Sundown Ledger (303) | Give Me Eighty Men? The Fetterman Fight Case, Exhibit by Exhibit | 13 Dec | 16,084 | **the scout's edge**: the boast "absent in 1868, born in 1904, changed in 1908, fixed in 1910", and who was blamed |
| ARCHIVE RESTRICTED | 1868: The Army Gave Up Three Forts on the Bozeman Trail... | 16 Nov | 4,424 | the army leaving |
| Theofhistory (891) | The Fetterman Fight: Who Really Said "Give Me Eighty Men"? | 4 Dec | 251 | the boast |
| History With Angel (18) | Fetterman's Famous '80 Men' Boast Was Probably Made Up | 5 Dec | 141 | the boast |
| Dust & Iron TV (316) | 81 Dead: One Man Rode 236 Miles Through a Blizzard on Christmas | 18 Dec | 92 | Portugee Phillips |

- **BROKEN on the angle.** The scout's own edge ("the colonel who was blamed, the boast that first appeared in print 38 years later") and the open-loop payoff (the 1908 monument) were both published this month in films with traction. The scout knew only the Red Cloud film.

### Fort William Henry (4 phrasings + the 45-day date list)
| Channel (subs) | Film | Date | Views | What it takes |
|---|---|---|---|---|
| Hollow Cairn (475) | **Fort William Henry: The Massacre Is Famous. The Graves Are Not.** (28:22) | 12 Nov | 723 | **our open loop and payoff**: the 1993 ceremony, the 2012 news report (3 of 15 skeletons buried), where the skeletons are now |
| Bedrockery (4.4k) | The Bones at Fort William Henry Tell a Different Story Than the Novel | 15 Oct | 803 | the bones |
| Redcoats & Rebels (700) | The Last of the Mohicans Killed the Wrong Man | 9 Dec | 3,003 | the numbers ("69-184 dead" against "1,500") and Monro's death three months later |
| Ruin March (1.9k) | They Survived 6 Days of Siege... Then the Killing Began After Surrender | 28 Oct | 53,919 | the legend against the record |
| SandRhoman History (528k) | The (Staggering) Siege of Fort William Henry | 29 Jun 2025 | 679,050 | built on Steele's *Betrayals*, the same source as our caption |

- **BROKEN.** "The only topic in the table with NO aftermath film of any size" is wrong: there are four. The scout's caption (LEGEND: 1,500 KILLED / THE RECORD: UNDER 200) is the thesis of a 679k film and of three smaller ones. The two films built on our payoff got 723 and 803 views.

### After St. Clair's Defeat (4 phrasings + the 45-day date list)
| Channel (subs) | Film | Date | Views | What it takes |
|---|---|---|---|---|
| ATG-AI (932) | Worse Than Little Bighorn: America's Forgotten Defeat at the Wabash | 7 Jul | 125,459 | "the first recorded congressional investigation of the executive branch and an early assertion of executive privilege", the Legion, Fallen Timbers, Greenville |
| BirdsEye History (4.1k) | The Battle That Opened the American West - Fallen Timbers 1794 | 2 Nov | 243,703 | the defeat, "worse than a murderer", the Legion, the bones (as the scout said) |
| Anglo Origins (35.4k) | The Worst Defeat in U.S. Army History Left Hundreds of Skulls in an Ohio Field | 19 Oct | 34,596 | the bones, 1851, 1913 |
| Eagle Front (1.1k) | St. Clair Lost His Cannons in 1791, Then Wayne's Men Dug Them Up | 1 Dec | 3,621 | Fort Recovery |

- **BROKEN.** The scout's "parts nobody has told: the first investigation Congress ever ran" is in the description of a 125k film on a 932-sub channel, which the scout did not find. The scout's title B ("More Soldiers Died Here Than at Little Bighorn — So Why Did America Forget It?") is that film's title in other words.

### How fast are clones arriving in this lane?
- **The wave, counted:** in the 8 days to 22 Dec I found at least **25 long "what happened to them" uploads from 21 channels**:
  - Yorktown ×4, straight Saratoga copies ×4, Kings Mountain ×3, Hessians ×2;
  - Charleston 1780, San Jacinto, the Continental Army, the Germans in Africa, Korea's prisoners, Bataan;
  - Confederate soldiers ×2, Confederate generals, Longstreet, a Brazil copy, Japan after 1945.
- **None of the 25 has more than 1,412 views.** The scout's rule holds: copies and cold channels get nothing.
- **Time to the first copy of a visible hit: 4 to 7 days.** Saratoga 11 Dec → Yorktown 15 Dec. The Kings Mountain hit 15 Dec → prisoner films 20 and 22 Dec. Brazil 16 Dec → a copy on 22 Dec.
- **Who can actually take a topic from us** (channels that already have heat):
  - Ameristoria: daily uploads; it has touched none of the eight; its last two films are outside the lane (443 and 3,190 views).
  - Paul McAllister: a "Horrors of..." film every few days; already has Sherman, Atlanta, Antietam and the prison camps.
  - Pages of American History: daily; its "Coming Home From the Civil War" has 18k in 2.5 days.
  - Hardscrabble America: daily 50-minute diaries.
- **Struck From Record is not a threat:** five uploads in 11 days, the best has 128 views.
- **Somebody is copying OUR format too:** Quiet Empire's "George Thomas's Top 3 Greatest Moves" (section 2).

---

## 4. Task 4: search volume and growth (vidIQ, 22 Dec)

"No change" = vidIQ stores no change, which it says usually means demand moved less than 30% either way.

| Topic | Key phrase | Searches / month | Growth | Second phrase |
|---|---|---|---|---|
| Sherman | sherman's march | 23,098 | no change | "sherman's march to the sea" under 750; "civil war documentary" 56,686, **up 87.5%** |
| Antietam | battle of antietam | 20,234 | no change | "the battle of antietam" 10,736 |
| Kings Mountain | battle of kings mountain | 12,451 (competition 22, the lowest of all) | no change | "the battle of kings mountain" 4,817 |
| Army of Tennessee | battle of franklin | under 750 | no change | "john bell hood" under 750 |
| Vicksburg | **siege of vicksburg** | **9,281** | **up 120.1%** | "the siege of vicksburg" 5,103; "vicksburg" 49,993, down 30.8% |
| St. Clair | st. clair's defeat | 7,352 | up 116.9% | "battle of the wabash" 10,808 |
| Fetterman | fetterman fight / fetterman massacre | under 750 | no change | "red cloud" 82,025, up 64.4%; "crazy horse" 72,264, up 42.5% |
| Fort William Henry | fort william henry (massacre) | under 750 | no change | "french and indian war" 24,886 |

- The scout's volumes are CONFIRMED. Two things are new: Vicksburg's volume and its growth (the scout had "not measured"), and the Civil War documentary search rising 87.5%.
- Search is a small part of this lane (the winners live on Browse and Suggested), so I use it only as a sign that the noun is famous. On that test Franklin and Fort William Henry fail; Antietam, Sherman's march, Kings Mountain and Vicksburg pass.

---

## 5. The scores

Each aspect out of 10. Demand = verified today. Competition = our exact angle (10 = empty). Risk: 10 = safe.

| Topic | Demand | Competition | Format fit | Channel fit | Packaging | Risk | **Total /60** |
|---|---|---|---|---|---|---|---|
| **Kings Mountain** | 9 | 7 | 7 | 9 | 7 | 9 | **48** |
| **The Army of Tennessee** | 6 | 9 | 9 | 7 | 6 | 5 | **42** |
| **Vicksburg** | 5 | 10 | 7 | 4 | 8 | 8 | **42** |
| **Antietam** | 8 | 3 | 8 | 6 | 8 | 7 | **40** |
| **Sherman / Georgia** | 7 | 4 | 6 | 7 | 8 | 5 | **37** |
| Fetterman | 8 | 3 | 6 | 4 | 7 | 5 | 33 |
| St. Clair | 4 | 4 | 6 | 5 | 6 | 6 | 31 |
| Fort William Henry | 3 | 4 | 7 | 3 | 6 | 5 | 28 |

**Channel fit rests on our own numbers** (read from our channel on 22 Dec): Thomas 145k, Marion 124k, Morgan 51k, 2 Para 40k, Grant 12k, Cleburne 4.8k, Greene 4k, Vicksburg 1.5k, New Orleans 1.2k (12 days old), Arnold 760, Yorktown 641, every WWII film under 800. Two warnings come out of that list: our last upload has 1.2k, so the channel is cold today; and "Revolution" alone is not a hit (Greene 4k, Yorktown 641).

### Why each score

**Kings Mountain, 48. CONFIRMED and stronger.**
- **Demand 9:** section 2. Not 10, because it is battle demand and the one aftermath-angle film on a known channel got 4.7k.
- **Competition 7:** three exact films in three days, none with traction; the big films spend 0-2 minutes on what came after.
- **Format 7:** an honest 18-22 minutes, not 30 (the scout said so too). The battle chapter suits our maps (a ring closing on a ridge). There are no photographs (1780).
- **Channel fit 9:** the same Carolina backcountry and the same year as Marion and Morgan; our Morgan title even reads "in 1 Hour". The regional Carolina maps are on disk (morgan/, greene/, marion/); the ridge itself needs one new close-up map.
- **Packaging 7:** a clean number + twist exists (section 8) and *Outlander* made the name known in 2026; there is no famous face.
- **Risk 9:** Americans on both sides; the hangings are told, not shown.

**The Army of Tennessee, 42. Angle CONFIRMED, lead video WEAKER.**
- **Demand 6:** the Franklin film is alive but new and on a hot channel; search is under 750. I add one point for the Thomas copy at about 1,240 views/hour, because the scout's title A opens with George Thomas.
- **Competition 9:** nothing on the angle; one beat (the cemetery count) made, with 217 views.
- **Format 9:** the best "what happened to an army" story of the eight, as the scout laid it out: 38,000 men, half gone in six weeks, a march across four states, the largest surrender, a book of names.
- **Channel fit 7:** it starts where our best film (Thomas, 145k) ends, and the maps are on disk; but our one Army of Tennessee film (Cleburne) has 4.8k.
- **Packaging 6:** neither battle is a famous noun; Hood is not a famous face.
- **Risk 5:** a Confederate army as the subject. Ameristoria's film shows how to do it soberly: it names the Klan, the pensions and the enslaved men with the army.

**Vicksburg, 42. STRONGER THAN CLAIMED, still unproven.**
- **Demand 5:** real campaign demand on small channels and rising search; zero evidence for the aftermath.
- **Competition 10:** empty.
- **Format 7:** a real paradox (he captured an army and let it walk away) and a strong payoff if it holds (the scout's plan: Vicksburg men taken again at Chattanooga four months later; nothing about Vicksburg has been fact-checked). The middle (the exchange dispute) is dry and needs care.
- **Channel fit 4:** our Vicksburg film has 1.5k and our Grant film 12k. The Vicksburg film had an off-format title, but these are the only numbers we have.
- **Packaging 8:** Grant's face, a famous noun, and a caption that contradicts what viewers believe and is true.
- **Risk 8:** low; one known trap (the National Park Service lists "Grant stopped the prisoner exchange" as a myth).

**Antietam, 40. Demand CONFIRMED, competition WEAKER than claimed.**
- **Demand 8:** three live films from three channels, and their endings are on our angle.
- **Competition 3:** the scout counted six films; I count ten, and the two that ARE our film (the town, the burial) got 2.6k and 1.3k.
- **Format 8, packaging 8:** as the scout said (real photographs, Lincoln, a number everybody knows).
- **Channel fit 6:** Civil War, but no map on disk and no film of ours to chain to.
- **Risk 7:** photographs of the dead.

**Sherman / Georgia, 37. WEAKER THAN CLAIMED.**
- **Demand 7:** alive, but led by a 142k channel and by one hot clone channel.
- **Competition 4:** about two thirds of the planned aftermath is told in films of 448k and 175k, and the best title of the three is taken.
- **Format 6:** the subject is a state, not a group of people whose fate can be counted; the only real battle (Griswoldville) is small.
- **Channel fit 7:** maps on disk; our own Sherman film is not posted, so there is no number.
- **Packaging 8:** the face and "IN 1879 HE CAME BACK" are the best pair in the study.
- **Risk 5:** as the scout said.

**Fetterman, 33. BROKEN on competition.** Demand 8 (wide, but an anniversary spike); competition 3 (section 3); channel fit 4 (Indian Wars untested, and it would follow Little Bighorn and Geronimo).

**St. Clair, 31. BROKEN.** Demand 4 (big lifetime numbers, everything at 0 today, 42 new uploads with nothing over 4.2k); competition 4 (the "untold" part is told at 125k).

**Fort William Henry, 28. BROKEN.** Demand 3; competition 4; a new era with no maps.

---

## 6. Task 5: does any topic outside the eight deserve a place?

**One comes close: Braddock's defeat, 1755, and the survivors** (Washington, Gage, Gates, Charles Lee, Morgan and Boone on one field). The scout gave it the joint-highest total in the long table (20/25) and then dropped it on demand.
- **Demand, re-measured:**
  - Ruin March (1.9k subs), 140,431 views, 20 Oct: 0 views/hour now.
  - A German-language film a day later (Dunkle Geschichte, 2.7k subs): 102,841.
  - Survive History, 176,853, but that channel has 420k subs.
  - In the last 30 days nothing on the battle itself passed 340 views.
  - So: one small-channel hit in October, dead now. That is the same case as St. Clair, which the scout did shortlist.
- **Angle:** empty. 3 direct phrasings and 1 vidIQ search returned no film on the survivors.
- **My score, estimated and only partly measured:** demand 3, competition 9, format 5 (six short biographies, not the fate of an army), channel fit 5 (a new era, new maps; Washington and Morgan link it to our audience), packaging 8, risk 7 = **37 est.**
- **Verdict:** it ties Sherman on points. I keep Sherman fifth because its demand is alive and fully measured and its maps are on disk. **Braddock is the first reserve**, and it moves up the day a French and Indian War film pops again.

**Nothing else comes back:**
- Andersonville, the 54th Massachusetts, the Great Locomotive Chase: re-searched, still no demand on small channels.
- The burning of Washington: In The Margins retitled its own film to "Britain Burned Washington — So Why Didn't It Stay?" and it has 903 views.
- The Continental Army: now taken (ORVANE History, 21 Dec, 476 views).
- The Hessians after Trenton: Trenton itself is hot this week (Eagle Front 84k; The Far Flank 40k; a new Quillon film at 219 views/hour), but the title is taken and the topic mirrors Saratoga. Still dropped.

---

## 7. MY TOP 5

1. **Kings Mountain: what happened after (48).**
   - The only topic where a huge, live audience has just been left at the exact moment our film starts.
   - It is in our best lane and on our regional maps (one new close-up map of the ridge), with the lowest risk.
   - Make it now: the first copies arrive 4-7 days after a hit, and three small ones are already up.
   - Accept that it is an honest 20-22 minutes and that the prisoner story has been told once, to 2 viewers.
2. **The Army of Tennessee after Franklin and Nashville (42).**
   - The cleanest angle and the best story, on maps we own, opening on the general of our best film, who is being pushed to our viewers tonight.
   - Conditions: tell it from both sides, and call the demand "medium" until the Franklin film is two weeks old.
3. **Vicksburg: the 30,000 Grant let go (42).**
   - Nobody has made it, the hook is a true contradiction with a famous face, the search is rising and the maps are on disk.
   - It is third, not second, because its demand is one step less proven and our own Vicksburg number is bad.
   - Use it as the cheap test, and not straight after a flop.
4. **The 23,000 of Antietam (40).**
   - The best-proven demand for our angle, and the most crowded.
   - Make it only as the film that follows the whole number on a map, with a title unlike "Horrors" or "graves", and count two new basemaps.
5. **Georgia after Sherman's March (37).**
   - Alive, on our maps, with the best thumbnail.
   - But two thirds of it has been told in films with 620,000 views since mid-November; the film would have to be rebuilt around the one untold part, the return in 1879.

**Points 2 to 4 are within two points of each other.** The order between them is a judgment about cost and proof, not a measured gap. Number 1 is clear by six points.

---

## 8. My number 1 in detail: Kings Mountain

**Best title (68 characters):**
`700 Men Surrendered at Kings Mountain — So Where Did 570 of Them Go?`
- It keeps the In The Margins shape (famous fact, then the question).
- It is not the clone's title, and it carries the twist in a number.
- It echoes the question in Saratoga's cold open ("So where did everyone else go?") and the Brazil film's title ("Where Did They End Up?").
- It is true on the figures below, if they survive the fact check.

**Second title for Test & Compare (75 characters):**
`Kings Mountain Was Won in One Hour — So What Happened to Both Armies After?`
This is the scout's "both armies" idea in fewer words.

**Thumbnail caption (2 + 1 lines):**
- Line 1: **700 SURRENDERED**
- Line 2: **ONLY 130 ARRIVED** (red: 130)
- Small line: WHAT HISTORY LEFT OUT · KINGS MOUNTAIN 1780

The scout's caption (900 WON IN ONE HOUR / A WEEK LATER: THE HANGINGS) is the right second variant.

**A myth correction for the script:** the 841k film is titled "1,100 British Soldiers". They were Americans loyal to the king; one man on the ridge was British.

**The two facts that must be checked before scripting:**
1. **The prisoner count, from the surrender to the last roll.**
   - What I found today (web, not FACT_NOTES):
     - about 700 taken (698 in the modern count; older counts run from "more than 600" to 800);
     - 100 escaped in a single day;
     - no more than 300 reached the Moravian town of Bethabara on 24 October;
     - **130 were left when the column reached the army's post at Hillsborough, and by early December** (National Park Service study and handbook, the Army's staff-ride handbook);
     - about 60 by January 1781 (one thesis says October 1781).
   - The title and the caption both stand on "700" and "130".
   - Confirm each number and date from the primary sources: Allaire's diary, the Bethabara diary, Greene's letter to Washington of 7 December 1780.
   - Find where the missing 570 went (escaped, paroled, enlisted with the Patriots, left wounded on the hill, died).
   - "ARRIVED" must name the place: Hillsborough, not Bethabara.
2. **The hangings at Biggerstaff's.**
   - **The date:** the night of 14 October in the National Park Service study, exactly one week after the battle; other accounts give the 13th or the 15th (two of the rival films say so themselves).
   - **The number:** nine hanged, of 30, 32 or 36 condemned, depending on the source.
   - **The court:** what kind it was (twelve officers sitting as magistrates under North Carolina law), who stopped it (Shelby in most accounts), and the report of hangings at Ninety Six that set it off.
   - "A week later" is true only if the date is the 14th.

**A third point, for the payoff:**
- Hoover spoke here on 7 October 1930.
- The crowd is given as 30,000 (the presidential papers) and as 70,000-80,000 (the National Park Service). Say "tens of thousands".
- The Ferguson stone reads "from the citizens of the United States of America". It was a gift of R. E. Scroggins and the citizens of Charlotte, and the British chargé d'affaires accepted it. Hoover was present at its unveiling but did not speak there.

---

## 9. Two things the owner should know that are not about this shortlist

- **A copy of our best film is taking off.** Quiet Empire (47 subs), "George Thomas's Top 3 Greatest Moves | The Forgotten General Who Saved the Union Army", published 6 Dec: 19,296 views and about 1,240 views an hour at 00:49 UTC on 23 Dec.
- **The Little Bighorn lane is hot on the eve of our own film** (it publishes on 23 Dec): Quillon's "Custer's Last Stand Was More Horrifying Than You Think" has 930,694 views in 5 days and is at about 870 views an hour; Orders In Motion's "Why Most of Custer's Regiment Survived Little Bighorn" has 103,172 and about 270 an hour.

---

## 10. What I could not verify

1. **The "now" figures are one 49-minute window** in the US evening of 22 December. A second day would be safer for the videos under 100 views/hour. The fast ones (Kings Mountain, Franklin, the Thomas copy, Fetterman, Brazil) are solid.
2. **Why the Thomas copy and the Kings Mountain film are being pushed** (which traffic source) cannot be seen from outside.
3. **Aftermath demand is inferred everywhere.** For Kings Mountain, the Army of Tennessee and Vicksburg there is no aftermath film with views to measure, only battle films. The one direct sign is a bad one (Anglo Origins' Kings Mountain grave film, 4.7k).
4. **I opened three transcripts,** and one of them only in part (McAllister's Sherman film: the last 15 minutes in full, the rest by keyword). For the other rivals I used descriptions and chapter lists. Grounded Arms' Kings Mountain film is judged from its description alone.
5. **Subscriber counts are missing** for four channels shown without one (Civil War Fine Print, No Known Graves, ARCHIVE RESTRICTED, Discoveries); for The Battle Lens, Frontier Lives Remembered and BirdsEye History I used the scout's figures.
6. **Searches are "at least" counts.** YouTube returned about 20-40 results per phrasing. A long film with fewer than 100 views and an unusual title can be missed. A film with real views on the angle is unlikely to be.
7. **Braddock's survivors is only partly measured** (3 direct phrasings, 1 vidIQ search, no transcript); its score is an estimate.
8. **Facts:** only the Kings Mountain items in section 8 were checked, against the National Park Service, the presidential papers and two reference sites. None of it replaces FACT_NOTES.
9. **Our own channel's unposted films** (Sherman, Wayne and others) have no numbers, so the channel-fit scores for those lanes lean on the films that are posted.
