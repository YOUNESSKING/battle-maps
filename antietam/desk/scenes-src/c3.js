/* c3 = chapter 8, the end: c-4 on the valley sheet (the find of 2008); ends on the card THE MAP. */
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
const X="c-4", CF=[1235,598];
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
const F1=1/30;
const mark=(p,t,o)=>{ o=o||{}; const u=D.unit("blue",p,{hidden:true,k:o.k||.34,type:"plain",noglow:true}); u.b.style.background=o.colour||"#f3e9d2"; u.b.style.borderColor=o.edge||"#2a1c0d"; u.op.to(t-4*F1,4*F1,1); if(o.until!=null) D.hide(u,o.until); return u; };
const wagon=(p,t,o)=>{ const u=mark(p,t,Object.assign({k:.5},o||{})), b=u.b; b.style.borderRadius="16px 16px 2px 2px"; for(const x of [3,29]){ const w=document.createElement("div"); w.style.cssText=`position:absolute;left:${x}px;bottom:-11px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#2a1c0d;border:3px solid ${(o&&o.edge)||"#f3e9d2"}`; b.appendChild(w); } return u; };
D.init({start:{x:1290,y:800,s:.7,tilt:16,rot:-.8}});
off("sharpsburg","keedysville","boonsboro","shepherdstown","smoketown","botelers_ford","pry_house","roulette_farm","mumma_farm","poffenberger_farm","miller_farm","piper_farm","dunker_church","burnside_bridge");
const tO=P(X,"October"), tV=P(X,"visitor"), tC=P(X,"Cornfield"), tBu=P(X,"burrow"), tBo=P(X,"bone"), tBt=P(X,"button"), tNY=P(X,"New York State"), tVo=P(X,"a New York"), tYo=P(X,"a young"), tBf=P(X,"buried where"), tAn=P(X,"anniversary"), tNb=P(X,"New York buried"), tSa=P(X,"Saratoga"), tNo=P(X,"Nobody"), tWh=P(X,"Which"), tSh=P(X,"a sheet"), wEnd=P(X,"paper")+.7;

D.date(tO,"OCTOBER 2008");
D.to(CF,tO-.4,2.8,1.4,{dx:-300,dy:60,tilt:10,rot:0}); D.drift(tO+2.6,16,{push:.07}); GOON(tNY-.4,2.8,30,-20,1.1);
{ const v=mark([1330,650],tV,{k:.5,until:tNY-.3}); D.move(v,[[1290,632],[1262,606]],tV+.1,tBu-tV,"sine.inOut"); }   // the visitor walks into the Cornfield and stops by the burrow
D.slip(tV,tBu-.35,"A VISITOR, WALKING",{right:110,top:170,size:54});
D.ring(CF,tC,{w:230,h:140,until:tNb+.6,id:"ring-cornfield"}); D.tag(CF,"THE CORNFIELD",{t:tC,dx:-190,dy:-150,size:46,rot:0,until:tAn-.3});

D.slip(tNY,tAn-.35,"NEW YORK STATE BUTTONS",{right:110,top:170,size:54}); D.slip(tVo,tAn-.35,"A NEW YORK VOLUNTEER",{right:110,top:295,size:54}); 
const g=GRAVE("blue",CF,tBf,{k:1.7}); D.land("buried-where-he-fell",tBf,"one head-board in the Cornfield");
D.slip(P(X,"where he"),tAn-.35,"BURIED WHERE HE FELL",{right:110,top:545,size:54,ox:true});
D.date(P(X,"nine"),"17 SEPTEMBER 2009");
D.cam(tAn-.3,3.0,{x:1330,y:560,s:.95,tilt:13,rot:-.3}); D.drift(tAn+2.8,6,{push:.03});
D.move(g,[[1275,430],[1330,240],[1380,90]],tNb,3.0,"sine.inOut"); D.hide(g,tNb+2.4,.6); D.land("he-goes-home",tNb,"the head-board leaves the field to the north");
D.slip(tSa,tWh-.35,"SARATOGA NATIONAL CEMETERY",{sub:"New York",right:110,top:360,size:50}); D.slip(tNo,tWh-.35,"NOBODY KNOWS HIS NAME",{right:110,top:560,size:54,ox:true});
/* the folded sheet of the cold open, face down, comes back into the corner */
D.cam(tWh-.3,3.4,{x:1330,y:800,s:.66,tilt:17,rot:-.8});
const sl=D.track(620).to(tSh-1.0,1.0,0,"power3.out"), FO=ZOOM("nypl_elliott_map_antietam_1864.jpg",6154,8000,[{w:[583,40,754,980],c:[3077,4000],s:.1225}],{t0:tSh-1.0,fold:D.track(0),corner:[1480,700],slide:sl}); D.land("the-folded-sheet",tSh,"the folded sheet lies in the corner"); window.SHOTS.push(tSh-1);
D.date(wEnd,null);
D.chapter(wEnd+.4,{title:"THE MAP",size:190,darkFrom:wEnd-.2,darkDur:.6});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
