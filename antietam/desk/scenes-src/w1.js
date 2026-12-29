/* w1 = chapter 3, w-1..w-3, on the valley sheet. Letterman: his face is cropped from Gardner's plate of 3 October 1862 (LoC 2018666256, eighth from the left in the Library's own name order), the plate e2 shows whole. "Roulette" is not spoken here: not printed. */
/* shared local helpers (the same block in the eight scenes v9_home .. p1) */
const P=(k,s,n)=>D.P(k,s,n), W=P, F1=1/30;
/* NAMES (owner 25 Dec): nothing is printed from frame 0; a name comes on its spoken word and leaves again */
const bare=(...ks)=>{ for(const k of ks){ const p=D.place(k); p.op.v0=0; p.nm.v0=0; } }, name=(k,t,h)=>D.place(k,{t,hide:h});
const VALLEY=["sharpsburg","keedysville","boonsboro","shepherdstown","smoketown","botelers_ford","pry_house","roulette_farm","mumma_farm","poffenberger_farm","miller_farm","piper_farm","dunker_church","burnside_bridge"], HOME7=["sharpsburg","harpers_ferry","frederick","hagerstown","washington","baltimore","harrisburg"];
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="46px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
const S=(i,o)=>Object.assign({right:110,top:150+i*112,size:52,rot:i%2?.4:-.5},o||{});                                  // the slip column on the right
/* banners carry NO pennant: the kit's two pennant files are the 1606 and the 13-star flags, wrong for 1862 */
const bn=(p,side,nm,img,t,until,o)=>D.banner(p,Object.assign({side,name:nm,portrait:img,pennant:(/McClellan|Lee|Jackson|Hooker|Burnside|Hill|Lincoln/.test(nm)?undefined:null),t,until,k:1.15},o||{}));
/* a small plain mark (wagon, grave): cream unless a colour is given; never a unit box */
const mark=(p,t,o)=>{ o=o||{}; const u=D.unit("blue",p,{hidden:true,k:o.k||.34,type:"plain",noglow:true}); u.b.style.background=o.colour||"#f3e9d2"; u.b.style.borderColor=o.edge||"#2a1c0d"; u.op.to(t-4*F1,4*F1,1); if(o.until!=null) D.hide(u,o.until); return u; };
/* a wagon has its own small sign: a rounded cover on two wheels (the plain chip stays for farms, the wounded and the graves) */
const wagon=(p,t,o)=>{ const u=mark(p,t,Object.assign({k:.5},o||{})), b=u.b; b.style.borderRadius="16px 16px 2px 2px"; for(const x of [3,29]){ const w=document.createElement("div"); w.style.cssText=`position:absolute;left:${x}px;bottom:-11px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#2a1c0d;border:3px solid ${(o&&o.edge)||"#f3e9d2"}`; b.appendChild(w); } return u; };
const fromDark=()=>{ D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut"); };
const KEY=(t0,t1)=>D.key(t0,t1,[["blue","UNION"],["red","CONFEDERATE"]]);
const chapter=(t,kicker,title)=>D.chapter(t+.55,{kicker,kickerT:t,title,darkFrom:t-.7});       // after the last spoken word: the title is not narrated
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:820,s:.34,tilt:24,rot:-1.6}, breathe:false}); bare(...VALLEY); fromDark();
const a="w-1", b="w-2", c="w-3";
/* ---- w-1 ---- */
const tNa=P(a,"Jonathan"), tSix=P(a,"Six weeks"), tAm=P(a,"ambulance"), tTr=P(a,"trained"), tOw=P(a,"its own"), tAt=P(a,"Antietam"), tPa=P(a,"only partly"), tEv=P(a,"Even so"), tWo=P(a,"wounded"), tTw=P(a,"two o'clock"), tNd=P(a,"next day"), t2=P(b,"Hospitals");
D.date(0,"SEPTEMBER 1862");
D.cam(1.2,4.3,{x:1450,y:600,s:.66,tilt:16,rot:-.7},"sine.inOut"); D.drift(5.5,9,{push:.06});
bn([1385,720],"blue","Letterman","letterman_head.png",tNa,tAt-.2,{k:1.25});
D.date(tSix,"2 AUGUST 1862");
D.slip(tAm,tAt-.42,"AN AMBULANCE CORPS",S(0,{size:56})); 
D.date(tAt,"17 SEPTEMBER 1862"); D.slip(tPa,tEv-.42,"ONLY PARTLY IN PLACE",S(0,{ox:true}));
/* ambulances: from the north field to the farms behind the Union right, over and over */
const run=(p,t0,d,until)=>{ const m=wagon(p[0],t0,{k:.42,until}); D.move(m,p.slice(1),t0,d,"sine.inOut"); return m; };
[[[1240,590],[1300,500],[1390,420]],[[1290,660],[1380,560],[1480,480]],[[1230,690],[1330,590],[1440,560]],[[1310,740],[1430,680],[1560,620]],[[1215,520],[1290,420],[1370,330]]].forEach((p,i)=>run(p,P(a,"it was")+.6*i,3.6,t2-.2));
[[[1290,620],[1390,540],[1500,450],[1610,400]],[[1330,740],[1450,680],[1580,620],[1680,560]],[[1240,560],[1330,460],[1400,360],[1500,300]],[[1360,820],[1480,790],[1600,770]]].forEach((p,i)=>run(p,t2-.1+.5*i,P(b,"The line")-t2+1,P(b,"The line")+.6+.1*i));
D.land("ambulances-run",P(a,"it was"),"small wagon marks leave the field");
CAP(D.doc(tEv,t2-.42,{img:"doc_letterman_p42.jpg",h:314,xh:45,pitch:140,pageW:3484,pageH:5550,textR:2880,w:1740,crop:[590,4185],cap:"Jonathan Letterman, Medical Recollections of the Army of the Potomac (1866)",
  marks:[{rect:[633,4336,2202,92],t:P(a,"the wounded"),dur:2.5,id:"mark-wounded-from-our-right"},{rect:[633,4476,1625,92],t:tTw,dur:1.1,id:"mark-two-oclock"}]}));
D.date(tNd,"18 SEPTEMBER 1862");
/* ---- w-2 ---- */
const tLi=P(b,"The line"), tLb=P(b,"line of"), tLo=P(b,"long"), tHo=P(b,"the hospitals"), tBa=P(b,"Barns"), tFh=P(b,"farmhouses"), tCh=P(b,"churches"), tSc=P(b,"schoolhouses"), tPr=P(b,"Pry farm"), tKe=P(b,"Keedysville"), tSm=P(b,"Smoketown"), tHt=P(b,"hospital of"), t6=P(b,"six hundred"), t3=P(c,"Across");
D.cam(t2-.1,3.4,{x:1430,y:620,s:.5,tilt:19,rot:-1},"sine.inOut"); D.drift(t2+3.4,7.6,{push:.05});
 D.slip(P(b,"whatever"),tLi-.42,"WHATEVER STOOD NEARBY",S(0));
CAP(D.doc(tLi,tBa-.42,{img:"doc_letterman_p41.jpg",lines:4,xh:46,pitch:140,pageW:3484,pageH:5550,textR:2810,w:1740,crop:[510,1125],cap:"Jonathan Letterman, Medical Recollections of the Army of the Potomac (1866)",
  marks:[{rect:[2595,1270,172,88],t:tLi,dur:.2,id:"mark-the"},{rect:[551,1408,2211,92],t:tLb,dur:3.4,id:"mark-line-of-battle"},{rect:[551,1550,290,96],t:tLo,dur:.35,id:"mark-length"},{rect:[880,1550,1885,96],t:tHo,dur:1.6,id:"mark-hospitals-numerous"}]}));
D.cam(tBa-.3,2.8,{x:1890,y:600,s:.72,tilt:15,rot:-.6},"sine.inOut"); D.drift(tBa+2.5,6,{push:.05});
[[tBa,"BARNS"],[tFh,"FARMHOUSES"],[tCh,"CHURCHES"],[tSc,"SCHOOLHOUSES"]].forEach((q,i)=>D.slip(q[0],tKe+.35,q[1],S(i,{size:50})));
[[1470,500,tBa],[1520,600,tFh],[1655,430,tCh],[1640,560,tSc]].forEach(q=>mark([q[0],q[1]],q[2],{k:.44}));
D.pin("pry_house","brass",{t:tPr,k:1.2,until:t3-.42,id:"pin-pry"}); name("pry_house",tPr,tSm+.4);
D.pin([1765,534],"brass",{t:tKe,k:1.2,until:t3-.42,id:"pin-keedysville"}); name("keedysville",tKe,t3-.2);
D.cam(tKe+.35,tSm-tKe-.35,{x:1660,y:430,s:.76,tilt:14,rot:-.5},"sine.inOut"); D.drift(tSm+.05,5.2,{push:.05});
[[1390,330],[1425,345],[1460,330]].forEach((p,i)=>mark(p,tHt+.12*i,{k:.4,until:t3-.42})); name("smoketown",tSm,t3-.2);
D.slip(tHt,t3-.42,"A HOSPITAL OF TENTS",S(0)); D.num(t6,t3-.42,{n:'<span style="display:block;font-size:46px;letter-spacing:8px;line-height:1.1">ABOUT</span>600',caption:"BEDS",size:130,right:110,top:262,id:"600-beds"});
/* ---- w-3 across the river ---- */
const tCo=P(c,"Confederate"), tSh=P(c,"Shepherdstown"), tMa=P(c,"Mary"), tGi=P(c,"a girl there"), tYe=P(c,"years"), tFi=P(c,"first wagons"), tTd=P(c,"two days"), tDe=P(c,"despair"), tSt=P(c,"strip"), tHe=P(c,"hem"), tAf=P(c,"After"), tAn=P(c,"Antietam"), tSi=P(c,"there were"), tAl=P(c,"all full"), tWh=P(c,"The whole");
D.date(t3+.0,"SEPTEMBER 1862");
D.to([560,1383],t3-.2,2.8,.8,{dx:-170,dy:20}); D.drift(t3+2.6,9.4,{push:.05});
for(let i=0;i<5;i++){ const t0=tCo+.75*i, m=wagon([1040,1035],t0,{k:.42,colour:"#d4472f",edge:"#f6eeda",until:t0+3.1}); D.move(m,[[930,1140],[875,1290],[855,1379],[760,1425],[640,1400]],t0,3.2,"none"); }
D.land("confederate-wagons",tCo,"small red marks cross the river");
name("shepherdstown",tSh,null); ARMY("red",[[985,1060],[925,1140],[880,1240],[857,1330],[800,1425],[640,1450],[520,1560]],4,t3-.6,tFi-t3+1,tFi+1.4,{k:.7,id:"lees-army-crosses"});
D.slip(tMa,tFi-.42,"MARY BEDINGER MITCHELL",S(0,{size:46})); D.slip(P(c,"remembered"),tFi-.42,"REMEMBERED YEARS LATER",S(2,{size:46}));
D.date(tTd,"15 SEPTEMBER 1862");
D.cam(tDe-1.2,5.5,{x:700,y:1330,s:.98,tilt:11,rot:0},"sine.inOut");
D.slip(tHe,tAf-.42,"THE HEM OF HER PETTICOAT",S(1,{size:46,ox:true}));
D.date(tAn,"SEPTEMBER 1862");
/* the first wagons (from South Mountain, two days before) come over the river into the town, one behind the other */
[0,1,2].forEach(i=>{ const t0=tFi+.6*i, m=wagon([905,1215],t0,{k:.5,until:t0+4.5}); D.move(m,[[875,1290],[855,1379],[760,1425],[640,1400]],t0,4.6,"none"); });
D.cam(tAf-1.7,1.7,{x:680,y:1520,s:.85,tilt:12,rot:0},"sine.inOut"); D.drift(tAf+.1,8,{push:.03});
const MB="Mary Bedinger Mitchell · Battles and Leaders of the Civil War, vol. 2";
CAP(D.doc(tAf,tWh-.1,{img:"doc_mitchell_lines.jpg",xh:23.5,pitch:62,pageW:1096,pageH:202,w:1586,h:292,crop:[0,0],scrollTo:[],cap:MB,marks:[{rect:[38,14,952,50],t:tSi,dur:1.8,id:"mark-six-churches"},{rect:[38,76,196,50],t:tAl,dur:.5,id:"mark-all-full"}]}));
CAP(D.doc(tWh,D.DUR-.05,{img:"doc_mitchell_p692.jpg",lines:4,xh:23,pitch:59,pageW:2161,pageH:3229,textR:2060,w:1640,crop:[250,896],cap:MB,marks:[{rect:[286,962,712,54],t:tWh+.1,dur:1.5,id:"mark-whole-town"}]}));
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
