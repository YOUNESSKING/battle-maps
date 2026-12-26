/* d1 = the rise back from the battle, k-4 and k-5, on the valley sheet. Ends on the chapter card. */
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
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1380,y:700,s:.62,tilt:16,rot:-1}, breathe:false}); bare(...VALLEY);
const a="k-4", b="k-5", tSt=P(a,"It is"), tWh=P(a,"what happened"), t17=P(a,"seventeen"), tFa=P(a,"farm town"), t13=P(a,"thirteen"), tDe=P(a,"dead"), tBu=P(a,"who buried"), tMi=P(a,"missing"), tNe=P(a,"never"), t5=P(b,"Two years");
D.date(0,"17 SEPTEMBER 1862");
const red=[[1105,560],[1118,690],[1150,820]].map(p=>D.unit("red",p)), blu=[[1470,540],[1500,670],[1520,800]].map(p=>D.unit("blue",p));
D.cam(0,6.8,{x:1330,y:730,s:.68,tilt:15,rot:-.7},"sine.inOut");
D.slip(P(a,"battle"),t17-.42,"NOT ONLY A BATTLE",S(0)); D.slip(tWh,t17-.42,"WHAT HAPPENED TO THEM",S(1,{ox:true}));
D.hide([...red,...blu],tWh,.9);
D.num(t17,tDe-.42,{n:"17,000+",caption:"WOUNDED",size:150,right:110,top:120,id:"17000-wounded"});
D.to("sharpsburg",t17+.6,3.0,.92,{dx:-330,dy:-10}); D.drift(t17+3.6,4.2,{push:.05});
name("sharpsburg",tFa,t5-.2);
D.slip(t13,tDe-.42,"ABOUT 1,300 PEOPLE",{right:110,top:470,size:56});
D.slip(tDe,t5-.42,"THE DEAD",S(0,{size:64})); D.slip(tBu,t5-.42,"AND WHO BURIED THEM",S(1,{top:275,size:46}));
D.cam(tDe-.1,6.8,{x:1330,y:840,s:.72,tilt:15,rot:-.6},"sine.inOut");
D.slip(tMi,t5-.42,"THE MISSING",S(2,{top:420,size:64})); D.slip(tNe,t5-.42,"NEVER ACCOUNTED FOR",S(3,{top:545,size:46,ox:true}));
/* k-5: a blank folded sheet, face down (its print is not shown before the last chapter) */
const tSu=P(b,"surveyor"), tMap=P(b,"map"), tGr=P(b,"graves"), t58=P(b,"five thousand"), tHi=P(b,"Then historians"), tLo=P(b,"lost sight"), t150=P(b,"more than"), tHo=P(b,"Hold on"), tPa=P(b,"sheet of");
D.date(P(b,"Two"),"1864");
D.cam(t5-.2,2.6,{x:1500,y:760,s:.55,tilt:18,rot:-1},"sine.inOut"); D.drift(t5+2.4,15,{push:.10});
const sh=document.createElement("div"); sh.style.cssText="position:absolute;left:190px;top:300px;width:600px;height:640px;opacity:0;box-shadow:12px 18px 34px rgba(0,0,0,.6),inset 0 0 70px rgba(120,88,40,.35);background:linear-gradient(90deg,rgba(90,64,28,0) 49.4%,rgba(90,64,28,.42) 50%,rgba(255,250,232,.5) 50.6%,rgba(255,250,232,0) 53%),linear-gradient(0deg,rgba(90,64,28,0) 49.4%,rgba(90,64,28,.42) 50%,rgba(255,250,232,.5) 50.6%,rgba(255,250,232,0) 53%),linear-gradient(135deg,#ece0c2,#dccba3)";
document.querySelector("#scr").appendChild(sh);
const sx=D.track(-900).to(tMap-.45,.45,0,"power3.out").to(tLo,1.3,-760,"power2.in").to(tHo,.7,-430,"power3.out").to(D.DUR-3.4,.5,-430), so=D.track(0).set(tMap-.45,1);
D.always(t=>{ sh.style.opacity=so.at(t); sh.style.transform=`translateX(${sx.at(t).toFixed(1)}px) rotate(${(-5+sx.at(t)*.006).toFixed(2)}deg)`; });
D.land("the-folded-sheet",tMap,"the blank folded sheet lies on the desk"); D.land("sheet-slides-away",tLo,"the sheet slides out of sight"); D.land("sheet-comes-back",tHo,"a corner of it stays in view");
D.slip(tSu,tGr-.42,"A SURVEYOR’S MAP",S(0,{size:56}));
D.slip(tGr,tHi-.42,"THE SOLDIERS’ GRAVES",S(3,{top:450}));
D.num(t58,tHi-.42,{n:"5,844",caption:"GRAVES",size:180,right:110,top:120,id:"5844-graves"});
D.slip(tLo,tHo-.42,"LOST SIGHT OF",S(0,{size:58})); D.slip(t150,tHo-.42,"MORE THAN 150 YEARS",S(1,{top:275,ox:true}));
D.slip(tPa,D.DUR-3.5,"THAT SHEET OF PAPER",S(0,{size:56}));
D.date(D.DUR-3.7,null);      // the old date is gone before the card: the next scene opens on its own
chapter(D.DUR-2.8,"CHAPTER 1","TWELVE HOURS");
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
