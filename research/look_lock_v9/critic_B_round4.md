# Critic B, round 4: timing, on-screen text and sound — KingsMountain_V9_r4.mp4 (121.5 s)

Method: all 3,645 frames extracted (frame n = n/30 s, 0-based); every text onset stepped frame by frame on crops and looked at; frame-to-frame motion measured over the whole film; word times from `audio/word_times.json`. Audio measured on the film's own track (it is `build/v9_audio.wav`, lag 0), the effects stem, the voice stem, the music stem and the free mix (numpy: cross-correlation, least-squares fit of voice copies per 100 ms, transfer function per 126 Hz band, 20 ms levels, ebur128). Nothing in the repo was changed. `KingsMountain_V9_r4.mp4` and `KingsMountain_V9_kit.mp4` are the same file (same md5). I cannot listen; every sound statement is a measurement.

## Score as a locked reference: 8.5 / 10

Up from 7.5. The one must-fix of round 3 is gone: there is a single voice copy through both joins. Nothing I measured or saw this round is something a viewer would trip over at normal speed. It is not a 9.5 because of a handful of small leftovers a careful viewer or listener can still catch: the second landing is buried under a spoken word, the first pin lands in silence and its tap comes 1.4 s later, the key plate fades in on top of two unit boxes, the quote card is short, and the film ends on 1.5 s of near silence.

## MUST-FIX

None.

## SHOULD-FIX

1. **19.30 s: the second landing is still mostly hidden by the voice.** It is 2 dB up (cue −13 dB, stem peak −21.1 dBFS at 19.30), but it falls inside "longer" (19.20–19.58), and there is no pause until 20.22. In the 150 ms from 19.27 the effect is under the voice in every band: 40–150 Hz −31.3 against −22.7; 150–400 Hz −34.5 against −17.0; 400–1500 Hz −32.7 against −20.3. The first landing (6.95 s) sits in a pause and is level with the voice in the low band (−28.7 against −26.4). Non-voice level in the film at 19.30 is −24.8 dBFS under a voice at −13.7. On the picture it is fine now: the camera is still from f574–576 and the thud is on f579, the frame before the unit boxes start to fade in.
2. **14.4 s and 15.82 s: the first pin lands without a sound; its tap comes with the label.** The pin flies in f420–432 and stands on the map from f434 (14.47, on "ridge"). No event in the film there (non-voice, non-music level −40 dBFS, 14.3–14.5). The tap is at 15.80–15.90 (−26.4 dBFS), when the thread loops round the pin (f470–474) and KINGS MOUNTAIN appears (f475). The other two pins have their tap on the strike (96.1–96.3 for f2886–2887; 109.75 for f3292–3293).
3. **60.63–60.80 s: the key plate fades in on top of two unit boxes.** f1819–f1823: a red box and a blue box are under the plate's right half while it goes from faint to solid; the camera move carries them clear by f1826. Five frames; round 3 saw ghosts here, these are the live boxes.
4. **Quote card still 2.0 s.** Faint f2259, full f2261 to f2320 (75.37–77.33), fading f2322, for a source line of ten words and a quote of seven. Unchanged.
5. **The last 1.5 s is near silent.** −51 dBFS at 120.0 falling to −68 at 121.4 under the held chapter card; music stem −40, −45, −52, −55 dBFS for the seconds from 117. There is also a 0.4 s hole at −44 to −48 dBFS at 118.3–118.7, right before "fire". Unchanged.
6. **Label leads its pin at the end.** KINGS MOUNTAIN faint f3290, readable f3291 (109.70); gold pin lands f3292–3293; "Kings" 109.73. One to two frames. Unchanged, measurement only.
7. **One-frame repeats** at f510 (17.00 s, frame difference 0.03 against 3.0 around it, in the slow desk move) and f579 (19.30 s, on a still shot). f631 and f632 are also copies of f630 after the 21.0 s cut. Measurement only.
8. **Lists that do not match the film** (unchanged):
   - `v9_land_sound.json`: "MORE THAN THIRTY CONDEMNED" (film: THIRTY OR MORE CONDEMNED); end label f3294 (film: f3291).
   - `v9_fx_stem.cues.json`: riser "t 6.42", stem's loudest 10 ms at 6.24; wind 2 "t 18.3", stem within 1 dB of its peak from 17.97 to 18.26.
   - `word_times.json`: "sword" 119.96–120.04; the voice is at −19 to −21 dBFS until 119.7 and gone by 119.9.
9. **Voice stem still has flat-topped peaks**: 18 runs of 2 or more samples at full scale, longest 10 samples (21.28 s). The film track has none (peak −1.85 dBFS).
10. **Reading 4 (104.2–107 s): the top line of the cutting is cut through its letters** ("ant Lafferty, John McFall, John Bibby, and Augustine" shows only its lower half) and a grey scan mark stands at the left edge beside "Hobbs." (looked at f3180). The crop, not the wording.

Notes, not scored: Campbell's banner is a plain blue cloth with no face while Ferguson's carries his miniature; FACT_NOTES 27 and OWNER_DECISIONS say no likeness of Campbell exists, so this is intended. The limiter pulls the voice down 1.2–1.4 dB in three half-seconds (9.0, 29.5, 62.0 s) and 1.8 dB for 50 ms at 78.20; elsewhere the voice gain against the stem is 0.98–1.03.

## What is good

- **One voice through both joins.** Details in the table below.
- **Text on the word.** Every timed item lands between −2 and +3 frames of its word or phrase start (the three globe lines aside, accepted). Re-stepped this round: KING card f241 (0); desk card f324 (0); KINGS MOUNTAIN f475 (+1); PATRIOT MILITIA f719/720 (+1); 3 IN THE AFTERNOON f882/883 (+2); LOYALIST MILITIA f1075/1076 (+1/+2); FERGUSON f1411/1412 (0/+1); AMERICANS · ON BOTH SIDES f1585/1586 (+1/+2), holds to f1620, gone by f1630; white flags f1814–1815 on "White" (60.48); CAMPBELL f2169/2170 (−1/0); counter 0 at f2399, 600+ at f2412 (80.40, "six" 80.42); ring f2539 (+2); DECEMBER 1780 f2591/2592 (0/+1); 130 f2697/2698 (0/+1); WHERE DID THE REST GO? f2753/2754 (0/+1); 14 OCTOBER 1780 f2819/2820 (+1/+2); Biggerstaff's pin f2886–2887, label f2890/2891; reading 3 f3007; THIRTY OR MORE CONDEMNED f3009/3010 (+1/+2); NINE HANGED f3087/3088 (0/+1); second marks f3135–3137; last marks f3163–3165; WHAT HAPPENED NEXT f3372 (+1); TO BOTH ARMIES f3401 (+3); CHAPTER ONE f3529/3530; FIRE AND SWORD blurred f3560–3562, sharp f3563 (118.77, "fire" 118.73).
- **Loudness** −14.0 LUFS integrated, true peak −1.8 dBFS, range 2.5 LU, left and right equal within 0.01 dB. No clicks, no flat tops in the film track.
- **Bed never drops out**: 5th-percentile floor −31 to −38.6 dBFS in every 2 s block from 2 to 118 s, battle included; music stem −31 to −37 dBFS per second from 1 to 116 s. Only runs below −45 dBFS: 0–0.12 s, 118.30–118.40 s and the tail from 119.98.
- **Effects do not mask the voice in the opening**: only two 50 ms windows in 0–21.5 s have less than 10 dB of speech-band margin while the voice is above −30 dBFS: 18.10 (6.2 dB) and 19.25 (6.0 dB), both on the quiet edge of a word.
- **Spelling** clean on every card, label, banner, slip and credit line read this round.
- Pennants: 13-star flag under Campbell, Union flag without the red saltire under Ferguson (looked at f2290, f1440).

## Round-3 finds: status

| Round-3 find | Status | Measured now |
|---|---|---|
| MUST 1: voice doubled and comb-filtered in both crossfades | **Gone** | Voice lag against the stem is 190 samples in all four windows (8–16, 30–40, 60–70, 85–95 s); was 190 outside and 95 inside. Least-squares fit per 100 ms through 18.6–20.0 and 76.6–78.4: the 190-sample copy 0.97–1.03, copies at 95, 142 and 285 samples all within ±0.04. Response against the stem: 19.0–19.6 within −0.8/+0.9 dB from 125 to 3160 Hz except +2.4 dB at 1.9 kHz (the wind and landing, an addition, not a notch); 77.0–78.0 within −1.1/+1.4 dB. At 253 and 758 Hz, where the notches were −6.5 and −8.5 dB: −0.1 and +0.4 dB (19.12–19.48), +0.1 and +0.6 dB (77.58–77.82). No level drop at 19.2, 19.3 or 77.6 |
| SHOULD 1: three cards at once 91.8–93.6 | Owner decided | Not scored |
| SHOULD 2: PRISONERS label 105 frames early | Owner decided | Not scored |
| SHOULD 3: quote card 2.0 s | Still there | 75.37–77.33 |
| SHOULD 4: empty second row in the key plate 24.0–35.8 | Owner decided | Not scored |
| SHOULD 5: hard cut at 21.00 | Owner decided | Not scored (f630, difference 16.7) |
| SHOULD 6: second dive stalls three frames in the cloud | Gone | Motion f547–551: 15.7, 7.8, 9.2, 9.2, 11.3 (was 18.5, 4.8, 4.1, 3.9); those frames are full cloud and no hold is visible in the strip f542–f564 |
| SHOULD 7: boxes double for 8 frames at 60.47–60.70 | Improved | Faint doubling on f1812–f1814 only (three frames), clean from f1815. The key plate now comes in over two live boxes, f1819–1823 (should-fix 3) |
| SHOULD 8: second landing 5 frames after the camera stops | Improved on the picture, still buried in the sound | Thud on f579, three frames after the camera settles and one before the boxes fade in; 2 dB louder but under "longer" (should-fix 1) |
| SHOULD 9: highlighter overshoots | Owner decided | Not scored |
| SHOULD 10: last 1.5 s near silent | Still there | −51 to −68 dBFS from 120.0 |
| SHOULD 11: flat-topped voice stem | Still there | 18 runs, longest 10 samples |
| SHOULD 12: end label leads its pin | Still there | f3290/3291 against f3292–3293 |
| SHOULD 13: first pin stands long before its tap | Still there | Pin down f434 (14.47), tap 15.82 (should-fix 2) |
| SHOULD 14: pin colours | Owner decided | Not scored |
| SHOULD 15: one-frame repeats f510, f579 | Still there | Differences 0.03 and 0.03 |
| SHOULD 16: stale lists | Still there | Land list, cue list and "sword" time as before |
| SHOULD 17: effects stem silent 11.07–16.36 | Owner decided | Not scored (now 11.07–16.41) |

## Files

- Film: kingsmountain_test/build/KingsMountain_V9_r4.mp4
- Frame strips used as evidence: (scratch)/criticB4/st/
- This report: (scratch)/criticB4/report.md
