import test from 'node:test';
import assert from 'node:assert/strict';
import {newCareer,buyVehicle,equip,acceptJob,interact,cancelJob,throwPaper,target,tick,startStory,permanentContract,startActivity,leaveActivity,startJoint,hire,expandCompany,vehicle,spec} from '../core.js';
import {emptyState,validCareer,validState,normalize,canReplace} from '../progress.js';
import {paperAim,skillTick,resetLeg,awardSkill,STORIES,activityTarget,activityLimit,fleetRoute,fleetTerms,configureDriver,chooseReward,PARKING} from '../expansion.js';
import {SHORTCUTS,HIDEOUTS,shortcutAt,rampHeight} from '../shortcuts.js';
import {PLACES,route,dist,obstructed,touchesBuilding,lineOfSight,buildings} from '../world.js';
import {reportOffence} from '../civic.js';
import {integrateDriving} from '../driving.js';
const snapshot=career=>({...emptyState(),career});
function veteran(id='hatchback'){const s=newCareer('2026-10-21');s.cash=1000000;s.earned=100000;s.delivered=100;s.milestones=Array.from({length:9},(_,i)=>i);s.license=true;for(const l of Object.values(s.licences))l.status='valid';if(id!=='bicycle'){assert(buyVehicle(s,id).ok);assert(equip(s,id).ok);}return s;}
function at(s,p=target(s),speed=0,angle=0){s.position={x:p.x,y:p.y,speed,angle};}
function load(s,type='newspaper',variant=null){assert(acceptJob(s,type,variant).ok);at(s);assert(interact(s).ok);return s;}
function deliverRoute(s,{late=false}={}){const events=[];at(s);events.push(...interact(s).events);while(s.job){at(s);s.job.elapsed=late?s.job.limit+1:1;events.push(...interact(s).events);assert(validCareer(s));}return events;}
function frames(s,seconds,input={}){const events=[];for(let i=0;i<Math.round(seconds*60);i++)events.push(...tick(s,1/60,input));return events;}
function driveOnly(s,seconds,input){for(let i=0;i<Math.round(seconds*60);i++)integrateDriving(s,spec(s),vehicle(s),1/60,input);}

test('all three historical profiles migrate without mutating original work or records',()=>{
 const s=veteran();load(s,'food');expandCompany(s);hire(s,'plane');const {extras,...civic}=s,{licences,law,exam,...legacy}=civic;
 for(const version of [1,2,3]){const original={version,records:{earnings:1000,deliveries:20,streak:8},career:structuredClone(version===1?legacy:civic)},before=structuredClone(original),m=normalize(original);assert.equal(m.version,4);assert(validState(m));assert.deepEqual(original,before);assert.deepEqual(m.records,original.records);assert.equal(m.career.job.quality,original.career.job.quality);assert.equal(m.career.extras.cargo.kind,'hot');assert.deepEqual(m.career.extras.assignments,[{district:3,contract:'air',specialty:'steady'}]);assert(!canReplace(m,original));}
});
test('new extension rejects incompatible fleet work, corrupt rewards, clocks and searches',()=>{
 const s=veteran();expandCompany(s);hire(s,'bicycle');const good=snapshot(s);assert(validState(good));
 for(const change of [s=>s.extras.assignments[0].contract='heavy',s=>s.extras.assignments[0].district=3,s=>s.extras.part='turbo',s=>s.extras.parts=['turbo','turbo'],s=>s.extras.skill.bank=Infinity,s=>s.extras.search={x:560,y:520,visible:true,hidden:0,hiding:false},s=>s.extras.story={id:0,chapter:0,clean:true},s=>s.extras.cargo.heat=-1,s=>s.extras.medals[0]=4]){const bad=structuredClone(good);change(bad.career);assert(!validState(bad));}
});
test('moving papers reward accuracy and range, miss safely and settle each mailbox once',()=>{
 const s=load(newCareer());let goal=target(s);at(s,{x:goal.x+100,y:goal.y},30,Math.PI);let shot=throwPaper(s,Math.PI,(100-35-30*.18)/165);assert(shot.ok);assert(shot.events.some(e=>e.type==='paper-flight'&&e.perfect));let pay=shot.events.find(e=>e.type==='delivery');assert(pay.style>=24);assert.equal(s.delivered,1);assert.equal(s.extras.skill.throwChain,1);const cash=s.cash;assert(!throwPaper(s,0,.5).ok);assert.equal(s.cash,cash);
 s.extras.skill.cooldown=0;goal=target(s);at(s,{x:goal.x+100,y:goal.y},30,Math.PI);shot=throwPaper(s,0,1);assert(shot.events[0].hit===false);assert.equal(s.delivered,1);assert.equal(s.extras.skill.throwChain,0);assert.equal(s.cash,cash);
 s.extras.skill.cooldown=0;shot=throwPaper(s,Math.PI,(100-35-30*.18)/165);assert.equal(s.delivered,2);assert.equal(s.extras.skill.throwChain,1);const restored=normalize(snapshot(s)).career;assert.deepEqual(throwPaper(restored,0,.5),throwPaper(s,0,.5));assert(validCareer(s));
});
test('perfect throw streak grows across different stops and reload cannot repay a throw',()=>{
 const s=load(newCareer());for(let i=0;i<3;i++){s.extras.skill.cooldown=0;const g=target(s);at(s,{x:g.x+130,y:g.y},35,Math.PI);const result=throwPaper(s,Math.PI,(130-35-35*.18)/165);assert(result.ok);assert.equal(s.extras.skill.throwChain,i+1);assert.equal(s.delivered,i+1);}const reloaded=normalize(snapshot(s)).career;assert(!throwPaper(reloaded,0,1).ok);assert.deepEqual(reloaded,s);
});
test('all eight physical routes are clear for eligible vehicles and keep incompatible classes out',()=>{
 for(const lane of SHORTCUTS){for(let k=1;k<lane.points.length;k++){const a=lane.points[k-1],b=lane.points[k];for(let u=.1;u<1;u+=.1){const p={x:a.x+(b.x-a.x)*u,y:a.y+(b.y-a.y)*u};assert(!touchesBuilding(p,9),lane.name);assert(!obstructed(p,9,lane.vehicles[0],90,a),lane.name);}}
  const lanePoint=lane.points.length===2?{x:(lane.points[0].x+lane.points[1].x)/2,y:(lane.points[0].y+lane.points[1].y)/2}:lane.points[1];if(!lane.vehicles.includes('truck'))assert(obstructed(lanePoint,15,'truck',90),lane.name);
 }
 for(const p of HIDEOUTS)assert(!obstructed(p,9),p.name);
 assert(obstructed({x:392,y:1980},9,'bicycle',20,{x:392,y:1960}));assert(!obstructed({x:392,y:1980},9,'bicycle',80,{x:392,y:1960}));assert(rampHeight({x:392,y:2000},'bicycle')>30);
});
test('navigation selects a bicycle alley and freight express; real pedalling discovers and jumps',()=>{
 const length=p=>p.reduce((n,q,i)=>n+(i?dist(q,p[i-1]):0),0),a={x:200,y:360},b={x:560,y:360};assert(length(route(a,b,false,'bicycle'))<length(route(a,b,false,'truck')));assert(route({x:200,y:1480},{x:200,y:3080},false,'truck').some(p=>p.x===140));
 const s=newCareer();at(s,{x:205,y:360},80);const events=frames(s,2,{x:1});assert(s.position.x>360);assert(events.some(e=>e.type==='shortcut-discovered'&&e.id===0));assert.deepEqual(s.extras.discoveries,[0]);assert(!frames(s,.5,{x:-1}).some(e=>e.type==='shortcut-discovered'));
 at(s,{x:392,y:1910},90,Math.PI/2);frames(s,2,{y:1});assert(s.position.y>2060,'rider clears the canal on actual inputs');assert(validCareer(s));
});
test('skill rewards need route progress, pay once per leg, survive restore and lose chain on impact',()=>{
 const s=load(veteran());at(s,{x:target(s).x+150,y:target(s).y},100,0);resetLeg(s);
 for(let i=0;i<40;i++)skillTick(s,1/60,{...s.position},{y:1,brake:true},false);assert.equal(s.extras.skill.bank,0);
 s.position.x-=100;for(let i=0;i<40;i++)skillTick(s,1/60,{x:s.position.x+2,y:s.position.y},{y:1,brake:true},false);assert(s.extras.skill.flags.includes('drift'));const bank=s.extras.skill.bank;for(let i=0;i<100;i++)skillTick(s,1/60,{...s.position},{y:1,brake:true},false);assert.equal(s.extras.skill.bank,bank);
 const restored=normalize(snapshot(s)).career;assert.equal(awardSkill(restored,'drift',12),null);assert.equal(restored.extras.skill.bank,bank);skillTick(restored,1/60,{...restored.position},{},true);assert.equal(restored.extras.skill.chain,0);assert.equal(restored.extras.skill.bank,Math.floor(bank/2));at(s);const e=interact(s).events.find(e=>e.type==='delivery');assert(e.style>=bank);assert.equal(s.extras.skill.bank,0);
});
test('precise parking, fast handoffs and smooth flowers bank actual delivery bonuses',()=>{
 const s=load(veteran(),'fragile');const g=target(s);at(s,{x:g.x,y:g.y+200},45,-Math.PI/2);resetLeg(s);for(let i=0;i<300;i++){const before={...s.position};s.position.y-=.5;skillTick(s,1/60,before,{y:-1},false);}assert(s.extras.skill.flags.includes('smooth'));at(s,g,0,Math.PI/2);skillTick(s,1/60,{...s.position},{},false);assert(s.extras.skill.flags.includes('parking'));const e=interact(s).events.find(e=>e.type==='delivery');assert(e.style>=34);assert.equal(s.extras.skill.flags.length,0);
});
test('hot food cools across stops, insulation works and paused/stalled simulation cannot cool it',()=>{
 const s=load(veteran(),'food'),protectedLoad=structuredClone(s);protectedLoad.extras.parts=['insulated'];protectedLoad.extras.part='insulated';frames(s,10,{brake:true});frames(protectedLoad,10,{brake:true});assert(Math.abs((100-s.job.quality)-2*(100-protectedLoad.job.quality))<.01);const heat=s.extras.cargo.heat;at(s);interact(s);assert.equal(s.extras.cargo.heat,heat);tick(s,1000);assert.equal(s.extras.cargo.heat,heat);assert(validCareer(s));
});
test('sharp corners bruise flowers; heavy cargo lengthens braking; earned parts change driving',()=>{
 const s=load(veteran(),'fragile');at(s,{x:920,y:840},90);const padded=structuredClone(s);padded.extras.parts=['suspension'];padded.extras.part='suspension';for(const c of [s,padded]){c.position.angle=.3;skillTick(c,.05,{x:915,y:840},{y:1},false);}assert(s.job.quality<100);assert(padded.job.quality>s.job.quality);
 const truck=veteran('truck'),loaded=structuredClone(truck);load(loaded,'freight');for(const c of [truck,loaded]){at(c,{x:920,y:840},120);driveOnly(c,.2,{brake:true});}assert(loaded.position.speed>truck.position.speed*1.5);
 const stock=veteran(),tuned=structuredClone(stock);tuned.extras.parts=['restored'];tuned.extras.part='restored';for(const c of [stock,tuned])driveOnly(c,.5,{x:1});assert(tuned.position.speed>stock.position.speed*1.1);
 const energy=veteran(),flywheel=structuredClone(energy);flywheel.extras.parts=['turbo'];flywheel.extras.part='turbo';for(const c of [energy,flywheel])driveOnly(c,1,{x:1,boost:true});assert(flywheel.stamina>energy.stamina);
});
test('urgent medicine discloses a shorter clock and pays its 75% bonus only on a clean on-time delivery',()=>{
 const normal=load(veteran(),'fragile'),urgent=load(veteran(),'fragile','medicine');assert(urgent.job.limit<normal.job.limit);assert.equal(urgent.extras.cargo.kind,'medicine');at(urgent);let e=interact(urgent).events.find(e=>e.type==='delivery');assert.equal(e.cargoBonus,Math.round(urgent.job.pay*.75));urgent.job.quality=79;at(urgent);e=interact(urgent).events.find(e=>e.type==='delivery');assert.equal(e.cargoBonus,0);
});
test('all twelve story chapters advance, grant unique working rewards and unlock repeat contracts',()=>{
 for(let id=0;id<3;id++){const s=veteran();for(let chapter=0;chapter<4;chapter++){if(id===2&&chapter===3){assert(buyVehicle(s,'plane').ok);assert(equip(s,'plane').ok);}assert(startStory(s,id).ok);assert.equal(s.extras.story.chapter,chapter);const restored=normalize(snapshot(s));assert.deepEqual(restored.career.extras.story,s.extras.story);const events=deliverRoute(s);assert.equal(s.extras.stories[id],chapter+1);assert.equal(events.filter(e=>e.type==='story-complete').length,chapter===3?1:0);}assert(s.extras.parts.includes(STORIES[id].part));assert(s.extras.paints.includes(STORIES[id].paint));assert(!startStory(s,id).ok);assert(permanentContract(s,id).ok);const before=structuredClone(s.extras.parts);deliverRoute(s);assert.deepEqual(s.extras.parts,before);assert(validCareer(s));}
});
test('failed or cancelled story chapters keep pay but do not grant progress or duplicates',()=>{
 const s=veteran();startStory(s,0);let events=deliverRoute(s,{late:true});assert(events.some(e=>e.type==='story-retry'));assert.equal(s.extras.stories[0],0);const cash=s.cash;assert(startStory(s,0).ok);cancelJob(s);assert.equal(s.extras.story,null);assert.equal(s.cash,cash);assert(startStory(s,0).ok);deliverRoute(s);assert.equal(s.extras.stories[0],1);
});
test('patrol vision is blocked by buildings, hiding accelerates escape and reacquisition resets search',()=>{
 assert(!lineOfSight({x:560,y:350},{x:920,y:350}));const s=veteran();at(s,HIDEOUTS[1]);reportOffence(s,'collision');s.law.pursuit.x=920;s.law.pursuit.y=520;assert(!lineOfSight(s.law.pursuit,s.position));frames(s,.5,{brake:true});assert(!s.extras.search.visible);assert(s.extras.search.hiding);assert(s.extras.search.hidden>0);const saved=normalize(snapshot(s)).career;frames(s,.2,{brake:true});frames(saved,.2,{brake:true});assert.deepEqual(s,saved);
 s.law.pursuit.x=s.position.x+100;s.law.pursuit.y=s.position.y;frames(s,.05,{brake:true});assert(s.extras.search.visible);assert.equal(s.extras.search.hidden,0);
 s.law.pursuit.x=2000;s.law.pursuit.y=520;const events=frames(s,4.1,{brake:true});assert(events.some(e=>e.type==='pursuit-escaped'));assert.equal(s.law.pursuit,null);assert.equal(s.extras.search,null);
});
test('fleet assignments determine visible routes, pay speciality rates and restore exactly',()=>{
 const s=veteran('van');expandCompany(s);hire(s,'van');hire(s,'plane');assert(configureDriver(s,0,{district:2,contract:'heavy',specialty:'swift'}).ok);assert(!configureDriver(s,1,{district:0}).ok);const d=s.drivers[0],start=fleetRoute(s,d);d.clock=32;const middle=fleetRoute(s,d);assert(dist(start,middle)>50);const restored=normalize(snapshot(s)).career;assert.deepEqual(fleetRoute(restored,restored.drivers[0]),middle);const terms=fleetTerms(s,d);assert(terms.multiplier>1.4);d.clock=terms.duration-.01;const events=tick(s,.02,{brake:true});assert(events.some(e=>e.type==='fleet'&&e.driver===0));assert.equal(d.deliveries,1);assert.equal(d.wages,Math.round(d.earned*.55));assert(validCareer(s));
});
test('joint work needs both three player stops and two real employee completions, paid once',()=>{
 const s=veteran('van');expandCompany(s);hire(s,'bicycle');hire(s,'van');assert(startJoint(s).ok);assert(!configureDriver(s,0,{district:2}).ok);deliverRoute(s);assert.equal(s.extras.joint.personal,3);assert.equal(s.drivers.reduce((n,d)=>n+d.deliveries,0),0);assert(!tick(s,.05,{brake:true}).some(e=>e.type==='joint-complete'));for(const d of s.drivers)d.clock=fleetTerms(s,d).duration-.02;const events=tick(s,.05,{brake:true});assert.equal(events.filter(e=>e.type==='joint-complete').length,1);assert.equal(s.extras.joint,null);assert(!tick(s,.05,{brake:true}).some(e=>e.type==='joint-complete'));assert(validCareer(s));
});
test('all competition tiers settle once, award functional parts and distinguish replays and failures',()=>{
 for(const id of ['championship','sprint']){const s=veteran('roadbike');for(let tier=0;tier<3;tier++){assert(startActivity(s,id,tier).ok);assert(!chooseReward(s,'paint','original').ok);const events=deliverRoute(s);const result=events.find(e=>e.type==='activity-result');assert(result.passed);assert.equal(result.medal,tier+1);assert(result.first);assert.equal(s.extras.medals[id==='championship'?0:2],tier+1);}assert(startActivity(s,id,0).ok);const replay=deliverRoute(s).find(e=>e.type==='activity-result');assert.equal(replay.amount,60);assert(!replay.first);assert(startActivity(s,id,2).ok);at(s);interact(s);s.extras.activity.elapsed=activityLimit(s);const fail=tick(s,.05,{brake:true}).find(e=>e.type==='activity-result');assert(fail&&!fail.passed);assert.equal(s.job,null);assert.equal(s.extras.medals[id==='championship'?0:2],3);assert(validCareer(s));}
});
test('precision parking requires facing, stopping and holding each actual bay; collision adds five seconds',()=>{
 const s=veteran();assert(startActivity(s,'parking').ok);at(s,activityTarget(s));frames(s,.1,{brake:true});assert(s.extras.activity.started);s.position.angle=Math.PI;frames(s,2.1,{brake:true});assert.equal(s.extras.activity.stage,0);let events=[];for(const bay of PARKING){at(s,bay,0,bay.angle);events.push(...frames(s,2.1,{brake:true}));}assert(events.some(e=>e.type==='activity-result'&&e.passed));assert.equal(s.extras.medals[1],1);assert(s.extras.parts.includes('suspension'));assert(startActivity(s,'sprint').ok);at(s);interact(s);const copy=normalize(snapshot(s)).career;frames(copy,1,{brake:true});assert(copy.extras.activity.elapsed>0);assert(leaveActivity(copy).ok);assert.equal(copy.job,null);assert.equal(copy.extras.activity,null);assert(validCareer(copy));
});

test('long-range kit saves real fuel and apex tyres recover lateral grip faster',()=>{
 const stock=veteran(),economy=structuredClone(stock);economy.extras.parts=['islander'];economy.extras.part='islander';for(const c of [stock,economy]){at(c,{x:920,y:840},80);frames(c,1,{x:1});}assert(Math.abs((100-vehicle(stock).fuel)*.75-(100-vehicle(economy).fuel))<.0001);
 const ordinary=veteran(),grip=structuredClone(ordinary);grip.extras.parts=['grip'];grip.extras.part='grip';for(const c of [ordinary,grip]){at(c,{x:920,y:840},150);driveOnly(c,.2,{y:1});}assert(grip.position.angle>ordinary.position.angle);
});
test('a real collision adds one event penalty and company vehicles can trigger a patrol',()=>{
 const s=veteran();startActivity(s,'sprint');at(s);interact(s);const wall=buildings.find(b=>b.x===272);at(s,{x:wall.x-10,y:wall.y+30},150);const before=s.extras.activity.elapsed;const events=tick(s,.05,{x:1});assert(events.some(e=>e.type==='bump'));assert(s.extras.activity.elapsed>=before+5);assert.equal(s.extras.activity.faults,1);assert(validCareer(s));
 const fleet=veteran();expandCompany(fleet);hire(fleet,'van');fleet.drivers[0].clock=20;const courier=fleetRoute(fleet,fleet.drivers[0]);at(fleet,courier,80,courier.angle);assert(tick(fleet,.02,{x:Math.cos(courier.angle),y:Math.sin(courier.angle)}).some(e=>e.type==='pursuit'));
});
