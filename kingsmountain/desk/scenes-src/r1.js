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
const RT=[[1787,1040],[1868,985],[1884,905],[1750,842],[1620,806],[1400,804],[1230,787],[1100,778],[1010,762],[985,700],[1040,610],[1112,545]];
const th=D.thread(RT,-20,1);
/* the column: the boxes stand on the ridge and leave it one by one; each keeps its screen distance behind the one ahead (same helper and numbers in q4 and r1) */
const RP=D.path(RT), LEAD=D.track(0), FORM=[[1834,1008],[1722,1008],[1834,1074],[1722,1074],[1610,1008],[1610,1074]].map(D.px), c01=v=>Math.max(0,Math.min(1,v));
const onRoad=(u,i)=>{ u.pos=t=>{ const s=LEAD.at(t)-i*116/D.camAt(t).s, k=c01(s/220), w=k*k*(3-2*k), q=RP.at(Math.max(0,s)), f=FORM[i]; return [f[0]+(q[0]-f[0])*w,f[1]+(q[1]-f[1])*w]; }; return u; };
const cu=["b","r","r","r","r","b"].map((s,i)=>onRoad(lift(D.unit(s,"kings_mountain")),i)); LEAD.v0=.33*RP.L;
/* local helper: a unit goes over from one position function to another */
const E=gsap.parseEase("sine.inOut"), blend=(u,to,t0,d)=>{ const a=u.pos, b=D.px(to); u.pos=t=>{ const k=E(Math.max(0,Math.min(1,(t-t0)/d))), p=a(t); return [p[0]+(b[0]-p[0])*k,p[1]+(b[1]-p[1])*k]; }; };

/* ---- r-1 the march ---- */
const tBr=P("r-1","British army"), tPr=P("r-1","The prisoners"), tTwo=P("r-1","two apiece"), tFl=P("r-1","The flints"), tLk=W("r-1","locks"), tAc=P("r-1","By a"), tNb=P("r-1","two days"), tThen=P("r-1","Then the"), tRc=P("r-1","raw corn"), tRp=P("r-1","raw pumpkins"), t2=P("r-2","And on");
D.cam(0,1.9,{x:1570,y:820,s:.46,tilt:20,rot:-1},"sine.inOut");
const br=lift(D.unit("red",[2430,1010],{t:tBr,id:"british-at-charlotte"})); D.tag(br,"BRITISH ARMY",{t:W("r-1","army"),dx:-390,dy:46,size:50,rot:0,until:tPr+.9});
LEAD.to(0,9.5,.48*RP.L,"none").to(tAc-.2,t2-tAc,.68*RP.L,"sine.inOut");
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
LEAD.to(t2,tEl-t2,.86*RP.L,"sine.inOut");
D.cam(t2-.2,3.0,{x:1200,y:750,s:.9,tilt:12,rot:-.3},"sine.inOut"); D.drift(t2+2.8,2.6,{push:.04});
cu[3].op.to(tKi-.1,.4,0); cu[3].sc.to(tKi-.1,.4,.6); D.land("a-box-goes-out",tKi,"one red box leaves the column");
D.slip(tKi,tFd-.3,"KILLED ON THE ROAD",{right:110,top:150,size:56,ox:true});
D.slip(tFd,tCa-.3,"THE FOURTH DAY",{right:110,top:150,size:56}); D.slip(P("r-2","put it in"),tCa-.3,"PUT IN WRITING",{right:110,top:262,size:56,rot:.5});
D.cam(tCa-1.2,2.4,{x:1150,y:700,s:.8,tilt:13,rot:-.4},"sine.inOut"); D.drift(tCa+1.2,8.6,{push:.05});
GT.nm.to(tCa-.2,.4,1).to(tTh-.4,.3,0); D.banner([1290,690],{side:"blue",name:"Campbell",portrait:null,pennant:null,t:tCa,until:tTh+.2,k:1.25});
D.date(tEl,"11 OCTOBER 1780");
/* camp below Gilbert Town: the column closes up into a block (clear of the reading) and strings out again when it marches on */
[[1005,672],[1074,672],[1143,672],null,[1074,712],[1143,712]].forEach((g,i)=>{ if(!g) return; const u=cu[i], a=u.pos, q=D.px(g); u.pos=t=>{ const k=E(c01((t-tCa-.1)/1.9))*(1-E(c01((t-t3+.5)/2))), p=a(t); return [p[0]+(q[0]-p[0])*k,p[1]+(q[1]-p[1])*k]; }; });
CAP(D.doc(tAs-.25,tTh-.15,{img:"doc_draper_p531.jpg",crop:[935,2066],scrollTo:[{t:tSl-.3,x:255,dur:0.45}],lines:3,textR:2360,cap:"General Order, camp below Gilbert Town, 11 October 1780 · Draper (1881)",marks:[{rect:[1313,2141,977,70],t:tRe,dur:1.9,id:"mark-restrain"},{rect:[305,2216,1190,74],t:tSl,dur:2.3,id:"mark-slaughtering"}]}));
D.cam(tTh-.2,2.8,{x:1130,y:650,s:1.15,tilt:9,rot:0},"sine.inOut");
D.ring([1086,692],tSe,{w:560,h:270,until:t3-.4,id:"ring-the-prisoners"});

/* ---- r-3 Biggerstaff's ---- */
const t14=W("r-3","fourteenth"), tHa=W("r-3","halted"), tB=W("r-3","Biggerstaff's"), tRd=P("r-3","Red Chimneys"), tRp3=P("r-3","A report"), tE=P("r-3","eleven Patriots"), tOf=P("r-3","Officers from"), tAn=P("r-3","an answer"), tSm=P("r-3","Someone had"), tMg=P("r-3","two magistrates"), tJu=W("r-3","jury"), tEx=P("r-3","execute him"), tSv=P("r-3","Several of"), tMs=P("r-3","were magistrates"), tSo=P("r-3","So on"), tSa=W("r-3","Saturday"), tAy=P("r-3","the army"), tCt=W("r-3","court"), t4=P("r-4","The charges");
LEAD.to(t3-.3,tHa-t3+.5,RP.L,"sine.inOut"); th.op.to(tSm,1.5,.3);
D.date(t14,"14 OCTOBER 1780");
D.to(BIG,t3-.3,2.6,1.1,{dx:-300,dy:-215,tilt:6,rot:0}); D.hide(br,t3,.3);
D.pin(BIG,"red",{t:tB,k:1.3,id:"pin-biggerstaffs"});
D.slip(tB+1/30,null,"BIGGERSTAFF’S",{left:705,top:176,rot:1,size:43}); D.slip(tRd,tMg-.2,"THE RED CHIMNEYS",{left:705,top:266,rot:-.6,size:43});
D.cam(tB+.2,6,{s:1.12},"sine.inOut"); D.cam(tSm,D.DUR-tSm,{s:1.16},"none");
const S=1.1, at=(x,y)=>[1140+x/(2*S),509+y/(2*S)];
D.slip(tE,tSm-.3,"ELEVEN HANGED",{right:110,top:640,size:54}); D.slip(P("r-3","Ninety Six"),tSm-.3,"AT NINETY SIX",{sub:"As reported in camp",right:110,top:748,size:54,rot:.4});
/* the officers come in from their camps, then the ring closes round the prisoners */
const of=[[400,55],[490,118],[400,181]].map((p,i)=>D.unit("blue",at(...p),{t:[tOf,P("r-3","Carolinas"),P("r-3","demanded")][i],id:"officers-"+(i+1)})).map(lift);
const SM={right:110,size:54}; D.slip(P("r-3","North Carolina"),tSo-.3,"A NORTH CAROLINA LAW",{...SM,top:575,size:48}); D.slip(tMg,tSo-.3,"TWO MAGISTRATES",{...SM,top:676}); D.slip(tJu,tSo-.3,"ONE JURY",{...SM,top:780,rot:.5}); D.slip(tEx,tSo-.3,"POWER TO EXECUTE",{...SM,top:884,ox:true});
D.ring(of[1],tMs,{w:190,h:130,until:tSo-.2,id:"ring-a-magistrate"});
D.date(tSa,"SATURDAY 14 OCTOBER 1780");
const tR=tSa-.3, dR=tCt-tR, goal=[[-225,100],[-110,100],[0,100],null,[110,100],[-170,178]]; cu.forEach((u,i)=>{ if(goal[i]) blend(u,at(...goal[i]),tR,dR); });
[[[225,100]],[[57,178]],[[-57,178]]].forEach((g,i)=>D.move(of[i],[at(...g[0])],tR,dR,"sine.inOut")); const o4=lift(D.unit("blue",at(170,178),{t:tCt,id:"the-ring-closes"}));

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
