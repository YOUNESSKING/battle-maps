# Full film round 1, critic A: look vs r22 + realism

Film: `build/littlebighorn.mp4` (1684.9 s, 1080p30). Method: frames every 2 s from the 720p copy (29 contact sheets, timestamped), the seam
from 7.5 to 11.5 s frame by frame, and full-res frames at 14, 24, 168, 182, 219, 223, 530, 590, 662, 734, 768, 821, 893, 926, 952, 1050,
1113, 1258, 1286, 1454 and 1460 s. Compared against `build/drift_full_r1.jpg` and the r22 golden stills.

## Scores
- **LOOK (match to r22): 7.5 / 10.** The engine pieces match r22: the v6 dive and cumulus, the white-out and emerge, the plaque (with the
  clock and day line), THE ARMIES, the banners, the ledger, the seals, gun smoke and bursts, the vignette, the light passes and the archive
  projector frame. The `usa` map looks right, and the snow grade at Wolf Mountain is good. What still pulls the score down: two empty
  placeholder note cards; Camp Robinson drawn as a schematic floor plan; the 1983 grass fire drawn as blurry orange discs; brown
  (not red) hatching, with rectangle hatches that look clipped; and long near-empty map stretches in chapters 7-8.
- **REALISM: 7.0 / 10.** The Little Bighorn geography is now believable. The village is on the west bank. Battle Ridge and the bluffs carry
  relief. Reno is in the timber at the south end, then on Reno Hill. Custer's line runs along the ridge with his banner at the north end,
  and the warriors come in as irregular groups. The Great Sioux Reservation outline (straight on three sides, the Missouri on the east) is
  correct. What pulls the score down: red and blue boxes overlap in several fights (Slim Buttes, Lame Deer, the end of the Custer fight); the fort is
  built over the river; one photo repeats five times under different labels; three portraits are badly framed; and Sitting Bull's death and
  Wounded Knee are shown with no units at all.

## Verdict: **YES-with-fixes.**
No release blocker in the look lock itself. Fixes 1-6 should land before publishing. The rest are polish.

## Pilot fixes: did they land?
1. **Seam plaque:** landed. The plaque stays on screen through the cloud, the white-out and the emerge, and grows into the 2D plate. One
   frame at about 9.0 s shows "1876" doubled (ghost cross-fade). Minor.
2. **Relief on lbh/lbwide:** landed. Battle Ridge and the bluffs are painted on `lbh`, and `lbwide` has hills and the carved "Greasy Grass".
   Still missing: rut roads and trails (valley trail, Reno Creek).
3. **c2 ridge layout:** landed. The companies sit on the ridge, the banner is at the north end, and the red groups are irregular.
4. **c3 hatch outline:** the outline landed (the hatch is now the Black Hills polygon). The colour still reads brown, not locked red, then
   dissolves to blue. Same issue at 602-618, 662, 756-762 and 768.
5. **k5d blizzard:** landed (snow grade, falling snow, a hilltop for Miles).
6. **k5d mixed boxes:** improved. The red ring still touches the square at 924-930 s (see fix 4).

## Fix list (most important first)
1. **590 s (k3c, ch3-6) and 732-738 s (k4c, ch4-6): an empty placeholder note card.** It is a parchment card with grey bar lines and no text,
   about 5 s each time. Fill it with its text, or drop it.
2. **1032-1077 s, k6b Camp Robinson: a schematic floor plan, not r22 art, and the fort sits on the river.** The fort is outline rectangles plus
   a flat translucent parade ground, and the White River line runs through the parade ground (1050 s). Nothing moves for about 30 s but
   three dots. Fix: paint the post buildings in the painted-town style (2e), put the post beside the river, not on it. Make the scuffle
   readable: a larger red box or mark held by two blue marks, plus a short push-in on "bayonet".
3. **1260-1298 s, k7c (ch7-6): about 38 s of near-empty map.** Standing Rock is a ring plus one dark mark. Wounded Knee is an empty ring plus a
   ledger, and there are no units. Fix: Indian police (blue) at Sitting Bull's cabin on the Grand River with a small shot on the date. At
   Wounded Knee, the 7th Cavalry boxes around Big Foot's band (red), then the ledger. Keep the camera moving.
4. **Boxes overlapping enemy boxes (rule: never).** At 816-828 s (k5a, Slim Buttes), blue boxes overlap the red group and the AMERICAN HORSE
   tag. At 950-954 s (k5e, Lame Deer), a red box sits on a blue box and the LAME DEER tag is buried under them. At 218-226 s (k1c), red boxes
   stand between and touching the blue companies, and the LAME WHITE MAN tag covers a red box. At 924-930 s (k5d), the red boxes touch Miles's
   ring. Fix: keep 40-60 px of clear ground between sides, encircle from outside, and offset the tags so they cover no box.
5. **Archive reuse and labels.** `arch_red_cloud_agency.jpg` appears five times: 1000 s, 1016-1028 s (13.7 s on a wide strip of empty
   ground), 1078 s "NORTHWEST NEBRASKA" (in place of the planned guardhouse), and 1173 s "LAKOTA LODGES" (in the Walsh paragraph, where no
   Walsh photo appears). Replace at least the 1078 and 1173 uses (the Fort Robinson guardhouse, the Walsh portrait from LAC, or Wood
   Mountain). At 520 s, the Philadelphia paragraph (6 July) shows the *Bismarck Tribune* of 12 July under "NEWSPAPER · JULY 1876": use a
   Philadelphia/Centennial page or say what it is. At 232 s, the Two Moons photo (c. 1910) is labelled "TO HAMLIN GARLAND, 1898", which reads
   as the photo's date. Use "TWO MOONS · TOLD TO HAMLIN GARLAND, 1898".
6. **Portrait framing.** At 166-170 s, Two Moons is cropped to chin and chest: no face (focus/start y too low). At 1257-1260 s, the Notman
   Sitting Bull shows only the headdress and the eyes at the bottom edge. At 530-537 s, Sheridan sits in the bottom-right corner under empty
   white plate. Re-aim `start`/`focus` so each face is centred in the upper third.
7. **1452-1458 s, k8b: the 1983 grass fire is a cluster of large blurry orange discs** that look like a placeholder. Use the engine fire and
   smoke at small scale, as a band burning across the ridge, then the scorched grade (the scorched grade itself is good).
8. **Hatch colour and clipped-looking rectangles (2c/2d: locked red hatching).** Red stripes over green read as brown at 38-43, 602-618, 662,
   756-762 and 768 s. At 662-664 s, the reservation hatch on `hills` has hard straight edges with no boundary line. At 768-770 s, a large
   hatched rectangle on the left half appears and vanishes. At 576-582 s, a brown rectangle stands for the unceded land. The straight
   lines are legally right (104° W, 43° N), but without a line they read as a clipping bug. Fix: the locked red, plus the gold boundary
   stroke used at 616 s and a carved name on its word.
9. **Near-static stretches over 4 s:**
   - 270-300 s: Reno Hill ring, with only cards changing.
   - 538-548 and 556-566 s: Fort Lincoln, a ring plus a quote card.
   - 1116-1130 s: the red V at Wood Mountain does not move.
   - 1436-1452 s: an empty ridge with a gold ring.
   - 1478-1536 s: monuments added one at a time on an empty ridge.

   Add small camp drift or box motion, a slow push, or the next beat earlier.
10. **1112-1116 s, k7a: the "Wood Mountain" carved name is covered by the red boxes** and sits on the border line. "Saskatchewan" floats
    at the top with no river under it. Offset the boxes about 40 px south of the name, and label a drawn river or drop the name.
11. **1458-1462 s, k8b: thin slanted gold hairlines** cross the ridge with no label (survey transects?). If they are the 1984 survey
    lines, label them on the word. Otherwise remove them.
12. **Flash-sync misses.** At 222.9 s (k1c, frame 6688), a flash is visible on the red box by Custer, so the miss is acceptable. At 821.0 s
    (k5a, frame 24631), no flash is visible on any box: move the shot onto a visible muzzle flash or drop the sound.
13. **c1/k1b village (10-20 and 178-200 s): the tipis sit in two neat parallel lines** that read as drill ranks. Break them into band
    circles (Hunkpapa south, Cheyenne north) along the river.
14. **Lbh still has no roads or trails.** The valley trail and the Reno Creek trail as rut roads would finish 2e on the battle map.
15. **About 9.0 s seam: one frame shows a doubled "1876".** Snap the cross-fade.
16. **1668-1685 s: the end screen is a bare map with no plaque.** That is acceptable for the end-screen elements. Note it only.
