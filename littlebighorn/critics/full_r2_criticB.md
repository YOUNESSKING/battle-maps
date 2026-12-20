# Little Bighorn FULL FILM, ROUND 2: CRITIC B (story + sync / sound + readability + In The Margins format)

Judged: `build/littlebighorn.mp4` (1684.93 s = 28:05; narration ends 1668.94, then the 16 s end screen), with the 720p copy for frames.
How I checked it:
- faster-whisper base.en word timestamps over the whole film (30 s chunks, VAD), plus small.en on the doubtful names.
- `full_shots.json`: 433 shots in 19 ripples, grouped and checked against the next spoken word.
- 100 ms envelopes of the final mix (`build/film_audio.wav`) against the dry voice (`audio/voice_owner.wav`).
- A 10 fps motion map, about 12 contact sheets, `archive.json` shot starts against their words, and ffmpeg ebur128.
- Rebuilt since r1: c2, c3, k1c, k3c, k4a-d, k5a, k5d, k5e, k6a, k6b, k7a, k7b, k7c, k8b, p2, the archive, ch5-5 and ch7-1 re-voiced.
- Not rebuilt: c1, c5, k1b, k8a. So r1 fixes that lived only in those scenes could not land.

## STAKES TEST: PASS

First spoken sentence (0.0-12.8 s): *"In the summer of eighteen seventy-six, the Lakota and Cheyenne were about to win one of the greatest victories any
Native people ever won over the United States Army, and within a year, lose the land they were fighting for."*
It names what is about to be won (the battle) and what is about to be lost (the land), and it belongs to this story only. The promise is spoken
by 12.8 s, and the thesis "Not the battle. Everything that came after it." lands on the gold title at 84.8 s.

## Scores

| | r1 | **r2** | |
|---|---|---|---|
| STORY + SYNC | 8.0 | **8.6 / 10** | The payoff was the worst minute; now it is one of the best. Each recap line has its own beat on its word: THEY WON THE BATTLE stamp → gold line + 1877 ACT OF CONGRESS seal → NOT FOR SALE seal → plaque 1980 + "$105,000,000 · TURNED DOWN" → the end card on "What would you". The c-4 headline lands on its word, the Crazy Horse hold is broken, the ledger and parchment slips are fixed. What remains is archive pacing (21 s of buffalo skulls, the masthead strip reused for 23 s, the 14 s Reno card), one quote card 0.9 s late, and the scenes that were not rebuilt (hook, c-5, ch3-5, k8a). |
| SOUND + READABILITY | 7.5 | **8.5 / 10** | No gunfire sits under any word now, the 1876 "MASSACRED." headline is gone, Saskatchewan is fixed, and loudness is on the lock. The remaining defects are small: frame 0 is still black, the hook stamp and some labels are still thin at phone size, "animadversion" is still heard as "animate version", and a very thin masthead strip sits on a black screen. |

**Verdict: SHIP YES-with-fixes.** Nothing blocks: the stakes test passes and the respect rule passes. Both scores are at or over the 8.5 target. Fixes 1-4 below
are cheap (archive / one-line scene shifts / a frame trim) and worth doing before upload. Fixes 5-10 are polish. Only fix 8 needs a re-voice,
and it is optional.

## Measurements

- **Loudness:** integrated **-14.1 LUFS** (PASS), true peak **-2.0 dBTP** (PASS), LRA 2.7 LU. Unchanged from r1.
- **Frame 0:** luma 23 against 91 from frame 1. Still near-black (c1 was not rebuilt).
- **Gunfire vs voice:** all 19 ripples, by the mix-over-voice excess in the first 0.5 s of the next word.
  - Every musket ripple: **-0.7 to +0.3 dB** (clean).
  - **k1c:** the ripples moved to 214.97 (after "together.") and 224.60 (after "fight."). The quote "Come. We can kill all of them." (220.8-222.6) is now
    **dry**. Was +13.4 dB.
  - **k5d cannon 927.53:** sits in the new 0.8 s pause after "The guns opened up." (word ends 927.46, "And" at ~928.5). The flash frame is at 927.53
    (seen), and the boom has decayed to the bed by the next word. Was +7.4 dB. The second cannon, 932.77, sits after "drew off." (932.58). Its tail is about
    -21 dB under the first 0.1 s of "But", which can't be heard.
  - **k1b 188.97:** still ends right on "Gall's" (k1b not rebuilt), but measures -0.1 dB excess, so it can't be heard. Accept.
- **Static holds (motion < 0.25 for > 4 s):**
  - 284.8-291.6: subscribe ask, note card moving. Accepted in r1.
  - **538.4-545.9: ch3-5 Fort Lincoln, 7.5 s.** Unchanged.
  - 1608.3-1612.4: the Oglala quote note, read on its words. Fine.
  - 1669-1685: end screen. Fine.
  - The 16.8 s Crazy Horse hold is gone.
- **Archive holds and repeats:**
  - Fixed:
    - court page 16.6 → 7.8 s;
    - Comanche 14.6 → 7.3 + 7.3 (in/out);
    - Sitting Bull + Buffalo Bill 16.3 → 8.2 + 8.2;
    - the agency camp photo is used once (1000-1010.6);
    - the Crazy Horse cards are now 7.8 s (BURIAL PLACE UNKNOWN) + 7.4 s (NO PHOTOGRAPH), then the Barry portrait on "And there was one great leader"
      (1092.35, spoken 1092.34).
  - New or remaining:
    - **buffalo skulls 1172.9-1194.1 (21.2 s, the same photo in 4 framings, label shown 3 times)**;
    - **the Bismarck masthead strip 459.5-472.6 (13 s) + 519.2-529.7 (10.5 s)**;
    - **Reno verdict quote card 1345.6-1359.7 (14.1 s)**, read along, but it doesn't move;
    - the Sitting Bull c. 1881 photo is used 3 times (1021, 1194, 1231);
    - the Becker lithograph runs 28 s over 4 framings (it pans: OK).
- **Names:**
  - **Saskatchewan: FIXED.** Both base.en and small.en hear "southern Saskatchewan" at 1113.3. Was "Saskatoon".
  - Fine: Lakota, Hunkpapa, Minneconjou, Oglala, Rehnquist, Whittaker, Lounsberry, Gentles.
  - Not fixed: "animadversion" (1356.7) is still heard as "animate version" by both models. It is on screen correctly on the quote card, so it is low
    risk.
  - "Libbie Custer" at the start of ch8-3 (1364.7): both models hear "The becuster". Check by ear for a soft or clipped "L". "Libby's letters" at
    1315.0 is heard fine.

## r1 fixes, status

| r1 fix | Status |
|---|---|
| 1. Payoff p-3 re-anchored + recap as action | **LANDED.** French Creek 1641.3 (spoken 1641.22), gold glint 1642.9 (1642.74), Mount Rushmore 1646.0 (1645.88), stamp ~1649.8 ("won the battle" ~1649.5-1650.3), gold line + seal 1651.8 (1651.70), NOT FOR SALE 1654.2 (1654.08), plaque 1980 1656.1, $ card 1657.1 (1657.02), E.final 1658.45 (1658.44). The edge boxes are gone. |
| 2a. k1c ripple off the quote | **LANDED** (quote dry). |
| 2b. Wolf Mountain cannon in a pause | **LANDED** (0.9 s pause re-voiced; "Few men died" cut). |
| 2c. k1b tail before "Gall's two wives" | Not touched (k1b not rebuilt), but it measures inaudible. **Accept.** |
| 3. Crazy Horse 16.8 s card | **LANDED** (two cards of 7-8 s, then Sitting Bull on "one great leader"). |
| 4. Archive pacing / reuse | **PARTLY.** Court page, Comanche, Buffalo Bill and the agency photo are fixed. Skulls 21 s, masthead ×2 and the Reno card 14 s remain. |
| 5. Unframed "MASSACRED." headline | **LANDED.** Masthead crop only. No headline and no subheads anywhere. |
| 6. Saskatchewan | **LANDED.** animadversion not done. |
| 7. Headline cards before their words | **c-4 LANDED** (62.29 vs "Supreme Court" 62.54). **p-1 PARTLY:** the card enters 1543.25 on "On the thirtieth of June, 1980" (1543.67), so its date line is on its words, but its big words THE SUPREME COURT come 3.2 s before "Supreme Court" (1546.41). |
| 8. Small sync slips | **k4c ledger LANDED** (~746.0, after "Remember the treaty's" 745.74); **k7b parchment LANDED** (between 1218.4 and 1219.0, "I wish" 1218.58); **E.final LANDED**; **c2 draw-off LANDED** (moves 36-37, "Great Plains" 36.5); **k8a letter mark NOT** (appears ~1317.0, "Libbie's letters" 1314.98: 2 s late). |
| 9. Phone readability | **PARTLY.** The c-2 ledger row no longer wraps ("CUSTER · 5 COMPANIES"). Still thin: the A GREAT VICTORY stamp (hook, c1 not rebuilt); the Mount Rushmore / French Creek / Last Stand Hill / "Granite memorial · 1881" carved labels; the THE ARMIES subtitles (r22 lock size). |
| 10. Frame 0 black | **NOT LANDED.** |
| 11. Dead air c-5 / ch3-5 | **NOT LANDED** (c5 not rebuilt; ch3-5 still a 7.5 s static hold with plaque JULY 1876 and no roll on "before dawn" / "the sixth"). |
| 12. Hook: dive ~6 s, land visual on "lose the land" | **NOT LANDED** (c1 not rebuilt: in the clouds at ~8-9 s; nothing marks the land at 12 s). |

## Sync log (r2): defects only

Everything not listed and everything checked in the rebuilt scenes lands within -0.4 / +1.0 s of its word. That covers k4a-d seals, quote, ledger,
7,000,000 ACRES and EIGHT MONTHS; k6b LITTLE BIG MAN tag and Touch the Clouds note; k7c 15 DEC. 1890, 7TH CAVALRY caption and Wounded Knee ledger;
k8b A CENTURY LATER, AT LEAST 47 KINDS OF FIREARMS and the 1991 seal; p-2 and the Oglala note; and the chapter 1-8 cards.

| Film t | On screen | Spoken | Error |
|---|---|---|---|
| 1543.25 | headline **THE SUPREME COURT AND THE BLACK HILLS** (p-1) | "Supreme Court" 1546.41 | 3.2 s early (date line on its words) |
| ~221.7 | parchment **"Come. We can kill all of them."** (k1c) | "Come" 220.80 | **0.9 s late** (it arrives on "kill"; the at() estimate, not a measured time) |
| ~1317.0 | ch8-1 letter mark → New York | "Libbie's letters" 1314.98 | 2.0 s late (k8a not rebuilt) |
| 1092.35 | label **SITTING BULL · PHOTOGRAPH, c. 1883** during the teaser | "the man the Army wanted most... He was in Canada" | Label names him before the teaser does. He was named in ch1, so it is not a rule break, but it spoils the teaser. |

## FORMAT (In The Margins)

Every item from r1 still PASSES:
- the cold open (paradox + numbers, 0:00-1:28);
- one open loop planted at 74 s ("Hold on to that account") and paid off at 1537 ("Here is the account we promised at the start"), with the 1980
  ruling, $17.1M + 5 %, ~$105M, refused, not for sale, $1.3B in 2011, "Nobody has ever spent a cent of it";
- 8 big chapter cards on their opening words, re-checked: 91, 268.2 FORTY HOURS ON THE HILL, 430, 594, 792, 968, 1102, 1299;
- a teaser at every chapter end;
- two research-framed asks (4:28 "goes through the reports, the court transcripts and the letters" with the note card; 21:38 SUBSCRIBED);
- about twenty attributed primary quotes and exact numbers;
- no Top-3 leftovers;
- the closing question + next-film tease.

The payoff is now the strongest visual section of the film. **Respect: now PASS on screen too.** The "MASSACRED." headline and the "Squaws Mutilate"
subheads are gone. Wounded Knee stays two factual lines and a factual ledger.

## Remaining fixes (most important first)

1. **Archive: buffalo skulls, 1172.9-1194.1 (ARCHIVE).** One photo for 21 s in 4 framings, with its label shown 3 times. Keep about 10 s (one push + one
   pan) and show the label once. On "two or three hundred lodges gave up and went back south" (1189.3), cut to a map beat or another PD image
   (Walsh, Fort Walsh, a Red River cart). On "Walsh" (1195.0), show Walsh, not Sitting Bull for the third time.
2. **Archive: the masthead strip, 459.5-472.6 + 519.2-529.7 (ARCHIVE).** A thin "Bismarck Weekly Tribune." strip sits on a mostly black frame for 13 s, then
   again for 10.5 s. Crop it taller (masthead + date line + the column rules, still above the headline), or take the second use (the "greatest
   slaughter" / "someone has blundered" lines) as a quote card of the two phrases on their words (521.0, 527.5).
3. **k1c quote card 0.9 s late (SCENE, one line).** Set T_COME to the measured "Come" at film 220.75 (scene t ≈ 16.5), so the card is up on its first word.
4. **Frame 0 (ASSEMBLY).** Frame 0 is still near-black (luma 23). Drop the first frame, or start the concat on frame 1 of c1. This is the third round it
   has been flagged.
5. **p-1 headline (ARCHIVE).** Hold the treaty page about 3 s longer (to ~1546.2) and enter the 1980 headline on "the Supreme Court" (1546.41). Or keep
   it on the date and accept the 3.2 s.
6. **ch3-5 Fort Lincoln, 538.4-545.9 (SCENE k3c).** It is a 7.5 s static hold with a tiny ring on an empty map. Push the camera in to the fort, put a
   lamp glow or door marks on "house to house" (543.1), and roll the plaque to 6 JULY on "the sixth" (546.8).
7. **Reno verdict card, 1345.6-1359.7 (ARCHIVE).** 14 s on one quote card. Split it into two halves on "but there was nothing" (1354.4), each with its own
   push, or underline "animadversion" as it is spoken.
8. **Pronunciation (optional RE-VOICE, fixed slot).** "animadversion" at 1356.7 is heard as "animate version" by both models. Add PHON
   `ˌænɪmædvˈɜːʒən`. Check "Libbie" at 1364.7 by ear. If the "L" is soft or clipped, re-voice the ch8-3 opening in the same pass.
9. **Readability (RE-RENDER of the text layers; c1 + carved labels).**
   - Take the hook stamp A GREAT VICTORY to ≥ 36 px caps.
   - Take the carved place labels on the hatching (Mount Rushmore, French Creek in p-3; Last Stand Hill / Granite memorial in k8b) up about 30 %, or
     use darker ink.
   - Give the Wounded Knee ledger row "ABOUT HALF WOMEN AND CHILDREN" one more column of width (it wraps).
10. **Hook and dead air (SCENES c1/c5, minor, only if they get re-rendered anyway).**
    - Dive by ~6 s (now ~8 s).
    - A faint hatch on the land that thins on "lose the land" (11.3).
    - c-5 78.6-84.8: give the empty evening ridge a light move or a river glint.
    - k8a: letter mark 2 s earlier, on "Libbie's letters" (1315.0).

## What works (keep)

- The payoff now plays as action, one beat per sentence, each on its measured word. It is the right ending for this format.
- The gunfire discipline: every ripple and both cannon sit in voice pauses and decay before the next word. The film's best primary quote is now
  clean.
- The respect fixes: the masthead-only crop and the Crazy Horse "burial place unknown / no photograph" cards.
- Headline cards on their words (c-4), the ledger and parchment on their words, and the plaque, seal and tag discipline, which stays tight across
  all the rebuilt scenes.
- Loudness on the lock with headroom (-14.1 LUFS / -2.0 dBTP).
