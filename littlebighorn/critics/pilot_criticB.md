# Little Bighorn PILOT: CRITIC B (story + sync / sound + readability)

Judged: `build/pilot.mp4` (57.43 s, 1920x1080, 30 fps; c1 0-18.93, c2 18.93-38.06, c3 38.06-57.44) and `build/pilot_k5d.mp4` (25.07 s, ch5-5
Wolf Mountain). Method: faster-whisper base.en word timestamps on both files, 2 fps contact sheets + full-res crops (plaque, key, ledger,
stamp, river name), per-frame motion and brightness (192x108 grey diff), 50 ms RMS of the mix vs `audio/voice.wav` around every shot,
ffmpeg ebur128. Voice = plain Kokoro (I judged timing and mix, not timbre).

## STAKES TEST: PASS

First spoken sentence (0.00-12.82): *"In the summer of eighteen seventy-six, the Lakota and Cheyenne were about to win one of the greatest
victories any Native people ever won over the United States Army, and within a year, lose the land they were fighting for."*
The main clause names what is about to be won (the battle) and what is about to be lost (the land). It is written for this story only: you
can't swap the names and reuse it. It also carries the film's whole paradox, so **the promise is spoken by 10.2-12.8 s** (target ~10-15 s:
PASS). Weakness: it's long (39 words, 12.8 s) and the turn "and within a year, lose" doesn't come until 10.2 s. That's fine for In The
Margins, but nothing on screen backs it up (see fix 2).

## Scores

| | Score | |
|---|---|---|
| STORY + SYNC | **7 / 10** | Strong cold open, honest, and most cards land on their word. Problems: the first 8 s of the hook are slow, text from the key and ledger shows before (or without) its word, two lines need hedging, and the last line of c3 can't be read from the picture. |
| SOUND + READABILITY | **6.5 / 10** | Loudness on target. But one musket ripple and one cannon tail run under spoken words, Wolf Mountain has no red rifle fire, and much of the text is too small for a phone (stamp, key subtitles, ledger, banner names, river name). |

**Verdict: YES-with-fixes.** The stakes line passes and nothing blocks. Fixes 1-6 should go in before the full render. Fixes 1, 3 and 4 are
render-free edits to the scene timeline/script; fix 5 is an audio-only re-mix (`--audio-only`).

## Measurements

- **Loudness, pilot:** integrated **-14.0 LUFS** (PASS), true peak **-1.5 dBTP** (PASS, but exactly on the limit: keep 0.3 dB of headroom on
  the full film), LRA 2.6 LU. **k5d:** **-14.4 LUFS** (PASS within ±0.5), true peak **-1.9 dBTP** (PASS), LRA 6.7 LU.
- **Music bed:** in the voice gaps (12.95-13.85, 17.95-18.8, 37.1-38.05) the mix sits only ~8 dB above voice residue, so the bed is around
  -35 dBFS or lower, which is effectively silent. That's within the quiet-music lock, but the hook has no sonic lift at all. I found no
  whoosh under the dive (9.3-10.1 s); check this against r22.
- **Frame 0** is a near-black frame (mean luma 25 vs 100 from frame 1): a one-frame black pop at the very start.
- **Cloud whiteout** in the dive: frames 280-301 (9.33-10.03 s), luma ~200, 0.7 s.

## Sync log (whisper word time vs on-screen event)

| Film t | Event | Word (whisper) | Result |
|---|---|---|---|
| 0.0 | 6 unit pins, clouds | — | units in frame 0 OK |
| 1.0 | plaque **June 1876** | "1876" 0.68 | year OK; **"June" is not spoken until 19.88** (minor) |
| 5.5 | stamp A GREAT VICTORY | "greatest victories" 5.14-5.50 | OK |
| 7.5 | route line draws | — | new event OK |
| 8.3-10.5 | dive (motion spike starts s8) | — | **late: rule ~6 s** |
| 11.0 | village tents + THE ARMIES key | — | key subtitle reads "the village" (village not spoken until 21.98) |
| 15.5 | Montana Territory | "Montana" 15.22 | OK |
| 17.4-17.8 | carved *Little Bighorn* | "Little Bighorn" 17.38 | OK |
| 19.0 | plaque 1876 / **25 June** | "25th" 19.20, "June" 19.88 | 0.2 s early at the cut, acceptable |
| 21.0 | red boxes pour in | "warriors defending" 20.72 | OK |
| ~23.3 | Custer banner | "George Armstrong Custer" 23.02-24.08 | OK |
| 24.80-25.13 | musket ripple 1 | gap between "and" and "every" (24.75-25.08) | **micro-gap, tail under "every man"** |
| 27.07-27.57 | musket ripple 2 | sentence pause 27.05-27.6 | OK |
| 28.0 | plaque **26 June** | "By the next evening" 27.62-28.22 | OK |
| 29.5 | ledger: 268 US DEAD | "268" 29.18 | OK |
| 30.5 | ledger: CUSTER AND ABOUT 210 MEN | **never spoken** | defect |
| 31.5 | ledger: NOT ONE LEFT ALIVE | **never spoken** (closest: "every man", 25.18) | defect |
| 32.5 | stamp THE WORST DEFEAT | "worst defeat" 32.80 | OK (0.3 s early, fade-in) |
| 38.07 | white flash cut + plains | c3 start | OK (scripted) |
| 38.5 | plaque 1876 -> 1877 | "eight months later" 38.38 | OK |
| 40.0 | seal 1877 / ACT OF CONGRESS | "act of Congress" 39.92 | OK |
| 43.0 | Black Hills label | "Black Hills" 42.66 | OK |
| 43.0-43.5 | hatching red -> blue | "took" 42.22 | 0.8-1.3 s late (minor) |
| 44.5 | MORE THAN 7,000,000 ACRES | "more than seven million acres" 43.98-45.12 | OK |
| 38-57 | key subtitle **"the men who beat Custer"** | spoken 50.60 | text 12 s before its word (tiny) |
| 52.5-53.0 | red box turns grey | "dead" 51.82 | ~1 s late; prison and charity not readable |
| 55.0 | blue round-symbol boxes join the red ones | "charity of the government" 54.42 | the symbol can't be read |
| k 0.0 | key: **"Miles's infantry", "Crazy Horse's warriors"** | "Miles" 1.40, "Crazy Horse" 7.48 | **names on screen before their words** |
| k 0.0 | January 1877 | "January" 0.08 | OK |
| k 1.0 | NELSON A. MILES banner | "Nelson Miles" 1.16 | OK |
| k 5.6 | plaque **8 January** | "eighth" 5.80 | OK |
| k 6.5 | snow specks | "blizzard" 6.46 | on time, but it reads as stars, not a blizzard |
| k 7.5 | CRAZY HORSE tag | "Crazy" 7.48 | OK |
| k 9.5 | Wolf Mountain | 9.48 | OK |
| k 12.10 | cannon 1 | gap 12.05-12.40 between "opened up," and "and after" | **tail (-10..-12 dBFS for ~0.6 s) masks "and after a few"** |
| k 15.5 | red boxes draw off | "drew off" 15.30 | OK |
| k 16.10 | cannon 2 | gap before "Few" 16.86 | tail touches "Few" (borderline) |
| k 17.0 | FEW MEN DIED ON EITHER SIDE | "Few men died" 16.86 | OK |

## Hook rules

- **First frames move:** FAIL-ish. Frames 1-240 (0.03-8.0 s) average only 0.24-0.77 grey-levels of motion per frame. The units creep and the
  clouds drift, but the picture reads as a still map for 8 s.
- **Something new every 2-4 s:** FAIL in 1.0-5.5 (4.5 s with nothing new between plaque and stamp). After 7.5 s the pacing is good
  (route 7.5, dive 8.3, village/key 11, split 13, label 15.5, river 17.4, cut 18.9, red attack 21, banner 23.3, volleys 24.8/27, plaque 28,
  ledger 29.5-31.5, stamp 32.5, pull-out 33, cut 38, plaque 38.5, seal 40, hatch 43, card 44.5, units 49.5, grey 52.5, blue 55).
  Borderline holds: 45.0-49.0 (card plus a static map, only the label fade at 46.5) and 33.5-38.0 (blue boxes idle by the river while the red
  move).
- **Camera dive within ~6 s:** FAIL (starts ~8.3 s, through clouds by 9.3).
- **Stamp in the first second:** not met (first text is the plaque at 1.0; first stamp 5.5). Rule 1c (nothing before its word) correctly
  stops a stamp at 0.0, so the fix is to bring the spoken words forward, not to put the stamp early (fix 1).
- **Promise spoken by ~10-15 s:** PASS (10.2-12.8). **Nothing on screen before its word:** mostly PASS. Exceptions are in the log: ledger
  lines that are never spoken, key subtitles, and "June" on the plaque.

## Numbered fixes (most important first)

1. **c1 0.0-8.3: the hook is a still map for 8 s and the dive starts at 8.3 (rule ~6 s).** Start the camera push from frame 1 (slow drift
   then accelerate), move the blue column visibly (≥ 40 px/s at 1080p) so the first frames clearly move, and start the dive on "United States
   Army" (~8.3 s is too late; aim for "greatest victories" at ~5.5 s, with the stamp riding into the dive). Add one event at ~3.0 s ("Lakota
   and Cheyenne", 2.64-3.32): pulse the red village pins or let them catch the light. That fills the 1.0-5.5 gap without text appearing
   before its word.
2. **c1 10.2-12.8: the turn "and within a year, lose the land they were fighting for" happens under a cloud whiteout and a plain landing.**
   That's the promise of the whole film, and the picture shows nothing. After the landing (~11 s), show the land as a faint red hatch over
   the valley/hills that thins or pulses on "lose the land" (12.0). Keep it subtle (no text): it plants the c3 hatch change.
3. **c2 30.5 and 31.5: ledger lines CUSTER AND ABOUT 210 MEN and NOT ONE LEFT ALIVE are never spoken** (rule 1c). Either change the line to
   "...wiped out George Armstrong Custer and all of his five companies, about two hundred and ten men. Not one was left alive." (fact OK:
   FACT_NOTES "about 210"), with the ledger lines on "two hundred and ten" and "Not one", or cut the ledger to the spoken numbers (268 US
   DEAD + header).
4. **Truth hedges still open (c2 27.6-31.4 and 32.5-36.7).** FACTCHECK_A already flagged "By the next evening, two hundred and sixty-eight
   Americans were dead" as HEDGE (268 includes scouts/civilians and men who died of wounds later): use "In all, two hundred and sixty-eight
   Americans were killed." "The worst defeat the United States Army ever suffered in the Indian Wars" is challengeable: St. Clair's defeat
   (1791, 600+ soldiers killed) was an Indian Wars battle. Say "the worst defeat the Army ever suffered in the wars on the Plains"
   (Britannica / Encyclopedia of the Great Plains wording in FACT_NOTES). The stamp THE WORST DEFEAT can stay.
5. **Sound, gun timing (audio-only re-mix plus one voice pause).**
   (a) c2 24.80: musket ripple 1 sits in a 0.33 s word gap ("and | every") and its tail runs under "every man". Move it to the comma after
   "village" (~22.2) only if the voice gets a 0.6 s pause there. Otherwise drop ripple 1 and keep ripple 2 (27.07, a clean sentence pause),
   which is good.
   (b) k5d 12.10: cannon 1 fires in a 0.35 s gap and its tail (-10 to -12 dBFS for ~0.6 s, louder than the voice) masks "and after a few
   hours". Insert a ~0.9 s voice pause after "The guns opened up," and put the flash/boom there. That makes the line pay off on action.
   (c) k5d: the script asks for red rifle shots in another pause, but there are **none** (volleys: [] in `pilot_k5d_audio_log.json`). Add one
   short red ripple at the "Wolf Mountain." pause (9.9-10.9), aimed at the blue hill.
   (d) Keep the true peak ≤ -1.8 dBTP on the full film (the pilot sits exactly at -1.5).
6. **Phone readability (re-render of the text layers).** Sizes at 1080p:
   - stamp A GREAT VICTORY ~25 px caps, 370 px wide: take it to ≥ 40 px caps, like the MORE THAN 7,000,000 ACRES card, which reads fine
   - THE ARMIES subtitles ("US Army", "the village", "Miles's infantry") ~12 px italic and side names ~16 px: unreadable on a phone. Drop
     the subtitles or set them at ≥ 20 px.
   - ledger lines ~20 px caps on a 640 px card: take them to ≥ 28 px.
   - banner names (GEORGE A. CUSTER, NELSON A. MILES) ~14 px
   - carved *Little Bighorn* ~20 px light italic
7. **k5d 0.0 and c3 38-50: the THE ARMIES key subtitles name people before the narrator does** ("Miles's infantry" 1.4 s early, "Crazy
   Horse's warriors" 7.5 s early, "the men who beat Custer" 12 s early, c1 "the village" 11 s early). Use a generic subtitle ("US Army" /
   "Lakota · Northern Cheyenne" only) or swap it in on the word. This is also the readability fix from item 6.
8. **c3 49.0-57.4: "dead, in prison, or living on the charity of the government" can't be read from the picture.** Boxes turn grey ~1 s
   after "dead" (51.82 -> 52.8), and the blue round-symbol boxes at 55.0 mean nothing to a viewer. Put the grey turn on "dead" (51.8). Show a
   small dark bar/cage mark on one box on "prison" (52.5). On "charity of the government" (54.4), slide the red boxes into a ration/agency
   pin (one small tag AGENCY on the word). Alternatively, use three tiny tags on their words (DEAD / PRISON / AGENCY), one at a time.
9. **c2 19.0-21.0: "warriors defending their village" with no village in frame.** The c2 framing cuts the tents off (they were on screen in
   c1 until 18.9). Frame c2 so the northern end of the tent line stays in the top-left. Without that, "defending their village" points at
   nothing, and the cut from c1 reads as a jump.
10. **c1 9.33-10.03: 0.7 s cloud whiteout, and the plaque pops in size/position and briefly fades during the dive seam** (~10.2 and
    ~10.5 s). Under 1c the date plaque never disappears: keep it at one size and fully opaque through the dive, and match the whiteout length
    to r22's (shorter if r22 is shorter).
11. **c1 1.0-19.0: the plaque says "June 1876" but only "eighteen seventy-six" is spoken until 19.88.** Show "1876" and roll to "25 June
    1876" on "the twenty-fifth of June" (the plate rule: year only until a day is spoken).
12. **k5d 6.5-24: "in a blizzard" reads as scattered stars.** Raise the snow density/size and the white-out tint during 6.5-16 (history
    confirms the blizzard, FACT_NOTES), then thin it as the warriors draw off. Also, the cannon smoke hangs next to the gun from 12.5 to 24.5
    (12 s, long after the fight ends): fade it within ~4 s.
13. **Frame 0 of pilot.mp4 is near-black** (one frame). Trim it or render frame 0 as the map, so the first frame is clean.
14. **c3 42.2: the hatching flips 0.8-1.3 s after "took".** Start the dissolve on "took" (42.2) so the land visibly changes hands on the
    verb.

## What works (keep)

- The cold open is the right In The Margins shape: paradox in one sentence, the battle in four lines, then the twist (eight months later,
  an act of Congress, seven million acres) and the human cost. It's respectful: "warriors defending their village", no "massacre", no glory.
- MORE THAN 7,000,000 ACRES and FEW MEN DIED ON EITHER SIDE are the right size and land exactly on their words.
- Seal ACT OF CONGRESS, plaque rolls (25 June / 26 June / 1877 / 8 January), Custer and Miles banners, Wolf Mountain and the CRAZY HORSE tag
  all land on their words.
- Musket ripple 2 (27.07) sits in a clean sentence pause. The blue boxes greying out at 28-30 shows the deaths without gore.
- Loudness is on target on both files.
