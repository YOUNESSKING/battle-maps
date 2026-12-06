# George Armstrong Custer's Top 3 Legendary Tactical Moves: YouTube packaging (PACKAGING_GUIDE 0b + 0c)

Status: draft by the packaging agent, 2026-12-05. Nothing uploaded. Titles scored with vidIQ (long form; scores in `title_scores.md`). Claims: table "Packaging claims added" at the end of this file (the coordinator should copy it into `research/FACT_NOTES.md`; that folder was outside this agent's scope).

## Thumbnail word: HE CORNERED LEE.
Test (0c item 1: what does the viewer think is true, does the word flip it?). Candidates:
| Word | Viewer belief | Flips it? | True? | Verdict |
|---|---|---|---|---|
| **HE CORNERED LEE.** | Custer = the reckless loser of the Little Bighorn | YES: in April 1865 his cavalry took the supply trains meant for Lee's army and stood across Lee's last road west; the infantry behind it ended Lee's chances; Lee surrendered next day | Yes (FACT_NOTES move 3: 3 of 4 trains captured 8 Apr, cavalry across the Lynchburg stage road, dawn 9 Apr Gordon's attack, Union infantry behind, surrender that afternoon). "Cornered" is the collective result (Sheridan, Ord and the V Corps closed it); the video says so | **CHOSEN** (coordinator's pick, re-tested, nothing beats it) |
| HE STOPPED STUART. | Custer was reckless, Stuart the master | Yes | Yes (East Cavalry Field) | Rejected: move 1 only; Lee is the bigger name |
| HE ENDED THE WAR. | the war ended at Lee's surrender, not by a cavalry general | Partly | Overstated (Grant and Lee ended it; Johnston surrendered later) | Rejected: stretches the truth, and a competitor (History Home Central) already uses it |
| HE GOT THERE FIRST. | he was careless | Weak | Yes | Rejected: repeats the method card, no flip |
| HE BLOCKED LEE. | nothing in particular | Weak | Yes | Rejected: flatter than CORNERED |
| HE NEVER LOST. | invincible | Yes | FALSE (Trevilian Station 1864, Buckland Mills 1863) | Rejected, never use |
Not used: HE RAN. / HE SNUCK OUT. / HE WON. / HE WAITED. (already used on other films) and anything on the Little Bighorn.

## Titles (vidIQ score, long)
| | Title | vidIQ |
|---|---|---|
| **A** (locked format, recommended MAIN) | George Armstrong Custer's Top 3 Legendary Tactical Moves \| The General Last in His Class Who Beat Jeb Stuart | **91** |
| B (famous-battle curiosity) | Everyone Knows How Custer Lost. Almost Nobody Knows How He Won. | **92** |
| C (hybrid: name + the three results) | George Armstrong Custer: How the Man Last in His Class Stopped Jeb Stuart, Routed Early and Cut Off Lee | **94** |

Why A uses "Beat Jeb Stuart" and not "Took Lee's Last Supply Trains" (both 91): per 0c item 2 the title states the famous result and the word supplies the surprising how. "Took Lee's Last Supply Trains" already says Lee + the trains, so HE CORNERED LEE. would repeat it (the Longstreet critics rejected exactly that). "Last in His Class ... Beat Jeb Stuart" + HE CORNERED LEE. reads: the bottom of his class beat Stuart, and then cornered Lee? (how?). "Beat" = East Cavalry Field was a Union win and Stuart never reached the Union rear [V NPS]; if the owner wants a safer verb use "Stopped".
Other scored, not chosen: "...The Boy General Who Took Lee's Last Supply Trains" 91 (best alternative if the owner wants the Lee story in the title; then it only pairs with a different word); "...The Boy General Who Stopped Jeb Stuart" 84; "...The Boy General Who Saved Gettysburg's Rear" 86 (overstates); "...The Cavalry General Who Beat Jeb Stuart at Gettysburg" 84; "Custer Before the Little Bighorn: The 3 Civil War Battles He Won" 92 (loose: Custer was one part of each battle); "George Armstrong Custer: Gettysburg, Cedar Creek and the Last Road Out for Lee" 87; "... Routed Early and Trapped Lee" 96 (overstates).
Never used: "Custer's Last Stand", "never lost a battle", "youngest general". Space check done on all titles (no missing spaces).
Competitor note: History In Doses uses "LEE'S LAST ROAD" (Custer + Lee faces) and History Home Central "HE ENDED THE WAR"; our word and the tag LEE'S ROAD WEST avoid both phrases.

## Thumbnails (1280x720 JPG)
| File | Recipe | What it shows | Fits |
|---|---|---|---|
| `thumb_A.jpg` (MAIN) | Back Door (published Grant look) | vidIQ painted aerial of the station, rail line, stage road and supply wagons in spring (mirrored; no people), our BLUE (Union, Custer) cavalry blocks on the road and field, RED (Confederate) guard blocks around the trains and depot, ONE grungy sweep arrow from the road to the trains, tags LEE'S TRAINS + LEE'S ROAD WEST, big sepia Custer right facing the action, red brush band HE CORNERED LEE. | A, C (B ok) |
| `thumb_B.jpg` (Test & Compare) | Grand Maneuver | navy map, colour Custer left, HE CORNERED / LEE. + "THEN LEE SURRENDERED", red wax seal with crossed sabres at APPOMATTOX STATION, one glowing blue arrow to a painted parlor table labelled McLEAN HOUSE | A, C |
`thumb_sheet.jpg`: both, with a 168x94 feed row and a 360x202 sidebar row next to the published Grant and Marion references and four competitors. Critics: `THUMB_CRITIC1.md`, `THUMB_CRITIC2.md`; fixes `THUMB_FIXES.md`. Code: `tools/make_thumb_backdoor_cu.py`, `tools/make_thumb_v10_cu.py`, `tools/make_thumb_sheet_cu.py`. AI inputs: `assets/media/thumb_bg_appomattox_station.jpg`, `thumb_custer_oil.jpg`, `thumb_icon_parlor_table.jpg`.
No flag on either. Portrait = vidIQ oil repaint of the Brady studio photograph (`assets/media/arch_custer_1865.jpg`, cropped; Tom and Libbie removed by the repaint), cut with rembg (isnet), 2 px matte. The two-star strap is correct for 1865 (brevet major general).
AI-made thumbnail images: disclose as altered/synthetic content in YouTube Studio.

## Description / tags
`description.txt` (no links; chapters from `tools/assemble_full.py` CHAPTERS with times from `audio/timing.json` paragraph starts; sources as plain names; Kevin MacLeod credit; AI voice and AI thumbnail images disclosed) and `tags.txt`.

## Settings
- Category: Education (27). Language: English. Made for kids: No. Altered/synthetic content: Yes (AI narration + AI thumbnail images).
- Test & Compare: thumbnails A (main) + B; titles A (main) + B/C as the owner decides.
- End screen: busiest video -> this video, plus subscribe, last ~20 s. After upload: log winner, CTR and days 1-3 impressions in research/CHANNEL_LOG.md, apart from retention.

## Open items
1. Chapter times come from the current `audio/timing.json` (Little Bighorn at 10:29); re-check against the final render's `build/chapters.txt` if the voice is redone.
2. B's parlor table is a generic AI painting, not the real McLean parlor; the label claims only the place of the surrender.
3. "Beat Jeb Stuart" is the one verb the owner may want to soften to "Stopped".
4. Competitors with a Custer + Appomattox angle (History In Doses 229 views, History Home Central 346 views) are tiny; the big Custer videos are all Little Bighorn, so the lane is open.

## Packaging claims added (copy into research/FACT_NOTES.md)
- Word "HE CORNERED LEE.": OK as the collective result (Custer's cavalry took 3 of 4 trains 8 Apr, stood across the Lynchburg stage road, Union infantry behind it at dawn 9 Apr [V WP, NPS]); the video credits Sheridan and the infantry. "THEN LEE SURRENDERED": OK (9 Apr afternoon, McLean house). Tags LEE'S TRAINS / LEE'S ROAD WEST / APPOMATTOX STATION / McLEAN HOUSE: OK.
- Title A "Last in His Class Who Beat Jeb Stuart": OK (34th of 34 [V]; East Cavalry Field, Stuart never reached the Union rear [V NPS]). Soften to "Stopped" if preferred. Never "never lost a battle", never "youngest general".
- Thumbnail portrait: two-star strap = brevet major general, correct for 1865. No flags on either thumbnail.
