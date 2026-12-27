/* j7 = A. P. Hill's march (h-7, first sentence, --pre 2.0), valley sheet: his column comes up from Harpers Ferry, wades the Potomac at Boteler's Ford (the ford of n1, not at Shepherdstown: critic A, cut 6) and passes below Sharpsburg to the end of Lee's line, while Burnside's corps climbs from the bridge; then the camera falls onto the Union left. (Critics of cut 4: on the home sheet the seventeen miles were a thumb wide and blurred.) */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1390,y:1000,s:1.35,tilt:9,rot:0}, breathe:false}); bare(...VALLEY);
const k="h-7", tLa=P(k,"late"), tHi=P(k,"Ambrose"), tAr=P(k,"arrived"), t17=P(k,"seventeen"), tHF=P(k,"Harpers"), tFe=P(k,"Ferry"), tDive=tFe+.75;
D.date(0,"17 SEPTEMBER 1862");
D.cam(.05,3.0,{x:1030,y:1180,s:.66,tilt:15,rot:-.6},"sine.inOut"); D.drift(3.1,Math.max(.2,tAr-3.4),{push:.03}); D.cam(tAr-.2,3.4,{x:1210,y:1010,s:.98,tilt:12,rot:-.2},"sine.inOut"); D.drift(tAr+3.3,Math.max(.2,tDive-tAr-3.4),{push:.04}); D.cam(tDive,D.DUR-tDive,{x:1330,y:1085,s:6.6,tilt:2,rot:0},"power2.in");
const U=(s,p)=>still(D.unit(s,p)), rd=[[1262,640],[1285,725],[1300,812],[1270,905]].map(p=>U("red",p)), bl=[[1375,590],[1405,680],[1400,775]].map(p=>U("blue",p));
/* Burnside's corps climbs from the bridge toward the town; one red box gives way in front of it */
const bu=[[1420,1010],[1430,1090],[1425,1165]].map(p=>U("blue",p)); [[1330,985],[1338,1062],[1345,1140]].forEach((p,i)=>D.move(bu[i],[p],.8+.2*i,Math.max(3,tAr-1),"sine.inOut")); const gv=U("red",[1300,1010]); D.move(gv,[[1262,985]],1.0,Math.max(2.6,tAr-1.4),"sine.inOut");
/* the column: one road, one box length between the boxes */
const RD=[[735,1690],[775,1590],[822,1500],[848,1400],[857,1330],[885,1240],[930,1150],[1000,1080],[1090,1030],[1165,1015],[1210,1065],[1226,1130],[1245,1170]], R=D.path(RD), t0=.35, t1=tFe+.1, lead=D.track(.06).to(t0,t1-t0,1,"sine.inOut"), gap=112;
[0,1,2,3].forEach(i=>{ const u=D.unit("red",RD[0],{hidden:true}); u.dt=null; const q=t=>lead.at(t)*R.L-i*gap/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); let tv=0; while(tv<D.DUR-1&&q(tv)<4) tv+=F1; u.op.to(i?tv:0,.25,1); if(!i) bn(u,"red","A. P. Hill","ap_hill_head.png",tHi,null,{k:1.2,dx:-370,dy:75}); });
D.thread(RD,t0,t1-t0,{colour:"red",until:null,ease:"sine.inOut",w:6}); D.land("hill-arrives",tAr,"the red column is over the river");
D.num(t17,tDive-.1,{n:"17",caption:"MILES",size:170,right:120,top:150,id:"17-miles"}); D.slip(tHF,tDive-.1,"FROM HARPERS FERRY",{right:110,bottom:130,size:46});
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
