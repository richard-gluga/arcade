import * as E from './engine.js';
import {UNITS,mapFor,distance} from './data.js';
import {MISSIONS,SPECIALTIES,emptyWarfront,seeded,warfrontKey} from './progress.js';
export {MISSIONS,SPECIALTIES};
export const ensureExpansion=p=>{if(p.version<4){p.version=4;p.campaign=null;p.warfront=emptyWarfront();}return p;};
export const dailySeed=(date=new Date())=>Number(date.toISOString().slice(0,10).replaceAll('-',''));
export const unlocked=(c,id)=>!!c&&Object.hasOwn(MISSIONS,id)&&(!MISSIONS[id].after.length||MISSIONS[id].after.some(parent=>c.cleared.includes(parent)));
export const hireCost=type=>Math.ceil(UNITS[type].price*.6);
export const repairCost=u=>Math.ceil((100-u.hp)/100*UNITS[u.type].price*.35);
export function repairArmy(c){
 if(!c||c.active)return {ok:false};const cost=c.roster.reduce((sum,u)=>sum+repairCost(u),0);
 if(!cost||cost>c.reserve)return {ok:false};c.reserve-=cost;for(const u of c.roster)u.hp=100;return {ok:true,cost};
}
export function createCampaign(progress,team=0){
 ensureExpansion(progress);const c={team,cleared:[],medals:[],roster:[],reserve:12000,nextId:1,active:null};
 for(const type of ['adept','adept','mage','scout','guardian','supply','sentinel','gunship']){const id=c.nextId++;c.roster.push({id,type,hp:100,xp:0,specialty:'none',tag:id,deployed:true});}
 progress.campaign=c;return c;
}
export function manageVeteran(c,action,id){
 if(!c||c.active)return {ok:false};const u=c.roster.find(v=>v.id===id);
 if(action==='hire'){
  const type=id;if(!Object.hasOwn(UNITS,type)||c.roster.length>=16||c.nextId>=99999||c.reserve<hireCost(type))return {ok:false};
  c.reserve-=hireCost(type);const n=c.nextId++;c.roster.push({id:n,type,hp:100,xp:0,specialty:'none',tag:n,deployed:c.roster.filter(v=>v.deployed).length<8});return {ok:true};
 }
 if(!u)return {ok:false};
 if(action==='repair'){const cost=repairCost(u);if(!cost||c.reserve<cost)return {ok:false};c.reserve-=cost;u.hp=100;return {ok:true};}
 if(action==='deploy'){if(!u.deployed&&(u.hp===0||c.roster.filter(v=>v.deployed).length>=8))return {ok:false};u.deployed=!u.deployed;return {ok:true};}
 if(Object.hasOwn(SPECIALTIES,action)&&action!=='none'&&u.xp>=30&&u.specialty!==action){const cost=u.specialty==='none'?0:1500;if(c.reserve<cost)return {ok:false};c.reserve-=cost;u.specialty=action;return {ok:true};}
 return {ok:false};
}
function place(s,type,team,preferred){
 const field=mapFor(s),positions=[];
 for(let y=0;y<field.height;y++)for(let x=0;x<field.width;x++)if(!E.at(s,x,y)&&Number.isFinite(E.moveCost(type,x,y,s)))positions.push({x,y});
 positions.sort((a,b)=>distance(a,preferred)-distance(b,preferred)||a.y-b.y||a.x-b.x);
 const p=positions[0];return p?E.spawn(s,type,team,p.x,p.y):null;
}
export function newOperation({mode='warfront',seed=1,modifier='clear',commander='hunter',player=0,fog=true,difficulty='standard',mission='frontline',campaign=null}={}){
 if(typeof fog!=='boolean'||!['standard','relaxed'].includes(difficulty)||!['campaign','warfront','daily'].includes(mode)||!Number.isSafeInteger(seed)||seed<1||seed>4294967295||!['clear','storm','scarcity','veterans'].includes(modifier)||!['hunter','warden','artificer'].includes(commander)||![0,1].includes(player))return null;
 if(mode==='campaign'){
  if(!campaign||campaign.active||!unlocked(campaign,mission)||!campaign.roster.some(u=>u.deployed&&u.hp>0))return null;
  player=campaign.team;seed=MISSIONS[mission].seed;modifier=mission==='citadel'?'veterans':'clear';commander=mission==='hold'?'hunter':mission==='citadel'?'artificer':'warden';
 }
 if(mode==='daily'){player=0;fog=true;difficulty='standard';modifier=['clear','storm','scarcity','veterans'][seed%4];commander=['hunter','warden','artificer'][seed%3];}
 const s=E.newBattle({player,fog,difficulty,map:'expedition',ops:E.operationState({mode,mission,seed,modifier,commander})});
 if(mode!=='campaign'){
  const rand=seeded(seed+819),choices=['scout','guardian','mage','mortar','sentinel'];
  for(const u of s.units.filter(u=>u.team!==player&&['scout','guardian','mortar','sentinel'].includes(u.type))){u.type=choices[Math.floor(rand()*choices.length)];u.ammo=UNITS[u.type].ammo;u.fuel=UNITS[u.type].fuel;const x=u.x+(rand()>.5?1:-1),y=u.y;if(!E.at(s,x,y)&&Number.isFinite(E.moveCost(u.type,x,y,s))){u.x=x;u.y=y;}}
 }
 if(modifier==='scarcity'){s.credits=[9000,9000];for(const n of s.industry.deposits)n.remaining=Math.floor(n.remaining/2);}
 if(modifier==='veterans')for(const u of s.units.filter(u=>u.team!==player)){u.xp=60;u.specialty=u.id%2?'bulwark':'breaker';}
 if(mode==='campaign'){
  s.units=s.units.filter(u=>u.team!==player);s.ops.deployed=campaign.roster.filter(u=>u.deployed&&u.hp>0).map(u=>u.id);
  const slots=mapFor(s).spawns;
  for(const [i,v]of campaign.roster.filter(u=>s.ops.deployed.includes(u.id)).entries()){
   const p=slots[i%slots.length],sea=['sea','landing'].includes(UNITS[v.type].mobility),u=place(s,v.type,player,{x:player?23-(sea?5:p[1]):sea?5:p[1],y:sea?15:p[2]});
   Object.assign(u,{hp:v.hp,xp:v.xp,specialty:v.specialty,tag:v.tag,roster:v.id});
  }
  campaign.active=mission;
  if(mission==='convoy'){const u=place(s,'supply',player,{x:player?21:2,y:7});u.kind='civilian';u.hp=80;}
  if(mission==='rescue')for(const y of [4,10]){const u=place(s,'supply',player,{x:player?7:16,y});u.kind='prisoner';u.hp=70;}
  if(mission==='citadel'){
   const team=1-player;
   for(const [kind,type,x,y]of [['boss-core',team?'titan':'bomber',20,7],['boss-gun',team?'siege':'gunship',19,6],['boss-shield',team?'aegis':'sentinel',19,8]]){
    const pos={x:player?23-x:x,y};s.units=s.units.filter(u=>u.x!==pos.x||u.y!==pos.y);const u=E.spawn(s,type,team,pos.x,pos.y);u.kind=kind;u.xp=100;
   }
   s.credits[player]=20000;
  }
 }
 return s;
}
function saveVeterans(progress,s){
 const c=progress.campaign;if(!c)return;
 for(const id of s.ops.deployed){const v=c.roster.find(v=>v.id===id),u=s.units.find(u=>u.roster===id&&u.team===c.team);if(v){v.hp=u?.hp||0;if(u){v.xp=u.xp;v.specialty=u.specialty;}if(!v.hp)v.deployed=false;}}
 for(const u of s.units.filter(u=>u.team===c.team&&u.kind==='regular'&&!u.roster))if(c.roster.length<16&&c.nextId<99999){const id=c.nextId++;c.roster.push({id,type:u.type,hp:u.hp,xp:u.xp,specialty:u.specialty,tag:id,deployed:false});u.roster=id;}
 c.active=null;
}
export function abandonOperation(progress,s){if(s?.ops?.mode==='campaign'&&progress.campaign?.active===s.ops.mission)saveVeterans(progress,s);}
export function medalLabels(s){return ['Swift victory','No units lost',['convoy','rescue'].includes(s.ops?.mission)?'Crews protected':'Spent ≤ 12,000 aether'];}
export function settleOperation(progress,s){
 if(!s?.ops||s.winner===null||s.ops.rewarded)return null;ensureExpansion(progress);s.ops.rewarded=true;
 const won=s.winner===s.player,par=MISSIONS[s.ops.mission]?.par||14;
 const protectedCrew=['convoy','rescue'].includes(s.ops.mission),third=protectedCrew?s.units.filter(u=>u.team===s.player&&u.kind==='civilian').every(u=>u.hp>=50):s.ops.spent<=12000;
 s.ops.medals=won?Number(s.day<=par)|Number(s.losses[s.player]===0)*2|Number(third)*4:0;
 if(s.ops.mode==='campaign'){
  const c=progress.campaign;if(!c)return null;saveVeterans(progress,s);const first=!c.cleared.includes(s.ops.mission);
  if(won){if(first)c.cleared.push(s.ops.mission);let medal=c.medals.find(m=>m.mission===s.ops.mission);if(!medal){medal={mission:s.ops.mission,mask:0};c.medals.push(medal);}medal.mask|=s.ops.medals;}
  const reward=won?(first?6000:2000)+[1,2,4].filter(bit=>s.ops.medals&bit).length*500:6000;c.reserve=Math.min(999999,c.reserve+reward);
  return {reward,won,medals:s.ops.medals};
 }
 if(['warfront','daily'].includes(s.ops.mode)){
  const w=progress.warfront,score=s.merit[s.player],daily=s.ops.mode==='daily';w.best=Math.max(w.best,score);if(won)w.wins=Math.min(99999,w.wins+1);
  const settings={seed:s.ops.seed,daily,player:s.player,fog:s.fog,difficulty:s.difficulty,modifier:s.ops.modifier,commander:s.ops.commander};
  const old=w.history.find(r=>warfrontKey(r)===warfrontKey(settings)),record={...settings,medals:(old?.medals||0)|s.ops.medals,score:Math.max(old?.score||0,score),day:old&&old.score>score?old.day:s.day,daily};
  w.history=[record,...w.history.filter(r=>r!==old)].slice(0,14);
 }
 return {won,medals:s.ops.medals};
}
