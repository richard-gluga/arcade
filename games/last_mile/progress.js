const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(v,max,min=0)=>typeof v==='number'&&Number.isFinite(v)&&v>=min&&v<=max;
const int=(v,max,min=0)=>Number.isSafeInteger(v)&&num(v,max,min);
export const vehicleIds=['bicycle','roadbike','hatchback','van','truck','plane'];
export const jobTypes=['newspaper','food','parcel','fragile','freight','air'];
export const emptyState=()=>({version:4,records:{earnings:0,deliveries:0,streak:0},career:null});
export const validRecords=r=>exact(r,['earnings','deliveries','streak'])&&int(r.earnings,1000000000)&&int(r.deliveries,1000000)&&int(r.streak,9999);
function validLegacyCareer(s,expanded=false){
 if(!exact(s,['cash','earned','delivered','xp','day','clock','position','vehicles','vehicle','license','company','drivers','job','combo','bestCombo','milestones','shift','daily','airborne','stamina','trafficClock']))return false;
 if(!int(s.cash,1000000000)||!int(s.earned,1000000000)||!int(s.delivered,1000000)||!int(s.xp,10000000)||!int(s.day,9999,1)||!num(s.clock,360)||!num(s.trafficClock,100000000)||!vehicleIds.includes(s.vehicle)||typeof s.license!=='boolean'||!int(s.company,3)||typeof s.airborne!=='boolean'||!num(s.stamina,100)||!int(s.combo,9999)||!int(s.bestCombo,9999))return false;
 if(!exact(s.position,['x','y','angle','speed'])||!num(s.position.x,2980,20)||!num(s.position.y,expanded?3360:2080,20)||!num(s.position.angle,Math.PI*2,-Math.PI*2)||!num(s.position.speed,600))return false;
 if(!Array.isArray(s.vehicles)||s.vehicles.length<1||s.vehicles.length>6||new Set(s.vehicles.map(v=>v.id)).size!==s.vehicles.length||!s.vehicles.some(v=>v.id==='bicycle'&&!v.leased)||!s.vehicles.some(v=>v.id===s.vehicle))return false;
 if(!s.vehicles.every(v=>exact(v,['id','condition','fuel','upgrades','leased','leasePaid'])&&vehicleIds.includes(v.id)&&num(v.condition,100)&&num(v.fuel,100)&&Array.isArray(v.upgrades)&&v.upgrades.length===3&&v.upgrades.every(x=>int(x,3))&&typeof v.leased==='boolean'&&int(v.leasePaid,1000000)))return false;
 if(s.airborne&&(s.vehicle!=='plane'||!s.license)||s.vehicles.some(v=>v.id==='plane')&&!s.license)return false;
 if(!Array.isArray(s.drivers)||s.drivers.length>s.company*2||!s.drivers.every((d,i)=>exact(d,['id','vehicle','clock','deliveries','earned','wages'])&&d.id===i&&vehicleIds.includes(d.vehicle)&&num(d.clock,180)&&int(d.deliveries,1000000)&&int(d.earned,1000000000)&&int(d.wages,1000000000)))return false;
 if(!Array.isArray(s.milestones)||s.milestones.length>10||new Set(s.milestones).size!==s.milestones.length||!s.milestones.every(n=>int(n,9)))return false;
 if(!exact(s.shift,['delivered','earned','costs','fleet'])||!int(s.shift.delivered,1000000)||!['earned','costs','fleet'].every(k=>int(s.shift[k],1000000000)))return false;
 if(!exact(s.daily,['date','delivered','claimed'])||!/^\d{4}-\d{2}-\d{2}$/.test(s.daily.date)||!int(s.daily.delivered,1000000)||typeof s.daily.claimed!=='boolean')return false;
 const j=s.job;if(j!==null){if(!exact(j,['type','pickup','stops','index','loaded','elapsed','limit','pay','quality'])||!jobTypes.includes(j.type)||!int(j.pickup,expanded?37:23)||!Array.isArray(j.stops)||j.stops.length<1||j.stops.length>6||!j.stops.every(n=>int(n,expanded?37:23))||new Set(j.stops).size!==j.stops.length||j.stops.includes(j.pickup)||!int(j.index,j.stops.length-1)||typeof j.loaded!=='boolean'||!num(j.elapsed,10000000)||!num(j.limit,1200,10)||!int(j.pay,1000000,1)||!num(j.quality,100))return false;}
 return true;
}
const licenceIds=['hatchback','van','truck','plane'];
const freshLicences=()=>Object.fromEntries(licenceIds.map(id=>[id,{status:'locked',points:0}]));
const freshLaw=()=>({pursuit:null,cooldown:0,offenceClock:0,speeding:0,debt:0,totalFines:0,stops:0,escapes:0});
const validPosition=(p,expanded)=>exact(p,['x','y','angle','speed'])&&num(p.x,2980,20)&&num(p.y,expanded?3360:2080,20)&&num(p.angle,Math.PI*2,-Math.PI*2)&&num(p.speed,600);
function validCivicCareer(s,expanded=true){
 if(!s||!Object.hasOwn(s,'licences')||!Object.hasOwn(s,'law')||!Object.hasOwn(s,'exam'))return false;
 const {licences:l,law,exam:e,...legacy}=s;
 if(e?.class==='plane')legacy.airborne=false;
 if(!validLegacyCareer(legacy,expanded)||!exact(l,licenceIds)||!licenceIds.every(id=>exact(l[id],['status','points'])&&['locked','valid','suspended'].includes(l[id].status)&&int(l[id].points,6)&&(l[id].status==='suspended'?l[id].points===6:l[id].status==='locked'?l[id].points===0:l[id].points<6)))return false;
 if(licenceIds.includes(s.vehicle)&&l[s.vehicle].status!=='valid')return false;
 if(s.license!==(l.plane.status!=='locked'))return false;
 if(!exact(law,['pursuit','cooldown','offenceClock','speeding','debt','totalFines','stops','escapes'])||!num(law.cooldown,5)||!num(law.offenceClock,3)||!num(law.speeding,2.1)||!int(law.debt,1000000)||!int(law.totalFines,1e9)||!int(law.stops,1e6)||!int(law.escapes,1e6))return false;
 const q=law.pursuit;if(q!==null){if(!exact(q,['x','y','angle','speed','fine','points','vehicle','reason','age','lost','stopped'])||!validPosition({x:q.x,y:q.y,angle:q.angle,speed:q.speed},expanded)||!int(q.fine,3000,1)||!int(q.points,6)||!licenceIds.includes(q.vehicle)&&q.points!==0||q.vehicle!==s.vehicle||!['pedestrian','red','collision','speeding','sidewalk'].includes(q.reason)||!num(q.age,1e8)||!num(q.lost,8)||!num(q.stopped,2)||s.airborne)return false;}
 if(e!==null){if(!exact(e,['class','step','hold','elapsed','mistakes','returnPosition','loaner'])||!licenceIds.includes(e.class)||l[e.class].status==='valid'||!int(e.step,e.class==='plane'?4:5)||!num(e.hold,2.1)||!num(e.elapsed,240)||!int(e.mistakes,2)||!validPosition(e.returnPosition,expanded)||s.job||q||e.class!=='plane'&&s.airborne)return false;
 const v=e.loaner;if(!exact(v,['id','condition','fuel','upgrades','leased','leasePaid'])||v.id!==e.class||!num(v.condition,100)||!num(v.fuel,100)||!Array.isArray(v.upgrades)||v.upgrades.length!==3||!v.upgrades.every(n=>n===0)||v.leased!==false||v.leasePaid!==0)return false;}
 return true;
}
export const partIds=['insulated','restored','islander','grip','turbo','suspension'];
export const paintIds=['bakery','restored','islander','champion','precision','sunset'];
export function emptyExtras(career=null){const p=career?.position||{x:560,y:520,angle:0};return {
 skill:{chain:0,best:0,bank:0,flags:[],origin:{x:p.x,y:p.y},distance:0,drift:0,clean:0,heading:p.angle,throwChain:0,cooldown:0},
 cargo:{kind:career?.job?.type==='food'?'hot':career?.job?.type==='fragile'?'flowers':career?.job?.type==='freight'?'heavy':'standard',heat:100,stress:0},
 stories:[0,0,0],story:null,parts:[],part:'stock',paints:[],paint:'original',discoveries:[],medals:[0,0,0],bests:[0,0,0],activity:null,
 assignments:(career?.drivers||[]).map(d=>({district:d.vehicle==='plane'?3:0,contract:d.vehicle==='plane'?'air':'local',specialty:'steady'})),joint:null,search:null
 };}
const point=p=>exact(p,['x','y'])&&num(p.x,2980,20)&&num(p.y,3360,20);
const unique=(a,max,allowed)=>Array.isArray(a)&&a.length<=max&&new Set(a).size===a.length&&a.every(v=>allowed.includes(v));
function validExtras(e,s){
 if(!exact(e,['skill','cargo','stories','story','parts','part','paints','paint','discoveries','medals','bests','activity','assignments','joint','search']))return false;
 const k=e.skill;if(!exact(k,['chain','best','bank','flags','origin','distance','drift','clean','heading','throwChain','cooldown'])||!int(k.chain,20)||!int(k.best,20)||k.best<k.chain||!int(k.bank,2500)||!unique(k.flags,6,['drift','parking','handoff','smooth','throw','shortcut'])||!point(k.origin)||!num(k.distance,100000)||!num(k.drift,2)||!num(k.clean,20)||!num(k.heading,Math.PI*2,-Math.PI*2)||!int(k.throwChain,10)||!num(k.cooldown,1.2))return false;
 if(!exact(e.cargo,['kind','heat','stress'])||!['standard','hot','flowers','heavy','medicine'].includes(e.cargo.kind)||!num(e.cargo.heat,100)||!num(e.cargo.stress,100))return false;
 if(!Array.isArray(e.stories)||e.stories.length!==3||!e.stories.every(v=>int(v,4))||!unique(e.parts,6,partIds)||!['stock',...e.parts].includes(e.part)||!unique(e.paints,6,paintIds)||!['original',...e.paints].includes(e.paint)||!unique(e.discoveries,8,[0,1,2,3,4,5,6,7]))return false;
 if(!Array.isArray(e.medals)||e.medals.length!==3||!e.medals.every(v=>int(v,3))||!Array.isArray(e.bests)||e.bests.length!==3||!e.bests.every(v=>int(v,1000000)))return false;
 if(e.story!==null&&(!exact(e.story,['id','chapter','clean'])||!int(e.story.id,2)||!int(e.story.chapter,3)||e.story.chapter!==e.stories[e.story.id]||typeof e.story.clean!=='boolean'||!s.job||e.activity||s.exam))return false;
 const a=e.activity;if(a!==null&&(!exact(a,['id','tier','stage','elapsed','score','faults','hold','started'])||!['championship','parking','sprint'].includes(a.id)||!int(a.tier,2)||!int(a.stage,3)||!num(a.elapsed,1200)||!int(a.score,1000000)||!int(a.faults,20)||!num(a.hold,2)||typeof a.started!=='boolean'||s.exam||a.id==='parking'&&s.job||a.id!=='parking'&&!s.job))return false;
 if(!Array.isArray(e.assignments)||e.assignments.length!==s.drivers.length||!e.assignments.every((a,i)=>exact(a,['district','contract','specialty'])&&int(a.district,3)&&['local','rush','fragile','heavy','air'].includes(a.contract)&&['steady','swift','careful'].includes(a.specialty)&&(s.drivers[i].vehicle==='plane'?a.district===3&&a.contract==='air':a.district!==3&&a.contract!=='air'&&(a.contract!=='heavy'||['van','truck'].includes(s.drivers[i].vehicle)))))return false;
 if(e.joint!==null&&(!exact(e.joint,['personal','crewStart','route'])||!int(e.joint.personal,3)||!int(e.joint.crewStart,6000000)||typeof e.joint.route!=='boolean'||!s.company||!s.drivers.length||e.joint.route&&!s.job))return false;
 if(e.search!==null&&(!exact(e.search,['x','y','visible','hidden','hiding'])||!num(e.search.x,2980,20)||!num(e.search.y,3360,20)||typeof e.search.visible!=='boolean'||!num(e.search.hidden,8)||typeof e.search.hiding!=='boolean'||!s.law.pursuit))return false;
 return true;
}
export function validCareer(s){if(!s||!Object.hasOwn(s,'extras'))return false;const {extras,...civic}=s;return validCivicCareer(civic,true)&&validExtras(extras,s);}
export const validState=s=>exact(s,['version','records','career'])&&[1,2,3,4].includes(s.version)&&validRecords(s.records)&&(s.career===null||(s.version===1?validLegacyCareer(s.career):s.version===4?validCareer(s.career):validCivicCareer(s.career,s.version===3)));
export function normalize(s){if(!validState(s))throw Error('Unsupported Last Mile save.');const copy=structuredClone(s);if(copy.version===1){copy.version=2;if(copy.career){const c=copy.career;c.licences=freshLicences();c.law=freshLaw();c.exam=null;
 // Previously owned vehicles retain credentials, including their prerequisites.
 for(const id of licenceIds)if(c.vehicles.some(v=>v.id===id)){c.licences[id].status='valid';if(id!=='hatchback')c.licences.hatchback.status='valid';if(id==='truck')c.licences.van.status='valid';}
 if(c.license){c.licences.plane.status='valid';c.licences.hatchback.status='valid';}}}
 if(copy.version<4&&copy.career)copy.career.extras=emptyExtras(copy.career);copy.version=4;return copy;
}
export const canReplace=(previous,next)=>!previous||previous.version<=next.version;
export const recordsFromState=s=>({...s.records});
export const mergeAllTime=(a={},b={})=>Object.fromEntries(['earnings','deliveries','streak'].map(k=>[k,Math.max(a[k]??0,b[k]??0)]));
export function mergeRecords(chosen,other){const a=normalize(chosen),b=normalize(other);a.records=mergeAllTime(a.records,b.records);return a;}
