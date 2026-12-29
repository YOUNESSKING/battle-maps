/* SKELETON: scene f2 of the first film (Kings Mountain #30). Copy it, keep its structure, change ALL its content (skeletons/README.md). Its facts, places and names are not this film's. */
/* f2 = chapter 1, second half: f-5..f-8 on the carolinas sheet; ends on the CHAPTER TWO card with the camera on the ridge. */
const P=(k,s,n)=>{ try{ return D.P("DESK: "+k,s,n); }catch(e){ return D.P(k,s,n); } }, W=P, KM="kings_mountain";
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, start:{x:880,y:275,s:1.2,tilt:10,rot:0}, breathe:false, pages:[["doc_draper_p204.jpg",-760,-520,7],["doc_draper_p177.jpg",-520,2260,5],["doc_draper_p169.jpg",-1760,1180,-4]]});
const FERG="ferguson_head.png", ABOUT='<span style="display:block;font-size:58px;letter-spacing:10px;line-height:1.1">ABOUT</span>';
D.date(0,"SEPTEMBER 1780");
for(const k of ["sycamore_shoals","bethabara","cowpens","winnsboro","river_catawba","river_broad","camden","ninety_six","blue_ridge"]) D.place(k).nm.v0=0;   // 2j: five names are printed; the others land on their word or stay hidden
const CAP=(d,t0)=>{ const c=d.el.querySelector(".cap"); c.style.lineHeight="1.1"; D.always(t=>{ const v=t0!=null&&t<t0+1.3?"34px":"50px"; if(c.__v!==v){ c.__v=v; c.style.fontSize=v; } }); return d; };   // the source line at phone size (small only while the whole page is shown)
/* the 2h colours must survive the night: each box is drawn again above the night, torch and rain layers, as strong as the night is */
const lift=(u)=>{ const e=document.createElement("div"); e.className=u.b.className; e.style.margin="0"; e.style.transformOrigin="0 0"; e.style.left=e.style.top="0"; const l=document.querySelector("#scr"); l.insertBefore(e,l.firstChild); e.style.filter="brightness(.88)";
  D.always(t=>{ const o=(+u.b.style.opacity)*Math.min(1,D.nightT.at(t)/.5); e.style.opacity=o.toFixed(3); if(o<=0) return; const b=u.b.getBoundingClientRect(); e.style.transform=`translate(${b.left.toFixed(2)}px,${b.top.toFixed(2)}px) scale(${(b.width/54).toFixed(4)},${(b.height/36).toFixed(4)})`; }); return u; };

/* ---- f-5 the muster ---- */
/* boxes set down side by side land without the big swing of the kit's hit (1.9x and from above), which would lie over the neighbour for 3-8 frames: only a small press */
const flat=u=>{ const s=u.sc, p=u.pos, e=t=>u.dt!=null&&t<u.dt?1-Math.pow(Math.max(0,Math.min(1,(t-u.dt+.26)/.26)),3):0; u.sc={at:t=>s.at(t)*(1+.02*e(t))/(1+.9*e(t)),to:(...a)=>s.to(...a)}; u.pos=t=>{ const q=p(t), k=e(t); if(!k) return q; const c=D.camAt(t); return [q[0],q[1]+45*k/(c.s*Math.cos(c.tilt*Math.PI/180))]; }; return u; };
/* no two boxes ever touch: a box stands on its road at the nearest place behind the one ahead that leaves both free ON SCREEN (WB x HB px = a box and a little air), whatever the zoom or the view */
const WB=115, HB=70, c01=v=>Math.max(0,Math.min(1,v)), onScr=(q,t)=>{ if(D.toScreen) return D.toScreen([q[0]/2,q[1]/2]); const c=D.camAt(t); return [(q[0]-c.x)*c.s,(q[1]-c.y)*c.s*Math.cos(c.tilt*Math.PI/180)]; };
const behind=(path,s,q,t,m)=>{ const free=v=>{ const a=onScr(path.at(v),t); return Math.max(Math.abs(a[0]-q[0])/WB,Math.abs(a[1]-q[1])/HB)>=m; }; if(m<=0||free(s)) return s; let d=6; while(!free(s-d)){ d+=6; if(d>s+6) return -1; } let a=d-6, b=d; for(let i=0;i<9;i++){ const c=(a+b)/2; if(free(s-c)) b=c; else a=c; } return s-b; };
/* the same without any leap in a bend: follow(s) <= behind(s), and a box never goes more than 1.35 times as fast as the one ahead */
const FOLLOW=(path)=>{ const m={t:null}; return (s,t)=>{ if(m.t!==t){ m.t=t; m.f=new Map(); } const G=14, f=k=>{ let v=m.f.get(k); if(v==null){ const u=k*G; v=u<=0?-1:behind(path,Math.min(u,path.L),onScr(path.at(u),t),t,1)+Math.max(0,u-path.L); m.f.set(k,v); } return v; }; const k0=Math.floor(s/G); let r=s<=0?-1:behind(path,Math.min(s,path.L),onScr(path.at(s),t),t,1)+Math.max(0,s-path.L); for(let k=k0-32;k<=k0+33;k++){ const v=f(k)+1.35*Math.abs(s-k*G); if(v<r) r=v; } return Math.max(-1,r); }; };
/* a column on a road: lead = the first box's way along it; every box keeps clear of the one ahead and shows once it is on the road; edge = where they go out */
const FILE=(P,units,lead,t0,edge)=>{ const FO=FOLLOW(P), m={t:null}; const at=t=>{ if(m.t===t) return m.s; const s=[lead.at(t)]; for(let i=1;i<units.length;i++) s.push(s[i-1]<=0?-1:FO(s[i-1],t)); m.t=t; m.s=s; return s; }; units.forEach((u,i)=>{ const o=u.op; u.pos=t=>P.at(Math.max(0,at(t)[i])); o.v0=1; u.op={at:t=>o.at(t)*c01((t-t0)/.2)*(i?c01(at(t)[i]/40):1)*(edge?c01((edge-at(t)[i])/60):1),to:(...a)=>o.to(...a)}; }); };
const om=[[1080,290],[1010,360],[860,405],[720,265],[1150,385]].map(p=>D.unit("blue",p)), uC=lift(D.unit("red",[1422,925])), uF=lift(D.unit("red",[1010,832]));
const tJo=P("f-5","John Sevier"), t25=P("f-5","twenty-fifth"), tSy=P("f-5","Sycamore Shoals"), tGa=P("f-5","riflemen gathered"), n1=P("f-5","two hundred"), n2=P("f-5","two hundred",2), n3=P("f-5","four hundred"), tWi=P("f-5","William Campbell"), n4=P("f-5","a hundred and sixty"), tNoU=P("f-5","no uniforms"), t6=P("f-6","In four days");
const RY=460, uS=D.unit("blue",[925,205],{hidden:true}), uV=D.unit("blue",[790,385],{hidden:true});
D.banner(uS,{side:"blue",name:"Shelby",portrait:"shelby_head.png",pennant:null,t:P("f-5","Shelby rode")+2/30,until:t6-.4,k:1.25});
D.banner(uV,{side:"blue",name:"Sevier",portrait:"sevier_head.png",pennant:null,t:tJo,until:t6-.4,k:1.25});
D.thread([[925,205],[965,290],[925,370]],P("f-5","rode"),1.7,{colour:"blue",until:t25+.3}); D.move(uS,[[965,290],[925,370]],P("f-5","rode"),1.7);
D.hide(om,t25,.8);   // the scattered men leave; the counted units are set down at the muster
D.date(t25,"25 SEPTEMBER 1780");
D.cam(t25-.4,2.0,{x:905,y:345,s:1.4,tilt:8,rot:0}); D.drift(t25+1.7,19,{push:.05});
D.move(uS,[[800,RY]],t25,1.5); D.move(uV,[[695,RY]],t25,1.5);   // the pin of the shoals stands free between Shelby and Campbell
const SY=D.place("sycamore_shoals"); /* on its word the printed lettering lands, above the pin; never before */
const syT=D.tag("sycamore_shoals",'<img alt="" style="width:684px;display:block">',{t:tSy+1/30,dx:-342,dy:-262,rot:0,until:t6+.6,id:"name-sycamore-shoals"}); syT.c.querySelector("img").src=SY.lb.getAttribute("src"); Object.assign(syT.c.style,{background:"none",boxShadow:"none",padding:"0"});
const WT=D.place("river_watauga",{name:W("f-5","Watauga")}); WT.nm.to(n3-.6,.4,0);
D.pin("sycamore_shoals","blue",{t:tSy,k:1.6,until:t6+1,id:"pin-sycamore"});
const uB=D.unit("blue",[970,RY],{t:n3,id:"campbell-400"}), uM=D.unit("blue",[1072,RY],{t:n4,id:"refugees-160"}); D.drop(uS,n1,{id:"shelby-240"}); D.drop(uV,n2,{id:"sevier-240"});
const T5=[[uS,"240",n1],[uV,"240",n2],[uB,"400",n3],[uM,"160",n4]].map(([u,s,t],i)=>D.tag(u,s,{t,dx:-68,dy:38,size:50,rot:0,until:t6-.4,id:"men-"+s+"-"+i}));
D.banner(uB,{side:"blue",name:"Campbell",portrait:null,pennant:null,t:tWi,until:t6-.4,k:1.25});
D.slip(P("f-5","and a hundred"),tNoU-.4,"NO LIKENESS OF HIM IS KNOWN",{right:110,top:84,size:42});
const R={right:110,size:52}; D.slip(tNoU,t6-.4,"NO UNIFORMS",Object.assign({top:130},R)); D.slip(P("f-5","no pay"),t6-.4,"NO PAY",Object.assign({top:232},R)); D.slip(P("f-5","no orders"),t6-.4,"NO ORDERS",Object.assign({top:334},R));

/* ---- f-6 over the mountains ---- */
const tTop=P("f-6","At the top"), tVi=P("f-6","a Virginian"), tCo=P("f-6","covered with"), tTwo=P("f-6","Two men"), tRo=P("f-6","rode ahead"), tFar=P("f-6","the far side"), t350=P("f-6","three hundred"), tNC=P("f-6","North Carolinians"), tJn=P("f-6","joined"), tFi=P("f-6","five colonels"), tNg=P("f-6","no general"), tCa=P("f-6","Campbell"), tCm=P("f-6","command"), t7=P("f-7","Ferguson knew");
const R0=[[690,395],[760,372],[830,350],[894,335]], R1=[[[894,335],[915,365],[966,418]],[[966,418],[974,480],[968,541],[1000,560],[1045,552]]];
D.hide([uS,uV,uB,uM],t6+.1,.5);
const col=D.column(["b","b","b","b","b"],[R0,...R1],{t:t6+.1,stagger:.12}), G0=col.P.ends[0], G1=col.P.ends[1], GL=col.P.L, LD=D.track(G0); FILE(col.P,col.units,LD,t6+.1);   // the five stand one behind the other before they set off
 D.thread(R1,t6+.3,11.6,{colour:"blue",until:t7+.3,ease:"none"});
LD.to(t6+.2,2.5,G1,"power1.inOut").to(tTop+.1,5.2,G1+.14*(GL-G0),"none").to(tRo+.3,3.4,GL,"power1.inOut");
D.cam(t6-.2,2.4,{x:985,y:520,s:1.15,tilt:11,rot:-.3}); D.drift(t6+2.2,5.2,{push:.05});
D.date(tTop,"27 SEPTEMBER 1780");
D.snow(P("f-6","the ground"),tRo+.9);
CAP(D.doc(tVi,tTwo-.2,{img:"doc_draper_p177.jpg",xh:33,pitch:88,lines:4,textR:2240,cap:"Ensign Robert Campbell’s diary, 1780 · Draper (1881)",marks:[{rect:[766,2056,1264,82],t:tCo,dur:2.2,id:"mark-snow"}]}));
const des=[[1072,440],[1130,470]].map((p,i)=>flat(D.unit("blue",p,{k:.75,t:tTwo+.2*i,id:i?null:"two-deserters"})));
D.tag(des[1],"TWO DESERTERS",{t:P("f-6","deserted"),dx:45,dy:-30,size:42,rot:0,until:tFar-.1});
D.move(des[0],[[1090,540],[1100,640],[1070,765]],tRo,2.6); D.move(des[1],[[1155,560],[1170,650],[1150,775]],tRo,2.6); D.hide(des,tFar+.4,.4);
D.cam(tFar-.8,2.0,{x:1120,y:590,s:1.05,tilt:12,rot:-.3}); D.drift(tFar+1.3,11,{push:.05});
D.date(tFar,"30 SEPTEMBER 1780"); D.pin("quaker_meadows","blue",{t:W("f-6","far"),k:1.4,until:t7-.3,id:"pin-quaker-meadows"});
D.num(t350,P("f-6","There were")-.2,{n:"350",caption:"NORTH CAROLINIANS",right:110,top:110,size:180,id:"350-men"});
const nc=[[1330,540],[1400,600],[1330,660]].map((p,i)=>flat(D.unit("blue",p,{t:tNC+.15*i,id:i?null:"nc-men"}))); [[1125,545],[1195,510],[1195,585]].forEach((p,i)=>D.move(nc[i],[p],tJn-.3,1.5));
D.slip(tFi,tCa-.3,"FIVE COLONELS",{right:110,bottom:250,size:56}); D.slip(tNg,tCa-.3,"NO GENERAL",{right:110,bottom:130,size:56,ox:true});
D.banner([1300,672],{side:"blue",name:"Campbell",portrait:null,pennant:null,t:tCa,until:t7+.5,k:1.3,id:"banner-campbell-2"});
D.slip(P("f-6","the only"),t7+.5,"THE ONLY VIRGINIAN",{right:110,bottom:250,size:50}); D.slip(tCm,t7+.5,"TO COMMAND",{right:110,bottom:130,size:56});

/* ---- f-7 Ferguson: the proclamation, the ridge, the letter ---- */
const t1o=P("f-7","first of October"), tMn=P("f-7","the men of"), m1=P("f-7","If you choose"), m2=P("f-7","set of mongrels"), m3=P("f-7","their backs"), m4=P("f-7","them",1), tThen=P("f-7","Then he"), tStop=P("f-7","stopped about"), t35=P("f-7","about thirty-five"), tRid=P("f-7","ridge"), tSix=P("f-7","sixth"), tQ=P("f-7","I have taken"), t8=P("f-8","That same");
const oF={side:"red",name:"Ferguson",portrait:FERG,t:t7,until:tQ+6.0,k:1.3}, xF=D.track(175).to(tThen+.1,1.6,0,"sine.inOut"); D.always(t=>{ oF.dx=xF.at(t); }); D.banner(uF,oF);   // beside his box while Gilbert Town is behind it, over the box once he marches
D.to([1010,832],t7+.2,1.9,.9,{dx:-80,dy:-88}); D.drift(t7+2.1,16.6,{push:.05});
D.hide(col.units.concat(nc),t7+.4,.6);
D.date(t1o,"1 OCTOBER 1780");
CAP(D.doc(tMn,tThen-.2,{img:"doc_draper_p204.jpg",full:true,hold:.9,xh:33,pitch:88,scale:.905,w:1840,h:398,crop:[402,2032],cap:"Ferguson’s proclamation, 1 October 1780 · Draper (1881)",
  marks:[{rect:[426,2128,1987,84],t:m1,dur:2.5,id:"mark-degraded"},{rect:[425,2218,1988,84],t:m2,dur:3.7,id:"mark-mongrels"},{rect:[424,2308,1990,84],t:m3,dur:3.2,id:"mark-real-men"},{rect:[425,2398,194,70],t:P("f-7","protect them")+.3,dur:.3,id:"mark-them"}]}),tMn);
D.move(uF,[[1050,798],[1160,801],[1226,818],KM],tThen+.1,tStop-tThen-.1); D.cam(tThen-.3,2.8,{x:1210,y:810,s:.85,tilt:13,rot:-.4}); D.drift(tThen+2.6,5.2,{push:.05});
D.thread([KM,[1238,822],[1300,797],[1352,822]],t35-.2,1.5,{until:tQ-.4}); D.tag([1290,740],"ABOUT 35 MILES",{t:t35,dx:0,dy:-60,size:46,rot:0,until:tQ-.4,id:"35-miles"});
D.tag(KM,"KINGS MOUNTAIN",{t:tRid,dx:-410,dy:52,size:50,rot:0,until:tQ-.4});
D.date(tSix,"6 OCTOBER 1780"); for(const k of ["charlotte","gilbert_town"]) D.place(k).nm.to(tSix+.4,.4,0);   // the quote card would cross them
D.to(KM,tSix+.5,1.9,.95,{dx:-600,dy:300}); D.drift(tSix+2.5,6.1,{push:.04});
/* the marker runs over the words of a quote card as they are spoken: [selector order = list order], t, duration */
const MARKQ=(list)=>[...document.querySelectorAll(".mq")].forEach((e,i)=>{ const [t,d,id]=list[i]; e.style.background="linear-gradient(rgba(255,205,40,.55),rgba(255,205,40,.55)) no-repeat 0 60%/0% 86%"; D.always(q=>{ const k=(100*Math.max(0,Math.min(1,(q-t)/d))).toFixed(2); if(e.__k!==k){ e.__k=k; e.style.backgroundSize=k+"% 86%"; } }); D.land(id,t,"marker starts"); });
D.quote(tQ,t8-.3,{text:'“I arrived today at King mountain &amp; <span class="mq">have taken a post </span><span class="mq">where I do not think </span><span class="mq">I can be </span><em class="mq">forced by a stronger enemy</em> <span class="mq">than that against us.</span>”',by:"FERGUSON TO CORNWALLIS<br>6 OCTOBER 1780",left:660,top:180,width:980,size:72,id:"quote-ferguson-post"});
MARKQ([[P("f-7","have taken"),.75,"mark-taken-a-post"],[P("f-7","where I"),1.0,"mark-do-not-think"],[P("f-7","I can be"),.45,"mark-i-can-be"],[P("f-7","forced by"),1.55,"mark-forced"],[P("f-7","than that"),1.35,"mark-than-that"]]); D.ring(KM,P("f-7","forced"),{w:240,h:150,until:t8-.3,id:"ring-his-post"});

/* ---- f-8 the night ride ---- */
const tEv=P("f-8","evening"), tCp=P("f-8","Cowpens"), tPi=P("f-8","colonels picked"), t9=P("f-8","about nine"), tRd=P("f-8","rode all"), tAl=P("f-8","all night"), tRn=P("f-8","through the"), tSu=P("f-8","sunrise"), tFo=P("f-8","forded"), tBr=P("f-8","Broad River"), tAf=P("f-8","By the"), t7o=P("f-8","seventh of October"), tFt=P("f-8","at the foot"), tFr=P("f-8","Ferguson's ridge"), tWh=P("f-8","What happened"), tHr=P("f-8","about one hour"), tWa=P("f-8","Watch how"), tEvy=P("f-8","Everything after"), tLa=P("f-8","those last"), wEnd=P("f-8","minutes")+.65;
D.night(t8-.2,true,1.8); D.to("cowpens",t8-.2,2.1,1.3,{dx:-250,dy:40,tilt:8,rot:0}); D.drift(t8+2,4.6,{push:.06});
D.time(tEv,"EVENING"); D.slip(tCp,tRd-.1,"THE COWPENS",{left:100,top:372,rot:-1,size:54});   /* a paper slip above the night layer: the printed name goes dark in the lamp glow */ D.pin("cowpens","blue",{t:tCp,k:1.6,until:tSu-.4,id:"pin-cowpens"}); D.torch("cowpens",tCp,tAl+1,{});
const pk=[[942,948],[994,962],[1046,966],[1098,956]].map((p,i)=>lift(flat(D.unit("blue",p,{type:"cavalry",t:tPi+.15*i,id:i?null:"picked-men"}))));
D.num(t9,tAl-.1,{n:ABOUT+"900",caption:"PICKED RIFLEMEN",right:110,top:110,size:180,id:"about-900"});
/* the ride: four mounted boxes one behind the other, by distance along the road */
const RP=D.path([[900,925],[1000,958],[1098,956],[1120,926],[1146,889],[1163,884],[1178,890]]), SS=D.track(0), GAP=135; const L0=(()=>{ let best=0,bd=1e9; for(let q=0;q<=400;q++){ const s=RP.L*q/400,p=RP.at(s),d=Math.hypot(p[0]-2196,p[1]-1912); if(d<bd){bd=d;best=s;} } return best; })();
SS.v0=L0; pk.forEach((u,i)=>{ const own=u.pos, lag=3-i;  const s0=[[942,948],[994,962],[1046,966],[1098,956]][i]; u.pos=t=>{ if(t<tRd-.1) return own(t); const a=Math.max(0,Math.min(1,(t-tRd+.1)/.6)), sc=D.camAt(t).s, q=RP.at(SS.at(t)-lag*GAP/sc); return [s0[0]*2+(q[0]-s0[0]*2)*a, s0[1]*2+(q[1]-s0[1]*2)*a]; }; });
SS.to(tRd,tFo-tRd-.1,L0+(RP.L-L0)*.62,"sine.inOut").to(tFo+.5,tFt-tFo-.4,RP.L,"sine.inOut"); D.land("the-ride-starts",tRd,"the mounted column moves off");
D.cam(tRd-.2,3.4,{x:1120,y:885,s:1.75,tilt:8,rot:0},"sine.inOut"); D.time(tAl,"ALL NIGHT"); D.rain(tAl+.2,tAf+1.0);
D.night(tSu-.6,false,2.0); D.time(tSu,"SUNRISE"); D.date(tSu,"7 OCTOBER 1780");
D.ring("cherokee_ford",tFo,{w:230,h:140,until:tAf-.1}); D.place("river_broad",{name:tBr}).nm.to(tAf-.1,.4,0);   // the printed river name, on its word
D.time(tAf,"AFTERNOON"); D.cam(tAf-.3,2.6,{x:1195,y:850,s:1.75,tilt:9,rot:0},"sine.inOut");
D.banner(uF,{side:"red",name:"Ferguson",portrait:FERG,t:tFr,until:tWa-.2,k:1.2,id:"banner-ferguson-ridge"});
D.cam(tWh-.3,2.6,{x:1211,y:848,s:1.95,tilt:10,rot:0},"sine.inOut");
D.slip(tHr,tWa-.2,"ABOUT ONE HOUR",{right:110,bottom:130,size:60}); D.time(tWa-.1,null);
D.ring(KM,tWa,{w:330,h:220,until:wEnd+.4}); D.cam(tWa,3.0,{at:KM,s:2.2,tilt:10,rot:0},"sine.inOut"); D.drift(tEvy+1.3,3.0,{push:.04});
D.slip(P("f-8","last few"),wEnd-.1,"THE LAST FEW MINUTES",{left:790,top:865,rot:0,size:58});
D.cam(wEnd-.2,D.DUR-wEnd+.2,{at:KM,s:2.6,tilt:10,rot:0},"sine.in"); D.date(wEnd+.2,null);
D.chapter(wEnd+.45,{kicker:"CHAPTER TWO",kickerT:wEnd+.1,title:"ONE HOUR",darkFrom:wEnd-.4,darkDur:.8});

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
