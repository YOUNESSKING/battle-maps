/* p1 = chapter 5, first half: p-1..p-4 on the carolinas sheet (Biggerstaff's -> the Catawba -> Bethabara -> Ninety Six). */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, QM="quaker_meadows", BB="bethabara";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1085,y:690,s:1.35,tilt:9,rot:0}, breathe:false, pages:[["doc_draper_p204.jpg",-760,-520,7],["doc_draper_p177.jpg",-520,2260,5],["doc_draper_p169.jpg",-1760,1180,-4]]});
for(const k of ["sycamore_shoals","yellow_mountain_gap","jonesborough","gilbert_town","cowpens","charlotte","salisbury","hillsborough","camden","winnsboro","waxhaws_name","blue_ridge","river_catawba","river_yadkin","river_broad"]) D.place(k).nm.v0=0;   // sparse names: only the places of this story
D.place("salem").nm.v0=0; D.place("salem").op.v0=0;
const ABOUT='<span style="display:block;font-size:58px;letter-spacing:10px;line-height:1.1">ABOUT</span>', NUM={right:110,top:110};

/* ---- p-1 the march: the column goes by distance ---- */
const t15=P("p-1","fifteenth"), tDi=W("p-1","diary"), tMv=P("p-1","Moved at"), tRn=P("p-1","through the"), tOur=P("p-1","Our march"), tWas=P("p-1","was thirty-two"), t32=P("p-1","thirty-two miles"), tAb=P("p-1","About one"), tPr=W("p-1","prisoners"), tMar=W("p-1","march",2), t2=P("p-2","By Allaire's"), tHu=P("p-2","a hundred in"), tNi=P("p-2","That night"), tFo=P("p-2","forded"), tCa=P("p-2","Catawba"), tRi=P("p-2","risen"), tPu=P("p-2","pursuit"), tSh=P("p-2","Shelby's men"), tSe=P("p-2","Sevier's"), tSC=P("p-2","South Carolinians"), tHm=P("p-2","went home"), tWi=P("p-2","Within days"), tHa=P("p-2","hardly more"), t3=P("p-3","On the twenty-third");
const RA=[[1150,850],[1100,790],[1058,738],[1064,690],[1090,640],[1112,602],[1120,582]], RB=[[1120,582],[1132,552],[1170,520],[1230,480],[1295,444],[1400,430],[1500,440],[1562,448]];
const th=D.thread(RA,tMv,t32-tMv+.2,{w:6,ease:"none"}), thB=D.thread(RB,tWi-.1,t3+3.0-tWi,{w:6,ease:"sine.inOut"});
const col=D.column(["b","r","r","r","r","b"],[RA,RB],{k:.95,gap:84}); col.units.forEach(u=>u.op.v0=1); const L=col.P.L, A=col.P.ends[0]/L;
/* four more guards walk beside the column: own helper, an offset from a point of the same path */
const S=D.track(0); const march=(t,d,to,e)=>{ col.march(t,d,to,e); S.to(t,d,to*L,e||"power1.inOut"); };
const guard=(lag,side)=>{ const u=D.unit("blue",[0,0],{k:.95}); u.walk=t=>{ const s=D.camAt(t).s, q=S.at(t)-lag*84/s, a=col.P.at(q-10), b=col.P.at(q+10), h=Math.hypot(b[0]-a[0],b[1]-a[1])||1, p=col.P.at(q); return [p[0]-(b[1]-a[1])/h*side*66/s, p[1]+(b[0]-a[0])/h*side*66/s]; }; u.pos=u.walk; return u; };
const go=(u,t,d,pts)=>{ const c=u.walk(t), p=D.path([[c[0]/2,c[1]/2]].concat(pts)), tr=D.track(0).to(t,d,p.L,"sine.inOut"); u.pos=x=>x<t?u.walk(x):p.at(tr.at(x)); };
const gd=[guard(1.5,-1),guard(3.5,-1),guard(1.5,1),guard(3.5,1)];
march(0,0,.235); march(tMv,t32-tMv+.2,A*.955,"none"); D.land("column-leaves",tMv,"the column moves off, by distance");
D.rain(-3,tPu+1.2); D.date(0,"OCTOBER 1780"); D.date(t15,"SUNDAY 15 OCTOBER 1780");
D.cam(.1,tMv+1.2,{x:1092,y:676,s:1.42},"sine.inOut"); D.drift(tMv+1.4,10,{push:.05});
D.doc(tDi,tHu+1.0,{img:"doc_draper_p511.jpg",lines:4,full:true,hold:.7,crop:[379,1082],textR:2430,cap:"Lt Anthony Allaire’s diary, 15 October 1780 · L. C. Draper, King’s Mountain and Its Heroes (1881)",
  scrollTo:[{t:tRn+.2,x:1100,dur:.8},{t:tWas-.12,x:379,dur:.35},{t:P("p-1","All the men")-.1,x:1055,dur:.6},{t:P("p-1","fasting")-.15,x:379,dur:.35},{t:tAb-1.1,x:640,y:1384,dur:.7},{t:tPr,x:1055,dur:1.2},{t:tMar-.15,x:379,dur:.35}],
  marks:[{rect:[2104,1234,322,62],t:tOur,dur:.45,id:"mark-our-march"},{rect:[429,1310,600,62],t:tWas+.06,dur:.7,id:"mark-thirty-two-miles"},{rect:[1077,1310,1350,62],t:P("p-1","All the men"),dur:2.3,id:"mark-worn-out"},{rect:[429,1386,84,60],t:P("p-1","fasting")+.06,dur:.2,id:"mark-worn-out-2"},{rect:[719,1536,1707,64],t:tAb,dur:2.4,id:"mark-one-hundred-escaped"},{rect:[430,1612,194,58],t:tMar+.06,dur:.25,id:"mark-march"}]});
D.num(t32,tPr-.5,Object.assign({n:"32",caption:"MILES",from:0,to:32,lead:3,size:190,id:"32-miles"},NUM));
D.num(tPr,tHu-.1,Object.assign({n:"600+",caption:"PRISONERS",size:190,id:"600-prisoners"},NUM));
/* a red box slips out of the column */
const u4=col.units[3], p4=u4.pos, tEs=W("p-1","escape"); { const e=D.track(0).to(tEs,1.6,1,"sine.in"); u4.pos=t=>{ const q=p4(Math.min(t,tEs)), a=e.at(t); return [q[0]+190*a,q[1]-60*a]; }; u4.op.to(tEs+.9,.7,0); D.land("a-prisoner-slips-away",tEs,"a red box leaves the column"); }

/* ---- p-2 the river ---- */
D.num(tHu,tRi-.4,Object.assign({n:ABOUT+"500",caption:"PRISONERS",size:190,id:"about-500"},NUM));
D.cam(tNi-.5,1.8,{x:1130,y:612,s:1.25,tilt:11,rot:0}); D.drift(tNi+1.4,5.6,{push:.05});
D.nightT.to(tNi,.9,.42).to(P("p-2","by morning")-.2,1.4,0);
march(tFo-.2,3.0,A+.085); D.land("the-ford",tFo,"the column crosses the river");
D.tag([1160,573],"CATAWBA RIVER",{t:tCa,dx:60,dy:44,size:48,rot:0,until:tSh-.8});
/* the river rises: a local widening of the painted river */
(function(){ const p=D.path([[881,653],[900,649],[921,643],[940,635],[953,622],[968,609],[985,600],[998,592],[1016,587],[1035,588],[1054,596],[1065,587],[1084,591],[1097,578],[1118,571],[1139,572],[1161,573],[1183,571],[1202,581],[1221,576],[1235,564],[1256,560],[1276,554],[1297,552],[1307,572],[1322,588],[1332,605],[1352,609],[1364,628],[1376,646],[1367,663],[1366,685],[1370,705],[1366,726],[1364,748],[1363,756],[1370,765],[1355,776],[1346,796],[1345,818],[1348,839],[1338,854],[1337,871],[1328,890],[1336,910],[1351,920],[1365,934],[1382,944],[1398,954],[1393,974],[1394,994],[1391,1011],[1394,1032],[1399,1053],[1391,1072],[1390,1093],[1394,1113],[1394,1135],[1389,1155],[1390,1157]]), sv=document.querySelector("#ov svg.th"), w=D.track(0).to(tRi,2.2,1,"sine.out").to(tHa,3,0), mk=(c,o)=>{ const e=document.createElementNS("http://www.w3.org/2000/svg","path"); for(const [k,v] of [["d",p.d],["fill","none"],["stroke",c],["stroke-linecap","round"],["opacity",o]]) e.setAttribute(k,v); sv.insertBefore(e,sv.firstChild); return e; }; const b=mk("#7fb0bd",.9), a=mk("#24474f",.8); D.always(t=>{ const q=w.at(t); a.style.strokeWidth=(q*22).toFixed(2); b.style.strokeWidth=(q*14).toFixed(2); a.style.display=b.style.display=q>0?"":"none"; }); })();
D.land("the-river-rises",tRi,"the river widens on the map");
D.slip(tRi,tSh-.4,"THE RIVER ROSE BEHIND THEM",{right:110,bottom:120,size:58});
D.ring([1120,574],tPu,{w:210,h:130,until:tSh-.4,id:"ring-the-ford"});
D.cam(tSh-.7,2.2,{x:1085,y:590,s:.9,tilt:14,rot:-.4}); D.drift(tSh+1.6,3.6,{push:.04});
go(gd[0],tSh,3.2,[[1060,500],[985,440],[905,392]]); go(gd[2],tSe,3.2,[[1040,560],[950,520],[860,450]]); go(gd[3],tSC,3.4,[[1140,650],[1150,740],[1120,835]]);
[[gd[0],"SHELBY’S MEN",tSh,45],[gd[2],"SEVIER’S MEN",tSe,-452],[gd[3],"SOUTH CAROLINIANS",tSC,45]].forEach(([u,s,t,dx])=>{ D.tag(u,s,{t,dx,dy:-28,size:42,rot:0,until:tWi+.1}); D.land("go-home-"+s.slice(0,5),t,"a blue box leaves for home"); D.hide(u,tWi+.3,.6); });
march(tWi-.1,t3+3.0-tWi,.985,"sine.inOut");
D.slip(tHa,t3-.35,"HARDLY MORE GUARDS THAN PRISONERS",{right:110,bottom:120,size:52});

/* ---- p-3 Bethabara ---- */
const tBe=W("p-3","Bethabara"), tMo=P("p-3","Moravians"), tDy=P("p-3","a diary"), tThis=P("p-3","This morning"), tBy=P("p-3","By a later"), t300=P("p-3","about three hundred"), tMo2=P("p-3","marched off"), tGo=P("p-3","already gone"), tRe=P("p-3","The rest"), tRec=P("p-3","a Moravian record"), tPl=P("p-3","placed like"), tNs=P("p-3","and nearly"), t4=P("p-4","Doctor Johnson");
D.date(W("p-3","twenty-third"),"23 OCTOBER 1780");
D.cam(tWi-.1,2.6,{x:1210,y:560,s:.85,tilt:14,rot:-.4},"sine.inOut"); D.cam(t3-.5,3.4,{x:1700,y:512,s:.9,tilt:13,rot:-.4},"sine.inOut"); D.drift(t3+3.0,17,{push:.05});
D.place(BB,{t:tBe}); D.place(QM).nm.to(t3+1,.5,0);
D.slip(tMo,tDy-.3,"A MORAVIAN VILLAGE",{right:110,bottom:110,size:52});
D.picture(P("p-3","German-speaking"),tDy-.3,{img:"bethabara_church.jpg",cap:"BETHABARA CHURCH<br>BUILT 1788",credit:"Photograph, about 1900<br>Clewell, History of Wachovia (1902)",w:620,h:346,right:110,top:210,rot:1,kenburns:{from:[1.02,0,0],to:[1.08,0,0]}});
D.doc(tDy,tBy-.1,{img:"doc_moravians_p1631.jpg",pageW:2529,pageH:4124,xh:30,pitch:83,textR:2260,lines:4,full:true,hold:.8,cap:"Bethabara diary, 23 October 1780 · Records of the Moravians in North Carolina, vol. 4 (1930)",marks:[{rect:[471,655,1130,70],t:tThis,dur:1.4,id:"mark-the-prisoners-came"}]});
D.num(t300,tRe-.2,Object.assign({n:ABOUT+"300",caption:"A LATER MORAVIAN COUNT",size:190,id:"about-300"},NUM));
D.num(tMo2,tRe-.2,{n:"600+",caption:"MARCHED OFF THE RIDGE",size:120,right:110,top:520,rot:-1,id:"600-marched-off"});
D.line(tGo,tRe-.2,"AT LEAST HALF WERE GONE",{top:900,size:56,ox:true});
D.doc(tRec,t4-.25,{img:"doc_moravians_p1631.jpg",pageW:2529,pageH:4124,xh:22,pitch:45,lines:5,crop:[225,3476],scrollTo:[{t:tPl-.7,x:540,dur:.6},{t:P("p-3","fenced-off"),x:660,dur:.6},{t:tNs-.6,x:225,y:3520,dur:.5}],cap:"A second Moravian record of 1780, in a note on the same page · Records of the Moravians, vol. 4 (1930)",
  marks:[{rect:[566,3574,1120,50],t:tPl,dur:2.9,id:"mark-like-cattle"},{rect:[762,3620,470,48],t:tNs,dur:1.0,id:"mark-nearly-starved"}]});

/* ---- p-4 the doctor, then the four officers ---- */
const tJo=W("p-4","Johnson"), tFi=P("p-4","first of November"), tWr=W("p-4","wrote"), tD2=P("p-4","Doctor Johnson",2), tBt=P("p-4","beaten by"), tCl=P("p-4","Colonel Cleveland"), tCut=P("p-4","cut on"), t4n=P("p-4","Four nights"), tAl=W("p-4","Allaire",2), tTh=P("p-4","three other"), tSl=P("p-4","slipped out"), tWa=P("p-4","They walked"), t18=P("p-4","eighteen days"), tBf=P("p-4","British fort"), t96=P("p-4","Ninety Six");
D.cam(t4-.2,2.2,{x:1655,y:520,s:1.0,tilt:12,rot:-.3}); D.drift(t4+2.0,11.4,{push:.05});
D.slip(tJo,tWr-.3,"DOCTOR JOHNSON",{sub:"the Loyalist surgeon",right:110,bottom:130,size:62});
D.date(W("p-4","first"),"1 NOVEMBER 1780");
D.doc(tWr,t4n-.2,{img:"doc_draper_p512.jpg",lines:4,textR:2400,crop:[1000,3486],scrollTo:[{t:tBt-.5,x:330,dur:.45},{t:P("p-4","to dress"),x:990,dur:1.0},{t:tCut-.2,x:330,dur:.4}],cap:"Allaire’s diary, 1 November 1780 · L. C. Draper, King’s Mountain and Its Heroes (1881)",
  marks:[{rect:[1607,3562,752,66],t:tD2,dur:1.8,id:"mark-dr-johnson"},{rect:[378,3637,1980,66],t:tBt,dur:3.7,id:"mark-beaten-by-cleveland"},{rect:[378,3712,478,64],t:tCut,dur:.8,id:"mark-cut-on-the-march"}]});
D.banner([1800,488],{side:"blue",name:"Cleveland",portrait:null,pennant:null,t:tCl,until:t4n-.2,k:1.4});
D.date(W("p-4","Four"),"5 NOVEMBER 1780");
D.hide(col.units.concat([gd[1]]),t4n-.1,.6); th.op.to(t4n-.1,.6,0); thB.op.to(t4n-.1,.6,0);
D.nightT.to(t4n-.1,1.6,.74); D.lampT.to(t4n-.1,1.6,.3); D.torch(BB,t4n+.2,tWa+1,{scale:.8});
D.cam(t4n-.2,2.6,{x:1600,y:430,s:1.35,tilt:10,rot:0},"sine.inOut"); D.drift(t4n+2.4,3.0,{push:.04});
const RE=[[1640,452],[1600,452],[1521,462],[1440,540],[1330,680],[1225,800],[1140,960],[1070,1110],[1016,1240]], off=D.column(["r","r","r","r"],RE,{k:.75,gap:84}); off.march(0,0,.075);
off.units.forEach((u,i)=>D.drop(u,[tAl,tTh,P("p-4","other"),P("p-4","officers")][i],{id:"officer-"+(i+1)}));
D.land("they-slip-out",tSl,"four small red boxes leave Bethabara"); off.march(tSl-.05,2.4,.2); off.march(tWa-.05,t96-tWa-.1,1,"sine.inOut");
const th4=D.thread(RE,tSl-.2,t96-tSl,{w:9,ease:"sine.inOut"});
D.cam(tWa-.4,3.6,{x:1300,y:850,s:.42,tilt:20,rot:-1},"sine.inOut");
D.nightT.to(tWa,2.4,.5).to(tBf-.4,1.6,0); D.lampT.to(tBf-.4,1.6,1);
D.num(t18,D.DUR-.3,Object.assign({n:"18",caption:"DAYS, BY NIGHT",from:0,to:18,lead:.9,size:190,id:"18-days"},NUM));
D.pin("ninety_six","red",{t:t96,k:1.5,id:"pin-ninety-six"}); D.place("ninety_six",{name:t96});
D.cam(tWa+3.2,D.DUR-tWa-3.2,{x:1300,y:850,s:.43,tilt:20,rot:-1},"none");      // = the first frame of p2

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
