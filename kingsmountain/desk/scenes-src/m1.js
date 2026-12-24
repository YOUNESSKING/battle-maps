/* m1 = chapter 7 "The Men Who Went Home", m-1..m-4 on the east sheet: Campbell, Sevier, Shelby. Rocky Mills and the Overhill towns are approximate spots (scene-local px). */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain", GC="guilford_courthouse", ROCKY=[1777,874], NOP={pennant:null};
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1560,y:1010,s:.86,tilt:13,rot:-.4}, breathe:false});
const CAP=(d,t0)=>{ const c=d.el.querySelector(".cap"); c.style.lineHeight="1.1"; D.always(t=>{ const v=t<t0+1.3?"34px":"50px"; if(c.__v!==v){ c.__v=v; c.style.fontSize=v; } }); return d; };   // the source line at phone size (small only while the whole page is shown)
const SRC=(it)=>{ const e=it.el.querySelector(".c")||it.el.querySelector(".a"); e.style.fontSize="36px"; return it; };   // the source line of a picture or a quote, readable on a phone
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
const nm={}; for(const k of ["charlotte",GC,"yorktown","charleston","philadelphia","new_york"]){ nm[k]=D.place(k).nm; nm[k].v0=0; }   // sparse names: each arrives when the story uses it
const name=(k,t,t1)=>{ D.place(k,{name:t}); if(t1!=null) nm[k].to(t1,.3,0); };
/* local: raised lettering that lies on the country (moves with the map), dx/dy = left edge and top from the point */
const RS="0 1px 0 #d6c8a6,0 2px 0 #b9aa83,0 3px 0 #9b8b63,0 4px 0 #6c5d3d,0 5px 0 #3f3421,0 10px 14px rgba(0,0,0,.9),0 0 34px rgba(20,10,0,.95),0 0 70px rgba(20,10,0,.85)";
const raised=(p,text,o)=>{ const f=D.tag(p,text,Object.assign({rot:0},o)); Object.assign(f.c.style,{background:"none",boxShadow:"none",padding:"0",color:"#efe4c9",textShadow:RS,textAlign:"center",lineHeight:"1.12",letterSpacing:(o.sp==null?12:o.sp)+"px"}); return f; };
D.darkT.v0=.86; D.darkT.to(0,.36,0,"sine.inOut"); D.date(0,"1781");

/* ---- m-1 William Campbell ---- */
const tG=W("m-1","Guilford"), tDie=P("m-1","died of"), tAug=W("m-1","August"), tYo=W("m-1","Yorktown"), t35=W("m-1","thirty-five"), tCo=W("m-1","Congress"), tTk=W("m-1","thanked"), tBy=P("m-1","by name"), tOt=P("m-1","other colonels'"), tCr=W("m-1","crossed"), tFo=P("m-1","Forty years"), tIs=W("m-1","Isaac"), tCl=P("m-1","claimed in"), tAn=W("m-1","answered"), tSw=W("m-1","sworn"), tWh=P("m-1","which is"), tCh=P("m-1","The charge"), tNe=P("m-1","never proved"), t2=P("m-2","John");
const uC=D.unit("blue",[1448,1066],{hidden:true}); D.banner(uC,{side:"blue",name:"Campbell",portrait:null,...NOP,t:W("m-1","Campbell"),until:tCo-.5,k:1.3});
D.slip(P("m-1","fought"),tDie+.2,"NO LIKENESS OF HIM IS KNOWN",{right:110,top:150,size:46});
D.drift(0,4.2,{push:.04}); name(GC,tG,tYo-.2); D.pin(GC,"blue",{t:tG,k:1.6,until:tYo-.2,id:"pin-guilford"});
D.cam(tDie-.3,2.2,{x:1700,y:862,s:.86,tilt:13,rot:-.4},"sine.inOut"); D.move(uC,[[1580,950],[1722,850]],tDie-.2,1.9,"sine.inOut"); D.drift(tDie+1.9,5.4,{push:.05});
D.date(tAug,"AUGUST 1781"); D.pin(ROCKY,"red",{t:W("m-1","illness"),k:1.6,until:tCo-.4,id:"pin-virginia"});
name("yorktown",tYo,tCo-.3);
D.slip(t35,tTk-.4,"AGED 35",{right:110,top:150,size:64});
D.date(tTk,"NOVEMBER 1780");   // after AGED 35 has left: he was 35 in August 1781
CAP(D.doc(tCo-.75,tFo-.15,{img:"doc_jcc18_p1048.jpg",pageW:2700,pageH:3977,full:true,hold:.95,xh:46,pitch:94,lines:5,w:1720,crop:[245,2672],textR:2420,cap:"Journals of the Continental Congress, 13 November 1780",
  marks:[{rect:[1471,2963,612,74],t:tBy,dur:.55,id:"mark-colonel-campbell"},{rect:[712,2871,1701,72],t:tOt,dur:1.2,id:"mark-struck-names-1"},{rect:[291,2963,1158,74],t:tCr,dur:.7,id:"mark-struck-names-2"}]}),tCo-.75);
{ const h=document.querySelectorAll(".doc .hl"); for(const i of [1,2]) h[i].style.background="rgba(200,40,30,.26)"; }   // struck-through names in red, the name that stayed in the yellow marker
D.date(tFo,"1823");
D.cam(tFo-.3,2.4,{x:1440,y:930,s:.6,tilt:17,rot:-.7},"sine.inOut"); D.drift(tFo+2.1,8.4,{push:.05});
D.banner([1735,900],{side:"blue",name:"Campbell",portrait:null,...NOP,t:W("m-1","Campbell",2),until:t2-.4,k:1.3,id:"banner-campbell-b"});
D.banner([1125,915],{side:"blue",name:"Shelby",portrait:"shelby_head.png",...NOP,t:tIs,until:t2-.4,k:1.3});
D.slip(tCl,tCh-.2,"SHELBY’S CHARGE",{sub:"In print, forty years on",left:230,top:650,size:52});
D.thread([[1150,890],[1440,835],[1705,885]],tCl+.1,2.6,{colour:"red",w:6,until:tCh});
D.thread([[1705,905],[1440,945],[1150,915]],tAn,2.4,{colour:"blue",w:6,until:tCh}); D.land("the-family-answers",tAn,"a blue thread goes back");
D.slip(tSw,tCh-.2,"SWORN STATEMENTS",{left:1090,top:650,size:52});
D.slip(P("m-1","the last minutes"),tCh-.2,"THE LAST MINUTES",{left:230,top:822,size:46,rot:.4}); D.slip(P("m-1","old soldiers"),tCh-.2,"FROM OLD SOLDIERS",{left:1090,top:752,size:46,rot:.4}); D.slip(P("m-1","their words"),tCh-.2,"THEIR WORDS SURVIVE",{left:1090,top:848,size:46});
D.cam(tWh-.1,5.5,{x:1430,y:925,s:.68,tilt:15,rot:-.6},"sine.inOut");
D.line(tNe,t2-.3,"NEVER PROVED",{top:860,size:74,spacing:14,ox:true});

/* ---- m-2 John Sevier and the Cherokee ---- */
const tDe=P("m-2","In December")+.1, tRo=P("m-2","rode"), tChe=P("m-2","the Cherokee"), tOv=W("m-2","overmountain"), tWa=P("m-2","war parties"), tBr=W("m-2","British"), tEx=P("m-2","The expedition's"), tTo=P("m-2","to Governor"), tUp=P("m-2","upwards of"), tDs=W("m-2","destroyed"), tFr=P("m-2","The frontier"), tKm=P("m-2","Kings"), t3=P("m-3","In seventeen");
D.date(t2,"1780"); D.cam(t2-.4,2.3,{x:1310,y:1040,s:1.0,tilt:12,rot:-.3},"sine.inOut");
D.banner([1392,1052],{side:"blue",name:"Sevier",portrait:"sevier_head.png",...NOP,t:W("m-2","Sevier"),until:tUp-.5,k:1.3});
D.date(W("m-2","December"),"DECEMBER 1780");
const RD=[[1352,1062],[1290,1078],[1236,1094],[1180,1092]], SR0=D.track(0), col=[0,1,2].map(()=>D.unit("blue",[1352,1062])), FR=AIR.file(col,RD,SR0); D.land("sevier-rides",tRo,"blue boxes ride south-west"); SR0.to(tRo-.1,7.5,FR.P.L,"sine.inOut"); AIR.show(col,tRo,null,null,0); D.thread(RD,tRo,7.0,{colour:"blue",w:5,until:tUp-.4});
D.cam(tRo+.1,3.6,{x:1236,y:1094,s:1.12,tilt:11,rot:-.2},"sine.inOut"); D.drift(tRo+3.8,5,{push:.03});
const town=(p,t)=>{ const f=D.tag(p,'<svg width="46" height="40" viewBox="0 0 46 40"><path d="M4 20 L23 4 L42 20 V37 H4Z" fill="#d9c79c" stroke="#2a1c0d" stroke-width="3"/><path d="M19 37 V25 H27 V37" fill="#2a1c0d"/></svg>',{t,dx:-23,dy:-20,rot:0,id:"town"}); f.c.style.background="none"; f.c.style.boxShadow="none"; f.c.style.padding="0"; return f; };
const TW=[[1127,1131],[1151,1112],[1176,1127],[1203,1118],[1228,1134],[1190,1150]], tw=TW.map((p,i)=>town(p,tChe+.0+(i?.1*i:0))); window.LAND.splice(-5,5);   // one landing for the six symbols
raised([1177,1160],"THE CHEROKEE<br>OVERHILL TOWNS",{t:tChe,dx:-330,dy:28,size:54,until:tUp-.4});
D.ring("jonesborough",tOv,{w:260,h:150,until:tWa-.1,id:"ring-the-settlements"});
D.thread([[1215,1108],[1270,1062],[1325,1046]],tWa,1.8,{colour:"red",w:6,until:tEx+.4}); D.land("war-parties",tWa,"a red thread toward the settlements");
D.slip(tBr,tEx-.2,"ENCOURAGED BY THE BRITISH",{right:110,top:910,size:46});
D.cam(tEx-.1,3.2,{x:1300,y:1112,s:1.12,tilt:11,rot:-.2},"sine.inOut"); D.drift(tEx+3.2,7.4,{push:.05});
D.slip(tTo,tUp-.35,"TO GOVERNOR JEFFERSON",{sub:"The expedition’s report",right:110,top:880,size:52});
SRC(D.quote(tUp,tFr-.15,{text:"“… upwards of <em>One thousand Houses,</em> <span class=\"q2\">and not less than <em>fifty thousand Bushels of Corn</em> …”</span>",by:"ARTHUR CAMPBELL<br>TO GOVERNOR JEFFERSON<br>15 JANUARY 1781",left:1010,top:200,width:660,size:70,id:"quote-arthur-campbell"}));
{ const e=document.querySelector(".q2"), t=P("m-2","and not"); D.always(q=>{ e.style.opacity=Math.max(0,Math.min(1,(q-t+4/30)*7.5)).toFixed(3); }); D.land("quote-second-half",t,"the second half of the quotation"); window.PAPER.push(t); }
/* plain fire marks: a flame over each town, then the town stays charred */
const fl=TW.map((p,i)=>{ const t=tDs+.12*i, f=D.tag(p,'<svg width="44" height="56" viewBox="0 0 44 56"><path d="M22 2 C30 16 41 24 39 38 C37 50 29 54 22 54 C13 54 4 48 5 36 C6 27 13 26 14 16 C19 20 20 24 20 28 C24 22 24 12 22 2Z" fill="#d8481c" stroke="#5a1408" stroke-width="2.5"/><path d="M22 28 C27 35 31 38 30 44 C29 50 26 52 22 52 C17 52 14 49 14 44 C14 38 19 37 22 28Z" fill="#ffc64a"/></svg>',{t,dx:-22,dy:-60,rot:0,id:"fire-mark",until:t3-.1+.05*i}); f.c.style.background="none"; f.c.style.boxShadow="none"; f.c.style.padding="0"; return f; }); window.LAND.splice(-5,5);
D.always(t=>tw.forEach((f,i)=>{ const u=Math.max(0,Math.min(1,(t-tDs-.12*i)/1.2)); f.c.firstChild.style.filter=`brightness(${(1-.55*u).toFixed(3)}) saturate(${(1-.8*u).toFixed(3)})`; }));
D.hide(col,tUp-.4,.4);
D.cam(tFr-.3,2.2,{x:1300,y:1120,s:.9,tilt:13,rot:-.3},"sine.inOut"); D.pin(KM,"brass",{t:tKm,k:1.6,until:t3+.8,id:"pin-km-riflemen"}); D.tag(KM,"KINGS MOUNTAIN",{t:tKm+1/30,dx:30,dy:40,size:46,rot:-1,until:W("m-2","itself")+.3,id:"km-riflemen"});
D.cam(W("m-2","itself")-.4,2.6,{x:1200,y:1118,s:1.2,tilt:10,rot:0},"sine.inOut");
D.hide(tw,t3+.5,.5);

/* ---- m-3 Franklin, Tennessee ---- */
const t84=t3+W("m-3","seventeen")-t3, tCf=P("m-3","called Franklin"), tMs=P("m-3","made Sevier"), tRe=W("m-3","rebellion"), t88=W("m-3","seventeen",2), tAr=P("m-3","arrested for"), tNt=P("m-3","never tried"), tEi=P("m-3","Eight years"), tEn=W("m-3","entered"), tTn=W("m-3","Tennessee"), tFg=P("m-3","first governor"), tSix=P("m-3","six terms"), tJs=P("m-3","John Sevier"), t4=P("m-4","Isaac");
D.date(t84,"1784"); D.cam(t3-.2,2.6,{x:1330,y:1030,s:1.02,tilt:12,rot:-.3},"sine.inOut"); D.drift(t3+2.4,11.5,{push:.05});
[[1298,1002],[1374,1002],[1298,1072]].forEach((p,i)=>{ const u=D.unit("blue",p,{t:W("m-3","settlers")+.15*i,id:i?null:"the-settlers",type:"plain",k:.8}); D.hide(u,tCf-.4,.3); });
const fkl=raised([1330,1010],"THE STATE OF<br><span style='font-size:1.55em'>FRANKLIN</span>",{t:tCf,dx:-620,dy:-160,size:60,until:tTn-.5,id:"state-of-franklin"});
D.banner([1432,1062],{side:"blue",name:"Sevier",portrait:"sevier_head.png",...NOP,t:W("m-3","Sevier"),until:t4-.3,k:1.3,id:"banner-sevier-b"});
const SR={right:110,size:56}, SL={left:110,size:56};   // SL: bottom left, off the painted Charlotte
 D.slip(tRe,t88-.3,"“REBELLION”",{...SL,top:790,sub:"North Carolina’s answer"});
D.date(t88,"1788"); D.slip(tAr,tEi-.2,"ARRESTED FOR TREASON",{...SL,top:790,ox:true}); D.slip(tNt,tEi-.2,"NEVER TRIED",{...SL,top:906,rot:.5});
D.date(tEi,"1796"); D.cam(tEi-.2,3.4,{x:1240,y:1030,s:.74,tilt:15,rot:-.6},"sine.inOut"); D.drift(tEi+3.2,6.2,{push:.05});
D.pin("jonesborough","blue",{t:tEn,k:1.5,until:t4-.2,id:"pin-the-union"});
raised([1170,1060],"TENNESSEE",{t:tTn,dx:-420,dy:-20,size:104,sp:20,until:t4-.3,id:"tennessee"});
D.slip(tFg,t4-.2,"FIRST GOVERNOR",{...SL,top:790}); D.slip(tSix,t4-.2,"SIX TERMS",{...SL,top:906,rot:.5});

/* ---- m-4 Isaac Shelby ---- */
const tMo=P("m-4","moved to"), tKy=W("m-4","Kentucky"), t92=W("m-4","seventeen"), tF4=P("m-4","first governor"), tTw=P("m-4","Twenty years"), tEl=P("m-4","elected him"), t13=W("m-4","eighteen"), t62=W("m-4","sixty-two"), tLe=P("m-4","led its"), tCa=W("m-4","Canada"), tBa=P("m-4","British army"), tTh=P("m-4","the River"), tTr=P("m-4","Two riflemen"), tRi=W("m-4","ridge"), tNs=P("m-4","two new"), END=D.DUR, OFF=P("m-5","And the")-.2;   // the build runs 0.55 s on (--post): the cards leave after "states", are gone before the assembly swing (cut at m-5 +0.5, 7 frames each side)

const uS=D.unit("blue",[1385,1000],{hidden:true}); D.banner(uS,{side:"blue",name:"Shelby",portrait:"shelby_head.png",...NOP,t:W("m-4","Shelby"),until:OFF,k:1.3,id:"banner-shelby-b"});
D.move(uS,[[1290,985],[1180,930],[1130,905]],tMo,1.9,"sine.inOut"); D.thread([[1385,1000],[1290,985],[1180,930],[1130,905]],tMo,1.9,{colour:"blue",w:6,until:tTw});
D.cam(t4-.3,3.0,{x:1190,y:920,s:.86,tilt:13,rot:-.4},"sine.inOut"); D.drift(t4+2.7,7.6,{push:.05});
const ky=raised([1130,905],"KENTUCKY",{t:tKy,dx:-330,dy:34,size:100,sp:20,until:t13-.3,id:"kentucky"});
D.date(t4-.2,null); D.date(t92,"1792"); D.slip(tF4,tTw-.2,"FIRST GOVERNOR",{...SR,top:150});
D.date(tTw,"1812"); D.slip(tEl,t13-.3,"ELECTED AGAIN",{...SR,top:150});
D.date(t13,"1813"); D.cam(t13-.3,3.2,{x:1270,y:610,s:.55,tilt:18,rot:-1},"sine.inOut"); D.drift(t13+2.9,5.6,{push:.05});
D.slip(t62,tTr-.3,"AGED 62",{size:72,left:110,top:830});
const NR=[[1268,880],[1282,700],[1300,500],[1350,360],[1376,318]], SV=D.track(0), vol=[0,1,2].map(()=>D.unit("blue",[1268,880])), FV=AIR.file(vol,NR,SV); AIR.show(vol,tLe,null,null,0); D.land("volunteers-go-north",tLe,"blue boxes go north"); SV.to(tLe-.1,tBa-tLe+.6,.92*FV.P.L,"sine.inOut"); D.thread(NR,tLe-.1,tBa-tLe+.4,{colour:"blue",w:6,until:tTr-.2,ease:"sine.inOut"});
D.tag("thames","UPPER CANADA",{t:tCa,dx:110,dy:-40,size:44,rot:0,until:tTr-.3});
const rb=D.unit("red",[1398,268],{t:tBa,id:"british-army-1813"}); D.hide(rb,tTh+.5,.5);
D.tag("thames","THE THAMES",{t:tTh,dx:110,dy:-152,size:58,rot:0,until:tTr-.3}); D.pin("thames","blue",{t:W("m-4","Thames"),k:1.5,until:tTr-.3,id:"pin-thames"});
D.hide(vol,tTr-.2,.4);
/* both men, one ridge */
D.cam(tTr-.5,1.8,{x:1318,y:985,s:.74,tilt:15,rot:-.5},"sine.inOut"); D.drift(tTr+1.3,END-tTr-1.3,{push:.05});
D.banner([1292,1062],{side:"blue",name:"Sevier",portrait:"sevier_head.png",...NOP,t:tTr,until:OFF,k:1.3,id:"banner-sevier-c"});
D.thread([[1130,905],[1180,1010],[1290,1125],[1433,1170]],P("m-4","from that"),1.1,{colour:"blue",w:6,until:OFF-.1}); D.thread([[1292,1062],[1360,1125],[1433,1170]],P("m-4","from that"),1.1,{colour:"blue",w:6,until:OFF-.1});
D.date(OFF,null);   // no slip rides along on the swing
D.pin(KM,"brass",{t:tRi,k:1.8,until:OFF,id:"pin-kings-mountain"}); D.tag(KM,"KINGS MOUNTAIN",{t:tRi+1/30,dx:30,dy:44,size:48,rot:-1,until:OFF});
D.slip(P("m-4","The first",1),OFF,"THE FIRST GOVERNORS",{left:110,size:56,top:790}); D.slip(tNs,OFF,"OF TWO NEW STATES",{left:110,size:56,top:906,rot:.5});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
