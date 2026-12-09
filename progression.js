export const initialPlayer=()=>({level:1,exp:0,hp:78,sp:16,maxHp:78,maxSp:16,strength:5,intelligence:4,agility:4,courage:3,resistance:2,trust:0,kits:2,equip:'Street Jacket',title:'—',achievements:[]});
export function choose(state,choice){
 for(const [key,num] of Object.entries(choice.gain||{})) state.player[key]+=num;
 if(choice.flag) state.flags[choice.flag]=true;
 if(choice.flag==='echo'){
   state.player.equip='Echo Ring';
   state.player.title='Platform Listener';
   state.player.achievements.push('Knock Back');
 }
}
export function reward(player){
 player.exp+=110;
 player.achievements.push('First Arrival');
 while(player.exp>=player.level*100){
   player.exp-=player.level*100;
   player.level++;player.maxHp+=10;player.maxSp+=4;
   player.strength++;player.agility++;player.resistance++;
   player.hp=player.maxHp;player.sp=player.maxSp;
 }
}
