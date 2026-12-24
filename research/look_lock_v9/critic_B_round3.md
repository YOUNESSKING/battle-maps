# Critic B, round 3: timing, on-screen text and sound — KingsMountain_V9_r3.mp4 (121.5 s)

Method: all 3,645 frames extracted (frame n = n/30 s, 0-based); every text onset stepped frame by frame on full-size crops and looked at; word times from `audio/word_times.json`. Audio measured on the film's own track, `build/v9_audio.wav`, the effects stem, the voice stem and the music stem (numpy: cross-correlation, two-copy least-squares fit, band ratios, 20 ms levels). Nothing in the repo was changed. `KingsMountain_V9_r3.mp4` and `KingsMountain_V9_kit.mp4` are the same file (same md5).

## Score as a locked reference: 7.5 / 10

Up from 6. The on-screen text is now lockable: every card, label, banner, key line and slip lands between −2 and +3 frames of its word (the three globe lines aside, which the owner accepted). The flag is right, the bed runs under the battle, the riser and second landing no longer sit on words. It is not a 9 because the one fix that mattered most in the sound did not work: the voice is still doubled in both crossfades, now 2 ms apart instead of 1 ms.

## MUST-FIX

1. **19.0–19.6 s and 77.6–78.0 s: the voice is still comb-filtered at both joins. The slide went onto the wrong reference.**
   - Voice delay against `v9_free.voice.wav`: **190 samples** outside the battle, **95 samples** inside it (cross-correlation, 8–16 s, 30–40 s, 60–70 s, 85–95 s). Round 2 had 190 and 142. The two copies are now 95 samples (1.98 ms) apart instead of 48.
   - Cause, measured: the voice inside `v9_free.wav` sits 95 samples behind the voice stem (the music in it sits 0 behind the music stem). `mix_v9_km.py` slides the battle mix onto the **stem** (`vs`), not onto the voice in the **free mix** (`fr`), so it lands 95 samples ahead of the copy it is faded against.
   - Both copies present in the fades (least-squares fit per 100 ms): 19.1 s 0.75 / 0.26, 19.2 s 0.58 / 0.42, 19.3 s 0.44 / 0.57, 19.4 s 0.23 / 0.78; 77.6 s 0.67 / 0.34, 77.7 s 0.74 / 0.27.
   - Effect: notches at odd multiples of 253 Hz. 19.12–19.48 ("longer"): −6.5 dB at 253 Hz, −8.5 dB at 758 Hz. 77.58–77.82 ("In sixty-"): −6.8, −5.9, −4.7, −7.4, −7.7 dB at 253, 758, 1263, 1768, 2273 Hz. Whole-voice level drops 5.1 dB at 19.2 s, 3.5 dB at 19.3 s, 3.9 dB at 77.6 s against the stem; outside the fades the response is flat within ±1 dB.
   - Fix is one line: measure the lag against `fr` (or add the 95 samples).

## SHOULD-FIX

1. **91.8–93.6 s: three cards at once** ("600+ PRISONERS" with its ring, "130 TWO MONTHS LATER", "WHERE DID THE REST GO?") plus the date slip. Unchanged. This is the one place the film breaks "one big card at a time"; either accept it in writing as the comparison shot or let the question line replace a card.
2. **80.0 s: the label "PRISONERS" is on screen 105 frames before the word.** Card "0 PRISONERS" at f2399 (79.967); "prisoners" at 83.48. The number itself is right: 600 at f2411, 600+ at f2412 (80.400), "six" at 80.42. Unchanged.
3. **Quote card still short.** Fully on f2261–f2320 (75.37–77.33), 2.0 s for a ten-word source line and a seven-word quote. Unchanged.
4. **Key plate shows an empty second row for 11.8 s** (24.0–35.8 s): one line "PATRIOT MILITIA" in a two-line plate. Unchanged (looked at f900).
5. **21.00 s: a hard cut inside the battle** (f629 blue boxes round the grey ridge, f630 the red line alone; frame difference 16.1 against a battle median of 0.6). It is the only hard cut in the film, 1.9 s after the landing. Not in round 2's list; if the lock says every join is a move, this one is not.
6. **Second dive stalls for three frames inside the cloud.** Frame-to-frame motion 18.5 at f547, then 4.8, 4.1, 3.9 (f548–550, 18.27–18.33), then 10.3–15.7: the desk shot nearly freezes while it fades to the battle map. The old 20-frame judder is gone.
7. **60.47–60.70 s: unit boxes show double for 8 frames** (f1814–f1821) as the camera move starts; the returning key plate fades in over those ghosts.
8. **Second landing thud is 5 frames after the camera stops.** Camera still from f574 (19.13); thud peak 19.30. It now sits in the gap between "longer" and "existed", which is why it is late on the picture.
9. **Highlighter overshoots**, unchanged: reading 1 runs past "minutes ;" onto the "b" of "but"; reading 4 stops before the "e" of "time".
10. **The last 1.5 s is near silent**, unchanged: −52 falling to −66 dBFS from 120.0 under the held chapter card. The music is already fading from 117.0 (−38 dBFS) and is at −52 by 119, so FIRE AND SWORD lands on a paper tap alone.
11. **Voice stem still has flat-topped peaks**: 18 runs of 2+ samples at full scale, longest 10 samples (21.28 s); also 9.21, 12.75, 24.02, 31.47, 41.57, 62.48, 64.85, 78.22, 94.93 s. The film track has none.
12. **Label leads its pin at the end.** "KINGS MOUNTAIN" faint at f3290, readable f3291 (109.700); the gold pin lands f3292–3293; "Kings" 109.73. One to two frames early.
13. **First pin.** By my frames the red pin is already standing on the map from about f440 (14.67), 34 frames before "Kings" (15.80); only the thread arrives by about f470. The land list says the pin touches the sheet at f474. The tap sound (15.82 s, −23.9 dBFS) therefore falls on the label, not on a visible strike. A symbol without text, so a note more than a fault.
14. **Pin colours**: red at 14–18 s and 96 s, gold at 109 s. Unchanged.
15. **One-frame repeats at joins**: f510 (17.00 s, during the slow desk move) and f579 (19.30 s, on a still shot). Found by measurement only.
16. **Lists that no longer match the film.**
    - `v9_land_sound.json` still names the card "MORE THAN THIRTY CONDEMNED" (film: THIRTY OR MORE CONDEMNED) and gives the end label as f3294 (film: f3291).
    - `v9_fx_stem.cues.json`: riser "t 6.42", but the stem's loudest 10 ms is at 6.25 (plateau −12.3 to −13.1 dBFS from 6.22 to 6.46); wind 2 "t 18.3", measured peak 18.05.
    - `word_times.json`: "sword" listed at 119.96; the voice has it at about 119.55 and ends at 119.995.
    - `v9_sound_list.json` is gone from `build/`, so that mismatch is closed.
17. **Effects stem is digital silence 11.07–16.36 s**, unchanged: the pin's flight and the label have no effect of their own (the tap at 15.82 comes from the free mix).

Script notes (fixed for this test, not scored): "Their commander" follows a sentence about the riflemen; "Loyalists" is first used at 35.8 without being tied to "Americans who would fight for the King"; "cut down while surrendering that spring" points at an event not yet told. The second reading prints "one hundred and thirty-five" seconds before the 130 card.

## What is good

- **Text on the word.** 33 timed items land between −2 and +3 frames of their word or phrase start; nothing gives away a punchline any more.
- **AMERICANS · ON BOTH SIDES** now lands on "American" (+1/+2 frames) and holds to 54.07, fading out by 54.40, between "Ferguson" and "tried".
- **Flag**: the pennant under Campbell is a 13-star, 13-stripe flag (3-2-3-2-3 canton); the file `us_flag_13star.png` now holds that flag. Ferguson's Union flag has no red saltire.
- **Bed under the battle**: background floor (5th percentile of 20 ms level) is −34 to −36.5 dBFS from 20 to 78 s, the same as before and after it (−31 to −37). No gap at −45 dBFS or lower anywhere between 0.12 and 118.3 s. Music stem holds −32 to −34 dBFS rms from 0 to 116 s, about 17 dB under the voice.
- **Loudness** −14.1 LUFS integrated, true peak −1.8 dBFS, range 2.6 LU, left and right equal within 0.01 dB. No clicks; the effects stem is at −57 dB or lower before every stop.
- **Title hits sit on both the letters and the words.** Letters settle at f29–30, f68–69, f157–158 (0.97–1.0, 2.27–2.30, 5.23–5.27 s); hit attacks start at 0.84, 2.12, 5.12 s and peak 1.00–1.12, 2.32, 5.16–5.40 s.
- **Effects do not mask the voice.** Speech-band margin is 10 dB or more wherever the voice is at normal level in 0–19 s, except one 50 ms window of 7.0 dB at 8.05 (the paper tap on "Americans") and 7.5 dB at 18.00. Around "South" the worst is now 8.9–9.8 dB (was 5.8–6.8).
- **Musket shots are in the pauses and on visible flashes**: 35.0, 39.9, 45.0, 53.7, 56.3, 61.8, 64.1, 70.0 s, peaks −8 to −14 dBFS, voice at −38 dBFS or lower under each.
- **AMERICANS WHO WOULD FIGHT FOR THE KING** now stays fully on to 10.07 (2.0 s), past the end of "King".
- Spelling is clean on every card, label, banner, slip and credit line I read.

## Round-2 finds: status

| Round-2 find | Status | Measured now |
|---|---|---|
| MUST 1: voice comb-filtered in both crossfades | **Still there** | Copies 95 samples apart (was 48); notches −6.5 / −8.5 dB at 253 / 758 Hz at 19.12–19.48; −4.7 to −7.7 dB at 77.58–77.82 |
| MUST 2: Civil War-era flag under Campbell | Gone | 13 stars, 13 stripes, in film and in the file |
| MUST 3: AMERICANS · ON BOTH SIDES 20 frames early | Gone | Faint f1585, readable f1586 (52.867); "American" 52.79: +1/+2 |
| MUST 4: no bed under the battle | Gone | Floor −34 to −36.5 dBFS through 20–78 s |
| SHOULD 1: KING card leaves early | Gone | Fully on to f302 (10.07), gone f306 |
| SHOULD 2: CHAPTER ONE 8 frames early | Gone | Faint f3529, readable f3530 (117.667); "with" 117.62: 0/+1 |
| SHOULD 3: 3 IN THE AFTERNOON 1–2 frames early | Gone | Faint f882 (29.400), readable f883; "At" 29.35: +2 |
| SHOULD 4: PRISONERS label 104 frames early | Still there | f2399 against 83.48: −105 |
| SHOULD 5: riser peak on "South" | Improved | Stem plateau 6.22–6.46; margin 8.9–9.8 dB |
| SHOULD 6: second landing inside "no longer existed" | Improved | Speech-band effect −31.7 dB against voice −19.4 at 19.30 (12 dB); 6 dB in the 19.25 gap. Now 5 frames late on the picture |
| SHOULD 7: second dive judders; repeat f579; hiccup in the rise | Improved | Judder gone; 3-frame stall f548–550 instead; f579 still repeats; rise decelerates smoothly |
| SHOULD 8: "600+" beside "about six hundred" | Owner decided | Not scored |
| SHOULD 9: date slips showing computed dates | Owner decided | Not scored |
| SHOULD 10: three cards at once 91.8–93.6 | Still there | Unchanged |
| SHOULD 11: quote card 2.0 s | Still there | 75.37–77.33 |
| SHOULD 12: highlighter overshoots | Still there | Readings 1 and 4 |
| SHOULD 13: flat-topped voice stem | Still there | 18 runs, longest 10 samples |
| SHOULD 14: effects stem silent 11.1–16.3 | Still there | 11.07–16.36 |
| SHOULD 15: last 1.5 s near silent | Still there | −52 to −66 dBFS |
| SHOULD 16: key plate over unit boxes; empty second row; pin colours | Part improved | Plate now returns f1819–1820 over fading ghosts only; empty row and pin colours unchanged |
| SHOULD 17: stale lists | Part improved | Sound list removed; land list and cue list still differ from the film |
| SHOULD 18: script read cold | Unchanged | Script fixed for this test; note only |

## On-screen text against its word

Difference = first readable frame minus the frame of the word start; negative is early. Where two frames are given, the first is faint, the second clearly readable.

| # | Text or symbol | First readable (frame, s) | Word start (s) | Diff (frames) | Verdict |
|---|---|---|---|---|---|
| 1 | Globe "1780" | f21, 0.700 | "In" 1.02 | −10 | Early, accepted by owner |
| 2 | Globe "THE CAROLINAS" | f62, 2.067 | "in" 2.28 | −6 | Early, accepted |
| 3 | Globe "THE AMERICAN SOUTH" | f152, 5.067 | "the" 5.24 | −5 | Early, accepted |
| 4 | Date slip "1780" | f220 / f221, 7.333 | spoken at 1.16 | after | OK |
| 5 | AMERICANS WHO WOULD FIGHT FOR THE KING | f241, 8.033 | "Americans" 8.04 | 0 | OK; leaves 10.07–10.2 |
| 6 | Desk card "7 OCTOBER 1780" | f324, 10.800 (blurred from f322) | "On" 10.80 | 0 | OK |
| 7 | Label KINGS MOUNTAIN | f475, 15.833 | "Kings" 15.80 | +1 | OK |
| 8 | Battle date slip "7 OCTOBER 1780" | f547 / f548, 18.267 | already spoken | after | OK |
| 9 | Key line PATRIOT MILITIA | f719 / f720, 23.967 | "Patriot" 23.93 | +1 | OK |
| 10 | 3 IN THE AFTERNOON | f882 / f883, 29.400 | "At" 29.35 | +2 | OK |
| 11 | Key line LOYALIST MILITIA | f1075 / f1076, 35.833 | "Loyalists" 35.79 | +1 / +2 | OK |
| 12 | Banner FERGUSON | f1411 / f1412, 47.033 | "Ferguson" 47.05 | 0 | OK |
| 13 | AMERICANS · ON BOTH SIDES | f1585 / f1586, 52.867 | "American" 52.79 | +1 / +2 | OK |
| 14 | White flags | f1825–1826, 60.83 | "White" 60.48 | +11 | OK, inside the sentence |
| 15 | Key plate returns | f1819 / f1820, 60.667 | both already named | after | OK |
| 16 | Banner CAMPBELL | f2169 ghost / f2170, 72.333 | "Campbell" 72.36 | −1 / 0 | OK |
| 17 | Quote card | f2259, 75.300 | "It" 75.32 | −1 / 0 | OK; short |
| 18 | 65 MINUTES | f2343 ghost / f2344, 78.133 | "sixty-five" 77.72 | +12 | OK, inside the phrase |
| 19 | Counter card "0 PRISONERS" | f2399, 79.967 | "More" 80.02 | −2 | OK |
| 20 | "600+" | f2412, 80.400 | "six" 80.42 | −1 | OK |
| 21 | Label PRISONERS | f2399, 79.967 | "prisoners" 83.48 | **−105** | Early |
| 22 | Highlight "about six hundred" | f2416, 80.533 | "six" 80.42 | +3 | OK |
| 23 | Red ring round 600+ | f2539, 84.633 | "Hold" 84.57 | +2 | OK |
| 24 | Date slip DECEMBER 1780 | f2591 / f2592, 86.367 | "Two" 86.36 | 0 / +1 | OK |
| 25 | 130 · TWO MONTHS LATER | f2697 / f2698, 89.900 | "hundred" 89.91 | 0 | OK |
| 26 | WHERE DID THE REST GO? | f2753 / f2754, 91.767 | "So" 91.76 | 0 | OK |
| 27 | Date slip 14 OCTOBER 1780 | f2819 / f2820, 93.967 | "One" 93.95 | +1 | OK |
| 28 | Pin lands, Biggerstaff's | f2886–2887, 96.20 | "Biggerstaff's" 96.26 | −2 / −1 | OK |
| 29 | Label BIGGERSTAFF'S | f2890 / f2891, 96.333 | 96.26 | +2 / +3 | OK |
| 30 | Reading 3 "They condemed thirty" | f3007 / f3008, 100.233 | "More" 100.28 | −1 / 0 | OK |
| 31 | THIRTY OR MORE CONDEMNED | f3009 / f3010, 100.300 | "More" 100.28 | +1 / +2 | OK |
| 32 | NINE HANGED and first three marks | f3087 / f3088, 102.900 | "Nine" 102.89 | 0 / +1 | OK |
| 33 | Reading 4 "swung off three at a time" | f3126–3128, 104.20 | "three" 104.56 | −9 | OK, inside its sentence |
| 34 | Second three marks | f3136, 104.533 | "three" 104.56 | −1 | OK |
| 35 | Last three marks | f3164, 105.467 | "from" 105.50 | −1 | OK |
| 36 | Label KINGS MOUNTAIN (end) | f3290 / f3291, 109.667 | "Kings" 109.73 | −2 / −1 | OK; leads its pin |
| 37 | Gold pin lands | f3292–3293, 109.73 | 109.73 | 0 / +1 | OK |
| 38 | WHAT HAPPENED NEXT | f3372, 112.400 | "what" 112.38 | +1 | OK |
| 39 | TO BOTH ARMIES | f3401, 113.367 | "to" 113.26 | +3 | OK |
| 40 | CHAPTER ONE | f3529 / f3530, 117.633 | "with" 117.62 | 0 / +1 | OK |
| 41 | FIRE AND SWORD | f3561 ghost / f3562, 118.733 | "fire" 118.73 | 0 | OK |

Not timed to a word: the desk map's town names (never spoken, map lettering), the unit boxes, the prisoner column.

## Files

- Film: kingsmountain_test/build/KingsMountain_V9_r3.mp4
- Mix script with the lag line to change: kingsmountain_test/tools/mix_v9_km.py
- Frame strips used as evidence: (scratch)/criticB3/st/
- This report: (scratch)/criticB3/report.md
