import test from 'node:test';
import assert from 'node:assert/strict';
import {Battle,newRun,clone,maxHull,waveDifficulty} from '../core.js';
import {SUPPORT_IDS,TECH,unlockedWeapons,beginResearch,advanceResearch} from '../orbital-research.js';
import {emptyState,validState,migrateState,canReplace,mergeRecords} from '../progress.js';
const tick=(b,seconds)=>{for(let i=0;i<Math.round(seconds/.05);i++)b.update(.05);};
function grant(r,...ids){for(const id of ids){if(r.research.completed.includes(id))continue;grant(r,...TECH[id].requires);r.research.completed.push(id);}r.unlocked=unlockedWeapons(r.research);}
function arena(...ids){const r=newRun(88);grant(r,...ids);const b=new Battle(r);b.plan=[{type:'drone',time:99999,x:40}];return {r,b};}
test('nine support technologies have distinct icons, bounded research and upgrades on three branches',()=>{
 assert.equal(SUPPORT_IDS.length,9);assert.equal(new Set(SUPPORT_IDS.map(id=>TECH[id].icon)).size,9);
 for(const id of SUPPORT_IDS){const t=TECH[id];assert(t.cost>=180&&t.duration>=50000);const r=newRun(5);r.credits=99999;grant(r,...t.requires);assert(beginResearch(r,id).ok);advanceResearch(r,1);assert(!r.research.completed.includes(id));assert.equal(advanceResearch(r,t.duration/1000),id);assert(validState({...emptyState(),run:r}));}
});
test('casts require research, a live wave, a ready cooldown and no duplicate active summons',()=>{
 const {r,b}=arena();for(const id of ['wing','repair','shield','unknown','__proto__'])assert(!b.summonSupport(id));assert.deepEqual(r.support,{wing:0,repair:0,shield:0});
 grant(r,'wing_dispatch');assert(!b.summonSupport('wing'),'mid-wave research freezes until launch');r.status='dock';const next=new Battle(r);assert(next.summonSupport('wing'));assert.equal(r.support.wing,110000);assert(!next.summonSupport('wing'));r.support.wing=0;assert(!next.summonSupport('wing'),'living escorts cannot be stacked');next.ended=true;assert(!next.summonSupport('wing'));
});
test('fighters launch at rotated mounts, pursue enemies, deal damage, take hostile hits and never respawn',()=>{
 const {r,b}=arena('wing_dispatch');b.rotation.angle=Math.PI;assert(b.summonSupport('wing'));assert.equal(b.support.fighters.length,3);const home=b.position(r.modules[1]);assert.equal(b.support.fighters[0].x,home.x);
 const e=b.spawn('armor',360,280);e.hp=e.maxHp=100000;e.speed=0;tick(b,4);assert(b.support.fighters.every(f=>f.y<560));assert(e.hp<100000);assert(b.projectiles.some(p=>p.type==='drones'));
 const f=b.support.fighters[0],p={x:f.x,y:f.y,hostile:true,damage:1000,life:1};assert(b.support.intercept(p,{x:f.x-30,y:f.y}));assert.equal(f.hp,0);assert.equal(p.life,0);tick(b,.1);assert.equal(b.support.fighters.length,2);
 for(const fighter of b.support.fighters)b.support.hitFighter(fighter,1000);tick(b,2);assert.equal(b.support.fighters.length,0);assert(!b.summonSupport('wing'));assert.equal(r.modules[1].type,'pulse');
});
test('fighter upgrades are finite and enemy salvos can deliberately target living helpers',()=>{
 const {b}=arena('wing_ace');b.summonSupport('wing');assert.equal(b.support.fighters.length,4);assert(b.support.fighters.every(f=>f.hp===90));assert.equal(b.run.support.wing,90000);
 const e=b.spawn('bomber',100,300),f=b.support.fighters[0];f.x=180;f.y=350;const target=b.support.aimTarget(e);assert(target);b.random=()=>0;b.salvo(e);const p=b.projectiles.at(-1);assert(Math.abs(Math.atan2(p.vy,p.vx)-Math.atan2(target.y-e.y,target.x-e.x))<1e-9);
});
test('repair crews work over time, cool fires, clear jams and cap restored hull',()=>{
 const {r,b}=arena('repair_dispatch');assert(!b.summonSupport('repair'));assert.equal(r.support.repair,0);r.hull-=180;
 const heat=b.thermal.states.get('-1,0');heat.load=10;heat.heat=97.5;heat.burning=true;heat.fuse=1e9;b.doctrines.jammed.set('-1,0',5);b.summonSupport('repair');const initial=r.hull;assert.equal(r.hull,initial);assert(!b.summonSupport('repair'));
 tick(b,2);assert(r.hull>initial&&r.hull<initial+30);assert(!heat.burning);assert(!b.doctrines.jammed.has('-1,0'));tick(b,9);assert.equal(b.support.crew,null);assert(r.hull<=initial+90);assert(r.hull<=maxHull(r));assert(r.support.repair>90000);
});
test('reconstruction restores only one burned turret at level one and cannot replace empty sockets',()=>{
 const {r,b}=arena('repair_salvage');const m=r.modules[1];m.level=3;b.thermal.destroy(m,b.thermal.states.get('-1,0'));b.thermal.destroy(r.modules[2],b.thermal.states.get('1,0'));b.summonSupport('repair');tick(b,3);assert.equal(r.modules.filter(m=>m.type==='pulse').length,0);tick(b,9);
 assert.equal(r.modules.filter(m=>m.type==='pulse').length,1);assert.equal(r.modules.find(m=>m.type==='pulse').level,1);assert.equal(r.modules[3].type,null);assert.equal(b.thermal.destroyed,1);assert(validState({...emptyState(),run:{...clone(r),status:'dock'}}));
});
test('a temporary shield absorbs a finite damage budget, expires, and never shields the planet or fighters',()=>{
 const {r,b}=arena('shield_dispatch','wing_dispatch');b.summonSupport('shield');const hull=r.hull;b.damageHull(100);assert.equal(r.hull,hull);assert.equal(b.support.shield.capacity,80);b.damageHull(100);assert.equal(r.hull,hull-20);assert.equal(b.support.shield,null);assert(!b.summonSupport('shield'));
 const a=arena('shield_relay','wing_dispatch');a.b.summonSupport('shield');assert.equal(a.b.support.shield.capacity,270);a.b.summonSupport('wing');a.b.support.hitFighter(a.b.support.fighters[0],20);assert.equal(a.b.support.fighters[0].hp,40);a.b.damagePlanet(5);assert.equal(a.r.planet,95);tick(a.b,12.1);assert.equal(a.b.support.shield,null);assert(a.r.support.shield>60000);
});
test('cooldowns freeze with combat and carry across waves, settled saves and chosen conflict snapshots',()=>{
 const {r,b}=arena('wing_dispatch','shield_dispatch');const entry=clone(r);entry.status='dock';b.summonSupport('wing');b.summonSupport('shield');tick(b,5);const paused=clone(b.support.inspect());b.update(0);assert.deepEqual(b.support.inspect(),paused);
 b.plan=[];b.update(.05);assert.equal(r.status,'dock');assert.equal(r.wave,2);const saved={...emptyState(),run:clone(r)};assert(validState(saved));const restored=new Battle(migrateState(saved).run);assert.equal(restored.support.fighters.length,0);assert(!restored.summonSupport('wing'));assert(!restored.summonSupport('shield'));assert.deepEqual(restored.run.support,r.support);
 const old={...emptyState(),run:entry};assert.deepEqual(mergeRecords(saved,old).run.support,r.support);assert.deepEqual(mergeRecords(old,saved).run.support,entry.support);
 const restarted=new Battle(entry);assert(restarted.summonSupport('wing'),'wave-entry retry restores the complete entry loadout and availability, without combat rewards');
});
test('version six migrates old saves, bounds three cooldowns, and blocks unsupported research and downgrades',()=>{
 for(const version of [1,2,3,4,5]){const r=newRun(4);delete r.support;delete r.mode;delete r.difficulty;if(version===1)delete r.research;const old={...emptyState(),version,run:r};assert(validState(old));const s=migrateState(old);assert.equal(s.version,11);assert.deepEqual(s.run.support,{wing:0,repair:0,shield:0});assert(validState(s));assert(!canReplace(s,old));}
 const {r}=arena(...SUPPORT_IDS);r.status='dock';const valid={...emptyState(),run:r};assert(validState(valid));
 for(const [id,value]of [['wing',110001],['repair',105001],['shield',90001],['shield',-1],['wing',.5]]){const bad=clone(valid);bad.run.support[id]=value;assert(!validState(bad));}
 const bad=clone(valid);bad.run.support.secret=0;assert(!validState(bad));const old=clone(valid);old.version=5;delete old.run.support;delete old.run.mode;delete old.run.difficulty;assert(!validState(old));
 const locked={...emptyState(),run:newRun(7)};locked.run.support.wing=10;assert(!validState(locked));
});
test('difficulty budgets bounded summon potential at launch, not live charges, damage or casualties',()=>{
 const base=newRun(2),r=clone(base);grant(r,...SUPPORT_IDS);const plain=waveDifficulty(base),upgraded=waveDifficulty(r);assert(upgraded.fleet.summonImpact>0&&upgraded.fleet.summonImpact<60);assert(upgraded.adaptation>=plain.adaptation);assert(upgraded.fleet.summonImpact<4*15/.8);
 const b=new Battle(r),frozen=clone(b.difficulty);b.summonSupport('wing');b.summonSupport('shield');r.hull=20;r.support.repair=105000;for(const f of b.support.fighters)b.support.hitFighter(f,999);tick(b,1);assert.deepEqual(b.difficulty,frozen);assert.deepEqual(waveDifficulty(r),upgraded);
});
test('support action sequences remain deterministic and do not create infinite projectile or entity growth',()=>{
 const a=arena(...SUPPORT_IDS),b=arena(...SUPPORT_IDS);for(const x of [a,b]){x.r.hull-=120;x.b.summonSupport('wing');x.b.summonSupport('repair');x.b.summonSupport('shield');const e=x.b.spawn('bomber',360,270);e.hp=e.maxHp=1e6;}
 tick(a.b,30);tick(b.b,30);assert.deepEqual(a.b.support.inspect(),b.b.support.inspect());assert.deepEqual(a.r,b.r);assert(a.b.support.fighters.length<=4);assert(a.b.projectiles.length<260);
});

test('summons cannot carry a neglected two-gun station through a late campaign wave',()=>{
 const r=newRun(123);grant(r,'wing_dispatch','repair_dispatch','shield_dispatch');r.wave=21;r.cleared=20;const b=new Battle(r);
 for(let i=0;i<10000&&!b.ended;i++){if(b.enemies.length)for(const id of ['wing','repair','shield'])b.summonSupport(id);if(b.emp&&b.enemies.length>14)b.pulse();b.update(.05);}
 assert(b.ended);assert.equal(r.status,'lost');assert.equal(r.cleared,20);
});
