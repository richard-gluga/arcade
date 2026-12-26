import {ForceField} from './force-field.js';
import {battleArena} from './battle-arena.js';
import {MAX_SECTIONS,HULL_TYPES,hullType,hullSpec,hullCapacity,validCoordinate,neighbors,hullIndex,connectedHull} from './orbital-hull.js';
export {MAX_SECTIONS,MAX_COORD,HULL_TYPES,hullType,hullSpec} from './orbital-hull.js';
import {footprintCenter,footprintSize,mountAt,placementIssue,occupancyIndex} from './orbital-footprints.js';
export {footprintSize,mountAt,placementIssue} from './orbital-footprints.js';
import {CapitalSystems} from './capital-combat.js';
import {SupportSystems} from './support.js';
import {StationRotation} from './rotation.js';
import {levelForWave,CAMPAIGN_WAVES} from './campaign.js';
export {CAMPAIGN_WAVES};
import {MAX_WAVE,MAX_SCORE,MAX_KILLS,combatTier,nextWave,waveSeed,isEndless} from './orbital-endless.js';
export {MAX_WAVE,isEndless};
import {assaultFor} from './endless.js';
import {EnemyDoctrines} from './enemy-doctrines.js';
import {ENEMIES,bossForWave,targetable} from './enemies.js';
export {ENEMIES,BOSSES,bossForWave} from './enemies.js';
import {ResearchSystems,linkedRate} from './research-combat.js';
import {analyzeFleet,planDifficulty,DIFFICULTY_LEVELS} from './difficulty.js';
import {ThermalSystems} from './thermal.js';
import {emptyResearch,hasTech,beginResearch,cancelResearch,advanceResearch} from './orbital-research.js';
export const WIDTH=720, HEIGHT=900, CELL=54, SHIP_Y=656;
export const WEAPONS={
 pulse:{name:'Pulse cannon',short:'PULSE',price:90,color:'#78e8e0',damage:13,rate:.36,range:350,speed:650,description:'Rapid, reliable kinetic fire. Your everyday interceptor.',role:'FAST SINGLE TARGET'},
 flak:{name:'Flak battery',short:'FLAK',price:135,color:'#ffc46b',damage:27,rate:1.1,range:290,speed:460,splash:65,description:'Airburst shells catch clustered swarms in a wide blast.',role:'AREA DENIAL'},
 rail:{name:'Railgun',short:'RAIL',price:175,color:'#a1b4ff',damage:85,rate:1.85,range:570,pierce:true,description:'Long-range shots pierce a line of ships and ignore armor.',role:'ARMOR PIERCING'},
 cryo:{name:'Cryo array',short:'CRYO',price:150,color:'#96eeff',damage:10,rate:.9,range:360,speed:430,splash:60,slow:true,description:'Frost charges slow groups by 60%. Buy your guns more time.',role:'CROWD CONTROL'},
 missile:{name:'Missile pod',short:'MISSILE',price:210,color:'#ff927c',damage:66,rate:1.8,range:540,speed:280,splash:84,homing:true,description:'Guided warheads follow priority threats and detonate on impact.',role:'HOMING / SPLASH'},
 beam:{name:'Prism lance',short:'BEAM',price:240,color:'#e9a1ff',damage:21,rate:.24,range:430,beam:true,description:'A sustained energy lance bypasses armor and burns shields.',role:'ENERGY / ANTI SHIELD'},
 drones:{name:'Drone hangar',short:'DRONES',price:190,color:'#79ded0',damage:7,rate:.42,range:490,speed:620,drones:true,description:'Reusable fighters pursue targets and fire independently.',role:'AUTONOMOUS FIGHTERS'},
 tesla:{name:'Tesla generator',short:'TESLA',price:195,color:'#c4a1ff',damage:39,rate:1.2,range:340,chain:true,description:'Lightning jumps between nearby ships and ignores armor.',role:'CHAIN LIGHTNING'},
 siege:{name:'Siege lance',short:'SIEGE',price:330,color:'#c7ccff',damage:220,rate:3.4,range:680,pierce:true,description:'A heavy rail battery punches through entire enemy columns.',role:'HEAVY ARMOR PIERCING'},
 plasma:{name:'Plasma mortar',short:'PLASMA',price:230,color:'#ffb375',damage:22,rate:2.2,range:480,speed:360,field:'plasma',description:'Charges leave burning pools that punish ships flying through them.',role:'PERSISTENT BURN'},
 gravity:{name:'Gravity projector',short:'GRAVITY',price:285,color:'#bb8bff',damage:15,rate:3.4,range:460,speed:400,field:'gravity',description:'Gravity wells pull enemies together and slow their approach.',role:'PULL / AREA CONTROL'},
 interceptor:{name:'Interceptor array',short:'INTERCEPT',price:165,color:'#89e5b7',damage:9,rate:.3,range:325,intercept:true,beam:true,description:'Shoots down hostile projectiles, then attacks nearby ships.',role:'POINT DEFENSE'},
 nanites:{name:'Nanite repair bay',short:'NANITES',price:180,color:'#7ee3b9',damage:0,repair:6,rate:1.5,range:0,description:'Restores station hull during combat. Uses a valuable hardpoint.',role:'HULL REGENERATION'},
 cooler:{name:'Fire suppression array',short:'COOLANT',price:160,color:'#99edff',damage:0,cooling:18,rate:.16,range:110,description:'Sprays nearby hot turrets, cools their barrels and extinguishes fires. Upgrade for more targets.',role:'COOLING / FIRE SUPPRESSION'},
 artillery:{name:'Orbital artillery',short:'ARTILLERY',price:380,color:'#ffd99a',damage:135,rate:3.1,range:650,speed:330,splash:140,homing:true,description:'Long-range heavy shells detonate across enormous areas.',role:'HEAVY AREA DAMAGE'},
 helix:{name:'Helix accelerator',short:'HELIX',size:2,price:1440,color:'#80efff',damage:162,rate:.6,range:620,capital:'helix',shots:2,description:'Twin particle lances divide fire between two ships, or converge on one. Over six times a standard prism lance’s base output.',role:'2×2 · TWIN PARTICLE LANCES'},
 tempest:{name:'Tempest cathedral',short:'TEMPEST',size:2,price:1560,color:'#c5a0ff',damage:660,rate:1.2,range:510,chain:true,jumps:7,retention:.82,description:'A storm reactor throws massive branching arcs through seven ships. Ignores armor.',role:'2×2 · SEVEN-TARGET LIGHTNING'},
 hiveforge:{name:'Hiveforge carrier',short:'HIVEFORGE',size:2,price:1680,color:'#71ffd0',damage:45,rate:.5,range:650,speed:720,drones:true,fighters:6,description:'Six reusable gunships stream from armored flight decks and hunt independently. Fighter research applies.',role:'2×2 · SIX-GUNSHIP CARRIER'},
 starfall:{name:'Starfall arsenal',short:'STARFALL',size:3,price:3600,color:'#ffba78',damage:660,rate:2.5,range:740,speed:350,splash:100,homing:true,capital:'starfall',shots:5,description:'Five independently guided antimatter warheads fan out into a devastating constellation of explosions.',role:'3×3 · ANTIMATTER VOLLEY'},
 riftsun:{name:'Riftsun engine',short:'RIFTSUN',size:3,price:4200,color:'#e78dff',damage:4200,rate:3,range:640,splash:145,capital:'riftsun',description:'Tears open a singularity: a crushing implosion followed by four seconds of gravitational fire.',role:'3×3 · SINGULARITY IMPLOSION'},
 dawnstar:{name:'Dawnstar annihilator',short:'DAWNSTAR',size:4,price:10800,color:'#fff0b0',damage:18000,rate:5,range:960,capital:'dawnstar',pierce:true,description:'An artificial star charges a broad stellar lance, erasing armor and hostile fire along its path. One per station.',role:'4×4 · ULTIMATE STELLAR WEAPON'},
};
export const clone=v=>structuredClone(v);
export function seeded(seed){let n=seed>>>0;return()=>{n+=0x6D2B79F5;let t=n;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
export const position=(m,angle=0)=>({x:WIDTH/2+(m.x*Math.cos(angle)-m.y*Math.sin(angle))*CELL,y:SHIP_Y+(m.x*Math.sin(angle)+m.y*Math.cos(angle))*CELL});
export const maxHull=hullCapacity;
export const expansionCost=(run,type='deck')=>Math.ceil((60+Math.max(0,run.modules.length-5)*12)*(hasTech(run,'logistics')?.8:1)*HULL_TYPES[type].cost);
export const mountCost=(run,type)=>Math.ceil(WEAPONS[type].price*(hasTech(run,'supply')?.9:1));
export const repairCost=run=>Math.ceil(Math.min(120,maxHull(run)-run.hull)*.6*(hasTech(run,'fabrication')?.85:1));
export const upgradeCost=m=>Math.round(WEAPONS[m.type].price*(.65+.4*(m.level-1)));
export const turretStats=(m,run=null)=>{const w=WEAPONS[m.type],kinetic=['pulse','flak','rail','siege'].includes(m.type),energy=['beam','tesla','plasma','gravity','cryo','helix','tempest','riftsun','dawnstar'].includes(m.type);let damage=w.damage*(1+.52*(m.level-1)),rate=w.rate/(1+.14*(m.level-1));
 if(kinetic&&hasTech(run,'magnetics'))damage*=1.08;if(['rail','siege'].includes(m.type)&&hasTech(run,'accelerators'))damage*=1.25;if(kinetic&&hasTech(run,'kinetic_mastery'))rate/=1.15;if(energy&&hasTech(run,'resonance'))damage*=1.2;if(energy&&hasTech(run,'zero_point'))rate/=1.15;if(w.drones){if(hasTech(run,'robotics'))damage*=1.1;if(hasTech(run,'hive')){damage*=1.3;rate/=1.1;}}
 if(w.size&&hasTech(run,'capital_capacitors'))damage*=1.15;if(w.size&&hasTech(run,'capital_feed'))rate/=1.12;
 rate/=linkedRate(m,run);
 return {...w,damage,rate,range:w.range? w.range+22*(m.level-1)+(hasTech(run,'predictive')&&!w.cooling?35:0)+(w.cooling&&hasTech(run,'suppression')?35:0):0,splash:(w.splash||0)*(hasTech(run,'airburst')?1.2:1),repair:(w.repair||0)*(1+.52*(m.level-1)),cooling:(w.cooling||0)*(1+.45*(m.level-1))*(hasTech(run,'suppression')?1.25:1),targets:w.cooling?m.level+(hasTech(run,'suppression')?1:0):0};
};
export function newRun(seed=Date.now()%4294967295||1,mode='campaign',difficulty='normal'){if(!Object.hasOwn(DIFFICULTY_LEVELS,difficulty))throw Error('Unknown difficulty.');const r={seed,mode,difficulty,wave:1,cleared:0,credits:240,score:0,kills:0,hull:400,planet:100,unlocked:['pulse','flak'],research:emptyResearch(),support:{wing:0,repair:0,shield:0},modules:[{x:0,y:0,type:'core',level:1,aim:'first'},{x:-1,y:0,type:'pulse',level:1,aim:'first'},{x:1,y:0,type:'pulse',level:1,aim:'first'},{x:0,y:-1,type:null,level:0,aim:'first'},{x:0,y:1,type:null,level:0,aim:'first'}],status:'dock'};r.hull=maxHull(r);return r;}
export function validExpansion(r,x,y){const cells=hullIndex(r.modules);return validCoordinate(x)&&validCoordinate(y)&&r.modules.length<MAX_SECTIONS&&!cells.has(x+','+y)&&neighbors(x,y).some(([nx,ny])=>cells.has(nx+','+ny));}
export function expansions(r){
 if(r.modules.length>=MAX_SECTIONS)return [];const cells=hullIndex(r.modules),result=new Map();
 for(const m of r.modules)for(const [x,y]of neighbors(m.x,m.y))if(validCoordinate(x)&&validCoordinate(y)&&!cells.has(x+','+y))result.set(x+','+y,{x,y});
 return [...result.values()].sort((a,b)=>a.y-b.y||a.x-b.x);
}
// Preserve a section's actual purchase basis: building cheap trusses must never
// inflate the refund for an older, expensive deck. Legacy sections use a
// conservative construction-order estimate with the current logistics discount.
export function hullSalvageValue(r,m=null){
 m??=r.modules.at(-1);if(!m)return 0;
 const count=Math.max(5,r.modules.indexOf(m)),basis=m.hullCost??expansionCost({...r,modules:{length:count}},hullType(m));
 return Math.floor(Math.min(basis,expansionCost({...r,modules:{length:Math.max(5,r.modules.length-1)}},hullType(m)))*.65);
}
export function hullRefitCost(r,m,type){return expansionCost({...r,modules:{length:Math.max(5,r.modules.length-1)}},type)-hullSalvageValue(r,m);}

export function canSalvageHull(r,x,y){
 const target=mountAt(r,x,y);if(!target||target.type||r.modules.length<=5)return false;
 return connectedHull(r.modules.filter(m=>m!==target));
}
export function build(r,action){if(action.kind==='research')return beginResearch(r,action.id||action.type);if(action.kind==='cancel-research')return cancelResearch(r);if(r.status!=='dock')return{ok:false,message:'Construction opens between waves.'};const m=mountAt(r,action.x,action.y),w=Object.hasOwn(WEAPONS,action.type)?WEAPONS[action.type]:null;let price=0;
 if(action.kind==='hull-salvage'){if(!canSalvageHull(r,action.x,action.y))return{ok:false,message:'Keep at least five connected sections. Clear any weapon covering this tile first.'};r.credits=Math.min(999999,r.credits+hullSalvageValue(r,m));r.modules=r.modules.filter(tile=>tile!==m);r.hull=Math.min(maxHull(r),Math.max(1,r.hull-hullSpec(m).hp));return{ok:true,message:'Empty hull salvaged. Expand elsewhere to reshape the station.'};}
 if(action.kind==='hull-refit'){if(!m||m.type)return{ok:false,message:'Select an empty section. Remove any weapon covering it first.'};if(!Object.hasOwn(HULL_TYPES,action.hullType)||hullType(m)===action.hullType)return{ok:false,message:'Choose a different hull section type.'};price=hullRefitCost(r,m,action.hullType);}
 else if(action.kind==='expand'){if(!Object.hasOwn(HULL_TYPES,action.hullType||'deck'))return{ok:false,message:'Choose a known hull section type.'};price=expansionCost(r,action.hullType||'deck');if(!validExpansion(r,action.x,action.y))return{ok:false,message:r.modules.length>=MAX_SECTIONS?'Station capacity reached: '+MAX_SECTIONS+' hull sections. Salvage empty sections to reshape.':'Choose a connected expansion socket.'};}
 else if(action.kind==='mount'){if(!w||!m||m.type||!r.unlocked.includes(action.type))return{ok:false,message:'Choose an empty hardpoint and an unlocked turret.'};const issue=placementIssue(r,action.type,action.x,action.y);if(issue)return{ok:false,message:issue};price=mountCost(r,action.type);}
 else if(action.kind==='upgrade'){if(!m||!WEAPONS[m.type]||m.level>=3)return{ok:false,message:'This turret is already at its limit.'};price=upgradeCost(m);}
 else if(action.kind==='sell'){if(!m||!WEAPONS[m.type])return{ok:false,message:'Select a mounted turret.'};let value=mountCost(r,m.type);for(let l=1;l<m.level;l++)value+=upgradeCost({...m,level:l});r.credits=Math.min(999999,r.credits+Math.floor(value*.65));m.type=null;m.level=0;return{ok:true,message:'Turret salvaged · 65% returned.'};}
 else if(action.kind==='repair'){if(r.hull>=maxHull(r))return{ok:false,message:'Station hull is intact.'};price=repairCost(r);}
 else if(action.kind==='planet'){if(r.planet>=100)return{ok:false,message:'Planetary shield is intact.'};price=65;}
 else return{ok:false,message:'Unknown construction order.'};
 if(r.credits<price)return{ok:false,message:`Need ${price-r.credits} more credits.`};r.credits=Math.min(999999,r.credits-price);
 if(action.kind==='expand'){const type=action.hullType||'deck';r.modules.push({x:action.x||0,y:action.y||0,type:null,level:0,aim:'first',hullType:type,hullCost:price});r.hull+=HULL_TYPES[type].hp;}
 if(action.kind==='hull-refit'){const oldHp=hullSpec(m).hp;m.hullCost=expansionCost({...r,modules:{length:Math.max(5,r.modules.length-1)}},action.hullType);m.hullType=action.hullType;r.hull=Math.min(maxHull(r),Math.max(1,r.hull+hullSpec(m).hp-oldHp));}
 if(action.kind==='mount'){m.type=action.type;m.level=1;m.aim='first';}
 if(action.kind==='upgrade')m.level++;
 if(action.kind==='repair')r.hull=Math.min(maxHull(r),r.hull+120);
 if(action.kind==='planet')r.planet=Math.min(100,r.planet+25);
 return{ok:true,message:action.kind==='expand'?HULL_TYPES[action.hullType||'deck'].name+' added · +'+HULL_TYPES[action.hullType||'deck'].hp+' hull.':action.kind==='hull-refit'?'Section converted to '+hullSpec(m).name.toLowerCase()+'.':'Engineering order complete.'};
}
export const fleetStats=run=>analyzeFleet(run,turretStats);
export const waveDifficulty=run=>planDifficulty(run,turretStats);
export function wavePlan(input){
 const run=typeof input==='number'?{wave:input,modules:[]}:input,wave=run.wave,difficulty=waveDifficulty(run);
 const random=seeded(wave<=99?wave*1907:waveSeed(0,wave,1907)),count=difficulty.count;
 const eligible=Object.keys(ENEMIES).filter(id=>!ENEMIES[id].boss&&!ENEMIES[id].spawnOnly&&ENEMIES[id].wave<=wave);
 const level=assaultFor(run)||levelForWave(wave),roster=level?.roster?.filter(id=>eligible.includes(id));
 const pool=roster?.length?roster:eligible.flatMap(id=>Array(id==='drone'?3:id==='skimmer'?2:1).fill(id));
 const introductions=eligible.filter(id=>ENEMIES[id].wave===wave),list=[];
 for(let i=0;i<count;i++){const type=introductions[i]||pool[Math.floor(random()*pool.length)],jitter=random();let x=75+jitter*570;
  if(level?.formation==='pincer')x=(i%2?535:85)+jitter*100;
  if(level?.formation==='lanes')x=120+(i%3)*240+(jitter-.5)*65;
  if(level?.formation==='converge')x=360+Math.sin(i*.65)*240+(jitter-.5)*45;
  if(level?.formation==='spearhead')x=360+(i%5-2)*65+(jitter-.5)*40;
  list.push({type,time:1+i*difficulty.interval,x});
 }
 const boss=bossForWave(wave);if(boss)list.push({type:boss,time:4,x:360});
 return list.sort((a,b)=>a.time-b.time);
}
export function forecast(input){const counts={};for(const e of Array.isArray(input)?input:wavePlan(input))counts[e.type]=(counts[e.type]||0)+1;return counts;}
export class Battle{
 constructor(run){this.run=run;this.arena=battleArena(run.modules);this.hullCapacity=maxHull(run);this.run.status='battle';this.difficulty=waveDifficulty(run);this.plan=wavePlan(run);this.random=seeded(run.wave<=99?run.seed+run.wave*9187:waveSeed(run.seed,run.wave,9187));this.time=0;this.spawned=0;this.nextId=1;this.enemies=[];this.projectiles=[];this.effects=[];this.events=[];this.statCache=new Map();this.cooldowns=new Map();this.angles=new Map();this.emp=1;this.overdrive=0;this.ended=false;this.startPlanet=run.planet;this.startKills=run.kills;this.techRun={research:clone(run.research),modules:clone(run.modules)};this.emp=hasTech(run,'zero_point')?2:1;this.barrier=hasTech(run,'barrier')?80:0;this.drones=[];this.fields=[];this.researchCompleted=[];this.rotation=new StationRotation();this.forceField=new ForceField(this);const locate=m=>this.position(m);this.systems=new ResearchSystems(this,{maxHull:()=>this.hullCapacity,position:locate});this.doctrines=new EnemyDoctrines(this,locate);this.thermal=new ThermalSystems(this,{statsFor:m=>this.stats(m),position:locate,random:seeded(run.wave<=99?run.seed+run.wave*4789+391:waveSeed(run.seed+391,run.wave,4789))});this.support=new SupportSystems(this,{maxHull:()=>this.hullCapacity});this.capital=new CapitalSystems(this);}
 position(m){return position(footprintCenter(m),this.rotation.angle);}
 stats(m){const key=m.x+','+m.y+':'+m.type+':'+m.level;if(!this.statCache.has(key))this.statCache.set(key,turretStats(m,this.techRun));return this.statCache.get(key);}
 refreshHull(){this.hullCells=hullIndex(this.run.modules);this.hullOwners=occupancyIndex(this.run);this.hullCount=this.run.modules.length;this.hullModules=this.run.modules;}
 moduleAt(x,y,half=26){
  if(this.hullCount!==this.run.modules.length||this.hullModules!==this.run.modules)this.refreshHull();
  const dx=x-WIDTH/2,dy=y-SHIP_Y,a=this.rotation.angle,c=Math.cos(a),s=Math.sin(a),localX=dx*c+dy*s,localY=-dx*s+dy*c,gx=Math.round(localX/CELL),gy=Math.round(localY/CELL),owner=this.hullOwners.get(gx+','+gy);
  if(owner&&footprintSize(owner.type)>1)return owner;
  const radius=Math.ceil(half/CELL);for(let y=gy-radius;y<=gy+radius;y++)for(let x=gx-radius;x<=gx+radius;x++){const m=this.hullCells.get(x+','+y);if(m&&Math.abs(localX-m.x*CELL)<half&&Math.abs(localY-m.y*CELL)<half)return m;}
 }

 summonSupport(id){return this.support.cast(id);}
 rotate(){if(this.ended||this.run.status!=='battle'||!this.rotation.start())return false;this.events.push('rotate');return true;}
 toggleOverdrive(){return this.thermal.toggle();}
 fireRate(thermal=true){return (this.overdrive>0?(hasTech(this.techRun,'overcharge')?1.9:1.65):1)*(thermal?this.thermal.multiplier():1);}
 spawn(type,x,y=-35){const spec=ENEMIES[type],mult=spec.boss?this.difficulty.bossHealth:this.difficulty.health,shield=(spec.shield||0)*this.difficulty.shield;const e={...spec,type,id:this.nextId++,x,y,origin:x,hp:spec.hp*mult,maxHp:spec.hp*mult,shield,maxShield:shield,baseShield:shield,phase:this.random()*6.28,t:0,slow:0,shot:spec.fire||99,stage:1,ability:type==='harvester'?4.5:3,charge:null,cloaked:false};this.enemies.push(e);return e;}
 effect(type,x,y,color,extra={}){this.effects.push({type,x,y,color,life:type==='beam'?.16:type==='rail'?.32:.65,maxLife:type==='beam'?.16:type==='rail'?.32:.65,...extra});if(this.effects.length>240)this.effects.shift();}
 damageHull(amount,hostile=false,point){if(this.forceField.hit(amount,hostile,point))return true;if(hostile)amount*=this.difficulty.hullPressure;amount=this.support.absorb(amount);const before=this.run.hull;if(amount>0)this.systems.lastHit=this.time;const absorbed=Math.min(this.barrier,amount);this.barrier-=absorbed;amount-=absorbed;const resist=hasTech(this.techRun,'citadel')?.75:hasTech(this.techRun,'armor')?.85:1;this.run.hull=Math.max(0,this.run.hull-this.systems.hullHit(Math.ceil(amount*resist)));this.systems.rescue(before);return false;}
 damagePlanet(amount){this.systems.planetHit(amount);}
 hurt(e,amount,kind='pulse',secondary=false){if(e.hp<=0)return;amount=this.doctrines.damage(e,this.systems.modifyDamage(e,amount,kind),kind);const shieldBefore=e.shield,shieldHit=e.shield>0;this.effect('impact',e.x,e.y,shieldHit?'#b7b9ff':'#ffe1ad',{radius:e.radius*.55,shield:shieldHit,weapon:kind,life:.18,maxLife:.18});if(e.shield>0){const energy=['beam','tesla','plasma','gravity','cryo','helix','tempest','riftsun','dawnstar'].includes(kind),boost=(kind==='beam'?2:1)*(energy&&hasTech(this.techRun,'capacitors')?1.25:1),dealt=Math.min(e.shield,amount*boost);e.shield-=dealt;amount=Math.max(0,amount-dealt/boost);}e.hp-=amount*(['rail','siege','beam','tesla','helix','tempest','riftsun','dawnstar'].includes(kind)?1:1-Math.max(0,(e.armor||0)-(e.fracture>0?.25:0)));e.flash=.1;if(e.hp<=0){this.run.credits=Math.min(999999,this.run.credits+Math.ceil(e.reward*(hasTech(this.techRun,'reclaim')?1.12:1)));this.run.kills=Math.min(MAX_KILLS,this.run.kills+1);this.systems.kill();this.run.score=Math.min(MAX_SCORE,this.run.score+e.reward*10);this.effect('burst',e.x,e.y,e.color,{radius:e.radius*2,event:'death',enemy:e.type,boss:!!e.boss});this.events.push('kill');if(e.boss)this.events.push('boss');if(e.type==='splitter')for(const dx of [-16,0,16])this.summon('shard',e.x+dx,e.y+9,e.id);}this.systems.hit(e,kind,shieldBefore,secondary);}
 pulse(){if(!this.emp||this.ended)return false;this.emp--;for(const e of [...this.enemies]){this.hurt(e,100+combatTier(this.run.wave)*12,'beam');e.slow=4;e.cloaked=false;if(e.charge){e.charge=null;e.ability=3;this.effect('disrupt',e.x,e.y,'#96ffdf',{radius:e.radius+25});}}this.projectiles=this.projectiles.filter(p=>!p.hostile);this.overdrive=hasTech(this.techRun,'overcharge')?9:6;this.effect('pulse',360,SHIP_Y,'#8effe9',{radius:700,life:1.1,maxLife:1.1});this.systems.overdrive();this.events.push('pulse');return true;}
 summon(type,x,y,owner){
  // Only spawned escorts are capped; scheduled wave ships always enter normally.
  if(this.enemies.filter(e=>e.hp>0).length>=120)return null;
  const child=this.spawn(type,Math.max(this.arena.left+35,Math.min(this.arena.right-35,x)),y);child.owner=owner;child.approach=this.enemies.find(e=>e.id===owner)?.approach||0;return child;
 }
 hostileShot(e,angle,{speed=170,damage=14,type='torpedo',life=7,arm=0}={}){
  if(this.projectiles.filter(p=>p.hostile&&p.life>0).length>=220)return;
  this.projectiles.push({x:e.x,y:e.y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed,damage,hostile:true,life,type,arm,color:e.color});
 }
 salvo(e,count=1,spread=.18,damage=14){
  const mounts=this.arena.extended?[...this.run.modules].sort((a,b)=>{const p=this.position(a),q=this.position(b);return Math.hypot(p.x-e.x,p.y-e.y)-Math.hypot(q.x-e.x,q.y-e.y);}).slice(0,12):this.run.modules;
  const escort=this.support.aimTarget(e),target=escort&&this.random()<.35?escort:this.position(mounts[Math.floor(this.random()*mounts.length)]),angle=Math.atan2(target.y-e.y,target.x-e.x);
  for(let i=0;i<count;i++)this.hostileShot(e,angle+(i-(count-1)/2)*spread,{damage});
  this.events.push('enemy_fire');
 }
 mines(e,count=2){
  for(let i=0;i<count;i++){const source={...e,x:e.x+(i-(count-1)/2)*28,y:e.y+20};this.hostileShot(source,Math.PI/2+(i-(count-1)/2)*.12,{speed:48,damage:20,type:'mine',life:14,arm:.9});}
  this.events.push('deploy');
 }
 charge(e,kind,duration,count=1){
  const candidates=kind==='jam'?this.run.modules.filter(m=>WEAPONS[m.type]?.damage>0):this.run.modules;
  const modules=[...(candidates.length?candidates:this.run.modules)].sort((a,b)=>a.x-b.x||a.y-b.y),targets=[];
  if(kind!=='shield')for(let i=0;i<count;i++){
   const index=count===1?Math.floor(this.random()*modules.length):Math.round(i*(modules.length-1)/(count-1));
   targets.push(this.position(modules[index]));
  }
  e.charge={kind,duration,remaining:duration,targets};this.events.push('charge');
 }
 resolveCharge(e){
  const charge=e.charge;e.charge=null;if(this.doctrines.resolve(e,charge))return;
  if(charge.kind==='ram'){e.dashing=true;e.ramX=charge.targets[0].x;return;}
  if(charge.kind==='shield'){e.shield=Math.min(e.maxShield,e.shield+180);this.effect('phase',e.x,e.y,e.color,{radius:e.radius*2});return;}
  for(const target of charge.targets){
   this.effect('hostileBeam',e.x,e.y,e.color,{tx:target.x,ty:target.y,life:.45,maxLife:.45});
   if(this.moduleAt(target.x,target.y)&&!this.damageHull(e.type==='harvester'?(e.stage===2?18:12):14,true,target))this.events.push('damage');
  }
  this.events.push('enemy_fire');
 }
 advanceEnemy(e,dt,slow){
  const approach=e.approach||0;
  if(e.boss){
   if(e.y>approach+325){e.y=approach+325;e.x=e.origin+Math.sin(e.t*.35)*(e.type==='harvester'?75:120);}
   if(e.stage===1&&e.hp<=e.maxHp*.5){
    e.stage=2;e.ability=Math.min(e.ability,1.5);e.shot=Math.min(e.shot,1.2);
    if(e.type==='eclipse')e.shield=0;
    this.effect('phase',e.x,e.y,e.color,{radius:e.radius*3,life:1,maxLife:1});this.events.push('phase');
   }
  }
  if(e.type==='bomber'&&e.y>approach+295&&e.t<24)e.y=approach+295;
  if(e.type==='carrier'&&e.y>approach+220&&e.t<35)e.y=approach+220;
  if(['mender','minelayer','lancer'].includes(e.type)&&e.y>approach+285&&e.t<22)e.y=approach+285;
  if(e.type==='wraith')e.cloaked=e.t%6<2&&e.slow<=0&&!(e.revealed>0);
  if(e.jam>0)return;e.ability-=dt*slow;
  if(e.type==='rammer'){
   if(e.dashing){e.y+=(175-e.speed)*dt*slow;e.x+=Math.max(-110*dt*slow,Math.min(110*dt*slow,e.ramX-e.x));}
   else if(e.y>approach+220&&!e.charge&&e.ability<=0){this.charge(e,'ram',1.2);e.ability=99;}
  }
  if(e.charge){e.charge.remaining-=dt*slow;if(e.charge.remaining<=0)this.resolveCharge(e);}
  if(e.y<approach+60)return;this.doctrines.advance(e);
  if(e.type==='mender'&&e.ability<=0){
   e.ability=3;
   const wounded=this.enemies.filter(v=>v!==e&&v.hp>0&&!v.boss&&v.hp<v.maxHp&&Math.hypot(v.x-e.x,v.y-e.y)<140).sort((a,b)=>a.hp/a.maxHp-b.hp/b.maxHp).slice(0,3);
   for(const v of wounded){v.hp=Math.min(v.maxHp,v.hp+18);this.effect('repairLink',e.x,e.y,e.color,{tx:v.x,ty:v.y,life:.6,maxLife:.6});}
  }
  if(e.type==='lancer'&&e.y>=approach+270&&!e.charge&&e.ability<=0){this.charge(e,'beam',1.6);e.ability=6;}
  if(e.boss&&e.y>=approach+200&&!e.charge&&e.ability<=0){
   if(e.type==='brood'){
    const live=this.enemies.filter(v=>v.hp>0&&v.owner===e.id).length;
    for(let i=0;i<Math.min(3,12-live);i++)this.summon(e.stage===2?'rammer':'drone',e.x+(i-1)*36,e.y+40,e.id);
    this.effect('deploy',e.x,e.y,e.color,{radius:e.radius+20});this.events.push('deploy');e.ability=e.stage===2?5:6;
   }
   if(e.type==='eclipse'){this.charge(e,'shield',1.8);e.ability=e.stage===2?6:9;}
   if(e.type==='harvester'){this.charge(e,'beam',e.stage===2?1.4:2,3);e.ability=e.stage===2?5.5:7;}
  }
  if(e.fire){
   e.shot-=dt*slow;
   if(e.shot<=0){
    e.shot=e.fire/(e.boss&&e.stage===2?1.25:1);
    if(e.type==='carrier')for(const dx of [-22,22])this.summon('drone',e.x+dx,e.y+30,e.id);
    else if(['minelayer','harvester','maw'].includes(e.type))this.mines(e,e.boss?4:2);
    else if(e.type==='tempest'){for(let i=0;i<(e.stage===2?9:6);i++)this.hostileShot(e,.45+i*.28+Math.sin(e.t)*.15,{damage:15,speed:155});this.events.push('enemy_fire');}
    else if(e.type==='brood')this.salvo(e,2,.28,14);
    else if(e.type==='eclipse')this.salvo(e,e.stage===2?5:3,.22,16);
    else this.salvo(e,e.boss?(e.stage===2?5:3):1,.2,e.boss?22:14);
   }
  }
 }
 update(dt,activeDt=dt){if(this.ended)return;dt=Math.min(.05,Math.max(0,dt));this.rotation.update(Math.min(dt,Math.max(0,activeDt)));this.forceField.update(Math.min(dt,Math.max(0,activeDt)));this.time+=dt;this.systems.update(dt);this.doctrines.update(dt);this.thermal.update(dt);this.support.update(dt);this.capital.update(dt);const learned=advanceResearch(this.run,dt);if(learned)this.researchCompleted.push(learned);this.overdrive=Math.max(0,this.overdrive-dt);for(const fx of this.effects)fx.life-=dt;this.effects=this.effects.filter(f=>f.life>0);
  while(this.spawned<this.plan.length&&this.plan[this.spawned].time<=this.time){const p=this.plan[this.spawned++],entry=this.arena.entry(p.x),enemy=this.spawn(p.type,entry.x,entry.y);enemy.approach=entry.approach;}
  const hullPoints=this.arena.extended?this.run.modules.map(m=>position(m,this.rotation.angle)):null;
  for(const e of [...this.enemies]){if(e.hp<=0)continue;e.t+=dt;e.flash=Math.max(0,(e.flash||0)-dt);e.slow=Math.max(0,e.slow-dt);const slow=e.slow>0?(hasTech(this.techRun,'absolute_zero')?.25:.4):1;let cruise=1;if(hullPoints&&!e.boss&&e.y>(e.approach||0)+650){let nearest=Infinity;for(const p of hullPoints){nearest=Math.min(nearest,(e.x-p.x)**2+(e.y-p.y)**2);if(nearest<250000)break;}if(nearest>250000)cruise=Math.min(80,Math.sqrt(nearest)/250);}
   e.y+=e.speed*slow*dt*cruise;if(e.type==='skimmer')e.x=e.origin+Math.sin(e.t*2.2+e.phase)*48;
   this.advanceEnemy(e,dt,slow);
   const hit=this.moduleAt(e.x,e.y,CELL*.43+e.radius*.6);if(hit||e.y>this.arena.breach){const blocked=hit&&this.damageHull(e.damage,true,e);if(!hit)this.damagePlanet(e.damage);e.hp=0;this.effect('burst',e.x,e.y,blocked?'#8cf8ff':'#ff796d',{radius:38});if(!blocked)this.events.push('damage');}
  }
  for(const m of this.run.modules){if(!WEAPONS[m.type])continue;const key=m.x+','+m.y,w=this.stats(m),p=this.position(m);if(w.cooling)continue;this.cooldowns.set(key,(this.cooldowns.get(key)||0)-dt*this.fireRate(!w.repair)*this.doctrines.rate(m));if(w.drones){const count=(w.fighters||2)+(hasTech(this.techRun,'swarm')?1:0)+(hasTech(this.techRun,'machine_intellect')?1:0);for(let i=0;i<count;i++)if(!this.drones.some(d=>d.home===key&&d.slot===i))this.drones.push({home:key,capital:!!w.size,slot:i,x:p.x,y:p.y,angle:0,cooldown:i*.15});continue;}
   if(w.repair){if(this.cooldowns.get(key)<=0&&this.run.hull>0&&(this.run.hull<this.hullCapacity||(hasTech(this.techRun,'overflow')&&this.barrier<this.systems.barrierMax))){this.systems.repair(Math.round(w.repair));this.cooldowns.set(key,w.rate);this.effect('repair',p.x,p.y,w.color,{radius:45});this.events.push({name:'weapon_nanites',x:p.x});}continue;}
   if(w.intercept&&this.cooldowns.get(key)<=0){const shot=this.projectiles.filter(q=>q.hostile&&q.life>0&&Math.hypot(q.x-p.x,q.y-p.y)<=w.range).sort((a,b)=>b.y-a.y)[0];if(shot){shot.life=0;this.systems.intercepted();this.cooldowns.set(key,w.rate);this.effect('beam',p.x,p.y,w.color,{tx:shot.x,ty:shot.y,weapon:m.type,source:'turret',intercepted:true});this.events.push({name:'weapon_interceptor',x:p.x});continue;}}
   const targets=this.enemies.filter(e=>targetable(e)&&Math.hypot(e.x-p.x,e.y-p.y)<=w.range&&e.y<p.y+90);targets.sort((a,b)=>m.aim==='strong'?b.hp-a.hp:m.aim==='weak'?a.hp-b.hp:b.y-a.y);const e=targets[0];if(!e)continue;this.angles.set(key,Math.atan2(e.y-p.y,e.x-p.x));if(this.cooldowns.get(key)>0)continue;this.cooldowns.set(key,w.rate);const angle=this.angles.get(key);
   if(w.capital){this.capital.fire(m,w,p,targets,angle);}
   else if(w.chain){let from=p,target=e,damage=w.damage;const hit=new Set(),jumps=(w.jumps||4)+(hasTech(this.techRun,'conductors')?2:0);for(let j=0;j<jumps&&target;j++){hit.add(target.id);this.effect('chain',from.x,from.y,w.color,{tx:target.x,ty:target.y,weapon:m.type,source:j===0?'turret':'chain',life:.35,maxLife:.35});this.hurt(target,damage,m.type);from={x:target.x,y:target.y};damage*=hasTech(this.techRun,'conductors')?.85:(w.retention||.75);target=this.enemies.filter(v=>targetable(v)&&!hit.has(v.id)&&Math.hypot(v.x-from.x,v.y-from.y)<155).sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y))[0];}}
   else if(w.beam||w.pierce){const end={x:p.x+Math.cos(angle)*w.range,y:p.y+Math.sin(angle)*w.range};this.effect(w.beam?'beam':'rail',p.x,p.y,w.color,{tx:w.beam?e.x:end.x,ty:w.beam?e.y:end.y,weapon:m.type,source:'turret'});if(w.beam){this.hurt(e,w.damage,m.type);if(m.type==='beam')this.systems.prism(p,e,w.damage,w.color);}else for(const v of this.enemies){const dx=v.x-p.x,dy=v.y-p.y,along=dx*Math.cos(angle)+dy*Math.sin(angle),across=Math.abs(dx*Math.sin(angle)-dy*Math.cos(angle));if(v.hp>0&&along>0&&along<=w.range&&across<v.radius+6)this.hurt(v,w.damage,m.type);}}
   else this.projectiles.push({x:p.x,y:p.y,vx:Math.cos(angle)*w.speed,vy:Math.sin(angle)*w.speed,damage:w.damage,type:m.type,color:w.color,target:e.id,speed:w.speed,splash:w.splash||0,slow:!!w.slow,homing:!!w.homing,field:w.field,life:4,penetrations:m.type==='pulse'&&hasTech(this.techRun,'flechettes')?2:1,hitIds:[]});if(m.type!=='dawnstar')this.events.push({name:'weapon_'+m.type,x:p.x});this.effect('muzzle',p.x+Math.cos(angle)*20,p.y+Math.sin(angle)*20,w.color,{radius:7,life:.1,maxLife:.1,angle,weapon:m.type,source:'turret'});
  }
  for(const d of this.drones){const m=this.run.modules.find(m=>m.x+','+m.y===d.home),home=this.position(m),w=this.stats(m),targets=this.enemies.filter(e=>targetable(e)&&Math.hypot(e.x-home.x,e.y-home.y)<=w.range);targets.sort((a,b)=>m.aim==='strong'?b.hp-a.hp:m.aim==='weak'?a.hp-b.hp:b.y-a.y);const target=targets[0],phase=this.time*1.8+d.slot*2.1,goal=target?{x:target.x+Math.cos(phase)*65,y:target.y+70+Math.sin(phase)*25}:{x:home.x+Math.cos(phase)*42,y:home.y-45+Math.sin(phase)*23},distance=Math.hypot(goal.x-d.x,goal.y-d.y),move=Math.min(distance,260*dt);d.angle=Math.atan2(goal.y-d.y,goal.x-d.x);d.x+=Math.cos(d.angle)*move;d.y+=Math.sin(d.angle)*move;this.systems.drone(d,target,dt);d.cooldown-=dt*this.fireRate()*this.doctrines.rate(m);if(target&&Math.hypot(target.x-d.x,target.y-d.y)<155&&d.cooldown<=0){d.cooldown=w.rate;const a=Math.atan2(target.y-d.y,target.x-d.x),twin=hasTech(this.techRun,'wings');for(const side of twin?[-1,1]:[0])this.projectiles.push({x:d.x+side*5,y:d.y,vx:Math.cos(a)*w.speed,vy:Math.sin(a)*w.speed,speed:w.speed,target:target.id,homing:true,damage:w.damage*(twin?.65:1),type:m.type,color:w.color,life:1.5});this.effect('muzzle',d.x,d.y,w.color,{radius:5,life:.1,maxLife:.1,angle:a,weapon:m.type});this.events.push({name:'weapon_'+m.type,x:d.x});}}
  for(const f of this.fields){f.life-=dt;if(f.life<=0){this.systems.fieldExpired(f);continue;}f.tick-=dt;for(const e of this.enemies){if(e.hp<=0||Math.hypot(e.x-f.x,e.y-f.y)>f.radius+e.radius)continue;if(f.type==='gravity'||f.type==='riftsun'){const dx=f.x-e.x,dy=f.y-e.y,dist=Math.hypot(dx,dy)||1,move=Math.min(dist,75*dt);e.x+=dx/dist*move;e.y+=dy/dist*move;e.slow=Math.max(e.slow,.3);}if(f.tick<=0)this.hurt(e,f.damage*.25,f.type);}if(f.tick<=0)f.tick=.25;}this.fields=this.fields.filter(f=>f.life>0);
  for(const p of this.projectiles){p.life-=dt;if(p.life<=0)continue;if(p.homing){let target=this.enemies.find(e=>e.id===p.target&&targetable(e));if(!target)target=this.enemies.filter(targetable).sort((a,b)=>Math.hypot(a.x-p.x,a.y-p.y)-Math.hypot(b.x-p.x,b.y-p.y))[0];if(target){p.target=target.id;const a=Math.atan2(target.y-p.y,target.x-p.x);p.vx=Math.cos(a)*p.speed;p.vy=Math.sin(a)*p.speed;}}
   this.doctrines.deflect(p);const old={x:p.x,y:p.y};p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.type==='mine')p.arm=Math.max(0,p.arm-dt);
   if(p.hostile){if(this.support.intercept(p,old))continue;if(p.type==='mine'&&p.arm>0)continue;const hit=this.moduleAt(p.x,p.y);if(hit||p.y>this.arena.breach+5){const blocked=hit&&this.damageHull(p.damage,true,p);if(!hit)this.damagePlanet(p.type==='mine'?6:4);p.life=0;if(!blocked)this.events.push('damage');this.effect('burst',p.x,p.y,blocked?'#8cf8ff':p.color,{radius:26});}continue;}
   const e=this.enemies.find(e=>e.hp>0&&!p.hitIds?.includes(e.id)&&segmentDistance(e,old,p)<e.radius+5);if(e){p.hitIds??=[];p.hitIds.push(e.id);p.penetrations=(p.penetrations||1)-1;if(p.penetrations<=0)p.life=0;this.systems.impact(p,e);if(p.field){this.hurt(e,p.damage,p.type);this.fields.push({type:p.field,x:e.x,y:e.y,radius:p.field==='gravity'?110:78,damage:p.damage,life:p.field==='gravity'?(hasTech(this.techRun,'absolute_zero')?6:4):3.5,maxLife:p.field==='gravity'?(hasTech(this.techRun,'absolute_zero')?6:4):3.5,tick:0,color:p.color});if(this.fields.length>48)this.fields.shift();}else if(p.splash){this.effect('burst',e.x,e.y,p.color,{radius:p.splash,weapon:p.type});for(const target of this.enemies)if(target.hp>0&&Math.hypot(target.x-e.x,target.y-e.y)<=p.splash+target.radius){this.hurt(target,p.damage,p.type);if(p.slow)target.slow=hasTech(this.techRun,'absolute_zero')?4:2.5;}}else this.hurt(e,p.damage,p.type);}
  }
  this.enemies=this.enemies.filter(e=>e.hp>0);this.projectiles=this.projectiles.filter(p=>p.life>0&&p.x>this.arena.left-80&&p.x<this.arena.right+80&&p.y>this.arena.top-100&&p.y<this.arena.bottom+100);
  if(this.run.hull<=0||this.run.planet<=0){this.ended=true;this.run.status='lost';this.events.push('lost');}
  else if(this.spawned===this.plan.length&&this.enemies.length===0&&!this.projectiles.some(p=>p.hostile)&&this.systems.echoes.length===0&&this.capital.charges.size===0){this.ended=true;const reward=80+Math.floor(combatTier(this.run.wave)*18)+(this.run.planet===this.startPlanet?40:0);this.run.credits=Math.min(999999,this.run.credits+reward);this.run.score=Math.min(MAX_SCORE,this.run.score+reward*5);this.run.cleared=this.run.wave;if(hasTech(this.techRun,'repair_matrix'))this.run.hull=Math.min(maxHull(this.run),this.run.hull+20);if(hasTech(this.techRun,'citadel'))this.run.planet=Math.min(100,this.run.planet+8);this.reward=reward;this.run.status=!isEndless(this.run)&&this.run.wave===CAMPAIGN_WAVES?'won':'dock';if(this.run.status==='dock')this.run.wave=nextWave(this.run.wave);this.events.push('complete');}
 }
}
function segmentDistance(e,a,b){const dx=b.x-a.x,dy=b.y-a.y,t=Math.max(0,Math.min(1,((e.x-a.x)*dx+(e.y-a.y)*dy)/(dx*dx+dy*dy||1)));return Math.hypot(e.x-a.x-t*dx,e.y-a.y-t*dy);}
