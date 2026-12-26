import {COLONY_SITES,emptySettlement} from './honeybell-colonies.js';
import {LIMIT,COLONY_STAGES} from './contract.js';
import {environment} from './expeditions.js';
export {COLONY_SITES};
const near=(a,b,d=4)=>!!a&&Math.hypot(a.x-b.x,a.z-b.z)<d;
export const colonyGarden=i=>({x:COLONY_SITES[i].x+7,z:COLONY_SITES[i].z+3});
export const colonyNear=s=>COLONY_SITES.findIndex(p=>near(s.run,p));
export const colonyRefuge=s=>s.colonies.sites.some((p,i)=>p.phase==='established'&&near(s.run,COLONY_SITES[i]));
export const colonyGoal=s=>s.colonies.focus<0?null:{...COLONY_SITES[s.colonies.focus],name:COLONY_SITES[s.colonies.focus].name};
export const colonyNotice=s=>{const i=s.colonies.sites.findIndex(p=>p.phase==='settling'&&(p.raid<=25||p.food<25||p.health<40));return i<0?null:{i,text:COLONY_SITES[i].name+(s.colonies.sites[i].raid<=25?' · wasps approaching!':' · supplies needed!')};};
export function foundingBlock(s,i){const site=COLONY_SITES[i];if(!site)return 'Choose a clearing.';if(s.run?.phase!=='active')return 'Begin a shift first.';if(!['empty','evacuated'].includes(s.colonies.sites[i].phase))return 'This colony already has a home.';if(!s.world.returned.includes(site.flower))return 'Bring this region’s flower discovery home first.';if(s.colonies.sites.filter(p=>p.phase==='settling').length>=2)return 'Help one of your two young colonies settle first.';if(s.honey<site.honey||s.life.seeds<site.seeds)return 'Save more honey and seeds, or keep investing in your home hive.';if(!near(s.run,site))return 'Fly to this clearing to found a colony.';return '';}
export function colonyPrompt(s){if(s.run?.phase!=='active'||s.run.threats.hidden>=0)return null;const i=colonyNear(s);if(i>=0)return {kind:'colony',site:i,label:s.colonies.sites[i].phase==='empty'?'Inspect colony clearing':'Visit '+COLONY_SITES[i].name,hint:'Found · supply · protect · rest'};const garden=COLONY_SITES.findIndex((_,k)=>['settling','established'].includes(s.colonies.sites[k].phase)&&near(s.run,colonyGarden(k),2.7));if(garden>=0)return {kind:'colony_forage',site:garden,label:s.colonies.sites[garden].forage?'Flowers regrowing':'Gather pioneer nectar',hint:'Any bee · 2 nectar for deliveries · regrows in 25 seconds'};return null;}
const event=(type,i,text,extra={})=>({type:'colony_'+type,site:COLONY_SITES[i].id,text,...extra});
const evacuate=p=>{const rewarded=p.rewarded;Object.assign(p,emptySettlement(),{phase:'evacuated',rewarded});};
export function settlementAction(s,action,i){
 if(s.run?.phase!=='active'||!Number.isInteger(i)||!COLONY_SITES[i])return null;
 const p=s.colonies.sites[i],site=COLONY_SITES[i],r=s.run,at=near(r,site),occupied=['settling','established'].includes(p.phase);
 if(action==='route'){s.colonies.focus=i;s.life.focus='none';s.world.selected=-1;s.world.landmark=-1;return {type:'route',text:'Following '+site.name+'.'};}
 if(action==='found'){if(foundingBlock(s,i))return null;s.honey-=site.honey;s.life.seeds-=site.seeds;Object.assign(p,emptySettlement(),{rewarded:p.rewarded,phase:'settling',food:55,health:100,raid:100});s.colonies.focus=i;return event('found',i,'Tiny pioneers, big dreams! Bring 3 nectar deliveries and help this colony settle.');}
 if(action==='forage'){const room=8+s.upgrades.basket*2+s.training.skills.baskets*2-r.bag;if(!occupied||!near(r,colonyGarden(i),2.7)||p.forage||room<=0)return null;const amount=Math.min(room,2);r.bag+=amount;p.forage=25;r.cooldown=.4;return event('forage',i,`+${amount} pioneer nectar · bring it to the new hive.`,{amount});}
 if(action==='travel'){const home=near(r,{x:-5,z:2});if(p.phase!=='established'||!home&&!at)return null;r.x=home?site.x:-5;r.z=home?site.z:2;r.threats.hidden=-1;r.hurt=2;return event('travel',i,home?'Welcome back, little pioneer!':'A safe flight along your colony’s pollen route.');}
 if(action==='evacuate'&&occupied){evacuate(p);return event('evacuate',i,'Everyone is safely home. The founding supplies were spent; rebuilding costs the full investment.');}
 if(!at||!occupied)return null;
 if(action==='supply'){if(p.phase!=='settling'||r.bag<4||p.food>75&&p.health>80&&p.deliveries===3)return null;r.bag-=4;p.food=Math.min(100,p.food+35);p.health=Math.min(100,p.health+20);p.deliveries=Math.min(3,p.deliveries+1);return event('supply',i,'Four nectar shared. +35 food · +20 shelter strength.');}
 if(action==='provision'){if(p.phase!=='settling'||s.honey<20||p.food>75&&p.health>80)return null;s.honey-=20;p.food=Math.min(100,p.food+35);p.health=Math.min(100,p.health+20);return event('provision',i,'Emergency honey shared. Keep bringing nectar to help the colony become independent.');}
 if(action==='guard'){const cost=r.role==='fighter'?15:30;if(p.phase!=='settling'||p.raid>25||r.energy<cost)return null;r.energy-=cost;p.raid=110;return event('guard',i,'Buzzz! The wasps scattered. Your pioneers wave their tiny wings.');}
 if(action==='rest'){if(p.phase==='settling'&&p.food<10)return null;if(p.phase==='settling')p.food-=10;r.health=3+s.upgrades.heart+s.training.skills.vitality;r.energy=100;r.hurt=2;return event('rest',i,p.phase==='settling'?'Rested · 10 colony food used.':'A warm welcome. Hearts and wings restored!');}
 if(action==='collect'){if(p.phase!=='established'||!p.surplus||s.honey===LIMIT)return null;const amount=Math.min(p.surplus,LIMIT-s.honey);p.surplus-=amount;s.honey+=amount;return event('collect',i,`+${amount} surplus honey. Your new neighbours are thriving!`);}
 return null;
}
export function tickColonies(s,dt){
 if(s.run?.phase!=='active')return [];dt=Math.max(0,Math.min(.05,dt));const events=[],env=environment(s);
 s.colonies.sites.forEach((p,i)=>{if(!['settling','established'].includes(p.phase))return;p.forage=Math.max(0,p.forage-dt);
  if(p.phase==='established'){if(p.surplus<40){p.production+=dt;if(p.production>=12){p.production-=12;p.surplus++;}}return;}
  const food=p.food,raid=p.raid;p.food=Math.max(0,p.food-dt*.15*COLONY_SITES[i].risk*(env.night?1.25:1)*(['rain','storm'].includes(env.weather.id)?1.75:1));
  if(food>=25&&p.food<25)events.push(event('warning',i,COLONY_SITES[i].name+' is low on food. Deliver nectar or emergency honey.'));
  if(!p.food)p.health=Math.max(0,p.health-dt*.65);else if(p.health>=40)p.age=Math.min(COLONY_SITES[i].seconds,p.age+dt);
  p.raid=Math.max(0,p.raid-dt);if(raid>25&&p.raid<=25)events.push(event('warning',i,'Wasps approaching '+COLONY_SITES[i].name+'! 25 seconds to guard the hive.'));
  if(!p.raid){p.raid=110;p.food=Math.max(0,p.food-20);p.health=Math.max(0,p.health-35);events.push(event('raid',i,'Wasps raided '+COLONY_SITES[i].name+'. Lost 20 food and 35 shelter strength.'));}
  if(!p.health){evacuate(p);events.push(event('evacuate',i,COLONY_SITES[i].name+' was evacuated. Every bee is safe; the founding investment was lost.'));return;}
  if(p.age===COLONY_SITES[i].seconds&&p.deliveries===3&&p.health>=40&&p.food>0){const first=!p.rewarded,before=s.colony.growth;Object.assign(p,{phase:'established',food:100,health:100,raid:0,rewarded:true});if(first){s.colony.growth=Math.min(LIMIT,before+8);s.merit=Math.min(LIMIT,s.merit+150);}events.push(event('establish',i,'A new home! Free rest, a pollen route to the home hive, and surplus honey.',{growth:first?8:0,milestones:COLONY_STAGES.filter(c=>c.at>before&&c.at<=s.colony.growth).map(c=>c.name)}));}
 });return events;
}
