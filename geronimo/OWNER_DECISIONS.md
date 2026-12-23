# Battle 29 "Geronimo Was Never Caught — So Why Did He Die a Prisoner?": decisions under the owner's pre-approval (brief research/START_BATTLE_29_GERONIMO.md)

Each decision: what, why. The owner pre-approved everything; logged so the owner can overrule any of them.

## Decisions
1. **Pipeline = a copy of `littlebighorn/`** (our first In The Margins film, newest locked-r22 pipeline): kit, lib, vendor, tools, dive block,
   hyperframes.json, SCENE_AGENT_BRIEF, MAP_BRIEF, CRITIC_BRIEF. Little Bighorn scenes kept as patterns in `scenes-src-lb-ref/`.
2. **Maps (map agent, Opus):** `border` (z9, the 1886 hunt borderland, dive start), `skel` (z12, Skeleton Canyon, dive landing, 8x),
   `apacheria` (z7, Arizona / New Mexico / Sonora / Chihuahua), `usa` (z6, Arizona to the Atlantic: the trains east, the fairs), `gulf` (z9,
   Fort Pickens / Pensacola / Mobile / Mount Vernon), `sill` (z12, Fort Sill). Brief `MAP_BRIEF.md`.
3. **Open loop = the promise.** Geronimo said he surrendered on a promise (families reunited, a home in the West: "two years" was Crook's March term, see 5).
   Planted in the cold open; paid off in the last minute: on 16 Nov 2011 (Federal Register 28 Nov 2011) the Interior Department proclaimed about
   30 acres at Akela Flats, Luna County, New Mexico, the Fort Sill Apache Indian Reservation, "125 years" after the surrender (tribe chairman Jeff
   Haozous: "the start of a long journey home"); 1,880 acres added in 2023 by a land exchange with New Mexico. Chosen over the last-words and
   Skull and Bones candidates because it is documented, it answers the title, and it mirrors #27's 1980 account payoff. Exact wording of the
   promise is disputed (Miles never put "two years" in writing): the narration says what Geronimo said he was promised and what Miles wrote.
4. **No cannon in this film:** no artillery was used in the 1886 hunt (Crook and Miles campaigned with cavalry, infantry and scouts). The pilot
   shows the dive + carbine/rifle volleys (engine smoke, auto-aim); the cannon golden frames are not applicable. Nothing invented.
5. **Research:** two Sonnet agents -> `research/FACT_NOTES_part1.md` (A-G: background, the hunt, Gatewood, Skeleton Canyon, the paratroopers) and
   `FACT_NOTES_part2.md` (H-P: Florida, Carlisle, Mount Vernon, Fort Sill, fairs/parade, death, release, skull legend, the promise). Key calls:
   "about five thousand" = roughly ONE IN FIVE of the 26,049-man Army (not "a quarter"); the band = "fewer than forty, about half women and
   children" (counts 34/37/38 disagree); NO Mexican troop number (3,000 vs 200); "two years" belongs to Crook's March terms, not Miles; Gatewood's
   "families already in Florida" told as not yet true; never "captured" for 1886; John Clum's 1877 arrest told in ch1 ("the only time anyone is
   known to have captured him") so the title holds; last words told only as Daklugie's later recollection; the skull story as a disputed claim
   (the 1918 letter names Haffner, not Prescott Bush; the 2009 suit dismissed on legal grounds); Lozen's death "it is said".
6. **Script v1.1** (~4,250 words, 8 chapters + payoff): THE LAST BREAKOUT, FIVE THOUSAND MEN, THE WALK IN, SKELETON CANYON, TWO FORTS IN FLORIDA,
   CARLISLE AND MOUNT VERNON, THE MOST FAMOUS PRISONER IN AMERICA, STILL A PRISONER, THE PROMISE. Subscribe asks at the start of ch2 (~5 min) and
   ch7 (~21 min). Stakes line: "In eighteen eighty-six, about five thousand American soldiers were hunting fewer than forty Chiricahua Apaches
   along the Mexican border, and they were about to fail." Promise by ~12 s: "That army never caught Geronimo. And yet he died a prisoner of war,
   more than twenty-two years later." FACTCHECK_A (Sonnet): 9 WRONG + 34 HEDGE, all applied (e.g. chairman = Jeff HAOZOUS, not Houser; march north
   ~a week; Mexico's national agreement let US troops cross; the 260 released include people born captive; the kneeling portrait is a studio
   picture, not Fly). Payoff extended with the Sept 2026 return of 55 acres at Cochise Stronghold, Arizona (tucson.com; Trust for Public Land).
   The sign-off avoids In The Margins' own brand line; it points to our Little Bighorn film instead.
7. **US flag = 38 stars** (1877-1890, rows 8-7-8-7-8), drawn from the 37-star asset: `assets/media/us38_flag.png` = `us_flag_13star.png`.
8. **Pronunciation (PHON):** Geronimo, Chiricahua, Goyahkla, Bedonkohe, Gila, Janos, Sonora, Naiche, Cochise, Tribolet, Huachuca, Sierra Madre,
   Yaqui, Fronteras, Bavispe, Kayitah, Martine, Daklugie, Betzinez, Chatto, Quanah, Oglala, Peloncillo, She-gha, Haozous, Cañón de los Embudos.
9. **Titles (vidIQ, 2026-12-22):** A MAIN "Geronimo Was Never Caught — So Why Did He Die a Prisoner?" **95** (the brief's lead; it matches the
   thumbnail caption NEVER CAUGHT / DIED A PRISONER); B "The Army Couldn't Catch Geronimo — What Happened to Him Next?" **98** (highest: the
   recommended Test & Compare title); C "Geronimo Surrendered on a Promise — Was It Kept?" **93**. No "5,000 soldiers" title.
10. **Maps** (map agent, Opus; `build/maps_proof.jpg`): all six fit the six slots (sill kept). skel closeBox in border [1322.12, 534.62, 360, 202.5].
    Coordinates corrected from the brief: Geronimo's grave 34.6968,-98.3704; San Carlos = the old agency site 33.18,-110.50; surrender site =
    the registered landmark 31.5997,-109.0733. LOW accuracy: Embudos (~8 km), Gatewood's meeting place, the Fort Sill villages.
11. **Scenes:** 33 map scenes by 5 Opus scene agents (A opening c1/c2/c3/c5 + the dive json; B ch1-2; C ch3-5; D ch6-7; E ch8 + payoff), all
    `--borrow`, LOOK LOCK OK + lint. Chiricahua = name tags only; US officers as banners (crook, miles, sheridan, gatewood; Lawton a tag: no usable
    photo); Mexican troops = greyed blue-side boxes + tag + a third THE ARMIES row. Carbine fire only in c2 (the May 1886 fights). Dive
    `dive/films/geronimo.json`: border -> skel, sw 9.1, landing 10.5 s in the pause after "about to fail", K 1.75, target = the surrender site.
    Plaque months abbreviated (AUG. / SEPT. ...) because the full names overflow the locked plaque; days only when spoken.
12. **Archive** (Opus agent): 12 archive paragraphs, ~60 shots, every shot on its spoken cue (word timestamps); 2 headline cards, 12 verbatim
    quote cards, 3 dark cards (LOZEN "NO CONFIRMED PHOTOGRAPH OF HER IS KNOWN", NEVER PROVED for the skull story, "GERONIMO!"); 3 inserts
    (Lozen card, Geronimo with Barrett and Daklugie 1906, Naiche). The kneeling studio portrait is labelled 1886 (LoC credits A. F. Randall),
    never Wittick/Fly. Paratroopers: LoC/OWI Fort Benning photos labelled 1942 (no 1940 photo). The grave: Highsmith 2020, labelled 2020.
13. **Thumbnails** (3 critic rounds, same brief to both critics each round): A MAIN (Margins merge: cool painted border map, red route Sierra
    Madre -> Skeleton Canyon -> TO FLORIDA, our unit blocks, the real A. F. Randall 1886 portrait hard-cut on an oxblood disc with a gold ring;
    NEVER CAUGHT / DIED A PRISONER / WHAT HISTORY LEFT OUT · 1886–1909) **8.5/8.6** (critic 1) and **8.4/8.5** (critic 2); B Test & Compare
    (navy Grand Maneuver: SURRENDER · SKELETON CANYON 1886 seal -> gold arc -> PRISONER OF WAR · FORT SILL 1909 seal, same words) **8.6/8.6** and
    **8.7/8.6**. No must-fixes. Both critics: A stays MAIN, B is the Test & Compare default (the only navy tile among the competitors). Round fixes:
    the untrue iron gate replaced by the 1909 POW seal (Fort Sill POWs lived in open villages); cluttered labels removed; hard cutout. Caption
    line 3 and red PRISONER kept as the owner specified.
14. **Pilot** (c1 opening + c2 + c3 = 0-71.08 s, local SwiftShader, plain Kokoro voice while voice A converts): LOOK LOCK OK, 0 dark frames,
    flash sync 12/12, SOUND LOCK OK (locked sfx hard-linked from goosegreen), -14.0 LUFS, TP -1.6. Drift sheet `build/drift_pilot.jpg`.
    Tool fixes: the dive renderer / make_shots expect Chrome in /root/.cache/hyperframes/chrome: a symlink to the pre-installed
    /opt/pw-browsers headless shell (outside the repo); make_shots takes the scene's OWN start time (0), not the film time. The full render queue
    (`tools/queue_r1.sh`, `queue_r2.sh`) runs in parallel with the pilot critics, as on #27.
15. **Pilot critics:** A LOOK **7** / REALISM **6** YES-with-fixes; B STORY+SYNC **7.5** / SOUND+READ **7** YES-with-fixes, **STAKES PASS** ("In
    eighteen eighty-six, about five thousand American soldiers were hunting fewer than forty Chiricahua Apaches along the Mexican border, and they
    were about to fail." — "a stake unique to this story"; promise spoken 11.2-15.2 s). Fixes dispatched: Skeleton Canyon carved in skel's painted
    relief (map agent; all skel scenes + the dive close art rebuilt after); c1 picture for "died a prisoner of war" (stamp + greyed box), earlier
    dive fall, the seam's doubled plaque (plate track re-run), c2 visible route trace + grey MEXICAN TROOPS tags everywhere, c3 the band comes down
    the canyon to the blue boxes (no standoff), THE ARMIES subtitles never ahead of their words, bigger small tags.
16. **Full-film round 1** (26:54, -14.1 LUFS, TP -1.6; LOOK LOCK OK): critic A LOOK **7.8** / REALISM **7.0** YES-with-fixes; critic B STORY+SYNC
    **8.3** / SOUND+READ **8.4** / FORMAT **8.6** YES-with-fixes, **STAKES PASS**. Merged to main as a milestone (PR #204).
17. **Round-2 retime** (`tools/retime_ge.py`, critic B #4 + #8): c-2 re-voiced shorter (the mirrors and "three thousand miles" lines dropped from
    the cold open: chapter 2 tells them; the two May fights kept) = 31.7 s -> 17.4 s; 0.9 s of silence inserted before the first paragraph of every
    chapter and the payoff, so each chapter title card holds ~0.9 s longer before the first word. Same sample-exact edit on the Kokoro and the
    voice-A tracks (the new c-2 converted alone with Chatterbox). Narration 1598.35 -> 1592.11 s; chapter 1 now starts at 1:42 (was 1:56).
    Scenes anchor on the voice silences, so only the changed scenes need rebuilding; the archive was re-cued from fresh whisper words.
18. **Round-2 fixes** (agents A-E + map + archive): apacheria rebaked with no railroad (wrong under 1820s-1877 dates); border's Southern
    Pacific redrawn as straight runs (Maricopa .. El Paso); Pensacola Pass opened on gulf; the misplaced gold border line removed; k1d/k8a black
    flash at the night LIGHT change fixed; the k2b freeze replaced by the band slipping away + captured supplies; k7c's street-scale parade
    replaced by one Washington ping + a list card of the five chiefs (the 1905 parade photo is an insert there); Fort Marion labelled; guards at
    Fort Pickens; p1's Fort Sill label renamed "Fort Sill, Oklahoma" (98.4 W is in Oklahoma on the z7 map); chapter title-card panels lifted to
    rgb(40,33,26) and held 3-4.6 s; archive re-cued (A PROMISE card on "hold on to that promise", the early FLORIDA · ALABAMA · OKLAHOMA line
    removed, Buffalo 1901 replaced by C. D. Arnold's LoC portrait, the unconfirmed "Asa Daklugie (centre)" label replaced by the 1906 book's own
    plate "Asa Deklugie, wife and children"). 1854 border stays baked on apacheria (never highlighted under pre-1854 dates).
19. **Round-2 film:** 26:48, true-peak limiter (Buford #28's) -> **-14.2 LUFS, TP -2.6 dBTP**; gate LOOK LOCK OK, **0 dark frames**, flash
    sync **11/11**, SOUND LOCK OK.
20. **Round-3 fixes:** apacheria rebaked WITHOUT the baked border (it showed under 1820s-1851 plaques); a dashed overlay on the same polyline only
    from post-1854 beats (k1a from the 1870s, k1b, p1); MAR. 1851; c3's block arrow -> an r22 ink trace; k1c/k2b/k2c/k3b/k5c/k8a/p1 fixes (holds,
    late tags, edge crops, St. Augustine on land, "the American side" on the border, sharp Fort Sill night, Fort Sill as an edge pointer); archive
    cues (PRISONERS OF WAR after its word, the parade photo on "good show", Miles on "Nelson Miles again", whole names on the ch5-4 print); the
    16 s end screen is now a slow 4 % push-in (`tools/add_tail.py`).
21. **Round-3 (final) critics:** A LOOK **8.5** / REALISM **8.6** **SHIP YES** (no must-fix); B STORY+SYNC **9.1** / SOUND+READ **8.8** / FORMAT
    **9.1** **SHIP YES**, STAKES PASS. B's only must-fix was an ear check on "Chiricahua": the base whisper model hears "Chiri-cala", the small.en
    model with the word list transcribes voice A correctly at 5.7 s and 48.3 s; not re-voiced (owner backlog). Gate: LOOK LOCK OK, 0 dark
    frames, flash sync 10/10, SOUND LOCK OK, -14.2 LUFS, TP -2.6. Nice-to-haves left in the README backlog.
22. **Delivery:** Gofile via the eu-par upload host (api.gofile.io reset every connection through the proxy). RunPod not used.
    **Publish recommendation:** only after Little Bighorn #27's days 1-3 (published 23 Dec) show the Indian Wars work for us (CTR x AVD near
    our proven films and Suggested traffic picking up); then the first free slot after it, never right after a flop. If #27 underperforms, bank
    Geronimo and publish a Revolution / Civil War film first (DATA_RULES 1).
