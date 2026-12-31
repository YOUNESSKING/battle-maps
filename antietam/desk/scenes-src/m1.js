/* m1 = THE MAP: m-1..m-5 on the valley sheet. The hero is the real Elliott sheet of 1864 (New York Public Library), under the glass; every ring and marker is on its own print. */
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
/* a real sheet or plate under the reader's glass. keys = [{t,d,w:[left,top,width,height] of the window, c:[x,y] of the scan at its centre, s: frame px per scan px}] in time order.
   fold = Track 0..1: 0 = lying folded, face down, in the corner; 1 = open. in/out: fades (or t of the slide in). */
const EASE=gsap.parseEase("sine.inOut"), PAD=12;
const ZOOM=(img,iw,ih,keys,o)=>{ const e=document.createElement("div"); e.className="slip"; e.style.cssText=`left:0;top:0;padding:${PAD}px;transform-origin:50% 50%`; e.innerHTML=`<div class="zw" style="position:relative;overflow:hidden;background:#d9cdb0"><img src="assets/${img}" alt="" style="position:absolute;left:0;top:0;width:${iw}px;height:${ih}px;transform-origin:0 0"></div>`+(o.fold?`<div class="bk" style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(90,64,28,0) 49.4%,rgba(90,64,28,.42) 50%,rgba(255,250,232,.5) 50.6%,rgba(255,250,232,0) 53%),linear-gradient(0deg,rgba(90,64,28,0) 49.4%,rgba(90,64,28,.42) 50%,rgba(255,250,232,.5) 50.6%,rgba(255,250,232,0) 53%),linear-gradient(135deg,#ece0c2,#dccba3)"><img src="assets/${img}" alt="" style="position:absolute;left:${PAD}px;top:${PAD}px;width:calc(100% - ${2*PAD}px);height:calc(100% - ${2*PAD}px);transform:scaleX(-1);opacity:.45;mix-blend-mode:multiply;filter:grayscale(1) contrast(1.8) brightness(1.15)"></div>`:"")      /* the back of the folded sheet: its own print shows through, faint and mirrored */; document.querySelector("#scr").appendChild(e);
  const win=e.querySelector(".zw"), im=win.querySelector("img"), bk=e.querySelector(".bk"), marks=[];
  const at=(t)=>{ let q={w:keys[0].w,c:keys[0].c,s:keys[0].s}; for(let i=1;i<keys.length;i++){ const k=keys[i]; if(t<k.t) break; const u=EASE(c01((t-k.t)/k.d)), s=q.s*Math.pow(k.s/q.s,u), v=Math.abs(k.s/q.s-1)<.01?u:(1/q.s-1/s)/(1/q.s-1/k.s); q={s,c:q.c.map((a,j)=>a+(k.c[j]-a)*v),w:q.w.map((a,j)=>a+(k.w[j]-a)*u)}; } return q; };
  keys.slice(1).forEach(k=>window.SHOTS.push(+k.t.toFixed(3)));
  const S=(el,k,v)=>{ const c=el.__z||(el.__z={}); if(c[k]!==v){ c[k]=v; el.style[k]=v; } };
  D.always(t=>{ const a=(o.t0==null?1:c01((t-o.t0+4/30)*7.5))*(o.t1==null?1:1-c01((t-o.t1)*4)); S(e,"opacity",a.toFixed(3)); S(e,"visibility",a>0?"visible":"hidden"); if(a<=0) return; const q=at(t), f=o.fold?o.fold.at(t):1, s=q.s*(1+.006*Math.sin(t*.5));
    S(win,"width",q.w[2].toFixed(1)+"px"); S(win,"height",q.w[3].toFixed(1)+"px"); S(im,"transform",`translate(${(q.w[2]/2-q.c[0]*s).toFixed(2)}px,${(q.w[3]/2-q.c[1]*s).toFixed(2)}px) scale(${s.toFixed(5)})`);
    const cx=q.w[0]+q.w[2]/2+PAD, cy=q.w[1]+q.w[3]/2+PAD, W=q.w[2]+2*PAD, H=q.w[3]+2*PAD, k0=.36, X=(o.corner?o.corner[0]+(cx-o.corner[0])*f:cx), Y=(o.corner?o.corner[1]+(cy-o.corner[1])*f:cy)+(o.slide?o.slide.at(t):0), k=k0+(1-k0)*f, flip=o.fold?Math.abs(Math.cos(Math.PI*f)):1; if(bk) S(bk,"visibility",f<.5?"inherit":"hidden");
    S(e,"transform",`translate(${(X-W/2).toFixed(2)}px,${(Y-H/2).toFixed(2)}px) rotate(${((1-f)*-8-.3).toFixed(3)}deg) scale(${(k*Math.max(.02,flip)).toFixed(4)},${k.toFixed(4)})`);
    for(const m of marks) m(t,q,s); });
  const place=(el,r,q,s)=>{ S(el,"left",(q.w[2]/2+(r[0]-q.c[0])*s).toFixed(2)+"px"); S(el,"top",(q.w[3]/2+(r[1]-q.c[1])*s).toFixed(2)+"px"); S(el,"width",(r[2]*s).toFixed(2)+"px"); S(el,"height",(r[3]*s).toFixed(2)+"px"); };
  return {el:e,at,
    mark(r,t,d,id,t1){ const m=document.createElement("div"); m.style.cssText="position:absolute;background:rgba(255,205,40,.5);mix-blend-mode:multiply;transform-origin:0 50%;border-radius:6px"; win.appendChild(m); D.land(id,t,"marker starts on the sheet"); marks.push((q,v,s)=>{ place(m,r,v,s); S(m,"transform",`scaleX(${c01((q-t)/d).toFixed(4)})`); S(m,"opacity",(t1==null?1:1-c01((q-t1)*4)).toFixed(3)); }); },
    ring(r,t,id,t1){ const m=document.createElement("div"); m.style.cssText="position:absolute"; m.innerHTML='<svg viewBox="0 0 100 100" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"><path d="M8,52 C6,18 40,4 62,6 C92,9 98,36 94,58 C90,88 54,97 30,93 C8,89 4,66 12,44" fill="none" stroke="#a3161a" stroke-width="7" stroke-linecap="round" pathLength="100" vector-effect="non-scaling-stroke" style="stroke-dasharray:100 120;stroke-dashoffset:110"/></svg>'; win.appendChild(m); const p=m.querySelector("path"); p.removeAttribute("vector-effect"); p.setAttribute("stroke-width","4"); D.land(id,t,"the red ring starts on the sheet (done +0.5 s)"); marks.push((q,v,s)=>{ place(m,r,v,s); S(p,"strokeDashoffset",(q<t?110:102*(1-gsap.parseEase("power2.out")(c01((q-t)/.5)))).toFixed(2)); S(m,"opacity",(t1==null?1:1-c01((q-t1)*4)).toFixed(3)); }); } }; };
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({start:{x:1330,y:800,s:.66,tilt:17,rot:-.8}});
off("sharpsburg","keedysville","boonsboro","shepherdstown","smoketown","botelers_ford","pry_house","roulette_farm","mumma_farm","poffenberger_farm","miller_farm","piper_farm","dunker_church","burnside_bridge");
const p=(k,s,n)=>P("m-"+k,s,n);
const t1a=p(1,"eighteen"), tSv=p(1,"surveyor"), tSi=p(1,"Simon"), tPu=p(1,"published"), tMp=p(1,"map"), tHe=p(1,"He had"), tNt=p(1,"been there"), tGr=p(1,"graves"), tAl=p(1,"almost"), tFo=p(1,"forgotten"), tOne=p(1,"One copy"), tNY=p(1,"New York");
const m2=p(2,"In"), tTi=p(2,"Timothy"), tAn=p(2,"Andrew"), tSe=p(2,"searched"), tOp=p(2,"opened"), tFi=p(2,"a file"), tUt=p(2,"utterly"), tSh=p(2,"showed"), tTr=p(2,"trench"), t50=p(2,"fifty"), tOg=p(2,"One grave"), tGa=p(2,"Gardner"), tJM=p(2,"John"), tLi=p(2,"Another"), tMi=p(2,"a Minnesota"), tOs=p(2,"Oscar");
const m3=p(3,"A park"), tBy=p(3,"by hand"), tTd=p(3,"two days"), n58=p(3,"Five thousand"), n26=p(3,"Two thousand"), nU=p(3,"Union"), n32=p(3,"Three thousand"), nC=p(3,"Confederate"), tMt=p(3,"more than"), tUc=p(3,"usual count");
const m4=p(4,"The usual"), n36=p(4,"three thousand"), tMm=p(4,"map"), tNe=p(4,"nearly"), tNo=p(4,"No one"), tMs=p(4,"Some of"), tDs=p(4,"surely"), tWo=p(4,"Some of",2), tFc=p(4,"the first"), tNv=p(4,"never"), m5=p(5,"So what");
/* ---- the sheet under the glass: scan 6154 x 8000. whole = the full sheet; the others are close views ---- */
const WH={w:[583,38,754,980],c:[3077,4000],s:.1225}, FULL=[48,40,1800,976], LEFT=[48,40,1130,976];
const K=[Object.assign({},WH),
 {t:tMp+.35,d:1.7,w:FULL,c:[5010,6620],s:1.12},                      // its title: MAP OF THE BATTLEFIELD OF ANTIETAM ... BY S. G. ELLIOTT C. E.
 {t:tHe,d:1.5,w:FULL,c:[3640,7215],s:2.7},                           // its key: Union graves, Rebel graves
 {t:tAl-.2,d:1.9,w:FULL,c:[3060,1230],s:.95},                        // the rows
 Object.assign({t:p(1,"It was")-.1,d:1.5},WH),
 {t:tSh-.2,d:2.2,w:FULL,c:[3000,1280],s:1.05}, {t:tTr+.6,d:2.0,w:FULL,c:[2850,1800],s:1.12},
 {t:t50-.2,d:1.8,w:FULL,c:[2480,1560],s:1.75},                       // names beside single graves
 {t:tOg,d:2.6,w:FULL,c:[3420,2400],s:2.2}, {t:tGa+.6,d:1.2,w:FULL,c:[3420,2380],s:3.0},
 {t:tLi,d:3.0,w:FULL,c:[2290,1600],s:2.7},
 {t:m3-.4,d:2.4,w:LEFT,c:[3000,1350],s:.8}, {t:m3+2.6,d:3.4,w:LEFT,c:[3300,2500],s:.8},
 {t:n58-.3,d:1.7,w:LEFT,c:[3000,1950],s:.5},
 {t:n26-.3,d:1.6,w:LEFT,c:[3578,2440],s:2.0}, {t:n32-.3,d:1.7,w:LEFT,c:[3930,3010],s:2.0},
 {t:tMt,d:2.2,w:LEFT,c:[3070,1450],s:1.0},
 {t:m4-.3,d:2.0,w:LEFT,c:[3000,1950],s:.5}, {t:tNo-.2,d:3.2,w:LEFT,c:[3000,1300],s:.75}, {t:tMs-.2,d:6.5,w:LEFT,c:[2700,2100],s:.8}, {t:tFc-.8,d:4.6,w:LEFT,c:[3850,3000],s:.85}];
const FOLD=D.track(0).to(tPu,tMp-tPu,1,"power2.inOut").to(tFo-.1,.9,0,"power2.inOut").to(tOp,tFi-tOp,1,"power2.inOut");
const E=ZOOM("nypl_elliott_map_antietam_1864.jpg",6154,8000,K,{t0:null,t1:m5-.5,fold:FOLD,corner:[1480,700]});
D.land("the-map-opens",tMp,"the folded sheet lies open"); D.land("the-map-opens-again",tFi,"the file opens: the whole sheet"); D.land("folded-away",tFo,"the sheet folds back");
const NY="New York Public Library";
/* ---- m-1 ---- */
D.date(t1a,"1864");
D.slip(tSv,tPu-.3,"A SURVEYOR AND<br>RAILROAD PROMOTER",{left:110,top:300,size:54}); D.slip(tSi,tMp+.3,"SIMON G. ELLIOTT",{left:110,top:480,size:62,ox:true});
E.mark([4430,6305,1160,215],p(1,"Antietam"),1.0,"mark-the-title",tHe+.3); E.mark([4840,6855,400,48],p(1,"battlefield"),.6,"mark-elliott",tHe+.3);

E.mark([3440,7138,380,46],tGr,.6,"mark-union-graves",tAl); E.mark([3440,7178,380,46],p(1,"dug"),.6,"mark-rebel-graves",tAl);
D.slip(tAl,p(1,"It was")-.3,"ALMOST CERTAINLY",{left:120,top:770,size:54}); D.slip(p(1,"other"),p(1,"It was")-.3,"BUILT ON OTHER MEN’S RECORDS",{left:120,top:880,size:54});

D.slip(tNY,m2-.3,"NEW YORK PUBLIC LIBRARY",{left:110,top:490,size:62,ox:true});
D.cam(tFo-.4,3.6,{x:1290,y:830,s:.78,tilt:15,rot:-.6}); D.drift(tFo+3.2,8,{push:.06}); GOON(m3-.6,3.2,60,-40,.9); GOON(n58+1,4.0,-50,30,1.06); GOON(m4-.4,3.0,-60,60,.92); GOON(tMs-.2,3.6,70,-50,1.1); GOON(tLi,3.4,30,20,1.05);
/* ---- m-2 ---- */
D.date(p(2,"spring"),"SPRING 2020");
D.slip(p(2,"two Gettysburg"),tSe-.4,"TWO GETTYSBURG RESEARCHERS",{left:110,top:300,size:50}); D.slip(tTi,tSe-.4,"TIMOTHY SMITH",{left:110,top:430,size:62}); D.slip(tAn,tSe-.4,"ANDREW DALTON",{left:110,top:560,size:62});

D.slip(tUt,tSh-.3,"“… UTTERLY<br>TAKEN ABACK”",{sub:"Timothy Smith",left:80,top:400,size:52});

D.slip(t50,tOg-.3,"FIFTY SINGLE GRAVES",{right:130,bottom:220,size:56}); 
D.picture(tGa,tLi-.2,{img:"loc_2018671468_antietam-maryland-a-lone-grave.jpg",cap:"A LONE GRAVE",credit:"A. Gardner, 1862 · Library of Congress",w:560,h:430,right:110,top:80,rot:1.2,focus:"50% 60%",kenburns:{from:[1.1,0,0],to:[1.5,0,-11]}});
E.ring([3180,2305,180,80],tJM,"ring-john-marshall",tLi+.6); D.slip(tJM,tLi-.2,"JOHN MARSHALL",{sub:"28th Pennsylvania",left:130,bottom:110,size:62});
E.ring([2060,1535,200,90],tOs,"ring-oscar-cornman",m3-.2); D.slip(tOs,m3-.4,"OSCAR CORNMAN",{sub:"The map prints “1st Md.”",right:130,bottom:120,size:62});
/* ---- m-3 the count ---- */
D.date(m3-.35,null);
const R={right:70}; D.slip(tBy,n58-.5,"BY HAND",Object.assign({top:445,size:56,ox:true},R)); 
D.num(n58,m4-.35,{n:"5,844",caption:"GRAVES",right:70,top:60,size:170,rot:.8,id:"5844-graves"});
D.num(n26,m4-.35,{n:"2,634",caption:"UNION",right:70,top:345,size:140,rot:-.6,colour:"var(--blue)",id:"2634-union"});
D.num(n32,m4-.35,{n:"3,210",caption:"CONFEDERATE",right:70,top:600,size:140,rot:.6,colour:"ox",id:"3210-confederate"});
E.mark([3500,2375,160,120],nU,.6,"mark-union-rows",tMt); E.mark([3838,2945,155,122],nC,.6,"mark-confederate-rows",tMt);
D.slip(tUc,m4-.35,"USUAL COUNT: 1,546",Object.assign({top:870,size:50},R));
/* ---- m-4 the two numbers ---- */
D.night(m4-.4,true,3);
D.num(n36,tMs-.4,{n:"3,654",caption:"THE USUAL COUNT",right:70,top:50,size:160,rot:.7,id:"3654-killed"});
D.slip(p(4,"killed"),tMs-.4,"KILLED AT ANTIETAM",Object.assign({top:305,size:50},R));
D.num(tMm,tMs-.4,{n:"5,844",caption:"GRAVES ON THE MAP",right:70,top:425,size:160,rot:-.7,colour:"ox",id:"5844-again"});
D.slip(tNe,tMs-.4,"NEARLY 2,200 MORE",Object.assign({top:705,size:54},R)); D.slip(tNo,tMs-.4,"NO ONE CAN SAY<br>FOR CERTAIN WHY",Object.assign({top:825,size:54,ox:true},R));
D.slip(tMs,m5-.5,"SOME OF THE MISSING",{sub:"were surely dead",right:70,top:130,size:50}); D.slip(tWo,m5-.5,"SOME OF THE WOUNDED",{sub:"died within days",right:70,top:350,size:50}); D.slip(tFc,m5-.5,"THE FIRST COUNTS",{sub:"the Confederate one above all",right:70,top:570,size:50}); D.slip(tNv,m5-.5,"NEVER COMPLETE",{right:70,top:790,size:62,ox:true});
/* ---- m-5 the candles ---- */
const tLv=p(5,"Most of"), tHm=p(5,"home"), tBk=p(5,"back to"), tTh=p(5,"Thousands"), tCe=p(5,"cemeteries"), tWn=p(5,"without"), tDe=p(5,"December"), tVo=p(5,"volunteers"), tSt=p(5,"set out"), t23=p(5,"twenty-three",2), tCn=p(5,"candles"), tOf=p(5,"One for"), tFl=p(5,"fallen"), tBt=p(5,"The battle"), t12=p(5,"twelve"), tPe=p(5,"For the"), tRs=p(5,"the rest");
D.cam(m5-1.2,3.0,{x:1330,y:800,s:.74,tilt:16,rot:-.7}); D.drift(m5+2,13,{push:.04}); ARMY("blue",[[1330,915],[1467,857],[1640,650],[1765,534],[1980,420],[2240,320]],3,tLv-.3,tTh-tLv+.6,tTh+.6,{id:"home-or-back-to-the-war"}); ARMY("red",[[1100,1015],[1010,1060],[925,1140],[880,1240],[855,1360]],3,tLv-.1,tTh-tLv+.4,tTh+.6);
D.line(tLv,tTh-.35,"MOST OF THEM LIVED",{top:300,size:78}); 
D.slip(tTh,tDe-.4,"THOUSANDS MORE",{right:110,top:180,size:60}); D.slip(tCe,tDe-.4,"IN THE CEMETERIES NEARBY",{right:110,top:310,size:54}); 
for(let i=0;i<15;i++) D.hide(GRAVE("blue",[1262+(i%5)*20,912+Math.floor(i/5)*24],tTh+.05*i),tDe,.6); D.land("rows-in-the-cemetery",tTh,"rows of head-boards at the edge of the town");
/* candle points over the painted field, row after row: drawn on a canvas above the night, each tied to its spot on the sheet through four corner anchors */
const FX4=[[1040,430],[1420,430],[1420,900],[1040,900]].map(q=>D.unit("blue",q,{hidden:true})), cv=document.createElement("canvas"); cv.width=1920; cv.height=1080; cv.style.cssText="position:absolute;left:0;top:0"; { const s=document.querySelector("#scr"); s.insertBefore(cv,s.firstChild); }
const cg=cv.getContext("2d"), hs=(i,k)=>{ const s=Math.sin(i*127.1+k*311.7)*43758.5453; return s-Math.floor(s); }, COLS=46, RWS=56, TR=[tVo,p(5,"field")+.6];
let blank=true; D.always(t=>{ if(t<TR[0]-.1){ if(!blank){ cg.clearRect(0,0,1920,1080); blank=true; } return; } blank=false; cg.clearRect(0,0,1920,1080); cg.globalCompositeOperation="lighter";
  const [a,b,c,d]=FX4.map(u=>{ const r=u.el.getBoundingClientRect(); return [r.left,r.top]; }), dx1=b[0]-c[0], dx2=d[0]-c[0], sx=a[0]-b[0]+c[0]-d[0], dy1=b[1]-c[1], dy2=d[1]-c[1], sy=a[1]-b[1]+c[1]-d[1], q=dx1*dy2-dx2*dy1, g=(sx*dy2-dx2*sy)/q, h=(dx1*sy-sx*dy1)/q, A=b[0]-a[0]+g*b[0], B=d[0]-a[0]+h*d[0], C=b[1]-a[1]+g*b[1], E2=d[1]-a[1]+h*d[1];
  const kz=Math.min(1,Math.hypot(b[0]-a[0],b[1]-a[1])/545), edge=(u,v)=>Math.pow(Math.abs(2*u-1),4)+Math.pow(Math.abs(2*v-1),4)+.16*Math.sin(u*13+v*5)+.14*Math.sin(v*17-u*7)>.92;
  for(let j=0;j<RWS;j++){ const tj=TR[0]+(TR[1]-TR[0])*j/(RWS-1); if(t<tj-.05) break; for(let i=0;i<COLS;i++){ const n=j*COLS+i, on=c01((t-tj-.5*i/COLS)*4); if(on<=0) continue; const u=(i+.5+.55*(hs(n,1)-.5))/COLS, v=1-(j+.5+.55*(hs(n,2)-.5))/RWS, w=g*u+h*v+1; if(edge(u,v)) continue; const x=(A*u+B*v+a[0])/w, y=(C*u+E2*v+a[1])/w; if(x<-9||x>1929||y<-9||y>1089) continue; const f=on*(.78+.22*Math.sin(t*(5+4*hs(n,3))+n)); cg.fillStyle=`rgba(255,150,50,${(.17*f).toFixed(3)})`; cg.beginPath(); cg.arc(x,y,6.5*kz,0,7); cg.fill(); cg.fillStyle=`rgba(255,226,150,${(.95*f).toFixed(3)})`; cg.beginPath(); cg.arc(x,y,Math.max(.8,1.7*kz),0,7); cg.fill(); } } });
D.date(tDe,"DECEMBER"); D.land("the-first-candles",tVo,"candle points come up row after row");
D.num(t23,tBt-.4,{n:"23,110",caption:"CANDLES",right:110,top:120,size:180,id:"23110-candles"});
D.slip(tOf,tBt-.4,"ONE FOR EVERY MAN<br>COUNTED AS FALLEN",{right:110,top:610,size:50,ox:true});
D.date(tBt-.3,null); D.cam(tBt-.4,D.DUR-tBt+.4,{x:1400,y:810,s:.40,tilt:21,rot:-1.4},"sine.inOut")      /* the pull back stops where the lit field is still large and the key plate is out of the frame */;
D.line(t12,tPe-.3,"TWELVE HOURS",{top:830,size:78}); D.line(tRs,tRs+4,"THE REST OF THEIR LIVES",{top:830,size:58});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
