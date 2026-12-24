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

## Titles (vidIQ score, long) - YouTube limit: 100 characters (`tools/check_titles.py` runs before the guide is built)
| | Title | vidIQ | Chars |
|---|---|---|---|
| **A** (locked format, recommended MAIN, OWNER TO CONFIRM) | Custer's Top 3 Legendary Tactical Moves \| You Know How He Lost, Not How He Won | **93** | 78 |
| B (famous-battle curiosity) | Everyone Knows How Custer Lost. Almost Nobody Knows How He Won. | **92** | 63 |
| C (locked format, Stuart angle) | Custer's Top 3 Legendary Tactical Moves \| The General Last in His Class Who Beat Jeb Stuart | **92** | 91 |

Replaced 2026-12-24: the first titles A (108 characters) and C (103) were over YouTube's 100 and could not be typed into Studio. In C, "Stopped" is the safer verb (he led a brigade under Gregg; the fight is often called a draw that stopped Stuart); that wording is not scored. The notes below are about the old titles.

Why A uses "Beat Jeb Stuart" and not "Took Lee's Last Supply Trains" (both 91): per 0c item 2 the title states the famous result and the word supplies the surprising how. "Took Lee's Last Supply Trains" already says Lee + the trains, so HE CORNERED LEE. would repeat it (the Longstreet critics rejected exactly that). "Last in His Class ... Beat Jeb Stuart" + HE CORNERED LEE. reads: the bottom of his class beat Stuart, and then cornered Lee? (how?). "Beat" = East Cavalry Field was a Union win and Stuart never reached the Union rear [V NPS]; if the owner wants a safer verb use "Stopped".
Other scored, not chosen: "...The Boy General Who Took Lee's Last Supply Trains" 91 (best alternative if the owner wants the Lee story in the title; then it only pairs with a different word); "...The Boy General Who Stopped Jeb Stuart" 84; "...The Boy General Who Saved Gettysburg's Rear" 86 (overstates); "...The Cavalry General Who Beat Jeb Stuart at Gettysburg" 84; "Custer Before the Little Bighorn: The 3 Civil War Battles He Won" 92 (loose: Custer was one part of each battle); "George Armstrong Custer: Gettysburg, Cedar Creek and the Last Road Out for Lee" 87; "... Routed Early and Trapped Lee" 96 (overstates).
Never used: "Custer's Last Stand", "never lost a battle", "youngest general". Space check done on all titles (no missing spaces).
Competitor note: History In Doses uses "LEE'S LAST ROAD" (Custer + Lee faces) and History Home Central "HE ENDED THE WAR"; our word and the tag LEE'S ROAD WEST avoid both phrases.

## Thumbnails (1280x720 JPG): film-look set, 2026-12-24 (owner: "I don't like the thumbnails, remake them, use the film's look")
| File | What it shows |
|---|---|
| `thumb_C.jpg` (**MAIN**, both critics' pick) | the film's Appomattox map; three blue arrows (west, south-west, north-east) close on Lee's photograph in a red frame; Custer (Brady photograph) left |
| `thumb_A.jpg` (Test & Compare) | same map; Lee's frame ringed by the film's unit boxes |
| `thumb_B.jpg` (Test & Compare) | Custer and Lee face to face, the trap between them |
Built by `tools/make_thumbs_film_cu.py`; sheet `tools/make_thumb_sheet_film_cu.py`; scores and fixes `THUMB_FILM_NOTES.md`. No AI images. The old pair is kept as `thumb/custer-BD-HE_CORNERED_LEE.jpg` and `thumb/custer-B-gm-HE_CORNERED_LEE.jpg`.

## Description / tags
`description.txt` (no links; chapters from `tools/assemble_full.py` CHAPTERS with times from `audio/timing.json` paragraph starts; sources as plain names; Kevin MacLeod credit; AI voice and AI thumbnail images disclosed) and `tags.txt`.

## Settings
- Category: Education (27). Language: English. Made for kids: No. Altered/synthetic content: Yes (AI narration).
- Test & Compare: thumbnails C (main) + A + B; titles A (main) + B/C as the owner decides.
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
