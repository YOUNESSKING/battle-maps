/* d2 = chapter 1 opens, h-1, on the home sheet: into Maryland, Harpers Ferry, the ridge. Lee crosses near White's Ford (39.19 N, 77.47 W), south of Frederick: not named, not said. */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1560,y:950,s:.80,tilt:14,rot:-.6}, breathe:false}); bare(...HOME7); fromDark();
const k="h-1", tSe=P(k,"September"), tLee=P(k,"Lee"), tAc=P(k,"across"), tMa=P(k,"into Maryland"), tMc=P(k,"McClellan's"), tLa=P(k,"far larger"), tLs=P(k,"Lee split"), tSp=P(k,"split"), tHF=P(k,"Harpers"), t12=P(k,"twelve thousand"), tSu=P(k,"surrendered"), t15=P(k,"fifteenth"), tTh=P(k,"Then he"), tGa=P(k,"gathered"), tRi=P(k,"ridge"), tSh=P(k,"Sharpsburg"), tCr=P(k,"Antietam Creek"), tPo=P(k,"Potomac",2), tBk=P(k,"back");
D.date(tSe,"SEPTEMBER 1862");
D.cam(.2,3.6,{x:1555,y:985,s:.88,tilt:13,rot:-.5},"sine.inOut"); D.drift(3.8,7.6,{push:.05});
const L0=[[1310,1120],[1374,1120],[1310,1166],[1374,1166]], L1=[[1372,925],[1436,925],[1372,971],[1436,971]];
const r=L0.map(p=>D.unit("red",p)); r.forEach((u,i)=>D.move(u,[[L0[i][0]+42,1040],L1[i]],tAc-1.5,3.3));
bn(r[1],"red","Lee","lee_head.png",tLee,tMc-.3);
D.land("lee-crosses",tAc,"the red boxes are at the river");
D.slip(tMa,tMc-.42,"INTO MARYLAND",S(0,{size:58}));
/* the Union army, out of Washington */
const B0=[[1556,1068],[1620,1068],[1556,1114],[1620,1114]], b=B0.map((p,i)=>still(D.unit("blue",p,{t:tMc,id:"union-"+(i+1)})));
b.forEach((u,i)=>D.move(u,[[B0[i][0]-48,B0[i][1]-72]],P(k,"came after")-.1,3.0));
bn(b[1],"blue","McClellan","mcclellan_head.png",tMc,tLs-.2);
const bx=[[1656,996],[1656,1042],[1720,996]].map((p,i)=>still(D.unit("blue",p,{t:tLa+.14*i,id:i?null:"far-larger"})));
KEY(P(k,"Union"),t12-.3);
/* the split: two to Harpers Ferry, two toward the mountains */
D.cam(tLs-.1,2.6,{x:1400,y:890,s:1.15,tilt:10,rot:-.2},"sine.inOut"); D.drift(tLs+2.5,7.2,{push:.05});
D.hide([...b,...bx],tLs-.1,.5);
D.move(r[2],[[1340,985],[1316,988]],tSp-.1,2.3); D.move(r[0],[[1358,912],[1348,898]],tSp-.1,2.3);
D.move(r[1],[[1405,850],[1378,795]],tSp-.1,2.6); D.move(r[3],[[1470,915],[1455,840]],tSp-.1,2.6);
name("harpers_ferry",tHF,tTh-.1); D.ring([1298,918],P(k,"Ferry"),{w:170,h:130,until:tTh-.1});
D.num(t12,tTh-.42,{n:"12,000+",caption:"UNION SOLDIERS",size:140,right:90,top:110,id:"12000-surrender"});
D.slip(tSu,tTh-.42,"SURRENDER",{right:110,top:410,size:60,ox:true});
D.date(t15,"15 SEPTEMBER 1862");
/* the ridge */
D.cam(tTh-.2,2.8,{x:1330,y:858,s:1.75,tilt:8,rot:0},"sine.inOut"); D.drift(tTh+2.6,D.DUR-tTh-2.6,{push:.05});
[[1292,831],[1292,842],[1292,853],[1292,864]].forEach((p,i)=>D.move([r[1],r[3],r[0],r[2]][i],[p],tGa-.1+.05*i,2.0)); r.forEach(u=>u.sc.to(tGa-.1,1.4,.55,"sine.inOut"));   // small here: the ground between the two rivers is 20 map px wide
D.land("boxes-on-the-ridge",tRi,"the red boxes come together on the ridge");
D.pin([1300,857],"brass",{t:tSh,k:1.1,id:"pin-sharpsburg",until:tCr+.0});
D.tag([1300,857],"SHARPSBURG",{t:tSh,dx:30,dy:-130,size:56,rot:-.8,until:tCr-.42});
/* each river lights along its own printed line on its word, and its slip touches it */
D.thread([[1309,807],[1312,820],[1310,832],[1306,843],[1304,851]],tCr-.05,.7,{colour:"#8fd0ea",w:5}); D.thread([[1278,838],[1281,846],[1278,854],[1277,863],[1287,866],[1295,874],[1297,884],[1299,900]],tPo-.05,.7,{colour:"#8fd0ea",w:7});
D.tag([1312,823],"ANTIETAM CREEK",{t:tCr,dx:10,dy:-36,size:50,rot:-.8}); D.tag([1312,823],"IN FRONT",{t:P(k,"in front"),dx:10,dy:46,size:42,rot:-.4,colour:"ox"});
D.tag([1278,855],"POTOMAC",{t:tPo,dx:-400,dy:-40,size:50,rot:-.8}); D.tag([1278,855],"AT HIS BACK",{t:tBk,dx:-450,dy:42,size:42,rot:-.4,colour:"ox"});
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
