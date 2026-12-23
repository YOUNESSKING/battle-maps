/* f1 = chapter 1, first half: f-1..f-4 on the carolinas sheet. */
const P=(k,s,n)=>{ try{ return D.P("DESK: "+k,s,n); }catch(e){ return D.P(k,s,n); } }, W=P;      // the word file names desk paragraphs "DESK: f-1"
D.init({home:{x:1440,y:850,s:.285,tilt:25,rot:-2}, breathe:false, pages:[["doc_draper_p204.jpg",-760,-520,7],["doc_draper_p177.jpg",-520,2260,5],["doc_draper_p169.jpg",-1760,1180,-4]]});
for(const k of ["jonesborough","sycamore_shoals","yellow_mountain_gap","quaker_meadows","cowpens","salisbury","bethabara","salem","hillsborough","winnsboro","waxhaws_name","river_catawba","river_yadkin","river_broad"]) D.place(k).nm.v0=0;   // owner: "overcrowded with names": only names the story uses, each on its word
const FERG="ferguson_head.png", S1={right:110,bottom:260,size:56}, S2={right:110,bottom:130,size:56};
D.date(0,"1780");

/* ---- f-1 the man ---- */
const uCam=D.unit("red",[1540,1395]), u96=D.unit("red",[1010,1420]), uGa=D.unit("blue",[2190,590]);
const F0=[1240,1060], tMaj=P("f-1","Major Patrick"), t36=P("f-1","thirty-six years"), tBr=P("f-1","At Brandywine"), tTa=P("f-1","He taught"), tMay=P("f-1","And in May"), tIn=P("f-1","Inspector of Militia"), tP2=P("f-2","On paper");
D.to(F0,.1,2.3,.6,{dx:-330,dy:250});
D.banner(F0,{side:"red",name:"Ferguson",portrait:FERG,t:tMaj,until:tP2-.2,k:1.35});
D.drift(2.5,13.5,{push:.10});
D.slip(t36,P("f-1","who had")+.3,"36 YEARS OLD",S1); D.slip(W("f-1","Scot"),P("f-1","who had")+.3,"A SCOT",S2);
D.slip(W("f-1","breech-loading"),tBr-.3,"HIS OWN RIFLE",{sub:"a breech-loader, patented 1776",right:110,bottom:150,size:56});
D.slip(W("f-1","Brandywine"),tTa-.3,"BRANDYWINE",{sub:"September 1777",right:110,bottom:270,size:56});
D.slip(P("f-1","right arm"),tTa-.3,"RIGHT ARM WRECKED",Object.assign({ox:true},S2));
D.slip(P("f-1","a sword"),tMay-.2,"A SWORD IN HIS LEFT HAND",S2);
D.cam(tMay-.3,2.4,{x:1230,y:1010,s:.46,tilt:20,rot:-1}); D.drift(tMay+2.2,7.6,{push:.05});
D.date(W("f-1","May"),"MAY 1780");
D.slip(tIn,tP2-.2,"INSPECTOR OF MILITIA",{right:110,bottom:130,size:60});
const tFr=P("f-1","friends"), fr=[[850,960],[720,1100],[880,1200],[1130,1290]].map((p,i)=>D.unit("red",p,{t:tFr+.15*i,id:i?null:"kings-friends"}));
[[930,1115],[1035,1115],[1140,1115],[1035,1190]].forEach((p,i)=>D.move(fr[i],[p],P("f-1","into an army"),1.1));

/* ---- f-2 on paper it was working ---- */
const tCh=W("f-2","Charleston"), tAu=W("f-2","August"), tC=W("f-2","Camden"), tRo=W("f-2","routed"), tOne=P("f-2","In one district"), tNs=P("f-2","Ninety Six"), tSe=P("f-2","seven battalions"), tMo=P("f-2","four thousand"), tLate=P("f-2","In late"), tCw=P("f-2","Lord Cornwallis"), tNo=P("f-2","marched north"), tFe=P("f-2","Ferguson had"), tSo=P("f-2","some seventy"), tGt=P("f-2","Gilbert Town"), t3=P("f-3","Beyond the");
D.place("camden",{name:tC}); D.place("ninety_six",{name:tNs}); D.place("charlotte",{name:W("f-2","Charlotte")}); D.place("gilbert_town",{name:tGt}); D.place("blue_ridge",{name:P("f-3","Blue Ridge")});
D.cam(tP2-.1,2.0,{x:1430,y:1110,s:.5,tilt:18,rot:-1}); D.drift(tP2+2,5.2,{push:.05});
D.hide(fr,tP2,.5);
const ptr='<span style="display:inline-block;width:0;height:0;margin-left:16px;border-left:15px solid transparent;border-right:15px solid transparent;border-top:24px solid #8b1519"></span>';
D.tag([1740,1500],"TO CHARLESTON"+ptr,{t:tCh,dx:-330,dy:-10,rot:0,size:46,until:tOne-.2,id:"to-charleston"});
const uCh=D.unit("red",[1800,1430],{t:P("f-2","fallen"),id:"charleston-taken"});
D.move(uGa,[[2050,860],[1650,1120]],tCh,tC-tCh-.1); D.date(tAu,"AUGUST 1780");
D.ring("camden",tC,{w:330,h:210,until:tOne-.1}); D.move(uCam,[[1510,1350],[1610,1165]],tC+.5,1.4);
D.move(uGa,[[1960,960],[2190,590]],tRo-.1,2.2); D.land("americans-routed",tRo,"the blue box is driven back north");
D.cam(tOne-.2,2.0,{x:1090,y:1180,s:.62,tilt:17,rot:-.8}); D.hide([u96,uCh],tOne-.2,.5);
D.ring("ninety_six",tNs,{w:260,h:190,until:tLate-.1});
const bat=[[850,1180],[930,1145],[1010,1165],[1085,1210],[1110,1285],[1085,1365],[1000,1400]].map((p,i)=>D.unit("red",p,{t:tSe+.16*i,id:i?null:"seven-battalions"}));
D.drift(tOne+2,7,{push:.05});
D.num(tMo,tLate-.2,{n:"4,000+",caption:"MEN, BY THE BRITISH COUNT",from:0,to:4000,size:170,right:90,top:110,id:"4000-men"});
/* Cornwallis goes north, Ferguson stands west */
D.hide(bat,tLate-.1,.5); D.cam(tLate-.2,2.0,{x:1330,y:1010,s:.52,tilt:18,rot:-.8});
D.date(W("f-2","September"),"SEPTEMBER 1780");
D.move(uCam,[[1540,1395]],tLate,.7);
D.banner(uCam,{side:"red",name:"Cornwallis",portrait:"cornwallis_head.png",t:tCw,until:tNo+.65,k:1.3});
D.move(uCam,[[1500,1120],[1410,915]],tNo,1.9);
const uF=D.unit("red",[1145,815],{t:tFe-.3});
D.cam(tFe-1.0,1.8,{x:1190,y:800,s:.78,tilt:14,rot:-.6}); D.drift(tFe+.9,5.8,{push:.05});
D.banner(uF,{side:"red",name:"Ferguson",portrait:FERG,t:tFe,until:P("f-3","paroled")-.3,k:1.3,id:"banner-ferguson-west"});
const th=D.thread([[1400,885],[1260,880],[1145,830]],W("f-2","left"),1.6,{until:t3-.1});
D.tag([1220,915],"ABOUT 70 MILES",{t:tSo,dx:-190,dy:50,size:44,rot:0,until:t3-.1,id:"70-miles"});
D.ring("gilbert_town",tGt,{w:220,h:150,until:t3+.3});

/* ---- f-3 the message over the mountains ---- */
const tSet=P("f-3","settlements"), tRf=P("f-3","riflemen"), tRa=P("f-3","raiding"), tSh=P("f-3","Isaac Shelby"), tPa=P("f-3","paroled a"), tIf=P("f-3","If they"), tMa=P("f-3","march his army"), tHa=P("f-3","hang their"), tLay=P("f-3","and lay"), tTh=P("f-3","Those words"), tSh2=P("f-3","Shelby himself"), tPri=P("f-3","printed forty"), tSu=P("f-3","Ferguson's surviving"), t4=P("f-4","That is how");
D.cam(t3-.75,1.75,{x:770,y:510,s:.76,tilt:15,rot:-.8}); D.drift(t3+1.0,4.0,{push:.04});
D.line(tSet,P("f-3","So Ferguson")-.1,"THE OVERMOUNTAIN SETTLEMENTS",{top:70,left:1130,size:42,spacing:6});
const om=[[985,285],[1010,360],[860,405]].map((p,i)=>D.unit("blue",p,{t:tRf+.15*i,id:i?null:"overmountain-riflemen"}));
D.move(om[1],[[960,520],[890,650]],tRa,1.3); D.move(om[1],[[960,520],[1010,360]],tRa+1.8,1.5);
D.cam(P("f-3","So Ferguson")+.3,1.6,{x:960,y:300,s:1.0,tilt:12,rot:-.4});
D.banner([1090,310],{side:"blue",name:"Shelby",portrait:"shelby_head.png",pennant:null,t:tSh,until:tPa-.1,k:1.3});
D.cam(tPa-1.0,1.6,{x:1010,y:540,s:.82,tilt:14,rot:-.6}); D.drift(tPa+1.2,2.2,{push:.04});
const pr=D.unit("blue",[1060,765],{t:W("f-3","prisoner"),k:.8,id:"the-paroled-man"}), PRP=[[1060,765],[1040,620],[985,470],[915,365]];
D.tag(pr,"PAROLED",{t:W("f-3","prisoner"),dx:45,dy:-30,size:40,rot:0,until:tIf-.1,id:"paroled"});
D.move(pr,PRP.slice(1),P("f-3","sent him"),2.2); const thp=D.thread(PRP,P("f-3","sent him"),2.2,{colour:"blue",until:tTh-.2});
D.hide(pr,tTh-.3);
D.doc(tIf,tTh-.2,{img:"doc_draper_p169.jpg",full:true,hold:.9,xh:33,pitch:88,crop:[199,2856],scrollTo:[{t:tHa-.5,x:678,dur:.5},{t:tLay-.2,x:275,dur:.6}],cap:"Ferguson’s message, as Shelby told it · L. C. Draper, King’s Mountain and Its Heroes (1881)",
  marks:[{rect:[249,2950,1280,84],t:tMa,dur:1.5,id:"mark-march-his-army"},{rect:[1555,2950,660,84],t:tHa,dur:.8,id:"mark-hang-their-leaders"},{rect:[249,3036,1700,84],t:tLay,dur:2.3,id:"mark-fire-and-sword"}]});
D.cam(tTh-.3,1.7,{x:960,y:300,s:1.0,tilt:12,rot:-.4}); D.drift(tTh+1.4,3.2,{push:.05});
D.banner([1090,310],{side:"blue",name:"Shelby",portrait:"shelby_head.png",pennant:null,t:tSh2,until:tSu-1.75,k:1.3,id:"banner-shelby-2"});
D.slip(tPri,tSu-.4,"FIRST PRINTED 1823",{sub:"forty-three years later",right:110,bottom:130,size:56});
D.cam(tSu-1.7,1.9,{x:1150,y:790,s:.8,tilt:14,rot:-.6}); D.drift(tSu+1.3,2.2,{push:.04});
D.banner(uF,{side:"red",name:"Ferguson",portrait:FERG,t:tSu,until:t4-.3,k:1.3,id:"banner-ferguson-3"});
D.slip(P("f-3","not contain"),t4-.2,"NOT IN HIS SURVIVING PAPERS",{ox:true,right:110,bottom:130,size:50});

/* ---- f-4 the desk: the printed page itself ---- */
const tWho=P("f-4","who said"), tWp=P("f-4","what the page"), tSub=P("f-4","If that is"), tNow=P("f-4","Now whatever"), tMm=P("f-4","mountain men");
(function(){ const w=1150,k=w/2736,h=4651*k, box=document.createElement("div"); box.style.cssText=`position:absolute;left:-1760px;top:1180px;width:${w}px;height:${h}px;transform:rotate(-4deg)`; const bars=[[1555,2950,660,84],[249,3036,1700,84]].map(r=>{ const b=document.createElement("div"); b.style.cssText=`position:absolute;left:${r[0]*k}px;top:${r[1]*k}px;width:${r[2]*k}px;height:${r[3]*k}px;background:rgba(255,205,40,.5);mix-blend-mode:multiply;transform-origin:0 50%;border-radius:4px;transform:scaleX(0)`; box.appendChild(b); return b; });
  document.querySelector("#world").insertBefore(box,document.querySelector("#candle")); const on=[D.track(0).to(W("f-4","page"),.4,1),D.track(0).to(W("f-4","page")+.45,.7,1)]; D.always(t=>bars.forEach((b,i)=>{ b.style.transform=`scaleX(${on[i].at(t).toFixed(4)})`; })); })();
D.land("desk-page-mark",W("f-4","page"),"the marker runs on the page that lies on the desk");
D.cam(t4-.2,2.2,{x:-640,y:1010,s:.56,tilt:14,rot:1},"sine.inOut"); D.cam(tWho+.2,2.0,{x:-560,y:1180,s:1.15,tilt:6,rot:3.4},"sine.inOut"); D.drift(tWho+2.2,1.2,{push:.03});
D.cam(tSub-.3,2.8,{x:-560,y:1000,s:.5,tilt:16,rot:.5},"sine.inOut");
D.cam(tNow-.2,2.9,{x:880,y:285,s:1.15,tilt:11,rot:-.2},"power2.inOut");
[[720,265],[1130,330]].forEach((p,i)=>D.unit("blue",p,{t:tMm+.2*i,id:i?null:"the-mountain-men"}));
D.cam(tNow+2.7,D.DUR-(tNow+2.7),{x:880,y:275,s:1.2,tilt:10,rot:0},"none");      // = the first frame of f2

/* the carved names are measured against boxes and the frame edge: measure again once pictures and fonts are in, or frame 0 shows a name that frame 1 hides */
window.addEventListener("load",()=>D._frame(D.tl.time())); document.fonts.ready.then(()=>D._frame(D.tl.time()));
