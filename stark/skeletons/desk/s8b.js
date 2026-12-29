/* SKELETON: scene s8b of the first film (Kings Mountain #30). Copy it, keep its structure, change ALL its content (skeletons/README.md). Its facts, places and names are not this film's. */
/* s8b = the summing-up and the sign-off, s-4..s-5 on the carolinas sheet. The last frame (raised lettering in the left third, candle, night) is held for the end screen. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain", BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1340,y:830,s:.5,tilt:18,rot:-1}, breathe:false});
const SRC=(it)=>{ const e=it.el.querySelector(".c")||it.el.querySelector(".a"); e.style.fontSize="40px"; return it; };   // the source line of a picture or a quote, readable on a phone
/* CLEAR AIR (critic round 1): unit boxes never touch each other, a slip or a card. Distances are measured on the SCREEN, on the drawn desk and on the 3D plates.
   spot(p,dx,dy) = a place dx, dy screen px from a map point; to(u,t,d,f) = the unit goes from where it is to f; file(units,path,S) = a column by distance whose
   gaps are just wide enough; beside(file,i,side) = a guard who walks next to box i; show(units,t) = they fade in (no oversized drop inside a group) */
const AIR=(()=>{ const W=114, H=80, scr=(p,t)=>{ if(D.toScreen) return D.toScreen([p[0]/2,p[1]/2]); const c=D.camAt(t); return [960+(p[0]-c.x)*c.s,540+(p[1]-c.y)*c.s*Math.cos(c.tilt*Math.PI/180)]; };
  const off=(p,dx,dy,t)=>{ const e=16, a=scr(p,t), b=scr([p[0]+e,p[1]],t), c=scr([p[0],p[1]+e],t), m=(b[0]-a[0])/e, n=(b[1]-a[1])/e, q=(c[0]-a[0])/e, r=(c[1]-a[1])/e, k=m*r-n*q; return [p[0]+(dx*r-dy*q)/k,p[1]+(dy*m-dx*n)/k]; };
  const spot=(p,dx,dy)=>{ const c=D.px(p); return t=>off(c,dx||0,dy||0,t); };
  const to=(u,t0,d,f,ease)=>{ const g=u.pos, v=D.track(0).to(t0,d,1,ease||"sine.inOut"); u.pos=t=>{ const a=v.at(t); if(a<=0) return g(t); if(a>=1) return f(t); const p=g(t), q=f(t); return [p[0]+(q[0]-p[0])*a,p[1]+(q[1]-p[1])*a]; }; return u; };
  const NOT=[-30000,-30000];
  const file=(us,path,S,o)=>{ o=o||{}; const P=D.path(path), C={t:null}; const lags=(t,skip)=>{ const L=[], at=[], s=D.camAt(t).s, st=8/s, q0=S.at(t); us.forEach((u,i)=>{ if(i===skip){ L.push(null); at.push(null); return; } let l=0; for(let j=i-1;j>=0;j--) if(L[j]!=null){ l=L[j]; break; } const ok=(x)=>{ const a=scr(P.at(q0-x),t); return at.every(b=>!b||Math.abs(a[0]-b[0])>=W||Math.abs(a[1]-b[1])>=H); };
        if(at.some(Boolean)){ let n=0; while(n++<90&&q0-l>-st&&!ok(l)) l+=st; if(q0-l<=-st) l+=W/s; else { let a=l-st, b=l; for(let k=0;k<7;k++){ const m=(a+b)/2; ok(m)?b=m:a=m; } l=b; } } L.push(l); at.push(q0-l>=0?scr(P.at(q0-l),t):null); }); return L; };
    const L=(t)=>{ if(C.t===t&&C.q===S.at(t)&&C.m===!!D.toScreen) return C.L; C.t=t; C.q=S.at(t); C.m=!!D.toScreen; C.L=lags(t); if(o.gone){ const [i,t0,d]=o.gone, v=Math.max(0,Math.min(1,(t-t0)/d)), w=v*v*(3-2*v); if(w>0){ const B=lags(t,i); C.L=C.L.map((x,k)=>B[k]==null?x:x+(B[k]-x)*w); } } return C.L; };
    const F={P,S,us,q:(t,i)=>S.at(t)-L(t)[i], pos:(i)=>t=>{ const q=S.at(t)-L(t)[i]; return q<0?NOT:P.at(q); }}; us.forEach((u,i)=>{ u.pos=F.pos(i); }); return F; };
  const beside=(F,i,side,k)=>t=>{ const q=F.q(t,i); if(q<0) return NOT; const p=F.P.at(q), a=scr(F.P.at(q-14),t), b=scr(F.P.at(q+14),t), h=Math.hypot(b[0]-a[0],b[1]-a[1])||1, nx=-(b[1]-a[1])/h*side, ny=(b[0]-a[0])/h*side, d=Math.min(W/Math.max(.01,Math.abs(nx)),H/Math.max(.01,Math.abs(ny)))*(k||1); return off(p,nx*d,ny*d,t); };
  const show=(us,t,id,what,st)=>{ [].concat(us).forEach((u,i)=>{ u.op.v0=0; u.op.to(t-.1+(st==null?.1:st)*i,.2,1); }); if(id) D.land(id,t,what||"unit boxes appear"); return us; };
  const live=(u)=>({pos:t=>u.pos(t)});
  return {scr,off,spot,to,file,beside,show,live}; })();
const nm={}; for(const k of ["cowpens","winnsboro","camden","ninety_six","blue_ridge","river_catawba","river_broad","river_watauga","hillsborough","gilbert_town","charlotte","sycamore_shoals","bethabara"]){ nm[k]=D.place(k).nm; nm[k].v0=0; }
for(const k of ["charlotte","gilbert_town","sycamore_shoals","bethabara","hillsborough"]) nm[k].v0=1;   // the five printed names of the approved home sheet; pins only where no name is printed
const pins=[[KM,"brass"],[BIG,"red"]].map(([p,c])=>D.pin(p,c,{k:1.5}));

/* ---- s-4 what happened after ---- */
const tSt=W("s-4","stone"), tHp=P("s-4","what happened"), tKm=P("s-4","Kings"), tVi=P("s-4","The victors"), tH=P("s-4","one hour"), tWk=P("s-4","one week"), tSn=W("s-4","stain"), tWe=P("s-4","went home"), tLe=P("s-4","their leaders"), tTw=P("s-4","two new"), tPr=W("s-4","prisoners"), tWa=P("s-4","walked away"), tNe=W("s-4","neighbours"), tBr=P("s-4","one Briton"), tLi=W("s-4","lies"), tCa=P("s-4","a cairn"), tVs=P("s-4","Visitors leave"), tTo=W("s-4","today"), t5=P("s-5","One question");
D.cam(0,17,{x:1440,y:800,s:.262,tilt:26,rot:-2.2},"sine.inOut");
D.date(tKm,"1780"); D.tag(KM,"KINGS MOUNTAIN",{t:tKm+1/30,dx:-290,dy:26,size:44,rot:-1,until:tVi-.3});
const vic=[[1130,790],[1300,790],[1130,915],[1300,915]].map((p,i)=>D.unit("blue",p,{t:tVi+.08*i,k:.8,id:i?null:"the-victors"}));
D.ring(KM,tH,{w:230,h:150,until:tWk-.2,id:"ring-one-hour"}); D.ring(BIG,tWk,{w:200,h:140,until:tWe-.1,id:"ring-one-week"});
const S={right:110,top:800}; D.slip(tH,tWk-.2,"ONE HOUR",{...S,size:84}); D.slip(tWk,tWe-.2,"ONE WEEK",{...S,size:84,ox:true});
[[-60,-42],[60,-42],[-60,42],[60,42]].forEach((o,i)=>AIR.to(vic[i],tWe-.1+.05*i,2.6,AIR.spot([600,460],o[0],o[1]))); D.land("they-go-home",tWe,"the blue boxes go home over the mountains");
for(const k of ["sycamore_shoals","gilbert_town"]) nm[k].to(tWe-.2,.4,0);   // the men go home over these two names: they leave, they never blink
D.slip(tTw,tPr-.3,"TWO NEW STATES",{...S,size:64});
/* the prisoners come off their road and settle down, their red gone */
const grey=(u,t,d)=>{ const v=document.createElement("div"); v.style.cssText="position:absolute;inset:0;background:#8d8674;opacity:0"; u.b.appendChild(v); D.always(q=>{ v.style.opacity=(.62*Math.max(0,Math.min(1,(q-t)/d))).toFixed(3); }); };
const nb=[]; const road=[[1618,480],[1480,622],[1312,712]], home=[[1660,840],[1560,1050],[1000,1050]], red=road.map(p=>D.unit("red",p,{hidden:true,k:.8})); AIR.show(red,tPr,"the-prisoners",null,.08);
red.forEach((u,i)=>{ AIR.to(u,tWa+.08*i,1.7,AIR.spot(home[i],0,0)); grey(u,tNe-.3+.08*i,1.2); const b=D.unit("blue",home[i],{hidden:true,k:.8}); b.pos=AIR.spot(home[i],100,0); nb.push(b); }); AIR.show(nb,tNe,"neighbours-again",null,.1); D.hide(red.concat(nb),tBr-.2,.5); D.hide(vic,tBr-.2,.5); nm.charlotte.to(tWa-.1,.4,0); D.land("they-walk-away",tWa,"the red boxes leave the road");
D.cam(tBr-.3,3.2,{x:1300,y:850,s:.62,tilt:16,rot:-.7},"sine.inOut"); D.drift(tBr+2.9,t5-tBr-3.2,{push:.05});
D.ring(KM,tLi,{w:220,h:150,until:t5-.2,id:"ring-the-one-briton"});
SRC(D.picture(tCa,t5-.25,{img:"pic_nps_ferguson_grave_cairn.jpg",cap:"FERGUSON’S GRAVE TODAY",credit:"National Park Service photograph",w:660,h:560,right:80,top:200,focus:"40% 60%",kenburns:{from:[1.02,0,0],to:[1.10,1,-1]}}));
D.slip(tVs,t5-.25,"VISITORS STILL LEAVE STONES",{left:90,top:850,size:46}); D.date(tCa,"TODAY");

/* ---- s-5 the question, the sign-off ---- */
const tBi=W("s-5","Biggerstaff's"), tSp=P("s-5","stopped it"), tN=W("s-5","nine"), tQ=P("s-5","Would you"), tTe=P("s-5","Tell me"), tAn=P("s-5","And for"), tCh=W("s-5","chain"), tFi=P("s-5","our film"), tDm=P("s-5","Daniel Morgan"), tCo=P("s-5","the Cowpens"), END=D.DUR;
D.night(t5-.3,true,2.2); for(const k in nm) if(nm[k].v0) nm[k].to(t5-.4,.4,0);
D.hide(pins.filter((_,i)=>i!==1),t5+.4,.6);
D.to(BIG,t5-.2,3.0,.95,{dx:-330,dy:-130,tilt:10,rot:0,ease:"sine.inOut"}); D.drift(t5+2.8,tAn-t5-3.1,{push:.05});
D.date(tBi,"14 OCTOBER 1780"); D.torch(BIG,tBi,tAn,{scale:.9}); D.slip(tBi+1/30,tQ-.2,"BIGGERSTAFF’S",{left:690,top:180,rot:1,size:46}); D.land("torch-light",tBi,"the light at the farm");
const nine=D.slip(tN,tAn-.2,'<span style="display:inline-flex;gap:16px;padding:6px 8px">'+Array(9).fill('<i style="display:block;width:12px;height:96px;border-radius:2px;background:#8b1519"></i>').join("")+"</span>",{right:200,top:330,rot:.6,id:"nine-marks",name:"nine-marks",what:"the nine marks"});
[...nine.el.querySelectorAll("i")].forEach((e,i)=>{ if(i%3===2&&i<8) e.style.marginRight="24px"; });
D.big(tQ,tAn-.25,"WOULD YOU HAVE<br>STOPPED IT SOONER?",{sub:true,top:640,size:104,spacing:12,id:"would-you-have-stopped-it"});
D.ring(BIG,tTe,{w:230,h:150,until:tAn-.2,id:"ring-tell-me"});
/* the end card: everything in the left third, the desk by candle light behind it */
D.date(tAn-.1,null); D.hide(pins[1],tAn-.2,.4);
D.cam(tAn-.3,tCo+.9-tAn,{x:1560,y:760,s:.243,tilt:27,rot:-2.5},"sine.inOut"); D.drift(tCo+.7,END-tCo-.7,{push:.02,ease:"sine.inOut"}); D.nightT.to(tAn-.2,2,.72,"sine.inOut");

const left=(t,text,size,top,sp)=>{ const q=D.big(t,null,text,{sub:true,top,size,spacing:sp,id:"end-"+top}); Object.assign(q.el.style,{left:"90px",width:"620px",textAlign:"left",lineHeight:"1.12",whiteSpace:"nowrap"}); return q; };
D.torch([3080,210],tCh-.4,null,{scale:.9,fade:2.6});   // the candle carries the end card
left(tCh,"KINGS<br>MOUNTAIN<br>1780",84,84,8);
const nx=D.slip(tFi,null,"NEXT",{left:90,top:400,size:46,rot:-.6,ox:true,id:"next"});
left(tDm,"DANIEL MORGAN",60,510,4); left(tCo,"AND THE COWPENS",54,590,4);
/* the last movement, on the last word: a light and a pin on the Cowpens, and a slow red ring that is still being drawn as the voice stops */
const tLw=W("s-5","Cowpens"); D.torch("cowpens",tLw-.5,null,{scale:.42,fade:2.2}); D.pin("cowpens","brass",{t:tLw+1/30,k:1.4,id:"pin-the-cowpens"});
const lastR=D.ring("cowpens",tLw,{w:170,h:120,id:"ring-the-cowpens"}).el.querySelector("path"), eR=gsap.parseEase("sine.inOut"); D.always(t=>{ const u=Math.max(0,Math.min(1,(t-tLw)/3)); lastR.style.strokeDashoffset=t<tLw?"110":(102-102*eR(u)).toFixed(3); });

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
