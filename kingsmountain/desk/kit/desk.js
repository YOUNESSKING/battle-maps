/* DESK KIT (Battle 30). One global: D. API + examples: ../README.md.
   Everything on screen is a pure function of the timeline time: values live in Tracks (keyed segments evaluated by D._frame(t)), GSAP only
   supplies the clock and the eases, so any seek order gives the same frame. Coordinates in the public API are MAP px (kit/PLACES.md) or a
   place name; D.px() is the ONE map -> plate conversion (plate = 2 x map). Offsets dx, dy and all paper positions are 1920-frame px. */
(function(){
const F=1/30, IN=4*F, OUT=0.25, BLOCK=2*F;
const D=window.D={F}; const DATA=window.DESK_DATA;                     // written by build_desk.py: {T0, DUR, WT, PLACES, XY, U}
const U=DATA.U, UK=1.15*U.scale;
window.LAND=[]; window.SHOTS=[]; window.PAPER=[]; window.DESK_WARN=[]; window.LAND_EL={}; let PM=null;   /* PM = plate mode (kit/plates.js), null = the drawn desk */
const warn=(m)=>{ window.DESK_WARN.push(m); };
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v)), lerp=(a,b,u)=>a+(b-a)*u;
const ez=(n)=>typeof n==="function"?n:gsap.parseEase(n||"none");
const EZ={out3:ez("power3.out"),in4:ez("power4.in"),in3:ez("power3.in"),in2:ez("power2.in"),in1:ez("power1.in")};
const seg=(t,a,d)=>d<=0?(t>=a?1:0):clamp((t-a)/d,0,1);
const hash=(i,k)=>{ const s=Math.sin(i*127.1+k*311.7+17.3)*43758.5453; return s-Math.floor(s); };   // seeded noise, no Math.random

/* ---------- a value over time: v0 + segments {t, d, v, ease}; a later segment takes over from wherever the value is at its start ---------- */
class Track{ constructor(v){ this.v0=v; this.s=[]; }
  to(t,d,v,ease){ const g={t,d,v,e:ez(ease||"none")}; let i=this.s.length; while(i>0&&this.s[i-1].t>t) i--; this.s.splice(i,0,g); let c=this.v0; this.s.forEach((q,k)=>{ q.f=k?this._v(this.s[k-1],q.t):c; }); return this; }
  set(t,v){ return this.to(t,0,v); }
  _v(q,t){ return q.d<=0?q.v:lerp(q.f,q.v,q.e(clamp((t-q.t)/q.d,0,1))); }
  at(t){ let q=null; for(const g of this.s){ if(g.t<=t+1e-6) q=g; else break; } return q?this._v(q,t):this.v0; } }
D.track=(v)=>new Track(v);

/* ---------- time ---------- */
const toks=(s)=>s.toLowerCase().replace(/[\u2018\u2019]/g,"'").split(/[^a-z0-9']+/).map(x=>x.replace(/^'+|'+$/g,"")).filter(Boolean);
const PARA={}; for(const [k,w,s] of DATA.WT){ const p=PARA[k]=PARA[k]||[]; for(const x of toks(w)) p.push([x,s]); }
D.P=(para,phrase,nth)=>{ const p=PARA[para]; if(!p) throw new Error("no paragraph "+para+" in the word times"); const q=toks(phrase); let n=0;
  for(let i=0;i+q.length<=p.length;i++){ let ok=q.length>0; for(let j=0;j<q.length;j++) if(p[i+j][0]!==q[j]){ ok=false; break; } if(ok&&++n===(nth||1)) return p[i][1]; }
  throw new Error(`no phrase "${phrase}" (nth ${nth||1}) in ${para}`); };
D.W=(para,word,nth)=>D.P(para,word,nth);
D.DUR=DATA.DUR; D.T0=DATA.T0; D.film=(t)=>t-DATA.T0;                   // D.film(filmSeconds) -> scene seconds
const slug=(s)=>String(s).replace(/<[^>]*>/g," ").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,42);
D.land=(id,t,what,o)=>{ o=o||{}; let i=id,n=2; while(window.LAND_EL[i]!==undefined) i=id+"-"+n++; window.LAND_EL[i]=o.el||null;
  window.LAND.push({id:i,t:+t.toFixed(3),frame:Math.round(t*30),what:what||"",lead:o.lead||0,text:!!o.el}); return t; };

/* ---------- the clock ---------- */
const tl=D.tl=gsap.timeline({paused:true}); const UPD=[], LATE=[];
D.always=(fn)=>{ UPD.push(fn); };                                      // fn(t) runs on every frame: must be a pure function of t
const sty=(el,k,v)=>{ const c=el.__c||(el.__c={}); if(c[k]!==v){ c[k]=v; el.style[k]=v; } };
const mk=(tag,cls,parent,html)=>{ const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; if(parent) parent.appendChild(e); return e; };
const $=(s)=>document.querySelector(s); let ov,world,tilt,scr,card,svg,ring0;
const NS="http://www.w3.org/2000/svg";

/* ---------- the stage ---------- */
const cam={x:0,y:0,s:1,tilt:0,rot:0}, CT={}; let HOME, breathe=1; const FX=[], THR=[], LB={}, XY=Object.assign({},DATA.XY);
D.px=(p)=>{ if(typeof p==="string"){ if(!XY[p]) throw new Error("no place "+p+" on this map (desk/places_*.json, kit/PLACES.md)"); return [XY[p][0]*2,XY[p][1]*2]; } return [p[0]*2,p[1]*2]; };
const posOf=(p)=>p&&p.pos?p.pos:((q)=>()=>q)(D.px(p));                 // a unit (its tag, ring, torch or banner follows it), a place name or map px
D.init=(o)=>{ const root=$("#root"); o=o||{};
  const pages=o.pages||[["p340.jpg",-760,-520,7],["p511.jpg",-700,2060,-10],["p510.jpg",-520,2260,5]];
  root.innerHTML=`<div id="persp"><div id="tilt"><div id="world"><div id="desk"></div>`+pages.map(p=>`<img class="dpage kpage" src="assets/${p[0]}" alt="" style="left:${p[1]}px;top:${p[2]}px;transform:rotate(${p[3]}deg)">`).join("")+
  `<div id="candle"><div class="glow"></div><div class="dish"></div><div class="wax"></div><div class="fl"></div></div>
  <svg id="divd" viewBox="0 0 700 300" width="840" height="360"><g fill="none" stroke-linecap="round">
  <path d="M40 150 L640 40" stroke="#1a1208" stroke-width="20" opacity=".45" transform="translate(10,16)"/><path d="M40 150 L640 262" stroke="#1a1208" stroke-width="20" opacity=".45" transform="translate(10,16)"/>
  <path d="M40 150 L560 55" stroke="#b08a3a" stroke-width="18"/><path d="M40 150 L560 248" stroke="#9c7a30" stroke-width="18"/>
  <path d="M60 146 L540 59" stroke="#e2c57a" stroke-width="4"/><path d="M60 153 L540 244" stroke="#d2b367" stroke-width="4"/>
  <path d="M560 55 L672 34" stroke="#c9ccd0" stroke-width="7"/><path d="M560 248 L672 268" stroke="#b9bcc0" stroke-width="7"/></g>
  <circle cx="40" cy="150" r="30" fill="#8a6a26"/><circle cx="40" cy="150" r="20" fill="#d8b660"/><circle cx="34" cy="144" r="7" fill="#f3e2a8"/></svg>
  <img id="sheet" src="assets/${o.sheet||DATA.SHEET}" alt=""><div id="ov"></div>
  <div class="crn" style="left:0;top:0"></div><div class="crn" style="left:5760px;top:0"></div><div class="crn" style="left:5760px;top:3240px"></div><div class="crn" style="left:0;top:3240px"></div></div></div></div>
  <div id="lamp"></div><div id="night"></div><div id="torches"></div><canvas id="wx" width="1920" height="1080"></canvas><div id="vig"></div>
  <div id="scr"></div><div id="dark"></div><div id="card"></div><div id="leak"></div><div id="grain"></div>`;
  ov=$("#ov"); world=$("#world"); tilt=$("#tilt"); scr=$("#scr"); card=$("#card");
  svg=document.createElementNS(NS,"svg"); svg.setAttribute("class","th"); svg.setAttribute("width","5760"); svg.setAttribute("height","3240"); ov.appendChild(svg);
  HOME=Object.assign({x:1440,y:850,s:0.285,tilt:25,rot:-2},o.home||{}); const st=Object.assign({},HOME,o.start||{}); breathe=o.breathe===false?0:1;
  const [sx,sy]=D.px(st.at||[st.x,st.y]); Object.assign(CT,{x:new Track(sx),y:new Track(sy),s:new Track(st.s),tilt:new Track(st.tilt),rot:new Track(st.rot)});
  D.lampT=new Track(1); D.nightT=new Track(0); D.darkT=new Track(0);
  for(const p of (o.places||DATA.PLACES)) placeSprite(p);
  UPD.push(t=>{ const n=D.nightT.at(t); sty($("#lamp"),"opacity",D.lampT.at(t).toFixed(3)); sty($("#night"),"opacity",n.toFixed(3)); sty($("#dark"),"opacity",D.darkT.at(t).toFixed(3));
    const f=Math.round(t*30); sty($("#grain"),"transform",`translate(${(f*73)%256}px,${(f*151)%256}px)`); });
};

/* ---------- camera: keyed moves; a new move takes over from wherever the camera is ---------- */
D.cam=(t,d,v,ease)=>{ const q=Object.assign({},v); if(q.at){ const c=D.px(q.at); q.X=c[0]; q.Y=c[1]; } else { if(q.x!=null) q.X=q.x*2; if(q.y!=null) q.Y=q.y*2; } ease=ease||"power2.inOut";
  if(q.X!=null) CT.x.to(t,d,q.X,ease); if(q.Y!=null) CT.y.to(t,d,q.Y,ease); for(const k of ["s","tilt","rot"]) if(q[k]!=null) CT[k].to(t,d,q[k],ease); window.SHOTS.push(+t.toFixed(3)); return t+d; };
/* one zoom about a place: the scale runs evenly (as a factor), the place slides from where it is on the frame to dx, dy (px from the centre). o.from = {s,dx,dy} (default: the camera as it is), o.ease = name or function */
D.glide=(p,t,d,s,o)=>{ const c=D.px(p), e=ez(o.ease||"sine.inOut"), F=o.from||{s:CT.s.at(t),dx:(c[0]-CT.x.at(t))*CT.s.at(t),dy:(c[1]-CT.y.at(t))*CT.s.at(t)}, S=u=>F.s*Math.pow(s/F.s,e(u)), X=[u=>c[0]-lerp(F.dx,o.dx,e(u))/S(u),u=>c[1]-lerp(F.dy,o.dy,e(u))/S(u)];
  if(o.from){ CT.x.set(t-1e-3,X[0](0)); CT.y.set(t-1e-3,X[1](0)); CT.s.set(t-1e-3,F.s); }
  const n=(f)=>{ const a=f(0), b=f(1); return Math.abs(b-a)<1e-9?(u=>u):(u=>(f(u)-a)/(b-a)); }; CT.x.to(t,d,X[0](1),n(X[0])); CT.y.to(t,d,X[1](1),n(X[1])); CT.s.to(t,d,s,n(S)); for(const k of ["tilt","rot"]) if(o[k]!=null) CT[k].to(t,d,o[k],e); window.SHOTS.push(+t.toFixed(3)); return t+d; };
/* the two halves of ONE eased move cut at fraction a of its time (the first scene plays D.half(a)[0], the next one D.half(a)[1]); [2] = how far the move is at the cut */
D.half=(a,name)=>{ const E=ez(name||"sine.inOut"), m=E(a); return [u=>E(u*a)/m,u=>(E(a+u*(1-a))-m)/(1-m),m]; };
D.home=(t,d,o)=>D.cam(t,d,Object.assign({},HOME,o||{}),(o||{}).ease);
D.to=(p,t,d,s,o)=>{ o=o||{}; const c=D.px(p), tl_=o.tilt!=null?o.tilt:clamp(26-(s-0.28)*26,6,26), r=o.rot!=null?o.rot:clamp(-2+(s-0.28)*2.6,-2,0);   // o.dx, o.dy: where the place sits on the frame, px from the centre
  return D.cam(t,d,{x:(c[0]-(o.dx||0)/s)/2,y:(c[1]-(o.dy||0)/s)/2,s,tilt:tl_,rot:r},o.ease); };
D.drift=(t,d,o)=>{ o=o||{}; const v={}; const f=(k,dv)=>{ if(dv) v[k]=CT[k].at(t)+dv; }; v.s=CT.s.at(t)*(1+(o.push==null?0.05:o.push)); f("rot",o.rot); const s=CT.s.at(t);
  if(o.dx) v.x=(CT.x.at(t)+o.dx/s)/2; if(o.dy) v.y=(CT.y.at(t)+o.dy/s)/2; return D.cam(t,d,v,o.ease||"none"); };
function camAt(t){ for(const k in CT) cam[k]=CT[k].at(t);
  if(breathe){ cam.x+=Math.sin(t*0.42)*5/cam.s; cam.y+=Math.sin(t*0.31+1.1)*4/cam.s; cam.s*=1+0.004*Math.sin(t*0.27+0.4); } }       // never a frozen frame
const VIEWS=[]; D.view=(t,name,until)=>{ VIEWS.push({t,name,until:until==null?1e9:until}); };      // plate mode only: from t on use this desk view (whole|half|low|top|corner, or a plate name), null = automatic again; the drawn desk ignores it
D.camAt=(t)=>{ const c={}; for(const k in CT) c[k]=CT[k].at(t); return c; };

/* ---------- map-space anchors that keep their screen size ---------- */
function fx(p,k){ const f={el:mk("div","fx",ov),pos:posOf(p),k:k||1}; FX.push(f); return f; }
const plScale=(s)=>clamp(Math.pow(0.30/s,0.7),0.42,1.15);
const vis=(t0,t1,t,i,o)=>EZ.out3(t0==null?1:seg(t,t0-(i==null?IN:i),i==null?IN:i))*(t1==null?1:1-EZ.in1(seg(t,t1,o==null?OUT:o)));
const glow=(t,b,s)=>{ const n=D.nightT.at(t)/0.8; return n<0.01?"none":`brightness(${(1+(b-1)*n).toFixed(3)}) saturate(${(1+((s||1)-1)*n).toFixed(3)})`; };

/* places: painted symbols + carved names, large on the wide view, easing down as the camera comes close */
function placeSprite(p){ const f=fx([p.x/2,p.y/2]); f.pl=true; XY[p.key]=[p.x/2,p.y/2]; const im=mk("img","",f.el); im.src="assets/"+p.sym; const h=p.w*(p.ar||1);
  im.style.cssText=`position:absolute;width:${p.w}px;left:${-p.w/2}px;top:${-h/2}px;filter:drop-shadow(0 6px 8px rgba(0,0,0,.45))`; const pl={f,im,op:new Track(1),nm:new Track(p.hidden?0:1)}; LB[p.key]=pl;
  if(p.label){ const g=p.lab?fx([(p.x+p.lab[0])/2,(p.y+p.lab[1])/2]):f; g.pl=true; g.up=1; const lb=mk("img","",g.el);   /* 2j: p.lab = the name hangs at the edge of its painted town (plate px) */ lb.src="assets/"+p.label; pl.lb=lb; const side=p.side||"below";
    const x=side==="right"?p.w/2+6:side==="left"?-p.w/2-p.lw-6:-p.ax+(p.ldx||0), y=side==="above"?-h/2-p.lh+10:side==="below"?h/2-6:-p.ay; lb.style.cssText=`position:absolute;left:${x}px;top:${y+(p.ldy||0)}px`; }
  UPD.push(t=>{ sty(im,"opacity",pl.op.at(t).toFixed(3)); }); }
D.place=(key,o)=>{ const p=LB[key]; if(!p) throw new Error("no place symbol "+key+" on this sheet"); o=o||{};                       // {t}: symbol + name arrive on the word; {name:t}: only the name; {hide:t}
  if(o.t!=null){ p.op.v0=0; p.nm.v0=0; p.op.to(o.t-IN,IN,1); p.nm.to(o.t-IN,IN,1); D.land(o.id||"place-"+key,o.t,"place "+key,{el:p.lb||p.im}); }
  if(o.name!=null){ p.nm.v0=0; p.nm.to(o.name-IN,IN,1); D.land(o.id||"name-"+key,o.name,"carved name "+key,{el:p.lb}); }
  if(o.hide!=null){ p.op.to(o.hide,OUT,0); p.nm.to(o.hide,OUT,0); } return p; };
/* A map name is fully readable or not there: every frame each printed name is tested against all that can sit on it and the frame's edge. */
function clearNames(t){ const obs=[]; for(const e of document.querySelectorAll("#scr>*,#card>*,#ov .carve,#ov .blk,#ov .dbanner .bn")){ const q=e.closest(".dbanner")||e, o=+(q.style.opacity===""?1:q.style.opacity); if(o<0.05||e.classList.contains("chap")) continue; const r=e.getBoundingClientRect(); if(r.width<2||r.right<0||r.left>1920||r.bottom<0||r.top>1080) continue; obs.push([r,Math.min(1,o*1.6)]); }
  for(const k in LB){ const p=LB[k]; if(!p.lb) continue; const base=p.nm.at(t)*p.op.at(t); if(base<=0){ sty(p.lb,"opacity","0"); continue; }
    const r=p.lb.getBoundingClientRect(), e=Math.min(r.left,r.top,1920-r.right,1080-r.bottom); let a=e<0?0:1;
    for(const [q,o] of obs){ const gap=Math.max(q.left-r.right,r.left-q.right,q.top-r.bottom,r.top-q.bottom); a=Math.min(a,1-o*(1-clamp((gap-8)/14,0,1))); }
    sty(p.lb,"opacity",(a*base).toFixed(3)); } }

/* paths: [[x,y],...] map px / place names (smooth curve through the points), {bez:[p0,c1,c2,p3]}, or a list of such pieces */
function curve(p){ if(p.bez){ const b=p.bez.map(D.px); return {b:[b]}; } const q=p.map(D.px), out=[]; for(let i=0;i<q.length-1;i++){ const a=q[Math.max(0,i-1)],b=q[i],c=q[i+1],d=q[Math.min(q.length-1,i+2)]; out.push([b,[b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6],[c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6],c]); } return {b:out}; }
D.path=(spec)=>{ if(spec.at&&spec.d) return spec; const parts=(Array.isArray(spec)&&spec[0]&&(spec[0].bez||(Array.isArray(spec[0])&&Array.isArray(spec[0][0]))))?spec:[spec]; const A=[]; let L=0,prev=null,d=""; const ends=[];
  for(const pt of parts){ const B=curve(pt).b; B.forEach((b,i)=>{ if(i===0||!d) d+=`M${b[0]} `; d+=`C${b[1]} ${b[2]} ${b[3]} `; for(let k=0;k<=120;k++){ const u=k/120,a=1-u,q=[0,1].map(j=>a*a*a*b[0][j]+3*a*a*u*b[1][j]+3*a*u*u*b[2][j]+u*u*u*b[3][j]); if(prev) L+=Math.hypot(q[0]-prev[0],q[1]-prev[1]); A.push([L,q]); prev=q; } }); ends.push(L); }
  return {d,L,ends,at(s){ s=clamp(s,0,L); let lo=0,hi=A.length-1; while(hi-lo>1){ const m=(lo+hi)>>1; if(A[m][0]<s) lo=m; else hi=m; } const [a0,p0]=A[lo],[a1,p1]=A[hi],u=a1>a0?clamp((s-a0)/(a1-a0),0,1):0; return [lerp(p0[0],p1[0],u),lerp(p0[1],p1[1],u)]; }}; };

/* unit boxes (units.json: one size, two colours) */
const SIDE={b:"b",blue:"b",patriot:"b",r:"r",red:"r",loyalist:"r"};
D.unit=(side,p,o)=>{ o=o||{}; const sd=SIDE[side]; if(!sd) throw new Error("unit side "+side); const u=fx([0,0],UK*(o.k||1)), xy=D.px(p); u.side=sd; u.b=mk("div","blk "+sd+" "+({cavalry:"cav",plain:"plain"}[o.type]||"inf"),u.el); u.mv=[]; u.op=new Track(o.t!=null||o.hidden?0:1); u.sc=new Track(1); u.dt=null;
  u.pos=(t)=>{ let m=null; for(const g of u.mv) if(g.t<=t+1e-6) m=g; if(!m) return xy; return m.p.at(m.p.L*m.e(seg(t,m.t,m.d))); }; u.xy0=xy;
  UPD.push(t=>{ let s=u.sc.at(t),y=0,a=u.op.at(t); if(u.dt!=null&&t<u.dt){ const e=EZ.in3(seg(t,u.dt-0.26,0.26)); s*=lerp(1.9,1,e); y=lerp(-26,0,e); } sty(u.b,"opacity",a.toFixed(3)); sty(u.b,"transform",`translateY(${y.toFixed(2)}px) scale(${s.toFixed(4)})`); sty(u.b,"filter",o.noglow?"none":glow(t,2.1,1.5)); });
  if(o.t!=null) D.drop(u,o.t,o); return u; };
D.drop=(u,t,o)=>{ const h=t-BLOCK; u.op.v0=0; u.op.to(h-0.26,0.26,1,"power3.in"); u.dt=h; if(o&&o.id) D.land(o.id,h,o.what||"unit box set down"); return u; };   // t = the word; the hit ends 2 frames before it
D.move=(u,pts,t,d,ease)=>{ const last=u.mv[u.mv.length-1]; if(last&&t<last.t) throw new Error("D.move: give a unit its moves in time order"); const c=u.pos(t); const path=pts.at&&pts.d?pts:D.path(pts.bez?pts:[[c[0]/2,c[1]/2]].concat(pts)); u.mv.push({t,d,p:path,e:ez(ease||"power1.inOut")}); return t+d; };
D.hide=(x,t,d)=>{ for(const i of [].concat(x)){ if(i.op) i.op.to(t,d||0.3,0,"power1.in"); else if(i.hide) i.hide(t,d); } };
/* a column on a path, by distance: the boxes keep their screen size, so their spacing is a screen distance (gap px) */
D.column=(sides,path,o)=>{ o=o||{}; const P=D.path(path), S=new Track(0), gap=o.gap||104; const c={P,units:sides.map((s)=>{ const u=D.unit(s,[0,0],{hidden:true,k:o.k}); return u; })};
  c.units.forEach((u,i)=>{ u.pos=(t)=>P.at(S.at(t)-i*gap/cam.s); if(o.t!=null) u.op.to(o.t+(o.stagger==null?0.28:o.stagger)*i,0.2,1); });
  c.march=(t,d,to,ease)=>{ S.to(t,d,to*P.L,ease||"power1.inOut"); return t+d; };                    // to = fraction 0..1 of the whole path (c.P.ends[i]/c.P.L = end of piece i)
  c.drop=(i,t)=>{ c.units[i].op.to(t,0.3,0,"power1.in"); c.units[i].sc.to(t,0.3,0.6,"power1.in"); }; c.hide=(t,d)=>D.hide(c.units,t,d); return c; };

/* pins, thread, tags, rings */
D.pin=(p,colour,o)=>{ o=o||{}; const f=fx(p,o.k||1.5), e=mk("div","pin "+(colour==="brass"?"":colour||""),f.el,'<div class="sh"></div><div class="nd"></div><div class="hd"></div>'), [sh,nd,hd]=e.children; f.pin=e; f.up=1; f.op=new Track(o.t!=null?0:1); f.lt=null;
  UPD.push(t=>{ sty(e,"opacity",f.op.at(t).toFixed(3)); if(f.lt==null) return; const u=EZ.in2(seg(t,f.lt-0.8,0.8)), w=t>f.lt&&t<f.lt+0.2?5*Math.sin((t-f.lt)/0.2*Math.PI*2)*(1-(t-f.lt)/0.2):0;
    for(const q of [nd,hd]) sty(q,"transform",`translate(${lerp(90,0,u).toFixed(2)}px,${lerp(-230,0,u).toFixed(2)}px) rotate(${w.toFixed(2)}deg)`); sty(sh,"transform",`translate(${lerp(150,0,u).toFixed(2)}px,${lerp(40,0,u).toFixed(2)}px) scale(${lerp(3,1,u).toFixed(3)})`); sty(sh,"opacity",u.toFixed(3)); });
  if(o.t!=null) D.pinLand(f,o.t,o); if(o.until!=null) D.hide(f,o.until); return f; };
D.pinLand=(f,t,o)=>{ f.lt=t-BLOCK; f.op.v0=0; f.op.set(f.lt-0.8,1); D.land((o&&o.id)||"pin",f.lt,(o&&o.what)||"the pin touches the map"); return f; };     // t = the word
D.thread=(path,t,d,o)=>{ o=o||{}; const P=D.path(path), w=o.w||7, col=({blue:"#3d63cf",red:"#c41f25"})[o.colour||"red"]||o.colour, off=new Track(110), op=new Track(1), els=[];
  for(const [st,sw,dx] of [["rgba(10,8,0,.38)",w+2,3],[col,w,0]]){ const e=document.createElementNS(NS,"path"); for(const [k,v] of [["d",P.d],["fill","none"],["stroke",st],["stroke-width",sw],["stroke-linecap","round"],["pathLength","100"]]) e.setAttribute(k,v); e.style.strokeDasharray="100 120"; if(dx) e.setAttribute("transform",`translate(${dx},${dx+4})`); svg.appendChild(e); els.push(e); }
  THR.push({P,els});
  off.set(t,102).to(t,d,0,o.ease||"power1.inOut"); if(o.until!=null) op.to(o.until,0.5,0); UPD.push(time=>{ const v=off.at(time).toFixed(3); for(const e of els){ sty(e,"strokeDashoffset",v); sty(e,"opacity",op.at(time).toFixed(3)); } }); return {P,op,path:P}; };
D.tag=(p,text,o)=>{ o=o||{}; const f=fx(p,o.k||1), c=mk("div","carve",f.el,text); f.up=1; f.op=new Track(o.t!=null?0:1); if(o.size) c.style.fontSize=o.size+"px"; if(o.size) c.style.letterSpacing=(o.size*0.156).toFixed(1)+"px"; if(o.colour) c.style.color=o.colour==="ox"?"#8b1519":o.colour; f.c=c;
  const tf=`translate(${o.dx==null?50:o.dx}px,${o.dy==null?-130:o.dy}px) rotate(${o.rot==null?-1.2:o.rot}deg)`; c.style.transform=tf; if(o.t!=null){ f.op.to(o.t-IN,IN,1,"power3.out"); D.land(o.id||slug(text),o.t,"tag "+text,{el:c}); window.PAPER.push(+o.t.toFixed(3)); } if(o.until!=null) D.hide(f,o.until);
  UPD.push(t=>{ sty(c,"opacity",f.op.at(t).toFixed(3)); sty(c,"filter",glow(t,1.7)); }); return f; };
const RP="M8,52 C6,18 40,4 62,6 C92,9 98,36 94,58 C90,88 54,97 30,93 C8,89 4,66 12,44";
const ringSvg=(cls,w)=>`<svg class="${cls}" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="${RP}" fill="none" stroke="#a3161a" stroke-width="${w}" stroke-linecap="round" pathLength="100" style="stroke-dasharray:100 120;stroke-dashoffset:110"/></svg>`;
const ringAt=(el,t0,op)=>{ const off=new Track(110); off.set(t0,102).to(t0,0.5,0,"power2.out"); const p=el.querySelector("path"); UPD.push(t=>sty(p,"strokeDashoffset",off.at(t).toFixed(3))); };
D.ring=(p,t,o)=>{ o=o||{}; const f=fx(p,1), w=o.w||190, h=o.h||130; const e=mk("div","",f.el,ringSvg("mring",3)); const s=e.firstChild; s.style.cssText=`left:${-w/2}px;top:${-h/2}px;width:${w}px;height:${h}px`; f.op=new Track(1); ringAt(e,t); D.land(o.id||"ring",t,"the red ring starts (done +0.5 s)"); if(o.until!=null) D.hide(f,o.until); UPD.push(q=>sty(e,"opacity",f.op.at(q).toFixed(3))); return f; };

/* light and weather */
D.night=(t,on,d)=>{ d=d||2.6; D.nightT.to(t,d,on?0.8:0,"sine.inOut"); D.lampT.to(t,d,on?0.25:1,"sine.inOut"); };
D.torch=(p,t0,t1,o)=>{ o=o||{}; const f=fx(p,1), e=mk("div","torch",$("#torches")), op=new Track(0), sc=new Track(o.scale||1); op.to(t0,o.fade||1.2,1); if(t1!=null) op.to(t1,1,0); for(const s of [].concat(o.swell==null?[]:o.swell)) sc.to(s,0.3,1.25*(o.scale||1));
  LATE.push(t=>{ const a=op.at(t); sty(e,"opacity",a.toFixed(3)); if(a<=0) return; const r=f.el.getBoundingClientRect(); sty(e,"left",r.left.toFixed(1)+"px"); sty(e,"top",r.top.toFixed(1)+"px"); sty(e,"transform",`scale(${sc.at(t).toFixed(4)})`); sty(e,"filter",`brightness(${(1+0.07*Math.sin(t*23.1)+0.05*Math.sin(t*41.7+1.3)).toFixed(4)})`); }); return {op,sc}; };
const WX=[]; D.rain=(t0,t1,o)=>{ WX.push(Object.assign({kind:"rain",t0,t1,n:420,a:1},o||{})); }; D.snow=(t0,t1,o)=>{ WX.push(Object.assign({kind:"snow",t0,t1,n:300,a:1},o||{})); };
function weather(t){ if(!WX.length) return; const c=$("#wx"), g=c.getContext("2d"), f=Math.round(t*30); g.setTransform(1,0,0,1,0,0); g.clearRect(0,0,1920,1080);
  for(const w of WX){ const a=w.a*Math.min(seg(t,w.t0,1.2),w.t1==null?1:1-seg(t,w.t1-1.2,1.2)); if(a<=0) continue; g.save();
    if(cam.s<1){ g.beginPath(); document.querySelectorAll(".crn").forEach((e,i)=>{ const r=e.getBoundingClientRect(); i?g.lineTo(r.left,r.top):g.moveTo(r.left,r.top); }); g.closePath(); g.clip(); }                 // it rains on the map, not on the desk
    if(w.kind==="rain"){ g.fillStyle=`rgba(16,24,34,${0.26*a})`; g.fillRect(0,0,1920,1080); g.lineCap="round";
      for(let i=0;i<w.n;i++){ const v=1500+900*hash(i,1), L=22+26*hash(i,2), y=(hash(i,3)*1300+v*f/30)%1300-120, x=((hash(i,4)*2200-0.2*v*f/30)%2200+2200)%2200-140; g.strokeStyle=`rgba(214,226,238,${(0.20+0.26*hash(i,5))*a})`; g.lineWidth=1.3+1.1*hash(i,6); g.beginPath(); g.moveTo(x,y); g.lineTo(x-0.2*L,y+L); g.stroke(); }
      for(let i=0;i<90;i++){ const per=16, k=Math.floor((f+Math.floor(hash(i,7)*per))/per), u=((f+Math.floor(hash(i,7)*per))%per)/per, x=hash(i+k*91,8)*1920, y=hash(i+k*91,9)*1080; g.strokeStyle=`rgba(214,226,238,${0.34*(1-u)*a})`; g.lineWidth=1.4; g.beginPath(); g.ellipse(x,y,2+9*u,1+4.5*u,0,0,7); g.stroke(); } }
    else { g.fillStyle=`rgba(226,232,240,${0.10*a})`; g.fillRect(0,0,1920,1080);
      for(let i=0;i<w.n;i++){ const v=70+90*hash(i,1), r=1.6+2.8*hash(i,2), y=(hash(i,3)*1160+v*f/30)%1160-40, x=((hash(i,4)*2000+26*Math.sin(f/30*0.8+i)-18*f/30)%2000+2000)%2000-40; g.fillStyle=`rgba(248,250,252,${(0.45+0.4*hash(i,5))*a})`; g.beginPath(); g.arc(x,y,r,0,7); g.fill(); } }
    g.restore(); } }

/* ---------- paper: an entrance is a fade of 4 frames that ENDS on the cue ---------- */
const css=(el,o)=>{ for(const k of ["left","right","top","bottom","width"]) if(o[k]!=null){ el.style[k]=typeof o[k]==="number"?o[k]+"px":o[k]; if(k==="left") el.style.right="auto"; if(k==="right") el.style.left="auto"; if(k==="top") el.style.bottom="auto"; if(k==="bottom") el.style.top="auto"; } };
function paper(el,t0,t1,o){ o=o||{}; (o.layer||scr).appendChild(el); css(el,o); const base=o.base||"", rot=o.rot?` rotate(${o.rot}deg)`:"", it={el,t0,t1,off:new Track(1)}; it.hide=(t,d)=>{ it.t1=t; if(d) it.od=d; };
  UPD.push(t=>{ const a=vis(it.t0,it.t1,t,o.in,it.od); sty(el,"opacity",a.toFixed(3)); sty(el,"visibility",a>0?"visible":"hidden"); if(a<=0) return; let m="",fl="none"; const n=o.in==null?IN:o.in;
    if(it.t0!=null&&t<it.t0){ const u=seg(t,it.t0-n,n); if(o.mode==="slam"){ const e=EZ.in4(u); m=` scale(${lerp(1.28,1,e).toFixed(4)})`; fl=`blur(${lerp(10,0,e).toFixed(2)}px)`; } else { const e=EZ.out3(u); m=` translate(${lerp(o.fromX||0,0,e).toFixed(2)}px,${lerp(o.fromY==null?26:o.fromY,0,e).toFixed(2)}px) scale(${lerp(1.04,1,e).toFixed(4)})`; } }
    if(o.grow&&it.t0!=null&&t>it.t0) m+=` scale(${(1+o.grow*(t-it.t0)).toFixed(5)})`; sty(el,"transform",base+m+rot||"none"); sty(el,"filter",fl); if(o.each) o.each(t); });
  if(t0!=null){ window.PAPER.push(+t0.toFixed(3)); if(o.land!==false) D.land(o.id||slug(o.name||el.textContent),t0,o.what||"",{el:o.landEl||el,lead:o.lead}); } return it; }
let dates=[], times=[];
function flip(list,cls,t,text){ const prev=list[list.length-1]; if(prev&&prev.t1==null) prev.t1=t-IN-0.13; if(text==null) { if(prev) prev.t1=t; return; } const el=mk("div","slip "+cls,scr,text), it={t0:t,t1:null}; list.push(it);
  const quick=t<=0; UPD.push(q=>{ const i=quick?1:seg(q,t-IN,IN), o=it.t1==null?0:seg(q,it.t1,0.13), a=q<t-IN&&!quick?0:i*(1-o); sty(el,"opacity",a.toFixed(3)); sty(el,"transform",o>0?`perspective(900px) rotateX(${(88*o).toFixed(1)}deg)`:i<1?`perspective(900px) rotateX(${(-88*(1-EZ.out3(i))).toFixed(1)}deg)`:"none"); });
  if(!quick) D.land((cls==="dslip"?"date-":"time-")+slug(text),t,"slip reads "+text,{el}); return it; }
D.date=(t,text)=>flip(dates,"dslip",t,text); D.time=(t,text)=>flip(times,"tslip",t,text);              // text null = the slip leaves at t
D.key=(t0,t1,rows,o)=>{ o=Object.assign({rot:.8},o||{}); return paper(mk("div","slip key",null,rows.map(r=>`<div><b class="ksw ${SIDE[r[0]]}"></b><span>${r[1]}</span></div>`).join("")),t0,t1,Object.assign({name:"side-key",what:"the side key",fromY:18},o)); };
D.slip=(t0,t1,text,o)=>{ o=Object.assign({right:110,bottom:130,rot:-.5},o||{}); if(o.left!=null) delete o.right; if(o.top!=null) delete o.bottom; const e=mk("div","slip lt",null,`<div class="n">${text}</div>`+(o.sub?`<div class="c">${o.sub}</div>`:"")); if(o.size) e.firstChild.style.fontSize=o.size+"px"; if(o.ox) e.firstChild.style.color="#8b1519"; return paper(e,t0,t1,Object.assign({name:text},o)); };
D.line=(t0,t1,text,o)=>{ o=Object.assign({top:816},o||{}); const e=mk("div","scr line"+(o.ox?" ox":""),null,text); if(o.size) e.style.fontSize=o.size+"px"; if(o.spacing) e.style.letterSpacing=o.spacing+"px"; return paper(e,t0,t1,Object.assign({base:"translateX(-50%)",name:text,what:"line "+text,mode:o.slam?"slam":"fade"},o)); };
D.big=(t0,t1,text,o)=>{ o=Object.assign({top:250},o||{}); const e=mk("div","scr raised "+(o.sub?"bigsub":"big"),null,text); if(o.size) e.style.fontSize=o.size+"px"; if(o.spacing!=null) e.style.letterSpacing=o.spacing+"px"; const it=paper(e,t0,t1,Object.assign({mode:"slam",name:text,what:"raised "+text},o)); it.od=o.out||0.4; return it; };
D.num=(t0,t1,o)=>{ o=Object.assign({top:150,rot:1.6},o); if(o.left==null&&o.right==null) o.right=110; const e=mk("div","slip num",null,`<div class="n">${o.n}</div><div class="c">${o.caption||""}</div>`+(o.ring!=null?ringSvg("ring",1.3):"")), n=e.firstChild; if(o.colour) n.style.color=o.colour==="ox"?"#8b1519":o.colour; if(o.size) n.style.fontSize=o.size+"px";
  let lead=0; if(o.to!=null){ lead=o.lead||0.5; const step=o.step||(Math.abs(o.to-(o.from||0))>=200?10:1), E=ez("power2.out"); n.style.minWidth="1em"; UPD.push(t=>{ const u=seg(t,t0-lead+0.05,lead-0.05), s=u>=1?String(o.n):(Math.round(lerp(o.from||0,o.to,E(u))/step)*step).toLocaleString("en-US"); if(n.__s!==s){ n.__s=s; n.textContent=s; } }); }
  const it=paper(e,lead?t0-lead+IN:t0,t1,Object.assign({mode:lead?"fade":"slam",land:false},o,lead?{fromY:0}:{})); D.land(o.id||slug(o.n+" "+(o.caption||"")),t0,"number "+o.n+(lead?" (count-up ends)":""),{el:e,lead}); if(o.ring!=null){ ringAt(e,o.ring); D.land("ring-"+slug(o.n),o.ring,"the red ring starts round "+o.n); } return it; };
/* tally marks: {h, n, h2, t2, n2, groups:[[count,t],...]} */
D.tally=(t0,t1,o)=>{ o=Object.assign({right:120,top:140,rot:1.2},o); if(o.left!=null) delete o.right; const e=mk("div","slip tally",null,`<div class="h">${o.h}</div><div class="rows">${"<s></s>".repeat(o.n)}</div>`+(o.h2?`<div class="h2">${o.h2}</div><div class="nine">${"<s></s>".repeat(o.n2)}</div>`:"")), rows=[...e.querySelectorAll(".rows s")], h2=e.querySelector(".h2"), nine=[...e.querySelectorAll(".nine s")];
  const when=[]; for(const [k,t] of (o.groups||[[o.n2||0,o.t2]])) for(let i=0;i<k;i++) when.push(t+0.03*i);
  const it=paper(e,t0,t1,Object.assign({name:o.h,what:"heading "+o.h,fromY:40},o,{each:t=>{ rows.forEach((r,i)=>sty(r,"transform",`rotate(4deg) scaleY(${EZ.out3(seg(t,t0+0.1+0.045*i,0.12)).toFixed(3)})`)); if(h2) sty(h2,"opacity",seg(t,o.t2-IN,IN).toFixed(3)); nine.forEach((r,i)=>sty(r,"transform",`scaleY(${EZ.in3(seg(t,when[i]-0.16,0.16)).toFixed(3)})`)); }}));
  if(h2) D.land(slug(o.h2),o.t2,"heading "+o.h2,{el:h2}); return it; };
D.quote=(t0,t1,o)=>{ if(!o.by) throw new Error("D.quote needs `by` (the attribution line)"); const len=o.text.replace(/<[^>]*>/g,"").length, size=o.size||(len<48?104:len<90?84:len<150?68:58); const e=mk("div","slip q",null,`<div class="t" style="font-size:${size}px">${o.text}</div><div class="a">${o.by}</div>`); return paper(e,t0,t1,Object.assign({rot:-.6,name:"quote-"+o.text,what:"quote card"},o)); };

/* a real printed page in a paper window with the marker. scale omitted = PHONE size (x-height 34 px of the marked line; xh = x-height on the scan) */
D.doc=(t0,t1,o)=>{ const xh=o.xh||29, ph=o.scale==null, s1=o.scale||34/xh, W=o.w||(ph?1640:1160), pitch=o.pitch||xh*2.55, H=o.h||(ph?Math.round((o.lines||5)*pitch*s1):356), pw=o.pageW||2736, pH=o.pageH||4651; if(!ph&&s1*xh<33.5) warn(`D.doc ${o.img}: x-height ${(s1*xh).toFixed(0)} px on the 1920 frame, under the 34 px phone rule (leave scale out)`);
  if(H/(pitch*s1)>7.6) warn(`D.doc ${o.img}: about ${(H/(pitch*s1)).toFixed(1)} lines visible (rule: 7)`);
  const marks=o.marks||[], m0=marks[0], vx=(m)=>Math.max(0,Math.min(m.rect[0]-50,(o.textR||2380*pw/2736)-W/s1)), crop=o.crop||(m0?[vx(m0),Math.max(0,m0.rect[1]-pitch-6)]:[300,400]); const T={w:new Track(W),h:new Track(H),s:new Track(s1),x:new Track(crop[0]),y:new Track(crop[1])};
  if(o.full){ const fh=o.fullH||800, fs=fh/pH; T.w.v0=pw*fs; T.h.v0=fh; T.s.v0=fs; T.x.v0=0; T.y.v0=0; const a=t0+(o.hold==null?1:o.hold), d=0.6; T.w.to(a,d,W,"power2.inOut"); T.h.to(a,d,H,"power2.inOut"); T.s.to(a,d,s1,"power2.inOut"); T.x.to(a,d,crop[0],"power2.inOut"); T.y.to(a,d,crop[1],"power2.inOut"); if(m0&&m0.t<a+d-0.05) warn(`D.doc ${o.img}: the first mark (${m0.t.toFixed(2)}) starts before the push-in ends (${(a+d).toFixed(2)})`); }
  for(const v of o.scrollTo||[]){ const d=v.dur||0.7; if(v.y!=null) T.y.to(v.t,d,v.y,"power2.inOut"); if(v.x!=null) T.x.to(v.t,d,v.x,"power2.inOut"); if(v.scale) T.s.to(v.t,d,v.scale,"power2.inOut"); }
  if(ph&&!o.crop) marks.forEach((m,i)=>{ if(i){ T.x.to(m.t-0.6,0.5,vx(m),"power2.inOut"); T.y.to(m.t-0.6,0.5,Math.max(0,m.rect[1]-pitch-6),"power2.inOut"); } const over=(m.rect[0]+m.rect[2]+50-vx(m))*s1-W; if(over>0) T.x.to(m.t+(m.dur||.55)*.35,(m.dur||.55)*.65,vx(m)+over/s1,"power1.inOut"); });
  const e=mk("div","slip doc",null,`<div class="win"><div class="pg"><img src="assets/${o.img}" alt="" style="width:${pw}px">${marks.map(m=>`<div class="hl" style="left:${m.rect[0]}px;top:${m.rect[1]}px;width:${m.rect[2]}px;height:${m.rect[3]||62}px"></div>`).join("")}</div>${ph?`<div class="edge"></div>`:""}</div><div class="cap">${o.cap||""}</div>`), win=e.querySelector(".win"), pg=e.querySelector(".pg"), hl=[...e.querySelectorAll(".hl")]; if(!o.cap) throw new Error("D.doc needs `cap` (whose words, which day, where printed)");
  const pos=o.right!=null||o.left!=null||o.top!=null?{right:96,rot:-1.1}:{left:960,bottom:54,base:"translateX(-50%)",rot:-.6}; if(o.left!=null) delete pos.right;
  marks.forEach((m,i)=>D.land(m.id||`mark-${slug(o.img)}-${i+1}`,m.t,"marker starts (done +"+(m.dur||.55)+" s)"));
  return paper(e,t0,t1,Object.assign({land:false,fromX:46,fromY:10},pos,o,{w:null,h:null,each:t=>{ const s=T.s.at(t); sty(win,"width",T.w.at(t).toFixed(1)+"px"); sty(win,"height",T.h.at(t).toFixed(1)+"px"); sty(pg,"transform",`translate(${(-T.x.at(t)*s).toFixed(2)}px,${(-T.y.at(t)*s).toFixed(2)}px) scale(${s.toFixed(5)})`); marks.forEach((m,i)=>sty(hl[i],"transform",`scaleX(${ez("power1.inOut")(seg(t,m.t,m.dur||.55)).toFixed(4)})`)); }})); };
/* a painting / engraving / park photograph as a print on the desk. kenburns {from:[scale,x%,y%], to:[...]} */
D.picture=(t0,t1,o)=>{ if(!o.cap||!o.credit) throw new Error("D.picture needs `cap` (what + date) and `credit` (source line)"); const w=o.w||640,h=o.h||620,k=o.kenburns||{from:[1.02,0,0],to:[1.10,0,-1]},end=t1==null?D.DUR:t1; const e=mk("div","slip print",null,`<div class="win" style="width:${w}px;height:${h}px"><img src="assets/${o.img}" alt="" style="object-position:${o.focus||"50% 50%"}${o.tone===false?"":";filter:sepia(.18) contrast(1.03)"}"></div><div class="n" style="width:${w}px">${o.cap}</div><div class="c" style="width:${w}px">${o.credit}</div>`), im=e.querySelector("img");
  o=Object.assign({top:120,rot:1.4},o); if(o.left==null&&o.right==null) o.right=130; return paper(e,t0,t1,Object.assign({name:"picture-"+o.cap,what:"picture "+o.cap},o,{w:null,h:null,each:t=>{ const u=seg(t,t0,Math.max(.1,end-t0+OUT)); sty(im,"transform",`scale(${lerp(k.from[0],k.to[0],u).toFixed(5)}) translate(${lerp(k.from[1],k.to[1],u).toFixed(3)}%,${lerp(k.from[2],k.to[2],u).toFixed(3)}%)`); }})); };

/* cards on the dark: the chapter card (light leak on the title), a plain dark card */
function darkCard(o,t,leak){ const tk=o.kickerT==null?t:o.kickerT, a=o.darkFrom==null?Math.min(tk,t)-1.4:o.darkFrom, dd=o.darkDur||Math.max(.3,Math.min(2.3,Math.min(tk,t)-a)); D.darkT.to(a,dd,0.86,"sine.inOut"); if(o.until!=null) D.darkT.to(o.until,o.lift||0.8,0,"sine.inOut");
  const e=mk("div","scr chap",null,(o.kicker?`<div class="k">${o.kicker}</div><div class="rule"></div>`:"")+`<div class="t raised"${o.size?` style="font-size:${o.size}px;line-height:1.05"`:""}>${o.title}</div>`+(o.sub?`<div class="s" style="top:${o.subTop||680}px">${o.sub}</div>`:"")), T=e.querySelector(".t"), K=e.querySelector(".k"), R=e.querySelector(".rule"), S=e.querySelector(".s"), ts=o.subT==null?t:o.subT;
  const it=paper(e,Math.min(tk,t)-IN,o.until,{layer:card,land:false,in:.001,each:q=>{ const u=seg(q,t-IN,IN),x=EZ.in4(u); sty(T,"opacity",EZ.out3(u).toFixed(3)); sty(T,"filter",u<1?`blur(${lerp(10,0,x).toFixed(2)}px)`:"none"); sty(T,"transform",`scale(${(q<t?lerp(1.28,1,x):1+0.0165*(q-t)).toFixed(5)})`); if(K){ sty(K,"opacity",seg(q,tk-IN,IN).toFixed(3)); sty(R,"transform",`scaleX(${ez("power2.out")(seg(q,tk,.5)).toFixed(3)})`); } if(S) sty(S,"opacity",seg(q,ts-IN,IN).toFixed(3)); }});
  if(leak) UPD.push(q=>{ const p=q-t+.15; sty($("#leak"),"opacity",(p<0||p>2.1?0:p<1.1?.75*ez("sine.inOut")(p/1.1):.75*(1-EZ.in1((p-1.1)/1))).toFixed(3)); sty($("#leak"),"transform",`translateX(${(p<1.1?lerp(-10,8,seg(p,0,1.1)):lerp(8,24,seg(p,1.1,1))).toFixed(2)}%)`); });
  if(K) D.land(slug(o.kicker),tk,"kicker "+o.kicker,{el:K}); D.land(slug(o.title),t,"title "+o.title,{el:T}); if(S) D.land(slug(o.sub),ts,"sub line",{el:S}); return it; }
D.chapter=(t,o)=>darkCard(o,t,true); D.cardDark=(t0,t1,o)=>darkCard(Object.assign({until:t1,darkFrom:t0-.5,darkDur:.5},o),t0,false);

/* commanders: kit/banner.js draws it (one file, so V7's version can be dropped in), the kit places and times it */
D.banner=(p,o)=>{ if(!window.DeskBanner) throw new Error("kit/banner.js missing"); if(!("portrait" in o)) throw new Error("D.banner: give portrait: 'file' or portrait: null (no authentic likeness = no face)"); const f=fx(p,o.k||1), b=window.DeskBanner.build({side:SIDE[o.side],name:o.name,pennant:o.pennant,src:o.portrait?"assets/"+o.portrait:null,focus:o.focus,U}); f.el.appendChild(b.el); f.up=1; f.op=new Track(o.t!=null?0:1); b.el.classList.add("dbanner");
  if(o.t!=null){ f.op.to(o.t-IN,IN,1,"power3.out"); D.land(o.id||"banner-"+slug(o.name),o.t,"banner "+o.name,{el:b.plaque||b.el}); window.PAPER.push(+o.t.toFixed(3)); } if(o.until!=null) D.hide(f,o.until);
  UPD.push(t=>{ const a=f.op.at(t); sty(b.el,"opacity",a.toFixed(3)); if(a<=0) return; const u=o.t==null?1:EZ.out3(seg(t,o.t-IN,IN)); sty(b.el,"transform",`translate(${o.dx||0}px,${o.dy||0}px) scale(${lerp(.86,1,u).toFixed(4)})`); sty(b.el,"filter",glow(t,1.7)); b.frame(t); }); return f; };

/* ---------- one frame ---------- */
D._frame=(t)=>{ camAt(t); if(PM) PM.frame(t); else { world.style.transform=`translate(${960-cam.x*cam.s}px,${540-cam.y*cam.s}px) scale(${cam.s})`; tilt.style.transform=`rotateX(${cam.tilt}deg) rotateZ(${cam.rot}deg)`;
  for(const f of FX){ const p=f.pos(t); f.el.style.transform=`translate(${p[0]}px,${p[1]}px) scale(${f.pl?plScale(cam.s):f.k/cam.s})`; } }
  for(const u of UPD) u(t); for(const u of LATE) u(t); if(PM) PM.late(); weather(t); clearNames(t); };
D.finish=()=>{ window.LAND.sort((a,b)=>a.t-b.t); for(const c of window.LAND) if(c.t<-0.05||c.t>D.DUR+0.05) warn(`landing ${c.id} at ${c.t}s is outside the scene (0-${D.DUR})`);
  const P=[...window.PAPER,...window.SHOTS,...window.LAND.map(c=>c.t)].filter(t=>t>=0&&t<=D.DUR).sort((a,b)=>a-b); let q=0; for(const t of P.concat([D.DUR])){ if(t-q>4.5) warn(`nothing new between ${q.toFixed(1)} and ${t.toFixed(1)} s (rule: something every 2-4 s)`); q=t; }
  if(DATA.PLATES&&window.DeskPlates) PM=window.DeskPlates({D,DATA,CT,cam,FX,THR,plScale,world,sty,clamp,lerp,ez,warn,VIEWS,camAt});
  tl.to({},{duration:D.DUR},0); tl.eventCallback("onUpdate",()=>D._frame(tl.time())); D._frame(0); return tl; };
})();
