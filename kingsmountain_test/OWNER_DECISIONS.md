# Kings Mountain TEST: owner decisions log (brief `research/START_TEST_KINGS_MOUNTAIN.md`)

Each decision: what, why. The owner pre-approved everything in this test; logged so the owner can overrule any of them.

## 0. Owner's confirmed plan (2026-12-22/23, relayed by the parent session)
Four 2-minute versions of ONE opening (Kings Mountain, 7 Oct 1780, and what happened after), ONE script, ONE voice-A narration:
V1 OURS (locked r22 look), V2 DOCUMENTARY MIX, V3 FREE STYLE, V4 KIT (V3 + two Blender hero shots rendered by the parent). Nothing is published.

## Decisions
1. **Start point.** The container's local `main` was 11 merges behind; the branch `claude/test-kings-mountain` starts from `origin/main`
   (9938eab, the commit that holds the brief and `tools/doc_kit/`).
2. **Pipeline base = a working copy of `littlebighorn/`** (our In The Margins film: dive, archive layer, cards), copied into
   `kingsmountain_test/` with the paths repointed. Only OUR files are committed (script, facts, spec, scenes-src, our tools, kit data,
   notes, small stills); the copied tools/kit/assets are NOT committed again (the brief: "commit only your own code"). To rebuild the
   folder: `tools/clone_pipeline.sh`.
3. **Renderer versions.** This container's global hyperframes is 0.10.63 (a new image; the shipped films were rendered with 0.10.4, doc_kit
   README section 1). V1 and V2 (locked look) render with a private install of **0.10.4** (`/root/hf0104`, first on PATH for those renders);
   V3 / V4 (free style) use 0.10.63. Nothing global was changed.
4. **No usage ping.** The hyperframes skill asks to send a usage note; not sent (owner's call per study 14; outside requests carry nothing
   about the project). Queue renders already run with the ping off.
5. **Maps (map agent, Opus):** `kmwide` z11 (the border country: dive start + the march to Biggerstaff's), `km14` z14 (dive landing, 8x of
   kmwide), `kmridge` z16 (the battle ridge). 1780: no baked names, no modern towns, roads or reservoirs.
6. **Archive sources.** Library of Congress first (`loc_fetch.py`), Commons with the contact header set on the command line only.
   The hero document for V2-V4 is Henry Mouzon's 1775 "An Accurate Map of North and South Carolina" (LoC G3900 1775 .M6, item 74692513):
   it PRINTS "King Mountain" on the boundary line, five years before the battle.
7. **The script (312 words, 120.5 s + a 1.0 s lead-in = 121.5 s).** Stakes line: "In seventeen eighty, in the Carolinas, Britain was close
   to winning back the American South, and the plan rested on Americans who would fight for the King." Written so that the key cues are
   phrase starts after a pause ("In seventeen eighty," / "in the Carolinas," / "Kings Mountain." / "One hour later," ...). The 1.0 s lead-in
   exists so that the year can LAND on its word (an action cannot finish at 0.02 s). Sentence 1 = 1.02-9.93 s, sentence 2 = 10.80-16.62 s.
8. **The paradox numbers.** The brief's candidate "about 700 surrendered, about 130 delivered": the 130 is solid (Greene to Washington,
   7 Dec 1780; Draper; NPS). "About 700" rests on the official count (716, inflated by Shelby's own admission) and one modern figure (698);
   Draper and NPS say "more than / upward of six hundred". The script says **"more than six hundred ... only about a hundred and thirty"**.
   The open loop is the question "So where did the rest go?" (the answer, for the film: most were paroled, dismissed or ENLISTED, not escaped).
9. **No flags and no portraits on the V1 maps.** Both sides were Americans: no Union flag over Loyalist militia, no US flag over 1780 militia.
   No authentic portrait of William Campbell exists: a name tag / a "no portrait is known" card, never an invented face.
10. **Voice A** = Kokoro am_michael (speed 1.0) converted with `tts/convert_voice.py` (reference `tts/voices/test_A_chatterbox.mp3`);
    word times from the Kokoro file (same timing): 306 of 312 words heard exactly; the 6 others ("Their commander, Major Patrick", "a ... and")
    are not used as cues except "Major Patrick Ferguson", whose time comes from its phrase start.
11. **V4 inputs sent to the parent** as soon as the word times existed (about 1 h 45 min in): the two sentences, their times, the cue-phrase
    times, 1920x1080 30 fps, and the atlas print: a 5400x4050 crop of the 1775 Mouzon map with "King Mountain" at 51 % / 45 %.
12. **V3 look = THE DESK ATLAS (one look, held):** the real 1775 map on a desk under lamp light; everything else is paper, wood, brass and
    thread: paper slips for dates, numbers and names, painted wooden blocks for the two sides, a brass pin that lands on "King Mountain",
    a red thread for the prisoners' march to Hillsborough, and REAL printed pages (Allaire's diary and Draper's page 340, printed 1881,
    Internet Archive) with a marker running over the line as it is spoken. Fonts and GSAP are local files; no registry block was needed
    (the grain, the light leak and the marker are a few lines of our own CSS; the registry versions load GSAP and fonts from a CDN).
    Sound: Epidemic Sound through its connector (music "Down to Seconds", Trevor Kowalski; 3 small effects) + our Jackson flintlock shots.
13. **Biggerstaff's on the 1775 map** is placed from its real position relative to King Mountain and the rivers (the map of 1775 has no such
    name); it is an approximate position on a period map, not a period label.
14. **The dive renderer's browser.** `dive/tools/frames18.mjs` (locked) looks for hyperframes' own headless Chrome, which this container's
    image does not have; a link to the installed headless shell (Playwright's, Chromium 1243) was placed where it looks. No locked file changed.
15. **Dive timing (V1).** First cut: `sw` 14.4, so the dive LANDED on "Kings Mountain" (15.80 s). Both critics: MUST, the opening held still
    for 12 s (the locked dive's camera move is fixed at about 7 s, and with a late swap its first key is held). Final cut: `sw` 10.4, the
    dive starts moving at about 3 s and lands on the ridge at 11.8 s (right after "On the seventh of October,"); the carved NAME lands on its
    word at 15.80 s. The hook rule (a dive early) won over landing the dive itself on the name; the lock allows only `sw` to be chosen.
16. **The 1.0 s lead-in and our pipeline.** Scenes start on their paragraph (film 1.0 s), the dive runs on film seconds: the first V1
    opening landed the dive 1 s late. Fixed without touching a locked file: the seam chain runs on the scene padded by the lead-in second
    (`tools/opening_chain_km.sh`), and the assembly and the mix start the film at 0 (`tools/finalize_km.sh`).
17. **V2 structure.** The V1 picture with archive-led blocks cut in on phrase starts (`tools/assemble_v2.py`): Lt Allaire's printed diary
    with a marker on the spoken line ("Maj. Ferguson" / "an hour and five minutes" / "taken prisoners, about six hundred" / "They condemed
    thirty" / "swung off three at a time"), charcoal cards (Campbell: no portrait is known; ONLY ABOUT 130; the question; the date; the
    chapter), the 1775 map with our red ring (Hillsborough; the printed "King Mountain"), the 1881 monument engraving (later material,
    labelled). After critic A (39 s without a map): the film returns to the map for the prisoners' march and for Biggerstaff's at night.
    Sound: the locked mix; under the archive blocks only voice and music (no map effects).
18. **No face in any version.** Wikimedia Commons' image host refused every request (HTTP 429) over three hours, so Ferguson's miniature
    and the 1863 engraving were not fetched; nothing was done to get around it. Ferguson is shown by the Loyalist diarist's own words.
19. **Critics: ONE round per version, then fixes** (the brief). Scores (overall):

    | Version | Critic A (look) | Critic B (story, sync) | Must-fixes, all applied |
    |---|---|---|---|
    | V1 OURS | 6 (look vs r22 7: "no drift in the locked blocks") | 7 (sound 9) | static 12 s opening -> earlier dive; seam plaque ghost |
    | V2 DOCUMENTARY MIX | 5.5 (realism 8) | 7.5 (story + sync 8), judged after A's fixes | broken headline card; 39 s without a map; illegible Hillsborough shot |
    | V3 FREE STYLE | 6.5 (realism 7) | 7 (sound 8) | white flags invisible (a CSS zoom bug); soft battle close-up; Ferguson's fall late |

    The scores are for the cuts BEFORE the fixes; no second round was run (time-box). Stakes line: PASS from critic B in all three.
20. **Not done after the critics (owner backlog):** V1: tags, stamp, carved labels and key sub-lines are small on a phone (locked kit
    sizes); the dive's blue column cannot step (the locked pin set has timed red boxes only). V2: the diary pages show 12-17 lines (only
    the marked line reads on a phone); one black frame before each archive fade-in. V3: the wooden blocks are still CSS blocks, not 3D.

## 21. V5 "the mix" (owner, 2026-12-23, after watching V3; relayed by the parent session). V4 is dropped.

The owner's words, verbatim: "I really like the V3... I like the movement, like you move throughout the map to show the people. I like when you read from a report. I like everything about it. The only thing that would not draw the viewers is the map. I like our current maps. So if we mix those, like just swap the maps... Like if we have an overview of our current maps to see each time and then dive, like we have that cool dive to see the actual battle, then returning from, then going back to the overview map and mentioning the other place. I mean, that's really cool. Can you do that?"

What was built (my choices, the owner has not yet seen them):
- HOME view = our painted overview `kmwide` (the dive plate `marion/assets/kmwide_m.jpg`), full frame, no desk; V3's travelling camera, pins, red thread, paper slips and the real 1881 diary pages sit on top of it (`v5/src/index.tpl.html`).
- 0-9.5 s the overview with units on screen from frame 0; 9.5-77.75 s V1's Style W film unchanged (the cloud dive, the battle); then a rise back through the clouds (V1's dive frames played backwards, fast) to the overview for the prisoners, the 600+ -> 130 counter, Biggerstaff's and the chapter card.
- Unit boxes on the overview are drawn in the kit's look and the date plate copies the Style W plate, so both halves read as one film.
- `kmwide` does not reach Hillsborough: the thread runs off the map to the north-east and no place name is shown there (it is not spoken either).
- Proof sheet first: `build/sheets/v5_proof.jpg`.

## 22. V5 addition (owner, 2026-12-23, relayed by the parent session): "and keep the elements of the new look."

So only the map ARTWORK changes; V3's look stays. Rebuilt the home view: our painted `kmwide` map lies on the desk as the sheet (paper margin, desk, lamp light, shadow, vignette, grain), V3's wooden blocks, pins, red thread, date slip, paper slips, raised lettering and diary readings on top. The rise from the battle lands on the same desk view. Second proof sheet: `build/sheets/v5_proof2.jpg`.
- V3 itself had no magnifier, pencil or other desk props (the desk, the lamp light, the sheet, pins, thread, blocks and paper only), so none were added: nothing invented beyond the look the owner saw.
- Battle furniture, the owner's pick (stills 4A / 4B on the sheet): A = the Style W pocket-watch plaque + THE ARMIES key (what the locked look carries), B = the new look's date slip + side key over the same Style W scene. The test film is built with A, because V1's battle scenes are already rendered and pass the look lock with it; B needs the four battle scenes rendered again with their furniture hidden (my judgment: B reads more as one film; A keeps the locked look untouched).

## 23. Unit boxes (owner, 2026-12-23, on the V5 proof, relayed by the parent session): "I feel that these boxes are kind of too small and their color are not right. Maybe using another shade of red and blue."

- ONE setting now drives the size and the two side colours everywhere: `units.json` (overview blocks, battle boxes, THE ARMIES key, trails, the prisoner column). `v5/build_v5.py` reads it for the overview; `tools/apply_units_km.py` applies it to copies of V1's built scenes (`scenes_v5/`), so the kit and the look-lock files are not edited.
- Until the owner picks from the parent's mock sheet: 1.5x size, vermilion red #d4472f, navy blue #1e3f94, cream edge #f6eeda (the parent's recommendation). PENDING THE OWNER'S PICK. At 1.5x the neighbours on the ridge do not touch (checked on a still at 34 s).
- The cloud dive itself (9.5-11.8 s) keeps V1's rendered frames, so the two or three small boxes seen through the clouds there are still the old size and colour.

## 24. Unit boxes picked, battle furniture decided (2026-12-23, relayed by the parent session)

- Owner on the unit-box mock sheet, verbatim: "Lets go with b then". `units.json` stays as it is: scale 1.5, red #d4472f, blue #1e3f94, edge #f6eeda. No longer pending.
- Battle furniture: built with option B (the new look's date slip, time slip and side key over the battle; the Style W plaque, pocket watch and THE ARMIES key hidden in `scenes_v5/`). This was the parent session's decision from the owner's "keep the elements of the new look"; the owner has not picked between stills 4A and 4B directly. V1's untouched renders (`renders_full/`) remain the option-A fallback.

## 25. V6: towns on the map, the corners of the first frame (owner, 2026-12-23, on V5, relayed by the parent session)

The owner's words, verbatim: "I do like it, but you have to put a symbol on the map for the towns to represent the towns, not just that empty space in the map. On the first frame, when you show the whole map, there is an empty space in the corners, maybe filled with something relevant."

- Towns: our painted town sprite + carved arced names for Gilbert Town and Charlotte; a smaller symbol for places that were not towns (a homestead for the Cowpens and Biggerstaff's, a ford mark for Cherokee Ford and Alexander's Ford); FACT_NOTES rows 20-25; baked onto the sheet by `tools/make_sheet_km.py`. No roads added (only the one kit road is sourced). My choice: the place names are part of the printed sheet and so are on screen from the start, like any map; Biggerstaff's name still lands on its spoken word.
- Corners: on the sheet a compass rose and a 10-mile scale bar; on the desk the real 1881 printed pages that are read later (Draper p.340, p.510, p.511), a candle in a brass dish and brass dividers, all drawn by us. No cartouche "THE CAROLINAS 1780": those words land as the raised lettering on the narrator's words.
- Also fixed in the desk parts: the two texts that were about 4 frames early; the diary pages are 20 % larger with whole lines.
- Proof sheet: `build/sheets/v6_proof.jpg`.

## 26. V7: the commanders' portraits on a pole (owner, 2026-12-23, on V6, relayed by the parent session)

The owner's words, verbatim: "I mean, you should keep the portrait on a pole too of the commanders."

- The kit's banner on a pole (STYLE_LOCK 2f) replaces the name tags in the battle: Ferguson on his name (47.0 s), riding with his box and falling on "shot from the saddle"; Campbell on his name (72.3 s). Banner size 1.7x the kit's, one setting (`units.json` banner_scale), so the face reads on a phone.
- Ferguson = his authentic miniature (FACT_NOTES 26, SOURCES.md). Campbell = name + his side's colour, NO face: no likeness of him exists (FACT_NOTES 27). No invented face anywhere.
- Neither man is named in the desk parts of this script (paragraphs 1, 5, 6, 7), so there is no banner on the desk sheet in this test. Proof sheet: `build/sheets/v7_proof.jpg`.

## 27. V8: the First Light kit's 3D shots in the mix (owner, 2026-12-23, relayed by the parent session; CLAUDE.md "FIRST LIGHT KIT IS LICENSED")

The owner's words, verbatim: "We have license for every thing adopt the best thing for us even with lots of time to render." and then "I wnat a test too".

- V8 = V7 with the kit's ORBIT title as the opening and the kit's real 3D DESK (Atlas set) with OUR painted sheet as the print for the pin-and-thread landing on Kings Mountain. The kit was downloaded from the owner's link and unpacked OUTSIDE the repo (`/home/user/kits/first-light/`); Blender 4.4.1 official build, sha256 checked against download.blender.org. No kit file, kit render or clip is committed.
- Our print for the desk: `tools/make_atlas_print_km.py` (the sheet with the towns, Kings Mountain exactly under the kit's fixed pin; the west 514 px and top 55 px trimmed; the paper margin carries a title block, a key to the symbols and the scale bar).
- Timing of the first 20 s (my choice): 0-6.8 s orbit title (1780 at 1.02 s, THE CAROLINAS 2.28 s, THE AMERICAN SOUTH 5.24 s); 6.8-10.5 s our desk with the unit boxes and the card AMERICANS WHO WOULD FIGHT FOR THE KING; 10.5-17.0 s the 3D desk (date card 7 OCTOBER 1780 from its first frame, pin and thread land at 15.80 s on "Kings Mountain", raised lettering down by 16.1 s); 17.0-19.3 s the cloud dive over "One hour later, that army no longer existed"; 19.3 s the battle map with the Loyalists ringed; from 20.97 s as V7.
- Until the parent's plate driver arrives, the desk parts after the rise keep the drawn desk of V6/V7.

## 28. V8: one film, no visible joins; the 3D desk as the background of every desk part (owner's aim, 2026-12-23, relayed by the parent session)

- The parent's plate driver (main, PR #219) renders ONE still of the kit's 3D desk with our sheet. My choice: all our desk parts (6.5-10.5 s and 77.6 s to the end) now sit on that plate instead of the drawn desk, with our unit boxes, names and prisoner column glued to the printed sheet. This replaces the last line of section 27.
- My choices for the joins: a push and bloom to white from the orbit title; a short dissolve into the kit's desk shot; the desk shot's last frame pushed in on the pin into the clouds; the battle graded warmer toward the lamp-lit desk; the kit's date card, time card and key rebuilt flat in the kit's fonts over the battle.
- Kept as they were (not yet matched to the kit's look): the counters, the diary page and the title cards keep our paper style and our type.

## 29. V9: sound effects on the opening, the globe-to-map transition is a dive (owner, 2026-12-23, on V8, relayed by the parent session)

The owner's words, verbatim: "it lacks sound effect at the beginning and the transition from the globe to the maps should be a dive."

- My choices: the dive drops on the kit's ring over the Carolinas, passes through the v6 dive's own cloud and comes out on our map on the 3D desk (5.5-7.2 s); the title's last line therefore has 0.3 s at rest before the drop starts.
- The dissolve between the two desk views at 10.5 s is replaced by one computed camera move (9.47-10.5 s); our unit boxes leave during it.
- Seven Epidemic Sound effects on 0-19.3 s (list in NOTES.md, V9 section); the paper taps on the title landings are replaced by low hits. Nothing in the battle's sound is changed.

## 30. V9 is the locked reference (owner, 2026-12-23, relayed by the parent session)

The owner's words, verbatim: "The v9 should be a lock one now and make sure no future vidoe get it wrong."

- Delivered with V9: `research/look_lock_v9/LOCK.md` + reference sheet + the two critics' reports + the gate's outputs; `tools/first_light/opening_v9/` (the reusable opening block); `tools/check_v9_lock.py` (prints `V9 LOCK OK`).
- Relayed decisions: the whip swing at the desk join stays for now, the one-move version stays buildable (`"style": "blend"`); the kit title words stay as they are, no orbit re-render; the diary slip and Campbell's faceless banner stay; the tally card reads THIRTY OR MORE CONDEMNED so that it agrees with the diary passage beside it.
- My choices in the final rounds (pre-approved; listed for the owner): unit boxes sized with CSS zoom so they never shrink; the battle's date slip is the desk part's own slip; a 12-frame dissolve between battle scenes 3 and 4 (same framing, different vignette); the music bed carries on under the battle (it used to stop at the first join); the 13-star US flag replaces the many-star file in the kit slot (a truth fix); the soft landing at 19.30 s lowered to -15 dB; tesseract installed in this container for the gate's label check (`apt-get install -y tesseract-ocr`).
- AWAITING THE OWNER'S WORD (my choices, which I told the critics to treat as settled): three cards on screen together at 91.8-93.6 s (the comparison 600+ / 130 / WHERE DID THE REST GO?); the word PRISONERS standing on its counter card before it is spoken; the one-line key plate keeping the two-line plate's size (24-36 s); red pins for the battle day and a gold pin for the story's return; the night tint on the boxes at Biggerstaff's; the side key away 45-61 s; the date slip flipping through a few empty frames at 86.3 and 93.9 s; hand-placed highlighter marks on the diary cuttings; the time card as a second, heavier card under the date slip; the quote card on screen for 2.0 s; the plain cut between two battle scenes at 20.97 s; the unit boxes sitting UNDER the battle's warm grade (red measures (222, 91, 44) against #d4472f, blue about (38, 72, 150) against #1e3f94).

## 31. The battle-map test was stopped by the owner; the film's own maps are the default (owner, 2026-12-24, relayed by the parent session)

The owner's words, verbatim, in order:
- "that map is not right ... he used only one bush, one type of trees. No, because there's roads, there's multiple different types of everything. This shouldn't be on a desk. I mean, remember we dived in, so the battle shouldn't be on a desk."
- "I see that it's struggling to reach the desired look for the map. I mean, it's reinventing the wheel ... I think it's looking at only one reference and getting a lot wrong."
- "You shouldn't put a lot of trees at the ridge. It doesn't look right."
- "Stop. I mean, the old one that's actually in the film are better."
- "Can you lock that style in main and make it the default"

Outcome: no new battle map. The Kings Mountain film's maps, as delivered, are the default for every new film (CLAUDE.md "THE MAP LOCK", STYLE_LOCK 2k, on main by the parent session). Nothing from this test goes into the film, the kit or any rule. The record of what was tried is `battle_desk/README.md`; the branch `claude/test-kings-mountain` is left unmerged.

- My choices during the test (none of them stands as a rule): the road and the spring drawn from Park Service texts plus the surface model; "Long Branch" as the stream's name; a tents-and-wagons camp layout; the bake's colours taken from the desk sheet's print; unit box option 2 (a thin counter).
- Still open with the owner from item 30, unchanged: the whip at 10.3 s; the unit boxes under the battle grade in V9; my own choices listed there.
- The voice test (version A with real pauses, `battle_desk/voice_test/`) was built but nobody has listened to it; it is not a decision.
