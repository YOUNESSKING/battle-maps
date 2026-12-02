# Longstreet #22 PILOT, ROUND 2: CRITIC B (story, sync, sound, readability incl. phone)

I judged `longstreet/build/pilot.mp4` (46.13 s, 1080p30, final mix) against STYLE_LOCK 1a/1b/1c, LOCK.md section 1 (r22 sound),
FACT_NOTES and the full `script.md`.

Method:
- 2 fps contact sheets and full-res stills.
- 640x360 phone stills.
- A per-frame sharpness gate (Laplacian variance at 10 fps).
- Word times from the pauses in `voice_owner.wav`, at 70-180 ms resolution.
- Band energy of the mix per 100 ms (sub-150 Hz "boom" band against voice-only stretches).
- The audio pass log `/tmp/claude-0/p3/audio2.log`.

Scratch files are in `/tmp/claude-0/criticB2/`.

Word anchors (voice pauses):
- "In August eighteen sixty-two" 0.00-1.87 · "Robert E. Lee split his army in two" 2.30-4.84 · "right in front of a bigger Union army" 5.34-7.45 ·
  "and sent half of it around the enemy" 7.77-9.62 · "to Manassas" 9.94-10.82
- "Then the other half," 11.55-12.51 · "twenty-five thousand men," 12.88-14.40 · "slipped in beside them and hid in the woods for more than a day"
  14.78-18.27 · "When they finally moved," 18.95-20.29 · "they smashed the Union army in a few hours," 20.59-23.18 · "and sent it running back
  toward Washington" 23.53-25.87
- "But on the twenty-ninth of August," 26.65-28.25 · "it looked like Lee had gambled and lost" 28.66-30.80
- "Stonewall Jackson's men were pinned" 31.54-33.15 · "behind an unfinished railroad," 33.24-35.63 · "and wave after wave of Union troops hit them
  all day" 36.06-39.60 · "The general who had just arrived beside Jackson was urged to attack" 40.22-44.13 · "He said no" 44.73-45.48

## Scores
- **(1) STORY + SYNC: 7/10** (round 1: 5)
- **(2) SOUND + READABILITY: 7/10** (round 1: 6)
- **Fit for the FULL render: YES, on two conditions.** B1 and B2 below must go into the full build first. Both are content fixes:
  - B1 is an audio-only fix on the existing pilot audio pass.
  - B2 is one number in the dive film JSON.

  The hook-d flash holds already in progress must also land. None of this needs a third pilot; a re-run of the gate checks on the full render's
  first 60 s is enough. If B1 cannot be fixed without a lock change, the answer becomes NO until the owner decides.

## Round-1 blockers and notes: status
| # | Round 1 | Now |
|---|---|---|
| D1 | No blue army on the opening wide | **FIXED in part.** Five blue boxes are on screen from frame 0, and SPLIT IN TWO plus the JR trace sit on the words. **But** the blue boxes are static `flag` pins: 2 of the 5 already stand at Manassas, east of Pope, at frame 0. The army is shown already wrapped around the enemy before the narrator says "split" or "sent half of it around". The split is still a cream line, not two groups pulling apart (see defect 3). The blue pins also have no XX marks, while the red ones do. |
| D2 | 1.3 s soft-focus blur at the rout | **FIXED.** The sharpness gate is clean from 0 to 46 s. The only dip is the intended dive white-out (6.6-7.2 s). The rout and the retreat trail (24-26 s) are crisp. |
| D3 | Cannon buried "unfinished railroad" | **FIXED as placed.** The gun fires at 30.83 and the impact lands at 31.34, inside the 30.80-31.54 pause. It has full punch (cannon-band peak, the loudest event of the pilot) and covers no word. The rumble tail just touches the "S" of "Stonewall" (31.50-31.60): negligible. **But a new unseen boom now sits on the same words (B1).** |
| D4 | Waves with no fighting | **FIXED.** Two waves march ~150 px, halt and fire: wave 1 at 35.64 in the pause, wave 2 at 38.68 in the micro-pause. Jackson answers (36.49 and 39.63, the latter in the pause). There are hit marks and recoil, and smoke drifts. It reads as fighting on a phone. |
| 5 | Volley 1 over "army" | **FIXED.** The first ripple starts at 20.37, in the 20.29-20.59 pause. Its tail runs under "they smashed" but the mix is not louder than the voice there; the words stay clear. The later volley starts at 23.27, in the 23.18-23.53 pause. |
| 6 | Plaque hit on "eighteen sixty" | **NOT FIXED (minor).** `plaque.t` 0.36 still puts the hit transient at 0.60. There is no pause between "August" and "eighteen" (the voice runs 0.0-1.87 without a gap), so the hit masks "eigh-" for ~0.3 s. The plaque itself shows "1862", so the meaning survives. Content fix: `plaque.t` ~0.12, so the hit lands on "Au-gust" (~0.35). Or leave it. |
| 7 | "?" shake on "He" | **FIXED.** Hit and shake at 45.51, after "no" ends (45.48). |
| 8 | Unseen low boom at 32.35 | **STILL THERE, MOVED: see B1.** |
| 9 | "told to attack" arrow read as attacking | **Removed.** This leaves 40.5-45.5 without a new visual (defect 4). |
| 10 | Grade highlighted from the landing | **Mitigated.** The grade is still a bright cream line from 8.0 s. "Unfinished Railroad" now arrives as a carved label on its words (34.8 s, held 3.3 s), so the spoken beat gets a visible change. Acceptable. |
| 11 | Flashback to 29 August not signalled | **Half fixed.** "29 August" rolls on "twenty-ninth" (~27.3, with ticks). The cut at 26.6 brings the routed red army straight back to the line with no time cue. Fix it in the words (script note 1). |
| 12 | Bigger army not seen while named | **WORSE: see B2.** |
| 13 | Wagon pins | **FIXED** (gone). |
| Script 1-5 | other half / urged / minutes / grief causation / repeated "plan was simple" / 25,000 twice / "in other words" m3 / flashback trim | **All FIXED** in script.md: "the other half", "urged to attack" (logged in FACT_NOTES line 99), "and then be shot by his own men", the flashback is one sentence with no causal link, "plan was simple" appears once (m1-1), the m1 25,000 card is hidden in m1a.js, and m3-1 has a real stake. The slam now lands at ~0:53 because the hook is 46 s to "He said no". Within 1a. |

## Blockers for the full build
**B1. 33.60-34.15 s: an unseen cannon-class boom sits on "behind an UNFINISHED railroad".**
- What I measured: two low transients at 33.60 and ~33.95. The sub-150 Hz band peaks at 16.6 / 18.1, against 18-19.6 for the real cannon at 30.9-31.4. That is 7 dB above the voice-only low band, and +3 dB in 150-2000 Hz.
- What is on screen: nothing fires. Wave 1 is only fading in (33.4-34.0, see the 10 fps strip) and the gun left the screen at the cut at 31.49.
- Why it matters: it breaks 1c ("artillery only where visible"), and it lands on the same geographic hinge round-1 D3 was about. It is round-1 item 8 again, moved by the re-timing.
- Likely source: the boom ends at ~34.45, exactly where hook-c's audio segment ends. The audio log gives hook-c's segment as "26.61-34.49", running 3 s past the cut, and hook-d has no cannon stem. So it is in hook-c's tail: either the "boom cand2_hit" sample's rolling tail, or the `cand5_distant-warfare` bed. That bed is read from 70 s and has two booms 0.4 s apart at 70.7 and 71.1 s, which matches the 33.6 / 34.0 spacing.
- *Fix (audio-only, `assemble_full.py --audio-only`):*
  - Fade hook-c's segment audio out by ~32.0 (the cannon tail is done by then; low band <12 from 31.5).
  - Or start the ambience bed at an offset clear of the 70.7 / 71.1 booms; 72-78 s of the sample is clean.
  - Then re-measure: no sub-150 Hz event >12 in 31.6-35.5 except the volleys.
  - If the bed offset is part of the r22 lock, that part goes to the backlog (owner), and fading hook-c's tail is the content fix.
  - Also check the same bed offset in the other scenes: 30.54 / 30.94 sit under the cannon (harmless), and a boom ~0.7 s after hook-d's bed start (35.9 low band 16.2) lands on the volley (harmless).

**B2. 5.40-5.76 s: the bigger Union army disappears exactly as it is named.** The red XX pins fade out (`t1` 5.7567 in
`dive/films/longstreet.json`) during "right in front of a **bigger Union army**" (5.34-7.45). On the phone, the US flag is left alone with the blue boxes.
- *Fix:* set the 4 red pins' `t1` to ~6.45 (the cloud wall covers the frame from ~6.5). Keep `flagsOffBeforeSwap`. Optionally a 1.06x pulse on the red pins at 5.4, which was round-1 note 12.

## Other defects (time, content fix)
3. **0.0-5.5 s, "split in two" is not action.** All 5 blue pins are static from frame 0, and two already sit at Manassas.
   - *Fix:* give the two eastern blue pins (`[1305,1012]`, `[1425,948]`) `t0` ≈ 5.0-5.3, so they appear as the JR trace reaches the junction. Then the wrap-around happens on the words. If `flag` pins take no `t0`, use the side-coloured `box` kind with `ech: "XX"` (which also matches the red XX pins).
   - Leave 3 in the west at frame 0, so frame 0 still has units.
4. **40.5-45.5 s, 5 s with nothing new** (camera pan only) over "beside Jackson was urged to attack". This breaks the 2-4 s rule and leaves "urged to attack" unillustrated.
   - *Fix:* on `T_URGED` (~42.9), a short blue arrow stub grows from the hidden wing toward the red line. It must stop well short of the red boxes (the head ends ~40 % of the way). It retracts/fades on "no" (44.8), before the shake.
   - Alternative: a soft focus light on the dimmed wing at 42.9.
5. **26.6 s cut:** the routed Union army is back on the line with no visual time cue. Fixed by script note 1 (words). A 0.3 s desaturate dip on the cut is optional.
6. **13.10-13.35 s:** the 25,000 count-up slam hit lands on "twenty-five" (sub-band +7 over the voice). The number is on screen, so this is minor.
   - *Fix:* move the slam to the landing in the 14.40-14.78 pause ("...men, | slipped"). The ticks are fine.
7. **24.6-26.0 s:** the narrator says "toward **Washington**", but the red retreat trail runs to a "Centreville" label, and Washington is not on screen.
   - *Fix:* end the trail in an arrowhead off the east edge with a small carved "to Washington" tag on the word (23.9). Or accept it as schematic.
8. **14.8-18.3 s:** "hid in the woods". The other half arrives across open ground south-west of the grade and dims there, not in a wood.
   - *Fix (cheap):* end their march on the wood blocks just west of the grade's south end, or drop a light wood-shadow under them on "woods". Critic A may own this.
9. **20.37 s, first volley punch:** +2.6 dB against r22's +4.7, because the coordinator's flash-sync wrapper opens every volley with ONE shot and starts the ripple 2 frames later. It still reads as gunfire in the gap, but it is softer than r22's first ripple on the hook's payoff word ("smashed").
   - *Fix (content):* for this one volley, fire 3 `musketShot`s on the same first frame at the three front muzzles, then let the ripple follow. That restores the r22 attack transient without moving the level lock.

## Sync check (cards, labels, banners, stamps): all on or after their words
- Plaque: "1862" at ~0.6; "August" from ~8.8. The month word was spoken at 0.3-0.6, so it is shown after the word: OK.
- SPLIT IN TWO: 3.39-5.36, on "split his army in two" (2.77-4.84).
- MANASSAS label: ~10.3, on its word (9.94).
- 25,000 count-up: 12.9-14.0, on "twenty-five thousand men". The "HID IN THE WOODS" subline at ~16.4 is on its words. The card leaves at ~18.6, before "When they finally moved". THE ARMIES steps out for the card (13-19) and back in: OK.
- Hidden boxes full colour + surge: 18.95-19.5, on "When they finally moved". Volley + smoke on "smashed".
- Rout + red retreat trail: 24.5-26.0, on "running back toward Washington".
- "29 August": ~27.3, on "twenty-ninth" (27.0-27.9).
- Gun: in the pause after "lost". Jackson banner: 31.5, on "Stonewall Jackson" (31.54). Waves: on "pinned" and "wave after wave". "Unfinished Railroad" label: 34.8, on its words.
- "?" banner + dimmed wing: 40.5, on "The general who had just arrived" (40.22). Shake: after "no".
- No name before the slam, one big card at a time, a clean first frame (the dive fade-in).

## Pacing
- New every 2-4 s holds for 3.3-27.3 and 31.0-40.5.
- Gaps:
  - 0-3.3: locked dive drift, same as r22.
  - 27.3-30.8: 3.5 s, on the edge. A push-in is the only motion, and the gun pays it off.
  - **40.5-45.5: 5 s (defect 4).**

## Sound (measured)
- -14.1 LUFS and TP -1.9, as stated.
- The cannon in its gap is the punchiest moment, and nothing covers a word there.
- The volleys sit in pauses or micro-pauses (20.37, 23.27, 35.64, 38.68, 39.63) or under the voice at the locked later-volley level (36.49). I can hear no masking from them.
- Remaining word maskings:
  - B1, real and the worst.
  - Note 6 (the plaque hit on "eighteen").
  - Defect 6 (the card slam on "twenty-five").
  - 5.07-5.35: the dive whoosh onset runs into "right" (locked dive, harmless).

## Phone view (640x360)
- Readable:
  - The plaque ("1862 / 29 August").
  - 25,000 + MEN.
  - The "Unfinished Railroad" carved label (just).
  - The "?" banner silhouette and the Jackson portrait.
  - Blue against red, including the dimmed wing (it reads as pale blue).
- Not readable:
  - The "HID IN THE WOODS" subline (~5 px caps; the voice carries it).
  - The banner name plates.
  - The THE ARMIES text (locked HUD, backlog).
- **0-5.4 s: blue and red now both read (D1 fixed); from 5.4 the red army vanishes (B2).**

## Full script pass (cold readability, facts, repetition)
1. **hook-3 (flashback signal):** "But on the twenty-ninth of August, it looked like Lee had gambled and lost." This comes right after the hook has told the 30 August smash, so a cold listener cannot place the 29th.
   - *Fix:* "But the day before, on the twenty-ninth of August, it looked like Lee had gambled and lost." It needs a re-voice and the hook-c/d times shift ~0.6 s; re-grep the `at()` phrases.
2. **Unsourced lines** (not in FACT_NOTES; add a source or cut):
   - m2-5 "and the South's greatest victory there".
   - m3-2b "in these woods nobody can see more than a few yards". The thickets are sourced ([S] line 61), the yards figure is not. Safer: "nobody can see far".
3. **m3-2b decision beat:**
   - It works as a pause and is fair to the viewer. But option B ("look for another way around") is given away by the move title card "MOVE 3 · THE HIDDEN ROAD" shown ~40 s earlier and by the hook snap cut "THE HIDDEN ROAD". Make A sound tempting: "Hancock's men are tired and out of order. Do you keep pushing straight up the road while they're shaken, or ...".
   - "Tell us in the comments" appears here and again in end-2. That is fine, but drop "what you would have done" or the end one if you want it leaner.
4. **Missed pay-off:** m3-3's "an unfinished railroad bed" is the second unfinished railroad of the film (the first is the hook/move-1 hinge). Say it.
   - *Fix:* "...something hidden by the trees: another unfinished railroad, just like at Manassas, running just south of the road...". It is one clause and a free set-up/pay-off (1d).
5. **Repetition:**
   - Move 2 uses "hold" 4 times: "plan was to hold on", "only had to hold", "held on until dark", "held on in Chattanooga". Change m2-2 to "The Union plan was to stand firm" or the final line to "the Union army stayed in Chattanooga".
   - m3-1 "In May eighteen sixty-four, ... on the fourth of May" is redundant: "On the fourth of May, eighteen sixty-four, Ulysses Grant ...".
   - m3-1 has two sentences in a row that start with "And".
6. **Bridge logic:** "Longstreet had learned something else that summer. The strongest place to be was on defense." At Manassas he attacked, so for a cold viewer "learned that summer" has no visible source, and it is an unsourced attribution.
   - *Fix:* "But Longstreet was just as dangerous on defense."
7. **Stale tag:** the m1-2 tag still says "card 25,000 on 'twenty-five thousand'", but the text no longer says it and m1a.js hides the card. Update the tag so the next agent doesn't re-add it.
8. Everything else checks against FACT_NOTES:
   - Hook: ~25,000, more than a day, a few hours, urged [S], three children in about a week, seven months.
   - Background: 41, near the bottom, Chapultepec, the wedding.
   - Move 1: noon, Thoroughfare Gap, ~3 PM, the Deep Cut, 4 PM, the NPS quote attributed, almost two miles, ~14,500 / ~7,400, two weeks.
   - Bridge: about fourteen assaults, more than 7,000, ~half of 12,500.
   - Move 2: nearly 1,000 miles, a dozen or so railroads, 11 PM, eight brigades / ~10,000, the verbatim order, a quarter mile, 11:10, a third, 16,170 / 18,454.
   - Move 3: more than 30 miles, ~5 AM / ~6 AM, the Texans, ~10 AM, Sorrel, ~11, ~1 mile, the wet blanket "as Longstreet told it", about four miles / one year, ~17,600 / ~11,000, October, the left hand.
   - Ending: 1904, eighty-two.
   - No hero name before the slam, and every paragraph is tagged.

## Backlog (owner: lock items, not changed here)
- Whether the r22 audio tool's `cand5_distant-warfare` read offset (70 s, where it carries two cannon-class booms at 70.7 and 71.1) is part of the sound lock. If it is, every Style W borrow film will drop two unseen booms ~0.7 s after each battle bed starts. Proposal: a clean offset (72 s), plus a gate that flags any sub-150 Hz event with no visible flash within ±0.3 s.
- The dive's plaque hit can never fall in a pause when the first line runs 0-1.87 s with no gap; accept it or make the first-line slam quieter (lock).
- Carried from round 1: THE ARMIES text is unreadable on a phone; the map's top edge is visible at 0-2.5 s; the plaque grows at the 8.0-8.5 seam (all as r22).
