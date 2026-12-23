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
- A carved map name is fully readable or gone: it fades when a paper, tag, box or banner comes within about 20 px or when it touches the frame edge (the test used 46 px, which left names half faded in still shots).

## Render speed
hyperframes 0.10.65, 2 workers, `--quality looks`: 10 s (300 frames, demo 78-88 s) in 72 s = 4.2 frames/s, so about 7 minutes per minute of film. It uses screenshot capture (software GL).

## Known limits
- Take stills with `proof.py`: a plain Playwright `page.screenshot` hangs on these pages in this container.
- No arrows (`D.arrow`): use a thread or a column. No date slip, key or banner is moved out of the way for you: check the proof for overlaps (a document at phone size covers the lower half).
- Banner cloth is the approved V7 kit red / blue, not exactly the 2h box colours. Its name is about 23 px high type: use `k:1.3` or a `D.tag` when the name must carry alone on a phone.
- A camera hand-over to the dive needs `breathe:false` in that scene and a matched first dive frame.
- `D.move` calls of one unit must be written in time order.
