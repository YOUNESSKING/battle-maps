/* e2 = chapter 7: e-5 on the valley sheet (Lincoln on the field, McClellan removed). */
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
const ZOOM=(img,iw,ih,keys,o)=>{ const e=document.createElement("div"); e.className="slip"; e.style.cssText=`left:0;top:0;padding:${PAD}px;transform-origin:50% 50%`; e.innerHTML=`<div class="zw" style="position:relative;overflow:hidden;background:#d9cdb0"><img src="assets/${img}" alt="" style="position:absolute;left:0;top:0;width:${iw}px;height:${ih}px;transform-origin:0 0"></div>`+(o.fold?`<div class="bk" style="position:absolute;inset:0;background:linear-gradient(90deg,rgba(90,64,28,0) 49.4%,rgba(90,64,28,.42) 50%,rgba(255,250,232,.5) 50.6%,rgba(255,250,232,0) 53%),linear-gradient(0deg,rgba(90,64,28,0) 49.4%,rgba(90,64,28,.42) 50%,rgba(255,250,232,.5) 50.6%,rgba(255,250,232,0) 53%),linear-gradient(135deg,#ece0c2,#dccba3)"></div>`:""); document.querySelector("#scr").appendChild(e);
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
const S="sharpsburg";
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({start:{x:1320,y:840,s:.72,tilt:15,rot:-.8}});
nameClear(34);
off("keedysville","boonsboro","shepherdstown","smoketown","botelers_ford","pry_house","roulette_farm","mumma_farm","poffenberger_farm","miller_farm","piper_farm","dunker_church","burnside_bridge");
const US34=(f)=>{ const i=f.el.querySelector(".bn-pen img"); i.src="assets/"+"us34_flag.png"; i.style.objectFit="cover"; return f; };
const tD=P("e-5","third"), tL=P("e-5","Lincoln"), tG=P("e-5","photographed"), tFc=P("e-5","facing"), tJ=P("e-5","Jonathan"), tLe=P("e-5","Letterman"), tW=P("e-5","Lincoln wanted"), tPu=P("e-5","pursued"), tMc=P("e-5","McClellan",2), tSt=P("e-5","stayed"), tFr=P("e-5","friend"), tCa=P("e-5","camps"), tTh=P("e-5","This the"), tOr=P("e-5","The order"), tRe=P("e-5","removing"), tFi=P("e-5","fifth");
D.date(tD,"3 OCTOBER 1862"); D.drift(0,4.6,{push:.07}); GOON(tL-.3,2.4,50,-20,1.12);
ARMY("blue",[[1765,534],[1640,650],[1520,800],[1400,890],[1270,945]],4,-1.5,tG+1.2,tG+.4,{noroad:1,id:"the-army-turns-out"}); US34(D.banner([1420,800],{side:"blue",name:"Lincoln",portrait:"lincoln_head.png",pennant:"us",t:tL,until:tG-.2,k:1.5}));
/* the plate of 3 October: names left to right as the Library of Congress gives them, McClellan sixth, Letterman eighth, Lincoln tenth */
const PH=ZOOM("loc_2018666256_antietam-md-president-lincoln-with-gen-georg_repaired.jpg",4000,3209,[{w:[590,60,1200,800],c:[2020,1700],s:.42},{t:tFc-.3,d:2.2,w:[590,60,1200,800],c:[1950,1780],s:.74},{t:P("e-5","Among")-.2,d:2.0,w:[590,60,1200,800],c:[1960,1760],s:.98}],{t0:tG,t1:tW-.3});
PH.el.querySelector("img").style.filter="sepia(.18) contrast(1.03)"; D.land("the-plate",tG,"Gardner's plate of 3 October",{el:PH.el}); window.PAPER.push(tG);
PH.ring([1815,1490,220,420],tJ,"ring-letterman",null);
D.slip(tG,tJ-.3,"SIXTEEN DAYS AFTER THE BATTLE",{sub:"Alexander Gardner, 3 October 1862 · Library of Congress",left:730,top:900,size:44,rot:0});
D.slip(tJ,tW-.3,"JONATHAN LETTERMAN",{sub:"Alexander Gardner, 3 October 1862 · Library of Congress",left:730,top:900,size:44,rot:0});
/* Lee is over the river; the camps do not move */
D.cam(tW-1.3,1.6,{x:1030,y:960,s:.72,tilt:15,rot:-.6}); D.drift(tW+.4,9.6,{push:.05});
const red=[[530,1110],[600,1180],[522,1250]].map((p,i)=>{ const u=BX("red",p,P("e-5","Lee")-.4+.12*i,i?null:"lee-beyond-the-potomac"); D.move(u,[[p[0]-170,p[1]+190]],P("e-5","Lee")+.1*i,Math.max(3,tFr-P("e-5","Lee")-.6)); return u; });
D.slip(tPu,tFr-.35,"LINCOLN WANTED LEE PURSUED",{right:110,top:100,size:50});
const camp=[[1040,880],[1190,850],[1340,890],[1060,1120],[1340,1110]].map((p,i)=>BX("blue",p,tMc+.12*i,i?null:"the-army-in-its-camps"));
US34(D.banner([1560,1210],{side:"blue",name:"McClellan",portrait:"mcclellan_head.png",pennant:"us",t:tMc,until:tTh-.3,k:1.45}));
D.slip(tSt,tFr-.35,"HE STAYED WHERE HE WAS",{right:110,top:215,size:50,ox:true});
D.cam(tFr-.4,2.6,{x:1220,y:960,s:.92,tilt:13,rot:-.3}); D.hide(red,tFr-.3,.5); D.drift(tFr+2.3,9.5,{push:.05});

const more=[[885,955],[875,1045],[1420,1000],[1190,1160]].map((p,i)=>BX("blue",p,tCa+.12*i,i?null:"more-camps"));
D.quote(tTh,tOr-.3,{text:'“<span class="mq">This is General McClellan’s</span> <em class="mq">body-guard.</em>”',by:"LINCOLN, AS A FRIEND REMEMBERED IT",left:410,top:300,width:1100,size:92,id:"quote-body-guard"});
MARKQ([[P("e-5","is General"),1.3,"mark-this-is"],[P("e-5","body-guard"),.8,"mark-body-guard"]]);
US34(D.banner([1530,1020],{side:"blue",name:"McClellan",portrait:"mcclellan_head.png",pennant:"us",t:tOr,k:1.45,id:"banner-mcclellan-2"})); D.hide([camp[2],more[2],more[3]],tOr-.6,.3);
D.slip(tRe,null,"REMOVED FROM COMMAND",{right:110,bottom:44,size:60,ox:true}); D.date(tFi,"5 NOVEMBER 1862");

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
