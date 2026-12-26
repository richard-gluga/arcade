import {mapFor,inside,key,distance,industryDeposits,fixedPropertyCount} from './data.js';
import {BUILDINGS,CRYSTAL_FIELDS,STARTING_REFINERIES,CARGO_CAP,HARVEST_RATE,STRUCTURE_LIMIT,buildTerrain} from './progress.js';
export {BUILDINGS,CARGO_CAP,HARVEST_RATE,STRUCTURE_LIMIT};
const at=(s,x,y)=>s.units.find(u=>u.embarked===null&&u.x===x&&u.y===y);
const propertyAt=(s,x,y)=>s.properties.find(p=>p.x===x&&p.y===y);
const worker=(s,id)=>s.units.find(u=>u.id===id);
const active=(s,u)=>!!s.industry&&s.winner===null&&u?.type==='supply'&&(!u.kind||u.kind==='regular')&&u.team===s.turn&&!u.acted&&u.embarked===null;
export const cargoAmount=(s,u)=>s.industry?.loads.find(l=>l.unit===(typeof u==='number'?u:u?.id))?.amount||0;
export const depositAt=(s,x,y)=>s.industry?.deposits.find(n=>n.x===x&&n.y===y);
export const siteAt=(s,x,y)=>s.industry?.sites.find(n=>n.x===x&&n.y===y);
export const terrainAt=(s,x,y)=>propertyAt(s,x,y)?.type||s.ops?.edits.find(p=>p.x===x&&p.y===y)?.type||mapFor(s).tiles[y]?.[x];
export const ownedConstruction=(s,team)=>s.industry?s.properties.slice(fixedPropertyCount(s)).filter(p=>p.owner===team).length+s.industry.sites.filter(p=>p.owner===team).length:0;
export function startIndustry(s){
 s.industry={deposits:(industryDeposits(s)||CRYSTAL_FIELDS).map(([x,y,remaining])=>({x,y,remaining})),loads:[],sites:[]};
 if(s.map==='frontier')s.properties.push(...STARTING_REFINERIES.map(([x,y,type,owner])=>({x,y,type,owner,capture:20,capturer:null})));
}
export const dropoffs=(s,team)=>s.properties.filter(p=>p.owner===team&&['hq','refinery'].includes(p.type)&&(!at(s,p.x,p.y)||at(s,p.x,p.y).team===team));
export const canDeliver=(s,u)=>active(s,u)&&cargoAmount(s,u)>0&&s.credits[u.team]<999999&&dropoffs(s,u.team).some(p=>distance(u,p)<=1);
export const harvestAmount=(s,u)=>active(s,u)?Math.min(depositAt(s,u.x,u.y)?.remaining||0,CARGO_CAP-cargoAmount(s,u),Math.ceil(u.hp/10)*HARVEST_RATE/10):0;
export function harvest(s,id){
 const u=worker(s,id),amount=harvestAmount(s,u);if(!amount)return {ok:false};
 depositAt(s,u.x,u.y).remaining-=amount;let load=s.industry.loads.find(l=>l.unit===id);
 if(!load){load={unit:id,amount:0};s.industry.loads.push(load);}load.amount+=amount;u.acted=true;
 return {ok:true,type:'harvest',unit:id,x:u.x,y:u.y,amount,cargo:load.amount};
}
export function deliver(s,id){
 const u=worker(s,id);if(!canDeliver(s,u))return {ok:false};
 const load=s.industry.loads.find(l=>l.unit===id),amount=Math.min(load.amount,999999-s.credits[u.team]);
 s.credits[u.team]+=amount;load.amount-=amount;if(!load.amount)s.industry.loads=s.industry.loads.filter(l=>l!==load);u.acted=true;
 return {ok:true,type:'deliver',unit:id,x:u.x,y:u.y,amount};
}
export function buildTargets(s,u,type){
 if(!active(s,u)||!Object.hasOwn(BUILDINGS,type)||ownedConstruction(s,u.team)>=STRUCTURE_LIMIT||s.industry.sites.length+s.properties.length-fixedPropertyCount(s)>=STRUCTURE_LIMIT*2)return [];
 return [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:u.x+dx,y:u.y+dy})).filter(p=>inside(p.x,p.y,s)&&buildTerrain(type,p.x,p.y,s.map,s.ops?.seed)&&!at(s,p.x,p.y)&&!propertyAt(s,p.x,p.y)&&!depositAt(s,p.x,p.y)&&!siteAt(s,p.x,p.y)&&!s.ops?.edits.some(e=>e.x===p.x&&e.y===p.y));
}
export function construct(s,id,type,x,y){
 const u=worker(s,id),plan=Object.hasOwn(BUILDINGS,type)&&BUILDINGS[type];
 if(!plan||s.credits[s.turn]<plan.price||!buildTargets(s,u,type).some(p=>p.x===x&&p.y===y))return {ok:false};
 s.credits[u.team]-=plan.price;if(s.ops&&u.team===s.player)s.ops.spent=Math.min(999999,s.ops.spent+plan.price);u.acted=true;s.industry.sites.push({x,y,type,owner:u.team,remaining:plan.turns});
 return {ok:true,type:'construct',building:type,x,y,turns:plan.turns};
}
export function overrunSite(s,u){
 if(!s.industry||u.embarked!==null)return;
 s.industry.sites=s.industry.sites.filter(p=>p.owner===u.team||p.x!==u.x||p.y!==u.y);
}
export function advanceConstruction(s){
 const completed=[];if(!s.industry)return completed;
 s.industry.sites=s.industry.sites.filter(p=>{
  const occupant=at(s,p.x,p.y);if(occupant&&occupant.team!==p.owner)return false;
  if(p.owner!==s.turn||--p.remaining>0)return true;
  s.properties.push({x:p.x,y:p.y,type:p.type,owner:p.owner,capture:20,capturer:null});completed.push({...p});return false;
 });return completed;
}
export function loseCargo(s,ids){if(s.industry)s.industry.loads=s.industry.loads.filter(l=>!ids.includes(l.unit));}

// The commander issues the same mining, delivery and construction orders available to players.
// Movement selection is supplied by the tactical engine, keeping every move on its normal path rules.
export function industryOrder(s,u,reachable,move,visibleTiles,visible){
 if(!active(s,u))return null;
 const load=cargoAmount(s,u),node=depositAt(s,u.x,u.y),sight=visibleTiles(s,u.team);
 const nodes=s.industry.deposits.filter(n=>!sight.has(key(n.x,n.y))||n.remaining>0);
 const returning=load>=CARGO_CAP||load>0&&(!node?.remaining||!nodes.length);
 if(returning&&canDeliver(s,u))return deliver(s,u.id);
 if(!returning&&harvestAmount(s,u))return harvest(s,u.id);
 // One forward foundry per side leaves the rest of the treasury for combat units.
 if(!load&&s.day>=2&&s.credits[u.team]>=BUILDINGS.factory.price+3000&&ownedConstruction(s,u.team)<1){
  const candidates=buildTargets(s,u,'factory').sort((a,b)=>Math.abs(a.x-14.5)-Math.abs(b.x-14.5));
  if(candidates[0])return construct(s,u.id,'factory',candidates[0].x,candidates[0].y);
 }
 const goals=returning?dropoffs(s,u.team).flatMap(p=>[[0,0],[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:p.x+dx,y:p.y+dy}))):nodes;
 if(!goals.length)return null;
 const choices=[...reachable(s,u).values()].filter(p=>{const other=at(s,p.x,p.y);return !other||other.id===u.id||!visible(s,other,u.team,sight);});
 const rank=p=>Math.min(...goals.map(g=>distance(p,g)))+p.cost*.02;
 choices.sort((a,b)=>rank(a)-rank(b));const best=choices[0];
 return best?.cost>0?move(s,u.id,best.x,best.y):null;
}
