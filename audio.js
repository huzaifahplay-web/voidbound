// All sounds are synthesized locally. Audio failure never blocks play.
export class Sound{
 settings={mute:false,volume:.45};
 start(){
  try{
   const Audio=window.AudioContext||window.webkitAudioContext;
   if(!Audio)return;
   if(!this.ctx){
    this.ctx=new Audio();
    this.master=this.ctx.createGain();this.master.connect(this.ctx.destination);
    this.ambient=this.ctx.createGain();this.ambient.gain.value=.055;this.ambient.connect(this.master);
    this.drone=[49,73.42,98].map(f=>{const o=this.ctx.createOscillator();o.type='sine';o.frequency.value=f;o.connect(this.ambient);o.start();return o;});
    const buffer=this.ctx.createBuffer(1,this.ctx.sampleRate*2,this.ctx.sampleRate),data=buffer.getChannelData(0);
    let prev=0;for(let i=0;i<data.length;i++){prev=.94*prev+.06*(Math.random()*2-1);data[i]=prev;}
    const rain=this.ctx.createBufferSource();rain.buffer=buffer;rain.loop=true;
    this.rainGain=this.ctx.createGain();rain.connect(this.rainGain);this.rainGain.connect(this.master);rain.start();
   }
   this.ctx.resume().catch(()=>{});this.mix(this.mode);
  }catch{}
 }
 mix(mode){
  this.mode=mode;
  if(!this.master)return;
  this.master.gain.setTargetAtTime(this.settings.mute?0:this.settings.volume,this.ctx.currentTime,.03);
  const base=mode==='battle'?55:mode==='void'?41.2:49;
  this.drone.forEach((o,i)=>o.frequency.setTargetAtTime(base*[1,1.498,2][i],this.ctx.currentTime,.35));
  this.rainGain.gain.setTargetAtTime(mode==='street'?.18:.018,this.ctx.currentTime,.4);
 }
 play(kind){
  if(!this.ctx||this.ctx.state!=='running'||this.settings.mute)return;
  const [freq,end,length,vol]=({ui:[580,390,.08,.07],text:[290,245,.04,.035],hit:[145,50,.24,.24],skill:[380,780,.36,.15],win:[523,784,.63,.16]})[kind];
  const now=this.ctx.currentTime,o=this.ctx.createOscillator(),g=this.ctx.createGain();
  o.type=kind==='hit'?'triangle':'sine';o.frequency.setValueAtTime(freq,now);o.frequency.exponentialRampToValueAtTime(end,now+length);
  g.gain.setValueAtTime(vol,now);g.gain.exponentialRampToValueAtTime(.001,now+length);o.connect(g);g.connect(this.master);o.start();o.stop(now+length);
 }
}
