/* d2 = chapter 1 opens: the campaign, a-1 to a-4 and h-1, on the home sheet, after the first film's f-1..f-8 (owner 26 Dec: "we see where all the armies are heading to"): both armies stay on the desk from their first word to the dive. FACT_NOTES A: Lee crosses near White's Ford (4 Sept), Frederick (7th), Special Orders 191 (9th): three columns to Harpers Ferry, the rest to Boonsboro and Hagerstown; the copy found (13th); South Mountain (14th): D. H. Hill at the pass, Longstreet back from Hagerstown, three gaps; Lee orders the retreat at 8 p.m. and stops it at 11:15; Harpers Ferry falls (15th); both armies at Antietam Creek; Hooker over the Upper Bridge (16th). The camera falls onto the red ring. */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:860,s:.33,tilt:23,rot:-1.6}, breathe:false}); bare(...HOME7); fromDark();
const a="a-1", b="a-2", c="a-3", d="a-4", k="h-1";
const tSe=P(a,"September"), tLee=P(a,"Lee"), tAc=P(a,"across"), tMa=P(a,"into Maryland"), tMc=P(a,"McClellan's"), tLa=P(a,"far larger"), tFr=P(a,"Frederick"), tIn=P(a,"independence"), tCa=P(a,"He called"), tFew=P(a,"Few did");
const t9=P(b,"On the ninth"), tRk=P(b,"risk"), tSp=P(b,"Lee split"), tGn=P(b,"garrison"), tHF=P(b,"Harpers"), t3c=P(b,"Three columns"), tRe=P(b,"The rest"), tBo=P(b,"Boonsboro"), tHa=P(b,"Hagerstown"), tIf=P(b,"If McClellan"), tPi=P(b,"pieces");
const tAn=P(c,"And McClellan"), t13=P(c,"thirteenth"), tSo=P(c,"soldier"), tPa=P(c,"sheet of paper"), tCo=P(c,"copy"), tOr=P(c,"orders"), tSa=P(c,"It said"), tNo=P(c,"By about");
const t14=P(d,"The next day"), tSM=P(d,"South Mountain"), tFo=P(d,"fought"), tDk=P(d,"dark"), t5=P(d,"five thousand"), tNi=P(d,"That night"), tGi=P(d,"give up"), tRv=P(d,"river"), tTh=P(d,"Then"), tJa=P(d,"Jackson"), tH2=P(d,"Harpers");
const t12=P(k,"twelve thousand"), tSu=P(k,"surrendered"), t15=P(k,"fifteenth"), tGa=P(k,"Lee gathered"), tRi=P(k,"ridge"), tSh=P(k,"Sharpsburg"), tCr=P(k,"Antietam Creek"), tPo=P(k,"Potomac"), tFs=P(k,"far side"), tAr=P(k,"arriving"), t16=P(k,"On the evening"), tX=P(k,"crossed over"), tSk=P(k,"skirmished"), tRa=P(k,"Rain"), tEn=P(k,"both armies"), tDive=tEn+1.15;
D.date(tSe,"SEPTEMBER 1862");
/* ---- the whole camera first: the boxes measure their spacing with it ---- */
D.cam(.5,4.4,{x:1425,y:985,s:.84,tilt:15,rot:-.8},"sine.inOut"); D.cam(tMa+.5,3.0,{x:1460,y:960,s:.8,tilt:14,rot:-.5},"sine.inOut"); D.drift(tMc+1.8,3.2,{push:.05,dy:-30});
D.cam(tFr-1.5,2.8,{x:1435,y:905,s:1.02,tilt:13,rot:-.4},"sine.inOut"); D.drift(tFr+1.4,t9-tFr-1.6,{push:.07});
D.cam(t9-.1,2.6,{x:1345,y:868,s:1.36,tilt:11,rot:-.2},"sine.inOut"); D.drift(t9+2.6,tIf-t9-2.8,{push:.07});
D.cam(tIf-.2,3.0,{x:1400,y:880,s:1.02,tilt:13,rot:-.4},"sine.inOut"); D.cam(tSo-.6,2.6,{x:1395,y:872,s:1.5,tilt:11,rot:-.2},"sine.inOut"); D.drift(tSo+2.1,t14-tSo-2.4,{push:.05});
D.cam(t14-.2,2.8,{x:1345,y:848,s:1.95,tilt:9,rot:0},"sine.inOut"); D.drift(t14+2.7,tNi-t14-2.9,{push:.05}); D.cam(tNi-.1,3.0,{x:1312,y:856,s:1.6,tilt:10,rot:0},"sine.inOut"); D.drift(tNi+3,t12-tNi-3.4,{push:.05});
D.cam(t12-.3,2.4,{x:1300,y:880,s:1.75,tilt:9,rot:0},"sine.inOut"); D.cam(tGa-.3,3.2,{x:1306,y:850,s:2.3,tilt:8,rot:0},"sine.inOut"); D.drift(tGa+3.0,tDive-tGa-3.1,{push:.07});
D.cam(tDive,D.DUR-tDive,{x:1306,y:846,s:7.5,tilt:2,rot:0},"power2.in");
/* ---- a box walks its road by distance: file = keeps its place behind the lead while the army is one column; legs = [t, seconds, path piece reached] afterwards ---- */
const c01=v=>Math.max(0,Math.min(1,v)), E=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
const WALK=(side,road,lead,i,gap,legs,t0)=>{ const u=D.unit(side,road[0],{hidden:true}); { let tv=t0; while(tv<D.DUR&&lead.at(tv)<i*gap/D.camAt(tv).s) tv+=F1; u.op.to(tv,.25,1); }   // a box shows only when the box before it has left the road's start
  const R=D.path(road), file=t=>R.at(Math.max(0,lead.at(t)-i*gap/D.camAt(t).s)); const L=[]; let from=null;
  for(const [t,dd,pts] of legs){ const q=from||file(t); const p=D.path([[q[0]/2,q[1]/2]].concat(pts)); L.push({t,d:dd,p}); from=p.at(p.L); }
  u.pos=t=>{ let m=null; for(const g of L) if(t>=g.t) m=g; return m?m.p.at(m.p.L*E(c01((t-m.t)/m.d))):file(t); }; return u; };
/* ---- Lee: Leesburg, White's Ford, Frederick; then the five columns of Special Orders 191 ---- */
const RR=[[1240,1210],[1322,1078],[1363,1015],[1397,980],[1420,925],[1418,874],[1370,861],[1343,842]], RL=D.path(RR), redLead=D.track(350);
redLead.to(.2,4.2,RL.L*.50,"none").to(4.4,Math.max(3,tFr-4.6),RL.L*.80,"none");
const LINE=[816,834,852,870,888], RX=1288;                                                    // on the ridge, west of the creek
const reds=[
  WALK("red",RR,redLead,0,122,[[tRe-1.2,3.6,[[1370,861],[1343,842],[1331,829],[1318,797],[1306,768]]],[t14+.2,3.4,[[1318,797],[1318,810]]],[tNi+.4,3.6,[[1310,828],[1300,840]]],[tGa-.3,2.4,[[1298,836],[RX,LINE[0]]]]],.05),   // Longstreet: Hagerstown, back to the pass, over the creek
  WALK("red",RR,redLead,1,122,[[tRe-.7,3.0,[[1370,861],[1343,842]]],[t13,2.6,[[1322,842]]],[tNi+.8,3.6,[[1316,856],[1302,868]]],[tGa-.1,2.4,[[RX,LINE[1]]]]],.05),                               // D. H. Hill: Boonsboro and the pass
  WALK("red",RR,redLead,2,122,[[t9+.4,Math.max(4,t3c+1.6-t9),[[1370,861],[1343,842],[1328,832],[1285,812],[1245,812],[1217,850],[1262,908]]],[tGa+.2,3.6,[[1256,885],[1272,872],[RX,LINE[2]]]]],.05), // Jackson: round by Martinsburg, back over the ford at Shepherdstown
  WALK("red",RR,redLead,3,122,[[t9+1.0,Math.max(3.4,t3c+1.4-t9-1),[[1385,868],[1345,884],[1328,896]]],[tGa+.5,3.8,[[1296,946],[1256,900],[1272,872],[RX,LINE[3]]]]],.05),                        // McLaws: Maryland Heights
  WALK("red",RR,redLead,4,122,[[t9+1.4,Math.max(3.4,t3c+1.4-t9-1.2),[[1372,939],[1330,942]]],[tGa+.9,4.2,[[1290,948],[1256,900],[1272,872],[RX,LINE[4]]]]],.05)];                                // Walker: Loudoun Heights
D.land("lee-crosses",tAc,"the red column is on the river");
D.thread(RR.slice(0,6),.2,tFr,{colour:"red",until:t9+1.2,ease:"none",w:6});
bn(reds[0],"red","Lee","lee_head.png",tLee,tIf-.1,{dx:-190,dy:70,k:1.2}); bn(reds[0],"red","Lee","lee_head.png",t14+1.6,tNi-.3,{dx:-190,dy:70,k:1.2,id:"banner-lee-pass"});
/* ---- McClellan: Washington, Rockville, Frederick, South Mountain, the east bank ---- */
const BR=[[1555,1105],[1512,1030],[1470,962],[1432,905],[1418,874],[1395,868],[1370,861],[1343,842],[1331,831]], BL=D.path(BR), blueLead=D.track(0), atF=BL.L*.70;
blueLead.to(tMc-.2,t9-tMc,atF*.60,"power1.out").to(t9+.2,tIf-t9,atF*.72,"none").to(tIf-.1,t13-tIf+.6,atF*1.0,"none").to(tNo,t14-tNo,atF*1.06,"none");
const BX=1324, BY=[812,830,848,866,884], PASS=[[1366,796],[1372,824],[1370,852],[1358,884],[1408,838]];
const blues=[0,1,2,3,4].map(i=>WALK("blue",BR,blueLead,i,112,[[t14+.1*i,2.6+.15*i,[[1385,865],PASS[i]]],[tDk-.6+.1*i,1.6,[[PASS[i][0]-10,PASS[i][1]]]],[tFs-1.4+.25*i,3.2,[[1343,842],[BX+16,BY[i]+[10,6,2,1,0][i]],[BX,BY[i]]]],...(i<2?[[t16+.3+.45*i,Math.max(3,tX-t16+1.2),[[1319,806+4*i],[1311,800+2*i],[1303-6*i,806+3*i]]]]:[])],tMc-.1+.12*i));
D.thread(BR.slice(0,5),tMc,t13-tMc,{colour:"blue",until:t14,ease:"none",w:6});
bn(blues[0],"blue","McClellan","mcclellan_head.png",tMc,tNi-.3,{dx:200,dy:40,k:1.2});
KEY(P(a,"Union"),t9-.1);
/* a-1: what Lee wrote from Frederick */
name("frederick",tFr,t14-.1);
D.slip(tIn,tCa-.1,"INDEPENDENCE",S(0,{size:60})); D.slip(tFew,t9-.3,"FEW DID",S(0,{size:64,ox:true}));
/* a-2: the split */
D.date(t9,"9 SEPTEMBER 1862");
name("harpers_ferry",tHF,tGa-.1); name("hagerstown",tHa,t14-.1);
const gar=still(D.unit("blue",[1302,918],{t:tGn,id:"garrison"})); D.ring([1302,918],P(b,"Ferry"),{w:190,h:130,until:tIf-.1}); D.slip(tPi,tAn-.2,"FIVE PIECES",S(0,{size:60,ox:true}));
/* a-3: the lost orders */
D.date(t13,"13 SEPTEMBER 1862");
const sh=document.createElement("div"); sh.style.cssText="position:absolute;left:1240px;top:560px;width:430px;height:300px;opacity:0;box-shadow:12px 18px 34px rgba(0,0,0,.6),inset 0 0 60px rgba(120,88,40,.35);background:repeating-linear-gradient(180deg,rgba(60,42,20,0) 0 25px,rgba(60,42,20,.20) 25px 28px),linear-gradient(90deg,rgba(90,64,28,0) 49.2%,rgba(90,64,28,.42) 50%,rgba(255,250,232,.5) 50.8%,rgba(255,250,232,0) 54%),linear-gradient(135deg,#ece0c2,#dccba3)"; document.querySelector("#scr").appendChild(sh);
{ const sy=D.track(620).to(tPa-.4,.4,0,"power3.out").to(t14-.5,.5,-80,"power2.in"), so=D.track(0).set(tPa-.4,1).to(t14-.4,.4,0), sr=D.track(9).to(tPa-.4,.4,-3,"power2.out"); D.always(t=>{ sh.style.opacity=so.at(t); sh.style.transform=`translateY(${sy.at(t).toFixed(1)}px) rotate(${sr.at(t).toFixed(2)}deg)`; }); }
D.land("the-lost-orders",tPa,"a folded sheet of paper lands beside Frederick"); D.slip(tCo,t14-.4,"LEE’S ORDERS",{left:1290,top:885,size:52,rot:-3,ox:true});
/* "where the pieces of his army were going": each road is drawn once more, one after the other */
[[[1420,925],[1385,868],[1343,842],[1331,829],[1318,797],[1306,768]],[[1343,842],[1328,832],[1285,812],[1245,812],[1217,850],[1262,908]],[[1385,868],[1345,884],[1328,896]],[[1420,925],[1372,939],[1330,942]]].forEach((r,i)=>D.thread(r,tSa+.9*i,Math.max(2.5,tNo-tSa-1.8),{colour:"red",until:t14-.2+.1*i,ease:"none",w:7})); D.land("the-pieces-roads",tSa,"the roads of the split army are drawn");
ARMY("blue",[[1432,905],[1418,874],[1398,868],[1384,865]],2,tNo,t14-tNo+.3,t14+.5,{noroad:1,id:"the-union-army-sets-off"});
/* a-4: South Mountain */
D.date(t14,"14 SEPTEMBER 1862");
D.ring([1343,843],tSM,{w:330,h:330,until:tNi-.1,id:"ring-south-mountain"}); D.slip(tSM,tNi-.1,"SOUTH MOUNTAIN",{left:110,bottom:130,size:54});
D.num(t5,tNi-.2,{n:"ABOUT 5,000",caption:"LOST, BOTH SIDES",size:110,right:90,top:120,id:"5000-south-mountain"});
D.night(tDk-.4,true); D.slip(tGi,tTh-.1,"BACK ACROSS THE RIVER",S(0,{size:48})); D.slip(tJa,t12-.4,"WORD FROM JACKSON",S(0,{size:50,ox:true}));
D.ring([1302,918],tH2,{w:190,h:130,until:tGa-.2,id:"ring-ferry-2"});
bn(reds[2],"red","Jackson","jackson_head.png",tJa,tGa+.2,{k:1.1,dx:-150});
/* h-1: Harpers Ferry falls; both armies come to the creek */
D.night(t12-1.0,false);
D.num(t12,tGa-.3,{n:"12,000+",caption:"UNION SOLDIERS",size:140,right:90,top:110,id:"12000-surrender"});
D.slip(tSu,tGa-.3,"SURRENDER",{right:110,top:410,size:60,ox:true}); D.hide(gar,tSu+.25,.5); [[[1278,880],[1290,903]],[[1338,884],[1316,904]],[[1336,948],[1314,934]]].forEach((r,i)=>{ const u=still(D.unit("red",r[0],{t:tH2-1.2+.1*i,k:.8})); D.move(u,[r[1]],tH2-.8+.1*i,Math.max(3,t12-tH2+.6)); D.hide(u,tGa-.2,.4); }); D.land("the-ring-closes",tH2,"the red boxes close on Harpers Ferry");
D.date(t15,"15 SEPTEMBER 1862");
D.land("boxes-on-the-ridge",tRi,"the red boxes come together on the ridge");
bn([RX-6,830],"red","Lee","lee_head.png",tGa+.4,null,{dx:-200,dy:120,k:1.2,id:"banner-lee-ridge"}); bn([BX+6,830],"blue","McClellan","mcclellan_head.png",P(k,"McClellan's"),null,{dx:200,dy:120,k:1.2,id:"banner-mcclellan-creek"});
D.thread([[1309,807],[1312,820],[1310,832],[1306,843],[1304,851]],tCr-.05,.7,{colour:"#8fd0ea",w:6}); D.thread([[1278,838],[1281,846],[1278,854],[1277,863],[1287,866],[1295,874],[1297,884],[1299,900]],tPo-.05,.7,{colour:"#8fd0ea",w:8});
D.slip(tCr,t16-.2,"ANTIETAM CREEK",{right:110,bottom:130,size:50}); D.slip(tPo,t16-.2,"THE POTOMAC",{left:110,bottom:130,size:50});
D.date(t16,"16 SEPTEMBER 1862"); D.night(tSk,true); D.land("hooker-crosses",tX,"two blue boxes are over the creek");
D.ring([1306,848],tEn,{w:420,h:470,until:null,id:"ring-antietam"});
D.date(tDive+.1,"17 SEPTEMBER 1862"); D.night(tDive+.2,false);
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
