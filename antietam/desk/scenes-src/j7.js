/* j7 = A. P. Hill's march (h-7, first sentence, --pre 2.0), home sheet: from Harpers Ferry over the ford to the end of Lee's line, seventeen miles, while the two armies stand locked at the creek; then the camera falls onto the Union left */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1306,y:850,s:3.2,tilt:6,rot:0}, breathe:false}); bare(...HOME7);
const k="h-7", tLa=P(k,"late"), tHi=P(k,"Ambrose"), tAr=P(k,"arrived"), t17=P(k,"seventeen"), tHF=P(k,"Harpers"), tFe=P(k,"Ferry"), tDive=tFe+.75;
D.date(0,"17 SEPTEMBER 1862");
D.cam(.15,2.4,{x:1300,y:882,s:1.75,tilt:10,rot:0},"sine.out"); D.drift(2.6,tAr-2.8,{push:.05}); D.cam(tAr-.1,3.0,{x:1302,y:872,s:2.15,tilt:8,rot:0},"sine.inOut"); D.drift(tAr+2.9,Math.max(.2,tDive-tAr-3.0),{push:.04}); D.cam(tDive,D.DUR-tDive,{x:1306,y:858,s:7.5,tilt:2,rot:0},"power2.in");
const U=(s,p)=>still(D.unit(s,p)), bl=[823,838,853].map(y=>U("blue",[1326,y])), rd=[823,838,853].map(y=>U("red",[1290,y]));
/* the column: one road, one box length between the boxes */
const RD=[[1302,918],[1290,926],[1268,905],[1262,888],[1274,874],[1290,868],[1296,866]], R=D.path(RD), t0=Math.max(.6,tLa-.4), t1=tFe-.1, lead=D.track(0).to(t0,t1-t0,1,"sine.inOut");
[0,1,2].forEach(i=>{ const u=D.unit("red",RD[0],{hidden:true}), gap=t=>34*i*2.1/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,lead.at(t)*R.L-gap(t))); let tv=t0; while(tv<D.DUR-1&&lead.at(tv)*R.L<gap(tv)+2) tv+=F1; u.op.to(i?tv:.3,.25,1); if(!i) bn(u,"red","A. P. Hill","ap_hill_head.png",tHi,null,{k:1.2,dx:-170,dy:60}); });
D.thread(RD,t0,t1-t0,{colour:"red",until:null,ease:"sine.inOut",w:6}); D.land("hill-arrives",tAr,"the red column is over the river");
D.num(t17,tDive-.1,{n:"17",caption:"MILES",size:170,right:120,top:150,id:"17-miles"}); name("harpers_ferry",tHF,tDive+.3);
KEY(.6,tDive);
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
