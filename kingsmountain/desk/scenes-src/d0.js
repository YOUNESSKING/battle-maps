/* d0 = the cold open's desk part, k-1..k-7, --pre 1.0 (scene seconds = film seconds). Used in the film: (A) 0-17.2 and (B) 77.0-end. */
const P=(k,s,n)=>D.P(k,s,n), W=P, KM="kings_mountain", BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:780,s:.243,tilt:27,rot:-2.5}, breathe:false});
const ABOUT='<span style="display:block;font-size:58px;letter-spacing:10px;line-height:1.1">ABOUT</span>';

/* ---- A. film 0-17.2 ---- */
const DIVE=17.2, tOct=P("k-1","On the seventh"), tAb=P("k-1","about a thousand"), tHeld=P("k-1","held a wooded"), tK=P("k-1","Kings Mountain");
const uKM=D.unit("red",KM), uW=D.unit("blue",[780,1015]);
D.move(uW,[[1140,912],[1282,935]],0,10.4,"none"); D.move(uW,[[1500,985]],10.6,5.6,"none");
D.cam(0,10.6,{x:1500,y:880,s:.33,tilt:22,rot:-1},"sine.inOut");
const out0=W("k-1","winning");
D.big(P("k-1","In seventeen eighty"),out0-.2,"1780",{id:"year-1780",out:.4});
D.big(P("k-1","in the Carolinas"),out0-.2,"THE CAROLINAS",{sub:true,top:690,out:.4});
D.date(W("k-1","back"),"1780");
D.line(W("k-1","American"),P("k-1","and the plan")+.1,"THE AMERICAN SOUTH",{top:800});
D.line(W("k-1","Americans"),tOct-.3,"AMERICANS WHO WOULD FIGHT FOR THE KING",{ox:true,top:820,size:50});
const scat=[[1575,1210],[1525,700],[2175,1090],[2000,575],[750,1075]].map((p,i)=>D.unit("red",p,{t:W("k-1","Americans")+.16*i+2/30,id:i?null:"loyalists-drop"}));
D.date(tOct,"7 OCTOBER 1780");
D.cam(tOct+.3,4.4,{x:1720,y:960,s:.62,tilt:17,rot:-.6},"sine.inOut");
D.num(tAb,DIVE-.45,{n:ABOUT+"1,000",caption:"LOYALIST MILITIA",size:170,right:110,top:120,id:"about-1000"});
/* "of them held a wooded ridge": three of the boxes close up along the crest */
[[scat[0],[1702,1088]],[scat[1],[1872,992]],[scat[2],[1957,944]]].forEach(([u,p],i)=>D.move(u,[p],tHeld-.2+.12*i,1.6)); D.hide([scat[3],scat[4]],tHeld,.6);
D.pin(KM,"brass",{t:tK,k:1.7,until:DIVE+.1,id:"pin-ridge"});
D.tag(KM,"KINGS MOUNTAIN",{t:tK+2/30,dx:-110,dy:66,size:70,rot:-1.2,until:DIVE-.05,id:"kings-mountain-a"});
D.cam(16.5,1.0,{at:KM,s:2.6,tilt:10,rot:0},"power2.in");
D.lampT.to(16.6,.9,.25);
D.hide([uKM,uW,...scat.slice(0,3)],DIVE-.35,.3);
D.date(DIVE+1,null);                                                    // under the dive: the battle scene carries its own slip
/* ---- between (17.7-77 s): the dive and the Style W battle cover the desk ---- */

/* ---- B. the rise back, the numbers (film 77.0 on) ---- */
const RISE=77.0;
D.lampT.to(76,0,1); D.date(76,"7 OCTOBER 1780");      // the slip runs on from the battle (hidden under it: land_check flags it OFFWORD, on purpose)
D.cam(76,0,{at:KM,s:2.3,tilt:10,rot:0}); D.cam(RISE,2.3,{x:1790,y:1010,s:.36,tilt:22,rot:-1.4},"power3.out");
const t5=P("k-5","sixty-five minutes"), tM=P("k-5","More than six hundred"), tSix=W("k-5","six"), tMar=P("k-5","marched off");
D.num(t5,tM-.2,{n:"65",caption:"MINUTES",id:"65-minutes",top:110});
D.doc(P("k-5","it was over"),tMar+.2,{img:"doc_draper_p510.jpg",lines:4,cap:"Lt Anthony Allaire’s diary, 7 October 1780 · L. C. Draper, King’s Mountain and Its Heroes (1881)",
  marks:[{rect:[360,1168,1300],t:W("k-5","over"),dur:.8,id:"mark-hour-and-five"},{rect:[590,2674,985],t:tSix,dur:.7,id:"mark-about-six-hundred"}]});
const tTw=P("k-5","Two months later"), t6=P("k-6","One week after");
D.num(tSix,t6-.35,{n:"600+",caption:"PRISONERS",from:0,to:600,ring:P("k-5","Hold on"),rot:-1.2,top:110,id:"600-prisoners"});
const B1={bez:[[1787,1040],[1527,980],[1251,781],[1140,509]]}, B2={bez:[[1140,509],[1400,249],[1700,280],[2150,0]]};
const th1=D.thread(B1,tMar-.1,3.4), th2=D.thread(B2,tTw-.2,3.2,{ease:"power2.inOut"});
const col=D.column(["b","r","r","r","r","r","b"],[B1,B2],{t:tMar-.1}), f1=col.P.ends[0]/col.P.L;
col.march(tMar,4.0,f1*.97); D.land("column-leaves",tMar,"the prisoner column starts off the ridge");
D.cam(tMar-.5,2.6,{x:1750,y:760,s:.46,tilt:14,rot:-.3},"sine.inOut");
D.date(tTw,"DECEMBER 1780"); col.march(tTw-.05,4.2,f1+.5*(1-f1));
D.cam(tTw-.3,3.2,{x:1650,y:790,s:.32,tilt:24,rot:-1.5});
[1,3,5,2].forEach((i,k)=>col.drop(i,P("k-5","only about")+.35*k));
D.num(W("k-5","hundred",2),t6-.35,{n:"130",caption:"STILL PRISONERS",colour:"ox",right:150,top:530,rot:1.3,id:"130-left"});
D.line(P("k-5","So where"),t6-.35,"WHERE DID THE REST GO?",{top:926,size:66,spacing:12,slam:true});

/* ---- Biggerstaff's at night ---- */
col.hide(t6-.4); D.date(t6,"14 OCTOBER 1780");
const tB=W("k-6","Biggerstaff's"), tV=P("k-6","the victors put"), tTh=P("k-6","Thirty or more"), tNi=P("k-6","Nine were hanged"), t3=P("k-6","three at a time"), t7=P("k-7","Everyone remembers");
D.to(BIG,t6-.3,tB-.3-(t6-.3),1.05,{dx:-470,dy:-150,tilt:6,rot:0}); D.drift(tB-.2,12,{push:.10});
D.night(t6-.2,true); th1.op.to(t6-.2,1.2,.35); th2.op.to(t6-.2,1.2,.35);
D.pin(BIG,"red",{t:tB,k:1.3,until:t7-.4,id:"pin-biggerstaffs"});
D.slip(tB+2/30,t7-.4,"BIGGERSTAFF’S",{left:556,top:228,rot:1.2,size:52});   // a screen slip, above the night layer: a map tag goes grey in the dark
const camp=[["b",-208,58],["b",-104,132],["b",104,132],["b",208,58],["r",-104,58],["r",0,62],["r",104,58]].map(([s,x,y],i)=>D.unit(s,[1140+x/2,509+y/2],{t:tV+.12*i,id:i?null:"victors-and-prisoners"}));
D.torch(BIG,tV,t7-.5,{swell:P("k-6","by torchlight")});
D.tally(tTh,t7-.4,{h:"THIRTY OR MORE<br>CONDEMNED",n:30,h2:"NINE HANGED",t2:tNi,n2:9,top:70,right:110,groups:[[3,tNi+.3],[3,t3],[3,P("k-6","from an oak")]],id:"thirty-condemned"});
D.doc(P("k-6","or more"),t3-.5,{img:"doc_draper_p511.jpg",lines:4,cap:"Allaire’s diary, 14 October 1780 · L. C. Draper, King’s Mountain and Its Heroes (1881)",marks:[{rect:[425,790,625],t:W("k-6","condemned"),dur:.7,id:"mark-condemed-thirty"}]});
D.doc(t3,t7-.4,{img:"doc_draper_p340.jpg",lines:4,xh:33,pitch:88,cap:"L. C. Draper, King’s Mountain and Its Heroes (1881), p. 340",marks:[{rect:[735,1056,1340,76],t:t3+1/30,dur:.8,id:"mark-three-at-a-time"}]});

/* ---- k-7: the overview, both armies, the three promises, the stone ---- */
D.hide(camp,t7-.4,.5); D.night(t7-.4,false,2.2); D.date(t7-.1,null); th1.op.to(t7-.4,.6,0); th2.op.to(t7-.4,.6,0);
D.cam(t7-.45,2.0,{x:1790,y:830,s:.40,tilt:20,rot:-1}); D.drift(t7+1.6,4.2,{push:.05});
const tKm=W("k-7","Kings"), tWh=P("k-7","what happened next"), tBo=P("k-7","to both armies"), tPr=P("k-7","where those prisoners"), tMen=P("k-7","what became"), tHu=P("k-7","a hundred and fifty"), tPres=P("k-7","an American president"), tRi=P("k-7","this ridge"), tSt=W("k-7","stone"), tHo=P("k-7","Hold on"), tE=P("k-7","The story begins");
D.pin(KM,"brass",{t:tKm,k:1.6,until:tPr-.2,id:"pin-kings-mountain"});
D.tag(KM,"KINGS MOUNTAIN",{t:tKm+2/30,dx:40,dy:-100,size:64,until:tPr-.2,rot:-1.5,id:"kings-mountain-b"});
D.line(tWh,tPr-.25,"WHAT HAPPENED NEXT",{top:250,size:64,spacing:12});
D.line(tBo,tPr-.25,"TO BOTH ARMIES",{top:365,size:50,spacing:14});
D.cam(tPr-.5,2.2,{x:1560,y:700,s:.36,tilt:22,rot:-1.4});
const th3=D.thread([B1,B2],tPr-.1,2.6,{until:tHu-.3}), c3=D.column(["r","r","r"],[B1,B2],{t:tPr}); c3.march(tPr,3.6,.62); c3.hide(tMen+1.2,.6);
D.land("prisoners-go",tPr,"the red column starts again");
D.slip(P("k-7","prisoners"),tMen-.25,"THE PRISONERS",{size:60,right:130,bottom:150});
D.cam(tMen-.3,2.6,{x:1240,y:770,s:.37,tilt:21,rot:-1.6});
const w1=D.unit("blue",[1500,900],{t:tMen+2/30,id:"winners-1"}), w2=D.unit("blue",[1620,960],{t:tMen+.2});
D.move(w1,[[1040,690],[640,430],[330,300]],tMen+.5,5); D.move(w2,[[1180,800],[800,560],[480,400]],tMen+.5,5); D.hide([w1,w2],tHu+1.2,.8);
D.slip(P("k-7","the men who beat"),tHu-.3,"THE MEN WHO BEAT THEM",{size:60,right:130,bottom:150});
D.big(tHu,tRi-.5,"1930",{id:"year-1930",out:.4,top:230}); D.date(P("k-7","fifty years later"),"1930");
D.big(tPres,tRi-.5,"AN AMERICAN PRESIDENT",{sub:true,top:660,size:80,spacing:16,out:.4});
D.to(KM,tHu-.2,3.6,.62,{dx:-260,dy:60,ease:"sine.inOut"}); D.drift(tHu+3.5,3.4,{push:.10});
D.pin(KM,"brass",{t:tRi+1/30,k:1.9,until:tE-.3,id:"pin-ridge-1930"});
D.tag(KM,"KINGS MOUNTAIN",{t:W("k-7","ridge")+2/30,dx:-230,dy:50,size:58,until:tE-.3,rot:-1,id:"kings-mountain-c"});
D.num(tSt,tE-.3,{n:"A STONE",size:120,caption:"",ring:tHo,right:170,top:300,rot:-1,id:"a-stone"});
D.to(KM,P("k-7","who died"),3.4,.86,{dx:-300,dy:90,ease:"sine.inOut"});
D.date(tE-.1,null);
D.cam(tE-.2,9.2,{x:1440,y:890,s:.26,tilt:27,rot:-2.5},"sine.inOut");
D.chapter(P("k-7","fire and sword"),{kicker:"CHAPTER ONE",title:"FIRE AND SWORD",kickerT:P("k-7","with a threat"),darkFrom:tE+.1,darkDur:2.3});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
