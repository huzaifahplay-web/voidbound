import test from 'node:test';
import assert from 'node:assert/strict';
import {story} from '../js/story.js';
import {initialPlayer,choose,reward} from '../js/progression.js';
import {newFight,playerMove,enemyMove,canLance} from '../js/combat.js';
import {save,load} from '../js/save.js';
const state=()=>({node:'start',player:initialPlayer(),flags:{}});
test('story branches reference valid nodes and all authored nodes are reachable',()=>{
 const seen=new Set(),special=['end','battle'];
 function walk(id){
  if(seen.has(id)||special.includes(id))return;
  assert.ok(story[id],id);seen.add(id);
  if(story[id].next)walk(story[id].next);
  else for(const option of story[id].choices)walk(option.next);
 }
 walk('start');walk('aftermath');assert.equal(seen.size,Object.keys(story).length);
});
test('trust unlocks equipment and pattern changes combat',()=>{
 const a=state();choose(a,story.check.choices[0]);assert.equal(a.flags.trust,true);
 choose(a,story.fork.choices[2]);assert.equal(a.player.equip,'Echo Ring');
 const b=state();choose(b,story.check.choices[1]);assert.equal(canLance(b),true);
 assert.equal(newFight(b).hp,87);assert.equal(newFight(a).hp,96);assert.equal(canLance(a),false);
});
test('guard mitigates charge, pulse disrupts, items are consumed',()=>{
 const s=state();s.battle=newFight(s);
 playerMove(s,'pulse');assert.equal(s.player.sp,11);assert.equal(enemyMove(s).damage,8);
 playerMove(s,'attack');enemyMove(s);
 playerMove(s,'guard');assert.equal(s.player.sp,14);assert.equal(enemyMove(s).damage,8);
 assert.ok(playerMove(s,'kit').healed>0);assert.equal(s.player.kits,1);
});
test('level up unlocks Echo Lance',()=>{
 const s=state();reward(s.player);assert.equal(s.player.level,2);assert.equal(s.player.exp,10);assert.ok(canLance(s));
});
test('manual and auto saves keep independent snapshots',()=>{
 const data=new Map();
 globalThis.localStorage={getItem:k=>data.get(k)??null,setItem:(k,v)=>data.set(k,v)};
 const s=state();save('1',s);s.player.hp=12;save('auto',s);
 assert.equal(load('1').state.player.hp,78);assert.equal(load('auto').state.player.hp,12);
 assert.equal(load('2'),null);
});
