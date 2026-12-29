/* t1 = chapter 6: t-1..t-5 on the valley sheet (the town); ends on the CHAPTER 7 card. */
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
const S="sharpsburg", RF="roulette_farm", MF="mumma_farm", PF="poffenberger_farm";
/* an army on its road (rework): n boxes walk ROAD one behind the other, a box length apart at every zoom; a box shows once it has left the start; the road is drawn behind them. The slips stay few: the map tells it */
const ARMY=(side,road,n,t0,d,until,o)=>{ o=o||{}; const R=D.path(road), k=o.k||.8, lead=D.track(o.from||0).to(t0,d,1,o.ease||"sine.inOut"), gone=D.track(1).to(until-.4,.4,0), us=[]; for(let i=0;i<n;i++){ const u=D.unit(side,road[0],{hidden:true,k}); u.dt=null; const q=t=>lead.at(t)*R.L-i*(o.gap||118)*k/D.camAt(t).s; u.pos=t=>R.at(Math.max(0,q(t))); u.op={at:t=>t<t0-.2?0:Math.max(0,Math.min(1,(q(t)+(i?0:30))/24+(i?0:.2)))*gone.at(t),to(){return this;}}; us.push(u); }
  if(!o.noroad) D.thread(road,t0,d,{colour:side,until:until-.1,ease:"sine.inOut",w:5}); if(o.id) D.land(o.id,t0,o.what||"the boxes are on the road"); return us; };
/* the camera travels on: from where it is at t by dx, dy map px, k times closer */
const GOON=(t,d,dx,dy,k)=>{ const c=D.camAt(t); D.cam(t,d,{x:c.x/2+dx,y:c.y/2+dy,s:c.s*(k||1),tilt:c.tilt,rot:c.rot},"sine.inOut"); };
const F1=1/30;
const mark=(p,t,o)=>{ o=o||{}; const u=D.unit("blue",p,{hidden:true,k:o.k||.34,type:"plain",noglow:true}); u.b.style.background=o.colour||"#f3e9d2"; u.b.style.borderColor=o.edge||"#2a1c0d"; u.op.to(t-4*F1,4*F1,1); if(o.until!=null) D.hide(u,o.until); return u; };
const wagon=(p,t,o)=>{ const u=mark(p,t,Object.assign({k:.5},o||{})), b=u.b; b.style.borderRadius="16px 16px 2px 2px"; for(const x of [3,29]){ const w=document.createElement("div"); w.style.cssText=`position:absolute;left:${x}px;bottom:-11px;width:16px;height:16px;box-sizing:border-box;border-radius:50%;background:#2a1c0d;border:3px solid ${(o&&o.edge)||"#f3e9d2"}`; b.appendChild(w); } return u; };
D.init({start:{x:1290,y:900,s:.7,tilt:15,rot:-.8}});
nameClear(34);
off("keedysville","boonsboro","shepherdstown","smoketown","botelers_ford","pry_house",RF,MF,PF,"miller_farm","piper_farm","dunker_church","burnside_bridge");
const t2=P("t-2","Joseph"), t3=P("t-3","The Mumma"), t4=P("t-4","Sickness"), t5=P("t-5","Forty-four");
/* ---- t-1 the town ---- */
D.date(0,"SEPTEMBER 1862");
D.to(S,.1,2.4,1.25,{dx:-230,dy:60,tilt:10,rot:0}); D.drift(2.6,13.5,{push:.05});
const tB=P("t-1","During"), tF=P("t-1","some families"), tC=P("t-1","cellar"), tHo=P("t-1","hospitals"), tGy=P("t-1","graveyards"), tU=P("t-1","Union army"), tSix=P("t-1","about six");
D.slip(P("t-1","about thirteen"),tF-.4,"ABOUT 1,300 PEOPLE",{right:110,top:150,size:62});
D.picture(tF,tU-.4,{img:"loc_2018666245_sharpsburg-md-principal-street.jpg",cap:"PRINCIPAL STREET",credit:"A. Gardner, September 1862 · Library of Congress",w:700,h:460,focus:"7% 50%",right:110,top:70,kenburns:{from:[1.1,0,1],to:[1.2,-2,1]}});

D.slip(tHo,tU-.4,"BARNS: HOSPITALS",{right:110,bottom:230,size:56}); 
[[1110,890],[1140,880],[1170,892],[1268,884],[1300,872],[1330,888],[1050,1000],[1074,1014],[1330,1010],[1356,998]].forEach((p,i)=>D.hide(GRAVE(i%3?"blue":"red",p,P("t-1","fields")+.1*i),t5-.4)); D.land("graves-in-the-fields",P("t-1","fields"),"small head-boards come up in the fields");
D.cam(tU-.6,2.4,{x:1330,y:900,s:.95,tilt:13,rot:-.4}); D.drift(tU+1.8,5.2,{push:.04});
const camp=[[1060,820],[1190,790],[1330,800],[1050,1080],[1190,1110],[1340,1090]].map((p,i)=>{ const u=BX("blue",[[1330,640],[1390,560],[1470,680],[1420,980],[1480,1060],[1540,1150]][i],tU-1.2+.12*i,i?null:"the-army-round-the-town"); D.move(u,[p],tU-.9+.12*i,Math.max(4,t2-tU-1.2)); return u; });
ARMY("blue",[[1765,534],[1640,650],[1480,850],[1330,915],[1230,955],[1180,1030]],3,tU-.6,t2-tU,t2,{k:.75}); D.slip(tSix,t2-.35,"ABOUT SIX WEEKS",{right:110,top:310,size:58});
/* ---- t-2 Poffenberger, Davis ---- */
D.hide(camp,t2-.3,.5); D.to(PF,t2-1.4,1.75,1.15,{dx:-330,dy:-170,tilt:11,rot:-.2}); D.drift(t2+.4,P("t-2","an empty")-t2-.6,{push:.05}); GOON(P("t-2","an empty")-.1,6.5,14,-6,1.5); GOON(P("t-2","A farmhand")-.3,2.8,30,50,.62); D.drift(P("t-2","A farmhand")+2.6,9,{push:.06});
const tP=P("t-2","Poffenberger"), tE=P("t-2","an empty"), tI=P("t-2","I had"), tFh=P("t-2","A farmhand"), tA=P("t-2","Alex"), tTh=P("t-2","They had"), tN=P("t-2","at night");
D.place(PF,{t:tP}); D.pin(PF,"brass",{t:tP,k:1.5,until:t3-.4,id:"pin-poffenberger"}); D.place(PF,{hide:t3-.4});

D.quote(tI,tFh-.3,{text:'“<span class="mq">I had nothing left.</span> <span class="mq">I lived on army crackers</span> <span class="mq">that I found on the battlefield</span> <span class="mq">for five days.</span>”',by:"JOSEPH POFFENBERGER",left:850,top:400,width:850,size:76,id:"quote-poffenberger"});
MARKQ([[tI,1.0,"mark-nothing-left"],[P("t-2","I lived"),1.6,"mark-army-crackers"],[P("t-2","that I"),1.4,"mark-on-the-battlefield"],[P("t-2","for five"),1.0,"mark-five-days"]]);
D.slip(tA,tTh-.35,"ALEX DAVIS, FARMHAND",{sub:"Remembered later",right:200,top:420,size:56});
D.quote(tTh,t3-.35,{text:'“… we had to <span class="mq">shut the house up</span> just as tight as we could <span class="mq">at night</span> <span class="mq">to keep out that odor.</span>”',by:"ALEX DAVIS, REMEMBERED LATER",left:850,top:400,width:850,size:76,id:"quote-davis"});
MARKQ([[P("t-2","shut the"),1.1,"mark-shut-the-house"],[tN,.5,"mark-at-night"],[P("t-2","to keep"),1.0,"mark-keep-out"]]);
D.night(tN-.4,true,1.4); D.night(t3-.6,false,1.4);
/* ---- t-3 the Mumma farm ---- */
const tBu=P("t-3","burned"), tMo=P("t-3","morning"), tCo=P("t-3","Confederate"), tAs=P("t-3","asked"), tRe=P("t-3","refused"), tPa=P("t-3","It paid"), tUa=P("t-3","Union army"), tNb=P("t-3","not for"), tMr=P("t-3","More than"), tHu=P("t-3","a hundred"), tDc=P("t-3","decades"), tNv=P("t-3","never paid");
D.to(MF,t3-.5,2.0,1.35,{dx:-420,dy:250,tilt:10,rot:0}); D.drift(t3+1.6,16.5,{push:.05});
D.place(MF,{t:P("t-3","Mumma")}); D.place(MF,{hide:tMr-.2});
const scorch=D.unit("red",MF,{hidden:true}); scorch.b.className=""; scorch.b.style.cssText="position:absolute;left:-30px;top:-20px;width:60px;height:40px;border-radius:50%;background:radial-gradient(ellipse,rgba(12,7,3,.92) 18%,rgba(30,16,6,.6) 48%,rgba(30,16,6,0) 72%);opacity:0"; scorch.op.to(tBu,.5,1).to(tMr-.2,.3,0);
ARMY("red",[[1090,860],[1170,800],[1240,745],[1268,690]],3,t3+.6,tAs-t3-.4,tAs+.4,{noroad:1,k:.7}); ARMY("blue",[[1560,560],[1480,610],[1400,655],[1365,690]],3,t3+.8,tAs-t3-.4,tAs+.4,{noroad:1,k:.7}); D.torch(MF,tBu-.2,tAs+.6,{fade:.5,scale:.7,swell:tCo}); D.land("the-house-burns",tBu,"fire glow at the farm, a scorched spot stays");
D.date(tMo,"17 SEPTEMBER 1862");
D.slip(tCo,tAs-.3,"ON A CONFEDERATE ORDER",{right:110,top:260,size:54});
D.date(tAs-.3,null);      // the claim, the refusal and the rule are years later: no date over them
D.slip(tAs,tMr-.3,"THE MUMMAS’ CLAIM",{right:110,top:110,size:60}); D.slip(tRe,tMr-.3,"REFUSED",{right:110,top:230,size:78,ox:true,mode:"slam"});
D.slip(P("t-3","battle",2),tMr-.3,"DESTROYED IN BATTLE: NOT PAID",{right:110,top:530,size:46,ox:true});
D.cam(tMr-.5,2.6,{x:1420,y:830,s:.62,tilt:16,rot:-.8}); D.drift(tMr+2.1,7,{push:.05});
D.num(tHu,t4-.35,{n:"150+",caption:"CLAIMS FILED",right:140,top:190,size:220,id:"150-claims"});
D.slip(tNv,t4-.35,"SOME WERE NEVER PAID",{right:140,top:690,size:54,ox:true});
/* ---- t-4 the sickness ---- */
const tLe=P("t-4","ledger"), tDo=P("t-4","doubling"), tLa=P("t-4","late October"), tRo=P("t-4","Roulette"), tCm=P("t-4","Carrie"), tDi=P("t-4","died"), tHm=P("t-4","How many"), tNr=P("t-4","no record");
D.to(S,t4-.4,2.2,1.2,{dx:-330,dy:60,tilt:11,rot:0}); D.drift(t4+1.9,6,{push:.04});

const led=D.tally(tLe,tRo-.35,{h:"A DOCTOR’S LEDGER<br>PATIENTS A DAY",n:7,h2:"MORE THAN<br>DOUBLE",t2:tDo,n2:16,groups:[[16,tDo+.1]],right:150,top:200,id:"ledger"}); led.el.querySelectorAll(".nine s").forEach(e=>{ e.style.marginRight="0"; });
D.date(t4,"1862"); D.date(tLa,"OCTOBER 1862"); ARMY("blue",[[1330,915],[1250,960],[1230,1060],[1260,1180],[1300,1330],[1330,1480]],4,t4-.3,tRo-t4+3.4,tRo+3.4,{k:.8,id:"the-armies-move-on"});
D.to(RF,tRo-.6,2.0,1.35,{dx:-420,dy:220,tilt:10,rot:0}); D.drift(tRo+1.5,5.6,{push:.04});
D.place(RF,{t:tRo}); D.pin(RF,"brass",{t:tRo,k:1.5,until:t5-.3,id:"pin-roulette"}); D.place(RF,{hide:t5-.3});
{ const dr=wagon([1240,850],tRo-.2,{k:.6,until:tHm-.35}); D.move(dr,[[1262,800],[1300,745],[1352,722]],tRo,tDi-tRo,"sine.inOut"); }   // the doctor drives out to the farm
D.slip(tCm,tHm-.35,"CARRIE MAY ROULETTE",{sub:"Not yet two years old",right:110,top:180,size:56}); D.slip(tDi,tHm-.35,"DIED OF TYPHOID THAT MONTH",{right:110,top:380,size:46,ox:true});
D.cam(tHm-.4,2.4,{x:1400,y:880,s:.85,tilt:13,rot:-.4}); D.drift(tHm+2,4.6,{push:.05});
D.line(P("t-4","How"),tNr-.35,"HOW MANY?",{top:800,size:64}); D.line(tNr,t5-.3,"NO RECORD WE HAVE FOUND CAN SAY",{top:800,size:54,ox:true});
/* ---- t-5 the letter ---- */
const tLt=P("t-5","letter"), tRc=P("t-5","reached"), tPo=P("t-5","post office"), tOn=P("t-5","one of"), tMh=P("t-5","Mumma house"), tSm=P("t-5","Samuel"), tSo=P("t-5","a son"), tAt=P("t-5","As to"), tTo=P("t-5","The town"), tDe=P("t-5","decades"), tSw=P("t-5","So what"), wEnd=P("t-5","bought")+.7;
D.date(P("t-5","later"),"1906");
D.cam(t5-.4,2.4,{x:1320,y:930,s:1.0,tilt:12,rot:-.2}); D.drift(t5+2.1,20.5,{push:.06}); GOON(P("t-5","Samuel")-.3,2.8,-20,-20,1.1);
const env=D.unit("blue",[1290,1290],{hidden:true}); env.b.className=""; env.b.style.cssText="position:absolute;left:-34px;top:-22px;width:68px;height:44px;box-sizing:border-box;border:1px solid #8b7448;border-radius:2px;background:linear-gradient(to top right,rgba(0,0,0,0) 48.6%,#9a8455 49%,#9a8455 51%,rgba(0,0,0,0) 51.4%) 0 0/50% 60% no-repeat,linear-gradient(to top left,rgba(0,0,0,0) 48.6%,#9a8455 49%,#9a8455 51%,rgba(0,0,0,0) 51.4%) 100% 0/50% 60% no-repeat,linear-gradient(175deg,#f6eedb,#e0cfa8);box-shadow:3px 5px 8px rgba(0,0,0,.55);opacity:0";
env.b.style.backgroundImage="linear-gradient(to top right,rgba(0,0,0,0) 48%,#9a8455 49%,#9a8455 51%,rgba(0,0,0,0) 52%),linear-gradient(to bottom right,rgba(0,0,0,0) 48%,#9a8455 49%,#9a8455 51%,rgba(0,0,0,0) 52%),linear-gradient(175deg,#f6eedb,#e0cfa8)"; env.b.style.backgroundSize="50% 62%,50% 62%,100% 100%"; env.b.style.backgroundPosition="100% 0,0 0,0 0";
env.op.to(tLt,.13,1).to(tTo-.4,.3,0); D.move(env,[[1235,1160],[1215,1030],[1199,966]],tLt,tPo-tLt,"sine.inOut"); D.move(env,[[1215,1030],[1235,1160],[1290,1330]],P("t-5","He wrote"),4.2,"sine.inOut"); D.land("the-answer-goes-back",P("t-5","He wrote"),"the letter goes back down the road"); D.land("a-letter-sets-off",tLt,"a letter travels to the town");
D.slip(tPo,tSm-.35,"SHARPSBURG POST OFFICE",{right:110,top:180,size:54}); D.slip(tOn,tSm-.35,"FROM ONE OF THE CONFEDERATES",{sub:"who had burned the house",right:110,top:310,size:46});
D.place(MF,{t:tMh,id:"place-mumma-again"}); D.place(MF,{hide:tAt-.35});
D.slip(tSm,tAt-.35,"SAMUEL MUMMA",{sub:"Postmaster",right:110,top:180,size:62}); 
D.quote(tAt,tTo-.3,{text:'“<span class="mq">As to your burning our house,</span> <span class="mq">we know that in doing so,</span> <em class="mq">you were carrying out orders.</em>”',by:"SAMUEL MUMMA JR., 1906",left:460,top:330,width:1000,size:84,id:"quote-mumma"});
MARKQ([[tAt,1.6,"mark-burning-our-house"],[P("t-5","we know"),1.4,"mark-we-know"],[P("t-5","you were"),1.5,"mark-carrying-out-orders"]]);
D.cam(tTo-.3,3.6,{x:1440,y:840,s:.39,tilt:22,rot:-1.4}); D.drift(tTo+3.3,5,{push:.03});
D.line(P("t-5","what had"),wEnd-.3,"WHAT HAD THE DAY BOUGHT?",{top:800,size:58});
D.date(wEnd,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER 7",kickerT:wEnd+.15,title:"FIVE DAYS LATER",size:140,darkFrom:wEnd-.3,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
