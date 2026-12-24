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
/* the marker runs over the spoken words of a quote card (same yellow as the readings) */
const lit=(T)=>{ const e=[...document.querySelectorAll(".lit")].filter(x=>!x.on).slice(0,T.length); e.forEach((x,i)=>{ x.on=1; const v=D.track(0).to(T[i][0],T[i][1],100,"power1.inOut"); x.style.background="linear-gradient(rgba(255,205,40,.5),rgba(255,205,40,.5)) no-repeat 0 60%/0% 78%"; D.always(t=>{ x.style.backgroundSize=v.at(t).toFixed(1)+"% 78%"; }); D.land("quote-mark-"+x.textContent.slice(0,14),T[i][0],"marker on the quote"); }); };
const NUM={right:110,top:110}, ABOUT='<span style="display:block;font-size:58px;letter-spacing:10px;line-height:1.1">ABOUT</span>';

/* the last picture of p1 stands: the four officers at Ninety Six */
const RE=[[1772,472],[1710,472],[1655,470],[1600,464],[1521,470],[1440,545],[1310,690],[1165,800],[1130,960],[1085,1110],[1040,1246]], off=D.column(["r","r","r","r"],RE,{k:.75,gap:84}); off.units.forEach(u=>u.op.v0=1); off.march(0,0,1);
const th4=D.thread(RE,-9,1,{w:9}); N(BB).v0=1; N("ninety_six").v0=1; D.date(0,"5 NOVEMBER 1780");

/* ---- p-5 the men who stayed ---- */
const tMen=P("p-5","easier door"), t188=P("p-5","a hundred and eighty-eight"), tCo=P("p-5","militia colonel"), tEn=P("p-5","enlist"), tMost=P("p-5","Most of them"), tWat=P("p-5","watched"), tBf=P("p-5","Before beginning"), tAll=P("p-5","allowed to"), tGh=P("p-5","home"), t6=P("p-6","Which brings");
D.hide(off,.1,.5); th4.op.to(.1,.6,0); D.place("ninety_six").nm.to(.1,.4,0);
D.cam(.05,2.5,{x:1850,y:535,s:1.0,tilt:12,rot:-.3}); D.drift(2.6,17,{push:.05});
const G=[[1672,460],[1722,460],[1772,460],[1822,460],[1672,496],[1722,496],[1772,496],[1822,496]], red=G.map((p,i)=>D.unit("red",p,{t:tMen+.09*i,id:i?null:"the-men-who-stayed"}));
D.num(t188,tEn-.3,Object.assign({n:"188",caption:"HANDED TO THE CIVIL POWER",size:190,id:"188-civil-power"},NUM));
/* 188 of about 300: five boxes of the eight go, on the number, down to the printed road and south-west along it */
[[5,[[1690,540],[1640,563],[1607,570],[1573,600],[1535,628]]],[6,[[1735,540],[1680,556],[1640,563],[1607,570],[1573,600]]],[7,[[1775,540],[1700,553],[1650,562],[1607,570]]],[2,[[1790,530],[1720,551],[1656,560]]],[3,[[1822,525],[1760,550],[1705,553]]]].forEach(([i,p],k)=>{ D.move(red[i],p,t188+.06*k,3.0); D.hide(red[i],tCo+.1,.6); });
D.land("five-of-eight-led-away",t188,"five red boxes of eight are led away");
D.ring(BB,tCo,{w:230,h:260,until:tEn-.2,id:"ring-the-colonel-in-charge"});
D.slip(tEn,tBf-.72,"ENLIST AND GO FREE",{right:110,bottom:130,size:66});
const turn=[0,4].map((i,k)=>{ const t=[tMost,P("p-5","took it")][k], b=D.unit("blue",G[i],{hidden:true}); b.op.to(t-.06,.12,1); red[i].op.to(t,.12,0); b.sc.to(t-.06,.1,1.16).to(t+.06,.2,1); D.land("changes-side-"+(k+1),t,"a red box turns blue"); return b; });
turn.forEach((b,k)=>D.move(b,[[[1702,418],[1850,395]],[[1610,506],[1480,515]]][k],tWat-.1+.18*k,3.6,"sine.in")); D.land("they-leave",tWat,"the blue boxes go"); D.hide(turn,tWat+3.2,.5);
D.doc(tBf-.4,t6-.15,{img:"doc_moravians_p1576.jpg",pageW:2529,pageH:4124,xh:31,pitch:82,textR:2400,lines:4,crop:[762,1175],scrollTo:[{t:P("p-5","they were")-.5,x:930,dur:.45},{t:tGh-.22,x:190,dur:.4}],cap:"Salem diary, 8 November 1780 · Records of the Moravians, vol. 4 (1930)",
  marks:[{rect:[792,1342,776,72],t:tBf,dur:1.1,id:"mark-before-beginning-service"},{rect:[1602,1342,312,72],t:P("p-5","they were"),dur:.2,id:"mark-they-were"},{rect:[1946,1342,428,72],t:tAll,dur:.6,id:"mark-allowed-to-go"},{rect:[216,1422,872,68],t:tGh,dur:1.9,id:"mark-wash-their-clothes"}]});

/* ---- p-6 the number comes back ---- */
const tNum=P("p-6","the number"), tDe=W("p-6","December"), tGr=P("p-6","Nathanael Greene"), tTk=P("p-6","took command"), tWr=P("p-6","He wrote"), tA=P("p-6","All the prisoners"), tCb=P("p-6","Colonel Campbell"), tPa=P("p-6","paroled"), tFor=P("p-6","for three"), tEx=P("p-6","except about"), t130=P("p-6","a hundred and thirty"), tTh=P("p-6","Thus we"), tUp=P("p-6","upwards of"), tSix=P("p-6","six hundred"), t7=P("p-7","So that is");
D.hide([red[1]],t6,.5);
D.num(tNum,tWr-.2,{n:"600+",caption:"PRISONERS",ring:tNum+.06,rot:-1.2,top:110,id:"600-prisoners"});
D.date(tDe,"DECEMBER 1780"); D.cam(tDe-.4,2.8,{x:1580,y:852,s:.85,tilt:14,rot:-.4},"sine.inOut"); D.drift(tDe+2.5,20,{push:.05}); D.place(CH).nm.to(tDe+1.8,.4,1);
D.banner([1308,884],{side:"blue",name:"Greene",portrait:"greene_head.png",pennant:null,t:tGr,until:t7-.2,k:1.4});
D.slip(P("p-6","what had become"),tWr-.25,"WHAT HAD BECOME OF THEM?",{right:110,bottom:130,size:58});
const ga=[[1322,922],[1376,922]].map((p,i)=>D.unit("blue",p,{t:tTk+.18*i,id:i?null:"greene-takes-command"})); D.hide(ga,t7-.1,.5);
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
const H=G.map((p,i)=>D.unit("red",p,{t:tRe+.09*i,id:i?null:"the-rest"}));
D.line(tRe,a1-.3,"WHERE THE REST WENT",{top:150,left:1270,size:58,spacing:10});
D.slip(tPr,a1-.3,"NOT TO A PRISON",{right:110,top:330,size:60}); D.slip(tGv,a1-.3,"NOT TO A GRAVE",{right:110,top:450,size:60});
[[a1,"ESCAPED"],[a2,"SENT HOME"],[a3,"HANDED TO THE COURTS"],[a4,"CHANGED SIDES"]].forEach(([t,s],i)=>D.slip(t,tMl-.5,s,{right:110,top:290+116*i,size:60}));
D.move(H[4],[[1640,570],[1560,680]],a1-.1,2.4); D.hide(H[4],a1+1.8,.6); D.move(H[0],[[1560,462],[1430,430]],a2-.1,2.4); D.hide(H[0],a2+1.8,.6); D.move(H[5],[[1715,590],[1700,700]],a3-.1,2.4); D.hide(H[5],a3+1.8,.6);
const hb=D.unit("blue",G[1],{hidden:true}); hb.op.to(a4-.06,.12,1).to(tMl+.6,.4,0); H[1].op.to(a4,.12,0); D.land("one-changes-side",a4,"a red box turns blue");
[2,7,6,3].forEach((i,k)=>{ const t=[P("p-7","simply"),tMl,P("p-7","away"),tAnd][k]; H[i].op.to(t,.6,0); D.land("melts-away-"+(k+1),t,"a red box melts away"); });
D.ring([1747,478],tCt,{w:420,h:200,until:tMl-.3,id:"ring-the-catch"});
D.date(tBec-.2,null);
D.cam(tAnd-.2,4.4,{x:1450,y:850,s:.95,tilt:13,rot:-.4},"sine.inOut"); D.drift(tAnd+4.2,3.5,{push:.05});
const br=[[1455,889],[1503,895],[1551,899]].map((p,i)=>D.unit("red",p,{t:P("p-7","already done")+.15*i,id:i?null:"british-at-charlotte"}));
D.banner([1308,880],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tGen,until:null,k:1.4});
D.chapter(wEnd+.5,{kicker:"CHAPTER SIX",kickerT:wEnd+.15,title:"CORNWALLIS<br>TURNS BACK",size:130,darkFrom:wEnd-.4,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
