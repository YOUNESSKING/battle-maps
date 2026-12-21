# Buford FULL r1: CRITIC B (story + sync / sound + readability incl. phone)

Film: `buford/build/buford.mp4` (1080p30, 790.6 s incl. 16 s end tail). Method: faster-whisper small.en word times on the film mix
(scratch venv); 1 fps contact sheets 0-90 s, 1/3 fps for 90-790 s; 3x3 frame strips (frame-by-frame) at the 6 gate-fail frames; a
640x360 phone sheet of 18 key frames (8.5, 14.5, 19.5, 44.8, 50, 246.5, 258.5, 30.5, 420, 425, 545, 586, 600, 627, 683, 690, 723, 735);
50 ms RMS of the mix vs `audio/voice_owner.wav` (same timeline; voice gain in the mix +4.4 dB, fitted on 140-150 s) at all 26 shot
clusters in `build/shots_full.json`, with the voice-pause edges taken from the voice envelope (-35 dB), not from whisper; mix level in
every section gap, the snap-cut dips and the tail; ffmpeg ebur128; blackdetect. Scratch: `/tmp/claude-0/s/817947058975/scratchpad/cb/`.

## STAKES TEST
First spoken sentence (0.00-8.9 s, whisper): **"In eighteen sixty-three, whoever held the ten roads of one small town would hold the ground
for the biggest battle of the war: Gettysburg."**
**PASS.** Written for THIS story (the ten roads are Buford's whole point), says what was about to be won, and ends on the place name; no
other film's opening with names swapped (Hancock #26 is "one hill away from losing", Meade #12 is Lee / 51,000). The weakness is the same as
in the pilot and not a fail: the sentence is abstract. Only the red columns on screen carry the danger.

## Scores
- **STORY + SYNC: 8.0/10.** Strong spine: stakes, then the ON FOOT twist, then the flash-forward payoff (3 JULY), then back into the danger
  (30 JUNE, now with no cold-read break: "But on the thirtieth of June, it looked hopeless."), then the "?" general as the turn, the
  pipe detail, the slam on "John" and 3 snap cuts. Each move opens on the enemy plan + "In other words" (m1 139.8, m2 ~302, m3 ~485). The
  set-up pays off cleanly ("the young officer from Ash Hollow"; "this time it had gone straight to a general who would act on it", 630).
  Every move ends on a ledger + method row, and moves 1 and 2 end on a cliffhanger. Move 1 is factually right ("held on to it... simply
  stopped on the way up", never "Pope ignored it"); 2,700 vs 7,000 and fewer than 150 lost match FACT_NOTES. I checked ~45 cards and tags
  (2,700 / CAVALRYMEN, ON FOOT, 7,000, 25,000, 17 REGIMENTS, Gainesville note, ledgers, method rows, 9,500 / 11,000, ABOUT 2,700 MEN,
  Cashtown dispatch, WHAT WOULD YOU DO?, FIRST SHOT, 3 OF EVERY 4, Meade quote, "no directing person", Cemetery Hill, Lincoln card).
  All land 0-1 s after their word, and only one big card is on screen at a time. Held back by: move 1 has no "But... instead" (1d), three
  hook dead stretches are still there, the promise lands at 16 s, and three TTS slurs change meaning ("In a Gettysburg", "asked Lee").
- **SOUND: 7.5/10.** Loudness passes: -14.2 LUFS integrated, true peak -2.3 dBTP, LRA 2.8. The pilot ripple fixes landed: 16.93, 21.67,
  28.03 and 79.93 now sit inside real pauses, and the ripple tail is 6-10 dB under the voice when the voice resumes. The 7:30 cannon now
  fires in the pause after "battle." Every visible flash has its sound within 1 frame. But one Brandy cannon booms over "stopped Buford"
  (+5 dB over the voice). Five ripples are squeezed into 0.30-0.35 s TTS gaps and run under the next words. The 7:30 cannon's tail still
  sits under "Then his troopers". The snap-cut whoosh+hit lands on the first word after a 0.3 s silent hole. Every section gap and the
  16 s tail sit at -43..-48 dB (locked quiet bed, so not a fail).
- **READABILITY: 7.5/10.** The plaque, big cards, method card, decision card, quote cards and gold slam read well at phone size. THE ARMIES
  sub-lines now arrive on their words (19.5 s: "cavalry on foot / infantry division"). But the ledger rows, THE ARMIES sub-lines, the
  pocket-watch sub-line, the carved ridge names (Herr Ridge, McPherson's Ridge), the unit tags (DEVIN, RICKETTS) and the hook tags are still
  too small on a phone. There is no CEMETERY HILL label in the hook payoff. Hook-4 (37-58 s) is a dark, low-contrast night map, and the Waud
  Brandy sketch (432-436) is washed out almost to blank.
- **OVERALL: 7.7/10**

## Verdict: **YES-with-fixes, not 8.5 yet.**
Fixes 1-4 are audio or timing only (`--audio-only`, or a timing JSON plus one scene re-render). Fixes 5-6 touch the voice: four short
phrases. Fixes 7-9 are overlay or scene tweaks. With 1-6 done, STORY+SYNC and SOUND reach ~8.5. With 8 done, READABILITY reaches ~8.5.

## Flash-sync gate fails (6 frames): all audibly and visibly in sync; only one has a real problem
| frame (s) | scene | seen | heard |
|---|---|---|---|
| 6528 (217.60) | m1d | muzzle flash on the red box, visible from that frame (small; wide map) | onset in the 0.75 s pause after "flank.", clean |
| 6957 (231.90) | m1d | flash inside the white smoke cloud (low contrast, so the gate misses it) | mid-ripple 231.43-232.17, onset in the pause after "retreat.", clean |
| 7039 (234.63) | m1d | flash visible | in the pause after "ford.", clean |
| 19223 (640.77) | m3e | blue gun flash visible | **only a 0.35 s pause ("fight, / and chose"), so the ripple runs under "and chose to make"** (fix 2) |
| 19294 (643.13) / 19302 (643.40) | m3e | flashes visible | in the 0.9 s paragraph gap, clean |
The m1d ones are a gate measurement artefact: the flashes are small or inside smoke. No re-render is needed for them.

## Pilot-fix status (pilot_criticB.md)
| # | Pilot fix | Status |
|---|---|---|
| 1 | Hook ripples on words | **MOSTLY FIXED**: 16.93 / 21.67 / 28.03 clean; **33.57 still under "the Union army"** (0.30 s gap) |
| 2 | THE ARMIES sub-lines before their words | **FIXED** (plain Union / Confederates at 8.0; sub-lines by 19.5) |
| 3 | Hook-4 cold read | **FIXED**: "But on the thirtieth of June, it looked hopeless." Plaque is year-only "1863" 7-9 s, "1 July" 10 s, "30 June" on its word (38 s) |
| 4 | Title-line ripple + hook-end silence | **Ripple FIXED** (79.93 in the pause after "came."); hook end still 83.4-84.76 at -45 dB |
| 5 | Dead stretches (53.5-58.7, 7 s Brandy snap) | **PARTIAL**: small blue arrow at ~55, otherwise static; Brandy snap still 69.5-76.4 |
| 6 | Cannon impact on "Then" | **PARTIAL**: shot in the pause, but the tail (-16 dB) is still under "Then his troopers" |
| 7 | Promise by 15 s | **NOT DONE** ("fought on foot" 16.06) |
| 8 | Phone readability, CEMETERY HILL in hook | **NOT DONE** |
| 12 | "And at Gettysburg" diction | **NOT DONE** (whisper still hears "In a Gettysburg", 76.5) |
| hook-b dips | 0.17 s black dips at 65.27 / 69.40 / 76.43 are in, but the hit lands on the next word (fix 4) |

## Must-fix (most important first)
1. **6:11.5 (371.50), m2-3/m2b, cannon in a 0.35 s mid-sentence gap ("formed fast and / stopped Buford in the open fields")**: the boom
   is -10 dB while the voice is at -19 dB, so it covers "stopped Buford". Move this flash and sound into the 1.0 s pause after "fields."
   (373.45-374.85), e.g. 373.55, with the second cannon kept at 374.17. Or drop the 371.5 gun (flash too).
2. **Ripples squeezed into 0.30-0.35 s TTS gaps run under words**: 33.57 hook-3 ("the Union army"), 585.73 m3d ("and the other three"),
   595.27 m3d ("and Heth had"), 640.77 m3e = gate frame 19223 ("and chose to make"), 668.03 m3f tail ("and the two Union corps").
   Move each onto a pause of 0.6 s or more in voice_owner.wav, e.g. 33.57 to the gap after "later," (pilot said 33.35). Otherwise cap
   these five at 0.25 s with a fast fade and pull them 3 dB down (audio-only; the flash stays).
3. **10:09.7 (609.73), m3g, the cannon tail is still under "Then his troopers"** (residual -16 dB vs voice -15 dB at 610.3-610.5). Fade
   the boom out by 610.25, or drop the impact layer. Audio-only.
4. **1:05.3 / 1:09.4 / 1:16.4, hook-5 snap cuts**: each cut has ~0.3 s of near-silence (-45..-50 dB) and then the whoosh+hit (-9..-11 dB)
   lands right on "At" (65.32), "At" (69.40) and "And" (76.48). Shift each cut+hit ~0.25 s earlier into the hole (65.05 / 69.15 / 76.2) so
   the word comes after the hit.
5. **Move 1 has no "But... instead" (STYLE_LOCK 1d).** Re-voice m1-4's second sentence, e.g. "The note should have gone straight on to Pope.
   But instead, McDowell showed it to Fitz John Porter, and held on to it." Keep "up the chain", never "Pope ignored it". Re-time m1-4 and
   re-grep its B.at phrases.
6. **Voice A slurs that change meaning; re-voice 3 phrases:** 76.5 "And at Gettysburg" is heard as "In a Gettysburg" (pilot fix 12).
   476 "asked leave to march" is heard as "asked Lee to march", which wrongly says Heth asked Lee; change the script to "asked
   permission to march". 432.5 "Buford's division" is heard as "Buford's divvied and". Optional: 626 "A. P. Hill" has a hitch ("a... P. Hill").
7. **Hook dead stretches.** 37-41 s: a static, dark night map; let the blue boxes pulse or the camera ease in on "it looked hopeless".
   53.5-58.7: the "?" banner barely moves; push in on it for the slam. 69.5-76.4 Brandy snap: make the blue boxes cross the river on
   "cross a river" (71.4) and hit the red camps on "straight into the camps" (72.6).
8. **Phone readability.** Scale the ledger rows ~1.5x (246.5 "POPE LOST...", 420, 683-696 GETTYSBURG ledger). Do the same for THE ARMIES
   sub-lines and the pocket-watch sub-line ("in the morning"). Give the carved Herr Ridge / McPherson's Ridge labels (545) and the unit tags
   (DEVIN, RICKETTS, ROBERTSON) more size and contrast. Add the carved CEMETERY HILL label on "hills south of Gettysburg" in hook-3 (28.9),
   as the [MAP] note asks.
9. **12:13.8 (733.8), e-1, the statue line**: "Today his statue stands on McPherson's Ridge" plays over the Washington map with the
   "16 December" plaque. Cut or slide to the Gettysburg / McPherson's Ridge view on "Today", and roll the plaque out.

## Nice-to-haves
- Promise at 16 s (rule 10-15): tighten the 0.6 s gaps after "Gettysburg" (8.87-9.47) and after "first of July".
- Hook end 83.36-84.76: 1.4 s at -45 dB under the title. Trim it to ~0.6 s or start the archive sting earlier.
- End tail 774-790: 16 s at -44 dB, and THE ARMIES key stays on screen during the end screen; hide it on the end screen.
- Dive ~6.0 s: one fully white cloud frame (approved v6 block; cap the white if the block allows it).
- Bridge ~269-283: the plaque rolls to "1863" while the narrator is still on Second Manassas (1862), before "In June eighteen
  sixty-three" (283.8). Roll it on that word.
- Waud Brandy sketch (432-437) is washed out almost to blank in the projector frame: raise its contrast or swap the picture.
- The town label "Gettysburg" is on the basemap from frame 0 (word at 8.12). This is acceptable as basemap text.
