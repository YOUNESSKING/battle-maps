/* d3 = the last evening before the battle (h-1 from "Lee gathered"), on the valley sheet: the road from the pass, the ford road, the real creek and the Potomac's bends; both armies come to their places, the ring closes, the camera falls. Critics of cut 4: the home sheet was blown up until it blurred here. FACT_NOTES A: Lee's men on the ridge west of the creek (15 Sept), Jackson over Boteler's Ford (16th), Hooker over the upper bridge and ford on the evening of the 16th, a skirmish in the East Woods. */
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
/* a box in a close group fades in on its place: the kit's hit swings to 1.9x and would lie over its neighbour */
const still=(u)=>{ u.dt=null; return u; };
const fromDark=()=>{ D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut"); };
const KEY=(t0,t1)=>D.key(t0,t1,[["blue","UNION"],["red","CONFEDERATE"]]);
const chapter=(t,kicker,title)=>D.chapter(t+.55,{kicker,kickerT:t,title,darkFrom:t-.7});       // after the last spoken word: the title is not narrated
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1330,y:760,s:.62,tilt:16,rot:-.8}, breathe:false}); bare(...VALLEY);
const k="h-1", tGa=P(k,"Lee gathered"), tRi=P(k,"ridge"), tSh=P(k,"Sharpsburg"), tCr=P(k,"Antietam Creek"), tPo=P(k,"Potomac"), tFs=P(k,"far side"), tMc=P(k,"McClellan's"), tAr=P(k,"arriving"), t16=P(k,"On the evening"), tCo=P(k,"Union corps"), tX=P(k,"crossed over"), tSk=P(k,"skirmished"), tRa=P(k,"Rain"), tEn=P(k,"both armies"), tDive=tEn+1.15;
/* the camera first: the boxes measure their spacing with it */
D.cam(tGa-.5,3.4,{x:1290,y:800,s:.95,tilt:12,rot:-.4},"power2.out"); D.drift(tGa+3.0,tCr-tGa-3.3,{push:.03}); D.cam(tCr-.2,3.0,{x:1230,y:800,s:.9,tilt:12,rot:-.3},"sine.inOut");
D.cam(tFs-.3,3.4,{x:1395,y:760,s:.98,tilt:11,rot:-.2},"sine.inOut"); D.drift(tFs+3.2,Math.max(.3,t16-tFs-3.6),{push:.04}); D.cam(t16-.3,4.2,{x:1425,y:655,s:1.02,tilt:10,rot:0},"sine.inOut"); D.drift(t16+4.0,Math.max(.3,tDive-t16-4.1),{push:.07});
D.cam(tDive,D.DUR-tDive,{x:1300,y:545,s:6.6,tilt:2,rot:0},"power2.in");
/* a box comes along its road, then goes to its own place; it shows once the box before it has left the road's start */
const COME=(side,road,to,t,d,o)=>{ const u=D.unit(side,road[0],{hidden:true}); u.dt=null; D.move(u,road.slice(1).concat([to]),t,d,"sine.inOut"); u.op.to(t+.02,.3,1); return u; };
/* Lee: three boxes from the pass by the middle bridge, two by the ford road (Jackson), then the line on the ridge */
const PIKE=[[1840,470],[1750,555],[1690,612],[1600,735],[1550,820],[1470,840],[1395,892]], FORD=[[905,1210],[1000,1045],[1110,1000],[1200,985]];
const RIDGE=[[1262,640],[1285,725],[1300,812],[1312,962],[1240,1056]];
const reds=[COME("red",PIKE.slice(3),RIDGE[2],tGa-.9,3.2),COME("red",PIKE.slice(2),RIDGE[1],tGa-.8,3.9),COME("red",PIKE.slice(1),RIDGE[0],tGa-.6,4.7),COME("red",FORD.slice(1),RIDGE[3],tSh-.2,3.4),COME("red",FORD,RIDGE[4],tSh+.4,4.2)];
D.land("boxes-on-the-ridge",tRi,"the red boxes come together on the ridge");
bn(reds[2],"red","Lee","lee_head.png",tGa+.2,null,{dx:-215,dy:125,k:1.2,id:"banner-lee-ridge"});
name("sharpsburg",tSh,tDive+.2);
D.thread([[1632,300],[1640,365],[1600,425],[1615,500],[1570,570],[1535,612],[1585,660],[1550,682],[1490,666],[1470,700],[1498,752],[1450,815],[1470,860],[1440,940],[1400,1000],[1380,1040],[1392,1078],[1440,1110],[1405,1130],[1440,1210]],tCr-.05,1.6,{colour:"#8fd0ea",w:9,until:t16}); D.slip(tCr,tFs-.3,"ANTIETAM CREEK",{right:110,bottom:130,size:54});
D.thread([[700,792],[770,835],[830,858],[868,900],[850,938],[800,950],[740,925],[700,915]],tPo-.05,1.2,{colour:"#8fd0ea",w:14,until:t16}); D.slip(tPo,tFs-.3,"THE POTOMAC",{left:110,bottom:130,size:54});
D.date(0,"15 SEPTEMBER 1862");
/* McClellan: by the thousand, one behind the other, down the Boonsboro road to the east bank */
const EAST=[[1545,905],[1580,975],[1620,840],[1660,910],[1640,745],[1590,1050],[1700,790],[1670,660]];
const blues=EAST.map((p,i)=>COME("blue",[[1960,360],[1860,440],[1750,555],[1690,612]],p,tFs-.5+.62*i,3.6));
D.land("the-union-army-arrives",tAr,"the blue column comes down the Boonsboro road");
bn(blues[3],"blue","McClellan","mcclellan_head.png",tMc,null,{dx:190,dy:120,k:1.2,id:"banner-mcclellan-creek"});
/* the evening of the 16th: a corps (two boxes) by the upper bridge, then down to the woods north of Lee's line */
D.date(t16,"16 SEPTEMBER 1862"); D.night(tSk-.3,true);
const hk=[blues[7],blues[4]]; [[[1640,590],[1605,555],[1590,470],[1540,400],[1440,420],[1345,470]],[[1690,612],[1605,555],[1590,470],[1540,400],[1450,440],[1410,500]]].forEach((r,i)=>D.move(hk[i],r,t16+.2+.5*i,Math.max(3.4,tSk-t16-.1),"sine.inOut")); D.land("hooker-crosses",tX,"two blue boxes are over the creek");
bn(hk[0],"blue","Hooker","hooker_head.png",tX+.3,null,{dx:215,dy:130,k:1.1,id:"banner-hooker-evening"});
D.move(reds[2],[[1262,590]],tSk-.4,1.2,"sine.inOut");
D.ring([1318,540],tEn-.2,{w:560,h:400,until:null,id:"ring-antietam"});
D.date(tDive+.1,"17 SEPTEMBER 1862"); D.night(tDive+.2,false);
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
