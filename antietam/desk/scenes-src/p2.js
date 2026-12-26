/* p2 = chapter 5, second half: p-2..p-4 on the home sheet (Brady's gallery, the Times, Holmes); ends on the CHAPTER 6 card. Pictures of the dead: ONE small plate, 3.5 s. */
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
const S="sharpsburg", NY=[2661,262];      // New York City by the sheet's own projection (40.71 N, 74.00 W); the harbour is painted there
D.init({start:{x:1500,y:800,s:.44,tilt:19,rot:-1.2}});
off("harpers_ferry","frederick","hagerstown","washington","baltimore","harrisburg");
nameClear(150); ringOn(S,{w:120,h:84});
/* ---- p-2 the gallery ---- */
const o1=P("p-2","October"), tPi=P("p-2","pictures"), tGa=P("p-2","gallery"), tBr=P("p-2","Broadway"), tUn=P("p-2","under his"), tPl=P("p-2","placard"), tDe=P("p-2","The Dead"), tFi=P("p-2","For the first"), tPh=P("p-2","photographs"), t3=P("p-3","The New");
D.date(o1,"OCTOBER 1862");
D.cam(.9,2.6,{x:1960,y:640,s:.5,tilt:17,rot:-1}); D.drift(3.6,7.4,{push:.05});
D.thread([S,[1700,700],[2250,430],NY],tPi,1.2,{colour:"blue",until:tFi-.2}); D.land("thread-to-new-york",tPi,"the thread sets off");
D.pin(NY,"blue",{t:tGa,k:1.6,until:tFi-.2,id:"pin-gallery"});
D.tag(NY,"NEW YORK",{t:tGa,dx:-420,dy:-34,size:46,rot:0,until:tPl-.3});
D.slip(tBr,tPl-.3,"BRADY’S GALLERY, BROADWAY",{right:110,top:430,size:52}); D.slip(tUn,tPl-.3,"UNDER HIS OWN NAME",{right:110,top:560,size:52,ox:true});
D.slip(tPl,tDe-.4,"A PLACARD AT THE DOOR",{left:560,top:470,size:54});
D.quote(tDe,tFi-.4,{text:"The Dead of Antietam",by:"THE PLACARD AT BRADY’S DOOR",left:380,top:360,width:1000,size:112,id:"placard"});
D.cam(tFi-.5,2.6,{x:1540,y:830,s:.66,tilt:15,rot:-.7}); D.drift(tFi+2.2,4.6,{push:.04});
D.slip(P("p-2","first time"),t3-.5,"FOR THE FIRST TIME",{left:110,bottom:130,size:58});
D.slip(P("p-2","their own"),t3-.5,"THEIR OWN DEAD",{left:110,bottom:250,size:58,ox:true});
D.picture(tPh,P("p-2","battlefield")+.7,{img:"dead_wide_loc_2018671462_dunker_church.jpg",cap:"THE DUNKER CHURCH",credit:"A. Gardner, 1862 · Library of Congress",w:520,h:380,focus:"70% 45%",right:150,top:210,kenburns:{from:[1.26,-6,0],to:[1.24,-6,0]}});
/* ---- p-3 the Times ---- */
const NYT={img:"doc_nyt_brady_p5.jpg",pageW:7056,pageH:9776,xh:20,pitch:46.5};
const tTi=P("p-3","Times"), tCa=P("p-3","Then came"), tIf=P("p-3","If he"), t4=P("p-4","Doctor");
D.cam(t3-.2,2.4,{x:1700,y:760,s:.5,tilt:17,rot:-1}); D.drift(t3+2.3,19,{push:.05});
D.date(P("p-3","New York")+0,"20 OCTOBER 1862");
CAP(D.doc(tTi,t4-.35,Object.assign({full:true,hold:1.1,w:1800,h:470,crop:[2301,2262],scrollTo:[{t:tCa+.5,dur:1.3,y:4272}],cap:"The New York Times, 20 October 1862, page 5",id:"doc-times",marks:[
  {rect:[2808,2404,504,46],t:P("p-3","We see"),dur:1.4,id:"mark-we-see"},{rect:[2350,2452,436,46],t:P("p-3","paper"),dur:1.2,id:"mark-paper-at-breakfast"},{rect:[2800,2452,512,46],t:P("p-3","but dismiss"),dur:1.3,id:"mark-dismiss"},{rect:[2350,2497,292,46],t:P("p-3","with the"),dur:.9,id:"mark-coffee"},
  {rect:[3215,4325,97,44],t:tIf,dur:.25,id:"mark-if-he"},{rect:[2350,4371,962,44],t:P("p-3","has not"),dur:2.8,id:"mark-door-yards"},{rect:[2350,4418,505,44],t:P("p-3","and along"),dur:1.0,id:"mark-streets"},{rect:[2862,4418,450,44],t:P("p-3","He has done"),dur:.8,id:"mark-he-has-done"},{rect:[2350,4465,205,42],t:P("p-3","very like"),dur:.9,id:"mark-very-like-it"}]},NYT)),tTi+1.4);
D.slip(P("p-3","still quoted"),t4-.35,"STILL QUOTED",{right:110,top:150,size:56});
/* ---- p-4 Holmes ---- */
const tCd=P("p-4","the captain's"), tFd=P("p-4","field"), tLo=P("p-4","looked"), tHe=P("p-4","he buried"), tTp=P("p-4","The pictures"), tNY=P("p-4","New York"), tGr=P("p-4","graves"), tAr=P("p-4","army"), tSh=P("p-4","Sharpsburg"), wEnd=tSh+.8;
D.date(t4-.3,null); D.date(P("p-4","wrote"),"JULY 1863");
D.to(S,t4-.3,2.2,.8,{dx:-420,dy:-120,tilt:13,rot:-.4}); D.drift(t4+2,12,{push:.05});
D.banner([1500,900],{side:"blue",name:"Dr. Holmes",portrait:"holmes_sr_head.png",pennant:null,t:P("p-4","Holmes"),until:tLo-.35,k:1.6,dy:120});
D.slip(tCd,tLo-.35,"THE CAPTAIN’S FATHER",{right:110,top:440,size:48}); D.ring(S,tFd,{w:150,h:104,until:tLo+.4,id:"ring-that-field"});
CAP(D.doc(tLo,tTp-.4,{img:"doc_holmes_sunbeam_p12.jpg",pageW:2124,pageH:3444,xh:17.5,pitch:48.5,full:true,hold:1.9,w:1500,h:560,crop:[385,820],cap:"O. W. Holmes, The Atlantic Monthly, July 1863",id:"doc-sunbeam",marks:[
  {rect:[1065,868,48,40],t:tHe,dur:.12,id:"mark-we"},{rect:[420,914,692,40],t:P("p-4","buried them"),dur:1.5,id:"mark-buried-them"},{rect:[420,963,692,40],t:P("p-4","as he would"),dur:.9,id:"mark-as-we-would"},{rect:[420,1011,692,40],t:P("p-4","the dead they"),dur:1.5,id:"mark-the-dead"},{rect:[420,1059,200,40],t:P("p-4","represented"),dur:.5,id:"mark-represented"}]}),tLo+2.2);
D.cam(tTp-.6,2.0,{x:1960,y:620,s:.5,tilt:17,rot:-1}); D.thread([S,[1700,700],[2250,430],NY],P("p-4","pictures",2),1.2,{colour:"blue",until:tGr-.3});
D.date(tTp-.3+.3,"OCTOBER 1862");
D.tag(NY,"NEW YORK",{t:tNY,dx:-420,dy:-34,size:46,rot:0,until:tGr-.4,id:"new-york-again"});
D.to(S,tGr-.5,2.3,1.4,{dx:0,dy:-60,tilt:9,rot:0}); D.drift(tGr+1.9,4,{push:.05});
D.place(S).nm.to(tGr-.3,.25,0);
[[1262,828],[1274,814],[1288,824],[1304,812],[1320,826]].forEach((p,i)=>GRAVE(i%2?"red":"blue",p,tGr+.06*i)); D.land("graves-by-the-ring",tGr,"small head-boards come up round the ring");
BX("blue",[1350,834],tAr,"the-army"); BX("blue",[1350,868],tAr+.12); BX("blue",[1302,887],tAr+.24);      // round the ring, clear of Harpers Ferry and Frederick
D.tag(S,"SHARPSBURG",{t:tSh,dx:-555,dy:-34,size:50,rot:0,until:wEnd-.25});      // against the ring, on its left; the printed name steps aside for it
D.date(wEnd,null);
D.chapter(wEnd+.5,{kicker:"CHAPTER 6",kickerT:wEnd+.15,title:"A TOWN OF<br>THIRTEEN HUNDRED",size:120,darkFrom:wEnd-.3,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
