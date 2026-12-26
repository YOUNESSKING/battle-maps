/* j5 = between the West Woods and the Sunken Road (h-5, first sentence, --pre 2.0), valley sheet: we come up out of the smoke, see the whole field and both armies, the fighting moves south, and the camera falls onto the lane (critic A 4: no dissolve between two battles) */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1240,y:660,s:1.5,tilt:8,rot:0}, breathe:false}); bare(...VALLEY);
const k="h-5", t0=P(k,"The fighting"), tSo=P(k,"south"), tLa=P(k,"farm lane"), tFi=P(k,"fields"), tDive=tFi+1.15, L=[1322,780];
D.date(0,"17 SEPTEMBER 1862");
D.cam(.15,2.3,{x:1370,y:790,s:.72,tilt:15,rot:-.6},"sine.out"); D.cam(tSo-.4,2.6,{x:1330,y:775,s:1.05,tilt:11,rot:-.2},"sine.inOut"); D.drift(tSo+2.2,Math.max(.2,tDive-tSo-2.3),{push:.05}); D.cam(tDive,D.DUR-tDive,{x:L[0],y:L[1],s:6.6,tilt:2,rot:0},"power2.in");
const U=(s,p)=>still(D.unit(s,p)), bN=[[1160,585],[1225,575],[1290,590]].map(p=>U("blue",p)), rN=[[1150,672],[1215,664]].map(p=>U("red",p));
const bF=[[1385,560],[1450,575],[1515,590],[1580,610]].map(p=>U("blue",p)), rL=[[1190,745],[1235,800],[1290,850],[1345,900]].map(p=>U("red",p)), bB=[[1470,1040],[1475,1100]].map(p=>U("blue",p)), rB=[[1330,1050]].map(p=>U("red",p));
[[1262,706],[1322,712],[1382,728],[1440,752]].forEach((p,i)=>D.move(bF[i],[[(bF[i].pos(0)[0]/2+p[0])/2,(bF[i].pos(0)[1]/2+p[1])/2-8],p],t0+.1+.12*i,tLa-t0+.9));
[[1240,775],[1298,790],[1356,808],[1412,832]].forEach((p,i)=>D.move(rL[i],[p],t0+.35+.12*i,tLa-t0+.5));
D.land("the-fight-moves-south",tSo,"the boxes of both armies move south");
D.thread([[1262,762],[1298,768],[1322,778],[1344,790]],tLa-.05,.7,{colour:"#f6eeda",w:8}); D.ring(L,tLa,{w:330,h:190,until:null,id:"ring-lane"});
KEY(.6,tDive);
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
