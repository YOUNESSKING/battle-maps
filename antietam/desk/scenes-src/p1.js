/* p1 = chapter 5 opens, p-1, on the valley sheet. Gardner's plates WITHOUT bodies: the church, the bridge, the lone grave. For the sunken road we hold no such plate: the road is ringed on the map instead.
   On "the dead" no picture is shown here (the two wide plates are kept for the next scene). "Dunker" is not spoken, so it stands only in the picture's own caption. */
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
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:760,s:.5,tilt:19,rot:-1}, breathe:false}); bare(...VALLEY); fromDark();
const k="p-1", G="Alexander Gardner · Library of Congress", tGa=P(k,"Alexander"), tGi=P(k,"James"), tSe=P(k,"set up"), tBr=P(k,"Mathew"), tNY=P(k,"New York"), tPh=P(k,"They photographed"), tCh=P(k,"church"), tBg=P(k,"bridge"), tSu=P(k,"sunken"), tAnd=P(k,"And before"), tDe=P(k,"dead"), tOn=P(k,"One plate"), tGr=P(k,"grave"), tBo=P(k,"board"), tNa=P(k,"The name"), tJo=P(k,"John"), t28=P(k,"Twenty-eighth");
D.date(0,"19 SEPTEMBER 1862");
D.cam(0,4.4,{x:1420,y:740,s:.72,tilt:15,rot:-.6},"sine.inOut"); D.drift(4.4,8,{push:.07}); GOON(tBr-.3,2.4,-70,30,1.1);
D.slip(tGa,tBr-.42,"ALEXANDER GARDNER",S(0,{size:56})); D.slip(tGi,tBr-.42,"JAMES GIBSON",S(1,{top:270,size:56}));
ARMY("blue",[[1467,857],[1330,915],[1199,966],[1060,1030],[960,1130],[880,1240]],4,-4.5,tBr+3.1,tBr+.4,{id:"the-army-follows-to-the-river"}); const wg=wagon([1385,890],0,{k:.62,until:tPh-.1}); D.move(wg,[[1330,900],[1238,880],[1236,770]],.3,tSe-.2,"sine.inOut"); D.land("the-camera-is-set-up",tSe,"the wagon mark stands on the field"); D.ring([1236,770],P(k,"camera"),{w:120,h:90,until:tPh-.1,id:"ring-camera"});
D.slip(tBr,tPh-.42,"MATHEW BRADY",S(0,{size:60})); 
D.cam(tPh-.2,3.0,{x:1298,y:830,s:.95,tilt:11,rot:0},"sine.inOut"); D.drift(tPh+2.8,4,{push:.04});
D.picture(tCh,tAnd-.42,{img:"loc_2018671471_antietam-maryland-dunker-church-on-battlefie.jpg",cap:"DUNKER CHURCH, SEPTEMBER 1862",credit:G,w:560,h:420,left:70,top:190,rot:-1.4,kenburns:{from:[2.1,-6,5],to:[2.2,-6,5]}});
D.picture(tBg,tAnd-.42,{img:"loc_2018666238_antietam-md-burnside-s-bridge.jpg",cap:"BURNSIDE BRIDGE, SEPTEMBER 1862",credit:G,w:560,h:420,right:70,top:190,rot:1.2,kenburns:{from:[1.22,0,-2],to:[1.30,0,-3]}});
D.ring([1305,775],tSu,{w:210,h:170,until:tAnd-.1,id:"ring-sunken-road"}); D.tag([1305,775],"THE SUNKEN ROAD",{t:tSu,dx:-235,dy:120,size:36,rot:-.6,until:tAnd-.42});
D.cam(tAnd-.2,4.8,{x:1290,y:720,s:.8,tilt:13,rot:-.3},"sine.inOut"); D.lampT.to(tAnd,1.6,.55,"sine.inOut"); D.lampT.to(tOn-.2,1.0,1,"sine.inOut");

D.picture(tOn,D.DUR-.1,{img:"loc_2018671468_antietam-maryland-a-lone-grave.jpg",cap:"A LONE GRAVE, SEPTEMBER 1862",credit:G,w:810,h:620,left:90,top:170,rot:-1,kenburns:{from:[1.2,0,3],to:[1.9,0,-9]}});
D.slip(tGr,tNa-.42,"A SINGLE FRESH GRAVE",S(0,{size:50})); 
D.slip(tJo,D.DUR-.1,"JOHN MARSHALL",S(1,{size:56,ox:true})); D.slip(t28,D.DUR-.1,"28TH PENNSYLVANIA",S(2,{top:385,size:52}));
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
