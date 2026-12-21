# Buford PILOT (0-84.76 s hook + 84.76-105.7 s m3g excerpt): CRITIC B (story + sync / sound + readability)

Method: faster-whisper small.en word timestamps on pilot.mp4 (scratch venv); frames every 0.5 s (11 contact sheets) + full-res stills
(0, 6.4, 6.6, 6.9, 8.5, 12.0, 30.5, 31.5, 37.0, 46.0, 54.0, 81.0, 98.9 s); per-frame brightness scan around the dive and both flashes;
50 ms RMS of the mix AND of audio/voice.wav (same timeline for 0-84.76) around every ripple in pilot_shots.json (30 fps); ffmpeg ebur128 on
pilot.mp4 and on r22.

## STAKES TEST
First spoken sentence (0.00-8.9 s): **"In eighteen sixty-three, whoever held the ten roads of one small town would hold the ground for the
biggest battle of the war: Gettysburg."**
**PASS.** It is written for THIS story (Buford's whole point is the roads), states what was about to be won, and ends on the place name.
It is not a swap of another film's line: Hancock #26 opens "one hill away from losing the battle of Gettysburg", Meade #12 on Lee / 51,000,
Longstreet and Stuart on their own crises; no other script has "ten roads". Weakness (not a fail): it is abstract (no one is in danger yet);
the danger is only carried by the red columns on screen. Optional sharper variant: "...and Lee's whole army was marching on them: Gettysburg."

## Scores
- **STORY + SYNC: 7/10.** Good spine: stakes, ON FOOT twist, flash-forward payoff (hills stay Union, 3 JULY), back into the danger, "?" general
  as the turn at 53.3 s, one human detail (corduroys + pipe), slam on "John" (58.8 / gold 59.0), 3 snap cuts on their words, gold title on
  "three greatest". Cards obey one-at-a-time (2,700 leaves before ON FOOT; 7,000 after the stamp). But: the key text spoils the twist 5-10 s
  early, the cold read breaks at 37 s ("the night before" after 3 July), two dead stretches (53.5-58.7, the 7 s Brandy "snap"), the hook runs
  84.8 s, and the promise lands at 16-19 s (rule 10-15).
- **SOUND: 6.5/10.** Loudness passes: **-14.0 LUFS integrated, true peak -1.8 dBFS** (lock <= -1.5), LRA 3.1 (r22: -14.0 / -1.9). Every visible
  flash has its sound, onsets within 1 frame (cannon flash frame 2840 = 94.67, audio onset 94.65). Voice stays intelligible (whisper got every
  word). But 4 of 6 musket ripples overlap speech, one sits in a mid-sentence TTS gap inside the title line, the cannon's impact boom lands on
  the next word, and the hook ends on ~2 s of near silence.
- **READABILITY: 6.5/10.** Plaque, ON FOOT, 2,700 / 7,000 cards, the gold slam and title read well at phone size. But THE ARMIES sub-lines,
  the black tags (TEN ROADS, A DAY'S MARCH AWAY, 9 MILES), the pocket-watch date line and the carved creek name are too small for a phone; the hill
  of the payoff has no name; a clipped nation flag sits on the left edge.

## Verdict: **YES-with-fixes** (not 8.5 yet; fixes 1-5 are must-fix before the full render, all cheap: timing/script/overlay, no restyle)

## Sync log (spoken word -> on screen)
Frame 0 clean (units, no text) ok · plaque JUNE 1863 0.5 / "1863" 0.18 ok · TEN ROADS + spokes 3.0 / 2.64 ok · dive in clouds 6.0, whiteout
**6.3-7.0 (brightness 98 -> 204, ~0.4 s flat cream frame)** · landing + ring 7.5-8.0 / "Gettysburg" 8.12 ok · town label "Gettysburg" on the map
from frame 0 (before its word) · **THE ARMIES key 8.0 with "Union cavalry / Confederates infantry division"** vs "cavalrymen" 13.5 / "infantry
division" 18.5 (early) · plaque 1 JULY 10.5 / 10.22 ok · 2,700 12.0 / 11.86 ok, CAVALRYMEN 13.5 / 13.52 ok · horse-holder split 15.0 / "got off
their horses" 14.24 ok · ON FOOT 16.0 / "fought" 16.06 ok · 7,000 20.5 / 20.26 ok · white flash 22.37 (hook-3 start, intended) · blue infantry
arrive 26.5-27 / "came up" 27.26 ok · ring on the hill 29.5 + blue hatching 31.0 / "hills south of Gettysburg" 28.9 ok (no CEMETERY HILL label) ·
3 JULY 33.0 / "Two days later" 32.64 ok · white flash 37.2 + 30 JUNE night 37.5 / "But the night before" 37.0 ok · arrow south 41.5 / "spread across
Maryland" 41.56 ok · A DAY'S MARCH AWAY 44.5 / 43.94 ok · red camp boxes 48.5 + 9 MILES 49.5 / "nine miles" 48.70 ok · north column 51.5 / "from the
north" 51.68 ok · "?" banner 53.5 / "The general holding the town" 53.26 ok · **static 53.5-58.7** · slam 59.0 / "John Buford" 58.78 ok · A QUIET
KENTUCKIAN 61.0 / 60.48 ok · A HUGE PIPE 63.0 / 62.88 ok · SECOND MANASSAS cut 65.5 / 65.32 ok · BRANDY STATION 69.5 / 69.64 ok (shot lasts 7 s) ·
GETTYSBURG 76.5 / 76.76 ok · gold title 80.5, sub-line 81.5 / "three greatest" 81.22 ok · voice ends 82.95, near silence to 84.76.
m3g: pocket watch 7:30 · "six guns ... spread" 85.6-86.4 (the blue boxes regroup into a tight column, not six guns far apart) · cannon 94.65 in the
pause after "battle." (94.6-95.16) ok · impact boom 95.16 = "Then" · fall-back 96-100 / "fell back" 95.76 ok · creek name barely visible at 98.9 /
"creek" 98.84 · HENRY HETH banner 101.5 / "Heth" 101.52 ok · red deploys again 103-105 / "deploy all over again" 103.44 ok.

## Shots vs voice (voice.wav 50 ms RMS, voiced = > -35 dB)
| ripple (s) | voiced during ripple | words under it |
|---|---|---|
| 16.97-17.73 | 31 % | tail over "against" (pause after "foot" is only 16.9-17.45) |
| 21.67-22.30 | 0 % | clean, in the pause after "men." |
| 25.77-26.53 | 56 % | "until the" |
| 28.17-28.93 | 31 % | "and the hills" |
| 33.57-34.30 | 67 % | "the Union army" |
| 79.97-80.70 | 19 % | sits in a 0.5 s TTS gap INSIDE "These ... are his three greatest tactical moves" |
| 94.65 cannon | 0 % | clean, but its impact boom (+0.5 s, 95.16) lands on "Then" |
Mix levels (50 ms RMS): voice peaks ~-9/-10 dB; musket ripples -6/-9 (equal to or above the voice while it speaks); cannon -3/-5 (+5 over voice).

## Fix list (most important first)
1. **hook-2/3 musket ripples on words (25.77 "until the", 28.17 "and the hills", 33.57 "the Union army", tail of 16.97 over "against").**
   Re-place each ripple inside a real voice pause using voice.wav: 16.97 -> start 16.88 and cap the ripple at 0.45 s (pause ends 17.45);
   25.77 -> the pause after "town" (~25.45-25.65) or cut it; 28.17 -> 27.95 (pause after "up,"); 33.57 -> 33.35 (after "later,") and shorten.
   Script asked for ONE carbine volley after "fought on foot": consider keeping 16.9 + 21.67 + one on 3 July only. Pull ripples ~2 dB down
   (voice must sit on top). Audio-only fix (`--audio-only`) if the flashes are moved in the timing JSON; otherwise move the BW volleys and re-render hook-c.
2. **THE ARMIES key, 8.0-19 s: "cavalry" / "infantry division" are on screen 5-10 s before they are spoken** (1c: nothing before its word) and
   give away the twist before ON FOOT. Bring the key in with plain "Union / Confederates" at 8.0 and fill the sub-lines on their words
   ("cavalrymen" 13.5, "infantry division" 18.5), or bring the whole key in at 19.2 after the 7,000 card. Same check at 46 s: "two corps closing in"
   appears on "Most of a Confederate corps" (46.4), before "another" (50.8); show it on "another".
3. **37.0 s, cold read: "But the night before, it looked hopeless." comes right after "Two days later, the Union army won the battle"** (3 July), so
   by ear "the night before" = 2 July. Change to "But on the night of the thirtieth of June, it looked hopeless." (plaque 30 JUNE already rolls on it).
   Re-voice only hook-4's first sentence; re-grep the B.at phrases in hook-4.
4. **80.0 s, title line: a volley fires inside a 0.5 s TTS gap between "These" and "are his three greatest tactical moves"**, and the gold title covers the
   shot. Close the TTS gap (re-voice or splice 80.1-80.6 out) and fire the Gettysburg ripple in the pause before "These" (79.45-79.85),
   on the visible flash. Then trim the hook end: the title holds 82.95-84.76 over ~2 s of -40 dB near-silence; cut to ~0.8 s or start the
   background block's music sting there.
5. **53.5-58.7 s: 5 s with only the "?" banner and a slow drift, then 65.5-76.5: the Brandy "snap cut" runs 7 s with boxes barely moving.**
   On "could have pulled back" (55.1) send a short blue arrow back south from the "?" and let it stop/fade on "few would have blamed him" (56.1);
   push in on the "?" for the slam. Make Brandy a true ~3.5 s snap: blue boxes cross the river through the fog and hit the red camps on
   "straight into the camps" (72.6), cut to Gettysburg at ~73.5 (move the narration window or tighten the gap). Something new every 2-4 s.
6. **m3g, 95.16 s: the cannon's impact boom lands on "Then his troopers"** (cannon tail -7/-10 dB under the first two words). Drop the impact
   (the boom cand2 is optional) or move the shot 0.15 s earlier and the impact to 94.95. Audio-only.
7. **Promise timing: "fought on foot" 16.06, "against a Confederate infantry division" 17.5-19.6 (rule 10-15 s).** Tighten the gaps 8.87-9.47 and the
   0.5 s pause after "first of July," and 0.5 s after "1863,"; that brings "fought on foot" to ~14.5. Optionally cut "There," (9.46).
8. **Readability at phone size:** THE ARMIES sub-lines (~14 px at 1080p), the black tags TEN ROADS / A DAY'S MARCH AWAY / 9 MILES (~18 px), the
   pocket-watch date line and the carved WILLOUGHBY RUN (98.9 s, faint and thin) are unreadable on a phone. Scale the tags ~1.5x, raise the
   creek-name contrast/size, and give the payoff hill a carved CEMETERY HILL label on "hills" (28.9) as the [MAP] note asks.
9. **m3g, 85.6-86.4 s: "six guns spread along the ridge, far apart" shows the blue boxes closing into a tight column.** Show six kit gun boxes
   moving apart on "spread" (86.4), visibly far apart on "far apart" (88.0).
10. **Clutter:** a half-cut Confederate nation flag sits on the left frame edge at ~30-37 s (x~10, y~296 at 1080p) and at 37.0 next to the plaque;
    move it inside the frame or hide it. The map label "Gettysburg" is visible from frame 0 (word at 8.12): acceptable as basemap text, but the
    [MAP] note asked for the carved label on its word; fade it in on the landing.
11. **0-7 s dive:** the cloud pass whites out to a flat cream frame for ~0.4 s (6.6-7.0, brightness 204). This is the approved v6 dive, so not
    a fail, but 1a says "no white flash": keep some cloud texture in the densest frame (cap the white at ~170) if the v6 block allows it.
12. **Voice A diction:** "And at Gettysburg" (76.5) is heard as "In a Gettysburg"; check that phrase in voice_owner.wav and re-voice if it slurs.

Target 8.5+: fixes 1-5 lift STORY+SYNC to ~8.5 and SOUND to ~8.5; fixes 2 and 8 lift READABILITY to ~8.5.
