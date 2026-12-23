# SPEC: land on the word (Kings Mountain TEST)

One narration for all versions (`audio/voice_owner.wav`, 121.46 s, a 1.0 s lead-in; word times `audio/word_times.json`, phrase starts
`audio/cues.json`, made with `tools/doc_kit/word_times.py`: 306 of 312 words heard exactly). The rule in every version: each key action
FINISHES on its spoken word; cues are phrase starts after a pause (about 30 ms accurate there). Hits (a pin, a box) land 2 frames before the
word; text is readable on the word or up to 3 frames after; nothing is readable before its word. Check frames: the landing frame and the
frame 4 earlier (`tools/land_check.py FILM LAND.json OUT.jpg` builds the sheet; `build/sheets/v3_land_check.jpg` is V3's).

- **V1 OURS:** `SPEC_V1.md` (per scene: phrase, cue word, what lands, scene second, film frame, check frames).
- **V3 FREE STYLE / V4 KIT:** `SPEC_V3.md` (46 cues, written from the built page: `v3/land.json`).
- **V2 DOCUMENTARY MIX:** the cuts and markers below (from `build/v2_land.json`, written by `tools/assemble_v2.py`); its map parts are V1's.

| para | spoken phrase | cue word | what lands | film s | frame | offset to the word (frames) | check frames |
|---|---|---|---|---|---|---|---|
| k-3 | "Major Patrick Ferguson, was" | Major | marker starts on the diary words 'Maj. Ferguson' (done +0.5 s) | 46.41 | 1392 | +2 | 1388 / 1392 |
| k-3 | "was the only Briton" | was | cut back to the map on 'was the only Briton on the field' | 48.03 | 1441 | -3 | 1437 / 1441 |
| k-4 | "Colonel William Campbell, rode" | Colonel | cut to the dark card COLONEL WILLIAM CAMPBELL · NO PORTRAIT | 71.78 | 2153 | +0 | 2149 / 2153 |
| k-4 | "It is murder to" | It | cut to the quote card IT IS MURDER TO KILL THEM NOW | 75.32 | 2260 | +0 | 2256 / 2260 |
| k-5 | "sixty-five minutes, it was" | sixty-five | marker starts on 'The action continued an hour and five minutes' (done +0.6 s) | 77.72 | 2332 | +0 | 2328 / 2332 |
| k-5 | "six hundred Loyalists were" | six | marker starts on 'taken prisoners, about six hundred' (done +0.6 s) | 80.42 | 2413 | +0 | 2409 / 2413 |
| k-5 | "as prisoners. Hold on" | as | cut back to the map: the prisoners' column leaves the ridge | 83.12 | 2494 | -1 | 2490 / 2494 |
| k-5 | "Two months later, the" | Two | cut to the 1775 map, pushing in on Hillsborough | 86.26 | 2588 | -3 | 2584 / 2588 |
| k-5 | "hundred and thirty of" | hundred | cut to the card ONLY ABOUT 130 | 89.91 | 2697 | +0 | 2693 / 2697 |
| k-5 | "So where did the" | So | cut to the card SO WHERE DID THE REST GO? | 91.76 | 2753 | +0 | 2749 / 2753 |
| k-6 | "One week after the" | One | cut to the date card 14 OCTOBER 1780 on the phrase | 93.95 | 2818 | +0 | 2814 / 2818 |
| k-6 | "the victors put their" | the | cut back to the map: Biggerstaff's, night | 97.47 | 2924 | -3 | 2920 / 2924 |
| k-6 | "than thirty were condemned" | than | marker starts on 'They condemed thirty—in the evening they began to execute' (done +0.9 s) | 100.43 | 3013 | -1 | 3009 / 3013 |
| k-6 | "Nine were hanged that" | Nine | marker starts on 'Mills, Capt. Wilson, Capt. Chitwood, and six others' (done +0.8 s) | 102.99 | 3090 | +3 | 3086 / 3090 |
| k-6 | "three at a time," | three | marker starts on 'They were swung off three at a time' (done +0.6 s) | 104.66 | 3140 | +3 | 3136 / 3140 |
| k-7 | "And it begins, as" | And | cut to the 1775 map: the printed words King Mountain | 114.90 | 3447 | -3 | 3443 / 3447 |
| k-7 | "fire and sword." | fire | cut to the chapter card CHAPTER 1 / FIRE AND SWORD | 118.73 | 3562 | +0 | 3558 / 3562 |

## V4: the two kit shots (rendered by the parent session)
| shot | slot (film s) | spoken | cue | what lands |
|---|---|---|---|---|
| 1 orbit title | 0.00 - 10.50 | "In seventeen eighty, in the Carolinas, Britain was close to winning back the American South, and the plan rested on Americans who would fight for the King." | 1.02 "In seventeen eighty," · 2.28 "in the Carolinas," | the year 1780, then THE CAROLINAS |
| 2 desk atlas | 10.50 - 17.00 | "On the seventh of October, about a thousand of them held a wooded ridge on the border: Kings Mountain." | 15.80 "Kings Mountain." | the pin touches the 1775 map at the printed words "King Mountain" |
