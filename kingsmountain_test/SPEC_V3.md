# SPEC: V3 FREE STYLE (the desk atlas): land on the word

Written from the built page (`v3/dump_land.cjs` -> `v3/land.json`); cue times from `audio/word_times.json` (phrase starts after a pause, ~30 ms).
A landing is the frame on which the action is FINISHED (pin down, number readable, card readable). Hits land 2 frames before the word, text on the word or up to 3 frames after. Check frames: 4 frames before (not yet) / the landing frame.

| para | spoken phrase | cue word (source) | what lands | film s | frame | offset to the word (frames) | check frames |
|---|---|---|---|---|---|---|---|
| k-1 | "In seventeen eighty, in" | In (asr) | the raised year 1780 has landed | 1.02 | 31 | +0 | 27 / 31 |
| k-1 | "in the Carolinas, Britain" | in (asr) | THE CAROLINAS has landed under the year | 2.28 | 68 | +0 | 64 / 68 |
| k-1 | "the American South, and" | the (asr) | line THE AMERICAN SOUTH | 5.24 | 157 | +0 | 153 / 157 |
| k-1 | "and the plan rested" | and (asr) | line AMERICANS WHO WOULD FIGHT FOR THE KING | 6.78 | 203 | +0 | 199 / 203 |
| k-1 | "On the seventh of" | On (asr) | date slip reads 7 OCTOBER 1780 | 10.80 | 324 | +0 | 320 / 324 |
| k-1 | "Kings Mountain. One hour" | Kings (asr) | the brass pin touches the paper at King Mountain (2 frames early: a hit) | 15.73 | 472 | -2 | 468 / 472 |
| k-1 | "Kings Mountain. One hour" | Kings (asr) | raised lettering KINGS MOUNTAIN (text: on the word +2 frames) | 15.87 | 476 | +2 | 472 / 476 |
| k-1 | "One hour later, that" | One (asr) | line ONE HOUR LATER | 17.24 | 517 | +0 | 513 / 517 |
| k-2 | "nine hundred riflemen: Patriot" | nine (asr) | the number 900 is readable | 22.05 | 662 | +0 | 658 / 662 |
| k-2 | "Patriot militia from Virginia," | Patriot (asr) | key line PATRIOT MILITIA | 23.93 | 718 | +0 | 714 / 718 |
| k-2 | "At about three in" | At (asr) | time slip 3 IN THE AFTERNOON | 29.35 | 881 | +0 | 877 / 881 |
| k-2 | "ridge, and climbed it" | ridge, (asr) | the blue ring is closed round the hill (end of the surround) | 32.76 | 983 | +3 | 979 / 983 |
| k-2 | "charged downhill with the" | charged (asr) | the first red bayonet charge reaches its furthest point | 36.42 | 1093 | +1 | 1089 / 1093 |
| k-2 | "again. Each time, the" | again. (asr) | the second charge (the other side) reaches its furthest point | 39.35 | 1180 | -2 | 1176 / 1180 |
| k-2 | "from tree to tree." | from (asr) | the blue ring is back on the slope | 43.51 | 1305 | -5 | 1301 / 1305 |
| k-3 | "Major Patrick Ferguson, was" | Major (interp) | name slip MAJOR PATRICK FERGUSON | 46.36 | 1391 | +0 | 1387 / 1391 |
| k-3 | "was the only Briton" | was (asr) | sub-line 'the only Briton on the field' | 48.13 | 1444 | +0 | 1440 / 1444 |
| k-3 | "on both sides, was" | on (asr) | line ON BOTH SIDES: AMERICANS | 51.29 | 1539 | +0 | 1535 / 1539 |
| k-3 | "and was shot from" | and (asr) | Ferguson's block is struck and tips over | 56.37 | 1691 | +0 | 1687 / 1691 |
| k-3 | "six bullets. White flags" | six (asr) | the number 6 is readable | 58.71 | 1761 | +0 | 1757 / 1761 |
| k-4 | "White flags went up." | White (asr) | the first white flag is up | 60.48 | 1814 | +0 | 1810 / 1814 |
| k-4 | "The firing did not" | The (asr) | blue shots go on after the flags | 62.25 | 1868 | +0 | 1864 / 1868 |
| k-4 | "Colonel William Campbell, rode" | Colonel (asr) | name slip COLONEL WILLIAM CAMPBELL (no portrait exists) | 71.78 | 2153 | +0 | 2149 / 2153 |
| k-4 | "It is murder to" | It (asr) | the quote card is fully readable | 75.32 | 2260 | +0 | 2256 / 2260 |
| k-5 | "In sixty-five minutes, it" | In (asr) | the number 65 is readable | 77.62 | 2329 | +0 | 2325 / 2329 |
| k-5 | "minutes, it was over." | minutes, (asr) | marker starts on the diary line 'The action continued an hour and five minutes' (done +0.55 s) | 78.07 | 2342 | -7 | 2338 / 2342 |
| k-5 | "six hundred Loyalists were" | six (asr) | the number 600+ is readable (count-up finished) | 80.42 | 2413 | +0 | 2409 / 2413 |
| k-5 | "six hundred Loyalists were" | six (asr) | marker starts on the diary line 'taken prisoners, about six hundred' (done +0.55 s) | 80.42 | 2413 | +0 | 2409 / 2413 |
| k-5 | "Hold on to that" | Hold (asr) | the red ring is drawn round 600+ (finished +0.5 s) | 84.57 | 2537 | +0 | 2533 / 2537 |
| k-5 | "Two months later, the" | Two (asr) | date slip reads DECEMBER 1780 | 86.36 | 2591 | +0 | 2587 / 2591 |
| k-5 | "hundred and thirty of" | hundred (asr) | the number 130 is readable; the pin is down at Hillsborough | 89.91 | 2697 | +0 | 2693 / 2697 |
| k-5 | "So where did the" | So (asr) | line WHERE DID THE REST GO? | 91.76 | 2753 | +0 | 2749 / 2753 |
| k-6 | "One week after the" | One (asr) | date slip reads 14 OCTOBER 1780 | 93.95 | 2819 | +0 | 2815 / 2819 |
| k-6 | "Biggerstaff's, the victors put" | Biggerstaff's, (asr) | the pin touches the paper at Biggerstaff's (approximate position) | 96.19 | 2886 | -2 | 2882 / 2886 |
| k-6 | "Biggerstaff's, the victors put" | Biggerstaff's, (asr) | raised lettering BIGGERSTAFF'S | 96.33 | 2890 | +2 | 2886 / 2890 |
| k-6 | "More than thirty were" | More (asr) | heading MORE THAN THIRTY CONDEMNED | 100.28 | 3008 | +0 | 3004 / 3008 |
| k-6 | "thirty were condemned to" | thirty (asr) | marker starts on the diary line 'They condemed thirty' (done +0.7 s) | 100.78 | 3023 | +4 | 3019 / 3023 |
| k-6 | "Nine were hanged that" | Nine (asr) | heading NINE HANGED + the first three marks | 102.89 | 3087 | +0 | 3083 / 3087 |
| k-6 | "three at a time," | three (asr) | the second three marks | 104.56 | 3137 | +0 | 3133 / 3137 |
| k-6 | "three at a time," | three (asr) | marker starts on 'They were swung off three at a time' (done +0.5 s) | 104.61 | 3138 | +1 | 3134 / 3138 |
| k-6 | "from an oak, by" | from (asr) | the last three marks | 105.50 | 3165 | +0 | 3161 / 3165 |
| k-6 | "by torchlight. Everyone remembers" | by (asr) | the torch glow swells | 106.39 | 3192 | +0 | 3188 / 3192 |
| k-7 | "what happened next, to" | what (asr) | line WHAT HAPPENED NEXT | 112.38 | 3371 | +0 | 3367 / 3371 |
| k-7 | "to both armies. And" | to (asr) | line TO BOTH ARMIES | 113.26 | 3398 | +0 | 3394 / 3398 |
| k-7 | "with a threat: fire" | with (asr) | kicker CHAPTER ONE | 117.62 | 3529 | +0 | 3525 / 3529 |
| k-7 | "fire and sword." | fire (asr) | chapter title FIRE AND SWORD has landed | 118.73 | 3562 | +0 | 3558 / 3562 |
