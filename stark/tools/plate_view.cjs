// The crop of a desk plate that a built desk scene shows at a moment: the "view" of desk/moves.json (rise = d6 at 3.6 s, pullback = the last frame of d9).
// usage (stark/): node tools/plate_view.cjs SCENE SECONDS|end        needs desk/scenes_p/SCENE built with plates
const r=require('child_process').execSync('npm root -g').toString().trim(); const {chromium}=require(r+'/playwright');
(async()=>{ const [,,s,tt]=process.argv, b=await chromium.launch({args:['--allow-file-access-from-files']}), p=await b.newPage({viewport:{width:1920,height:1080}});
  await p.goto('file://'+process.cwd()+'/desk/scenes_p/'+s+'/index.html'); await p.waitForTimeout(3000);
  console.log(JSON.stringify(await p.evaluate(tt=>{ const t=tt==='end'?D.DUR-1/30:+tt; window.__timelines[Object.keys(window.__timelines)[0]].seek(t,false); (window.K||window).draw&&0; const run=PLATE_RUNS.find(q=>t>=q.a&&t<=q.b)||PLATE_RUNS[PLATE_RUNS.length-1], P=D.plate, pl=P.L.find(q=>q.name===run.plate), m=P.mul(P.V,P.inv(pl.H)).map((v,i,a)=>v/a[8]);
    return {t,plate:run.plate,view:[m[0],m[2],m[5]].map(v=>+v.toFixed(6)).join(','),skew:+Math.max(Math.abs(m[1]),Math.abs(m[3]),Math.abs(m[6])*1e3,Math.abs(m[7])*1e3).toFixed(5)}; },tt))); await b.close(); })();
