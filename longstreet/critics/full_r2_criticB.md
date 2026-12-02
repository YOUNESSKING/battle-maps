# Longstreet #22 FULL FILM, ROUND 2: CRITIC B (story, sync, sound, readability incl. phone)

I judged `longstreet/build/longstreet.mp4` (667.86 s: the 651.9 s of programme plus a 16 s tail).

Method, same as round 1:
- **Contact sheets:** 1 fps for the whole film, plus 5-10 fps strips at the changed spots.
- **Phrase times:** rebuilt from the new `voice_owner.wav` (07:10) pauses.
- **Gun and volley onsets:** measured in the 20-120 Hz and 3-9 kHz bands of the mix.
- **Loudness:** ebur128 on the stereo mix.

Scratch files are in `/tmp/claude-0/criticB_full/r2/`.

## Scores
- **(1) STORY + SYNC: 8.5 / 10** (round 1: 6.5)
- **(2) SOUND + READABILITY: 8.5 / 10** (round 1: 7)
- **Ship: YES.** One condition: a 2-minute archive label fix (R1 below), so a farmhouse photo is not captioned as Pickett's Charge. Everything else is optional polish.

## Round-1 fixes: verified
| # | Round 1 | Now |
|---|---|---|
| 1 | Night black snap at 192.3 / 305 | **FIXED.** Both switches dim smoothly. No black unit or banner frames at 10 fps. |
| 2 | m1b cannon desync and an unseen boom on "his left" | **FIXED.** The booms are at 157.85 / 159.3 / 162.05 (impacts +0.5). They match the flashes at ~158.0 / 159.3 / 162.0. Nothing gun-sized remains after 162.6: the 164.8 onset is 20 dB below a shot and is not a cannon. |
| 3 | m3-6 portrait sliding off | **FIXED.** The face stays centred from 607 to 611.5. |
| 4 | Quote card ~2 s | **FIXED.** It starts on "Hancock said", holds 553-556.9 (~3.9 s), and reads at 640x360. |
| 5 | m3c 19 s dead zone | **FIXED.** The bed shows on "something hidden", then the Unfinished Railroad label at 523-525 and the flank focus. The B card lights blue at 531-532 on "Instead of attacking". The Sorrel boxes march along the cut from 536 to 540. |
| 6 | Gettysburg static headline | **MOSTLY FIXED.** The headline runs 245-247.5. **New issue:** see R1. |
| 7 | m3a static stakes | **FIXED.** The card "~120,000 vs ~65,000" appears at 449, on "twice his size". The open-country arrow is at 451, and the Grant/Lee banners react at 454-457. 440-448 is still quiet (~8 s), which is acceptable. |
| 8 | sub / m3b2 static | **IMPROVED.** sub: the train creeps the whole time (slow, but it is motion). m3b2: the pulses and the focus at 500-504 break up the dark hold. The dark hold runs 498-508; it is the decision beat, so OK. |
| 9 | Archive 1 headline and early labels | **FIXED.** The headline is 2 s. The Chapultepec label is up by ~86 (word 85.3) and the Grant label by ~91 (word 91.1). |
| 10 | End-screen tail | **FIXED.** The map is clean from 650.5 to 667.9 (~17 s), and the subscribe button clears by 650.5. |
| 11 | Script lines | **FIXED (4 of 5).** The new lines play on their slots: "But Longstreet was just as dangerous on defense", "to stand firm", "On the fourth of May, eighteen sixty-four", and "another unfinished railroad bed, just like at Manassas". The hook "day before" line is not done (R2). |
| 12 | Volleys on words | **FIXED.** The volleys now start in pauses: 320.25 (after "left."), 470.88 (after "Road.") and 544.62 (after "flank."). |
| 13 | WOUNDED stamp / ledgers | **The stamp is FIXED:** WOUNDED at 568, big and readable. The ledgers are unchanged; that is a locked kit size, so it goes to the backlog. |
| 14 | m2-5 caption under the insert | **FIXED.** The caption shows at 397-398.5, then the insert runs 399.5-402.5. |
| 15 | Small items | **FIXED:** APRIL 1865 rolls at ~613 on "Appomattox". **Not done, accepted:** the locked dive shows the flag pins from frame 0. |

## Sound
- **Loudness:**
  - -14.1 LUFS integrated and LRA 2.9 LU.
  - The SOUND LOCK passes, and no scene stands out against the rest.
- **Voice gaps:** none longer than 1.6 s, except a 2.4 s breath at 234.1-236.5. That is br-1, re-voiced shorter, leading into the Gettysburg archive. The 7,000+ card covers it, so it is fine.
- **Over words:** no cannon or volley masks a word anywhere I measured.
- **Tail (652-668):** music only, at a mean of -40 dB (the locked bed level). It is quiet but not dead air, so fine for an end screen; no change.

## Remaining fixes, ranked (all content-only)

**R1. 251-253.6 s (Gettysburg archive, archive.json): the label "PICKETT'S CHARGE · 3 JULY 1863" sits on the white farmhouse photo.** It is the same house shown at 241-244 (the Leister house, Meade's HQ on Cemetery Ridge).
- The town photo and the house photo are also each used twice in 17 s (236-240 / 248-250 and 241-244 / 251-253).
- A viewer will read the house as "Pickett's Charge". That is a captioning accuracy risk in a channel where every claim must be true.
- **Fix, either way:**
  - Relabel that shot "CEMETERY RIDGE · 3 JULY 1863", which is still on its words, since Pickett's Charge struck Cemetery Ridge.
  - Or swap in the brief's Pickett painting crop, with no battle flag.
- Optionally, swap the repeated town shot at 248-250 for a different field photo.

**R2. 26.6 s (hook-c): "But on the twenty-ninth of August" still comes right after the 30-August smash.** A cold viewer cannot place it.
- The plaque rolls to 29 August with ticks, which helps a little.
- The fix is a re-voice and re-render ("But the day before, on the twenty-ninth..."). Worth doing on the next channel video's template, not a blocker here.

**R3. Backlog (locked components, owner's call):**
- The casualty ledgers are ~7 px numbers at 640x360.
- The dive flag pins are at Manassas from frame 0.

**R4. Optional polish:**
- sub 255-266: the train could move faster.
- m3a 440-448: ~8 s with only the camera moving. A pulse on Lee's banner on "Lee meant to fight him right there" (438.4) would fill it.

## Target for 9+
- R1 (the label) and R2 (the hook re-voice).
- Make one Gettysburg shot a real Pickett image.
- Owner sign-off on a larger ledger size.

## Verdict: YES, after the R1 label fix (archive.json only, no map re-render).
