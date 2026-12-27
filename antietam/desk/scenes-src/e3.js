/* e3 = chapter 7, the end: e-6 on the home sheet (the wounded, three long lives); ends on the CHAPTER 8 card. */
const P=D.P, SCR=document.querySelector.bind(document), c01=v=>Math.max(0,Math.min(1,v));
/* names: a sheet name (and its dot) is on the map only when the scene brings it in */
const off=(...k)=>{ for(const q of k){ const p=D.place(q); p.nm.v0=0; p.op.v0=0; } };
/* a red ring that is already drawn when the scene opens (it was drawn in an earlier scene): no landing of its own */
const ringOn=(p,o)=>{ const f=D.ring(p,-1,o); const l=window.LAND.pop(); delete window.LAND_EL[l.id]; return f; };
/* the source line of a page at phone size (small only while the whole page is shown) */
const CAP=(d,t0)=>{ const c=d.el.querySelector(".cap"); c.style.lineHeight="1.1"; D.always(t=>{ const v=t0!=null&&t<t0?"30px":"46px"; if(c.__v!==v){ c.__v=v; c.style.fontSize=v; } }); return d; };
/* boxes set down side by side: a small press instead of the kit's big swing, so that neighbours never touch */
const flat=u=>{ const s=u.sc, p=u.pos, e=t=>u.dt!=null&&t<u.dt?1-Math.pow(c01((t-u.dt+.26)/.26),3):0; u.sc={at:t=>s.at(t)*(1+.02*e(t))/(1+.9*e(t)),to:(...a)=>s.to(...a)}; u.pos=t=>{ const q=p(t), k=e(t); if(!k) return q; const c=D.camAt(t); return [q[0],q[1]+45*k/(c.s*Math.cos(c.tilt*Math.PI/180))]; }; return u; };
const BX=(side,p,t,id,o)=>flat(D.unit(side,p,Object.assign({t,id},o||{})));
/* a small head-board: blue = Union dead, red = Confederate dead. Not a unit box. */
const GRAVE=(side,p,t,o)=>{ const u=D.unit(side,p,{hidden:true,k:(o||{}).k||1}); u.b.className=""; u.b.style.cssText=`position:absolute;left:-6px;top:-8px;width:12px;height:16px;box-sizing:border-box;border:1.6px solid var(--edge);border-radius:6px 6px 0 0;background:linear-gradient(168deg,rgba(255,255,255,.2),rgba(0,0,0,.14)),var(--${u.side==="b"?"blue":"red"});box-shadow:1px 2px 0 rgba(0,0,0,.5),4px 6px 5px rgba(20,10,0,.45);opacity:0`; if(t==null) u.op.v0=1; else u.op.to(t,.25,1); return u; };
/* the marker runs over the words of a quote card as they are spoken: [t, duration, id] in the order of the .mq spans */
const MARKQ=(list)=>[...document.querySelectorAll(".mq:not(.used)")].forEach((e,i)=>{ const [t,d,id]=list[i]; e.classList.add("used"); e.style.background="linear-gradient(rgba(255,205,40,.55),rgba(255,205,40,.55)) no-repeat 0 60%/0% 86%"; D.always(q=>{ const k=(100*c01((q-t)/d)).toFixed(2); if(e.__k!==k){ e.__k=k; e.style.backgroundSize=k+"% 86%"; } }); D.land(id,t,"marker starts"); });
/* the home sheet's name "Antietam" stands clear of the red ring */
const nameClear=(px)=>{ D.place("sharpsburg").lb.style.transform=`translate(${-px}px,0)`; };
const S="sharpsburg", F="frederick", X="e-6";
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
D.init({start:{x:1500,y:880,s:.6,tilt:16,rot:-.8}});
off("harpers_ferry",F,"hagerstown","washington","baltimore","harrisburg"); nameClear(150); ringOn(S,{w:120,h:84});
const tO=P(X,"In October"), tFr=P(X,"Frederick's"), t4=P(X,"four hundred"), t2=P(X,"two hundred"), tLa=P(X,"The last"), tSm=P(X,"Smoketown"), tCl=P(X,"close"), tSp=P(X,"spring"), tSo=P(X,"Some of"), tCp=P(X,"The captain"), tOl=P(X,"Oliver"), tSu=P(X,"Supreme"), tJo=P(X,"John"), tH=P(X,"hit five"), tSe=P(X,"senator"), tGo=P(X,"governor"), tCB=P(X,"Clara"), tRC=P(X,"American Red"), tTh=P(X,"They were"), tDe=P(X,"The dead"), wEnd=P(X,"fields")+.75;
D.date(0,"1862"); D.date(P(X,"October"),"OCTOBER 1862");
D.place(S).nm.to(tO-.3,.25,0);
D.to(F,tO-.4,2.2,1.05,{dx:-300,dy:120,tilt:12,rot:-.2}); D.drift(tO+1.9,5.6,{push:.05});
D.place(F,{t:tFr}); D.place(F,{hide:tLa-.3}); D.pin([1402,876],"blue",{t:tFr,k:1.6,until:tLa-.3,id:"pin-frederick"});
ARMY("blue",[[1407,882],[1390,915],[1372,945],[1352,962],[1330,1000]],3,t4-.5,tLa-t4+.4,tLa+.2,{id:"back-to-duty",what:"men go back to the army"}); D.slip(t4,tLa-.35,"ABOUT 400 BACK TO DUTY",{right:110,top:160,size:64}); D.slip(t2,tLa-.35,"253 BURIED",{right:110,top:300,size:64,ox:true});
/* Smoketown is a place of the valley sheet: here it is named on a slip, and a pin stands at its place (GEO ant/smoketown, 5 km north of Sharpsburg) */
D.cam(tLa-.3,2.2,{x:1400,y:850,s:1.45,tilt:9,rot:0}); D.drift(tLa+2,4.8,{push:.04});
D.slip(P(X,"field hospital"),tSo-.35,"THE LAST FIELD HOSPITAL",{right:110,top:170,size:52}); D.slip(tSm,tSo-.35,"SMOKETOWN",{right:110,top:285,size:64,ox:true}); D.pin([1303,830],"blue",{t:tSm,k:1.6,until:tSo-.35,id:"pin-smoketown"});
D.date(tSp,"SPRING 1863");
/* two of the wounded with long lives; Clara Barton, who nursed them, stands alone */
D.cam(tSo-.4,2.6,{x:1450,y:850,s:.41,tilt:21,rot:-1.2}); D.drift(tSo+2.4,tCB-tSo-3.2,{push:.03}); D.date(tSo,null);
D.line(P(X,"long lives"),tCp-.3,"LONG LIVES AHEAD",{top:800,size:62});
const row=[[1100,900],[1500,900],[1900,900]], E=tDe-.5, Q=tCB-.4, by=(p,s,t,o)=>D.tag(p,s,Object.assign({t,dx:-150,dy:40,size:40,rot:0,until:Q},o||{}));
const mid=(f)=>{ const b=f.c.style.transform; D.always(()=>{ if(!f.__m){ const w=f.c.offsetWidth; if(w){ f.__m=1; f.c.style.transform=b.replace(/translate\([^,]*,/,`translate(${-w/2}px,`); } } }); return f; };
D.slip(tCp,tOl-.35,"THE CAPTAIN",{sub:"Shot through the neck",left:110,top:170,size:56});
const HO=(t,until,id)=>D.banner(row[0],{side:"blue",name:"O. W. Holmes Jr.",portrait:"holmes_jr_head.png",pennant:null,t,until,k:1.75,id}), GO=(t,until,id)=>D.banner(row[2],{side:"red",name:"John B. Gordon",portrait:"gordon_head.png",pennant:null,t,until,k:1.75,id});
HO(tOl,Q,"banner-holmes"); mid(by(row[0],"SUPREME COURT, TO 1932",tSu,{size:36}));
GO(tJo,Q,"banner-gordon"); mid(by(row[2],"HIT FIVE TIMES",tH,{size:36,until:tSe-.35})); mid(by(row[2],"SENATOR",tSe,{size:36})); mid(by(row[2],"GOVERNOR",tGo,{size:36,dy:118}));
D.cam(tCB-.6,1.8,{x:1500,y:850,s:.56,tilt:17,rot:-.8}); D.drift(tCB+1.3,2.6,{push:.03});
D.banner(row[1],{side:"blue",name:"Clara Barton",portrait:"barton_head.png",pennant:null,t:tCB,until:tTh-.35,k:1.75});
mid(by(row[1],"AMERICAN RED CROSS",tRC,{size:36,until:tTh-.35}));
D.cam(tTh-.5,1.4,{x:1500,y:860,s:.5,tilt:18,rot:-1}); HO(tTh,E,"holmes-again"); GO(tTh,E,"gordon-again");
D.line(P(X,"the lucky"),E,"THE LUCKY ONES",{top:900,size:60});
/* the dead in the fields */
D.to(S,tDe-.6,2.3,1.45,{dx:0,dy:0,tilt:9,rot:0}); D.drift(tDe+1.8,4,{push:.05}); D.place(S).nm.to(tDe+1.2,.4,1).to(wEnd-.3,.25,0);
[[1262,834],[1274,820],[1288,830],[1304,818],[1320,832],[1334,820],[1348,836],[1290,886],[1306,896],[1324,884],[1340,870]].forEach((p,i)=>GRAVE(i%2?"red":"blue",p,tDe+.1*i)); D.land("the-dead-in-the-fields",tDe,"small head-boards come up round the ring");
D.slip(P(X,"still lying"),wEnd+.4,"STILL IN THE FARMERS’ FIELDS",{right:110,bottom:130,size:54});
D.chapter(wEnd+.5,{kicker:"CHAPTER 8",kickerT:wEnd+.15,title:"THE ONES LEFT<br>IN THE FIELDS",size:124,darkFrom:wEnd-.3,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
