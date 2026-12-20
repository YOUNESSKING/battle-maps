# Full film round 2, critic A: look vs r22 + realism

Film: `build/littlebighorn.mp4` (1684.9 s, 1080p30), built 20 Dec 10:57. Method: timestamped contact sheets from the 720p copy at every r1 defect
time and across every changed scene (c2, c3, k1c, k3c, k4a-d, k5a, k5d, k5e, k6a, k6b, k7a-c, k8b, p2, archive blocks 10, 22, 40, 43, 46, 48,
52, 53). Full-res frame strips at 820.6-821.4 s (the flash) and 8.6-9.4 s (the seam).
Gate: `check_look_lock.py --mp4 --film` reports **LOOK LOCK OK (v2: r22)**. The flash sync was not run with --shots; it was judged by eye
(see r1 fix 12 below). The engine pieces (dive, clouds, plaque, THE ARMIES, banners, seals, ledger, smoke, vignette, projector frame) are
unchanged from r1, so there is no new drift against the r22 golden stills.

## Scores
- **LOOK: 8.3 / 10** (r1: 7.5). The placeholder cards are gone, the fire is a real fire line, the hatches carry boundary strokes, and the
  portraits are mostly well framed. What still costs points: Camp Robinson's buildings are drawn as dark-red bars that read as Lakota unit
  boxes; the hatch colour is still rust/brown rather than the locked red; the doubled "1876" at the seam is still there; the village tipis
  still stand in parallel drill lines; and several holds are near-static (Reno Hill 270-300 s, the monuments 1478-1536 s, p2 1586-1640 s).
- **REALISM: 8.2 / 10** (r1: 7.0). The opposing sides are now separated at Slim Buttes, Lame Deer, Wolf Mountain and the Custer ridge.
  Wounded Knee now shows the 7th Cavalry (blue) around Big Foot's band (red), and Sitting Bull's cabin has its police marks. Camp Robinson
  sits between the rivers, not on them. What still costs points: a Buffalo Bill photo cropped to two torsos under a Sitting Bull label; Tom
  Custer's head cut off for 11 s; one buffalo-skull photo filling the whole 26 s Walsh paragraph; and the Sitting Bull boxes straddling the
  Medicine Line in Canada.

## Verdict: **SHIP YES-with-fixes.**
Nothing blocks release. Fixes 1-3 take minutes (archive.json re-aims and one colour) and should land. Fixes 4-6 are worth doing if a re-render
of the scenes involved is cheap anyway.

## Round-1 fixes: did they land?
| # | r1 fix | Status |
|---|---|---|
| 1 | Empty note cards (590, 732-738 s) | **LANDED.** "It only needed them to sign." and "a document already written" (with the signature scrawl). |
| 2 | Camp Robinson floor plan; fort on the river | **MOSTLY.** The post is now between the river lines, with a flag, the scuffle dots, a fire glow, the "Adjutant's office" tag and Touch the Clouds' quote. But the buildings are maroon/red bars, the same colour as Lakota unit boxes (see fix 1). |
| 3 | k7c empty map (Standing Rock, Wounded Knee) | **LANDED.** The cabin, police marks and SITTING BULL tag at 1268 s; at 1280-1286 s, blue boxes ring the red lodges, then the ledger. The police marks are pale grey, not blue (minor). |
| 4 | Boxes overlapping enemy boxes | **LANDED** at 816-828, 924-930 and 218-226 s. **Mostly** at 950-954 s: the sides are clear, but a red box sits half on the LAME DEER tag. At 954.0 s, a red box passes over the fading Miles banner. |
| 5 | Archive reuse and labels | **MOSTLY.** The Red Cloud Agency photo is down to one use (1010 s). The Two Moons quote card is correctly attributed. The Philadelphia block now has a Centennial headline plus the Main Building, and the *Bismarck Tribune* masthead is labelled with its own date. New problem: the Walsh paragraph (1173-1199 s) is one skull photo cut four times (~22 s), still with no Walsh portrait (fix 3). |
| 6 | Portrait framing (Two Moons, Notman, Sheridan) | **LANDED** for Two Moons (169 s) and Sheridan (534 s). Notman at 1259 s now shows the face (low in frame but acceptable). New: the second, unlabelled Buffalo Bill shot at 1252-1257 s is cropped to two torsos with no faces (fix 2). |
| 7 | Fire as orange discs (1452-1458 s) | **LANDED.** An orange fire line runs along the ridge, then the scorched grade. The smoke at 1458 s is two broad straight grey streaks across the ridge: slightly synthetic, minor. |
| 8 | Hatch colour and clipped rectangles | **PARTLY.** Every hatch now has a red-orange boundary stroke, so the straight 104° W / 43° N edges read as borders, not clipping (606, 614, 662, 758, 768 s). The fill still reads rust-brown, not the locked red. |
| 9 | Near-static stretches | **PARTLY.** Fort Lincoln (538-566 s) now moves: the label, the Libbie tag, the line to the Little Bighorn, then the quote. Still near-static: Reno Hill 270-300 s, the monuments 1478-1536 s, and p2 1586-1640 s (cards and stamps only). |
| 10 | Wood Mountain name covered | **LANDED.** The name sits clear above the boxes at 1114 s. "Saskatchewan" still floats at the top with no river (minor). |
| 11 | Unlabelled gold hairlines (1458 s) | **LANDED** (gone). |
| 12 | Flash miss at 821.0 s (frame 24631) | **ACCEPTABLE.** A muzzle flash and smoke are visible on the lower blue box at ~821.03-821.2 s. The AMERICAN HORSE tag jitters position frame to frame at 820.6-821.0 s. |
| 13 | Tipis in drill lines | **NOT LANDED.** At 12, 16, 182 and 192 s there are still two or three parallel ranks. |
| 14 | Rut roads on lbh | **NOT LANDED.** |
| 15 | Doubled "1876" at the seam | **NOT LANDED.** The ghost now shows at ~9.4 s. |
| 16 | End screen without a plaque | Note only. The end card (1662 s) is fine. |

## Remaining fixes (most important first)
1. **1036-1077 s, k6b, Camp Robinson: the post buildings are maroon/red bars in the Lakota unit colour,** so at a glance the Army post reads as
   a ring of red unit boxes. Repaint them in the 2e painted-town palette (tan walls, dark roofs), or at least a neutral brown-grey with no
   red. Keep the red for Crazy Horse and the scuffle.
2. **1252-1257 s, archive block 48 (ch7-5): the second, unlabelled Buffalo Bill shot is cropped to two torsos and hands. No faces show for
   ~4 s.** Set that entry's focus to [0.5, 0.25] with `start` [0.5, 0.25] (same as the first entry), or drop it and give its time to the
   first shot. The Notman shot (1259 s) could also go up about 0.06 so the eyes sit in the upper half.
3. **1382-1392 s, archive block 52 (ch8-3): "GEORGE AND ELIZABETH CUSTER · 1864" cuts off the standing man's head for both 5.6 s entries.**
   Set focus/start to about [0.5, 0.15], or zoom out (no "in" move) so the whole group fits.
4. **1173-1199 s, archive block 46 (ch7-3, the Walsh paragraph): one buffalo-skull photo is cut four times (~22 s), and "Walsh, who had
   become Sitting Bull's friend" has no Walsh image.** Use the skulls once (~6 s, on "the buffalo were disappearing"), then add the Walsh
   portrait (LAC, PD) on his name. Failing that, use a Wood Mountain or Fort Walsh image, or the existing Sitting Bull 1881 shot.
5. **Hatch fill colour (2c/2d, locked red): 38-43, 578, 606-618, 662, 756-770 s.** The fill still reads rust/brown over the green. Push the
   stripe colour to the locked red at full stroke opacity. The boundary strokes are good; keep them.
6. **About 9.4 s, the seam: one frame shows a doubled "1876" (ghost cross-fade of the plaque).** Snap the plaque swap to a single frame, or
   cross-fade only the background.
7. **12-20 and 178-200 s, c1/k1b village: the tipis still stand in two or three parallel drill ranks.** Break them into band circles along the
   river (Hunkpapa south, Cheyenne north, others between).
8. **Near-static holds over 4 s.** At 270-300 s (Reno Hill), add red skirmisher drift or a slow push-in on the ring. At 1478-1536 s (the
   monuments), start a slow pan along the ridge. At 1586-1640 s (p2), add a slow push and move the red claimant boxes.
9. **1120-1135 s, k7a: Sitting Bull's boxes straddle the Medicine Line, though the camp was north of it in Canada.** Move the group about 30 px
   north of the dashed border. The JAMES WALSH tag at 1132 s overlaps a red box: offset it.
10. **950-954 s, k5e: a red box half covers the LAME DEER tag, and at 954.0 s a red box passes over the fading Miles banner.** Offset the tag
    below the box. Start the northbound box only after the banner has gone.
11. **820.6-821.0 s, k5a: the AMERICAN HORSE tag jumps position frame to frame, and a red box sits on it.** Pin the tag to a fixed offset
    below its box.
12. **695 s, k4d: the HOSTILE stamp lands on top of two red boxes.** Move it to clear ground.
13. **1268 s, k7c: the Indian police marks are pale grey.** They are on the blue side in THE ARMIES, so tint them blue.
14. **Polish:** rut roads on `lbh` (valley trail, Reno Creek); a river under "Saskatchewan" or drop the name; the 1458 s smoke as engine puffs
    rather than two straight streaks.
