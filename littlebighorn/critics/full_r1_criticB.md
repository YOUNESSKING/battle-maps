# Little Bighorn FULL FILM, ROUND 1: CRITIC B (story + sync / sound + readability + In The Margins format)

Judged: `build/littlebighorn.mp4` (1684.93 s = 28:05, 1920x1080, 30 fps; voice A narration ends 1668.94, then a 16 s end screen), 720p copy for
scanning. How I checked it:
- faster-whisper word timestamps: base.en over the whole film in 30 s chunks with VAD (one long pass drifted up to 2.5 s inside long segments,
  so I discarded it), plus small.en on the doubtful names.
- A script↔whisper alignment (4,254 of 4,571 words matched). Each of the 558 phrase cues in the 33 map scenes was recomputed (timing.js anchors
  + the scene's `at()` logic) and checked against the spoken word.
- `archive.json` shot starts vs their words; `full_shots.json` (496 shots, 22 ripples) vs the voice_owner envelope and the final mix.
- 10 fps motion map; ~10 contact sheets; full-res crops; ffmpeg ebur128.
- Voice A vs Kokoro onsets: median offset 0.00 s, p95 0.05 s. The conversion really is timing-identical, so scene cues built on the Kokoro
  timing are valid.

## STAKES TEST: PASS

First spoken sentence (0.0-12.8 s): *"In the summer of eighteen seventy-six, the Lakota and Cheyenne were about to win one of the greatest victories
any Native people ever won over the United States Army, and within a year, lose the land they were fighting for."*
It names what is about to be won (the battle) and what is about to be lost (the land), and it belongs to this story only. The film's promise is
spoken by 10.2-12.8 s (PASS). The thesis line "Not the battle. Everything that came after it." lands on the gold title at 85.3 s
("Not the battle" spoken at 84.86).

## Scores

| | Score | |
|---|---|---|
| STORY + SYNC | **8.0 / 10** | The format is almost textbook In The Margins and the writing is strong, honest and respectful. Three things hold it back. (1) The last minute (the payoff) runs 1-2.3 s ahead of the voice, and its four-line recap plays over an almost empty map. (2) Archive holds of 10-17 s, with one agency photo used 4 times under 3 different labels. (3) The headline cards arrive 5-9 s before their words. |
| SOUND + READABILITY | **7.5 / 10** | Loudness is on the lock (-14.1 LUFS, TP -2.0). But a musket ripple buries the film's best primary quote ("Come. We can kill all of them."). The Wolf Mountain cannon still lands on "and after a few hours" (pilot fix 5b never landed). "Saskatchewan" is misheard as "Saskatoon" by both whisper models. A legible 1876 "MASSACRED." headline sits on screen with no framing. Several text sizes are still below phone size. |

**Verdict: YES-with-fixes, round 2 needed.** The stakes line passes and nothing blocks, but both scores are under the 8.5 target. Fixes 1-7 are
what lifts them. Most are scene/archive or audio-only. Only fix 6 (Saskatchewan) needs a fixed-slot re-voice, plus a 0.9 s pause for fix 2b.

## Measurements

- **Loudness:** integrated **-14.1 LUFS** (PASS), true peak **-2.0 dBTP** (PASS, with headroom), LRA 2.7 LU.
- **Frame 0** is still near-black (luma 24 vs 92 from frame 1). Pilot fix 13 did not land.
- **Gunfire vs voice:** all 22 ripples *start* inside a voice pause (+0.04 to +0.24 s), but most pauses are only 0.4-0.8 s, so the tails run into
  the next word. Masking (mean mix excess over the voice in the first 0.5 s of the next word):
  - **k1c 220.43-221.60** (52 shots, ends 0.78 s into speech, **+13.4 dB**) over *"Come. We can kill all of them."* (220.7-222.6);
  - **k5d cannon 926.80** (+7.4 dB) over *"and after a few hours"* (927.0);
  - k1b 188.97 (+2.1 dB) over *"Gall's two wives"*;
  - k5d cannon 930.93 (+1.7 dB) over *"Few men died"*;
  - k1c 222.93 over *"He was killed"*.
  - The other ripples are clean (≤ +0.7 dB).
- **Static holds (10 fps motion < 0.25 for > 5 s):** 284.7-291.5 (ch2-1 subscribe ask over the held hill; acceptable, the note card is moving),
  538.3-546.0 (ch3-5 Fort Lincoln, empty map), **1083.7-1100.5 (CRAZY HORSE dark card, 16.8 s)**, 1658-1667 (end question card, fine). End
  screen 1669-1685 (fine).
- **Archive shots ≥ 10 s:**
  - 68.4 (10.2), 383.1 Terry report (10.7), **469.2 Tribune (12.6)**, 519.2 newspaper (10.5), 619.2 treaty (11.1);
  - **1000.0 + 1016.2 the same agency camp photo (10.6 + 13.7 = 24 s)**, 1177.0 buffalo skulls (11.6), **1241.0 Sitting Bull + Buffalo Bill
    (16.3)**, 1329.3 Reno (10.9);
  - **1345.6 Reno verdict card (14.1)**, 1369.4 Boots and Saddles (12.0), 1381.3 (11.2), 1392.5 lithograph (17.0, pans: OK), **1420.7 Comanche
    (14.6)**;
  - **1543.2 court opinion page (16.6)**, 1569.2 quote card (12.0).
- **Names (whisper base + small):**
  - fine: Lakota, Hunkpapa ("Hung papa"), Minneconjou ("Minnekonju"), Rehnquist, Whittaker, Lounsberry;
  - Oglala ("ol' glala", i.e. oh-GLAH-la): OK;
  - **Saskatchewan heard as "Saskatoon" by both models** (small.en: "Sasketschüen"): likely wrong;
  - animadversion heard as "animate version" by both: borderline, check by ear.
  - Voice is otherwise clear (93 % word match, with the misses mostly on numbers).

## Sync log: the defects only

Across all 558 cues, the median is +0.25 s (cue a hair after the word, as intended) and the mean |error| is 0.36 s. Everything not listed is
within -0.4 / +1.0 s.

| Film t | On screen | Spoken | Error |
|---|---|---|---|
| 57.4 | headline **THE SUPREME COURT AND THE BLACK HILLS / 30 JUNE 1980** | "Supreme Court" 62.54 | **5.1 s early** |
| 744.3 | ledger **THE BLACK HILLS AGREEMENT · 1876** (header) | "Remember the treaty's" 745.6 | 1.3 s early |
| 1217.4 | parchment **"I wish it to be remembered..."** (fades in during "and he said") | "I wish" 1218.6 | 1.2 s early |
| 1537.3 | headline **30 JUNE 1980 / WASHINGTON** (p-1) | "Supreme Court" 1546.4 (after "Here is the account we promised") | **9 s early** |
| ~1635 | plaque **2026** + caption **NOW: WELL OVER A BILLION** | "it is now worth well over a billion" 1635.6 | 0.6 s early (OK) |
| ~1639 | carved **French Creek** | "French Creek" 1641.22 | **≥ 1.7 s early** (seen in the frame at 1639.5) |
| ~1641 | gold glint | "found gold" 1642.7 | **~1.7 s early** |
| ~1644 | **Mount Rushmore** label + ring | "Mount Rushmore" 1645.88 | **≥ 0.9 s early (cue 2.3 s early)** |
| 1646-1656 | hatch / red box pulses for "The Lakota won... They lost... never agreed... in 1980" | 1649.1 / 1651.7 / 1654.1 / 1655.9 | **2.3-2.7 s early** |
| 1657.5 | E.final **WHAT WOULD YOU HAVE DONE WITH THAT MONEY?** | "What would you" 1658.46 | 1.0 s early |
| 37.7 | c-2 warriors draw off / village leaves | "Great Plains" 36.5 | 1.2 s late (minor) |
| 1316.4 | ch8-1 letter mark Monroe → New York | "Libbie's letters" 1315.0 | 1.4 s late (minor) |

Cause of the p-3 drift: p2's last anchors pull the cues ~1 s earlier from scene time 55 s on ([55.375 → 54.35], [68.866 → 67.85]), and inside
p-3's long sentences the character-proportional estimate runs another 1-1.5 s ahead. Re-anchor p-3 on the measured word times above.

## FORMAT (In The Margins), checked against the START §0 and study §6 recipe

| Item | Status |
|---|---|
| Cold open: paradox + numbers, ~1:00 | PASS (0:00-1:28: 268 killed, 7,000,000 acres, the Court, the thesis on the gold title) |
| ONE open loop planted (c-4) | PASS: "That money is still sitting in a federal account today. Nobody has ever spent a cent of it. Hold on to that account. We'll come back to it at the very end." (74.1) |
| Paid off (p-1..p-3) | PASS: "Here is the account we promised at the start." (1537); 8-1 ruling, $17.1M + 5 %, ~$105M, refused, "not for sale", $1.3B in 2011, "Nobody has ever spent a cent of it" mirrors c-4. **But the payoff's visual is weak and early (fix 1).** |
| 8 chapter title cards | PASS: all 8, large (96 px), alone on the opening words (90, 268.7, 429, 593.5, 791, 967.6, 1101.6, 1299) |
| End teasers, all 8 | PASS: ch1 "had no idea Custer was dead" · ch2 "still had no idea" · ch3 "It only needed them to sign" · ch4 "coming for them, in the dead of winter" · ch5 "he was coming in" (the softest) · ch6 "He was in Canada" · ch7 "how Custer would be remembered" · ch8 "It had moved into a courtroom" |
| Primary quotes + exact numbers | PASS, strong: Lame White Man, Two Moons/Garland, Reno ×3, Terry, Kellogg, Sheridan, the Herald editorial, Libbie, the 1868 treaty + art. 12, the 1876 statute, Custer's gold dispatch, Crazy Horse's left hand, Touch the Clouds, the Fort Walsh reply, Sitting Bull at Fort Buford, Whittaker, the Reno court, the Court of Claims, the 2011 Oglala leader; numbers throughout (54 hours, 710 miles, 19/24 Medals of Honor, 52 wounded, 173 lodges, 187 people, 23 witnesses, 47 kinds of firearms, 10 %, $17.1M) |
| Subscribe asks framed as research | PASS: 4:28 ("goes through the reports, the court transcripts and the letters... subscribing is what lets us keep digging", with a note card) and 21:38 ("the next stack of reports gets read too"; SUBSCRIBED button) |
| Length / padding | PASS: 28:05, ~4,570 words, no filler sentences |
| No Top-3 leftovers | PASS: no moves, method cards or "legendary tactical". "In other words" ×2 is fine. |
| Respect | Script PASS: "warriors defending their village", deaths as fading boxes, no "massacre" for the battle, Wounded Knee in two factual lines, legend kept apart from record. **On screen FAIL-ish:** see fix 5 (the 1876 "MASSACRED." headline and the "Squaws Mutilate..." subheads, unframed). |
| Ending | PASS: answers the question, ties to today (Mount Rushmore), "What would you have done?", next-film tease. |

## Pilot fixes, status

- **Landed:**
  - 3: ledger shows only spoken text;
  - 4: truth hedges;
  - 7: key subtitles never name people before the narrator does;
  - 8: DEAD / PRISON / AGENCY tags;
  - 11: plaque year-only until "twenty-fifth of June";
  - 12: blizzard;
  - 14: hatch on "took";
  - c-2 village and Custer banner.
- **Partly landed:**
  - 1: the camera moves early and the dive is in the clouds by ~7.5 s (rule ~6 s);
  - 6: readability (the stamp is still 22 px caps and the key subs 12 px).
- **Not landed:**
  - 2: no "land" visual under "lose the land" at 12 s;
  - **5b: the cannon is still on "and after a few hours"**;
  - 13: frame 0 is still black.

## Numbered fixes (most important first)

1. **Payoff p-3, 1635-1658 (SCENE p2, no re-voice).** Re-anchor every p-3 cue on the measured words: French Creek 1641.2, found gold 1642.7,
   Mount Rushmore 1645.9, The Lakota won 1649.1, They lost 1651.7, never agreed 1654.1, nineteen eighty 1655.9, What would you 1658.5. The labels
   now come 1-2.3 s early, in the film's last minute.
   The recap ("The Lakota won the battle... They lost the Black Hills within a year... never agreed to sell them... turned down the money")
   plays over a near-empty map: only hatch pulses, plus red boxes popping at the frame edges that read as stray units. Show it as action, one
   beat per line, each on its word: a ghost of the c-1 A GREAT VICTORY stamp, then the 1877 ACT OF CONGRESS seal, then NOT FOR SALE, then the
   1980 seal / $ card. Or use a 4-line ledger, one row per sentence. Drop the edge boxes.
2. **Gunfire over words (AUDIO + shot timing; 2b needs a pause).**
   (a) k1c 220.43-221.60: the 52-shot ripple buries the primary quote "Come. We can kill all of them." (+13 dB). Move the ripple into the pause
   after "He was killed in the fight." (224.1-225.1), and keep the quote dry. Also trim the k1c 222.93 ripple so it doesn't touch "He was".
   (b) k5d 926.80: the cannon lands on "and after a few hours" (+7.4 dB). Pilot fix 5b again: a fixed-slot 0.9 s pause after "The guns opened
   up," (`revoice_fixed.py` + `splice_fixed_A.py`), with the flash/boom in it. 930.93: shorten the tail, or start it 0.3 s earlier in the
   930.72 pause, so it clears "Few men died".
   (c) k1b 188.97: shorten the ripple tail before "Gall's two wives" (a quiet, human line: no gunfire touching it).
3. **CRAZY HORSE end card, 1083.7-1100.5 (ARCHIVE).** The card sits still for 16.8 s and carries the teaser lines "And there was one great
   leader of that summer left... He was in Canada." Cut the card at ~1091 ("guess or somebody else"). On "one great leader" (~1092), cut to the
   Sitting Bull Barry portrait (the c. 1883 photo, already in the film) or a map beat of the border, so the teaser points forward.
4. **Archive pacing and reuse (ARCHIVE).** Break every hold over ~8 s into two framings (detail push + pull-out), or add one quote/number card
   on its word:
   - 1241.0 Sitting Bull + Buffalo Bill 16.3 s: hold the faces, then crop to Sitting Bull on "rode once around the arena";
   - 1543.2 court page 16.6 s: zoom on the "three-fourths" passage in the syllabus, which is visible on the page;
   - 1420.7 Comanche 14.6 s;
   - 1345.6 Reno verdict card 14.1 s;
   - 469.2 Tribune 12.6 s.
   **The agency camp photo is used 4 times under 3 labels:** "LAKOTA CAMP NEAR THE AGENCIES" 1000, "LAKOTA CAMP" 1016 (24 s in total in
   ch6-2), "NORTHWEST NEBRASKA" 1077, and "LAKOTA LODGES" in ch7-3. Replace at least two uses with other PD images (Camp Robinson buildings,
   Red Cloud, He Dog, Crook, which the script lists) or a map beat. Keep one label per photo.
5. **Unframed "massacre" on screen, 459.5-469 and 470-482 / 519-529 (ARCHIVE; respect rule).** The Bismarck Tribune page shows a large legible
   **"MASSACRED. GEN. CUSTER AND 261 MEN THE VICTIMS."** while the narration talks about the telegraph. The inner pages carry the subhead
   "Squaws Mutilate and Rob the Dead". Either frame the masthead and dateline only (crop below the headline) and blur or crop out the
   subheads, or add a framing line ("the papers called it a massacre; it was a battle the warriors won"), which needs a re-voice. Cropping is
   the cheap fix.
6. **Pronunciation (RE-VOICE, fixed slot).** "Saskatchewan" (1113.4): both whisper models hear "Saskatoon" or "Sasketschüen". Add PHON
   `sæskˈæʧəwɑːn` in `tools/tts_names.py` and re-voice the slot. Check "animadversion" (1356) by ear: both models hear "animate version". If the
   "d" is lost, add PHON `ˌænɪmædvˈɜːʒən`. Do both in one fixed-slot pass with 2b.
7. **Headline cards before their words (ARCHIVE).**
   - c-4 57.4: "THE SUPREME COURT AND THE BLACK HILLS" comes 5 s before "Supreme Court" (62.5). Let the headline enter on "a hundred and four
     years after the battle" with only the date "30 JUNE 1980", and add the words on "The Supreme Court". Or shorten it so it starts ≤ 0.3 s
     before 62.5 and open on the Black Hills photo instead.
   - p-1 1537.3: the 1980 headline comes 9 s before "Supreme Court" (1546.4). Open p-1 on the c-4 callback instead (the same account image, or
     the plaque), with the headline at ~1546.
8. **Small sync slips (SCENE).** Each is a one-line shift:
   - k4c 744.3: ledger header 1.3 s early, move it to T_34;
   - k7b 1217.4: parchment 1.2 s early, move it to "I wish" 1218.5;
   - p2 E.final 1.0 s early;
   - c2 draw-off 1.2 s late;
   - k8a letter mark 1.4 s late.
9. **Phone readability (RE-RENDER of the text layers).**
   - Stamp A GREAT VICTORY (6 s): ~22 px caps, take it to ≥ 36 px.
   - c-2 ledger (30.5): 20 px caps, and the row "CUSTER AND HIS FIVE / COMPANIES" wraps onto the divider rule (layout bug). Widen the card or
     shorten the row to "CUSTER'S FIVE COMPANIES".
   - THE ARMIES subtitles: 12 px italic (the r22 lock size; flag to A/owner rather than restyle).
   - Mount Rushmore / French Creek labels: thin, light serif on the hatching, nearly invisible at feed size. Darker ink or +30 % size.
10. **Frame 0 is near-black** (luma 24): trim it or render frame 0 as the map (rule: clean first frame).
11. **Dead air on the map (SCENE, minor).**
    - c-5 78.6-84.9: an empty evening ridge with only a gold ring. Let the river glint or the light move, or bring the title's first word in on
      "Everyone knows".
    - ch3-5 538-546: Fort Lincoln is a tiny ring on an empty map for 7.7 s. Push the camera in and add the plaque roll on "before dawn".
12. **Hook (SCENE, minor).** The dive is still at ~7.5 s (rule ~6). Under "lose the land" (12.0) nothing shows the land: a faint red hatch on the
    hills that thins on "lose" would plant c-3 (pilot fix 2).

## What works (keep)

- The structure is the In The Margins recipe done properly: paradox cold open, one open loop with a literal callback, 8 big chapter cards, a
  teaser at every chapter end, two research-framed asks at 4:28 and 21:38, and a closing question plus a next-film tease.
- It is dense with evidence: about twenty primary quotes, each one attributed and hedged ("as it was told", "as one of them remembered it"), and
  exact numbers that land on cards on their words (7,000,000 ACRES, 1,500-1,800 FIGHTING MEN, $1,300,000,000 IN 2011, NOT FOR SALE seal on its
  word).
- It is respectful and true. The warriors win and defend their village. The Crazy Horse "no photograph" card is a good choice. Legend is kept
  apart from the record (sabres, Comanche, who killed Custer, Sitting Bull "had not even fought that day").
- Most sync is tight (median +0.25 s over 558 cues). The plaque rolls, seals, banners and DEAD / PRISON / AGENCY tags all land on their words,
  and so do the c-2 ledger, now spoken-only, and the Wolf Mountain blizzard.
- Loudness is locked with headroom (-14.1 LUFS / -2.0 dBTP).
