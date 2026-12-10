# Stuart #25 thumbnails: critic notes (2026-12-10)
Word on both: ONE MAN LOST. (belief: reckless glory-rider of Gettysburg; truth: around 100,000+ men in June 1862, one man killed, Capt. Latane: FACT_NOTES move 1). Pairs with title A.

**Process caveat:** the builder agent had no sub-agent tool, so the "2 harsh critic agents" could NOT be spawned. The two passes below are the builder's own critic passes (A: vs reference/thumbnails; B: vs the Stuart competitors). They do not replace the real critic agents: the caller must run those two agents on thumb_A.jpg / thumb_B.jpg / thumb_sheet.jpg.

## Round 1 (self, vs published references)
- A: portrait did not render (bug), Richmond spires hidden under the tag, a rectangular darkening patch behind the spires (sticker-box tell), blue column overlapped the red arc, arc thin. FIXED: portrait pasted, tag moved above the spires, patch replaced by a feathered ellipse, blue column moved/enlarged, red blocks 2x2.
- B: bridge icon showed hard box edges (sticker tell), RICHMOND label cut by the portrait, sub-line touched the right edge, red arc too faint, sabres small. FIXED: oval feather into navy, label/seal moved right, sub-line 44 px, arc opaque + bigger blocks, sabres larger.
- Both: beard matte had stair-steps; FIXED (alpha smoothed, tools/cut_stuart_st.py).
## Round 2 (self, vs competitors: Warhawk map, Timeline battle-flag collage, Threads name-card, Civil War Legends "HE RODE AROUND AN ENTIRE ARMY", History Gone Wilder)
- The competitor Civil War Legends already sells "rode around an entire army": our word ONE MAN LOST. is the different angle (the cost), good. Neither competitor shows the flooded Chickahominy or the bridge. No battle flag on ours (no wrong flag risk).
- Open (cheap-tell watch): red unit blocks on A are small at 168x94; portrait in A is a sepia of the colour oil repaint (smooth, less grain than a real carte-de-visite); B has no hat in frame (Stuart is bareheaded in the source; hat is in his hands, cropped by the frame bottom).
- Self scores (NOT agent scores): A 8.4, B 8.3. Target 8.5 not certified.

## vidIQ score_thumbnail (title A, dummy videoId)
A 83. B 57 (v1; a less-saturated/smaller-face v2 also 57, reverted). vidIQ tips on B are contradictory (colours "too intense" then "too muted"; "face dominates" at 5 % face area).
