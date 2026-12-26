const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(v,max)=>typeof v==='number'&&Number.isFinite(v)&&v>=0&&v<=max;
const int=(v,max)=>Number.isSafeInteger(v)&&num(v,max);
export const modes=['standard','daily','calm'];
export const TRAIN_CAPACITY={local:3,courier:2,freight:6};
export const BADGE_IDS=['first_post','century','county','city','mixed_fleet','express_network','daily_dispatch','weekly_dispatch','regular','efficient'];
export const LIVERY_BADGES={heritage:null,coastal:'first_post',brass:'city',midnight:'daily_dispatch',festival:'weekly_dispatch'};
export const emptyJournal=()=>({badges:[],days:[],weeks:[],weekly:{key:0,progress:0},livery:'heritage'});
export const emptyState=()=>({version:7,records:{standard:0,daily:0,calm:0,weeks:0},run:null,journal:emptyJournal()});
export const calendarDate=key=>{if(!int(key,99991231)||key<20200101)return false;const text=String(key),date=new Date(`${text.slice(0,4)}-${text.slice(4,6)}-${text.slice(6,8)}T00:00:00Z`);return Number.isFinite(date.getTime())&&date.toISOString().slice(0,10).replaceAll('-','')===text;};
const unique=(list,max,valid)=>Array.isArray(list)&&list.length<=max&&new Set(list).size===list.length&&list.every(valid);
const validJournal=j=>exact(j,['badges','days','weeks','weekly','livery'])&&unique(j.badges,BADGE_IDS.length,b=>BADGE_IDS.includes(b))&&unique(j.days,128,calendarDate)&&unique(j.weeks,52,calendarDate)&&exact(j.weekly,['key','progress'])&&(j.weekly.key===0||calendarDate(j.weekly.key))&&int(j.weekly.progress,10000)&&Object.hasOwn(LIVERY_BADGES,j.livery)&&(!LIVERY_BADGES[j.livery]||j.badges.includes(LIVERY_BADGES[j.livery]));
const validRecords=r=>exact(r,['standard','daily','calm','weeks'])&&['standard','daily','calm'].every(k=>int(r[k],10000000))&&int(r.weeks,99);
export const defaultWeather=(seed,elapsed=0)=>({rng:(seed^0x7a2b194d)>>>0,nextAt:Math.max(215,elapsed+45),serial:0,event:null,damage:[]});
export const structures=['warehouse','depot','trading_hall'];
export const townCapacity=t=>12+((t.level??1)-1)*6+(t.buildings?.includes('warehouse')?8:0);
export function validRun(s,version=s&&Object.hasOwn(s,'rival')?7:s&&Object.hasOwn(s,'metrics')?6:s&&Object.hasOwn(s,'rule')?5:s&&Object.hasOwn(s,'weather')?4:s&&Object.hasOwn(s,'coins')?3:1){
  if(![1,2,3,4,5,6,7].includes(version))return false;
  if(!exact(s,['mode','seed','rng','elapsed','week','phase','delivered','combo','bestCombo','rails','bridges','bypasses','nextId','spawnClock','towns','tracks','trains','contract','badges',...(version>=2?['coins']:[]),...(version>=4?['weather']:[]),...(version>=5?['rule']:[]),...(version>=6?['metrics','signals']:[]),...(version>=7?['rival']:[])]))return false;
  if(version>=2&&!int(s.coins,10000000))return false;
  if(version>=5&&(!['classic','express','freight','bridges','market'].includes(s.rule)||s.mode!=='daily'&&s.rule!=='classic'))return false;
  if(!modes.includes(s.mode)||!int(s.seed,4294967295)||!int(s.rng,4294967295)||!num(s.elapsed,6435)||!int(s.week,99)||s.week<1||!['running','upgrade','ended'].includes(s.phase)||!int(s.delivered,10000000)||!int(s.combo,9999)||!int(s.bestCombo,9999)||!int(s.rails,250)||!int(s.bridges,40)||!int(s.bypasses,40)||!int(s.nextId,1000000)||!num(s.spawnClock,12)||!int(s.badges,99))return false;
  if(!Array.isArray(s.towns)||s.towns.length<3||s.towns.length>(version>=4?64:version===3?24:12)||!Array.isArray(s.tracks)||s.tracks.length>(version>=4?240:version===3?80:40)||!Array.isArray(s.trains)||s.trains.length<2||s.trains.length>(version>=4?64:version===3?24:12))return false;
  const id=x=>int(x,s.towns.length-1),point=p=>exact(p,['x','y'])&&num(p.x,version>=4?4780:version===3?2180:980)&&p.x>=20&&num(p.y,version>=4?3265:version===3?1475:625)&&p.y>=35;
  const parcel=p=>(exact(p,['to','age'])||version>=6&&exact(p,['to','age','origin','deadline','fare'])&&id(p.origin)&&num(p.deadline,2000)&&p.deadline>=25&&int(p.fare,12)&&p.fare>=6)&&id(p.to)&&num(p.age,99999);
  if(!s.towns.every((t,i)=>exact(t,['id','x','y','parcels','pressure',...(version>=2?['level','buildings']:[])])&&t.id===i&&point({x:t.x,y:t.y})&&num(t.pressure,30)&&(version===1||int(t.level,version>=4?5:3)&&t.level>=1&&Array.isArray(t.buildings)&&t.buildings.length<=3&&new Set(t.buildings).size===t.buildings.length&&t.buildings.every(b=>structures.includes(b)))&&Array.isArray(t.parcels)&&t.parcels.length<=(version===1?12:townCapacity(t))&&t.parcels.every(p=>parcel(p)&&p.to!==i)))return false;
  const ids=new Set(),pairs=new Set();
  for(const e of s.tracks){if(!exact(e,['id','a','b','points','length','cost','bridge','fast',...(version>=6?['structure']:[])])||!int(e.id,s.nextId-1)||ids.has(e.id)||!id(e.a)||!id(e.b)||e.a===e.b||typeof e.bridge!=='boolean'||typeof e.fast!=='boolean'||version>=6&&!['surface','overpass','tunnel'].includes(e.structure)||!num(e.length,30000)||e.length<1||!int(e.cost,250)||e.cost<1||!Array.isArray(e.points)||e.points.length<2||e.points.length>32||!e.points.every(point))return false;
    const pair=[e.a,e.b].sort((a,b)=>a-b).join(':');if(pairs.has(pair))return false;pairs.add(pair);ids.add(e.id);
    const first=e.points[0],last=e.points.at(-1);if(first.x!==s.towns[e.a].x||first.y!==s.towns[e.a].y||last.x!==s.towns[e.b].x||last.y!==s.towns[e.b].y)return false;
    const length=e.points.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-e.points[i].x,p.y-e.points[i].y),0);if(Math.abs(length-e.length)>.001||e.cost!==Math.max(1,Math.ceil(length/110)))return false;
  }
  for(const t of s.trains){if(!exact(t,['id','at','edge','from','to','progress','cargo','wait',...(version>=5?['kind']:[]),...(version>=6?['plan','queue','target']:[])])||!int(t.id,s.nextId-1)||ids.has(t.id)||!id(t.at)||!id(t.from)||!id(t.to)||!num(t.progress,1)||!num(t.wait,1)||!Array.isArray(t.cargo)||(version>=5?(!Object.hasOwn(TRAIN_CAPACITY,t.kind)||t.cargo.length>TRAIN_CAPACITY[t.kind]):t.cargo.length>3)||!t.cargo.every(parcel))return false;ids.add(t.id);
    if(t.edge!==null){const e=s.tracks.find(e=>e.id===t.edge);if(!e||version<6&&t.at!==t.from||!((e.a===t.from&&e.b===t.to)||(e.b===t.from&&e.a===t.to)))return false;}
  }
  if(version>=6&&(!validMetrics(s.metrics)||!validTraffic(s)))return false;
  if(version>=7&&s.rival!==null&&(s.mode!=='standard'||!validRival(s.rival,s)))return false;
  if(version>=4&&!validWeather(s.weather,s))return false;
  return exact(s.contract,['target','start','reward'])&&int(s.contract.target,40)&&s.contract.target>0&&int(s.contract.start,s.delivered)&&typeof s.contract.reward==='boolean';
}
function validWeather(w,s){
  const kind=k=>['storm','flood'].includes(k),edge=id=>Number.isSafeInteger(id)&&s.tracks.some(e=>e.id===id);
  if(!exact(w,['rng','nextAt','serial','event','damage'])||!int(w.rng,4294967295)||!num(w.nextAt,7000)||!int(w.serial,100)||!Array.isArray(w.damage)||w.damage.length>3||new Set(w.damage.map(d=>d?.edge)).size!==w.damage.length)return false;
  if(!w.damage.every(d=>exact(d,['edge','kind','remaining'])&&edge(d.edge)&&kind(d.kind)&&num(d.remaining,90)&&d.remaining>0))return false;
  const e=w.event;return e===null||exact(e,['kind','stage','remaining','targets','region'])&&kind(e.kind)&&['warning','active'].includes(e.stage)&&num(e.remaining,e.stage==='warning'?15:45)&&e.remaining>0&&int(e.region,s.towns.length-1)&&Array.isArray(e.targets)&&e.targets.length<=3&&new Set(e.targets).size===e.targets.length&&e.targets.every(edge);
}
export const validState=s=>exact(s,['version','records','run',...(s?.version>=5?['journal']:[])])&&[1,2,3,4,5,6,7].includes(s.version)&&validRecords(s.records)&&(s.version<5||validJournal(s.journal))&&(s.run===null||validRun(s.run,s.version));
export function normalize(s){if(!validState(s))throw Error('Unsupported Clockwork Courier save.');const copy=structuredClone(s);if(copy.version===1){copy.version=2;if(copy.run){copy.run.coins=120+Math.min(400,copy.run.delivered*4);for(const t of copy.run.towns){t.level=1;t.buildings=[];}}}if(copy.version<4&&copy.run)copy.run.weather=defaultWeather(copy.run.seed,copy.run.elapsed);if(copy.version<5){copy.journal=emptyJournal();if(copy.run){copy.run.rule='classic';for(const t of copy.run.trains)t.kind='local';}}if(copy.version<6&&copy.run){copy.run.metrics=emptyMetrics();copy.run.signals=[];for(const e of copy.run.tracks)e.structure='surface';for(const t of copy.run.trains){t.plan=t.edge===null?[]:[{e:t.edge,a:t.from===copy.run.tracks.find(e=>e.id===t.edge).a?0:1000000,b:t.from===copy.run.tracks.find(e=>e.id===t.edge).a?1000000:0}];t.queue=0;t.target=t.edge===null?null:t.to;}}if(copy.version<7&&copy.run)copy.run.rival=null;copy.version=7;return copy;}
export const canReplace=(previous,next)=>!previous||previous.version<=next.version;
export const recordsFromState=s=>({...s.records});
export const mergeAllTime=(a={},b={})=>Object.fromEntries(['standard','daily','calm','weeks'].map(k=>[k,Math.max(a[k]??0,b[k]??0)]));
export function mergeRecords(chosen,other){const a=normalize(chosen),b=normalize(other);a.records=mergeAllTime(a.records,b.records);const x=a.journal,y=b.journal;x.badges=[...new Set([...x.badges,...y.badges])].sort();for(const [key,limit]of [['days',128],['weeks',52]])x[key]=[...new Set([...x[key],...y[key]])].sort((a,b)=>a-b).slice(-limit);x.weekly=x.weekly.key===y.weekly.key?{key:x.weekly.key,progress:Math.max(x.weekly.progress,y.weekly.progress)}:structuredClone(x.weekly.key>y.weekly.key?x.weekly:y.weekly);return a;}

export const efficiencyContract=(week=1,spent=0)=>({kind:['punctual','small_fleet','budget'][((week-1)%3+3)%3],progress:0,target:12,startSpent:spent,eligible:true,reward:false});
export const emptyMetrics=(expert=false)=>({expert,distance:0,emptyDistance:0,capacityDistance:0,loadDistance:0,onTime:0,late:0,signalWait:0,costs:0,spent:0,medals:0,fuel:0,upkeep:0,contract:efficiencyContract()});
function validMetrics(m){return exact(m,['expert','distance','emptyDistance','capacityDistance','loadDistance','onTime','late','signalWait','costs','spent','medals','fuel','upkeep','contract'])&&typeof m.expert==='boolean'&&['distance','emptyDistance','capacityDistance','loadDistance','signalWait'].every(k=>num(m[k],1000000000))&&['onTime','late','costs','spent'].every(k=>int(m[k],10000000))&&int(m.medals,99)&&num(m.fuel,1)&&num(m.upkeep,65)&&exact(m.contract,['kind','progress','target','startSpent','eligible','reward'])&&['punctual','small_fleet','budget'].includes(m.contract.kind)&&int(m.contract.progress,100)&&int(m.contract.target,100)&&m.contract.target>0&&int(m.contract.startSpent,10000000)&&typeof m.contract.eligible==='boolean'&&typeof m.contract.reward==='boolean';}
function validTraffic(s){
 const trainIds=new Set(s.trains.map(t=>t.id)),edges=new Map(s.tracks.map(e=>[e.id,e]));
 if(!Array.isArray(s.signals)||s.signals.length>256||new Set(s.signals.map(x=>x?.node)).size!==s.signals.length||!s.signals.every(x=>exact(x,['node','owner','remaining'])&&typeof x.node==='string'&&/^j[0-9]{1,7},[0-9]{1,7}$/.test(x.node)&&trainIds.has(x.owner)&&num(x.remaining,8)))return false;
 const point=(e,q)=>{let d=e.length*q/1000000;for(let i=1;i<e.points.length;i++){const a=e.points[i-1],b=e.points[i],length=Math.hypot(b.x-a.x,b.y-a.y);if(d<=length||i===e.points.length-1){const k=Math.min(1,d/(length||1));return {x:a.x+(b.x-a.x)*k,y:a.y+(b.y-a.y)*k};}d-=length;}};
 for(const t of s.trains){if(!num(t.queue,99999)||t.target!==null&&!int(t.target,s.towns.length-1)||!Array.isArray(t.plan)||t.plan.length>128||!t.plan.every(p=>exact(p,['e','a','b'])&&edges.has(p.e)&&int(p.a,1000000)&&int(p.b,1000000)&&p.a!==p.b))return false;
  if(t.plan.length&&(t.edge!==t.plan[0].e||t.target===null))return false;
  for(let i=1;i<t.plan.length;i++){const a=point(edges.get(t.plan[i-1].e),t.plan[i-1].b),b=point(edges.get(t.plan[i].e),t.plan[i].a);if(Math.hypot(a.x-b.x,a.y-b.y)>.1)return false;}
 }
 return true;
}

// A null rival is the unchanged classic railway. Old saves always migrate to null.
export const defaultRival=seed=>({rng:(seed^0x51c07a3d)>>>0,depot:null,nextAt:260,roads:[],plan:null,towns:[],trucks:[],gates:[],diverted:0,delivered:0,won:0,pledge:null});
function validRival(r,s){
  const id=x=>int(x,s.towns.length-1),point=p=>exact(p,['x','y'])&&num(p.x,4780)&&p.x>=20&&num(p.y,3265)&&p.y>=35;
  if(!exact(r,['rng','depot','nextAt','roads','plan','towns','trucks','gates','diverted','delivered','won','pledge'])||!int(r.rng,4294967295)||!num(r.nextAt,7000)||!int(r.diverted,10000000)||!int(r.delivered,r.diverted)||!int(r.won,24)||!Array.isArray(r.roads)||r.roads.length>24||!Array.isArray(r.towns)||r.towns.length>25||!Array.isArray(r.trucks)||r.trucks.length!==r.roads.length||!Array.isArray(r.gates)||r.gates.length>128)return false;
  if(r.depot===null)return r.roads.length===0&&r.towns.length===0&&r.gates.length===0&&r.plan===null&&r.pledge===null&&r.diverted===0&&r.delivered===0&&r.won===0;
  if(!id(r.depot))return false;
  const served=new Set([r.depot]),road=(e,plan=false)=>{
    if(!exact(e,['id','a','b','points','length',...(plan?['remaining']:[])])||!int(e.id,24)||e.id<1||!id(e.a)||!id(e.b)||e.a===e.b||!served.has(e.a)||served.has(e.b)||!Array.isArray(e.points)||e.points.length!==4||!e.points.every(point)||!num(e.length,10000)||e.length<1||plan&&(!num(e.remaining,65)||e.remaining===0))return false;
    const start=s.towns[e.a],end=s.towns[e.b],first=e.points[0],last=e.points.at(-1);if(first.x!==Math.min(4760,start.x+60)||first.y!==Math.min(3245,start.y+48)||last.x!==Math.min(4760,end.x+60)||last.y!==Math.min(3245,end.y+48))return false;
    return Math.abs(e.points.slice(1).reduce((n,p,i)=>n+Math.hypot(p.x-e.points[i].x,p.y-e.points[i].y),0)-e.length)<.001;
  };
  for(let i=0;i<r.roads.length;i++){const e=r.roads[i];if(e.id!==i+1||!road(e))return false;served.add(e.b);}
  if(r.plan!==null&&(r.plan.id!==r.roads.length+1||!road(r.plan,true)))return false;
  if(r.towns.length!==served.size||new Set(r.towns.map(t=>t?.id)).size!==served.size)return false;
  const parcel=p=>exact(p,['to'])&&served.has(p.to);
  if(!r.towns.every(t=>exact(t,['id','share','quality','waiting'])&&served.has(t.id)&&num(t.share,.5)&&t.share>=.05&&num(t.quality,1)&&Array.isArray(t.waiting)&&t.waiting.length<=12&&t.waiting.every(p=>parcel(p)&&p.to!==t.id)))return false;
  if(!r.trucks.every((t,i)=>{if(!exact(t,['id','at','road','from','to','progress','cargo','wait','queue'])||t.id!==i+1||![t.at,t.from,t.to].every(x=>served.has(x))||!num(t.progress,1)||!num(t.wait,1)||!num(t.queue,99999)||!Array.isArray(t.cargo)||t.cargo.length>3||!t.cargo.every(parcel))return false;if(t.road===null)return t.from===t.at&&t.to===t.at&&t.progress===0;const e=r.roads.find(e=>e.id===t.road);return !!e&&t.at===t.from&&((e.a===t.from&&e.b===t.to)||(e.b===t.from&&e.a===t.to));}))return false;
  if(r.diverted!==r.delivered+r.towns.reduce((n,t)=>n+t.waiting.length,0)+r.trucks.reduce((n,t)=>n+t.cargo.length,0))return false;
  if(new Set(r.gates.map(g=>g?.key)).size!==r.gates.length||!r.gates.every(g=>{if(!exact(g,['key','kind','owner','remaining'])||typeof g.key!=='string'||!/^[0-9]{1,6}:[0-9]{1,2}:[0-9]{1,7}$/.test(g.key)||!['rail','road'].includes(g.kind)||!num(g.remaining,8)||g.remaining<=0)return false;const [edge,road,q]=g.key.split(':').map(Number);return q<=1000000&&s.tracks.some(e=>e.id===edge&&e.structure==='surface')&&r.roads.some(e=>e.id===road)&&(g.kind==='rail'?s.trains:r.trucks).some(t=>t.id===g.owner);}))return false;
  return r.pledge===null||exact(r.pledge,['town','progress','reward'])&&served.has(r.pledge.town)&&int(r.pledge.progress,8)&&typeof r.pledge.reward==='boolean'&&r.pledge.reward===(r.pledge.progress===8);
}
