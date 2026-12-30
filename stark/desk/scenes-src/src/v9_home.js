/* v9_home (k-1, --pre 1.0: scene seconds = film seconds). The title from space lies over the first words; until "A British army" the sheet is bare (LOCK 2i). FACT_NOTES: Ticonderoga given up 5-6 July 1777; Baum's column about 800, 11 August. */
D.init({home:{x:1440,y:820,s:.30,tilt:25,rot:0}, start:{x:1440,y:820,s:.30,tilt:25,rot:0}, breathe:false}); D.view(0,"whole_nokey");
HIDE("bennington","saratoga","albany","fort_edward","concord_nh","derryfield","boston");
const k="k-1", tB=P(k,"A British army"), tC=P(k,"Canada"), tG=P(k,"The great fort"), tA=P(k,"almost"), tW=P(k,"The way"), tH=P(k,"Hudson"), t8=P(k,"about eight"), tE=P(k,"turned east"), tT=P(k,"small town"), tCa=P(k,"cattle"), tBe=P(k,"Bennington");
D.cam(tB-1.2,3.4,{x:1250,y:560,s:.56,tilt:20,rot:0},"sine.inOut"); D.drift(tB+2.3,2.4,{push:.05,dy:30}); D.cam(tW-.4,2.8,{x:1190,y:700,s:.74,tilt:17,rot:0},"sine.inOut"); D.cam(t8-.2,2.8,{x:1180,y:790,s:1.0,tilt:14,rot:0},"sine.inOut"); D.drift(t8+2.7,D.DUR-t8-2.7,{push:.09,dy:40});
D.date(tB,"SUMMER 1777");
const DOWN=[[1085,20],[1112,150],[1118,265],[1099,363],[1094,507],[1027,652],[1030,692]];
ARMY("red",DOWN,5,[[tB-.4,tG-tB+.6,.27],[tG+.4,tW-tG,.70],[tW,Math.max(2.5,t8-tW),1]],D.DUR+1,{k:.72,gap:100,id:"the-army-from-canada"});
D.ring("ticonderoga",tG,{w:150,h:110,until:t8-.2}); town("ticonderoga",tG,t8-.1); D.slip(tA,tW-.3,"GIVEN UP, ALMOST WITHOUT A FIGHT",S(0,{size:46,ox:true})); town("albany",tH,null); D.thread([[1027,652],[1028,735],[1002,816],[964,958]],tH-.3,1.8,{colour:"red",until:tE,w:6}); 
D.slip(t8,tCa-.3,"ABOUT 800 MEN",S(0,{size:60}));
ARMY("red",join("saratoga_cambridge","cambridge_bennington").slice(0,-1),2,[[tE-.3,D.DUR-tE+.6,.9]],D.DUR+1,{k:.62,gap:96,id:"turned-east"});
D.slip(tCa,tBe-.2,"CATTLE, FLOUR, HORSES",S(0,{size:52})); D.pin("bennington","red",{t:tBe,k:1.4,id:"pin-bennington"}); D.ring("bennington",tT,{w:120,h:90}); { const l=town("bennington",tBe,null).lb; l.style.left=(parseFloat(l.style.left)+60)+"px"; }
