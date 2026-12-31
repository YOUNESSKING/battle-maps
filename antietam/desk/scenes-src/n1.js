/* n1 = chapter 2, n-1..n-4, on the valley sheet: the night of the 17th, the 18th, the retreat. Small boxes and slips only, no battle look.
   "Poffenberger" and "Pry" are not spoken here, so neither name is printed (owner's rule 1). */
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
/* a wagon has its own small sign: a rounded cover on two wheels (the plain chip stays for farms, the wounded and the graves) */
const wagon=(p,t,o)=>{ const u=mark(p,t,Object.assign({k:.5},o||{})), b=u.b; b.style.borderRadius="16px 16px 2px 2px"; for(const x of [3,29]){ const w=document.createElement("div"); w.style.cssText=`position:absolute;left:${x}px;bottom:-11px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#2a1c0d;border:3px solid ${(o&&o.edge)||"#f3e9d2"}`; b.appendChild(w); } return u; };
const fromDark=()=>{ D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut"); };
const KEY=(t0,t1)=>D.key(t0,t1,[["blue","UNION"],["red","CONFEDERATE"]]);
const chapter=(t,kicker,title)=>D.chapter(t+.55,{kicker,kickerT:t,title,darkFrom:t-.7});       // after the last spoken word: the title is not narrated
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:850,s:.30,tilt:25,rot:-2}, breathe:false}); bare(...VALLEY);
const a="n-1", b="n-2", c="n-3", d="n-4", PF=[1211,463];
D.nightT.v0=.12; D.nightT.to(.7,2.4,.62,"sine.inOut"); D.lampT.v0=1; D.lampT.to(.7,2.4,.4,"sine.inOut"); D.date(0,"17 SEPTEMBER 1862");
/* ---- n-1 ---- */
const tNi=P(a,"night"), tTh=P(a,"thousands"), tCl=P(a,"Clara"), tFa=P(a,"farm"), tMd=P(a,"midday"), tWa=P(a,"wagon"), tSu=P(a,"surgeons"), tCo=P(a,"corn"), tDk=P(a,"darkness"), tLn=P(a,"lanterns"), tWo=P(a,"worked"), t2=P(b,"Earlier");
D.time(tNi,"NIGHT");
const men=[[1180,560],[1262,548],[1230,610],[1300,618],[1150,640],[1215,680],[1290,700],[1350,735],[1262,762],[1330,800],[1395,772],[1180,750],[1400,905],[1330,960],[1440,1000],[1385,1050]].map((p,i)=>mark(p,tTh+.05*i,{k:.24,until:t2-.42}));
D.land("the-wounded-out-there",tTh,"small pale marks over the field"); 
D.to(PF,tCl-1.0,2.2,.95,{dx:-260,dy:170}); D.drift(tCl+1.3,10.5,{push:.05});
bn(PF,"blue","Clara Barton","barton_head.png",tCl,tDk-.2);
D.slip(tFa,tSu-.42,"A FARM BEHIND THE UNION RIGHT",S(0,{size:44})); D.slip(tWa,tSu-.42,"A WAGON OF SUPPLIES",S(2));
const wg=wagon([1400,277],tMd,{k:.6,until:tDk}); D.move(wg,[[1345,300],[1332,390],[1300,455]],tMd-.1,tSu-tMd);

D.nightT.to(tDk-.1,1.2,.88,"sine.inOut"); D.lampT.to(tDk-.1,1.2,.2,"sine.inOut"); D.cam(tDk-.1,5.4,{x:1290,y:520,s:1.12,tilt:10,rot:0},"sine.inOut");
[[1211,463,tLn],[1160,505,tLn+.35],[1268,500,P(a,"packed")],[1215,545,tWo],[1290,425,tWo+.2]].forEach(q=>D.torch([q[0],q[1]],q[2]-.12,P(c,"The next")-.4,{fade:.15,scale:.2}));
D.land("the-lanterns",tLn,"the lantern points light up"); D.land("lanterns-more",tWo,"two more"); 
/* ---- n-2 the reading ---- */
const tKn=P(b,"knelt"), tDr=P(b,"drink"), tLw=P(b,"As she"), tHo=P(b,"tore"), tI=P(b,"I have never"), tNv=P(b,"never mended"), t3=P(c,"The next");
D.cam(t2-.1,3.4,{x:1250,y:610,s:1.0,tilt:11,rot:0},"sine.inOut"); D.drift(t2+3.3,11,{push:.05}); GOON(tHo-.3,2.6,-30,-30,1.1);

D.slip(P(b,"later"),t3-.42,"HER OWN ACCOUNT, WRITTEN LATER",S(0,{size:44})); 
CAP(D.doc(tLw,t3-.42,{img:"doc_barton_p201.jpg",h:288,lines:4,xh:28,pitch:60,pageW:1856,pageH:2908,textR:1540,w:1740,crop:[120,2140],cap:"Clara Barton’s own account · W. E. Barton, The Life of Clara Barton (1922)",marks:[{rect:[1352,2264,172,54],t:tI,dur:.35,id:"mark-i-have"},{rect:[136,2324,995,54],t:tNv,dur:2.2,id:"mark-never-mended"}]}));
/* ---- n-3 the eighteenth ---- */
const t18=P(c,"eighteenth"), tBo=P(c,"both armies"), tNe=P(c,"Neither"), tTr=P(c,"unofficial"), tRe=P(c,"to reach"), tBt=P(c,"between"), tNo=P(c,"not be"), tMc=P(c,"McClellan"), tFr=P(c,"fresh"), tBa=P(c,"barely"), tNs=P(c,"not send"), t4=P(d,"That night");
D.nightT.to(t3-.3,1.6,0,"sine.inOut"); D.lampT.to(t3-.3,1.6,1,"sine.inOut"); D.date(t18,"18 SEPTEMBER 1862"); D.time(t3-.2,null);
D.cam(t3-.2,3.0,{x:1400,y:720,s:.72,tilt:15,rot:-.6},"sine.inOut"); D.drift(t3+2.8,13.2,{push:.05});
const red=[[1130,590],[1140,690],[1160,790],[1190,890]].map((p,i)=>D.unit("red",p,{t:tBo,id:i?null:"both-lines"})), blu=[[1310,560],[1345,660],[1385,760],[1420,860]].map(p=>D.unit("blue",p,{t:tBo}));
KEY(P(c,"armies"),t4-.2);
D.cam(P(c,"In places")+.1,3.0,{x:1390,y:745,s:.77,tilt:14,rot:-.5},"sine.inOut");
D.slip(tNe,tTr-.42,"NEITHER ATTACKED",S(0,{size:58}));
D.slip(tTr,tMc-.42,"UNOFFICIAL TRUCES",S(0,{size:58})); const tru=[[1215,600],[1240,680],[1262,760],[1300,850]].map((p,i)=>mark(p,P(c,"truces")+.12*i,{k:.36,until:tMc-.42})); D.land("the-truces",P(c,"truces"),"pale marks between the lines");
D.slip(tNo,tMc-.42,"NOT REACHED",S(2,{ox:true}));
D.cam(tMc-.8,2.4,{x:1500,y:770,s:.82,tilt:13,rot:-.4},"sine.inOut"); D.drift(tMc+1.7,5.6,{push:.04});
bn([1490,735],"blue","McClellan","mcclellan_head.png",tMc,t4-.2);
const res=ARMY("blue",[[2300,300],[1980,420],[1765,534],[1640,650],[1560,770],[1530,880],[1535,985]],5,t18-.4,tFr-t18+.6,t4-.1,{k:.9,id:"fresh-troops-come-up",what:"fresh blue boxes come down the Boonsboro pike"});
res.forEach(u=>u.sc.to(tFr+.3,.25,1.14,"sine.inOut").to(tFr+.55,.35,1,"sine.inOut").to(tBa,.25,1.14,"sine.inOut").to(tBa+.25,.35,1,"sine.inOut"));
D.slip(tFr,t4-.42,"FRESH TROOPS",S(0,{size:58})); D.slip(tNs,t4-.42,"NOT SENT IN",S(2,{ox:true}));
/* ---- n-4 the retreat: no road to the ford is printed, the column goes across country from the pike ---- */
const tWa2=P(d,"waded"), tBF=P(d,"Boteler's"), tVi=P(d,"back into"), tFo=P(d,"A Union"), t20=P(d,"twentieth"), tDb=P(d,"driven"), tSh=P(d,"Shepherdstown"), tIn=P(d,"invasion"), tLe=P(d,"Lee left"), t2k=P(d,"two thousand"), tMe=P(d,"medical"), t10=P(d,"well over");
D.nightT.to(t4-.2,1.6,.55,"sine.inOut"); D.lampT.to(t4-.2,1.6,.5,"sine.inOut"); D.hide(blu,t4-.2,.5); D.hide(red,t4-.2,.4);
D.cam(t4-.3,2.4,{x:1000,y:1190,s:.74,tilt:14,rot:-.5},"sine.inOut");
const col=D.column(["r","r","r","r"],[[1150,985],[1060,1010],[985,1060],[925,1140],[880,1240],[857,1330],[848,1400],[820,1500],[770,1590]],{gap:128});
/* the boxes enter the road one by one: a box shows only once it has left the start */
{ const q0=col.P.at(0), gone=D.track(1).to(tFo-.3,.4,0); col.units.forEach((u,i)=>{ u.op={at:t=>{ const q=u.pos(t), d=Math.hypot(q[0]-q0[0],q[1]-q0[1])*D.camAt(t).s; return Math.max(0,Math.min(1,(t-t4-.3)/.3))*Math.min(1,Math.max(0,(d-(i?6:-40))/40))*gone.at(t); },to(){}}; }); }
/* the box is drawn above the night layer, on the spot of its map box, so red stays red */
{ const SCR=document.querySelector("#scr"); col.units.forEach(u=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.cssText="margin:0;left:0;top:0;transform-origin:0 0"; SCR.insertBefore(e,SCR.firstChild); u.b.style.visibility="hidden"; D.always(t=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter=`brightness(${(1-.12*D.nightT.at(t)).toFixed(3)})`; }); }); }
col.march(t4+.3,tVi-t4+.9,1); 
{ const l=name("botelers_ford",tBF,tDb+.6).lb; l.style.left=(parseFloat(l.style.left)+600)+"px"; l.style.top=(parseFloat(l.style.top)-190)+"px"; }       // the name hangs east of the crossing, clear of the boxes
 D.land("lee-wades",tWa2,"the red column is on its way to the river");
D.night(tFo-.4,false,1.6);
const uf=D.unit("blue",[990,1200],{t:P(d,"Union"),id:"a-union-force"}); D.move(uf,[[895,1290],[848,1380],[856,1450]],P(d,"followed")-.3,1.7);
const cs=[still(D.unit("red",[770,1475],{t:t20,id:"red-boxes-wait"})),still(D.unit("red",[770,1535],{t:t20}))]; D.date(t20,"20 SEPTEMBER 1862");
D.move(cs[0],[[800,1438]],tDb+.1,1.1); D.move(cs[1],[[800,1500]],tDb+.1,1.1); D.move(uf,[[848,1380],[900,1285]],tDb,1.4); D.land("driven-back",tDb,"the blue box goes back over the river");
D.cam(tDb-1.4,2.2,{x:770,y:1230,s:.78,tilt:13,rot:-.4},"sine.inOut");
name("shepherdstown",tSh,tLe-.2); D.slip(tDb,tIn-.42,"DRIVEN BACK",S(0,{ox:true,size:58}));
D.slip(tIn,tLe-.42,"THE INVASION WAS OVER",S(0)); ARMY("red",[[820,1500],[770,1590],[650,1650],[500,1690],[320,1740]],3,t20-.4,t2k+3.6-t20,t2k+3.4,{id:"lee-goes-on-south"}); ARMY("blue",[[1467,857],[1330,915],[1199,966],[1090,1060],[985,1180]],3,P(d,"followed")-1.2,6.5,tLe,{k:.75});
D.hide([uf,...cs],tLe-.3,.4); D.cam(tLe-.5,2.8,{x:1330,y:800,s:.6,tilt:17,rot:-.8},"sine.inOut"); D.drift(tLe+2.3,Math.max(1,t10-tLe-1.6),{push:.04});
D.num(t2k,tMe-.42,{n:"2,000+",caption:"WOUNDED LEFT BEHIND",size:160,right:110,top:120,id:"2000-left-behind"});
[[1120,640],[1170,720],[1130,800],[1200,860],[1090,730],[1240,800],[1110,890],[1180,600]].forEach((p,i)=>mark(p,t2k+.06*i,{k:.3,colour:"#d4472f",edge:"#f6eeda"}));

D.num(t10,D.DUR-3.4,{n:"10,000+",caption:"WOUNDED MEN",size:150,right:110,top:300,id:"10000-wounded"});
[[1330,560],[1380,640],[1340,720],[1420,760],[1450,660],[1390,860],[1500,700],[1470,840],[1300,640],[1530,800],[1420,560],[1510,600]].forEach((p,i)=>mark(p,t10+.05*i,{k:.3,colour:"#1e3f94",edge:"#f6eeda"}));
D.date(D.DUR-3.7,null);      // the old date is gone before the card: the next scene opens on its own
D.cam(t10+.9,2.6,{x:1440,y:840,s:.38,tilt:22,rot:-1.5},"sine.inOut"); chapter(D.DUR-2.8,"CHAPTER 3","SEVENTEEN THOUSAND");
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
