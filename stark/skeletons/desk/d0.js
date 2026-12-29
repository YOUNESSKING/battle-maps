/* SKELETON: scene d0 of the first film (Kings Mountain #30). Copy it, keep its structure, change ALL its content (skeletons/README.md). Its facts, places and names are not this film's. */
/* d0 = the cold open's desk part, k-1..k-7, --pre 1.0 (scene seconds = film seconds). Used in the film: (A) 0-17.2 and (B) 77.0-end. */
const P=(k,s,n)=>D.P(k,s,n), W=P, KM="kings_mountain", BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1440,y:780,s:.243,tilt:27,rot:-2.5}, breathe:false});
const ABOUT='<span style="display:block;font-size:58px;letter-spacing:10px;line-height:1.1">ABOUT</span>';
/* NAMES (owner + critic A): only Gilbert Town and Charlotte are ever printed, on a fixed list per shot; a name a slip would cross stays off for the whole shot */
for(const k of ["cowpens","cherokee_ford","alexanders_ford"]) D.place(k).nm.v0=0; 
const GT=D.place("gilbert_town"), CH=D.place("charlotte"); GT.nm.v0=0; CH.nm.v0=0; const show=(p,t0,t1)=>p.nm.to(t0,.4,1).to(t1,.35,0);
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="50px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone

/* ---- A. film 0-17.2 ---- */
const DIVE=17.2, tOct=P("k-1","On the seventh"), tAb=P("k-1","about a thousand"), tHeld=P("k-1","held a wooded"), tK=P("k-1","Kings Mountain");
const uKM=D.unit("red",KM), uW=D.unit("blue",[780,1015]);
D.move(uW,[[1140,912],[1282,935]],0,10.4,"none"); D.move(uW,[[1500,985]],10.6,5.6,"none");
D.cam(0,6.6,{x:1470,y:830,s:.28,tilt:25,rot:-2},"sine.inOut"); D.cam(P("k-1","and the plan")-.1,4.2,{x:1590,y:900,s:.38,tilt:21,rot:-1},"sine.inOut");
show(GT,4.6,tOct+.35); show(CH,4.6,tOct+.35);
const out0=W("k-1","winning");
D.big(P("k-1","In seventeen eighty"),out0-.2,"1780",{id:"year-1780",out:.4});
D.big(P("k-1","in the Carolinas"),out0-.2,"THE CAROLINAS",{sub:true,top:690,out:.4});
D.date(W("k-1","back"),"1780");
D.line(W("k-1","American"),P("k-1","and the plan")+.1,"THE AMERICAN SOUTH",{top:800,left:1200});
D.line(W("k-1","Americans"),tOct-.3,"AMERICANS WHO WOULD FIGHT FOR THE KING",{ox:true,top:820,size:36,spacing:6,left:1250});
const scat=[[1590,1195],[1525,690],[2175,1120],[2000,575],[1290,1175]].map((p,i)=>D.unit("red",p,{t:W("k-1","Americans")+.16*i+2/30,id:i?null:"loyalists-drop"}));
D.date(tOct,"7 OCTOBER 1780");
D.cam(tOct+.3,4.4,{x:1720,y:960,s:.62,tilt:17,rot:-.6},"sine.inOut");
D.num(tAb,DIVE-.45,{n:ABOUT+"1,000",caption:"LOYALIST MILITIA",size:170,right:110,top:120,id:"about-1000"});
D.hide(scat,tOct+.1,.6);                                                // they stand for the upcountry, not for a march: they leave as the date turns
/* "held a wooded ridge": four boxes along the crest, with room for the pin between them */
D.move(uKM,[[1712,1078]],tHeld-.5,.9);
const crest=[[1862,1002],[1634,1118],[1940,962]].map((p,i)=>D.unit("red",p,{t:[tHeld,P("k-1","wooded"),P("k-1","ridge")][i],id:"ridge-box-"+(i+1)}));
D.pin(KM,"brass",{t:tK,k:1.7,until:DIVE+.1,id:"pin-ridge"});
D.tag(KM,"KINGS MOUNTAIN",{t:tK+2/30,dx:36,dy:44,size:56,rot:-1.2,until:DIVE-.3,id:"kings-mountain-a"});
D.cam(16.5,1.0,{at:KM,s:2.6,tilt:10,rot:0},"power2.in");
D.cam(17.2,1.345,{at:KM,s:2.6,tilt:10,rot:0},"power2.out");   // the push eases out from its own speed at 17.2 s (it used to stop dead at 17.5 s: a jerk)
D.lampT.to(16.6,.9,.25);
D.hide([uKM,uW,...crest],DIVE-.35,.3);
D.date(DIVE+1,null);                                                    // under the dive: the battle scene carries its own slip
/* ---- between (17.7-77 s): the dive and the Style W battle cover the desk ---- */

/* ---- B. the rise back, the numbers (film 77.0 on) ---- */
const RISE=77.0;
D.lampT.to(76,0,1); D.date(76,"7 OCTOBER 1780");      // the slip runs on from the battle (hidden under it: land_check flags it OFFWORD, on purpose)
D.cam(76,0,{at:KM,s:2.3,tilt:10,rot:0}); D.cam(RISE,2.3,{x:1790,y:1100,s:.36,tilt:22,rot:-1.4},"power3.out");
const t5=P("k-5","sixty-five minutes"), tM=P("k-5","More than six hundred"), tSix=W("k-5","six"), tMar=P("k-5","marched off");
const CLEAR=2340/30;                                                    // the rise dissolves in over film frames 2329-2339: first clear frame, still inside the spoken "sixty-five"
/* the viewer has just come up from the ridge: it carries its pin and its name until the column leaves */
const pinB=D.pin(KM,"brass",{k:1.6,until:tMar-.1}); pinB.op.v0=0; pinB.op.set(76.5,1);
const tagB=D.tag(KM,"KINGS MOUNTAIN",{dx:-690,dy:-78,size:50,rot:-1,until:tMar-.1}); tagB.op.v0=0; tagB.op.set(76.5,1);
D.num(CLEAR,tM-.2,{n:"65",caption:"MINUTES",id:"65-minutes",top:110});
CAP(D.doc(CLEAR,tMar-.2,{img:"doc_draper_p510.jpg",lines:4,crop:[310,1088],scrollTo:[{t:tSix-.6,y:2594,dur:.5}],cap:"Lt Allaire’s diary · Draper, King’s Mountain and Its Heroes (1881)",
  marks:[{rect:[360,1168,1215],t:W("k-5","minutes"),dur:.5,id:"mark-hour-and-five"},{rect:[590,2674,985],t:tSix,dur:.7,id:"mark-about-six-hundred"}]}));
const tTw=P("k-5","Two months later"), t6=P("k-6","One week after");
D.num(tSix,t6-.35,{n:"600+",caption:"PRISONERS",from:0,to:600,ring:P("k-5","Hold on"),rot:-1.2,top:110,id:"600-prisoners"});
/* the column goes past Gilbert Town and OFF the sheet's upper edge before the slip turns to December: by then they were far to the north-east */
/* the same trace as q4 and r1: the printed road from the ridge toward Gilbert Town, off it below the town, then across country to Biggerstaff's */
const B1=[[1787,1040],[1868,985],[1884,905],[1750,842],[1620,806],[1400,804],[1230,787],[1100,778],[1010,762],[985,700],[1040,610],[1112,545]], B2={bez:[[1112,545],[1190,490],[1640,230],[1900,-20]]}, B2X={bez:[[1900,-20],[1950,-68],[2000,-116],[2050,-164]]};
const th1=D.thread(B1,tMar-.1,2.3), th2=D.thread(B2,tMar+1.9,1.9,{ease:"none"});
D.cam(tMar-.6,2.2,{x:1690,y:640,s:.36,tilt:20,rot:-1},"sine.inOut"); D.drift(tMar+1.6,2.4,{push:.03});
D.cam(tTw-.3,3.2,{x:1660,y:720,s:.33,tilt:23,rot:-1.5}); D.drift(tTw+2.9,3.4,{push:.03});
show(CH,tMar+.6,tTw-.3);
/* no two boxes ever touch: a box stands on its road at the nearest place behind the one ahead that leaves both free ON SCREEN (WB x HB px = a box and a little air), whatever the zoom or the view */
const WB=115, HB=70, c01=v=>Math.max(0,Math.min(1,v)), onScr=(q,t)=>{ if(D.toScreen) return D.toScreen([q[0]/2,q[1]/2]); const c=D.camAt(t); return [(q[0]-c.x)*c.s,(q[1]-c.y)*c.s*Math.cos(c.tilt*Math.PI/180)]; };
const behind=(path,s,q,t,m)=>{ const free=v=>{ const a=onScr(path.at(v),t); return Math.max(Math.abs(a[0]-q[0])/WB,Math.abs(a[1]-q[1])/HB)>=m; }; if(m<=0||free(s)) return s; let d=6; while(!free(s-d)){ d+=6; if(d>s+6) return -1; } let a=d-6, b=d; for(let i=0;i<9;i++){ const c=(a+b)/2; if(free(s-c)) b=c; else a=c; } return s-b; };
/* the same without any leap in a bend: follow(s) <= behind(s), and a box never goes more than 1.35 times as fast as the one ahead */
const FOLLOW=(path)=>{ const m={t:null}; return (s,t)=>{ if(m.t!==t){ m.t=t; m.f=new Map(); } const G=14, f=k=>{ let v=m.f.get(k); if(v==null){ const u=k*G; v=u<=0?-1:behind(path,Math.min(u,path.L),onScr(path.at(u),t),t,1)+Math.max(0,u-path.L); m.f.set(k,v); } return v; }; const k0=Math.floor(s/G); let r=s<=0?-1:behind(path,Math.min(s,path.L),onScr(path.at(s),t),t,1)+Math.max(0,s-path.L); for(let k=k0-32;k<=k0+33;k++){ const v=f(k)+1.35*Math.abs(s-k*G); if(v<r) r=v; } return Math.max(-1,r); }; };
/* a column on a road: lead = the first box's way along it; every box keeps clear of the one ahead and shows once it is on the road; edge = where they go out */
const FILE=(P,units,lead,t0,edge)=>{ const FO=FOLLOW(P), m={t:null}; const at=t=>{ if(m.t===t) return m.s; const s=[lead.at(t)]; for(let i=1;i<units.length;i++) s.push(s[i-1]<=0?-1:FO(s[i-1],t)); m.t=t; m.s=s; return s; }; units.forEach((u,i)=>{ const o=u.op; u.pos=t=>P.at(Math.max(0,at(t)[i])); o.v0=1; u.op={at:t=>o.at(t)*c01((t-t0)/.2)*(i?c01(at(t)[i]/40):1)*(edge?c01((edge-at(t)[i])/60):1),to:(...a)=>o.to(...a)}; }); };
/* boxes set down side by side land without the big swing of the kit's hit (1.9x and from above), which would lie over the neighbour for 3-8 frames: only a small press */
const flat=u=>{ const s=u.sc, p=u.pos, e=t=>u.dt!=null&&t<u.dt?1-Math.pow(Math.max(0,Math.min(1,(t-u.dt+.26)/.26)),3):0; u.sc={at:t=>s.at(t)*(1+.02*e(t))/(1+.9*e(t)),to:(...a)=>s.to(...a)}; u.pos=t=>{ const q=p(t), k=e(t); if(!k) return q; const c=D.camAt(t); return [q[0],q[1]+45*k/(c.s*Math.cos(c.tilt*Math.PI/180))]; }; return u; };
const GAPC=114, NC=6, col=D.column(["b","r","r","r","r","b"],[B1,B2,B2X],{t:tMar-.1,stagger:.18,gap:GAPC}), edge=(col.P.ends[1])/col.P.L*.985;
D.land("column-leaves",tMar,"the prisoner column starts off the ridge");
const tail=(NC-1)*GAPC/.36, Smax=col.P.L*edge+tail+250, SC=D.track(0).to(tMar,tTw-.25-tMar,Smax,"sine.inOut"), S6=u=>SC.at(u);
FILE(col.P,col.units,SC,tMar-.1,col.P.L*edge); D.hide(col.units,tTw-.35,.3);   // the last one is gone before the slip says December
D.date(tTw,"DECEMBER 1780");
D.num(W("k-5","hundred",2),t6-.35,{n:ABOUT+"130",caption:"STILL PRISONERS",colour:"ox",size:180,right:150,top:492,rot:1.3,id:"130-left"});
D.line(P("k-5","So where"),t6-.35,"WHERE DID THE REST GO?",{top:926,left:1150,size:58,spacing:10,slam:true});

/* ---- Biggerstaff's at night ---- */
D.date(t6,"14 OCTOBER 1780");
const tB=W("k-6","Biggerstaff's"), tV=P("k-6","the victors put"), tTh=P("k-6","Thirty or more"), tNi=P("k-6","Nine were hanged"), t3=P("k-6","three at a time"), t7=P("k-7","Everyone remembers");
D.to(BIG,t6-.3,tB-.3-(t6-.3),1.05,{dx:-470,dy:-150,tilt:6,rot:0}); D.drift(tB-.2,12,{push:.10});
D.night(t6-.2,true); th1.op.to(t6-.2,1.2,.35); th2.op.to(t6-.2,1.2,.35);
D.pin(BIG,"red",{t:tB,k:1.3,until:t7-.4,id:"pin-biggerstaffs"});
D.slip(tB+2/30,t7-.4,"BIGGERSTAFF’S",{left:556,top:228,rot:1.2,size:52});   // a screen slip, above the night layer: a map tag goes grey in the dark
/* the 2h colours must survive the torch: the boxes are drawn ABOVE the night and torch layers, on the spot of their map box */
const lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.margin="0"; e.style.transformOrigin="0 0"; e.style.left=e.style.top="0"; const l=document.querySelector("#scr"); l.insertBefore(e,l.firstChild); u.b.style.visibility="hidden";
  D.always(()=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter="brightness(.9)"; }); return u; };
const camp=[["b",-208,58],["b",-160,-52],["b",160,-52],["b",208,58],["r",-104,58],["r",0,62],["r",104,58]].map(([s,x,y],i)=>flat(D.unit(s,[1140+x/2,509+y/2],{t:tV+.12*i,id:i?null:"victors-and-prisoners"}))).map(lift);
D.slip(W("k-6","trial"),tTh-.05,"ON TRIAL",{ox:true,left:300,top:640,size:56,rot:-1});
D.torch(BIG,P("k-6","at a farm"),t7-.5,{swell:P("k-6","by torchlight")});
D.tally(tTh,t7-.4,{h:"THIRTY OR MORE<br>CONDEMNED",n:30,h2:"NINE HANGED",t2:tNi,n2:9,top:70,right:110,groups:[[3,tNi+.3],[3,t3],[3,P("k-6","from an oak")]],id:"thirty-condemned"});
CAP(D.doc(P("k-6","or more"),t3-.5,{img:"doc_draper_p511.jpg",lines:4,cap:"Lt Allaire’s diary · Draper, King’s Mountain and Its Heroes (1881)",marks:[{rect:[425,790,625],t:W("k-6","condemned"),dur:.7,id:"mark-condemed-thirty"}]}));
CAP(D.doc(t3,t7-.4,{img:"doc_draper_p340.jpg",lines:4,xh:33,pitch:88,w:1770,crop:[392,962],cap:"L. C. Draper, King’s Mountain and Its Heroes (1881), p. 340",marks:[{rect:[735,1056,1340,76],t:t3+1/30,dur:.8,id:"mark-three-at-a-time"}]}));

/* ---- k-7: the overview, both armies, the three promises, the stone ---- */
D.hide(camp,t7-.4,.5); D.night(t7-.4,false,2.2); D.date(t7,"1780"); th1.op.to(t7-.4,.6,0); th2.op.to(t7-.4,.6,0);
D.cam(t7-.45,2.0,{x:1790,y:830,s:.40,tilt:20,rot:-1}); D.drift(t7+1.6,4.2,{push:.05});
const tKm=W("k-7","Kings"), tWh=P("k-7","what happened next"), tBo=P("k-7","to both armies"), tPr=P("k-7","where those prisoners"), tMen=P("k-7","what became"), tHu=P("k-7","a hundred and fifty"), tPres=P("k-7","an American president"), tRi=P("k-7","this ridge"), tSt=W("k-7","stone"), tHo=P("k-7","Hold on"), tE=P("k-7","The story begins");
show(CH,t7+1.0,tPr-.3);
D.pin(KM,"brass",{t:tKm,k:1.6,until:tPr-.2,id:"pin-kings-mountain"});
D.tag(KM,"KINGS MOUNTAIN",{t:tKm+2/30,dx:-880,dy:-30,size:60,until:tPr-.2,rot:-1.5,id:"kings-mountain-b"});
D.line(tWh,tPr-.25,"WHAT HAPPENED NEXT",{top:250,size:64,spacing:12});
D.line(tBo,tPr-.25,"TO BOTH ARMIES",{top:365,size:50,spacing:14});
D.cam(tPr-.5,2.2,{x:1560,y:700,s:.36,tilt:22,rot:-1.4});
const th3=D.thread([B1,B2],tPr-.1,2.6,{until:tHu-.3}), c3=D.column(["r","r","r"],[B1,B2],{t:tPr,gap:138}), LD3=D.track(0).to(tPr,3.6,.62*c3.P.L,"power1.inOut"); FILE(c3.P,c3.units,LD3,tPr); c3.hide(tMen+1.2,.6);
D.land("prisoners-go",tPr,"the red column starts again");
D.slip(P("k-7","prisoners"),tMen-.25,"THE PRISONERS",{size:60,right:130,bottom:150});
D.cam(tMen-.3,2.6,{x:1240,y:770,s:.37,tilt:21,rot:-1.6});
const w1=flat(D.unit("blue",[1540,1000],{t:tMen+2/30,id:"winners-1"})), w2=flat(D.unit("blue",[1705,1055],{t:tMen+.2}));
D.move(w1,[[1220,960],[800,740],[330,420]],tMen+.4,3.2); D.move(w2,[[1390,1030],[960,850],[480,540]],tMen+.4,3.2); D.hide([w1,w2],tHu-.5,.35);   // gone before the big 1930
D.slip(P("k-7","the men who beat"),tHu-.3,"THE MEN WHO BEAT THEM",{size:50,right:130,bottom:150});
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
