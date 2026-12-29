/* Runs one scene script of a film WITHOUT a browser and counts what the viewer gets: armies on the move, camera moves, commanders, volleys, how far the desk camera is pulled back. Used by tools/check_first_film.py.
   Every kit call is a stub that only takes notes, so loops and the scene's own helpers count as often as they really run (a text search misses both). Nothing is drawn.
   usage: node first_film_count.cjs desk|battle SCENE.js WORDS.json     WORDS = {dur, t0, xy:{place:[x,y]}, words:[[paragraph, word, scene seconds], ...]}     -> one line of JSON */
const fs=require("fs"), vm=require("vm"); const [kind,file,wf]=process.argv.slice(2), DATA=JSON.parse(fs.readFileSync(wf)), N={}, miss=[];
const note=(k,...v)=>{ (N[k]=N[k]||[]).push(v); };
const norm=s=>String(s).toLowerCase().replace(/[’']/g,"").replace(/[^a-z0-9]+/g," ").trim(), PARA={};
for(const [k,w,t] of DATA.words){ const q=(PARA[k.replace(/^DESK: /,"")]=PARA[k.replace(/^DESK: /,"")]||[]); for(const x of norm(w).split(" ")) if(x) q.push([x,t]); }
const at=(para,phrase,nth)=>{ const p=PARA[String(para).replace(/^DESK: /,"")]||[], q=norm(phrase||"").split(" "); let n=0; if(!phrase&&p.length) return p[0][1];
  for(let i=0;i+q.length<=p.length;i++) if(q.every((x,j)=>p[i+j][0]===x)&&++n===(nth||1)) return p[i][1]; miss.push(para+": "+phrase); return p.length?p[0][1]:0; };
/* a value that takes any call, any property and any arithmetic; its own notes come from `over` */
const any=(over={},num=0)=>new Proxy(function(){},{ get:(t,k)=>{ if(k in over) return over[k]; if(k===Symbol.toPrimitive) return h=>h==="string"?"":num; if(k===Symbol.iterator) return function*(){}; if(k==="length") return 0; if(k==="then") return undefined;
    if(typeof k==="symbol") return undefined; if(["forEach","map","filter","slice","concat","flatMap","sort","reverse"].includes(k)) return (...a)=>[]; return over[k]=any(); }, set:(t,k,v)=>{ over[k]=v; return true; }, apply:()=>any(), construct:()=>any(), has:()=>true });
const num=v=>{ v=+v; return Number.isFinite(v)?v:0; };
class Track{ constructor(v){ this.v0=v; this.s=[]; } to(t,d,v){ this.s.push([num(t),num(d),num(v)]); return this; } set(t,v){ return this.to(t,0,v); } at(t){ let c=num(this.v0); for(const [a,d,v] of this.s) if(t>=a) c=d&&t<a+d?c+(v-c)*(t-a)/d:v; return c; } }
const text=s=>String(s==null?"":s).replace(/<[^>]*>/g," ").replace(/\s+/g," ").trim();
let ctx, ctx0=()=>{};
if(kind==="desk"){
  /* positions as the kit keeps them: a place or a point is map px, everything the kit hands out (px, unit.pos, path.at, camAt) is plate px = map px x 2 */
  const C={x:new Track(2880),y:new Track(1620),s:new Track(.3),tilt:new Track(20),rot:new Track(0)}, XY=DATA.xy||{}, UNITS=[]; let now=0, home={};
  const pt=p=>Array.isArray(p)?[num(p[0])*2,num(p[1])*2]:XY[p]?[XY[p][0]*2,XY[p][1]*2]:p&&typeof p.pos==="function"?p.pos(now):(typeof p==="string"&&miss.push("place "+p),[2000,1600]);
  const setCam=(t,d,v)=>{ v=v||{}; if(v.at){ const c=pt(v.at); C.x.to(t,d,c[0]); C.y.to(t,d,c[1]); } else { if(v.x!=null) C.x.to(t,d,num(v.x)*2); if(v.y!=null) C.y.to(t,d,num(v.y)*2); } for(const k of ["s","tilt","rot"]) if(v[k]!=null) C[k].to(t,d,num(v[k])); }, cam=(t,d,v)=>{ note("cam",num(t),num(d)); setCam(num(t),num(d),v); };
  const camAt=t=>{ const c={}; for(const k in C) c[k]=C[k].at(num(t)); return c; }, screen=(q,t)=>{ const c=camAt(t); return [960+(q[0]-c.x)*c.s,540+(q[1]-c.y)*c.s*Math.cos(c.tilt*Math.PI/180)]; };
  /* a path = points or place names, {bez:[p0,c1,c2,p3]}, or a list of those -> a polyline */
  const path=spec=>{ if(spec&&spec.PL) return spec; const parts=Array.isArray(spec)&&spec[0]&&(spec[0].bez||Array.isArray(spec[0])&&Array.isArray(spec[0][0]))?spec:[spec], PL=[], ends=[], len=()=>PL.reduce((a,p,i)=>i?a+Math.hypot(p[0]-PL[i-1][0],p[1]-PL[i-1][1]):0,0);
    for(const q of parts){ if(q&&Array.isArray(q.bez)){ const b=q.bez.map(pt); for(let i=0;i<=20;i++){ const u=i/20,v=1-u; PL.push([0,1].map(j=>v*v*v*b[0][j]+3*v*v*u*b[1][j]+3*v*u*u*b[2][j]+u*u*u*b[3][j])); } } else if(Array.isArray(q)) for(const x of (typeof q[0]==="number"?[q]:q)) PL.push(pt(x)); ends.push(len()); }
    if(!PL.length) PL.push([2000,1600]); const L=len(); return any({PL,L,ends,d:"M",at:l=>{ let a=Math.max(0,num(l)); for(let i=1;i<PL.length;i++){ const s=Math.hypot(PL[i][0]-PL[i-1][0],PL[i][1]-PL[i-1][1]); if(a<=s&&s) return [0,1].map(j=>PL[i-1][j]+(PL[i][j]-PL[i-1][j])*a/s); a-=s; } return PL[PL.length-1].slice(); }}); };
  const unit=(side,p,o)=>{ o=o||{}; const at0=pt(p), mv=[], u=any({side,plain:o.type==="plain",mv,op:new Track(o.t!=null||o.hidden?0:1),sc:new Track(1),dt:null,xy0:at0,pos:t=>{ let m=null; for(const g of mv) if(g.t<=t+1e-6) m=g; return m?m.p.at(m.p.L*(m.d?Math.min(1,(t-m.t)/m.d):1)):at0; }}); UNITS.push(u); if(o.t!=null) drop(u,o.t); return u; };
  const drop=(u,t)=>{ t=num(t); u.op.v0=0; u.op.to(t-.33,.26,1); u.dt=t-.07; return u; }, hide=(x,t,d)=>{ for(const i of [].concat(x)) if(i&&i.op&&i.op.to) i.op.to(num(t),num(d)||.3,0); };
  const box=k=>(...a)=>{ note(k,num(k==="pin"||k==="tag"?((a[2]||{}).t):a[0])); return any({op:new Track(1),el:any()}); };
  const D0={ P:at,W:at,film:t=>num(t)-num(DATA.t0),DUR:DATA.dur,T0:DATA.t0||0,px:pt,track:v=>new Track(v),toScreen:p=>screen(pt(p),now),camAt,half:()=>[u=>u,u=>u,.5],
    init:o=>{ home=(o||{}).home||{}; for(const v of [home,(o||{}).start||{}]){ if(v.x!=null) C.x.v0=num(v.x)*2; if(v.y!=null) C.y.v0=num(v.y)*2; for(const k of ["s","tilt","rot"]) if(v[k]!=null) C[k].v0=num(v[k]); } },
    cam,home:(t,d,o)=>cam(t,d,{...home,...(o||{})}),to:(p,t,d,s,o)=>{ const c=pt(p); s=num(s)||.5; cam(t,d,{x:(c[0]-num((o||{}).dx)/s)/2,y:(c[1]-num((o||{}).dy)/s)/2,s}); },glide:(p,t,d,s)=>cam(t,d,{at:p,s}),drift:(t,d)=>note("drift",num(t),num(d)),
    unit,drop,hide,path,move:(u,p,t,d)=>{ t=num(t); d=num(d); const c=u.pos(t), q=p&&p.PL?p:path(p&&p.bez?p:[[c[0]/2,c[1]/2],...p]); u.mv.push({t,d,p:q}); return t+d; },
    column:(sides,p,o)=>{ o=o||{}; const P=path(p), S=new Track(0), gap=num(o.gap)||104, us=[].concat(sides).map(s=>unit(s,[0,0],{hidden:true})); us.forEach((u,i)=>{ u.pos=t=>P.at(S.at(t)-i*gap/C.s.at(t)); if(o.t!=null) u.op.to(num(o.t)+.28*i,.2,1); });
      return any({P,units:us,march:(t,d,k)=>{ S.to(num(t),num(d),num(k)*P.L); return num(t)+num(d); },drop:(i,t)=>hide(us[i],t),hide:(t,d)=>hide(us,t,d)}); },
    thread:(p,t,d,o)=>{ const c=(o||{}).colour, P=path(p); if(!c||/^(red|blue|r|b)$/.test(c)) note("route",num(t),num(d)); return any({op:new Track(1),P}); },      // a thread in another colour is a river or a line, not a route
    banner:(p,o)=>{ note("commander",text((o||{}).name),num((o||{}).t)); return any({op:new Track(1)}); }, ...Object.fromEntries(["slip","line","quote","doc","picture","num","tally","chapter","pin","tag","ring"].map(k=>[k,box(k)])) };
  ctx={ D:any(D0), document:any({fonts:{ready:{then(){}}}}) };
  /* after the script has run: play the scene, 4 looks a second. An army is on the move when a unit box in the frame travels more than 15 px a second over the map; a wagon, a grave marker or any restyled box is not an army */
  ctx0=()=>{ N.zoom=[]; N.move=[]; const army=UNITS.filter(u=>!u.plain&&!(u.b&&u.b.className==="")), R=N.route||[]; let was=null;
    for(let t=0;t<DATA.dur;t+=.25){ now=t; const s=C.s.at(t); N.zoom.push([t,+s.toFixed(3)]);
      const P=army.map(u=>{ try{ if(num(u.op.at(t))<.3) return null; const p=u.pos(t), q=screen(p,t); return q[0]>-40&&q[0]<1960&&q[1]>-40&&q[1]<1120?[num(p[0]),num(p[1])]:null; }catch(e){ return null; } });
      const go=was?Math.max(0,...P.map((p,i)=>{ const o=was[i]; const v=p&&o?Math.hypot(p[0]-o[0],p[1]-o[1])*s*4:0; return v<4000?v:0; })):0; if(go>15||R.some(r=>t>=r[0]&&t<r[0]+r[1])) N.move.push([t,Math.round(go)]); was=P; } };
}else{
  let keys=[[0,1400,800,3]]; const camAt=t=>{ const k=keys.filter(q=>num(q[0])<=t).pop()||keys[0]; return [num(k[1]),num(k[2]),num(k[3])||3]; }, U={};
  const unit=(id,side,p)=>{ note("units",text(id),text(side)); U[id]=any({x:num(p&&p[0]),y:num(p&&p[1])}); return U[id]; };
  const mk=()=>any({firstElementChild:any({appendChild:x=>x}),style:any()});
  ctx={ at,END:DATA.dur,DUR:DATA.dur,CAM_AT:t=>camAt(num(t)),camera:k=>{ if(Array.isArray(k)) k.forEach((q,i)=>{ if(i&&[1,2,3].some(j=>Math.abs(num(q[j])-num(k[i-1][j]))>1e-3)) note("cam",num(k[i-1][0]),num(q[0])-num(k[i-1][0])); }); },
    UNIT:unit,BANNER:(key,name,nat,id,t,o)=>{ const u=(o||{}).until; note("commander",text(name),num(t),u==null?DATA.dur:num(u)); return mk(); }, march:(id,p,t,d)=>{ note("army_move",num(t),num(d)); },
    B:any({units:new Proxy(U,{get:(o,k)=>o[k]||any()}),move:(id,t,d)=>{ note("army_move",num(t),num(d)); }}),
    BW:any({musketVolley:(p,t)=>{ note("volley",num(t)); },musketShot:(p,t)=>{ note("shot",num(t)); }}),
    gsap:any({parseEase:()=>u=>u,getProperty:()=>1}), document:any({createElement:mk,fonts:{ready:{then(){}}}}) };
  Object.defineProperty(ctx,"CAM_KEYS",{get:()=>keys,set:v=>{ if(Array.isArray(v)&&v.length) keys=v; },enumerable:true});
}
const G={Math,JSON,Object,Array,Number,String,Boolean,Map,Set,RegExp,Error,parseFloat,parseInt,isNaN,isFinite,Infinity,NaN,undefined,Symbol,console:{log(){},warn(){}}};
const scope=new Proxy(ctx,{ has:(t,k)=>k!=="__s", get:(t,k)=>k===Symbol.unscopables?undefined:k in t?t[k]:k in G?G[k]:(t[k]=any()), set:(t,k,v)=>{ t[k]=v; return true; } });
let err=null; try{ vm.runInNewContext("(function(__s){ with(__s){ (function(){\n"+fs.readFileSync(file,"utf8")+"\n}).call(__s) } })",{},{timeout:8000})(scope); }catch(e){ err=String(e&&e.stack||e).split("\n").slice(0,4).join(" | "); }
ctx0(); console.log(JSON.stringify({err,miss,dur:DATA.dur,notes:N}));
