/* c2 = chapter 8: c-3 on the home sheet (the Confederate dead go to Hagerstown). */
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
const S="sharpsburg", H="hagerstown", X="c-3";
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
D.init({start:{x:1330,y:850,s:1.3,tilt:10,rot:0}});
off("harpers_ferry","frederick",H,"washington","baltimore","harrisburg"); nameClear(150); ringOn(S,{w:120,h:84});
const tSt=P(X,"stayed"), tFu=P(X,"furrows"), t69=P(X,"sixty-nine"), tGo=P(X,"the governor"), tGf=P(X,"found"), t72=P(X,"seventy-two"), tMo=P(X,"moved"), tHa=P(X,"Hagerstown"), tSm=P(X,"South Mountain"), t2=P(X,"two thousand"), tFe=P(X,"few hundred");
const G=[[1262,834],[1276,822],[1290,832],[1306,822],[1322,834],[1336,824],[1284,884],[1300,894],[1318,884]].map(p=>GRAVE("red",p));
D.drift(0,3.4,{push:.06}); GOON(tGo-.3,2.6,14,-8,1.08);
D.slip(tSt,tGo-.4,"THE CONFEDERATE DEAD",{right:110,top:170,size:56}); 
D.date(P(X,"eighteen"),"1869");
D.slip(tGo,P(X,"From")-.3,"THE GOVERNOR OF MARYLAND",{sub:"has the graves searched for",right:110,top:170,size:50});
G.forEach((u,i)=>D.always(t=>{ const k=c01((t-tGf-.08*i)*6)*(1-c01((t-tGf-.08*i-.25)*4)), f=k>.01?`brightness(${(1+1.1*k).toFixed(3)})`:"none"; if(u.b.__f!==f){ u.b.__f=f; u.b.style.filter=f; } }));
D.date(P(X,"eighteen",2),"FROM 1872");
D.cam(t72-.4,2.8,{x:1390,y:805,s:1.4,tilt:10,rot:0}); D.drift(t72+2.4,9.5,{push:.04}); GOON(t2-.4,3.0,-30,14,.86);
const plot=(i)=>[1348+(i%6)*10,820+Math.floor(i/6)*13];      // the rows stand on open ground at the south-east edge of the painted town
G.forEach((u,i)=>D.move(u,[[1312,806],[1340,790]].slice(0,0).concat([plot(i).map((v,j)=>j?v-14:v)]),tMo+.13*i,1.7,"sine.inOut")); D.land("they-are-moved",tMo,"the red head-boards leave the ring for Hagerstown");
D.place(H,{t:tHa}); D.place(S).nm.to(tMo+.2,.4,0);
/* others from South Mountain, the ridge between the ring and Frederick */
const SMT=[1350,846]; D.tag(SMT,"SOUTH MOUNTAIN",{t:tSm,dx:70,dy:-28,size:42,rot:0,until:tFe-.3}); [0,1,2].forEach(i=>{ const u=GRAVE("red",[SMT[0]-8+i*10,SMT[1]-4+i*3],P(X,"others")+.1*i); D.move(u,[plot(9+i).map((v,j)=>j?v-14:v)],tSm+.2+.15*i,1.8,"sine.inOut"); }); D.land("others-from-south-mountain",P(X,"others"),"three more head-boards on the ridge");
D.num(t2,null,{n:"2,000+",caption:"CONFEDERATE DEAD",right:110,top:130,size:180,colour:"ox",id:"2000-confederate"});
D.slip(tFe,null,"ONLY A FEW HUNDRED<br>HAVE NAMES",{right:110,top:640,size:54});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
