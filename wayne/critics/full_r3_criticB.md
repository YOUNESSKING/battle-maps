# Wayne #24 FULL FILM, ROUND 3 (last): CRITIC B (story + sync, sound + readability incl. phone)

Judged: `wayne/build/wayne.mp4` v3 (746.6 s) + `wayne-720p.mp4` (phone view). Method: 1-2 fps contact sheets of every changed scene
(background archive 77-99, m1d 227-260, m3a 479-491, m3b 566-575, m3c 612-636, m3d 650-682), 4-5 fps strips at the CHIEF card, the Zogbaum
insert edges and the m3d plaque roll; YAVG of the archive stills; word times from `audio/voice.wav` silencedetect (-38 dB / 0.12 s) +
`timing.json`; speech-band scan film vs `voice_owner.wav` (+5.06 dB) with level checks on every flagged window; ebur128.
Scratch: `/tmp/claude-0/s/447378330611/scratchpad/fr3/`.

## Scores
- **STORY + SYNC: 8.8 / 10** (r1 8.2, r2 8.7)
- **SOUND + READABILITY: 8.6 / 10** (r1 8.2, r2 8.5)
- **Verdict: YES, ship.** Stakes PASS. Every round-2 fix that was taken on is in and on its words; no regression found in the changed
  scenes; the mix is unchanged and clean. What remains is small polish for the owner v2 list.

## STAKES TEST (mandatory)
First spoken sentence (0.00-12.39): **"In the summer of seventeen seventy-nine, the Revolution was losing its road across the Hudson, the ferry
between New England and the rest of the states, to a British fort on a rock called Stony Point."**
- **PASS.** The stake of THIS story (the Revolution losing its Hudson crossing), concrete and true to FACT_NOTES, not a swapped sentence from
  another film, ends on the place name with the STONY POINT label on it, shown as one continuous dive; the hard number (600+ / 15 cannon)
  follows on its words. Hook unchanged since round 2.

## Round-2 fix check
| r2 # | item | status | evidence (film s) |
|---|---|---|---|
| 1 | CHIEF WHO NEVER SLEEPS readable ~1.4 s | **FIXED** | on 571.0 (word 570.93), full 571.3, held across the cut into m3c in the same place, fades ~573.8-574.0: ~2.7 s readable. |
| 2 | m3a carved "Ohio" clipped at the bottom edge | **FIXED** (slightly late) | "Ohio" carved inside the frame lower right from ~484 (word "Ohio country" 482.8, ~1.2 s late); St. Clair column 485, red surround 488-490. 480-484 is still title + plain map (acceptable, title card is the beat). |
| 3 | headline sub-line 11 s early | **FIXED** | headline 78-80 = kicker "THE HUDSON HIGHLANDS · JULY 1779" + "A GENERAL AT THIRTY-FOUR" only, on "He was thirty-four" (78.6). |
| 4 | 1780 print on unrelated words; light infantry late + dark | **PARTLY** | print dropped; light infantry now on "Washington gave" (89.0 vs 88.9): FIXED. Brightness: centre YAVG ~32 (portrait ~90): still dark on a phone, NOT really brightened enough. Side effect: background is now two ~9 s stills (portrait 80-89, engraving 89-98.5), both with slow moves: the r1 #3 "two long stills" note partly returns. |
| 5 | Zogbaum plate on the twist words | **FIXED** | twist ("But instead ... charge with the bayonet", 615.5-622.9) stays on the map, blue boxes into the tangle with dust; plate 626.0-632.6 on "His dragoons rode along the river bank" (625.22) .. "far flank." (631.05), ~0.8 s after its first word, out 0.8 s into "In about an hour"; map back on the line in the timber before "broke" (~634). Trade-off: the flank swing itself is now only in the picture, not on the map (LOW). |
| 6 | stamps small | **OWNER BACKLOG** (decision 15) | unchanged. |
| 7 | Paoli open dark 122-129 | NOT (optional) | unchanged. |
| 8 | backlog: frame 0, m2-5 Peale reuse, ledgers, tiny labels | **OWNER BACKLOG / NOT** | unchanged; m2-5 still the same Peale engraving as the background (454-461) and now its portrait is on screen 9 s in the background, so the reuse is more noticeable. |
| - | m1d (changed) | **OK** | 15 July roll on its words (227.2/228), MIDNIGHT 238.5, Wayne banner stays on land along the approach, tilts on the wound beat, volleys in pauses (246.3-246.8, 251.7-252.0), no regression. |
| - | m3c Fort Miamis pin / front line short of red | **OK** | line stops at the tangle edge; boxes readable on the phone. |
| - | m3d ash patches | **OK** | round dark ash patches from ~657-658 on "burned the villages and cornfields" (~656.6); they read as burn marks, not fields. Treaty card 668.0 (word 668.4), quote 673.0 / "... THE LAST TO BREAK IT" 675.0 (word 674.8), method 3 at 676.5-679.0. |

## New small findings (changed scenes)
- **m3d plaque rolls to "AUG. 1795" at ~664.0**, during "But the closed gate did more than the battle"; "A year later" is said at ~666.0 and
  August/1795 are never spoken. ~2 s early and the month is not said (1c / date-plate rule: year only). Fix: roll at B.at "A year later",
  text "1795".
- Ohio name ~1.2 s after "Ohio country" (within taste, LOW).

## Sound
- -14.1 LUFS / TP -2.0 dBTP per the gate (my mono fold-down reads LRA 2.6, peak -2.0 dBFS, consistent). Speech-band scan: every flagged
  window checked by level; all are word onsets where film = voice (no extra energy), volley tails in pauses (41.0, 42.5, 246.4-246.6,
  422.0), the move-3 title sting in the pause before "On the fourth" (479.4), and the unchanged hook snap-cut hits (68.0-68.3, known since
  r1/r2). **No masking in the changed scenes** (m1d, m3a-m3d). SOUND LOCK OK (gate).

## Remaining defects for the owner v2 list (none blocks shipping)
1. LOW-MEDIUM, 1:29-1:38: the c.1857 light-infantry engraving is still very dark (YAVG ~32 vs portrait ~90) and, with the print dropped,
   the background is two ~9 s stills. Brighten +30-40 % (curves, not just gain) or split 89-98.5 into two crops of the engraving.
2. LOW, 11:04 (664.0): plaque "AUG. 1795" ~2 s before "A year later" and month never spoken -> roll on "A year later" as "1795".
3. LOW, 10:26-10:32: the flank swing is only in the Zogbaum plate; optionally end the plate at "river bank," (627.7) and show the mounted
   volunteers swinging round the far flank on the map 628-631.
4. LOW: m2-5 (7:34-7:41) reuses the background Peale engraving; a Green Spring image or a second Wayne portrait would be fresher.
5. LOW: m3a "Ohio" carve ~1.2 s late; 480-484 plain map after the title.
6. Backlog (owner, unchanged): stamp text size; ledger kit size; frame 0 dark fade (locked dive); Paoli open 122-129 dark; Fort Recovery /
   Campbell labels tiny on a phone.

## Story read cold (skim, no regressions)
Stakes -> promise as result by ~25 s -> twist as action (Paoli 52-55) -> name slam ~60 -> move 1 at 1:39; each move opens on the enemy plan +
"In other words", "But instead", Paoli set-up paid off, cliffhangers, method card per move and in the ending; WHAT WOULD YOU DO? and the
1/2/3 close intact. Facts on screen match FACT_NOTES.
