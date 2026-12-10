# Full film, round 3 (last), critic A: look vs r22, drift and realism (Anthony Wayne #24)

Film v3: `wayne/build/wayne.mp4` (746.6 s). Gate taken as given (LOOK LOCK OK, flash 78/78, SOUND LOCK OK, -14.1 LUFS, TP -2.0).
Frames: 1 fps over the whole 720p copy (`/tmp/claude-0/critA3/f/`), sheets for the changed parts at 1 s (`bg.jpg`, `m1d_a/b.jpg`,
`m3a.jpg`, `m3a2.jpg`, `m3b.jpg`, `m3c.jpg`, `m3c2.jpg`, `m3d.jpg`, `m3d2.jpg`), 3 s skims of the rest (`k1..k4.jpg`), full-res pulls
(`m1dz.jpg`, `m3az.jpg`, `m3az2.jpg`, `m3ak.jpg`, `m3by.jpg`, `m3by2.jpg`, `m3cy.jpg`, `burn.jpg` at 3 fps), r2 comparison (`r2bg.jpg`, `r2leg.jpg`).
Not counted (OWNER_DECISIONS 13-15 backlog): plaque ghost in the seam, Maumee woods tiers, plaque date formats, night musket bursts,
ledger/stamp text size, hook-c cannon cloud ending at the cut, frame-0 dark fade-in, method-card slide-in.

## Scores
- **LOOK vs r22: 8.6 / 10** (r2 8.6). The drift sheet still holds: dive, white-out, seam, gold title, volleys, wipe, rout, ledger.
  The skimmed parts (hook, m1a-c, move 2, end) are the same as r2, with no regressions. The changed m3 scenes are cleaner: no stale ticks,
  survivors above the card, the Fort Miamis pin in frame, the burn marks inside the frame.
  Against that, the brightened light-infantry engraving is **darker** in the film than in r2, and the m3b/m3d edges still clip units and banners.
- **REALISM: 8.6 / 10** (r2 8.7). St. Clair now has the carved "Ohio" on "Ohio country". The wide shot keeps it south of the west end of
  Lake Erie. The Legion charge stops at the tangle edge. The Zogbaum dragoon plate fits "His dragoons rode along the river bank".
  New to this review (already in r2, I missed it then): Legionville sits on open ground about a third of the way from Pittsburgh to Lake Erie,
  not on the Ohio. The Legion then marches back south through Pittsburgh. The burn marks are brown blots with no flame or smoke.

## Verdict: YES (ship)
Nothing blocks the film. Items 1-2 below are the only ones worth a cheap pass if a re-render is on the table anyway.

## Round-2 fix check
| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | hook-d cannon cloud pop (37.15 s) | Backlog (OD 15) | unchanged, not counted |
| 2 | m3a no place name on the close-up | FIXED | carved "Ohio" south of the column on "Ohio country" (8:04-8:06). The zoom-out shows Pittsburgh and then Lake Erie, which agrees with the wide shot |
| 3 | m3a stale ticks + clipped survivors under the card | FIXED | the wiped boxes fade grey with no tick (8:25-8:28). The two survivors stay above the 600+ card (8:28-8:31) |
| 4 | m3d burnt fields cut by the top edge / read as fields | FIXED (place) / PARTLY (action) | round ash blots inside the frame around the fort (10:57-11:21), no striped fields. They bloom in as soft brown blots with no flame or smoke, so they read as stains, not as burning (`burn.jpg`) |
| 5 | m1d dust on the cove shores | PARTLY | 4:26-4:27: tan puffs still on the north-cove shore and over the south-cove water edge (`m1dz.jpg`), fainter than r2 |
| 6 | m1d Wayne banner in the river | FIXED | 4:01-4:20 the banner stands on the marsh shore west of the south cove. It tilts on the head wound (4:10-4:14), then goes forward with the column |
| 7 | m3b Fort Miamis pin clipped at the top | FIXED | 9:11-9:14 the gb pin is fully inside the frame |
| 8 | m3c front line overshooting into the tangle | FIXED | 10:23-10:25 the front line halts at the tangle edge. One box touches the edge as a red box is hit (bayonet contact), with no pass-through |
| - | Background archive: headline without the sub-line | FIXED | 1:18-1:19 "A GENERAL AT THIRTY-FOUR", clean |
| - | Background archive: brightened light-infantry engraving | **NOT (regressed)** | 1:29-1:38: the mean luma of the frame interior is ~18-20 against ~34 in r2 and ~87 for the Wayne portrait beside it. The source file is bright (mean 121), so the archive grade or depth pass is crushing it. It reads as a near-black 9.5 s hold |
| - | Zogbaum on "dragoons rode along the river bank" | FIXED | 10:26-10:32, label readable, a good match to the words |

## Remaining defects (owner v2 list)
1. **MED 1:29-1:38, background archive (`archive.json` shot 4, `arch_stony_point_assault_chappel_b.jpg`).** The engraving plays almost black
   (mean luma ~19), darker than r2, on a 9.5 s hold that is also a tight crop of headless torsos. **Fix:** raise it to the portrait's level
   in the archive grade (the depth/vignette pass is the likely cause). Or widen the crop to show faces. Or cut the hold to ~5 s.
2. **LOW-MED 8:58-9:12, m3b, Legionville location.** Legionville is drawn ~70 km north of Pittsburgh, off the river, and the Legion then
   marches south back through Pittsburgh to the Ohio. Legionville stood on the Ohio's north bank ~20 miles below Pittsburgh (Baden, PA).
   **Fix:** set the Wayne banner, the label and the Legion on the Ohio just downstream (NW) of Pittsburgh, and start the march down the river from there.
3. **LOW 9:11-9:14, m3b.** The Legion and Wayne's banner run off the bottom-left edge and under THE ARMIES key. **Fix:** hide the key for the
   move down the Ohio, or frame the march inside it.
4. **LOW 9:18-9:32, m3b.** The carved "Pittsburgh" is clipped at the right edge ("Pittsbu") for ~14 s. **Fix:** let it leave after ~3.5 s (2b), or reframe.
5. **LOW 10:57-11:21, m3d.** The burn marks have no flame or smoke. **Fix:** a short flame flicker and a smoke puff on "burned", then the char.
6. **LOW 4:26-4:27, m1d.** Faint dust on the cove shores (see fix-check 5). **Fix:** `dust: false` on the wading legs.
7. **LOW 10:04-10:07 and 10:36, m3c; 10:54 and 11:13-11:21, m3d.** Blue boxes enter clipped at the bottom/left edges, Wayne's banner is half
   off the left edge (10:36), and the Fort Miamis pin is clipped at the right edge (11:16-11:21). **Fix:** clamp the units inside a ~60 px safe margin.
8. **LOW 8:34, m3b.** Red boxes stack on top of each other for ~1 s as the confederacy gathers. **Fix:** space them.
