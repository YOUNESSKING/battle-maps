/* e1 = chapter 7: e-1..e-4 on the home sheet (Lincoln, the proclamation, London). */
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
const S="sharpsburg", W="washington", WT=[1570,1103];      // WT = the painted town, a little off its exact point
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({start:{x:1440,y:850,s:.36,tilt:23,rot:-1.4}});
off("harpers_ferry","frederick","hagerstown","baltimore","harrisburg",W); nameClear(150); ringOn(S,{w:120,h:84});
D.place(W).lb.style.transform="translate(-175px,370px)";      // under the painted town here: the banner stands where the name is printed
const US34=(f)=>{ const i=f.el.querySelector(".bn-pen img"); i.src="assets/"+"us34_flag.png"; i.style.objectFit="cover"; return f; };
const e2=P("e-2","Antietam"), e3=P("e-3","It freed"), e4=P("e-4","And London");
/* ---- e-1 the draft put aside ---- */
const tSu=P("e-1","summer"), tL=P("e-1","Lincoln"), tPr=P("e-1","proclamation"), tFr=P("e-1","freeing"), tSe=P("e-1","Secretary"), tTl=P("e-1","the last"), tWa=P("e-1","Wait"), tPu=P("e-1","put the");
D.date(0,"1862");
D.line(P("e-1","slavery"),tSu-.4,"THIS WAR WAS ABOUT SLAVERY",{top:800,left:1230,size:54,ox:true});
D.date(tSu,"SUMMER 1862"); D.cam(tSu-.5,2.2,{x:1790,y:1040,s:.95,tilt:12,rot:-.3}); D.drift(tSu+1.8,20,{push:.05}); GOON(tWa-.3,2.6,-20,-40,1.06);
ARMY("red",[[1290,1400],[1320,1270],[1384,1138],[1372,1060],[1366,1012]],4,tSu-.2,tSe-tSu,tSe+.3,{id:"the-summers-defeats",what:"Lee's army comes north; the Union army goes back to Washington"}); ARMY("blue",[[1392,1120],[1450,1112],[1505,1108]],2,tSu,tSe-tSu-1,tSe+.2,{noroad:1}); D.place(W,{t:tL}); US34(D.banner(WT,{side:"blue",name:"Lincoln",portrait:"lincoln_head.png",pennant:"us",t:tL,until:e2+.2,k:1.5,dy:-60}));
D.slip(tFr,tSe-.35,"FREEING THE SLAVES<br>OF THE REBEL STATES",{right:110,top:400,size:54,ox:true});
CAP(D.doc(tSe,tWa-.35,{img:"doc_carpenter_p22.jpg",pageW:1916,pageH:3204,xh:31,pitch:86,full:true,hold:2.6,w:1780,h:470,crop:[215,598],cap:"His Secretary of State, as Lincoln recalled it · Carpenter (1866)",id:"doc-carpenter",marks:[
  {rect:[1696,775,97,66],t:tTl,dur:.15,id:"mark-the"},{rect:[251,863,1325,76],t:P("e-1","last measure"),dur:2.2,id:"mark-last-measure"},{rect:[1610,863,185,76],t:P("e-1","a cry"),dur:.4,id:"mark-a-cry"},{rect:[251,948,252,74],t:P("e-1","for help"),dur:.5,id:"mark-for-help"}]}),tSe+3);

D.line(tWa,P("e-1","Lincoln",2)-.35,"WAIT FOR A VICTORY",{top:800,size:70});
D.slip(P("e-1","later recalled"),e2-.35,"AS LINCOLN LATER RECALLED",{right:110,top:190,size:50}); D.slip(tPu,e2-.35,"HE PUT THE DRAFT ASIDE",{right:110,top:310,size:54,ox:true});
/* ---- e-2 the warning ---- */
const tEs=P("e-2","escaped"), tTu=P("e-2","turned"), tEn=P("e-2","enough"), tD=P("e-2","twenty-second"), tFi=P("e-2","five days"), tL2=P("e-2","Lincoln"), tJa=P("e-2","first of January"), tAl=P("e-2","All persons");
D.place(W,{hide:e2-.4});
D.date(e2+.02,"SEPTEMBER 1862");
D.to(S,e2-.4,2.3,1.1,{dx:-200,dy:-60,tilt:11,rot:0}); D.drift(e2+2,8.2,{push:.05});
D.slip(P("e-2","not the crushing"),P("e-2","But the")-.35,"NOT A CRUSHING VICTORY",{right:110,top:180,size:54});
const red=[0,1,2].map(()=>D.unit("red",S,{hidden:true})); red.forEach((u,i)=>{ u.op.to(e2+2.6+.1*i,.3,1); });
/* three red boxes, one behind the other, go back over the Potomac */
const RP=D.path([[1300,850],[1272,868],[1211,862],[1178,916],[1150,955],[1128,1010]]), LEAD=D.track(.2).to(P("e-2","Lee's")-1.2,tD-P("e-2","Lee's")+.4,1,"sine.inOut"); red.forEach((u,i)=>{ u.pos=t=>RP.at(Math.max(0,LEAD.at(t)*RP.L-i*150/D.camAt(t).s)); });
D.thread([[1300,850],[1272,868],[1211,862],[1178,916],[1150,955],[1128,1010]],P("e-2","Lee's")-1.2,tD-P("e-2","Lee's")+.4,{colour:"red",until:tD-.6,ease:"sine.inOut",w:5}); D.land("lee-goes-back",P("e-2","Lee's"),"the red boxes move off, over the Potomac"); D.hide(red,tD-.6,.5);
D.slip(tTu,tD-.4,"THE INVASION IS TURNED BACK",{right:110,top:180,size:52}); 
D.date(tD,"22 SEPTEMBER 1862"); D.cam(tD-.5,2.2,{x:1790,y:1030,s:.95,tilt:12,rot:-.3}); D.drift(tD+1.8,17,{push:.04});

US34(D.banner(WT,{side:"blue",name:"Lincoln",portrait:"lincoln_head.png",pennant:"us",t:tL2,until:e3-.3,k:1.5,dy:-60,id:"banner-lincoln-2"})); D.place(W,{t:tL2,id:"washington-again"});  D.place(W,{hide:e3-.4});
D.slip(tJa,tAl-.35,"FROM 1 JANUARY 1863",{right:110,top:310,size:58,ox:true});
/* the War Department's own printing of 24 September 1862 (General Orders No. 139), its lines cut at word gaps and set under each other (tools/rebreak_lines.py), so the whole promise stands on one card and nothing jumps */
CAP(D.doc(tAl,e3-.35,{img:"doc_go139_lines.jpg",pageW:836,pageH:364,xh:24,pitch:58,w:1184,h:516,crop:[0,0],scrollTo:[],right:110,bottom:54,rot:-.6,cap:"General Orders No. 139, 24 September 1862",id:"doc-proclamation",marks:[
  {rect:[40,12,518,48],t:P("e-2","as slaves"),dur:.9,id:"mark-all-persons"},{rect:[570,12,226,48],t:P("e-2","any state"),dur:.3,id:"mark-any-state"},{rect:[40,70,682,48],t:P("e-2","any state")+.3,dur:.6,id:"mark-state-or-part"},{rect:[414,128,300,48],t:P("e-2","in rebellion"),dur:.5,id:"mark-then-be-in"},{rect:[40,186,700,48],t:P("e-2","in rebellion")+.5,dur:.8,id:"mark-rebellion"},{rect:[40,244,656,48],t:P("e-2","be then"),dur:1.3,id:"mark-thenceforward"},{rect:[40,302,240,48],t:P("e-2","forever free"),dur:.7,id:"mark-forever-free"}]}),tAl+1.0);
/* ---- e-3 who it did not reach ---- */
const tNo=P("e-3","no one"), tMd=P("e-3","Maryland"), tLy=P("e-3","loyal"), tAr=P("e-3","Around"), tEsl=P("e-3","enslaved"), tCh=P("e-3","changed"), tNy=P("e-3","new year"), t3m=P("e-3","three million"), tUS=P("e-3","United States");
D.cam(e3-.4,2.3,{x:1480,y:860,s:.58,tilt:17,rot:-.8}); D.drift(e3+2,5.4,{push:.05});
D.slip(tNo,tMd-.4,"NO ONE FREED THAT DAY",{right:110,top:180,size:56});
D.slip(tMd,tAr-.35,"MARYLAND: NOT COVERED",{right:110,top:180,size:56,ox:true}); 
D.to(S,tAr-.4,2.4,1.15,{dx:-120,dy:-60,tilt:11,rot:0}); D.drift(tAr+2.1,5,{push:.04}); D.place(S).nm.to(tAr-.3,.25,0).to(tNy+1.6,.3,1); D.tag(S,"SHARPSBURG",{t:P("e-3","Sharpsburg"),dx:-520,dy:-34,size:46,rot:0,until:tNy-.4});
D.slip(tEsl,tNy-.4,"STILL ENSLAVED",{right:110,bottom:260,size:62,ox:true});
D.line(P("e-3","war was for"),tNy-.4,"WHAT THE WAR WAS FOR",{top:880,size:56});
D.date(tNy,"1 JANUARY 1863"); D.cam(tNy-.5,2.6,{x:1460,y:850,s:.40,tilt:21,rot:-1.3}); D.drift(tNy+2,6,{push:.05});
ARMY("blue",[[1366,1000],[1378,1080],[1392,1190],[1403,1330]],4,tCh-.6,tNy-tCh+4.2,e4-.2,{noroad:1,id:"the-war-goes-on"}); ARMY("red",[[1160,970],[1200,1050],[1290,1220],[1375,1375]],3,tCh-.2,tNy-tCh+3.8,e4-.2,{noroad:1}); D.num(t3m,e4-.35,{n:"3,000,000",caption:"MORE THAN THREE MILLION PEOPLE",right:110,top:190,size:170,id:"three-million"});
D.slip(P("e-3","declared"),e4-.35,"DECLARED FREE<br>IN THE REBEL STATES",{right:110,bottom:130,size:54});
/* ---- e-4 London ---- */
const tDy=P("e-4","the battle"), tFS=P("e-4","Foreign"), tTt=P("e-4","the time"), tNe=P("e-4","news"), tPM=P("e-4","Prime"), tPb=P("e-4","pulled"), tCb=P("e-4","cabinet"), tNov=P("e-4","November"), tNe2=P("e-4","never made");
D.date(e4-.2,null);
D.cam(e4-.5,2.4,{x:1900,y:790,s:.43,tilt:20,rot:-1}); D.drift(e4+1.9,17,{push:.04}); GOON(tPM-.3,2.8,-60,30,1.05);
D.slip(P("e-4","London"),tFS-.35,'LONDON <svg width="120" height="34" viewBox="0 0 120 34" style="vertical-align:-1px"><path d="M4 17H108M90 4L112 17L90 30" fill="none" stroke="#1c140e" stroke-width="6"/></svg>',{right:110,top:420,size:80,id:"london"});
D.date(tDy,"17 SEPTEMBER 1862");
CAP(D.doc(tFS,tNe-.35,{img:"doc_walpole_p349.jpg",pageW:3174,pageH:5066,xh:35,pitch:93,full:true,hold:.8,w:1780,h:448,crop:[830,2564],cap:"Lord Russell to Palmerston, 17 September 1862 · Walpole (1889)",id:"doc-russell",marks:[{rect:[1016,2752,1411,86],t:tTt,dur:2.4,id:"mark-the-time-is-come"}]}),tFS+1.2);
D.thread([S,[1720,900],[2250,770],[2960,560]],tNe,1.8,{colour:"blue",w:9,until:tPb+.4}); D.land("the-news-crosses",tNe,"a thread runs from the red ring to the east edge");
D.date(tPM,"2 OCTOBER 1862");
CAP(D.doc(tPb,tCb-.35,{img:"doc_walpole_p351_lines.jpg",pageW:1380,pageH:304,xh:31,pitch:96,w:1512,h:333,crop:[0,0],scrollTo:[],cap:"Palmerston to Russell, 2 October 1862 · Walpole (1889)",id:"doc-palmerston",marks:[{rect:[694,16,650,80],t:P("e-4","seemed"),dur:.8,id:"mark-approaching"},{rect:[36,112,820,80],t:P("e-4","seemed")+.8,dur:.7,id:"mark-to-be-approaching"},{rect:[36,208,106,80],t:P("e-4","Its"),dur:.12,id:"mark-its"},{rect:[168,208,1120,80],t:P("e-4","has been"),dur:1.6,id:"mark-lately-checked"}]}),tPb+1.2);
D.cam(tCb-.4,2.6,{x:1700,y:800,s:.55,tilt:17,rot:-.8}); D.drift(tCb+2.1,3.6,{push:.05});
D.date(tNov,"NOVEMBER 1862"); D.slip(tNe2,null,"NO OFFER WAS MADE",{right:110,top:550,size:66,ox:true});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
