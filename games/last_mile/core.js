import {shortcutAt} from './shortcuts.js';
import {emptyExtras} from './progress.js';
import {cargoKind,resetLeg,clearContract,loadCargo,skillTick,handoffSkill,paperResult,paperSkill,STORIES,ACTIVITIES,activityTarget,activityTick,settleActivity,activityHandoff,fleetTerms,fleetRoute,awardSkill,jointReady,finishStory} from './expansion.js';
import {deliveryReward,deliveryDetails} from './deliveries.js';
import {emptyLicences,emptyLaw,drivenId,licensed,civicBusy,civicTick,beginTest,examStep} from './civic.js';
import {PLACES,DEPOT,AIRPORT,dist,clamp,road,land,obstructed,touchesBuilding,trafficAt,route,W,H} from './world.js';
import {challengeFor} from './challenge.js';
import {integrateDriving} from './driving.js';
export const VEHICLES=[
 {id:'bicycle',name:'The trusty rustbucket',short:'Old bicycle',kind:'BICYCLE',price:0,lease:0,speed:108,capacity:3,wear:.007,fuel:0,color:'#c96545',unlock:0,description:'A squeaky chain. A milk crate. A beginning.'},
 {id:'roadbike',name:'Sunday Special',short:'Road bicycle',kind:'ROAD BICYCLE',price:280,lease:0,speed:153,capacity:4,wear:.005,fuel:0,color:'#f0bf59',unlock:3,description:'Light frame, quick gears. Own the lunch rush.'},
 {id:'hatchback',name:'Little Comet ’98',short:'Used hatchback',kind:'HATCHBACK',price:1600,lease:320,speed:194,capacity:4,wear:.017,fuel:.045,color:'#83b6a5',unlock:12,description:'Some dents. Plenty of ambition. Your first keys.'},
 {id:'van',name:'Daybreak Panel',short:'Delivery van',kind:'CARGO VAN',price:5800,lease:1160,speed:180,capacity:5,wear:.013,fuel:.06,color:'#f4d891',unlock:28,description:'Room for the whole neighbourhood’s next chapter.'},
 {id:'truck',name:'Longhaul 240',short:'Box truck',kind:'BOX TRUCK',price:17000,lease:3400,speed:151,capacity:6,wear:.018,fuel:.08,color:'#ce805e',unlock:55,description:'Big contracts, wide turns, an open horizon.'},
 {id:'plane',name:'Gullwing C-6',short:'Cargo plane',kind:'LIGHT AIRCRAFT',price:48000,lease:9600,speed:300,capacity:3,wear:.02,fuel:.095,color:'#efdebd',unlock:90,description:'The road ends. Your story doesn’t.'},
];
export const JOBS={newspaper:{name:'The morning paper',tag:'PAPER ROUND',pay:22,vehicle:0,unlock:0,stops:3,time:95,icon:'paper',copy:'Small news. Big beginnings. Three neighbours are waiting.'},food:{name:'Something delicious',tag:'FOOD DELIVERY',pay:80,vehicle:0,unlock:3,stops:2,time:88,icon:'food',copy:'Fresh from the oven. A warm meal earns a warmer tip.'},parcel:{name:'Good things inside',tag:'PARCEL ROUTE',pay:195,vehicle:2,unlock:12,stops:3,time:130,icon:'box',copy:'Your hatchback, a little organisation, a very good payday.'},fragile:{name:'Handle with a little love',tag:'PRIORITY COURIER',pay:330,vehicle:2,unlock:20,stops:2,time:105,icon:'fragile',copy:'Fragile goods. Drive smoothly to protect your quality bonus.'},freight:{name:'A bigger kind of delivery',tag:'COMMERCIAL FREIGHT',pay:920,vehicle:3,unlock:28,stops:3,time:170,icon:'truck',copy:'Keep the waterfront working. Trucks earn a heavier-load premium.'},air:{name:'Beyond the shoreline',tag:'ISLAND AIR CARGO',pay:2800,vehicle:5,unlock:90,stops:2,time:165,icon:'plane',copy:'Island essentials. Fly out, touch down, make someone’s day.'}};
export const MILESTONES=[
 {title:'Hello, neighbour',copy:'Complete your first delivery.',target:1,reward:20,kind:'deliveries'},
 {title:'Finding your rhythm',copy:'Complete 3 deliveries. Unlock food delivery.',target:3,reward:50,kind:'deliveries'},
 {title:'A familiar face',copy:'Complete 12 deliveries. Unlock your first car.',target:12,reward:150,kind:'deliveries'},
 {title:'Handle with care',copy:'Complete 20 deliveries. Unlock priority work.',target:20,reward:250,kind:'deliveries'},
 {title:'Room to grow',copy:'Complete 28 deliveries. Unlock vans & freight.',target:28,reward:500,kind:'deliveries'},
 {title:'Your name on the door',copy:'Earn $8,000. Start a delivery company.',target:8000,reward:750,kind:'earnings'},
 {title:'The long haul',copy:'Complete 55 deliveries. Unlock box trucks.',target:55,reward:1200,kind:'deliveries'},
 {title:'A wider horizon',copy:'Complete 90 deliveries. Enrol in flight school.',target:90,reward:2500,kind:'deliveries'},
 {title:'Built from the handlebars',copy:'Earn $100,000 across your career.',target:100000,reward:5000,kind:'earnings'},
 {title:'The city runs on you',copy:'Complete 250 deliveries.',target:250,reward:10000,kind:'deliveries'},
];
export const dateKey=()=>new Date().toISOString().slice(0,10);
export function newCareer(date=dateKey()){return {cash:35,earned:0,delivered:0,xp:0,day:1,clock:0,position:{x:560,y:520,angle:-Math.PI/2,speed:0},vehicles:[makeVehicle('bicycle')],vehicle:'bicycle',license:false,company:0,drivers:[],job:null,combo:0,bestCombo:0,milestones:[],shift:{delivered:0,earned:0,costs:0,fleet:0},daily:{date,delivered:0,claimed:false},airborne:false,stamina:100,trafficClock:0,licences:emptyLicences(),law:emptyLaw(),exam:null,extras:emptyExtras()};}
const makeVehicle=(id,leased=false)=>({id,condition:100,fuel:100,upgrades:[0,0,0],leased,leasePaid:0});
export const vehicle=s=>s.exam?.loaner||s.vehicles.find(v=>v.id===s.vehicle);
export const spec=s=>VEHICLES.find(v=>v.id===drivenId(s));
export const rival=s=>challengeFor(s,spec(s).speed);
export const rank=s=>s.delivered>=250?'CITY LEGEND':s.delivered>=90?'SKYWARD COURIER':s.delivered>=55?'LOGISTICS PRO':s.delivered>=28?'INDEPENDENT OPERATOR':s.delivered>=12?'NEIGHBOURHOOD FAVOURITE':s.delivered>=3?'LOCAL COURIER':'NEW KID ON THE BLOCK';
export const target=s=>s.exam?{...examStep(s)}:activityTarget(s)|| (s.job?PLACES[s.job.loaded?s.job.stops[s.job.index]:s.job.pickup]:PLACES[DEPOT]);
export const nearby=s=>!s.airborne&&dist(s.position,target(s))<66;
const addCash=(s,n)=>{n=Math.max(0,Math.round(n));const repayment=Math.min(s.law.debt,Math.floor(n*.25));s.law.debt-=repayment;s.shift.costs=Math.min(1e9,s.shift.costs+repayment);s.cash=Math.min(1e9,s.cash+n-repayment);s.earned=Math.min(1e9,s.earned+n);s.shift.earned=Math.min(1e9,s.shift.earned+n);};
const spend=(s,n)=>{n=Math.round(n);if(s.cash<n)return false;s.cash-=n;s.shift.costs=Math.min(1e9,s.shift.costs+n);return true;};
export function availability(s,type){const j=JOBS[type],idx=VEHICLES.findIndex(v=>v.id===s.vehicle);if(!j)return 'Unknown job';if(civicBusy(s))return civicBusy(s);if(!licensed(s,s.vehicle))return 'A valid vehicle licence is required';if(s.extras.activity)return 'Finish or leave the competition first';if(s.job)return 'Finish or cancel your current route first';if(s.delivered<j.unlock)return `${j.unlock} deliveries to unlock`;if(type==='air'&&!s.license)return 'A pilot licence is required';if(type==='air'&&idx!==5||type!=='air'&&idx===5)return type==='air'?'Equip your cargo plane':'Switch to a road vehicle';if(idx<j.vehicle)return `${VEHICLES[j.vehicle].short} or better required`;return '';}
export function offer(s,type,variant=null){
 const j=JOBS[type],rotation=s.delivered+s.day-1;let pickup=0,pool=[1,2,3,4];
 if(type==='food'){pickup=rotation%2?5:23;pool=[3,6,7,10,22,13];}
 if(type==='parcel'){pickup=18;pool=[6,8,10,11,12,14,22];}
 if(type==='fragile'){pickup=7;pool=[8,11,12,22];}
 if(type==='freight'){pickup=15;pool=[16,17,18,8,12];}
 if(type==='air'){pickup=19;pool=[20,21,37];}
 // Nearby depots keep southern work local; newcomers still learn the original town.
 const southern=s.delivered>=12&&(s.position.y>1950||rotation%3===2);
 if(southern){
  if(type==='newspaper'){pickup=36;pool=[24,25,28,29,35];}
  if(type==='food'){pickup=rotation%2?34:35;pool=[24,25,26,27,28,30];}
  if(type==='parcel'){pickup=36;pool=[24,25,27,28,29,30,31,32];}
  if(type==='fragile'){pickup=36;pool=[24,26,27,28,31];}
  if(type==='freight'){pickup=33;pool=[25,26,27,30,31,32,36];}
 }
 const v=vehicle(s),count=Math.min(6,pool.length,j.stops+v.upgrades[1],spec(s).capacity+v.upgrades[1]);
 const stops=Array.from({length:count},(_,i)=>pool[(i+rotation)%pool.length]);
 // A long leg receives enough time for its road distance, turns and a careful stop.
 const points=[pickup,...stops].map(id=>PLACES[id]),longest=Math.max(...points.slice(1).map((p,i)=>route(points[i],p,type==='air').reduce((n,q,k,a)=>n+(k?dist(q,a[k-1]):0),0)));
 const limit=variant==='medicine'?Math.max(28,Math.ceil(longest/(spec(s).speed*.65)+15)):Math.min(1200,Math.max(j.time+count*12,Math.ceil(longest/(spec(s).speed*.5)+35)));
 const premium=type==='freight'&&s.vehicle==='truck'?1.65:1;
 return {type,pickup,stops,index:0,loaded:false,elapsed:0,limit,pay:Math.round(j.pay*premium*(1+v.upgrades[1]*.18)*(1+s.company*.06)),quality:100};
}
export function acceptJob(s,type,variant=null){const reason=availability(s,type);if(reason)return {ok:false,message:reason};clearContract(s);s.job=offer(s,type,variant);s.extras.cargo.kind=cargoKind(type,variant);return {ok:true,message:`Head to ${PLACES[s.job.pickup].name} to collect your cargo.`};}
export function milestones(s,events){MILESTONES.forEach((m,id)=>{const value=m.kind==='deliveries'?s.delivered:s.earned;if(value>=m.target&&!s.milestones.includes(id)){s.milestones.push(id);addCash(s,m.reward);events.push({type:'milestone',id,amount:m.reward});}});}
export function interact(s,date=dateKey(),paper=null){
 if(civicBusy(s))return {ok:false,message:civicBusy(s)};
 if(!s.job)return {ok:false,message:'Choose a route from Dispatch to get rolling.'};
 if(s.airborne)return {ok:false,message:'Land at the airstrip before unloading.'};
 if(!paper&&!nearby(s))return {ok:false,message:`Follow the route to ${target(s).name}.`};
 if(!paper&&s.position.speed>45)return {ok:false,message:'Slow down to collect or deliver. Hold the brake to stop.'};
 const j=s.job;if(!j.loaded){j.loaded=true;j.elapsed=0;loadCargo(s);return {ok:true,events:[{type:'pickup'}],message:`Loaded! Your first stop is ${target(s).name}.`};}
 if(s.daily.date!==date)s.daily={date,delivered:0,claimed:false};
 const onTime=j.elapsed<=j.limit;const skillEvent=handoffSkill(s);if(!paper)s.extras.skill.throwChain=0;
 const race=rival(s),raceWon=!!race&&!race.finished&&race.clean,bonus=raceWon?race.bonus:0;
 const reward=deliveryReward(j,s.combo,bonus,s.extras),details=deliveryDetails(s),{gross}=reward,debt=Math.min(s.law.debt,Math.floor(gross*.25)),v=vehicle(s),lease=v.leased?Math.min(Math.round(gross*.18),Math.max(0,spec(s).price-v.leasePaid)):0;
 addCash(s,gross);spend(s,lease);v.leasePaid=Math.min(1000000,v.leasePaid+lease);
 s.delivered=Math.min(1000000,s.delivered+1);s.daily.delivered=Math.min(1000000,s.daily.delivered+1);s.shift.delivered++;
 s.xp=Math.min(10000000,s.xp+(onTime?25:15));s.combo=onTime?Math.min(9999,s.combo+1):0;s.bestCombo=Math.max(s.bestCombo,s.combo);
 const events=[...(skillEvent?[skillEvent]:[]),{type:'delivery',...reward,kind:j.type,destination:j.stops[j.index],cargo:details.cargo,icon:details.icon,lease,debt,amount:gross-lease-debt}];
 if(race)events.push({type:'rival-result',result:raceWon?'won':race.finished?'lost':'damaged',amount:bonus,name:race.name});
 if(v.leased&&v.leasePaid>=spec(s).price){v.leased=false;events.push({type:'paid-off',vehicle:v.id});}
 if(s.daily.delivered>=8&&!s.daily.claimed){s.daily.claimed=true;addCash(s,180);events.push({type:'daily',amount:180});}
 if(j.index===j.stops.length-1){events.push({type:'route',kind:j.type,amount:gross-lease-debt,delivery:events.find(e=>e.type==='delivery')});s.job=null;}
 else {j.index++;j.elapsed=0;}
 if(s.extras.joint?.route){s.extras.joint.personal=Math.min(3,s.extras.joint.personal+1);if(!s.job)s.extras.joint.route=false;}
 const extraEvents=[...finishStory(s,onTime,j.quality),...activityHandoff(s,raceWon,onTime)];for(const e of extraEvents){if(e.amount)addCash(s,e.amount);events.push(e);}resetLeg(s);
 milestones(s,events);
 return {ok:true,events,message:onTime?'Right on time. Beautifully delivered.':'Delivered. Late fee applied; at least 70% of the base fee is yours.'};
}
export function buyVehicle(s,id,lease=false){if(civicBusy(s))return {ok:false,message:civicBusy(s)};const v=VEHICLES.find(v=>v.id===id);if(!v||s.vehicles.some(x=>x.id===id))return {ok:false,message:'Already in your garage.'};if(s.delivered<v.unlock)return {ok:false,message:`Complete ${v.unlock} deliveries first.`};if(!licensed(s,id))return {ok:false,message:'Pass this vehicle’s practical licence test first.'};const cost=lease?v.lease:v.price;if(!cost||!spend(s,cost))return {ok:false,message:'Keep saving for this vehicle.'};s.vehicles.push(makeVehicle(id,lease));return {ok:true,message:`${v.short} added to your garage.`};}
export function equip(s,id){if(civicBusy(s))return {ok:false,message:civicBusy(s)};if(!licensed(s,id))return {ok:false,message:'A valid licence is required. Visit Driving School.'};if(s.job||s.airborne)return {ok:false,message:'Finish or cancel your route and land before switching.'};if(!s.vehicles.some(v=>v.id===id))return {ok:false,message:'This vehicle is not in your garage.'};s.vehicle=id;s.position={x:id==='plane'?1760:560,y:id==='plane'?200:520,angle:0,speed:0};s.stamina=100;return {ok:true,message:`${spec(s).short} ready. Let’s make a delivery.`};}
export const upgradeCost=(s,i)=>Math.round((spec(s).price*.08+45)*(vehicle(s).upgrades[i]+1)**1.6);
export function upgrade(s,i){if(civicBusy(s))return {ok:false,message:civicBusy(s)};if(![0,1,2].includes(i)||vehicle(s).upgrades[i]>=3)return {ok:false,message:'This upgrade is complete.'};if(s.job||s.airborne)return {ok:false,message:'Finish the current route first.'};const cost=upgradeCost(s,i);if(!spend(s,cost))return {ok:false,message:'A few more deliveries will cover this upgrade.'};vehicle(s).upgrades[i]++;return {ok:true,message:['A little more go. Speed upgraded.','More room, better contracts. Cargo upgraded.','Ready for the long haul. Reliability upgraded.'][i]};}
export const serviceCost=s=>Math.ceil((100-vehicle(s).condition)*(spec(s).price?Math.max(.45,spec(s).price/12000):0));
export const fuelCost=s=>Math.ceil((100-vehicle(s).fuel)*(spec(s).id==='plane'?2:spec(s).id==='truck'?1:.6));
export function service(s,kind){if(civicBusy(s))return {ok:false,message:civicBusy(s)};if(s.airborne)return {ok:false,message:'Land before servicing your aircraft.'};const cost=kind==='repair'?serviceCost(s):fuelCost(s);if(!spend(s,cost))return {ok:false,message:'Short on funds? Switch to your free bicycle and keep earning.'};if(kind==='repair')vehicle(s).condition=100;else vehicle(s).fuel=100;return {ok:true,message:kind==='repair'?'Tuned up and ready to roll.':'Tank full. Let’s go somewhere.'};}
export const flightSchool=s=>beginTest(s,'plane');
export const companyCost=s=>[3500,8000,18000][s.company]??0;
export function expandCompany(s){if(s.company>=3)return {ok:false,message:'Your company has reached its full size.'};if(s.earned<8000)return {ok:false,message:'Earn $8,000 across your career to open a company.'};if(!spend(s,companyCost(s)))return {ok:false,message:'Keep saving for your next depot.'};s.company++;return {ok:true,message:`Company expanded. Room for ${s.company*2} drivers.`};}
export function hire(s,id){const v=VEHICLES.find(v=>v.id===id);if(!v||!s.company||s.drivers.length>=s.company*2)return {ok:false,message:'Expand your company for another driver.'};if(s.delivered<v.unlock||id==='plane'&&!s.license)return {ok:false,message:'Unlock this vehicle class first.'};const fee=Math.round(180+v.price*.16);if(!spend(s,fee))return {ok:false,message:'Save a little more for recruitment and their vehicle.'};s.drivers.push({id:s.drivers.length,vehicle:id,clock:0,deliveries:0,earned:0,wages:0});s.extras.assignments.push({district:id==='plane'?3:0,contract:id==='plane'?'air':'local',specialty:'steady'});return {ok:true,message:'A new driver joined the team. They work while you drive.'};}
export function toggleFlight(s){if(drivenId(s)!=='plane')return {ok:false,message:'You need a plane to fly.'};if(!s.exam&&!licensed(s,'plane'))return {ok:false,message:'You need a valid pilot licence.'};if(s.law.pursuit)return {ok:false,message:'Resolve the pursuit before taking off.'};if(s.airborne){const strip=[19,20,21,37].find(id=>dist(s.position,PLACES[id])<110);if(strip===undefined)return {ok:false,message:'Fly to a marked airstrip to land.'};s.airborne=false;s.position={...s.position,x:PLACES[strip].x,y:PLACES[strip].y,speed:0};return {ok:true,message:'Touchdown. Press E to unload your cargo.'};}if(vehicle(s).fuel<10)return {ok:false,message:'Refuel before takeoff.'};s.airborne=true;return {ok:true,message:'Cleared for takeoff. Follow the compass to your destination.'};}
export function recover(s){if(civicBusy(s))return {ok:false,message:civicBusy(s)};if(s.airborne)return {ok:false,message:'Land at an airstrip before returning to the depot.'};s.position={x:s.vehicle==='plane'?1760:560,y:s.vehicle==='plane'?200:520,angle:0,speed:0};if(s.job){s.job=null;s.combo=0;clearContract(s);}return {ok:true,message:'Back at the depot. A fresh start, at no charge.'};}
export function cancelJob(s){if(civicBusy(s))return {ok:false,message:civicBusy(s)};if(!s.job)return {ok:false,message:'No active route.'};s.job=null;s.combo=0;clearContract(s);return {ok:true,message:'Route returned. No fine. Pick another when you’re ready.'};}
export function tick(s,dt,input={}){
 if(!Number.isFinite(dt)||dt<=0||dt>.1)return [];const events=[],v=vehicle(s),cfg=spec(s);s.clock+=dt;s.trafficClock=Math.min(1e8,s.trafficClock+dt);
 if(s.clock>=360){s.clock-=360;s.day=Math.min(9999,s.day+1);events.push({type:'shift',summary:{...s.shift}});s.shift={delivered:0,earned:0,costs:0,fleet:0};}
 if(s.job?.loaded)s.job.elapsed=Math.min(1e7,s.job.elapsed+dt);
 const before={...s.position};const {mx,my}=integrateDriving(s,cfg,v,dt,input);
 let hit=false;const p=s.position,next={x:clamp(p.x+mx,30,W-30),y:clamp(p.y+my,30,H-30)};
 if(s.airborne||!obstructed(next,cfg.id==='truck'?15:9,cfg.id,p.speed,before)){p.x=next.x;p.y=next.y;}else{hit=true;const xx={x:next.x,y:p.y},yy={x:p.x,y:next.y};if(!obstructed(xx,9,cfg.id,p.speed,before))p.x=xx.x;if(!obstructed(yy,9,cfg.id,p.speed,before))p.y=yy.y;}
 const wallHit=hit,buildingHit=wallHit&&touchesBuilding(next,cfg.id==='truck'?15:9),impactSpeed=p.speed,trafficHit=!s.airborne&&[...trafficAt(s.trafficClock),...s.drivers.filter(d=>d.vehicle!=='plane').map(d=>fleetRoute(s,d))].some(c=>{const dx=p.x-c.x,dy=p.y-c.y,along=dx*Math.cos(c.angle)+dy*Math.sin(c.angle),across=-dx*Math.sin(c.angle)+dy*Math.cos(c.angle);return (along/27)**2+(across/15)**2<1;});if(trafficHit)hit=true;
 if(hit&&p.speed>36){p.speed*=.3;v.condition=Math.max(0,v.condition-1.4/(1+v.upgrades[2]));if(s.job?.loaded)s.job.quality=Math.max(0,s.job.quality-(s.job.type==='fragile'?15:5)*(s.extras.part==='suspension'?.7:1));events.push({type:'bump'});}
 events.push(...civicTick(s,dt,before,trafficHit,wallHit,buildingHit,impactSpeed));
 const lane=shortcutAt(s.position,cfg.id);if(lane&&lane.along>60&&lane.along<lane.length-60&&!s.extras.discoveries.includes(lane.id)){s.extras.discoveries.push(lane.id);events.push({type:'shortcut-discovered',id:lane.id});}
 if(lane&&s.job?.loaded&&s.extras.skill.distance>75&&dist(s.extras.skill.origin,target(s))-dist(s.position,target(s))>75){const e=awardSkill(s,'shortcut',10);if(e)events.push(e);}
 const impact=hit&&impactSpeed>36;events.push(...skillTick(s,dt,before,input,impact),...activityTick(s,dt,impact));
 if(!s.job&&s.extras.story){events.push({type:'story-retry',id:s.extras.story.id});s.extras.story=null;}if(!s.job&&s.extras.joint?.route)s.extras.joint=null;
 if(!s.job&&s.extras.activity&&s.extras.activity.id!=='parking'){const e=settleActivity(s,false);events.push(e);clearContract(s);}
 for(const e of events)if(e.type==='activity-result'&&e.amount)addCash(s,e.amount);
 const effort=p.speed/cfg.speed;if(effort>.08){v.condition=clamp(v.condition-dt*cfg.wear*effort/(1+v.upgrades[2]*.35),0,100);v.fuel=clamp(v.fuel-dt*cfg.fuel*effort*(s.extras.part==='islander'?.75:1),0,100);}
 for(const d of s.drivers){const dcfg=VEHICLES.find(v=>v.id===d.vehicle),terms=fleetTerms(s,d);d.clock+=dt;if(d.clock>=terms.duration){d.clock-=terms.duration;const gross=Math.round((45+dcfg.price*.018)*terms.multiplier),wages=Math.round(gross*.55),net=gross-wages;addCash(s,gross);spend(s,wages);s.shift.fleet+=net;d.deliveries=Math.min(1e6,d.deliveries+1);d.earned=Math.min(1e9,d.earned+gross);d.wages=Math.min(1e9,d.wages+wages);events.push({type:'fleet',amount:net,driver:d.id});}}
 if(jointReady(s)){s.extras.joint=null;addCash(s,1500);events.push({type:'joint-complete',amount:1500});}
 if(events.some(e=>e.type==='fleet'||e.type==='joint-complete'))milestones(s,events);
 return events;
}
export const routeDistance=s=>route(s.position,target(s),s.airborne,drivenId(s)).reduce((sum,p,i,a)=>sum+(i?dist(p,a[i-1]):0),0);

export function throwPaper(s,angle,power,date=dateKey()){
 const flight=paperResult(s,angle,power);if(!flight.ok)return flight;
 const events=[{type:'paper-flight',...flight}];if(!flight.hit){s.extras.skill.throwChain=0;return {ok:true,message:'Just missed! Adjust the arc and try again.',events};}
 const award=paperSkill(s,flight);if(award)events.push(award);const result=interact(s,date,flight);return {...result,events:[...events,...result.events]};
}
function specialRoute(s,type,pickup,stops,variant=null){const result=acceptJob(s,type,variant);if(!result.ok)return result;s.job.pickup=pickup;s.job.stops=[...stops];const points=[pickup,...stops].map(id=>PLACES[id]),longest=Math.max(...points.slice(1).map((p,i)=>route(points[i],p,type==='air').reduce((n,q,k,a)=>n+(k?dist(q,a[k-1]):0),0)));s.job.limit=Math.max(s.job.limit,Math.ceil(longest/(spec(s).speed*.5)+30));return {ok:true,message:`Collect at ${PLACES[pickup].name}. Your route is marked on the map.`};}
export function startStory(s,id){const story=STORIES[id],chapter=s.extras.stories[id];if(!story||chapter>=4)return {ok:false,message:'This story is complete. Its permanent contract is on the board.'};if(s.delivered<story.unlock)return {ok:false,message:`Complete ${story.unlock} deliveries to meet ${story.name}.`};const page=story.chapters[chapter],result=specialRoute(s,page.type,page.pickup,page.stops);if(result.ok)s.extras.story={id,chapter,clean:true};return result;}
export function permanentContract(s,id){if(s.extras.stories[id]!==4)return {ok:false,message:'Finish this customer’s story to earn their regular contract.'};const story=STORIES[id],page=story.chapters[3],result=specialRoute(s,page.type,page.pickup,page.stops);if(result.ok)s.job.pay=Math.round(s.job.pay*1.2);return result;}
export function startActivity(s,id,tier=0){const info=ACTIVITIES.find(c=>c.id===id),index=ACTIVITIES.indexOf(info);if(!info||!Number.isInteger(tier)||tier<0||tier>2||tier>s.extras.medals[index])return {ok:false,message:'Earn the previous medal to enter this tier.'};if(s.delivered<info.unlock)return {ok:false,message:`Complete ${info.unlock} deliveries to enter.`};if(s.job||s.exam||s.law.pursuit||s.extras.activity||s.airborne)return {ok:false,message:'Finish your current work before entering.'};if(id==='parking'&&!['hatchback','van','truck'].includes(s.vehicle))return {ok:false,message:'Bring a licensed car, van or truck to the parking course.'};if(s.vehicle==='plane')return {ok:false,message:'These town competitions use road vehicles.'};if(id!=='parking'){const result=specialRoute(s,'newspaper',0,[2,3,4]);if(!result.ok)return result;s.job.pay=35+15*tier;}clearContract(s);s.extras.cargo.kind=id==='parking'?'standard':'standard';s.extras.activity={id,tier,stage:0,elapsed:0,score:0,faults:0,hold:0,started:false};return {ok:true,message:id==='parking'?'Drive to the first blue bay. The timer starts when you reach it.':'Collect the competition bundle. Your event clock starts at pickup.'};}
export function leaveActivity(s){if(!s.extras.activity)return {ok:false,message:'No competition is running.'};s.job=null;clearContract(s);return {ok:true,message:'Competition left. Enter again whenever you like.'};}
export function startJoint(s){if(!s.company||s.drivers.length<2)return {ok:false,message:'Open a company and hire two drivers first.'};if(s.extras.joint)return {ok:false,message:'Your joint contract is already underway.'};const result=specialRoute(s,'freight',15,[16,17,33]);if(result.ok)s.extras.joint={personal:0,crewStart:s.drivers.reduce((n,d)=>n+d.deliveries,0),route:true};return result;}
