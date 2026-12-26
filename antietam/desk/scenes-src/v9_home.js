/* v9_home = the opening's home view, k-1 with --pre 1.0 (scene seconds = film seconds). The title from space lies over the first 7-8 s and the kit's desk shot takes the last words:
   until "In London" the sheet is bare (LOCK 2i). London is not on this sheet: a slip, no place. */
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
const fromDark=()=>{ D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut"); };
const KEY=(t0,t1)=>D.key(t0,t1,[["blue","UNION"],["red","CONFEDERATE"]]);
const chapter=(t,kicker,title)=>D.chapter(t+.55,{kicker,kickerT:t,title,darkFrom:t-.7});       // after the last spoken word: the title is not narrated
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
D.init({home:{x:1440,y:820,s:.30,tilt:25,rot:0}, start:{x:1440,y:820,s:.30,tilt:25,rot:0}, breathe:false});
bare(...HOME7); D.view(0,"whole_nokey");
const k="k-1", tL=P(k,"In London"), tWe=P(k,"weighing"), tSe=P(k,"separation"), tIn=P(k,"In Washington"), tWa=P(k,"Washington"), tPr=P(k,"proclamation"), tAs=P(k,"aside"), tVi=P(k,"waiting"), tBo=P(k,"Both"), tDay=P(k,"single day"), tCr=P(k,"creek"), tSh=P(k,"Sharpsburg"), tAn=P(k,"Antietam");
D.cam(tL-.9,5.0,{x:1560,y:830,s:.34,tilt:24,rot:0},"sine.inOut");
D.date(tL,"1862");
D.slip(P(k,"London"),tIn-.42,"LONDON",S(0,{size:64}));
D.slip(tWe,tIn-.42,"WEIGHING A PEACE",S(1,{top:275})); D.slip(tSe,tIn-.42,"BUILT ON SEPARATION",S(2,{top:390,ox:true}));
D.to([1585,1102],tIn-.1,2.0,.62,{dx:-250,dy:60}); D.drift(tIn+1.9,4.6,{push:.05});
name("washington",tWa,tBo-.1);
D.slip(tPr,tBo-.42,"A PROCLAMATION OF FREEDOM",S(0,{size:48})); D.slip(tAs,tBo-.42,"PUT ASIDE",S(1)); D.slip(tVi,tBo-.42,"WAITING FOR A VICTORY",S(2,{ox:true}));
D.to("sharpsburg",tBo-.1,3.4,.95,{dx:120,dy:40}); D.drift(tBo+3.3,D.DUR-tBo-3.3,{push:.06});
D.slip(tDay,tAn-.42,"A SINGLE DAY",S(0,{size:60}));
D.ring("sharpsburg",tCr,{w:110,h:84});
D.pin("sharpsburg","red",{t:tSh,k:1.4,id:"pin-sharpsburg"});
{ const l=name("sharpsburg",tAn,null).lb; l.style.left=(parseFloat(l.style.left)-150)+"px"; }     // the name hangs clear of the ring
/* the two armies are on the road from the moment the home view shows (the critics' note: boxes by 0:07): Lee north over the Potomac to Frederick and west to Sharpsburg, McClellan out of Washington behind him. General roads of 4 to 15 September; the exact marches are in d2. */
ARMY("red",[[1425,1240],[1440,1120],[1462,1010],[1432,930],[1418,874],[1384,860],[1340,838],[1296,854]],3,6.6,tSh-6.6,D.DUR+1,{k:.62,gap:96,id:"lee-marches-north"});
ARMY("blue",[[1640,1200],[1555,1118],[1515,1030],[1470,950],[1428,890]],3,8.6,tSh-7.6,D.DUR+1,{k:.62,gap:96,id:"the-union-army-follows"});
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
