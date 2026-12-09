export const skills={
 pulse:{name:'Rift Pulse',cost:5,tip:'Deals damage and Disrupts the next incoming hit.'},
 lance:{name:'Echo Lance',cost:7,tip:'High damage; unlocked at level 2 or by studying the reflection.'}
};
export function canLance(state){return state.flags.pattern||state.player.level>=2;}
export function newFight(state){
 return {hp:state.flags.pattern?87:96,maxHp:96,turn:1,disrupt:0,guard:false,log:'The Warden blocks the platform. It charges a heavy strike every third turn.'};
}
export function playerMove(state,action){
 const p=state.player,b=state.battle;
 if(!b||b.hp<=0||p.hp<=0)return null;
 if(action==='guard'){b.guard=true;p.sp=Math.min(p.maxSp,p.sp+3);b.log='You brace for impact and recover up to 3 SP.';return {damage:0};}
 if(action==='kit'){
   if(!p.kits||p.hp===p.maxHp)return null;
   const healed=Math.min(30,p.maxHp-p.hp);p.kits--;p.hp+=healed;b.log='First aid restores '+healed+' HP.';return {damage:0,healed};
 }
 let damage;
 if(action==='attack') damage=8+p.strength+Math.floor(p.agility/4)+(state.flags.bold&&b.turn===1?5:0);
 else {
   if(!skills[action]||p.sp<skills[action].cost||(action==='lance'&&!canLance(state)))return null;
   p.sp-=skills[action].cost;
   damage=action==='pulse'?12+p.intelligence:19+p.intelligence;
   if(action==='pulse')b.disrupt=1;
 }
 damage=Math.min(b.hp,damage);b.hp-=damage;
 b.log=(skills[action]?.name||'Strike')+' deals '+damage+(action==='pulse'?' damage and Disrupts the Warden.':' damage.');
 return {damage};
}
export function enemyMove(state){
 const p=state.player,b=state.battle,heavy=b.turn%3===0;
 let damage=Math.max(1,(heavy?28:14)-p.resistance-(p.equip==='Echo Ring'?2:0));
 if(b.disrupt){damage=Math.ceil(damage*.6);b.disrupt--;}
 if(b.guard)damage=Math.ceil(damage*.28);
 p.hp=Math.max(0,p.hp-damage);
 b.log=(heavy?'Signal Break':'Static Claw')+' hits for '+damage+(b.guard?' through your guard.':'.');
 b.guard=false;b.turn++;
 if(b.turn%3===0)b.log+=' The Warden is charging!';
 return {damage,heavy};
}
