"""READING OVERLAYS: a small desk-kit scene (desk/scenes-src/ovl_*.js: only D.doc / D.slip) photographed frame by frame in Chromium with a REAL alpha
channel (transparent page, no key colour, no matte), to be laid over a battle scene by assemble_km.py (edit.json "overlays").
usage: python3 desk/build_desk.py ovl_q2 kmwide q-2 q-2 && python3 tools/overlay_km.py ovl_q2      -> build/ovl/ovl_q2/fNNNN.png (scene frames; empty frames are left out)
assemble_km.py runs this by itself when the built scene is newer than its pictures. The scene's sheet, desk, lamp, vignette and grain are off; the grain is laid on in assembly."""
import glob, json, os, subprocess, sys
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CJS = r"""
const root=require('child_process').execSync('npm root -g').toString().trim(); const {chromium}=require(root+'/playwright'); const fs=require('fs');
(async()=>{ const [,,scene,out,n]=process.argv; const base='/root/.cache/hyperframes/chrome/chrome-headless-shell'; const ex=fs.existsSync(base)&&fs.readdirSync(base)[0];
 const b=await chromium.launch({executablePath:ex?`${base}/${ex}/chrome-headless-shell-linux64/chrome-headless-shell`:undefined,args:['--allow-file-access-from-files']}); const p=await b.newPage({viewport:{width:1920,height:1080}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.goto('file://'+scene+'/index.html'); await p.evaluate(()=>document.fonts.ready); await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))); if(errs.length) throw new Error(errs.join('\n'));
 await p.evaluate(()=>{ for(const s of ['#persp','#lamp','#night','#torches','#wx','#vig','#grain','#dark','#leak']) document.querySelector(s).style.setProperty('display','none','important'); for(const e of [document.documentElement,document.body,document.querySelector('#root')]) e.style.background='transparent'; });
 let k=0; for(let f=0;f<+n;f++){ const on=await p.evaluate(t=>{ window.__timelines.main.time(t,false); D._frame(t); return [...document.querySelectorAll('#scr>*,#card>*')].some(e=>e.style.visibility!=='hidden'&&+(e.style.opacity===''?1:e.style.opacity)>0); },f/30);
  if(on){ await p.screenshot({path:`${out}/f${String(f).padStart(4,'0')}.png`,omitBackground:true}); k++; } }
 console.log(k+' pictures of '+n+' frames'); await b.close(); })().catch(e=>{ console.error(e.message); process.exit(1); });
"""
def make(scene):
    d, o = f"{K}/desk/scenes/{scene}", f"{K}/build/ovl/{scene}"
    if not os.path.exists(f"{d}/index.html"): return None
    if not (os.path.exists(o + "/ok") and os.path.getmtime(o + "/ok") > os.path.getmtime(f"{d}/index.html")):
        os.makedirs(o, exist_ok=True); [os.remove(f) for f in glob.glob(o + "/*")]; js = f"{K}/build/ovl/shoot.cjs"; open(js, "w").write(CJS); n = json.load(open(f"{d}/scene.json"))["frames"]
        r = subprocess.run(["nice", "-n", "10", "node", js, d, o, str(n)], capture_output=True, text=True, timeout=3000)
        if r.returncode: raise SystemExit(f"overlay {scene}: {r.stderr[-800:]}")
        print(f"overlay {scene}: {r.stdout.strip()}", flush=True); open(o + "/ok", "w").write("1")
    return o
if __name__ == "__main__": [print(make(s) or f"{s}: not built (desk/build_desk.py)") for s in sys.argv[1:]]
