# Custer #23 FULL FILM, ROUND 2: CRITIC B (story + retention, sync + sound + readability incl. phone)

I judged `custer/build/custer.mp4` (711.7 s, 1080p30: 695.7 s of narration plus a 16 s clean tail).

Method:
- **Contact sheets:** 1 fps for the whole film (12 sheets).
- **Full-res frames:** at every round-1 item and at every beat in the brief.
- **Gate frames:** the 16 dark-frame hits from `gate_r2.log` (frames 1313, 1874, 7972-4, 13400, 13609, 14096, 17073/4, 17221, 18693), checked by eye.
- **Static scan:** 4 fps frame-difference scan for holds with nothing moving.
- **Voice pauses:** found with numpy (20 ms frames, -40 dB) on `audio/voice_owner.wav`.
- **Effects over words:** the 300-3000 Hz band of the mix compared with the voice, frame by frame (mix gain +5.0 dB).
- **Loudness:** ebur128 on the whole film and per section.

Scratch files are in `/tmp/claude-0/criticB_full_r2/`.

## Scores
- **(1) STORY + RETENTION: 8.7 / 10**
- **(2) SYNC + SOUND + READABILITY: 8.4 / 10**
- **Ship: NO as rendered, but close.** Two cheap fixes put the film at or above 8.5 on both scores, with no third critic round needed:
  - R1: one `archive.json` shot.
  - R2: one line in m1a, which means re-rendering m1a.
- No re-voice is needed.

## What works now (verified)
- **Hook (0-72 s):**
  - Stakes, then one continuous dive onto "three miles east of the town".
  - "It never got there" lands at 11.7.
  - The 3,500 card is on "three and a half thousand" (21-23).
  - The cannon fires in the gap after "afternoon," (25.7).
  - The new hook-c / hook-d column reads as ONE column, 2 x 4, coming off Cress Ridge at the gun (27-43), with carbine boxes outside its flanks.
  - The "?" banner (40) and the 4 DAYS tag (42) are on their words.
  - The LAST stamp, the name slam at 55 on "Custer", three snap cuts with place tags on their words, and the title (68-72).
  - **The dark hold 48-55 now moves:** a slow push, and the banner pulses on "died" and "won". The static scan finds no hold here.
- **Move 1:**
  - The 4 DAYS tag + banner pulse on "four days" (146), and the Hanover arrow + label on "at Hanover" (148-149). The dead stretch is gone.
  - The gun duel is drawn: CUSTER'S GUNS / STUART'S GUNS are named and lit with an ink exchange (172-176). It is not fired; I accept OWNER_DECISIONS 22.
  - **The quote card is fixed:**
    - The Falling Waters insert (captioned correctly now) runs 256.8-260.0 under "He wrote that he challenged the annals of warfare".
    - "...A MORE BRILLIANT OR SUCCESSFUL CHARGE OF CAVALRY" runs 260-265, on its words, about 5 s.
    - The method card follows at 265.5.
- **Move 2:**
  - Tom's Brook (305-323): Rosser's banner on his name, a visible clash, the rout, and THE WOODSTOCK RACES on its words, off before 19 October.
  - The fugitives now stream down the pike toward Strasburg through "chased the fugitives south" (427-430).
  - The bridge has an ink cross on "broke down" (434).
  - The cliffhanger rolls the plaque to APRIL 1865 on "spring" (471.5).
- **Move 3:**
  - "LEE'S RESERVE ARTILLERY" is carved below the 8-gun arc, lands on "reserve artillery" (553), and is clear of all boxes.
  - The cards read ABOUT 25 GUNS · NEARLY 1,000 PRISONERS (569-574), the Lee quote (595-601), and TRUCE on "flag of truce" (608).
  - The McLean parlour print (612.5-619.5) runs under "Sheridan ... sent it to Custer's wife, Libbie". This is the first time Libbie is named, and no earlier caption names her.
- **"ABOUT" cards** everywhere the tilde used to be: ABOUT 20 UNION GUNS LOST, UNION: ABOUT 5,700, ABOUT 40 GUNS · ABOUT 300 WAGONS, ABOUT 28,000 OF LEE'S MEN, and ABOUT 210 KILLED. All are readable at 640x360.
- **Ending:**
  - The Little Bighorn is factual and gives the other side its due: the "Lakota · Cheyenne · Arapaho" key, and "warriors who came out to defend their village won".
  - ABOUT 210 KILLED is a quiet card with no slam.
  - THE BLACK HILLS TAKEN arrives with the plaque rolling to 1877.
  - The plaque fades on "Strike together" (675). The recap cards 1/2/3 are on their words.
  - The tail (695.7-711.7) is a clean map, music only, -38.9 LUFS. The static scan shows it is the only long still hold, which is correct for the end screen.
- **Sound:**
  - Integrated -14.2 LUFS, LRA 2.8 LU. The sections are -14.0 / -14.1 / -14.2 / -14.4 / -14.4.
  - **No effect masks a word:** the only band excesses while the voice is active sit at voice tails below -38 dB (214.2, 241.0).
  - Cannon at 25.7, 211.3/211.8, 215.3/215.8, 556.4/556.9 and 559.1 sit in voice gaps (556.28-556.90, 559.00-559.40).
- **Gate dark frames:** all 16 are intended:
  - the hook-b night cut (43.8) and a snap cut (62.5);
  - card panels fading in (265.7, 446.7, 453.6, 469.9, 569.1, 574.0, 623.1).
  - None is a compositor glitch.
- **Static scan:** apart from the tail, the only hold over 4 s is the ABOUT 40 GUNS card (446.8-450.8), which is fine.

## Round-1 items: status
| # | item | status |
|---|---|---|
| F1 | archive photo captioned Custer shows Libbie | **HALF FIXED**: see R1. The shot still opens on Libbie's face for about 4 s under "CUSTER IN UNIFORM" |
| F2 | m1-6 quote card late | **FIXED** (260-265 on its words) |
| F3 | Waud sketch reads as East Cavalry Field | **FIXED** ("6TH MICHIGAN AT FALLING WATERS · A. WAUD, 14 JULY 1863") |
| F4 | dead stretches 48-55 / 142-148 / 469-476 | **FIXED** (push and pulses / 4 DAYS + Hanover / APRIL 1865 + arrow; the arrow is a little late, see R5) |
| F5 | battery duel not shown | **FIXED as drawing** (named and lit, with an exchange; not fired per OWNER_DECISIONS 22) |
| F6 | no fugitives; tiny bridge break | **MOSTLY FIXED**: fugitives yes, and the bridge cross reads at 1080p. On a phone it is still small, and the jam does not go grey on "trapped" (R4) |
| F7 | WALKER'S ARTILLERY label | **FIXED** |
| F8 | 1877 plaque through recap and tail | **FIXED** |
| F9 | tilde reads as minus | **FIXED** (ABOUT ...) |
| F10 | Stuart's boxes flash near-black at 153.4 | **NOT FIXED**: see R2 |

## Remaining fixes, ranked (content-only)

**R1. 90.6-95.2, background archive, shot 4 (`archive.json` "6", `arch_libbie.jpg`): a woman under "CUSTER IN UNIFORM".**
- The shot uses `move: "in"`, which STARTS on the centred full-width crop. On this tall source (1934x3200) that crop is Libbie's face and Custer's headless coat.
- It only reaches the new focus [0.77, 0.20], Custer's face, at about 95.5-96.
- So under "and some say it was so his men could always find him" (91.6-94.5), the viewer sees Libbie with the label "CUSTER IN UNIFORM · BRADY, NEW YORK, 1864".
- This is the same truth-to-the-picture defect as round 1, at 1:31, a retention-critical moment.
- `archive_shots.py` cannot hold a face at y 0.19 for a whole shot from this source:
  - "out" ends on the centre crop;
  - pans run between 0.38 and 0.62.
- **Fix (pick one):**
  - **(a)** Point the shot at a pre-cropped copy of the top of the photo (for example `arch_libbie_top.jpg` = source crop x 900-1934, y 0-1500: Custer's head and chest). Use `move: "in"` and `focus: [0.5, 0.35]`, and keep the label.
  - **(b)** Swap the shot for the Harper's engraving (`arch_custer_1863.jpg`) with `move: "right"`. The engraving shows the braided jacket, which matches "black velvet, gold braid" best.
- Re-run the archive block only (`--audio-only` is not needed; this is a video-only archive re-cut).

**R2. 153.2-153.7, m1a (`scenes-src/m1a.js` line 111): Stuart's four boxes flash black for about 0.3 s.**
- Full-res frame 153.5: all four boxes are pure black, then they settle to maroon at 153.8.
- Cause: `tl.to(BLK(id), { filter: "brightness(.72) saturate(.7)" })` tweens from `filter: none`, and GSAP interpolates through brightness(0).
- **Fix:** `tl.fromTo(BLK(id), { filter: "brightness(1) saturate(1)" }, { filter: "brightness(.72) saturate(.7)", duration: 0.6, immediateRender: false }, ...)`.
- Re-render m1a only.

**R3. 430.7-469.5, m2c: the watch still reads "4:00 IN THE AFTERNOON" through "Near dark", the bridge, the ledger and the cards.**
- For 40 s the plaque contradicts the narration.
- **Fix:** on `T_NEAR`, roll the watch to dusk with the same `BW.time(...)` call used at line 80 (e.g. hands "17:30" with the "in the evening" line, if the kit offers it).
- If the kit has no evening wording, fade the watch out on "Near dark" and bring the date plate back with "19 October".

**R4. 434-437.5, m2c: the bridge break and the "trapped" beat are small on a phone.**
- The ink cross is about 30 px at 1080p, which is about 10 px at 640x360.
- The three jam boxes stay red on "were trapped" (436.5). They only turn captured-grey later (by about 470).
- **Fix:** grey the jam (the existing captured style) at `T_TRAP` + 0.2.
- Optionally, add one `BW.hit` pulse on the cross at `T_BROKE` (visual only).

**R5. 473.9-476, m2c cliffhanger: the "running" arrow is late, and runs into THE ARMIES key.**
- The arrow is not drawn at 474.0 and is full at 475.5, after the voice ends (474.36).
- Its tail exits bottom-left under the key plate.
- **Fix:** start it at `T_RUN - 0.4`. Either end the SWP path about 150 px short of the bottom-left corner, or fade THE ARMIES out on "spring".

## Smaller notes (optional polish, not blocking)
- **620-622.5, m3c ledger "ABOUT 28,000 OF LEE'S MEN LAID DOWN THEIR ARMS":**
  - It is on screen about 2.5 s before the method card (on "That was the third part", 622.5) takes the screen. That is readable, but just.
  - If it is cheap, delay the method card by 0.5 s, or start the ledger's second line with its first.
- **629.7-636.5, end-1 LBH open:**
  - About 7 s with only the plaque roll and a small carved "Little Bighorn" under "Eleven years later ... at the Little Bighorn in Montana".
  - This is borderline. A slow push onto the village, or bringing Custer's banner in on "Custer did the opposite" (about 635), would tighten it.
- **459.5-462.3, m2-5 insert (Sheridan's Ride):**
  - 3 s with a long label. This is fine as an insert.
- **81.5-90.6, archive shot 3 (Brady group):**
  - The label "CUSTER IN UNIFORM" is accurate: Custer is seated on the left, with Libbie and Tom also in the frame.
  - Two "CUSTER IN UNIFORM" labels back to back read a little flat. "CUSTER WITH HIS BROTHER TOM AND WIFE · BRADY, 1864" would be truer, but it names the wife before move 3 (owner's rule), so leave it.
- **Plaque type switch at 471.5:** the pocket watch becomes the plain date plate APRIL 1865 over the Cedar Creek field. The cliffhanger is understood, so I accept it.

## Verdict
**Ship NO as rendered; YES after R1 + R2.**
- R1 is an `archive.json` / asset change; R2 is one line in m1a.js plus an m1a re-render and re-assembly.
- R3-R5 are cheap and worth folding into the same pass, since m2c is one scene. With R1-R5 I expect **8.8 / 8.7**.
- The mix needs nothing.
- The story now holds:
  - each move opens on the enemy plan and an "in other words" line;
  - each twist plays as action;
  - each ends on a ledger, a method card and a cliffhanger;
  - the Little Bighorn ending is restrained and respectful: no "massacre", no glory, and the Native victory is stated plainly.
