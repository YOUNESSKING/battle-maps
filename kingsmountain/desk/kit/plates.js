/* PLATE MODE: the scene lies on stills of the real 3D desk (Blender, outside the repo) instead of the drawn desk.
   A plate knows where its print is: H = sheet px (5760 x 3240) -> plate px (flat best fit) + a 17 x 10 lattice for the sheet's small curl.
   Each frame has one VIEW V = sheet px -> screen. On one plate V = crop/zoom of that plate, so the picture is only panned and enlarged. Between
   two plates V is blended (both centred on the same map point at the same scale) and each plate is drawn through V * H^-1: the map stays
   locked while the perspective turns, and the pictures cross-dissolve over 8 frames in the middle of the move. Pure functions of t. */
window.DeskPlates=(K)=>{ const {D,DATA,CT,cam,FX,THR,plScale,world,sty,clamp,lerp,ez,warn,VIEWS}=K, SW=5760, SH=3240, MAXZ=1.6, XF=8/30;
const mul=(a,b)=>{ const r=[]; for(let i=0;i<3;i++) for(let j=0;j<3;j++) r.push(a[i*3]*b[j]+a[i*3+1]*b[3+j]+a[i*3+2]*b[6+j]); return r; };
const inv=(m)=>{ const [a,b,c,d,e,f,g,h,i]=m, A=e*i-f*h, B=f*g-d*i, C=d*h-e*g, q=a*A+b*B+c*C; return [A,c*h-b*i,b*f-c*e,B,a*i-c*g,c*d-a*f,C,b*g-a*h,a*e-b*d].map(v=>v/q); };
const ap=(m,x,y)=>{ const w=m[6]*x+m[7]*y+m[8]; return [(m[0]*x+m[1]*y+m[2])/w,(m[3]*x+m[4]*y+m[5])/w]; };
const jac=(m,x,y)=>{ const w=m[6]*x+m[7]*y+m[8], p=ap(m,x,y); return [(m[0]-m[6]*p[0])/w,(m[1]-m[7]*p[0])/w,(m[3]-m[6]*p[1])/w,(m[4]-m[7]*p[1])/w]; };   // [dx/dX, dx/dY, dy/dX, dy/dY]
const css=(m)=>`matrix3d(${[m[0],m[3],0,m[6],m[1],m[4],0,m[7],0,0,1,0,m[2],m[5],0,m[8]].map(v=>+v.toPrecision(12)).join(",")})`;
const L=DATA.PLATES.map(p=>{ const H=mul(p.M,[1/SW,0,0,0,1/SH,0,0,0,1]), Hi=inv(H), R=p.grid.length, C=p.grid[0].length;
  const d=p.grid.map((row,j)=>row.map((q,i)=>{ const X=i/(C-1)*SW, Y=j/(R-1)*SH, w=Hi[6]*q[0]+Hi[7]*q[1]+Hi[8]; const b=ap(Hi,q[0],q[1]); return [b[0]-X,b[1]-Y,q[0],q[1]]; }));
  d.forEach((r,j)=>r.forEach((c,i)=>{ if(c[2]<-.4*p.w||c[2]>1.4*p.w||c[3]<-.4*p.h||c[3]>1.4*p.h||Math.hypot(c[0],c[1])>90){ c[0]=0; c[1]=0; } }));      // far outside the picture the lattice is meaningless
  return Object.assign({},p,{H,Hi,d,R,C}); });
for(const p of L) if(p.key){ const q=L.find(o=>!o.key&&o.cls===p.cls&&o.w===p.w&&Math.max(...o.M.map((v,i)=>Math.abs(v-p.M[i])/(1+Math.abs(v))))<1e-3); if(q){ p.twin=q; q.twinOf=p; } }
const curl=(p,X,Y)=>{ const u=clamp(X/SW,0,1)*(p.C-1), v=clamp(Y/SH,0,1)*(p.R-1), i=Math.min(p.C-2,Math.floor(u)), j=Math.min(p.R-2,Math.floor(v)), a=u-i, b=v-j, d=p.d; return [0,1].map(k=>d[j][i][k]*(1-a)*(1-b)+d[j][i+1][k]*a*(1-b)+d[j+1][i][k]*(1-a)*b+d[j+1][i+1][k]*a*b); };
/* the crop of plate p for a camera state: the map point at the frame centre at the wanted scale, kept inside the picture */
const crop=(p,c,win)=>{ if(p.cls==="corner"){ const u=win?clamp((c.t-win[0])/Math.max(1,win[1]-win[0]),0,1):0, z=1920/p.w*(1.02+.07*u); return {z,x:p.w/2-.012*p.w*u,y:p.h/2+.012*p.h*u,err:0,mag:z*(p.q||1)}; }
  const X=clamp(c.x,0,SW), Y=clamp(c.y,0,SH), q=ap(p.H,c.x,c.y), J=jac(p.H,X,Y), g=Math.hypot(J[0],J[2]), z0=c.s/g*(p.cls==="whole"?lerp(.9,1,clamp((c.s-.30)/.14,0,1)):1),   /* the home view shows a little more of the desk */ z=Math.max(z0,1920/p.w), hx=960/z, hy=540/z, x=clamp(q[0],hx,p.w-hx), y=clamp(q[1],hy,p.h-hy);
  return {z,x,y,qx:q[0],qy:q[1],z0,err:Math.hypot(q[0]-x,q[1]-y)*z,grow:z/z0,mag:z*(p.q||1)}; };
/* the same, with the push back into the picture eased over +-0.35 s, so that a move that runs into the picture's edge slows down instead of stopping dead */
const TAPS=[...Array(15)].map((_,i)=>{ const a=(i-7)/20; return [a,Math.pow(Math.cos(a/.4*Math.PI/2),2)]; }), WSUM=TAPS.reduce((a,b)=>a+b[1],0);
const crops=(p,c,win)=>{ const k=crop(p,c,win); if(p.cls==="corner") return k; let ox=0,oy=0,lz=0; for(const [a,w] of TAPS){ const q=crop(p,st(clamp(c.t+a,0,D.DUR)),win), g=w/WSUM; ox+=(q.x-q.qx)*q.z*g; oy+=(q.y-q.qy)*q.z*g; lz+=Math.log(q.z/q.z0)*g; } const z=k.z0*Math.exp(lz); return {z,x:k.qx+ox/z,y:k.qy+oy/z}; };
const st=(t)=>{ const c={t}; for(const k of ["x","y","s"]) c[k]=CT[k].at(t); return c; };
const viewOf=(p,c,win)=>{ const k=crops(p,c,win); return mul([k.z,0,960-k.x*k.z,0,k.z,540-k.y*k.z,0,0,1],p.H); };
/* printed furniture of the sheet: the key plate (sheet px). It is fully in frame or not there: a plate printed without it is used when the frame would cut it */
const KEY=DATA.KEY, box4=(V,b)=>{ const q=[[b[0],b[1]],[b[2],b[1]],[b[2],b[3]],[b[0],b[3]]].map(p=>ap(V,p[0],p[1])); return [Math.min(...q.map(p=>p[0])),Math.min(...q.map(p=>p[1])),Math.max(...q.map(p=>p[0])),Math.max(...q.map(p=>p[1]))]; };
const cut=(r)=>{ const inn=r[2]>2&&r[0]<1918&&r[3]>2&&r[1]<1078, all=r[0]>=6&&r[1]>=6&&r[2]<=1914&&r[3]<=1074; return inn&&!all; };
const off=(c)=>Math.max(-c.x,c.x-SW,-c.y,c.y-SH,0);
/* how well plate p suits camera state c */
const RANGE={desk:[0,9],whole:[0,.46],half:[.46,.80],low:[.80,1.72],top:[1.72,9]};
const cost=(p,c,want)=>{ let v=0; const o=off(c)>90; if(p.cls==="desk"){ if(!o) return 90+(want&&want!==p.cls?60:0); } if(p.twinOf) return 500; /* the same view printed without the key: laid over by itself when the frame would cut the key */ if(want&&want!==p.cls&&want!==p.name) v+=60; if(p.cls==="corner") return v+(want===p.cls||want===p.name?0:o&&!L.some(q=>q.cls==="desk")?0:80); if(o&&p.cls!=="desk") v+=8;
  const r=RANGE[p.cls]; v+=3.2*(c.s<r[0]?Math.log2(r[0]/c.s):c.s>r[1]?Math.log2(c.s/r[1]):0); const k=crop(p,c); v+=Math.min(40,Math.pow(k.err/55,2))+Math.pow(Math.log2(k.grow)/.18,2)+(k.mag>MAXZ?6+20*Math.log2(k.mag/MAXZ):0); return v; };
/* the schedule: the cheapest sequence of plates over the scene (a switch costs, much more while the camera rests) */
const DT=.2, N=Math.max(2,Math.ceil(D.DUR/DT)+1), S=[], spd=[];
for(let i=0;i<N;i++) S.push(st(Math.min(i*DT,D.DUR)));
for(let i=0;i<N;i++){ const a=S[Math.max(0,i-1)], b=S[Math.min(N-1,i+1)]; spd.push((Math.hypot(b.x-a.x,b.y-a.y)*(a.s+b.s)/2+900*Math.abs(Math.log(b.s/a.s)))/(2*DT)); }
for(const v of DATA.VIEWS||[]) VIEWS.push({t:v.t,name:v.name,until:v.until==null?1e9:v.until});
const wantAt=(t)=>{ let w=null; for(const v of VIEWS) if(t>=v.t&&t<v.until) w=v.name; return w; };
for(const v of VIEWS) if(v.name&&!L.some(p=>p.cls===v.name||p.name===v.name)) warn(`D.view(${v.name}): no such plate for this sheet`);
let C=L.map(p=>cost(p,S[0],wantAt(0))*DT); const back=[];
for(let i=1;i<N;i++){ const sw=.9+(spd[i]<60?4:0), n=[], bk=[]; L.forEach((p,k)=>{ let m=C[k], b=k; C.forEach((c,j)=>{ if(j!==k&&c+sw<m){ m=c+sw; b=j; } }); n.push(m+cost(p,S[i],wantAt(S[i].t))*DT); bk.push(b); }); C=n; back.push(bk); }
let k=C.indexOf(Math.min(...C)); const seq=[k]; for(let i=N-2;i>=0;i--){ k=back[i][k]; seq.unshift(k); }
const RUN=[]; seq.forEach((q,i)=>{ const l=RUN[RUN.length-1]; if(l&&l.p===L[q]) l.b=S[i].t; else RUN.push({p:L[q],a:S[i].t,b:S[i].t}); });
for(let i=1;i<RUN.length-1;){ const r=RUN[i]; if(r.b-r.a<.55){ const m=(r.a+r.b)/2; if(RUN[i-1].p===RUN[i+1].p){ RUN[i-1].b=RUN[i+1].b; RUN.splice(i,2); } else { RUN[i-1].b=m; RUN[i+1].a=m; RUN.splice(i,1); } } else i++; }      // no view for less than about half a second
/* each switch gets a window = the camera move round it */
const SWT=[]; for(let i=1;i<RUN.length;i++){ const t=RUN[i].a, n=Math.min(N-1,Math.round(t/DT)); let a=n, b=n; while(a>0&&spd[a-1]>45&&(n-a)*DT<1.3) a--; while(b<N-1&&spd[b+1]>45&&(b-n)*DT<1.3) b++; SWT.push({A:RUN[i-1],B:RUN[i],a:Math.min(a*DT,t-.35),b:Math.max(b*DT,t+.35)}); }
for(let i=1;i<SWT.length;i++) if(SWT[i].a<SWT[i-1].b){ const m=(SWT[i].a+SWT[i-1].b)/2; SWT[i-1].b=m; SWT[i].a=m; }
SWT.forEach(w=>{ w.a=Math.max(0,w.a); w.b=Math.min(D.DUR,w.b); w.m=(w.a+w.b)/2; });
const wn=(m,x,y)=>{ const w=m[6]*x+m[7]*y+m[8]; return m.map(v=>v/w); }, ss=(u)=>u*u*u*(u*(u*6-15)+10);
const winOf=(r)=>[r.a,r.b];
/* the dissolve sits where both pictures fill the frame (a warped close plate can end inside the frame early or late in the move) */
const gap=(p,V)=>{ if(p.cls==="whole"||p.cls==="corner") return 0; const m=mul(p.H,inv(V)); let g=0; for(const [x,y] of [[0,0],[1920,0],[1920,1080],[0,1080]]){ const q=ap(m,x,y); g+=Math.max(0,-q[0],q[0]-p.w,-q[1],q[1]-p.h)/p.w; } return g; };
const blend=(w,c)=>{ const u=ss(clamp((c.t-w.a)/(w.b-w.a),0,1)), A=viewOf(w.A.p,c,winOf(w.A)), B=viewOf(w.B.p,c,winOf(w.B)), far=[w.A.p.cls,w.B.p.cls].some(q=>q==="corner"), X=far?SW/2:clamp(c.x,0,SW), Y=far?SH/2:clamp(c.y,0,SH), a=wn(A,X,Y), b=wn(B,X,Y); return a.map((v,i)=>v*(1-u)+b[i]*u); };
for(const w of SWT){ const lo=w.a, hi=w.b, len=hi-lo; let best=1e9, pick=null;
  for(const hl of [Math.min(1.3,len/2),.95,.65,.45]) if(hl<=len/2+1e-6) for(let m=lo+hl;m<=hi-hl+1e-6;m+=1/15){ let g=Math.abs(m-(lo+hi)/2)*.01+(1.3-hl)*.06; const q={A:w.A,B:w.B,a:m-hl,b:m+hl};
    for(let i=0;i<=24;i++){ const t=q.a+2*hl*i/24, V=blend(q,st(t)); if(t<m+XF/2) g+=gap(w.A.p,V); if(t>m-XF/2) g+=gap(w.B.p,V); } if(g<best){ best=g; pick=[m,hl]; } }
  w.m=pick[0]; w.a=pick[0]-pick[1]; w.b=pick[0]+pick[1]; let g=0; for(let i=0;i<=24;i++){ const t=w.a+(w.b-w.a)*i/24, V=blend(w,st(t)); if(t<w.m+XF/2) g=Math.max(g,gap(w.A.p,V)); if(t>w.m-XF/2) g=Math.max(g,gap(w.B.p,V)); } w.gap=g; if(g>.03) warn(`plate change ${w.A.p.name} -> ${w.B.p.name} at ${w.m.toFixed(1)} s: a picture edge comes ${Math.round(g*1920)} px into the frame (the whole-sheet plate fills it)`); }
/* the pictures */
const root=document.querySelector("#root"), box=document.createElement("div"); box.id="plates"; root.insertBefore(box,root.firstChild); root.classList.add("pm");
const base=L.find(p=>p.cls==="whole"&&!p.key)||L.find(p=>p.cls==="whole"), used=[...new Set([base,...RUN.map(r=>r.p),...RUN.map(r=>r.p.twin)])].filter(Boolean); used.forEach(p=>{ const im=document.createElement("img"); im.src="assets/"+p.img; im.alt=""; im.decoding="sync"; im.style.cssText=`position:absolute;left:0;top:0;width:${p.w}px;height:${p.h}px;transform-origin:0 0;visibility:hidden`; box.appendChild(im); p.el=im; });
/* the whole sheet lying under a closer plate is its own picture: the same file may also be needed ON TOP (the print without the key), and one element cannot be in two places */
const under=base?Object.create(base):null; if(under){ under.el=base.el.cloneNode(); under.under=true; box.insertBefore(under.el,box.firstChild); used.push(under); }
let V=null, mix=null;
/* papers a scene laid on the desk itself (not the kit's own: those are printed in the desk plate) show only on a desk plate */
const pap=document.createElement("div"); pap.id="papers"; pap.style.cssText="position:absolute;left:0;top:0;width:0;height:0;filter:sepia(.32) saturate(1.05) brightness(.97)"; [...world.children].forEach(e=>{ if(!e.id&&!e.classList.contains("crn")&&!e.classList.contains("kpage")) pap.appendChild(e); }); world.insertBefore(pap,world.firstChild);
const report=[]; { for(const r of RUN){ let e=0,g=1,m=0; for(const c of S) if(c.t>=r.a&&c.t<=r.b){ const q=crop(r.p,c,winOf(r)); e=Math.max(e,q.err); g=Math.max(g,q.grow||1); m=Math.max(m,q.mag); } report.push({plate:r.p.name,a:+r.a.toFixed(2),b:+r.b.toFixed(2),mag:+m.toFixed(2),shift:Math.round(e),grow:+g.toFixed(2)}); if(m>MAXZ+.02) warn(`plate ${r.p.name} is enlarged ${m.toFixed(2)}x at ${r.a.toFixed(1)}-${r.b.toFixed(1)} s (limit ${MAXZ}): render a closer plate`); if(e>140) warn(`plate ${r.p.name} at ${r.a.toFixed(1)}-${r.b.toFixed(1)} s: the frame is pushed ${Math.round(e)} px to stay inside the picture`); } }
window.PLATE_RUNS=report; window.PLATE_SWITCH=SWT.map(w=>({t:+w.m.toFixed(3),a:+w.a.toFixed(3),b:+w.b.toFixed(3),from:w.A.p.name,to:w.B.p.name}));
const local=(X,Y)=>jac(V,X,Y); D.toScreen=(p)=>{ const q=D.px(p), d=mix(q[0],q[1]); return ap(V,q[0]+d[0],q[1]+d[1]); }; D.plate={L,get V(){ return V; },ap,inv,mul};
/* when would the frame cut the key plate? sampled on every frame; the picture without it is fully up before the first cut frame */
const state0=(c)=>{ let w=null; for(const q of SWT) if(c.t>=q.a&&c.t<q.b) w=q; if(w) return [w,blend(w,c)]; let r=RUN[0]; for(let i=1;i<RUN.length;i++) if(c.t>=SWT[i-1].b) r=RUN[i]; return [null,viewOf(r.p,c,winOf(r)),r]; };
/* a join with the scene of another sheet (plate_views.json "_joins"): the view eases to a flat one (straight down, no perspective) that both sheets can show exactly alike, and the
   other sheet's plate (guest) comes up over this one just before the cut: the next scene starts on the very same picture. The cameras of the two scenes must meet (D.glide). */
const J=DATA.JOIN, G=J&&J.guest?(()=>{ const H=mul(J.guest.M,[1/SW,0,0,0,1/SH,0,0,0,1]), k=J.k, [a,b]=J.here, [c,d]=J.there, im=document.createElement("img"); im.src="assets/"+J.guest.img; im.alt=""; im.style.cssText=`position:absolute;left:0;top:0;width:${J.guest.w}px;height:${J.guest.h}px;transform-origin:0 0;visibility:hidden;z-index:9`; box.appendChild(im); return {im,Hi:mul([1/k,0,2*a-2*c/k,0,1/k,2*b-2*d/k,0,0,1],inv(H))}; })():null;
const joinU=(t)=>!J?0:J.out?ss(clamp((t-(D.DUR-J.out))/(J.out-1/30),0,1)):1-ss(clamp(t/J.in,0,1));
const state=(c)=>{ const r=state0(c), u=joinU(c.t); if(u>0){ const X=clamp(c.x,0,SW), Y=clamp(c.y,0,SH), a=wn(r[1],X,Y), b=[c.s,0,960-c.x*c.s,0,c.s,540-c.y*c.s,0,0,1]; r[1]=a.map((v,i)=>v*(1-u)+b[i]*u); } return r; };
const CUTS=[]; if(KEY&&L.some(p=>p.twin)) for(let i=0,n=Math.round(D.DUR*30);i<=n;i++){ const t=i/30; if(!cut(box4(state(st(t))[1],KEY))) continue; const l=CUTS[CUTS.length-1]; if(l&&t-l[1]<1.6) l[1]=t; else CUTS.push([t,t]); }
if(CUTS.length&&CUTS[0][0]<1) CUTS[0][0]=0; const hideKey=(t)=>{ let k=0; for(const [a,b] of CUTS) k=Math.max(k,t<a?clamp(1-(a-1/30-t)/XF,0,1):t>b?clamp(1-(t-b-1/30)/XF,0,1):1); return k; };
const frame=(t)=>{ const c={t,x:cam.x,y:cam.y,s:cam.s}; const [w,V0,r]=state(c); let show; V=V0;
  if(!w){ mix=(X,Y)=>curl(r.p,X,Y); mix.id=r.p.name; show=[[r.p,1]]; if(base&&r.p!==base&&gap(r.p,V)>0) show.unshift([under,1]); }
  else { const f=clamp((t-w.m)/XF+.5,0,1);
    mix=(x,y)=>{ const p=curl(w.A.p,x,y), q=curl(w.B.p,x,y); return [lerp(p[0],q[0],f),lerp(p[1],q[1],f)]; }; mix.id=w.A.p.name+w.B.p.name+f.toFixed(3); show=f<=0?[[w.A.p,1]]:[[w.A.p,1],[w.B.p,f]]; if(base&&!show.some(q=>q[0]===base)) show.unshift([under,1]); }
  /* key plate -> no key: the twin comes up on top while its partner leaves under it, so that the two together always weigh q[1] (no step at either end, also inside a dissolve) */
  { const kh=hideKey(t); show=show.flatMap(q=>q[0].twin?(kh>=1?[[q[0].twin,q[1]]]:kh>0?[[q[0],q[1]*(1-kh)/(1-q[1]*kh)],[q[0].twin,q[1]*kh]]:[q]):[q]); window.PLATE_SHOW=show.map(q=>[(q[0].under?"under:":"")+q[0].name,+q[1].toFixed(4)]); }
  for(const p of used){ const i=show.findIndex(q=>q[0]===p); if(i<0){ sty(p.el,"visibility","hidden"); continue; } sty(p.el,"visibility","visible"); sty(p.el,"zIndex",String(i)); sty(p.el,"opacity",show[i][1].toFixed(3)); sty(p.el,"transform",css(mul(V,p.Hi))); }
  if(G){ const f=clamp((t-(D.DUR-1/30-J.fade))/J.fade,0,1), o=f*f*(3-2*f); sty(G.im,"visibility",o>0?"visible":"hidden"); sty(G.im,"opacity",o.toFixed(3)); if(o>0) sty(G.im,"transform",css(mul(V,G.Hi))); }
  let dk=0; for(const q of show) if(q[0].cls==="desk") dk=q[1]; if(w&&w.A.p.cls==="desk"&&w.B.p.cls!=="desk") dk=1-clamp((t-w.b)/.2+1.2,0,1); sty(pap,"visibility",dk>0?"visible":"hidden"); sty(pap,"opacity",dk.toFixed(3));
  sty(world,"transform",css(V));
  for(const f of FX){ const p=f.pos(t), d=mix(p[0],p[1]), x=p[0]+d[0], y=p[1]+d[1], J=local(x,y), h=Math.hypot(J[0],J[2]), k=f.pl?plScale(cam.s)*cam.s:f.k;
    if(f.up){ const q=J[0]*J[3]-J[1]*J[2]; f.el.style.transform=`matrix(${[J[3]/q*k,-J[2]/q*k,-J[1]/q*k,J[0]/q*k].map(v=>+v.toPrecision(8)).join(",")},${x.toFixed(3)},${y.toFixed(3)})`; }      // upright, square to the viewer
    else f.el.style.transform=`translate(${x.toFixed(3)}px,${y.toFixed(3)}px) scale(${(k/h).toFixed(6)})`; }                                                                       // lies on the sheet
  for(const q of THR){ if(q.id===mix.id) continue; q.id=mix.id; if(!q.pts){ const n=Math.max(8,Math.ceil(q.P.L/45)); q.pts=[...Array(n+1)].map((_,i)=>q.P.at(q.P.L*i/n)); } const d="M"+q.pts.map(p=>{ const e=mix(p[0],p[1]); return (p[0]+e[0]).toFixed(1)+" "+(p[1]+e[1]).toFixed(1); }).join("L"); for(const e of q.els) e.setAttribute("d",d); } };
/* every frame: is a printed thing cut by the frame edge? names (they fade by themselves: the check proves it), the key plate */
window.FURNITURE=()=>{ const out={}, add=(k,t)=>{ const l=out[k]=out[k]||[]; const q=l[l.length-1]; if(q&&t-q[1]<.05) q[1]=t; else l.push([t,t]); }; const n=Math.round(D.DUR*30);
  for(let i=0;i<n;i++){ const t=i/30; D.tl.time(t,false); for(const e of document.querySelectorAll("#ov img[src*='lb_'],#ov .carve")){ let o=1; for(let x=e;x&&x.id!=="ov";x=x.parentElement){ if(x.style.visibility==="hidden") o=0; o*=x.style.opacity===""?1:+x.style.opacity; } if(o<.05) continue; const r=e.getBoundingClientRect(); if(cut([r.left+6,r.top+6,r.right-6,r.bottom-6])) add(e.className==="carve"?"tag "+(e.textContent||"picture"):"name "+e.getAttribute("src").replace(/.*lb_|\.png/g,""),t); }
    if(KEY){ let q=0; for(const p of used) if(p.key&&p.el.style.visibility==="visible"&&+p.el.style.opacity>.05){ const above=used.some(o=>o!==p&&o.el.style.visibility==="visible"&&+o.el.style.opacity>=.97&&+o.el.style.zIndex>+p.el.style.zIndex); if(!above) q=1; } if(q&&cut(box4(V,KEY))&&+document.querySelector("#dark").style.opacity<.5) add("key plate",t); } }
  return out; };
/* a tag glued to the map obeys the names' rule: whole in the frame or not there */
const late=()=>{ for(const f of FX) if(f.c&&f.el.contains(f.c)){ if(+f.c.style.opacity<=0){ sty(f.el,"opacity","1"); continue; } const r=f.c.getBoundingClientRect(), out=r.right<0||r.left>1920||r.bottom<0||r.top>1080; sty(f.el,"opacity",out?"1":clamp((Math.min(r.left,r.top,1920-r.right,1080-r.bottom)-1)/12,0,1).toFixed(3)); } };
return {frame,late}; };
