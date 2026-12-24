/* p1 = chapter 5, first half: p-1..p-4 on the carolinas sheet (Biggerstaff's -> the Catawba -> Bethabara -> Ninety Six). */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, BB="bethabara";
D.init({sheet:"sheet_nokey.jpg", home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1085,y:690,s:1.35,tilt:9,rot:0}, breathe:false});
for(const k of ["sycamore_shoals","gilbert_town","cowpens","charlotte","bethabara","hillsborough","camden","ninety_six","winnsboro","blue_ridge","river_catawba","river_broad","river_watauga"]) D.place(k).nm.v0=0;   // sparse names: each one is switched on by hand below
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
const ABOUT='<span style="display:block;font-size:58px;letter-spacing:10px;line-height:1.1">ABOUT</span>', NUM={right:110,top:110};

/* ---- p-1 the march: the column goes by distance ---- */
const t15=P("p-1","fifteenth"), tDi=W("p-1","diary"), tMv=P("p-1","Moved at"), tRn=P("p-1","through the"), tOur=P("p-1","Our march"), tWas=P("p-1","was thirty-two"), t32=P("p-1","thirty-two miles"), tAb=P("p-1","About one"), tPr=W("p-1","prisoners"), tMar=W("p-1","march",2), t2=P("p-2","By Allaire's"), tHu=P("p-2","a hundred in"), tNi=P("p-2","That night"), tFo=P("p-2","forded"), tCa=P("p-2","Catawba"), tRi=P("p-2","risen"), tPu=P("p-2","pursuit"), tSh=P("p-2","Shelby's men"), tSe=P("p-2","Sevier's"), tSC=P("p-2","South Carolinians"), tHm=P("p-2","went home"), tWi=P("p-2","Within days"), tHa=P("p-2","hardly more"), t3=P("p-3","On the twenty-third");
/* p1 opens on r3's last picture: two boxes on the thread, four in two open rows below the farm; at "Moved" they fall into single file */
const RT=[[1094,850],[1098,728],[1098,692],[1106,658],[1124,625],[1146,602]], RB=[[1146,602],[1151,576],[1147,548],[1152,518],[1182,489],[1235,467],[1310,452],[1400,446],[1500,444],[1558,452]];
const th=D.thread(RT.slice(1),-9,1,{w:5}), thF=D.thread(RB.slice(0,2),t32-1.6,1.6,{w:5}), thB=D.thread(RB.slice(1),tFo,t3+3.0-tFo,{w:6,ease:"sine.inOut"});
const RR=RT.concat(RB.slice(1)), RP=D.path(RR), LT=D.path(RT).L, FORD=LT+54, L=RP.L, R3=D.path([[1100,714],[1100,690],[1106,658],[1124,625],[1146,602]]), H3=.85*R3.L, S=D.track((()=>{ const h=R3.at(H3); let b=0,m=1e9; for(let q=0;q<=LT;q+=2){ const p=RP.at(q), d=Math.hypot(p[0]-h[0],p[1]-h[1]); if(d<m){ m=d; b=q; } } return b; })()), tEs=W("p-1","escape");
const march=(t,d,to,e)=>S.to(t,d,to,e||"power1.inOut");
const col=["b","r","r","r","r","b"].map(c=>D.unit(c,[1098,728])), F=AIR.file(col,RR,S,{gone:[4,tWi+1.0,1.6]}), slot=col.map(u=>u.pos);
const FORM=[[1100,748],[1058,748],[1142,748],[1058,783],[1100,783],[1142,783]].map(D.px);
/* the march is a close group (two by two, guards front, rear and left), rigid on the screen: all of it is at the river when the counter stops; it files out at the ford */
const SB=D.track(LT-225).to(tMv,t32-tMv,LT-118,"none"), BO=[[0,-123],[-58,-41],[58,-41],[-58,41],[58,41],[0,123]], bl=(dx,dy)=>t=>AIR.off(RP.at(SB.at(t)),dx,dy,t), blk=BO.map(o=>bl(...o));
col.forEach((u,i)=>{ u.pos=t=>{ const q=H3-i*150/1.35, k=Math.max(0,Math.min(1,q/90)), w=k*k*(3-2*k), p=R3.at(Math.max(0,q)); return [FORM[i][0]+(p[0]-FORM[i][0])*w,FORM[i][1]+(p[1]-FORM[i][1])*w]; }; if(i>1) AIR.to(u,.1,1.3,AIR.spot([1100,781],[0,0,112,-124,-10,146][i],[0,0,-84,0,-4,12][i])); AIR.to(u,tMv-.35+[0,0,.42,.9,.56,1.05][i],1.5,blk[i]); });
/* two more guards fall in on its left; the last box of the file goes home from the river */
const gd=[1,4].map((i,k)=>{ const u=D.unit("blue",[1098,728],{hidden:true}); u.walk=AIR.beside(F,i,-1,[1.44,1.5][k]); u.pos=bl(-174,[-41,41][k]); AIR.show(u,P("p-1",["Marched all","through the"][k]),"guard-falls-in-"+(k+1),"a guard falls in beside the column"); return u; });
col[5].walk=slot[5]; const go=(u,t,d,pts)=>{ const c=u.walk(t), p=D.path([[c[0]/2,c[1]/2]].concat(pts)), tr=D.track(0).to(t,d,p.L,"sine.inOut"); AIR.to(u,t,1.1,x=>p.at(tr.at(x)),"sine.in"); };
march(tMv,t32-tMv+.2,FORD-14,"none"); D.land("column-leaves",tMv,"the column moves off, by distance");
D.rain(-3,tPu+1.2); D.date(0,"OCTOBER 1780"); D.date(t15,"SUNDAY 15 OCTOBER 1780");
D.cam(.1,2.1,{x:1143,y:822,s:1.35},"sine.inOut"); D.cam(tMv+.1,t32-tMv+.3,{x:1140,y:700,s:1.75,tilt:9,rot:0},"sine.inOut"); D.drift(t32+.5,9,{push:.03});
D.doc(P("p-1","Lieutenant"),tHu+1.0,{img:"doc_draper_p511.jpg",lines:4,crop:[925,1078],textR:2430,cap:"Lt Allaire’s diary · Draper, King’s Mountain and Its Heroes (1881)",
  scrollTo:[{t:P("p-1","in the morning"),x:1055,dur:.8},{t:P("p-1","all day")-.24,x:379,dur:.34},{t:P("p-1","rain")+.25,x:1100,dur:.65},{t:tWas-.12,x:379,dur:.35},{t:P("p-1","All the men")-.1,x:1055,dur:.6},{t:P("p-1","fasting")-.15,x:379,dur:.35},{t:tAb-1.1,x:640,y:1384,dur:.7},{t:tPr,x:1055,dur:1.2},{t:tMar-.15,x:379,dur:.35}],
  marks:[{rect:[975,1084,1135,62],t:tMv,dur:1.8,id:"mark-moved-at-five"},{rect:[2175,1084,248,62],t:P("p-1","Marched all"),dur:.4,id:"mark-marched"},{rect:[430,1160,655,62],t:P("p-1","all day"),dur:1.0,id:"mark-all-day-through-the-rain"},{rect:[2104,1234,322,62],t:tOur,dur:.45,id:"mark-our-march"},{rect:[429,1310,600,62],t:tWas+.06,dur:.7,id:"mark-thirty-two-miles"},{rect:[1077,1310,1350,62],t:P("p-1","All the men"),dur:2.3,id:"mark-worn-out"},{rect:[429,1386,84,60],t:P("p-1","fasting")+.06,dur:.2,id:"mark-worn-out-2"},{rect:[719,1536,1707,64],t:tAb,dur:2.4,id:"mark-one-hundred-escaped"},{rect:[430,1612,194,58],t:tMar+.06,dur:.25,id:"mark-march"}]});
{ const n=D.num(t32,tPr-.5,Object.assign({n:"32",caption:"MILES",from:0,to:32,lead:t32-tMv-.4,size:190,id:"32-miles"},NUM)), e=n.el.querySelector(".n"), a=SB.at(tMv), z=SB.at(t32); D.always(t=>{ const x=String(t>=t32?32:Math.max(0,Math.round(32*(SB.at(t)-a)/(z-a)))); if(e.textContent!==x) e.textContent=x; }); }   // the miles are the distance the group has walked
D.num(tPr,tHu-.1,Object.assign({n:"600+",caption:"PRISONERS",size:190,mode:"fade",id:"600-prisoners"},NUM));
/* a red box slips out of the column */
AIR.to(col[4],tEs,1.8,t=>AIR.off(blk[4](tEs),150,4,t),"sine.in"); col[4].op.to(tEs+1.0,.7,0);
const b4=D.unit("blue",[1098,728],{hidden:true}); b4.pos=blk[4]; AIR.show(b4,P("p-2","count"),"a-guard-closes-the-gap","a guard steps into the gap"); col[4]=b4; D.land("a-prisoner-slips-away",tEs,"a red box leaves the column");

/* ---- p-2 the river ---- */
D.num(tHu,P("p-2","by morning")-.25,Object.assign({n:ABOUT+"500",caption:"PRISONERS",size:190,id:"about-500"},NUM));
D.cam(tNi-.5,1.8,{x:1170,y:590,s:1.2,tilt:11,rot:0}); D.drift(tNi+1.4,5.6,{push:.05});
D.nightT.to(tNi,.9,.3).to(P("p-2","by morning")-.2,1.4,0);
march(tFo-.3,3.2,FORD+610/1.2); col.forEach((u,i)=>AIR.to(u,tFo-.35+[0,.55,.25,1.5,1.1,1.85][i],1.4,slot[[0,2,1,4,3,5][i]]));   /* the right-hand box of each pair goes first */ gd.forEach((u,k)=>{ AIR.to(u,tFo+[-.5,.1][k],.8,bl(...[[-180,-140],[-225,30]][k])); AIR.to(u,tFo+[.3,.9][k],1.6,u.walk); }); D.land("the-ford",tFo,"the column crosses the river");
D.place("river_catawba",{name:tCa}).lb.style.cssText+=";margin:524px 0 0 190px"; N("river_catawba").to(tSh-.6,.4,0);
/* the river rises: a local widening of the painted river */
(function(){ const p=D.path([[881,653],[900,649],[921,643],[940,635],[953,622],[968,609],[985,600],[998,592],[1016,587],[1035,588],[1054,596],[1065,587],[1084,591],[1097,578],[1118,571],[1139,572],[1161,573],[1183,571],[1202,581],[1221,576],[1235,564],[1256,560],[1276,554],[1297,552],[1307,572],[1322,588],[1332,605],[1352,609],[1364,628],[1376,646],[1367,663],[1366,685],[1370,705],[1366,726],[1364,748],[1363,756],[1370,765],[1355,776],[1346,796],[1345,818],[1348,839],[1338,854],[1337,871],[1328,890],[1336,910],[1351,920],[1365,934],[1382,944],[1398,954],[1393,974],[1394,994],[1391,1011],[1394,1032],[1399,1053],[1391,1072],[1390,1093],[1394,1113],[1394,1135],[1389,1155],[1390,1157]]), sv=document.querySelector("#ov svg.th"), w=D.track(0).to(tRi,2.2,1,"sine.out").to(tHa,3,0), mk=(c,o)=>{ const e=document.createElementNS("http://www.w3.org/2000/svg","path"); for(const [k,v] of [["d",p.d],["fill","none"],["stroke",c],["stroke-linecap","round"],["opacity",o]]) e.setAttribute(k,v); sv.insertBefore(e,sv.firstChild); return e; }; const b=mk("#6a99a6",.8), a=mk("#24474f",.8); D.always(t=>{ const q=w.at(t); a.style.strokeWidth=(q*17).toFixed(2); b.style.strokeWidth=(q*11).toFixed(2); a.style.display=b.style.display=q>0?"":"none"; }); })();
D.land("the-river-rises",tRi,"the river widens on the map");
D.slip(tRi,tSh-.4,"THE RIVER ROSE BEHIND THEM",{right:110,bottom:120,size:58});
D.ring([1150,576],tPu,{w:210,h:130,until:tSh-.4,id:"ring-the-ford"});
march(tSh-.7,2.2,FORD+610/.95); D.cam(tSh-.7,2.2,{x:1150,y:575,s:.95,tilt:14,rot:-.4}); D.drift(tSh+1.6,3.6,{push:.04});
go(gd[1],tSh,3.0,[[1085,498],[985,520],[850,505]]); go(gd[0],tSe,3.2,[[1165,420],[1080,390],[950,375]]); go(col[5],tSC,3.2,[[1215,563],[1320,560],[1392,612],[1372,636],[1330,668],[1314,715]]);
[[gd[1],"SHELBY’S MEN",tSh,"calc(-100% - 62px),-30px"],[gd[0],"SEVIER’S MEN",tSe,"calc(-100% - 62px),-30px"],[col[5],"SOUTH CAROLINIANS",tSC,"-50%,46px"]].forEach(([u,s,t,tr])=>{ D.tag(AIR.live(u),s,{t,size:42,rot:0,until:tWi+.1}).c.style.transform=`translate(${tr})`; D.land("go-home-"+s.slice(0,5),t,"a blue box leaves for home"); D.hide(u,tWi+.3,.6); });
march(tWi-.1,t3+3.0-tWi,L*.995,"sine.inOut");
{ const f=col[3].pos; AIR.to(col[3],tWi,1.5,t=>AIR.off(f(t),-10,-135,t),"power1.out"); col[3].op.to(tWi+.8,.6,0); D.land("another-slips-away",tWi,"a second red box is lost on the way"); }
D.slip(tHa,t3-.35,"HARDLY MORE GUARDS THAN PRISONERS",{right:110,bottom:120,size:52});

/* ---- p-3 Bethabara ---- */
const tBe=W("p-3","Bethabara"), tMo=P("p-3","Moravians"), tDy=P("p-3","a diary"), tThis=P("p-3","This morning"), tBy=P("p-3","By a later"), t300=P("p-3","about three hundred"), tMo2=P("p-3","marched off"), tGo=P("p-3","already gone"), tRe=P("p-3","The rest"), tRec=P("p-3","a Moravian record"), tPl=P("p-3","placed like"), tNs=P("p-3","and nearly"), t4=P("p-4","Doctor Johnson");
D.date(W("p-3","twenty-third"),"23 OCTOBER 1780");
D.cam(tWi-.1,2.6,{x:1210,y:560,s:.85,tilt:14,rot:-.4},"sine.inOut"); D.cam(t3-.5,3.4,{x:1700,y:512,s:.9,tilt:13,rot:-.4},"sine.inOut"); D.drift(t3+3.0,17,{push:.05});
D.place(BB,{name:tBe});
D.slip(tMo,tDy-.3,"A MORAVIAN VILLAGE",{right:110,bottom:110,size:52});
SRC(D.picture(P("p-3","German-speaking"),tDy-.3,{img:"bethabara_church.jpg",cap:"BETHABARA CHURCH<br>BUILT 1788",credit:"Photograph, about 1900<br>Clewell, History of Wachovia (1902)",w:620,h:346,right:110,top:210,rot:1,kenburns:{from:[1.02,0,0],to:[1.08,0,0]}}));
D.doc(tDy,tBy-.1,{img:"doc_moravians_p1631.jpg",pageW:2529,pageH:4124,xh:30,pitch:83,textR:2260,lines:4,cap:"Bethabara diary, 23 October 1780 · Records of the Moravians, vol. 4 (1930)",marks:[{rect:[471,655,1130,70],t:tThis,dur:1.4,id:"mark-the-prisoners-came"}]});
D.num(t300,tRe-.2,Object.assign({n:ABOUT+"300",caption:"A LATER MORAVIAN COUNT",size:190,id:"about-300"},NUM,{mode:"fade"}));
D.num(tMo2,tRe-.2,{n:"600+",caption:"MARCHED OFF THE RIDGE",size:120,right:110,top:520,rot:-1,id:"600-marched-off"});
D.line(tGo,tRe-.2,"AT LEAST HALF WERE GONE",{top:900,size:56,ox:true});
D.doc(tRec,t4-.25,{img:"doc_moravians_p1631.jpg",pageW:2529,pageH:4124,xh:22,pitch:45,lines:5,crop:[225,3526],scrollTo:[{t:tPl-.7,x:540,dur:.6},{t:P("p-3","fenced-off"),x:660,dur:.6},{t:tNs-.6,x:225,dur:.5}],cap:"A second Moravian record of 1780 · Records of the Moravians, vol. 4 (1930)",
  marks:[{rect:[566,3574,1120,50],t:tPl,dur:2.9,id:"mark-like-cattle"},{rect:[762,3620,470,48],t:tNs,dur:1.0,id:"mark-nearly-starved"}]});

/* ---- p-4 the doctor, then the four officers ---- */
const tJo=W("p-4","Johnson"), tFi=P("p-4","first of November"), tWr=W("p-4","wrote"), tD2=P("p-4","Doctor Johnson",2), tBt=P("p-4","beaten by"), tCl=P("p-4","Colonel Cleveland"), tCut=P("p-4","cut on"), t4n=P("p-4","Four nights"), tAl=W("p-4","Allaire",2), tTh=P("p-4","three other"), tSl=P("p-4","slipped out"), tWa=P("p-4","They walked"), t18=P("p-4","eighteen days"), tBf=P("p-4","British fort"), t96=P("p-4","Ninety Six");
D.cam(t4-.2,2.2,{x:1655,y:520,s:1.0,tilt:12,rot:-.3}); D.drift(t4+2.0,11.4,{push:.05});
D.slip(tJo,tWr-.3,"DR UZAL JOHNSON",{sub:"the Loyalist surgeon",right:110,bottom:130,size:62});
D.date(W("p-4","first"),"1 NOVEMBER 1780");
D.doc(tWr,t4n-.2,{img:"doc_draper_p512.jpg",lines:4,textR:2400,crop:[1000,3486],scrollTo:[{t:tBt-.5,x:330,dur:.45},{t:P("p-4","to dress"),x:990,dur:1.0},{t:tCut-.2,x:330,dur:.4}],cap:"Allaire’s diary · Draper, King’s Mountain and Its Heroes (1881)",
  marks:[{rect:[1607,3562,752,66],t:tD2,dur:1.8,id:"mark-dr-johnson"},{rect:[378,3637,1980,66],t:tBt,dur:3.7,id:"mark-beaten-by-cleveland"},{rect:[378,3712,478,64],t:tCut,dur:.8,id:"mark-cut-on-the-march"}]});
D.banner([1800,506],{side:"blue",name:"Cleveland",portrait:null,pennant:null,t:tCl,until:t4n-.2,k:1.4});
D.date(W("p-4","Four"),"5 NOVEMBER 1780");
D.hide(col,t4n-.1,.6); th.op.to(t4n-.1,.6,0); thF.op.to(t4n-.1,.6,0); thB.op.to(t4n-.1,.6,0);
D.nightT.to(t4n-.1,1.6,.74); D.lampT.to(t4n-.1,1.6,.3); D.torch(BB,t4n+.2,tWa+1,{scale:.8});
D.cam(t4n-.2,2.6,{x:1640,y:470,s:1.35,tilt:10,rot:0},"sine.inOut"); D.drift(t4n+2.4,3.0,{push:.04});
/* the four officers: beside the village street, then in file, on the same scale as every other box; the thread starts at the village */
const RE=[[1611,446],[1606,486],[1572,512],[1510,522],[1440,562],[1310,690],[1165,800],[1130,960],[1085,1110],[1040,1246]], SO=D.track(330), off=[0,1,2,3].map(()=>D.unit("red",[1611,480],{hidden:true})), FO=AIR.file(off,RE,SO), LO=FO.P.L;
off.forEach((u,i)=>{ AIR.show(u,[tAl,tTh,P("p-4","other"),P("p-4","officers")][i],"officer-"+(i+1),"an officer's box"); });
SO.to(tSl-.05,2.6,.24*LO,"sine.inOut").to(tWa-.05,t96-tWa-.1,LO,"sine.inOut"); D.land("they-slip-out",tSl,"four red boxes leave Bethabara");
const th4=D.thread(RE,tSl-.2,t96-tSl,{w:9,ease:"sine.inOut"});
D.cam(tWa-.4,3.6,{x:1300,y:900,s:.385,tilt:20,rot:-1},"sine.inOut");
D.nightT.to(tWa,2.4,.5).to(tBf-.4,1.6,0); D.lampT.to(tBf-.4,1.6,1);
D.num(t18,D.DUR-.3,Object.assign({n:"18",caption:"DAYS, BY NIGHT",from:0,to:18,lead:.9,size:190,id:"18-days"},NUM,{top:470}));
D.place("ninety_six",{name:t96});
D.cam(tWa+3.2,D.DUR-tWa-3.2,{x:1300,y:900,s:.395,tilt:20,rot:-1},"none");      // = the first frame of p2

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
