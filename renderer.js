import {portrait,warden,shape,oval} from './characters.js';
const hash=n=>{const k=Math.sin(n*391.439+7.334)*13579.619;return k-Math.floor(k);};
const mix=(a,b,k)=>a+(b-a)*k;
const clamp=x=>Math.max(0,Math.min(1,x));
function rect(c,x,y,w,h,color){c.fillStyle=color;c.fillRect(x,y,w,h);}
function gradient(c,x,y,w,h,stops){const g=c.createLinearGradient(x,y,x,y+h);stops.forEach(([p,color])=>g.addColorStop(p,color));rect(c,x,y,w,h,g);}
function words(c,s,x,y,size,ink){c.font='bold '+size+'px monospace';c.fillStyle=ink;c.fillText(s,x,y);}
function street(c,t,scene){
 gradient(c,0,0,1000,470,[[0,'#10172c'],[.58,'#324153'],[1,'#142338']]);
 for(let i=0;i<24;i++){
  const x=i*46-55,h=55+hash(i)*115,y=242-h;
  rect(c,x,y,39,h,'#152335');
  for(let k=0;k<8;k++)if(hash(i*8+k)>.37)rect(c,x+6+k%2*13,y+8+Math.floor(k/2)*14,5,5,k%2?'#806a66':'#537c82');
 }
 for(const x of [158,198]){
  rect(c,x,77,21,121,'#617384');rect(c,x+17,85,10,118,'#233743');
  shape(c,'M'+(x-2)+' 82 l12 -48 12 48Z','#879eaa');
  for(let j=0;j<8;j++)rect(c,x,91+j*11,26,2,'#94a5ac');
 }
 rect(c,174,120,30,5,'#acadb1');
 shape(c,'M0 104 L1000 58 1000 93 0 147Z','#293446','#4f6272');
 shape(c,'M0 121 L1000 72',null,'#788797',3);
 for(const x of [71,871]) shape(c,'M'+x+' 105 l30 -2 6 224 -43 0Z','#273642');
 const trainX=(t*90)%1500-460;
 c.save();c.translate(trainX,93-trainX*.046);c.rotate(-.046);
 rect(c,0,-19,235,26,'#b5bbc4');rect(c,0,1,235,6,'#93395b');
 for(let j=0;j<12;j++)rect(c,7+j*19,-14,12,10,'#e7cc9c');
 c.restore();
 shape(c,'M0 328 L1000 305 1000 470 0 470Z','#303c4b');
 shape(c,'M0 350 L1000 329 1000 470 0 470Z','#192939');
 shape(c,'M0 383 L1000 359 M0 416 L1000 391',null,'#627984',2);
 for(let i=0;i<45;i++){const x=hash(i+39)*1000,y=344+hash(i+17)*126;rect(c,x,y,18+hash(i)*80,1+i%3,i%3?'#34787955':'#d9936655');}
 const front=scene==='glass'||scene==='rift';
 const x=front?243:564,y=front?111:150,w=front?545:342;
 rect(c,x,y,w,201,'#303a4d');rect(c,x+10,y+53,w-20,140,'#4d6576');
 gradient(c,x+14,y+58,w-28,131,[[0,'#20364c'],[1,'#49737e']]);
 for(let j=1;j<4;j++)rect(c,x+w*j/4,y+54,4,143,'#151f31');
 shape(c,'M'+(x+19)+' '+(y+139)+' l90 -81 31 0 -83 80Z','#89b6bc39');
 rect(c,x-7,y+15,w+14,37,front?'#396868':'#904f48');
 words(c,front?'KEDAI FOTO • SULTAN':'NASI KANDAR / 24 JAM',x+14,y+40,front?23:18,'#ffe4ae');
 const lx=front?82:302;rect(c,lx,203,80,36,'#305b69');words(c,'JLN SULTAN',lx+5,227,11,'#ebf5ed');rect(c,lx+38,239,5,95,'#445769');
 for(let i=0;i<3;i++){const a=796+i*40;shape(c,'M'+a+' 310 l32 0 -5 10 -2 19 -4 0 -2 -19 -15 0 -2 19 -4 0Z','#ab474a');}
 if(front){
   portrait(c,{x:449+Math.sin(t*1.5)*6,y:239,s:.47,t:t+2,alpha:.29,flip:true,pose:'smile'});
   portrait(c,{x:584,y:239,s:.47,t:t+1,mary:true,alpha:.36,flip:true,pose:'smile'});
 }
 c.lineWidth=1;
 for(let i=0;i<72;i++){
  const x=(hash(i)*1000-t*(15+i%23)+30000)%1000,y=(hash(i+88)*470+t*(62+i%31))%470;
  c.strokeStyle=i%4?'#acd4df36':'#bfdce47d';c.beginPath();c.moveTo(x,y);c.lineTo(x-6,y+6+i%11);c.stroke();
 }
}
function breach(c,t){
 const g=c.createRadialGradient(515,165,0,515,165,185);
 g.addColorStop(0,'#a8ffd0ac');g.addColorStop(.35,'#8066ed66');g.addColorStop(1,'#6745b000');oval(c,515,165,185,185,g);
 const d='M525 -12 L488 71 529 101 477 171 515 211 483 256 512 280 468 371 509 319 548 280 520 244 558 203 517 172 559 93 516 66Z';
 shape(c,d,'#12102a','#8267da',8+Math.sin(t*8)*3);shape(c,d,null,'#c7fff0',2.1);
}
function other(c,t){
 gradient(c,0,0,1000,470,[[0,'#111228'],[.55,'#28335d'],[1,'#221938']]);
 for(let i=0;i<40;i++){
  const x=(hash(i)*1000+t*(3+i%7))%1000,y=hash(100+i)*350;
  if(i%3===0){c.save();c.translate(x,y);c.rotate((hash(i+7)-.5)*.9);rect(c,-19,-8,38,16,'#93b1d526');rect(c,-16,-6,32,12,'#92b5d442');c.restore();}
  else oval(c,x,y,1+i%3,1+i%3,'#b4e8d9aa');
 }
 for(let i=0;i<7;i++){
  const x=106+i*128;
  shape(c,'M'+x+' 2 l23 -6 -12 330 -27 0Z','#212441','#65597c');
 }
 shape(c,'M0 335 L1000 335 1000 470 0 470Z','#30344f');
 for(let j=0;j<10;j++){const x=j*130;shape(c,'M'+x+' 470 L'+(500+(x-500)*.44)+' 335',null,'#676c91',1);}
 shape(c,'M0 401 H1000 M0 368 H1000',null,'#676c91',1);
 shape(c,'M0 346 H1000',null,'#daaf70',4);
 rect(c,392,62,216,42,'#172238');words(c,'PLATFORM  ∅',420,91,23,'#b7efcf');
}
export class Renderer{
 constructor(canvas){
  this.canvas=canvas;this.c=canvas.getContext('2d');this.scene='street';this.previous='street';this.since=0;
  this.actors={v:{opacity:0,x:380},m:{opacity:0,x:622},e:{opacity:0,x:650}};
  this.target={};this.fx={};this.reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  new ResizeObserver(()=>this.resize()).observe(canvas);
  this.resize();requestAnimationFrame(this.loop);
 }
 resize(){
  const d=Math.min(devicePixelRatio||1,2),rect=this.canvas.getBoundingClientRect();
  this.w=this.canvas.width=Math.max(1,Math.round(rect.width*d));
  this.h=this.canvas.height=Math.max(1,Math.round(rect.height*d));
 }
 set(scene,target){
  if(scene!==this.scene){this.previous=this.scene;this.scene=scene;this.since=performance.now()/1000;}
  this.target=target;
 }
 effect(kind){this.fx[kind]=performance.now()/1000;}
 bg(scene,t){if(scene==='void')other(this.c,t);else street(this.c,t,scene);if(scene==='rift')breach(this.c,t);}
 loop=(ms)=>{
  requestAnimationFrame(this.loop);
  if(document.hidden)return;
  const now=ms/1000,t=this.reduced?0:now,dt=Math.min(.05,now-(this.last??now));this.last=now;
  const c=this.c;const scale=Math.max(this.w/1000,this.h/470);
  const left=(this.w-1000*scale)/2,top=(this.h-470*scale)/2;
  c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,this.w,this.h);
  c.setTransform(scale,0,0,scale,left,top);
  const beat=(kind,sec)=>this.reduced?0:clamp(1-(now-(this.fx[kind]??-10))/sec);
  const impact=beat('shake',.5);
  c.translate(Math.sin(t*108)*impact*8,Math.cos(t*93)*impact*4);
  const zoom=1+beat('rift',.85)*.055;c.translate(500*(1-zoom),235*(1-zoom));c.scale(zoom,zoom);
  const fade=this.reduced?1:clamp((now-this.since)/.65);
  if(fade<1)this.bg(this.previous,t);c.globalAlpha=fade;this.bg(this.scene,t);c.globalAlpha=1;
  const narrow=this.w/this.h<1.55,conf=this.target;
  const targets={v:conf.battle?(narrow?435:321):(conf.m?(narrow?442:382):500),m:narrow?558:622,e:narrow?565:700};
  if(conf.boss&&!conf.battle)targets.v=narrow?435:345;
  for(const key of ['v','m','e']){
   const a=this.actors[key],on=key==='e'?conf.boss:conf[key];
   const k=this.reduced?1:1-Math.exp(-dt*9);
   if(!a.opacity&&on)a.x=targets[key]+(key==='v'?-40:40);
   a.x=mix(a.x,targets[key]+(!on?(key==='v'?-34:34):0),k);
   a.opacity=mix(a.opacity,on?1:0,k);
  }
  const lunge=(kind)=>Math.sin(Math.PI*beat(kind,.37))*53;
  const v=this.actors.v,m=this.actors.m,e=this.actors.e;
  const sy=235-top/scale*.32,s=narrow?.96:1.12;
  if(v.opacity>.005)portrait(c,{x:v.x+lunge('attack'),y:sy,s,t,pose:conf.who==='Vail'?conf.pose:conf.alert?'alert':'calm',talk:conf.who==='Vail'&&conf.talk,alpha:v.opacity,glow:beat('skill',.55)>0});
  if(m.opacity>.005)portrait(c,{x:m.x,y:sy,s,t,mary:true,pose:conf.who==='Mary'?conf.pose:conf.alert?'alert':'calm',talk:conf.who==='Mary'&&conf.talk,alpha:m.opacity});
  if(e.opacity>.005)warden(c,e.x-lunge('enemy'),sy-9,narrow?.69:1,t,e.opacity,conf.charge,beat('hit',.34)>0);
  const skill=beat('skill',.57);
  if(skill){
   c.globalAlpha=skill;
   for(let i=0;i<10;i++)oval(c,mix(v.x,e.x,i/9)+Math.sin(i+t*9)*15,sy-24+Math.cos(i+t*8)*21,4+skill*5,4+skill*5,'#9afce1');
   c.globalAlpha=1;
  }
 };
}
