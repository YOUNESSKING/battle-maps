# Stuart #25 FULL FILM r1: CRITIC B (story, sync, sound, readability incl. phone)

Judged: `stuart/build/stuart.mp4` (771.2 s = 755.2 narration + 16 s tail, 1080p30) + the 720p copy, against STYLE_LOCK 1a/1b/1c/1d,
`research/START_BATTLE_25_STUART.md`, LOCK.md 4, my pilot report and the earlier full-film critic-B reports (Wayne, Longstreet, Custer).
Method: word times from `audio/voice_owner.wav` silences (-40 dB, 0.12 s) + letter interpolation inside each paragraph (timing.json);
1 fps contact sheets of the whole film (17 sheets), 10 fps strips at 7.8-9.4, 22.4-24.8, 39.2-40.8, 207-209.4, 366.6-369, 400-402.4,
2 fps at 333-342; 640x360 phone sheet of 12 key frames; ebur128 on both masters; speech-band (300-3000 Hz) mix-vs-voice excess per
50 ms and low band (<150 Hz) at every gun / volley. Scratch: /tmp/claude-0/critB_r1/.

## STAKES TEST (mandatory)
First spoken sentence (0.0-4.7): **"In June eighteen sixty-two, the Confederacy was close to losing its capital."**
**PASS.** The date is a lead-in; the main clause names what is about to be lost (the capital). The next sentence makes it this story
(100,000 men within earshot of Richmond's church bells) and the paragraph ends on the place name "Richmond" (12.5-13.1) with the ring
pulse. Stamp LOSING ITS CAPITAL at ~3.9 on "losing". Same verdict as the pilot; the stakes pair must stay together.

## Scores
- **STORY + SYNC: 8.0 / 10**
- **SOUND + READABILITY: 8.0 / 10**
- **Verdict: NO (target 8.5 both), close.** No blocker in the script: stakes PASS, no hero name before the slam (the "?" banner and
  "Lee's cavalry" key hold it to 55.75), move 1 at 1:39, every move has enemy plan + "in other words", "But... instead", ledger +
  method card + forward hook; the ending is short (56 s + 35 s recap), balanced on Gettysburg ("Historians still argue") and matches
  Custer #23 ("thrown back east of the town" = East Cavalry Field, a Michigan trooper). No Lost Cause framing. Loudness -14.1 LUFS,
  TP -1.9 dBTP (both masters). What keeps it under 8.5: two archive inserts that hide the payoff action of moves 2 and 3, a black-unit
  render glitch, an early archive label, the hook's army vanishing on its own words, an unreadable Gettysburg, a dead + wrongly dated
  opening of e-2, and a volley on the word "train". Fixes 1-3 are assembly-only (no render, no re-voice).

## Pilot-fix status
| pilot fix | status |
|---|---|
| 1 phantom 2nd boom 21.7-22.3 | **Still there** (low band -12 dB at 21.7-22.3, in the pause before "About twelve hundred"). Logged as the locked cannon sample's second report (OWNER_DECISIONS 9). Accepted as backlog, not scored again. |
| 2 army vanishes on "the Union army" | **Not fixed.** Units fade 23.4-23.6, smoke puff alone on the empty map 23.6-24.0, while "riders went all the way around the Union army" is spoken (23.7-24.5). See fix 4. |
| 3 show the twist | **Fixed.** FATHER-IN-LAW stamp on its word (52.7), gold arc off the road from COOKE to the "?" banner. Reads at phone size. |
| 4 loop trail on hook-c/d | Not done; the plaque now reads 13 June / 14 June instead of DAY 2 / DAY 3. The rewind reads by date, but "13 June" is never spoken (the voice says "the second day"). Low. |
| 5 pursuit gap + COOKE on its word | **Fixed** (COOKE 51.5 on "Cooke"; clear gap). |
| 6 promise earlier (re-voice) | Not done (logged 1a deviation; promise "all the way around" ~23.7, result "one man" 31.8). |
| 7 plaque ghost 8.6-8.9 | Still there (mirrored second plaque, ~0.3 s). Logged backlog. |
| 8 card timings | Fixed (100+, IN 3 DAYS, 1 MAN LOST on their words). |
| 9 Richmond framing | Better; city + ring inside the frame on "Richmond". |
| 10 landing boxes | Fixed (boxes at ~9.0 under the landing). |

## Sync table (on-screen item vs its word; all OK unless marked)
Hook: plaque 0.5, LOSING ITS CAPITAL 3.9, 100,000+ 9.3 (word 7.1, white-out, accepted), Richmond ring 12.6, Lee 15.9, 1,200 22.6,
100+ ~27, IN 3 DAYS ~29, 1 MAN LOST ~31.8, 13 June 33 (**unspoken**), CHICKAHOMINY 41, COOKE 51.5, FATHER-IN-LAW 52.9, "?" 53.7,
JEB STUART slam 57, THE RIDE 58, THE GUNS 67 ("with his guns" 66.5), THE HILL 74 ("hold the hill" 73.4).
Background: headline card 78.9-80.9 (raid headline over "He was a Virginian", mild mismatch); **engine-house engraving + label
HARPERS FERRY ENGINE HOUSE at 86.9, word "Harpers Ferry" 89.7 = 2.8 s early** (fix 3).
Move 1: McClellan 1:42 / 99.2, PORTER 1:48 / 108.1, White House 1:53 / 112.4, 11 June 2:07 / 126.6, Lee's order note 2:15 / 134.1,
1,200 TROOPERS · 2 GUNS 2:19 / 138.1, 12 June 2:23 / 142.3, Valley arrow 2:29 / 147.7, 13 June 2:31 / 151.3, Hanover CH 2:35 / 155.0,
1 KILLED 2:47 / 167.7, IN THE AIR 2:59 / 178.9, note 3:00 / 180.0, decision card 3:43-3:54 OK, bridge burn 4:08 / 246.3, COOKE 4:12 /
253.0, 15 June ~4:16 / 256.8, ledger rows 4:22-4:32 on their words, KEEP GOING 4:39 / 279.3, 26 June 4:42 / 282.2, MAJOR GENERAL 4:55.
Move 2: SPRING 1863 5:25, Hooker 5:27 / 326.3, Chancellorsville 5:31 / 331.1, Wilderness 5:34, Lee 5:36.5 / 336.5, Fredericksburg
5:41.7, OUTNUMBERED 5:45 / 344.7, ABOUT 30,000 5:56 / 355.9, 2 May 6:01 / 360.8, NO COMMANDER 6:24 / 384.0, Stuart enters 6:26,
NEVER LED INFANTRY 6:30 / 389.9, 3 May 6:41 / ~401, Sickles 6:53 / 412.7, Hazel Grove 6:56 / 416.0, ALEXANDER 7:01 / 421.2, guns roll
7:14 / 434.9, 9:00 7:30 / 449.7, Hooker hit 7:35 / 454.8, 10:00 7:37 / 457.3, ledger 7:50 / 470.9, MASS THE GUNS 7:57 / 477.4.
Move 3: 9,500 8:23 / 502.3, 11,000 8:33 / 512.1, BUFORD / GREGG / fords / Brandy Station on their words, 9 June 9:03 / 543.0,
"Dawn" 9:05 (said in m3-2), Late morning 9:30 / 568.5, MCCLELLAN 9:48 / 588.4, A SINGLE GUN 9:50 / 589.5, ledger 10:43 / 643.9,
HOLD THE HILL 11:01 / 660.2. Ending: 2 July 11:24 / 683.9, 3 July 11:25 / 685.5 (0.4 s early, fine), red ring 11:28 / 688.4,
6 MILES NORTH 11:46 / 705.4, 11 May 11:36 / 695.5, recap cards 12:09 / 12:11, final question 12:18 / 737.3.

## Defects (ranked) and fixes, content only

1. **HIGH, 7:41-7:49 (m2-7, assembly only): the archive insert hides move 2's payoff.** "Stuart's men met Lee's ... the two halves of
   Lee's army were one again" is the move's result, and the map action for it (Lee's line meets Stuart's at the crossroads, both
   banners) plays under the Chancellor-house photo; the viewer comes back at 7:50 with the junction already done.
   Fix `archive_inserts.json`: move the `m2-7` insert to `m2-8`, `"from": "Jackson died on the tenth of May."`,
   `"to": "went back to his cavalry."` (the still evening drift, 478.8-486; the ruins read as aftermath there). No render.
2. **HIGH, 10:23-10:32 (m3-6, assembly only): the climax of move 3 is a static portrait seen twice already.** "For hours, the two sides
   charged and counter-charged over Fleetwood Hill" is covered by the same Stuart 1863 photograph used twice in the background block
   (80.9-86.9, 92.9-99.2). The charges the scene animated are hidden, and the third use of one picture reads as filler.
   Fix: delete the `m3-6` entry from `archive_inserts.json` (the map under it already shows the charges), or move it to m3-7
   `"from": "But the Richmond papers mocked Stuart"` `"to": "stand up to him."` where a portrait fits the words. No render.
3. **HIGH (1c), 86.9 (background, assembly only): HARPERS FERRY ENGINE HOUSE label 2.8 s before "Harpers Ferry".** Fix `archive.json`
   para 5: first Stuart shot `dur` 6.0 -> **8.5**, engine house 6.0 (now 89.4-95.4, covers "Harpers Ferry" 89.7 and "John Brown" 92.7-94.0),
   last Stuart shot 6.23 -> **3.73**. No render.
4. **HIGH, 208.3-209.1 (`scenes-src/m1d.js`): black-unit render glitch on "That night".** For ~0.8 s the blue column, Stuart's banner and
   the fires turn to solid black silhouettes on the still day-lit map, then the night fades in (10 fps strip 207-209.4). It reads as a
   broken frame. Fix: start the night light at the same frame for units and map (the "start value" rule in the tag: set the unit / banner
   night tint and the map night grade on one ramp from T_NIGHT, or ramp the unit layer only after the map is >= 50 % dark). Re-render m1d.
5. **MEDIUM-HIGH, 205.6-206.0 (`m1d.js`, same render): the train volley lands on the word "train".** `V1 = 18.85` targets a 60 ms "gap"
   that is not a pause; the ripple sits on "passing train and burned" (speech-band excess +4-5 dB over the voice baseline at
   205.70-205.95). Real pauses: 204.33-204.69 (after "railroad,") and **207.71-208.25 (after "bridge.")**. Set `V1 = 20.98` (one shot +
   short ripple in the 0.54 s pause; the red train mark is hit after it) and keep the ripple <= 0.3 s.
6. **MEDIUM, 23.4-24.0 (`hook-a.js`): the Union army still vanishes on "all the way around the Union army".** Move `TOUT` to the cross-fade
   (~23.9) so the close units and Lee dissolve with the wide army coming in; if the cannon cloud lifetime is locked, fade the GL volley
   layer with the units (opacity, not lifetime). Re-render hook-a only from ~22.5 (seam-free cut inside the paragraph).
7. **MEDIUM, 11:22-11:28 (`e1.js`): GETTYSBURG is unreadable on its word.** The carved label sits under Lee's banner and a blue box ("...ysburg"
   at 682.5, and nothing at phone size). Shift Lee's banner + the box ~60 px west / up, or set the label offset clear of units, so
   "Gettysburg" reads from 681.5 to the red ring at 688.4. The ending's one famous place must be legible.
8. **MEDIUM, 11:34-11:38 (`e2.js`): dead, wrongly dated opening.** 693.9-697.5 is an empty map (no units, no change for ~3.7 s) under the
   plaque "1863", while the voice says "Less than a year later, ... eighteen sixty-four". Fix: plaque year 1864 from frame 0 (or blank
   until "eleventh of May"), and bring Sheridan's red column on at the start (it can be moving from the north edge while "Less than a
   year later" is spoken; banner on "Philip Sheridan" 697.9 as now).
9. **MEDIUM, 6:07-6:42 (`m2c.js`): night is not readable.** "Then, that night, in bright moonlight" turns the warm evening map *greener and
   brighter*, and the "3 May" dawn at 6:41 looks the same as the night (strips 366.6-369, 400-402.4). Use the night grade start value used in
   m1d (blue-grey, darker) from 367.5 and a warm dawn ramp on "By dawn" (400.8). Also adds a visible beat to the static stretch 6:33-6:41
   ("called off the night attack" -> make the pull-back of the blue boxes visible, ~40 px).
10. **LOW, 12:01-12:03 (`end.js`): 2 s of empty map on "Most people remember Jeb Stuart ..."**; and HAZEL GROVE / FLEETWOOD HILL recap cards
    (12:09, 12:11) come 14 s before those names are spoken (743.3 / ~745) and float over the ride map. Fade the red army in at 718.6, and
    either retitle the recap cards CHANCELLORSVILLE / BRANDY STATION (spoken at 726.8 / 730.1) or time them to the "One / Two / Three" line.
11. **LOW, 33-40 (`hook-c.js`):** plaque "13 June" is never spoken ("the second day"); DAY 2 / DAY 3 (pilot) matched the words. Optional.
12. **LOW, 5:12-5:16 (`sub.js`):** "Richmond" doubles into "Richmondon" during the zoom cross-fade; the bridge plaque says 1863 on a scene
    that is not dated by the voice. Optional.
13. **LOW, 559.0-559.4 (m3b):** the carbine volley in the 0.37 s pause after "artillery," runs ~100 ms into "they stopped" (+7 dB excess at
    559.35). Shift the volley start 0.1 s earlier or shorten the ripple. 446.6 / 451.5 (m2-6, +6 dB on "again and again", "a shell hit")
    are the locked cannon sample's second reports (accepted as logged).

## Sound
- **-14.1 LUFS, TP -1.9 dBTP, LRA 3.3** (1080p and 720p masters). Gate values (cannon / impact / ripples) taken as logged.
- Guns: 19.0, 66.8, 437.9-450.7 (Hazel Grove, 6 shots + 2 impacts), 590.3 / 594.9 (Fleetwood gun): all on visible guns, all at the ends of
  words or in pauses; no unseen artillery except the locked second reports (21.7, 440.6, 446.5, ~453).
- Volleys: 36.6 (pause 36.56-36.99) clean; 205.6 on "train" (fix 5); m2b / m2c / m3d / e2 ripples sit in pauses, no speech-band excess
  above +3 dB of the voice baseline; 559.35 small overlap (fix 13).
- Ambience and music sit under the voice everywhere; no dropouts at the 26 scene joins.

## Readability / phone (640x360)
Plaque, cards, stamps, method card, decision card and the final question read well. Ledgers (~6 px rows) are borderline but legible.
Banner names and THE ARMIES are tiny (locked r22 sizes, not faulted). Gettysburg label invisible (fix 7). JONES tag is half under a blue
box at 10:46 ("NES"); the Brandy ledger covers the BUFORD tag at the top edge (10:43-10:48). The First National flags under the Confederate
banners read as US flags at phone size (locked flag choice; THE ARMIES key carries the sides).

## Dead stretches (> 4 s without a new beat)
5:36.5-5:41.7 (m2a, 5.2 s), 6:33-6:41 (m2c, ~7 s; fix 9), 11:34-11:38 (e2, fix 8), 9:42-9:48 (m3c, 5 s, ring + rays only, borderline).

## Which scenes matter most (budget)
Assembly-only first (no render): **archive_inserts.json (fixes 1-2) + archive.json (fix 3)**. Then re-render, in order:
**m1d** (fixes 4 + 5), **e2** (8), **e1** (7), **hook-a** (6), **m2c** (9). `end` (10) only if a slot is free.
With 1-9 done I expect 8.5+ on both axes.
