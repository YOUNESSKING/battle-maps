/* c1 = chapter 6, first half: c-1..c-3 on the carolinas sheet (the desk corner, Charlotte, Winnsboro, Ninety Six). */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain", CH="charlotte", WI="winnsboro", N6="ninety_six";
D.init({sheet:"sheet_nokey.jpg", home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:-760,y:900,s:.46,tilt:14,rot:1.4}, breathe:false, pages:[["doc_draper_p204.jpg",-760,-520,7],["doc_draper_p177.jpg",-520,2260,5],["doc_draper_p169.jpg",-1760,1180,-4]]});
for(const k of ["sycamore_shoals","gilbert_town","cowpens","charlotte","bethabara","hillsborough","camden","ninety_six","winnsboro","blue_ridge","river_catawba","river_broad","river_watauga"]) D.place(k).nm.v0=0;   // sparse names: each one is switched on by hand below
/* shared local helpers (as d0, r3). lift: the box is drawn ABOVE the night, torch and rain layers, on the spot of its map box, so red stays red and navy stays navy */
const SCR=document.querySelector("#scr"), lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.cssText="margin:0;left:0;top:0;transform-origin:0 0"; SCR.insertBefore(e,SCR.firstChild); u.b.style.visibility="hidden";
  D.always(t=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter=`brightness(${(1-.12*D.nightT.at(t)).toFixed(3)})`; }); return u; };
const plainUnit=D.unit; D.unit=(...a)=>lift(plainUnit(...a));                                                       // every box of this scene, D.column's too
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="50px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
const cdoc=D.doc; D.doc=(...a)=>CAP(cdoc(...a));
const N=(k)=>D.place(k).nm;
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
N(CH).to(.1,.1,1); const NUM={right:110,top:110};

/* ---- c-1 the desk corner: the pages of this film are laid on the pile ---- */
const tNow=P("c-1","Now"), tCo=P("c-1","Cornwallis"), tArm=P("c-1","main British"), tNo=P("c-1","march north"), tTen=P("c-1","tenth of"), tRu=P("c-1","rumour"), tFe=P("c-1","Ferguson"), tRo=P("c-1","routed"), tKi=P("c-1","killed"), t2=P("c-2","Within days");
const lay=(img,ar,l,tp,rot,w,t,bars)=>{ const e=document.createElement("div"); e.className="dpage"; e.style.cssText=`left:${l}px;top:${tp}px;width:${w}px;height:${w*ar}px`; e.innerHTML=`<img src="assets/${img}" alt="" style="width:100%;height:100%;display:block">`; const B=(bars||[]).map(([r,pw,t0,d])=>{ const k=w/pw, b=document.createElement("div"); b.style.cssText=`position:absolute;left:${r[0]*k}px;top:${r[1]*k}px;width:${r[2]*k}px;height:${r[3]*k}px;background:rgba(255,205,40,.6);mix-blend-mode:multiply;transform-origin:0 50%`; e.appendChild(b); return [b,D.track(0).to(t0,d,1)]; });
  document.querySelector("#world").insertBefore(e,document.querySelector("#candle")); const v=D.track(0).to(t-.4,.34,1,"power2.in"); D.always(q=>{ const u=v.at(q); e.style.opacity=Math.min(1,u*2.5).toFixed(3); e.style.transform=`translate(${((1-u)*-260).toFixed(1)}px,${((1-u)*220).toFixed(1)}px) rotate(${(rot+(1-u)*7).toFixed(2)}deg) scale(${(1+.22*(1-u)).toFixed(4)})`; for(const [b,s] of B) b.style.transform=`scaleX(${s.at(q).toFixed(4)})`; }); D.land("page-laid-"+img.slice(4,16),t-2/30,"a printed page is laid on the pile"); };
lay("doc_draper_p510.jpg",4651/2736,-2700,700,5,1080,P("c-1","quotation"));
lay("doc_moravians_p1631.jpg",4124/2529,-1500,340,-3,1080,P("c-1","source"));
lay("doc_greene_washington_17801207_p7.jpg",1945/1589,-2640,2020,-6,1080,P("c-1","check"));
lay("doc_draper_p511.jpg",4651/2736,-1870,1000,2.5,1150,P("c-1","show you"),[[[2104,1232,322,66],2736,P("c-1","the page"),.3],[[429,1308,600,66],2736,P("c-1","the page")+.3,.4],[[719,1534,1707,68],2736,P("c-1","page")+.75,.8],[[430,1610,196,62],2736,P("c-1","page")+1.55,.2]]);
D.land("page-mark",P("c-1","the page"),"the marker runs on the page on the desk");
D.cam(.1,5.0,{x:-740,y:930,s:.54,tilt:12,rot:1.2},"sine.inOut"); D.cam(P("c-1","show you")-.5,2.6,{x:-650,y:880,s:.9,tilt:8,rot:.6},"sine.inOut"); D.drift(P("c-1","show you")+2.1,tNow-P("c-1","show you")-2.85,{push:.03});
D.cam(tNow-.7,1.95,{x:1450,y:850,s:.95,tilt:13,rot:-.4},"power2.inOut"); D.drift(tNow+2.4,9,{push:.05});
/* the main army = one column, from Charlotte to Winnsboro */
const RW=[[1790,912],[1650,903],[1600,901],[1551,899],[1503,895],[1455,889],[1424,905],[1419,950],[1434,985],[1414,1010],[1392,1020],[1345,1052],[1306,1085],[1309,1114]], SC=D.track(D.path(RW.slice(0,6)).L), col=[0,1,2,3].map(()=>D.unit("red",[1455,889],{hidden:true})), FC=AIR.file(col,RW,SC), LC=FC.P.L;
D.banner([1308,880],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCo,until:t2+.5,k:1.4});
AIR.show(col,tArm,"main-british-army","the red boxes south of Charlotte");
D.date(tCo,"1780");      // the map shot starts here: the year, until a day is spoken
D.thread([[1436,762],[1452,738],[1484,731],[1488,700],[1506,660],[1535,626],[1574,600]],tNo-.2,1.4,{w:8,until:tRu-.2}); D.slip(tNo,tRu-.3,"ABOUT TO MARCH NORTH",{right:110,bottom:130,size:58});
D.date(tTen,"10 OCTOBER 1780");
D.slip(tRu,t2-.1,"A RUMOUR",{right:110,bottom:130,size:66});
D.pin(KM,"brass",{t:tFe,k:1.5,until:t2+.3,id:"pin-the-ridge"});
D.tag(KM,"FERGUSON ROUTED",{t:tRo,dx:-425,dy:76,size:46,rot:0,until:t2+.3,id:"routed"}); D.tag(KM,"AND KILLED",{t:tKi,dx:-425,dy:160,size:46,rot:0,colour:"ox",until:t2+.3,id:"killed"});

/* ---- c-2 back to the south ---- */
const tGv=P("c-2","gave up"), tTu=P("c-2","turned back"), tRain=P("c-2","rained"), tRec=P("c-2","recorded"), tNe=P("c-2","near"), tDs=P("c-2","destroyed"), tFv=P("c-2","a dangerous"), tCar=P("c-2","He was carried"), tEnd=P("c-2","At the end"), tWi=P("c-2","Winnsboro"), tSC=P("c-2","South Carolina"), tOff=P("c-2","off"), t3m=P("c-2","for three"), t3=P("c-3","But ground");
D.date(P("c-2","days"),"OCTOBER 1780");
D.cam(tGv-.3,2.6,{x:1440,y:1075,s:.8,tilt:15,rot:-.5},"sine.inOut"); D.drift(tGv+2.4,11.5,{push:.05});
SC.to(tGv,tCar-tGv,.68*LC,"sine.inOut"); D.land("the-army-leaves",tGv,"the red column leaves Charlotte"); const thW=D.thread(RW.slice(5),tTu,tEnd+1.6-tTu,{w:6,ease:"none"});
D.slip(tTu,tRec-.3,"HE TURNS BACK",{right:110,bottom:130,size:66});
D.rain(tRain-.4,tCar+.5); D.land("rain",tRain,"the rain is on the map");
D.doc(tRec,tCar-.1,{img:"doc_tarleton_p167.jpg",pageW:2164,pageH:2969,xh:24,pitch:79,lines:4,textR:1790,crop:[640,756],scrollTo:[{t:tNe+.12,x:96,dur:.35},{t:P("c-2","of supplies"),x:640,dur:.5},{t:tFv-.75,x:155,y:1688,dur:.65},{t:P("c-2","attacked"),x:500,dur:.7}],cap:"Tarleton, A History of the Campaigns of 1780 and 1781 (1787)",
  marks:[{rect:[1648,830,110,54],t:tNe,dur:.15,id:"mark-near"},{rect:[146,905,412,62],t:P("c-2","twenty")+.06,dur:.75,id:"mark-twenty-waggons"},{rect:[1000,830,628,54],t:tDs,dur:1.4,id:"mark-destroyed-or-left"},{rect:[205,1772,1390,62],t:tFv,dur:3.2,id:"mark-fever"}]});
D.cam(tCar-.4,2.4,{x:1420,y:1165,s:.8,tilt:15,rot:-.5},"sine.inOut"); D.drift(tCar+2.0,9,{push:.05});
D.banner({pos:t=>AIR.off(col[0].pos(t),470,70,t)},{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCar,until:tWi-1.6,k:1.3,dx:0,dy:0,id:"banner-carried-south"});
SC.to(tCar,tWi-tCar-.6,LC,"sine.inOut");
/* the army closes up beside Winnsboro on the word */
col.forEach((u,i)=>AIR.to(u,tWi-1.95+[0,.2,.16,.42][i],[1.4,1.72,1.52,1.52][i],AIR.spot([1418,1172],[-58,-58,58,58][i],[41,-41,41,-41][i]))); D.land("closed-up-at-winnsboro",tWi,"the four red boxes stand together at Winnsboro");
D.place(WI,{name:tWi}); N(WI).to(t3,.5,0); D.slip(tSC,tOff-.3,"SOUTH CAROLINA",{right:110,bottom:130,size:58});
D.slip(tOff,t3-.2,"THE INVASION IS OFF",{right:110,bottom:240,size:64,ox:true}); D.slip(t3m,t3-.2,"FOR THREE MONTHS",{right:110,bottom:120,size:56});

/* ---- c-3 the real loss ---- */
const tAm=P("c-3","Americans"), tDe=P("c-3","December"), tCw=P("c-3","Cornwallis"), t96=P("c-3","Ninety Six"), tIt=P("c-3","It was"), tSo=P("c-3","so totally"), tWe=P("c-3","we could"), tHu=P("c-3","a hundred men"), tSu=P("c-3","In the summer"), t4k=P("c-3","four thousand");
D.cam(t3-.2,2.6,{x:1110,y:1190,s:.64,tilt:17,rot:-.8},"sine.inOut"); D.drift(t3+2.4,8.5,{push:.04}); N(CH).to(t3,.5,0);
const bat=[[850,1130],[937,1130],[1024,1130],[1111,1130],[893,1197],[980,1197],[1067,1197]].map((p,i)=>{ const u=D.unit("red",p,{hidden:true}); u.pos=AIR.spot([980,1163],i<4?-174+116*i:-116+116*(i-4),i<4?-41:41); u.op.to(t3+.1,.8,1); return u; }); D.land("seven-battalions",t3+.1,"the seven militia boxes of chapter 1 stand there");
D.line(tAm,tDe-.4,"AMERICANS WHO WOULD FIGHT FOR THE KING",{ox:true,top:890,size:38,left:1190});
D.date(tDe,"DECEMBER 1780");
D.banner([1418,1172],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCw,until:tIt-.4,k:1.3,dx:0,dy:-88,id:"banner-cornwallis-reports"});
D.place(N6,{name:t96});
D.hide(col,tIt-.5,.5); thW.op.to(tIt-.5,.5,0); D.cam(tIt-.7,1.7,{x:1130,y:1392,s:.64,tilt:17,rot:-.8},"sine.inOut"); D.drift(tIt+1.1,8,{push:.03});
D.doc(tIt-.1,tSu-.1,{img:"doc_cornwallis_p498.jpg",pageW:1878,pageH:3218,xh:22,pitch:53,lines:4,textR:1740,crop:[560,552],scrollTo:[{t:P("c-3","by the defeat"),x:650,dur:.8}],cap:"Cornwallis to Clinton, 3 December 1780 · Correspondence (1859)",
  marks:[{rect:[650,608,1074,54],t:tSo,dur:2.9,id:"mark-disheartened"},{rect:[669,662,838,54],t:tWe,dur:2.3,id:"mark-assemble-100"}]});
[0,6,1,5,2,4].forEach((i,k)=>{ const t=[P("c-3","disheartened"),P("c-3","defeat"),P("c-3","Ferguson"),P("c-3","wrote"),P("c-3","whole district"),tWe][k]; D.hide(bat[i],t,.7); D.land("militia-gone-"+(k+1),t,"a militia box fades"); });
D.num(tHu,D.DUR-.5,Object.assign({n:"100",caption:"NINETY SIX DISTRICT",from:4000,to:100,lead:1.7,size:190,colour:"ox",id:"4000-to-100"},NUM));
D.cam(tSu-.4,2.4,{x:1140,y:1250,s:.66,tilt:16,rot:-.7},"sine.inOut"); D.drift(tSu+1.9,2.2,{push:.03}); N(N6).to(D.DUR-.5,.3,0); D.hide(bat[3],D.DUR-.5,.3);      // a clean map on the last frames: the next scene is cut in
D.num(t4k,D.DUR-.5,{n:"4,000+",caption:"IN THE SUMMER",size:120,right:110,top:470,rot:-1,id:"4000-in-summer"});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
