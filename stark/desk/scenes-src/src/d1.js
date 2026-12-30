/* d1 (k-3, k-4): from New York to New Hampshire; who he was; the name. FACT_NOTES: resigned March 1777; censure 19 August 1777; Derryfield farm and sawmill by the Merrimack. */
D.init({start:{x:1200,y:830,s:.72,tilt:17,rot:-.6}, breathe:false}); HIDE("saratoga","albany","fort_edward","concord_nh","derryfield","boston"); NONAME("bennington");
const a="k-3", b="k-4", tQ=P(a,"He had quit"), t5=P(a,"five months"), tC=P(a,"And his own"), tCo=P(a,"condemn"), tR=P(a,"refusing"), tF=P(b,"farmer"), tS=P(b,"sawmill"), tN=P(b,"New Hampshire"), tO=P(b,"his own"), tNo=P(b,"no one"), tJ=P(b,"John Stark");
D.cam(tQ-.3,3.6,{x:1520,y:800,s:.66,tilt:18,rot:-.4},"sine.inOut"); D.drift(tQ+3.2,tF-tQ-3.6,{push:.05}); D.cam(tF-.6,3.2,{x:1760,y:775,s:1.35,tilt:12,rot:0},"sine.inOut"); D.drift(tF+2.6,tO-tF-2.8,{push:.06}); D.cam(tJ-1.6,2.2,{x:1800,y:760,s:1.72,tilt:10,rot:0},"sine.inOut"); D.drift(tJ+.7,D.DUR-tJ-.7,{push:.05});
/* the man leaves the army and goes home, over the mountains */
const HOME_=[[1162,843],[1250,770],[1360,730],[1480,700],[1620,690],[1772,690],[1797,770]]; const u=ARMY("blue",HOME_,1,[[tQ-.6,tF-tQ+2.0,.985]],D.DUR+1,{k:.9,id:"he-goes-home"});
D.slip(tQ,tC-.3,"HE HAD QUIT",S(0,{size:66})); D.slip(t5,tC-.3,"FIVE MONTHS EARLIER",S(1,{top:285})); D.slip(tC,tF-.5,"HIS OWN CONGRESS",S(0,{size:56})); D.slip(tCo,tF-.5,"ABOUT TO CONDEMN HIM",S(1,{ox:true})); D.slip(tR,tF-.5,"FOR REFUSING AN ORDER",S(2,{size:48}));
town("derryfield",tN,null); D.slip(tF,tO-.3,"A FARMER",{left:110,top:220,size:60}); D.slip(tS,tO-.3,"WITH A SAWMILL",{left:110,top:345,size:52}); town("concord_nh",tN,tJ-.4);
D.slip(tO,tJ-.5,"HIS OWN STATE",{left:110,top:220,size:60}); D.slip(tNo,tJ-.5,"AND NO ONE ELSE",{left:110,top:345,size:52,ox:true});
bn(u[0],"blue","Stark","stark_head.png",tJ,null,{dx:210,dy:120,k:1.7}); D.big(tJ,null,"JOHN STARK",{top:110,size:150});
