/* r3 = chapter 4, the end: r-7 on the carolinas sheet; ends on the CHAPTER FIVE card. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1049+260/2.6,y:726-40/2.6,s:1.3,tilt:7,rot:0}, breathe:false});
for(const k of ["jonesborough","sycamore_shoals","yellow_mountain_gap","quaker_meadows","cowpens","salisbury","bethabara","salem","hillsborough","camden","ninety_six","waxhaws_name","blue_ridge","river_yadkin","river_broad","river_catawba","winnsboro"]) D.place(k).nm.v0=0;   // sparse names: Gilbert Town, Charlotte, later the Catawba
const tC=W("r-7","Cornwallis"), tHe=P("r-7","he called"), tAm=P("r-7","The American"), tGa=P("r-7","Horatio"), tTh=P("r-7","this was"), tEa=P("r-7","Each side"), tLi=W("r-7","list"), tBu=P("r-7","But long"), tLb=P("r-7","long before"), tPr=P("r-7","the prisoners"), tBe=W("r-7","begun"), tVa=W("r-7","vanish"), tAr=P("r-7","the army"), tGo=P("r-7","going home"), wEnd=W("r-7","home")+.55;
D.night(-9,true,1); D.night(0,false,1.8); D.date(0,"15 OCTOBER 1780");
D.pin(BIG,"red",{k:1.3});
D.tag(BIG,"BIGGERSTAFF’S",{dx:36,dy:-118,size:38,rot:-1,until:tAm});

/* the two letters */
D.cam(0,1.5,{x:1560,y:960,s:.5,tilt:18,rot:-1},"power2.inOut"); D.drift(1.5,4.3,{push:.03});
D.banner("winnsboro",{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:W("r-7","heard"),until:tAm,k:1.3,dx:0,dy:-40});
D.date(tHe,"10 NOVEMBER 1780");
D.quote(tHe,tAm-.15,{text:"“… the hanging poor old Colonel Mills … was <em>an act of the most Savage barbarity.</em>”",by:"CORNWALLIS, 10 NOVEMBER 1780",left:925,top:250,width:760,size:66,id:"quote-cornwallis"});
D.cam(tAm-.2,2.6,{x:1600,y:760,s:.42,tilt:20,rot:-1},"sine.inOut"); D.drift(tAm+2.4,3.6,{push:.04});
D.slip(tGa,tTh-.3,"HORATIO GATES",{sub:"The American general",right:110,top:150,size:58});
D.quote(tTh,tEa-.15,{text:"“… this is <em>crying rogue first.</em>”",by:"GENERAL HORATIO GATES TO CONGRESS",left:460,top:330,width:1000,size:96,id:"quote-gates"});
D.cam(tEa-.2,2.8,{x:1160,y:700,s:.8,tilt:13,rot:-.4},"sine.inOut");
D.line(tLi,tBu-.2,"EACH SIDE HAD ITS LIST",{top:830,size:60,spacing:10});

/* the prisoners begin to vanish, the army goes home */
D.date(tLb,"OCTOBER 1780"); D.cam(tBu-.1,3.0,{x:1078,y:676,s:1.7,tilt:8,rot:0},"sine.inOut"); D.drift(tBu+2.9,3.6,{push:-.03});
const RT=[[1072,752],[1070,712],[1072,682],[1080,648],[1104,604]]; D.thread(RT,tLb,4.0,{w:5});
const col=D.column(["b","r","r","r","b"],RT,{t:tPr-.9,stagger:.12,k:.85,gap:88}), g=[D.unit("blue",[1104,722],{t:tPr,k:.85}),D.unit("blue",[1118,746],{t:tPr+.12,k:.85})]; D.land("column-on-the-road",tPr,"the column goes north-east"); col.march(tPr-.9,6.5,.95,"none");
col.drop(3,tBe); col.drop(2,tVa); D.land("a-prisoner-box-goes",tBe,"a red box leaves the column"); D.land("another-goes",tVa,"a second one");
D.place("river_catawba").nm.to(tBu+2,.4,1);
D.rain(tAr-.3,D.DUR,{a:.7});
D.move(g[0],[[1040,770],[960,765],[880,725]],tGo-.3,3.2,"power2.out"); D.move(g[1],[[1060,788],[980,785],[900,750]],tGo-.3,3.2,"power2.out"); D.land("guards-go-home",tGo,"blue boxes peel away to the west");
D.cam(tAr-.2,D.DUR-tAr+.2,{x:1066,y:678,s:1.5,tilt:9,rot:0},"sine.inOut");
D.date(wEnd+.1,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER FIVE",kickerT:wEnd+.15,title:"THIRTY-TWO MILES<br>OF RAIN",size:120,darkFrom:wEnd-.4,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
