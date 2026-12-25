/* c1 = chapter 8: c-1, c-2 on the valley sheet (the graves in the fields, the national cemetery). */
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
const S="sharpsburg", CEM=[1296,936];      // Antietam National Cemetery: on the Boonsboro pike at the east edge of the town
D.init({start:{x:1290,y:700,s:.78,tilt:15,rot:-.8}});
off("keedysville","boonsboro","shepherdstown","smoketown","botelers_ford","pry_house","roulette_farm","mumma_farm","poffenberger_farm","miller_farm","piper_farm","dunker_church","burnside_bridge");
const tDe=P("c-1","the dead"), tFa=P("c-1","Families"), tSo=P("c-1","some of"), tHo=P("c-1","home"), t65=P("c-1","sixty-five"), tGr=P("c-1","ground"), tCe=P("c-1","cemetery"), tFi=P("c-1","The first"), tBo=P("c-1","both armies"), c2=P("c-2","It did");
/* small head-boards in rows where the fighting was: cornfield, west woods, sunken road, lower bridge. Not a count. */
const ROWS=[["b",1150,590,1],["r",1235,585,1],["b",1310,625,-1],["r",1130,690,1],["b",1225,745,-1],["r",1310,812,1],["b",1370,760,1]], M=[];
ROWS.forEach(([sd,x,y,k],r)=>{ for(let i=0;i<4;i++) M.push({sd,p:[x+i*22,y+i*5*k],u:GRAVE(sd,[x+i*22,y+i*5*k],tDe+.05*M.length)}); });
D.land("graves-in-the-fields",tDe,"small head-boards come up over the fields");
D.drift(0,8.6,{push:.08});
D.slip(P("c-1","where the"),tFa-.35,"WHERE THE BURIAL DETAILS LEFT THEM",{right:110,top:150,size:46});
/* some are taken home */
[3,8,17,24].forEach((n,i)=>{ const u=M[n].u; D.move(u,[[M[n].p[0]+[60,-90,150,240][i],M[n].p[1]-[170,190,230,200][i]]],tFa+.4+.3*i,3.0); D.hide(u,tFa+2.6+.3*i,.7); M[n].gone=1; }); D.land("some-are-taken-away",P("c-1","Families"),"four head-boards leave the fields");
D.slip(tHo,tGr-.4,"SOME TAKEN HOME",{right:110,top:150,size:58});
D.date(P("c-1","eighteen"),"1865");
D.cam(t65-.3,2.4,{x:1370,y:745,s:.86,tilt:13,rot:-.4}); D.drift(t65+2.1,7,{push:.03});
D.ring(CEM,tGr,{w:220,h:150,id:"ring-cemetery"}); D.slip(P("c-1","Maryland"),tCe-.35,"MARYLAND BUYS GROUND",{right:110,top:150,size:54});
D.slip(tCe,c2-.35,"ANTIETAM NATIONAL CEMETERY",{right:110,top:150,size:50}); D.slip(tFi,c2-.35,"THE FIRST PLAN",{right:110,top:560,size:54}); D.slip(tBo,c2-.35,"BOTH ARMIES",{right:110,top:680,size:64});
/* ---- c-2 ---- */
const tR=P("c-2","The Park"), tBi=P("c-2","bitterness"), tRu=P("c-2","a ruined"), tOn=P("c-2","Only"), tUn=P("c-2","Union dead"), tDd=P("c-2","dedicated"), tAn=P("c-2","anniversary"), tJo=P("c-2","President"), t47=P("c-2","four thousand"), tFr=P("c-2","from Antietam"), t18=P("c-2","One thousand"), tNn=P("c-2","no name");
D.slip(c2+.0+(P("c-2","did not")-c2),tR-.3,"IT DID NOT HAPPEN",{right:110,top:180,size:62,ox:true});
D.slip(P("c-2","two reasons"),tOn-.35,"TWO REASONS",{sub:"National Park Service",right:110,top:150,size:54}); D.slip(tBi,tOn-.35,"BITTERNESS OVER THE WAR",{right:110,top:560,size:48}); D.slip(tRu,tOn-.35,"A RUINED SOUTH",{right:110,top:675,size:48});
/* only the blue ones gather in the plot */
const blue=M.filter(m=>m.sd==="b"&&!m.gone); blue.forEach((m,i)=>{ const c=i%5, r=Math.floor(i/5), a=tUn+.12*i; D.move(m.u,[[CEM[0]-24+c*12,CEM[1]-16+r*13]],a,1.9,"sine.inOut"); }); D.land("only-union-dead-gather",tUn,"the blue head-boards move into the plot");
D.cam(tOn-.2,3.2,{x:1390,y:840,s:1.12,tilt:11,rot:0}); D.drift(tOn+3.2,8,{push:.03});
D.date(tDd,"17 SEPTEMBER 1867"); D.slip(tAn,t47-.6,"FIVE YEARS TO THE DAY",{right:110,top:150,size:54}); D.slip(tJo,t47-.6,"PRESIDENT ANDREW JOHNSON",{sub:"at the dedication",right:110,bottom:110,size:48});
D.cam(t47-.7,2.6,{x:1375,y:920,s:1.45,tilt:9,rot:0}); D.drift(t47+1.9,10.4,{push:.05});
D.num(t47,null,{n:"4,776",to:4776,step:1,caption:"UNION SOLDIERS",right:110,top:120,size:180,colour:"var(--blue)",id:"4776-union"});
D.slip(tFr,t18-.45,"ANTIETAM, AND OTHER<br>MARYLAND BATTLEFIELDS",{right:110,top:480,size:46});
D.num(t18,null,{n:"1,836",to:1836,step:1,caption:"WITHOUT A NAME",right:110,top:480,size:180,colour:"ox",id:"1836-unknown"});
blue.forEach((m,i)=>{ if([1,4,6,8,11].includes(i)) D.always(t=>{ const f=t>=tNn+.05*i?"grayscale(1) brightness(2.6)":"none"; if(m.u.b.__f!==f){ m.u.b.__f=f; m.u.b.style.filter=f; } }); }); D.land("the-nameless-turn-pale",tNn,"a third of the head-boards turn pale");

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
