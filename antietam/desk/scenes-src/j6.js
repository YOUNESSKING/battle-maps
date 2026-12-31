/* j6 = between the Sunken Road and the bridge (h-6, first sentence, --pre 2.0), valley sheet: up out of the smoke, the battle goes to the south end of the field, the camera falls onto the bridge */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1322,y:785,s:1.5,tilt:8,rot:0}, breathe:false}); bare(...VALLEY);
const k="h-6", t0=P(k,"In the"), tAf=P(k,"afternoon"), tBr=P(k,"stone bridge"), tSo=P(k,"south end"), tFi=P(k,"field"), tDive=tFi+.6, L=[1395,1082];
D.date(0,"17 SEPTEMBER 1862");
D.cam(.15,2.3,{x:1400,y:880,s:.72,tilt:15,rot:.6},"sine.out"); D.cam(tAf-.1,2.7,{x:1390,y:1010,s:1.02,tilt:11,rot:.2},"sine.inOut"); D.drift(tAf+2.6,Math.max(.2,tDive-tAf-2.7),{push:.05}); D.cam(tDive,D.DUR-tDive,{x:L[0],y:L[1],s:6.6,tilt:2,rot:0},"power2.in");
const U=(s,p)=>still(D.unit(s,p)), bN=[[1190,590],[1262,585]].map(p=>U("blue",p)), rN=[[1150,672],[1215,680]].map(p=>U("red",p)), bL=[[1290,745],[1352,755],[1414,775]].map(p=>U("blue",p)), rL=[[1240,845],[1302,868]].map(p=>U("red",p));
const bB=[[1520,960],[1575,1010],[1590,1080],[1560,1150]].map(p=>U("blue",p)), rB=[[1300,985],[1290,1050]].map(p=>U("red",p));
[[1446,1015],[1462,1062],[1466,1110],[1452,1160]].forEach((p,i)=>D.move(bB[i],[p],t0+.1+.12*i,tBr-t0+.9)); [[1335,1055],[1340,1105]].forEach((p,i)=>D.move(rB[i],[p],t0+.3+.12*i,tBr-t0+.6));
D.land("the-battle-reaches-the-bridge",tBr,"the blue boxes close on the creek");
D.ring(L,tBr,{w:250,h:190,until:null,id:"ring-bridge"});
KEY(.6,tDive);
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
