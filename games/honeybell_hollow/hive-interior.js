// Visits are session state. Saved bees remain at the safe exterior doorway;
// health/energy and every colony reward still use the existing save contract.
import {COLONY_STAGES} from './contract.js';
import {tickAbility} from './training.js';

export const HIVE_ROOMS = [
  {id:'rest',name:'Dreamleaf nook',icon:'☾',x:-8,z:2,color:0xb6caa0},
  {id:'nursery',name:'Little-wing nursery',icon:'♥',x:-7,z:-6,color:0xf0baa8},
  {id:'queen',name:'Queen’s garden',icon:'♛',x:0,z:-8,color:0xe2b15c},
  {id:'kitchen',name:'Nectar kitchen',icon:'⬡',x:7,z:-6,color:0xf0cb75},
  {id:'stories',name:'Story alcove',icon:'✧',x:8,z:2,color:0xaecbca},
  {id:'door',name:'Meadow door',icon:'↗',x:0,z:9,color:0xb1ca8e},
];
export const HIVE_RESIDENTS = [
  {id:'queen',name:'Queen Clover',role:'worker',x:0,z:-8,room:'queen'},
  {id:'nella',name:'Nella',role:'worker',x:-7,z:-6,room:'nursery'},
  {id:'bumble',name:'Bumble',role:'worker',x:7,z:-6,room:'kitchen',friend:0},
  {id:'mallow',name:'Mallow',role:'scout',x:8,z:2,room:'stories',friend:1},
  {id:'peaches',name:'Peaches',role:'fighter',x:3,z:6,room:'door',friend:2},
];
const distance=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
const maxHearts=s=>3+s.upgrades.heart+s.training.skills.vitality;
export const canEnterHive=s=>s.run?.phase==='active'&&distance(s.run,{x:-5,z:2})<4;
export function enterHive(s){
  if(!canEnterHive(s))return null;
  Object.assign(s.run,{x:-3.5,z:4, cooldown:0});s.run.threats.hidden=-1;
  return {x:0,z:7,resting:false,healing:0,restComplete:false,time:0,chats:{},goal:'rest'};
}
export function hivePopulation(s){return COLONY_STAGES.filter(c=>c.at<=s.colony.growth).at(-1);}
export function hiveRoom(v){return HIVE_ROOMS.reduce((a,b)=>distance(a,v)<distance(b,v)?a:b);}
export function hiveGoal(v){return HIVE_ROOMS.find(r=>r.id===v.goal)||HIVE_ROOMS[0];}
export function hivePrompt(s,v){
  if(!v||s.run?.phase!=='active')return null;
  if(v.resting)return {kind:'wake',label:'Stretch your wings',hint:v.restComplete?'All better. Ready when you are.':'Resting · hearts and wing energy recovering'};
  if(distance(v,HIVE_ROOMS[0])<2.4)return {kind:'sleep',label:'Curl up & rest',hint:'A soft leaf bed · heal hearts and restore energy'};
  if(distance(v,HIVE_ROOMS[5])<1.6)return {kind:'leave',label:'Fly into the meadow',hint:'Your next adventure is waiting'};
  const bee=HIVE_RESIDENTS.find(b=>distance(b,v)<2.4);
  return bee?{kind:'chat',bee:bee.id,label:`Chat with ${bee.name}`,hint:'A friendly buzz and a little company'}:null;
}
export function hiveAction(s,v){
  const p=hivePrompt(s,v);if(!p)return null;
  if(p.kind==='sleep'){v.resting=true;v.healing=0;v.restComplete=false;v.x=-8;v.z=2;return {type:'hive_rest'};}
  if(p.kind==='wake'){v.resting=false;return {type:'hive_wake'};}
  if(p.kind==='leave')return {type:'hive_leave'};
  if(p.kind==='chat'){const turn=v.chats[p.bee]||0;v.chats[p.bee]=(turn+1)%3;return {type:'hive_chat',bee:p.bee,turn};}
  return null;
}
export function clampHivePoint(point){const z=Math.max(-10,Math.min(11,point.z)),edge=13-Math.max(0,Math.abs(z)-6)*.65;return {x:Math.max(-edge,Math.min(edge,point.x)),z};}
export function tickHive(s,v,dt,input={}){
  if(!v||s.run?.phase!=='active')return [];
  dt=Math.max(0,Math.min(.05,dt));v.time+=dt;
  const r=s.run,events=[];r.cooldown=Math.max(0,r.cooldown-dt);r.hurt=Math.max(0,r.hurt-dt);tickAbility(s,dt);
  let x=input.x||0,z=input.z||0;const length=Math.hypot(x,z);if(length>1){x/=length;z/=length;}
  if(length>.05){v.resting=false;const speed=input.boost?7:5;v.x+=x*speed*dt;v.z+=z*speed*dt;}
  // Open room thresholds connect through the central hall. The wax rim is solid.
  Object.assign(v,clampHivePoint(v));
  if(v.resting){
    r.energy=Math.min(100,r.energy+dt*24);v.healing+=dt;
    if(v.healing>=1.25){v.healing-=1.25;r.health=Math.min(maxHearts(s),r.health+1);}
    if(r.energy===100&&r.health===maxHearts(s)&&!v.restComplete){v.restComplete=true;events.push({type:'hive_recovered',text:'Hearts full. Wings bright. Welcome home!'});}
  }
  return events;
}
export function hiveDialogue(s,id,turn=0){
  const colony=hivePopulation(s),next=COLONY_STAGES.find(c=>c.at>s.colony.growth),b=s.life.buildings;
  const lines={
    queen:[`Welcome home, little sunshine. ${colony.bees} bees now call this hive home. Every journey you make helps us grow.`,next?`${next.at-s.colony.growth} more growth until ${next.name.toLowerCase()}. Our little world gets warmer with every kindness.`:'Look at all these little wings! You helped this colony flourish.', 'Being brave also means knowing when to rest. Your leaf bed is always waiting.'],
    nella:[b.nursery?'The nursery is humming! Our little helpers bring nectar home while you explore.':'The babies are dreaming of their first flowers. A nursery upgrade will give our little helpers room to grow.',colony.bees>5?`New neighbours, new wiggles! There are ${colony.bees} of us now. Can you hear all those happy wings?`:'Just five of us so far. A small family with a very big heart.','Shhh… that little one is dreaming of being a scout. I can tell by the wing wiggles.'],
    bumble:[b.kitchen?'Fresh honey cakes! The kitchen can pack a snack for your next long flight.':'I’m testing a honey-cake recipe. Help us build the kitchen and I’ll pack snacks for your adventures.','One spoon for the cake, one spoon for the cook. That is a very important kitchen rule.','The sweetest nectar is the nectar you bring home to share.'],
    mallow:['I keep my best stories here. Outside is enormous… but this is my favourite place on the map.',s.world.returned.length?`You’ve brought home ${s.world.returned.length} flower discoveries. Our meadow feels a little bigger because of you.`:'Follow the flower trails when you’re ready. Bring a discovery home and we’ll celebrate together.','Even a scout needs a quiet afternoon. Shall we plan our next little adventure?'],
    peaches:['No wasps past this doorway. You can lower your guard here, friend.','Rest those wings. The meadow and its adventures will wait while you’re home.','My secret fighting technique? A good snack, a good nap, and a very loud buzz.'],
  };
  return lines[id]?.[turn%3]||'';
}
