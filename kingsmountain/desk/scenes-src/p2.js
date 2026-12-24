/* p2 = chapter 5, second half: p-5..p-7 on the carolinas sheet; ends on the CHAPTER SIX card with the camera on Charlotte. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, BB="bethabara", CH="charlotte";
D.init({sheet:"sheet_nokey.jpg", home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1300,y:900,s:.395,tilt:20,rot:-1}, breathe:false});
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
/* the marker runs over the spoken words of a quote card (same yellow as the readings) */
const lit=(T)=>{ const e=[...document.querySelectorAll(".lit")].filter(x=>!x.on).slice(0,T.length); e.forEach((x,i)=>{ x.on=1; const v=D.track(0).to(T[i][0],T[i][1],100,"power1.inOut"); x.style.background="linear-gradient(rgba(255,205,40,.5),rgba(255,205,40,.5)) no-repeat 0 60%/0% 78%"; D.always(t=>{ x.style.backgroundSize=v.at(t).toFixed(1)+"% 78%"; }); D.land("quote-mark-"+x.textContent.slice(0,14),T[i][0],"marker on the quote"); }); };
const NUM={right:110,top:110}, ABOUT='<span style="display:block;font-size:58px;letter-spacing:10px;line-height:1.1">ABOUT</span>';

/* the last picture of p1 stands: the four officers at Ninety Six */
const RE=[[1611,446],[1606,486],[1572,512],[1510,522],[1440,562],[1310,690],[1165,800],[1130,960],[1085,1110],[1040,1246]], off=[0,1,2,3].map(()=>D.unit("red",[1611,480])); AIR.file(off,RE,D.track(D.path(RE).L));
const th4=D.thread(RE,-9,1,{w:9}); N(BB).v0=1; N("ninety_six").v0=1; D.date(0,"5 NOVEMBER 1780");

/* ---- p-5 the men who stayed ---- */
const tMen=P("p-5","easier door"), t188=P("p-5","a hundred and eighty-eight"), tCo=P("p-5","militia colonel"), tEn=P("p-5","enlist"), tMost=P("p-5","Most of them"), tWat=P("p-5","watched"), tBf=P("p-5","Before beginning"), tAll=P("p-5","allowed to"), tGh=P("p-5","home"), t6=P("p-6","Which brings");
D.hide(off,.1,.5); th4.op.to(.1,.6,0); D.place("ninety_six").nm.to(.1,.4,0);
D.cam(.05,2.5,{x:1850,y:535,s:1.0,tilt:12,rot:-.3}); D.drift(2.6,17,{push:.05});
/* eight boxes in two rows, spaced on the screen */
const C8=[1745,500], O8=[0,1,2,3,4,5,6,7].map(i=>[-171+114*(i%4),i<4?-40:40]), eight=(t,id)=>AIR.show(O8.map(o=>{ const u=D.unit("red",C8,{hidden:true}); u.pos=AIR.spot(C8,o[0],o[1]); return u; }),t,id,"eight red boxes at Bethabara",0);
const red=eight(tMen,"the-men-who-stayed");
D.num(t188,tEn-.3,Object.assign({n:"188",caption:"HANDED TO THE CIVIL POWER",size:190,mode:"fade",id:"188-civil-power"},NUM));
/* 188 of about 300: five boxes of the eight go together, on the number, down to the printed road and off to the south-west */
[2,3,5,6,7].forEach(i=>{ const o=O8[i]; AIR.to(red[i],t188,1.1,AIR.spot(C8,o[0]+30,o[1]+120),"sine.in"); AIR.to(red[i],t188+1.1,2.6,AIR.spot(C8,o[0]-330,o[1]+250),"sine.out"); D.hide(red[i],tCo+.1,.6); });
D.land("five-of-eight-led-away",t188,"five red boxes of eight are led away");
D.ring([1606,418],tCo,{w:190,h:150,until:tEn-.2,id:"ring-the-colonel-in-charge"});
D.slip(tEn,tBf-.72,"ENLIST AND GO FREE",{right:110,bottom:130,size:66});
const turn=[0,4].map((i,k)=>{ const t=[tMost,P("p-5","took it")][k], b=D.unit("blue",C8,{hidden:true}); b.pos=AIR.spot(C8,O8[i][0],O8[i][1]); b.op.to(t-.03,.06,1); red[i].op.to(t-.03,.06,0); D.land("changes-side-"+(k+1),t,"a red box turns blue"); return b; });
AIR.to(turn[0],tWat-.1,1.0,AIR.spot(C8,-171,-150),"sine.in"); AIR.to(turn[0],tWat+.9,2.6,AIR.spot(C8,330,-190),"sine.out"); AIR.to(turn[1],tWat-.1,3.4,AIR.spot(C8,-560,60)); D.land("they-leave",tWat,"the blue boxes go"); D.hide(turn,tWat+3.2,.5);
D.doc(tBf-.4,t6-.15,{img:"doc_moravians_p1576.jpg",pageW:2529,pageH:4124,xh:31,pitch:82,textR:2400,lines:4,crop:[762,1175],scrollTo:[{t:P("p-5","they were")-.5,x:930,dur:.45},{t:tGh-.22,x:190,dur:.4}],cap:"Salem diary, 8 November 1780 · Records of the Moravians, vol. 4 (1930)",
  marks:[{rect:[792,1342,776,72],t:tBf,dur:1.1,id:"mark-before-beginning-service"},{rect:[1602,1342,312,72],t:P("p-5","they were"),dur:.2,id:"mark-they-were"},{rect:[1946,1342,428,72],t:tAll,dur:.6,id:"mark-allowed-to-go"},{rect:[216,1422,872,68],t:tGh,dur:1.9,id:"mark-wash-their-clothes"}]});

/* ---- p-6 the number comes back ---- */
const tNum=P("p-6","the number"), tDe=W("p-6","December"), tGr=P("p-6","Nathanael Greene"), tTk=P("p-6","took command"), tWr=P("p-6","He wrote"), tA=P("p-6","All the prisoners"), tCb=P("p-6","Colonel Campbell"), tPa=P("p-6","paroled"), tFor=P("p-6","for three"), tEx=P("p-6","except about"), t130=P("p-6","a hundred and thirty"), tTh=P("p-6","Thus we"), tUp=P("p-6","upwards of"), tSix=P("p-6","six hundred"), t7=P("p-7","So that is");
D.hide([red[1]],t6,.5);
D.num(tNum,tWr-.2,{n:"600+",caption:"PRISONERS",ring:tNum+.06,rot:-1.2,top:110,id:"600-prisoners"});
D.date(tDe,"DECEMBER 1780"); D.cam(tDe-.4,2.8,{x:1580,y:852,s:.85,tilt:14,rot:-.4},"sine.inOut"); D.drift(tDe+2.5,20,{push:.05}); D.place(CH).nm.to(tDe+1.8,.4,1);
D.banner([1272,884],{side:"blue",name:"Greene",portrait:"greene_head.png",pennant:null,t:tGr,until:t7-.2,k:1.4});
D.slip(P("p-6","what had become"),tWr-.25,"WHAT HAD BECOME OF THEM?",{right:110,bottom:130,size:58});
const ga=[-57,57].map(x=>{ const u=D.unit("blue",[1349,922],{hidden:true}); u.pos=AIR.spot([1345,926],x,0); return u; }); AIR.show(ga,tTk,"greene-takes-command"); D.hide(ga,tWr-.45,.3);
D.doc(tWr,tTh-.15,{img:"doc_greene_washington_17801207_p7.jpg",pageW:1589,pageH:1945,xh:21,pitch:84,lines:3,full:true,hold:.75,textR:1530,crop:[400,372],cap:"Greene to Washington, 7 December 1780 · Library of Congress",
  scrollTo:[{t:tCb-.35,x:70,dur:.35},{t:P("p-6","others"),x:530,dur:.9},{t:tPa-.45,x:70,y:455,dur:.4},{t:P("p-6","in the militia"),x:530,dur:.9},{t:tFor-.35,x:70,y:532,dur:.35},{t:tEx-.5,x:380,dur:.5}],
  marks:[{rect:[430,446,1025,66],t:tA,dur:1.0,id:"mark-all-the-prisoners"},{rect:[92,533,1430,66],t:tCb,dur:2.1,id:"mark-dismissed"},{rect:[92,612,1430,68],t:tPa,dur:2.3,id:"mark-paroled-enlisted"},{rect:[92,690,580,68],t:tFor,dur:1.0,id:"mark-three-months"},{rect:[700,690,625,68],t:tEx,dur:1.4,id:"mark-except-130"}]});
D.num(t130,t7-.2,{n:ABOUT+"130",caption:"STILL PRISONERS",size:190,colour:"ox",right:110,top:110,rot:1.3,id:"about-130-left"});
D.quote(tTh,t7-.2,{text:"“Thus we have lost <i class=\"lit\">by the folly,</i> not to say any thing worse, <i class=\"lit\">of those who had them in charge</i> <i class=\"lit\">upwards of six hundred Men.</i>”",by:"GREENE TO WASHINGTON, 7 DECEMBER 1780",left:300,top:470,width:1320,size:70,id:"quote-greene"});
lit([[P("p-6","by the folly"),.7],[P("p-6","of those"),1.5],[tUp,1.2]]);
D.num(tSix,t7-.2,{n:"600+",caption:"PRISONERS",ring:tSix+.06,right:680,top:110,rot:-1.2,id:"600-again"});

/* ---- p-7 where the rest went ---- */
const tRe=P("p-7","the rest"), tPr=P("p-7","prison"), tGv=P("p-7","grave"), a1=P("p-7","escaped"), a2=P("p-7","sent home"), a3=P("p-7","handed to"), a4=P("p-7","changed sides"), tCt=P("p-7","catches"), tMl=P("p-7","melted away"), tAnd=P("p-7","And it"), tBec=P("p-7","Because"), tGen=P("p-7","general"), wEnd=P("p-7","Charlotte")+.65;
D.place(CH).nm.to(t7-.2,.3,0).to(tAnd+2.6,.5,1); D.cam(t7-.25,2.6,{x:1860,y:545,s:.95,tilt:12,rot:-.3},"sine.inOut"); D.drift(t7+2.4,13.5,{push:.04});
const H=eight(P("p-7","Most of them"),"the-rest-at-bethabara");
D.line(tRe,a1-.3,"WHERE THE REST WENT",{top:150,left:1270,size:58,spacing:10});
D.slip(tPr,a1-.3,"NOT TO A PRISON",{right:110,top:330,size:60}); D.slip(tGv,a1-.3,"NOT TO A GRAVE",{right:110,top:450,size:60});
[[a1,"ESCAPED"],[a2,"SENT HOME"],[a3,"HANDED TO THE COURTS"],[a4,"CHANGED SIDES"]].forEach(([t,s],i)=>D.slip(t,tMl-.5,s,{right:110,top:330+112*i,size:60}));
AIR.to(H[4],a1-.1,2.4,AIR.spot(C8,-520,130)); D.hide(H[4],a1+1.8,.6); AIR.to(H[0],a2-.1,2.4,AIR.spot(C8,-560,-30)); D.hide(H[0],a2+1.8,.6); AIR.to(H[5],a3-.1,2.4,AIR.spot(C8,-190,330)); D.hide(H[5],a3+1.8,.6);
const hb=D.unit("blue",C8,{hidden:true}); hb.pos=AIR.spot(C8,O8[1][0],O8[1][1]); hb.op.to(a4-.03,.06,1).to(tMl+.6,.4,0); H[1].op.to(a4-.03,.06,0); D.land("one-changes-side",a4,"a red box turns blue");
[2,7,6,3].forEach((i,k)=>{ const t=[P("p-7","simply"),tMl,P("p-7","away"),tAnd][k]; H[i].op.to(t,.6,0); D.land("melts-away-"+(k+1),t,"a red box melts away"); });
D.ring([1758,500],tCt,{w:480,h:230,until:tMl-.3,id:"ring-the-catch"});
D.date(tBec,"1780"); D.date(wEnd+.1,null);
D.cam(tAnd-.2,4.4,{x:1450,y:850,s:.95,tilt:13,rot:-.4},"sine.inOut"); D.drift(tAnd+4.2,3.5,{push:.05});
const br=[0,1,2,3].map(i=>{ const u=D.unit("red",[1455,889],{hidden:true}); u.pos=AIR.spot([1455,892],115*i,8*i); return u; }); AIR.show(br,P("p-7","already done"),"british-at-charlotte");
D.banner([1308,880],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tGen,until:null,k:1.4});
D.chapter(wEnd+.5,{kicker:"CHAPTER SIX",kickerT:wEnd+.15,title:"CORNWALLIS<br>TURNS BACK",size:130,darkFrom:wEnd-.4,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
