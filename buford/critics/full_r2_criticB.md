# Buford FULL r2: CRITIC B (story + sync / sound + readability incl. phone)

Film: `buford/build/buford.mp4` (1080p30, 790.57 s incl. 16 s end tail; built 21 Dec 12:37).
Method: faster-whisper small.en (beam 5) word times on the whole film mix; 2 fps contact sheets of the hook (0-90 s); a 6 fps
frame-difference motion trace over 0-90 s; frame-by-frame strips at the gate-fail frames (636.9-637.3, 664.1-664.5) and at 609-615,
370-375; 1 fps strips of hook dead stretches (37-41, 53-59, 69.6-76); two phone sheets (12 + 7 frames at 640 / 480 px: 30.6, 165, 176,
189, 246.5, 420, 547, 553, 614, 690, 734.5, 737, 270, 278, 284.5, 432.5, 434.5, 776, 787). Audio: 50 ms power of the mix vs
`audio/voice_owner.wav` (same timeline; envelope lag 0, r = 0.89; voice gain in mix +4.5 dB, fitted 140-150 s). Voice-pause edges come
from the voice envelope (-35 dB), not from whisper. Then for every one of the 25 shot clusters in `build/shots_full.json`, the
SFX-vs-voice ratio in each 50 ms step after the voice comes back, plus a whole-film scan for any stretch where non-voice sound is at or
above the voice. ffmpeg ebur128. Scratch: `/tmp/claude-0/s/817947058975/scratchpad/critB2/`.

## STAKES TEST
First spoken sentence (0.00-8.66 s, whisper): **"In eighteen sixty-three, whoever held the ten roads of one small town would hold the
ground for the biggest battle of the war: Gettysburg."**
**PASS.** Written for THIS story (the ten roads are Buford's whole case), it says what was about to be won and ends on the place name.
It is not another video's sentence with the names swapped. Same caveat as before, and not a fail: it is abstract, so only the red
columns on screen carry the danger.

## Scores
- **STORY + SYNC: 8.5/10.** Every story fix landed. Move 1 now has its "But instead" (187.42). The re-voiced lines read right: "And at
  Gettysburg" (76.46), "Buford's division" (431.96), "asked permission to march" (476.02, no more "asked Lee"). "Today his statue
  stands" plays over the Gettysburg map with a "Today" plaque and a ring on McPherson's Ridge (734-741). The bridge plaque now reads 1862
  (270-278), the CEMETERY HILL label lands on its words (ring 29.5, label 30.0, words 28.9-29.8), and Brandy hook-5 shows action: the
  blue boxes cross the river and close on the red camps (70-75). I spot-checked cards and stamps: 2,700 (card 12.0 / word 11.86),
  ON FOOT (16.0 / "fought" 16.06), 17 REGIMENTS, RICKETTS, the dispatch card (line 1 at 662.0 after "no directing person" 661.2-661.9;
  line 2 on "help now" 663.5). All arrive on or after their word, one big card at a time. Held back by: the move-1 "But instead"
  contrasts with nothing, because no sentence says where the note should have gone (cold-read wobble, rule 1c). "Ten roads met in that
  town" is heard as "Ten roads met him at town" (460.4; whisper hears it the same way in r1 and r2, so it is the voice, not whisper). The
  promise still lands at 16.06 s (rule 10-15 s).
- **SOUND: 8.5/10.** Loudness passes: **-14.1 LUFS integrated, true peak -2.1 dBTP, LRA 2.7**. The 371.5 Brandy gun is gone (flash and
  sound), so "stopped Buford" is clean. 374.17 sits in the 0.75 s pause. The hook snap cuts now hit 0.35-0.40 s **before** each word (hits
  at 65.05 / 69.10 / 76.25; words at 65.40 / 69.50 / 76.60), so they are fixed. Of the 25 shot clusters, 23 start inside a real voice
  pause of 0.45 s or more, and their tails sit 5-10 dB under the voice when it comes back. The old squeezed ripples at 33.57 / 585.73 /
  595.27 / 640.77 are gone, and 668.03 now starts 0.25 s into a 0.6 s pause. Left: **one ripple at 590.27 is again squeezed into a
  0.35 s TTS gap** and runs under "quick to reload" at about -2 dB vs the voice. The 7:30 cannon tail under "Then his troopers" is
  better but not gone: about -5 dB vs the voice for ~0.3 s (r1: level with the voice). The hook-end hole (83.3-84.75, 1.4 s at -45..-50 dB)
  is still there.
- **READABILITY: 8.3/10.** Clearly better at phone size: the RICKETTS and DEVIN tags are now bold blue boxes, Herr Ridge / McPherson's
  Ridge (547-553) read, CEMETERY HILL reads, the Waud Brandy sketch now shows real line work (432-437), and the 17 REGIMENTS card,
  quote cards, move titles and Gettysburg ledger card read well. Still too small or faint on a phone: the general-banner name tags
  ("JOHN BUFORD", "IRVIN MCDOWELL", "JEB STUART") are unreadable at 640 px; the carved "Gainesville" (165) is low-contrast; the vertical
  "McPherson's Ridge" carve at 612-615 sits under the blue boxes; the hook-5 tags "A QUIET KENTUCKIAN" / "A HUGE PIPE" (60.5-64) are tiny
  and are the only change in a ~5 s static name-banner shot. Not scored down, by brief: the plaque size, THE ARMIES key, and the
  ledger/result-card text.
- **OVERALL: 8.4/10.** One short step from 8.5. Must-fixes 1-2 below are audio-only or a 2-phrase re-voice. With them done, SOUND and
  STORY+SYNC are solid 8.5-8.7 and OVERALL reaches ~8.6.

## Flash-sync gate fails (10 frames): all audibly in sync, none needs a fix
| frames (s) | scene | seen | heard |
|---|---|---|---|
| 6528 / 6957 / 7039 (217.60 / 231.90 / 234.63) | m1d | small flashes on a wide map / inside smoke (same as r1) | onsets in pauses of 0.65-0.75 s, clean |
| 19111 / 19125 (637.03 / 637.50) | m3e | red volley flashes at the **very top edge of the frame** (the red box is half cut off), so the gate misses them | onset 637.03, pause 636.95-637.60, clean |
| 19294 / 19302 (643.13 / 643.40) | m3e | visible | 0.8 s pause, clean |
| 19926-19930 (664.20-664.33) | m3f | flashes start just under the bottom edge of the dispatch card and are clearly visible from ~664.3 | onset in the 0.7 s pause after "now.", clean |
These are gate artefacts (edge of frame or card). Optional, if m3e/m3f are re-rendered anyway: pan the m3e camera ~60 px down so the red
line is not on the top edge, and fire the m3f volley from the boxes below the card.

## Round-1 must-fix verification
| # | R1 must-fix | Status |
|---|---|---|
| 1 | 371.5 Brandy cannon over "stopped Buford" | **FIXED**: gun removed; only 374.17 in the 0.75 s pause |
| 2 | Ripples squeezed into 0.30-0.35 s gaps (33.57, 585.73, 595.27, 640.77, 668.03) | **MOSTLY FIXED**: all five moved into real pauses; **one new squeeze at 590.27** (must-fix 1) |
| 3 | 609.73 cannon tail under "Then his troopers" | **PARTLY**: tail down from level-with-voice to about -5 dB for ~0.3 s after 610.35. Acceptable, but a 0.25 s fade-out by 610.30 would finish it |
| 4 | Hook-5 snap-cut hits on the words | **FIXED**: hits lead each word by 0.35-0.40 s |
| 5 | Move 1 "But... instead" | **PARTLY**: it is in (187.42), but it contrasts with nothing (must-fix 2) |
| 6 | TTS slurs (76.5, 432.5, 476) | **FIXED** for all three. A. P. Hill hitch ("a... P. Hill", 628.5-629.1, 0.5 s break) **still there**. New find: 460.4 "met him at town" (must-fix 2) |
| 7 | Hook dead stretches | **MOSTLY FIXED**: Brandy snap has action; 53-58 has camera drift plus the pull-back arrow; 37-41 is still a slow, dark night map (motion trace ~2), but acceptable. 59.5-64 name-banner shot is now the stillest stretch (nice-to-have) |
| 8 | Phone readability | **MOSTLY FIXED**: unit tags, ridge names, CEMETERY HILL. Ledger rows, plaque and key are declined on purpose (not scored). Banner name tags still tiny |
| 9 | 733.8 statue line over the Washington map | **FIXED**: Gettysburg map, "Today" plaque, ring on McPherson's Ridge |

## NEW must-fixes (most important first)
1. **9:50.3 (590.27), m3d: musket ripple in a 0.35 s gap** ("breech-loading carbines, / quick to reload"). It runs under "quick to
   reload" at about -2 dB vs the voice (590.60-590.75). The next volley at 591.47 already sits in the 0.8 s pause after "reload."
   Fix: drop the 590.27 volley (flash and sound; m3d re-render), or merge it into 591.47. Audio-only fallback: cap that ripple at 0.25 s
   with a fast fade and pull it 8 dB down (the flash stays).
2. **Two voice fixes, plus one script clause (re-voice ~3 short phrases, re-time m1-4 / m3a / m3e, re-grep their `B.at` phrases):**
   a. **3:03-3:12 (183.4-191.9), m1-4, cold read**: "The note went to the nearest general, then on to Irvin McDowell. But instead,
      McDowell showed it to Fitz John Porter..." The listener has not been told what should have happened, so "instead" hangs. Make the
      first sentence "The note went to the nearest general, then on to Irvin McDowell, to be sent on to Pope." (or add "It should have gone
      straight on to Pope."). Keep "held on to it"; never "Pope ignored it".
   b. **7:40.4 (460.4), m3a**: "Ten roads met in that town" is heard as "Ten roads met him at town" (twice, r1 and r2). This line
      re-states the film's stakes, so re-voice it, or rewrite it to "Ten roads met at Gettysburg."
   c. **10:28.5 (628.5)**: "the whole of A. P. Hill's force" has a 0.5 s hitch ("a... P. Hill"). The quote card covers the meaning, but
      re-voice it while 2b is being done ("of A.P. Hill's force", with no pause).

## Nice-to-haves
- 609.73 cannon tail: fade it out by 610.30 so "Then" is fully clean (audio-only).
- 612.4-613.3: a kit cue (the fall-back move sound) sits at voice level under "slowly from Herr Ridge". Pull it 4 dB down.
- 675.87 ripple: only a 0.45 s pause, and its tail is -3 dB vs the voice for 0.1 s on "onto". Shorten the ripple by ~0.1 s.
- Promise at 16.06 s (rule 10-15 s): trim the 0.6 s pause after "Gettysburg." (8.66-9.44) and the 1.0 s after "July," (10.66-11.66) to
  land "fought on foot" by ~14.8 s.
- Hook end 83.3-84.75: 1.4 s near-silence under the static gold title (motion ~0.3). Trim it to ~0.6 s, or start the archive headline earlier.
- 59.5-64.7 name-banner shot: ~5 s with almost no motion. Ease the camera in on the banner, and make the "A QUIET KENTUCKIAN" / "A HUGE PIPE"
  tags ~1.5x bigger.
- General-banner name tags (JOHN BUFORD, IRVIN MCDOWELL, JEB STUART, ALFRED PLEASONTON) are unreadable on a phone. Scale ~1.4x if the banner kit allows.
- 367-374 m2b: "his horse artillery formed fast" plays over 3.5 s of static map. One red gun box sliding into place would carry the words.
- End tail 774-790: THE ARMIES key is still visible (faded) over the end-screen map. Hide it (same as the side-key rule for end screens).
- The 2,700 / 7,000 / ON FOOT cards and the m3e fight sit high in frame; the top edge clips the red box at 637. Frame the m3e line ~60 px lower.
