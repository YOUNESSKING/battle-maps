# Battle 30 "Kings Mountain: what happened to both armies after": decisions under the owner's pre-approval

Brief: `research/START_BATTLE_30_KINGS_MOUNTAIN.md`. Each decision: what, why. Logged so the owner can overrule any of them.
The 2-minute test's own log (the look decisions 21-25 the film starts from): `kingsmountain_test/OWNER_DECISIONS.md`.

## Decisions
1. **Working folder** `kingsmountain/` = a copy of the `littlebighorn/` pipeline (as #29 did) with the committed files of
   `kingsmountain_test/` laid on top (script, v3/v5 desk code, tools, kit data, units.json). Branch `claude/battle-30-kingsmountain` from main.
2. **Flag files.** The pipeline copy carried `assets/media/gb_flag_1606.png` and `us_flag_13star.png` that were really other flags
   (a Confederate battle flag and a 37-star flag, inherited from Civil War / 1876 films; found by the test session). Replaced with the real
   files from `marion/assets/media`; the wrong-era flags were deleted from this folder. The film shows NO flags: both sides were Americans.
3. **Research:** two agents -> `research/FACT_NOTES_part1.md` (chapters 1-4) and `FACT_NOTES_part2.md` (chapters 5-8). Calls made from them:
   - Ferguson's proclamation is read as Draper prints it ("degraded forever and ever"); the "pissed upon" wording is not verified against 1780.
   - The "fire and sword" message is told as Shelby's later telling (first printed 1823; not in Ferguson's surviving papers).
   - Losses: "about a hundred and sixty killed, about a hundred and sixty badly wounded, more than six hundred prisoners" (the familiar
     157 / 163 / 698 is a composite of two counts); Patriots 28 killed, 62 wounded (official).
   - "Tarleton's quarter" is put in nobody's mouth; "Buford" as the countersign rests on a ballad note printed the next year.
   - The volley into the prisoners is told as ONE witness (Lt Joseph Hughes, 1833) with Draper's own caution.
   - Who stopped the hangings is disputed (Shelby says Shelby; others the commanding officer): "the colonels stopped it".
   - Mrs Biggerstaff burying the nine = local tradition, said so, no first name (Martha / Mary disputed).
   - Prisoners reached Bethabara on 23 October (not 24); the 188 were handed to the courts, the enlistments were a separate group;
     "about three hundred" ever reached Bethabara; the fate of the last ~130 is not stated.
   - Cornwallis left Charlotte on 12 October (letters) and reached Winnsboro "at the end of October"; no "hornets' nest".
   - Cornwallis's line is "so totally disheartened" (to Clinton, 3 Dec 1780); Clinton's "first link of a chain of evils" and Jefferson's
     "turn of the tide" (1822) are told as hindsight.
   - William Campbell died aged 35 (not 36); no likeness of him exists: a name banner without a face.
   - Sevier's 1788 arrest: "he was never tried" (the escape story has several versions). The Cherokee campaign of December 1780 is told plainly.
   - 1930: Hoover did not mention Ferguson and did not unveil the stone; a private donor paid; the crowd is "tens of thousands"
     (30,000 to 80,000 in the sources); the cairn's beginning is not documented.
4. **Script v1** (`script.md`, about 3,570 words, about 23 minutes): the test's cold open k-1 to k-7 unchanged except ONE added sentence in
   k-7 that plants the open loop the brief asks for (the 1930 stone: "Hold on to that stone"), paid off in chapter 8; the 600 -> 130
   number is answered in chapter 5. Chapters: 1 Fire and Sword, 2 One Hour, 3 Quarter, 4 Red Chimneys, 5 Thirty-two Miles of Rain,
   6 Cornwallis Turns Back, 7 The Men Who Went Home, 8 A Stone for the Enemy. Subscribe asks in chapter 1 (f-4) and at the start of
   chapter 6 (c-1), both framed as "we show you the page". The sign-off points to our Morgan / Cowpens film.
5. **Titles (vidIQ, 2026-12-23):** A MAIN "900 Riflemen Won Kings Mountain in One Hour — So What Happened to Both Armies After?" **94**
   (the brief's lead; it matches the thumbnail caption 900 WON IN ONE HOUR); B "They Won Kings Mountain in One Hour — So Why Did They Hang
   9 Prisoners a Week Later?" **98**; C "The Overmountain Men Won Kings Mountain in One Hour — So What Happened to Them?" **96**. Also scored:
   "Kings Mountain Was Won in One Hour — So What Happened to the Winners and the 600 Prisoners?" 98; "Over 600 Loyalists Surrendered at Kings
   Mountain — So Why Were Only 130 Still Prisoners?" 89 (close to the clone's title: not used). Every claim is literally true: about 900
   riflemen (the official report's figure), one hour (65 minutes), nine hanged on 14 October = one week later.
6. **The look is built as a kit:** `DESK_KIT_BRIEF.md` -> `desk/` (the V6 desk composition turned into a small API so each chapter is a short
   scene script); the Style W battle scenes keep `kit/build_scene.py --borrow` with the unit setting applied on top, as in the test.
7. **Fact check A** (`research/FACTCHECK_A.md`, independent agent): 19 WRONG + 56 HEDGE, all WRONG and nearly all HEDGE applied before the
   voice was recorded (e.g. Campbell RAN among his men: he was on foot; the 4,000 militia = the Ninety Six district alone; four days over
   the mountains, not two; Winston was on Sevier's side; Ferguson's "post" sentence read in full; Hughes's and Greene's quotations
   complete; Franklin declared in 1784; Shelby "helped to beat" the British at the Thames; Dr McLean was himself a veteran; Allaire's
   diary ends in 1780). Script v1.1: 3,616 words, narration 22:47 (1367.4 s incl. the 1.0 s lead-in and 3.4 s chapter gaps for the title cards).
8. **Titles:** the orchestrator recommends B (98) as the main title to the owner, A and C for Test & Compare; the owner picks at the end.
9. **q-1 (the Waxhaws) stays on the battle map** as a Style W scene with a paper card (not a desk scene): one dive into the battle at
   chapter 2 and one rise at q-4, instead of rise - dive - rise inside two minutes.
10. **Maps** (map agent, `build/maps_proof.jpg`): kmwide z11, km14 z14, kmridge z16 (the test's three, re-baked; kmwide/km14 use the
    committed dive art so the dive still matches), `carolinas` z9 (4.00 px/km; Sycamore Shoals to Hillsborough, Ninety Six to the coast),
    `east` z7 (1.04 px/km; Kings Mountain, Yorktown, Tennessee, Kentucky and the Thames). LOW accuracy: the Waxhaws settlement area, the
    Block House, the NC/VA line west of 81.7 W. Knoxville, Nashville, Danville and Frankfort did not exist in 1780: never printed on a sheet.
11. **Archive** (`assets/media/archive/SOURCES.md`, `pages.json`): the real page scans for every reading (Draper's book is the 1929
    reprint of the 1881 edition: captions say the book and 1881, never "as printed in 1881"), Collins 1859, the Moravian Records vol. 4
    (1930: public domain since 1 January 2026), Tarleton 1787, the Cornwallis Correspondence 1859, the Journals of Congress page with the
    struck-through names, Greene's and Jefferson's manuscripts, Hoover's printed address. Portraits: Ferguson (the miniature + an 1888
    medallion engraving), Sevier and Shelby (the engraved plates in Draper), Greene, Cornwallis, Tarleton, Clinton, Jefferson. NO likeness:
    William Campbell and Benjamin Cleveland (name banners without a face).
12. **Owner decision 2026-12-23 (relayed): "We have license for every thing adopt the best thing for us even with lots of time to
    render."** Adopted (brief section 0 item 8): the Orbit title for the opening and the real 3D desk (the Atlas set) with our painted
    Carolinas sheet as the print, rendered on the orchestrator's Blender node; our side provides `kit_shots/` (the flat 4:3 print, the
    places, the shot requests) and a PLATE MODE in the desk kit; the drawn V6 desk stays as the fallback so nothing waits on a render.
    New cold-open timeline: orbit title (0 to about 7-10 s) -> the desk (pin + raised lettering on "Kings Mountain" at 15.8 s) -> the dive
    during "One hour later, that army no longer existed" (landing about 19.9 s) -> the battle from k-2. The second master with the locked
    r22 music is now optional (kept as a low-cost option).
13. **3D kit shots (correction relayed the same day):** the kit shots are rendered in THIS container, and only after the owner approves the
    V8 test; until then the film is built on the drawn desk, with every overlay positioned on the sheet so the background can be swapped.
14. **Map style exploration (owner 2026-12-23, relayed):** an A/B proof of the Carolinas sheet as a printed map was made
    (`build/sheets/map_style_AB.jpg`, prints in `kit_shots/`); the owner liked neither ("overcrowded with names... only the important
    names... the important places") and said it is exploration only: the film's maps stay as they are (A). My own step from that
    remark, inside the existing look: from chapter 3 on, scene writers keep at most about 6 printed names in a shot and land a place's
    name on its spoken word (the desk kit's `D.place`); chapter 1's two scenes get the same pass before the full render.
15. **Re-voice in place, r-4:** "put it in three words" was wrong (the quotation "their infamous mock jury" has four): the paragraph was
    re-voiced with "four words" inside its own time slot (23.45 s both times), so no other timing moved. TO DO when voice A's conversion
    ends: convert `audio/revoice_r-4_kokoro.wav` alone with the same reference and splice it into `audio/voice_A.wav` at r-4's start.
16. **Thumbnails** (3 critic rounds, two independent critics; reports `critics/thumb_r*.md`; sheet `youtube/thumbs_sheet.jpg`): round 1
    A 7.0 / 7.3, B 7.3 / 7.1; round 2 A 8.2 / 8.0, B 8.3 / 8.2; round 3 **A 8.5 / 8.3, B 8.6 / 8.5**; critic 2's one blocker on A (the
    bright map competing with the units) was fixed after round 3 and not re-scored. Caption on both, changed from the brief's "900 WON IN
    ONE HOUR / A WEEK LATER: THE HANGINGS" because both critics asked for who did what: **THEY WON IN ONE HOUR / THEN HANGED 9 PRISONERS**
    (red: HANGED) / WHAT HISTORY LEFT OUT · KINGS MOUNTAIN 1780. Portrait: Isaac Shelby after Matthew Harris Jouett (a public-domain 1917
    plate, sepia; mirrored on B to face the caption: a plain coat, no insignia); the colourised Sevier of round 1 read as a cut-out. The
    Tennessee State Museum's colour photograph of Peale's Sevier needs a signed agreement and a fee: not used. Never say Shelby presided
    over or ordered the hangings (Campbell commanded; Shelby says he stopped them after nine): the caption's THEY is the victors' army.
    A = MAIN (our painted map, the ridge ringed by navy boxes, the red route 7 OCT -> BIGGERSTAFF'S · 14 OCT); B = Test & Compare
    (navy, seal 7 OCT -> gold arrow -> nine red tally marks 14 OCT). Nothing AI-made.
    **Thumbnail check: nothing in the duration-badge corner** (YouTube draws the video length at about x > 1127, y > 634 on 1280x720). B's
    tally card reached into it: on 2026-12-24 the seal, arrow and card moved up and left and are slightly smaller (not re-scored). A is clear.
17. **Pilot** (the cold open, film 0-107 s: desk opening, dive, battle s1-s4, rise, desk readings; `build/sheets/pilot_proof.jpg`; mix A
    with the plain voice while voice A converts): gates LOOK LOCK OK on the battle part, 0 dark frames, flash sync 99/99, -14.1 LUFS, true
    peak -2.2 dBTP. **Pilot critics (before fixes):** A LOOK **7.5** / REALISM **7**, YES-with-fixes; B STORY+SYNC **7.5** / SOUND+READ
    **8** / FORMAT **8**, YES-with-fixes, **STAKES PASS**. Reports `critics/pilot_criticA.md`, `pilot_criticB.md`; drift sheet
    `build/sheets/drift_pilot.jpg`. Fixes dispatched: names (at most 3 per desk shot; only Gilbert Town and Charlotte printed in the cold
    open), the landing (the red army is wiped on "no longer existed", then the story goes back to the start of the fight), the December
    prisoners marched off the sheet to the north-east, ABOUT 130, torchlight keeps the box colours, white flags only on red boxes, cards
    on their words, tags in the film's paper style at phone size, 65 and its diary mark after the rise.
18. **Opening sound (owner, relayed from the kit test: "it lacks sound effect at the beginning"):** recorded effects for the first 20 s
    (a soft hit on 1780 and on THE CAROLINAS, wind through the cloud in the dive, a soft landing), from the locked kit or Epidemic Sound,
    never synthesized; the same wind for the chapter-2 dive and the rises. The 0.3 s of bare ridge at 19.7 s is closed in the cut.
19. **THE V9 LOCK (owner 2026-12-23, relayed: "The v9 should be a lock one now and make sure no future vidoe get it wrong"; STYLE_LOCK 2i):**
    this film is the first under it. The opening becomes: the kit's Orbit title from space with recorded effects, a DIVE from the globe
    through our clouds onto our map, then our painted map on the 3D desk as the home view. The recipe (`research/look_lock_v9/LOCK.md`,
    `tools/first_light/opening_v9/`, `tools/check_v9_lock.py`) comes from the test session; until it is on main nothing of the opening is
    invented here. Prepared in this container, outside the repo: the kit and Blender 4.4.1 (`/home/user/kits/`). The desk-first opening
    built so far stays in the folder as the fallback.
20. **THE HOME MAP LOOK (owner 2026-12-23, relayed: "Yes the film shoud take the new look"; STYLE_LOCK 2j):** the desk sheets (carolinas,
    east, kmwide) are rebuilt in the look of `research/style_tests/map_six_places/`: only the important places named (each on its word
    in the film), painted towns each different, one joined rut-road network from the sourced traces, fords, the whole NC/SC line as light
    dashes, a small painted ridge at Kings Mountain, a key plate; everything painted at one size in every view. The battle maps are not
    touched. Order: sheets -> one old/new proof sheet to the orchestrator -> ONE re-render of the desk scenes together with the V9
    opening. The desk renders on the old sheets were stopped, except the four scenes still missing (p1, p2, c1, c2), which are rendered
    once on the old sheets so that a first full cut exists for the critics to judge story, sync and sound while the sheets are rebuilt.
21. **Home-map sheets rebuilt (2j)**, `build/sheets/sheets_2j_proof.jpg` (old beside new; shown to the owner by the orchestrator, who
    said to go ahead): carolinas, kmwide and east. Settled before the re-render, as asked: (a) NAME SIZE measured on 1920 frames: closer
    desk shots 49-57 px, the key plate's lines about 26 px at the home view; both read at 640 px wide. (b) NINETY SIX is drawn as a
    village inside a stockade and WITHOUT the Star Fort: Cruger had the village stockaded by October 1780 (historical marker text; the
    marker page itself could not be opened, a search extract only), the Star Fort was begun in December 1780 (National Park Service).
    (c) The Cowpens has no printed road (no sourced trace); the riflemen's route is the film's own overlay. Roads follow the Mouzon 1775
    traces (about 10 km accuracy): nothing is bent to a marker; on kmwide the Gilbert Town road stops just short of the town where its
    trace ends. The east sheet prints five names, no roads and no borders. Every desk scene gets one adaptation pass (`DESK_2J_PASS.md`).
22. **The real 3D desk under EVERY desk scene (owner 2026-12-24, relayed, on a still of our new sheet on the kit's desk: "i really like
    the desk shot it look stining does have mutbla of those"; STYLE_LOCK 2i item 3):** plate mode. Rendered stills of the kit's desk with
    our sheets as the print (`tools/first_light/kingsmountain/render_plate.sh`), several different views (the whole sheet from above,
    half-way in, close and low over the map, the low corner view with pencils and notes), our moving pieces glued onto the print through
    its corners, the camera's travel done inside the stills with matched switches between plates. The desk kit gets the mode so that the
    16 scenes work without being rewritten; the drawn desk stays as the fallback. One moving 3D camera shot is planned (the opening's,
    from the V9 block); the return from the battle and the film's last shot are laid out so that each could be swapped for a moving 3D
    shot later without re-timing. Kit files, kit renders and clips stay outside the repo; still sheets are committed. A proof sheet of
    the desk views goes to the orchestrator before the one big re-render, which still waits for the V9 lock files.
23. **Adaptation pass done for all 16 desk scenes** (new sheets + the pilot critics' lessons): names land on their words in the new
    lettering; columns and threads follow the printed roads where one runs their way; boxes keep their colours at night. Two points of
    the scenes rest on general history rather than on FACT_NOTES and are accepted: Cornwallis's route from Guilford Courthouse to
    Virginia by way of Wilmington (c2; April-May 1781, standard accounts), and his retreat leaving the Camden road cross-country for
    Winnsboro (c1; no sourced trace: drawn as the film's own line, not as a road).
24. **Critic round 0 (critic B on the first full working cut, 23:03; old drawn desk, plain voice, mix A):** STORY+SYNC 8,
    SOUND+READABILITY 8, FORMAT 8.5, STAKES PASS, YES-with-fixes (`critics/full_r0_criticB.md`). All its MUST items go to the scene
    agents before the plate renders of those scenes. Its one wording point is taken: s-4 said "Most of their prisoners walked away";
    FACT_NOTES supports "many", not "most", so the line is re-voiced in place as "Many of their prisoners..." (same slot, 25.05 s for
    25.08 s; word times refreshed for that paragraph only). The voice A conversion had already read the old file, so its chunks over
    s-4 are converted again when the run ends, together with the check of the r-4 join.
25. **Moving 3D desk shots: three planned (the orchestrator's suggestion, pending the owner's word).** (1) the opening desk shot where
    the pin lands (V9 block); (2) the return from the battle, the rise out of the cloud onto the desk; (3) the film's last shot, a
    pull-back from the desk (evening light allowed). 2 and 3 are rendered at 1920x1080 after the opening's two renders, with the 2j
    sheet as the print, and stay swappable: if the film is otherwise finished first, it is delivered with the still-plate version of
    that moment and the report says so. The opening's two long renders (orbit title, desk shot) were started on 24 Dec before the
    V9 lock reached main, from the test branch's near-final recipe, at the orchestrator's request; the opening itself is built only
    once the lock files are on main.
26. **Three moving 3D desk shots confirmed (owner 2026-12-24, relayed by the orchestrator: "Ok go with three").** The opening pin
    shot, the return from the battle and the film's last shot. This replaces the "deliver with the still-plate version" clause of
    item 25: the finished film contains all three; if a render fails or would push delivery out by more than about a day, the facts
    go to the orchestrator instead of a delivery without it.
27. **Round-0 fixes, accepted points.** q1 now shows the Waxhaws on our Carolinas sheet while the slip reads 29 MAY 1780; the red and
    blue box there mark only "Tarleton's regiment" and Buford's men at the Waxhaws (the event is sourced; the boxes' exact places
    and facing are a scheme, not a tactical map). ABOUT 600 YARDS stays on "yards" (one frame after the word): its first two words
    fall under the dive's landing, and the dive is not shortened for it. q3's hold now carries Draper's judgement of the story
    (1881, p. 285, FACT_NOTES) as three slips on their words.
28. **Critic round 1 (working cut 2: 3D desk plates, voice A, round-0 fixes; opening and the two other moving 3D shots not yet in).**
    Critic A: LOOK 7.6, REALISM 7.9, YES-with-fixes (`critics/full_r1_criticA.md`). Critic B: STORY+SYNC 8.5, SOUND+READABILITY 8,
    FORMAT 8.5, STAKES PASS, YES-with-fixes (`critics/full_r1_criticB.md`). All MUSTs are taken: true cloud dives and rises with no
    white frames; no doubled pictures in dissolves; the desk print graded back to the 2j green with readable rivers; boxes that touch
    or pile up; Cornwallis's boxes at Guilford Courthouse; Ferguson stopped at the line; pins and names clear of each other and on
    their words; the date slip on every map shot; three words that voice A changed are converted again and checked.
29. **Desk map colour: HALF (warmth 0.5), the orchestrator's choice, shown to the owner.** Critic A found the print mustard and the
    rivers faded on the 3D desk (cause: the kit's orange lamp and film look, not our print). The fix is in the grade step, no new 3D
    renders: the lamp's light, fall-off and shadows stay, half of its warmth stays, rivers and sea read blue, the ground a warm green.
    One number (`WARMTH` in `desk/plate_tools/plate_colour.py`) drives the plates and the three moving desk shots; proof
    `build/sheets/plates_colour_proof3.jpg`. All desk scenes are rendered once more with it.
30. **Three words voice A had changed are fixed** ("rode" heard as "rolled", "army" as "arming", "out of" losing "of"). The plain
    voice was right; the conversion was not, and converting again gave the same result. Cure: one phoneme of each sentence re-spoken
    in the plain voice, that sentence converted alone, level-matched and spliced into its own time span (`tools/voice_splice_km.py`).
    Film length unchanged; word starts moved by at most 60 ms, in one sentence only. Two transcription models now hear all three
    right. No one in the build can listen: a human ear on voice A before publishing is still advised (also "shot from the saddle"
    at 7:07, which one of the two models hears as "shocked").
31. **No extra warm grade on the battle.** The V9 recipe grades the battle toward the lamp-lit desk; here the desk print is already
    brought back toward the map's own colours (item 29), and without a grade the unit boxes measure on the 2h values in the film
    (battle red 214,71,46 / blue 32,63,150; desk red 211,73,51 / blue 34,67,152; targets 212,71,47 and 30,63,148). A grade would
    move them off and need every battle scene rendered again with compensated colours. The critics judge the desk-to-battle hue
    step in round 2; if it still reads as a jump, the grade comes back with compensated box colours (#c24037, #0e3190).

32. **Critic round 2 (cut 4, 720p, stand-in opening):** A LOOK 8.3 / REALISM 8.5; B STORY+SYNC 8.7 / SOUND+READABILITY 8.5 / FORMAT 8.6, STAKES PASS. Both NO for that file only (stand-ins + short MUST lists), reports `critics/full_r2_criticA.md`, `full_r2_criticB.md`. Flags: both saw only the 13-star US and 1606 Union flags. Accepted and sent for fixing: touching boxes 639-738 s, three one-frame light steps (kit plate bug), overlaps at 762 s and 1282 s, music drop at 1372.8 s, the stone leaving before its sentence, swings starting on half-faded cards, the 1838 slip over 1780, r2->r3 as one move, night desk and Collins pages, the 32-mile counter. Round 3 (last) is on the full film with the three 3D shots. The critics cannot listen: a human ear is advised on "shot" 7:07, "Tarleton's" 7:46, "militia service" 15:21.

33. **Critic round 3 (last; cut 6 = whole film with the V9 opening, 3D rise, 3D pull-back):** A LOOK 8.6 / REALISM 8.7, publish YES; B STORY+SYNC 8.9 / SOUND+READABILITY 8.7 / FORMAT 8.9, STAKES PASS, publish YES once a person has listened to five words ("shot" 7:07, "Tarleton's" 7:46, "shots rang out" 8:29, "court" 11:20, "militia service" 15:21). Reports `critics/full_r3_criticA.md`, `full_r3_criticB.md`. Into the master: the date slip beside AGED 35 (Campbell died 22 Aug 1781), Shelby's banner timing, a 1.5 s fade at the end, true-peak margin. Left as is: red boxes crowding into the camp at ~6:57 (battle scene, look-locked), THE AMERICAN SOUTH leaving at 5.87 s (title times locked to the V9 reference), the column standing still 13:13-13:26, Catawba River lettering.
34. **RunPod (owner's request in this session, 24 Dec):** the three remaining 3D kit shots were finished on one rented pod (RTX 4000 Ada, 16 vCPU, $0.28/h, 37 min, $0.18; 5-7 s/frame against ~95 s here; frames match ours within 0.02 levels mean). Pod terminated, list verified empty, kit files left nowhere. Recipe (our scripts only): `research/runpod/` (Blender section).

35. **Master shipped without the "7 OCTOBER" card fix:** in the opening 3D desk shot the words 7 OCTOBER on the kit's card are half covered by the raised 1780 (critic A SHOULD, not a MUST). Fixing it means changing the card art (`tools/first_light/kingsmountain/tools/km_atlas_art.py`), re-rendering the shot's 195 frames and rebuilding the opening and the master; a second slip would show the date twice, which the lock forbids. Both critics said YES and the date is spoken, so it ships as is; the change is noted for the next film.

## Ferguson thumbnail option (2026-12-26, owner asked for the British officer instead of Shelby)
New files beside the Shelby ones, nothing overwritten: `youtube/thumb_A_ferguson.jpg`, `thumb_A_ferguson_framed.jpg`, `thumb_B_ferguson.jpg` (+ 2560x1440),
sheet `youtube/thumbs_sheet_ferguson.jpg`. Words: THEY KILLED HIM IN ONE HOUR / THEN HANGED 9 PRISONERS / WHAT HISTORY LEFT OUT · KINGS MOUNTAIN 1780.
True as worded: Ferguson was killed near the end of the battle of about 65 minutes (official report: "a little before" the surrender); the victors hanged
nine prisoners on 14 October. He was shot, not hanged. Not scored by critics. Build: `tools/make_thumb_km.py A_ferguson B_ferguson A_ferguson_framed sheet_ferguson`.
**Restored version (the owner asked for both, the real portrait and the remade one):** `youtube/thumb_A_ferguson_restored.jpg` and `thumb_B_ferguson_restored.jpg`
(+ 2560x1440), same words and layout. The portrait `youtube/ferguson_ai_restored.jpg` is AI-restored from the miniature with vidIQ (GPT Image 2.6) at the
owner's request, 26 Dec 2026; not a period image. **The owner picked the restored one as the main thumbnail (26 Dec 2026)**; the real miniature is the Test & Compare variant, and the disclosure lines in the description, metadata and publishing guide now say so. Not scored by critics.
