// Original layered vector characters. Local coordinates are anchored at the neck.
const cache=new Map();
export function shape(c,d,fill,stroke,width=2){
 if(!cache.has(d))cache.set(d,new Path2D(d));
 const p=cache.get(d);
 if(fill){c.fillStyle=fill;c.fill(p);}
 if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke(p);}
}
export function oval(c,x,y,w,h,color){
 c.fillStyle=color;c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);c.fill();
}
export function portrait(c,{x,y,s=1,t=0,mary=false,pose='calm',talk=false,alpha=1,flip=false,glow=false}){
 const rim=mary?'#f8b68b':'#80dbd6',hair=mary?'#39252f':'#1c2535',shade=mary?'#7e4c57':'#384a67',skin=mary?'#d99c7d':'#d8ad94',light=mary?'#f1ba91':'#f1c8aa';
 c.save();c.globalAlpha*=alpha;c.translate(x,y+Math.sin(t*2.1+(mary?1:0))*2.5);c.scale(flip?-s:s,s);
 c.lineJoin='round';c.lineCap='round';
 if(glow){c.shadowColor=rim;c.shadowBlur=25;}
 if(mary)shape(c,'M-67 35 Q-82 -94 -21 -113 Q35 -140 66 -77 Q85 11 72 63 L43 40 L40 92 L-73 82Z',hair,'#10131f',3);
 else shape(c,'M-61 -63 L-72 -109 -42 -100 -22 -126 -5 -115 19 -135 36 -117 64 -117 66 -95 81 -80 60 -69 68 -26 47 -4 32 -30 -41 -28 -66 -5 -57 -35 -76 -49Z',hair,'#10131f',3);
 shape(c,'M-30 20 L-79 41 Q-97 50 -107 94 L-117 206 H117 L103 91 Q92 49 73 44 L31 19Z',mary?'#713d49':'#26394b','#0a121c',4);
 c.shadowBlur=0;
 shape(c,'M-77 53 L-53 94 -34 206 H34 L56 86 77 54 33 22 -30 21Z',mary?'#e3aa81':'#50737e','#202635',2);
 shape(c,'M-33 -13 L-33 26 Q-20 62 0 58 Q23 56 33 25 L29 -13Z',skin,'#543d43');
 shape(c,'M-29 4 Q-2 30 30 0 L30 19 Q0 43 -30 29Z','#ad7369');
 shape(c,mary?'M-39 27 L0 58 -30 92 -53 57Z M37 27 L0 58 30 92 53 57Z':'M-32 26 L-64 48 -44 93 -16 79Z M34 26 L63 48 45 92 17 79Z',mary?'#ffd4a6':'#334e5c','#1b283a');
 shape(c,'M0 64 L0 201 M-77 93 L-84 175 M78 91 L86 175',null,rim,2);
 if(mary){
   shape(c,'M-100 121 L-54 134 M-106 135 L-51 150 M56 132 L104 115 M48 150 L108 129 M-41 117 L-22 129 -42 143 -57 130Z',null,'#e69881',2);
   shape(c,'M-67 45 L52 202',null,'#243647',10);
 }else{
   shape(c,'M-81 118 L-49 116 -48 144 -85 148Z M50 119 L83 123 87 147 49 145Z','#304555','#6d9caa');
   shape(c,'M-66 58 L-67 103 M66 58 L65 103',null,'#bccbc6',3);
 }
 if(pose==='alert')shape(c,mary?'M-93 120 Q-81 103 -60 87 L-34 59 Q-20 54 -16 60 Q-22 70 -33 76 Q-26 81 -34 92 L-63 134 Q-80 146 -93 133Z':'M63 129 Q71 110 77 95 L89 75 Q100 67 106 73 Q115 82 111 95 L101 118 Q98 141 83 148Z',skin,'#392f3c',3);
 oval(c,-48,-29,11,17,skin);oval(c,48,-29,11,17,skin);
 shape(c,'M-53 -69 Q-48 -101 1 -104 Q49 -102 53 -61 L49 -23 Q42 4 13 21 Q0 28 -15 20 Q-46 4 -51 -26Z',light,'#342c39',3);
 shape(c,'M-49 -43 Q-46 -6 -10 16 Q-38 6 -49 -24Z',skin);
 shape(c,'M34 -53 Q53 -43 47 -21 Q38 8 13 19 Q38 0 39 -24Z',skin);
 shape(c,mary?'M-54 -27 Q-79 -88 -45 -112 Q4 -141 47 -107 Q71 -88 54 -31 Q42 -75 24 -87 Q4 -63 -52 -49Z':'M-54 -25 Q-75 -62 -58 -94 L-48 -109 -32 -104 -22 -119 -9 -106 16 -124 21 -108 47 -111 46 -99 70 -95 57 -83 69 -70 54 -38 40 -53 37 -71 29 -51 8 -78 -2 -57 -7 -76 -26 -51 -28 -72 -48 -48Z',hair,'#151826',2.5);
 shape(c,mary?'M-63 -61 Q-62 -112 -19 -116 Q2 -121 20 -114 Q-25 -108 -49 -68 M27 -91 Q45 -78 54 -52':'M-60 -61 Q-46 -94 -25 -100 L-34 -84 M-17 -93 L8 -105 -4 -87 M24 -89 L35 -100 43 -94 M46 -82 L54 -76',null,shade,3);
 if(mary){
   shape(c,'M-54 -47 Q-65 -30 -63 11 Q-57 22 -46 28 L-49 -32Z M50 -67 Q70 -38 59 7 L46 22 Q55 -20 47 -34Z',hair);
   oval(c,-53,-9,3,5,'#ffe5a9');oval(c,52,-8,3,5,'#ffe5a9');
   shape(c,'M41 -82 L57 -72 M39 -77 L53 -67',null,'#ffbd89',3);
 }
 const blink=(t+(mary?.7:0))%4.7>4.54;
 for(const side of [-1,1]){
   const ex=side*22;
   c.save();c.translate(ex,-31);c.scale(side,1);
   shape(c,pose==='alert'?'M-10 -8 Q0 -14 12 -7':'M-10 -8 Q2 -11 12 -7',null,hair,2.6);
   if(blink||pose==='smile')shape(c,blink?'M-10 1 Q0 4 11 0':'M-10 1 Q0 -5 11 0',null,'#382638',2.4);
   else{
     shape(c,pose==='alert'?'M-11 0 Q0 -10 12 0 Q3 8 -10 4Z':'M-11 0 Q1 -6 12 0 Q3 7 -10 4Z','#fff0df','#52343d',1.3);
     oval(c,-side,-.3,3.5,4.4,mary?'#925457':'#3b5360');oval(c,-side,-.3,1.7,2.8,'#1e202b');oval(c,-side+1,-1.9,1.1,1.1,'#fff7df');
   }c.restore();
 }
 shape(c,'M1 -24 L-3 -12 3 -11',null,'#aa746b',1.4);
 if(talk)oval(c,0,1,6,1.5+Math.abs(Math.sin(t*20))*3.4,'#823c49');
 else if(pose==='smile')shape(c,'M-9 -1 Q-1 5 9 -2 Q4 9 -5 5Z','#884953');
 else shape(c,pose==='alert'?'M-6 2 Q-1 -1 6 2':'M-6 1 Q0 3 6 0',null,'#835056',1.6);
 c.restore();
}
export function warden(c,x,y,s,t,alpha=1,charge=false,hit=false){
 c.save();c.globalAlpha=alpha;c.translate(x,y+Math.sin(t*2.6)*7);c.scale(s,s);
 const aura=c.createRadialGradient(0,-18,4,0,-18,125);aura.addColorStop(0,charge?'#ff786299':'#9a82ff9c');aura.addColorStop(1,'#6a62ff00');
 oval(c,0,-18,125,125,aura);
 c.rotate(Math.sin(t*1.4)*.055);
 const edge=charge?'#ff9079':'#b5a9ff';
 shape(c,'M-38 -37 -92 -14 -111 64 -83 38 -70 94 -51 56 -32 124 -4 105 14 143 32 83 52 103 74 39 119 79 88 -11 34 -39Z',hit?'#884d65':'#22233c',edge,2.5);
 shape(c,'M-49 -37 L-22 -94 25 -97 53 -39 31 17 -18 19Z','#c2bdd9',edge,3);
 shape(c,'M-38 -38 -18 -64 24 -64 43 -38 22 -9 -15 -11Z','#202139','#353553',3);
 shape(c,'M-28 -35 L0 -44 29 -35 2 -30Z',charge?'#ff906b':'#a8ffee');
 shape(c,'M-22 -93 L-29 -122 -8 -98 M23 -96 L37 -128 43 -99 M-56 1 L-68 31 M58 0 L75 38 M-24 53 L0 85 26 52',null,edge,3);
 c.restore();
}
