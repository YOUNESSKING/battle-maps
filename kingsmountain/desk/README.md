# Desk kit (Battle 30): the "mix" look as short scene scripts

Proof: `../build/sheets/deskkit_proof.jpg` (frames 1-6 = the moments of `kingsmountain_test/build/sheets/v6_proof.jpg`). Worked example of every call: `scenes-src/demo.js`.

## Build one scene
```bash
cd /home/user/battle-maps/kingsmountain
python3 desk/make_sheet.py kmwide                                   # once per map: desk/places_<map>.json -> desk/sheets/<map>/
python3 desk/build_desk.py c1a kmwide k-8 k-12 [--pre 1.0] [--post 0.5]   # desk/scenes-src/c1a.js -> desk/scenes/c1a/ + land.json + kit warnings + lint
python3 desk/proof.py c1a 0.5 4.2:"the ford" 9 --phone 4.2          # stills -> desk/build/c1a_proof.jpg (about 1 s each)
python3 desk/land_check.py c1a [--only id,id] [--mp4 FILE]          # table + desk/build/c1a_land.jpg
bash ../tools/doc_kit/render_queue.sh renders_full desk/scenes/c1a    # or: hyperframes render desk/scenes/c1a -o OUT.mp4 --workers 2 --quality looks [--start 3 --end 9]
```
The demo: `python3 desk/build_desk.py demo kmwide k-1 k-7 --pre 1.0 --audio ../kingsmountain_test/audio` (run in `kingsmountain/`).
Scene length = start of FIRST_PARA to the start of the paragraph after LAST_PARA. Rebuild after every re-voice: all times come from `audio/word_times.json`.

## Conventions
- **Coordinates = MAP px** (`kit/PLACES.md`, 2880 x 1620) or a **place name** (a key of the sheet or of PLACES.md for that map), everywhere, camera included. `D.px(p)` is the one map -> plate conversion (x2); you need it only for hand-made DOM. `dx, dy, left, right, top, bottom, size` = px of the 1920 frame.
- **Times = scene seconds.** For a text or paper give the time of the WORD: a 4-frame fade ends on it. For a hit (`D.drop`, `D.unit {t}`, `D.pin`) also give the word: the kit ends it 2 frames earlier. For `D.cam/to/home/move/march/thread` you give the START and the duration.
- `t1` (leaving time) `null` = stays. An item starts to leave AT t1 and is gone 0.25 s later: use `nextCue - .3`.
- Everything is a pure function of the time (checked: 51 moments, forward / backward / shuffled seeks, identical). Keep it so: no `Math.random`, no timers (the build refuses them), and prefer the calls below to raw `D.tl` tweens.
- Images are named bare (`"p510.jpg"`, `"ferguson_head.png"`); the build looks in `desk/assets`, `assets/media/archive`, `assets/media`, `assets`, and stops if one is missing. Look at every image before you use it.

## API
| Call | Example |
|---|---|
| start | `D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{s:.243}})` first line; `pages:[[img,left,top,rot],...]` changes the desk papers, `breathe:false` stops the idle drift |
| words | `D.P("k-5","Hold on")`, `D.W("k-5","hundred",2)` = 2nd "hundred"; a miss stops the build. `D.film(78.1)` = film -> scene seconds |
| landing | `D.land("id", t, "what")`: only for your own actions; every kit call records its own (name it with `id:`) |
| camera | `D.cam(t,dur,{x,y,s,tilt,rot},ease)` or `{at:"charlotte",s:.5}`; `D.home(t,dur)`; `D.to("cowpens",t,dur,.9,{dx:-300})` puts the place 300 px left of centre |
| drift | `D.drift(t,dur,{push:.06,dx:40})` slow push after a move; a new camera call takes over from wherever the camera is |
| units | `u=D.unit("blue",[1200,900],{t,type:"cavalry"})` (no `t` = there from the start); `D.drop(u,t)`; `D.move(u,[[1300,880],"cowpens"],t,dur)`; `D.hide(u or [u,v],t)` |
| column | `c=D.column(["b","r","r","b"],path,{t}); c.march(t,dur,.6); c.drop(1,t); c.hide(t)`; .6 = share of the path |
| path | `[[x,y],"cherokee_ford",...]` (smooth), `{bez:[p0,c1,c2,p3]}`, or a list of those |
| pin | `D.pin("biggerstaffs","red",{t,until})` colours `brass` `red` `blue`; `D.pinLand(pin,t)` |
| thread | `D.thread(path,t,dur,{colour:"blue",w:9,until})`, default red |
| name slip | `D.tag("biggerstaffs","BIGGERSTAFF'S",{t,dx:10,dy:-235,size:64,until})` |
| sheet names | `D.place("charlotte",{t})` symbol + name arrive on the word, `{name:t}` only the name, `{hide:t}`. Without it they are on the sheet from frame 0 |
| ring | `D.ring("cherokee_ford",t,{w,h,until})` |
| light | `D.night(t,true)` / `(t,false)`; `D.torch("biggerstaffs",t0,t1,{swell:t})` |
| weather | `D.rain(t0,t1)`, `D.snow(t0,t1)`: falls on the map, not on the desk; only where FACT_NOTES confirm it |
| banner | `D.banner("kings_mountain",{side:"red",name:"Ferguson",portrait:"ferguson_head.png",t,until,dx,dy,k:1.2})`; `portrait:null` = name + colour, no face; `pennant:null` = no flag |
| date, time | `D.date(t,"7 OCTOBER 1780")`, `D.time(t,"3 IN THE AFTERNOON")`; `null` as text = it leaves |
| side key | `D.key(t0,t1,[["blue","PATRIOT MILITIA"],["red","LOYALIST MILITIA"]])` bottom left; `{left,top}` moves it |
| slip, line | `D.slip(t0,t1,"THE FORD",{sub:"...",left:110,top:300})`; `D.line(t0,t1,"THE AMERICAN SOUTH",{top:800,ox:true,size,slam})` |
| raised title | `D.big(t0,t1,"1780")`, `D.big(t0,t1,"THE CAROLINAS",{sub:true,top:690})` |
| number | `D.num(t0,t1,{n:"600+",caption:"PRISONERS",from:0,to:600,ring:t,colour:"ox",right:150,top:566})`; with `to` the count-up ENDS on t0 |
| tally | `D.tally(t0,t1,{h:"MORE THAN THIRTY<br>CONDEMNED",n:32,h2:"NINE HANGED",t2,n2:9,groups:[[3,ta],[3,tb],[3,tc]]})` |
| quote | `D.quote(t0,t1,{text:"“... <em>red words</em> ...”",by:"NAME, WHEN"})`; no `by` = error |
| document | `D.doc(t0,t1,{img:"p510.jpg",full:true,cap:"whose, when, where printed",marks:[{rect:[360,1168,1300],t,dur:1}]})`; `rect` = scan px [x, y, w, h=62] with y about 8 px above the line's tall letters |
| | Leave `scale` out = PHONE size: 5 lines, x-height 34 px, the view goes to each marked line by itself. `full` shows the whole page for `hold` (1 s) and needs 0.6 s more before the first mark |
| | `assets/media/archive/pages.json` lists ready pages with `line_rects`: one mark per line rect, a second line's `t` = its first spoken word |
| | Other books: measure `xh` (x-height, scan px), `pitch` (line distance) and `textR` (right edge of the text), pass `pageW/pageH` when not 2736 x 4651. Draper's main text (e.g. p. 169) is larger type than the diary appendix: `xh:33,pitch:84`. `scrollTo:[{t,y,x,scale}]` moves by hand. `scale:.55,crop:[x,y],top:560` = V6's small window (the kit warns) |
| picture | `D.picture(t0,t1,{img,cap:"WHAT, DATE",credit:"source line",w:560,h:700,focus:"50% 40%",kenburns:{from:[1.02,0,0],to:[1.12,0,-2]}})` |
| chapter | `D.chapter(tTitle,{kicker:"CHAPTER ONE",kickerT,title:"FIRE AND SWORD",darkFrom,until})`; `D.cardDark(t0,t1,{title,sub,size})` |
| anything else | `D.always(t=>{...})` runs on every frame (pure function of t); `D.tl`, `D.track(v)` |

`side`: `blue`/`b`/`patriot`, `red`/`r`/`loyalist`. Box size, colours and banner size come from `../units.json`.

## New sheet
Write `desk/places_<map>.json` (copy `places_kmwide.json`): `plate` (5760 x 3240 painted plate; a list = first that exists), places (`key` alone is enough when PLACES.md has it; `sym` town, home, ford, fort, court, mill; `side` above, below, left, right; `size` lettering, `ldx/ldy` nudge), `compass`, `scale` (`px_per_km` of the MAP), `title {text,sub,xy}`. Use `size` 100+ for towns and 80+ for the rest on a wider map: V6's 64 is small on a phone. After a re-bake: make_sheet, then rebuild the scenes.

## Checks
- `build_desk.py` prints KIT WARNINGs: document text under 34 px x-height, too many lines, nothing new for over 4.5 s, landings outside the scene.
- `land_check.py` flags EARLY (text visible 5 frames before it lands), LATE, OFFWORD (not 0..+2 frames from a word start) and OFFFRAME.
- `node desk/box_overlap.cjs desk/scenes_p/SCENE ...`: no two unit boxes may touch, checked on every frame (least gap 3 px). Columns that keep it by themselves: `behind` / `FOLLOW` in q4, r1, r2.
- A carved map name is fully readable or gone: it fades when a paper, tag, box or banner comes within about 20 px or when it touches the frame edge (the test used 46 px, which left names half faded in still shots).

## Render speed
hyperframes 0.10.65, 2 workers, `--quality looks`: 10 s (300 frames, demo 78-88 s) in 72 s = 4.2 frames/s, so about 7 minutes per minute of film. It uses screenshot capture (software GL).

## Plate mode: the scenes on the real 3D desk (STYLE_LOCK 2i)
The stills of the 3D desk (Blender, our sheet as the print) are the background; everything a scene draws on the map is glued onto the print, papers and slips stay as they are. **Scene scripts do not change.** Code: `kit/plates.js`; without plates the drawn desk is built.
```bash
bash tools/desk_plates_build_km.sh [SCENE ...]                 # -> desk/scenes_p/SCENE (all 15 by default); same as build_desk.py ... --plates
python3 desk/proof.py SCENE t1 t2 --plates ; python3 desk/land_check.py SCENE --plates [--no-sheet]
node desk/kit/seek_check.cjs desk/scenes_p/* ; node desk/kit/motion_check.cjs desk/scenes_p/*
PLATES=1 bash tools/desk_rq_km.sh d0 f1 f2                     # builds, then renders to desk/renders_p/SCENE.mp4; a scene whose plates are not final is skipped and named
```
- **Views** (picked by itself from the camera): `whole` s < .46, `half` .46-.80, `low` .80-1.72 (close and low), `top` above (nearly straight down, before a dive), `desk` = the camera is off the sheet (the printed pages beside it), `corner` = low across the desk, only when asked for. Between two views the map stays locked while the perspective turns; the pictures dissolve in 8 frames inside the camera move.
- **Override**: `D.view(t,"corner")` / `D.view(t,"low",until)` / `D.view(t,null)` in the scene (the drawn desk ignores it), or without touching the scene in `plate_views.json`. The corner view leans hard: use it where no name must be read (now: only the end screen of s8b).
- **Plates**: `plates.json` (list, in render order), `plate_tools/render_plates.py` (Blender batch, resumable, one at a time: `setsid nohup python3 desk/plate_tools/render_plates.py >> .../plates/batch.log 2>&1 &`; `--list`, `--corners`, `--regrade`), files in `/home/user/kits/first-light/work_kingsmountain/plates/` (`PLATES_DIR`), **never in git**. Set-up of the work folder: `tools/first_light/kingsmountain/README.md` + copy `plate_tools/render_plate_aim.sh` into it.
- **After a camera or sheet change**: `plates_plan.py --write` (which plates the film needs), render, build, `plates_plan.py --scenes` (which plates each scene waits for). A re-baked sheet needs `make_sheet.py MAP` then `make_sheet.py MAP --no-key`, and all its plates again.
- **Before the plates exist**: `PLATES_DIR=<stub> python3 desk/plate_tools/render_plates.py --corners` + `plate_tools/stub_plates.py` give stand-ins with the exact geometry for every check.
- **Printed pages on the desk**: `desk_pages.json` (our scans, laid in the render at the places of the scenes' `pages`). Papers a scene lays itself (f1's marker, c1's four pages) are glued on the desk and show only on the `desk` view.
- **Nothing printed is cut**: the build checks every frame (names, map tags, the key plate) and prints the times. The key plate is on the whole sheet only while it is fully in frame; before the frame would cut it the picture without it dissolves in. Names and tags stand square to the viewer and fade at the edge.
- Warnings: "enlarged over 1.6x" = render a closer plate; "a picture edge comes N px into the frame" = during a fast move the whole-sheet plate fills a strip.

## Known limits
- Take stills with `proof.py`: a plain Playwright `page.screenshot` hangs on these pages in this container.
- No arrows (`D.arrow`): use a thread or a column. No date slip, key or banner is moved out of the way for you: check the proof for overlaps (a document at phone size covers the lower half).
- Banner cloth is the approved V7 kit red / blue, not exactly the 2h box colours. Its name is about 23 px high type: use `k:1.3` or a `D.tag` when the name must carry alone on a phone.
- A camera hand-over to the dive needs `breathe:false` in that scene and a matched first dive frame.
- `D.move` calls of one unit must be written in time order.

## The moving 3D shots (kit renders, outside the repo)
- All four run from one resumable queue in the kit work folder: `v9/chain.sh` (its first lines give the start/resume command), log `v9/chain.log`. Order: orbit title, opening desk shot, rise, pull-back.
- Opening desk shot: print = `plate_tools/make_atlas_print.py` (no names: each one is cut by the frame edge, a card or the raised name). For `opening_v9.py`: `print_canvas [4740,3555]`, `print_offset [5,116]`, uv dump `v9/v9_atlas_uv.json`.
- `tools/first_light/kingsmountain/tools/render_move.py rise|pullback` (+ `km_move.py`): the rise ends on the plate view of q4 at 3.6 s (it replaces q4 frames 0-107), the pull-back starts on the last view of s8b. If the camera of q4 (0-3.9 s), the end of s8b, or their plates change, the numbers in `SHOTS` must be taken again.
- **Colour of the map on the desk** (`plate_tools/plate_colour.py`): the kit's orange lamp and its AgX view turn the 2j green into mustard and grey out the rivers. The grade measures the change (sheet against picture) and undoes it inside the print only. `WARMTH` is the one number: 0 = the sheet's own colours, .5 = half of the lamp's tint and all of its fall-off, 1 = the full lamp; rivers and sea always get the sheet's blue. Proof: `../build/sheets/plates_colour_proof3.jpg`. **The value waits for the owner's choice; until then the active plates are the old grade.** After setting it: `python3 desk/plate_tools/render_plates.py --regrade` (about 6 min, no Blender), then the scenes again (`desk_rq_km.sh` sees that a plate is newer than the clip).
- The same grade is in `render_move.py` (rise, pull-back) and, for the opening desk shot, in `finish_desk_shot.py` (mask from `km_mask.py`: cards, pin, thread, lettering and brass are not touched). `bash tools/first_light/kingsmountain/finish_shots.sh` finishes all three once their frames exist; for the opening use `out/shot2_atlas_2j.mp4`.
