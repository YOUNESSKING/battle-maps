/* SKELETON: scene r1 of the first film (Kings Mountain #30). Copy it, keep its structure, change ALL its content (skeletons/README.md). Its facts, places and names are not this film's. */
/* r1 = chapter 4, first half: r-1..r-4 on kmwide. The column's head follows the march day by day (8-10 Oct toward the Broad, 11 Oct below Gilbert Town, 13 Oct Biggerstaff's). */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1330,y:770,s:.5,tilt:18,rot:-1}, breathe:false});
for(const k of ["gilbert_town","charlotte"]) D.place(k).nm.v0=0;
const GT=D.place("gilbert_town");                                                        // printed only in r-2, for the order "below Gilbert Town"
/* shared local helpers (as d0). lift: the box is drawn ABOVE the night, torch and rain layers, on the spot of its map box, so red stays red and navy stays navy */
const SCR=document.querySelector("#scr"), lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.cssText="margin:0;left:0;top:0;transform-origin:0 0"; SCR.insertBefore(e,SCR.firstChild); u.b.style.visibility="hidden";
  D.always(t=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter=`brightness(${(1-.12*D.nightT.at(t)).toFixed(3)})`; }); return u; };
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="50px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
const SHORT="Draper, King’s Mountain and Its Heroes (1881)";

D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut");                                        // out of the chapter card
D.date(0,"OCTOBER 1780");
/* the printed road from the ridge toward Gilbert Town (the points of d0), off it below the town, then across country to Biggerstaff's: no road is printed there */
const RT=[[1787,1040],[1868,985],[1884,905],[1750,842],[1620,806],[1400,804],[1230,787],[1100,778],[1040,770],[1003,742],[997,690],[999,625],[1008,568],[1032.7,544],[1086.4,544],[1140,544],[1193.6,544],[1247.3,544]], RTH=RT.slice(0,15);   // the last stretch is the row below the farm
const th=D.thread(RTH,-20,1);
/* no two boxes ever touch: a box stands on its road at the nearest place behind the one ahead that leaves both free ON SCREEN (WB x HB px = a box and a little air), whatever the zoom or the view */
const WB=115, HB=70, c01=v=>Math.max(0,Math.min(1,v)), onScr=(q,t)=>{ if(D.toScreen) return D.toScreen([q[0]/2,q[1]/2]); const c=D.camAt(t); return [(q[0]-c.x)*c.s,(q[1]-c.y)*c.s*Math.cos(c.tilt*Math.PI/180)]; };
const behind=(path,s,q,t,m)=>{ const free=v=>{ const a=onScr(path.at(v),t); return Math.max(Math.abs(a[0]-q[0])/WB,Math.abs(a[1]-q[1])/HB)>=m; }; if(m<=0||free(s)) return s; let d=6; while(!free(s-d)){ d+=6; if(d>s+6) return -1; } let a=d-6, b=d; for(let i=0;i<9;i++){ const c=(a+b)/2; if(free(s-c)) b=c; else a=c; } return s-b; };
/* the same without any leap in a bend: follow(s) <= behind(s), and a box never goes more than 1.35 times as fast as the one ahead */
const FOLLOW=(path)=>{ const m={t:null}; return (s,t)=>{ if(m.t!==t){ m.t=t; m.f=new Map(); } const G=14, f=k=>{ let v=m.f.get(k); if(v==null){ const u=k*G; v=u<=0?-1:behind(path,Math.min(u,path.L),onScr(path.at(u),t),t,1)+Math.max(0,u-path.L); m.f.set(k,v); } return v; }; const k0=Math.floor(s/G); let r=s<=0?-1:behind(path,Math.min(s,path.L),onScr(path.at(s),t),t,1)+Math.max(0,s-path.L); for(let k=k0-32;k<=k0+33;k++){ const v=f(k)+1.35*Math.abs(s-k*G); if(v<r) r=v; } return Math.max(-1,r); }; };
/* the column forms along the south-west foot of the ridge and leaves it one box at a time (same helper and numbers in q4 and r1); R0 = where the road starts on the ridge; OL = the length the day-by-day shares are taken from */
const RP=D.path([[1592,1120],[1690,1084]].concat(RT)), R0=(()=>{ let b=0,m=1e9; for(let s=0;s<700;s+=2){ const p=RP.at(s), d=Math.hypot(p[0]-3574,p[1]-2080); if(d<m){ m=d; b=s; } } return b; })(), LEAD=D.track(R0), OL=2694, HOLE=D.track(1), ROWT=D.track(0), GONE=D.track(1), memo={t:null}, CAPS=[0,107.3,214.6,214.6,321.9,429.2];
const FO=FOLLOW(RP), sAt=(t)=>{ if(memo.t===t) return memo.s; const s=[LEAD.at(t)]; for(let i=1;i<6;i++){ const p=s[i-1], q=p<=0?-1:FO(p,t), h=i===3?HOLE.at(t):1; const e=RP.L-CAPS[i], w=Math.min(e,p+(q-p)*h); s.push(w+(e-w)*ROWT.at(t)); } memo.t=t; memo.s=s; return s; };
const onRoad=(u,i,t0)=>{ u.pos=t=>RP.at(Math.max(0,sAt(t)[i])); u.op={at:t=>(i?c01(sAt(t)[i]/50):1)*(t0==null?1:c01((t-t0-.07*i+.13)/.13))*(i===3?GONE.at(t):1),to(){}}; return u; };
const cu=["b","r","r","r","r","b"].map((s,i)=>onRoad(lift(D.unit(s,"kings_mountain",{hidden:true})),i)); LEAD.v0=R0+.33*OL;
const E=gsap.parseEase("sine.inOut");

/* ---- r-1 the march ---- */
const tBr=P("r-1","British army"), tPr=P("r-1","The prisoners"), tTwo=P("r-1","two apiece"), tFl=P("r-1","The flints"), tLk=W("r-1","locks"), tAc=P("r-1","By a"), tNb=P("r-1","two days"), tThen=P("r-1","Then the"), tRc=P("r-1","raw corn"), tRp=P("r-1","raw pumpkins"), t2=P("r-2","And on");
D.cam(0,1.9,{x:1570,y:820,s:.46,tilt:20,rot:-1},"sine.inOut");
const br=lift(D.unit("red",[2430,1010],{t:tBr,id:"british-at-charlotte"})); D.tag(br,"BRITISH ARMY",{t:W("r-1","army"),dx:-390,dy:46,size:50,rot:0,until:tPr+.9});
LEAD.to(0,9.5,R0+.48*OL,"none").to(tAc-.2,t2-tAc,R0+.68*OL,"sine.inOut");
D.cam(tPr-.2,2.6,{x:1520,y:900,s:.72,tilt:14,rot:-.5},"sine.inOut"); D.drift(tPr+2.4,1.9,{push:.03});
D.slip(tTwo,tAc-.2,"TWO MUSKETS FOR THE STRONGEST",{right:110,top:150,size:48});
D.cam(tFl-.9,1.6,{x:1650,y:935,s:.72,tilt:14,rot:-.5},"sine.inOut");
CAP(D.doc(tFl-.15,tAc-.15,{img:"doc_draper_p318.jpg",lines:3,crop:[760,2350],scrollTo:[{t:tLk-.15,x:251,dur:0.4}],xh:33,pitch:92,textR:2360,cap:SHORT,marks:[{rect:[1276,2411,1032,68],t:tFl,dur:1.3,id:"mark-flints"},{rect:[301,2504,203,67],t:tLk,dur:.4,id:"mark-locks"}]}));
D.cam(tAc-.2,2.6,{x:1330,y:850,s:.68,tilt:15,rot:-.5},"sine.inOut"); D.drift(tAc+2.4,4.4,{push:.05,dx:-60});
D.slip(tNb,tThen-.2,"NO FOOD FOR TWO DAYS",{sub:"By a Loyalist officer’s account",right:110,top:150,size:54});
const S2={right:110,size:58}; D.slip(tRc,t2-.2,"RAW CORN",{...S2,top:150}); D.slip(tRp,t2-.2,"RAW PUMPKINS",{...S2,top:262,rot:.5});
D.cam(tThen-.1,4.6,{x:1230,y:800,s:.74,tilt:14,rot:-.5},"sine.inOut");

/* ---- r-2 the order below Gilbert Town ---- */
const tKi=W("r-2","killed"), tFd=P("r-2","fourth day"), tWr=W("r-2","writing"), tCa=P("r-2","Campbell's"), tEl=P("r-2","eleventh of October"), tAs=P("r-2","asks officers"), tRe=W("r-2","restrain"), tSl=W("r-2","slaughtering"), tTh=P("r-2","Think what"), tSe=W("r-2","seeing"), t3=P("r-3","By the");
LEAD.to(t2,tEl-t2,R0+.79*OL,"sine.inOut");
D.cam(t2-.2,3.0,{x:1200,y:750,s:.9,tilt:12,rot:-.3},"sine.inOut"); D.drift(t2+2.8,2.6,{push:.04});
GONE.to(tKi-.1,.4,0); cu[3].sc.to(tKi-.1,.4,.6); D.land("a-box-goes-out",tKi,"one red box leaves the column");
D.slip(tKi,tFd-.3,"KILLED ON THE ROAD",{right:110,top:150,size:56,ox:true});
D.slip(tFd,tCa-.3,"THE FOURTH DAY",{right:110,top:150,size:56}); D.slip(P("r-2","put it in"),tCa-.3,"PUT IN WRITING",{right:110,top:262,size:56,rot:.5});
D.cam(tCa-1.2,2.4,{x:1160,y:735,s:.8,tilt:13,rot:-.4},"sine.inOut"); D.drift(tCa+1.2,8.6,{push:.05});
GT.nm.to(tCa-.2,.4,1).to(tTh-.4,.3,0); D.banner([1290,690],{side:"blue",name:"Campbell",portrait:null,pennant:null,t:tCa,until:tTh+.2,k:1.25});
D.date(tEl,"11 OCTOBER 1780");
/* the camp below Gilbert Town: the column halts on the printed road, in single file, clear of the reading */
CAP(D.doc(tAs-.25,tTh-.15,{img:"doc_draper_p531.jpg",crop:[935,2066],scrollTo:[{t:tSl-.3,x:255,dur:0.45}],lines:3,textR:2360,cap:"General Order, camp below Gilbert Town, 11 October 1780 · Draper (1881)",marks:[{rect:[1313,2141,977,70],t:tRe,dur:1.9,id:"mark-restrain"},{rect:[305,2216,1190,74],t:tSl,dur:2.3,id:"mark-slaughtering"}]}));
D.cam(tTh-.2,2.8,{x:1165,y:712,s:1.02,tilt:10,rot:0},"sine.inOut");
D.ring([1138,768],tSe,{w:760,h:210,until:t3-.4,id:"ring-the-prisoners"});

/* ---- r-3 Biggerstaff's ---- */
const t14=W("r-3","fourteenth"), tHa=W("r-3","halted"), tB=W("r-3","Biggerstaff's"), tRd=P("r-3","Red Chimneys"), tRp3=P("r-3","A report"), tE=P("r-3","eleven Patriots"), tOf=P("r-3","Officers from"), tAn=P("r-3","an answer"), tSm=P("r-3","Someone had"), tMg=P("r-3","two magistrates"), tJu=W("r-3","jury"), tEx=P("r-3","execute him"), tSv=P("r-3","Several of"), tMs=P("r-3","were magistrates"), tSo=P("r-3","So on"), tSa=W("r-3","Saturday"), tAy=P("r-3","the army"), tCt=W("r-3","court"), t4=P("r-4","The charges");
LEAD.to(t3-.6,tHa-t3+1.6,RP.L,"sine.inOut"); HOLE.to(t3-.6,tHa-t3+1.6,0,"sine.inOut"); ROWT.to(tHa+.9,1.0,1,"sine.inOut"); th.op.to(tSm,1.5,.3);
D.date(t14,"14 OCTOBER 1780");
D.to(BIG,t3-.3,2.6,1.1,{dx:-300,dy:-215,tilt:6,rot:0}); D.hide(br,t3,.3);
D.pin(BIG,"red",{t:tB,k:1.3,id:"pin-biggerstaffs"});
D.slip(tB+1/30,null,"BIGGERSTAFF’S",{left:705,top:176,rot:1,size:43}); D.slip(tRd,tMg-.2,"THE RED CHIMNEYS",{left:705,top:266,rot:-.6,size:43});
D.cam(tB+.2,6,{s:1.12},"sine.inOut"); D.cam(tSm,D.DUR-tSm,{s:1.16},"none");
const S=1.1, at=(x,y)=>[1140+x/(2*S),509+y/(2*S)];
D.slip(tE,tSm-.3,"ELEVEN HANGED",{right:110,top:640,size:54}); D.slip(P("r-3","Ninety Six"),tSm-.3,"AT NINETY SIX",{sub:"As reported in camp",right:110,top:748,size:54,rot:.4});
/* the officers come in from their camps, then the ring closes round the prisoners */
const OX=[425,602,779,956], OG=[-177,-59,59,177];
const of=OX.map((x,i)=>D.unit("blue",at(x,72),{t:[tOf,P("r-3","Carolinas"),P("r-3","demanded"),tAn][i],id:"officers-"+(i+1)})).map(lift);
const SM={right:110,size:54}; D.slip(P("r-3","North Carolina"),tSo-.3,"A NORTH CAROLINA LAW",{...SM,top:575,size:48}); D.slip(tMg,tSo-.3,"TWO MAGISTRATES",{...SM,top:676}); D.slip(tJu,tSo-.3,"ONE JURY",{...SM,top:780,rot:.5}); D.slip(tEx,tSo-.3,"POWER TO EXECUTE",{...SM,top:884,ox:true});
D.ring(of[1],tMs,{w:190,h:130,until:tSo-.2,id:"ring-a-magistrate"});
D.date(tSa,"SATURDAY 14 OCTOBER 1780");
/* the officers walk round the prisoners, in single file, to the row below them: down first, then along; nobody goes through anybody */
const tR=tSa-.3, dR=tCt-tR; of.forEach((u,i)=>{ u.pos=t=>{ const k=c01((t-tR)/dR), dn=E(c01(k/.42)), al=E(c01((k-.30)/.70)); return D.px(at(OX[i]+(OG[i]-OX[i])*al,72+(170-72)*dn)); }; }); D.land("the-ring-closes",tCt,"the guards stand below the prisoners");

/* ---- r-4 the verdicts: evening going to night ---- */
const tCh=W("r-4","charges"), tOp=P("r-4","breaking open"), tBn=P("r-4","burning them"), tKl=P("r-4","killing the"), tAcq=P("r-4","accused of"), tOn=P("r-4","only known"), tEv=P("r-4","By that"), tCo=W("r-4","condemned"), t30=P("r-4","thirty men"), t36=P("r-4","thirty-six"), tAl=P("r-4","Allaire"), tDi=P("r-4","in his"), tIn=P("r-4","their infamous");
D.night(t4,true,12.5);
const SC={right:110,size:50}; D.slip(tCh,tOn-.4,"THE CHARGES",{...SC,top:560,ox:true}); D.slip(tOp,tOn-.4,"HOUSES BROKEN OPEN",{...SC,top:664,rot:.4}); D.slip(tBn,tOn-.4,"HOUSES BURNED",{...SC,top:768}); D.slip(tKl,tOn-.4,"MEN KILLED",{...SC,top:872,rot:.4});
D.ring(cu[1],tAcq,{w:180,h:120,until:tOn-.3,id:"ring-accused"}); D.ring(cu[4],tOn,{w:180,h:120,until:tEv,id:"ring-only-leaders"});
D.slip(tOn,tEv-.1,"ONLY KNOWN AS LEADERS",{...SC,top:664});
/* the tally in d0's look: thirty marks, then six more on "thirty-six" (local: the last six wait for their word) */
const ty=D.tally(tCo,D.DUR-.6,{h:"CONDEMNED",n:36,top:70,right:110,id:"condemned"}), six=[...ty.el.querySelectorAll(".rows s")].slice(30), out3=gsap.parseEase("power3.out");
D.always(t=>six.forEach((e,i)=>{ e.style.transform=`rotate(4deg) scaleY(${out3(Math.max(0,Math.min(1,(t-t36-.05*i)/.12))).toFixed(3)})`; })); D.land("six-more",t36,"six more marks");
const tLt=P("r-4","Lieutenant"); D.slip(t30,tLt-.3,"THIRTY",{sub:"By one count",right:110,top:350,size:46}); D.slip(t36,tLt-.3,"THIRTY-SIX",{sub:"By another",right:110,top:502,size:46,rot:.4});
D.slip(tLt,D.DUR-.6,"LT ANTHONY ALLAIRE",{sub:"Loyalist officer",right:110,top:350,size:46});
CAP(D.doc(tDi-.1,D.DUR-.6,{img:"doc_draper_p511.jpg",lines:4,cap:"Lt Allaire’s diary · "+SHORT,marks:[{rect:[901,935,755,71],t:tIn,dur:1.6,id:"mark-mock-jury"}]}));

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
