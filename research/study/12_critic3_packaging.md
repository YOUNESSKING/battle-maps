# Critic 3: packaging (title + thumbnail) against the videos already out (2026-12-20)

**Role:** harsh critic 3 for study 12 (`12_topic_gap_analysis_2026-12-20.md`). The question: would OUR title A and our 2+1-line caption win the click next to the existing videos, in search and in the sidebar?

**Method:**
- 5 vidIQ YouTube searches (order = relevance, all dates, 10 results each).
- 10 thumbnails viewed with `vidiq_get_images`.
- 10 title scores (`vidiq_score_title`, long, with our channel id).
- Total: 75 credits.
- Title lengths measured with Python `len()`, with a double-space check (none found). YouTube's limit is 100 characters.
- Biggest-video figures marked "s12" come from study 12 and were not searched again.

**Caveat on the vidIQ scores:** all 10 landed between 88 and 97, so they separate titles poorly. The verdicts below rest mainly on the competitor evidence; the scores only break ties.

---

## 0. Headline: four of the five "open" angles already have a near-clone

Study 12 says "0 exact rivals" for several topics. Relevance search, which is what a viewer actually sees, shows otherwise:

| Topic | Clone found today | Its numbers | What it copies |
|---|---|---|---|
| **Hessians** | Struck From Record, **"Washington Captured 900 Hessians at Trenton. What Happened to Them?"** (15 Dec, 20 min) | 0 views / 1 sub | **Our title A almost word for word.** Its thumbnail word is "THEY STAYED.", the same contradiction-word recipe as our 0c. IQ PLAZA, "How Are the Descendants of the Hessians Who Stayed..." (today, 19 min), also ran a "23% stayed" claim |
| **Quanah Parker** | Ramkesh Rajbhar, **"What Became of Quanah Parker After the Last Comanche Surrender?"** (17 Nov) | 15 views | Our title A. Its thumbnail is a parchment tag "AFTER 1875 / JUDGE, RANCHER, CHIEF?" on the real photo. Past Worth Watching, "The Comanche Leader Who Had to Start Over" (5 Dec), covers Star House and allotment. True Old West's 34-min film (8.7k) has a chapter "Star House, Roosevelt and the Peyote Church" |
| **Geronimo** | Ghosts of the Frontier, **"Uncovering the Truth Behind Geronimo's 23 Years as a Prisoner of War"** (27 Sep) | 1.5k / 9.7k subs | Uses "fewer than 40 ... roughly 5,000 soldiers" in its description. Thumbnail: **DEFIANCE / PRISONER** split face, which is our caption's twist |
| **Pickett** | Unhandled Unchanged short, **"Pickett's Charge: 12,500 Men, One Hour, Half of Them Fell"** (27 Oct) | **376k / 5k subs** | Thumbnail "12,500 MEN · ONE HOUR ... HALF OF THEM FELL" on an animated map. **Same numbers as our caption.** Hidden Civil War Flash, "What Happened To The Last Survivor Of Pickett's Charge?" (4.9k), already owns the "what happened" question |
| Buford | Forgotten American Chronicles, "3,000 Cavalry, 5 Hours, One Ridge — How John Buford Won Gettysburg Day One" (44k / **388 subs**, 37 min) | 44k | Not a Top-3, but its description already uses our twist: "won Gettysburg ... then died forgotten at thirty-seven", typhoid, five months later |

The clones are all tiny except the Pickett short, so none of them blocks the click on demand grounds. The damage is to **distinctiveness**: a viewer who meets ours in the sidebar next to them sees the same promise twice. Every caption below is rewritten so that our line 2 makes a promise that no rival makes.

---

## 1. Per topic

### 1. Pickett's Charge survivors (F2)

**What it sits next to in search and the sidebar:**
- Waffles, "The Gruesome Reality of Pickett's Charge Gettysburg" (404k, 43 min). Thumbnail: a colourised Confederate officer plus "GRUESOME SLAUGHTER OF GETTYSBURG" in huge distressed type.
- The 376k map short described in section 0.
- Life on the CW Research Trail, "10 Surviving Members of the 8th" (47k).
- Waffles' Hawthorne film, "Returned 50 Years Later" (22.7k).
- The "last survivor" film (4.9k): a plain photo with a red arrow.

**Our title A:** `12,500 Men Made Pickett's Charge — So What Happened to the Ones Who Came Back?` (78 characters, **vidIQ 88**: the lowest score of the ten).

**Verdict: weak.**
- The number is right for the whole Pickett–Pettigrew–Trimble assault. Study 12 pitches the film as "the whole **division** afterwards", but Pickett's own division was only about 5,800 men. The title number and the film do not match.
- "The ones who came back" blurs the roughly 2,000+ men who were captured, and those are a whole chapter of the film.
- The phrasing is long and soft.
- **Format confusion:** none, since it has no "Tactical Moves" wording. That also means it carries the full off-format risk (Yorktown 640, Vicksburg 1.5k, New Orleans 1.2k).

**Our caption** (12,500 CHARGED / HALF CAME BACK): **reject.** It repeats the 376k short's "12,500 · HALF OF THEM FELL" almost exactly. Anyone who saw that short gets no new promise. It also makes the same death-toll promise as Waffles' "gruesome" film, and that one is bigger.

**Better titles:**
1. `Pickett's Charge Failed in Under an Hour — So What Happened to the Survivors?` (77 characters, **vidIQ 94**). The famous fact comes first, as In The Margins does. No disputed number.
2. `Pickett's Charge Lasted an Hour. What Happened to the Survivors Took 75 Years.` (78 characters, not scored; 1863 → 1938 reunion). This one owns the time span, which the single-man films cannot.

**Better caption (2+1):**
- Line 1: **THEY BROKE AT THE WALL**
- Line 2: **50 YEARS ON, THEY CAME** ***BACK*** (red: BACK)
- Line 3: PICKETT'S DIVISION · 1863–1913
- Image: the 1913 handshake over the wall (real photos exist) behind the portrait. This is the only promise in this sidebar that no rival makes as an image. The Waffles Hawthorne film tells it through one man only.

**Fact-check:**
- "Under an hour": commonly ~50 min of infantry assault; sources vary.
- 5,800 men in Pickett's division and ~50% casualties.
- The "I have no division" quote: attributed, and not in Pickett's own report. Say "remembered as saying".
- The 1913 handshake: confirm the photo and its caption.

**Packaging advantage: 6/10.** The demand is the best proven of the five, and our map visual is unique. But the number-led angle is taken, and it is an off-format title.

### 2. John Buford (F1, format title)

**What it sits next to:**
- Jeffrey the Librarian, "Buford's Stand at Gettysburg" (**1.65M**, 2022). Thumbnail: a Google-Earth satellite view with blue and yellow troop blocks. This is the giant in our map lane.
- Forgotten American Chronicles (44k): a sepia rider on a ridge, AI-made.
- The Ron Maxwell movie clips (92k): Sam Elliott.
- Life on the CW Trail, "Let's Go and See" (14.8k).
- Battle of Gettysburg Podcast (7.4k, 15 Dec).
- Still no Top-3 film anywhere.

**Our title A:** `John Buford's Top 3 Legendary Tactical Moves | He Chose the Ground at Gettysburg. Five Months Later He Was Dead.` **112 characters: it cannot be uploaded** (YouTube's limit is 100). vidIQ gives it 89.

**Verdict:**
- The format title is our only proven winner, so keep the format.
- The subtitle is too long, and its twist (dead five months later) is already the hook of the 44k Forgotten American Chronicles film. Death by typhoid is also a sad fact, not a contradiction.
- The 0c rule wants a word that flips a belief. The belief is that cavalry charge on horseback; the truth is that Buford's men held the ridges **dismounted**.

**Better titles:**
1. `John Buford's Top 3 Legendary Tactical Moves | The Cavalry That Fought on Foot at Gettysburg` (92 characters, **vidIQ 88**). The contradiction sits in the title. Thumbnail word: **OFF THEIR HORSES.** or **ON FOOT.**
2. `John Buford's Top 3 Legendary Tactical Moves | He Held Gettysburg Before the Army Arrived` (89 characters, not scored). Thomas-style "result" subtitle. Pair it with the word **HE WAITED.** (the hero of the first day of Gettysburg won by delaying, not attacking).

**Better caption (2+1),** if the C "Margins merge" variant is used:
- Line 1: **2,700 CAVALRY**
- Line 2: **FOUGHT ON** ***FOOT*** (red: FOOT)
- Line 3: GETTYSBURG · 1 JULY 1863
- Keep study 11's "DEAD BY DECEMBER" only for a line 3 test, not as the main twist.

**Sidebar:**
- Beat Jeffrey's satellite look with our painted Style W map and the real Brady portrait, never a Sam Elliott likeness.
- Ours is the only thumbnail with a face plus a manoeuvre line plus a contradiction word.

**Fact-check:**
- Division strength: about 2,700–2,950 troopers in Gamble's and Devin's brigades. Use "2,700" only if FACT_NOTES backs it; otherwise say "his cavalry".
- "Held for 5 hours" (the rival's claim) is generous: Reynolds' I Corps arrived around 10:00–10:30. Do not copy it.
- "Chose the ground" is the popular reading. Buford chose to delay on the western ridges, and Reynolds committed the army. Phrase it carefully.

**Packaging advantage: 8/10.** The format title, no Top-3 rival, Union, a real portrait, our strongest era. The only fix needed is a legal, contradiction-led subtitle.

### 3. Geronimo (F1 hybrid, format title)

**What it sits next to:**
- Red Earth Stories, "How Geronimo's Apache evaded 5,000 soldiers" (207k, s12).
- CineClips movie clips (310k).
- Pemberton Boys, "The Apache Wars: Geronimo (Actual Locations Today)" (127k). Thumbnail: the real B/W photo on torn parchment.
- Ghosts of the Frontier, DEFIANCE / PRISONER (1.5k).
- Several shorts.
- No Top-3 film.

**Our title A:** `Geronimo's Top 3 Legendary Tactical Moves | 5,000 Soldiers Couldn't Catch Him. He Died a Prisoner.` (98 characters, **vidIQ 94**). Legal, but only 2 characters to spare.

**Verdict:**
- The format plus a famous name is our safest shape.
- **Risk:** "couldn't catch him" invites the comment "he surrendered". It is true (he was never captured; he negotiated a surrender at Skeleton Canyon), but the film must say so in the first minute.
- "Died a prisoner" is already the 207k film's and Ghosts of the Frontier's twist. It is well known to Apache-wars viewers, so it is not a true 0c contradiction.

**Our caption** (5,000 HUNTED HIM / DIED A PRISONER): **weak.** It is the DEFIANCE / PRISONER split again.

**Better titles:**
1. `Geronimo's Top 3 Legendary Tactical Moves | 5,000 Soldiers Couldn't Catch Him` (78 characters, not scored). The original is cut before the full stop: shorter, it ends on the open question, and the prisoner years become the surprise inside the film.
2. `Geronimo's Top 3 Legendary Tactical Moves | Fewer Than 40 Apaches vs 5,000 Soldiers` (83 characters, **vidIQ 89**). It leads with the ratio, which no rival thumbnail shows.

**Better caption (2+1):**
- Line 1: **5,000 HUNTED 38**
- Line 2: **NEVER** ***CAUGHT*** (red: CAUGHT)
- Line 3: THEN 23 YEARS A PRISONER · 1882–1909

The ratio is the hook and the prisoner years become line 3, which stops ours reading as a copy of DEFIANCE / PRISONER. An alternative twist that no rival uses: the Apache scouts who found him were **sent to Florida as prisoners too**. This fits a strong B-variant line.

**Fact-check:**
- "5,000" is Miles' commonly cited force, about a quarter of the army. Confirm it.
- The band at the surrender: about 16 warriors plus women and children, ~34–38 people. Pick one sourced figure.
- The scouts (Martine, Kayitah) sent to Florida: confirm it.
- Call him a war leader / medicine man, not "chief".

**Packaging advantage: 7/10.** The format title, a famous face with real C.S. Fly photos, and no Top-3. The deductions: an era untested for us, and the prisoner twist is already used.

### 4. Hessians after Trenton (F2)

**What it sits next to:**
- Struck From Record's clone (section 0).
- "Washington Crushed the Hessians at Trenton—But History Got Their Story Wrong!" (25 views).
- A wave of "were they drunk?" myth films and shorts, all tiny.
- Study 12's 1.73M "Who were the Hessians?" short (s12).

**Timing:** the Trenton 250th is **26 Dec 2026, six days away**. A 30-min film cannot ship by then. We would land on the downslope, after a pile of anniversary uploads, several with our exact angle.

**Our title A:** `Washington Captured the Hessians at Trenton — So What Happened to Them?` (71 characters, **vidIQ 92**). **Already taken word for word** (it lacks only "900"). Reject it as a duplicate.

**Our caption** (30,000 GERMANS CAME / 5,000 NEVER LEFT): the strongest caption of the five, and the clone's "THEY STAYED." makes the same point. Keep the logic, sharpen the contradiction.

**Better titles:**
1. `Britain Hired 30,000 Germans to Crush America — Why Thousands Never Went Home` (77 characters, **vidIQ 93**). It widens the story beyond Trenton, so it is no longer a duplicate, and puts the contradiction in the title.
2. `The Hessians Lost at Trenton. Then Thousands of Them Became Americans.` (69 characters, not scored).

**Better caption (2+1):**
- Line 1: **HIRED TO CRUSH AMERICA**
- Line 2: ***BECAME*** **AMERICANS** (red: BECAME)
- Line 3: THE HESSIANS · 1776–1783

**Fact-check:**
- ~30,000 German soldiers (~29,900–30,000).
- How many stayed: Lowell gives ~5,000. Rivals use "23%" and "40%". Say "thousands" unless one figure is sourced.
- About 900 captured at Trenton.
- Congress's land offer to deserters (1776; a 50-acre figure is cited).

**Format:** off-format again. It could chain to our Washington film. A format-style B is impossible (there is no single commander), which is a risk the owner should know.

**Packaging advantage: 4/10.** The topic is good, but our exact title is already used, and the anniversary peak passes before we can ship. Revisit in spring as an evergreen F2 under the new title.

### 5. Quanah Parker after the surrender (F2)

**What it sits next to:**
- FORGOTTEN HISTORY, "Quanah Parker: The Unconquerable Last Chief of the Comanches" (106k on a 1.13M channel). Thumbnail: an AI warbonnet rider, which is inaccurate for a Comanche.
- True Old West (8.7k, 34 min).
- Shots Fired West (1.9k, 40 min).
- The 15-view clone and other tiny films.
- The Wendigang Cynthia Ann film (382k, s12) is the big neighbour.

**Our title A:** `The Comanche Lost Their Last War — So What Happened to Quanah Parker?` (69 characters, **vidIQ 97**: the top score of the ten).

**Verdict:**
- Cleanest In The Margins shape of the five.
- It is already used almost verbatim by the tiny clone. That clone is harmless in views, but our "first" claim is gone.
- "Lost their last war" is fair for the Red River War, 1874–75.
- **Format confusion:** a viewer who knows us for Top-3 maps gets a biography of a rancher. That is the hardest format jump of the five.

**Our caption** (FOUGHT THE LAST COMANCHE WAR / THEN HUNTED WITH ROOSEVELT): **too long.** At 27–28 characters a line, about double In The Margins' line length, it is unreadable in the 168x94 feed strip.

**Better titles:**
1. Keep ours (vidIQ 97). It is the best scorer, and the clone has 15 views.
2. `Quanah Parker Fought the U.S. Army in 1874. In 1905 He Hunted Wolves With the President.` (88 characters, **vidIQ 94**). The contradiction is in the title, and no rival has it.

**Better caption (2+1):**
- Line 1: **1874: AT WAR**
- Line 2: **1905: WITH** ***ROOSEVELT*** (red: ROOSEVELT)
- Line 3: QUANAH PARKER · 1874–1911
- Use the real photo with no warbonnet. FORGOTTEN HISTORY's AI warbonnet is the "cheap" tell we can beat.

**Fact-check:**
- The wolf hunt: April 1905, Big Pasture, Oklahoma Territory, with Burk Burnett.
- "Fought the U.S. Army": Quahadi resistance against Mackenzie, 1871–74. Never say he "led" the Red River War.
- Surrender at Fort Sill, 2 June 1875.
- The Cynthia Ann reburial: 1910, beside him later.

**Packaging advantage: 3/10.** The weakest demand, a title shape already used, the biggest format jump, and the third Indian Wars film in a row.

---

## 2. Ranking by packaging advantage

| Rank | Topic | Score /10 | Best title (characters, vidIQ) | Why |
|---|---|---|---|---|
| 1 | **John Buford** | **8** | `...| The Cavalry That Fought on Foot at Gettysburg` (92, 88) | Format title, no Top-3 rival, contradiction available, real portrait. **Must fix the 112-character title A** |
| 2 | **Geronimo** | **7** | `...| 5,000 Soldiers Couldn't Catch Him` (78, n/s); the original scored 94 | Format title, famous real face, no Top-3. Change the twist away from "prisoner" |
| 3 | **Pickett survivors** | **6** | `Pickett's Charge Failed in Under an Hour — So What Happened to the Survivors?` (77, 94) | Biggest demand, but the number caption is cloned by a 376k short. Off-format |
| 4 | Hessians | 4 | `Britain Hired 30,000 Germans to Crush America — Why Thousands Never Went Home` (77, 93) | Title A already used word for word; we miss the 26 Dec anniversary |
| 5 | Quanah Parker | 3 | Ours (69, 97) or the Roosevelt contradiction (88, 94) | Weak demand, title already used, hardest format jump |

**Bottom line for the owner:**
1. The two **format** titles (Buford, Geronimo) are where we can most easily win the click. That matches our channel history: every hit used the format title.
2. Of the three F2 picks, only Pickett survives as a packaging bet, and only with a new caption built on the 1913 return instead of the casualty numbers.
3. Hessians and Quanah have lost the "nobody has done it" advantage that study 12 credited them with.

## 3. Claims to put in FACT_NOTES before any packaging

| Claim | Status |
|---|---|
| 12,500 in the assault vs ~5,800 in Pickett's division; ~50% casualties | Check; do not mix the two |
| "Under an hour" for Pickett's Charge | Check (sources: ~50 min to ~1 h) |
| "I have no division" | Attributed; never present it as a documented quote |
| 1913 handshake over the wall (photo) | Confirm the photo's origin and date |
| Buford ~2,700 troopers; dismounted defence; I Corps arrival ~10:00–10:30 | Check |
| Miles' 5,000 troops; Geronimo's band ~34–38 at the surrender | Check; pick one figure |
| Apache scouts sent to Florida with the prisoners | Check |
| ~30,000 Germans; ~5,000 stayed (Lowell) vs 23% / 40% | Disputed; use "thousands" unless sourced |
| Quanah: Fort Sill 2 June 1875; Roosevelt wolf hunt April 1905; Cynthia Ann reburied 1910 | Check |

(Credits used: 75. 5 searches = 25, 10 title scores = 50, thumbnails = 0.)
