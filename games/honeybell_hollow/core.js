import * as life from './life.js';
import * as settlements from './colonies.js';
export * from './colonies.js';
export * from './hive-interior.js';
export * from './life.js';
import {classBlock,addExperience,burstRange,burstCooldown,tickAbility} from './training.js';
export * from './training.js';
import {emptyState, LIMIT, QUESTS, COLONY_STAGES, requestsFor, freshAbility} from './contract.js';
import {environment,rangeInfo,advanceWorld,EXPEDITIONS,WORLD_EDGE,isBlooming,nearbyDiscovery,readyExpeditions,LANDMARKS,TRAILS,nearbyLandmark,readyTrails} from './expeditions.js';
export * from './expeditions.js';
import * as wildlife from './adversaries.js';
import {frontierWarning,inThorns,tickFrontier} from './frontier.js';
export {emptyState, QUESTS, COLONY_STAGES};
export {SHELTERS,hidden,nearbyShelter,closestShelter,toggleHide} from './adversaries.js';
export const HIVE = {x:-5,z:2};
export const PATCHES = [
  {name:'Daisy Commons',x:3,z:6,color:0xfff8da,short:'Daisies'},
  {name:'Bluebell Grove',x:-13,z:-7,color:0xb3a7ef,short:'Bluebells'},
  {name:'Poppy Picnic',x:14,z:-5,color:0xf68d82,short:'Poppies'},
  {name:'Sunflower Hill',x:8,z:-17,color:0xffcf62,short:'Sunflowers'},
  {name:'Clover Corner',x:-15,z:16,color:0xf0b8d6,short:'Clover'},
];
export const FLOWERS = PATCHES.flatMap((p,k)=>Array.from({length:6},(_,i)=>({id:k*6+i,patch:k,x:p.x+Math.cos(i*Math.PI/3)*2.3,z:p.z+Math.sin(i*Math.PI/3)*2.3,color:p.color})));
export const FRIENDS=[{name:'Bumble',x:-18,z:-5},{name:'Mallow',x:14,z:-14},{name:'Peaches',x:-13,z:14}];
export const WEBS=[{x:-9,z:-4},{x:10,z:-13},{x:-14,z:11}];
export const CLOUDS=[{x:12,z:-10,radius:3.4,offset:0},{x:-13,z:10,radius:3.2,offset:8}];
export const WIND={x:3,z:-8,radius:4};
export const weatherPhase=(r,c)=>{const phase=(r.elapsed+c.offset)%18;return phase<3?'warning':phase<8?'rain':'rest';};
export function colonyInfo(s){let level=0;COLONY_STAGES.forEach((c,i)=>{if(s.colony.growth>=c.at)level=i;});return {level,...COLONY_STAGES[level],next:COLONY_STAGES[level+1]||null,growth:s.colony.growth};}
export function questProgress(s,id){const q=QUESTS[id],r=s.run;if(!q||!r)return 0;return Math.min(q.goal,({harvest:()=>r.harvest[q.patch],variety:()=>r.harvest.filter(n=>n>0).length,survey:()=>q.patches.filter(i=>r.surveyed.includes(i)).length,protect:()=>r.repelled,guard:()=>r.guarded,help:()=>r.helped.length,clear:()=>r.cleared.length})[q.kind]());}
export const readyRequests=s=>s.run?.requests.filter(q=>!q.claimed&&questProgress(s,q.id)>=QUESTS[q.id].goal)||[];
export function questDestination(s,id){const q=QUESTS[id],r=s.run;if(!q||!r)return HIVE;if(questProgress(s,id)>=q.goal)return {...HIVE,name:'Share the good news'};
  let points=[];if(q.kind==='harvest'||q.kind==='variety')points=FLOWERS.filter(f=>!r.flowers[f.id]&&(q.kind==='harvest'?f.patch===q.patch:!r.harvest[f.patch]));
  if(q.kind==='survey')points=PATCHES.filter((_,i)=>q.patches.includes(i)&&!r.surveyed.includes(i));
  if(q.kind==='help')points=FRIENDS.filter((_,i)=>!r.helped.includes(i));if(q.kind==='clear')points=WEBS.filter((_,i)=>!r.cleared.includes(i));
  if(q.kind==='guard')return {...PATCHES[3],name:'Sunflower watch'};if(q.kind==='protect')points=[...r.enemies,...r.threats.wasps].filter(e=>e.hp);
  const p=points.sort((a,b)=>distance(a,r)-distance(b,r))[0];return p?{...p,name:q.kind==='help'?`Help ${p.name}`:q.title}:{...HIVE,name:'Home, sweet hive'};
}
export function dangerAt(s){const r=s.run;if(!r||distance(r,HIVE)<4)return null;const frontier=frontierWarning(s);if(frontier)return frontier;const threat=wildlife.threatWarning(s,HIVE);if(threat)return threat;
  if(WEBS.some((w,i)=>!r.cleared.includes(i)&&distance(w,r)<1.8))return {kind:'web',text:'Sticky web! Use a wing flick to untangle the trail.'};
  const cloud=CLOUDS.find(c=>distance(c,r)<c.radius&&weatherPhase(r,c)!=='rest');if(cloud)return {kind:weatherPhase(r,cloud),text:weatherPhase(r,cloud)==='warning'?'Rain is coming! Leave the glowing cloud circle.':'Heavy raindrops! Dash out of the blue circle.'};
  if(!wildlife.hidden(s)&&distance(r,WIND)<WIND.radius&&(r.elapsed%12)<7)return {kind:'wind',text:'A gusty crossing! Hold Dash to push through.'};
  if(r.enemies.some(e=>e.hp&&distance(e,r)<4))return {kind:'hornet',text:'Hornet nearby! Use two wing bursts or fly home.'};const env=environment(s),range=rangeInfo(s);if(r.energy<20&&range.tier)return {kind:'weather',text:'Tired wings! Stop under a leaf to refill energy, or head home.'};if(['rain','storm'].includes(env.weather.id))return {kind:'weather',text:`${env.weather.name}: slower flight and wet wings. Shelters restore energy.`};if(range.tier>=2)return {kind:'distance',text:`${range.name}: stronger predators${env.night?' and cold night air':''}. Keep a leaf shelter nearby.`};return null;
}
export const ROLES = {
  worker:{name:'Worker bee',tag:'The little provider',action:'Gather nectar',speed:6.2,description:'Gather sweet nectar and bring a little sunshine home.',badge:'Gather · Deliver · Grow',color:'#d49324'},
  scout:{name:'Scout bee',tag:'The curious explorer',action:'Survey patch',speed:8.1,description:'Follow your curiosity. Find flowers and chart the meadow.',badge:'Explore · Discover · Guide',color:'#598e72'},
  fighter:{name:'Fighter bee',tag:'The brave protector',action:'Wing burst',speed:6.8,description:'Big heart, tiny armour. Keep your hive safe from wasps and hornets.',badge:'Patrol · Protect · Shine',color:'#bc7565'},
};
export const distance = (a,b)=>Math.hypot(a.x-b.x,a.z-b.z);
export const capacity = s=>8+s.upgrades.basket*2+s.training.skills.baskets*2;
export const maxHealth = s=>3+s.upgrades.heart+s.training.skills.vitality;
export const target = s=>{const completed=s.run?.phase==='complete'?1:0;return s.run?.role==='worker'?8+Math.min(3,Math.max(0,s.mastery.worker-completed))*4:s.run?.role==='scout'?Math.min(5,3+Math.max(0,s.mastery.scout-completed)):4+Math.min(3,Math.max(0,s.mastery.fighter-completed))*2;};
export const progress = s=>!s.run?0:s.run.role==='worker'?s.run.delivered:s.run.role==='scout'?s.run.surveyed.length:s.run.repelled;
export const readyToReport = s=>!!s.run && progress(s)>=target(s);
export function startShift(s,role) {
  if(!Object.hasOwn(ROLES,role)||classBlock(s,role))return false;s.training.role=role;
  s.run={role,ability:freshAbility(),x:HIVE.x+2,z:HIVE.z+3,bag:0,delivered:0,surveyed:[],repelled:0,health:maxHealth(s),energy:100,elapsed:0,flowers:Array(30).fill(0),cooldown:0,hurt:0,phase:'active',threats:wildlife.freshThreats(),harvest:Array(5).fill(0),helped:[],cleared:[],guarded:0,requests:requestsFor(role,s.day,s.mastery[role]),enemies:Array.from({length:6},(_,i)=>({x:Math.cos(i*1.047)*12,z:Math.sin(i*1.047)*12,hp:2,rest:0,hit:0}))};
  s.life.combo.chain=0;s.life.combo.remaining=0;s.life.combo.last=-1;return true;
}
export function nearestFlower(s) {return FLOWERS.filter(f=>s.run.flowers[f.id]===0).sort((a,b)=>distance(a,s.run)-distance(b,s.run))[0];}
export function prompt(s) {
  const r=s.run;if(!r||r.phase!=='active')return null;
  const cp=settlements.colonyPrompt(s);if(cp)return cp;
  const lp=life.lifePrompt(s);if(lp){if(!life.atLifeHive(s)&&[...r.enemies,...r.threats.wasps].some(e=>e.hp&&distance(e,r)<burstRange(s)))return {kind:'burst',label:'Wing burst',hint:'Shoo this pest, then enjoy your little discovery.'};return lp;}
  if(wildlife.hidden(s))return {kind:'unhide',label:'Leave the shelter',hint:'Or move to take flight.'};
  if(wildlife.nearbyShelter(s)>=0)return {kind:'hide',label:'Hide under the leaves',hint:'Tuck away from birds and wasps.'};
  if(distance(r,HIVE)<3.6){if(readyExpeditions(s).length)return {kind:'expedition_return',label:'Share your flower discoveries',hint:'New flowers help the whole colony grow.'};if(readyTrails(s).length)return {kind:'trail_return',label:'Share your adventure stories',hint:'Completed trails bring honey, XP and colony growth.'};if(r.bag)return {kind:'deliver',label:`Deliver ${r.bag} nectar`,hint:'Sweet things belong at home.'};if(readyToReport(s))return {kind:'report',label:'Finish your job',hint:'Ready requests are handed in too.'};if(readyRequests(s).length)return {kind:'quest',label:'Share the good news',hint:`${readyRequests(s).length} colony request(s) ready!`};return {kind:'rest',label:'Rest at the hive',hint:'Recharge your wings and hearts.'};}
  const discovery=nearbyDiscovery(s);if(discovery>=0){const e=EXPEDITIONS[discovery],bloom=isBlooming(s,discovery);if(!bloom&&[...r.enemies,...r.threats.wasps].some(e=>e.hp&&distance(e,r)<burstRange(s)))return {kind:'burst',label:'Wing burst',hint:'Shoo the pest while the flowers sleep.'};return {kind:bloom?'discover':'closed',label:bloom?`Discover ${e.flower.toLowerCase()}`:'These flowers are sleeping',hint:bloom?'Bring a flower map home to the colony.':e.bloom==='night'?'Night flowers open 19:00–05:00. Wait under a leaf.':'Day flowers open 05:00–19:00. Wait under a leaf.',expedition:discovery};}
  const site=nearbyLandmark(s);if(site>=0&&[...r.enemies,...r.threats.wasps].some(e=>e.hp&&distance(e,r)<burstRange(s)))return {kind:'burst',label:'Wing burst',hint:'Shoo the pest, then explore this little landmark.'};if(site>=0){const p=LANDMARKS[site],seen=s.world.visited.includes(site);return {kind:seen?(p.kind==='camp'?'camp':'memory'):'landmark',site,label:seen?(p.kind==='camp'?'Rest at '+p.name:'Remember '+p.name):{cache:'Find the treasure',rescue:'Help a little friend',observe:'Take a closer look',camp:'Discover this rest camp'}[p.kind],hint:p.name};}
  const web=WEBS.findIndex((w,i)=>!r.cleared.includes(i)&&distance(r,w)<2.5);if(web>=0)return {kind:'clear',label:'Flick away the web',hint:'A little wiggle makes the trail safe.',web};
  const friend=FRIENDS.findIndex((f,i)=>!r.helped.includes(i)&&distance(r,f)<2.5);if(friend>=0)return {kind:'help',label:`Help ${FRIENDS[friend].name}`,hint:'Share a little energy and point the way home.',friend};
  if(r.role==='worker'){const f=nearestFlower(s);if(f&&distance(r,f)<2)return {kind:'gather',label:r.bag>=capacity(s)?'Basket full · return home':'Gather nectar',hint:PATCHES[f.patch].name,flower:f.id};}
  if(r.role==='scout'){const p=PATCHES.findIndex((p,i)=>distance(r,p)<3.7&&!r.surveyed.includes(i));if(p>=0)return {kind:'survey',label:'Discover this patch',hint:PATCHES[p].name,patch:p};}
  if(r.role==='fighter'||[...r.enemies,...r.threats.wasps].some(e=>e.hp&&distance(e,r)<burstRange(s)))return {kind:'burst',label:'Wing burst',hint:'Near a wasp or hornet · burst twice'};
  return null;
}
function reward(s,points) {s.merit=Math.min(LIMIT,s.merit+points);}
function grow(s,amount){const before=colonyInfo(s).level;s.colony.growth=Math.min(LIMIT,s.colony.growth+amount);return COLONY_STAGES.filter((c,i)=>i>before&&c.at<=s.colony.growth).map(c=>c.name);}
function claimRequests(s){const completed=readyRequests(s);let honey=0,growth=0;for(const request of completed){const q=QUESTS[request.id];request.claimed=true;honey+=q.honey;growth+=q.growth;reward(s,50);s.colony.quests=Math.min(99999,s.colony.quests+1);}s.honey=Math.min(LIMIT,s.honey+honey);const milestones=grow(s,growth);return {quests:completed.map(q=>q.id),questHoney:honey,growth,milestones};}
export function interact(s,options={timed:true}){return addExperience(s,life.lifeAfter(s,interactAction(s,options)));}
export function frontierColonyAction(s,kind,arg){return addExperience(s,settlements.settlementAction(s,kind,arg));}
export function colonyAction(s,kind,arg){return addExperience(s,life.lifeAfter(s,life.lifeAction(s,kind,arg)));}
function interactAction(s,options) {
  const r=s.run,p=prompt(s);if(!p||r.cooldown>0)return null;
  if(p.kind==='colony_forage')return settlements.settlementAction(s,'forage',p.site);
  if(life.lifePrompt(s)?.kind===p.kind)return life.lifeAction(s,p.kind);
  if(p.kind==='hide'||p.kind==='unhide')return wildlife.toggleHide(s);
  if(p.kind==='closed'){r.cooldown=1;return {type:'rest',text:p.hint};}
  if(p.kind==='discover'){s.world.found.push(p.expedition);s.world.selected=p.expedition;r.cooldown=.7;reward(s,75);return {type:'discover',expedition:EXPEDITIONS[p.expedition].id,text:`${EXPEDITIONS[p.expedition].flower} discovered! Bring your flower map home.`};}
  if(p.kind==='expedition_return'){const ids=readyExpeditions(s);let honey=0,growth=0;for(const i of ids){s.world.returned.push(i);honey+=EXPEDITIONS[i].honey;growth+=EXPEDITIONS[i].growth;}if(ids.includes(s.world.selected))s.world.selected=-1;s.honey=Math.min(LIMIT,s.honey+honey);reward(s,ids.length*100);s.colony.quests=Math.min(99999,s.colony.quests+ids.length);r.cooldown=.7;return {type:'expedition_return',expeditions:ids.map(i=>EXPEDITIONS[i].id),growth,milestones:grow(s,growth),text:`New flowers for the colony! +${honey} honey.`};}
  if(p.kind==='landmark'){const site=LANDMARKS[p.site];s.world.visited.push(p.site);if(s.world.landmark===p.site)s.world.landmark=-1;s.honey=Math.min(LIMIT,s.honey+site.honey);reward(s,40);r.cooldown=.7;if(site.kind==='camp'){r.health=maxHealth(s);r.energy=100;}return {type:'landmark',site:site.id,kind:site.kind,growth:1,milestones:grow(s,1),text:site.story+` +${site.honey} honey.`};}
  if(p.kind==='camp'||p.kind==='memory'){const site=LANDMARKS[p.site];r.cooldown=1;if(p.kind==='camp'){r.health=maxHealth(s);r.energy=100;}return {type:'rest',text:site.story};}
  if(p.kind==='trail_return'){const ids=readyTrails(s);let honey=0,growth=0;for(const i of ids){s.world.trails.push(i);honey+=TRAILS[i].honey;growth+=TRAILS[i].growth;}s.honey=Math.min(LIMIT,s.honey+honey);reward(s,ids.length*100);s.colony.quests=Math.min(99999,s.colony.quests+ids.length);r.cooldown=.7;return {type:'trail_return',trails:ids.map(i=>TRAILS[i].id),growth,milestones:grow(s,growth),text:`Wonderful stories for the hive! +${honey} honey.`};}
  if(p.kind==='gather'){if(r.bag>=capacity(s))return {type:'full',text:'Your basket is full. Follow the hive marker home.'};const flourish=life.gatherLife(s,p.flower,options.timed);const amount=Math.min(1+s.training.skills.nectar+flourish.extra,capacity(s)-r.bag);r.bag+=amount;r.harvest[FLOWERS[p.flower].patch]=Math.min(999,r.harvest[FLOWERS[p.flower].patch]+amount);r.flowers[p.flower]=40;r.cooldown=.3;reward(s,5*amount);return {type:'gather',amount,...flourish,text:`${flourish.perfect?'Perfect! ':''}+${amount} nectar · ${flourish.chain} flower chain` ,x:FLOWERS[p.flower].x,z:FLOWERS[p.flower].z};}
  if(p.kind==='deliver'){const amount=r.bag,bonus=s.life.combo.bonus;s.honey=Math.min(LIMIT,s.honey+bonus);s.life.combo.bonus=0;r.delivered=Math.min(30,r.delivered+amount);r.bag=0;r.health=maxHealth(s);r.energy=100;reward(s,amount*10);r.cooldown=.4;return {type:'deliver',amount,text:`${amount} nectar delivered.${bonus?` +${bonus} combo honey!`:" Lovely teamwork!"}`};}
  if(p.kind==='survey'){r.surveyed.push(p.patch);reward(s,40);r.cooldown=.5;return {type:'survey',text:`${PATCHES[p.patch].name} discovered!`};}
  if(p.kind==='rest'){r.health=maxHealth(s);r.energy=100;r.cooldown=.5;return {type:'rest',text:'A little honey and a deep breath. All better!'};}
  if(p.kind==='help'){r.helped.push(p.friend);r.energy=Math.min(100,r.energy+15);r.cooldown=.5;reward(s,20);return {type:'help',text:`${FRIENDS[p.friend].name} is heading home. Thank you, friend!`,friend:p.friend};}
  if(p.kind==='clear'){r.cleared.push(p.web);r.cooldown=.5;reward(s,15);return {type:'clear',text:'One less tangle. The little wings can fly through!',web:p.web};}
  if(p.kind==='quest'){const result=claimRequests(s);r.cooldown=.6;return {type:'quest',text:'Happy wings, happy hive!',...result};}
  if(p.kind==='report'){if(s.life.trip)s.life.trip=null;const bonus=40+target(s)*5,result=claimRequests(s);s.honey=Math.min(LIMIT,s.honey+bonus);reward(s,100);s.jobs=Math.min(9999,s.jobs+1);s.mastery[r.role]=Math.min(9999,s.mastery[r.role]+1);r.phase='complete';result.milestones.push(...grow(s,2));result.growth+=2;return {type:'complete',text:'A sweet day’s work!',bonus,...result};}
  if(p.kind==='burst'){r.cooldown=burstCooldown(s);const wasps=wildlife.burstWasps(s);let hit=wasps.hit,kills=wasps.kills;if(wasps.kills){r.repelled=Math.min(20,r.repelled+wasps.kills);r.guarded=Math.min(20,r.guarded+wasps.guarded);reward(s,wasps.kills*25);}for(const e of r.enemies){if(e.hp&&distance(e,r)<burstRange(s)){e.hp--;e.hit=.5;hit++;if(!e.hp){e.rest=20;r.repelled=Math.min(20,r.repelled+1);if(distance(e,PATCHES[3])<8)r.guarded=Math.min(20,r.guarded+1);reward(s,25);kills++;}}}return {type:'burst',text:kills?'A little pest shooed away!':hit?'Good hit! One more burst.':'Wing burst',hit,kills,wasps:wasps.kills};}
  return null;
}
export function tick(s,dt,input={}) {
  const r=s.run;if(!r||r.phase!=='active')return [];
  dt=Math.max(0,Math.min(.05,dt));tickAbility(s,dt);const events=advanceWorld(s,dt),env=environment(s),range=rangeInfo(s);
  r.elapsed=Math.min(1e7,r.elapsed+dt);r.cooldown=Math.max(0,r.cooldown-dt);r.hurt=Math.max(0,r.hurt-dt);
  r.flowers=r.flowers.map(t=>Math.max(0,t-dt*(s.life.companion===0?1.25:1)*(env.night?.4:env.weather.id==='sunshine'?1.3:1)));
  let x=input.x||0,z=input.z||0,len=Math.hypot(x,z);if(len>1){x/=len;z/=len;}
  if(len>.05)r.threats.hidden=-1;
  const boost=input.boost&&len>.05&&r.energy>1,sticky=WEBS.some((w,i)=>!r.cleared.includes(i)&&distance(w,r)<1.8);const speed=ROLES[r.role].speed*life.lifeSpeed(s)*(1+s.upgrades.wings*.1+s.training.skills.agility*.06)*(r.role==='scout'&&r.ability.remaining>0?1.35:1)*(boost?1.65:1)*(sticky?.35:inThorns(s)?.55:1)*(1-(1-env.weather.speed)*(1-s.training.skills.weather*.2))*(r.energy<10?.65:1);
  r.x=Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,r.x+x*speed*dt));r.z=Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,r.z+z*speed*dt));const sheltered=wildlife.hidden(s)||distance(r,HIVE)<4||settlements.colonyRefuge(s);const resistance=1-s.training.skills.weather*.2,tailwind=r.role==='scout'&&r.ability.remaining>0;const drain=(range.tier*(2+(env.night?2:0))+env.weather.drain)*resistance*(tailwind?.5:1)*(s.life.companion===1?.75:1);const energyRate=sheltered?22:boost?-24*(tailwind?.5:1)-drain:len>.05?14-drain:8-drain*.5;r.energy=Math.min(100,Math.max(0,r.energy+dt*energyRate));
  if(!sheltered&&['breeze','storm'].includes(env.weather.id)&&len>.05){const drift=(env.weather.id==='storm'?1.8:.6)*(1+range.tier*.3)*(boost?.25:1)*resistance;r.x=Math.min(WORLD_EDGE,r.x+dt*drift);r.z=Math.max(-WORLD_EDGE,r.z-dt*drift*.3);}
  if(sticky)r.energy=Math.max(0,r.energy-dt*20);
  if(!wildlife.hidden(s)&&distance(r,WIND)<WIND.radius&&(r.elapsed%12)<7){r.x=Math.min(WORLD_EDGE,r.x+dt*(boost?.7:3)*resistance);r.z=Math.max(-WORLD_EDGE,r.z-dt*.5*resistance);}
  const hurt=(text,amount=1)=>{if(r.hurt||distance(r,HIVE)<4||settlements.colonyRefuge(s))return;if(life.lifeShield(s)){r.hurt=.6;events.push({type:'companion_block',text:'Peaches caught you in a cuddle shield!'});return;}if(r.ability.shield&&r.ability.remaining>0){r.ability.shield=false;r.ability.remaining=0;r.hurt=.6;events.push({type:'block',text:'Boop! Your honey shield softened that hit.'});return;}r.health=Math.max(0,r.health-amount);r.hurt=2;events.push({type:'hurt',text});if(!r.health){r.threats.hidden=-1;r.x=HIVE.x+2;r.z=HIVE.z+3;r.health=maxHealth(s);r.energy=100;if(s.life.trip){s.life.trip=null;s.life.focus='none';events.push({type:'ramble_end',item:'rescue',text:'Your outing satchels scattered, but your earned honey, skills and discoveries are safe.'});}events.push({type:'rescue',text:'Your friends brought you home. Your progress is safe!'});}};
  if(!wildlife.hidden(s)&&CLOUDS.some(c=>weatherPhase(r,c)==='rain'&&distance(c,r)<c.radius))hurt('A big raindrop! Dash out of the blue circle.');
  tickFrontier(s,dt,{boost,hurt});
  events.push(...wildlife.tickThreats(s,dt,HIVE,hurt));
  for(let i=0;i<r.enemies.length;i++){
    const e=r.enemies[i];e.hit=Math.max(0,e.hit-dt);if(!e.hp){e.rest=Math.max(0,e.rest-dt);if(!e.rest){e.hp=2;e.x=Math.cos(i*1.047)*17;e.z=Math.sin(i*1.047)*17;}continue;}
    const close=!wildlife.hidden(s)&&distance(e,r)<(r.role==='fighter'?10:4.5)&&distance(r,HIVE)>4;
    const tx=close?r.x:Math.cos(r.elapsed*.12+i*1.047)*13,tz=close?r.z:Math.sin(r.elapsed*.12+i*1.047)*13;
    const d=Math.hypot(tx-e.x,tz-e.z)||1;e.x+=(tx-e.x)/d*dt*(close?(r.role==='fighter'?2.4:1.8):1.1);e.z+=(tz-e.z)/d*dt*(close?(r.role==='fighter'?2.4:1.8):1.1);
    if(!wildlife.hidden(s)&&distance(e,r)<1.1&&!r.hurt&&distance(r,HIVE)>4){hurt('Ouch! Make some space and use your wing burst.');e.x=Math.max(-WORLD_EDGE,Math.min(WORLD_EDGE,e.x+2));}
  }
  events.push(...life.tickLife(s,dt),...settlements.tickColonies(s,dt));return events.map(e=>addExperience(s,life.lifeAfter(s,e)));
}
export function nextShift(s) {if(s.run?.phase!=='complete')return false;s.day=Math.min(10000,s.day+1);s.run=null;return true;}
export const upgradeCost=(s,key)=>30+(s.upgrades[key]||0)*35;
export function buyUpgrade(s,key){if(!Object.hasOwn(s.upgrades,key)||s.upgrades[key]>=3)return false;const cost=upgradeCost(s,key);if(s.honey<cost)return false;s.honey-=cost;s.upgrades[key]++;if(s.run)s.run.health=maxHealth(s);return true;}
