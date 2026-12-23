# SPEC_V1: Kings Mountain TEST V1 "OURS": land-on-the-word table (scene agent, 2026-12-23)

Cue times = `tools/doc_kit/word_times.py` (audio/word_times.json; phrase starts after a pause exact to ~30 ms, mid-sentence words +-0.2 s), typed into
each scene as `W_ = {...}`. Film s = scene s + the scene's start (s1 1.00, s2 20.97, s3 45.53, s4 60.36, s5 77.60, s6 93.86, s7 107.92). Film frame =
round(film s x 30). Check frames = the landing frame and 4 frames earlier (film frames; in the scene's own mp4 subtract round(start x 30)).
Kinds: **hit** = lands on the frame (may be up to 2 frames early) · **move** = an action with a lead that ENDS on the cue · **text** = on the word or up to
3 frames after (fades are started early only inside the pause before the phrase, and only so that they are fully in <= 3 frames after it).
**Looked at** = the frame pair was snapshotted from the built scene and checked by eye (sheets `build/sheet-s*.jpg`, `build/cue-s2.jpg`).

| scene | spoken phrase | cue word | what lands | kind | scene s | film s | film frame | check frames | looked at |
|---|---|---|---|---|---|---|---|---|---|
| s1 | In seventeen eighty | In | plaque 1780 slams in (2D plate; the dive plaque has t 1.02 film) | hit | 0.02 | 1.02 | 31 | 27, 31 |  |
| s1 | (dive) | - | the road trace draws (dive 1.5-3.0 film); the dive camera moves from ~3.05 film | move | 0.50 | 1.50 | 45 | 41, 45 |  |
| s1 | the American South | the | stamp THE AMERICAN SOUTH (dive pin 5.24-7.2 film; dive only) | text | 4.24 | 5.24 | 157 | 153, 157 |  |
| s1 | Americans who would fight | Americans | second red box drops on the ridge (dive pin t0 8.04 film) | hit | 7.04 | 8.04 | 241 | 237, 241 |  |
| s1 | On the seventh of October | (after "October,") | THE DIVE LANDS (sw 10.4 + 1.4 film), right after the phrase (10.80-12.07 film) | move | 10.80 | 11.80 | 354 | 350, 354 | 10.4 / 10.8 / 11.1 (2D: landed framing held, bare ridge, plaque 1780 alone) |
| s1 | about a thousand of them | about | plaque -> 7 OCTOBER 1780 (after the seam: no ghost plate) + 3 red boxes drop onto the crest (11.05, 11.15, 11.25 + 0.2 fall) | hit | 11.25 | 12.25 | 368 | 364, 368 | 11.1 / 11.267 / 11.5 |
| s1 | Kings Mountain | Kings | label KINGS MOUNTAIN fully in (fade starts 14.35, in the pause) | text | 14.80 | 15.80 | 474 | 470, 474 | 14.667 / 14.8 (in on both) |
| s1 | One hour later | One | the ring of 8 blue boxes CLOSES round the 3 red (ride 12.6 -> 16.24 down the road) | move | 16.24 | 17.24 | 517 | 513, 517 | 15.6 / 16.233 (ring closed) |
| s1 | no longer existed | no / longer / existed | the 3 red boxes fade one by one (BW.wipe starts 17.90, 18.20, 18.58) | hit | 17.90 | 18.90 | 567 | 563, 567 |  |
| s2 | about nine hundred riflemen | about | 8 blue boxes LAND at the west (r2: drops start 0.56-0.83, 0.2 s early) | hit | 0.76 | 21.73 | 652 | 648, 652 |  |
| s2 | Patriot militia | Patriot | THE ARMIES key steps in; the two columns start round the ridge | text | 2.96 | 23.93 | 718 | 714, 718 |  |
| s2 | At about three | At | plaque -> watch 3:00 IN THE AFTERNOON (swap started 0.55 s early, in the pause: half in at 8.27, in at 8.4) | text | 8.38 | 29.35 | 880 | 876, 880 | 8.267 / 8.4 / 8.5 |
| s2 | the riflemen surrounded | surrounded | the ring CLOSES: all 8 blue boxes reach their stations (rides 3.01 -> 10.94) | move | 10.94 | 31.91 | 957 | 953, 957 | 10.8 / 10.933 (ring closed) |
| s2 | and climbed it | climbed | the SE side (4 boxes) finishes the climb (11.71 -> 12.53) | move | 12.56 | 33.53 | 1006 | 1002, 1006 |  |
| s2 | from every side | every | the NW side + the NE end finish the climb (12.51 -> 13.33) | move | 13.36 | 34.33 | 1030 | 1026, 1030 |  |
| s2 | (pause) | - | VOLLEY 1 first flash | hit | 13.97 | 34.94 | 1048 | 1044, 1048 |  |
| s2 | The Loyalists charged | charged | 3 SW red boxes land downhill (start 14.72 on "The Loyalists") | move | 15.42 | 36.39 | 1092 | 1088, 1092 | 15.3 / 15.433 (landed) |
| s2 | again and again | again (1st) | 2 centre red boxes land down the NW slope (17.23 -> 17.83) | move | 17.83 | 38.80 | 1164 | 1160, 1164 |  |
| s2 | again and again | again (2nd) | 2 NE red boxes land (17.89 -> 18.44) | move | 18.44 | 39.41 | 1182 | 1178, 1182 |  |
| s2 | (pause) | - | VOLLEY 2 first flash | hit | 18.83 | 39.80 | 1194 | 1190, 1194 |  |
| s2 | the riflemen gave ground | gave | all 8 blue boxes finish stepping back (20.51 -> 21.06) | move | 21.06 | 42.03 | 1261 | 1257, 1261 |  |
| s2 | then came back | then | all 8 blue boxes back at close range (21.34 -> 21.84) | move | 21.84 | 42.81 | 1284 | 1280, 1284 | 21.733 / 21.867 (back) |
| s2 | from tree to tree | from | short bounds forward begin (SE 22.75, NW 23.15) | move | 22.70 | 43.67 | 1310 | 1306, 1310 |  |
| s2 | (silence) | - | VOLLEY 3 first flash | hit | 23.83 | 44.80 | 1344 | 1340, 1344 |  |
| s3 | Major Patrick Ferguson | Major | his mounted box lands (drop-in starts 0.61, in place of the red box at his camp); r2: the tag FERGUSON on the surname (1.42 -> 1.52) | hit | 0.83 | 46.36 | 1391 | 1387, 1391 | 0.7 / 0.833 |
| s3 | was the only Briton | was | light circle on Ferguson | text | 2.60 | 48.13 | 1444 | 1440, 1444 |  |
| s3 | Every other man | Every | all 14 other boxes pulse | hit | 4.97 | 50.50 | 1515 | 1511, 1515 |  |
| s3 | on both sides | on | THE ARMIES key pulses | hit | 5.76 | 51.29 | 1539 | 1535, 1539 |  |
| s3 | was an American | was | r2: parchment card AMERICANS · ON BOTH SIDES, low in the frame (0.45 s rise from 6.52: half at 6.6, in at 6.83); out 7.67, before the volley | text | 6.82 | 52.35 | 1570 | 1566, 1570 |  |
| s3 | (pause) | - | volley first flash (r2: 8.00) | hit | 8.00 | 53.53 | 1606 | 1602, 1606 |  |
| s3 | Ferguson tried to cut his way out | out | his box reaches the gap at the NE end (ride 8.60 -> 10.02) | move | 10.02 | 55.55 | 1666 | 1662, 1666 |  |
| s3 | and was shot | and | his box fades (BW.wipe starts), the tag tips; six single shots 10.57-10.79 just before | hit | 10.84 | 56.37 | 1691 | 1687, 1691 | 10.7 / 10.833 (shots, then the fade) |
| s3 | hit by at least six bullets | hit | light circle on the spot | text | 12.42 | 57.95 | 1738 | 1734, 1738 |  |
| s4 | White flags | White | r2: white flags (twice the size, pop) from the scene's first frame 0.02, all 6 by 0.78 | text | 0.12 | 60.48 | 1814 | 1810, 1814 |  |
| s4 | (pause) | - | ragged volley first flash | hit | 1.30 | 61.66 | 1850 | 1846, 1850 |  |
| s4 | The firing did not stop | (after "stop.") | VOLLEY 1 first flash in the pause | hit | 3.59 | 63.95 | 1918 | 1914, 1918 |  |
| s4 | while surrendering | surrendering | r2: second red box fades (was "Patriots" 5.56) | hit | 7.14 | 67.50 | 2025 | 2021, 2025 |  |
| s4 | kept shooting | (after "shooting,") | VOLLEY 2 first flash in the pause | hit | 9.52 | 69.88 | 2096 | 2092, 2096 |  |
| s4 | Colonel William Campbell | Colonel | r2: blue tag CAMPBELL on the surname (starts 11.90, "Campbell" 12.00) | text | 11.42 | 71.78 | 2153 | 2149, 2153 | 11.3 / 11.433 |
| s4 | rode among them | them | his box arrives among the surrendered (ride 12.89 -> 13.54) | move | 13.54 | 73.90 | 2217 | 2213, 2217 | 13.4 / 13.533 (arrived) |
| s4 | It is murder to kill them now | It | parchment quote card (rise 14.61 -> 15.06 = fully in 3 frames after) | text | 14.96 | 75.32 | 2260 | 2256, 2260 | 14.833 / 15.067 (card in) |
| s5 | In sixty-five minutes | In | ledger KINGS MOUNTAIN / 7 October 1780 ON from the scene's first frame | text | 0.02 | 77.62 | 2329 | 2325, 2329 | 0.033 / 0.3 (ledger on, row in) |
| s5 | In sixty-five minutes | sixty-five | ledger row 65 MINUTES | text | 0.12 | 77.72 | 2332 | 2328, 2332 |  |
| s5 | More than six hundred | More | r2: parchment card MORE THAN 600 PRISONERS (0.45 s rise from 2.12 in the pause) + the column starts off the ridge + THE ARMIES | text | 2.42 | 80.02 | 2401 | 2397, 2401 | 2.3 / 2.467 |
| s5 | Hold on to that number | Hold | the card pulses | hit | 6.97 | 84.57 | 2537 | 2533, 2537 |  |
| s5 | Two months later | Two | plaque -> DECEMBER 1780 | text | 8.76 | 86.36 | 2591 | 2587, 2591 | 8.633 / 8.767 (plaque turns on the frame) |
| s5 | only about a hundred and thirty | only | r2: parchment card ONLY ABOUT 130 (rise from 11.16); the prisoners leave one by one from 9.26, ONE red box left on the word | text | 11.46 | 89.06 | 2672 | 2668, 2672 | 11.333 / 11.467 |
| s5 | So where did the rest go | So | question marks over two ghost boxes | text | 14.16 | 91.76 | 2753 | 2749, 2753 |  |
| s6 | One week after the battle | One | plaque -> 14 OCTOBER 1780 | text | 0.09 | 93.95 | 2818 | 2814, 2818 | 0.033 / 0.2 (plaque turned) |
| s6 | at a farm called Biggerstaff's | Biggerstaff's | the column ARRIVES (march 0.05 -> 2.40) + place label (r2: fade starts 1.95: readable on the word) | move | 2.40 | 96.26 | 2888 | 2884, 2888 | 2.267 / 2.4 (arrived) |
| s6 | the victors put their prisoners on trial | trial | the ring of 4 blue boxes complete round the prisoners (3.81 -> 5.34) | move | 5.34 | 99.20 | 2976 | 2972, 2976 |  |
| s6 | More than thirty | More | r2: parchment card MORE THAN THIRTY CONDEMNED (rise from 6.12 in the pause) | text | 6.42 | 100.28 | 3008 | 3004, 3008 |  |
| s6 | Nine were hanged | Nine | ledger BIGGERSTAFF'S / 14 October 1780 (fade 8.63 -> 9.23) + row NINE HANGED | text | 9.03 | 102.89 | 3087 | 3083, 3087 | 8.9 / 9.1 |
| s6 | that night | night | the light reaches night (fall 8.63 -> 10.08); r2: the light circle on the farm from 9.68 | move | 10.08 | 103.94 | 3118 | 3114, 3118 |  |
| s6 | three at a time | three | ledger row THREE AT A TIME | text | 10.70 | 104.56 | 3137 | 3133, 3137 |  |
| s6 | by torchlight | by | light circle widens on the farm | text | 12.53 | 106.39 | 3192 | 3188, 3192 |  |
| s7 | who won at Kings Mountain | Kings | label + gold ring on the ridge | text | 1.81 | 109.73 | 3292 | 3288, 3292 |  |
| s7 | what happened next | what | gold title WHAT HAPPENED NEXT (tOn 4.61: the fade-in runs ~4.1-4.6, about half strength on the word) | text | 4.46 | 112.38 | 3371 | 3367, 3371 | 4.333 / 4.467 (r1, before the 0.15 s advance: faint / half) |
| s7 | to both armies | to | subtitle TO BOTH ARMIES (0.35 s fade from 5.24) | text | 5.34 | 113.26 | 3398 | 3394, 3398 |  |
| s7 | with a threat | with | the gold title leaves | move | 9.70 | 117.62 | 3529 | 3525, 3529 |  |
| s7 | fire and sword | fire | chapter card CHAPTER 1 / FIRE AND SWORD: slam hit frame (slam starts 10.59) | hit | 10.81 | 118.73 | 3562 | 3558, 3562 | 10.667 / 10.8 / 10.9 (empty / mid-slam / in) |

## Notes
- **r2 (critic round, 2026-12-23).** Dive sw 14.4 -> 10.4 (landing film 11.8); s1 reworked for it; s3/s4 plaque = the date (no watch after s2); number cards in the parchment family (s3, s5, s6); no march dust (s2-s6); s5 closer with a 7-box column that thins; s6 light from "that night"; s7 steady push under the title. Looked at: `build/sheet-r2-A.jpg`, `-B.jpg`, `-C.jpg` (the `sheet-s*.jpg` are round 1).
- **s1 / the dive (round 1 text, superseded by the s1 rows above: the 2D plate now keeps 1780 through the seam and turns at film 12.25; the label is no longer under the dive).** `dive/films/kingsmountain_test.json` is in FILM seconds (sw 14.4, landing 15.80); scene s1 starts at film 1.0. Under the dive only the dive's own pins show: plaque 1780 (1.02), the road trace (3.64-5.3), the second red box (8.04), the stamp (9.32). The 2D scene shows from the seam (film 15.4-16.0). The plaque's `7 October` therefore first shows at the seam, ~4.7 s after "On the seventh of October": the locked dive plaque takes one text. The label KINGS MOUNTAIN is in the 2D scene from film 15.42, under the dive cover, so the seam's crossfade reveals it on the word (half at ~15.9, full at 16.0).
- **Plaque swaps** (date -> watch) take 0.8 s in the locked overlay (old out 0.35 s, new in 0.3-0.8 s): s2's is started 0.55 s early (r1 at 0.7 s early was fully in 3 frames BEFORE the word; r2 looked at: 8.267 half, 8.4 in). Plain date changes turn on their frame.
- **Cards**: `GG.card` rises over 0.7 s (power3.out, readable after ~0.25 s): started 0.25 s early where a pause precedes the phrase; the ledger fades 0.6 s (started 0.4 s early in s6; ON from frame 0 in s5); the parchment note 0.45 s (started 0.35 s early); `slam` 0.24 s (hit frame = the onset).
- **Shots** are only in voice pauses (first flash on a frame start), except the six single shots at Ferguson (s3 10.57-10.79), in the short breath between "out," and "and was shot".
- Mid-sentence cue words ("surrounded", "climbed", "every", "charged", "again.", "gave", "them", "night", "only") carry whisper's +-0.2 s; phrase starts after a pause are exact.
- Not snapshotted after their last timing nudge: s7 gold title (tOn moved 0.15 s earlier after the sheet). `tools/shot_risk.py` needs a render's shot log (not run).
