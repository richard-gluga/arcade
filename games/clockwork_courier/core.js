import {stepRival,moveTrucks,divertParcel,railService} from './rivalry.js';
import {crossingQuote,roadCrossings,cleanGates,MAX_CROSSINGS} from './roadways.js';
import {survey,terrainFactor,parcelTerms} from './land.js';
import {findRoute,network,invalidateNetwork,pathReserved,reconcilePlans,pointOn} from './network.js';
import {moveTrains} from './traffic.js';
import {recordSpend,operatingCosts,efficiencyArrival,checkContract,nextContract} from './operations.js';
import {TRAIN_TYPES,trainType,ruleForSeed} from './fleet.js';
import {stepWeather,closedTrack,forgetTrack} from './weather.js';
import {townCapacity,defaultWeather,emptyMetrics,defaultRival} from './progress.js';
export {townCapacity};
export const PRICES={rail:5,bridge:65,bypass:55,warehouse:60,depot:90,trading_hall:110};
export const credit=(s,amount)=>{if(Number.isSafeInteger(s.coins))s.coins=Math.min(10000000,s.coins+amount);};
export const WIDTH = 1000, HEIGHT = 660, WORLD_WIDTH=4800, WORLD_HEIGHT=3300, MAX_TOWNS=64, MAX_TRAINS=64, MAX_TRACKS=240, WEEK = 65, CAPACITY = 12;
export const NAMES = ['Bramble', 'Honeywick', 'Fernwell', 'Bluebell', 'Willowby', 'Rosemere', 'Cloverfield', 'Applecross', 'Mossgate', 'Windmill', 'Foxglove', 'Oak Hollow', 'Juniper', 'Copperford', 'Sunmeadow', 'Brookhaven', 'Maple Rise', 'Pinecrest', 'Amberfields', 'Silverbend', 'Cedar Falls', 'Brightwater', 'Hazel End', 'Goldfinch'];
export const COLORS = ['#c5543d', '#bf8a21', '#367d65', '#397eae', '#8c649c', '#cf7850', '#84983c', '#ac6d36', '#317a81', '#a45f7d', '#647eb5', '#7a8442', '#b27349', '#538f92', '#b28d39', '#6788ae', '#a86270', '#6b914c', '#b96d48', '#728ca8', '#8e71a1', '#4e9083', '#a78a52', '#b87d66'];
const POSITIONS = [[200,225],[395,170],[325,440],[705,310],[790,500],[780,145],[155,490],[460,555],[520,80],[890,350],[115,100],[650,400],[1130,350],[1320,150],[1450,540],[1130,780],[790,870],[460,850],[180,780],[280,1150],[690,1190],[1080,1250],[1450,1050],[1750,820]];
// Keep the original surveyed sites exact; new regions grow beyond them.
NAMES.push('Starling','Elmbridge','Buttercup','Mornington','Redbrook','Wrenford','Dewhaven','Chestnut','Larkspur','Ashford','Meadowmere','Doveton','Whitecliff','Acorn Bay','Birchwater','Saffron','Hollyridge','Mallow','Glenhaven','Thistle','Tansy Falls','Seabrook','Northpine','Cloudrest','Cobalt Bay','Copperleaf','Highgarden','Heatherwick','Kingsmead','Briar Glen','Elderport','Marigold','Orchard End','Greenhaven','Dandelion','Suncrest','Tamarind','Westhaven','Bluewater','Evergreen');
const frontier=[];for(let row=0;row<7;row++)for(let col=0;col<9;col++){const x=180+col*540,y=180+row*460;if(x>2000||y>1510)frontier.push([x,y]);}
frontier.sort((a,b)=>Math.hypot(a[0]-1000,a[1]-700)-Math.hypot(b[0]-1000,b[1]-700));POSITIONS.push(...frontier.slice(0,40));
for(let i=24;i<64;i++)COLORS.push(COLORS[i%24]);
export const stationCode=id=>id<26?String.fromCharCode(65+id):String.fromCharCode(64+Math.floor(id/26))+String.fromCharCode(65+id%26);
export const townTier=t=>['Village','Town','Market town','City','Regional city'][(t.level??1)-1];
export const distance = (a,b) => Math.hypot(a.x-b.x,a.y-b.y);
export const riverX = y => 555 + Math.sin(y / 135) * 35;
export const side = p => p.x < riverX(p.y) ? -1 : 1;
export const pathLength = points => points.slice(1).reduce((sum,p,i)=>sum+distance(p,points[i]),0);
export function random(s) { s.rng = (Math.imul(s.rng, 1664525) + 1013904223) >>> 0; return s.rng / 4294967296; }
export function dailySeed(date = new Date()) { return Number(date.toISOString().slice(0,10).replaceAll('-','')); }
export function newRun(mode = 'standard', seed = Date.now() >>> 0, {expert=false,rival=false}={}) {
  const s = { mode, seed: seed >>> 0, rng: seed >>> 0, elapsed: 0, week: 1, phase: 'running', delivered: 0, combo: 0, bestCombo: 0, rails: 15, bridges: 1, bypasses: 1, nextId: 1, spawnClock: 6, towns: [], tracks: [], trains: [], contract: { target: 12, start: 0, reward: false }, badges: 0, coins: 120, rival:rival&&mode==='standard'?defaultRival(seed>>>0):null, weather:defaultWeather(seed>>>0),metrics:emptyMetrics(expert&&mode!=='daily'),signals:[],rule:mode==='daily'?ruleForSeed(seed>>>0):'classic' };
  if(s.rule==='bridges'){s.bridges=3;s.rails+=8;}
  for(let i=0;i<3;i++) addTown(s);
  s.towns[0].parcels.push({to:1,age:0},{to:2,age:0});s.towns[1].parcels.push({to:0,age:0});
  for(const town of s.towns)for(const p of town.parcels)Object.assign(p,{origin:town.id,...parcelTerms(town,s.towns[p.to])});
  addTrain(s,0);addTrain(s,1);return s;
}
export function addTown(s) {
  if(s.towns.length>=MAX_TOWNS)return null;
  const id=s.towns.length, [x,y]=POSITIONS[id];
  const town={id,x:x+Math.floor(random(s)*25-12),y:y+Math.floor(random(s)*25-12),parcels:[],pressure:0,level:1,buildings:[]};
  s.towns.push(town);return town;
}
export function addTrain(s,at=0,kind='local') { if(s.trains.length>=MAX_TRAINS||!Object.hasOwn(TRAIN_TYPES,kind)||!s.towns[at])return false; s.trains.push({id:s.nextId++,kind,at,edge:null,from:at,to:at,progress:0,cargo:[],wait:0,plan:[],queue:0,target:null});return true; }
export function route(s,from,to,avoidBusy=false,includeClosed=false){return findRoute(s,from,to,{includeClosed});}
export function connectedTowns(s,from=0,includeClosed=false){const g=network(s),seen=new Set(['t'+from]),queue=['t'+from],closed=new Set(includeClosed?[]:(s.weather?.damage||[]).map(d=>d.edge));for(const id of queue)for(const leg of g.nodes.get(id)?.links||[])if(!closed.has(leg.edge)&&!seen.has(leg.to)){seen.add(leg.to);queue.push(leg.to);}return new Set([...seen].filter(n=>n[0]==='t').map(n=>Number(n.slice(1))));}
// The same quote powers the ghost preview and the committed railway.
export function quoteTrack(s,a,b,points=[]) {
  if(a===b||!s.towns[a]||!s.towns[b])return {ok:false,message:'Choose two different towns.'};
  if(s.tracks.some(e=>e.a===a&&e.b===b||e.a===b&&e.b===a))return {ok:false,message:'These towns already have a railway. Upgrade it with a bypass.'};
  if(s.tracks.length>=MAX_TRACKS)return {ok:false,message:'Network limit reached. Rework an existing link.'};
  if(!Array.isArray(points)||points.some(p=>!p||!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<20||p.x>WORLD_WIDTH-20||p.y<35||p.y>WORLD_HEIGHT-35))return {ok:false,message:'Keep your tracks inside the map.'};
  const clean=shapeTrack(s.towns[a],s.towns[b],points);
  if(clean.some(p=>!Number.isFinite(p.x)||!Number.isFinite(p.y)||p.x<20||p.x>WORLD_WIDTH-20||p.y<35||p.y>WORLD_HEIGHT-35))return {ok:false,message:'Keep your tracks inside the map.'};
  const length=pathLength(clean),cost=Math.max(1,Math.ceil(length/110));
  let crossings=0;for(let i=1;i<clean.length;i++){const p=clean[i-1],q=clean[i];let last=side(p);for(let n=1;n<=20;n++){const k=n/20,sg=side({x:p.x+(q.x-p.x)*k,y:p.y+(q.y-p.y)*k});if(sg!==last)crossings++;last=sg;}}
  if(crossings>1)return {ok:false,message:'Cross the river once per link. Try a straighter route.'};
  const crossing=crossingQuote(s,clean);if(crossing.overlap)return {ok:false,message:'A road occupies this stretch. Add a bend to cross it or route around it.'};if(roadCrossings(s).length+crossing.count>MAX_CROSSINGS)return {ok:false,message:'Too many level crossings. Upgrade a railway to an overpass or tunnel first.'};
  const cashCost=crossing.cost+Math.max(0,cost-s.rails)*PRICES.rail+(crossings&&!s.bridges?PRICES.bridge:0)+survey({points:clean}).fee;
  if(cashCost>(s.coins??0))return {ok:false,cashCost,message:`This connection needs ${cashCost} coins for supplies, terrain and crossings. You have ${s.coins??0}.`};
  return {ok:true,cost,cashCost,bridge:!!crossings,points:clean,length,terrain:survey({points:clean}),crossings:crossing.count,crossingCost:crossing.cost};
}
export function addTrack(s,a,b,points) {
  const quote=quoteTrack(s,a,b,points);if(!quote.ok)return quote;
  const {cost,cashCost,bridge,length}=quote;
  const edge={id:s.nextId,a,b,points:quote.points,length,cost,bridge,fast:false,structure:'surface'};
  const candidate={...s,tracks:[...s.tracks,edge],trains:structuredClone(s.trains),signals:structuredClone(s.signals)};reconcilePlans(candidate);
  if(candidate.trains.some(t=>t.plan.length>128)||[...network(candidate).cuts.values()].some(c=>c.length>129))return {ok:false,message:'Too many crossings along this route. Use an overpass or tunnel on a crossing railway, or draw a simpler connection.'};
  s.nextId++;s.tracks.push(edge);s.rails=Math.max(0,s.rails-cost);s.bridges=Math.max(0,s.bridges-Number(bridge));if(cashCost){s.coins-=cashCost;recordSpend(s,cashCost);}invalidateNetwork(s);reconcilePlans(s);
  return {ok:true,cost,bridge,cashCost,crossings:quote.crossings};
}
// Remove touch jitter, then soften corners without changing the saved path contract.
export function shapeTrack(a,b,points=[]) {
  const start={x:a.x,y:a.y},end={x:b.x,y:b.y};
  if(!points.length){const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1,bend=Math.min(16,d*.07);return Array.from({length:9},(_,i)=>{if(i===0)return start;if(i===8)return end;const t=i/8,k=Math.sin(t*Math.PI)*bend;return {x:a.x+dx*t-dy/d*k,y:a.y+dy*t+dx/d*k};});}
  const input=[start,...points.slice(0,30).map(p=>({x:p.x,y:p.y})),end];
  const simplify=list=>{let max=0,index=0;const first=list[0],last=list.at(-1),dx=last.x-first.x,dy=last.y-first.y;
    for(let i=1;i<list.length-1;i++){const p=list[i],u=Math.max(0,Math.min(1,((p.x-first.x)*dx+(p.y-first.y)*dy)/(dx*dx+dy*dy||1))),d=distance(p,{x:first.x+dx*u,y:first.y+dy*u});if(d>max){max=d;index=i;}}
    if(max>9)return [...simplify(list.slice(0,index+1)).slice(0,-1),...simplify(list.slice(index))];return [first,last];};
  const clean=simplify(input),smooth=[start];
  for(let i=1;i<clean.length-1;i++){const before=clean[i-1],p=clean[i],after=clean[i+1];smooth.push({x:p.x*.8+before.x*.2,y:p.y*.8+before.y*.2},{x:p.x*.8+after.x*.2,y:p.y*.8+after.y*.2});}
  smooth.push(end);return smooth.length<=32?smooth:clean;
}
export function market(s){
  const phase=s.elapsed%WEEK,starts=34,ends=52;
  return {town:(s.week+1)%s.towns.length,active:phase>=starts&&phase<ends,seconds:Math.ceil(phase<starts?starts-phase:phase<ends?ends-phase:WEEK-phase+starts)};
}
export function networkHealth(s){
  const waiting=s.towns.reduce((n,t)=>n+t.parcels.length,0),connected=connectedTowns(s).size;
  return {waiting,connected,busiest:s.towns.reduce((a,b)=>b.parcels.length>a.parcels.length?b:a),moving:s.trains.filter(t=>t.edge!==null).length};
}
export function removeTrack(s,id){const i=s.tracks.findIndex(e=>e.id===id);if(i<0)return {ok:false,message:'Choose a railway.'};if(pathReserved(s,id))return {ok:false,message:'A train has reserved this track. Let its delivery arrive before lifting the rails.'};const [e]=s.tracks.splice(i,1);invalidateNetwork(s);forgetTrack(s,id);cleanGates(s);s.rails=Math.min(250,s.rails+e.cost);if(e.bridge)s.bridges=Math.min(40,s.bridges+1);if(e.fast)s.bypasses=Math.min(40,s.bypasses+1);return {ok:true};}
export function bypassTrack(s,id){const e=s.tracks.find(e=>e.id===id);if(!e)return {ok:false,message:'Choose an existing railway.'};if(e.fast)return {ok:false,message:'This railway already has a bypass.'};const cashCost=s.bypasses?0:PRICES.bypass;if(cashCost>(s.coins??0))return {ok:false,message:`Express track needs ${PRICES.bypass} coins or one bypass.`};e.fast=true;invalidateNetwork(s);s.bypasses=Math.max(0,s.bypasses-1);if(cashCost){s.coins-=cashCost;recordSpend(s,cashCost);}return {ok:true,cashCost};}
export function chooseUpgrade(s,choice,kind='local'){if(s.phase!=='upgrade'||!['bridge','engine','bypass'].includes(choice))return false;
  if(choice==='engine'&&(s.trains.length>=MAX_TRAINS||!Object.hasOwn(TRAIN_TYPES,kind)))return false;
  s.rails=Math.min(250,s.rails+8);credit(s,40);
  if(choice==='bridge'){s.bridges=Math.min(40,s.bridges+1);s.rails=Math.min(250,s.rails+3);}
  if(choice==='engine')addTrain(s,s.towns.reduce((a,b)=>b.parcels.length>a.parcels.length?b:a).id,kind);
  if(choice==='bypass')s.bypasses=Math.min(40,s.bypasses+2);
  s.phase='running';return true;
}
function unload(s,t,events=[]){
  const delivered=t.cargo.filter(p=>p.to===t.at),town=s.towns[t.at];let income=0;
  for(const p of delivered){income+=(p.fare??6)+(p.age<=(p.deadline??25)?2:0)+(town.level??1)-1+(town.buildings?.includes('trading_hall')?3:0)+(s.rule==='express'&&p.age<=(p.deadline??25)?3:s.rule==='freight'?1:s.rule==='market'?2:0);s.delivered=Math.min(10000000,s.delivered+1);s.combo=p.age<=(p.deadline??25)?Math.min(9999,s.combo+1):0;s.bestCombo=Math.max(s.bestCombo,s.combo);if(s.combo>0&&s.combo%8===0){s.rails=Math.min(250,s.rails+2);credit(s,20);events.push({type:'streak',town:t.at});}}
  credit(s,income);railService(s,delivered,events);if(delivered.length)efficiencyArrival(s,delivered,connectedTowns(s).size,events);
  if(delivered.length)events.push({type:'arrival',town:t.at,count:delivered.length,income,express:delivered.every(p=>p.age<=(p.deadline??25)),kind:t.kind||'local'});
  t.cargo=t.cargo.filter(p=>p.to!==t.at);
}
export function tick(s,dt){
  if(s.phase!=='running'||!Number.isFinite(dt)||dt<=0)return [];
  dt=Math.min(dt,.1);const events=[],oldDelivered=s.delivered;s.elapsed=Math.min(WEEK*99,s.elapsed+dt);s.spawnClock=Math.max(0,s.spawnClock-dt);events.push(...stepWeather(s,dt));const recovering=!!s.weather?.damage.length||s.weather?.event?.stage==='active';checkContract(s);operatingCosts(s,dt);events.push(...stepRival(s,dt));
  for(const town of s.towns){for(const p of town.parcels)if(!recovering)p.age=Math.min(99999,p.age+dt);
    if(s.mode!=='calm'){town.pressure=Math.max(0,Math.min(30,town.pressure+(town.parcels.length>=townCapacity(town)&&!recovering?dt:-dt*.7)));if(town.pressure>=30){s.phase='ended';events.push({type:'end',reason:'overload'});return events;}}}
  if(s.spawnClock<=0){const rush=market(s);s.spawnClock=Math.max(.55,4.8/(1+(s.towns.length-3)*.26+(s.week-1)*.035))*(s.mode==='calm'?1.4:1)*(rush.active?.64:1)*(recovering?1.5:1)*(s.rule==='market'?.8:1);
    const town=s.towns[Math.floor(random(s)*s.towns.length)];let to=Math.floor(random(s)*(s.towns.length-1));if(to>=town.id)to++;
    if(rush.active&&town.id!==rush.town&&random(s)<.7)to=rush.town;else if(s.towns.length>12&&random(s)<.65){const nearby=s.towns.filter(t=>t.id!==town.id).sort((a,b)=>distance(town,a)-distance(town,b)).slice(0,6);to=nearby[Math.floor(random(s)*nearby.length)].id;}
    if(!divertParcel(s,town.id,to)&&town.parcels.length<townCapacity(town))town.parcels.push({to,age:0,origin:town.id,...parcelTerms(town,s.towns[to])});}

  moveTrains(s,dt,(state,train)=>unload(state,train,events));moveTrucks(s,dt);
  if(s.delivered>oldDelivered)events.push({type:'delivery',count:s.delivered-oldDelivered});
  if(!s.contract.reward&&s.delivered-s.contract.start>=s.contract.target){s.contract.reward=true;s.rails=Math.min(250,s.rails+4);credit(s,30);s.badges=Math.min(99,s.badges+1);events.push({type:'contract'});}
  const nextWeek=Math.floor(s.elapsed/WEEK)+1;
  if(nextWeek>s.week){if(s.week===99||s.mode==='daily'&&s.week===8){s.phase='ended';events.push({type:'end',reason:'completed'});}
    else{s.week=nextWeek;nextContract(s);s.phase='upgrade';const town=addTown(s);s.contract={target:Math.min(40,12+s.week*2),start:s.delivered,reward:false};events.push({type:'week',town:town?.id??null});}}
  return events;
}
export function trainPosition(s,t){if(t.edge===null)return {...s.towns[t.at],angle:0};if(t.plan?.length){const p=t.plan[0],e=s.tracks.find(e=>e.id===p.e),position=pointOn(e,p.a+(p.b-p.a)*t.progress);if(p.b<p.a)position.angle+=Math.PI;if(e.fast){position.x-=Math.sin(position.angle)*4;position.y+=Math.cos(position.angle)*4;}return position;}const e=s.tracks.find(e=>e.id===t.edge),pts=t.from===e.a?e.points:[...e.points].reverse();let remaining=e.length*t.progress;
  for(let i=1;i<pts.length;i++){const d=distance(pts[i-1],pts[i]);if(remaining<=d||i===pts.length-1){const k=d?Math.min(1,remaining/d):0;return {x:pts[i-1].x+(pts[i].x-pts[i-1].x)*k,y:pts[i-1].y+(pts[i].y-pts[i-1].y)*k,angle:Math.atan2(pts[i].y-pts[i-1].y,pts[i].x-pts[i-1].x)};}remaining-=d;}return {...s.towns[t.at],angle:0};}

// The charted countryside grows from committed stations and routes; no extra save state.
export function exploredBounds(s){
  const points=[...s.towns,...s.tracks.flatMap(e=>e.points)],right=Math.max(...points.map(p=>p.x)),bottom=Math.max(...points.map(p=>p.y));
  return {left:Math.max(-80,Math.floor((Math.min(...points.map(p=>p.x))-170)/180)*180),top:Math.max(-60,Math.floor((Math.min(...points.map(p=>p.y))-160)/180)*180),right:Math.min(WORLD_WIDTH+60,Math.ceil((right+170)/180)*180),bottom:Math.min(WORLD_HEIGHT+60,Math.ceil((bottom+140)/180)*180)};
}
export function regionName(s){return s.towns.length<=6?'Bramble Valley':s.towns.length<=12?'The River Counties':s.towns.length<=18?'The Eastern Reach':s.towns.length<=24?'The Golden Lowlands':s.towns.length<=32?'The Lake District':s.towns.length<=40?'The Highland Counties':s.towns.length<=48?'The Far Coast':s.towns.length<=56?'The Sunlands':'The Great Frontier';}
