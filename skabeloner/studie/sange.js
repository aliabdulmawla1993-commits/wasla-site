/* To demosange, skrevet til siden. Alt er syntese, ingen samples. */
(function(){const W=window.Studie,K=W.kanal,tr=s=>[...s.replace(/[ |]/g,'')].map(c=>c==='-'?0:+c/9);
const ak=(ns,s,l,v)=>ns.map((n,i)=>[s,n,l,Math.max(.2,v-(i%2?.06:0))]);
const gr=()=>[K('trommer','Trommer','gruppe','','',{thr:-16,ratio:2,att:30,rel:120,mk:1}),K('musik','Musik','gruppe','','',{thr:-14,ratio:1.5,att:30,rel:200}),K('stemme','Stemmer','gruppe','','',{thr:-16,ratio:2})];
const Fm9=[56,60,63,67],Bb13=[56,60,62,67],Eb9=[55,58,62,65],G7=[53,59,63,68],Ab9=[55,60,63,67],Cm9=[58,62,63,67];
W.sangA=()=>({navn:'Kvart i fem',bpm:84,swing:58,latens:0,
 sang:['A','A','B','B','C','C','B','B','D','D','B','C','A'],
 mønstre:{
 A:{shaker:tr('3-5-2-5-3-5-2-5- 3-5-2-5-3-5-2-54'),tangent:[...ak(Fm9,0,7,.62),...ak(Bb13,8,7,.55),...ak(Eb9,16,8,.6),...ak(G7,26,6,.52)],flade:[[0,53,15,.4],[0,60,15,.35],[16,51,10,.4],[16,58,10,.35],[26,55,6,.4]]},
 B:{stor:tr('9------5 --7----- 9--4---- --8-----'),lille:tr('----9--- ----9--1 ----9--- -1--9---'),hat:tr('6-3-6-36 6-3-6-3- 6-3-6-36 6-3-62--'),shaker:tr('-2-2-2-2 -2-2-2-2 -2-2-2-2 -2-2-2-2'),
  bas:[[0,29,5,.85],[7,29,1,.6],[8,34,5,.8],[14,33,2,.6],[16,27,6,.85],[23,27,1,.6],[24,31,4,.8],[29,31,2,.65],[31,30,1,.55]],tangent:[...ak(Fm9,0,6,.66),...ak(Fm9,6,1,.42),...ak(Bb13,10,5,.58),...ak(Eb9,16,7,.64),...ak(G7,26,5,.58)]},
 C:{stor:tr('9------5 --7----- 9--4---- --8--3--'),lille:tr('----9--- ----9--1 ----9--- -1--9--4'),hat:tr('6-3-6-36 6-3-6-3- 6-3-6-36 6-3-62--'),åben:tr('-------- ------5- -------- --------'),shaker:tr('-2-2-2-2 -2-2-2-2 -2-2-2-2 -2-2-2-2'),
  bas:[[0,32,5,.85],[7,32,1,.6],[8,31,5,.8],[14,31,2,.6],[16,24,6,.85],[22,31,1,.55],[24,34,4,.75],[29,33,2,.65],[31,32,1,.55]],tangent:[...ak(Ab9,0,6,.66),...ak(G7,8,6,.6),...ak(Cm9,16,7,.66),...ak(Bb13,26,5,.55)],
  melodi:[[2,72,2,.62],[4,75,3,.7],[7,74,1,.5],[8,72,4,.62],[14,71,2,.55],[16,72,4,.7],[21,67,2,.55],[23,70,1,.5],[24,72,5,.62]],flade:[[0,56,8,.45],[0,63,8,.4],[8,59,8,.42],[16,60,10,.45],[16,67,10,.38],[26,58,6,.42]]},
 D:{hat:tr('5---5--- 5---5--- 5---5--- 5---5-3-'),klap:tr('----5--- ----5--- ----5--- ----5---'),tangent:[...ak(Ab9,0,15,.5),...ak(G7,16,15,.5)],flade:[[0,56,16,.55],[0,63,16,.5],[0,67,16,.4],[16,55,16,.55],[16,59,16,.45],[16,65,16,.4]],melodi:[[0,79,3,.6],[3,77,3,.55],[6,75,6,.62],[14,74,2,.5],[16,75,3,.6],[19,74,3,.55],[22,71,8,.6]]}},
 spor:[K('stor','Stortromme','tromme','kickvarm','trommer',{vol:-11,thr:-14,ratio:3,att:25,rel:80,lo:1.5,loF:62,m1:-3,m1F:320,hi:2,hiF:5200}),
 K('lille','Lilletromme','tromme','lille','trommer',{vol:-9.5,hpf:90,thr:-16,ratio:3,att:12,rel:90,m1:1.5,m1F:210,hi:2,hiF:7500,rum:-19}),
 K('hat','Hihat','tromme','hat','trommer',{vol:-16,pan:18,hpf:420,hi:-1.5,hiF:11000}),K('åben','Åben hat','tromme','åben','trommer',{vol:-18,pan:18,hpf:420}),
 K('klap','Klap','tromme','klap','trommer',{vol:-13,hpf:180,rum:-13}),K('shaker','Shaker','tromme','shaker','trommer',{vol:-18,pan:-32,hpf:900,rum:-24}),
 K('bas','Bas','tone','basrund','musik',{vol:-12.5,thr:-20,ratio:3.5,att:18,rel:120,mk:1.5,lo:1,loF:70,m1:-2.5,m1F:240,m2:2,m2F:850,drev:14}),
 K('tangent','El-klaver','tone','elpiano','musik',{vol:-8.5,pan:-10,hpf:110,m1:-2,m1F:330,hi:4,hiF:5000,thr:-20,ratio:2,rum:-20,drev:8}),
 K('melodi','Guitar','tone','streng','musik',{vol:-7,pan:16,hpf:140,m2:1.5,m2F:2400,thr:-18,ratio:2.5,rum:-16,eko:-17}),
 K('flade','Flade','tone','flade','musik',{vol:-19,hpf:180,m1:-2,m1F:400,rum:-15})],
 grupper:gr(),rum:{tid:1.7,mørk:1,niveau:0,eko:.75,tilbage:34},master:{kæde:['eq','komp','drev'],til:{eq:true,komp:true,drev:true,lim:true},p:{...W.MASTERSTD,lo:0,m1:-1.5,m2:1.5,m2F:3400,hi:3.5,hiF:9000,thr:-17,ratio:1.7,drev:10,ind:8}}});

const Am=[60,64,67,71],F9=[57,60,64,67],Dm=[60,64,65,69],Em=[59,62,66,67],stød=(c,v)=>[3,6,11,14].flatMap(s=>ak(c,s,1,v)).concat([19,22,27,30].flatMap(s=>ak(c,s,1,v)));
const rul=(a,b)=>[2,6,10,14].map(s=>[s,a,2,.85]).concat([[7,a+12,1,.5],[15,a+10,1,.55]],[18,22,26,30].map(s=>[s,b,2,.85]),[[23,b+12,1,.5],[31,b+7,1,.55]]);
W.sangB=()=>({navn:'Sidste metro',bpm:123,swing:53,latens:0,
 sang:['A','A','B','B','C','C','D','D','E','E','C','C','D','D','B','A'],
 mønstre:{
 A:{stor:tr('9---9--- 9---9--- 9---9--- 9---9---'),hat:tr('--6---6- --6---6- --6---6- --6---63')},
 B:{stor:tr('9---9--- 9---9--- 9---9--- 9---9--4'),hat:tr('3-6-3-6- 3-6-3-63 3-6-3-6- 3-6-3-63'),klap:tr('----8--- ----8--- ----8--- ----8---'),bas:rul(33,33)},
 C:{stor:tr('9---9--- 9---9--- 9---9--- 9---9---'),hat:tr('3-3-3-3- 3-3-3-33 3-3-3-3- 3-3-3-33'),åben:tr('--7---7- --7---7- --7---7- --7---7-'),klap:tr('----8--- ----8--- ----8--- ----8--2'),shaker:tr('4343434343434343 4343434343434343'),bas:rul(33,29),stab:[...stød(Am,.7).filter(n=>n[0]<16),...stød(F9,.7).filter(n=>n[0]>15)]},
 D:{stor:tr('9---9--- 9---9--- 9---9--- 9---9---'),lille:tr('---4--3- ---4--3- ---4--3- ---4-43-'),hat:tr('3-3-3-3- 3-3-3-33 3-3-3-3- 3-3-3-33'),åben:tr('--7---7- --7---7- --7---7- --7---7-'),klap:tr('----8--- ----8--- ----8--- ----8--2'),shaker:tr('4343434343434343 4343434343434343'),bas:rul(26,28),stab:[...stød(Dm,.7).filter(n=>n[0]<16),...stød(Em,.7).filter(n=>n[0]>15)],
  pluk:[[0,76,1,.7],[3,72,1,.55],[6,69,1,.6],[8,74,1,.62],[11,72,1,.5],[14,69,1,.55],[16,71,1,.66],[19,74,1,.55],[22,78,1,.6],[24,76,2,.66],[28,71,2,.5]]},
 E:{shaker:tr('3232323232323232 3232323232323232'),flade:[[0,57,16,.6],[0,64,16,.5],[0,71,16,.45],[16,53,16,.6],[16,60,16,.5],[16,69,16,.45]],pluk:[[0,76,1,.6],[3,72,1,.5],[6,71,1,.55],[10,69,1,.5],[14,72,1,.5],[16,76,1,.6],[19,72,1,.5],[22,69,1,.55],[26,67,1,.5],[30,72,1,.5]]}},
 spor:[K('stor','Stortromme','tromme','kicktør','trommer',{vol:-12,thr:-12,ratio:2.5,att:28,rel:70,lo:1.5,loF:55,m1:-3,m1F:280}),
 K('klap','Klap','tromme','klap','trommer',{vol:-10,pan:7,hpf:200,rum:-15}),K('lille','Kant','tromme','kant','trommer',{vol:-15,pan:-28,hpf:300,eko:-20,rum:-18}),
 K('hat','Hihat','tromme','hat','trommer',{vol:-15,pan:12,hpf:500}),K('åben','Åben hat','tromme','åben','trommer',{vol:-13,pan:-8,hpf:600,thr:-24,ratio:3,att:1,rel:60,key:1}),
 K('shaker','Shaker','tromme','shaker','trommer',{vol:-17,pan:34,hpf:1200}),
 K('bas','Bas','tone','basmørk','musik',{vol:-12,thr:-20,ratio:4,att:.5,rel:130,key:1,m1:-2,m1F:260,drev:22}),
 K('stab','Akkorder','tone','stab','musik',{vol:-9.5,pan:-22,hpf:170,thr:-28,ratio:3,att:1,rel:160,key:1,rum:-16,eko:-16}),
 K('pluk','Pluk','tone','pluk','musik',{vol:-9.5,pan:26,hpf:240,rum:-17,eko:-13}),K('flade','Flade','tone','flade','musik',{vol:-16,pan:-5,hpf:130,rum:-14})],
 grupper:gr(),rum:{tid:2.4,mørk:.8,niveau:0,eko:.75,tilbage:42},master:{kæde:['eq','komp','drev'],til:{eq:true,komp:true,drev:true,lim:true},p:{...W.MASTERSTD,hpf:28,m1:-1,m2:2,m2F:3400,hi:3.5,hiF:9000,thr:-15,ratio:1.8,att:30,rel:120,drev:14,ind:10.5}}});
})();
