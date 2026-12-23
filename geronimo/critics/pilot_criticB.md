# Geronimo PILOT: CRITIC B (story + sync / sound + readability)

Judged: `build/pilot.mp4` (71.07 s, 1920x1080, 30 fps; c1 0-18.46, c2 18.46-50.79, c3 50.79-71.08). Method: faster-whisper base.en word
timestamps (audio decoded with ffmpeg to 16 kHz first), 2 fps contact sheets, full-res crops (stamp, tags, key, seal, carved label), per-second
motion (192x108 grey diff), 50 ms RMS of the mix around the musket ripple and the dive, voice-vs-mix RMS in the pauses, ffmpeg ebur128.
Voice = plain Kokoro, so I judged timing, not timbre. I compared against #27's pilot critique (`littlebighorn/critics/pilot_criticB.md`).

## STAKES TEST: PASS

First spoken sentence (0.00-10.10): *"In eighteen eighty-six, about five thousand American soldiers were hunting fewer than forty Chiricahua
Apaches along the Mexican border, and they were about to fail."*

It passes because the main clause names an outcome about to happen: the biggest manhunt of the Indian Wars was about to fail, with a 5,000-to-40
ratio that makes the stake concrete. The swap test passes too: the numbers, the border and the "about to fail" turn belong to this story only.
It isn't a bare date plus an event. The forward clause "about to fail" is the stake. The next two sentences build the paradox ("That army never
caught Geronimo. And yet he died a prisoner of war, more than twenty-two years later."), so **the promise is spoken by 11.2-15.2 s (PASS,
target 10-15 s).**

Weakness: the stake is the Army's, not the Chiricahua's. What the film is really about (the freedom of a whole people: 500 sent east) only
arrives at 62-70 s. That's acceptable for a paradox open. Nothing needs to change, but the picture must carry the paradox line (fix 1).

## Scores

| | Score | |
|---|---|---|
| STORY + SYNC | **7.5 / 10** | A tighter cold open than #27: three short paradox sentences, a clear chase, then the turn at Skeleton Canyon. Every stamp, card, tag, label, plaque roll and seal lands on or just after its word (log below). Problems: the paradox line has no picture and the shot ends on an empty, blurred map. The dive starts at ~8 s again (rule ~6 s). "He chose to stop" is a 4.5 s still frame. The key subtitles show before their words. |
| SOUND + READABILITY | **7 / 10** | -14.0 LUFS, TP -1.6 dBTP. The single musket ripple sits in a clean sentence pause with its tail gone before the next word, which fixes #27's ripple-under-a-word defect. Problems: the frame-0 black pop is back (a #27 defect that wasn't fixed). Phone text is too small (key subtitles, FEWER THAN 40, MEXICAN TROOPS tag, carved names, the A PROMISE seal). The Mexican tag is BLUE, so the third side reads as American. |

**Verdict: YES-with-fixes.** The stakes line passes and nothing blocks. Fixes 1-5 should go in before the full render. Fixes 1, 3, 4 and 6 are
scene edits (re-render c1/c3 only). Fix 2 is a trim/encode fix. Fix 7 is text layers.

## Measurements

- **Loudness:** integrated **-14.0 LUFS** (PASS), true peak **-1.6 dBTP** (PASS, 0.1 dB inside the limit; aim for ≤ -1.8 on the full film), LRA 2.7 LU.
- **Musket ripple (c2):** onset 30.85, 18 shots over 0.5 s, peaks -9/-10 dBFS (50 ms), tail -19/-21 dB to 31.35, then the voice "Then" at 31.40.
  It falls between "the shooting." (ends ~30.75) and "Then the band was gone": **in a voice pause, with no word under the guns. PASS.**
  The ripple comes *after* "soldiers died in the shooting", so the line pays off on action. It's the only fire (no cannon, which is correct for this film).
- **Frame 0:** mean luma **23.9** vs 91.2 from frame 1: a one-frame near-black pop (#27 fix 13, repeated).
- **Music bed:** in the 17.8-18.3 pause the mix is -48 dBFS (the voice residue there is -80), so the bed is effectively silent. That's within the
  quiet-music lock and the same as #27. There's no audible dive sound under the fall (8.8-9.1 = -43 dBFS, a voice pause). Whooshes are not
  in the locked kit (Grant 2c item 5), so this is not a defect. Note it only if r22 has one.
- **Motion per second (grey diff):** 1-7 s 0.2-0.9 (slow creep + trace); dive 8-9 s 7-14; **13-15 s 0.4-0.6; 40-42 0.3-0.4; 44-47 0.25-0.4;
  54-57 0.3-0.4; 62-65 0.2-0.3; 67-68 0.2-0.35**. Those low stretches are only OK where a card/label landed inside them (see holds).

## Sync log (whisper word time vs on-screen event; 2 fps sheet, ±0.25 s)

| Film t | Event | Word (whisper) | Result |
|---|---|---|---|
| 0.0 | wide border map, 5 blue pins, 3 red pins, clouds | — | units in frame; **frame 0 is black (fix 2)** |
| 0.5 | plaque 1886 | "1886" 0.12 | OK (year only, correct) |
| 2.5-4.5 | blue pursuit trace draws south | "five thousand American soldiers" 1.9-3.6 | OK, new event |
| 5.0 | stamp FEWER THAN 40 | "fewer than 40" 4.58-5.36 | OK |
| 8.0-9.5 | dive, cloud white-out ~9.0 | "border" 8.24 | **late: rule ~6 s (fix 3)** |
| 10.5 | landed: 2 blue, 3 red boxes; THE ARMIES key in | "fail" 10.10, pause to 11.18 | landing in the pause OK; key sub **"the band" 9 s before "band" (19.36)** |
| 12.5 | red tag GERONIMO | "Geronimo" 12.32 | OK |
| 13.5-17.7 | nothing new; at ~16.5 the units fade, map blurs, empty | "died a prisoner of war ... twenty-two years later" 13.78-17.7 | **the promise line has no picture (fix 1)** |
| 18.46-19.0 | c2 cut: an empty map, units fade in at 19.0 | "About half of that band" 18.42 | units 0.6 s after "band" (minor) |
| 24.5 | carved *Sierra Madre* | "Sierra Madre" 23.96 | OK |
| 26.0 | plaque roll MAY 1886 | "May" 26.00 | OK |
| 28.5 | carved *Sonora* | "Sonora" 28.06 | OK |
| 30.85-32 | carbine ripple + smoke on the blue/red contact | in the pause after "shooting" | OK (see sound) |
| 33-35 | red boxes slip south | "Then the band was gone again" 31.4-32.4 | OK, ~1 s after the words |
| 36.0 | heliograph glints + vignette | "mirrors" 35.76 | OK |
| 40.5 | grey boxes + MEXICAN TROOPS tag; key 3rd row | "Mexican troops" 39.88 | OK; key sub "from the south" 1.1 s before 41.62 (minor) |
| 45.0 / 45.5 | key steps out / card MORE THAN 3,000 MILES | "3,000" 45.2 | OK (one card at a time, legend steps out: correct) |
| 48.5-50.8 | card leaves, static | "It never managed to catch them" 48.4-49.7 | borderline 2.3 s, OK |
| 51.0 / 52.0 | c3 cut / plaque roll SEPT 1886 | "September" 51.60 | OK (plaque shows MAY 1886 for 1 s after the cut, before the word: correct) |
| 53.5 | carved *Skeleton Canyon* | "Skeleton Canyon" 53.0 | OK |
| 53.5-58.0 | **nothing moves** (red boxes idle; script wants them to come down the canyon and stop) | "he chose to stop" 54.56-55.08 | **4.5 s hold, verb not shown (fix 4)** |
| 58.0 | seal 1886 / A PROMISE | "promise" 57.62 | OK |
| 59-60.5 | units fade, pull back | "Within days" 58.76 | OK |
| 61.0-64.5 | TRAIN pin runs east along the rail | "train going east" 60.2 | OK |
| 65.0 | red trace east | "sent east too" 64.74 | OK |
| 66.5 | card ABOUT 500 PEOPLE (key steps out) | "500" 66.36 | OK |
| 69.0 | tag NEVER JOINED THE BREAKOUT | "never joined the breakout" 68.96 | OK |

Nothing is shown before its word except the two key subtitles. That's a clear improvement on #27, which had two ledger lines that were never spoken.

## Hook rules

- **Moving first frames:** weak. Blue pins creep (motion 0.2-0.9) and clouds drift, but 0-2.5 s reads as a still map. Better than #27 (the
  trace starts at 2.5 s) but not "units already moving" at a glance.
- **Something new every 2-4 s:** mostly PASS. Plaque 0.5, trace 2.5, stamp 5.0, dive 8, landing 10.5, tag 12.5, ... Holds: **12.5-16.5 (4 s,
  then the fade to an empty map)**, **53.5-58.0 (4.5 s)**, 41-45 (Mexican boxes only creep: borderline 4.5 s, saved by the ripple smoke clearing
  and the units sliding).
- **Camera dive within ~6 s:** FAIL again, as on #27 (fall starts ~8.0, white-out ~9.0).
- **Promise spoken by 10-15 s:** PASS (11.2-15.2). **Visual payoff by ~0:30:** the chase failing is shown (band gone again 33 s, 3,000 miles
  45 s); the "prisoner" half isn't shown until c4 (archive). See fix 1.
- **Shots in voice pauses:** PASS (one ripple, clean pause).

## Numbered fixes (most important first)

1. **c1 13.5-18.46: the paradox line "And yet he died a prisoner of war, more than twenty-two years later" has no picture, and the shot
   dissolves into an empty, blurred map (16.5-19.0).** This is the title's promise, and #27 had the same defect (fix 2 there). On "prisoner of war"
   (14.60) slam a stamp PRISONER OF WAR (spoken words, so 1c is OK) and turn the GERONIMO box grey, or put a small bar mark over it. Keep the
   units on screen until the cut. On "twenty-two years later" (16.4) either roll a small seal "1909" or leave the stamp. Don't fade to an empty map.
2. **Frame 0 of pilot.mp4 is near-black (luma 24 vs 91).** Same defect as #27 fix 13. Trim the first frame or render frame 0 as the map, and
   add a frame-0 luma check to the gate so it can't come back.
3. **c1 8.0: the dive starts ~2 s late (rule ~6 s).** Start the fall on "fewer than forty Chiricahua Apaches" (~5.7). The stamp FEWER THAN 40
   (5.0) rides into the fall, and the landing stays in the pause after "fail" (10.1-11.2). That also shortens the 0-5 s slow stretch. If the dive
   JSON can't move, at least start a slow camera push at frame 1.
4. **c3 53.5-58.0: "he chose to stop" is a 4.5 s still frame.** Do what the script tag asks: the red boxes come down the canyon on "Skeleton
   Canyon" (53.0) and stop beside the blue boxes on "stop" (55.08), with a small dust puff when they stop. The seal on "promise" (57.62) then lands
   on a changed picture.
5. **THE ARMIES subtitles: "the band" shows at 10.5, 9 s before "band" (19.36), and "from the south" shows 1.1 s before 41.62 (rule 1c, same
   as #27 fix 7).** They're also ~16 px italic, which a phone can't read. Drop the subtitles (keep US Army / Chiricahua Apache / Mexican troops)
   or swap them in on their words.
6. **c2 40.5: the MEXICAN TROOPS tag is a BLUE plate, so the third side reads as part of the US Army.** The brief wants grey. Make the tag
   plate grey (same grey as the boxes and the THE ARMIES third row), and keep the grey boxes visibly different from the blue ones. Their saltire
   symbol is close to the red dive pins' X: Critic A should check this.
7. **Phone readability (text layers), sizes at 1080p:** stamp FEWER THAN 40 ~22 px caps / ~330 px wide → ≥ 40 px caps (like MORE THAN 3,000
   MILES / ABOUT 500 PEOPLE, which read fine). MEXICAN TROOPS tag ~16 px → ≥ 22 px. NEVER JOINED THE BREAKOUT ~16 px caps → ≥ 26 px.
   GERONIMO tag ~20 px → ≥ 24 px. Carved *Skeleton Canyon* / *Sonora* / *Sierra Madre* are light, thin, low-contrast gold on green: raise size
   ~25 % and darken the halo. The seal's A PROMISE strip is ~18 px → ≥ 26 px. THE ARMIES side names ~20 px are OK.
8. **c2 25.4-30.4: "Twice that May" shows one fight.** Either say it as it's shown, or add a second, smaller ripple. The only clean pause
   for one is after "Sonora," (28.06 → "and" 28.94, ~0.5 s). That's tight, so move the main ripple there only if the voice gets a 0.7 s pause.
   Otherwise accept a single fight (low priority).
9. **c2 18.46-19.0: the cut opens on an empty map under "About half of that band".** Have the red boxes on screen from the first c2 frame (they
   were on screen at the end of c1 until 16.5). Optionally, for "women and children", show one small detail without text: smaller red marks
   among the boxes.
10. **True peak -1.6 dBTP:** inside the limit by 0.1 dB. Keep ≤ -1.8 on the full film, which has more fire.
11. **Known seam artifact:** the plaque grows and shifts at the 9.5-10.5 dive seam (known locked artifact, same as #27). Under 1c the plate
    never disappears, so check that it stays fully opaque.

## What works (keep)

- The paradox open in three short sentences (5,000 vs fewer than 40 → never caught → died a prisoner), with the promise by 15 s. It's
  respectful and factual: "the shooting", "soldiers died", no hero, no villain, and the "never caught" wording stays true (never "captured").
- Every card lands on its word: plaque 1886 / MAY / SEPT, FEWER THAN 40, GERONIMO, MORE THAN 3,000 MILES, A PROMISE, TRAIN, ABOUT 500 PEOPLE,
  NEVER JOINED THE BREAKOUT. The key steps out for the big cards.
- The carbine ripple sits in a clean pause and pays off "soldiers died in the shooting". There's no cannon anywhere, which is correct.
- The heliograph glints on "mirrors" and the train running east on "a train going east" are good, concrete beats.
- Loudness on target.
