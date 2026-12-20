# Little Bighorn FULL FILM, ROUND 3 (FINAL): CRITIC B (story + sync / sound + readability + In The Margins format)

Judged: `build/littlebighorn.mp4` (1684.93 s = 28:05), with frames from `build/littlebighorn-720p.mp4` (13:17, same build).

How I checked it:
- **Words:** faster-whisper base.en word timestamps over the whole dry voice (`audio/voice_owner.wav`, 4,514 words).
- **Archive:** a timeline of each archive shot's start, worked out from `archive.json` and the `timing.json` paragraph starts.
- **Frames:** about 14 contact sheets of the changed spots.
- **Motion:** a 10 fps motion map (96×54).
- **Gunfire:** the 433 shots in `full_shots.json`, grouped into ripples.
- **Cache:** the `build/seg/` cache keys and dates against the asset dates.
- **Loudness:** ffmpeg ebur128 with true peak.

## STAKES TEST: PASS

The first spoken sentence (0.00-12.82 s): *"In the summer of eighteen seventy-six, the Lakota and Cheyenne were about to win one of the greatest victories any Native
people ever won over the United States Army, and within a year, lose the land they were fighting for."*

It names what is about to be won (the battle) and what is about to be lost (the land), and the line belongs to this story only. The promise is spoken
by 12.8 s, and "not the battle, ... what happened next" follows at 81-85 s, with the gold title card at 85 s.

## Scores

| | r1 | r2 | **r3** | |
|---|---|---|---|---|
| STORY + SYNC | 8.0 | 8.6 | **8.9 / 10** | k1c is now on "Come", p-1 is on "the Supreme Court", k8a is on "Libbie's letters", and the ch3-5 plaque now rolls to 6 JULY on "the sixth". The skulls are cut to one photo with one label on "buffalo", and the 1876 editorial is now a quote card. What is left: one masthead fix that never reached the film (cache), a few labels 1-2 s ahead of their words, and the 14 s Reno card. |
| SOUND + READABILITY | 8.5 | 8.5 | **8.6 / 10** | The mix is unchanged and on the lock. No gunfire sits under any word. The c-5 and ch3-5 dead air is filled. The remaining items are small: the thin masthead strip on a black frame (still in the film), "animadversion" / "Libbie", and small text on a phone. |

## Verdict: SHIP YES-with-fixes

Nothing blocks a ship:
- The stakes test passes.
- The respect rule passes: no "massacre" framing, no glorification, and Wounded Knee stays factual.
- Both scores are over 8.5.

Fix 1 is worth doing before upload: it is a cache miss, and the fixed asset already exists. Everything else is polish.

## Measurements

- **Loudness:** integrated **-14.1 LUFS** (PASS), true peak **-2.0 dBTP** (PASS), LRA 2.7 LU.
- **Gunfire against the voice:** the shots are unchanged from r2. There are 15 ripples:
  - c2 27.3;
  - k1b 189.0 / 195.9 / 201.3;
  - k1c 215.0 / 224.6;
  - k2a 304-310 / 313.5;
  - k2b 319.7 / 323-328;
  - k5a 821.0;
  - k5c 891.8;
  - k5d cannon 927.53 and 932.77;
  - k5e 953.1.

  k1c's ripples sit after "together." and after "fight." (224.12-225.10). The quote "Come. We can kill all of them." (220.74-222.58) is dry. Both k5d
  cannon sit in voice pauses. **PASS.**
- **Frame 0:** luma 23.8 against 91.8 from frame 1. This is the locked dive fading in from dark. It is intentional (owner lock), so I **accept** it and it is no
  longer listed as a defect.
- **Static holds (motion < 0.25 for more than 4 s):**
  - **ch3-5 is gone from the list:** mean motion 0.38, with a camera push and lamp dots.
  - **c-5 is gone:** a ring on "battle ended" at 80.0 and river glints from 82 to 84.6 s.
  - What remains is slow, but none of it is a frozen frame:
    - 127.8-133.5: Crook's route drawing;
    - 284.7-291.5: the subscribe note;
    - 703.3-708.1: the 1876 CONGRESS seal hold;
    - 711.7-715.8: the Act of Congress quote, read along;
    - 815.3-820.7: Slim Buttes, units creeping;
    - 1010.6-1015.8: the Crazy Horse dark card;
    - 1218.8-1224.7: Sitting Bull's surrender quote, read along;
    - 1608.2-1612.3: the Oglala note;
    - the end screen.
- **Names:**
  - "animadversion" (1356.68) is still heard as "animate version". It is spelled right on the quote card, and the word is not re-voiced (that was a
    decision).
  - "Libbie Custer" (1364.64) is still heard as "The B. Custer". Check it by ear.
  - "Libby's letters" at 1314.98 is heard fine.

## r2 fixes: did they land?

| r2 fix | r3 status |
|---|---|
| 1. Buffalo skulls 21 s / label ×3 | **LANDED.** Skulls run 1176.95-1188.53 (11.6 s, push then pan), and the label is shown once, on "buffalo" (1176.84). Lodges come at 1188.53 for "two or three hundred lodges", and the Notman portrait comes at 1195.06. Small slips: the LAKOTA LODGES label comes 1.6 s before "lodges" (1190.18). Notman (SITTING BULL) arrives on "Walsh," (1195.00) while the line is about Walsh, and his name is spoken at 1196.26. The "lodges" photo is the same agency photo used at 1000-1010 under another label (a repeat, honestly labelled). |
| 2. Masthead strip ×2 | **HALF.** The second use in ch3-4 is now a quote card, "The greatest slaughter of United States troops by Indians on record." (519.22-529.70). That is good, and it moves. **But the first use in ch3-2 (459.5-472.6, 13 s) is unchanged in the film.** It is still a thin "Bismarck Weekly Tribune." strip on a black frame, checked in the 1080p master at 466 s. The new on-paper asset with the date line, `assets/media/arch_newspaper_masthead.jpg` (11:24), never reached the film. Segment `build/seg/20.mp4` is cached from 07:24, because its cache key holds the `archive.json` entries and not the image content. |
| 3. k1c card 0.9 s late | **LANDED.** The card starts its fade-in at about 220.75, on "Come." (220.74), and is fully up by 221.2. |
| 4. Frame 0 | Kept on purpose (locked dive fade-in). **Accepted.** |
| 5. p-1 headline 3.2 s early | **LANDED.** THE SUPREME COURT AND THE BLACK HILLS starts at 1546.05. "Supreme" is spoken at 1546.40, which is within tolerance. |
| 6. ch3-5 static 7.5 s | **LANDED.** A slow push in to the fort, the label moving from Fort Abraham Lincoln to Bismarck, lamp dots from about 544 s ("house to house" 543.14, "before dawn" 544.44), and the plaque rolling to 6 JULY at about 547 s ("the 6th" 546.82). The push is gentle, and the lamp dots are tiny on a phone. |
| 7. Reno card 14 s | **NOT LANDED.** `quote_renoverdict.jpg` still runs 1345.58-1359.70 (14.1 s) as one card. |
| 8. animadversion / Libbie re-voice | Not re-voiced (by decision). Still heard wrong by the model. Low risk. |
| 9. Readability | **NOT LANDED.** These were not rebuilt: the A GREAT VICTORY hook stamp (about 5.8 s, thin caps, locked c1); the carved "Mount Rushmore" label (1647); THE ARMIES subtitles (r22 lock size). |
| 10. c-5 dead air / k8a mark | **LANDED.** c-5 has its ring and glints. The k8a envelope appears at about 1315.0 on "Libbie's letters" (1314.98) and flies to New York by 1317. It is very small (about 10 px at 720p). |

## Sync log r3: defects only

Everything else checked lands within -0.4 / +1.0 s of its word. That covers the k1c quote; p-1 headline; skulls label; ch3-5 plaque; k8a mark; the payoff
stamp (THEY WON THE BATTLE · 1876 on "won the battle" 1649.5); 1877 ACT OF CONGRESS (about 1652.8, "lost the black hills" 1651.76-1652.42);
NOT FOR SALE ("never agreed to sell" 1654.08); plaque 1980 (1656.02); $105,000,000 · TURNED DOWN ("turned down" 1657.00); and the end card on "What
would you" (1658.46).

| Film t | On screen | Spoken | Error |
|---|---|---|---|
| 519.22 | quote card "The greatest slaughter..." | "greatest slaughter" 521.00 (the sentence starts "Within days" 518.98) | **1.8 s early**, but it enters on the sentence that introduces it. Minor. |
| 1188.53 | LAKOTA LODGES · 1870s | "lodges" 1190.18 | 1.6 s early. Minor. |
| 1195.06 | SITTING BULL · NOTMAN, 1885 | "Walsh," 1195.00; "Sitting Bull's" 1196.26 | It shows Sitting Bull while Walsh is named. 1.2 s early on the name. |
| 1092.35 | SITTING BULL · PHOTOGRAPH, c. 1883 | "the man the army wanted most..." | Unchanged from r2: the label names him before the teaser does. |

## FORMAT (In The Margins): PASS, unchanged from r2

- the cold open with its paradox and numbers;
- one open loop, "Hold on to that account" at 74 s, paid off at about 1537 s with the 1980 ruling, the refusal, NOT FOR SALE and the billion nobody spent;
- 8 chapter cards on their words, with a teaser at each chapter end;
- two research-framed subscribe asks (4:28 and 21:38);
- about twenty attributed primary quotes and exact numbers;
- no Top-3 leftovers;
- the closing question plus a next-film tease.

The new quote card in ch3-4 states a period phrase with its source ("A NEWSPAPER EDITORIAL · JULY 1876"). It is framed as the press's words, so the
respect rule still passes.

## Remaining fixes (most important first)

1. **ch3-2 masthead, 459.5-472.6 (ASSEMBLY, cache).** Delete `build/seg/20.mp4` and its `20_*.mp4` parts (or add the image's mtime or hash to the
   archive segment key), then re-run finalize so the on-paper masthead with its date line replaces the thin strip on black. No re-voice is needed and the audio is
   unchanged. **Also make the cache key hash the photo files**, so this cannot happen again on the next film.
2. **Reno verdict card, 1345.6-1359.7 (ARCHIVE).** 14 s on one card. Split it at "but there was nothing" (1354.32) into two halves, each with its own
   push, or cut back to the Reno portrait for the second half.
3. **ch7-3 small slips (ARCHIVE).**
   - Start the lodges shot at about 1190.0 ("lodges" 1190.18) by lengthening the second skulls framing by 1.5 s.
   - On "Walsh," (1195.00), show Walsh if a PD photo exists. Otherwise keep the Notman portrait but enter it on "Sitting Bull's friend" (1196.26).
4. **ch3-4 quote card (ARCHIVE).** Enter it 1.5 s later (about 520.8, "the greatest" 520.88) by giving the Main Building shot 1.6 s more. Optional:
   underline "someone has blundered" (527.62) as a second line.

Polish, if anything is re-rendered anyway:
- the hook stamp at 36 px caps or more;
- the Mount Rushmore carved label about 30 % larger;
- a bigger k8a envelope;
- "Libbie" and "animadversion" checked by ear.

## What works (keep)

- **The payoff:** one beat per sentence, each on its measured word.
- **Gunfire discipline:** every ripple sits in a pause, and the film's best primary quote is dry.
- **Pacing fixes:** the k1c card is now on its first word, and the skulls / lodges / Notman sequence moves with the narration.
- **Respect:** the masthead-only crop, the quote card that names its source, and the Crazy Horse "no photograph" cards.
- **Loudness:** on the lock with headroom.
