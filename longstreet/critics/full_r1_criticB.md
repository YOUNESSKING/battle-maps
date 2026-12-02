# Longstreet #22 FULL FILM, ROUND 1: CRITIC B (story, sync, sound, readability incl. phone)

I judged `longstreet/build/longstreet.mp4` (651.86 s, 1080p30, AAC stereo) against these sources:
- STYLE_LOCK 1a / 1c / 1d
- `research/START_BATTLE_22_LONGSTREET.md`
- the r22 sound in LOCK.md section 1
- `script.md`, FACT_NOTES and `build/chapters.txt`
- my two pilot reports

**Method:**
- **Contact sheets:** 1 fps for the whole film, plus 10 fps strips at every sync point.
- **Phone view:** stills at 640x360.
- **Word times:** `timing.json` has paragraph times only (no word times). I rebuilt the phrase times from the pauses in `voice_owner.wav`, at a 0.12 s silence gate. 244 phrases were snapped to the punctuation, and they match the pilot anchors to within 0.1 s.
- **Loudness:** ebur128 on the stereo mix.
- **Masking:** band energy per 100 ms, mix against voice, in the 300-3000 Hz and 3-9 kHz bands.
- **Gun onsets:** 20-120 Hz onsets.
- **Audio identity:** the mix in the mp4 is sample-identical to `build/film_audio.wav` (04:09), with correlation 1.000 and lag 0.

Scratch files are in `/tmp/claude-0/criticB_full/`.

## Scores
- **(1) STORY + SYNC: 6.5 / 10**
- **(2) SOUND + READABILITY: 7 / 10**
- **Ship: NO.** Fixes 1-4 are visible defects a viewer will notice: black frames, a desynced cannon, a blank archive frame, and an unreadable key quote. Fixes 5-8 are retention dead zones in moves 2-3. All are content fixes.

## What is good (keep)
- **Loudness:**
  - -14.1 LUFS integrated, TP -1.7 dBFS, LRA 2.8 LU.
  - Every scene's median momentary loudness is between -14.1 and -15.3 LUFS. The archives are not dips and there are no jumps.
  - The longest voice gap is 1.6 s, at scene and archive joins, and music or ambience fills it. There is no dead silence.
- **Volleys over words:** almost every volley and impact sits in a pause or micro-pause. Only three transients poke out over a word, all by less than 0.2 s (see fix 12).
- **Sync checked by eye and by sound:** the m3c burst (543.8 flash / 543.9 sound), the m3d friendly-fire volley (566.2 / 566.2), and the hook cannon (fire in the pause after "August", impact 31.05 in the pause after "lost").
- **Pilot 2 status:**
  - **B1 FIXED:** no unseen boom on "unfinished railroad" (31.6-35.5 holds only the gun impact and the volley onset at 35.7).
  - **B2 FIXED:** the red pins hold until the clouds at ~6.3 s.
  - **Defect 4 mostly fixed:** there is now a small blue stub on "urged to attack".
  - **Unsourced lines FIXED:** both are now logged in FACT_NOTES, lines 103-104.
- **Hook (1a) checks:**
  - The stakes end on MANASSAS.
  - Units are on screen at frame 0, and the plaque "1862" is up at 0.4 s.
  - SPLIT IN TWO arrives at 3.4 s, on its words.
  - The dive starts at ~5.5 s and lands at 8 s.
  - The 25,000 card comes on its words.
  - The payoff "smashed ... running back toward Washington" is at 20.6-25.9 s, a touch after the 10-15 s target but strong and shown as action.
  - The "?" banner is used without a name.
  - The name slam is at 53-55 s, with three snap cuts on their words (THE WAIT 56, THE GAP 59, THE WILDERNESS 62).
- **Banned phrases:** none ("warned Lee", "blamed", "Old War Horse", and no second "Unfortunately").
- **Chapters:**
  - They match the cuts: 1:35 = m1a 95.6, 3:34 = br 214.6, 4:32 = m2a 273.0, 7:01 = m3a 421.4, 10:15 = end 615.0.
  - Move 1 starts at 1:35, within 1:30-2:00.
- **Every move ends on a ledger, then the method card on the spoken words:**
  - M1: ledger 197-203, method 1 at 210.
  - M2: ledger 388-395, method 2 at 405.
  - M3: ledger 592-598, method 3 at 602.
  - The ending repeats 1-2-3 on its words (626-629), and the end cards 1/2/3 land on "One" / "Two" / "three".
- **Cards and labels within ~0.5 s of their words:** Pope, Jackson, Thoroughfare Gap, NOT YET, Porter, Deep Cut, LARGEST SIMULTANEOUS MASS ASSAULT, Marye's Heights, ~14 ASSAULTS, 7,000+ FELL, Knoxville, the Carolinas, NEARLY 1,000 MILES, Ringgold, Rosecrans, Thomas, Chattanooga, 8 BRIGADES · ~10,000 MEN, the Reynolds quote, Brotherton, Hood, Snodgrass, Grant, Rapidan, Hancock, Orange Plank Road, Widow Tapp's field, TEXANS, Unfinished Railroad, Sorrel, Brock Road, Jackson · May 1863, brush fires.

## Fixes, highest impact first (CONTENT ONLY; no change to the sound kit, levels or mix values)

**1. 192.3-193.3 s (m1c) and ~305.0-305.8 s (m2a): every unit, banner and portrait snaps to solid BLACK, then fades back.**
- What it looks like:
  - The switch is instant at 192.3 ("That night") and ~305 ("around eleven that night").
  - At 30 fps, every unit box and the Longstreet banner turn into black silhouettes. They re-colour over ~1 s.
  - On a phone it reads as a render glitch.
- Cause: `LIGHT("night", ...)` calls `NIGHT_DIM`, which tweens the CSS `filter` of `#pins` / `#overlay` from none to `brightness(.72) saturate(..)`. With no explicit start value, GSAP starts the tween from brightness(0).
- Scene lines: `m1c.js:52` (`LIGHT("night", T_NIGHT, 2.0, 0.7)`) and `m2a.js:100` (`LIGHT("night", T_11 - 0.1, 1.6, 0.85)`). `hook-b.js:77` does the same at t=0 with 0.01 s, so it is invisible there.
- *Fix (scene):* before each night `LIGHT`, add `gsap.set(["#pins","#overlay"].map((i) => document.getElementById(i)), { filter: "brightness(1) saturate(1)" });` at t=0, so the tween has a real start value. Then re-render m1c and m2a.
- Check: no frame in 192-194 / 304-307 with unit boxes darker than the night tint.

**2. 156-166 s (m1b): the cannon sounds do not match the guns on screen.**
- What I measured:
  - Flashes on screen: ~158.0 (small) and 159.3 / 162.0 (big).
  - Booms in the mix: 160.5, 161.9 and 164.6.
- So:
  - The first visible shot is silent.
  - The boom at 160.5 comes 1.2 s after its flash.
  - The boom at **164.6 has no gun on screen. It lands on "Pope had pulled troops away from his LEFT"** (+13 dB in the voice band at 164.6).
- This breaks 1c ("artillery shots only where visible") and the SFX(kind, t) rule. It is not the known one-frame flash offset.
- Probable cause: the audio pass (04:09) and the m1b render (03:19) disagree on the SHOT times. The log says fire 160.48 / 161.84 / 164.54, while the picture fires at TS1-TS3 ≈ 158.6 / 159.6 / 161.8.
- *Fix:*
  - Check `SHOT(...)` in `m1b.js:57-62` against the render (`kit/build_scene.py m1b`). Both picture and sound must come from the same `at()` values: "The batteries tore" 157.9, "into their flank" ~159.6, "shot to pieces" ~160.7 (measured).
  - Then rebuild only the audio (`assemble_full.py --audio-only`) with the current scene cues.
- Also: film_audio.wav is OLDER than the m2c / m3a / m3b / m3b2 / m3c / m3d / end renders (04:48-05:04). I spot-checked m3c (543.9) and m3d (566.2) and both are in sync. Still, re-run the audio-only pass after any scene re-render, so the queued m1a / br / m1c re-renders also get fresh cues.

**3. 607-611.5 s (m3d archive insert "Longstreet survived ... left hand"): the postwar portrait slides off the bottom.** By 609.5-611.5 only a blank paper frame is left in the projector, for ~2 s. That is a dead white frame on the emotional landing.
- *Fix (archive_inserts.json):* set the m3-6 insert's pan/zoom so the head stays in the upper third. Use a static push-in (zoom 1.0 to 1.08 centred on the face) instead of the vertical drift, or crop the image to the head-and-shoulders first.

**4. 555.0-557.2 s (m3c): the quote card "ROLLED ME UP LIKE A WET BLANKET" is up for only ~2 s** before the cut. On a phone you cannot finish it. It is the line of the move.
- *Fix:*
  - In `m3c.js:118`, start the card at `at(P4, "Hancock said")` (~553.7, measured), which is still on its words.
  - Hold it into m3d's first ~1.2 s, or add 1.0 s of tail to m3c before the cut.
  - Target: at least 3.5 s on screen.

**5. 516-535.5 s (m3c): 19 s with almost nothing new** (one carved label at 523) over the turn of move 3. The promised "B lights blue" reveal on "Instead of attacking head-on again" (529.4) is not visible.
- *Fix (m3c.js):*
  - At T_INST (529.4): bring back the B card "FIND ANOTHER WAY AROUND" lit blue for ~2 s. This pays off m3b2's question.
  - At "past the end of the Union line" (527.0): show the focus light on the open red flank now, not later.
  - At "several brigades along that railroad cut" (536.6): the four dimmed boxes start sliding east along the grade, so the move is seen before "out of sight" (539.2).
  - At "reported something hidden" (519.7): the ink trace grows along the grade before its label.

**6. 245-253.6 s (Gettysburg archive): a static newspaper "LEE CHOOSES TO ATTACK" holds 9 s.** It covers "On the third day, about half of the twelve and a half thousand men in Pickett's Charge did not come back", the strongest number in the bridge, and no Pickett image or number is shown.
- *Fix (archive.json):*
  - Cut the headline at ~247.4, after "Lee chose to attack".
  - On "Pickett's Charge" (~250.5), show the brief's Pickett painting (a crop with no battle flag) or the field photo.
  - Add a small number card "~12,500 · HALF DID NOT COME BACK" on "did not come back" (~252.3).

**7. 440-457 s (m3a): 17 s with no change** over the move-3 stakes ("In other words, if Grant got through those woods, Lee would face an army almost twice his size in open country" / "Longstreet's old friend was the enemy").
- *Fix (m3a.js):*
  - On "almost twice his size" (~449): a card "~2 : 1" or "118,000 vs 66,000", as FACT_NOTES allow.
  - On "in open country" (~450.5): a red arrow from the Wilderness south-east out of the woods.
  - On "old friend was the enemy" (~454): pulse the Grant banner and draw a gold hairline from Grant to Longstreet's banner (the wedding pay-off).

**8. 255-266 s (sub) and 498-508 s (m3b2): long static stretches.**
- sub: ~11 s with no motion after the train sets off. The train symbol barely moves.
- m3b2: 10 s of a darkened map with only the title "WHAT WOULD YOU DO?" before option A.
- *Fix:*
  - sub: let the train run the first leg (Richmond toward the Carolinas) across "heading for the other end of the Confederacy" through "the morning after you arrive". The m2a map then continues it.
  - m3b2:
    - "stopped Hancock" (500): a pulse on Hancock's banner.
    - "still holds the road" (502): the road glows red.
    - "nobody can see more than a few yards" (504): the woods vignette tightens.

**9. 73.3-77.5 s (archive 1): the headline "LEE SPLITS HIS ARMY IN TWO" plays over "He was forty-one, a big, quiet man...".** The headline repeats the hook and does not match the words, so the first 4 s after the slam are off-topic. In addition, two archive labels land before their words:
- "STORMING OF CHAPULTEPEC · 1847": label at 83.75, word at 85.3, so 1.5 s early.
- "ULYSSES S. GRANT": label at 89.75, word at 91.1, so 1.4 s early.

This breaks 1c.
- *Fix (archive.json):*
  - Cut the headline card to ≤ 2.0 s, or retitle it to the subject: "AUGUST 1862 / THE GENERAL WHO SAID NO".
  - Move the Chapultepec cut to ≥ 85.3.
  - Move the Grant cut to ≥ 91.1.

**10. 646-652 s (end): only ~6 s of clean map for the end screen** (the brief says ~20 s), and the SUBSCRIBE button sits bottom-right inside the end-screen area at 648-652.
- *Fix (end.js):*
  - Hold a clean map tail of 15-20 s after "next one" (music only).
  - Move the subscribe click to "Subscribe" at 648.2, then clear it within 2 s.

**11. Script notes from pilot 2 that were not applied** (all cheap; all except the first need no new visuals):
- **Flashback signal:** "But on the twenty-ninth of August" (26.6) comes right after the 30-August smash. Use "But the day before, on the twenty-ninth...".
- **Bridge logic:** "Longstreet had learned something else that summer. The strongest place to be was on defense." It has no visible source, and he attacked at Manassas. Use "But Longstreet was just as dangerous on defense."
- **m3-1:** "In May eighteen sixty-four ... on the fourth of May" is redundant. Use "On the fourth of May, eighteen sixty-four, Ulysses Grant...".
- **Missed pay-off (1d):** m3-3 "an unfinished railroad bed". Say "another unfinished railroad, just like at Manassas". It is one clause and a free set-up/pay-off.
- **"hold" ×4 in move 2:** "The Union plan was to hold on" becomes "to stand firm".
- **Stale m1-2 tag:** "card 25,000 on 'twenty-five thousand'" is still in script.md, and the line no longer says it.

These need a re-voice of the changed paragraphs, then a re-grep of every `at()` phrase in hook-c, br, m2b, m3a and m3c. If a re-voice is off the table for this round, take the bridge line and the railroad pay-off at least; they cost the most clarity.

**12. Three volley onsets fall on a word** (all short, the locked level is fine, so move the cue only):
- 319.65 on "In OTHER words" (m2b).
- 469.35 on "the ORANGE Plank Road" (m3b).
- 544.1 on "left FLANK" (m3c).

*Fix:* shift each volley's `t0` into the next pause: m2b → 320.3 (after "left."), m3b → 470.9 (after "Road."), m3c → 544.45 (after "flank.").

**13. Readability on a phone (640x360):**
- **These read:** the plaque, the Reynolds quote card, the method card, the 8 BRIGADES card, NEARLY 1,000 MILES, and the end-2 title.
- **These do not read:**
  - The casualty ledgers (Second Manassas / Chickamauga / Wilderness). The numbers are ~7 px tall.
  - The "THROAT AND SHOULDER" tag at 570, ~6 px. It is the emotional peak of move 3, and the script asked for a WOUNDED stamp.
  - The end-2 card years.
  - The banner name plates (locked, backlog).
- *Fix:*
  - Raise the ledger number lines to the method-card size (≥ 30 px at 1080p) and hold each ledger ≥ 4 s after its last number (now ~1.5-2 s).
  - Replace the small tag with the script's WOUNDED stamp (cream on dark, like THREE in the hook) on "through Longstreet's throat" (567.9), with the small tag as the subline.

**14. 396-400 s (m2c): the BLOODIEST BATTLE IN THE WEST caption plays under the archive insert.** It is seen only fading out at 400.
- *Fix:*
  - Start the archive insert at "and the South's greatest victory" (399.0), not on "bloodiest".
  - Or put the caption on the insert itself.

**15. Small items:**
- **0.0-5.5 s:** two blue pins already sit at Manassas, east of Pope, at frame 0. "Sent half of it around" is not shown as action (pilot-2 note 3).
  - *Fix:* `t0` ≈ 7.8 ("and sent half") for the two eastern pins in `dive/films/longstreet.json`.
- **0.0-0.5 s:** a grey strip along the top edge (the map plane edge) shows in the first frames of the dive. Check it against the r22 dive. If r22 has no strip, tilt or raise the start camera a few px.
- **612-614.6 s:** "and he was with Lee at the very end, at Appomattox" plays over the Wilderness map with Longstreet and Hancock. Put the plaque APRIL 1865 on "Appomattox" (612.8), or keep the archive insert running to the end of the paragraph.

## Target: what lifts each score to 8.5+
- **STORY + SYNC ≥ 8.5:**
  - Fixes 1, 2, 3 and 4 (no glitch, no unseen or late gun, no blank frame, a readable key quote).
  - Fixes 5-8, so that no stretch in moves 1-3 goes more than ~4 s without a new spoken-word visual (now 9-19 s in five places).
  - Fix 9 (labels on their words).
  - At least the bridge line and the railroad pay-off from fix 11.
- **SOUND + READABILITY ≥ 8.5:**
  - The audio-only rebuild after the re-renders, with the m1b cues matched (fix 2).
  - The three volley nudges (fix 12).
  - Ledgers and the WOUNDED stamp legible at 640x360 and held ≥ 4 s (fix 13).
  - The quote card held ≥ 3.5 s (fix 4).
  - A 15-20 s clean end-screen tail (fix 10).
  - Loudness can stay as it is.

## Verdict: NO (not yet). Fixes 1-4 are must-haves. Fixes 5-10 are needed to hold minutes watched through move 3.
