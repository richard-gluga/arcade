import {PLACES,dist,clamp,route,XS} from './world.js';

export const PARTS=[
 {id:'insulated',name:'Nell’s insulated crate',icon:'food',copy:'Hot meals cool half as quickly.',source:'Finish Nell’s bakery story.'},
 {id:'restored',name:'Kit’s rebuilt drivetrain',icon:'car',copy:'12% stronger acceleration. Your Comet, brought back to life.',source:'Finish Kit’s restoration story.'},
 {id:'islander',name:'Rosa’s long-range kit',icon:'plane',copy:'25% less fuel use on every powered vehicle.',source:'Finish Rosa’s island story.'},
 {id:'grip',name:'Apex tyres',icon:'bike',copy:'18% more grip when recovering from a slide.',source:'Earn bronze in the rival championship.'},
 {id:'turbo',name:'Sprint flywheel',icon:'sun',copy:'Boost uses 20% less energy.',source:'Earn bronze in the delivery sprint.'},
 {id:'suspension',name:'Cloud suspension',icon:'fragile',copy:'30% less cargo damage from bumps and sharp turns.',source:'Earn bronze in precision parking.'},
];
export const PAINTS={original:{name:'Factory colours',color:null},bakery:{name:'Honey & Oat',color:'#e6b85d'},restored:{name:'Kit’s cherry red',color:'#bd5b50'},islander:{name:'Pelican turquoise',color:'#51a4a6'},champion:{name:'Champion violet',color:'#9871b3'},precision:{name:'Academy ivory',color:'#eee0bd'},sunset:{name:'Sunset sprint',color:'#e99c64'}};
export const CARGO={
 standard:{name:'Everyday cargo',icon:'box',copy:'Keep the load intact. Clean driving earns better tips.'},
 hot:{name:'Serve it hot',icon:'food',copy:'Meals cool after pickup. Heat carries between stops; an insulated crate halves cooling.'},
 flowers:{name:'Handle with love',icon:'flower',copy:'Sharp turns and slides bruise delicate cargo. Smooth corners build a care bonus.'},
 heavy:{name:'Heavy load aboard',icon:'crate',copy:'Loaded freight has 10% less speed, slower acceleration and longer braking distance.'},
 medicine:{name:'Urgent medical supplies',icon:'medical',copy:'A shorter deadline. Arrive on time with at least 80% care for a 75% lifesaver bonus.'},
};
export const cargoKind=(type,variant)=>variant==='medicine'?'medicine':type==='food'?'hot':type==='fragile'?'flowers':type==='freight'?'heavy':'standard';
export const skillNames={drift:'CLEAN DRIFT',parking:'PERFECT PARK',handoff:'QUICK HANDOFF',smooth:'SILK-SMOOTH',throw:'MAILBOX MASTER',shortcut:'LOCAL KNOWLEDGE'};
export const angleDelta=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
export function resetLeg(s){const k=s.extras.skill;k.bank=0;k.flags=[];k.origin={x:s.position.x,y:s.position.y};k.distance=0;k.drift=0;k.clean=0;k.heading=s.position.angle;}
export function clearContract(s){s.extras.story=null;s.extras.activity=null;if(s.extras.joint?.route)s.extras.joint=null;resetLeg(s);s.extras.cargo={kind:'standard',heat:100,stress:0};}
export function loadCargo(s){resetLeg(s);s.extras.cargo.heat=100;s.extras.cargo.stress=0;if(s.extras.activity)s.extras.activity.started=true;}
export function awardSkill(s,kind,base=8){const k=s.extras.skill;if(!s.job?.loaded||k.flags.includes(kind))return null;k.flags.push(kind);k.chain=Math.min(20,k.chain+1);k.best=Math.max(k.best,k.chain);const amount=Math.round(base*(1+Math.min(10,k.chain-1)*.1));k.bank=Math.min(2500,k.bank+amount);return {type:'skill',kind,amount,chain:k.chain};}
export function skillTick(s,dt,before,input,hit){
 const k=s.extras.skill,events=[],j=s.job;k.cooldown=Math.max(0,k.cooldown-dt);if(!j?.loaded||s.exam){k.heading=s.position.angle;return events;}
 const moved=dist(before,s.position);k.distance=Math.min(100000,k.distance+moved);const turn=Math.abs(angleDelta(s.position.angle,k.heading))/dt;k.heading=s.position.angle;
 if(hit){k.chain=0;k.bank=Math.floor(k.bank*.5);k.drift=0;k.clean=0;events.push({type:'skill-broken'});}
 const goal=PLACES[j.stops[j.index]],progress=dist(k.origin,goal)-dist(s.position,goal)>75;
 const wanted=Math.atan2(input.y||0,input.x||0),slide=input.brake&&s.position.speed>42&&Math.abs(angleDelta(wanted,s.position.angle))>.24;
 k.drift=slide&&!hit?Math.min(2,k.drift+dt):0;
 if(k.drift>.25&&progress){const event=awardSkill(s,'drift',12);if(event)events.push(event);}
 const gentle=turn<.95&&!input.brake&&!hit&&s.position.speed>25;
 k.clean=gentle?Math.min(20,k.clean+dt):0;
 if(k.clean>4&&progress&&s.extras.cargo.kind==='flowers'){const event=awardSkill(s,'smooth',16);if(event)events.push(event);}
 const aligned=Math.abs(Math.sin(s.position.angle-(XS.includes(goal.x)?Math.PI/2:0)))<.22;
 if(k.distance>100&&dist(s.position,goal)<23&&s.position.speed<8&&aligned){const event=awardSkill(s,'parking',10);if(event)events.push(event);}
 const cargo=s.extras.cargo,padded=s.extras.part==='suspension'?.7:1;
 if(cargo.kind==='hot'){cargo.heat=Math.max(0,cargo.heat-dt*.48*(s.extras.part==='insulated'?.5:1));j.quality=Math.min(j.quality,cargo.heat);}
 if(cargo.kind==='flowers'&&s.position.speed>35){const stress=dt*Math.max(0,turn-.95)*3*padded;cargo.stress=Math.min(100,cargo.stress+stress);j.quality=Math.max(0,j.quality-stress);}
 return events;
}
export function handoffSkill(s){const j=s.job,k=s.extras.skill;if(k.distance>100&&j.elapsed<j.limit*.45)return awardSkill(s,'handoff',8);return null;}
export function paperAim(s,angle,power){const range=35+clamp(power,0,1)*165,p=s.position;return {x:p.x+Math.cos(angle)*range+Math.cos(p.angle)*p.speed*.18,y:p.y+Math.sin(angle)*range+Math.sin(p.angle)*p.speed*.18};}
export function paperResult(s,angle,power){if(!s.job?.loaded||s.job.type!=='newspaper'||s.airborne||s.exam||s.law.pursuit)return {ok:false,message:'Load a paper round before aiming a throw.'};if(!Number.isFinite(angle)||!Number.isFinite(power)||s.extras.skill.cooldown>0)return {ok:false,message:'Give the next paper a moment.'};const end=paperAim(s,angle,power),goal=PLACES[s.job.stops[s.job.index]],error=dist(end,goal),range=dist(s.position,goal),perfect=error<16&&range>55&&s.position.speed>18;s.extras.skill.cooldown=1.2;
 return {ok:true,hit:error<48&&range<=245,perfect,error,range,end,from:{x:s.position.x,y:s.position.y}};}
export function paperSkill(s,result){const k=s.extras.skill;k.throwChain=result.perfect?Math.min(10,k.throwChain+1):0;const amount=Math.round(8+Math.min(12,result.range/18)+(result.perfect?8+k.throwChain*2:0));return awardSkill(s,'throw',amount);}

export const STORIES=[
 {name:'Nell',title:'A bakery with big plans',icon:'bread',color:'#bd864d',unlock:3,part:'insulated',paint:'bakery',contract:'The daily bread',chapters:[
  {title:'A warm introduction',type:'food',pickup:5,stops:[1,3],line:'“Two tasters. One very small oven. Help me find my first regulars?”'},
  {title:'Room at the market',type:'food',pickup:5,stops:[7,14],line:'“They loved the buns! The market has offered me a stall.”'},
  {title:'Across the canal',type:'food',pickup:5,stops:[24,35],line:'“Our new kitchen is open. Take these to our southern neighbours.”'},
  {title:'The grand opening',type:'food',pickup:5,stops:[26,30],line:'“Tonight we feed the pier crew and the home team. You helped build this.”'},
 ]},
 {name:'Kit',title:'The Comet rides again',icon:'car',color:'#8b6c86',unlock:12,part:'restored',paint:'restored',contract:'The motor club',chapters:[
  {title:'One box of possibilities',type:'parcel',pickup:18,stops:[8,11],line:'“That Comet has good bones. Run these parts while I plan the rebuild.”'},
  {title:'The parts hunt',type:'parcel',pickup:18,stops:[15,33],line:'“A specialist down south found the last parts we need.”'},
  {title:'A proper road test',type:'parcel',pickup:36,stops:[31,22],line:'“New bearings, clean gears. Let’s see how she likes the hills.”'},
  {title:'A new coat, an old friend',type:'parcel',pickup:18,stops:[10,24],line:'“You kept the workshop moving. Your first car deserves its second life.”'},
 ]},
 {name:'Rosa',title:'Letters beyond the bay',icon:'lighthouse',color:'#548d98',unlock:20,part:'islander',paint:'islander',contract:'The island lifeline',chapters:[
  {title:'A parcel for the keeper',type:'fragile',pickup:7,stops:[9,22],line:'“My family lives beyond the water. For now, would you carry these keepsakes?”'},
  {title:'News from the islands',type:'parcel',pickup:18,stops:[9,11],line:'“The island clinic is growing. There are supplies to gather.”'},
  {title:'Ready for departure',type:'fragile',pickup:7,stops:[11,19],line:'“Everything is ready at Saltwind. One day you’ll fly the last leg yourself.”'},
  {title:'A promise across the sea',type:'air',pickup:19,stops:[21,37],line:'“Coral Key, then Pelican Cay. Tell them Rosa sent you, and that you kept your promise.”'},
 ]},
];
export function finishStory(s,onTime,quality){const story=s.extras.story;if(!story)return [];story.clean&&=onTime&&quality>=60;if(s.job)return [];const info=STORIES[story.id],events=[];
 if(story.clean){s.extras.stories[story.id]++;events.push({type:'story-chapter',id:story.id,chapter:story.chapter+1});if(s.extras.stories[story.id]===4){unlockReward(s,info.part,info.paint);if(story.id===1){const car=s.vehicles.find(v=>v.id==='hatchback');if(car)car.condition=100;}events.push({type:'story-complete',id:story.id,amount:250*(story.id+1)});}}
 else events.push({type:'story-retry',id:story.id});s.extras.story=null;return events;}
export function unlockReward(s,part,paint){if(!s.extras.parts.includes(part))s.extras.parts.push(part);if(!s.extras.paints.includes(paint))s.extras.paints.push(paint);if(s.extras.part==='stock')s.extras.part=part;}
export const ACTIVITIES=[
 {id:'championship',name:'Bay Courier Cup',icon:'flag',copy:'Three delivery legs against the purple couriers. Win at least two with cargo intact.',part:'grip',paint:'champion',unlock:3},
 {id:'parking',name:'The Perfect Arrival',icon:'car',copy:'Three marked bays. Stop precisely, match the arrow and hold for two seconds.',part:'suspension',paint:'precision',unlock:12},
 {id:'sprint',name:'Golden Hour Sprint',icon:'clock',copy:'Three fast handoffs on one running clock. Every collision adds five seconds.',part:'turbo',paint:'sunset',unlock:3},
];
export const PARKING=[{x:775,y:1160,angle:0},{x:1110,y:840,angle:Math.PI},{x:1280,y:1020,angle:Math.PI/2}];
export function activityLimit(s){const a=s.extras.activity;return !a?0:a.id==='parking'?100-a.tier*12:a.id==='sprint'?Math.round((s.vehicle==='bicycle'?83:s.vehicle==='roadbike'?67:58)-a.tier*8):300;}
export function activityTarget(s){const a=s.extras.activity;return a?.id==='parking'?PARKING[Math.min(2,a.stage)]:null;}
export function settleActivity(s,passed){const a=s.extras.activity;if(!a)return null;const id=ACTIVITIES.findIndex(c=>c.id===a.id),info=ACTIVITIES[id],medal=passed?a.tier+1:0,first=medal>s.extras.medals[id];s.extras.bests[id]=Math.max(s.extras.bests[id],passed?Math.max(1,Math.round(10000-a.elapsed*20+a.score*150)):0);if(passed){s.extras.medals[id]=Math.max(s.extras.medals[id],medal);unlockReward(s,info.part,info.paint);}s.extras.activity=null;
 return {type:'activity-result',id:info.id,passed,medal,first,amount:passed?(first?180+medal*140:60):0,time:a.elapsed,score:a.score};}
export function activityTick(s,dt,hit){const a=s.extras.activity;if(!a)return [];
 if(hit&&a.started){a.faults=Math.min(20,a.faults+1);a.elapsed=Math.min(1200,a.elapsed+5);}
 if(a.id==='parking'){
  const t=activityTarget(s);if(!a.started){if(dist(s.position,t)<65){a.started=true;a.elapsed=0;}return [];}
  a.elapsed=Math.min(1200,a.elapsed+dt);const aligned=Math.abs(angleDelta(s.position.angle,t.angle))<.22,inside=dist(s.position,t)<15&&s.position.speed<6;
  a.hold=inside&&aligned?Math.min(2,a.hold+dt):0;if(a.hold>=2){a.stage++;a.score++;a.hold=0;if(a.stage>=3)return [settleActivity(s,a.elapsed<=activityLimit(s)&&a.faults<=2)];return [{type:'activity-gate',stage:a.stage}];}
 }else if(a.started)a.elapsed=Math.min(1200,a.elapsed+dt);
 if(a.elapsed>activityLimit(s)){const event=settleActivity(s,false);s.job=null;resetLeg(s);return [event];}return [];
}
export function activityHandoff(s,raceWon,onTime){const a=s.extras.activity;if(!a||a.id==='parking')return [];a.stage++;if(raceWon&&onTime)a.score++;if(s.job)return [];return [settleActivity(s,a.id==='championship'?a.score>=2&&a.elapsed<=activityLimit(s):a.elapsed<=activityLimit(s))];}
export const FLEET_DISTRICTS=[{name:'Old Town',places:[0,1,2,3,13,14]},{name:'Harbour & hills',places:[18,8,10,11,12,17]},{name:'Southern town',places:[36,24,25,27,30,31]},{name:'Outer islands',places:[19,20,21,37]}];
export const FLEET_CONTRACTS={local:{name:'Neighbourhood parcels',factor:1},rush:{name:'Express meals',factor:1.18},fragile:{name:'Careful couriers',factor:1.25},heavy:{name:'Commercial freight',factor:1.4},air:{name:'Island essentials',factor:1.55}};
export function fleetAllowed(vehicle,contract,district){return district===3?vehicle==='plane'&&contract==='air':vehicle!=='plane'&&contract!=='air'&&(contract!=='heavy'||['van','truck'].includes(vehicle));}
export function fleetTerms(s,d){const a=s.extras.assignments[d.id],heavy=a.contract==='heavy',match=a.contract==='rush'&&['bicycle','roadbike','hatchback'].includes(d.vehicle)||heavy&&['van','truck'].includes(d.vehicle)||a.contract==='fragile'&&a.specialty==='careful'||a.contract==='air'&&d.vehicle==='plane';return {duration:a.specialty==='swift'?65:75,multiplier:FLEET_CONTRACTS[a.contract].factor*(match?1.12:1)*(a.specialty==='careful'&&a.contract==='rush'?.93:1)};}
export function fleetRoute(s,d){const a=s.extras.assignments[d.id],pool=FLEET_DISTRICTS[a.district].places,from=PLACES[pool[d.deliveries%pool.length]],to=PLACES[pool[(d.deliveries+1)%pool.length]],path=route(from,to,d.vehicle==='plane');let length=0;const segments=[];for(let i=1;i<path.length;i++){const n=dist(path[i-1],path[i]);segments.push(n);length+=n;}let left=length*Math.min(1,d.clock/fleetTerms(s,d).duration);for(let i=0;i<segments.length;i++){if(left<=segments[i]){const a=path[i],b=path[i+1],f=segments[i]?left/segments[i]:0;return {x:a.x+(b.x-a.x)*f,y:a.y+(b.y-a.y)*f,angle:Math.atan2(b.y-a.y,b.x-a.x)};}left-=segments[i];}return {...to,angle:0};}
export function jointReady(s){const q=s.extras.joint;return !!q&&q.personal===3&&s.drivers.reduce((n,d)=>n+d.deliveries,0)-q.crewStart>=2;}
export function configureDriver(s,id,changes){if(!Number.isInteger(id)||!s.drivers[id])return {ok:false,message:'Choose a driver on your team.'};const d=s.drivers[id],next={...s.extras.assignments[id],...changes};if(!FLEET_DISTRICTS[next.district]||!FLEET_CONTRACTS[next.contract]||!['steady','swift','careful'].includes(next.specialty)||!fleetAllowed(d.vehicle,next.contract,next.district))return {ok:false,message:'Match this vehicle to a suitable district and contract.'};if(s.extras.joint)return {ok:false,message:'Finish the joint contract before changing team routes.'};s.extras.assignments[id]=next;d.clock=0;return {ok:true,message:'New route assigned. This driver begins at the local depot.'};}
export function chooseReward(s,kind,id){if(s.job||s.exam||s.law.pursuit||s.extras.activity)return {ok:false,message:'Finish the current work before visiting the custom shop.'};const list=kind==='part'?['stock',...s.extras.parts]:['original',...s.extras.paints];if(!list.includes(id))return {ok:false,message:'Earn this reward through customer stories or competitions.'};s.extras[kind]=id;return {ok:true,message:kind==='part'?'Workshop part fitted. One special part at a time.':'Fresh paint. Your city will recognise you.'};}
