# Wayne #24: decisions taken under the owner's pre-approval (brief research/START_BATTLE_24_WAYNE.md)

Each decision: what, why. The owner pre-approved everything ("give it all the approval that it needs, I want to finish the video"); these
are logged so he can overrule any of them.

1. **Pipeline = a copy of `custer/`** (the newest film in the locked look, itself a copy of `longstreet/`): tools, kit (symlinks to marion's
   LOCKED builder/js), lib, vendor, dive block. Custer's scenes are kept as patterns in `scenes-src-custer-ref/`. Paths repointed to `wayne/`;
   `tools/finalize_wy.sh` = `finalize_cu.sh` with the film's name.
2. **Flags:** the 13-star US flag and the 1606 Union flag (no St Patrick's saltire) are marion's period files
   (`assets/media/us_flag_13star.png`, `gb_flag_1606.png`; custer's copies held the 34-star and the Confederate battle flag). The 13-star stays
   for every scene (the 15-star flag became official only on 1 May 1795, after Fallen Timbers). At Fallen Timbers the Western Confederacy is RED
   with NO flag (no national flag) and is named in THE ARMIES; Fort Miamis gets the British flag pin as a neutral marked fort.
3. **Maps (six slots of the locked builder):** lowcountry = `hwide` (Hudson Highlands wide, the dive start), santee = `stony` (Stony Point close),
   blackriver = `green` (Green Spring), blackmingo = `maumee` (Fallen Timbers + Fort Miamis), congaree = `paoli` (the set-up), edisto = `east`
   (overview New York - Virginia - Ohio). Period places only (no Toledo / Maumee towns in 1794; no railways anywhere).
4. **Move 2 = Green Spring** (the brief's default) unless the fact research shows Monmouth is cleaner: at Green Spring Wayne himself made the
   decision (charge the whole army instead of running), which is the "move".
5. RunPod balance at start: $2.447 (budget $1.6, floor ~$0.6). Pod list empty at start.

6. **Hook scenes (agent A):** SW = 7.4 (landing 8.8 s, 0.55 s before "to a British fort"); dive K 2.2 (2.3+ shows void above hwide). The dive's flag pins
   (the two flags + blue unit images) are on screen from frame 0 in the locked format (no start time); kept: the opening frame must show both sides'
   units and flags (STYLE_LOCK 1a frame 0), and none of them stands for a word not yet spoken. hwide_m / stony_m / stony_m2 (= stony_m_close) copied
   into marion/assets for the locked make_assets.py (Custer decision 19 pattern).
7. **Archive:** Commons rate-limited the session (HTTP 429), so the banner + background portrait of Wayne is the LoC engraving after Peale; no
   Greenville painting could be fetched, so the m3-6 insert is the Zogbaum Fallen Timbers illustration (label matches the picture). m2-5 gets an
   insert (Wayne's portrait on his own words "prudent, tho' daring") so move 2 also ends with an archive beat.
8. Pilot = hook-a (dive + seam) + hook-c (cannon) + hook-d (volleys), 0-50.85 s, rendered on one A5000 community pod ($0.16/h, WORKERS=1).

9. **Pilot gate:** LOOK LOCK OK; 0 dark frames; flash sync 19/19; PASS. Audio: cannon +9.3 dB (r22 +9.7), first ripple +3.6 (+4.7), later ripple
   +3.0 (r22 -0.2, gate FAIL by number: our volleys fire in voice pauses, so the locked voice-duck does not act, = Custer decision 15; mix unchanged),
   -14.0 LUFS, TP -1.8 dBTP. gradeMatch kept at Custer's values: the landed dive frame already matches hook-a within 1.5 levels in mean per channel
   (3D 88/103/85 vs 2D 90/102/86). Locked sounds copied from goosegreen (git-ignored); SOUND LOCK OK. RunPod pilot $0.05 (balance $2.398).

10. **Thumbnails:** word HE PLANNED. A (Back Door: AI-painted moonlit Stony Point aerial, blue columns + sweep arrow into the red fort, sepia Wayne) 8.7 / 8.6,
    vidIQ 92; B (Grand Maneuver: colour Peale c.1783 oil (Commons thumb, PD), THEN THE FORT FELL, seal -> arrow -> fort under the 1606 flag) 8.6 / 8.5,
    vidIQ 82. AI-made images (A background, B fort icon) disclosed in SOURCES.md and the description.
11. **Body render:** three RunPod pods (supply was short: SECURE A4000/A5000 used), WORKERS=1; dark scan clean except the kit's dark method-card
    panels (m2d, m3d: checked by eye, known false positive).

12. **Opening re-made** on the fixed hook-a (dive re-rendered with the KF trace to 6.6 s, new plate track, seam, splice: 192 dive + 78 seam + 505
    scene frames). Remaining: the plaque text ghosts for ~0.3 s mid-dissolve (~frame 255): the dive's v6 plaque and the 2D plate set 'Summer 1779'
    with different letter spacing; the plate BOX tracks exactly. Fixing it means a locked-code change: OWNER BACKLOG (LOCK.md 6 (a)-style seam polish).
    RunPod so far $0.51 (balance $1.941), pod list empty.

13. **Full film round 1: critic A 8.0 / 7.6 NO, critic B 8.2 / 8.2 NO** (stakes PASS). Fixes in three agents (hook + move 1; move 2; move 3 + end).
    FACT fix: St. Clair's defeat moved from west of Pittsburgh to the upper Wabash (later Fort Recovery). Archive: background now 4 shots
    (headline, Wayne, the 1780 Stony Point print, the c.1857 light-infantry engraving; the King's Ferry plan dropped: words never mention it);
    the Zogbaum plate moved from the Greenville words to "But instead of a firefight in the trees" (m3-5); Greenville = lower-third card + quote.
    Ledger text size = locked kit size (owner backlog, as Longstreet). Owner backlog (critic A): plaque ghost; Maumee wide/close woods change; plaque
    one-line vs two-line dates; night musket bursts fainter than r22's day volley.

14. **v2 (round-1 fixes):** 14 scenes re-rendered (3 pods). Gate: LOOK LOCK OK, flash 78/78, dark = card panels + hook-b's dark hold, SOUND
    LOCK OK. True peak came out -1.4 dBTP (limit -1.5): a final true-peak limiter on the master's audio only (alimiter 0.76, video stream-copied):
    -14.1 LUFS, TP -2.1 dBTP. RunPod total $0.87 (balance $1.581), pod list empty.

15. **Full film round 2: critic A 8.6 / 8.7 YES, critic B 8.7 / 8.5 YES** (stakes PASS). One polish pass before round 3 (the last): m1d
    dust + Wayne banner on land; m3a Ohio name + survivor boxes; m3b quote held 2.5 s; m3c Fort Miamis pin in frame + the front line short of the
    red boxes; m3d burn marks as round ash patches (striped rectangles read as fields, 2f). Archive: headline without its early sub-line; background
    = headline, Wayne, the brightened c.1857 light-infantry engraving (the 1780 print dropped); the Zogbaum plate on "His dragoons rode along the
    river bank" (it shows a dragoon). Owner backlog adds: the hook-c cannon cloud ends at the cut (no white cloud without a cannon shot in the
    locked engine); stamp text size; frame 0 = the locked dive's dark fade-in (r22's frame 0 is the same).

16. **Round 3 (last): critic A 8.6 / 8.6 YES, critic B 8.8 / 8.6 YES** (stakes PASS). After it: Legionville moved onto the Ohio below Pittsburgh
    (critic A r3 #2, a placement error; m3b re-rendered) and the light-infantry engraving lifted (gamma 0.55; it played near-black). Thumbnails
    re-made per two external critics (B: bayonets seal, earthwork fort, gold arrow): external re-check A 8.6/8.5, B 8.5/8.5 CLEARED.
    Final: 12:27, flash 78/78, SOUND LOCK OK, -14.1 LUFS, TP -2.0. Gofile https://gofile.io/d/NMcR7r7A (md5-verified). RunPod total $1.06
    (balance $1.386), pod list empty. Publish date recommendation: Saturday 2026-12-12, 14:00 UTC, IF Longstreet/Custer did not flop (CHANNEL_LOG
    has no numbers for them yet); otherwise hold until the channel is hot again.

