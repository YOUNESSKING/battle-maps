"""The desk furniture (date slip, time slip, side key, chapter card) as PNGs with alpha, photographed from the REAL desk kit
(desk/kit/desk.js + desk.css, read only) in Chromium, frame by frame, so it is the same picture as D.date / D.time / D.key / D.chapter.
Used by assemble_km.py; cached in build/furn/<key>/ (key = the text + the kit files + units.json).
usage: python3 tools/furniture_km.py            # makes a small test set and prints where it is
States: dates and times  in-3 in-2 in-1 full out1 out2 out3 out4  (the kit's 4-frame fold in, 4-frame fold out);
key  in-3..in-1, full, out1..out7 (0.25 s fade);  card  one PNG per frame + the dark veil's and the light leak's values."""
import hashlib, json, os, subprocess, sys
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = f"{K}/build/furn"; PAGE = f"{OUT}/_page"
ROWS = [["blue", "SET key_rows"], ["red", "IN edit.json"]]
CJS = r"""
const root=require('child_process').execSync('npm root -g').toString().trim(); const {chromium}=require(root+'/playwright'); const fs=require('fs'),path=require('path');
(async()=>{ const jobs=JSON.parse(fs.readFileSync(process.argv[2])), page0='file://'+path.resolve(process.argv[3])+'/index.html';
 const b=await chromium.launch({executablePath:fs.readdirSync('/root/.cache/hyperframes/chrome/chrome-headless-shell').map(v=>'/root/.cache/hyperframes/chrome/chrome-headless-shell/'+v+'/chrome-headless-shell-linux64/chrome-headless-shell')[0],args:['--allow-file-access-from-files']}); const p=await b.newPage({viewport:{width:1920,height:1080}}); const F=1/30;
 for(const j of jobs){ fs.mkdirSync(j.dir,{recursive:true}); await p.goto(page0); await p.evaluate(()=>document.fonts.ready);
  await p.evaluate(j=>{ D.init({pages:[],places:[],breathe:false,sheet:'grain.png'});
   for(const s of ['#persp','#lamp','#night','#torches','#wx','#vig','#grain','#dark','#leak']) document.querySelector(s).style.display='none';
   for(const e of [document.documentElement,document.body,document.querySelector('#root')]) e.style.background='transparent';
   const F=1/30, t=60*F;
   if(j.kind==='date'||j.kind==='time'){ D[j.kind](t,j.text); D[j.kind](120*F,null); }
   if(j.kind==='key') D.key(t,120*F,j.rows);
   if(j.kind==='card') D.chapter(j.t,{kicker:j.kicker,kickerT:j.kickerT,title:j.title,darkFrom:j.darkFrom,until:j.until,lift:j.lift});
   D.finish(); },j);
  await p.evaluate(async()=>{ await document.fonts.load('700 40px Cinzel'); await document.fonts.load('600 44px Cinzel'); await document.fonts.ready; });
  const shot=async(name,t)=>{ await p.evaluate(t=>D._frame(t),t); await p.screenshot({path:j.dir+'/'+name+'.png',omitBackground:true}); };
  const E=1e-4;
  if(j.kind==='card'){ const m=[]; for(let i=0;i<j.n;i++){ const t=i*F; await p.evaluate(t=>D._frame(t),t);
     m.push(await p.evaluate(()=>{ const c=document.querySelector('.chap'), l=document.querySelector('#leak'); return {card:c.style.visibility==='hidden'?0:+c.style.opacity,dark:+(document.querySelector('#dark').style.opacity||0),leak:+(l.style.opacity||0),x:+(/translateX\((-?[\d.]+)%/.exec(l.style.transform||'')||[0,0])[1]}; }));
     if(m[i].card>0) await p.screenshot({path:`${j.dir}/c${String(i).padStart(4,'0')}.png`,omitBackground:true}); }
   await p.evaluate(()=>{ for(const e of document.querySelectorAll('#scr,#card')) e.style.display='none'; const l=document.querySelector('#leak'); l.style.display='block'; l.style.opacity=1; l.style.transform='none'; l.style.mixBlendMode='normal'; document.querySelector('#root').style.background='#000'; document.querySelector('#root').style.width='5760px'; document.querySelector('#root').style.overflow='visible'; l.style.left='0'; l.style.width='5760px'; });
   await p.setViewportSize({width:5760,height:1080}); await p.screenshot({path:j.dir+'/leak.png'}); await p.setViewportSize({width:1920,height:1080}); fs.writeFileSync(j.dir+'/card.json',JSON.stringify(m)); }
  else { for(const k of [3,2,1]) await shot('in-'+k,(60-k)*F+E); await shot('full',90*F); for(let k=1;k<=(j.kind==='key'?7:4);k++) await shot('out'+k,(120+k)*F); }
  fs.writeFileSync(j.dir+'/ok','1'); }
 await b.close(); })().catch(e=>{ console.error(e); process.exit(1); });
"""
def _page():
    import shutil
    os.makedirs(f"{PAGE}/assets", exist_ok=True)
    def ln(s, d):
        if os.path.lexists(d): os.remove(d)
        os.symlink(os.path.realpath(s), d)
    demo = f"{K}/desk/scenes/demo/assets"
    fonts = next(p for p in (f"{demo}/fonts", f"{K}/desk/assets/fonts", f"{K}/kit/fonts") if os.path.isdir(p)); ln(fonts, f"{PAGE}/assets/fonts")
    for f in ("gsap.min.js", "grain.png"): ln(next(p for p in (f"{demo}/{f}", f"{K}/desk/assets/{f}", f"{K}/vendor/{f}", f"{K}/assets/{f}") if os.path.exists(p)), f"{PAGE}/assets/{f}")
    U = json.load(open(f"{K}/units.json")); shutil.copy(f"{K}/desk/kit/desk.js", f"{PAGE}/desk.js"); css = open(f"{K}/desk/kit/desk.css").read()
    data = json.dumps(dict(SCENE="furn", SHEET="grain.png", T0=0, DUR=60, WT=[], PLACES=[], XY={}, U=U))
    open(f"{PAGE}/index.html", "w").write(f'<!doctype html><meta charset="utf-8"><script src="assets/gsap.min.js"></script><style>:root{{--red:{U["red"]};--blue:{U["blue"]};--edge:{U["edge"]}}}{css}</style><body><div id="root"></div><script>window.DESK_DATA={data}</script><script src="desk.js"></script></body>')
def _sig(): return "".join(hashlib.md5(open(f"{K}/{f}", "rb").read()).hexdigest() for f in ("desk/kit/desk.css", "desk/kit/desk.js", "units.json"))
def make(jobs):
    """jobs: [{kind:'date'|'time', text} | {kind:'key', rows} | {kind:'card', kicker,title,kickerT,t,darkFrom,until,lift,n (frames), all in card seconds}] -> their folders"""
    s = _sig(); todo = []
    for j in jobs:
        j["dir"] = f"{OUT}/{j['kind']}_" + hashlib.md5((s + CJS + json.dumps({k: v for k, v in j.items() if k != 'dir'}, sort_keys=True)).encode()).hexdigest()[:12]
        if not os.path.exists(j["dir"] + "/ok") and j not in todo: todo.append(j)
    if todo:
        _page(); json.dump(todo, open(f"{OUT}/jobs.json", "w")); open(f"{OUT}/shoot.cjs", "w").write(CJS)
        subprocess.run(["node", f"{OUT}/shoot.cjs", f"{OUT}/jobs.json", PAGE], check=True, timeout=1200)
    return [j["dir"] for j in jobs]
if __name__ == "__main__":
    print("\n".join(make([dict(kind="date", text="1780"), dict(kind="date", text="7 OCTOBER 1780"), dict(kind="time", text="3 IN THE AFTERNOON"), dict(kind="key", rows=ROWS)])))
