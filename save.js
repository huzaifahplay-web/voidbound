const prefix='voidbound-phase1-v1:';
export const slots=['auto','1','2','3'];
export function read(key){
 try{return JSON.parse(localStorage.getItem(prefix+key));}catch{return null;}
}
export function write(key,value){
 try{localStorage.setItem(prefix+key,JSON.stringify(value));return true;}catch{return false;}
}
export function load(slot){
 const record=read(slot);
 return record?.version===1&&record.state?.player&&typeof record.state.node==='string'?record:null;
}
export function save(slot,state){return write(slot,{version:1,time:Date.now(),state});}
