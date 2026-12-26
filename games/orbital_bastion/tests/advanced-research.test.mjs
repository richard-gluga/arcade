import test from 'node:test';
import assert from 'node:assert/strict';
import {newRun,Battle,clone,turretStats,maxHull} from '../core.js';
import {TECH,ADVANCED_IDS,TECHNOLOGIES,unlockedWeapons,beginResearch,advanceResearch} from '../orbital-research.js';
import {emptyState,validState,migrateState,canReplace} from '../progress.js';

function grant(run,...ids){const set=new Set(run.research.completed);function visit(id){for(const p of TECH[id].requires)visit(p);set.add(id);}ids.forEach(visit);run.research.completed=[...set];run.unlocked=unlockedWeapons(run.research);}
function fixture(ids=[],weapon=null){const r=newRun(914);grant(r,...ids);for(const m of r.modules)if(m.type==='pulse'){m.type=null;m.level=0;}if(weapon){grant(r,...(TECH[weapon]?.weapon?[weapon]:[]));Object.assign(r.modules.find(m=>m.y===-1),{type:weapon,level:1});}const b=new Battle(r);b.plan=[{time:99999,type:'drone',x:360}];return {r,b,m:r.modules.find(m=>m.y===-1)};}
function enemy(b,type='armor',x=360,y=450){const e=b.spawn(type,x,y);e.hp=e.maxHp=10000;e.speed=0;e.fire=0;return e;}
function step(b,seconds){for(let i=0;i<Math.ceil(seconds/.05);i++)b.update(.05);}

test('24 specialist technologies have unique graph positions, icons, valid prerequisites and no cycles',()=>{
 assert.equal(ADVANCED_IDS.length,24);assert.equal(new Set(ADVANCED_IDS).size,24);
 const seen=new Set();function visit(id,path=[]){assert(!path.includes(id),`cycle ${id}`);for(const p of TECH[id].requires){assert(TECH[p]);visit(p,[...path,id]);}seen.add(id);}
 for(const t of TECHNOLOGIES)visit(t.id);assert.equal(seen.size,88);
 for(const branch of ['ballistics','energy','autonomy','engineering']){const nodes=TECHNOLOGIES.filter(t=>t.branch===branch);assert.equal(new Set(nodes.map(t=>`${t.col},${t.row}`)).size,nodes.length);}
 assert.equal(new Set(ADVANCED_IDS.map(id=>TECH[id].icon)).size,24);
});
test('historical v2 checkpoints migrate exactly, v3 protects new research from older writers',()=>{
 const old=newRun(71);grant(old,'citadel');delete old.support;delete old.mode;delete old.difficulty;const v2={...emptyState(),version:2,run:old};assert(validState(v2));const next=migrateState(v2);assert.equal(next.version,11);assert.deepEqual(next.run,{...v2.run,mode:'campaign',difficulty:'normal',support:{wing:0,repair:0,shield:0}});assert(!canReplace(next,v2));assert(canReplace(v2,next));
 next.run.credits=50000;assert(beginResearch(next.run,'barrier_regen').ok);advanceResearch(next.run,2.4);assert(validState(next));assert.deepEqual(migrateState(next),next);assert(!validState({...next,version:2}));
 for(const id of ['missing','__proto__'])assert(!validState({...next,run:{...next.run,research:{completed:[id],active:null}}}));
});
test('researching a specialist takes time and only activates on the following wave',()=>{
 const r=newRun(11);grant(r,'magnetics');r.credits=400;assert(beginResearch(r,'flechettes').ok);r.research.active.remaining=50;
 const b=new Battle(r);b.plan=[{time:99999,type:'boss',x:360}];b.update(.05);assert.deepEqual(b.researchCompleted,['flechettes']);assert(!b.systems.has('flechettes'));r.status='dock';assert(new Battle(r).systems.has('flechettes'));
});
test('pulse sabots hit two distinct ships without damaging the same ship repeatedly',()=>{
 const {b}=fixture(['flechettes'],'pulse');const first=enemy(b,'armor',360,540),second=enemy(b,'armor',360,490);
 b.update(.05);b.cooldowns.set('0,-1',99);step(b,.3);assert(first.hp<first.maxHp);assert(second.hp<second.maxHp);
 assert(Math.abs(first.hp-second.hp)<.0001);assert.equal(b.projectiles.length,0);
});
test('fracture and frozen-target combinations expose armor; execution respects the 30% threshold',()=>{
 const {b}=fixture(['breach','brittle','execution']);const e=enemy(b);e.armor=.6;b.hurt(e,100,'rail');assert.equal(e.fracture,4);
 let hp=e.hp;b.hurt(e,100,'pulse');assert.equal(hp-e.hp,65);e.slow=2;hp=e.hp;b.hurt(e,100,'pulse');assert.equal(hp-e.hp,81.25);
 e.hp=2999;hp=e.hp;b.hurt(e,100,'rail');assert.equal(hp-e.hp,187.5);e.hp=3000;hp=e.hp;b.hurt(e,100,'rail');assert.equal(hp-e.hp,125);
 step(b,4.1);assert.equal(e.fracture,0);
});
test('adjacent kinetic and nanite modules provide bonuses once, without remote adjacency bonuses',()=>{
 const r=newRun(33),m=r.modules.find(m=>m.type==='pulse');grant(r,'crossfire','coolant');const base=turretStats(m,{research:{completed:[],active:null}}).rate;
 Object.assign(r.modules.find(m=>m.y===-1),{x:-1,type:'rail',level:1});Object.assign(r.modules.find(m=>m.y===1),{x:-1,type:'nanites',level:1});
 assert(Math.abs(turretStats(m,r).rate-base/1.2/1.15)<1e-10);r.modules.find(m=>m.type==='rail').x=3;
 assert(Math.abs(turretStats(m,r).rate-base/1.15)<1e-10);
});
test('warhead fragments are bounded, ignore their source hit, and echo shells detonate once after delay',()=>{
 const {b}=fixture(['shrapnel','echo_shells']),e=enemy(b);const p={type:'missile',damage:100,splash:100};
 for(let i=0;i<4;i++)b.systems.impact(p,e);assert.equal(b.projectiles.length,12);assert(b.projectiles.every(p=>p.damage===25&&p.hitIds.includes(e.id)));assert.equal(b.systems.echoes.length,1);
 b.projectiles=[];const before=e.hp;step(b,.4);assert.equal(e.hp,before);step(b,.1);assert(e.hp<before);const after=e.hp;step(b,1);assert.equal(e.hp,after);assert.equal(b.systems.echoes.length,0);
 for(let i=0;i<100;i++)b.systems.impact(p,e);assert(b.projectiles.length<=400);assert(b.systems.echoes.length<=32);
});
test('ion suppression freezes hostile charge timers, then lets them resume',()=>{
 const {b}=fixture(['ionization']),e=enemy(b,'lancer',360,270);b.charge(e,'beam',1.6);b.hurt(e,1,'tesla');const remaining=e.charge.remaining;
 step(b,.5);assert.equal(e.charge.remaining,remaining);step(b,.6);assert(e.charge.remaining<remaining);
});
test('shield cascades hit at most two neighbors and cannot recursively cascade',()=>{
 const {b}=fixture(['chain_reaction']);const a=enemy(b,'armor',360,350),v=[enemy(b,'armor',390,350),enemy(b,'armor',420,350),enemy(b,'armor',450,350)];
 for(const e of [a,...v])e.shield=5;b.hurt(a,20,'beam');assert(v[0].hp<v[0].maxHp&&v[1].hp<v[1].maxHp);assert.equal(v[2].hp,v[2].maxHp);assert.equal(b.effects.filter(e=>e.type==='chain').length,2);
});
test('prism reflections pick one neighbor; expiring gravity wells implode exactly once',()=>{
 const {b}=fixture(['prism_split','singularity']);const a=enemy(b),near=enemy(b,'armor',400,450),far=enemy(b,'armor',600,450);
 b.systems.prism({x:360,y:600},a,100,'#abcdef');assert.equal(near.maxHp-near.hp,35);assert.equal(far.hp,far.maxHp);
 b.fields=[{type:'gravity',x:360,y:450,radius:90,life:.05,maxLife:.05,tick:1,damage:20,color:'#abcdef'}];b.update(.05);assert.equal(b.fields.length,0);const hp=a.hp;b.update(.05);assert.equal(a.hp,hp);assert.equal(b.effects.filter(f=>f.type==='collapse').length,1);
});
test('corona emits four timed pulses, pauses with simulation, and a second Overdrive refreshes it',()=>{
 const {b}=fixture(['corona']),e=enemy(b,'boss',360,200);b.pulse();const before=e.hp;step(b,.5);assert.equal(e.hp,before);b.systems.update(0);assert.equal(b.systems.coronaPulses,4);
 step(b,4);assert.equal(before-e.hp,96);assert.equal(b.systems.coronaPulses,0);b.pulse();assert.equal(b.systems.coronaPulses,4);
});
test('scouts reveal Wraiths, twin fighters fire paired rounds, and idle flights repair hull',()=>{
 const {b,r}=fixture(['scouts','wings','repair_drones'],'drones');const e=enemy(b,'wraith',360,510);e.cloaked=true;r.hull=350;b.update(.05);assert.equal(e.cloaked,false);assert(e.revealed>0);
 e.y=420;for(let i=0;i<15&&b.projectiles.length<2;i++)b.update(.05);assert(b.projectiles.length>=2);assert(b.projectiles.every(p=>p.type==='drones'));
 b.enemies=[];b.projectiles=[];const before=r.hull;step(b,2.1);assert(r.hull>before&&r.hull<=maxHull(r));
 r.hull=0;b.systems.drone(b.drones[0],null,2);assert.equal(r.hull,0);
});
test('drone designation boosts other weapons and 24 kills award only one extra Overdrive',()=>{
 const {b}=fixture(['coordinated','uplink']);const e=enemy(b);b.hurt(e,10,'drones');assert.equal(e.marked,3);let before=e.hp;b.hurt(e,100,'beam');assert.equal(before-e.hp,115);
 const initial=b.emp;for(let i=0;i<40;i++){const victim=b.spawn('drone',20,20);b.hurt(victim,100000,'rail');}assert.equal(b.emp,initial+1);assert(b.systems.uplinkUsed);
});
test('interception banks shields, quiet-time regeneration resets after absorbed hits, and nanites overflow',()=>{
 const {b,r}=fixture(['capacitor_harvest','barrier_regen','overflow']);b.barrier=0;b.systems.intercepted();assert.equal(b.barrier,2);step(b,3.9);assert.equal(b.barrier,2);step(b,.2);assert(b.barrier>2);
 b.barrier=70;b.damageHull(5);const after=b.barrier;step(b,2);assert.equal(b.barrier,after);r.hull=maxHull(r)-2;b.systems.repair(8);assert.equal(r.hull,maxHull(r));assert.equal(b.barrier,after+6);
 b.barrier=79;b.systems.repair(40);assert.equal(b.barrier,80);
 const noBarrier=fixture(['capacitor_harvest']);assert.equal(noBarrier.b.barrier,0);for(let i=0;i<40;i++)noBarrier.b.systems.intercepted();assert.equal(noBarrier.b.barrier,40);
});
test('bulkheads cap hull loss and Phoenix rescues once without reviving a fallen planet',()=>{
 const {b,r}=fixture(['bulkheads','phoenix']);b.barrier=0;b.damageHull(500);assert.equal(r.hull,maxHull(r)-45);
 r.hull=1;b.projectiles=[{hostile:true,life:7}];b.damageHull(500);assert.equal(r.hull,Math.ceil(maxHull(r)*.2));assert.equal(b.projectiles[0].life,0);assert(b.systems.phoenixUsed);
 r.hull=1;b.damageHull(500);assert.equal(r.hull,0);b.update(.05);assert.equal(r.status,'lost');
 const other=fixture(['phoenix']);other.r.planet=0;other.b.update(.05);assert.equal(other.r.status,'lost');assert(!other.b.systems.phoenixUsed);
});
test('Sanctuary negates exactly one planet damage event and refreshes in the next wave',()=>{
 const {b,r}=fixture(['sanctuary']);b.damagePlanet(30);assert.equal(r.planet,100);b.damagePlanet(6);assert.equal(r.planet,94);assert(b.systems.veilUsed);r.status='dock';const next=new Battle(r);next.damagePlanet(20);assert.equal(r.planet,94);
});
test('all-specialist battles remain deterministic and snapshots omit transient systems',()=>{
 const r=newRun(722);grant(r,...ADVANCED_IDS);r.modules[1].type='tesla';r.modules[2].type='drones';const a=new Battle(clone(r)),b=new Battle(clone(r));for(let i=0;i<300;i++){a.update(.05);b.update(.05);}assert.deepEqual(a.run,b.run);assert.deepEqual(a.enemies,b.enemies);assert.deepEqual(a.projectiles,b.projectiles);
 const saved={...emptyState(),run:clone(r)};assert(validState(saved));assert(!('systems' in saved.run));assert(JSON.stringify(saved).length<12000);
});
