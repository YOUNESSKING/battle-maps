/* r3 = chapter 4, the end: r-7 on the carolinas sheet; ends on the CHAPTER FIVE card. */
const P=(k,s,n)=>D.P("DESK: "+k,s,n), W=P, BIG="biggerstaffs";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1049+365/3.6822,y:726+75/3.6822,s:1.8411,tilt:7,rot:0}, breathe:false});
for(const k of ["gilbert_town","charlotte","jonesborough","sycamore_shoals","yellow_mountain_gap","quaker_meadows","cowpens","salisbury","bethabara","salem","hillsborough","camden","ninety_six","waxhaws_name","blue_ridge","river_yadkin","river_broad","river_catawba","winnsboro"]) D.place(k).nm.v0=0;   // no printed name is spoken in this scene
/* shared local helpers (as d0). lift: the box is drawn ABOVE the night, torch and rain layers, on the spot of its map box, so red stays red and navy stays navy */
const SCR=document.querySelector("#scr"), lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.cssText="margin:0;left:0;top:0;transform-origin:0 0"; SCR.insertBefore(e,SCR.firstChild); u.b.style.visibility="hidden";
  D.always(t=>{ const o=u.b.style.opacity; e.style.opacity=o; if(+o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; e.style.filter=`brightness(${(1-.12*D.nightT.at(t)).toFixed(3)})`; }); return u; };

const tC=W("r-7","Cornwallis"), tHe=P("r-7","he called"), tAm=P("r-7","The American"), tGa=P("r-7","Horatio"), tTh=P("r-7","this was"), tEa=P("r-7","Each side"), tLi=W("r-7","list"), tBu=P("r-7","But long"), tLb=P("r-7","long before"), tPr=P("r-7","the prisoners"), tBe=W("r-7","begun"), tVa=W("r-7","vanish"), tAr=P("r-7","the army"), tGo=P("r-7","going home"), wEnd=W("r-7","home")+.55;
D.night(-9,true,1); D.night(0,false,1.8); D.date(0,"15 OCTOBER 1780");
D.pin(BIG,"red",{k:1.3});
const big=D.tag(BIG,"BIGGERSTAFF’S",{dx:36,dy:-118,size:38,rot:-1,until:tAm-.4}); big.op.v0=0; big.op.to(1.1,.6,1);   // no cue: it fades in while the camera settles, after the join

/* the two letters (whatever leaves is gone before the next text starts to come in: 0.42 s before the word) */
/* the second half of r2's pull-back (.46 on the kmwide sheet = 1.8411 here) */
D.glide(BIG,0,1.8733,.5,{from:{s:1.8411,dx:-365,dy:-75},dx:(1049-1560),dy:(726-960),tilt:18,rot:-1,ease:D.half(.449)[1]}); D.drift(1.8733,3.9267,{push:.03});
D.banner("winnsboro",{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:W("r-7","heard"),until:tAm-.4,k:1.3,dx:0,dy:-58});
D.date(tHe,"10 NOVEMBER 1780");
D.quote(tHe,tAm-.42,{text:"“… the hanging poor old Colonel Mills … was <em class=\"mk\">an act of the most Savage barbarity.</em>”",by:"CORNWALLIS, 10 NOVEMBER 1780",left:950,top:250,width:735,size:61,id:"quote-cornwallis"});
/* the marker runs over the quoted words as they are spoken: two lines on the card, "an act of the most" then "Savage barbarity" */
(()=>{ const m=document.querySelector("em.mk"), W2=[W("r-7","an"),P("r-7","savage")], words=m.textContent.split(" "), cut=words.findIndex(w=>/^savage/i.test(w)); m.textContent="";
  [[words.slice(0,cut).join(" "),W2[0],1.1],[words.slice(cut).join(" "),W2[1],1.0]].forEach(([s,t,d],i)=>{ const e=document.createElement("span"); e.textContent=s; e.style.cssText="background:linear-gradient(rgba(255,205,40,.55),rgba(255,205,40,.55)) no-repeat 0 60%/0% 86%"; if(i) m.appendChild(document.createTextNode(" ")); m.appendChild(e);
    D.always(q=>{ const k=Math.max(0,Math.min(1,(q-t)/d)).toFixed(4); if(e.__k!==k){ e.__k=k; e.style.backgroundSize=`${(k*100).toFixed(2)}% 86%`; } }); D.land(i?"mark-savage-barbarity":"mark-an-act",t,"marker starts"); }); })();
D.cam(tAm-.2,2.6,{x:1600,y:760,s:.42,tilt:20,rot:-1},"sine.inOut"); D.drift(tAm+2.4,3.6,{push:.04});
D.slip(P("r-7","American general"),tGa-.42,"THE AMERICAN GENERAL",{right:110,top:150,size:58});
D.slip(tGa,tTh-.42,"HORATIO GATES",{sub:"The American general",right:110,top:150,size:58});
D.quote(tTh,tEa-.15,{text:"“… this is <em>crying rogue first.</em>”",by:"GENERAL HORATIO GATES TO CONGRESS",left:460,top:330,width:1000,size:96,id:"quote-gates"});
D.cam(tEa-.2,2.8,{x:1160,y:700,s:.8,tilt:13,rot:-.4},"sine.inOut");
D.line(tLi,tBu-.2,"EACH SIDE HAD ITS LIST",{top:830,size:60,spacing:10});

/* the prisoners begin to vanish, the army goes home */
D.date(tLb,"OCTOBER 1780"); D.cam(tBu-.1,3.0,{x:1095,y:735,s:1.45,tilt:9,rot:0},"sine.inOut"); D.drift(tBu+2.9,2.0,{push:-.02});
/* the prisoners stand below the farm, above the printed road; the column has only begun to move north-east, where no road is printed: p1 takes the march of the 15th up again */
/* boxes set down side by side land without the big swing of the kit's hit (1.9x and from above), which would lie over the neighbour for 3-8 frames: only a small press */
const flat=u=>{ const s=u.sc, p=u.pos, e=t=>u.dt!=null&&t<u.dt?1-Math.pow(Math.max(0,Math.min(1,(t-u.dt+.26)/.26)),3):0; u.sc={at:t=>s.at(t)*(1+.02*e(t))/(1+.9*e(t)),to:(...a)=>s.to(...a)}; u.pos=t=>{ const q=p(t), k=e(t); if(!k) return q; const c=D.camAt(t); return [q[0],q[1]+45*k/(c.s*Math.cos(c.tilt*Math.PI/180))]; }; return u; };
const RT=[[1100,714],[1100,690],[1106,658],[1124,625],[1146,602]], th=D.thread(RT,tPr+.2,1.8,{w:5});
const RP=D.path(RT), LEAD=D.track(0).to(tPr+.4,D.DUR-tPr-.4,.85*RP.L,"sine.inOut"), FORM=[[1100,748],[1058,748],[1142,748],[1100,783],[1058,783],[1142,783]].map(D.px), c01=v=>Math.max(0,Math.min(1,v));
["b","r","r","r","r","b"].forEach((c,i)=>{ const u=lift(D.unit(c,[1060,750],{t:tPr+.05*i,k:.95,id:i?null:"prisoners-below-the-farm"})); u.pos=t=>{ const q=LEAD.at(t)-i*150/D.camAt(t).s, k=c01(q/90), w=k*k*(3-2*k), p=RP.at(Math.max(0,q)), f=FORM[i]; return [f[0]+(p[0]-f[0])*w,f[1]+(p[1]-f[1])*w]; }; flat(u); });
const esc=lift(flat(D.unit("red",[1184,748],{t:tPr+.2,k:.95}))); D.move(esc,[[1225,732],[1272,716]],tBe,2.2); D.hide(esc,tVa+.5,.8); D.land("a-red-box-slips-away",tBe,"one red box leaves the others");
const g=[[1184,783],[1226,783]].map((p,i)=>lift(flat(D.unit("blue",p,{t:tPr+.1*i,k:.95}))));
D.rain(tAr-.3,D.DUR,{a:.7});
D.move(g[0],[[1165,822],[1060,828],[900,800],[760,735]],tGo-.3,3.2,"power2.out"); D.move(g[1],[[1205,824],[1090,830],[930,808],[812,765]],tGo-.3,3.2,"power2.out"); D.land("guards-go-home",tGo,"blue boxes peel away to the west");
D.cam(tAr-.2,D.DUR-tAr+.2,{x:1085,y:690,s:1.35,tilt:9,rot:0},"sine.inOut");
D.date(wEnd+.1,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER FIVE",kickerT:wEnd+.15,title:"THIRTY-TWO MILES<br>OF RAIN",size:120,darkFrom:wEnd-.4,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
