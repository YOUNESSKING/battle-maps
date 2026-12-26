/* d2 = chapter 1 opens, h-1, on the home sheet, after the first film's f-1..f-8 (owner 26 Dec: "we see where all the armies are heading to"): both armies stay on the desk from their first word to the dive. Lee crosses near White's Ford and splits (Special Orders 191); McClellan follows from Washington; both come to Antietam Creek; the camera falls onto the red ring. */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:860,s:.35,tilt:22,rot:-1.4}, breathe:false}); bare(...HOME7); fromDark();
const k="h-1", tSe=P(k,"September"), tLee=P(k,"Lee"), tAc=P(k,"across"), tMa=P(k,"into Maryland"), tMc=P(k,"McClellan's"), tLa=P(k,"far larger"), tLs=P(k,"Lee split"), tGn=P(k,"garrison"), tHF=P(k,"Harpers"), t12=P(k,"twelve thousand"), tSu=P(k,"surrendered"), t15=P(k,"fifteenth"), tTh=P(k,"Then he"), tGa=P(k,"gathered"), tRi=P(k,"ridge"), tSh=P(k,"Sharpsburg"), tCr=P(k,"Antietam Creek"), tPo=P(k,"Potomac",2), tBk=P(k,"back"), tDive=tBk+.55;
D.date(tSe,"SEPTEMBER 1862");
/* ---- the whole camera first: the boxes measure their spacing with it ---- */
D.cam(.5,3.2,{x:1425,y:985,s:.92,tilt:14,rot:-.6},"sine.inOut"); D.cam(tMa+.3,2.8,{x:1455,y:955,s:.86,tilt:14,rot:-.5},"sine.inOut"); D.drift(tMc+1.0,tLs-tMc-1.1,{push:.08,dy:-60});
D.cam(tLs-.1,2.6,{x:1325,y:862,s:1.52,tilt:10,rot:-.2},"sine.inOut"); D.drift(tLs+2.6,tTh-tLs-2.9,{push:.06});
D.cam(tTh-.2,3.0,{x:1306,y:850,s:2.35,tilt:8,rot:0},"sine.inOut"); D.drift(tTh+2.9,tDive-tTh-2.9,{push:.05});
D.cam(tDive,D.DUR-tDive,{x:1306,y:846,s:7.5,tilt:2,rot:0},"power2.in");
/* ---- a box walks its road by distance: file = keeps its place behind the lead while the army is one column; legs = [t, seconds, path piece reached] afterwards ---- */
const c01=v=>Math.max(0,Math.min(1,v)), E=u=>u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2;
const WALK=(side,road,lead,i,gap,legs,t0)=>{ const u=D.unit(side,road[0],{hidden:true}); { let tv=t0; while(tv<D.DUR&&lead.at(tv)<i*gap/D.camAt(tv).s) tv+=F1; u.op.to(tv,.25,1); }   // a box shows only when the box before it has left the road's start
  const R=D.path(road), file=t=>R.at(Math.max(0,lead.at(t)-i*gap/D.camAt(t).s)); const L=[]; let from=null;
  for(const [t,d,pts] of legs){ const a=from||file(t); const p=D.path([[a[0]/2,a[1]/2]].concat(pts)); L.push({t,d,p}); from=p.at(p.L); }
  u.pos=t=>{ let m=null; for(const g of L) if(t>=g.t) m=g; return m?m.p.at(m.p.L*E(c01((t-m.t)/m.d))):file(t); }; return u; };
/* ---- Lee: Leesburg, White's Ford, Frederick; then the five columns of Special Orders 191 ---- */
const RR=[[1240,1210],[1322,1078],[1363,1015],[1397,980],[1420,925],[1418,874],[1370,861],[1343,842]], RL=D.path(RR), redLead=D.track(350);
redLead.to(.2,3.6,RL.L*.597,"none").to(3.8,4.6,RL.L*.852,"none").to(8.4,3.8,RL.L*.952,"none");
const LINE=[826,840,854,868], RX=1288;                                                    // on the ridge, west of the creek
const reds=[
  WALK("red",RR,redLead,0,136,[[tLs-.1,3.4,[[1331,831],[1318,797],[1306,768]]],[tTh-.1,3.2,[[1300,800],[RX,LINE[0]]]]],.05),            // to Hagerstown, back down the pike
  WALK("red",RR,redLead,2,140,[[tLs+.8,3.0,[[1343,842],[1331,829]]],[tTh+.1,2.6,[[1313,840],[RX,LINE[1]]]]],.05),                            // to Boonsboro and the mountain, back through Keedysville
  WALK("red",RR,redLead,1,136,[[tLs+.35,5.0,[[1343,842],[1328,832],[1285,812],[1245,812],[1217,850],[1270,912]]],[tTh,3.2,[[1262,885],[1276,868],[RX,LINE[2]]]]],.05), // round by Martinsburg, back over the ford at Shepherdstown
  WALK("red",RR,redLead,3,136,[[tLs+1.2,3.8,[[1385,868],[1339,885],[1322,893]]]],.05),                                                     // Maryland Heights: still there when the others leave
  WALK("red",RR,redLead,4,136,[[tLs+1.2,3.8,[[1372,939],[1326,944]]],[tTh+.2,3.4,[[1290,948],[1262,890],[1276,868],[RX,LINE[3]]]]],.05)];   // Loudoun Heights
D.land("lee-crosses",tAc,"the red column is on the river");
D.thread(RR.slice(0,7),.2,8.2,{colour:"red",until:tLs+2.2,ease:"none",w:6});
bn(reds[0],"red","Lee","lee_head.png",tLee,tLs+.5,{dx:0,k:1.2});
/* ---- McClellan: Washington, Rockville, Frederick, South Mountain, the east bank ---- */
const BR=[[1555,1105],[1512,1030],[1470,962],[1432,905],[1418,874],[1370,861],[1343,842],[1331,831]], BL=D.path(BR), blueLead=D.track(0);
const atF=BL.L*.70; blueLead.to(tMc-.2,tLs-tMc,atF*.46,"power1.out").to(tLs-.2,4.6,atF,"none").to(tLs+4.5,tTh-tLs-4.4,BL.L*.90,"none");
const BX=1324, BY=[818,832,846,860,874];
const blues=[0,1,2,3,4].map(i=>WALK("blue",BR,blueLead,i,116,[[tTh+[.2,1.5,2.0,2.45,2.9][i],2.2,[[1348,BY[i]+[14,8,3,2,2][i]],[BX,BY[i]]]]],tMc-.1+.12*i));
D.thread(BR.slice(0,5),tMc,7.6,{colour:"blue",until:tTh,ease:"none",w:6});
bn(blues[0],"blue","McClellan","mcclellan_head.png",tMc,tLs+.5,{k:1.2});
KEY(P(k,"Union"),tLs-.1);
/* ---- Harpers Ferry ---- */
name("harpers_ferry",tHF,tTh-.1);
const gar=still(D.unit("blue",[1302,918],{t:tGn,id:"garrison"})); D.ring([1302,918],P(k,"Ferry"),{w:190,h:130,until:tTh-.1});
D.num(t12,tTh-.42,{n:"12,000+",caption:"UNION SOLDIERS",size:140,right:90,top:110,id:"12000-surrender"});
D.slip(tSu,tTh-.42,"SURRENDER",{right:110,top:410,size:60,ox:true}); D.hide(gar,tSu+.25,.5);
D.date(t15,"15 SEPTEMBER 1862");
/* ---- both armies come to the creek ---- */
D.land("boxes-on-the-ridge",tRi,"the red boxes come together on the ridge");
bn([RX-6,826],"red","Lee","lee_head.png",tTh+1.9,null,{dx:-190,dy:120,k:1.2,id:"banner-lee-ridge"}); bn([BX+6,826],"blue","McClellan","mcclellan_head.png",tTh+2.4,null,{dx:190,dy:120,k:1.2,id:"banner-mcclellan-creek"});
D.thread([[1309,807],[1312,820],[1310,832],[1306,843],[1304,851]],tCr-.05,.7,{colour:"#8fd0ea",w:6}); D.thread([[1278,838],[1281,846],[1278,854],[1277,863],[1287,866],[1295,874],[1297,884],[1299,900]],tPo-.05,.7,{colour:"#8fd0ea",w:8});
D.slip(tCr,tDive-.1,"ANTIETAM CREEK",{right:110,bottom:130,size:50}); D.slip(tPo,tDive-.1,"THE POTOMAC",{left:110,bottom:130,size:50});
D.ring([1306,848],tSh,{w:420,h:470,until:null,id:"ring-antietam"});
D.date(tDive+.1,"17 SEPTEMBER 1862");
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
