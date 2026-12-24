/* m2 = end of chapter 7, m-5 (the losers) on the carolinas sheet; ends on the CHAPTER EIGHT card with the camera on the ridge. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1500,y:790,s:.33,tilt:23,rot:-1.6}, breathe:false});
const SRC=(it)=>{ const e=it.el.querySelector(".c")||it.el.querySelector(".a"); e.style.fontSize="40px"; return it; };   // the source line of a picture or a quote, readable on a phone
const nm={}; for(const k of ["cowpens","winnsboro","camden","ninety_six","blue_ridge","river_catawba","river_broad","river_watauga","hillsborough"]){ nm[k]=D.place(k).nm; nm[k].v0=0; }   // sparse names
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
const tDp=P("m-5","Captain de"), tAl=P("m-5","Lieutenant Allaire"), tEn=P("m-5","ended their"), tNb=P("m-5","New Brunswick"), tTh=P("m-5","thousands of"), tAd=P("m-5","Allaire died"), t38=W("m-5","eighteen"), tDi=P("m-5","His diary"), tBu=P("m-5","But most"), tFa=W("m-5","farmers"), t83=W("m-5","seventeen"), tNC=P("m-5","North Carolina"), tAct=P("m-5","the Act"), tMa=P("m-5","Many of"), tHo=P("m-5","went home"), tBe=P("m-5","beside the"), tOne=P("m-5","one man"), tNe=P("m-5","never left"), tRi=W("m-5","ridge",2), wEnd=tRi+.55, END=D.DUR;
D.date(tDp,"1783");   // after the swing (cut at m-5 +0.5)

/* ---- into exile, off the north-east edge ---- */
D.cam(.1,2.6,{x:2010,y:520,s:.45,tilt:19,rot:-1},"sine.inOut"); D.drift(2.7,12,{push:.06});
const RT=[[1560,700],[1820,610],[2130,505],[2480,220],[2820,-60],[3300,-440]];
const SR={right:110,size:46}; D.slip(tDp,tBu-.3,"CAPTAIN DE PEYSTER",{...SR,top:640}); D.slip(tAl,tBu-.3,"LIEUTENANT ALLAIRE",{...SR,top:744,rot:.4});
D.thread(RT,tEn-.1,3.6,{until:tBu+.2});
const SX=D.track(0), out=[0,1,2,3,4,5,6].map(()=>D.unit("red",[1560,700],{hidden:true})), FX2=AIR.file(out,RT,SX); AIR.show(out.slice(0,2),tEn,"the-officers-go","two red boxes go north-east",0); AIR.show(out.slice(2),tTh,"other-exiles","more red boxes follow",0);
SX.to(tEn-.1,tDi+1.6-tEn,FX2.P.L*1.05,"sine.in"); D.hide(out,tDi+1.6,.6);
const ptr='<span style="display:inline-block;width:0;height:0;margin-left:18px;border-left:13px solid transparent;border-right:13px solid transparent;border-bottom:26px solid #8b1519;transform:rotate(48deg)"></span>';
D.slip(tNb,tBu-.3,"TO NEW BRUNSWICK"+ptr,{left:560,top:80,rot:-.6,size:52,id:"to-new-brunswick"});
D.slip(P("m-5","died on"),tBu-.3,"ALLAIRE DIED ON HIS FARM",{...SR,top:848,size:42,ox:true}); D.date(t38,"1838");
SRC(D.picture(tDi,tBu-.3,{img:"doc_draper_p510.jpg",cap:"ALLAIRE’S DIARY",credit:"Printed in Draper, 1881",w:430,h:560,left:110,top:210,rot:-1.4,tone:false,focus:"50% 22%",kenburns:{from:[1.0,0,0],to:[1.06,0,-1]}}));

/* ---- back to the upcountry ---- */
D.cam(tBu-.3,2.8,{x:1170,y:860,s:.6,tilt:17,rot:-.8},"sine.inOut"); D.drift(tBu+2.5,11,{push:.06});
/* local: a box loses its colour (a grey veil over the box, same size) */
const grey=(u,t,d)=>{ const v=document.createElement("div"); v.style.cssText="position:absolute;inset:0;background:#8d8674;opacity:0"; u.b.appendChild(v); D.always(q=>{ v.style.opacity=(.62*Math.max(0,Math.min(1,(q-t)/d))).toFixed(3); }); };
const HOME=[[880,850],[1000,1040],[1140,1120],[1510,930],[1100,940],[820,960]], O6=[0,1,2,3,4,5].map(i=>[-116+116*(i%3),i<3?-41:41]);
const rd=HOME.map((p,i)=>{ const u=D.unit("red",[1211,945],{hidden:true}), o=O6[[0,4,5,2,1,3][i]]; u.pos=AIR.spot([1211,948],o[0],o[1]); return u; }); AIR.show(rd,P("m-5","surrendered"),"the-men-who-surrendered",null,0);
D.pin(KM,"brass",{t:P("m-5","that ridge"),k:1.7,until:t83,id:"pin-that-ridge"});
rd.forEach((u,i)=>{ AIR.to(u,tFa-.2+[0,.2,.12,0,.45,0][i],1.9,AIR.spot(HOME[i],0,0)); }); D.land("farmers-again",tFa,"the red boxes spread over the upcountry");
D.slip(P("m-5","the same"),t83-.3,"THE SAME BACKCOUNTRY",{right:110,top:150,size:52});
D.date(tBu,"1780"); D.date(t83,"1783");
D.line(tAct,tOne-.5,"THE ACT OF PARDON AND OBLIVION",{top:165,size:56,spacing:7,ox:true}); D.line(tAct+.02,tOne-.5,"NORTH CAROLINA, 1783",{top:277,size:36,spacing:7,id:"north-carolina-1783"});
D.slip(tNC,tAct-.25,"NORTH CAROLINA",{right:110,top:150,size:56});
const tOb=W("m-5","Oblivion"); rd.forEach((u,i)=>grey(u,(i<3?tOb:tHo)-.1+.08*(i%3),1.2)); D.land("the-red-fades",tOb,"three red boxes lose their colour"); D.land("the-rest-fade",tHo,"the other three lose theirs");
AIR.show(HOME.map(p=>{ const u=D.unit("blue",p,{hidden:true}); u.pos=AIR.spot(p,116,0); return u; }),tBe,"the-neighbours","a blue box beside every one",.12);

/* ---- one man ---- */
D.slip(tOne,wEnd-.2,"ONE MAN",{right:110,top:150,size:72});
D.to(KM,tOne-.3,3.2,1.5,{dx:0,dy:70,tilt:8,rot:0,ease:"sine.inOut"});
D.pin(KM,"red",{t:tNe,k:1.9,id:"pin-one-man"}); D.ring(KM,tRi,{w:260,h:170,id:"ring-the-ridge"});
D.cam(tNe+.9,END-tNe-.9,{at:KM,s:2.1,tilt:8,rot:0},"sine.in"); D.date(wEnd+.1,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER EIGHT",kickerT:wEnd+.15,title:"A STONE<br>FOR THE ENEMY",size:130,darkFrom:wEnd-.3,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
