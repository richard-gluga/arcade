import {traits,movementBonus,anchored,attackRange,attackFactor,defenseFactor,earnXP,fired,wreck,tickOperations,specialOutcome,tacticalAI,hazardTiles} from './warfare.js';
export {ABILITIES,enableOperations,operationState,abilitiesFor,abilityStatus,abilityTargets,previewAbility,ability,objective,rank,hazardTiles} from './warfare.js';
import {UNITS,mapFor,inside,distance,key,production,TERRAIN,nameOf} from './data.js';
import {startIndustry,terrainAt,overrunSite,advanceConstruction,loseCargo,industryOrder,ownedConstruction,BUILDINGS} from './industry.js';
export {terrainAt,cargoAmount,depositAt,siteAt,harvestAmount,harvest,canDeliver,deliver,buildTargets,construct,ownedConstruction,BUILDINGS,CARGO_CAP,HARVEST_RATE,STRUCTURE_LIMIT} from './industry.js';
export const copy=s=>structuredClone(s);
export const at=(s,x,y)=>s.units.find(u=>u.embarked===null&&u.x===x&&u.y===y);
export const propertyAt=(s,x,y)=>s.properties.find(p=>p.x===x&&p.y===y);
export const army=(s,team=s.turn)=>s.units.filter(u=>u.team===team&&u.embarked===null);
export const income=(s,team)=>s.properties.filter(p=>p.owner===team&&p.type!=='refinery').length*(s.ops?.modifier==='scarcity'?500:1000);
export function spawn(s,type,team,x,y,acted=false){const d=UNITS[type];const u={id:s.nextId++,type,team,x,y,hp:100,ammo:d.ammo,fuel:d.fuel,moved:false,acted,embarked:null,submerged:false,...(s.ops?traits(s.nextId-1):{})};s.units.push(u);return u;}
export function newBattle({player=0,fog=true,difficulty='standard',map='frontier',ops=null,industry=['frontier','expedition'].includes(map)}={}){
 const field=mapFor({map,ops});if(!field)throw Error('Unknown battlefield.');
 const s={map,...(ops?{ops}:{}),day:1,turn:player,player,fog,difficulty,credits:[15000,15000],charge:[0,0],power:[false,false],units:[],properties:field.properties.map(([x,y,type,owner])=>({x,y,type,owner,capture:20,capturer:null})),nextId:1,winner:null,reason:'',kills:[0,0],losses:[0,0],captures:[0,0],merit:[0,0]};
 for(let team=0;team<2;team++)for(const [type,x,y]of field.spawns)spawn(s,type,team,team?field.width-1-x:x,y);
 if(industry&&['frontier','expedition'].includes(map))startIndustry(s);
 return s;
}
export function moveCost(type,x,y,s){
 if(!inside(x,y,s))return Infinity;const d=UNITS[type],t=s?terrainAt(s,x,y):mapFor(s).tiles[y][x];if(d.mobility==='air')return 1;
 if(['sea','landing'].includes(d.mobility))return ['water','port','bridge',...(d.mobility==='landing'?['shoal']:[])].includes(t)?1:Infinity;
 if(t==='water')return Infinity;if(['barricade','rubble'].includes(t))return 2;if(t==='mountain')return d.mobility==='foot'?2:Infinity;
 if(t==='forest')return d.mobility==='wheel'?3:2;if(t==='shoal')return d.mobility==='wheel'?2:1;return 1;
}
export function visibleTiles(s,team){
 const {tiles,width,height}=mapFor(s);
 if(!s.fog)return new Set(tiles.flatMap((r,y)=>r.map((_,x)=>key(x,y))));
 const seen=new Set();for(const u of army(s,team)){
  const v=UNITS[u.type].vision+movementBonus(u)+(tiles[u.y][u.x]==='mountain'&&UNITS[u.type].mobility==='foot'?2:0);
  for(let y=Math.max(0,u.y-v);y<=Math.min(height-1,u.y+v);y++)for(let x=Math.max(0,u.x-v);x<=Math.min(width-1,u.x+v);x++)if(distance(u,{x,y})<=v)seen.add(key(x,y));
 }
 for(const p of [...s.properties,...s.industry?.sites||[]].filter(p=>p.owner===team))seen.add(key(p.x,p.y));return seen;
}
export function visible(s,u,team,sight){if(u.team===team)return true;const near=army(s,team).some(a=>distance(a,u)<=1);if(u.submerged&&!near)return false;if(!s.fog)return true;return (sight||visibleTiles(s,team)).has(key(u.x,u.y))&&(terrainAt(s,u.x,u.y)!=='forest'||near||UNITS[u.type].mobility==='air');}
export function canLoad(s,cargo,carrier){const d=UNITS[carrier.type];return !['turret','shield','prisoner','boss-core','boss-gun','boss-shield'].includes(cargo.kind)&&!['shield','civilian','prisoner'].includes(carrier.kind)&&cargo.id!==carrier.id&&cargo.team===carrier.team&&cargo.embarked===null&&!s.units.some(u=>u.embarked===cargo.id)&&!cargo.submerged&&!!d.capacity&&d.carries.includes(UNITS[cargo.type].armor)&&s.units.filter(u=>u.embarked===carrier.id).length<d.capacity;}
export function reachable(s,u,{ignoreSpent=false}={}){
 const result=new Map([[key(u.x,u.y),{x:u.x,y:u.y,cost:0,path:[]}]]);if(anchored(u))return result;if((u.acted||u.moved)&&!ignoreSpent||u.embarked!==null)return result;
 const sight=visibleTiles(s,u.team),occupants=new Map(s.units.filter(a=>a.embarked===null).map(a=>[key(a.x,a.y),a]));
 const max=Math.min(u.kind?.startsWith('boss-')?1:99,u.fuel,UNITS[u.type].move+movementBonus(u)+(s.power[u.team]?(u.team===1?2:UNITS[u.type].mobility==='air'?0:1):0));const queue=[result.values().next().value];
 while(queue.length){queue.sort((a,b)=>a.cost-b.cost);const p=queue.shift();if(result.get(key(p.x,p.y)).cost!==p.cost)continue;
 for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const x=p.x+dx,y=p.y+dy,cost=p.cost+moveCost(u.type,x,y,s);if(cost>max)continue;const occupant=occupants.get(key(x,y));if(occupant&&occupant.team!==u.team&&visible(s,occupant,u.team,sight))continue;const k=key(x,y);if(result.has(k)&&result.get(k).cost<=cost)continue;const next={x,y,cost,path:[...p.path,{x,y}]};result.set(k,next);queue.push(next);}}
 for(const [k,p] of result){const other=at(s,p.x,p.y);if(other&&other.id!==u.id&&other.team===u.team&&!canLoad(s,u,other)&&!canJoin(u,other))result.delete(k);}return result;
}
export const canJoin=(u,other)=>other&&other.id!==u.id&&other.team===u.team&&other.type===u.type&&other.hp<100&&!UNITS[u.type].capacity&&(!u.kind||u.kind==='regular')&&(!other.kind||other.kind==='regular');
export const allowed=u=>u&&!u.acted&&u.embarked===null&&!['prisoner','shield'].includes(u.kind);
const active=(s,u)=>s.winner===null&&allowed(u)&&u.team===s.turn;
export function releaseCapture(s,u){for(const p of s.properties)if(p.capturer===u.id){p.capture=20;p.capturer=null;}}
export function move(s,id,x,y){
 const u=s.units.find(u=>u.id===id);if(!active(s,u)||u.moved)return {ok:false};
 const target=reachable(s,u).get(key(x,y));if(!target)return {ok:false};
 const actor=copy(u),path=[];let cost=0,blocker=null;
 for(const step of target.path){const occupant=at(s,step.x,step.y);if(occupant&&occupant.team!==u.team){blocker=occupant;break;}path.push(step);cost+=moveCost(u.type,step.x,step.y,s);}
 // An ambush stops at the last free square, never on an ally traversed en route.
 if(blocker)while(path.length&&at(s,path.at(-1).x,path.at(-1).y)){const step=path.pop();cost-=moveCost(u.type,step.x,step.y,s);}
 const destination=path.at(-1)||actor,result={ok:true,unit:id,actor,path,cost};
 if(blocker){if(path.length){releaseCapture(s,u);u.x=destination.x;u.y=destination.y;u.fuel-=cost;u.moved=true;for(const c of s.units.filter(a=>a.embarked===u.id)){c.x=u.x;c.y=u.y;}}overrunSite(s,u);u.acted=true;return {...result,type:'ambush',message:'Contact! An unseen enemy blocked the route. Your unit stopped short.'};}
 const other=at(s,x,y);
 if(other&&other.id!==id&&other.team===u.team){
  if(canLoad(s,u,other)){releaseCapture(s,u);u.x=x;u.y=y;u.fuel-=cost;u.embarked=other.id;u.acted=true;u.moved=true;return {...result,type:'load'};}
  if(canJoin(u,other)){releaseCapture(s,u);other.hp=Math.min(100,other.hp+u.hp);other.ammo=Math.min(UNITS[u.type].ammo,other.ammo+u.ammo);other.fuel=Math.min(UNITS[u.type].fuel,other.fuel+u.fuel-cost);other.acted=true;if(s.ops)other.xp=Math.max(other.xp,u.xp);s.units=s.units.filter(a=>a.id!==id);return {...result,type:'join'};}return {ok:false};
 }
 if(path.length){releaseCapture(s,u);u.x=x;u.y=y;u.fuel-=cost;u.moved=true;for(const c of s.units.filter(a=>a.embarked===u.id)){c.x=x;c.y=y;}}
 overrunSite(s,u);checkVictory(s);return {...result,type:'move'};
}
export function canAttack(s,a,b,{counter=false,from=a}={}){const d=UNITS[a.type],range=attackRange(a);return !['civilian','prisoner','shield'].includes(a.kind)&&a.team!==b.team&&a.embarked===null&&b.embarked===null&&a.ammo>0&&!!d.damage[UNITS[b.type].armor]&&distance(from,b)>=range[0]&&distance(from,b)<=range[1]&&(!d.indirect||!a.moved&&!counter)&&(!b.submerged||['submarine','frigate'].includes(a.type))&&visible(s,b,a.team);}
export function damage(s,a,b){const d=UNITS[a.type],cover=UNITS[b.type].mobility==='air'?0:TERRAIN[terrainAt(s,b.x,b.y)].defense;const heavy=b.type==='titan'?.78:1;return Math.max(1,Math.round((d.damage[UNITS[b.type].armor]||0)*(a.hp/100)*(1-cover*.07*b.hp/100)*(s.power[a.team]?(a.team===0?1.2:1.3):1)*heavy*attackFactor(s,a)*defenseFactor(s,b)));}
export function forecast(s,a,b){if(!canAttack(s,a,b))return null;const dealt=Math.min(b.hp,damage(s,a,b)),survivor={...b,hp:b.hp-dealt},counter=survivor.hp>0&&canAttack(s,survivor,a,{counter:true})?Math.min(a.hp,damage(s,survivor,a)):0;return {dealt,counter};}
export function remove(s,u,killer){wreck(s,u);releaseCapture(s,u);const victims=s.units.filter(a=>a.id===u.id||a.embarked===u.id);for(const v of victims){s.losses[v.team]++;if(killer!==null){s.kills[killer]++;s.merit[killer]=Math.min(999999,s.merit[killer]+Math.round(UNITS[v.type].price/100));}}s.units=s.units.filter(a=>!victims.includes(a));loseCargo(s,victims.map(v=>v.id));}
export function checkVictory(s){
 if(s.winner!==null)return;const special=specialOutcome(s);
 if(special!==undefined){if(!special)return;Object.assign(s,special);}else for(let t=0;t<2;t++){
  if(!s.units.some(u=>u.team===t)){s.winner=1-t;s.reason='Army eliminated';break;}
  if(s.properties.some(p=>p.type==='hq'&&mapFor(s).properties.find(q=>q[0]===p.x&&q[1]===p.y)?.[3]===t&&p.owner!==t)){s.winner=1-t;s.reason='Command spire captured';break;}
 }
 if(s.winner!==null)s.merit[s.winner]=Math.min(999999,s.merit[s.winner]+5000+Math.max(0,40-s.day)*100);
}
export function attack(s,aid,bid){const a=s.units.find(u=>u.id===aid),b=s.units.find(u=>u.id===bid);if(!active(s,a)||!b||!canAttack(s,a,b))return {ok:false};const f=forecast(s,a,b);a.acted=true;if(a.ammo!==99)a.ammo--;b.hp-=f.dealt;s.charge[a.team]=Math.min(100,s.charge[a.team]+Math.ceil(f.dealt/4));s.charge[b.team]=Math.min(100,s.charge[b.team]+Math.ceil(f.dealt/3));if(b.hp<=0)remove(s,b,a.team);else if(f.counter){if(b.ammo!==99)b.ammo--;a.hp-=f.counter;if(a.hp<=0)remove(s,a,b.team);s.charge[a.team]=Math.min(100,s.charge[a.team]+Math.ceil(f.counter/3));}
 earnXP(s,a,b.hp<=0?30:10);if(f.counter)earnXP(s,b,a.hp<=0?25:6);if(a.hp>0)fired(s,a);if(b.hp>0&&f.counter)fired(s,b);checkVictory(s);return {ok:true,type:'attack',a:copy(a),b:copy(b),...f};}
export function capture(s,id){const u=s.units.find(u=>u.id===id),p=u&&propertyAt(s,u.x,u.y);if(!active(s,u)||!UNITS[u.type].capture||!p||p.owner===u.team)return {ok:false};if(p.capturer!==u.id){p.capture=20;p.capturer=u.id;}p.capture-=Math.ceil(u.hp/10);u.acted=true;let complete=p.capture<=0;if(complete){p.owner=u.team;p.capture=20;p.capturer=null;s.captures[u.team]++;s.merit[u.team]=Math.min(999999,s.merit[u.team]+200);earnXP(s,u,25);}checkVictory(s);return {ok:true,type:'capture',complete,remaining:p.capture};}
export function wait(s,id){const u=s.units.find(u=>u.id===id);if(!active(s,u))return {ok:false};u.acted=true;return {ok:true,type:'wait'};}
export function resupply(s,id){const u=s.units.find(u=>u.id===id);if(!active(s,u)||!UNITS[u.type].supply)return {ok:false};let count=0;for(const a of army(s,u.team))if(a.id!==id&&distance(a,u)<=1){a.ammo=UNITS[a.type].ammo;a.fuel=UNITS[a.type].fuel;count++;}u.acted=true;return {ok:true,type:'supply',count};}
export function dive(s,id){const u=s.units.find(u=>u.id===id);if(!active(s,u)||!UNITS[u.type].dive)return {ok:false};u.submerged=!u.submerged;u.acted=true;return {ok:true,type:'dive'};}
export function unloadTargets(s,carrier,cargo){return [[1,0],[-1,0],[0,1],[0,-1]].map(([dx,dy])=>({x:carrier.x+dx,y:carrier.y+dy})).filter(p=>inside(p.x,p.y,s)&&Number.isFinite(moveCost(cargo.type,p.x,p.y,s))&&!at(s,p.x,p.y));}
export function unload(s,id,cid,x,y){const u=s.units.find(u=>u.id===id),c=s.units.find(u=>u.id===cid);if(!active(s,u)||!c||c.embarked!==u.id||!unloadTargets(s,u,c).some(p=>p.x===x&&p.y===y))return {ok:false};c.embarked=null;c.x=x;c.y=y;c.acted=true;c.moved=true;u.acted=true;overrunSite(s,c);checkVictory(s);return {ok:true,type:'unload'};}
export function recruit(s,type,x,y){const p=propertyAt(s,x,y),d=UNITS[type];if(s.winner!==null||!p||p.owner!==s.turn||!d||!production(p.type).includes(type)||at(s,x,y)||s.credits[s.turn]<d.price||s.units.filter(u=>u.team===s.turn).length>=50)return {ok:false};s.credits[s.turn]-=d.price;if(s.ops&&s.turn===s.player)s.ops.spent=Math.min(999999,s.ops.spent+d.price);const u=spawn(s,type,s.turn,x,y,true);return {ok:true,type:'recruit',unit:u.id};}
export function power(s){if(s.winner!==null||s.charge[s.turn]<100||s.power[s.turn])return {ok:false};s.charge[s.turn]=0;s.power[s.turn]=true;for(const u of s.units.filter(u=>u.team===s.turn)){if(s.turn===0)u.hp=Math.min(100,u.hp+20);else{u.ammo=UNITS[u.type].ammo;u.fuel=UNITS[u.type].fuel;}}return {ok:true,type:'power'};}
export function endTurn(s){if(s.winner!==null)return {ok:false};s.power[s.turn]=false;s.turn=1-s.turn;if(s.turn===s.player)s.day=Math.min(999,s.day+1);const completed=advanceConstruction(s);s.credits[s.turn]=Math.min(999999,s.credits[s.turn]+income(s,s.turn));
 for(const u of [...s.units.filter(u=>u.team===s.turn)]){if(!s.units.includes(u))continue;const d=UNITS[u.type];u.acted=false;u.moved=false;if(u.embarked!==null){u.ammo=d.ammo;u.fuel=d.fuel;continue;}
 const p=propertyAt(s,u.x,u.y),compatible=p?.owner===u.team&&(d.mobility==='air'?p.type==='airport':['sea','landing'].includes(d.mobility)?p.type==='port':['city','hq','factory','refinery'].includes(p.type));const supplier=army(s,u.team).some(a=>UNITS[a.type].supply&&distance(u,a)<=1);
 if(compatible||supplier){u.fuel=d.fuel;u.ammo=d.ammo;}if(compatible){const heal=Math.min(20,100-u.hp,Math.floor(s.credits[u.team]*100/d.price));u.hp+=heal;const cost=Math.ceil(heal*d.price/100);s.credits[u.team]-=cost;if(s.ops&&u.team===s.player)s.ops.spent=Math.min(999999,s.ops.spent+cost);}
 u.fuel=Math.max(0,u.fuel-(u.submerged?5:d.upkeep||0));if(u.fuel===0&&['air','sea','landing'].includes(d.mobility))remove(s,u,null);
 }
 for(const p of s.properties)if(p.capturer!==null&&!s.units.some(u=>u.id===p.capturer&&u.x===p.x&&u.y===p.y&&u.embarked===null)){p.capture=20;p.capturer=null;}
 tickOperations(s);checkVictory(s);return {ok:true,type:'turn',completed};
}
// Every AI order uses the same public rules as the player, including visibility and costs.
export function aiStep(s){
 if(s.winner!==null)return {ok:false};if(s.charge[s.turn]>=100&&!s.power[s.turn])return power(s);
 const ready=army(s).filter(allowed);const u=ready.sort((a,b)=>Number(!!UNITS[b.type].capture)-Number(!!UNITS[a.type].capture)||Number(!!UNITS[b.type].indirect)-Number(!!UNITS[a.type].indirect))[0];
 if(u){const tactic=tacticalAI(s,u);if(tactic)return tactic;const industryResult=industryOrder(s,u,reachable,move,visibleTiles,visible);if(industryResult)return industryResult;const p=propertyAt(s,u.x,u.y);if(UNITS[u.type].capture&&p&&p.owner!==u.team)return capture(s,u.id);
 const cargo=s.units.find(a=>a.embarked===u.id);if(cargo){const t=unloadTargets(s,u,cargo)[0];if(t)return unload(s,u.id,cargo.id,t.x,t.y);}
 const enemies=army(s,1-s.turn).filter(e=>visible(s,e,s.turn));let options=[];
 for(const pos of reachable(s,u).values()){if(at(s,pos.x,pos.y)&&at(s,pos.x,pos.y).id!==u.id)continue;const a={...u,x:pos.x,y:pos.y,moved:u.moved||pos.cost>0};for(const b of enemies)if(canAttack(s,a,b)){const f=forecast(s,a,b);options.push({pos,b,value:f.dealt*(UNITS[b.type].price/1000+8)-f.counter*(UNITS[u.type].price/1000+5)+(f.dealt>=b.hp?120:0)});}}
 options.sort((a,b)=>b.value-a.value);if(options[0]&&options[0].value>0){const best=options[0];if(best.pos.cost>0)return move(s,u.id,best.pos.x,best.pos.y);return attack(s,u.id,best.b.id);}
 if(UNITS[u.type].supply&&army(s).some(a=>a.id!==u.id&&distance(a,u)<=1&&(a.ammo<UNITS[a.type].ammo||a.fuel<UNITS[a.type].fuel*.7)))return resupply(s,u.id);
 let targets=UNITS[u.type].capture?s.properties.filter(p=>p.owner!==u.team):enemies;
 if(u.hp<(s.ops?.commander==='warden'?65:40)||u.ammo===0&&UNITS[u.type].ammo>0)targets=s.properties.filter(p=>p.owner===u.team&&(UNITS[u.type].mobility==='air'?p.type==='airport':['sea','landing'].includes(UNITS[u.type].mobility)?p.type==='port':['city','factory','hq','refinery'].includes(p.type)));
 if(!targets.length)targets=s.properties.filter(p=>p.owner!==u.team);
 const goals=targets.map(t=>({...t,weight:t.type==='hq'?2:t.type==='factory'?1:0}));
 const rank=pos=>Math.min(...goals.map(t=>distance(pos,t)-(t.weight||0)))+((at(s,pos.x,pos.y)&&at(s,pos.x,pos.y).id!==u.id)?100:0)+pos.cost*.02+(hazardTiles(s).some(p=>distance(p,pos)<=1)?4:0);
 const positions=[...reachable(s,u).values()].sort((a,b)=>rank(a)-rank(b));const best=positions[0];if(best?.cost>0)return move(s,u.id,best.x,best.y);
 return wait(s,u.id);
 }
 const factories=s.properties.filter(p=>p.owner===s.turn&&production(p.type).length&&!at(s,p.x,p.y));
 for(const p of factories){const own=army(s),enemy=army(s,1-s.turn).filter(u=>visible(s,u,s.turn));let choices=p.type==='factory'?(s.industry&&!own.some(u=>u.type==='supply')&&s.industry.deposits.some(n=>n.remaining>0)?['supply','adept']:own.filter(u=>UNITS[u.type].capture).length<4?['adept','mage']:enemy.some(u=>UNITS[u.type].mobility==='air')&&!own.some(u=>u.type==='sentinel')?['sentinel','guardian','adept']:['titan','guardian','mortar','mage','adept']):p.type==='airport'?['bomber','gunship']:['dreadnought','frigate'];if(s.difficulty==='relaxed')choices=choices.filter(t=>!['titan','bomber','dreadnought'].includes(t));const reserve=s.industry&&s.day>=2&&own.some(u=>u.type==='supply')&&ownedConstruction(s,s.turn)<1?BUILDINGS.factory.price:0;const type=choices.find(t=>UNITS[t].price<=s.credits[s.turn]-reserve&&(UNITS[t].price<10000||s.day>3));if(type){const r=recruit(s,type,p.x,p.y);if(r.ok)return r;}}
 return endTurn(s);
}
