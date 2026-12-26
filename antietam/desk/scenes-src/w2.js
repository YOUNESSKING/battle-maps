/* w2 = w-4..w-6 on the home sheet: the hospitals to the east, the father's search, the channel line. The blue thread to Baltimore and Washington is the RAILROAD's direction only: no railroad is printed on this sheet.
   The captain's pale thread by Hagerstown to Harrisburg is in FACT_NOTES; the father's way in by Philadelphia and Baltimore is NOT: check it in the Atlantic text before the render. Pages in the corner: our real scans. */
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
/* a wagon has its own small sign: a rounded cover on two wheels (the plain chip stays for farms, the wounded and the graves) */
const wagon=(p,t,o)=>{ const u=mark(p,t,Object.assign({k:.5},o||{})), b=u.b; b.style.borderRadius="16px 16px 2px 2px"; for(const x of [3,29]){ const w=document.createElement("div"); w.style.cssText=`position:absolute;left:${x}px;bottom:-11px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#2a1c0d;border:3px solid ${(o&&o.edge)||"#f3e9d2"}`; b.appendChild(w); } return u; };
const fromDark=()=>{ D.darkT.v0=.86; D.darkT.to(0,.8,0,"sine.inOut"); };
const KEY=(t0,t1)=>D.key(t0,t1,[["blue","UNION"],["red","CONFEDERATE"]]);
const chapter=(t,kicker,title)=>D.chapter(t+.55,{kicker,kickerT:t,title,darkFrom:t-.7});       // after the last spoken word: the title is not narrated
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:1370,y:850,s:1.1,tilt:10,rot:0}, breathe:false, pages:[["doc_holmes_hunt_p738.jpg",-2700,420,-4],["doc_letterman_p42.jpg",-1480,240,3],["doc_barton_p201.jpg",-1960,1980,-2]]}); bare(...HOME7);
const a="w-4", b="w-5", c="w-6", SB=[1300,854], FR=[1407,882], BA=[1698,914], WA=[1570,1100], HA=[1640,457], KV=[1313,840];
D.date(0,"SEPTEMBER 1862");
/* ---- w-4 ---- */
const tEa=P(a,"went east"), tSM=P(a,"South Mountain"), tFr=P(a,"Frederick"), tRr=P(a,"railroad"), tBa=P(a,"Baltimore"), tWa=P(a,"Washington"), tF2=P(a,"Frederick",2), t8=P(a,"eight"), t4m=P(a,"four months"), t8k=P(a,"more than"), t5=P(b,"And the");
D.ring(SB,P(a,"wounded"),{w:150,h:120,until:tRr});
const amb=[0,1,2].map(i=>{ const t0=tEa+.7*i, m=wagon(SB,t0,{k:.42,until:t0+2.5}); D.move(m,[[1345,850],[1380,866],FR],t0,2.6,"none"); return m; });
ARMY("red",[[1272,868],[1240,858],[1211,862],[1190,895],[1178,916],[1150,955],[1135,980]],4,.2,tBa+.6,tWa+1.2,{gap:112,id:"lee-goes-to-winchester",what:"the red column goes on into Virginia"}); const th1=D.thread([SB,[1345,850],[1380,866],FR],tEa,tFr-tEa,{colour:"blue",until:t5-.42});
D.tag([1348,846],"SOUTH MOUNTAIN",{t:tSM,dx:-40,dy:-190,size:46,rot:-.8,until:tRr-.42});
name("frederick",tFr,tRr+.2); D.cam(tRr-.9,2.4,{x:1580,y:960,s:.86,tilt:13,rot:-.4},"sine.inOut");
const th2=D.thread([FR,[1480,905],[1590,935],BA],tRr,tBa-tRr,{colour:"blue",until:t5-.42}), th3=D.thread([BA,[1650,975],WA],tBa,tWa-tBa,{colour:"blue",until:t5-.42});

name("baltimore",tBa,tF2-.1); name("washington",tWa,tF2-.1);
D.to(FR,tF2-.5,2.4,1.35,{dx:-560,dy:60}); D.drift(tF2+1.9,7.4,{push:.05}); GOON(t4m-.3,2.6,-14,-10,1.12); D.place("frederick",{t:tF2,hide:t5-.1,id:"place-frederick-2"});
D.slip(t8,t5-.42,"ABOUT 8,000 PEOPLE",S(0,{size:56})); 
D.num(t8k,t5-.42,{n:"8,000+",caption:"PATIENTS",size:160,right:110,top:420,colour:"ox",id:"8000-patients"});
/* ---- w-5 ---- */
const tCa=P(b,"young captain"), tSh=P(b,"shot"), tBo=P(b,"Boston"), tDo=P(b,"Doctor"), tTe=P(b,"telegram"), tDe=P(b,"dead of"), tWo=P(b,"Wounded"), tNe=P(b,"neck",2), tSe=P(b,"He set"), tKe=P(b,"Keedysville"), tMi=P(b,"missed"), tDa=P(b,"by a day"), tMc=P(b,"milk"), tDl=P(b,"Days later"), tHb=P(b,"Harrisburg"), tTr=P(b,"arriving"), tH1=P(b,"How are"), tH2=P(b,"How are",2), t6=P(c,"That is");
D.cam(t5-.2,2.4,{x:1350,y:845,s:1.7,tilt:8,rot:0},"sine.inOut"); const cap=D.unit("blue",KV,{t:tCa,k:.7,id:"the-young-captain"}); cap.sc.to(tSh,.25,1.25,"sine.inOut").to(tSh+.25,.4,1,"sine.inOut"); D.hide(cap,tDo-.6);
D.slip(tSh,tBo-.42,"SHOT THROUGH THE NECK",S(0,{ox:true}));
D.cam(P(b,"His father")-.1,2.6,{x:2080,y:560,s:.62,tilt:16,rot:-.6},"sine.inOut"); D.drift(P(b,"His father")+2.5,8,{push:.05});

bn([2190,640],"blue","Dr. Holmes","holmes_sr_head.png",tDo,tTe-.2,{k:1.3});
D.date(P(b,"night"),"17 SEPTEMBER 1862"); D.time(tDe,"THE DEAD OF NIGHT"); D.nightT.to(tTe-.2,1.4,.5,"sine.inOut"); D.nightT.to(tSe-.3,1.2,0,"sine.inOut"); D.time(tSe-.2,null);
const AT="My Hunt after “The Captain” · The Atlantic Monthly, December 1862";
CAP(D.doc(tTe,tSe-.42,{img:"doc_holmes_hunt_p738.jpg",lines:6,xh:17.5,pitch:48,pageW:2200,pageH:3360,textR:1190,w:1470,crop:[438,1262],cap:AT,marks:[{rect:[716,1361,446,46],t:tWo,dur:1.5,id:"mark-wounded"},{rect:[462,1409,412,46],t:tNe,dur:1.7,id:"mark-not-mortal"}],scrollTo:[]}));
D.date(tSe,"SEPTEMBER 1862");
D.cam(tSe-.2,3.6,{x:1500,y:800,s:.78,tilt:14,rot:-.5},"sine.inOut");
D.thread([[2690,190],[2470,400],[2236,626],[1960,780],BA,[1560,925],FR,[1360,862],KV],tSe,tKe-tSe,{colour:"blue",until:tDl+.4});
D.land("father-sets-out",tSe,"the father's thread starts from the north-east");
D.tag(KV,"KEEDYSVILLE",{t:tKe,dx:34,dy:-92,size:50,rot:-.8,until:tDl-.42}); D.cam(tMi-.3,2.4,{x:1430,y:800,s:1.0,tilt:11,rot:-.2},"sine.inOut");
D.slip(tDa,tDl-.42,"A DAY TOO LATE",S(0,{size:58,ox:true})); 
D.cam(tDl-.3,3.0,{x:1590,y:600,s:.8,tilt:14,rot:-.4},"sine.inOut"); D.drift(tDl+2.7,8,{push:.05});
D.thread([KV,[1306,800],[1317,770],[1330,625],[1499,501],HA],tDl,tHb-tDl+.3,{colour:"#e2c57a",until:t6+.4}); D.land("the-captains-road",tDl,"the pale thread runs to the north");
name("harrisburg",tHb,t6+.4); D.pin(HA,"brass",{t:P(b,"he walked"),k:1.2,until:t6+.4,id:"pin-harrisburg"}); 
CAP(D.doc(P(b,"there he"),t6+.4,{img:"doc_holmes_hunt_p760.jpg",lines:5,xh:17.5,pitch:48,pageW:2200,pageH:3360,textR:1190,w:1470,crop:[438,457],scrollTo:[],cap:AT,marks:[{rect:[490,551,412,46],t:tH1,dur:1.0,id:"mark-boy"},{rect:[490,599,412,46],t:tH2,dur:1.0,id:"mark-dad"}]}));
/* ---- w-6 the desk itself, then the numbers ---- */
const tTg=P(c,"telegram"), tRe=P(c,"report"), tPg=P(c,"page"), tIf=P(c,"If that"), tSu=P(c,"subscribe"), tWh=P(c,"What waited"), tSg=P(c,"surgery"), tAc=P(c,"Across"), t34=P(c,"three of"), tSv=P(c,"survived"), t17=P(c,"one in"), tDi=P(c,"died"), tAn=P(c,"And while");
D.date(t6+.4,null);
/* the reunion keeps the screen for a breath after "Dad?" before the desk opens */
D.cam(t6+.35,1.75,{x:-800,y:800,s:.5,tilt:14,rot:1},"sine.inOut"); D.drift(t6+2.1,6.4,{push:.10});
/* each page is lifted a little on its word */
[...document.querySelectorAll(".kpage")].forEach((e,i)=>{ const t0=[tTg,tRe,tPg][i], r=[-4,3,-2][i], g=D.track(0).to(t0-.1,.25,1,"sine.out").to(t0+1.1,.6,.35,"sine.inOut"); D.always(t=>{ const v=g.at(t); e.style.filter=`sepia(.25) brightness(${(.78+.30*v).toFixed(3)})`; e.style.transform=`rotate(${r}deg) scale(${(1+.035*v).toFixed(4)})`; }); });
D.land("page-telegram",tTg,"the telegram's page lights"); D.land("page-report",tRe,"the report's page lights"); D.land("page-itself",tPg,"the third page lights");
D.slip(tSu,tWh-.42,"SUBSCRIBE",{right:130,bottom:130,size:64});
D.cam(tWh-.5,2.6,{x:1420,y:850,s:.8,tilt:14,rot:-.5},"sine.inOut"); D.drift(tWh+2.1,Math.max(1,tAn-tWh-2.4),{push:.10});
D.date(tWh+0,"SEPTEMBER 1862");

D.slip(P(c,"whole war"),tAn-.42,"THE WHOLE WAR",S(0,{size:50}));
D.num(t34,P(c,"And of")-.42,{n:"3 OF 4",caption:"WHO LOST A LIMB",size:160,right:110,top:270,id:"3-of-4"}); D.slip(tSv,P(c,"And of")-.42,"SURVIVED",{right:110,top:575,size:60});
D.slip(P(c,"Park Service"),tAn-.42,"PARK SERVICE",S(1,{size:44,top:255})); D.num(t17,tAn-.42,{n:"1 IN 7",caption:"OF THE WOUNDED",size:160,right:110,top:365,colour:"ox",id:"1-in-7"}); D.slip(tDi,tAn-.42,"DIED OF HIS WOUNDS",{right:110,top:670,size:52,ox:true});

D.date(D.DUR-3.7,null);      // the old date is gone before the card: the next scene opens on its own
D.cam(tAn-.2,3.0,{x:1440,y:830,s:.37,tilt:23,rot:-1.5},"sine.inOut"); chapter(D.DUR-2.8,"CHAPTER 4","THE BURIAL DETAILS");
/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
