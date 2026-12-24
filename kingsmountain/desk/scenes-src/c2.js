/* c2 = chapter 6, second half: c-4..c-5 on the east sheet (Charlotte -> the Cowpens -> Guilford -> Yorktown); ends on the CHAPTER SEVEN card over the mountains. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain", CP="cowpens", GC="guilford_courthouse", YT="yorktown";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1470,y:1145,s:1.08,tilt:11,rot:-.3}, breathe:false});
for(const k of ["charlotte","charleston","philadelphia","new_york","yorktown","guilford_courthouse"]) D.place(k).nm.v0=0;   // sparse names
/* shared local helpers (as d0, r3). lift: the box is drawn ABOVE the night, torch and rain layers, on the spot of its map box, so red stays red and navy stays navy */
const SCR=document.querySelector("#scr"), lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.cssText="margin:0;left:0;top:0;transform-origin:0 0"; SCR.insertBefore(e,SCR.firstChild); u.b.style.visibility="hidden";
  D.always(t=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter=`brightness(${(1-.12*D.nightT.at(t)).toFixed(3)})`; }); return u; };
const plainUnit=D.unit; D.unit=(...a)=>lift(plainUnit(...a));                                                       // every box of this scene, D.column's too
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="50px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
const cdoc=D.doc; D.doc=(...a)=>CAP(cdoc(...a));
const N=(k)=>D.place(k).nm;
const SRC=(it)=>{ const e=it.el.querySelector(".c"); e.style.fontSize="40px"; return it; };   // the source line of a picture, readable on a phone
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
/* the marker runs over the spoken words of a quote card (as in p2) */
const lit=(T)=>{ const e=[...document.querySelectorAll(".lit")].filter(x=>!x.on).slice(0,T.length); e.forEach((x,i)=>{ x.on=1; const v=D.track(0).to(T[i][0],T[i][1],100,"power1.inOut"); x.style.background="linear-gradient(rgba(255,205,40,.5),rgba(255,205,40,.5)) no-repeat 0 60%/0% 78%"; D.always(t=>{ x.style.backgroundSize=v.at(t).toFixed(1)+"% 78%"; }); D.land("quote-mark-"+x.textContent.slice(0,14),T[i][0],"marker on the quote"); }); };
/* a small crossed-swords battle mark (the sheet's own painted symbol) set down like a box */
const battle=(p,t,until,id)=>{ const u=plainUnit("blue",p,{hidden:true}); u.b.className=""; u.b.style.cssText="position:absolute;left:-46px;top:-46px;width:92px;height:92px"; u.b.innerHTML='<img src="assets/pl_battle_l122'+'.png" alt="" style="width:92px;height:auto;display:block;filter:drop-shadow(0 4px 5px rgba(0,0,0,.6))">'; D.drop(u,t,{id,what:"battle mark set down"}); if(until!=null) D.hide(u,until); return u; };

/* ---- c-4 the three months, the year ---- */
const tRb=P("c-4","rebuild"), tGr=P("c-4","Greene took"), tJa=W("c-4","January"), tCp=P("c-4","Cowpens"), tNi=P("c-4","nine hundred"), tTa=P("c-4","Tarleton's force"), tDe=P("c-4","destroyed"), tMa=W("c-4","March"), tGc=P("c-4","Guilford"), tCo=P("c-4","Cornwallis won"), tFi=P("c-4","won the field"), tQu=P("c-4","a quarter"), tMd=P("c-4","He marched"), tVi=P("c-4","Virginia"), tYo=P("c-4","Yorktown"), tSu=P("c-4","surrendered"), tNt=P("c-4","nineteenth"), tOne=P("c-4","one year"), tKm=P("c-4","Kings Mountain"), t5=P("c-5","The British");
N("charlotte").v0=1; D.date(0,"DECEMBER 1780"); D.drift(0,4.6,{push:.05});
const am=[-114,0,114].map(x=>{ const u=D.unit("blue",[1486,1250],{hidden:true}); u.pos=AIR.spot([1486,1250],x,0); return u; }); AIR.show(am,tRb,"the-americans-rebuild");
D.banner([1482,1112],{side:"blue",name:"Greene",portrait:"greene_head.png",pennant:null,t:tGr,until:tJa-.2,k:1.4});
D.date(tJa,"JANUARY 1781");
D.cam(tJa-.3,1.8,{x:1420,y:1170,s:1.2,tilt:10,rot:-.2},"sine.inOut"); D.drift(tJa+1.6,4.6,{push:.05});
AIR.to(am[0],tCp-.6,1.8,AIR.spot([1420,1214],0,0));
battle([1394,1170],tCp,tMa-.4,"battle-mark-cowpens"); D.tag(CP,"THE COWPENS",{t:tCp,dx:-625,dy:-40,size:52,rot:-1,until:tMa-.4});
D.slip(tNi,tTa-.2,"WHERE THE 900 WERE CHOSEN",{right:110,bottom:120,size:56});
const uT=D.unit("red",[1358,1212],{t:tTa,id:"tarletons-force"}); D.tag(uT,"TARLETON’S FORCE",{t:tTa,dx:-672,dy:-28,size:44,rot:0,until:tMa-.4,id:"tag-tarleton"}); uT.op.to(tDe+.1,.6,0); uT.sc.to(tDe+.1,.6,.5); D.land("tarleton-destroyed",tDe,"the red box is gone"); D.slip(tDe,tMa-.4,"DESTROYED",{right:110,bottom:120,size:66,ox:true});
/* Guilford: four red boxes, one is lost = a quarter */
D.date(tMa,"MARCH 1781");
D.cam(tMa-.5,2.2,{x:1600,y:1110,s:1.05,tilt:12,rot:-.3},"sine.inOut"); D.drift(tMa+1.8,3.6,{push:.05});
/* the Americans stand at the courthouse; the red army comes up from the south-west, west of Charlotte, and TAKES the ground there */
AIR.to(am[1],tMa-1.0,1.4,AIR.spot(GC,-58,-98)); AIR.to(am[2],tMa-1.0,1.4,AIR.spot(GC,58,-98)); D.hide(am[0],tMa-.2,.4);
const RG=[[1442,1400],[1440,1300],[1436,1210],[1440,1130],[1470,1100],[1500,1096]], SG=D.track(0), rg=[0,1,2,3].map(()=>D.unit("red",[1442,1400],{hidden:true})); AIR.file(rg,RG,SG); AIR.show(rg,tMa,"the-red-army-comes","four red boxes march on Guilford",0); SG.to(tMa-.1,tCo-tMa,D.path(RG).L,"sine.inOut");
/* on "won the field" blue gives way to the north-east and red closes round the courthouse */
[[60,86],[-118,-4],[-56,86],[-172,86]].forEach((o,i)=>AIR.to(rg[i],[tCo-.45,tCo-.3,tCo-.2,tCo-.1][i],tFi-tCo+.3,AIR.spot(GC,o[0],o[1])));
AIR.to(am[1],tCo+.05,tFi-tCo+.5,AIR.spot([1712,958],-57,0)); AIR.to(am[2],tCo-.15,tFi-tCo+.5,AIR.spot([1712,958],57,0)); D.land("red-at-the-courthouse",tFi,"the red boxes stand at Guilford Courthouse, the blue ones leave it");
D.place(GC,{name:tGc}); D.pin(GC,"red",{t:tGc,k:1.4,until:tMd+1,id:"pin-guilford"});
D.banner([1404,1078],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCo,until:tMd-.1,k:1.4});
D.hide(am.slice(1),tMd-.2,.6);
D.slip(tFi,tMd-.3,"HE WON THE FIELD",{right:110,bottom:230,size:56}); D.slip(tQu,tMd-.3,"AND LOST A QUARTER OF HIS ARMY",{right:110,bottom:120,size:50,ox:true}); D.hide(rg[3],W("c-4","quarter"),.4); D.land("one-box-in-four",W("c-4","quarter"),"one red box of four is gone");
/* to Virginia, by the coast (Wilmington), as he really went */
const RY=[[1573,1100],[1610,1140],[1661,1195],[1746,1262],[1790,1160],[1780,1050],[1795,1010],[1828,1000]], SY=D.track(0), go3=[rg[0],rg[2],rg[1]], was=go3.map(u=>u.pos); AIR.file(go3,[[1420,1040],[1500,1066]].concat(RY),SY); { const L0=D.path([[1420,1040],[1500,1066]].concat(RY)).L, f=go3.map(u=>u.pos); go3.forEach((u,i)=>{ u.pos=was[i]; AIR.to(u,tMd-.1+[0,.15,.3][i],.8,f[i]); }); SY.v0=D.path([[1420,1040],[1500,1066],[1573,1100],[1610,1140]]).L-46; SY.to(tMd-.1,tYo-tMd+.9,L0,"sine.inOut"); }
D.thread(RY,tMd,tYo-tMd+.6,{ease:"sine.inOut",until:t5-.2});
D.cam(tMd-.2,3.4,{x:1740,y:1022,s:.86,tilt:14,rot:-.5},"sine.inOut"); D.drift(tMd+3.2,7.8,{push:.05});
D.place("charlotte").nm.to(tJa+.2,.4,0); N(GC).to(tVi+1,.5,0);
D.place(YT,{name:tYo}); D.pin(YT,"red",{t:tYo,k:1.5,until:t5-.2,id:"pin-yorktown"}); D.land("they-lay-down-their-arms",tSu,"the red boxes go"); D.hide(go3,tSu+.2,.8);
D.date(tNt,"19 OCTOBER 1781");
D.line(tOne,t5-.25,"ONE YEAR AND TWELVE DAYS",{top:905,size:82,spacing:10,slam:true});
battle(KM,tKm,t5-.2,"battle-mark-kings-mountain"); D.tag(KM,"KINGS MOUNTAIN",{t:tKm,dx:-250,dy:-125,size:52,rot:0,until:t5-.2,id:"kings-mountain-a"});

/* ---- c-5 Clinton, Jefferson, the mountains ---- */
const tSir=P("c-5","Sir Henry"), tLk=P("c-5","looked back"), tPl=P("c-5","the place"), tK2=P("c-5","Kings Mountain"), tF1=P("c-5","the first link"), tCh=P("c-5","chain"), tTo=P("c-5","total loss"), tJe=P("c-5","Thomas Jefferson"), tCa=P("c-5","called it"), tTh=P("c-5","that turn"), tTi=P("c-5","of the tide"), tMe=P("c-5","The men"), tYet=P("c-5","none of"), tHo=P("c-5","gone home"), tAn=P("c-5","And home"), wEnd=P("c-5","turns")+.6;
D.cam(t5-.3,2.6,{x:1390,y:1180,s:1.0,tilt:12,rot:-.3},"sine.inOut"); D.drift(t5+2.3,13,{push:.05}); D.place(YT).nm.to(t5-.3,.4,0);
SRC(D.picture(tSir,tJe-.35,{img:"clinton_oval.jpg",cap:"SIR HENRY CLINTON",credit:"F. Bartolozzi, 1780<br>Metropolitan Museum",w:430,h:500,left:90,top:190,rot:-1.2,focus:"50% 45%",kenburns:{from:[1.0,0,0],to:[1.06,0,0]}}));
D.date(tLk,"AFTER THE WAR");
battle(KM,tPl,null,"battle-mark-kings-mountain-2"); D.ring(KM,tPl,{w:220,h:150,until:tF1-.2,id:"ring-the-place"}); D.tag(KM,"KINGS MOUNTAIN",{t:tK2,dx:70,dy:-40,size:58,rot:-1,until:tF1-.2,id:"kings-mountain-b"});
D.quote(tF1,tJe-.35,{text:"“… the <i class=\"lit\">first Link of a Chain of Evils</i> that <i class=\"lit\">followed each other in regular Succession</i> until they at last ended in the <i class=\"lit\">total loss of America.</i>”",by:"SIR HENRY CLINTON<br>BRITISH COMMANDER IN CHIEF<br>WRITTEN AFTER THE WAR",left:650,top:240,width:1000,size:70,id:"quote-clinton"}); lit([[P("c-5","first link"),1.6],[P("c-5","followed"),2.2],[tTo,1.2]]);
SRC(D.picture(tJe,tMe-.3,{img:"jefferson_trumbull.jpg",cap:"THOMAS JEFFERSON",credit:"John Trumbull, 1788<br>Metropolitan Museum",w:460,h:330,right:110,top:70,rot:1.2,focus:"50% 22%",kenburns:{from:[1.0,0,0],to:[1.05,0,0]}}));
D.doc(tCa,tMe-.2,{img:"doc_jefferson_campbell_18221110.jpg",pageW:1740,pageH:2438,xh:22,pitch:74,lines:3,textR:1640,crop:[560,1092],scrollTo:[{t:tTi+.08,x:140,dur:.32}],cap:"Jefferson to John Campbell, 10 November 1822 · Library of Congress",
  marks:[{rect:[1355,1168,222,64],t:tTh,dur:.25,id:"mark-that-turn"},{rect:[178,1243,432,66],t:P("c-5","tide"),dur:.9,id:"mark-of-the-tide"}]});
D.date(tMe,"OCTOBER 1780");
D.cam(tMe-.4,3.0,{x:1375,y:1120,s:1.12,tilt:11,rot:-.2},"sine.inOut");
const hm=[0,-114,114].map(x=>{ const u=D.unit("blue",[1433,1222],{hidden:true}); u.pos=AIR.spot([1433,1226],x,0); return u; }); AIR.show(hm,tMe,"the-men-who-had-done-it");
D.ring(KM,tYet,{w:200,h:130,until:tHo-.2,id:"ring-they-did-not-know"});
AIR.to(hm[1],tHo-.2,4.0,AIR.spot([1345,1035],-150,10)); AIR.to(hm[0],tHo+.15,4.0,AIR.spot([1345,1035],0,-60)); AIR.to(hm[2],tHo+.5,4.0,AIR.spot([1345,1035],150,-20)); D.land("they-go-home",tHo,"the blue boxes go home over the mountains");
D.thread([[1433,1170],[1400,1120],[1372,1060],[1345,1000]],tHo,4,{colour:"blue",w:6}); 
D.cam(tAn-.3,D.DUR-tAn+.3,{x:1340,y:1060,s:1.2,tilt:10,rot:0},"sine.inOut");
D.date(wEnd+.1,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER SEVEN",kickerT:wEnd+.15,title:"THE MEN WHO<br>WENT HOME",size:130,darkFrom:wEnd-.4,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
