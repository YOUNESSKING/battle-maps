# Custer #23, v2 opening (0-30 s): Critic B

File: `custer/build/custer.mp4` (711.7 s). Compared against v1 (`custer_v1.mp4`). Frames in `/tmp/claude-0/criticB_v2open/`.

## 1. STAKES TEST: PASS
First spoken sentence: "In July eighteen sixty-three, **the Union army could be broken at Gettysburg**: Pickett's Charge hit its front,
Lee's cavalry rode for its back, three miles east of the town."
- The main clause is the stake (an army about to be lost), with a date lead-in, which is the allowed Greene pattern. v1 was date + event (FAIL); v2 fixes it.
- Swap test: PASS. "could be broken at Gettysburg" on its own could open a Meade or Hancock film, but the full sentence (front AND back,
  cavalry, three miles east) belongs to this story only. No other script has the line (grep). Meade #12 opens on its casualty number, not this.
- Nits (not blocking): "could be broken" is a little soft (it is the honest wording, since coordination is debated). The line ends on
  "three miles east of the town", not on a place name. That is a deliberate, documented deviation (HOOK_STAKES_AUDIT), and hook-2 needs it.

## 2. Sync, 0-30 s (1c: nothing before it is said)
| Cue | Said | On screen | Verdict |
|---|---|---|---|
| Plaque July 1863 | "eighteen sixty-three" ~0.7-1.9 | ~1.4 (absent at 0.8, present at 1.5) | OK |
| PICKETT'S CHARGE stamp | 5.29 | ~5.4 (absent at 5.3, present at 5.45), gone into the fog by ~6.7 | OK |
| Red cavalry boxes | "Lee's cavalry" 7.18 | ~8.5, after the landing | OK (not early) |
| Red ride trace | "rode for its back" 7.18-8.98 | starts ~9.3, drawn 9.3-10.5 | OK for 1c; ~0.3 s late, see nit |
| THREE MILES EAST stamp | 9.33 | ~9.5 | OK |
| THE ARMIES key | - | ~8.6 after the landing | OK (2g furniture) |
Nothing appears early. Small items (none blocking):
- The carved "Gettysburg" town label is on the map from frame 1, and "Gettysburg" is spoken at ~4.2. This is a basemap place name, the same as in v1, and acceptable.
- "Lee's cavalry rode for its back" is spoken almost entirely over the cloud fall and white-out (6.6-8.2). The ride is only seen after the phrase ends.
- Not verified: the blue fish-hook pulse planned for "the Union army could be broken" (~2.3 s). Nothing in the 2.0 and 3.0 frames reads as a clear pulse.

## 3. Voice / level
- The voice stem `custer/audio/voice.wav` is the same voice and timbre throughout. Integrated loudness: 0-11.6 s -23.7 LUFS, 11.6-30 s -23.5, 30-150 s -24.1. The new line matches within 0.6 LU.
- Full mix: 0-11.6 s -14.7 LUFS vs 11.6-30 s -13.6 LUFS. The gap is the SFX and music after the landing, not the voice.
- No clicks or cut-offs: the largest sample jumps in 0-13 s (0.53-0.57) are below the rest of the voice (0.77 in 30-90 s). The voice starts at 0.10 s and ends at ~10.8 s.
  11.05 to 11.63 is clean silence (|x| < 0.0006), and hook-2 enters at 11.66 with no clip. The phrase pauses (1.92 to 2.26, 4.6 to 5.28, 6.8 to 7.18, 8.88 to 9.36)
  are natural, and the read sounds like one take.

## 4. Seam / dive, 0-10 s
- The camera path and brightness curve are frame-identical to v1 (mean luma per 0.1 s matches 4.0-9.9 s). Only the stamp, pin and trace times moved.
- Whiteout at 6.7-7.3 s (luma 185-197, ~0.5 s fully white) and clouds clearing at 7.4-8.2. This is the approved v6 cloud dive (STYLE_LOCK 2g), unchanged from v1. It is not a new glitch.
- Landing ~8.4. No jump, no pop, no doubled frame seen. The plaque grows smoothly from small to large through the fall.

## Scores
- Stakes / story: **8/10** (real stake in sentence 1, clear front/back picture, specific to Custer; slightly soft verb, ends off a place name by design)
- Sync / sound: **8.5/10** (every cue on or after its word, voice level matched, clean join; the cavalry line is spent in the fog)

## Verdict: SHIP
Optional polish, only if there is a re-render for another reason:
1. 7.2-8.4 s: start the red ride trace on the landing (~8.4) instead of ~9.3, so "rode for its back" is seen while it is still being said.
2. ~2.3 s: make the blue fish-hook pulse on "could be broken" readable (a brighter or bigger pulse), or confirm it exists.
