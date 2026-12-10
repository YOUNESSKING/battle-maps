# Stuart #25 FULL FILM r1: Critic A (look and drift vs r22, realism, "cool")

Film: `stuart/build/stuart.mp4` (12:51). Method: 720p contact sheets every 2 s, plus full-res pulls at every battle beat. Compared with `drift_full_r1.jpg` and r22 `golden/`. Scratch frames are in `/tmp/claude-0/critA_r1/` (`sheet_*.jpg`, `g1-g8.jpg`, `bl_sheet.jpg`).

## Scores
- **LOOK vs r22: 7.8 / 10.**
  - The dive, white-out, plaque, THE ARMIES, ledger, gold title, method cards and the m2e cannon flash all match r22.
  - Below r22: one render defect (black units), the empty seam landing, the flat Brandy map with heavy cloud shadows, and the end-recap mismatch.
- **REALISM: 7.6 / 10.**
  - Right: the ride loop, Richmond on the James, the Forge Bridge crossing, the Mechanicsville layout, Beverly's Ford / Kelly's Ford / the station, and the Chancellor crossroads.
  - Wrong or weak: Fleetwood Hill is not drawn as a hill, Hazel Grove is not drawn as a clearing, units touch or interleave in two places, and the McCLELLAN tag clashes with George McClellan.
- **VERDICT: NO (target 8.5 on both).** Fixes 1-6 are all content-only and should lift both scores past 8.5.

## Pilot-fix status
1. **Seam landing:** PARTIAL. 8.6 s is still a bare field. Units appear by about 9.0 s, and 10.0 s is good.
2. **Union corps on Richmond:** PARTIAL. Corps are now east of the city, but at 26 s a blue XX touches the red XXX row on one road (blue, red, red, red), and one red XXX sits right on the city's north edge.
3. **Richmond in the key corner:** FIXED. At 12 s the ring and the name are clear.
4. **Picket fence / Porter:** FIXED. There are staggered corps and Porter is on screen.
5. **Volley:** PARTIAL. At 36.7 s one flash; at 37.1 s two smoke sources. Acceptable.
6. **Day 2 debris / pull-out:** FIXED. The debris is gone and the ink trace is drawn.
7. **Plaque:** FIXED. It reads 1862 / 13 June, then 14 June.
8. **Cooke spacing:** FIXED.

## Fixes ranked by impact

### 1. CRITICAL: units turn BLACK (208.3-210.0 s, scene `m1d`)
- **What.** On "That night", every unit box, Stuart's banner, both trains and the column trace render as black silhouettes for about 1.6 s. Meanwhile the map stays in day light.
- **Measured.** Dark-pixel count in the unit area: 40 at 208.2 s, then 2158 at 208.4 s, 730 at 209 s, 212 at 209.5 s and 0 at 211 s.
- **Also.** The night grade never visibly reaches the map. 213 s is full day.
- **Fix: `m1d.js:71`.** Replace `LIGHT("night", T_NIGHT+0.05, 2.0, 0.7)` with the `sub.js` dusk pattern, `LIGHT("dusk", T_NIGHT+0.05, 2.0, 0.5)`. Or start the night ramp from the current value, not from 0, so the unit tint cannot spike.
- **Pass.** No pixels below 35 in the units from 208 to 211 s.

### 2. HIGH (realism + "cool"): THE HILL has no hill (493-662 s, scenes `m3a`, `m3c`, `m3d`, `m3e`)
- **What.** Fleetwood Hill is a gold ring on a flat field. Move 3 is titled THE HILL, but nothing shows the high ground: no painted relief (2e) and no carved name held.
- **Fix.**
  - Add a painted relief ridge (the 2e hill shading) under the ring, north of the station, running N-S.
  - Keep a carved "Fleetwood Hill" label on it from its word through m3d.
  - Have Gregg's boxes visibly climb the slope at m3-6.

### 3. HIGH (look): heavy cloud shadows black out half the Brandy frame (500, 500-502, 518, 638, 642 s; scenes `m3a`, `m3e`)
- **What.** Large dark blots cover 40-50 % of the frame. This is far stronger than r22's haze.
- **Fix.** Halve the cloud-shadow opacity, or drop the shadows at m3a / m3e.

### 4. HIGH (clarity): the "McCLELLAN" tag at Brandy (590-625 s, scenes `m3c`, `m3d`)
- **What.** Viewers just spent move 1 on George McClellan, so this tag reads as him.
- **Fix.** Retag as "H. B. McCLELLAN" or "STUART'S AIDE". Keep "A SINGLE GUN".

### 5. MEDIUM-HIGH (realism): Chancellorsville interleave, and no Hazel Grove clearing (409-445 s, scenes `m2d`, `m2e`)
- **What.**
  - At 425 s a blue XX sits among the red boxes below the end of the red front line. At 432 s one sits between two red XXX.
  - "Hazel Grove" is a label on uniform scrub, with no clearing.
- **Fix.**
  - Move that blue XX west of the red line end (keep a box-width gap).
  - Paint an open clearing patch under the Hazel Grove label (SW of Fairview), so the guns visibly sit in the open.
  - Optionally label Fairview at the red guns.

### 6. MEDIUM (look/story): the end recap is on the wrong map, with the wrong plaque (720-737 s, scene `end`)
- **What.** The HAZEL GROVE and FLEETWOOD HILL stamps sit over the 1862 Peninsula loop. The plaque still reads "1864 / 12 May". One red XXX ghost fades by Richmond at 723 s.
- **Fix.**
  - Hide the plaque, or set it to "1862-1863".
  - Fade the stale e2 boxes before 720.5 s.
  - Dim the loop when the move 2 and move 3 stamps land.

### 7. MEDIUM: the e2 opening (693.9-697.5 s, scene `e2`)
- **What.** About 4 s of an empty Richmond map, with the stale "1863" plaque.
- **Fix.** Roll the plaque to "11 May 1864" at scene start. Bring Sheridan's red column in by +1.0 s.

### 8. MEDIUM: Richmond contact (hook 24-30 s and 262-275 s; scenes `hook-a`, `m1h`/`m1f`)
- **What.** The blue XX boxes sit on the same road as the red XXX row, touching.
- **Fix.**
  - Leave a clear gap of at least 1.5 box widths between the last blue and the first red box.
  - Push the north red XXX off the city's edge, across the Chickahominy.

### 9. LOW
- **Seam landing (8.4-8.9 s, `hook-a`).** Still bare. Fade RC/BC in at SW+0.6. The ghost "1863" plaque is visible (locked, noted only).
- **Carved names clipped by the frame (`sub` 306-323 s, `e1` 676-692 s).** "...gton", "Richmond" at the edge, "Harrisbu...". Shift the camera or the label anchor in.
- **m2-8 (480-493 s, `m2f`).** At the wide zoom the dusk-brown speckled basemap is a visible look jump from m2e. Shorten the dusk ramp to 0.25.
- **Cannon +3 s cloud at 440.9 s.** A hard grey polygon (locked preset, owner backlog).

## Scenes that matter most (re-render budget)
Re-render in this order: **m1d** (black units), **m3c / m3d** (hill, tag), **m2e** (interleave, clearing), **m3a** (shadows), **end**. Optional: **e2**, **hook-a**.
