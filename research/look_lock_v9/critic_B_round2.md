# Critic B: timing, on-screen text and sound — KingsMountain_V9_kit.mp4 (121.5 s)

Method: every frame extracted (3,646 frames, frame n = n/30 s, 0-based), each text onset stepped frame by frame on full-size crops; word times from `audio/word_times.json`, cross-checked against voice onsets measured on `build/v9_free.voice.wav` (they agree within 0.03 s except "So" at 91.6, see table). Audio measured on the film's own track, the effects stem and the voice stem. Nothing in the repo was changed.

## Score as a locked reference: 6 / 10

The on-the-word work is now good: 30 of the 36 timed cards, labels, banners and key lines land between 0 and +5 frames of their phrase. It is not lockable yet because of two measured sound faults at the joins, a wrong-era flag, one card that gives away its punchline, and a battle section with no bed under the voice.

## MUST-FIX

1. **19.0–19.6 s and 77.6–78.0 s: the voice is comb-filtered at both joins.** The film audio crossfades two complete mixes (`tools/mix_v9_km.py`: the V1 battle mix in over 19.0–19.6, out over 77.0–78.0) and the voice sits in both, 48 samples (1.0 ms) apart: voice lag against the stem is 190 samples outside the battle and 142 samples inside it. While both play, the voice loses −9.6 dB at 500 Hz and −7.9 dB at 1.5 kHz (19.35–19.55, on "longer"), and −12.6 dB at 500 Hz, −9.9 dB at 1.5 kHz, −10.9 dB at 2.5 kHz (77.60–77.80, on "In sixty-five"). Voice level in 19.0–20.3 is 2.6 dB down against 0.8–1.0 dB everywhere else. Outside the crossfades the response is flat within ±1 dB.
2. **72.3–77.3 s: the flag under Campbell's banner is a Civil War-era US flag, not the 1780 one.** The pennant shows a canton of about five rows of seven to eight stars. The file `assets/media/us_flag_13star.png` itself holds a many-star flag (five rows of 7–8 stars), so the slot name is not its content. Ferguson's Union flag is right for 1780 (no red saltire).
3. **52.13 s: the card "AMERICANS · ON BOTH SIDES" shows the punchline before it is spoken.** Readable from f1564 (52.133); "American" starts 52.79 (f1583.7): **20 frames early**. It is then fully on for only 1.10 s (52.23–53.30) and is fading while the word is still being said (voice ends 53.40).
4. **20.3–77.1 s: there is no bed under the battle, and the pauses fall to near silence.** Background floor (5th percentile of 20 ms level) is −29 to −37 dBFS from 2–20 s and −31 to −38 dBFS from 78–116 s, but −39 to −59 dBFS through the battle. Gaps at −50 dBFS or lower: 28.79–29.34, 50.00–50.48, 59.69–60.20, 74.82–75.31, 76.92–77.15. The battle carries voice and musket shots only. If the owner means the battle to be dry, this is a decision to record; as measured it reads as the music cutting out at the first join and returning at the second.

## SHOULD-FIX

1. **8.03–9.8 s: "AMERICANS WHO WOULD FIGHT FOR THE KING" leaves before the narrator finishes.** Fully on 8.07–9.67 (1.63 s for seven words); "the King" ends 10.03.
2. **117.37 s: "CHAPTER ONE" is readable 8 frames before its phrase.** f3521 (117.367) at about 60 % brightness, full at f3529; "with a threat" starts 117.62. The land list claims 117.62.
3. **29.27 s: "3 IN THE AFTERNOON" fades in 1–2 frames early.** Faint but legible f878 (29.267), half strength f879; "At" starts 29.33 (f880).
4. **80.0 s: the label "PRISONERS" is on screen 104 frames before the word** (card f2400; "prisoners" 83.48). The number is fine: "600" at f2411 (80.367), "600+" at f2412, "six" at 80.42.
5. **Riser peak on the last word of the sentence.** The loudest effect (−16.4 dBFS at 6.26 s) sits on the end of "South" (voice ends 6.40); speech-band margin drops to 5.8–6.8 dB in the 50 ms windows at 5.95 and 6.15. The pause 6.40–6.65 is free and the cloud closes at 6.33–6.40.
6. **Second landing thud inside "no longer existed".** Peak 19.29 s, between "longer" (19.20) and "existed" (19.58); margin 1.3 dB at 19.25, about 10 dB at 19.30–19.35. The camera has already stopped at f574 (19.13).
7. **Second dive judders.** Frame-to-frame motion alternates high/low for 20 frames, f529–548 (17.63–18.27): 18.0, 14.4, 18.8, 13.7 … 30.4, 7.7, 32.5, 9.6. The first dive is smooth. Frame 579 (19.30, the join) is an exact repeat of 578. A smaller hiccup at f2333 (77.77) in the rise.
8. **Card and reading: "600+" beside "taken prisoners, about six hundred".** The narrator says "more than six hundred"; the passage highlighted as proof says "about". The same reading also prints "one hundred and thirty-five" (Rebel dead) seconds before the "130" card.
9. **Date slips show dates nobody says.** "DECEMBER 1780" lands on "Two months later" (86.37) and "14 OCTOBER 1780" on "One week after the battle" (93.97). Both are correct sums, but neither is spoken.
10. **Three cards at once, 91.8–93.6 s:** "600+ PRISONERS", "130 TWO MONTHS LATER" and "WHERE DID THE REST GO?" plus the date slip.
11. **Quote card is short.** 2.0 s (75.37–77.33) for a ten-word source line and a seven-word quote; the small source line cannot be read in that time.
12. **Highlighter overshoots.** Reading 1 runs past "minutes ;" onto the "b" of "but"; reading 4 stops inside "time".
13. **Voice stem has flat-topped peaks.** 24 runs at full scale, longest 10 samples, at 9.21, 12.75, 21.28, 24.01, 29.66, 31.47, 41.57, 62.48, 64.85, 78.22, 94.93 s. The film track itself has none longer than 4 samples.
14. **Opening effects stop for 5.2 s.** The stem is digital silence 11.1–16.3 s: the pin flight, the pin strike (15.80) and the KINGS MOUNTAIN label have no sound.
15. **The last 1.5 s is near silent.** −50 falling to −67 dBFS from 120.0 under the held chapter card.
16. **Small picture slips.** The key plate fades in on top of two unit boxes (60.37–60.50); the key plate shows an empty second row for 11.8 s (24.0–35.8); the desk pins are red at 14–18 s and 96 s but gold at 109 s.
17. **Stale lists.** `build/v9_sound_list.json` disagrees with `build/v9_fx_stem.cues.json` (hit ends 4.29 against 2.62, landing 6.8 against 6.95, no swing whoosh). Cue times differ from measured peaks: hit 1 says 1.02, peaks 0.90; wind 2 says 18.3, peaks 18.14. `v9_land_sound.json` still calls the card "MORE THAN THIRTY CONDEMNED".
18. **Script, read cold.** "Their commander, Major Patrick Ferguson" follows a sentence whose subject is the riflemen; only the red banner says whose commander. "Loyalists" is first used at 35.8 without being tied to "Americans who would fight for the King". "Cut down while surrendering that spring" points at an event the film has not mentioned.

## What is good

- Loudness −14.1 LUFS integrated, true peak −1.8 dBFS, range 2.5 LU, left and right equal.
- Real effects under the title, both dives and the swing, and they sit on their pictures: hits peak at 0.90, 2.22, 5.21 s (letters stand at 0.70–1.0, 2.07, 5.07); riser 6.26 and wind against the cloud closing at 6.33–6.40; swing whoosh 10.57 against fastest blur 10.60–10.67; second wind 18.14 against thickest cloud 18.20–18.33.
- No clicks, no cut-off tails: stem fades reach −48 dB or lower before any stop; the eight transient candidates in the track are shots and paper taps several ms long.
- Effects do not mask the voice otherwise: speech-band margin is 14 dB or more wherever the voice is at normal level. Musket shots (peaks −2.4 to −3.9 dBFS) are placed in the pauses.
- Spelling is clean on every card, label, banner, slip and credit. Numbers agree with the narration: 65, 600+, 130, 30 tally marks (counted), nine marks in three threes.
- Key lines appear on the side's first naming; Campbell's card carries its "as a soldier remembered it, 1823" line.

## First-round finds

| Find | Now |
|---|---|
| Cards readable 2–5 frames before their words | Mostly gone. Still there: "3 IN THE AFTERNOON" 1–2 frames, "CHAPTER ONE" 8 frames |
| Campbell's quote card 8 frames early | Gone: +1 frame |
| Key naming the Loyalists before the narrator | Gone: +1 to +2 frames after "Loyalists" |
| Effect tails lying on the next words | Gone as tails. Two peaks now sit on words (6.26 on "South", 19.29 inside "no longer existed") |
| Card and reading that disagreed | Gone for the condemned card ("THIRTY OR MORE" covers the diary's "thirty" and the spoken "more than thirty"). A milder one remains: "600+" against "about six hundred" |

## Check 1: full table

Difference = first readable frame minus the frame of the word start; negative is early. "Phrase" is the start of the spoken phrase the cue belongs to.

| # | Text or symbol | First readable (frame, s) | Word start (s) | Diff (frames) | Verdict |
|---|---|---|---|---|---|
| 1 | Globe "1780" | f21, 0.700 | "In" 1.01; "seventeen" 1.16 | −9; −14 | Early, accepted by owner |
| 2 | Globe "THE CAROLINAS" | f62, 2.067 | "in the" 2.28; "Carolinas" 2.44 | −6; −11 | Early, accepted |
| 3 | Globe "THE AMERICAN SOUTH" | f152, 5.067 | "the" 5.24; "American" 5.34 | −5; −8 | Early, accepted |
| 4 | Desk map town names and unit boxes | f198–199, 6.60 | none (names never spoken) | n/a | Map lettering; noted |
| 5 | Date slip "1780" | f220, 7.333 | spoken at 1.16 | after | OK |
| 6 | AMERICANS WHO WOULD FIGHT FOR THE KING | f241, 8.033 | "Americans" 8.04 | 0 | On the word; leaves too soon |
| 7 | Desk card "7 OCTOBER 1780" | f324, 10.800 | "On" 10.80; "seventh" 11.04; "October" 11.68 | 0; −7; −26 | On phrase start |
| 8 | Red pin, desk | enters f420, 14.000; touches f474, 15.800 | "Kings" 15.80 | −54 in flight; 0 at touch | Touch on the word |
| 9 | Label KINGS MOUNTAIN | f475, 15.833 | 15.80 | +1 | OK |
| 10 | Battle date slip "7 OCTOBER 1780" | f556–558, 18.53–18.60 | already spoken | after | OK |
| 11 | Key line PATRIOT MILITIA | f719, 23.967 | "Patriot" 23.93 | +1 | OK |
| 12 | Time card 3 IN THE AFTERNOON | f878, 29.267 faint; f879 half | "At" 29.33; "three" 29.75 | −2 / −1; −14 | 1–2 frames early |
| 13 | Key line LOYALIST MILITIA | f1075, 35.833 faint; f1076 | "Loyalists" 35.79 | +1 / +2 | OK |
| 14 | Banner FERGUSON | f1411, 47.033 faint; f1412 | "Ferguson" 47.05 | 0 | OK |
| 15 | AMERICANS · ON BOTH SIDES | f1564, 52.133 | "on both sides" 51.29; "American" 52.79 | +25; **−20** | Early for its key word |
| 16 | White flags | f1826, 60.867 | "White" 60.48 | +12 | OK |
| 17 | Key plate returns, both lines | f1811, 60.367 | both already named | after | OK |
| 18 | Banner CAMPBELL | f2170, 72.333 faint; f2171 | "Campbell" 72.36 | 0 | OK |
| 19 | Quote card "It is murder to kill them now." | f2260, 75.333 | "It" 75.30–75.32 | +1 | OK |
| 20 | 65 MINUTES | f2344, 78.133 | "sixty-five" 77.72; "minutes" 78.30 | +12; −5 | OK, inside the phrase |
| 21 | Reading 1, "an hour and five minutes" | f2345, 78.167; highlight about 78.6 | 77.72 | after | OK |
| 22 | Reading 2, "about six hundred" | scrolls in f2386–2392, 79.53–79.73; highlight f2417, 80.57 | "More" 79.83; "six" 80.42 | −3 text; +4 highlight | OK |
| 23 | Counter card, "600+ PRISONERS" | card f2400, 80.000; "600" f2411; "600+" f2412, 80.400 | "More" 79.83; "six" 80.42; "prisoners" 83.48 | +5; −1; label −104 | Number OK, label early |
| 24 | Red ring round 600+ | f2538, 84.600 | "Hold" 84.55 | +2 | OK |
| 25 | Date slip DECEMBER 1780 | f2591, 86.367 faint; f2592 | "Two" 86.36 | 0 / +1 | On phrase; date never spoken |
| 26 | 130 · TWO MONTHS LATER | f2697, 89.900 half; f2698 | "hundred" 89.91; "thirty" about 90.15 | 0; −7 | OK, inside the phrase |
| 27 | WHERE DID THE REST GO? | f2753, 91.767 faint; f2754 | "So" 91.61 measured (91.76 in the list); "where" 91.92 | +5; −5 | OK |
| 28 | Date slip 14 OCTOBER 1780 | f2819, 93.967 faint; f2820 | "One" 93.92 | +2 | On phrase; date never spoken |
| 29 | Pin, Biggerstaff's | enters f2863, 95.433; touches f2886, 96.200 | "Biggerstaff's" 96.26 | −25 in flight; −2 at touch | OK |
| 30 | Label BIGGERSTAFF'S | f2890, 96.333 faint; f2891 | 96.26 | +3 | OK |
| 31 | THIRTY OR MORE CONDEMNED | f3009, 100.300 | "More" 100.24; "thirty" 100.66; "condemned" 101.32 | +2; −11; −30 | On phrase start |
| 32 | Reading 3, "They condemed thirty" | f3010, 100.333; highlight about 100.87 | 100.24 | +3 | OK |
| 33 | NINE HANGED and first three marks | f3087, 102.900 faint; f3088 | "Nine" 102.89; "hanged" 103.38 | +1; −14 | On phrase start |
| 34 | Reading 4, "swung off three at a time" | f3126–3128, 104.20–104.27; highlight f3142, 104.73 | "three" 104.54 | −9 text; +6 highlight | OK |
| 35 | Second three marks | f3136, 104.533 | "three" 104.54 | 0 | OK |
| 36 | Last three marks | f3166, 105.533 | "from" 105.50 | +1 | OK |
| 37 | Gold pin, Kings Mountain | enters f3269, 108.967; touches f3290, 109.667 | "Kings" 109.73 | −23 in flight; −2 at touch | OK |
| 38 | Label KINGS MOUNTAIN (end) | f3292, 109.733 | 109.73 | 0 | OK |
| 39 | WHAT HAPPENED NEXT | f3372, 112.400 | "what" 112.38 | +1 | OK |
| 40 | TO BOTH ARMIES | f3401, 113.367 faint; f3402 | "to" 113.26 | +3 | OK |
| 41 | CHAPTER ONE | f3521, 117.367 at about 60 %; full f3529 | "with" 117.62 | **−8** | Early; never spoken |
| 42 | FIRE AND SWORD | f3561, 118.700 (ghost f3560) | "fire" 118.69 | 0 | OK |

Not timed: the prisoner column leaving the ridge and the unit boxes at the farm (symbols without text).

## Files

- Film: kingsmountain_test/build/KingsMountain_V9_kit.mp4
- Mix script that makes the two crossfades: kingsmountain_test/tools/mix_v9_km.py
- Flag file: kingsmountain_test/assets/media/us_flag_13star.png
- Frame strips used as evidence: (scratch)/criticB/strips/
