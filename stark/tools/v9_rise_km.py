"""The rise shot with n1's OWN overlays (pin, the battle name, night, grain, date slip): n1's built page is photographed for its frames 0-107 with the kit's moving
shot (shotA_rise) as its background instead of the plates, and its map view driven by the shot's own camera (moves/rise_uv.json: where the print is on every frame), so everything
glued to the map follows the 3D move and frame 108 of n1 goes on without a step (the view eases onto n1's own over the last 12 frames).
-> kit_shots/out/rise_d6.mp4 (108 frames, bt709; outside git)      usage: python3 tools/v9_rise_km.py [rise|pullback] [--standin
"pullback" = the same for the film's last shot: d9's page runs on past its last frame (end card, pin, ring, night light) over shotB_pullback -> kit_shots/out/pullback.mp4 (210 frames).
  [--standin OUT.mp4 = with the rendered proof frames, nearest one held]"""
import glob, json, os, re, shutil, subprocess, sys
import cv2, numpy as np
K = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); W = os.environ.get("KIT_WORK", "/home/user/kits/first-light/work_stark"); PB = "pullback" in sys.argv; N, SC, CL, UV = (210, "d9", "shotB_pullback", "pullback") if PB else (108, "d6", "shotA_rise", "rise"); T = f"{K}/build/v9/rise_page"; ST = "--standin" in sys.argv
out = sys.argv[sys.argv.index("--standin") + 1] if ST else f"{K}/kit_shots/out/{'pullback' if PB else 'rise_d6'}.mp4"; clip = f"{W}/out/{CL}.mp4"
if not ST and not os.path.exists(clip): sys.exit(f"WAITING for {clip}")
shutil.rmtree(T, ignore_errors=True); shutil.copytree(f"{K}/desk/scenes_p/{SC}", T, symlinks=True); os.makedirs(T + "/bg")
if ST:
    d = sorted(glob.glob(f"{W}/moves/{UV}_*/"), key=os.path.getmtime)[-1]; fs = {int(re.search(r"g_(\d+)", f)[1]): f for f in glob.glob(d + "g_*.png")}; ks = np.array(sorted(fs)); print("stand-in: rendered frames", list(ks))
    for n in range(N): cv2.imwrite(f"{T}/bg/{n:03d}.jpg", cv2.imread(fs[int(ks[np.argmin(abs(ks - n))])]), [cv2.IMWRITE_JPEG_QUALITY, 97])
else:
    c = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v", "-show_entries", "stream=color_space", "-of", "csv=p=0", clip], capture_output=True, text=True).stdout.strip().strip(","); m = "bt709" if c == "bt709" else "bt601"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", clip, "-vf", f"scale=1920:1080:in_color_matrix={m}:out_range=pc:flags=accurate_rnd+full_chroma_int+full_chroma_inp,format=rgb24", "-frames:v", str(N), "-start_number", "0", f"{T}/bg/%03d.png"], check=True)
ext = "jpg" if ST else "png"; assert len(glob.glob(f"{T}/bg/*.{ext}")) == N, "the clip is too short"
uv = json.load(open(f"{W}/moves/{UV}_uv.json")); V = []
for n in range(N):
    q = np.array(uv[str(n)], float); s = np.c_[q[:, 0] * 5760, (1 - q[:, 1]) * 3240]; d = q[:, 2:]; k = (np.abs(d[:, 0] - 960) < 1300) & (np.abs(d[:, 1] - 540) < 800); k = k if k.sum() > 12 else np.argsort(np.hypot(d[:, 0] - 960, d[:, 1] - 540))[:24]
    H, _ = cv2.findHomography(s[k], d[k]); V.append((H / H[2, 2]).ravel().tolist())
p = f"{T}/kit/plates.js"; js = open(p).read(); assert js.count("V=V0;") == 1; js = js.replace("V=V0;", "V=window.__RV?window.__RV(t,V0):V0;"); os.remove(p); open(p, "w").write(js); json.dump(V, open(T + "/rv.json", "w"))
cjs = r"""
const root=require('child_process').execSync('npm root -g').toString().trim(); const {chromium}=require(root+'/playwright'); const fs=require('fs');
(async()=>{ const [,,dir,ext,n,t0]=process.argv, T0=+t0; const base='/root/.cache/hyperframes/chrome/chrome-headless-shell'; const ex=fs.existsSync(base)&&fs.readdirSync(base)[0];
 const b=await chromium.launch({executablePath:ex?`${base}/${ex}/chrome-headless-shell-linux64/chrome-headless-shell`:undefined,args:['--allow-file-access-from-files']}); const p=await b.newPage({viewport:{width:1920,height:1080}}); const errs=[]; p.on('pageerror',e=>errs.push(e.message));
 await p.addInitScript(([rv,T0])=>{ window.__rvn=0; window.__RV=(t,V0)=>{ const f=window.__rvn, m=rv[Math.min(f,rv.length-1)]; const w=V0[6]*2880+V0[7]*1620+V0[8], k=m[6]*2880+m[7]*1620+m[8]; let u=T0>0?1-Math.max(0,Math.min(1,f/12)):Math.max(0,Math.min(1,(f-(rv.length-13))/12)); u=u*u*(3-2*u); return m.map((v,i)=>v/k*(1-u)+V0[i]/w*u); }; }, [JSON.parse(fs.readFileSync(dir+'/rv.json')),T0]);
 await p.goto('file://'+dir+'/index.html'); await p.evaluate(()=>document.fonts.ready); await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))); if(errs.length) throw new Error(errs.join('\n'));
 await p.evaluate(()=>{ const i=document.createElement('img'); i.id='rvbg'; i.style.cssText='position:absolute;left:0;top:0;width:1920px;height:1080px;z-index:99'; document.querySelector('#plates').appendChild(i); });
 if(T0>0) await p.evaluate(T0=>{ D.place('bennington').nm.to(T0/30+.25,.9,0,'power2.inOut'); },T0); /* pins crowd the name as the desk shrinks */
 for(let f=0;f<+n;f++){ await p.evaluate(async([f,ext,T0])=>{ window.__rvn=f; const i=document.querySelector('#rvbg'); i.src='bg/'+String(f).padStart(3,'0')+'.'+ext; await i.decode(); const t=(T0+f)/30+1e-4; window.__timelines.main.time(t,false); D._frame(t); },[f,ext,T0]); await p.screenshot({path:`${dir}/bg/o${String(f).padStart(3,'0')}.png`}); }
 console.log(n+' frames'); await b.close(); })().catch(e=>{ console.error(e.message); process.exit(1); });
"""
open(T + "/shoot.cjs", "w").write(cjs); r = subprocess.run(["nice", "-n", "10", "node", T + "/shoot.cjs", T, ext, str(N), str(json.load(open(f"{K}/desk/scenes_p/{SC}/scene.json"))["frames"] if PB else 0)], capture_output=True, text=True)
if r.returncode: sys.exit("rise page: " + r.stderr[-800:])
os.makedirs(os.path.dirname(out), exist_ok=True); subprocess.run(["ffmpeg", "-v", "error", "-y", "-framerate", "30", "-i", f"{T}/bg/o%03d.png", "-vf", "scale=out_color_matrix=bt709:out_range=tv:flags=accurate_rnd+full_chroma_int+full_chroma_inp", "-c:v", "libx264", "-preset", "medium", "-crf", "12", "-threads", "2", "-pix_fmt", "yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", out], check=True)
shutil.rmtree(T); print("wrote", out)
