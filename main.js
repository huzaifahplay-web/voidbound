import {story,locations} from './story.js';
import {initialPlayer,choose,reward} from './progression.js';
import {newFight,playerMove,enemyMove,canLance,skills} from './combat.js';
import {Renderer} from './renderer.js';
import {Sound} from './audio.js';
import {read,write,load,save,slots} from './save.js';

const $=id=>document.getElementById(id);
const ui=$('interface'),overlay=$('overlay'),panel=$('panel'),pause=$('pause'),effects=$('effects');
const visual=new Renderer($('scene')), sound=new Sound();
const settings={speed:27,mute:false,volume:.45,...read('settings')};
sound.settings=settings;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
let state=null,mode='menu',timer,noticeTimer,auto=false,skip=false,done=false,index=0,locked=false,token=0,storageWarned=false;
const special=['battle','end','defeat'];
const make=(tag,cls='',content='')=>{
 const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=content;return n;
};
function button(label,action,{primary=false,disabled=false,id}={}){
 const b=make('button',primary?'primary':'',label);b.disabled=disabled;if(id)b.id=id;
 b.addEventListener('click',()=>{sound.start();sound.play('ui');action();});return b;
}
const heading=(tag,txt)=>make(tag,'',txt);
function notify(message){
 $('notice').textContent=message;clearTimeout(noticeTimer);
 noticeTimer=setTimeout(()=>$('notice').textContent='',3000);
}
function checkpoint(){
 if(state&&!save('auto',state)&&!storageWarned){
  storageWarned=true;notify('Storage unavailable. Progress will last only until this tab closes.');
 }
}
function effect(cls,value,side){
 const e=make('div',cls,value??'');
 if(cls==='float'){
  const narrow=$('stage').clientWidth/$('stage').clientHeight<1.55;
  e.style.left=(side==='p'?(narrow?24:32):(narrow?69:70))+'%';e.style.top='36%';
 }
 effects.append(e);setTimeout(()=>e.remove(),760);
}
function dialog(title,...content){
 panel.replaceChildren(heading('h2',title),...content);
 const bar=make('div','toolbar');bar.append(button('Close',()=>overlay.close()));
 panel.append(bar);if(!overlay.open)overlay.showModal();
}
overlay.addEventListener('close',()=>{if(mode==='story')schedule();});
function menu(){
 token++;clearTimeout(timer);mode='menu';locked=false;pause.hidden=true;
 visual.set('street',{v:true,m:true,who:'Mary',pose:'smile'});sound.mix('street');
 $('location').textContent='PHASE 01 / KUALA LUMPUR';
 const hero=make('div','hero'),copy=make('div'),actions=make('div','hero-actions');
 copy.append(make('div','eyebrow','CASE 00 / CHAPTER 0'),heading('h1','VOIDBOUND'),make('p','','The Last Ordinary Night. A late walk through Kuala Lumpur takes a turn neither of you can explain.'));
 actions.append(button('New Game',()=>{
  if(load('auto')) dialog('Start a new game?',make('p','','This replaces the autosave. Manual slots will not change.'),button('Start new game',start,{primary:true}));
  else start();
 },{primary:true}),button('Continue',()=>slotDialog(false),{disabled:!slots.some(s=>load(s))}),
 button('Settings',options),button('Credits',()=>dialog('Credits',make('p','','VOIDBOUND · Phase 1'),make('p','','Original story, layered Canvas illustrations, interface and synthesized audio. No external assets or game engine.'))));
 hero.append(copy,actions);ui.replaceChildren(hero);
}
function start(){
 state={node:'start',player:initialPlayer(),flags:{},battle:null,battleStart:null,history:[]};
 auto=false;skip=false;go('start');if(overlay.open)overlay.close();
}
function slotDialog(writing){
 const group=make('div','actions');
 for(const slot of (writing?slots.slice(1):slots)){
  const entry=load(slot),name=slot==='auto'?'Autosave':'Slot '+slot;
  const label=name+' · '+(entry?'Lv. '+entry.state.player.level+' / '+new Date(entry.time).toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}):'Empty');
  const writeSlot=()=>{if(save(slot,state)){overlay.close();notify(name+' saved.');}else notify('Could not save. Browser storage is unavailable.');};
  group.append(button(label,()=>{
   if(writing){if(entry)dialog('Replace '+name+'?',button('Replace save',writeSlot,{primary:true}));else writeSlot();return;}
   if(!(story[entry.state.node]||special.includes(entry.state.node))){notify('This save cannot be loaded.');return;}
   state=entry.state;auto=false;skip=false;activate();overlay.close();
  },{disabled:!writing&&!entry}));
 }
 dialog(writing?'Save game':'Continue',group);
}
function options(){
 const option=(label,kind,key,min,max,step)=>{
  const box=make('label','',label),control=make('input');
  control.type=kind;if(kind==='range'){Object.assign(control,{min,max,step,value:settings[key]});}
  else control.checked=settings[key];
  control.addEventListener('input',()=>{settings[key]=kind==='checkbox'?control.checked:Number(control.value);write('settings',settings);sound.mix(sound.mode);});
  box.append(control);return box;
 };
 dialog('Settings',make('p','hint','Keyboard: Space / Enter advances dialogue. Escape closes menus.'),
 option('Slower text', 'range','speed',0,65,1),option('Volume','range','volume',0,1,.05),option('Mute','checkbox','mute'));
}
function journal(){
 const p=state.player,grid=make('div','stats'),gear=make('div','toolbar');
 if(state.flags.echo)for(const name of ['Street Jacket','Echo Ring'])gear.append(button(name,()=>{p.equip=name;checkpoint();journal();},{disabled:p.equip===name}));
 const values={'Level':p.level,'EXP':p.exp+' / '+p.level*100,'HP':p.hp+' / '+p.maxHp,'SP':p.sp+' / '+p.maxSp,'Strength':p.strength,'Intelligence':p.intelligence,'Agility':p.agility,'Courage':p.courage,'Void resistance':p.resistance,'Mary’s trust':p.trust};
 for(const [label,val] of Object.entries(values))grid.append(make('div','stat',label+': '+val));
 const quest=state.flags.clear?'Completed: Survive the Warden. New lead: Check Mary’s ticket.':state.battle?'Survive the Warden.':'Find Mary and discover where the reflection leads.';
 dialog('Field journal',grid,
 heading('h3','Skills'),make('p','','Rift Pulse · 5 SP. '+skills.pulse.tip+' Echo Lance · '+(canLance(state)?'Unlocked, 7 SP.':'Locked until level 2 or the reflection route.')),
 heading('h3','Inventory & equipment'),make('p','','First Aid ×'+p.kits+' · '+p.equip+' equipped'+(p.equip==='Echo Ring'?' (absorbs 2 damage per hit).':'.')),gear,
 heading('h3','Quest log'),make('p','',quest),
 heading('h3','Title & achievements'),make('p','',p.title+' / '+(p.achievements.join(', ')||'None yet')));
}
function history(){
 const list=make('ol');
 for(const entry of state.history)list.append(make('li','',entry.who+': '+entry.text));
 dialog('Dialogue history',list);
}
pause.addEventListener('click',()=>{
 if(locked)return;
 const g=make('div','actions');g.append(button('Field journal',journal),button('Save game',()=>slotDialog(true)),button('Settings',options),button('Title screen',()=>{overlay.close();menu();}));
 dialog('Paused',g);
});
function go(node){
 state.node=node;
 if(story[node]){
  state.history.push({who:story[node].who,text:story[node].text});
 }
 if(node==='battle'&&!state.battle){
  state.battleStart=JSON.parse(JSON.stringify(state.player));
  state.battle=newFight(state);
 }
 checkpoint();activate(true);
}
function activate(fresh=false){
 clearTimeout(timer);token++;locked=false;pause.hidden=false;pause.disabled=false;
 const node=state.node;
 if(node==='battle'){mode='battle';renderBattle();return;}
 if(node==='end'||node==='defeat'){result(node==='end');return;}
 mode='story';const part=story[node];
 if(fresh&&part.impact){
  visual.effect('rift');visual.effect('shake');
  if(!reduced)effect('flash');sound.play('skill');
 }
 sound.mix(part.scene==='void'?'void':'street');
 $('location').textContent=locations[part.scene];
 const top=make('div','dialogue-top'+(part.who==='System'?' warning':''));top.append(make('div','eyebrow',part.who),make('span','tag','THE LAST ORDINARY NIGHT'));
 const display=make('p','dialogue');display.id='line';
 const choices=make('div','choices');choices.id='choices';
 const controls=make('div','toolbar');
 controls.append(button('Next ▶',advance,{primary:true,id:'next'}),
  button('Auto: '+(auto?'On':'Off'),()=>{auto=!auto;skip=false;updateToggles();schedule();},{id:'auto'}),
  button('Skip: '+(skip?'On':'Off'),()=>{skip=!skip;auto=false;updateToggles();if(skip&&!done)finish();schedule();},{id:'skip'}),
  button('History',history));
 ui.replaceChildren(top,display,choices,controls);done=false;index=0;renderActors(true);
 if(skip||settings.speed===0)finish();else tick();
}
function renderActors(talk){
 const part=story[state.node];
 visual.set(part.scene,{v:true,m:!part.solo,boss:part.boss,alert:part.pose==='alert',pose:part.pose,who:part.who,talk});
}
function updateToggles(){
 $('auto').textContent='Auto: '+(auto?'On':'Off');$('skip').textContent='Skip: '+(skip?'On':'Off');
 $('auto').setAttribute('aria-pressed',String(auto));$('skip').setAttribute('aria-pressed',String(skip));
}
function tick(){
 const part=story[state.node];
 if(mode!=='story'||done)return;
 if(overlay.open){timer=setTimeout(tick,80);return;}
 const chars=Array.from(part.text);index++;
 $('line').textContent=chars.slice(0,index).join('');
 if(index%5===0&&['Vail','Mary'].includes(part.who))sound.play('text');
 if(index>=chars.length)finish();
 else timer=setTimeout(tick,settings.speed);
}
function schedule(){
 if(mode!=='story'||!done)return;
 clearTimeout(timer);
 const part=story[state.node];
 if(overlay.open||part.choices||special.includes(part.next))return;
 if(auto||skip)timer=setTimeout(advance,skip?86:Math.max(1200,part.text.length*25));
}
function finish(){
 if(done)return;
 clearTimeout(timer);done=true;
 const part=story[state.node];$('line').textContent=part.text;renderActors(false);
 if(part.choices){
  $('next').hidden=true;skip=false;updateToggles();
  for(const ch of part.choices){
   if(ch.need&&!state.flags[ch.need])continue;
   $('choices').append(button(ch.label,()=>{
    choose(state,ch);go(ch.next);
    if(ch.flag==='echo')notify('Equipped Echo Ring · Hidden title unlocked');
    else if(ch.flag==='trained')notify('Training complete · Stat increased');
    else notify('Choice recorded · Stats updated');
   },{primary:true}));
  }
  $('choices').querySelector('button')?.focus({preventScroll:true});
 }else{
  $('next').textContent=part.next==='battle'?'Face the Warden ▶':part.next==='end'?'End chapter ▶':'Next ▶';
  schedule();
 }
}
function advance(){
 if(mode!=='story'||overlay.open)return;
 if(!done){finish();return;}
 const next=story[state.node].next;
 if(next){go(next);if(mode==='story'&&!$('next').hidden)$('next').focus({preventScroll:true});}
}
function bar(meter,red){
 const track=make('div','track');track.setAttribute('aria-hidden','true');
 const fill=make('div','fill'+(red?' red':''));fill.id=meter;
 track.append(fill);return track;
}
function renderBattle(){
 $('location').textContent='ENCOUNTER 01 / PLATFORM ∅';sound.mix('battle');
 const head=make('div','battle-head');head.append(make('div','eyebrow enemy','BOSS / THE WARDEN'),make('span','tag'));head.lastChild.id='turn';
 const ep=make('div','tag');ep.id='enemyHP';
 const player=make('div','tag');player.id='playerHP';
 const log=make('p','combat-log');log.id='combatLog';log.setAttribute('aria-live','polite');
 const actions=make('div','battle-actions');
 for(const [id,t] of [['attack','Strike'],['pulse','Rift Pulse · 5 SP'],['lance','Echo Lance · 7 SP'],['guard','Guard · +3 SP'],['kit','First Aid']]){
  if(id==='lance'&&!canLance(state))continue;
  actions.append(button(t,()=>turn(id),{primary:id==='attack',id}));
 }
 ui.replaceChildren(head,ep,bar('enemyBar',true),player,bar('playerBar'),log,actions,make('div','hint','Guard on every third turn. First Aid restores up to 30 HP.'));
 updateBattle();
}
function updateBattle(){
 const p=state.player,b=state.battle;
 $('turn').textContent='TURN '+b.turn+(b.turn%3===0?' / CHARGING':'');
 $('enemyHP').textContent=b.hp+' / '+b.maxHp+' HP'+(b.disrupt?' · DISRUPTED':'');
 $('playerHP').textContent='VAIL · '+p.hp+' / '+p.maxHp+' HP · '+p.sp+' / '+p.maxSp+' SP';
 $('enemyBar').style.width=(b.hp/b.maxHp*100)+'%';$('playerBar').style.width=(p.hp/p.maxHp*100)+'%';
 $('combatLog').textContent=b.log;
 for(const id of ['attack','pulse','lance','guard','kit']){
  const el=$(id);if(!el)continue;
  el.disabled=locked||(id==='kit'&&(!p.kits||p.hp===p.maxHp))||(skills[id]&&p.sp<skills[id].cost)||false;
  if(id==='kit')el.textContent='First Aid ×'+p.kits;
 }
 pause.disabled=locked;
 visual.set('void',{v:true,boss:b.hp>0,battle:true,charge:b.turn%3===0,alert:true});
}
const wait=ms=>new Promise(resolve=>setTimeout(resolve,reduced?35:ms));
async function turn(action){
 if(mode!=='battle'||locked||overlay.open)return;
 const active=token;
 const move=playerMove(state,action);if(!move)return;
 locked=true;
 if(move.damage){
  visual.effect('attack');visual.effect('hit');
  if(action!=='attack')visual.effect('skill');
  if(!reduced)effect('float','−'+move.damage,'e');
  sound.play(action==='attack'?'hit':'skill');
 }else if(move.healed&&!reduced)effect('float','+'+move.healed,'p');
 updateBattle();
 await wait(500);if(token!==active)return;
 if(state.battle.hp<=0){
  reward(state.player);state.flags.clear=true;go('aftermath');
  sound.play('win');if(!reduced)effect('victory-wave');
  dialog('Victory / Level up',make('p','','The Warden is down. +110 EXP. Vail reached level '+state.player.level+' and learned Echo Lance. HP and SP restored.'));
  return;
 }
 const hit=enemyMove(state);visual.effect('enemy');visual.effect('shake');sound.play('hit');if(!reduced)effect('float','−'+hit.damage,'p');
 updateBattle();
 if(state.player.hp===0){go('defeat');return;}
 checkpoint();
 await wait(430);if(token!==active)return;
 locked=false;updateBattle();
}
function result(won){
 mode=won?'end':'defeat';
 $('location').textContent=won?'PHASE 01 / COMPLETE':'CONNECTION / LOST';
 visual.set('void',{v:won,m:won,boss:!won,alert:true,who:'Mary',pose:'alert'});
 const actions=make('div','actions');
 if(!won)actions.append(button('Retry encounter',()=>{
  state.player=JSON.parse(JSON.stringify(state.battleStart));state.battle=null;go('battle');
 },{primary:true}));
 actions.append(button('Field journal',journal),button('Title screen',menu));
 ui.replaceChildren(make('div','eyebrow',won?'THE LAST ORDINARY NIGHT':'DEFEAT'),heading('h2',won?'End of Phase 1':'The signal goes dark.'),make('p','hint',won?'Mary knew the way home. The question was which way she meant.':'Retry restores your HP, SP and items to their pre-fight values.'),actions);
}
document.addEventListener('keydown',e=>{
 if(e.repeat||overlay.open||mode!=='story'||e.target.closest('button,input'))return;
 if(e.code==='Space'||e.key==='Enter'){e.preventDefault();sound.start();advance();}
});
menu();
