# Battle 29: "Geronimo Was Never Caught — So Why Did He Die a Prisoner?"

Our second **In The Margins-format** film (owner 2026-12-22; brief `research/START_BATTLE_29_GERONIMO.md`; every decision in
`OWNER_DECISIONS.md`). The 1886 hunt for Geronimo told as map action, then what came after for him and almost every Chiricahua alive:
Florida, Carlisle, Mount Vernon Barracks, Fort Sill, the fairs and the 1905 parade, his death as a prisoner in 1909 and the 1913-14 release,
with the promise at Skeleton Canyon as the open loop (paid off with the 2011 Fort Sill Apache reservation and the 2026 Cochise Stronghold return).
Style W borrow look lock v2 (r22), voice A, **26:48** (1592.11 s narration + a 16 s end-screen tail with a slow push-in), 1080p30,
**-14.2 LUFS, true peak -2.6 dBTP**.

**Gofile:** https://gofile.io/d/vGQ0oICk (geronimo.mp4 1080p md5 c0c06bcc1b1efc364db8d16bcac1915d; geronimo-720p.mp4 md5 d87b63ddf94ff5236be4ada836ba14b8;
Geronimo-publishing-guide.pdf; Geronimo-thumb_A_MAIN.jpg; Geronimo-thumb_B.jpg; Geronimo-md5.txt).

## Structure (named chapters, `youtube/chapters.txt`)
0:00 Cold Open: Never Caught (stakes -> the hunt -> Skeleton Canyon -> the promise planted) · 1:42 1. The Last Breakout · 5:39 2. Five
Thousand Men (subscribe ask 1) · 8:44 3. The Walk In · 10:57 4. Skeleton Canyon · 13:44 5. Two Forts in Florida · 16:20 6. Carlisle and Mount
Vernon · 19:31 7. The Most Famous Prisoner in America (subscribe ask 2) · 22:45 8. Still a Prisoner · 25:15 The Promise (payoff).

**Stakes line (critic B PASS in every round):** "In eighteen eighty-six, about five thousand American soldiers were hunting fewer than forty
Chiricahua Apaches along the Mexican border, and they were about to fail." Promise spoken by ~15 s: "That army never caught Geronimo. And yet
he died a prisoner of war, more than twenty-two years later."

## Critics
| Round | Critic A (look vs r22 / realism) | Critic B (story+sync / sound+readability / format) |
|---|---|---|
| pilot | 7 / 6 | 7.5 / 7 (STAKES PASS) |
| 1 | 7.8 / 7.0 YES-with-fixes | 8.3 / 8.4 / 8.6 YES-with-fixes |
| 2 | 8.1 / 7.8 SHIP YES-with-fixes | 8.8 / 8.6 / 9.0 SHIP YES |
| 3 (final) | **8.5 / 8.6 SHIP YES** (no must-fix) | **9.1 / 8.8 / 9.1 SHIP YES** |
Reports `critics/`; drift sheets `build/drift_pilot.jpg`, `build/drift_full_r2.jpg`, `build/drift_full_r3.jpg`.

## Packaging (`youtube/`)
Titles (vidIQ): A MAIN "Geronimo Was Never Caught — So Why Did He Die a Prisoner?" **95**; B "The Army Couldn't Catch Geronimo — What Happened
to Him Next?" **98** (recommended Test & Compare title); C "Geronimo Surrendered on a Promise — Was It Kept?" **93**. Caption on both thumbnails:
NEVER CAUGHT / DIED A PRISONER / WHAT HISTORY LEFT OUT · 1886–1909. Thumbnail A (MAIN, Margins merge: our painted border map, red route Sierra
Madre -> Skeleton Canyon -> TO FLORIDA, the real A. F. Randall 1886 portrait on an oxblood disc with a gold ring) critics 8.5/8.6 and 8.4/8.5;
B (navy Grand Maneuver, SKELETON CANYON 1886 seal -> PRISONER OF WAR · FORT SILL 1909 seal) 8.6/8.6 and 8.7/8.6 (recommended Test & Compare
default). Nothing AI-made. Description (no links, sources as text, AI-narration disclosure), tags, chapters, metadata, PDF guide.

## Gate (final film)
LOOK LOCK OK + lint on every scene; SOUND LOCK OK; 0 dark frames / 48,243; flash sync 10/10; -14.2 LUFS / TP -2.6 (Buford's true-peak limiter,
video stream-copied).

## RunPod
Not used. Every render ran LOCALLY (SwiftShader). Balance untouched (~$0.50), no pods started.

## Open issues (owner backlog)
- ~6-8 frames of doubled "1886" plaque inside the locked seam dissolve (~10.3 s); frame 0 = the locked dive fade-in.
- The border-country scenes are sparser than r22's Lowcountry (critic A nice-to-have: standing place names + one trail at 5:45-11:00).
- THE ARMIES italic sub-lines are small on a phone (kit size); a few minor overlaps (red line through the reservation label at ~25:45, Fort
  Apache dots on the top edge at ~9:56, plaque steps back SEPT. -> AUG. at ~12:12).
- "Chiricahua" in voice A: the small whisper model hears "Chiri-cala"; a larger model with the word list hears it right (not re-voiced).
- No photo of Lozen (dark card), Skeleton Canyon (none true), or the 1940 jump (1942 Fort Benning photos, labelled 1942).

## Pipeline (from `geronimo/`; = littlebighorn/ + these)
- Maps: `tools/bake_ge.sh` (border, skel, apacheria, usa, gulf, sill), painted relief `tools/relief_ge.py`, border `tools/draw_border_ge.py`
  (baked on border; an overlay polyline on apacheria in `kit/PLACES.md`).
- Scenes: `python3 kit/build_scene.py SCENE MAP FIRST LAST --borrow` (headers in `scenes-src/*.js`).
- Opening: `tools/opening_chain_ge.sh` (dive `dive/films/geronimo.json`, sw 9.1).
- Voice: Kokoro `tools/narrate.py` -> voice A `tts/convert_voice.py`; retime/re-voice one paragraph + chapter breaths `tools/retime_ge.py`.
- Archive: `tools/make_archive_ge.py [--words]`, cards `tools/make_headline_ge.py`, `tools/make_quote_cards_ge.py`.
- Renders: `tools/rq.sh renders_full scene ...` (flock-serialized local queue; `OPENING` = the opening chain).
- Finish: `bash tools/finalize_ge.sh` then `bash tools/tp_limit_ge.sh` (limiter + 720p). Gofile: `vicksburg/tools/gofile_upload.py`
  with `GOFILE_UPLOAD=https://upload-eu-par.gofile.io/uploadfile` (api.gofile.io was unreachable through the proxy).

## Lessons
1. A long assembly or finalize must run detached (`setsid nohup`): the tool's 1-hour background limit and a worker restart both killed it;
   the segment cache resumed it.
2. The dive renderer and make_shots look for Chrome under /root/.cache/hyperframes: a symlink to /opt/pw-browsers' headless shell fixes it.
3. make_shots takes the scene's own start (0), not the film time.
4. Retiming (a shorter paragraph, breaths before chapters) is cheap: build_scene anchors on the voice silences, so only changed scenes re-render;
   the archive needs fresh whisper words (`--words`).
5. Two render queues on a 4-core box plus a voice conversion = ~110x real time for a smoke scene; serialize renders with flock.
6. Watch the disk: three 1.3 GB masters + old renders filled it to 97 % during the last limiter pass.
