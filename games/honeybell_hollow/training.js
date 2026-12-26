import {SKILLS,LEVEL_XP,CLASS_LEVEL,levelForXP,LIMIT,ROLES} from './contract.js';
export {SKILLS,LEVEL_XP,CLASS_LEVEL,levelForXP};
export const ABILITIES={
  worker:{id:'nectar_song',name:'Nectar song',skill:'nectar',description:'Wake harvested flowers within 6 m so they refill immediately.',color:0xffdb7c},
  scout:{id:'tailwind',name:'Tailwind',skill:'agility',description:'Fly 35% faster for 5 seconds, with half the wing fatigue.',color:0xa6e2ca},
  fighter:{id:'honey_shield',name:'Honey shield',skill:'burst',description:'A honey bubble absorbs one hit within the next 5 seconds.',color:0xd5c0ff},
};
export function trainingInfo(s){const t=s.training,level=levelForXP(t.xp),spent=Object.values(t.skills).reduce((a,b)=>a+b,0),floor=LEVEL_XP[level-1],ceiling=LEVEL_XP[level];return {level,points:level-1-spent,xp:t.xp,floor,ceiling:ceiling??null,progress:ceiling?(t.xp-floor)/(ceiling-floor):1,classUnlocked:t.legacyClasses||level>=CLASS_LEVEL};}
export const atHive=s=>!s.run||Math.hypot(s.run.x+5,s.run.z-2)<4;
export function classBlock(s,role){if(!ROLES.includes(role))return 'Choose a bee class.';if(!s.training.role||role===s.training.role)return null;if(!trainingInfo(s).classUnlocked)return `Class changes unlock at level ${CLASS_LEVEL}.`;if(s.run?.phase==='active')return 'Finish this shift before changing class.';if(!atHive(s))return 'Return to the hive to change class.';return null;}
export function changeClass(s,role){if(role===s.training.role||classBlock(s,role))return null;s.training.role=role;return {type:'class_change',role,text:'A new calling. Your XP and learned talents travel with you.'};}
export function learnSkill(s,key){if(!Object.hasOwn(SKILLS,key)||trainingInfo(s).points<1||s.training.skills[key]>=SKILLS[key].max)return null;s.training.skills[key]++;if(key==='vitality'&&s.run)s.run.health=Math.min(3+s.upgrades.heart+s.training.skills.vitality,s.run.health+1);return {type:'skill',skill:key,text:`${SKILLS[key].name} · rank ${s.training.skills[key]}`};}
export function respec(s){if(!atHive(s)||s.run?.bag||!Object.values(s.training.skills).some(n=>n))return null;for(const k of Object.keys(SKILLS))s.training.skills[k]=0;if(s.run){s.run.health=Math.min(s.run.health,3+s.upgrades.heart);s.run.ability.remaining=0;s.run.ability.shield=false;}return {type:'respec',text:'Your skill points are ready for a new path.'};}
export const burstRange=s=>(s.run.role==='fighter'?3.6:3)+s.training.skills.burst*.4;
export const burstCooldown=s=>(s.run.role==='fighter'?.65:.9)*(1-s.training.skills.burst*.1);
// XP follows settled actions only. Rest, failed actions, casting and restoration never earn XP.
export function addExperience(s,event){
  if(!event)return event;const before=trainingInfo(s),amount=({colony_establish:event.growth?80:0,evade:5,ramble_stop:10,ramble_bank:event.full?50:10,friendship:30,meadow_reward:30,gather:3,deliver:(event.amount||0)*2,survey:25,help:15,clear:10,discover:50,landmark:25,trail_return:(event.trails?.length||0)*60,expedition_return:(event.expeditions?.length||0)*60,quest:0,complete:75,burst:(event.kills||0)*15})[event.type]||0;
  const xp=amount+(event.quests?.length||0)*35;if(!xp)return event;const previous=s.training.xp;s.training.xp=Math.min(LIMIT,previous+xp);const after=trainingInfo(s);event.xp=s.training.xp-previous;
  if(after.level>before.level)event.levelUp={level:after.level,points:after.level-before.level,classUnlocked:!before.classUnlocked&&after.classUnlocked};return event;
}
export function abilityInfo(s,flowers=[]){
  const r=s.run,role=r?.role||s.training.role||'worker',spec=ABILITIES[role],learned=s.training.skills[spec.skill]>=2;
  const targets=r?flowers.filter(f=>r.flowers[f.id]>0&&Math.hypot(r.x-f.x,r.z-f.z)<6):[];
  const reason=!learned?`Learn ${SKILLS[spec.skill].name} rank 2`:!r||r.phase!=='active'?'Start a shift to use this ability':r.ability.cooldown>0?`Ready in ${Math.ceil(r.ability.cooldown)}s`:r.energy<25?'Needs 25 wing energy':r.threats.hidden>=0?'Leave the shelter first':role==='worker'&&!targets.length?'Fly near harvested flowers':null;
  return {...spec,role,learned,ready:!reason,reason,targets,cooldown:r?.ability.cooldown||0,remaining:r?.ability.remaining||0};
}
export function castAbility(s,flowers){const a=abilityInfo(s,flowers);if(!a.ready)return null;const r=s.run;r.energy-=25;r.ability.cooldown=24;r.ability.remaining=a.role==='worker'?0:5;r.ability.shield=a.role==='fighter';if(a.role==='worker')for(const f of a.targets)r.flowers[f.id]=0;return {type:'ability',ability:a.id,role:a.role,text:a.role==='worker'?`${a.targets.length} flowers woke up to your nectar song!`:a.role==='scout'?'A little tailwind! Swift wings for five seconds.':'A honey bubble! Your next bump is cushioned.',color:a.color};}
export function tickAbility(s,dt){const a=s.run.ability;a.cooldown=Math.max(0,a.cooldown-dt);a.remaining=Math.max(0,a.remaining-dt);if(!a.remaining)a.shield=false;}
