# Longstreet #22 PILOT: CRITIC B (story, sync, sound, readability incl. phone)

Judged: `longstreet/build/pilot.mp4` (42.13 s, 1080p30, final mix) against STYLE_LOCK 1a/1c, look_lock_stylew/LOCK.md section 1, and the r22 share.
Method: 2 fps contact sheets + full-res stills, 640x360 phone stills, word times from the voice_owner.wav pauses (the mix's voice matches it,
lag 1 ms), and a voice-vs-rest-of-mix SNR per 250 ms window (rest = mix minus the fitted voice). Scratch in /tmp/claude-0/criticB/.

Word anchors used (pauses in the voice): "In August eighteen sixty-two" 0.00-1.85 · "Robert E. Lee split his army in two" 2.30-4.82 · "right in front of
a bigger Union army" 5.34-7.43 · "and sent half of it around the enemy" 7.76-9.61 · "to Manassas" 9.94-10.83 · "Twenty-five thousand of his men"
11.50-~13.2 · "hid in the woods there for more than a day" ~13.3-15.33 · "Then" 16.04 · "in a few hours" 16.75-17.72 · "they smashed the Union army"
17.93-19.52 · "and sent it running back toward Washington" 19.93-22.11 · "But on the twenty-ninth of August" 22.94-24.45 · "it looked like Lee had
gambled and lost" 24.73-26.92 · "Stonewall Jackson's men were pinned behind an unfinished railroad" 27.50-31.58 · "and wave after wave of Union troops
hit them all day" 31.89-35.28 · "Next to Jackson" 35.97-36.97 · "the general who had just arrived was told to attack" 37.30-40.20 · "He said no" 40.70-41.41.

## Scores
- **(1) STORY + SYNC: 5/10**
- **(2) SOUND + READABILITY: 6/10**
- **Fit for the full render: NO.** Fix the four blockers below (D1-D4), then re-render hook-a + hook-c only and re-check. The rest is
  content fixes.

## Blockers
**D1. 0:00-0:07: the hero's army is not on screen.** On the `nva` wide (the dive) there is not one blue box. The only units are 4 red XX boxes and
2 red "wheel" boxes. Those are the r22 British wagon pins (`films/longstreet.json` pins kind "wagon" on road PK), left in and riding along the Manassas
railroad. The narrator says "Robert E. Lee split his army in two" and the stamp SPLIT IN TWO shows, but what splits is a cream trace with nothing on
it. The phone view reads "red army + a white line". The r22 wide at the same time had its hero unit (blue) on screen. A cold viewer sees no
Confederates until 8.6 s.
*Fix:* in `dive/films/longstreet.json` remove the two "wagon" pins and add the blue boxes (pins with the allies side colour): 2 blue XX west of
the Rappahannock (Jeffersonton) at frame 0, then one moving along road JR in step with the trace (3.29-5.46 s), the other staying put. That gives
"split in two" as action, as in the script tag ("the two blue columns pull apart").

**D2. 21.6-22.9 s: the whole map goes soft-focus blurry for 1.3 s.** Woods, rivers and the blue Jackson boxes melt into blobs; only the rout pieces
and the red arrow stay sharp. It lands on "running back toward Washington" and the cut into hook-c. This is the rasterised-world bug the hook-a.js
comment says the BW.wipe -> BW.rout swap fixed. It is still in the final pilot, and the dark-frame gate does not catch it.
*Fix:* find the trigger (the `arw` red retreat trail at T_WASH, a rout overlay, or the CH4 camera scale `SP(1.72)` crossing the raster threshold).
Keep the camera scale up or drop the trail's blur filter, and add a sharpness gate (Laplacian variance per frame vs the previous second).

**D3. 29.55-30.30 s: the one cannon shot buries the key words.** The fire (29.6) and impact (30.1) sit on "an unfinished railroad". The voice is
8.4 dB **under** the gun for ~0.7 s (SNR -8.4 / -6.4 / -5.0). A cold listener loses "unfinished railroad", the geographic hinge that move 1 and the
move-3 payoff (a second unfinished railroad) depend on. The level is the locked one; the placement is the problem.
*Fix:* fire the gun in the pause after "gambled and lost" (fire 26.95, impact 27.45, before "Stonewall" at 27.50). That also gives the "lost" line its
punch. Or drop the gun and use the waves for the action (see D4).

**D4. 31.9-35.3 s: "wave after wave of Union troops hit them all day" shows no fighting.** The three red waves move ~40 px, get a pink flashBox and
step back. There are no muzzle flashes, no smoke and no sound (correctly silent, but empty). On a phone it reads as boxes twitching. The script tag
promised "volley after volley (musket volleys, flashes on their shots)". This is the "back into the danger" beat of 1a, and it is the weakest 4 s of
the pilot.
*Fix:* one smoke preset per scene, so swap the scene's preset from "cannon" to "musket.day" (drop the gun as in D3, or move it to hook-a). Give each
wave a `BW.musketVolley` from Jackson's line on its hit (TW1/TW2/TW3 + 0.6), each in a voice gap or at ~-8 dB under the voice as locked. Bring the
waves in ~2x farther so the movement is visible at phone size.

## Other defects (time, fix)
5. **19.0-19.5 s:** volley 1 (onset 19.167) covers "...Union **army**" (SNR -6.5). *Fix:* start it at 19.55 (the pause 19.52-19.93), so T_SMASH+0.9 becomes T_SMASH+1.3.
6. **0.80-1.25 s:** the plaque slam hit + shake (dive plaque t 0.61, hit ~0.83) lands on "**eighteen sixty**-two" (SNR -1 to -6). The date is masked
   on the very first line. *Fix:* set the dive `plaque.t` to ~0.40, so the hit falls in the 0.55-0.65 gap after "August". That keeps the stamp in the first second.
7. **40.75 s:** the "?" banner shake + hit lands on "**He** said no" (SNR +0.6). *Fix:* move `SFX("hit")` and the shake to T_NO + 0.75 (~41.45, after "no").
8. **32.35-33.0 s:** a low boom-class transient at cannon level (rest -9 to -11 dBFS, centroid ~1.3 kHz) over "wave after wave", with **no gun
   firing on screen** (the gun last fired at 29.6; the hit flashes start at 32.8). Either an unlogged impact/cue or a music hit. If it is artillery, it
   breaks 1c ("artillery only where visible"). *Fix:* dump the hook-c cue list / stems and remove it, or tie it to a visible flash.
9. **39.5-40.4 s: "was told to attack" arrow.** The blue bar has no head and runs straight through a red box (920,735) and the railroad. It reads as
   the hidden wing **attacking**, the opposite of "He said no". *Fix:* a short arrowhead stub from the hidden wing that stops well short of the red
   box (end ~[1540,880]), then dissolves on "no".
10. **8.0-10.8 s: the railroad grade is a bright cream line from the landing.** It is highlighted long before "unfinished railroad" is said (29.5), and
   the TRACE at T_RR redraws the same cream line, so the spoken beat gets no visible change. *Fix (1c):* draw the hook-c TRACE in a contrasting ink
   (dark ink + gold core), or keep the grade un-highlighted until it is named.
11. **22.9 s cut:** the routed red army is suddenly back at the line attacking, with no time signal except the plaque (which still shows "1862 /
   August" for 0.5 s, then "29 August" at ~23.4). For a cold viewer the flashback is only in the words. *Fix:* roll the plaque visibly (ticks + a short
   desaturate/flash-back dip on the cut), and land "29 AUGUST" on "twenty-ninth" (23.3) as now.
12. **5.3-7.4 s:** "right in front of a bigger Union army" plays over the dive into clouds, so the bigger army is not seen while it is named. Minor
   (locked dive timing). *Fix:* if D1 adds pins, make the red XX boxes pulse/brighten at 5.4 just before the fall.
13. **7.5-8.6 s:** the two red "wagons" survive into the cloud break above Manassas, then vanish. This is D1's leftover. Remove them with D1.
14. **Card sync is good:** 25,000 count-up starts at 11.5 on "Twenty-" (lands 25,000 at ~12.4); "HID IN THE WOODS" at ~13.5 on its words; the card
   leaves at ~15.9 before "Then". SPLIT IN TWO 3.39-5.36 sits on "split his army in two" (~3.4-4.8). MANASSAS label ~10.3 on "Manassas" (9.94).
   Jackson banner at ~27.5 on "Stonewall Jackson". The "?" banner at ~37.4 on "the general who had just arrived". No card, label or name appears
   before it is spoken. No hero name before the slam. One big card at a time (THE ARMIES steps out for the 25,000 card). OK.
15. **Ticks of the count-up (11.7-12.1)** sit on "five thousand" (SNR +2 to +4). Acceptable; could drop to 4 ticks after 12.0.

## Phone view (640x360)
- Plaque "1862" / "1862 · 29 August": readable. The 25,000 number is readable, but its sublines "OF HIS MEN / HID IN THE WOODS" are not (≈5 px
  caps). *Fix:* the spoken words carry it; optionally one subline, 20 px+.
- Banner names (STONEWALL JACKSON) are unreadable; the portrait + "?" carry the beat. OK.
- THE ARMIES key: the colours read, the text does not (locked HUD, backlog).
- Sides: blue vs red read clearly from 8.6 s on. **Before 8.6 s there is no blue at all (D1).** The dimmed hidden-wing boxes (opacity 0.5)
  still read as blue. Good.
- Pace: something new every 2-4 s holds across 3.3-30 s. 0-3.3 s is a slow drift with only the plaque (r22 same), and 31.9-35.3 s is visually
  empty (D4).

## Sound vs lock (measured)
- -14.1 LUFS, TP -1.8, cannon +9.7, impact +5.6, first volley +4.0, later volley +1.2 dB vs voice (r22 +9.7/+5.6/+4.7/-0.2). The later volley is
  1.4 dB hotter than r22, but it sits under "running back toward" at SNR +14..+18, so it is fine. Flash sync 31/31, shots one per flash (56 musket + 1
  cannon). The mix values are on lock; the problems are **placement** (D3, items 5-8).

## Script notes (fix BEFORE the full render)
1. **Hook logic for a cold viewer (hook-1 -> hook-2):** "sent half of it around the enemy, to Manassas. Twenty-five thousand of his men hid in the
   woods there". This reads as if the half sent around is the half that hid. It was the OTHER half (Longstreet's) that came up and hid; Jackson's half
   is the one pinned in hook-3. *Fix:* "...to Manassas. Then the other half, twenty-five thousand men, slipped in beside them and hid in the woods
   for more than a day."
2. **Overstatements vs FACT_NOTES:** (a) hook-3 "was told to attack. He said no." FACT_NOTES has Lee *wanting/asking* him to attack ("more than
   once" [H]), not an order, and move 1 itself says "Lee wanted to attack... Longstreet said not yet". *Fix:* "Lee wanted him to attack. He said:
   not yet." That also sets up the move-1 payoff. (b) hook-5 "minutes before his own men shot him": the flank attack was ~11 AM and the wounding
   "around midday" (FACT_NOTES), so about an hour, not minutes. *Fix:* "...roll up a whole Union corps, and then be shot by his own men." (c) hook-4
   "he would not be rushed" right after the children's deaths implies grief made him cautious. That is unsourced causation. *Fix:* keep the detail but
   cut the causal link ("Now, at Manassas, he stood beside the biggest gamble of the war."). "Biggest gamble of the war" is our framing (FACT_NOTES):
   consider "Lee's biggest gamble yet".
3. **Repeated device/statistic:** "The Union plan was simple." / "His plan was simple" is used three times verbatim (m1-1, m2-2, m3-1). Vary it
   ("Pope saw a chance", "Rosecrans only had to hold", "Grant meant to march through"). 25,000 is carded twice (hook-2 and m1-2) and the hook already
   spends move 1's payoff (hidden 25,000 -> smash -> Washington). Keep it, but in m1-2 drop the second 25,000 card (spoken only) and give the screen to
   the Thoroughfare Gap march instead.
4. **"In other words" lines:** m3-1 "In other words, this time Longstreet's old friend was the enemy" is not a stakes line (1d). *Fix:* "In other
   words, if Grant got through the trees, Lee's smaller army would be caught in the open." The Grant-friend set-up then pays off in the cliffhanger
   line already there.
5. **Structure/time:** the hook ends at 73 s and move 1 starts ~1:36 (within 1a), but the name only lands at 54 s. That is ~10 s later than the
   ~0:45 entry, because hook-4 (Richmond flashback, 11 s) sits between the refusal and the slam. Trim hook-4 to one sentence ("Seven months
   earlier, scarlet fever had killed three of his children in a single week.") to bring the slam to ~0:48.

## Backlog (owner: lock items, not changed here)
- Dive/r22 lock: the map's top edge (grey band beyond the world, top ~25 px) is visible 0-~2.5 s (same in r22). The plaque grows from ~220 to
  ~305 px wide at the 8.0-8.5 s seam (same in r22).
- THE ARMIES key text is unreadable at phone size (locked HUD size).
- Cannon +9.7 dB over the voice masks any word it lands on. The lock is right for the punch, but every gun must fall in a voice gap (consider a
  gate check: no cannon/impact onset while voice > -30 dBFS).
