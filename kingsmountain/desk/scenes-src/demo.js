/* DEMO = the V6 desk parts (0-9.5 s and 77.75-121.5 s of kingsmountain_test/v5/src/index.tpl.html) written with the kit, on the test's
   timing. Between them (12-76 s, where the test shows the battle) = the kit's other pieces, one after another (the "gallery"). */
const {P,W}=D, KM="kings_mountain", BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:780,s:.243,tilt:27,rot:-2.5}});
D.place("biggerstaffs");

/* ---- A. the opening ---- */
const DIVE=9.5, RISE=77.75;
const uKM=D.unit("red",KM), uW=D.unit("blue",[927,998]);
D.move(uW,[[1282,948]],0,9.6,"none");
D.cam(0,8.4,{x:1500,y:880,s:.33,tilt:22,rot:-1},"sine.inOut");
const out0=P("k-1","Britain was close")+.9;
D.big(P("k-1","In seventeen eighty"),out0,"1780",{id:"year-1780",out:.5});
D.big(P("k-1","in the Carolinas"),out0,"THE CAROLINAS",{sub:true,top:690,out:.5});
D.date(P("k-1","Britain was close")+1.7,"1780");
D.line(W("k-1","American"),P("k-1","and the plan rested")-.3,"THE AMERICAN SOUTH",{top:800});
D.line(W("k-1","Americans"),DIVE-.35,"AMERICANS WHO WOULD FIGHT FOR THE KING",{ox:true,top:820});
const scat=[[1575,1210],[1525,700],[2175,1090],[2000,575],[750,1075]].map((p,i)=>D.unit("red",p,{t:W("k-1","Americans")+.16*i+.07}));
D.cam(8.4,1.7,{at:KM,s:2.6,tilt:10,rot:0},"power3.in");
D.date(DIVE-.3,null);
D.hide([uKM,uW,...scat],11.2,.4);

/* ---- the gallery (kit pieces the test did not have) ---- */
D.home(11.2,2.6,{y:890,s:.3});
D.key(P("k-2","Patriot militia"),45,[["blue","PATRIOT MILITIA"],["red","LOYALIST MILITIA"]]);
D.banner(KM,{side:"red",name:"Ferguson",portrait:"ferguson_head.png",t:P("k-1","about a thousand"),until:35.2});
D.banner([1330,1010],{side:"blue",name:"Campbell",portrait:null,t:P("k-1","Kings Mountain"),until:35.2});
D.to([1560,900],P("k-1","One hour later"),3,.42,{dy:120});
D.drift(P("k-1","One hour later")+3.2,12,{push:.10});
D.date(P("k-1","On the seventh of October"),"7 OCTOBER 1780"); D.time(P("k-2","At about three"),"3 IN THE AFTERNOON"); D.time(45,null);
D.rain(24,34.5);
D.quote(P("k-2","The Loyalists charged"),40.2,{text:"“… swords and <em>fire</em>.”",by:"TEST TEXT · NOT A QUOTATION",id:"quote-test"});
D.picture(P("k-2","Each time"),49.5,{img:"ia_draper1881_monument_engraving.jpg",w:560,h:700,focus:"50% 62%",kenburns:{from:[1.25,0,-3],to:[1.40,0,-5]},cap:"THE MONUMENT OF 1880",credit:"Engraving, L. C. Draper’s book of 1881",id:"picture-test"});
const g3=51; D.home(49.8,2.6,{x:1700});
D.doc(g3,60,{img:"p510.jpg",full:true,cap:"Lt Anthony Allaire’s diary, 7 October 1780 · Draper, 1881",marks:[{rect:[360,1168,1300],t:g3+2.0,dur:1.0,id:"mark-phone-1"},{rect:[590,2674,1030],t:g3+4.6,dur:.9,id:"mark-phone-2"}]});
D.thread(["cowpens","cherokee_ford",KM],61,2.4,{colour:"blue",until:75}); D.ring("cherokee_ford",63.4,{until:75}); D.snow(66,75);
D.cam(60.2,2.4,{at:[1450,1060],s:.62,tilt:14,rot:0}); D.slip(64.4,75,"THE FORD",{sub:"a generic slip with a second line",id:"slip-test"}); D.drift(63,12,{push:.12});

/* ---- F. the rise back, the numbers ---- */
D.cam(RISE-.4,0,{at:KM,s:2.3,tilt:10,rot:0}); D.cam(RISE-.35,2.2,{x:1815,y:850,s:.33,tilt:23,rot:-1.5},"power3.out");
const t5=P("k-5","In sixty-five minutes"), tM=P("k-5","More than six hundred"), tSix=W("k-5","six");
D.num(t5+.5,tM-.35,{n:"65",caption:"MINUTES",id:"65-minutes"});
D.doc(t5+.85,tSix+1.7,{img:"p510.jpg",scale:.55,crop:[330,1130],top:560,rot:-1.1,cap:"Lt Anthony Allaire’s diary, 7 October 1780 · as printed in 1881",scrollTo:[{t:tM-.75,y:2600}],
  marks:[{rect:[360,1168,1300],t:t5+1,id:"mark-hour-and-five"},{rect:[590,2674,1030],t:tSix,id:"mark-about-six-hundred"}]});
const tTw=P("k-5","Two months later"), t6=P("k-6","One week after");
D.num(tSix,t6-.45,{n:"600+",caption:"PRISONERS",from:0,to:600,ring:P("k-5","Hold on"),rot:-1.2,id:"600-prisoners"});
const B1={bez:[[1787,1040],[1527,980],[1251,781],[1140,509]]}, B2={bez:[[1140,509],[1400,249],[1700,280],[2150,0]]};
const th1=D.thread(B1,tM+.3,3.6), th2=D.thread(B2,tTw-.3,3.2,{ease:"power2.inOut",until:t6-.5});
const col=D.column(["b","r","r","r","r","r","b"],[B1,B2],{t:tM+.25}), f1=col.P.ends[0]/col.P.L;
D.land("column-leaves",col.march(tM+.3,5.6,f1)-5.6,"the prisoner column starts off the ridge");
D.cam(tM-.6,2.6,{x:1800,y:750,s:.5,tilt:13,rot:0},"sine.inOut");
D.date(tTw,"DECEMBER 1780"); col.march(tTw-.2,4.4,f1+.55*(1-f1));
D.cam(tTw-.4,3.4,{x:1650,y:810,s:.31,tilt:24,rot:-1.5});
[1,3,5,2].forEach((i,k)=>col.drop(i,P("k-5","the American army")+.1+.5*k));
D.num(W("k-5","hundred",2),t6-.45,{n:"130",caption:"TWO MONTHS LATER",colour:"ox",right:150,top:566,rot:1.3,id:"130-left"});
D.line(P("k-5","So where"),t6-.45,"WHERE DID THE REST GO?",{top:916,size:72,spacing:12,slam:true});

/* ---- G. Biggerstaff's at night ---- */
col.hide(t6-.5); D.date(t6,"14 OCTOBER 1780");
const tB=W("k-6","Biggerstaff's"), tV=P("k-6","the victors put"), tTh=P("k-6","More than thirty"), tNi=P("k-6","Nine were hanged"), t3=P("k-6","three at a time"), t7=P("k-7","Everyone remembers");
D.cam(t6-.4,tB-.27-(t6-.4),{x:1450,y:434,s:1.05,tilt:6,rot:0}); D.drift(tB,12,{push:.14});
D.night(t6-.2,true);
D.pin(BIG,"red",{t:tB,k:1.3,until:t7-.5,id:"pin-biggerstaffs"});
D.tag(BIG,"BIGGERSTAFF’S",{t:tB+2/30,dx:10,dy:-235,rot:1.2,until:t7-.5});
const camp=[["b",-150,70],["b",-70,150],["b",110,130],["b",170,-30],["r",-40,40],["r",30,70],["r",70,10]].map(([s,x,y],i)=>D.unit(s,[1140+x/2,509+y/2],{t:tV+.12*i,id:i?null:"victors-and-prisoners"}));
D.torch(BIG,tV,t7-.6,{swell:P("k-6","by torchlight")});
D.tally(tTh,t7-.5,{h:"MORE THAN THIRTY<br>CONDEMNED",n:32,h2:"NINE HANGED",t2:tNi,n2:9,groups:[[3,tNi],[3,t3],[3,P("k-6","from an oak")]],id:"thirty-condemned"});
D.doc(tTh+.3,t3-.55,{img:"p511.jpg",scale:.55,crop:[330,720],top:575,rot:1,cap:"Allaire’s diary, 14 October 1780 · as printed in 1881",marks:[{rect:[425,790,2010],t:tTh+.5,dur:.7,id:"mark-condemed-thirty"}]});
D.doc(t3-.05,t7-.5,{img:"p340.jpg",scale:.55,h:320,crop:[330,990],xh:36,top:575,rot:-1,cap:"L. C. Draper, King’s Mountain and Its Heroes, 1881",marks:[{rect:[735,1056,1300,70],t:t3+.05,dur:.5,id:"mark-three-at-a-time"}]});

/* ---- H. back to the overview, the chapter card ---- */
D.hide(camp,t7-.5,.5); th1.op.to(t7-.4,.6,0); D.night(t7-.4,false,2.4); D.date(t7+.2,null);
D.cam(t7-.5,2.4,{x:1865,y:775,s:.40,tilt:20,rot:-1}); D.drift(t7+1.9,2.2,{push:.02});   // the move ENDS before the pin (V6 landed the slip at the frame's edge)
const tK=W("k-7","Kings"), tE=P("k-7","And it begins");
D.pin(KM,"brass",{t:tK,k:1.6,until:tE-.2,id:"pin-kings-mountain"});
D.tag(KM,"KINGS MOUNTAIN",{t:tK+2/30,size:64,until:tE-.2,rot:-1.5});
D.line(W("k-7","what"),tE-.2,"WHAT HAPPENED NEXT",{top:300,size:64,spacing:12});
D.line(P("k-7","to both armies"),tE-.2,"TO BOTH ARMIES",{top:400,size:46,spacing:14});
D.cam(t7+4.1,9.4,{x:1440,y:890,s:.26,tilt:27,rot:-2.5},"sine.inOut");
D.chapter(P("k-7","fire and sword"),{kicker:"CHAPTER ONE",title:"FIRE AND SWORD",kickerT:P("k-7","with a threat"),darkFrom:tE+.1,darkDur:2.3});
