# Hancock PILOT (0-82 s hook): CRITIC B (story + sync / sound + readability)

Method: faster-whisper base.en word timestamps on pilot.mp4 audio; frames every 0.5 s + 0.2 s around each cut + full-res stills
(38.5, 41.8, 56.8, 58.5, 77.6 s); 50 ms RMS scan of the mix vs audio/voice.wav around every logged shot (pilot_shots.json, 30 fps);
ffmpeg ebur128 on pilot.mp4.

## STAKES TEST
First spoken sentence (0.00-7.4 s): **"On the first of July, eighteen sixty-three, the Union army was one hill away from losing the battle of Gettysburg."**
**PASS.** The date is only a lead-in; the main clause names what is about to be lost (the battle of Gettysburg) and ends on the place name.
It is not reused: no other script has it, and Meade #12 opens on Lee / 51,000. Note: there is a 1.8 s dead pause after "1863"
(1.6-3.4 s) before the stake arrives. Trim it.

## Scores
- STORY + SYNC: **6/10**. Strong spine: stakes, flash-forward payoff, back to the danger, "?" general as the turn at 41 s, one human detail,
  name slam at 58.0 on "Winfield". Text almost never comes before its word. But the payoff scene barely moves, Meade's banner contradicts
  "miles away", there is a dead 5-6 s stretch around "rode up the hill", and the hook runs 82 s against a ~60 s target.
- SOUND + READABILITY: **6/10**. -14.0 LUFS integrated, TP -1.9 dBFS (lock is <= -1.5 dBTP, so this passes), LRA 3.8. Every shot lands on its
  flash frame (within 1 frame) and inside a voice pause. But the cannons sit ~3 dB under r22, their tails run under the next word, the
  NAME SLAM IS CLIPPED ("VINFIELD SCOTT HANCOCI"), and the small tags are too small for a phone.

## Verdict: **YES-with-fixes** (fixes 1-3 are must-fix before the full render)

## Sync log (spoken word -> on screen)
JULY 1863 plaque 1.5-2.0 / "1863" 1.54 ok · ONE HILL AWAY 4.5 / 4.52 ok · dive starts ~7.0 (rule ~6 s, borderline) · cloud whiteout
~7.9-8.3 · Cemetery Hill label ~12.0 / "cemetery" 11.72 ok · white flash 13.8 / "Two days later" 13.68 ok · 3 JULY 14.0 ok ·
PICKETT'S CHARGE ~18.0 / "Pickett's" 18.18 (fade-in starts ~0.15 s early, borderline) · 12,500 at 24.0 / "12,500" 23.48-23.96 ok · MEN 25 / 24.44 ok ·
ACROSS 1 MILE 27 / "mile" 26.42 ok · break 28.5 / "About half" 28.38 ok · ABOUT HALF LOST ~29.8 ok · 1 JULY 31.5 / 31.14 ok ·
GEORGE MEADE banner 38.0 / "George" 37.22 ok · MILES AWAY 39.0 / 38.76 ok · "?" banner 41.5 / "one general" 40.92 ok · line forms 53.0 /
"rallied" 50.76 (**2.2 s late**) · WE CAN FIGHT HERE 56.5-57.6 / "fight here" 55.92 (late; only ~1.1 s on screen, under "His name was") ·
slam 58.0 / "Winfield" 58.02 ok · NAMED AFTER WINFIELD SCOTT 60.0 / 59.90 ok · snap cuts at 63.0 / 68.5 / 74.0 on "At Williamsburg" /
"At Gettysburg" / "And on the third day" ok · THE DAM 65.0 / "dam" 64.66 ok · THE FIVE MINUTES 73.0 / 72.76 ok · THE WALL 76.5 ("wall" is
never spoken) · gold title 77.5, subline 78.5 / "three" 78.40 ok.
Shots: cannon audio onsets 19.25 / 22.85 / 27.90 vs flash frames 578 / 686 / 838 (19.27 / 22.87 / 27.93) ok; musket ripple 35.45 vs frame 1064
(35.47) ok, inside the voice pause 35.3-35.85; final ripple 77.30 vs frame 2320 (77.33) ok, inside the pause 77.25-77.85. No shot onset lands on a word.
Levels (50 ms RMS, mix): voice peaks ~-12/-13 dB; cannon -6 dB (about +6.5 vs voice; r22 +9.7); musket ripples -11/-12 (about +1; a low
first ripple is the accepted Stuart/Custer case).

## Fix list (most important first)
1. **hook-4 name slam, 58.0-61 s and 77.5-82 s: the gold 3D name is clipped at both ends: the W reads as "V" and the K as "I"
   ("VINFIELD SCOTT HANCOCI").** That puts the hero's name misspelled on screen at the most important beat. Widen the slam/title container
   (or add padding and allow overflow for the extrusion and shadow), or scale the text to <= 80 % of the frame width. Re-check a full-res still.
2. **hook-2 flash-forward, 14-28 s: Pickett's Charge barely moves.** The red line starts about 240 px from the blue line and creeps about
   100 px in 13 s. This is the payoff of the whole hook. Start the red line on Seminary Ridge (frame-left), step it off on "broke Pickett's Charge"
   (17.8) and march it across the full gap by "open ground" (27.2). Then break it on "did not come back".
3. **hook-3, 37-45 s: the Meade banner stands on the field right beside the units while the narrator says "miles away".** The words and
   the picture contradict each other. Put the Meade banner at the bottom edge or half off the map with the off-map arrow toward Taneytown
   (as the script asks). Let the "?" rider start from there.
4. **hook-3b, 47.5-53 s: dead stretch with nothing new for ~5.5 s, and "rallied" (50.76) is shown at 53.0.** Start the rider's arrival
   on "rode up the hill" (49.28). Form the boxes one by one on "rallied" (50.8-51.7). Do the pull-back and the fish-hook trace on "looked at the ground" (52.7).
5. **hook-2 cannons, 19.25 / 22.85 / 27.90 s: each fires late in its pause, so the -11 dB tail runs under "one of", "About twelve"
   and "About half".** Fire each about 0.25 s earlier (pause onsets ~19.1 / 22.5 / 27.75), and bring the cannon about 3 dB up toward
   r22's +9.7. The script asked for ONE gun "after open ground": consider cutting the 19.25 shot.
6. **hook-3b, WE CAN FIGHT HERE, 56.5-57.6 s: it comes in after the words, stays ~1.1 s and collides with "His name was".** Bring it
   in on "fight" (55.9) and hold it until 57.6 at least. The quote marks are fine (a true fragment of the 5:25 pm dispatch, FACTCHECK_C #12/#100).
7. **The promise is spoken at 17.8 s ("broke Pickett's Charge"; the rule is 10-15 s), and it is credited to "the same army".** Cut the
   1.8 s pause after "1863" (1.6-3.4) and tighten the gap after "Gettysburg" (7.4-8.1). That brings the promise to ~15 s. Optionally
   seed the hero without a name: "...the same army, standing where one general had put it, broke Pickett's Charge."
8. **0-7 s opening wide: the unit boxes stand still for 7 s.** The [MAP] note asks for red columns converging on the town. A static first
   shot is a rejected hook. Animate the red columns inward from frame 0, and start the dive by ~6 s.
9. **hook-3b, 54.6 s: voice A says "wrote to Meade" very close to "rode to Meade"** (whisper heard "rode"), right after "rode up the hill".
   The meaning flips. Re-voice as "Then he sent word to Meade that they could fight here" (FACTCHECK_C also wants a hedge: "...if Meade wished").
10. **Phone readability: the black caption tags (ONE HILL AWAY, PICKETT'S CHARGE, MILES AWAY, NAMED AFTER WINFIELD SCOTT) have ~20 px
    text at 1080p, the banner name tags (GEORGE MEADE) ~14 px, and the carved "Cemetery Hill" label is thin and low-contrast.** Scale the tags
    ~1.5x and give "Cemetery Hill" (the stake's place) a heavier carve or a halo.
11. **Snap cut 3, 77.3-78 s: the gold title fades in over the live battle while THE WALL and the Hancock name tag are still on screen
    (3 text layers at once; rule 1c, one big card at a time).** Clear THE WALL and dim the map before the title. Also "THE WALL" is never spoken:
    rename it to the spoken word (e.g. "WHERE IT HIT"), or say "stone wall" in the line.
12. **Snap cuts, 62.4-62.9 s and 13.4-13.75 s: the mix dips to about -60 / -45 dB (near-silence) at the cut.** The energy drops exactly where
    the rhythm should hit. Keep the music bed under the cuts. Whooshes and booms stay silent per 2c item 5, so the bed has to carry the cut.
13. **Snap cuts are ~5-5.5 s each (63-68.5, 68.5-74, 74-77.5); the hook runs 82 s against the ~60 s target.** Trim each cut toward ~3.5 s
    (the voice allows ~4.5). Move 1 still lands ~1:47 (within 1:30-2:00), so the length is only a minor issue.
14. **Date plaque consistency: "first of July" is spoken at 0.2 s, but the plaque reads "July 1863" (no day) until 31.5 s, then switches
    to the "1863 / 1 July" layout.** Show "1863 / 1 July" from the first roll at ~0.6 s ("July"). That also gives a stamp in the first second (1a).
15. **Clutter: the "XX" on the red box at about (670, 100) covers the G of "Gettysburg"** (41.8 s, 58.5 s), and a red box is cut off at
    the top edge (41.8 s). Nudge that box down and right.

Sound lock: the log reports SOUND LOCK OK for every segment; loudness is on target. Hit-and-shake on the slam is not audible above the
voice (no `ref:*` booms by rule), so the visual shake has to sell it. I did not verify the shake.
