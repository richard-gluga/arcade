import {HIDEOUTS,shortcutSurface,shortcutAt} from './shortcuts.js';
import {dist,route,clamp,PLACES,road,W,H,XS,YS,lineOfSight} from './world.js';
import {pedestriansAt,sweptDistance} from './streets.js';

export const LICENCES={
 hatchback:{name:'Car licence',badge:'B',fee:150,unlock:12,previous:null,copy:'Smooth starts, a full stop, a careful crossing and a tidy park.'},
 van:{name:'Commercial van',badge:'C1',fee:450,unlock:28,previous:'hatchback',copy:'Carry the weight. Brake early and keep your corner under control.'},
 truck:{name:'Heavy goods',badge:'C2',fee:1200,unlock:55,previous:'van',copy:'Give a heavy vehicle room. Smooth speed and a precise loading-bay stop.'},
 plane:{name:'Private cargo pilot',badge:'PPL',fee:6000,unlock:90,previous:'hatchback',copy:'Take off, fly through two navigation gates and land at Gull Island.'},
};
export const emptyLicences=()=>Object.fromEntries(Object.keys(LICENCES).map(id=>[id,{status:'locked',points:0}]));
export const emptyLaw=()=>({pursuit:null,cooldown:0,offenceClock:0,speeding:0,debt:0,totalFines:0,stops:0,escapes:0});
export const drivenId=s=>s.exam?.class||s.vehicle;
export const licensed=(s,id)=>!LICENCES[id]||s.licences[id].status==='valid';
export const civicBusy=s=>s.exam?'Finish or withdraw from your licence test first.':s.law.pursuit?'Stop for the patrol or lose the pursuit first.':s.extras?.activity?.id==='parking'?'Finish or leave the parking competition first.':'';
export function testReason(s,id){const c=LICENCES[id];return !c?'Unknown licence class.':s.exam?'A test is already in progress.':s.law.pursuit?'Resolve the police pursuit first.':s.extras?.activity?'Finish or leave the competition first.':s.job?'Finish or return your delivery route first.':s.airborne?'Land before enrolling.':licensed(s,id)?'This licence is already valid.':s.delivered<c.unlock?`${c.unlock-s.delivered} more deliveries to enrol.`:c.previous&&!licensed(s,c.previous)?`${LICENCES[c.previous].name} required first.`:s.cash<c.fee?`Save $${c.fee-s.cash} more for tuition.`:'';}
export function beginTest(s,id){const reason=testReason(s,id);if(reason)return {ok:false,message:reason};const c=LICENCES[id];s.cash-=c.fee;s.shift.costs=Math.min(1e9,s.shift.costs+c.fee);s.exam={class:id,step:0,hold:0,elapsed:0,mistakes:0,returnPosition:{...s.position,speed:0},loaner:{id,condition:100,fuel:100,upgrades:[0,0,0],leased:false,leasePaid:0}};s.position={x:id==='plane'?1760:560,y:id==='plane'?200:680,angle:id==='plane'?0:Math.PI/2,speed:0};s.airborne=false;s.stamina=100;return {ok:true,message:'Test booked. Follow your examiner’s blue markers. Tuition includes a loan vehicle.'};}
const ROAD_STEPS=[
 {x:560,y:760,name:'Smooth start',copy:'Drive south to the blue ring. Keep below 32 km/h.',limit:146,stop:false},
 {x:560,y:764,name:'Full stop',copy:'Brake inside the ring. Hold completely still for two seconds.',limit:146,stop:true},
 {x:560,y:945,name:'Clear the junction',copy:'Continue south through the junction. Give pedestrians and traffic room.',limit:146,stop:false},
 {x:560,y:1080,name:'Brake before the corner',copy:'Stop at the blue marker before making your turn.',limit:146,stop:true},
 {x:670,y:1160,name:'A controlled turn',copy:'Turn east at the junction. Keep the turn below 25 km/h.',limit:114,stop:false},
 {x:760,y:1160,name:'Park & secure',copy:'Park in the blue bay and hold still for two seconds.',limit:146,stop:true},
];
const AIR_STEPS=[
 {x:1760,y:200,name:'Pre-flight & takeoff',copy:'Press F, controller X or the touch F button to take off.',limit:500,takeoff:true},
 {x:2180,y:200,name:'Departure gate',copy:'Fly east through the blue navigation ring.',limit:500,air:true},
 {x:2450,y:420,name:'Island approach',copy:'Turn southeast through the next navigation ring.',limit:500,air:true},
 {x:2630,y:610,name:'Landing clearance',copy:'Reach Gull Island, then press F to land at the airstrip.',limit:500,land:true},
 {x:2630,y:610,name:'Secure the aircraft',copy:'Remain stopped on the airstrip for two seconds.',limit:500,stop:true},
];
export const examStep=s=>s.exam?(s.exam.class==='plane'?AIR_STEPS:ROAD_STEPS)[s.exam.step]:null;
export const examSteps=s=>s.exam?.class==='plane'?AIR_STEPS:ROAD_STEPS;
function finishTest(s,passed,reason){const e=s.exam,id=e.class;if(passed){s.licences[id]={status:'valid',points:0};if(id==='plane')s.license=true;}s.position=e.returnPosition;s.airborne=false;s.exam=null;return {type:passed?'test-pass':'test-fail',vehicle:id,reason,fee:LICENCES[id].fee};}
export function withdrawTest(s){if(!s.exam)return {ok:false,message:'No test is in progress.'};const event=finishTest(s,false,'Test withdrawn. Tuition is not refunded.');return {ok:true,message:event.reason,events:[event]};}
export function examFault(s,reason,major=false){if(!s.exam)return [];s.exam.mistakes++;if(major||s.exam.mistakes>=3)return [finishTest(s,false,reason)];return [{type:'test-warning',reason,mistakes:s.exam.mistakes}];}
function updateExam(s,dt){const e=s.exam;if(!e)return [];e.elapsed=Math.min(1200,e.elapsed+dt);if(e.elapsed>=240)return [finishTest(s,false,'Time is up. You have four minutes to complete each test.')];const step=examStep(s),p=s.position;if(p.speed>step.limit+4){e.hold+=dt;if(e.hold>.65){e.hold=0;return examFault(s,'Above the examiner’s speed limit. Ease off before the next marker.');}return [];}
 const near=dist(p,step)<(step.air?78:step.land?105:step.stop?27:44),met=step.takeoff?s.airborne:step.land?near&&!s.airborne:step.stop?near&&!s.airborne&&p.speed<3:near&&(!step.air||s.airborne);
 e.hold=met?e.hold+dt:0;if(met&&e.hold>=(step.stop?2:.08)){e.step++;e.hold=0;if(e.step>=examSteps(s).length)return [finishTest(s,true,'Practical test passed. Your new licence is ready.')];return [{type:'test-step',step:e.step}];}return [];}
export function reportOffence(s,reason){if(reason==='red')return [];if(s.law.offenceClock>0||s.law.cooldown>0)return [];s.law.offenceClock=3;const id=drivenId(s),bike=!LICENCES[id],fees={pedestrian:bike?75:350,collision:bike?30:180,speeding:100,sidewalk:90},points={pedestrian:6,collision:3,speeding:2,sidewalk:2};if(s.exam)return examFault(s,OFFENCES[reason],true);
 const q=s.law.pursuit;if(q){q.fine=Math.min(3000,q.fine+fees[reason]);q.points=bike?0:Math.min(6,q.points+points[reason]);q.reason=reason;return [{type:'offence',reason}];}
 const back={x:clamp(s.position.x-Math.cos(s.position.angle)*260,XS[0],XS.at(-1)),y:clamp(s.position.y-Math.sin(s.position.angle)*260,YS[0],YS.at(-1))},path=route(back,s.position),spawn=road(back)?back:path[1]||back;
 s.extras.search={x:s.position.x,y:s.position.y,visible:true,hidden:0,hiding:false};s.law.pursuit={x:spawn.x,y:spawn.y,angle:s.position.angle,speed:0,fine:fees[reason],points:bike?0:points[reason],vehicle:id,reason,age:0,lost:0,stopped:0};return [{type:'pursuit',reason,fine:fees[reason]}];}
export const OFFENCES={pedestrian:'Pedestrian collision',red:'Red-light violation',collision:'Vehicle or building collision',speeding:'Speed limit exceeded',sidewalk:'Driving on the pavement'};
function stopPatrol(s){const q=s.law.pursuit,paid=Math.min(s.cash,q.fine);s.cash-=paid;s.shift.costs=Math.min(1e9,s.shift.costs+paid);s.law.debt=Math.min(1000000,s.law.debt+q.fine-paid);s.law.totalFines=Math.min(1e9,s.law.totalFines+q.fine);s.law.stops=Math.min(1e6,s.law.stops+1);let suspended=false;
 if(LICENCES[q.vehicle]){const l=s.licences[q.vehicle];l.points=Math.min(6,l.points+q.points);if(l.points>=6){l.status='suspended';suspended=true;s.vehicle='bicycle';s.position={x:560,y:520,angle:0,speed:0};s.airborne=false;s.job=null;s.combo=0;}}
 s.position.speed=0;s.law.pursuit=null;s.extras.search=null;s.law.cooldown=5;s.law.speeding=0;return {type:'police-stop',fine:q.fine,paid,debt:s.law.debt,points:q.points,vehicle:q.vehicle,suspended,reason:q.reason};}
function updatePatrol(s,dt){const q=s.law.pursuit;if(!q){s.extras.search=null;return [];}q.age=Math.min(1e8,q.age+dt);const distance=dist(q,s.position),search=s.extras.search??={x:s.position.x,y:s.position.y,visible:true,hidden:0,hiding:false};
 search.visible=distance<500&&lineOfSight(q,s.position);search.hiding=!search.visible&&s.position.speed<15&&HIDEOUTS.some(h=>dist(h,s.position)<45);
 if(search.visible){search.x=s.position.x;search.y=s.position.y;search.hidden=0;}else search.hidden=Math.min(8,search.hidden+dt);q.lost=search.hidden;
 if(search.hidden>=(search.hiding?4:8)){s.law.pursuit=null;s.extras.search=null;s.law.cooldown=5;s.law.escapes=Math.min(1e6,s.law.escapes+1);return [{type:'pursuit-escaped'}];}
 let aim=search;if(!search.visible&&dist(q,search)<35){const turn=Math.floor(search.hidden/2)%4;aim={x:clamp(search.x+[150,0,-150,0][turn],XS[0],XS.at(-1)),y:clamp(search.y+[0,150,0,-150][turn],YS[0],YS.at(-1))};}
 const path=route(q,aim),way=path.find(p=>dist(p,q)>4)||aim,angle=Math.atan2(way.y-q.y,way.x-q.x);q.angle=angle;q.speed=Math.min(q.speed+80*dt,search.visible?200:120);const move=Math.min(dist(q,way),q.speed*dt);q.x=clamp(q.x+Math.cos(angle)*move,30,W-30);q.y=clamp(q.y+Math.sin(angle)*move,30,H-30);
 q.stopped=search.visible&&(distance<105&&s.position.speed<14||distance<30&&s.position.speed<55)?q.stopped+dt:0;if(q.stopped>=2)return [stopPatrol(s)];return [];}
export function civicTick(s,dt,before,trafficHit=false,wallHit=false,buildingHit=false,impactSpeed=0){const law=s.law;law.cooldown=Math.max(0,law.cooldown-dt);law.offenceClock=Math.max(0,law.offenceClock-dt);const events=[];
 // Keep historical saves readable, but dismiss pending retired light offences.
 if(law.pursuit?.reason==='red'){law.pursuit=null;s.extras.search=null;events.push({type:'pursuit-dismissed'});}
 if(!s.airborne){const speed=Math.max(before.speed,s.position.speed,impactSpeed),hit=speed>12&&pedestriansAt(s.trafficClock).some(p=>sweptDistance(before,s.position,p)<(drivenId(s)==='truck'?19:13));
 if(hit){events.push(...reportOffence(s,'pedestrian'));s.position.speed*=.25;}else if((trafficHit||buildingHit)&&speed>36)events.push(...reportOffence(s,'collision'));
 if(s.exam&&wallHit&&speed>36)events.push(...examFault(s,'Vehicle collision during the practical test.',true));
 if(LICENCES[drivenId(s)]&&drivenId(s)!=='plane'&&!s.exam){const speeding=speed>(shortcutAt(s.position,drivenId(s))?.kind==='express'?340:228),sidewalk=speed>55&&!road(s.position)&&!shortcutSurface(s.position,drivenId(s));law.speeding=speeding||sidewalk?law.speeding+dt:0;if(law.speeding>2){events.push(...reportOffence(s,speeding?'speeding':'sidewalk'));law.speeding=0;}}
 }
 events.push(...updatePatrol(s,dt));if(s.exam)events.push(...updateExam(s,dt));return events;}
