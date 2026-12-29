/* SKELETON: scene q4 of the first film (Kings Mountain #30). Copy it, keep its structure, change ALL its content (skeletons/README.md). Its facts, places and names are not this film's. */
/* q4 = chapter 3, second half: q-4..q-6 on kmwide. Starts close on the ridge (the assembly dissolves the cloud rise into it), ends on the CHAPTER FOUR card. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, KM="kings_mountain", COL="James P. Collins, Autobiography of a Revolutionary Soldier (1859)";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1787,y:1040,s:2.3,tilt:10,rot:0}, breathe:false});
for(const k of ["gilbert_town","charlotte"]) D.place(k).nm.v0=0;   // no printed name is spoken in this scene
/* shared local helpers (as d0). lift: the box is drawn ABOVE the night, torch and rain layers, on the spot of its map box, so red stays red and navy stays navy */
const SCR=document.querySelector("#scr"), lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.cssText="margin:0;left:0;top:0;transform-origin:0 0"; SCR.insertBefore(e,SCR.firstChild); u.b.style.visibility="hidden";
  D.always(t=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter=`brightness(${(1-.12*D.nightT.at(t)).toFixed(3)})`; }); return u; };
const WARM=(d)=>{ d.el.querySelector(".pg img").style.filter="sepia(.62) saturate(1.02) brightness(1.24) contrast(1.06)"; return d; };   // the Collins scans are cold grey: the cream of the other pages
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="50px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone

D.date(0,"7 OCTOBER 1780");

/* ---- q-4 night on the ridge ---- */
const tHill=W("q-4","hill"), tUz=P("q-4","Uzal Johnson"), tWk=P("q-4","worked on"), tBo=P("q-4","both sides"), tJa=P("q-4","James Collins"), tDe=P("q-4","The dead lay"), t5=P("q-5","The next morning");
D.night(0,true,3.2); D.nightT.to(3.7,3.2,.50,"sine.inOut"); D.lampT.to(3.7,3.2,.62,"sine.inOut");   // full night for the rise shot that covers 0-3.6 s, then the candle takes over: roads and ground stay readable
D.cam(0,3.6,{x:1960,y:800,s:.34,tilt:23,rot:-1.4},"power2.inOut");
D.pin(KM,"brass",{t:tHill,k:1.6,until:P("q-6","the army")-.35,id:"pin-ridge"});
/* the ridge's name, above the night layer */
(()=>{ const f=D.tag(KM,"KINGS MOUNTAIN",{t:tHill+2/30,dx:-690,dy:-96,size:50,rot:0,until:P("q-5","Ferguson was")-.6,id:"kings-mountain"}), e=f.c.cloneNode(true); SCR.insertBefore(e,SCR.firstChild); f.c.style.visibility="hidden"; window.LAND_EL["kings-mountain"]=e; e.style.left=e.style.top="0"; e.style.transform="none";
  D.always(()=>{ e.style.opacity=f.c.style.opacity; if(+e.style.opacity<=0) return; const b=f.c.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(1)}px,${b.top.toFixed(1)}px)`; }); })();
D.cam(3.9,3.0,{x:1900,y:960,s:.5,tilt:18,rot:-1},"sine.inOut"); D.drift(6.9,6.2,{push:.06});
D.slip(tUz,tJa-.35,"DR UZAL JOHNSON",{sub:"Loyalist surgeon",right:110,top:150,size:58});
const nb=[D.unit("red",[1812,1105],{t:tWk,id:"loyalist-wounded"}),D.unit("blue",[1655,1105],{t:tBo,id:"patriot-wounded"})].map(lift);
D.slip(tJa,tDe-.45,"JAMES COLLINS",{sub:"Rifleman, sixteen years old",right:110,top:150,size:58});
D.cam(tDe-1.5,1.7,{x:1790,y:1170,s:.6,tilt:14,rot:-.6},"sine.inOut"); D.drift(tDe+.3,5.6,{push:.05});
WARM(CAP(D.doc(tDe-.15,t5-.3,{img:"doc_collins_p52.jpg",crop:[380,3240],scrollTo:[{t:P("q-4","the wounded were")-.15,x:190,dur:0.4}],pageW:2319,pageH:3880,xh:38,pitch:98,lines:4,textR:2215,cap:COL,
  marks:[{rect:[537,3310,1060,88],t:tDe,dur:2.2,id:"mark-dead-in-heaps"},{rect:[1590,3332,600,88],t:P("q-4","while the groans"),dur:.8,id:"mark-groans"},{rect:[236,3412,1360,100],t:P("q-4","the wounded were"),dur:1.9,id:"mark-every-direction"}]})));

/* ---- q-5 Sunday morning ---- */
const tSu=W("q-5","Sunday"), tWi=P("q-5","the wives"), tGr=P("q-5","in great"), tHu=P("q-5","Their husbands"), tHe=P("q-5","dead in"), tNe=P("q-5","These were"), tLo=W("q-5","logs"), tBk=W("q-5","bark"), tSt=W("q-5","stones"), tWo=P("q-5","the wolves"), tTh=P("q-5","that it"), tFo=P("q-5","for anyone"), tFe=P("q-5","Ferguson was"), tBu=W("q-5","buried"), tRaw=P("q-5","raw beef"), t6=P("q-6","By ten");
D.night(t5-.3,false,2.4); D.date(tSu,"SUNDAY 8 OCTOBER 1780");
D.cam(t5-.2,2.6,{x:1950,y:1150,s:.56,tilt:18,rot:-1},"sine.inOut"); D.drift(t5+2.5,9.6,{push:.06});
WARM(CAP(D.doc(tWi-.2,tNe-.2,{img:"doc_collins_p53.jpg",crop:[270,2595],scrollTo:[{t:tGr-.1,x:40,dur:0.35},{t:tHu-.45,x:270,dur:0.4},{t:tHe-.15,x:40,dur:0.4}],pageW:2382,pageH:3960,xh:38,pitch:101,lines:4,textR:2110,cap:COL,
  marks:[{rect:[491,2672,1586,82],t:tWi,dur:2.4,id:"mark-wives-and-children"},{rect:[87,2775,560,80],t:tGr,dur:.8,id:"mark-great-numbers"},{rect:[715,2773,1365,84],t:tHu,dur:1.6,id:"mark-husbands"},{rect:[88,2874,1705,86],t:tHe,dur:2.5,id:"mark-wounded-or-dying"}]})));
D.line(W("q-5","neighbours"),tLo-.3,"NEIGHBOURS",{top:800,size:72,spacing:16});
D.cam(tNe-.1,2.2,{x:1790,y:1030,s:.72,tilt:14,rot:-.5},"sine.inOut"); D.drift(tNe+2.1,5.6,{push:.05});
const S3={left:1210,size:56,rot:-.5}; D.slip(tLo,tWo-.4,"LOGS",{...S3,top:640}); D.slip(tBk,tWo-.4,"BARK",{...S3,top:750,rot:.6}); D.slip(tSt,tWo-.4,"STONES",{...S3,top:860});
D.cam(tWo-1.5,1.6,{x:1790,y:1180,s:.66,tilt:14,rot:-.5},"sine.inOut");
WARM(CAP(D.doc(tWo-.15,tFe-.25,{img:"doc_collins_p54.jpg",crop:[390,345],scrollTo:[{t:tFo-.2,x:200,dur:0.4}],pageW:2319,pageH:3880,xh:38,pitch:98,lines:4,textR:2215,cap:COL,
  marks:[{rect:[759,416,962,82],t:tWo,dur:1.4,id:"mark-wolves"},{rect:[1745,412,470,84],t:tTh,dur:.9,id:"mark-dangerous"},{rect:[250,520,1145,90],t:tFo,dur:1.8,id:"mark-out-at-night"}]})));
D.hide(nb,tFe-.6,.5);
D.cam(tFe-.5,2.2,{x:1745,y:1040,s:1.5,tilt:10,rot:0},"sine.inOut"); D.drift(tFe+1.7,2.8,{push:.05});
D.pin([1808,1052],"red",{t:tBu,k:1.3,until:t6-.2,id:"pin-grave"});                     // about where the cairn is: set off from the ridge pin so that both read
D.tag([1808,1052],"FERGUSON’S GRAVE",{t:tBu+1/30,dx:-700,dy:24,size:58,rot:-1,until:t6-.2,id:"fergusons-grave"});
D.slip(tRaw,t6-.3,"A RAW BEEF HIDE",{right:110,bottom:150,size:54});

/* ---- q-6 the army moves ---- */
const tAr=P("q-6","the army"), tMv=W("q-6","moving"), tTa=P("q-6","Tarleton's"), tTk=P("q-6","And they"), tSx=P("q-6","six hundred"), tNo=P("q-6","Nobody had"), wEnd=P("q-6","next")+.45;
/* the printed road from the ridge toward Gilbert Town (the points of d0), off it below the town, then across country to Biggerstaff's: no road is printed there */
const RT=[[1787,1040],[1868,985],[1884,905],[1750,842],[1620,806],[1400,804],[1230,787],[1100,778],[1040,770],[1003,742],[997,690],[999,625],[1008,568],[1032.7,544],[1086.4,544],[1140,544],[1193.6,544],[1247.3,544]], RTH=RT.slice(0,15);   // the last stretch is the row below the farm
D.time(W("q-6","ten"),"TEN O’CLOCK"); D.cam(t6-.3,2.2,{x:1640,y:900,s:.56,tilt:17,rot:-.8},"sine.inOut");
D.thread(RTH,tMv-.1,8,{ease:"none"});
/* no two boxes ever touch: a box stands on its road at the nearest place behind the one ahead that leaves both free ON SCREEN (WB x HB px = a box and a little air), whatever the zoom or the view */
const WB=115, HB=70, c01=v=>Math.max(0,Math.min(1,v)), onScr=(q,t)=>{ if(D.toScreen) return D.toScreen([q[0]/2,q[1]/2]); const c=D.camAt(t); return [(q[0]-c.x)*c.s,(q[1]-c.y)*c.s*Math.cos(c.tilt*Math.PI/180)]; };
const behind=(path,s,q,t,m)=>{ const free=v=>{ const a=onScr(path.at(v),t); return Math.max(Math.abs(a[0]-q[0])/WB,Math.abs(a[1]-q[1])/HB)>=m; }; if(m<=0||free(s)) return s; let d=6; while(!free(s-d)){ d+=6; if(d>s+6) return -1; } let a=d-6, b=d; for(let i=0;i<9;i++){ const c=(a+b)/2; if(free(s-c)) b=c; else a=c; } return s-b; };
/* the same without any leap in a bend: follow(s) <= behind(s), and a box never goes more than 1.35 times as fast as the one ahead */
const FOLLOW=(path)=>{ const m={t:null}; return (s,t)=>{ if(m.t!==t){ m.t=t; m.f=new Map(); } const G=14, f=k=>{ let v=m.f.get(k); if(v==null){ const u=k*G; v=u<=0?-1:behind(path,Math.min(u,path.L),onScr(path.at(u),t),t,1)+Math.max(0,u-path.L); m.f.set(k,v); } return v; }; const k0=Math.floor(s/G); let r=s<=0?-1:behind(path,Math.min(s,path.L),onScr(path.at(s),t),t,1)+Math.max(0,s-path.L); for(let k=k0-32;k<=k0+33;k++){ const v=f(k)+1.35*Math.abs(s-k*G); if(v<r) r=v; } return Math.max(-1,r); }; };
/* the column forms along the south-west foot of the ridge and leaves it one box at a time (same helper and numbers in q4 and r1); R0 = where the road starts on the ridge; OL = the length the day-by-day shares are taken from */
const RP=D.path([[1592,1120],[1690,1084]].concat(RT)), R0=(()=>{ let b=0,m=1e9; for(let s=0;s<700;s+=2){ const p=RP.at(s), d=Math.hypot(p[0]-3574,p[1]-2080); if(d<m){ m=d; b=s; } } return b; })(), LEAD=D.track(R0), OL=2694, HOLE=D.track(1), GONE=D.track(1), memo={t:null}, CAPS=[0,107.3,214.6,214.6,321.9,429.2];
const FO=FOLLOW(RP), sAt=(t)=>{ if(memo.t===t) return memo.s; const s=[LEAD.at(t)]; for(let i=1;i<6;i++){ const p=s[i-1], q=p<=0?-1:FO(p,t), h=i===3?HOLE.at(t):1; s.push(Math.min(RP.L-CAPS[i],p+(q-p)*h)); } memo.t=t; memo.s=s; return s; };
const onRoad=(u,i,t0)=>{ u.pos=t=>RP.at(Math.max(0,sAt(t)[i])); u.op={at:t=>(i?c01(sAt(t)[i]/50):1)*(t0==null?1:c01((t-t0-.07*i+.13)/.13))*(i===3?GONE.at(t):1),to(){}}; return u; };
["b","r","r","r","r","b"].forEach((s,i)=>onRoad(lift(D.unit(s,KM,{hidden:true})),i,tAr)); D.land("column-forms",tAr,"the first box of the column stands on the ridge");
LEAD.to(tMv-.1,wEnd-tMv,R0+.31*OL,"sine.inOut").to(wEnd,D.DUR-wEnd,R0+.33*OL,"none");
D.slip(tTa,tTk-.2,"TARLETON?",{sub:"A rumour in the camp",right:110,top:150,size:58,ox:true}); D.time(tTk-.1,null);
D.cam(tTk-.3,3.0,{x:1715,y:950,s:.6,tilt:16,rot:-.6},"sine.inOut");
D.num(tSx,wEnd-.6,{n:"600+",caption:"PRISONERS",from:0,to:600,right:110,top:90,rot:1.2,id:"600-prisoners"});
const S4={right:110,size:54}; D.slip(P("q-6","no jail"),wEnd-.6,"NO JAIL",{...S4,top:480}); D.slip(P("q-6","no food"),wEnd-.6,"NO FOOD",{...S4,top:585,rot:.6}); D.slip(P("q-6","no orders"),wEnd-.6,"NO ORDERS",{...S4,top:690});
D.cam(tNo-.3,D.DUR-tNo+.3,{x:1330,y:770,s:.5,tilt:18,rot:-1},"sine.inOut");             // travels ahead along the road; = the first camera of r1
D.date(wEnd+.1,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER FOUR",kickerT:wEnd+.15,title:"RED CHIMNEYS",darkFrom:wEnd-.5,darkDur:.9});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
