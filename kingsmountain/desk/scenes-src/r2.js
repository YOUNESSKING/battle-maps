/* r2 = chapter 4, the night at Biggerstaff's: r-5..r-6 on kmwide. Starts on r1's last view, ends holding on the farm. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, BIG="biggerstaffs", S=1.1, at=(x,y)=>[1140+x/(2*S),509+y/(2*S)];
const C0={x:1140+300/(2*S),y:509+215/(2*S),s:1.16,tilt:6,rot:0};
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:C0, breathe:false});
for(const k of ["gilbert_town","charlotte"]) D.place(k).nm.v0=0;
/* shared local helpers (as d0). lift: the box is drawn ABOVE the night, torch and rain layers, on the spot of its map box, so red stays red and navy stays navy */
const SCR=document.querySelector("#scr"), lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.cssText="margin:0;left:0;top:0;transform-origin:0 0"; SCR.insertBefore(e,SCR.firstChild); u.b.style.visibility="hidden";
  D.always(t=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter=`brightness(${(1-.12*D.nightT.at(t)).toFixed(3)})`; }); return u; };
const CAP=(d)=>{ const c=d.el.querySelector(".cap"); c.style.fontSize="50px"; c.style.lineHeight="1.1"; return d; };   // the source line, readable on a phone
const SHORT="Draper, King’s Mountain and Its Heroes (1881)";

D.night(-9,true,1); D.date(0,"SATURDAY 14 OCTOBER 1780");
/* the printed road from the ridge toward Gilbert Town (the points of d0), off it below the town, then across country to Biggerstaff's: no road is printed there */
const RT=[[1787,1040],[1868,985],[1884,905],[1750,842],[1620,806],[1400,804],[1230,787],[1100,778],[1040,770],[1003,742],[997,690],[999,625],[1008,568],[1032.7,544],[1086.4,544],[1140,544],[1193.6,544],[1247.3,544]], RTH=RT.slice(0,15);   // the last stretch is the row below the farm
const th=D.thread(RTH,-20,1); th.op.v0=.3;
const pin=D.pin(BIG,"red",{k:1.3});
const F0=[["b",-236,77],["r",-118,77],["r",0,77],["r",118,77],["b",236,77],["b",-177,170],["b",-59,170],["b",59,170],["b",177,170]], fu=F0.map(([s,x,y])=>lift(D.unit(s,at(x,y))));

/* ---- r-5 by torchlight ---- */
const tLi=P("r-5","the light"), tTo=W("r-5","torches"), tMi=P("r-5","Colonel Ambrose"), t58=P("r-5","about fifty-eight"), tKg=W("r-5","King"), tSh=P("r-5","Shelby told"), t3=P("r-5","Three men"), tHg=P("r-5","hung at"), tAt=P("r-5","a time"), t9=P("r-5","nine were"), tTi=P("r-5","Three more"), tCs=P("r-5","the colonels"), tSp=P("r-5","stopped it"), tPa=P("r-5","pardoned the"), tAl=P("r-5","Allaire wrote"), tMl=P("r-5","Mills and"), tDd=P("r-5","died like"), t6=P("r-6","At two");
const bg=D.slip(null,tMi-.3,"BIGGERSTAFF’S",{left:705,top:176,rot:1,size:43});
D.torch(BIG,tLi,P("r-6","broke camp")-.4,{swell:tTo,scale:1.15}); D.land("torches",tLi,"the torch light comes up on the farm");
D.drift(.2,23.6,{push:.05});
D.slip(tMi,tSh-.2,"COLONEL AMBROSE MILLS",{right:110,top:150,size:56}); D.slip(t58,tSh-.2,"ABOUT 58",{right:110,top:258,size:56,rot:.5});
D.slip(tSh,t3-.35,"ISAAC SHELBY",{sub:"His own account",right:110,top:150,size:58});   // no banner here: the torch layer washes a face out
CAP(D.doc(t3-.15,tCs-.1,{img:"doc_draper_p544.jpg",crop:[1110,2080],scrollTo:[{t:tHg-.2,x:412,dur:0.4},{t:tTi-.5,x:1110,dur:0.45}],lines:4,cap:"Shelby’s account (1848) · "+SHORT,marks:[{rect:[2013,2145,449,58],t:t3,dur:.5,id:"mark-three-men"},{rect:[462,2222,1070,70],t:tHg,dur:2.0,id:"mark-until-nine"},{rect:[1572,2222,890,66],t:tTi,dur:1.3,id:"mark-three-more"}]}));
const ty=D.tally(t3,t6-.4,{h:"THIRTY OR MORE<br>CONDEMNED",n:30,h2:"HANGED",t2:tHg,n2:9,top:70,right:110,groups:[[3,tAt],[3,t9-.25],[3,t9+.4]],id:"tally"});
/* local: the marks that are left (21 of the thirty) are struck through on "stopped it" */
(()=>{ const r=ty.el.querySelector(".rows"), m=[...r.children]; r.style.position="relative"; const lay=()=>{ const g=[]; m.slice(9).forEach(e=>{ const l=g[g.length-1]; if(l&&l.y===e.offsetTop) l.b=e.offsetLeft+7; else g.push({y:e.offsetTop,a:e.offsetLeft,b:e.offsetLeft+7}); }); return g; };
  const bars=lay().map(q=>{ const b=document.createElement("div"); b.style.cssText=`position:absolute;left:${q.a-10}px;top:${q.y+24}px;width:${q.b-q.a+20}px;height:7px;background:#8b1519;border-radius:3px;transform-origin:0 50%;transform:scaleX(0)`; r.appendChild(b); return b; });
  const c=v=>Math.max(0,Math.min(1,v)); D.always(t=>{ bars.forEach((b,i)=>{ b.style.transform=`scaleX(${c((t-tSp-.35*i)/.4).toFixed(3)})`; }); m.slice(9).forEach(e=>{ e.style.opacity=(1-.5*c((t-tSp)/.7)).toFixed(3); }); }); D.land("marks-struck-through",tSp,"the remaining marks are struck through"); })();
D.slip(tPa,tAl-.3,"THE REST PARDONED",{right:110,top:640,size:58});
CAP(D.doc(tAl-.1,t6-.4,{img:"doc_draper_p511.jpg",crop:[1060,865],scrollTo:[{t:tDd-.4,x:380,dur:0.4}],lines:4,cap:"Lt Allaire’s diary · "+SHORT,marks:[{rect:[1722,935,705,71],t:tMl,dur:1.1,id:"mark-mills-and-two"},{rect:[430,1011,660,60],t:tDd,dur:1.4,id:"mark-romans"}]}));

/* ---- r-6 two in the morning ---- */
const t2=P("r-6","two in"), tYo=P("r-6","You have"), tMy=P("r-6","my life"), tTa=P("r-6","Tarleton will"), tMo=P("r-6","morning",2), tNt=P("r-6","It was not"), tBu=P("r-6","But the"), tBk=P("r-6","broke camp"), tNi=P("r-6","nine men"), tTr=P("r-6","local tradition"), tWf=P("r-6","the farmer's"), tBy=P("r-6","buried them"), tHu=P("r-6","Her own"), tCp=P("r-6","a Loyalist captain"), tMw=P("r-6","mortally wounded"), END=D.DUR;
D.time(t2,"2 IN THE MORNING"); D.time(END-.5,null); D.date(t2,"15 OCTOBER 1780");
CAP(D.doc(tYo-.2,tNt-.15,{img:"doc_draper_p544.jpg",crop:[1110,2392],scrollTo:[{t:tMy-.02,x:412,dur:0.4},{t:tTa-.5,x:1110,dur:0.45},{t:tMo-.2,x:412,dur:0.4}],lines:4,cap:"Shelby’s account (1848) · "+SHORT,marks:[{rect:[1955,2445,505,60],t:tYo,dur:.5,id:"mark-you-have-saved"},{rect:[463,2519,1085,68],t:tMy,dur:2.4,id:"mark-a-secret"},{rect:[1590,2519,870,61],t:tTa,dur:1.2,id:"mark-tarleton"},{rect:[463,2600,255,69],t:tMo,dur:.4,id:"mark-morning"}]}));
D.line(tNt,tBk+.6,"IT WAS NOT TRUE",{top:800,size:70,spacing:12,ox:true});
/* no two boxes ever touch: a box stands on its road at the nearest place behind the one ahead that leaves both free ON SCREEN (WB x HB px = a box and a little air), whatever the zoom or the view */
const WB=118, HB=70, c01=v=>Math.max(0,Math.min(1,v)), onScr=(q,t)=>{ if(D.toScreen) return D.toScreen([q[0]/2,q[1]/2]); const c=D.camAt(t); return [(q[0]-c.x)*c.s,(q[1]-c.y)*c.s*Math.cos(c.tilt*Math.PI/180)]; };
const behind=(path,s,q,t,m)=>{ const free=v=>{ const a=onScr(path.at(v),t); return Math.max(Math.abs(a[0]-q[0])/WB,Math.abs(a[1]-q[1])/HB)>=m; }; if(m<=0||free(s)) return s; let d=6; while(!free(s-d)){ d+=6; if(d>s+6) return -1; } let a=d-6, b=d; for(let i=0;i<9;i++){ const c=(a+b)/2; if(free(s-c)) b=c; else a=c; } return s-b; };
/* the same without any leap in a bend: follow(s) <= behind(s), and a box never goes more than 1.35 times as fast as the one ahead */
const FOLLOW=(path)=>{ const m={t:null}; return (s,t)=>{ if(m.t!==t){ m.t=t; m.f=new Map(); } const G=14, f=k=>{ let v=m.f.get(k); if(v==null){ const u=k*G; v=u<=0?-1:behind(path,Math.min(u,path.L),onScr(path.at(u),t),t,1)+Math.max(0,u-path.L); m.f.set(k,v); } return v; }; const k0=Math.floor(s/G); let r=s<=0?-1:behind(path,Math.min(s,path.L),onScr(path.at(s),t),t,1)+Math.max(0,s-path.L); for(let k=k0-32;k<=k0+33;k++){ const v=f(k)+1.35*Math.abs(s-k*G); if(v<r) r=v; } return Math.max(-1,r); }; };
/* the ring opens like two belts: the upper row goes off north-east first, the lower row follows it on the same road */
const OUT=[[1285,515],[1312,450],[1350,365],[1400,272],[1450,180],[1560,-20],[1760,-380],[2060,-920]], PA=D.path([-236,-118,0,118,236].map(x=>at(x,77)).concat(OUT)), PB=D.path([-177,-59,59,177].map(x=>at(x,170)).concat([[1285,520]],OUT.slice(1)));
const GO=D.track(0).to(tBk-.1,8.8,2050,"sine.in"), bm={t:null}, STEP=107.3;
const FB=[FOLLOW(PA),FOLLOW(PB)], belts=(t)=>{ if(bm.t===t) return bm.s; const g=GO.at(t), s={}; let q=null; [[4,PA,4*STEP,0],[3,PA,3*STEP,0],[2,PA,2*STEP,0],[1,PA,STEP,0],[0,PA,0,0],[8,PB,3*STEP,600],[7,PB,2*STEP,600],[6,PB,STEP,600],[5,PB,0,600]].forEach(([i,P,s0,lag])=>{ const w=s0+Math.max(0,g-lag); s[i]=!(g>0)||!q?w:Math.max(s0,Math.min(w,q.P===P?FB[i<5?0:1](q.s,t):behind(P,w,onScr(q.P.at(q.s),t),t,1))); q={P,s:s[i]}; }); bm.t=t; bm.s=s; return s; };
const OUTAT=P=>{ if(P.out==null){ let s=0; while(P.at(s)[1]>2*195) s+=5; P.out=s; } return P.out; };      // where the road leaves the frame
const GONE=tHu;      // by "Her own husband" the whole column has left the frame: it stays gone (in the pull-back the spacing, kept on screen, would bring its tail back)
fu.forEach((u,i)=>{ const P=i<5?PA:PB; u.pos=t=>P.at(belts(t)[i]); u.op={at:t=>t>=GONE?0:c01((OUTAT(P)-belts(t)[i])/70),to(){}}; });
D.land("column-leaves",tBk-1/30,"the column starts away from the farm");
D.rain(tBu-.6,END-.2,{a:.8});
D.to(BIG,tBu-.2,2.4,1.05,{dx:-260,dy:40,tilt:8,rot:0,ease:"sine.inOut"}); D.to(BIG,tNi+1,END-tNi-1,1.18,{dx:-260,dy:40,tilt:7,rot:0,ease:"none"});
const nine=D.slip(tNi,END-.5,'<span style="display:inline-flex;gap:14px;padding:4px 6px">'+Array(9).fill('<i class="nm" style="display:block;width:10px;height:74px;border-radius:2px;background:#8b1519"></i>').join("")+"</span>",{left:590,top:850,rot:.6,id:"nine-marks",name:"nine-marks",what:"nine marks stay at the farm"});
const nm=[...nine.el.querySelectorAll(".nm")]; nm.forEach((e,i)=>{ if(i%3===2&&i<8) e.style.marginRight="20px"; }); D.always(t=>nm.forEach((e,i)=>{ e.style.opacity=(1-.6*Math.max(0,Math.min(1,(t-tBy-.06*i)/.5))).toFixed(3); })); D.land("marks-fade",tBy,"the nine marks grow pale");
const SW={right:110,size:56}; D.slip(tWf,tCp-.3,"THE FARMER’S WIFE",{...SW,top:640}); D.slip(tTr,tCp-.3,"LOCAL TRADITION",{...SW,top:752,size:44,rot:.5});
D.slip(tCp,END-.5,"A LOYALIST CAPTAIN",{sub:"Her husband",...SW,top:640}); D.slip(tMw,END-.5,"MORTALLY WOUNDED",{...SW,top:818,rot:.5,ox:true});

/* one pull-back over the cut into r3 (same place, same frame position, same speed there): JO = the camera at the cut; the red thread is not on r3's sheet and leaves first */
const JO={s:.46,dx:-365,dy:-75}, TJ=1.5267; D.glide(BIG,END-TJ,TJ,JO.s,{dx:JO.dx,dy:JO.dy,tilt:16,rot:0,ease:D.half(.449)[0]}); th.op.to(END-TJ,.8,0);

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
