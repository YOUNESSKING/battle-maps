/* c1 = chapter 6, first half: c-1..c-3 on the carolinas sheet (the desk corner, Charlotte, Winnsboro, Ninety Six). */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain", CH="charlotte", WI="winnsboro", N6="ninety_six";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:-760,y:900,s:.46,tilt:14,rot:1.4}, breathe:false, pages:[["doc_draper_p204.jpg",-760,-520,7],["doc_draper_p177.jpg",-520,2260,5],["doc_draper_p169.jpg",-1760,1180,-4]]});
for(const k of ["sycamore_shoals","yellow_mountain_gap","jonesborough","quaker_meadows","gilbert_town","cowpens","salisbury","hillsborough","waxhaws_name","blue_ridge","river_catawba","river_yadkin","river_broad","salem","bethabara","camden"]) D.place(k).nm.v0=0;   // sparse names
D.place("salem").op.v0=0;
const NUM={right:110,top:110};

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
const RW=[[1500,893],[1455,902],[1403,910],[1352,928],[1326,990],[1335,1060],[1372,1120],[1392,1190],[1376,1262]], col=D.column(["r","r","r","r"],RW,{gap:92}); const at0=.29; col.march(0,0,at0);
D.banner([1290,862],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCo,until:t2+.5,k:1.4});
col.units.forEach((u,i)=>D.drop(u,tArm+.12*i,{id:i?null:"main-british-army"}));
D.thread([[1420,770],[1440,690],[1490,600],[1540,500]],tNo-.2,1.4,{w:8,until:tRu-.2}); D.slip(tNo,tRu-.3,"ABOUT TO MARCH NORTH",{right:110,bottom:130,size:58});
D.date(tTen,"10 OCTOBER 1780");
D.slip(tRu,t2-.1,"A RUMOUR",{right:110,bottom:130,size:66});
D.pin(KM,"brass",{t:tFe,k:1.5,until:t2+.3,id:"pin-the-ridge"});
D.tag(KM,"FERGUSON ROUTED",{t:tRo,dx:-425,dy:62,size:46,rot:0,until:t2+.3,id:"routed"}); D.tag(KM,"AND KILLED",{t:tKi,dx:-425,dy:146,size:46,rot:0,colour:"ox",until:t2+.3,id:"killed"});

/* ---- c-2 back to the south ---- */
const tGv=P("c-2","gave up"), tTu=P("c-2","turned back"), tRain=P("c-2","rained"), tRec=P("c-2","recorded"), tNe=P("c-2","near"), tDs=P("c-2","destroyed"), tFv=P("c-2","a dangerous"), tCar=P("c-2","He was carried"), tEnd=P("c-2","At the end"), tWi=P("c-2","Winnsboro"), tSC=P("c-2","South Carolina"), tOff=P("c-2","off"), t3m=P("c-2","for three"), t3=P("c-3","But ground");
D.date(P("c-2","days"),"OCTOBER 1780");
D.cam(tGv-.3,2.6,{x:1440,y:1075,s:.8,tilt:15,rot:-.5},"sine.inOut"); D.drift(tGv+2.4,11.5,{push:.05});
col.march(tGv,tCar-tGv,.66,"sine.inOut"); D.land("the-army-leaves",tGv,"the red column leaves Charlotte"); const thW=D.thread(RW.slice(2),tTu,tEnd+1.6-tTu,{w:6,ease:"none"});
D.slip(tTu,tRec-.3,"HE TURNS BACK",{right:110,bottom:130,size:66});
D.rain(tRain-.4,tCar+.5); D.land("rain",tRain,"the rain is on the map");
D.doc(tRec,tCar-.1,{img:"doc_tarleton_p167.jpg",pageW:2164,pageH:2969,xh:24,pitch:79,lines:4,textR:1790,crop:[640,756],scrollTo:[{t:tNe+.12,x:96,dur:.35},{t:P("c-2","of supplies"),x:640,dur:.5},{t:tFv-.75,x:155,y:1688,dur:.65},{t:P("c-2","attacked"),x:500,dur:.7}],cap:"Banastre Tarleton, A History of the Campaigns of 1780 and 1781 (1787), p. 167",
  marks:[{rect:[1648,830,110,54],t:tNe,dur:.15,id:"mark-near"},{rect:[146,905,412,62],t:P("c-2","twenty")+.06,dur:.75,id:"mark-twenty-waggons"},{rect:[1000,830,628,54],t:tDs,dur:1.4,id:"mark-destroyed-or-left"},{rect:[205,1772,1390,62],t:tFv,dur:3.2,id:"mark-fever"}]});
D.cam(tCar-.4,2.4,{x:1420,y:1165,s:.8,tilt:15,rot:-.5},"sine.inOut"); D.drift(tCar+2.0,9,{push:.05});
D.banner(col.units[1],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCar,until:tSC+.8,k:1.3,dx:165,dy:30,id:"banner-carried-south"});
col.march(tCar,tWi-tCar-.2,1,"sine.inOut");
D.place(WI,{name:tWi}); D.pin(WI,"red",{t:tWi,k:1.4,until:t3+1,id:"pin-winnsboro"}); D.ring(WI,tSC,{w:250,h:170,until:tOff-.3,id:"ring-winnsboro"});
D.slip(tOff,t3-.2,"THE INVASION IS OFF",{right:110,bottom:240,size:64,ox:true}); D.slip(t3m,t3-.2,"FOR THREE MONTHS",{right:110,bottom:120,size:56});

/* ---- c-3 the real loss ---- */
const tAm=P("c-3","Americans"), tDe=P("c-3","December"), tCw=P("c-3","Cornwallis"), t96=P("c-3","Ninety Six"), tIt=P("c-3","It was"), tSo=P("c-3","so totally"), tWe=P("c-3","we could"), tHu=P("c-3","a hundred men"), tSu=P("c-3","In the summer"), t4k=P("c-3","four thousand");
D.cam(t3-.2,2.6,{x:1110,y:1190,s:.64,tilt:17,rot:-.8},"sine.inOut"); D.drift(t3+2.4,8.5,{push:.04}); D.place(CH).nm.to(t3,.5,0);
const bat=[[850,1180],[930,1145],[1010,1165],[1085,1210],[1110,1285],[1085,1365],[1000,1400]].map(p=>{ const u=D.unit("red",p,{hidden:true}); u.op.to(t3+.1,.8,1); return u; }); D.land("seven-battalions",t3+.1,"the seven militia boxes of chapter 1 stand there");
D.line(tAm,tDe-.4,"AMERICANS WHO WOULD FIGHT FOR THE KING",{ox:true,top:890,size:50});
D.date(tDe,"DECEMBER 1780");
D.banner(col.units[1],{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCw,until:tIt-.4,k:1.3,dx:165,dy:30,id:"banner-cornwallis-reports"});
D.ring(N6,t96,{w:250,h:180,until:tSo,id:"ring-ninety-six"});
D.hide(col,tIt-.5,.5); thW.op.to(tIt-.5,.5,0); D.cam(tIt-.7,1.7,{x:1130,y:1420,s:.64,tilt:17,rot:-.8},"sine.inOut"); D.drift(tIt+1.1,8,{push:.03});
D.doc(tIt-.1,tSu-.1,{img:"doc_cornwallis_p498.jpg",pageW:1878,pageH:3218,xh:22,pitch:53,lines:4,textR:1740,crop:[560,552],scrollTo:[{t:P("c-3","by the defeat"),x:650,dur:.8}],cap:"Cornwallis to Clinton, 3 December 1780 · Correspondence of Cornwallis, vol. 1 (1859)",
  marks:[{rect:[650,608,1074,54],t:tSo,dur:2.9,id:"mark-disheartened"},{rect:[669,662,838,54],t:tWe,dur:2.3,id:"mark-assemble-100"}]});
[0,6,1,5,2,4].forEach((i,k)=>{ const t=tSo+.8+.85*k; D.hide(bat[i],t,.7); D.land("militia-gone-"+(k+1),t,"a militia box fades"); });
D.num(tHu,D.DUR-.2,Object.assign({n:"100",caption:"NINETY SIX DISTRICT",from:4000,to:100,lead:1.7,size:190,colour:"ox",id:"4000-to-100"},NUM));
D.cam(tSu-.4,2.4,{x:1140,y:1250,s:.66,tilt:16,rot:-.7},"sine.inOut"); D.drift(tSu+1.9,2.2,{push:.03});
D.num(t4k,D.DUR-.2,{n:"4,000+",caption:"IN THE SUMMER",size:120,right:110,top:470,rot:-1,id:"4000-in-summer"});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
