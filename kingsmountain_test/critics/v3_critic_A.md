# V3 "desk atlas": Critic A (look and realism)

Basis: 49 sampled frames (every 2.5 s) plus 19 at larger size. I cannot listen; audio not judged.

**Scores:** look 6.5 / realism 7 / hold-attention 6 / overall 6.5

What works: the real Mouzon sheet with its folds, the opening 1780 over the tilted map, the printed Allaire/Draper pages with marker highlight and source line, the 600+ / 130 slips with the red pen ring, the tally card, the chapter card. One look is held from start to end. Nothing invented.

## Defects

1. **MUST, 60.5-72 s: the white flags are not on screen.** Frames at 60.7, 61.0, 61.2, 63.0, 64.5 show no flag on any red block, although land.json says "first white flag is up" at frame 1814. The whole point of the passage (shooting after the surrender) is invisible. Likely cause: `.wflag{zoom:1.5}` multiplies the gsap x/y, so the flags sit 1.5x away from the blocks or off the paper. Fix: drop `zoom`, set `scale:1.5` in gsap (or make the flag 30x39 px), then check a frame at 61 s. Make them bigger than the block's white slash so they read on a phone.
2. **MUST, 22-75 s: the battle close-up is soft and ghosted.** The map is enlarged past its resolution; "Mountain" shows a doubled, offset print ("Mou-m-tain") and blurred hachures, under razor-sharp vector blocks. It looks like a blown-up JPEG, not paper. Fix: cut a higher-resolution Library of Congress tile for this crop (or stay about 30 % wider) and remove the second offset map layer.
3. **SHOULD, 22-75 s: the "wooden blocks" are flat glossy web buttons** with a NATO slash. No wood grain, no side face, no cast shadow matching the desk light. Fix: give each block a visible side (2-3 px darker edge down-right), a wood-grain texture, one long soft shadow in the light direction of the slips.
4. **SHOULD, 62-72 s: ten seconds of an almost unchanged frame** (five consecutive samples identical apart from one faded block). Fix: after the flags, push in slowly on the flagged blocks and let the hit blocks tip over one by one, on their words.
5. **SHOULD, 97-108 s: the night shot is a flat grey wash**, the paper loses its colour and the thread becomes a thick red bar with a hard black twin. Fix: keep the paper warm, darken with a vignette and the candle-glow only; thin the thread to the width used at 92 s with a soft shadow.
6. **SHOULD, 77-108 s: the colour key stays up when no block is on screen** (diary pages, December, the hangings). Fix: hide `#key` whenever the blocks are hidden.
7. **SHOULD, 15.9 s and 110-114 s: "KINGS MOUNTAIN" raised lettering** is pale over map lines and sits about 170 px from the pin, attached to nothing. Fix: put it on a paper slip like every other label, right beside the pin.
8. **NICE, 92 s: slips collide.** "WHERE DID THE REST GO?" overlaps the 130 card and its "TWO MONTHS LATER". Fix: move it 60 px down or right.
9. **NICE, whole film: there is no desk.** The map fills the frame at all times, so "on a desk" never reads. Fix: show a desk edge and wood for a second at the opening or in the last pull-back.
10. **NICE, 22-75 s:** the map's yellow border band and "in June 1772" run through the fight. Fix: shift the crop slightly north.
