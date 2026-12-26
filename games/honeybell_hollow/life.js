import {RAMBLES,BUILDINGS,PALS} from './honeybell-life.js';
import {LIMIT,LANDMARKS,COLONY_STAGES} from './contract.js';
import {environment} from './expeditions.js';
export {RAMBLES,BUILDINGS,PALS};
const home={x:-5,z:2,name:'Home · bank your outing'},near=(a,b,d=3.6)=>!!a&&Math.hypot(a.x-b.x,a.z-b.z)<d;
export const atLifeHive=s=>!!s.run&&near(s.run,home);
const live=s=>s.run?.phase==='active';
const earn=(s,honey,seeds=0,growth=0)=>{s.honey=Math.min(LIMIT,s.honey+honey);s.life.seeds=Math.min(9999,s.life.seeds+seeds);s.merit=Math.min(LIMIT,s.merit+honey);const before=s.colony.growth;s.colony.growth=Math.min(LIMIT,before+growth);return COLONY_STAGES.filter(c=>c.at>before&&c.at<=s.colony.growth).map(c=>c.name);};
export const perfectWindow=s=>{const phase=(s.run?.elapsed||0)%1.8/1.8;return {phase,perfect:phase>=.38&&phase<=.68};};
export function gatherLife(s,flower,timed){const c=s.life.combo,perfect=timed&&perfectWindow(s).perfect;if(c.last===flower||!c.remaining)c.chain=0;c.chain=Math.min(12,c.chain+1);c.best=Math.max(c.best,c.chain);c.last=flower;c.remaining=7;const bonus=(perfect?2:0)+(c.chain%3===0?3:0);c.bonus=Math.min(999,c.bonus+bonus);return {perfect,chain:c.chain,extra:perfect?1+(s.life.companion===0&&s.life.pals[0].chapter===3?1:0):0,bonus};}
export function friendProgress(s,kind,amount=1){for(let i=0;i<3;i++){const p=s.life.pals[i],q=PALS[i].chapters[p.chapter];if(q?.kind===kind)p.progress=Math.min(q.goal,p.progress+amount);}}
export function lifeAfter(s,event){if(!event)return event;if(event.type==='evade'&&s.life.combo.chain&&s.run.bag){s.life.combo.remaining=7;s.life.combo.bonus=Math.min(999,s.life.combo.bonus+2);event.text+=' Sweet dodge! +2 combo honey aboard.';}const counts={gather:event.amount,deliver:event.amount,help:1,clear:1,protect:event.kills,ramble_stop:1,ramble_bank:event.full?1:0,meadow_reward:1};for(const[k,n]of Object.entries(counts))if(n&&(k===event.type||k==='protect'&&event.type==='burst'))friendProgress(s,k,n);return event;}
export const lifeSpeed=s=>(s.life.snackTime>0?1.2:1)*(s.life.companion===1?(s.life.pals[1].chapter===3?1.12:1.08):1);
export function lifeShield(s){if(s.life.companion!==2||s.life.companionTime>0)return false;s.life.companionTime=s.life.pals[2].chapter===3?30:45;return true;}
export function rambleGoal(s){const t=s.life.trip;if(!t)return null;const q=RAMBLES[t.route];return t.heading==='home'||t.detour||t.stops===3&&t.heading!=='detour'?home:{...(t.heading==='detour'?q.detour:q.stops[t.stops]),name:t.heading==='detour'?'Optional golden seed':`${q.name} · satchel ${t.stops+1}/3`};}
export function meadowEvent(s){
 const t=s.world.elapsed,weather=Math.floor(t/45)%8,dayPhase=t%240;
 let kind,start,end;if(weather===4||weather===7){kind='rainbow';start=Math.floor(t/45)*45;end=start+45;}
 else if(dayPhase>=90&&dayPhase<135){kind='fireflies';start=Math.floor(t/240)*240+90;end=start+45;}
 else if(t%360>=20&&t%360<100){kind='trader';start=Math.floor(t/360)*360+20;end=start+80;}
 else return null;
 const id=start*3+['rainbow','fireflies','trader'].indexOf(kind),side=Math.floor(start/240)%2?-1:1;
 const points=kind==='rainbow'?[{x:12*side,z:18},{x:22*side,z:24},{x:30*side,z:16},{x:36*side,z:5}]:kind==='fireflies'?[{x:-16,z:-15},{x:-24,z:-23},{x:-15,z:-31},{x:-4,z:-29},{x:4,z:-20},{x:-3,z:-13}]:[{x:12*side,z:14}];
 const e=s.life.event,step=e.id===id?e.step:0,done=e.id===id&&e.done;
 return {id,kind,points,step,done,remaining:end-t,name:{rainbow:'After-rain rainbow trail',fireflies:'Sunset firefly race',trader:'Pip’s travelling seed cart'}[kind]};
}
export function lifeGoal(s){if(s.life.focus==='trip')return rambleGoal(s);const e=meadowEvent(s);if(s.life.focus==='event'&&e&&!e.done)return {...e.points[Math.min(e.step,e.points.length-1)],name:e.name};return null;}
export function lifePrompt(s){
 if(!live(s)||s.run.threats.hidden>=0)return null;const l=s.life,t=l.trip;
 if(t&&atLifeHive(s)&&t.stops>0)return {kind:'ramble_bank',label:'Bank this outing',hint:`${t.stops}/3 satchels${t.detour?' + golden seed':''} · your permanent progress stays safe`};
 if(t&&t.heading!=='home'&&((t.stops<3&&near(s.run,RAMBLES[t.route].stops[t.stops],3))||(t.heading==='detour'&&!t.detour&&near(s.run,RAMBLES[t.route].detour,3))))return {kind:'ramble_stop',label:t.heading==='detour'?'Collect the golden seed':'Collect seed satchel',hint:'E · then follow the next marker'};
 const e=meadowEvent(s);if(e&&!e.done&&near(s.run,e.points[Math.min(e.step,e.points.length-1)],3)){
  if(e.kind==='rainbow')return {kind:'rainbow',label:'Follow the rainbow',hint:`Dewdrop ${e.step+1}/4 · +30 honey & 3 seeds at the end`};
  if(e.kind==='fireflies'&&!l.event.race)return {kind:'race_start',label:'Race the fireflies',hint:'Fly through six glowing hoops in 40 seconds'};
  if(e.kind==='trader')return {kind:'trade',label:'Trade with Pip',hint:'10 honey → 2 seeds · one trade per visit'};
 }
 if(l.buildings.nursery&&!l.nurseryTime&&near(s.run,{x:-9,z:5},2.3))return {kind:'nursery',label:'Pick nursery nectar',hint:'2 nectar · blooms again in 20 seconds'};
 return null;
}
export function lifeAction(s,kind,arg){
 if(!live(s))return null;const l=s.life,r=s.run,atHome=atLifeHive(s);
 if(kind==='ramble_start'){
  if(!atHome||l.trip||!Number.isInteger(arg)||!RAMBLES[arg])return null;l.trip={route:arg,remaining:RAMBLES[arg].seconds,stops:0,detour:false,heading:'route'};l.focus='trip';return {type:'ramble_start',text:`${RAMBLES[arg].name}! Collect satchels, then bank them at home.`,item:RAMBLES[arg].id};
 }
 if(kind==='ramble_heading'){const t=l.trip;if(!t||!['home','route','detour'].includes(arg)||arg==='detour'&&(t.stops!==3||t.detour))return null;t.heading=arg;l.focus='trip';return {type:'route',text:arg==='detour'?'One little detour. Watch your outing timer!':arg==='home'?'Head home to bank your satchels.':'Following the next seed satchel.'};}
 if(kind==='ramble_cancel'){if(!l.trip)return null;l.trip=null;l.focus='none';return {type:'ramble_end',text:'Outing tucked away. Your honey, skills and discoveries are safe.',item:'retreat'};}
 if(kind==='build'){if(!atHome||!Object.hasOwn(BUILDINGS,arg)||l.buildings[arg])return null;const b=BUILDINGS[arg];if(s.honey<b.honey||l.seeds<b.seeds)return null;s.honey-=b.honey;l.seeds-=b.seeds;l.buildings[arg]=true;return {type:'building',item:arg,text:`${b.name} is open! The hive has a new little home.`,growth:1,milestones:earn(s,0,0,1)};}
 if(kind==='bake'){if(!atHome||!l.buildings.kitchen||l.snacks>=3||s.honey<8)return null;s.honey-=8;l.snacks++;return {type:'snack_bake',text:'A warm flight snack, tucked into your pocket.'};}
 if(kind==='snack'){if(!l.snacks||l.snackTime>0)return null;l.snacks--;l.snackTime=45;r.energy=100;r.health=Math.min(3+s.upgrades.heart+s.training.skills.vitality,r.health+1);return {type:'snack',text:'Honey oat crumble! +1 heart, full energy, swift wings for 45 seconds.'};}
 if(kind==='friend_claim'){
  if(!atHome||!Number.isInteger(arg)||!PALS[arg])return null;const p=l.pals[arg],q=PALS[arg].chapters[p.chapter];if(!q||p.progress<q.goal)return null;p.chapter++;p.progress=0;const milestones=earn(s,15,1,2);return {type:'friendship',item:['bumble','mallow','peaches'][arg],text:PALS[arg].name+': '+q.thanks,growth:2,milestones};
 }
 if(kind==='companion'){if(!atHome||!Number.isInteger(arg)||arg< -1||arg>2||arg>=0&&!l.pals[arg].chapter||arg===l.companion)return null;l.companion=arg;return {type:'companion',text:arg<0?'Your friend will rest at the hive.':`${PALS[arg].name} is flying with you!`};}
 if(kind==='tunnel'){
  if(!l.buildings.tunnels||!Number.isInteger(arg))return null;
  const camp=LANDMARKS[arg],atCamp=LANDMARKS.some(p=>p.kind==='camp'&&near(r,p,4));
  if(arg===-1&&atCamp){r.x=home.x;r.z=home.z;}else if(atHome&&camp?.kind==='camp'&&s.world.visited.includes(arg)){r.x=camp.x;r.z=camp.z;}else return null;
  r.threats.hidden=-1;r.hurt=2;return {type:'tunnel',text:'Whoosh! The petal tunnel brought you safely through.'};
 }
 if(kind==='event_track'){const e=meadowEvent(s);if(!e||e.done)return null;l.focus='event';return {type:'route',text:e.name+' · follow the marker.'};}
 if(kind==='trip_track'){if(!l.trip)return null;l.focus='trip';return {type:'route',text:'Following your outing marker.'};}
 const p=lifePrompt(s);if(!p||p.kind!==kind||r.cooldown>0)return null;
 r.cooldown=.5;
 if(kind==='ramble_stop'){const t=l.trip;if(t.heading==='detour'){t.detour=true;t.heading='home';}else t.stops++;return {type:'ramble_stop',text:t.detour?'Golden seed found! Home for a celebratory buzz.':t.stops===3?'All three satchels! Bank them at home, or choose a golden-seed detour in Adventures.':`Satchel ${t.stops}/3! Another little stop awaits.`};}
 if(kind==='ramble_bank'){const t=l.trip,q=RAMBLES[t.route],full=t.stops===3,honey=t.stops*10+(full?q.honey:0)+(t.detour?35:0),seeds=t.stops+(t.detour?3:0),growth=full?3:1;l.trip=null;l.focus='none';if(full)l.trips=Math.min(9999,l.trips+1);return {type:'ramble_bank',full,item:q.id,growth,milestones:earn(s,honey,seeds,growth),text:`Home again! +${honey} honey · +${seeds} seeds · ${full?'a lovely outing':'a safe early return'}.`};}
 const e=meadowEvent(s);if(e&&l.event.id!==e.id)l.event={id:e.id,step:0,race:0,done:false};
 if(kind==='rainbow'){l.event.step++;if(l.event.step===4){l.event.done=true;l.focus='none';return {type:'meadow_reward',item:'rainbow',growth:2,milestones:earn(s,30,3,2),text:'At the rainbow’s end: three shimmering seeds and 30 honey!'};}return {type:'rainbow_step',text:`Rainbow dewdrop ${l.event.step}/4. Follow the next colour!`};}
 if(kind==='race_start'){l.event.race=40;l.event.step=0;l.focus='event';return {type:'race_start',text:'Ready, little wings? Fly through all six glowing hoops!'};}
 if(kind==='trade'){if(s.honey<10){r.cooldown=1;return {type:'full',text:'Pip needs 10 honey for a packet of two seeds.'};}s.honey-=10;l.seeds=Math.min(9999,l.seeds+2);l.event.done=true;l.focus='none';return {type:'trade',text:'Pip tips his little hat. Two seeds, just for you!'};}
 if(kind==='nursery'){const room=8+s.upgrades.basket*2+s.training.skills.baskets*2-r.bag;if(room<=0)return {type:'full',text:'Your basket is full. Deliver it at the hive first.'};const amount=Math.min(2,room);r.bag+=amount;r.harvest[0]=Math.min(999,r.harvest[0]+amount);l.nurseryTime=20;return {type:'gather',amount,x:-9,z:5,text:`+${amount} homegrown nectar`};}
 return null;
}
export function tickLife(s,dt){
 const l=s.life,events=[];for(const key of ['snackTime','nurseryTime','companionTime'])l[key]=Math.max(0,l[key]-dt);
 l.combo.remaining=Math.max(0,l.combo.remaining-dt);if(!l.combo.remaining){l.combo.chain=0;l.combo.last=-1;}
 if(l.trip){l.trip.remaining=Math.max(0,l.trip.remaining-dt);if(!l.trip.remaining){l.trip=null;if(l.focus==='trip')l.focus='none';events.push({type:'ramble_end',item:'timeout',text:'The outing is over. Only unbanked satchels were lost; all permanent progress is safe.'});}}
 const e=meadowEvent(s);if(e&&e.id!==l.event.id){l.event={id:e.id,step:0,race:0,done:false};events.push({type:'meadow_event',item:e.kind,text:`${e.name}! Open Adventures to follow this little surprise.`});}
 if(!e){if(l.focus==='event')l.focus='none';l.event.race=0;}
 if(e?.kind==='fireflies'&&l.event.race>0&&!l.event.done){
  l.event.race=Math.max(0,l.event.race-dt);
  if(!l.event.race){l.event.step=0;events.push({type:'race_end',text:'The fireflies won this time. Try again while the sky is golden.'});}
  else if(near(s.run,e.points[l.event.step],2.7)){l.event.step++;if(l.event.step===6){l.event.done=true;l.event.race=0;l.focus='none';events.push({type:'meadow_reward',item:'fireflies',growth:2,milestones:earn(s,40,3,2),text:'Six glowing hoops! +40 honey, 3 seeds, and a firefly victory dance!'});}else events.push({type:'race_ring',text:`Firefly hoop ${l.event.step}/6!`});}
 }
 return events;
}
