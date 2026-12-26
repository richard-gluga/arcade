const exact=(v,keys)=>!!v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k));
const int=(v,max,min=0)=>Number.isSafeInteger(v)&&v>=min&&v<=max;
const pair=(v,max)=>Array.isArray(v)&&v.length===2&&v.every(n=>int(n,max));
const types=['adept','mage','scout','guardian','titan','mortar','siege','sentinel','aegis','supply','gunship','lifter','fighter','bomber','frigate','dreadnought','submarine','barge'];
const ammo=[99,3,99,9,8,6,5,9,6,0,6,0,9,9,9,9,6,0];
const fuel=[99,70,80,70,50,70,60,70,70,70,90,90,99,99,99,99,70,99];
const props=[[1,4,'hq'],[3,4,'factory'],[2,2,'city'],[3,7,'airport'],[5,10,'port'],[6,4,'city'],[5,8,'factory'],[6,7,'city'],[16,4,'hq'],[14,4,'factory'],[15,2,'city'],[14,7,'airport'],[12,10,'port'],[11,4,'city'],[12,8,'factory'],[11,7,'city'],[8,2,'city'],[9,2,'city']];
const frontierProps=[[2,6,"hq"],[4,6,"factory"],[3,3,"city"],[4,12,"airport"],[6,18,"port"],[8,6,"city"],[8,12,"city"],[7,13,"factory"],[11,4,"city"],[11,14,"factory"],[12,9,"city"],[10,17,"port"],[27,6,"hq"],[25,6,"factory"],[26,3,"city"],[25,12,"airport"],[23,18,"port"],[21,6,"city"],[21,12,"city"],[22,13,"factory"],[18,4,"city"],[18,14,"factory"],[17,9,"city"],[19,17,"port"],[13,2,"city"],[16,2,"city"]];
const maps={rift:{width:18,height:12,props},frontier:{width:30,height:20,props:frontierProps}};
export const RIFT_ROWS=['ff..m...ww...m..ff','f...m...ww...m..f.','..rrr...ww...rrr..','..r.fr..ww..rf.r..','rrrrrrrrbbrrrrrrrr','.f..f...ww...f..f.','..m..f..ww..f..m..','..rrr...ww...rrr..','rrrrrrrrbbrrrrrrrr','.f..ss..ww..ss..f.','sssssssswwssssssss','wwwwwwwwwwwwwwwwww'];
export const FRONTIER_ROWS=[
 '.....m...m....ww....m...m.....',
 '.ff..m...m.ff.ww.ff.m...m..ff.',
 '....ff..f.m...ww...m.f..ff....',
 '...r.m.r.fm.r.ww.r.mf.r.m.r...',
 '...r..frf.m.r.ww.r.m.frf..r...',
 '...r...r....r.ww.r....r...r...',
 '.rrrrrrrrrrrrrbbrrrrrrrrrrrrr.',
 '...r...r....r.ww.r....r...r...',
 '..fr...r.ff.r.ww.r.ff.r...rf..',
 '...f..fr....r.ww.r....rf..f...',
 '.rrrrrrrrrrrrrbbrrrrrrrrrrrrr.',
 '..mr.m.r..f.r.ww.r.f..r.m.rm..',
 '...r...r...fr.ww.rf...r...r...',
 '...r...r....r.ww.r....r...r...',
 '.rrrrrrrrrrrrrbbrrrrrrrrrrrrr.',
 '..frf..r.fm.r.ww.r.mf.r..frf..',
 '..........m...ww...m..........',
 'sssssssssswwwwwwwwwwssssssssss',
 'sssssssssswwwwwwwwwwssssssssss',
 'wwwwwwwwwwwwwwwwwwwwwwwwwwwwww',
];
export const BUILDINGS={
 refinery:{name:'Crystal refinery',price:4000,turns:1,description:'Unload crystals here or on an adjacent tile. Repairs and resupplies ground units. No passive income.',terrain:'Meadow or causeway'},
 factory:{name:'Foundry',price:8000,turns:2,description:'Build ground units and harvesters at the front. Earns 1,000 aether per turn.',terrain:'Meadow or causeway'},
 airport:{name:'Sky gate',price:10000,turns:2,description:'Build and repair aircraft. Earns 1,000 aether per turn.',terrain:'Meadow or causeway'},
 port:{name:'Harbor',price:8000,turns:2,description:'Build and repair naval units. Earns 1,000 aether per turn.',terrain:'Shallows beside deep water'},
};
export const CRYSTAL_FIELDS=[[4,10,18000],[9,9,24000],[5,15,18000],[12,5,24000],[13,13,30000],[25,10,18000],[20,9,24000],[24,15,18000],[17,5,24000],[16,13,30000]];
export const STARTING_REFINERIES=[[3,11,'refinery',0],[26,11,'refinery',1]];
export const CARGO_CAP=6000,HARVEST_RATE=3000,STRUCTURE_LIMIT=8;
export function buildTerrain(type,x,y,map='frontier',seed=1){
 const rows=map==='expedition'?operationRows(seed):FRONTIER_ROWS;
 if(!Object.hasOwn(BUILDINGS,type)||!int(x,rows[0].length-1)||!int(y,rows.length-1))return false;
 const t=rows[y][x];
 return type==='port'?t==='s'&&[[1,0],[-1,0],[0,1],[0,-1]].some(([dx,dy])=>rows[y+dy]?.[x+dx]==='w'):['.','r'].includes(t);
}
// Version 4 operations use reproducible terrain; only bounded edits are stored.
export const MISSIONS={
 breach:{name:'Ember Crossing',seed:4101,objective:'conquest',after:[],par:12,brief:'Break the border garrison. Capture its command spire or eliminate its army.'},
 convoy:{name:'The Glass Road',seed:4202,objective:'escort',after:['breach'],par:16,brief:'Escort the crystal caravan to the far-side extraction beacon. Its destruction or day 17 ends the operation.'},
 rescue:{name:'Lanterns in the Mist',seed:4303,objective:'rescue',after:['breach'],par:16,brief:'Free both imprisoned crews with an adjacent combat unit, then bring both crews beside your HQ. Lose either crew and the rescue fails.'},
 hold:{name:'Last Light Bastion',seed:4404,objective:'defense',after:['convoy','rescue'],par:8,brief:'Hold your command spire through seven enemy turns. Reinforcements arrive on days 2, 4 and 6. Survive until day 8.'},
 citadel:{name:'Heart of the Tempest',seed:4505,objective:'boss',after:['hold'],par:20,brief:'Destroy the enemy titan’s reactor or storm heart. Its ward generator reduces damage to the core; dismantle the supporting parts first.'},
};
export const SPECIALTIES={none:{name:'Untrained',description:'Earn 30 XP to choose a specialization.'},bulwark:{name:'Bulwark',description:'Take 15% less damage.'},breaker:{name:'Siege breaker',description:'Deal 15% more damage.'},pathfinder:{name:'Pathfinder',description:'+1 movement and +1 vision.'}};
export const OP_PROPERTIES=[[2,7,'hq',0],[4,7,'factory',0],[3,3,'city',0],[3,11,'airport',0],[5,14,'port',0],[3,10,'refinery',0],[8,7,'city',-1],[8,11,'factory',-1],[21,7,'hq',1],[19,7,'factory',1],[20,3,'city',1],[20,11,'airport',1],[18,14,'port',1],[20,10,'refinery',1],[15,7,'city',-1],[15,11,'factory',-1]];
export function seeded(seed){let n=seed>>>0;return()=>{n+=0x6D2B79F5;let t=n;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
export function operationRows(seed){
 const rand=seeded(seed),rows=Array.from({length:16},()=>Array(24).fill('.'));
 for(let y=0;y<14;y++)for(let x=0;x<11;x++){const r=rand();rows[y][x]=rows[y][23-x]=r<.2?'f':r<.27?'m':'.';}
 for(let y=0;y<16;y++)rows[y][11]=rows[y][12]='w';
 for(let x=0;x<24;x++){rows[14][x]='s';rows[15][x]='w';}
 for(const y of [3,7,11])for(let x=1;x<23;x++)rows[y][x]=x===11||x===12?'b':'r';
 // Every seed retains connected deployments, objective sites and useful construction room.
 for(const [x,y]of [[5,7],[6,7],[4,8],[6,6],[5,9],[4,10],[6,10],[6,12],[16,4],[16,10],[18,6],[19,6],[20,6],[18,8],[19,8],[20,8]])for(const xx of [x,23-x])if(xx!==11&&xx!==12)rows[y][xx]='.';
 for(const [x,y,type]of OP_PROPERTIES)rows[y][x]=type==='port'?'s':'.';
 return rows.map(r=>r.join(''));
}
export function operationDeposits(seed){
 const rows=operationRows(seed),rand=seeded(seed+71),choices=[];
 for(let y=4;y<14;y++)for(let x=5;x<=10;x++)if(rows[y][x]==='.'&&!OP_PROPERTIES.some(p=>p[0]===x&&p[1]===y))choices.push([x,y,12000+Math.floor(rand()*4)*6000]);
 const picked=[];for(let i=0;i<4;i++)picked.push(choices.splice(Math.floor(rand()*choices.length),1)[0]);
 return [...picked,...picked.map(([x,y,n])=>[23-x,y,n])];
}
export const expansionReasons=['Operation completed','Caravan lost','Extraction missed','Rescue failed','Bastion held','Titan defeated'];
const opKinds=['regular','turret','shield','civilian','prisoner','boss-core','boss-gun','boss-shield'];
const unitExtras=['xp','specialty','tag','roster','heat','cooldown','kind'];
const validTraits=u=>int(u.xp,999)&&Object.hasOwn(SPECIALTIES,u.specialty)&&int(u.tag,99999,1)&&int(u.roster,99999)&&int(u.heat,3)&&int(u.cooldown,3)&&opKinds.includes(u.kind)&&(!['civilian','prisoner','shield'].includes(u.kind)||u.type==='supply')&&(u.kind!=='turret'||u.type==='sentinel');
const opTerrain=(b,x,y)=>b.map==='expedition'?operationRows(b.ops.seed)[y]?.[x]:b.map==='frontier'?FRONTIER_ROWS[y]?.[x]:RIFT_ROWS[y]?.[x];
function validOps(b){
 const a=b.ops;if(!Array.isArray(b.properties)||!exact(a,['mode','mission','seed','modifier','commander','tick','edits','wrecks','rescued','deployed','spent','rewarded','medals'])||!['skirmish','campaign','warfront','daily'].includes(a.mode)||!int(a.seed,4294967295,1)||!['clear','storm','scarcity','veterans'].includes(a.modifier)||!['hunter','warden','artificer'].includes(a.commander)||!int(a.tick,99999)||!int(a.spent,999999)||typeof a.rewarded!=='boolean'||!int(a.medals,7)||a.rewarded&&b.winner===null||b.winner===null&&a.medals!==0)return false;
 if(a.mode==='campaign'?(!Object.hasOwn(MISSIONS,a.mission)||a.seed!==MISSIONS[a.mission].seed||b.map!=='expedition'):(a.mission!=='frontline'||a.mode!=='skirmish'&&b.map!=='expedition'))return false;
 const coords=p=>int(p.x,(b.map==='frontier'?30:b.map==='rift'?18:24)-1)&&int(p.y,(b.map==='frontier'?20:b.map==='rift'?12:16)-1);
 if(!Array.isArray(a.edits)||a.edits.length>128||!a.edits.every(p=>exact(p,['x','y','type','ttl'])&&coords(p)&&['ice','water','bridge','fire','rubble','forest','barricade'].includes(p.type)&&int(p.ttl,8)&&(!['ice','fire'].includes(p.type)||p.ttl>0)&&!b.properties.some(q=>q.x===p.x&&q.y===p.y)&&(p.type!=='water'||opTerrain(b,p.x,p.y)==='b')&&(p.type!=='ice'||['w','b'].includes(opTerrain(b,p.x,p.y)))&&(p.type!=='bridge'||['w','b'].includes(opTerrain(b,p.x,p.y))))||new Set(a.edits.map(p=>`${p.x},${p.y}`)).size!==a.edits.length)return false;
 if(!Array.isArray(a.wrecks)||a.wrecks.length>100||!a.wrecks.every(p=>exact(p,['x','y','amount'])&&coords(p)&&int(p.amount,5000,1))||new Set(a.wrecks.map(p=>`${p.x},${p.y}`)).size!==a.wrecks.length)return false;
 return Array.isArray(a.rescued)&&a.rescued.length<=2&&a.rescued.every(id=>int(id,b.nextId-1,1))&&new Set(a.rescued).size===a.rescued.length&&Array.isArray(a.deployed)&&a.deployed.length<=16&&a.deployed.every(id=>int(id,99999,1))&&new Set(a.deployed).size===a.deployed.length;
}
export const emptyWarfront=()=>({history:[],best:0,wins:0});
export function validCampaign(c){
 if(c===null)return true;
 return exact(c,['team','cleared','medals','roster','reserve','nextId','active'])&&int(c.team,1)&&int(c.reserve,999999)&&int(c.nextId,99999,1)&&(c.active===null||Object.hasOwn(MISSIONS,c.active))&&Array.isArray(c.cleared)&&c.cleared.length<=5&&c.cleared.every(id=>Object.hasOwn(MISSIONS,id))&&new Set(c.cleared).size===c.cleared.length&&Array.isArray(c.medals)&&c.medals.length<=5&&c.medals.every(m=>exact(m,['mission','mask'])&&c.cleared.includes(m.mission)&&int(m.mask,7))&&new Set(c.medals.map(m=>m.mission)).size===c.medals.length&&Array.isArray(c.roster)&&c.roster.length<=16&&c.roster.length>0&&c.roster.every(u=>exact(u,['id','type','hp','xp','specialty','tag','deployed'])&&int(u.id,c.nextId-1,1)&&types.includes(u.type)&&int(u.hp,100)&&int(u.xp,999)&&Object.hasOwn(SPECIALTIES,u.specialty)&&int(u.tag,99999,1)&&typeof u.deployed==='boolean')&&new Set(c.roster.map(u=>u.id)).size===c.roster.length&&c.roster.filter(u=>u.deployed).length<=8;
}
export const warfrontKey=r=>[r.seed,r.daily,r.player,r.fog,r.difficulty,r.modifier,r.commander].join(':');
function validWarfront(w){return exact(w,['history','best','wins'])&&int(w.best,999999)&&int(w.wins,99999)&&Array.isArray(w.history)&&w.history.length<=14&&w.history.every(r=>exact(r,['seed','medals','score','day','daily','player','fog','difficulty','modifier','commander'])&&int(r.seed,4294967295,1)&&int(r.medals,7)&&int(r.score,999999)&&int(r.day,999,1)&&typeof r.daily==='boolean'&&int(r.player,1)&&typeof r.fog==='boolean'&&['standard','relaxed'].includes(r.difficulty)&&['clear','storm','scarcity','veterans'].includes(r.modifier)&&['hunter','warden','artificer'].includes(r.commander))&&new Set(w.history.map(warfrontKey)).size===w.history.length;}

const armor=t=>['adept','mage'].includes(t)?'soft':['guardian','titan','sentinel'].includes(t)?'heavy':['gunship','lifter'].includes(t)?'rotor':['fighter','bomber'].includes(t)?'air':['frigate','dreadnought','barge'].includes(t)?'ship':t==='submarine'?'sub':'light';
export const emptyState=()=>({version:3,records:{merit:0,victories:0},battle:null});
export const validRecords=r=>exact(r,['merit','victories'])&&int(r.merit,999999)&&int(r.victories,99999);
export function validBattle(b){
 const expanded=!!b&&Object.hasOwn(b,'ops');
 const map=b?.map==='expedition'&&expanded?{width:24,height:16,props:OP_PROPERTIES}:b&&typeof b.map==='string'&&Object.hasOwn(maps,b.map)?maps[b.map]:null;if(!map)return false;
 const industrial=Object.hasOwn(b,'industry'),fixed=industrial&&b.map==='frontier'?[...map.props,...STARTING_REFINERIES]:map.props, deposits=b.map==='expedition'?operationDeposits(b.ops?.seed):CRYSTAL_FIELDS;
 const canBuild=(type,x,y)=>buildTerrain(type,x,y,b.map,b.ops?.seed);
 if(industrial&&!['frontier','expedition'].includes(b.map))return false;
 if(!exact(b,['map','day','turn','player','fog','difficulty','credits','charge','power','units','properties','nextId','winner','reason','kills','losses','captures','merit',...(industrial?['industry']:[]),...(expanded?['ops']:[])])||!int(b.day,999,1)||!int(b.turn,1)||!int(b.player,1)||typeof b.fog!=='boolean'||!['standard','relaxed'].includes(b.difficulty)||!pair(b.credits,999999)||!pair(b.charge,100)||!pair(b.kills,99999)||!pair(b.losses,99999)||!pair(b.captures,99999)||!pair(b.merit,999999)||!Array.isArray(b.power)||b.power.length!==2||!b.power.every(v=>typeof v==='boolean')||!int(b.nextId,999999,1)||![null,0,1].includes(b.winner)||!['','Army eliminated','Command spire captured',...(expanded?expansionReasons:[])].includes(b.reason)||(b.winner===null)!==(b.reason===''))return false;
 if(!Array.isArray(b.units)||b.units.length>100||!b.units.every(u=>exact(u,['id','type','team','x','y','hp','ammo','fuel','moved','acted','embarked','submerged',...(expanded?unitExtras:[])])&&(!expanded||validTraits(u))&&int(u.id,b.nextId-1,1)&&types.includes(u.type)&&int(u.team,1)&&int(u.x,map.width-1)&&int(u.y,map.height-1)&&int(u.hp,100,1)&&int(u.ammo,ammo[types.indexOf(u.type)])&&int(u.fuel,fuel[types.indexOf(u.type)])&&typeof u.moved==='boolean'&&typeof u.acted==='boolean'&&typeof u.submerged==='boolean'&&(!u.submerged||u.type==='submarine')&&(u.embarked===null||int(u.embarked,b.nextId-1,1))))return false;
 if(new Set(b.units.map(u=>u.id)).size!==b.units.length||new Set(b.units.filter(u=>u.embarked===null).map(u=>`${u.x},${u.y}`)).size!==b.units.filter(u=>u.embarked===null).length||[0,1].some(t=>b.units.filter(u=>u.team===t).length>50))return false;
 for(const u of b.units){const cargo=b.units.filter(c=>c.embarked===u.id);if(cargo.length){const allowed=u.type==='supply'||u.type==='lifter'?['soft']:u.type==='barge'?['soft','light','heavy']:u.type==='frigate'?['rotor']:[];if(u.embarked!==null||cargo.length>(['barge','frigate'].includes(u.type)?2:1)||!cargo.every(c=>c.team===u.team&&c.x===u.x&&c.y===u.y&&allowed.includes(armor(c.type))))return false;}if(u.embarked!==null&&!b.units.some(c=>c.id===u.embarked&&c.id!==u.id))return false;}
 if(!Array.isArray(b.properties)||b.properties.length<fixed.length||b.properties.length>fixed.length+(industrial?STRUCTURE_LIMIT*2:0))return false;
 if(!b.properties.every((p,i)=>exact(p,['x','y','type','owner','capture','capturer'])&&int(p.x,map.width-1)&&int(p.y,map.height-1)&&(i<fixed.length?p.x===fixed[i][0]&&p.y===fixed[i][1]&&p.type===fixed[i][2]:canBuild(p.type,p.x,p.y)&&!deposits.some(n=>n[0]===p.x&&n[1]===p.y))&&int(p.owner,1,-1)&&int(p.capture,20,1)&&(p.capturer===null?p.capture===20:b.units.some(u=>u.id===p.capturer&&['adept','mage'].includes(u.type)&&u.team!==p.owner&&u.x===p.x&&u.y===p.y&&u.embarked===null))))return false;
 if(new Set(b.properties.map(p=>`${p.x},${p.y}`)).size!==b.properties.length||expanded&&!validOps(b))return false;
 if(!industrial)return true;
 const a=b.industry;
 if(!exact(a,['deposits','loads','sites'])||!Array.isArray(a.deposits)||a.deposits.length!==deposits.length||!a.deposits.every((n,i)=>exact(n,['x','y','remaining'])&&n.x===deposits[i][0]&&n.y===deposits[i][1]&&int(n.remaining,deposits[i][2])))return false;
 if(!Array.isArray(a.loads)||a.loads.length>100||!a.loads.every(l=>exact(l,['unit','amount'])&&int(l.amount,CARGO_CAP,1)&&b.units.some(u=>u.id===l.unit&&u.type==='supply'))||new Set(a.loads.map(l=>l.unit)).size!==a.loads.length)return false;
 return Array.isArray(a.sites)&&a.sites.length+b.properties.length-fixed.length<=STRUCTURE_LIMIT*2&&a.sites.every(p=>exact(p,['x','y','type','owner','remaining'])&&canBuild(p.type,p.x,p.y)&&int(p.owner,1)&&int(p.remaining,BUILDINGS[p.type].turns,1)&&!b.properties.some(q=>q.x===p.x&&q.y===p.y)&&!deposits.some(n=>n[0]===p.x&&n[1]===p.y))&&new Set(a.sites.map(p=>`${p.x},${p.y}`)).size===a.sites.length;

}
export function validState(s){
 if(!s||![1,2,3,4].includes(s.version)||!exact(s,['version','records','battle',...(s.version===4?['campaign','warfront']:[])])||!validRecords(s.records)||s.battle!==null&&!validBattle(s.battle))return false;
 if(s.version===1&&s.battle&&s.battle.map!=='rift'||s.version<3&&s.battle?.industry||s.version<4&&s.battle?.ops)return false;
 if(s.version===4){if(!validCampaign(s.campaign)||!validWarfront(s.warfront))return false;const b=s.battle;if(b?.ops?.mode==='campaign'&&!b.ops.rewarded&&(!s.campaign||s.campaign.active!==b.ops.mission||s.campaign.team!==b.player||!b.ops.deployed.every(id=>s.campaign.roster.some(u=>u.id===id))))return false;}
 return true;
}
export const canReplace=(previous,candidate)=>validState(candidate)&&(!previous||previous.version<=candidate.version);
export const recordsFromState=s=>s?{merit:Math.max(s.records.merit,s.battle?.merit[s.battle.player]||0),victories:s.records.victories}:{merit:0,victories:0};
export const mergeAllTime=(a={},b={})=>({merit:Math.max(a.merit||0,b.merit||0),victories:Math.max(a.victories||0,b.victories||0)});
export const mergeRecords=(a,b)=>({...a,records:mergeAllTime(recordsFromState(a),recordsFromState(b))});
