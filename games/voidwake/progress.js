const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const num=(v,max,min=0)=>Number.isFinite(v)&&v>=min&&v<=max;
const int=(v,max,min=0)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const list=(v,allowed,max=allowed.length)=>Array.isArray(v)&&v.length<=max&&new Set(v).size===v.length&&v.every(x=>allowed.includes(x));
const rooms=['reactor','engines','shields','weapons','lab','sensors','support','workshop'];
export const techIds=['alloy','drones','reactor','habitat','forge','drive','scoop','evasion','warp','slipstream','capacitor','plating','harmonics','bulkheads','bastion','lasers','missiles','tracking','ion','lance','analysis','archives','cartography','diplomacy','singularity','graft','symbiosis','regrowth','leviathan','cloak','ghost','wormhole','timefold','memory','zero','sentinel','beacon'];
const legacyTech=techIds.slice();
techIds.push('reinforce','drydock','afterburn','reflector','flak','xenobank','probes','biosphere','graviton','lensing','tides','inertia','swarmbots','magnet','replicator','phoenix');
const relicIds=['amberheart','starcompass','silkshield','greenseed','blackbox','coin','shard','hourglass','beaconrelic','droneegg','solarcore','voidpearl'];
const enemies=['raider','swarm','leech','wraith','sentinel','titan'];
const kinds=['haven','anomaly','salvage','hostile','resource','signal','gate'];
const frontierKinds=[...kinds,'ruins','comet','vault','observatory','shipyard','garden'];
export const emptyState=()=>({version:6,records:{expedition:0,explorer:0,sectors:0},run:null});
export const validRecords=r=>exact(r,['expedition','explorer','sectors'])&&int(r.expedition,10000000)&&int(r.explorer,10000000)&&int(r.sectors,99);
export function validRun(s,version=6){
  if(![1,2,3,4,5,6].includes(version))return false;
  const current=version>=3,allowedTech=current?techIds:legacyTech,allowedKinds=current?frontierKinds:kinds,nodeMax=current?21:13;
  if(!exact(s,['seed','rng','mode','status','time','sector','location','nodes','travel','job','encounter','incident','research','tech','discoveries','fragments','hull','shield','oxygen','fuel','alloy','data','missiles','score','visited','victories','objectives','priority','hullRepair','stance','target','avoid','retreat','systems','crew','log','cooldowns','overcharge','damageTimer','hazardClock','fired','hit','ending',...(version>=2?['director']:[]),...(current?['relics','equipped','ops']:[]),...(version>=4?['deck']:[]),...(version>=5?['tutorial']:[]),...(version>=6?['captain']:[])]))return false;
  if(!int(s.seed,4294967295,1)||!int(s.rng,4294967295)||!['expedition','explorer'].includes(s.mode)||!['playing','lost','won'].includes(s.status)||!num(s.time,10000000)||!int(s.sector,99,1)||!int(s.location,nodeMax)||!int(s.score,10000000)||!int(s.visited,current?2178:1386,1)||!int(s.victories,current?2178:1386)||!int(s.fragments,99)||!int(s.missiles,99))return false;
  if(!['hull','shield','oxygen','fuel','alloy','data','overcharge','damageTimer','hazardClock','fired','hit'].every((k,i)=>num(s[k],[version>=6&&s.captain?.id==='voss'?470:current?435:425,current?265:205,100,150,99999,99999,9,4,65,1,1][i])))return false;
  if(!list(s.tech,allowedTech)||!list(s.discoveries,current?['spore','prism','echo','gravity','nanite']:['spore','prism','echo'])||!list(s.objectives,[0,1,2,3,4,5,6])||!rooms.includes(s.priority)||!['balanced','aggressive','evasive'].includes(s.stance)||!['weapons','shields','engines'].includes(s.target)||!['avoid','retreat','hullRepair','ending'].every(k=>typeof s[k]==='boolean'))return false;
  if(!exact(s.systems,rooms)||!rooms.every(id=>exact(s.systems[id],['health','power'])&&num(s.systems[id].health,100)&&int(s.systems[id].power,id==='reactor'?0:4)))return false;
  if(!Array.isArray(s.crew)||![6,8].includes(s.crew.length)||!s.crew.every((c,i)=>exact(c,['id','room'])&&c.id===i&&rooms.includes(c.room)))return false;
  if(!exact(s.cooldowns,['missile','distill','overcharge'])||!num(s.cooldowns.missile,7)||!num(s.cooldowns.distill,35)||!num(s.cooldowns.overcharge,40))return false;
  if(!Array.isArray(s.log)||s.log.length>40||!s.log.every(l=>exact(l,['time','text','tone'])&&int(l.time,10000000)&&typeof l.text==='string'&&l.text.length<=400&&['info','discovery','combat','warning'].includes(l.tone)))return false;
  if(!Array.isArray(s.nodes)||!(current?[14,22]:[14]).includes(s.nodes.length)||!s.nodes.every((n,i)=>exact(n,['id','x','y','col','type','name','visited','resolved','known','event','enemy',...(current?['searched']:[])])&&n.id===i&&num(n.x,850)&&num(n.y,480)&&int(n.col,current?6:5)&&allowedKinds.includes(n.type)&&typeof n.name==='string'&&n.name.length<=60&&['visited','resolved','known',...(current?['searched']:[])].every(k=>typeof n[k]==='boolean')&&(!n.resolved||n.visited)&&int(n.event,current?17:8)&&enemies.includes(n.enemy)))return false;
  if(s.travel!==null&&(!exact(s.travel,['from','to','progress','duration'])||s.travel.from!==s.location||!int(s.travel.to,s.nodes.length-1)||s.travel.to===s.location||!num(s.travel.progress,1)||!num(s.travel.duration,100,1)))return false;
  if(s.job!==null&&(!exact(s.job,['kind','remaining','total'])||!allowedKinds.includes(s.job.kind)||!num(s.job.total,10,1)||!num(s.job.remaining,s.job.total)))return false;
  if(s.research!==null&&(!exact(s.research,['id','progress'])||!allowedTech.includes(s.research.id)||s.tech.includes(s.research.id)||!num(s.research.progress,100)))return false;
  if(s.incident!==null&&(!exact(s.incident,['index'])||!int(s.incident.index,current?17:8)))return false;
  const e=s.encounter;if(e!==null&&(!exact(e,['kind',...(version>=2?['origin']:[]),'phase','hp','maxHp','shield','maxShield','enemyClock','weaponClock','fleeing','escape','disruption'])||version>=2&&!['node','intercept'].includes(e.origin)||!enemies.includes(e.kind)||!['decision','combat'].includes(e.phase)||!num(e.maxHp,10000,1)||!num(e.hp,e.maxHp,-100)||!num(e.maxShield,10000)||!num(e.shield,e.maxShield)||!num(e.enemyClock,5)||!num(e.weaponClock,2.5)||typeof e.fleeing!=='boolean'||!num(e.escape,1)||!num(e.disruption,8)))return false;
  if(version>=2){
    const d=s.director,events=['flare','debris','reactor','distress','echo','rift','ambush','boarding','volley',...(current?['storm','merchant','bloom','stowaway','timeecho','cache']:[])];
    if(!exact(d,['clock','last','count','crisis'])||!num(d.clock,60)||!['',...events].includes(d.last)||!int(d.count,100000))return false;
    const c=d.crisis;
    if(c!==null&&(!exact(c,['kind','remaining','total'])||!events.includes(c.kind)||!num(c.total,current?27:24,1)||!num(c.remaining,c.total)||s.incident||s.status!=='playing'||s.encounter?.phase==='decision'||(c.kind==='volley'?!s.encounter:!!s.encounter)))return false;
  }
  if(!s.nodes[s.location])return false;
  if(current){
    if(!list(s.relics,relicIds)||!list(s.equipped,s.relics,3))return false;
    const o=s.ops;
    if(!exact(o,['cooldowns','boost','brace','combo','bestCombo','rescued'])||!exact(o.cooldowns,['boost','brace','patch','pulse'])||!num(o.cooldowns.boost,25)||!num(o.cooldowns.brace,25)||!num(o.cooldowns.patch,18)||!num(o.cooldowns.pulse,18)||!num(o.boost,6)||!num(o.brace,4)||!int(o.combo,20)||!int(o.bestCombo,20)||o.combo>o.bestCombo||typeof o.rescued!=='boolean')return false;
  }
  if(version>=4&&!validDeck(s))return false;
  if(version>=5&&s.tutorial!==null&&(!exact(s.tutorial,['step'])||!int(s.tutorial.step,8)))return false;
  if(version>=6&&s.captain!==null){const c=s.captain,limit={voss:60,vale:55,kade:75};if(!exact(c,['id','cooldown','active'])||!['voss','vale','kade'].includes(c.id)||!num(c.cooldown,limit[c.id])||!num(c.active,8)||c.active>c.cooldown)return false;}
  return true;
}
export const validState=s=>exact(s,['version','records','run'])&&[1,2,3,4,5,6].includes(s.version)&&validRecords(s.records)&&(s.run===null||validRun(s.run,s.version));
export function normalize(s){
  if(!validState(s))throw Error('Unsupported Voidwake save.');const result=structuredClone(s);
  if(result.version===1){result.version=2;if(result.run){result.run.director={clock:20,last:'',count:0,crisis:null};if(result.run.encounter)result.run.encounter.origin='node';}}
  if(result.version===2){result.version=3;if(result.run){const r=result.run;r.relics=[];r.equipped=[];r.ops={cooldowns:{boost:0,brace:0,patch:0,pulse:0},boost:0,brace:0,combo:0,bestCombo:0,rescued:false};for(const n of r.nodes)n.searched=false;}}
  if(result.version===3){result.version=4;if(result.run){const r=result.run;r.deck=newDeck(r.nodes.length);r.deck.salvaged=r.nodes.map(n=>n.resolved?1:0);r.deck.installed=r.tech.map(id=>({id,room:defaultBay(id)}));if(r.encounter?.phase==='decision')r.deck.contact=6;}}
  if(result.version===4){result.version=5;if(result.run)result.run.tutorial=null;}
  if(result.version===5){result.version=6;if(result.run)result.run.captain=null;}
  return result;
}
export const canReplace=(previous,next)=>!previous||previous.version<=next.version;
export const recordsFromState=s=>({...s.records});
export const mergeAllTime=(a={},b={})=>Object.fromEntries(['expedition','explorer','sectors'].map(k=>[k,Math.max(a[k]??0,b[k]??0)]));
export function mergeRecords(chosen,other){const result=normalize(chosen);if(!validState(other))throw Error('Unsupported Voidwake save.');result.records=mergeAllTime(result.records,other.records);return result;}

// The simulation and migrations share the same bounded initial operations state.
const bayTech={workshop:['alloy','drones','forge','reinforce','drydock','swarmbots','magnet','replicator','phoenix'],reactor:['reactor','memory','zero','sentinel','beacon','inertia'],engines:['drive','scoop','evasion','warp','slipstream','afterburn','graviton','tides'],shields:['capacitor','plating','harmonics','bulkheads','bastion','reflector','lensing'],weapons:['lasers','missiles','tracking','ion','lance','flak'],lab:['analysis','archives','cartography','diplomacy','singularity','xenobank','probes'],support:['habitat','graft','symbiosis','regrowth','leviathan','biosphere'],sensors:['cloak','ghost','wormhole','timefold']};
export const defaultBay=id=>Object.keys(bayTech).find(room=>bayTech[room].includes(id))||'workshop';
export const emptyCargo=()=>({alloy:0,data:0,fuel:0,merit:0,survey:false,relic:false});
export const newDeck=(nodes=22)=>({serial:0,hazards:[],sealed:Object.fromEntries(rooms.map(r=>[r,false])),orders:[],drones:Array.from({length:4},(_,id)=>({id,task:'idle',phase:'outbound',target:0,room:'workshop',progress:0,health:100,cargo:emptyCargo()})),projectiles:[],site:null,salvaged:Array(nodes).fill(0),blueprints:[],build:null,installed:[],contact:0});
function validDeck(s){
 const d=s.deck;if(!exact(d,['serial','hazards','sealed','orders','drones','projectiles','site','salvaged','blueprints','build','installed','contact'])||!int(d.serial,1000000)||!num(d.contact,8))return false;
 if(!exact(d.sealed,rooms)||!rooms.every(r=>typeof d.sealed[r]==='boolean'))return false;
 if(!Array.isArray(d.hazards)||d.hazards.length>6||new Set(d.hazards.map(h=>h?.id)).size!==d.hazards.length||!d.hazards.every(h=>exact(h,['id','kind','room','level','work','age','spread'])&&int(h.id,1000000,1)&&['fire','breach','boarding','growth'].includes(h.kind)&&rooms.includes(h.room)&&num(h.level,100,1)&&num(h.work,100)&&num(h.age,600)&&num(h.spread,30)))return false;
 if(!Array.isArray(d.orders)||d.orders.length>s.crew.length||new Set(d.orders.map(o=>o?.crew)).size!==d.orders.length||!d.orders.every(o=>exact(o,['crew','room','home','travel'])&&int(o.crew,s.crew.length-1)&&rooms.includes(o.room)&&rooms.includes(o.home)&&num(o.travel,1)&&s.crew[o.crew].room===o.room))return false;
 const cargo=c=>exact(c,['alloy','data','fuel','merit','survey','relic'])&&int(c.alloy,200)&&int(c.data,200)&&int(c.fuel,100)&&int(c.merit,500)&&typeof c.survey==='boolean'&&typeof c.relic==='boolean';
 if(!Array.isArray(d.drones)||d.drones.length!==4||!d.drones.every((v,i)=>exact(v,['id','task','phase','target','room','progress','health','cargo'])&&v.id===i&&['idle','repair','salvage','intercept','build'].includes(v.task)&&['outbound','working','returning'].includes(v.phase)&&int(v.target,1000000)&&rooms.includes(v.room)&&num(v.progress,1)&&num(v.health,100)&&cargo(v.cargo)))return false;
 if(!Array.isArray(d.projectiles)||d.projectiles.length>8||new Set(d.projectiles.map(p=>p?.id)).size!==d.projectiles.length||!d.projectiles.every(p=>exact(p,['id','kind','remaining','total','amount','room','faction'])&&int(p.id,1000000,1)&&['missile','pod','beam'].includes(p.kind)&&num(p.total,8,1)&&num(p.remaining,p.total)&&num(p.amount,1000)&&rooms.includes(p.room)&&enemies.includes(p.faction)))return false;
 if(!Array.isArray(d.salvaged)||d.salvaged.length!==s.nodes.length||!d.salvaged.every(m=>int(m,7)))return false;
 const site=d.site;
 if(site!==null&&(!exact(site,['node','heat','alerted','objects'])||site.node!==s.location||s.travel||!num(site.heat,100)||typeof site.alerted!=='boolean'||!Array.isArray(site.objects)||site.objects.length!==3||!site.objects.every((o,i)=>exact(o,['id','kind','state','progress'])&&o.id===i&&['core','supplies','relic'].includes(o.kind)&&['available','working','returning','recovered','lost'].includes(o.state)&&num(o.progress,1))))return false;
 if(!list(d.blueprints,techIds)||d.blueprints.some(id=>s.tech.includes(id)||s.research?.id===id))return false;
 if(d.build!==null&&(!exact(d.build,['id','room','progress'])||!d.blueprints.includes(d.build.id)||!rooms.includes(d.build.room)||!num(d.build.progress,1)))return false;
 if(!Array.isArray(d.installed)||d.installed.length>53||new Set(d.installed.map(m=>m?.id)).size!==d.installed.length||!d.installed.every(m=>exact(m,['id','room'])&&s.tech.includes(m.id)&&rooms.includes(m.room)))return false;
 return true;
}
