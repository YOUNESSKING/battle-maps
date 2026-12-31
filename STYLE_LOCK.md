# STYLE LOCK: the channel's fixed look, sound and music (owner-approved on Goose Green, 2026-09-29)

> **MAIN STYLE (owner 2026-11-11):** 2d + 2e + 2f together are the channel's main style for every new video. Reference: `reference/style-reference-living-map.mp4`. Precedence: 2f > 2e > 2d > older sections.

**Owner: "I love this video. Lock it in. Don't reinvent the wheel every time."**
Every new video uses EXACTLY what is below. Don't search for new music or sounds, don't restyle, and don't re-test
anything on this page. Only NEW ideas go through "test before applying" (snapshots / 1-min clip, then owner approval).
Everything here is already the default in `goosegreen/` (copy it; see HANDOVER 0b step 1), so doing nothing = locked style.

## 0. The reference clip (hear and see it before any new video)
`reference/style-reference-30s.mp4` (owner-approved 2026-09-30): Goose Green move 3, mixed with the locked sounds and levels:
artillery impacts, an Argentine jet + turboprop shot down by AA, helicopters, then the **Harrier bombing run with the camera
shake**. Every new video must sound and look like this. Before the final assemble, build a test clip of the new video's
busiest 30 s (`make_clip.py SCENE --from P --to P`) and compare it with this reference: same boom-on-impact, same aircraft
sounds, same shake (music is now quieter: 0.08, section 5). If it differs, fix the new video, never the reference.
Rebuild recipe: `python3 tools/make_clip.py move3 --from move3-1 --to move3-5`, then cut 8.5-29.5 s + 87.5-96.5 s.

## 0b. THE COMPLETE REFERENCE VIDEO (LOCKED, owner 2026-10-10: "perfect, make sure this style is locked"): Rokossovsky #8
The finished Rokossovsky video is the channel's locked look + sound, end to end. Every new video copies it.
- **Watch first:** `reference/style-reference-rokossovsky-v8.mp4` (~1:37: wide option-1 overview with the invasion arrows and a bomb run,
  a tank ambush close-up, the night counter-barrage at Kursk, the bombing of the Bobruisk pocket, projector-frame archive film) and
  `reference/hook-reference-rokossovsky-v2.mp4` (the locked hook, section 1a). Final master: https://gofile.io/d/nWvp2ksX (15:29).
- **Skeleton to copy for every new video: `rokossovsky/`** (lib/, tools/, vendor/, assets/fonts, assets/grain.png, assets/media/sfx/,
  music, flags, emblem). It has every fix: hook lock, sound sync (`sfx_cues.py` reads the current timing), voice-A mix
  (`voice_owner.wav`), `make_clip.py` with voice A, archive builder, thumbnail compositor, publishing guide.
- **What is locked in it (all from sections 1a-5; do exactly this):**
  - Maps: HD dark relief (`bake.py` then `bake_hd.py` -> use `<map>_hd_ref`), 1941-44 names, big towns only, living map, both period
    flags on every map shot, emblem only on German land and never fading, legend top-centre.
  - Option 1 territory (multiply `_mx` control overlays, one per date, 1 s cross-fade) on wide shots; option 2 glowing two-colour fronts
    (`K.front`, **width 15, glow 0.47**, never thinner) on close-up battles; one wide shot -> push-in -> close-up -> zoom-out per move.
  - Units: silhouette counters with flag chips + size marks; commander badges with the REAL licensed photo (initials only if none);
    Stalin-type figures as text cards, never a likeness.
  - Action: `K.gun` -> arc -> `K.impact` (boom on impact, default shake); `K.bombRun` with glowing `c47g` planes (few, spaced, they
    leave); night beats with `K.night`; stamps (hit + shake), counters (ticks), fire sacks, rings.
  - Every move ends: casualty card (the OLD clean `K.casualties` card from `lib/fx.js`, real numbers only; owner 2026-10-29: NOT the Meade/Sherman-style ranges card) or a RESULT card when no reliable figure exists, then the
    method card that adds one line per move.
  - Archive: Netflix look (headline card, 3D-depth photos, projector-frame film, headline date cards), licensed only: US government film
    (Signal Corps, Capra "Why We Fight"), NARA CC0, Commons CC BY / CC BY-SA / PD stills with credits. Never untagged uploads.
    **ARCHIVE LENGTH (owner 2026-10-29, Sherman #13 review): moderate and quick.** The archive LOOK is untouchable (never restyle it);
    only the amount is set: the background block after the hook as now, plus at most 3 short blocks of ~10 s (one where each move
    ends), cuts every 2.5-3 s, about 30 s of archive in total besides the background block. Long archive stretches lose viewers.
    **GROUND ABOUT TO BE LOST (owner 2026-10-29, test E2 approved):** before a front moves, the ground that will change hands first
    turns PALER (its territory layer fades to 40 % over ~1.3 s on the narration cue), then cross-fades to the winner's colour over ~1 s
    as the front moves. Never stronger/more saturated colour to show a loss. Layers: `sherman/tools/make_loss_layers.py`; scene
    pattern: `sherman/scenes-src/test-E2-lose.js` (`lay` / `loss` helpers).
    **TERRITORY TONED DOWN (owner 2026-10-29, test E1 approved):** with the lifted maps, every multiply territory layer gets
    `filter: saturate(0.8)` (in `sherman/lib/battle.css`; copy it into new skeletons) so red and blue look as strong as before, not
    stronger. Never raise territory saturation.
    **OWNER-APPROVED AFTER THE VIDEO TEST (2026-10-29, Sherman #13; reference scenes in `sherman/scenes-src/test-*.js`, images `sherman/build/approve/`):**
    - A1 bigger units: counters ~54 px and names ~19 px on screen (constant at any camera scale), corps counters on close-ups; the OLD
      counter look (no keyline, no dark layer). `test-A1-units.js`.
    - A2 bigger labels: town labels ~36 px, story-place labels ~32 px, constant on screen; BUT a town label must never hide troops or the fight:
      when units are near a town (or fighting starts there), shrink that label to the old small size or fade it. `test-A2-labels.js`.
    - A4 lighter Confederate red: territory multiply colour (232,52,52) -> (240,105,95) (with E1's saturate 0.8). `test-A4-red.js`.
    - B1 march maps: during a march/raid deep in enemy land, no enemy fill: own ground + the army's band coloured, a faint enemy glow
      only where the sides touch, enemy ground named by labels. `test-B1-march.js`.
    - B2 overview framing: pull the overview out until both sides' ground is clearly visible (not 85 % one colour). `test-B2-frame.js`.
    - B3 decision card keeps moving: lighter dim, slow camera push, arrows keep drawing, options pulse on their words (a beat every
      <= 2.5 s), and a BLACK OUTLINE on the white card text (2 px stroke + soft shadow). `test-B3-decide.js`.
    - C1 the first-second stamp states the STAKES (not a date). `test-C1-stamp.js`. **SUPERSEDED by section 1c (2026-11-01): clean first frame, every card on its spoken word.**
    - C2 hook: one big text block on screen at a time (each new card replaces the last; map labels and the date stay; the legend and corner badges step out while a card is up, section 1c). `test-C2-onetext.js`.
    - C3 last 20 s: the final-question card shrinks to the top band so YouTube end-screen elements fit; the map stays alive under
      it. `test-C3-endscreen.js`.
    - REJECTED (never apply): A3 legend chips in the on-map colours (too strong), A5 dark edge on the red front band, E3 colour that
      fades away from the front, cream keylines on counters, the navy/blue day grade.
  - Sound: the locked kit (section 3/3a), music 0.08 (section 4-5), -14 LUFS; **after ANY timing change, `assemble_full.py --audio-only`
    and check one bomb run frame vs sound** (the Rokossovsky remix fixed a 7 s drift).
  - Voice A (section 6). Thumbnail: RESET 2026-12-31 (section 6). Title: vidIQ >= 85, TG pattern.
- **NEW IN THIS VIDEO, EACH ONE LOCKED (owner 2026-10-10: "I do like it... the things that we changed"):**
  1. **The hook v2** (section 1a): hard number + disaster as line 1, a big number card slamming in during the first second, a camera
     dive into the battlefield by ~6 s, a beat every 2-4 s, white-flash cut to the payoff by ~0:22, the commander's name held back
     (mystery "?" badge) until the twist, the prison-bars sequence with one stamp per detail, name slam + 3 snap cuts + title card.
  2. **Dark HD maps everywhere** (`<map>_hd_ref`: the dark "Frontlines" grade of the HD relief) for overview AND battle maps.
     **UPDATED 2026-10-29 (owner approved the C1 test, Sherman #13): bake every map with `LIFT=1 python3 tools/bake_hd.py <map>` and use
     `<map>_hd_lift`**: the SAME grey-green hue, land ramp (24,31,31)->(190,202,184), every map normalised to land median 0.70 (ridge maps
     no longer come out dark), sea (18,33,44), softer fine texture on close-ups (zoom >= 11: smoothing 1.6, fine 0.04). Day close-ups land at
     luma ~110-118 like the reference's day close-ups. **Never navy/blue on day shots: blue-muted = night** (owner 2026-10-29). Night (`K.night` /
     `GG.night`) unchanged. **Unit counters keep the old look** (no cream keyline: owner 2026-10-29). Test: `sherman/build/test-c1-compare.mp4`,
     study: `research/MAP_COLOUR_REVIEW.md`. `bake_hd.py` with LIFT=1 is in `sherman/tools/` (copy it into new skeletons).
  3. **Wide -> close -> wide per move:** option-1 territory on the wide shot, push-in to option-2 glowing fronts for the fight,
     zoom back out to option 1 for the result; the control overlay changes with every date the narration says.
  4. **Real licensed photos in every commander badge** (Soviet PD-Russia, Bundesarchiv CC BY-SA with credit), never initials when a
     licensed photo exists; overlays on the badge for story beats (prison bars, greyed + DISMISSED / SACKED stamps).
  5. **Text-only "duel" cards for a dictator or a figure with no licensed likeness** (ONE BLOW vs TWO BLOWS, "go and think it over" x2).
  6. **Night barrage beat** (`K.night` + rows of `K.gun` -> arc -> `K.impact`, shake on every impact), **tank-ambush beat** (tanks out
     of the woods, fire from the flank, pull back), **fire-sack beat** (isolated heavy tanks under guns on both flanks).
  7. **Casualty card when real numbers exist, otherwise a RESULT card** (never invent figures); **method card that lights one line per
     move** (`GG.METHOD` + `GG.METHOD_TITLE = "<NAME>'S METHOD"`).
  8. **Archive from US government film** (Capra's "The Battle of Russia", Army-Navy Screen Magazine / Signal Corps) + CC BY 4.0
     stills, in the projector frame with headline date cards; a designed headline card (no real masthead) for events with no film.
  9. Thumbnail: RESET 2026-12-31 (see section 6).
  10. **Partial re-voice without re-recording everything:** `narrate_changed.py`, convert only the changed head with voice A and splice
     it onto the old voice-A take; then `--audio-only` remix (sound sync is automatic now, `sfx_cues.py`).
  11. **Engine (in `rokossovsky/lib`):** USSR + Reich flag keys (`flag: "ussr"` / `"reich"`, or any png path), method-card title.
- **Per-move snapshot sheets before any render; the owner approves; never render without the OK** (HANDOVER 0b step 7).

## 1. Where it lives (copy from goosegreen/ into every new video)
| What | File |
|---|---|
| All visual effects + defaults | `lib/fx.js` (`const K = FXK(B)`) + `lib/battle.js` |
| Sound levels per effect | `tools/sfx_mix_lib.py` (KINDS) |
| Sound files | `assets/media/sfx/` (incl. `candidates/cand1-4_hit.wav`) + `SFX_CREDITS.md` |
| Music | `assets/media/music_src_*.mp3` -> `python3 tools/make_music_bed.py` |
| Final mix (levels, ducking, loudness) | `tools/assemble_full.py` (full video), `tools/make_clip.py` (tests) |
| Reference scenes to copy from | `goosegreen/scenes-src/move3.js` (Harrier bombing run, helicopters, AA, casualty card), `test-terr-f.js` (fronts + territory, final look), `move1.js` (night attack) |

## 1a. THE HOOK (LOCKED, owner 2026-10-09, Rokossovsky hook v2: "I do like it... I want all videos to have strong hooks like this")
**UPDATED 2026-10-31 (owner, Cleburne v3): STAY IN THE STORY, NO CV IN THE FIRST TWO MINUTES.** Data: research/CHANNEL_LOG.md
("why views stalled"). Hits (Thomas 123k, Morgan 45k, 2 Para 39k) told ONE continuous crisis story for 45-100 s and brought the general
in as its turn (Thomas named at 0:47 "But one general does not leave the field", Morgan 1:20, move 1 at 2:20); the flops (Gavin, Collins)
left the story at ~0:25 for a CV ("He was an orphan...", nickname + list of achievements, birth/West Point) and lost two thirds of viewers by 0:42.
- 0:00-~0:45: one continuous story told as action on the map: stakes -> the place -> the number/disaster -> the title's promise as a result
  by 10-15 s (unchanged) -> then BACK INTO the danger (e.g. "But at dawn, it looked hopeless...") until the general enters.
- The general enters as the TURN of that story at ~0:45-1:00, in one line with at most ONE human detail ("His name was Patrick Cleburne,
  and he was born in Ireland"), then name slam + 3 snap cuts (unchanged).
- NEVER in the first two minutes: birth, schooling, career list, nickname + list of achievements, politics/controversy detours. Background
  max ~20 s, only the context needed for move 1, placed right before it. Move 1 starts by ~1:30-2:00.
- Do NOT follow "intro 20-25 s, name + move 1 by 0:25" (Studio AI advice): our hits did the opposite.
- Reference: Cleburne v3 opening `cleburne/scenes-src/hook-a.js` hook-3 (rewind to dawn, guns stuck, 3 TO 1, "the general in the gap",
  the order), master `cleburne/build/cleburne-v3.mp4` (not in git).
**UPDATED 2026-10-28 (owner, Meade #12), REVISED same day: THE OPENING = THE STAKES OF THIS STORY -> CONTINUOUS ZOOM -> NUMBER.**
Reference for the opening: `reference/hook-reference-meade-v3.mp4` (0:00-1:03) + `reference/hook-reference-meade-v3-sheet.jpg`
(scene source `meade/scenes-src/hook-a.js`). Why: "Fifty-one thousand men..." as line 1 jumped in with no context; the old Greene opening
("the American Revolution was dying in the South") set the stakes first. The rest of the hook below is unchanged.
- **Script, before the number (~6-10 s, 1-2 short sentences): the STAKES of this particular story, written fresh every time.**
  Ask: *what was about to be lost or won if this commander failed?* The war, the capital, the revolution, the whole army, the South,
  the empire... Say THAT in plain, dramatic words, then bring the viewer to the place where it was decided, ending on the place name so the
  number lands there. Examples (each a different stake, each worded differently; NOT templates):
  - Meade: "Robert E. Lee had beaten the Union army again and again. And now he marches into Pennsylvania, to a small town called
    Gettysburg." (stake: an unbeaten enemy on Northern soil)
  - Greene: "In the summer of seventeen eighty, the American Revolution was dying in the South." (stake: the cause itself)
  - Possible others: "If Moscow fell, the Soviet Union fell with it." / "One more defeat, and there would be no army left to lose." /
    "The war was supposed to be over by Christmas. Then..."
- **STAKES TEST (owner 2026-12-06: the Custer, Longstreet and Jackson hooks opened on a date + an event, "NO STAKES"): the FIRST spoken
  sentence must name what is about to be lost or won** (an army, a battle, a capital, a cause, a deadline). A date lead-in is fine when the
  main clause is the stake ("In the summer of seventeen eighty, the American Revolution was dying in the South."). **A sentence that only
  gives a date, an event or a number FAILS** ("In July 1863, while Pickett's Charge hit the Union front, Lee's cavalry rode around..." =
  an event: fail). Fixed examples + sources: `research/HOOK_STAKES_AUDIT.md`. Critic B quotes this sentence and passes or fails it; a
  failing stakes line blocks a YES.
- **NEVER reuse another video's stakes sentence with the names swapped** (owner 2026-10-28: a session copied "had beaten ... again and again.
  And now he marches into..." onto another general). Check before voicing: *"Could this line open a different video if I swapped the names?
  If yes, rewrite it from this video's research."* The stakes come from the Gemini brief's "stakes" section and FACT_NOTES.
- **The stakes must be true and sourced** (log in FACT_NOTES): no "the war was about to be lost" unless sources say so; concrete stakes
  (a capital, an army, a deadline, a cause) beat vague ones.
- **Visual = the stakes shown as action, chosen to fit the line:** frame 0 = a wide map with units already moving, both flags, territory,
  the key commander's real-photo badge; **a stamp within the first second**; then whatever shows THIS stake: past defeats as one stamp each
  (Meade), a capital ring pulsing under arrows (a capital about to fall), territory shrinking date by date (a cause dying), a countdown...
  Then **ONE continuous geographic zoom** (zoom whoosh) from the overview straight down onto the place, arriving on the spoken place name:
  both maps driven by the same camera at true position and scale, the overview cross-faded out between ~6x and ~14x with feathered edges,
  **never a cut or a white flash** (owner: the cut "is not seamless").
- **The big number card slams on its own words**, then ticks; the other cards on their words as before.
- **Timing (owner 2026-10-28): keep the stakes frame SHORT (1-2 sentences, ~8 s) and SPEAK THE TITLE'S PROMISE AS A RESULT BY 10-15 s**, right after it
  (e.g. the number sentence itself says the result: "...in three days, and Lee lost."). The stakes frame is the ONLY thing allowed before the
  promise; it is not "background". The visual payoff on the map (the battle won) can land by ~0:25-0:30; dive by ~6-8 s; a beat every 2-4 s.
  (Meade v3 speaks the result only at ~0:32: new videos must say it by 10-15 s.)
- **Rule of the hook below (line 1 = number) now applies to the sentence AFTER the stakes frame.**
Reference: `reference/hook-reference-rokossovsky-v2.mp4` (0:00-1:04, voice + music + SFX) and its beat sheet
`reference/hook-reference-rokossovsky-v2-sheet.jpg`. Every video's first minute must match it. v1 of that hook was REJECTED as
"boring, not visual": a belief as line 1, no card, 7-10 s with nothing new, an 18 s static badge. Never ship a hook like that again.
**Script (first ~60 s, 4 paragraphs):**
1. **After the stakes frame (see UPDATED above): a hard number + the disaster/stakes in 3 short sentences** ("Four hundred thousand German soldiers. Lost in a single summer.
   And it all began in a swamp the Germans were sure no army could cross."). Never a date + place, never a belief or background first.
2. **The promise SPOKEN by 10-15 s; the visual flash-forward / payoff by ~0:25-0:30** (the title + thumbnail promise paid: "Three days later, a whole German army was trapped...").
3. **The human twist as ACTION, not a portrait** (prison, wound, disgrace, odds against the man), every detail its own beat.
4. **Name reveal + the three moves as quick cuts**, then "These are <Name>'s three greatest tactical moves." Hook total ~60-65 s.
**Visuals + sound (check each on the snapshot sheet before rendering):**
- Frame 0: map with units ALREADY MOVING (guns firing, counters advancing), flags + territory on screen.
- **A stamp slams in within the first second** (stakes frame), and **the big number card slams in on the number's words** (hit + shake) and ticks up (ticks); a stamp on the punchline (hit + shake).
- **A hard zoom-whoosh camera DIVE within the first ~6 s** onto the place of the story.
- **Something new every 2-4 s, never more than 4 s without a change** (camera move, stamp, counter, units moving, impacts, cut).
  Make the snapshot sheet every ~2.5 s for the first 30 s to prove it.
- **White-flash cut into the flash-forward**; the trap/victory slams shut with boom + shake; zoom-out whoosh to the big picture.
- **Twist sequence:** hard cut to dark, the year rolls back with ticks, an overlay that SLAMS (e.g. prison bars) over the real photo badge,
  one stamp per spoken detail (hit + small shake + red pulse), caveats as a small caption ("by his family's account").
- **Name slams in** (hit + shake), then 3 snap cuts (~3 s each, whoosh + hit) of the three battles, then the title card (riser + boom).
- SFX on every beat; the zoom whoosh only on the 2-3 biggest camera moves (dive, flash-forward, zoom-out).
**Proved by data (Morgan analytics 2026-10-25, owner-approved 2026-10-26; `morgan/youtube/analytics_2026-10-25.md`):** Morgan opened on
a date + background and named the promise only at 0:35: 44 % of viewers were gone by 0:42. So, on top of the rules above:
- **The title's promise is spoken as a result within the first 10-15 s** (owner 2026-10-28: only the short stakes frame may come before it) (e.g. "In under an hour, one crippled wagon driver wiped out
  Britain's most feared legion."). Holding back the hero's NAME for the slam is fine; holding back the PROMISE is not.
- **Background (dates, earlier defeats, the war so far) gets at most 15-20 s, and only after the promise** (the 1-2 sentence stakes frame at the very start is not background).
- **The three moves are previewed by 0:45** (name slam + 3 snap cuts finished by then): tighten the twist rather than drop beats.
- Targets: **≥ 65 % retention at 0:30 and ≥ 55 % at 1:00** (HANDOVER §10). Check the script against them before voicing.
**Confirmed again (George Thomas 2nd read 2026-10-26):** 94.4 % → 51.2 % by 0:45; the old Thomas hook (date + place first) shows the curve bottoming just before the hero appears (0:47). No new rule: the hook above already fixes this.
**Source to copy:** `rokossovsky/scenes-src/hook-a.js` + `hook-b.js` on branch `claude/rokossovsky-video-8` (script: `rokossovsky/script.md` HOOK).

## 1b. ENGAGEMENT BEATS (LOCKED, owner 2026-10-14: "I do like them... make it official")
Reference: `reference/engagement-test-peng.mp4` (1:04, Peng #10 test). Code: `lib/engage.js` (`const E = EngageK(B)`, loaded by
`tools/scene_template.html`; in `rokossovsky/` and `peng/`). Worked examples: `reference/engagement-examples/` (subscribe-move1c.js,
decide-move3c.js, final-ending-b.js). Studied from Tactical Genius (Ridgway transcript + top comments) and YouTube's spam / fake-engagement
policy (asking to like, comment or subscribe is allowed; never rewards, coercion or repeated comments). Every video has exactly these three:
1. **Woven subscribe line after move 1 = the "D2" pattern (owner 2026-10-29; replaces the older "...exactly what subscribing keeps
   bringing you" wording, which sounded like an order).** Never an order ("Subscribe!", "hit subscribe"); the ask is stated as what
   subscribing does, inside a bridge that keeps the story moving. Write it FRESH for each video, fitted to its topic (never copy the
   example word for word), in 4 beats with no pause:
   (1) close move 1 ("<move 1 place> was only the beginning."); (2) the hard QUESTION that move 2 answers, in the story's own terms;
   (3) one short clause saying this channel answers questions like that and that subscribing is how you catch the next one;
   (4) straight back into the story ("Here's how <Name> did it.").
   Example (Sherman #13): "Atlanta was only the beginning. So how do you march an army across a whole state with no supply line?
   That's the kind of question we answer here, and subscribing is how you catch the next one. Here's how Sherman did it."
   Visual: `E.subscribe(t, until)` = small SUBSCRIBE button bottom-right, a cursor clicks it (SUBSCRIBED, bell rings), slides
   out, timed on the subscribing clause; then the NEXT: <move 2> label. Never a full-screen subscribe card.
2. **One "What would you do?" card per video**, at the move's biggest decision, BEFORE the narration reveals the real choice:
   "Now stop for a moment, and put yourself in <Name>'s place. <situation in 2 short sentences>. Do you <A>, or do you <B>? Tell us in the
   comments what you would have done. And then..." Visual: `E.decide({ sub, a, b, real, t, tCount, tReveal, until })` = dimmed map,
   WHAT WOULD YOU DO? + two option boxes (A / B) + TELL US IN THE COMMENTS with 3 ticks; on the reveal the real choice lights blue and
   the other greys (hit). Only once per video (more gets repetitive).
3. **The final question (last paragraph, replaces "Which commander should we cover next?")**: "So which was <Name>'s greatest move?
   One, <move 1>. Two, <move 2>. Or three, <move 3>? Tell us in the comments. And if someone in your family served in <war/place>, on
   either side, tell us their story. We read every one. Subscribe, so you don't miss the next commander." Visual:
   `E.final({ moves: [[NAME, DATE] x3], tShow, tNums, tAsk, tFamily, tSub, until })` = three numbered cards popping in as each move is
   named, 1, 2 OR 3? (gold), the family-story line, and the corner subscribe button. For wars with no living families (ancient,
   18th-19th century) replace the family line with "and tell us which commander we should cover next".
Owner kept BOTH spoken subscribe asks (after move 1 and at the very end), as in the reference.
**Ending rules (Thomas 2nd read 2026-10-26: the 81 s ending lost 6.4 points with no next video offered; the 7:25 subscribe dip used the old wording, made before this section, so beat 1 stays as it is):**
- **The ending is ≤ 45 s after the final battle result**: method recap + callback in one short paragraph, legacy kept to 1-2 sentences, then the final question (beat 3).
- **NO spoken next-video pitch by default (owner 2026-10-29, overrides the Thomas rule):** the narrator never tells the viewer "next, watch X" unless the owner asks for it in that video. The end screen (set in Studio) can still show a video.
- The last ~20 s leave room for **YouTube's end screen** (map stays on screen; set that same video + subscribe in Studio). Target: ≤ 3 points lost in the ending. Time each beat with `B.at` on the spoken words.

## 1c. ON-SCREEN TEXT AND CLUTTER (LOCKED, owner 2026-11-01, from the Patton #15 review; applies to the WHOLE video, every scene, from the next video on)
Owner: "the things we applied to the video, not the packaging, should be rules and apply through the whole video." (Patton #15 itself keeps what it has.)
These rules REPLACE C1 ("stamp in the first second") and the "legend and date stay" part of C2 in section 0b, and add to 1a. Reference: Patton #15 `patton/tools/pc_body_hook-a.js` (declutter block) and `pc_body_hook-b.js`.
1. **Nothing appears on screen before the narrator says it.** Every card, stamp, banner, tag, number, name plate and badge lands ON or AFTER its own spoken word (use `B.at(para, "word")`).
   The big text of a stamp is a word the narrator says ("TRAPPED" on "trapped", never "CUT OFF" if "cut off" is never spoken). Sub-lines under a card may use only spoken words.
   A person's badge/photo/name appears only after the narrator has said that name (no McAuliffe badge before his name is spoken; mystery "?" badge until the name slam). Audit every stamp/card/badge text against the paragraph text before voicing.
2. **A clean first frame.** Frame 0 = the map and the units already moving, nothing else: no half-faded legend, no stamp, no badge. The date scroll comes in on the spoken date word.
   The first card lands on the first words that call for it (not at 0.1 s). (This replaces the C1 first-second stamp.)
3. **One big card at a time, and the screen is clear around it.** While any big card (title card, stamp, number card, decision card, result card) is on screen, the clutter steps out: the colour legend (red/blue/who is who), corner commander badges and similar HUD fade out (use `filter: opacity()`, never a second autoAlpha tween on the same element) about 0.15 s before the card, and come back about 0.3 s after it leaves. Big cards stay ~2-3 s, not longer.
   **2c. SIDE COLOUR KEY (owner 2026-11-15):** a one-row key plate top-right that mirrors the date plate (warm charcoal, gold hairline, gold bar on the OUTER = right edge, ivory Cinzel caps, 100 px tall, 90 px from the right, 80 px from the top): blue unit box + AMERICANS (or the blue side's name), red unit box + the red side's name. Fades in after the first second; hidden during archive shots, cards that use the top-right corner, banners standing at the top edge, and the end screen (last ~20 s). Code: `marion/tools/make_side_key.py` + `marion/tools/overlay_side_key.py` (burned in after assembly; per-video hide windows).
   **2b. DATE PLATE (owner 2026-11-14, replaces the parchment scroll on every new video):** the black plate from the R&R test (`research/style_tests/rr_cards/`): warm charcoal rgba(21,17,12,.85), 1 px gold hairline border, 5 px gold left bar, ivory (#efe3c8) Cinzel 600 capitals 52 px, 100 px tall, top-left at (90, 80), width sized to the current date; it appears on the first spoken date and rolls (old line up and out, new line in, gold bar flash) on every later spoken date; exact spoken date (year only until a day is spoken). Only the plate is adopted, NOT the big centred R&R date card. Code: `marion/tools/scene_template_w.html` (CSS + Cinzel font) + `marion/kit/js/vx_bc_kit.src.js` (B.date/dateNow wrapper). Everywhere below, "date scroll" = this plate (still never disappears).
   **The date scroll NEVER disappears** (owner 2026-11-01); cards sit below it and never overlap it. The legend is first shown after the opening cards (when the camera has arrived), not at 0.8 s.
4. **Artillery shots only where you can see them.** Gun flashes, arcs, impacts and their booms (and the screen shake that goes with each impact) are kept for artillery that is clearly visible and large enough to read at that camera scale; no continuous barrage of tiny unseen shells (Patton #15 had ~25 shells in the first 25 s: the sound ran on after the artillery was off screen). A hook has at most ~1 shot per 2 s and only on a visible beat; when the camera leaves the guns or the shells land off screen, the cues stop. Check the cue list (`build/sfx_cues.json`) in the first 60 s against the frames.
5. **The script must make sense when read cold.** Before voicing, read the whole spoken text as a viewer would: every transition has something it points back to ("The room where..." with no room before it is a bug), no sentence names the hero before the name slam (say "the general"), no repeated statistic, no "But ... But" stacks, a flashback says how far back ("Three days earlier"). After ANY text change, grep every `B.at(...)` phrase of every scene against the new text (a missing phrase silently breaks the scene).
6. **The name slam by ~1:00 and move 1 by ~2:00** (1a). Keep each narrated line in the hook short enough for that.
Packaging experiments (Test & Compare titles/thumbnails, `research/CONSIDERING.md` and `research/PACKAGING_TEST_PATTON.md`) are NOT part of these rules yet.

## 1d. SCRIPT DEVICES (LOCKED, owner 2026-11-08, from the Commanders and Tactics study + the s12 test `research/style_tests/script12/`)
Words only (no change to the look). They work INSIDE 1a/1b/1c: the hook stays stakes-first (1a), no hero name before the name slam (1c), every line still reads sensibly cold. Backup of the rules before this section: `research/rules_backup/STYLE_LOCK_before_script_devices_2026-11-08.md` (restore it if the owner drops these).
1. **Enemy plan first** (each move): open the move on what the enemy intended ("The Confederate plan was simple: ..."), so the hero's answer has something to beat.
2. **"In other words" stakes**: right after the plan, one plain sentence of what it meant ("In other words, while Vicksburg stood, the South stayed in one piece").
3. **"But... instead" twist**: the hero's move is introduced as the opposite of what everyone expected ("But he did not attack the bluffs. Instead, ...").
4. **Set-up -> pay-off**: plant one line early (a warning, a doubt, a promise) and pay it off later in the same move ("Sherman warned ... jammed" -> "just as Grant said it would").
5. **Day-by-day clock** for fast campaigns: spoken dates in a row, each shown on the date scroll and marked on the map as it is said.
6. **Cliffhanger** at the end of each move: one line that opens the next threat or the next move.
7. **WITH LIMITS**: the "Unfortunately for X, ..." punchline at most ONCE per move; "First... then... then..." layered gains at most ONCE per move.
8. Keep the honest hedge where sources differ ("he counted over sixty thousand; modern counts are lower"), logged in FACT_NOTES.

## 2. Visuals (locked)
- **Opening:** every video opens on an animated MAP with units on screen in the first second. Never a photo. Photos only after the hook. The whole first minute follows the LOCKED HOOK (section 1a).
- **Map:** parchment shaded relief (`bake.py`), faint dashed grid (`K.grid`), vignette + grain, date top-left. Flat, no 3D tilt.
- **Colours:** counters/aircraft/arrows blue `#1f4fc4` (hero) / red `#c4121f` (enemy). Day front lines `#2c57b7` / `#bc2528` (30% muted from the counters). Night lines + territory tint `#4a6a9a` / `#a8503c`. Neutral grey `#77746c`, gold `#c9b48a`, text `#f7f3ea`, font Oswald.
- **Front lines (`K.front`):** glowing band, width 15, glow 0.47, drawn on, gentle pulse.
  - Only the REAL front (where the sides touch) is two-coloured. Lines behind it are one colour.
  - **Wide campaign maps** (a whole country or theatre: Korea, Sicily, Normandy, Holland): every front line between the two sides is **two-coloured, blue on our side and red on theirs, never one colour** (owner 2026-10-04). One-colour lines are only for reserve/depth lines on close-up battle maps.
  - When a front collapses, the two-colour band MOVES to the next line (`to` + `moveT`, moveDur 3.0).
- **Territory ("E" look, `K.frontTint`):** alpha 0.34, depth 170 px behind the front (95 px for a forward zone that will be lost), soft 24, clipped to land with a land mask (`elev > 0.5`). Lost ground flickers then fades (`K.lose`). End every scene with `K.raiseTerritory()`.
- **WHO CONTROLS THE GROUND + NATION FLAGS, ON EVERY MAP (owner 2026-10-05, Gavin):** every map scene, the overview maps AND
  every battle map, shows which side holds which ground and whose flag it is:
  - **Territory colours (strong, not faded):** Allies/hero `#2e5cb2`, Axis/enemy `#be3a2a`, neutral `#807c72`; alpha 0.46 inside,
    up to 0.66 right at the border, clipped to land; a two-colour front band where the sides meet; thin country borders.
    Generator: `gavin/tools/make_europe_control.py` (historical borders `world_1938.geojson` + front polylines per date ->
    `assets/media/<map>_ctl_<date>.png`, placed with `B.image(...)` and cross-faded when the date changes).
  - **The map changes with time:** one overlay per date the narration reaches (e.g. Jul 43 / Sep 43 / Jun 44 / Sep 44), cross-fade 1 s.
  - **Nation flags on the map** (flag ~115 px on screen; since 2026-10-31 NO name under them, section 2b), one per power on screen;
    "NEUTRAL" labels on neutral countries; legend card ALLIES / AXIS / NEUTRAL top-centre. Use the PERIOD national flags:
    Germany 1933-45 = the red flag with the white disc and swastika (`ger_reich_flag.png`, owner's choice), Kingdom of Italy
    with the Savoy shield (`italy_flag.png`), USSR 1936-55 (`ussr_flag.png`), UK, US 48-star. Unit counters keep their small flag chips.
  - Battle maps: the same colours fill each side's ground behind its front (on top of the `K.front` lines), with the flags of
    the nations fighting placed on their ground. Reference: `gavin/scenes-src/intro.js` (hook-3) and `ending.js`.
  - Fact-check every front line per date and log it in FACT_NOTES ("control map").
- **Night (`K.night`):** fully muted palette + brightness boost on lines and territory; normal at dawn.
- **Unit symbols (`K.counter`):** infantry X · artillery = howitzer silhouette · tank/armour = tank silhouette · mech = X + track · AA = twin barrels · HQ = flag. Flag badge + size mark (••• platoon, I company, II battalion, III regiment).
- **Artillery:** the gun fires (`K.gun`: flash, smoke, recoil), shell arc, **impact** (`K.impact`: fireball, shock ring, smoke, small shake).
- **Aircraft (`K.aircraft`):** detailed top-down jets / turboprops / helicopters with ground shadow, spinning props/rotors, dotted flight path; shoot-downs smoke, spiral and crash; helicopters' shadows close in when they land.
- **WW2 transport / plane symbol (locked, owner 2026-10-06): the glowing C-47, `K.aircraft({ kind: "c47g", side })`.** White body with a soft glow; the **outline and glow take the side colour: blue = Allies (`side: "carth"`), red = Germans/enemy (`side: "rome"`)**. Size ~30 on wide maps. Planes **fly in spaced out (few, not swarms), do their job (drop / bomb) and fly off the map**; never stop or fade in mid-air. Preview: `frontlines-1m/build/plane-glow-sides.png`; used in the 1-min D-Day test (`frontlines-1m/scenes-src/europe_hd.js`). The old twin-boom `cargo` and the striped `c47` icons were rejected (looked like drones / didn't convince).
- **Bombing run (owner's favourite, copy exactly):** jet flies the run (size 84, alt 30, dur 3.2); each bomb is `K.impact(x, y, t0 + 1.55 + k * 0.25, { r: 20, shake: first ? 5 : false })`, i.e. just after the jet passes, sticks 0.25 s apart. Code: `goosegreen/scenes-src/move3.js` ("the Harrier strike").
- **Also:** ship silhouettes with muzzle flashes, burning places with smoke columns (`K.smoke`), pulsing target rings on objectives (`K.target`), commander badge (`K.badge`, initials on dark tint if no legal photo), casualty card after every move with losses (`K.casualties`), captions bottom-centre.

## 2a. MERGED "FRONTLINES" LOOK (owner-approved 2026-10-06, the 1-min D-Day test; lessons from Netflix "WWII: From the Frontlines")
Our locked style (sections 2-5) stays the base; these are ADDED on top. Reference build: `frontlines-1m/` (scenes `europe_hd`, `normandy_hd`, archive `a-1`/`a-2`; `ONEMIN=1 python3 tools/assemble_dday.py`); final test video https://gofile.io/d/YX3zQBqK.
- **Open on a 2D map, no globe.** The owner dropped the globe/cloud dive: start straight on the dark 2D map with units moving in the first second (the 3D tilt is out too: maps stay flat).
- **Detailed maps (HD relief):** `tools/bake_hd.py` = zoom+1 terrain tiles, 5760x3240 shown at 2880x1620, 4-direction hillshade + slope + ambient occlusion + fine texture (since 2026-10-29: `LIFT=1` -> `<map>_hd_lift`, the default basemap, see 0b item 2). Rivers traced from the elevation data (`make_rivers_dem.py`), places from OSM (`fetch_osm.py`).
- **Geography layer (`make_geo_layer.py BASE STYLE SKIP MAXV MINPOP`):** only BIG towns (population >= MINPOP, e.g. 8000; no villages, no suburbs), small labels, period names (1944 names, HIST dict), labels never collide. Put it ABOVE the territory layer (else it turns pink). Story places (e.g. Sainte-Mère-Église, Utah Beach) as small white-box labels; keep them small.
- **Territory:** strong colours drawn with `mixBlendMode = "multiply"` (`_mx` overlays: axis (232,52,52) / allied (110,160,255)) so the relief shows through the colour.
- **Living map (`lib/living.js`, `LivingK`):** drifting cloud shadows, shimmer on rivers, scale bar, north arrow. Always on.
- **Flags + emblem:** the period national emblem sits ON its country's land (e.g. the Nazi emblem centred on Germany): never over the sea, over labels, or cut by the frame edge; it STAYS for the whole map (never fades). No country-name label next to it (the flag says it). Every power in the story has its flag visible (UK, USA, USSR...); widen the camera if one is off-screen.
- **BOTH OPTIONS ARE LOCKED AND KEPT (owner 2026-10-06): never delete either one.** Choose per shot:
  - **Option 1 = territory colours** (each side's ground filled with strong colour + flags) -> **overhead / wide shots** (a continent, a country, a campaign overview).
  - **Option 2 = two glowing front lines only** (no fill) -> **close-up battle maps** (a town, a river crossing, a beachhead), where the fill would hide the terrain, roads and units.
  - Use your eye: if a close-up reads better with fill (or a wide shot with lines), pick that; a video can use both (wide shots option 1, then option 2 when the camera goes in close). If the owner names one ("use option 1/2"), use it everywhere they say.
- **OPTION 2 details: "front lines only".** Drop the territory fill entirely (no `_mx` / control overlay) and show who holds what ONLY with the **two-colour glowing front lines** (`K.front`, width 15, glow 0.47: blue band on the Allied side, red band on the Axis side) wherever the sides touch; the legend shows two short glowing lines instead of squares. Flags, emblem, labels, planes and everything else stay the same. Lines come from the same control map: `python3 frontlines-1m/tools/make_front_lines.py OVERLAY.png OUT.json [MINLEN]` (traces the axis/allied border, drops coast rims, orients blue to the Allied side). Example: `frontlines-1m/scenes-src/test-opt2.js`; comparison sheet `frontlines-1m/build/territory-options.jpg`.
- **Planes:** the glowing C-47 (`c47g`, section 2), few and spaced out; they drop/bomb and then fly off the map.
- **Archive sections (Netflix look, `tools/build_film_dday.py` + `archive_shots.py`):** (1) a **newspaper headline card** (`make_headline_dday.py`) with a paper-page sound; (2) **photos with 3D depth** (parallax, `"depth": True`) with a small caption (unit · place · date); (3) restored, tinted **film inside a projector frame** (`"frame": True`) with a quiet projector loop; (4) **date cards in headline style** ("6 JUNE 1944 / NORMANDY, FRANCE"). Never a slideshow.
- **Sound design (Frontlines-style, mixed separately from the locked SFX, `assemble_dday.py`):** cinematic whoosh on camera moves (-14 dB), dry pop on labels (-20), big cinematic boom on key beats (-11), reverse riser into reveals (-17), newspaper page (-12), projector loop under film (-27), low tactical/tension drone bed (-30). The locked battle sounds (section 3a), plane sound B, music 0.08 + the locked mix chain are unchanged.
- **Voice:** voice A (section 6); option 2 = plain am_michael. **Music:** the channel bed; Kevin MacLeod "Five Armies" (CC BY 4.0, from 1:00) matched to the bed loudness is approved for this look.

## 2b. MAP LOOK v11 + CLEAN SCREEN (LOCKED, owner 2026-10-31: "Yes, do like this look. Let's lock it down.")
Applies to every NEW video from #16 on (owner 2026-10-31: Patton #15 stays on the old look). It REPLACES the basemap look (look E / plain `_hd_lift`) and is ADDED on top of
sections 2 and 2a (counters, front lines, territory options 1/2, flags, planes, sounds all stay). Reference reel (old on top,
new below): `reference/style-reference-maplook-v11.mp4`; trees close-up vs the owner's reference film:
`reference/style-reference-maplook-v11-trees.jpg`; seamless colour fade: `reference/style-reference-maplook-v11-fade.jpg`.
Code snippets for the scenes: `templates/clean_screen_v11.js`. How it was found (judges, checker, versions v3-v11):
`research/TREE_REDESIGN_BRIEF.md`, `cleburne/build/judge-trees-v10.md`, `cleburne/build/check-trees-v10.md`.
- **Basemap = `cleburne/tools/ref_look_v11.py`, full bake:** from the video folder,
  `FULL=1 python3 tools/ref_look_v11.py <map> 2880 1620 assets/<map>_hd_lift.jpg` (about 3 min for 5760x3240; ~6 GB RAM;
  without `FULL=1` it renders a 1920x1080 preview crop around CX,CY with a vignette). Copy into the new video's `tools/`:
  `ref_look_v11.py`, `make_detail_layers.py`, `make_tree_sprites.py`, and `assets/src/trees/` (the sprite library
  `sprites_C2.npz` + public-domain USGS sources, SOURCES.md). Inputs: `assets/src/<map>_hd_elev.npy` (`bake_hd.py`) and
  `assets/media/<map>_det_riv.png`, `_det_rivS.png`, `_det_swamp.png` (`make_detail_layers.py`; NHD/NLCD are US-only, outside
  the US the script's WIDE mode uses DEM rivers + ESA WorldCover water: check the rivers by eye).
  - **Ground:** pale muted sand (no orange), relief about half as strong as before, fine paper grain, soft wide hills.
  - **Rivers (copied from the owner's reference film):** speckled stony grey water, thin dark rim, narrow brown dirt bank, pale
    green grass strip, then the trees. **Creeks:** thin dark wiggly hairlines (no straight trenches, no ghost lines).
  - **Trees:** ONLY as belts along the rivers, near-continuous, placement free (not data-accurate, owner: "the trees should be
    just around the river"); every tree a separate crown made from REAL public-domain aerial canopy photos, with its own light
    (top-left lit), soft edge (no outline), its own soft shadow; olive ~RGB 74,82,52. Never sphere/dot/cartoon trees, never
    scattered groves on the hills, never trees along tiny creeks.
- **Clean screen (`templates/clean_screen_v11.js`):**
  - **Nation flags show NO country name under them** (no "UNITED STATES" / "CONFEDERATE STATES"); the flags themselves stay
    on every map (section 2 rule unchanged).
  - **Words on screen leave after ~3.5 s (`LBL_LIFE = 3.5`):** the captions of what the narrator says, place-name boxes, town
    names, map stamps (WRONG HILL, REPULSED...) and belief cards. Unit names under the counters stay with their counters.
- **Option 1 -> option 2 is SEAMLESS:** when the camera dives from a wide territory-colour shot into a close-up with front
  lines only, the colours dissolve over ~2.8 s during the dive (`sine.inOut`), never switched off in one frame; when the
  colours come back they fade in over ~2.2 s.
- Known open point (owner not asked yet): the territory colours were tuned for the old green-grey map and look strong orange /
  blue-grey on the pale sand in wide shots; retune only if the owner asks.

## 2c. GRANT #16 LOCKS (owner 2026-11-02, from the Grant review; applies from the next video on; reference build `grant/`, master https://gofile.io/d/bZlvwa4F `Grant-Top3-1080p-v2.mp4`)
Owner: "put the things we used for this video as rules." The thumbnail method used here (vidIQ in one go, three variants) is NOT part of these rules: packaging stays an experiment (section 1c last line, PACKAGING_GUIDE 0b).
1. **Maps: NO TREES, NO MODERN RESERVOIRS.** Bake with `NO_TREES=1 FULL=1 python3 tools/ref_look_v11.py ...` (`MAIN_ONLY=1` exists if trees ever return: belts only on the main river, never on side bays/oxbows). `NO_RESERVOIR=1` (and `NO_AREAS=1` where the NHD river polygons ARE a reservoir, e.g. Cumberland/Tennessee) in `tools/make_detail_layers.py`, which now normalises the USGS NHD field names (the service returns UPPER/lower case). Rebake script: `grant/tools/rebake_v2.sh`; bake ONE map at a time (an out-of-memory kill leaves the old look).
2. **Territory colours WHEN THEY HELP THE VIEWER (owner 2026-11-03, Arnold #17; REPLACES the 2026-11-02 "territory colours minimised / half strength" rule):** show who controls the ground and what has been captured whenever it helps the viewer follow the story: on wide/overview shots (who holds which region, by date) AND on close-ups when ground changes hands (a captured city, fort, redoubt, island, river line; ground lost or won as the front moves). Use the locked full-strength territory colours of section 2 (blue/red, the old `saturate(0.8)` tone is fine), clearly readable at a glance; half-strength fills that nobody notices are NOT allowed any more. Leave the colours out only where they add nothing (a pure manoeuvre close-up where the two glowing front lines already say who is where, a night action, a naval fight on open water). Switching between a coloured shot and a fronts-only shot still dissolves smoothly (~2.8 s). Judge each shot by eye: "does the colour tell the viewer something?"
3. **Voice: voice A is the default again (owner 2026-11-15 on Marion #18: "you used the wrong voice ... the other voice")**: convert the Kokoro `am_michael` take with `tts/convert_voice.py` (ref `tts/voices/owner_ref.wav`, or `test_A_chatterbox.mp3` if that is missing), same timing, assemble with `VOICE=audio/voice_owner.wav`. Plain am_michael only if the owner asks. (Before: plain am_michael default from #16.) Assemble with `VOICE=audio/voice.wav python3 tools/assemble_full.py`. Audio-only swap needs no re-render.
4. **Archive style is mandatory and complete** (never drop it again; check it on the sheet before the render): every archive photo with 3D depth (`"depth": true`) INSIDE the projector frame (`"frame": true`, now also for photos: `archive_shots.projector_frame`), designed newspaper headline card (no real masthead, `grant/assets/media/headline_donelson.jpg` pattern) + headline-style date cards, background block ~20-28 s, the bridge/second block, AND one short ~8 s block where each move ends, spliced into a map paragraph with `archive_inserts.json` (`{"<para tag>": {"from": "<spoken start words>", "to": "<spoken end words>", "shots": [...]}}`; `assemble_full.py` cuts the map video and keeps the voice running; pick a stretch with no essential card). Civil War = photos + engravings, no film.
5. **NO synthesized "reference" sounds (owner 2026-11-03, Arnold #17; REPLACES the Grant #16 rule "reference sound design is part of the build"):** the owner: "look at the previous videos, you didn't use these sounds, you just invented them". `tools/ref_sounds.py` (label pop, extra whoosh, cinematic boom, reverse riser, newspaper page, projector loop) is NOT used: every `ref:*` cue stays silent, exactly as in the locked reference video (Rokossovsky #8) and all videos before Grant. Only the locked kit of section 3/3a plays (hit, tick, whoosh = `zoom_whoosh` on the 2-3 biggest moves, fire, impact, mg, explosion, aircraft...). `assemble_full.py` places ref sounds only with `REF_SOUNDS=1` (never set it).
6. **Every move ends on a card:** `K.casualties` when the narrator says real numbers (both sides only if both are spoken), else a RESULT card; then the method card. Numbers only from FACT_NOTES.
7. **Script-format bugs that wrecked the voice (never again):** no `]` inside a `[MAP: ...]` tag (narrate.py cuts the tag at the first `]` and the TTS reads the rest aloud), every spoken paragraph starts with its own `[MAP: id | ...]` / `[ARCHIVE: ...]` tag (an untagged paragraph is skipped), and cards use only words the narrator says. After any script change run `narrate_changed.py`, check `audio/timing.json` for the tag list and total, then rebuild scenes.
8. **Build hygiene:** `tools/rebuild_all.sh` / `rebuild_final.sh` rebuild every scene against the final maps + timing; `tools/quick_sheet.py SCENE STEP` makes a contact sheet for any scene; LOOK at every sheet before the render (the ending shipped broken once: an undefined unit stopped the whole scene). Delete `scenes/*/snapshots` and the hyperframes history cache (`/root/.cache/hyperframes/history` grows to 9 GB) as you go; run a background loop that deletes it during builds and renders. The machine restarts when the session is idle: stay in the turn (bounded wait loops) while a render runs.
9. **Loudness recipe (worked on Grant):** assemble, then `volume=1.45dB,alimiter=limit=0.82:level=disabled` on the master's audio, remux with `build/video_only_1080p.mp4` = -14.3 LUFS, true peak -1.0.
10. **Artillery sounds only where the guns are visible (1c rule 4, enforced in `assemble_full.py` `_VIS_ARTY`):** fire/impact cues are kept only for scenes with large, clearly visible guns or gunboats (Grant: `m1a m1c m2b m2d hook-b`); in every other scene they are dropped (62 of 162 cues on Grant were unseen). Check `build/sfx_cues.json` against frames on every video; musketry, ticks and hits stay.
11. (Grant v3 ending: the recap maps have no territory fill; since the owner's 2026-11-03 territory rule, ground colours return wherever they help the viewer: re-decide per shot.)

## 2d. STYLE W: WARHAWK INK MAP ON ONE GREEN + CLEAN SCREEN (LOCKED, owner 2026-11-05: "Perfect. Now, this is the locked style.")
Replaces the map look of 2b/2c and the screen furniture of 2a/1c wherever they conflict, from the Cleburne #14 restyle on. Owner-approved reference: `reference/style-reference-stylew-tunnelhill.mp4` (Tunnel Hill move, 3.5 min, with sound); reference scene code `reference/style_w/index.html` (+ its `assets/`); map generator `research/style_tests/make_style_w.py`; history, critic rounds and every owner remark `research/style_tests/warhawk/CRITIC_NOTES.md`, `THREE_AGENT_REVIEW.md`, `CLEAN_SCREEN_CHECKLIST.txt`.
1. **Basemap** = copy of the Warhawk channel's hand-inked map, ONE green colour for the whole video: `python3 research/style_tests/make_style_w.py <map> relief.jpg close=relief_close.jpg story=<story>.json green=1 tint=0 mult=1` (run from the video folder; needs `assets/media/<map>_det_riv.png`, `_det_rivS.png`, `assets/<map>_hd_lift_plain.jpg`). Wide image = green turf + original sepia ink trees/pines/grass tufts shaded with the green (never recoloured into green blobs); close image = same turf + top-down canopy woods; the scene cross-fades between them by camera scale (lens transition from the screen centre). Rivers pale-blue-on-green ribbons, few, smooth. No reservoirs.
2. **Story ground drawn on the map** (whatever the narration names): hills with ink contour-row hachures (light NW, dark SE, blank ragged summit), narrow ridge spines, ravines, railroads with ties + tunnel portals, open fields with furrows (a `story.json` per battle map, see `research/style_tests/warhawk/tunnel_story.json`).
3. **Territory colour only where it helps**: clean map by default (not even at the opening); colour only at the moment ground changes hands, as RED INK HATCHING (45 deg, 2 px every 9 px, 75 %, trees and rivers excluded), no blue fill, ~3 s, then dissolve. Stronger when zoomed far out (country/continent views). Front line = the locked two-colour glowing line, never starting/ending on water.
   **3b. TWO TERRITORY FORMS (owner 2026-11-07, s12 test):** FORM 1 (default, keep) = line hatching ONLY on the piece of land that is taken, at the moment it is taken, ~3 s, in the colour of the side that takes it (Grant: Union = blue). FORM 2 (sparing, for perspective) = the WHOLE map in two-side LINE STRIPES: Confederate/enemy ground red lines, our side blue lines, 45 deg, ~2.8 px lines every ~14 px ON SCREEN (constant at every camera scale), 95 % line opacity, NO fill or tint between the lines (the green shows through), rivers and woods cut out, units/cards/labels on top; follows the dates (control layers). Owner: "not every time, only where it is helpful, to give the viewer a perspective; don't overuse it": NEVER at the beginning of the video (owner 2026-11-07: "dont put that effect in the beginning"), and SHORT: ~2.5 s per window (0.5 s fade in, ~1.5 s full, 0.5 s fade out), at most ~1 window per major phase, e.g. the moment the campaign shape changes, the final result wide; never on the same area at the same time as form 1. Code: `grant/tools/s12_make_mask.py` (masks `t12m_*_red/blue.png`) + the `terrL` stripe helper in `grant/tools/s12_body_s12*_terr.js`; reference test `research/style_tests/script12/`.
4. **Units**: plain red/blue boxes with echelon marks, NO flags on the units, NO units split into dots/rings. Name tag only from the moment the name is spoken (unspoken = bare box; groups = one tag, e.g. "SHERMAN").
5. **Arrows**: solid only, thin; NO dashed arrows anywhere. Real moves = thin trail that fades ~2 s after arrival.
6. **Generals**: portrait card (flag strip + sepia photo + serif name) on a stake at the general's own unit, on the map for the WHOLE battle once named; moves to the unit/guns he commands later; placed off the action (side stake) when it would cover the fight; the unit tag hides while the card is up. Corner badges only for commanders with no unit on the map (one per person, <= 3.5 s).
7. **Labels**: small white serif with soft shadow, no box (towns 28 px, features 20-24 px); important towns the armies head for are PERMANENT town symbols (dark dot + serif name); labels/units step out when the camera crops them at the frame edge; no country names under flags; flags 48 px behind each side's lines.
8. **Clean screen**: always on = date scroll + map + units + two small flags. No legend except ~6 s when a symbol is new, no scale bar, no north arrow, no credit line, no source text on cards. One big card at a time; every caption/stamp/passing label <= 3.5 s; captions only for claims to remember (~1 per 25 s); stamps use the narrator's own words, cream on dark, on empty ground; title card alone, no clashing date.
9. **Map tools**: soft focus wash (dims outside the named place to ~84 %) instead of target rings/colour glows; thin sepia ink trace along a named feature (fades); zoom box (small dashed sepia frame of the dive target ~1.5 s); side-view profile strip once per move on the terrain beat; powder smoke puffs at the firing beats (visual only); small ink crosses where attacks broke; time-of-day light (cool morning, warm 4 PM, night wash).
10. **Process (owner rule)**: before anything is shown to the owner, two critic agents review snapshots (`hyperframes snapshot`) and both must say YES; tests carry sound (`tools/make_clip.py`).

## 2e. LIVING PAINTED MAP (LOCKED, owner 2026-11-10: "I like it, keep the woods"; test `research/style_tests/roads_towns/`, scene `grant/tools/s12_body_s12d_rt.js`, reference `research/style_tests/roads_towns/owner_ref_yarmouk.png`)
Adds to Style W (2d); where it conflicts with 2d items 1, 2 and 7 (rivers, hachure hills, dot-town symbols), 2e wins. Backup of the rules before this: `research/rules_backup/STYLE_LOCK_before_map_look_2e_2026-11-10.md`.
1. **Towns** = painted top-down settlements (`towns/make_town.py` render_town): lobes grown along their roads and river, dark brown/charcoal roofs with ~10 % red and a few off-white, warm tan dust patch feathered into the grass, soft (~1 px blur). Size by importance (city > town > village).
2. **Town names** = carved into the map on a natural hand-set arc (`towns/label.py` render_label_curve): ivory #e8dca0, wide tracking, inset bevel + tight soft shadow, each letter on its own curve following the town edge/river/road; snug under or beside the town on open grass, >= 20 px from units, rivers and cards. Permanent towns stay; others only on their spoken word (~3.5 s).
3. **Roads** = real period routes as hand-pressed double ruts (olive groove + light lip, never black lines), each rut wobbling on its own, pinching and fading; strong enough to read at full frame. NO dead ends: every road reaches a town, another road, a landing or the map edge (`ends.py` check). Roads cross rivers on painted timber bridges (burned/broken from the moment history burns them) or ferry landings with a flatboat; through woods they run in a cleared, dusty, winding lane (`crossings.py`, `masks.py`).
4. **Hills** = painted relief, no hachure rows (`hills/make_hill.py`): rough lit NW crest in olive-tan, soft SE shade and halo, colours from the grass; real size where possible (a ridge stays a ridge), battle marks on its foot/flank so the lit top stays visible.
5. **Rivers** = middle ground between Style W blue and the reference (`rivers/make_rivers.py` BLUE_MIX 0.5, WIDTH 0.65): clearly blue but softer, carved banks (shadow groove + light rim), feathered bank band, faint shimmer; the main river clearly widest (~2-3x the creeks).
6. **Ground texture** (`texture/make_texture.py`): sparse pebble clusters, a few rocks, soft dust patches and mottle, few soft specks; never on roads, rivers, towns or labels; alive, not noisy.
7. **Woods are KEPT** (owner 2026-11-10).
8. **Generals' portrait cards** (`portraits/portrait_card.js`, applied via a kit copy like `grant/tools/vx_rt_kit.js`): antique-gold bevelled frame with keyline, soft drop shadow + stake contact shadow, warm sepia photo with raised contrast and vignette, flag strip inset, ivory Cinzel 700 nameplate on warm charcoal (plate wide enough for the full spoken name), dark-wood stake; "?" mystery card and name reveal (PC.reveal) kept.
9. Layer order: basemap -> hills -> lanes -> texture -> rivers -> roads/bridges -> towns -> hatching -> units -> labels/cards. Never edit the shared kit or locked basemaps; use overlays and test-copy kits until a video adopts them.

## 2f. MAP EXTRAS (LOCKED, owner 2026-11-11: "All should be rules, drop the camps"; full test frame `research/style_tests/full/`, scene `grant/tools/s12_body_s12d_full.js`)
Adds to 2d/2e; where it conflicts, 2f wins. Backup before this: `research/rules_backup/STYLE_LOCK_before_2f_2026-11-11.md`.
1. **Generals = banners on poles** (replaces the 2e item 8 card; `research/style_tests/banners_units_camps/banners/banner.js`, pinBanner + BN.reveal): rope-wrapped pole with a cream name plaque, rope crossbar, cloth banner in the side colour (Union blue + gilt eagle finial, Confederate red + spear finial) with the sepia portrait (2e card treatment: raised contrast, no duotone), streamers, lower pennant with the national flag of the date (US 34-star until 3 Jul 1863, 35-star from 4 Jul; Confederates ONLY the Stars and Bars, never the battle flag or Stainless Banner), soft ground shadow, gentle timeline-driven sway; "?" mystery banner + name reveal on the spoken name (scale pop ~1.2). Placed on a side stake off the action, >= 20 px from houses/labels, where the general really was. While banners are up, hide the big nation flags (one flag per side on screen).
2. **More units, each type** (Style W boxes kept; the block-formation test is REJECTED): each army shown as several boxes (brigades/divisions), max ~12 per side, spread in shallow arcs, lines >= ~60 px apart, >= 8 px around echelon marks. Symbols in the box: infantry X, cavalry single slash, ENGINEERS = white GEAR (owner), artillery = the kit's existing gun/battery box (owner), supply = wheel. Echelon marks II / X / XX / XXX as before. Units on the bank/place where they really were on that date.
3. **Battles shown as action**: a battle mark lands on its spoken word; a defeat/rout is a short move (retreat across the bridge, the bridge burns, captured units fade fast ~0.4 s), never a static half-faded box.
4. **River names** (`research/style_tests/more_life/living/river_label.js`): carved italic EB Garamond along the river's own curve, beside (not on) the water, only on the spoken word, ~3.5 s, >= 20 px from units; replaces a duplicate battle-name label.
5. **Living map** (`research/style_tests/more_life/living/living.js`): subtle cloud shadows (~10 %), water streaks along the flow, dust behind marching columns, time-of-day light as a broad gradient (morning / afternoon / dusk / night, reusing the kit values), never a spotlight; deterministic when seeking.
6. **Weather** (`research/style_tests/more_life/weather/weather.js`): rain / mud / snow / fog ONLY where FACT_NOTES confirm it (e.g. Fort Donelson snow; Fort Henry mud; Shiloh night rain; Fredericksburg morning fog); clear otherwise. Visual only, no new sounds; units and labels stay readable.
7. **Dropped by the owner (do not use):** camps/wagon parks/depots (2026-11-11), farms and fields (2026-11-11), block-formation units (2026-11-10).

## 2g. STYLE W BORROW LOOK LOCK (owner 2026-11-28; lock v2 = r22, owner 2026-11-30: "Ok lets do it")
The approved test r22 (`research/style_tests/stylew_borrow/stylew_borrow_test_r22_share.mp4`) is THE reference for Style W films built
with `--borrow`. Lock v2 includes the clouds and the opening, which are now approved. Locked, all as the `--borrow` default:
- the opening dive: the gm3d v6 3D world, clouds and dive over the film's own map; the r22 seam with the plaque tracked onto the 2D plate;
  the block is `dive_v6copy/`, and a film supplies only its maps, target, times and overlays;
- the 3D films' engine gun smoke (muskets PPU 60, per-muzzle haze + r15 tongues / white bursts on the shot frames; cannon r15 fireball +
  5-lobe cloud drifting away from the target + impact dust) and musket auto-aim;
- hit / wipe-out / rout, the focus light circle, the wax-seal timeline, the parchment ledger, the 3D gold title;
- the r14j/r15 mix.

**HUD for borrow films:** the owner chose the pocket-watch date plaque and THE ARMIES key, as in r22. In these films they replace the black
date plate and the top-right side-colour key, so they are not "missing". The r13g dive, the r16 painted (`--paint`) and r17 (`--cloud3d`)
clouds and the r15-only smoke are superseded and not for films. Rules, golden frames, building blocks, the pilot-first rule and the
backlog: `research/look_lock_stylew/LOCK.md`. Gate: `research/look_lock_stylew/tools/check_look_lock.py`. It must print LOOK LOCK OK and
pass the lint (build_scene.py runs it on every `--borrow` build), and `--mp4` must pass on every render (dark frames, flash sync). Only
the owner changes the lock: an approved test, then a new lock version.

## 2h. UNIT BOXES: BIGGER, VERMILION + NAVY (LOCKED, owner 2026-12-23: "Lets go with b then")

The owner on the Kings Mountain test stills: "these boxes are kind of too small and their color are not right. Maybe using another shade of red and blue." Shown three pairs on one sheet (`research/style_tests/unit_boxes/unit_box_options_2026-12-23.jpg`), the owner picked B. Where this conflicts with 2d-2g on box size or colour, 2h wins. Films already made keep their boxes.

1. **Size: 1.5x the r22 size.** A battle box is about 71 x 45 px on a 1920 px frame (it was about 47 x 30, 2.4 % of the frame width). Do not go to 1.8x: neighbours touch in tight formations. Check on a still that neighbours on a line do not touch.
2. **Colours:** red side **#d4472f** (vermilion; was about #aa0828), blue side **#1e3f94** (navy; was about #2e4bac). The hero is still blue and the enemy red.
3. **Edge:** cream **#f6eeda**, about 3 px at this size, a cream cross (the type symbol in cream), and a soft dark drop shadow so the box lifts off the map.
4. **Why (measured on the stills):** the old red and blue had almost the same brightness as each other (contrast 1.02) and as the green ground (about 1.2), so only the hue separated them. With B, red is lighter than the ground and blue darker: 1.46 and 1.48 against the ground, 2.16 between the sides.
5. **One setting everywhere:** every unit box on overview and battle maps, THE ARMIES key / the side colour key, trails and prisoner columns use the same size factor and the same two colours.
6. **Status of the code (2026-12-23):** the setting exists only in the Kings Mountain test (`kingsmountain_test/units.json` + `kingsmountain_test/tools/apply_units_km.py`, branch `claude/test-kings-mountain`, applied to copies of built scenes). It is NOT yet a kit setting. The next film ports it into the kit (`marion/kit`) as one setting. Until the look-lock goldens are renewed with the owner's approval of that film's stills, `check_look_lock.py` will flag box size and colour: report those lines as expected, never edit the lock to make them pass.

## 2i. THE V9 LOCK: THE WHOLE FILM LOOK FROM NOW ON (LOCKED, owner 2026-12-23: "The v9 should be a lock one now and make sure no future vidoe get it wrong")

**Kings Mountain test V9 is the locked reference for every new film.** It is the mix the owner built up over tests V3 to V8, with the two things V8 got wrong put right. Where an older section conflicts, 2i wins (2i > 2h > 2g > 2f > 2e > 2d > older). The battle itself is unchanged: it is still the Style W borrow look of 2g, with its own check.

**What the owner said, in order (keep these words; they are the rule):**
- V3: "I like the movement... I like when you read from a report... The only thing that would not draw the viewers is the map. I like our current maps... an overview of our current maps to see each time and then dive, like we have that cool dive to see the actual battle, then returning... going back to the overview map and mentioning the other place." + "keep the elements of the new look."
- V5: "you have to put a symbol on the map for the towns... there is an empty space in the corners, maybe filled with something relevant."
- V6: "you should keep the portrait on a pole too of the commanders."
- Kit: "We have license for every thing adopt the best thing for us even with lots of time to render."
- V8: "it lacks sound effect at the beginning and the transition from the globe to the maps should be a dive."

**What every film must have (the lock):**
1. **The title from space, with sound.** The kit's Orbit title over the globe, each title word landing on its spoken word. The opening is never voice and music only: real recorded effects under it (a low bed under the globe, a hit on each landing, a rise into the dive, wind through the cloud, a soft landing). Never synthesized sounds; the battle's locked sounds are not touched.
2. **Globe to map is a DIVE.** From the globe the camera drops toward the place, goes through cloud (our v6 cloud dive) and comes out on OUR map. No bloom to white, no white flash, no dissolve between two framings. The drop is aimed at the real place.
3. **The home view is our painted map lying on the desk** (the kit's 3D desk with our sheet as the print; the drawn desk only as a fallback): town symbols on the map, no empty corners, the camera travelling over the sheet, pins and thread, slips, counters, readings from real reports with the passage marked.
4. **Into each battle by the cloud dive, back out by the rise** onto the same desk view; the next place is named from the desk.
5. **In the battle:** the new look's date slip and side key, the 2h unit boxes, commanders as portrait banners on poles (authentic likenesses only; a faceless name banner where none exists), the flags of the date (Confederate side: the First National only).
6. **Joins are moves, not cuts of convenience:** every join between a kit shot and our own shot is shown as a group of frames on the proof sheet and must read as one continuous move.
7. **On the word:** every title, pin, card and counter lands on its spoken word (the land check sheet), as in V9.

**What V8 got wrong, so no film repeats it:** a silent opening (voice and music only); a bloom to white from the globe to the map; a dissolve between two different desk framings at 10.5 s; no wind on the dive; a place name cut by the frame edge on the desk shot; a card landing 5 frames early.

**How it is enforced (same pattern as 2g):**
- `research/look_lock_v9/LOCK.md` holds the exact recipe (shot list with times, the kit commands, the dive block, the sound list with levels and sources, the joins, the grade) and `research/look_lock_v9/v9_reference_sheet.jpg` the reference frames. The reusable opening is in `tools/first_light/opening_v9/`.
- **`python3 tools/check_v9_lock.py <film>` must print `V9 LOCK OK` before a film is assembled and again on the finished film.** It fails a film whose opening has no effects, whose globe-to-map join is not the dive, or that has a white flash there.
- Every new film brief (`research/START_BATTLE_*.md`) names this section in its first lines. A brief without it is a wrong brief.
- The film itself is not in this repo (it contains kit renders): the owner has it, and the still sheet is the reference here. Kit files, kit renders and clips never go into the repo; each film session renders its own kit shots in its own container.

**Status (2026-12-24):** the lock files are on `main`: `research/look_lock_v9/LOCK.md`, the reference sheet, the critics' reports, `allowed_flags.json`, the opening block `tools/first_light/opening_v9/` and the gate `tools/check_v9_lock.py` (PRs #227, #228 and the one that wrote this line). V9 final scored 8.5 (picture) and 8.5 (timing, text, sound) from the two critics, no must-fix; what is not perfect is listed in `kingsmountain_test/NOTES.md` (V9 section). The choices the test session made itself and that await the owner's word are listed in `kingsmountain_test/OWNER_DECISIONS.md` (30). Kings Mountain #30 is the first film under the lock.

## 2j. THE HOME MAP: ONLY THE IMPORTANT PLACES (LOCKED, owner 2026-12-23: "Yes the film shoud take the new look")

The look of the map that lies on the desk (the home view of 2i). The battle maps are not touched: they stay the 2g look. Built as a picture first, run through two critic agents for six rounds (5.5 and 6 up to 9 and 9), then approved by the owner for Kings Mountain #30. Reference, script and the round-by-round record: `research/style_tests/map_six_places/` (`out_whole_sheet_2700.jpg`, `out_closer_view_1920.jpg`, `make_map.py`, `README.md`).

**What the owner said, in order:** "Looks crammed with names, tall names everywhere. Can you make it more professional?" / "they're overcrowded with names. Maybe put only the important names. And the important places maybe." / "The names are readable. They're not cluttered. And adding rivers was a great idea... add the symbols of the big towns... and the roads too. The roads between these towns." / "the towns look exactly the same. You just played with the scale. No, they should be different." / "run it to the critics till we achieve 9 out of 10" / "Yes the film shoud take the new look".

1. **Only the important places.** A handful of names (six on the Carolinas sheet), in one quiet lettering colour with a tight dark halo, sized by rank; the battle is the one red ring. Every other place stays unnamed. Names still follow 1c: in the film a name comes on its spoken word.
2. **Rivers stay** (they give the sheet its texture), unnamed unless spoken.
3. **Painted towns, each one different,** drawn by plan at an honest house count for the date (`research/style_tests/roads_towns/towns/make_town.py` with `road_lines` and `lobes`); never one symbol at several sizes.
4. **One joined rut-road network from a sourced trace** (light bed, two ruts, soft edge). Nothing is bent toward a marker; a road passes where its source puts it. A road through a wood cuts a lane with an inked edge; never erase a whole wood for a road.
5. **Crossings are checked against the date:** where the big rivers were forded, the road bed stops at each bank and the river runs through; a creek passes under the road. No bridge that did not exist.
6. **Borders of the date, whole,** from the researched line, as light dashes on the base's own dash rhythm, broken at a marker. Never run a border on past where the researched line goes; check a faint line in the base against the researched lines before erasing it (the "ghost road" south of Charlotte was the border's notch).
7. **The battle does not sit on flat ground** when it was fought on a height: a small painted ridge in the manner of the base relief.
8. **A key plate in an empty corner** (title, what the line kinds are, a scale bar), in the channel's plate style, clear of the main name. It also fills the empty corner the owner pointed at on V5.
9. **Everything painted on the map is one size in every view** (roads, lanes, routes, borders, towns), so nothing pops when the camera pushes in; only names and markers follow the view.
10. **The base says nothing false and implies nothing false:** story routes (a march, the prisoners' road) are the film's own overlays on their words; a printed road must not stand in for them.

**THE RECIPE: how the home map is made for every film (LOCKED, owner 2026-12-25: "lets make them in style lock").** The owner saw that the pipeline's test film had a bare desk map ("the map is not like the first film... we created the map here through critics. We achieved 9 out of 10... create rules to remake it... Then we'll try to lock it"). The rules below were taken from the six critic rounds, proved on a new battle (the Carolinas in January 1781, the Cowpens as the ring: two fresh critics, 7.5 and 8 up to 8.5 and 8.5 with the reference at 9), and approved. Full text, the worked example and its inputs: `research/style_tests/home_map_rules/` (`RULES.md`, `compare_sheet.jpg`, `cowpens_inputs/`). **`python3 tools/check_home_map.py FILM` must print `HOME MAP OK`** (a gate of `tools/pipeline_check.py`); then the still (`tools/film_maps/show_home.py`) is looked at beside the reference and scored by two critics. The base painting is never touched (2k): the rules choose the window and what is laid on it.

- **R1. The home map is its own map, `home`, with the zoom 9 recipe** (`maps.json`: zoom 9, `smooth` 2.2, `relief_as` `carolinas`; `places.py`: `_Z9`, woods 0.54). Never the dive's zoom 11 map: at zoom 11 the country has few rivers and thin woods and the sheet comes out bare.
- **R2. The home view is the middle 1800 x 1145 map px (about 450 x 290 km).** The map's centre is chosen so the story's places fill it: every named place between 8 % and 92 % of its width and 10 % and 90 % of its height, the battle in the middle 60 % of the width, names on both halves, no road running along an edge, one corner empty for the key.
- **R3. Every river of the region is named** in `places.py` (fewer than 20 is a bare sheet). No reservoirs.
- **R4. Five to seven printed names.** The battle's name at rank 1.30 (`size` 240), towns 185, lesser places 165. Any other spoken name is `"hidden": true` and lands on its word. A name never lies on a road, a junction, the border or a river mouth.
- **R5. At least three painted towns, each a different picture, each drawn as it was on the date** (one line per town in `desk/towns_2j/make_towns_2j.py` with house count and source). A fortified post gets its palisade, open only where a road passes, hugging the houses, the woods cleared under it; two posts of one kind are drawn the same way. A town on a big river stands beside the river, never over it (`dx`, `dy`, `why`). A camp, a ford or a pasture is a dot, on its own bank.
- **R6. One joined road network from sourced traces** (`research/ROADS_home.json`; no source, no road). Every painted town is on it or says `"no_road": "why"`. No road ends in the open. Nothing is bent toward a marker; a trace that contradicts its own source note is corrected inside its accuracy with a `fix` line; a road that reads as an error is left out and written in `_not_drawn`.
- **R7. Crossings checked against the date** (`big_rivers`: the road bed stops at each bank; a bridge only with a source). **R8. The border of the date, whole.** **R9. A small painted ridge only when the battle was fought on a height.**
- **R10. The key plate in an empty corner of the home window,** about 30 % of its width (`k` 0.95), clear of every name and town; title = region and year; rows = only the line kinds printed; the scale measured (`px_per_km` = 1000 / metres per map px). Whole-sheet views use `sheet_nokey.jpg`.
- **R11. One size** (`fs` 1.0, `town_k` 1.0); only names and markers follow the view (whole view at 2700 wide: names 103 px at rank 1.0, ring radius 41; closer view at 1920 wide: 60 and 29).
- **R12. Nothing false:** story routes are the film's overlays; a road with no sourced trace is not drawn.
- **R13 to R15. Proof in this order:** `make_maps.py FILM home` and `MAP LOCK OK`; `HOME MAP OK`; the still beside the reference; two critics (map design; viewer and history), each 8.5 or more before any scene uses the sheet.

**Known and left as it is** (the painter's behaviour, the same in the approved reference; `desk/sheet2j.py` is part of the locked painter, so a change needs the owner): border dashes are dim under woods, a dash greys where the line crosses a road in a wood, the key's row lettering is as tall as its title, the "Road" swatch is flat stripes. **What a film still does by hand:** choosing the places, a source for every point, tracing the roads from a period map (for the Cowpens: the Green River Road, without which the ring is joined to nothing), one line per town.

**Status:** Kings Mountain #30 was delivered before this recipe and stays as delivered (its sheets are the look the recipe was taken from; `kingsmountain/pipeline.json`, `home_accept`). The V9 reference film still shows the earlier sheet; for the home map, this section is the rule.

## 2k. THE MAP LOCK: THE KINGS MOUNTAIN FILM'S MAPS ARE THE DEFAULT (LOCKED, owner 2026-12-24: "Can you lock that style in main and make it the default")

**What is locked.** The maps of the Kings Mountain film #30 as delivered: the battle map (`kmridge`, the 2g look: our green, wood clumps on
the slopes, the bare ridge, painted relief) and the desk sheets (`kmwide`, `carolinas`, `east`, the 2j look). Look at them before making any
map: `kingsmountain/build/maps_proof.jpg` (every baked map), `kingsmountain/build/sheets/h3_proof.jpg` (the battle),
`kingsmountain/build/sheets/sheets_2j_proof.jpg` and `desk_a_boxes_proof.jpg` (the desk).

**Why.** On 24 Dec the owner asked for the battle to look as good as the desk map. Three attempts to repaint the battle map (a new
ink-and-wash painter, a re-assembly from kit pieces, the orchestrator's own repaint on the survey relief) were all worse than the film's own
map. The owner: "Stop. I mean, the old one that's actually in the film are better." "You made those and you couldn't make it again." The
film's maps were never painted: they came out of one recipe run on real data. The failure was not running it.

**The recipe (the only way a map is made).** Checked 2026-12-24 by running it on an empty checkout. **For a new film start at `tools/film_maps/README.md`** (clone, windows, places, run,
check); one command runs all steps below in this order and writes the bake record: `python3 tools/film_maps/make_maps.py FILM [MAP ...]`. For Kings Mountain itself first
`bash kingsmountain/tools/clone_pipeline.sh` (git holds only our own files; the painter comes from `littlebighorn/`) and `pip install scikit-image` (not in `setup.sh`).
By hand, in the film's folder, per map (`<m>`; windows: `maps.json`):
1. `python3 tools/bake.py <m> LAT LON ZOOM 2.0` -> `assets/<m>.jpg`, `<m>.json` (the projection); `LIFT=1 python3 tools/bake_hd.py <m>` -> `<m>_hd_lift.jpg`, `assets/src/<m>_hd_elev.npy`;
   `python3 tools/make_land.py <m>` -> `<m>_land.png`. Relief from the open elevation tiles on AWS (they end at zoom 15). The battle map only: `python3 tools/fetch_3dep_km.py <m>` puts the
   USGS 3DEP survey into the `.npy`. (`tools/bake_km.sh` = these steps for this film; it does nothing when `logs/<m>.done` exists.)
2. Rivers -> `kit/data/rivers_<m>.json`: `python3 kit/fetch_rivers_gpkg.py CACHE get HU4 ...`, then `... CACHE map <m>` (USGS bulk files). `kit/fetch_rivers.py` asks the NHD map service, which failed
   every query on 23 Dec: use the bulk files. Zoom 7: then `kit/fetch_rivers_ne.py <m>` (Natural Earth, also writes `ne_lakes.json`). Zoom 9 / 7: then `kit/smooth_rivers.py <m> 2.2` / `1.4`,
   once. Last `kit/river_lines.py` -> `river_lines.json` (the river names). **The river file is part of the map: commit it.**
3. `bash tools/make_w_all.sh <m>`: `kit/make_w.py` -> `assets/<m>_w.jpg`, `_w_close.jpg` (ground, wood clumps, pines); `kit/make_m.py` -> `<m>_m.jpg`, `_m_close.jpg`, `_m_{water,land,swamp}.png`,
   `kit/data/masks_<m>/`. A failure is only a FAIL line: read `logs/w_<m>.log`.
4. Maps with a border: `python3 tools/draw_border_km.py <m>`, before step 5.
5. `rm -f build/relief_src/<m>_m*.jpg`, then `python3 tools/relief_km.py <m>`: painted relief into `<m>_m.jpg` and `_m_close.jpg`. It starts from its own copy of the flat map in `build/relief_src/`;
   without the `rm` a second run paints the OLD map. Its settings are per scale (`RELIEF_AS`).
6. After all maps: `tools/map_slots.py`, `tools/places_md_km.py` -> `kit/PLACES.md` (places are live labels from `research/GEO.json`; no name is baked), `tools/maps_proof.py` -> `build/maps_proof.jpg`. LOOK at every map.
7. Dive art, by hand: `marion/assets/kmwide_m.jpg`, `kmwide_m_close.jpg`, `km14_m.jpg`, `km14_m2.jpg` (= km14's close look). In this film `assets/kmwide_m*` and `km14_m*` are COPIES of those committed
   files, which the test film baked from the river service of its day; that river file is lost, so these two pictures cannot be baked again, only copied.
8. Desk sheets: `python3 desk/make_sheet.py <m>` (the 2j pass, reads `desk/places_<m>.json`) -> `desk/sheets/<m>/`; it empties that folder first, so `... <m> --no-key` (the sheet without its key plate) comes after it. By hand before it:
   the road traces from a period map (`research/ROADS_carolinas_B.json`) and the painted towns (`desk/towns_2j/make_towns_2j.py`). Plates: `kmwide` from `marion/assets/`, `carolinas` and `east` from `assets/`.
9. The 3D desk plates (`desk/README.md`, "Plate mode"): `desk/plate_tools/render_plates.py` with Blender and the licensed kit, both outside git; `tools/desk_rq_km.sh` then renders the scenes on them.

**Does it repeat? (2026-12-24)** Yes, exactly, from the same inputs: every random number has a fixed seed. Run on an empty checkout with the film's recorded river files, the three baked maps (`kmridge`, `carolinas`, `east`), all masks and the three desk sheets came out **byte
for byte identical** to the film's (`kmridge` against the map in the film: mean difference 0, max 0, 0 % of pixels; the elevation, survey and river downloads were also unchanged). The one input that does not repeat is the river
FILE: made again with today's `fetch_rivers_gpkg.py` (changed after `kmridge` was baked) it has other vertices (the same streams, 0.015 % of the water mask differs), and because the woods are placed around the water every clump
moves: mean difference 10 of 255, max 111, 23 % of pixels differ by more than 20. Same look, other trees. So `kit/data/rivers_*.json`, `ne_lakes.json`, `maps.json` and `maps_record.json` are in git with the film.
**A new film** gets the same look with its own woods: after its first run the river file is fixed and every later run repeats exactly.

**Never.** Paint a map by hand. Write a new map painter or a new tree, relief or ground style. Restyle one map to "match" another. Put
the battle on the desk (the film dives INTO the battle; the battle map fills the frame). Change the smoke (the owner paid to perfect it).

**If the owner asks for a map to look better:** keep the film's own baked map and change the smallest thing possible, one thing at a
time, shown as ONE before-and-after picture from a real frame of the film. The first thing to try for "more like the desk" is the desk
scenes' boxes on the unchanged battle map, then the 2j pass run on the unchanged bake. No new painting.

**Enforcement.** Every new film brief names 2k in its first lines beside 2i and 2j. The map agent's report lists each map with the
command that made it. **`python3 tools/check_map_lock.py FILM` must print `MAP LOCK OK`** before the scenes are built and before assembly (`--deep` once, before delivery). It fails when the painter code is
not the locked one, when a file of the chain is missing or is not the recorded one (`FILM/maps_record.json`, written by the chain, never by hand), when a map picture has no record, when a scene shows
another version of a map, or when the proof sheet is missing. It cannot see a flat map that was painted over and then recorded: LOOK at the proof. `research/style_tests/battle_map_refs/` is closed: a record only.

## 3. Sound effects (locked files and levels)
Rule: every visual beat has a sound, and **the boom is always on the impact** (launches are quiet). **Aircraft sounds only when an aircraft is on screen** (owner 2026-10-06): never a plane/jet/heli sound over parachutes or an empty sky; give `K.aircraft` the sound (its default) or show the planes. Levels are dB in `sfx_mix_lib.py`:

| Kind (`SFX(kind, t)`) | Sound | Level | Min gap |
|---|---|---|---|
| impact (shells, mortars landing) | real distant artillery `cand3_hit`, `cand1_hit` | -7 | 0.25 s |
| explosion (bombs, big blasts, `K.impact` r >= 20) | real distant explosions `cand2_hit`, `cand4_hit` | -4 | 0.20 s |
| fire (gun launch) | `gun_fire` | -24 | 0.35 s |
| mortar (launch) | `mortar_thump` | -24 | 0.30 s |
| jet | `jet_flyby` (roar + Doppler, loudest mid-flight) | -11 | 1.2 s |
| prop (turboprop / transport) | `prop_flyby` = Mixkit "Low airplane flying over" (owner pick "sound B", 2026-10-06; replaced the old prop sound) | -13 | 1.5 s |
| heli | `heli_flyby` (rotor thumps) | -14 | 2.0 s |
| missile | `missile_launch_hit` | -9 | 0.8 s |
| hit | `hit` | -8 | 0.5 s |
| whoosh (zoom) | `zoom_whoosh` (Mixkit "Cinematic tunnel reverb woosh", deep, reverb tail; owner pick 2026-09-30) | -12 | 0.5 s |

**Zoom / transition sound (owner 2026-09-30):** only on the BIGGEST camera moves (the hook dive, the flash-forward cut, the
hook zoom-out). No zoom sound on ordinary camera moves, arrows or commander badges (badges slide in silently). The sound is
`zoom_whoosh.wav` (owner picked it from 3 rounds of tests; Mixkit Sound Effects Free License, no credit needed), checked by the sound lock.
| mg | `mg_burst` | -18 | 1.0 s |
| tick (counters) | `counter_tick` | -20 | 0.12 s |
| static (radio) | `radio_static` | -21 | 3.0 s |

`K.impact`, `K.gun` and `K.aircraft` call `SFX()` automatically, so scenes get the right sound without extra code.

## 3a. THE BATTLE SOUNDS (owner's favourites, locked 2026-09-30; enforced by `tools/check_sound_lock.py`)
Hear them in `reference/style-reference-30s.mp4`. Every session must use exactly these; the build STOPS if they change.
| On screen | Code (does the sound automatically) | What you hear |
|---|---|---|
| Field artillery / mortars firing | `K.gun` (or the scene's `shoot()` helper) | quiet launch thud (-24 dB), never a boom |
| **Artillery shells landing** | `K.impact` r < 20 | **real distant-artillery boom** (cand3 / cand1, -7 dB) + fireball + smoke + small shake |
| **Ships' guns firing** (e.g. HMS Arrow) | same `K.gun` -> arc -> `K.impact` from the ship's bow | quiet launch, **same real artillery boom on impact** |
| **Planes bombing** | **`K.bombRun({ pts, t, bombs: [[x,y], ...] })`** (one line: jet + bombs 0.25 s apart + **SCREEN SHAKE** on the first bomb) | jet roar with Doppler (-11 dB), then **real distant-explosion booms** (cand2 / cand4, -4 dB) + **camera shake** |
| Jets / turboprops / helicopters | `K.aircraft` kind `jet` / `turboprop` / `heli` | engine flyby loudest mid-flight (-11 / -13 / -14 dB) |
| Aircraft shot down | `K.aircraft({ down: t })` | engine sound, then crash fireball |
Rule: **the boom is always on the impact.** **Bombing always SHAKES the screen** (first bomb of every run, strength 5; every big explosion shakes 6, shells 3). Never set `shake: false` on a bombing run, **and never switch the shake off on shell hits or explosions either** (owner 2026-10-03: every shell that lands shakes, also every shell of a volley; the O.P. Smith video lost it in 4 scenes this way). Leave `K.impact` at its default shake. Examples to copy: ship + field-gun barrage `goosegreen/scenes-src/move1.js`
("the barrage"), bombing run `move3.js` ("the Harrier strike").

## 4. Music (locked)
- Kevin MacLeod (incompetech.com, CC BY 4.0), in this order: **"Long Note One"** (hook + move 1) -> **"Wounded"** (move 2) -> **"Long Note Two"** (move 3) -> **"Anguish"** (ending).
- Build: `python3 tools/make_music_bed.py` (fits each track to its chapter, 5 s crossfades, -20 LUFS, 3 s fade-out).

## 5. Mix levels (locked, in assemble_full.py / make_clip.py)
- Music `MUSIC_VOL = 0.08` (owner 2026-09-30 chose option C of a 0.18 / 0.12 / 0.08 test; the reference clip still has the older 0.18 music), 2 s fade-in, 3 s fade-out.
- Music ducked under the voice: sidechain threshold 0.03, ratio 6, attack 20 ms, release 400 ms.
- SFX ducked lightly under the voice: threshold 0.03, ratio 3, attack 10 ms, release 300 ms.
- **Sound effects at FULL level** (no overall SFX volume cut), as in the newest videos (Rokossovsky #8 to Meade #12). Owner 2026-10-26: "use the option the newest session is using". The -4 dB cut (`SFX_VOL = 0.63`, owner 2026-10-14) applies to the **Goose Green remix only** and stays in `goosegreen/tools/` and its sound check; don't copy it into new videos.
- Limiter 0.5, then two-pass loudnorm to **-14 LUFS**, true peak -1.5 dB, LRA 11. Audio AAC 192k.
- Sound-only changes never need a re-render: `python3 tools/assemble_full.py --audio-only`.

## 6. Voice, hook, thumbnail, description
- **Voice (DEFAULT, owner 2026-12-25: "lets make this engine the default one"): THE DOCUMENTARY VOICE** = Chatterbox text-to-speech (MIT, free) speaking from the voice A sample, phrase by phrase from a direction sheet (`FILM/audio/voice_lines.txt`): calm narrator (0.40 to 0.45), heavy lines a little more (0.50 to 0.60), only spoken quotes acted (0.75), whole sentences, stops of 0.7 to 1.2 s between sentences and 1.6 to 1.9 s after key facts, 3 % lower and slower. Reference `reference/narration/documentary_voice_reference.mp3`; rules, commands and what goes wrong: `tts/DOCUMENTARY_VOICE.md`; tool `tts/narrate_doc.py` (`plan`, the director's pass, `voice` -> `DOC VOICE OK`), then the owner listens. It replaced voice A because the owner found the Kings Mountain voice had no stops and no emotion.
- **Voice A (the default from 2026-10-06 to 2026-12-25, now the FALLBACK):** voice A = the Kokoro am_michael narration converted to the owner's reference voice with `tts/convert_voice.py` (ref `tts/voices/owner_ref.wav`, sample `tts/voices/test_A_chatterbox.mp3`; setup `bash tts/setup_clone.sh`). Same pacing and timestamps as the Kokoro take. **Option 2 (fallback only, or when the owner asks):** the plain Kokoro am_michael narration.
  Steps: `tools/narrate.py` (am_michael) → `audio/voice.wav` + `timing.json` → `/home/user/cb-venv/bin/python /home/user/battle-maps/tts/convert_voice.py audio/voice.wav /home/user/battle-maps/tts/voices/owner_ref.wav audio/voice_owner.wav` (~15-20 min per 18 min) → mix `voice_owner.wav`.
- Hook: formula in HANDOVER section 1 (stakes-first line, flash-forward, change every 3-5 s, SFX on every beat).
- Thumbnail: **THUMBNAILS: RESET (owner 2026-12-31: "delete these rules about thumbnails and recreate them again because I don't like these ... These look cheap.")** Every earlier thumbnail recipe is retired (Back Door, Grand Maneuver, the contradiction-word rule, the vidIQ battlefield + red banner, the TG formula, the colour rule). Backups: `research/rules_backup/*_before_thumb_reset_2026-12-31.md`. New rules are being rebuilt through owner-approved test rounds in `research/thumbnail_reset/`; until the owner approves a new recipe there, no thumbnail recipe is locked: make options and let the owner pick.
- Description: copy the layout of `goosegreen/build/youtube_description.txt` (chapters, sources, map/music/SFX/image credits), but with **NO links at all** (owner rule 2026-10: new channels get flagged as spam; write "licensed under Creative Commons Attribution 4.0" instead of the URL). Full rules: `research/PACKAGING_GUIDE.md`.

## 7. Tried and REJECTED (don't offer these again)
- **A repainted or newly styled battle map (2026-12-24):** "the battle in the desk map's paint" tried three ways (a new ink-and-wash painter with side-view trees; a re-assembly from kit pieces; the orchestrator's repaint on the survey relief), and the battle staged on the 3D desk. The owner: "the old one that's actually in the film are better". The film's baked maps are locked (2k). Do not offer a repaint again.
- Voice: Chatterbox text-to-speech cloning (`tts/clone_voice.py`, pacing off); Seed-VC conversion (B: ~4 h per video on CPU, not preferred by ear).
- Opening on a photo.
- Synthesized artillery booms (replaced by real recordings).
- The `sfx/candidates/bombs/` clips (owner disliked them).
- Loud gun-launch sounds / boom at launch instead of impact.
- Bright, fully saturated front lines; tint spilling onto sea or distant land. (Faded territory is also out: since 2026-10-05 territory is strong, see section 2.)
- Two-coloured lines behind the front.
- Globe / cloud-dive openings and 3D tilted maps (owner 2026-10-06: open on the flat 2D map). Village-level labels, big labels, modern merged town names, emblems over the sea or fading away.
- Simple flat aircraft icons, drone-like twin-boom transports, planes that stop in mid-air (exception: the glowing C-47 `c47g` is the approved WW2 plane symbol).
- NATO dot/oval artillery and oval tank symbols (silhouettes chosen).
- Music at 0.35 (too loud).
- Map trees as dots, spheres or one fused clump; trees scattered everywhere / data-accurate forest cover; orange saturated relief ("cartoonic"); country names under flags; captions/labels that stay on screen for 10+ s; territory colours that switch off in one frame (all owner 2026-10-31, see 2b).
- Licences: no NonCommercial / NoDerivatives (no IWM Non-Commercial, no BBC SFX). Never a fake likeness of a real person.
- **NO TREES (owner 2026-11-01, Grant #16 review: trees were distracting, first 'main river only', then 'remove those trees'):** bake with `NO_TREES=1 FULL=1 python3 tools/ref_look_v11.py <map> 2880 1620 assets/<map>_hd_lift.jpg` (grant/tools version; `MAIN_ONLY=1` keeps only the main river's belt if trees ever come back). NO MODERN RESERVOIRS: `NO_RESERVOIR=1` (and `NO_AREAS=1` for the Cumberland/Tennessee, where the NHD river polygons are Lake Barkley / Kentucky Lake) in `grant/tools/make_detail_layers.py`; that script also normalises the USGS NHD field names (the service returns UPPER/lower case now). Rivers, creeks, ground and territory colours as before.
