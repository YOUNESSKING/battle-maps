# Custer #23 PILOT: CRITIC B (story, sync, sound, readability incl. phone)

Judged: `custer/build/pilot.mp4` (43.66 s, 1080p30, final mix; hook-1, hook-2, hook-3, hook-3b) against STYLE_LOCK 1a/1c,
look_lock_stylew/LOCK.md (sound row + section 4), the Longstreet pilot critique and the r22 share.
Method: 2 fps contact sheets, 5-10 fps crops at every beat, 640x360 phone stills, word times from the pauses in `custer/audio/voice.wav`
(its pauses match the mix's exactly; voice A's waveform does not correlate with it, so the voice-vs-rest numbers are per-20-ms mix levels
inside vs outside the speech), 20-120 Hz / 3-9 kHz envelopes of the mix, an orange-pixel flash counter per frame, ebur128.
Scratch: /tmp/claude-0/criticB_pilot/.

Word anchors (pauses in the voice): "In July" 0.73-1.30 · "eighteen sixty-three" 1.34-1.87 · "while" 2.44 · "Pickett's Charge" 2.69-3.59 ·
"hit the Union front" 3.66-4.78 · "at Gettysburg" 4.91-5.46 · "Lee's cavalry rode around to strike its back" 6.07-8.59 · "three miles east
of the town" 9.11-10.85 · "It never got there" 11.67-12.56 · "In one afternoon" 13.17-14.26 · "about three thousand Union troopers"
14.38-16.68 · "the biggest part of them one brigade from Michigan" 17.06-19.65 · "threw back" 20.10-20.40 · "Jeb Stuart's" 20.44-21.17 ·
"three and a half thousand" 21.24-22.32 · "horsemen" 22.39-23.24 · "But in the middle of the afternoon" 24.08-25.69 · "it looked like Stuart
had already won" 26.11-28.00 · "His best brigades came off the ridge in one great column" 28.85-32.52 · "straight at the Union guns"
32.91-34.36 · "Only one fresh Union regiment was left to meet them" 35.19-38.15 · "And at its head" 38.99-~39.6 · "rode a general" ~39.6-40.72 ·
"who had worn his star" 40.80-41.58 · "for four days" 41.64-42.70.

## Scores
- **(1) STORY + SYNC: 7/10**
- **(2) SOUND + READABILITY: 7/10**
- **Render the full film: YES**, but only with fixes 1-4 below in the same pass. They are all content-only changes to hook-a / hook-c /
  hook-d and the dive film file. Re-check hook-a + hook-c on the snapshot sheet. No mix values change.

This is clearly better than the Longstreet pilot. The promise lands at 11.7 s ("It never got there"), all 21 volley shots sit in voice
pauses, every card and banner except two lands on or after its word, and the hook stays in one story. What remains is two beats that never
show on screen (the ride round the town, Michigan), one boom on a word, and two small early items.

## Ranked fixes (time, defect, content-only remedy)

**1. 26.10-26.35 s: the cannon impact lands on "it looked".** The gun (25.72) fires in the 25.69-26.11 pause. Its boom tail stays at -10
to -11 dBFS right up to 26.08, and the impact (26.22) peaks at -8 dBFS on top of "it looked" (speech there -11 to -12). That puts the voice
~3-4 dB under the gun for ~0.2 s, on the opening words of the danger line. The pause after "afternoon," (0.42 s) is shorter than the locked
fire-to-impact time (0.5 s), so the shot cannot fit there. The scene's own header (`hook-c.js` line 9) and the script tag both say "in the
pause after 'already won'", but `T_SHOT = 1.65` put it after "afternoon".
*Fix:* `custer/scenes-src/hook-c.js`: set `T_SHOT` to the 28.00-28.85 pause (scene time ~3.97, the value the header already names): fire
~28.02, impact ~28.52, tail dying by the cut at 28.81. That also gives "already won" its answer: the Union gun speaks. The 24.1-28.0 stretch
keeps the plaque roll (25.0) and the column forming (26.5-28).

**2. 6.07-8.59 s: "Lee's cavalry rode around to strike its back" is never shown.** On the `gwide` wide the red boxes are static from 0 to
6.2 s (they shuffle once at 2.7-3.2). The whole line plays over the dive's clouds and white-out (6.3-8.0). The `gettys` landing at 8.0 is an
empty map, and three red boxes just pop in at ~8.5. A cold viewer never sees cavalry ride round the town, so "It never got there" has no
journey to cancel. Frame 0 also breaks the 1a rule that units are already moving.
*Fix:* `custer/dive/films/custer.json`: one red cavalry pin moving east round the north of the town from ~3.9 s (after "hit the Union
front") to ~6.2 s, so it is visibly under way before the clouds. Also give the Pickett pins a short drift toward the blue ridge pins from
frame 0 (they read as static now). Optionally have the three hook-a red boxes slide in from the north-west edge at 8.3-8.8 instead of
fading in, so the landing continues the ride.

**3. 17.06-19.65 s: "one brigade from Michigan" has no visual.** The code (`hook-a.js` lines 112-114) pulses a CSS `drop-shadow` filter on
`B.units["m"+i].el`, but nothing renders. The warm-pixel count around the four boxes is flat at 17.9 / 18.3 / 18.6 / 18.9 / 19.2 / 19.5 s
(25,913-25,944), and the 8 fps crops show no glow. The boxes appeared at 14.5 and stay unchanged through the brigade line. That leaves the
viewer with no cue for which units are Michigan, the brigade the whole film is about.
*Fix:* use a kit effect that draws on the GL/box layer: the box flash/brighten the kit uses for `BW.hit`/`flashBox`, or a gold ring/halo
element placed over each box at `T_MICH` (pulse 2x, 0.35 s). Do not use a filter on the unit element. Check it on a snapshot at T_MICH+0.3.

**4. 35.19-38.15 s: "Only one fresh Union regiment was left to meet them" is visually empty, and the "?" banner comes ~0.7 s early.** The new
box `f0` drops in at 35.24 at the same small size as its neighbours, right beside the gun box. Nothing marks it (no dust, no glow, no
movement), so the phone viewer cannot tell which unit the sentence means. From 35.3 to 38.4 the only change is the column's slow drive
(3.1 s with no event). The "?" banner then fades in at ~39.08 on "And at its head", before "a general" (~39.9-40.7).
*Fix (`hook-d.js`):* bring `f0` in on a short march from the south (dust) to its spot, with the kit flash at T_ONLY+0.4, so the
"fresh regiment" arrives on its words. Start the banner at `T_GEN` (the `at(H, "a general who had worn his star")` already computed) or at
"rode a general" (~39.6), not `T_HEAD`.

**5. 0.60 s: the plaque "1863" is up 0.74 s before "eighteen sixty-three" (1.34).** It appears while the narrator says "In July", which
breaks 1c item 1. At ~9.0 it then rolls to "1863 / July" on "three miles east", a roll with no spoken date. The plaque growth at the 8.0-8.5
seam is the locked r22 seam and stays.
*Fix:* `custer/dive/films/custer.json`: set `plaque.t` to ~1.36 (on "eighteen") and `month` to "July" there, so the hook-a plaque needs no
roll at 9.0. The next roll is "Afternoon" at 25.0, on "afternoon" (25.1). Keep that.

**6. Gate ripples (16.70 s +2.9 dB, r22 +4.7 ±1.5; 19.62 s +2.0 dB, r22 -0.2 ±1.5).** By ear-proxy both volleys sound right. Each is a
~0.35 s burst (16.72-17.04, 19.66-20.00) that peaks at -9.5 to -10.0 dBFS per 20 ms against speech peaks of -10 to -12, entirely inside a
voice pause, so it covers no word. The gate fails because of placement. The r22 "later" figure is for a ripple that runs under the voice and
gets ducked, while this one sits in a pause and is not ducked. Moving it under the voice to satisfy the number would mask words, which is
worse. If the gate must pass, fix it in content by shot count, not by level:
*Fix (`hook-a.js` lines 117-118):* make volley 1 the bigger crash, with the whole Michigan front firing tighter (n 30 -> ~40 over 0.45 s,
which raises it ~1 dB into the band). Make volley 2 a thin ripple from 2 boxes (n 30 -> ~12, about -3 to -4 dB, into the band). Both stay in
their pauses. The hook-d volleys (32.48-32.86, 34.66-35.00, 38.44-38.80) are also in pauses and fine.

**7. 21.4-22.1 s: the count-up shows "900 ... 2,200 ... 2,900" while the narrator says "three and a half thousand".** The card lands on
"three" (21.24, good) and reaches 3,500 at 22.08 on "thousand", but for 0.6 s the number on screen contradicts the number being said.
*Fix:* start the count at 3,000 (tween from 3000 to 3500, or slam 3,500 with the ticks on "half thousand").

**8. 12.6-14.4 s:** after the cross on "never got there" the screen is quiet for ~1.8 s ("In one afternoon"). The red boxes do march south
from T_AFT, but by only a few px at this scale. That is OK under the 4 s rule. *Optional:* let the red march start right on "In one" with
dust visible at phone size.

**9. 0.0-6.0 s: the "Gettysburg" carved label is on screen from frame 0, while the word is spoken at 4.9.** It is basemap lettering of the
locked dive (as in r22), not a card. Backlog only.

## Sync check (all measured)
- Stamp PICKETT'S CHARGE at 2.70 on "Pickett's" (2.69): exact. Hit + shake at 0.69 scene time is the dive stamp (no word masked).
- Red arrow drawn 9.3-11.5 on "three miles east of the town", cross at ~12.0-12.4 on "never got there": good.
- Blue troopers enter 14.5-15.0 on "about three thousand Union troopers": good.
- Red recoil north on "threw back" 20.15-21.5 (~120 px at 1080p): visible, good.
- Stuart banner ~21.0 on "Stuart's" (20.73): good. No name before it is said; the hero is only "?" (no Custer name or portrait). Good.
- 3,500 card at ~21.4 on "three" (21.24), HORSEMEN on "horsemen" (22.4). One big card at a time: THE ARMIES steps out for the card
  (legend until T35C-0.15). Good.
- Plaque "Afternoon" at ~25.0 on "afternoon": good.
- 4 DAYS tag at 42.32 on "four days" (41.9-42.7): good.
- Flash vs sound: the cannon fireball is on frame 772 (25.733), sound onset 25.72: same frame. Volley flashes start on the sound onsets
  (16.73 / 19.67 / 32.53 / 34.73 / 38.43), and the flash/burst decay outlasts each burst by 0.2-0.4 s (r15 tongues fading, no new shots seen).
  No flash without a shot, and no shot without a flash.
- Masking: no gun or volley on a word except the impact in fix 1. The volley tail at 17.04 ends one frame before "the biggest" (17.06), which
  is tight but clean.

## Sound vs lock
- -14.1 LUFS, TP -1.7 dBTP: on lock. Cannon peak -5.0 dBFS (20 ms) vs speech -10..-12: punchy and in its pause. Impact on a word (fix 1).
- 1c item 4: one visible gun, one shot. Volleys only from visible boxes, all in view. No unseen artillery. No boom or rumble anywhere
  without a flash (checked 20-120 Hz across 0-44 s: the only low-band events are the cannon, the impact and the volleys).

## Phone view (640x360)
- Readable: plaque "1863 / July / Afternoon", PICKETT'S CHARGE (small, ~9 px caps, at the left edge), the carved "Gettysburg", 3,500, the
  "?" on the banner (shape + mark), the cannon fireball, red vs blue throughout, the column shape.
- Not readable: "HORSEMEN" (~5 px), the banner name plate "JEB STUART" (the portrait carries it), THE ARMIES text (colours read; locked HUD,
  backlog), "4 DAYS" (~6 px, borderline). The spoken words carry all of these. *Optional:* the 4 DAYS tag at 1.5x.
- The Michigan line and the fresh regiment are not distinguishable on a phone (fixes 3 and 4).
- Pace: something new every 2-4 s from 8.5 to 44 s, except 35.3-38.4 (fix 4). 0-2.6 s is only the plaque drift (fix 2 adds motion).

## Story (1a)
- Stakes first: Pickett's Charge at the front while the cavalry rides for the back, ending on the place ("three miles east of the town").
  Good, and written fresh for this film. The promise is spoken as a result at 11.7 ("It never got there") and in full by 23.2. Back into the
  danger at 24.1 ("it looked like Stuart had already won"). The "?" general and "four days" set up the West Point twist. Correct order.
- Cold read: "strike its back": "its" points back to "the Union front", so the line literally says the front's back. Optional text tweak:
  "...to strike the Union army from behind". Not needed if the voice is locked.
- Facts vs FACT_NOTES: 3,000 (3,250) / 3,500 (3,430) / three miles / four days (29 Jun -> 3 Jul) / one afternoon: all logged. "rode around to
  strike its back" is [V NPS "threaten Meade's rear"] with an [H] on the exact aim. Acceptable as written.
