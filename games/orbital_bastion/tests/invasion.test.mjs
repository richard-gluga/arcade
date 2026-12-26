import test from 'node:test';
import assert from 'node:assert/strict';
import {Battle,newRun,clone,wavePlan,BOSSES,bossForWave,position} from '../core.js';
import {LEVELS,CAMPAIGN_WAVES,interludeAfterWave,campaignProgress} from '../campaign.js';
import {emptyState,validState,migrateState,canReplace} from '../progress.js';
const tick=(b,seconds)=>{for(let i=0;i<Math.round(seconds/.05);i++)b.update(.05);};
function arena(wave=40){const r=newRun(901);r.wave=wave;r.cleared=wave-1;const b=new Battle(r);b.plan=[{type:'drone',time:99999,x:50}];return {r,b};}

test('eight fronts introduce distinct capitals, escort doctrines and bounded approach formations',()=>{
 assert.equal(CAMPAIGN_WAVES,40);assert.equal(LEVELS.length,8);assert.equal(new Set(LEVELS.map(l=>l.boss)).size,8);
 for(const level of LEVELS){assert.equal(bossForWave(level.last),level.boss);assert.equal(level.story.length,3);assert(level.tactics.length>50);}
 for(const [id,wave]of [['aegis',21],['blink',23],['disruptor',26],['leech',28],['vortex',31],['mirror',36]]){
  assert(wavePlan(wave).some(e=>e.type===id));assert(!wavePlan(wave-1).some(e=>e.type===id));
 }
 for(const level of LEVELS.slice(4)){
  const p=wavePlan(level.last);assert.deepEqual(p,wavePlan(level.last));assert(p.every(e=>e.x>=35&&e.x<=685));
  assert(p.filter(e=>!BOSSES.includes(e.type)).every(e=>level.roster.includes(e.type)));
 }
 assert.deepEqual([45,50,55,60,65,70,75,80].map(bossForWave),BOSSES);
});
test('shield networks cap at three living escorts and cannot inflate shields without bound',()=>{
 const {b}=arena(),weaver=b.spawn('aegis',360,180),capital=b.spawn('glacier',360,180),dead=b.spawn('drone',360,180);dead.hp=0;
 const escorts=[300,330,360,390].map(x=>b.spawn('armor',x,190));
 for(let i=0;i<50;i++)b.doctrines.shieldNetwork(weaver);
 assert.equal(escorts.filter(e=>e.shield>0).length,4); // Later pulses cover the previously unshielded escort.
 for(const e of escorts)assert(e.shield<=60*b.difficulty.shield);
 assert.equal(weaver.shield,weaver.baseShield);assert.equal(capital.shield,capital.baseShield);assert.equal(dead.shield,0);
 const links=b.effects.filter(f=>f.type==='repairLink');assert.equal(links.length,150);
});
test('phase jumps telegraph their destination and EMP interrupts before movement',()=>{
 const {b}=arena(23),e=b.spawn('blink',120,180);e.ability=0;e.speed=0;b.update(.05);assert.equal(e.charge.kind,'jump');const target=clone(e.charge.targets[0]);
 e.hp=e.maxHp=1e6;b.pulse();assert.equal(e.charge,null);assert.equal(e.x,120);e.slow=0;e.ability=0;b.update(.05);tick(b,1.2);assert.equal(e.x,target.x);assert.equal(e.y,target.y);
});
test('hardpoint jamming halves only marked weapon rates and expires on the combat clock',()=>{
 const {b,r}=arena(),e=b.spawn('disruptor',360,180);e.hp=e.maxHp=1e6;b.charge(e,'jam',1);const target=e.charge.targets[0];b.resolveCharge(e);
 const m=r.modules.find(m=>position(m).x===target.x&&position(m).y===target.y);assert.equal(b.doctrines.rate(m),.5);assert.equal(b.doctrines.rate(r.modules[0]),1);
 const frozen=clone([...b.doctrines.jammed]);b.update(0);assert.deepEqual([...b.doctrines.jammed],frozen);
 b.doctrines.update(4.1);assert.equal(b.doctrines.rate(m),1);
 b.charge(e,'jam',1);b.pulse();assert.equal(e.charge,null);assert.equal(b.doctrines.jammed.size,0);
});
test('siphons consume barrier before planet shield, heal only actual stolen energy and respect hull limits',()=>{
 const {b,r}=arena(),e=b.spawn('leech',360,180);e.hp=e.maxHp-100;b.barrier=80;
 b.charge(e,'siphon',1);b.resolveCharge(e);assert.equal(b.barrier,56);assert.equal(r.planet,100);assert.equal(e.hp,e.maxHp-76);
 b.barrier=0;b.charge(e,'siphon',1);b.resolveCharge(e);assert.equal(r.planet,97);assert.equal(e.hp,e.maxHp-52);
 e.hp=e.maxHp-1;b.charge(e,'siphon',1);b.resolveCharge(e);assert.equal(e.hp,e.maxHp);
});
test('vortex fields bend a friendly round once without converting it into hostile fire',()=>{
 const {b}=arena();b.spawn('vortex',360,200);const p={x:380,y:230,vx:0,vy:-300,hostile:false};b.doctrines.deflect(p);
 assert(p.deflected);assert(p.vx!==0);assert.equal(p.hostile,false);const once=clone(p);b.doctrines.deflect(p);assert.deepEqual(p,once);
 const hostile={x:380,y:230,vx:0,vy:100,hostile:true};b.doctrines.deflect(hostile);assert(!hostile.deflected);
});
test('Prism Mantles alternate real kinetic and energy resistance with readable phases',()=>{
 const {b}=arena(),e=b.spawn('mirror',360,180);e.hp=e.maxHp=1e6;e.t=0;
 b.hurt(e,100,'beam');assert.equal(e.hp,1e6-35);b.hurt(e,100,'rail');assert.equal(e.hp,1e6-135);
 e.t=3;b.hurt(e,100,'rail');assert.equal(e.hp,1e6-170);b.hurt(e,100,'beam');assert.equal(e.hp,1e6-270);
});
test('new capitals enter phase two, use their own abilities, and bound reinforcements',()=>{
 for(const type of ['glacier','tempest','maw','nexus']){
  const {b}=arena(),e=b.spawn(type,360,250);e.hp=e.maxHp*.49;e.ability=0;e.shot=99;e.speed=0;b.update(.05);assert.equal(e.stage,2);
  if(type==='glacier'){for(let i=0;i<50;i++){e.ability=0;b.doctrines.advance(e);}assert(b.enemies.filter(v=>v.owner===e.id).length<=8);}
  else{assert.equal(e.charge.kind,type==='maw'?'siphon':'jam');b.pulse();assert.equal(e.charge,null);}
 }
});
test('Crown cycles between jamming, direct beams and phase-two siphons',()=>{
 const {b}=arena(),e=b.spawn('nexus',360,250);e.stage=2;const kinds=[];
 for(let i=0;i<6;i++){e.ability=0;e.charge=null;b.doctrines.advance(e);kinds.push(e.charge.kind);}
 assert.deepEqual(kinds,['jam','beam','siphon','beam','jam','siphon']);assert(b.enemies.filter(v=>v.owner===e.id).length<=6);
});
test('old twenty-wave victories resume at the fifth front without rewards or losing station investment',()=>{
 for(const version of [1,2,3,4]){
  const r=newRun(7);r.wave=20;r.cleared=20;r.status='won';r.credits=734;r.score=12400;if(version===1)delete r.research;
  delete r.support;delete r.mode;delete r.difficulty;const old={...emptyState(),version,records:{score:15000,waves:20},run:r};assert(validState(old));const s=migrateState(old);
  assert.equal(s.version,11);assert.equal(s.run.wave,21);assert.equal(s.run.status,'dock');assert.equal(s.run.cleared,20);assert.equal(s.run.credits,734);assert.deepEqual(s.run.modules,r.modules);assert.deepEqual(s.records,old.records);assert(validState(s));assert(!canReplace(s,old));assert.equal(interludeAfterWave(s.run).id,'aurora');
 }
});
test('forty-wave settlement, endless continuation and historical final saves remain coherent',()=>{
 const {b,r}=arena(40);b.plan=[];b.update(.05);assert.equal(r.status,'won');assert.equal(r.cleared,40);assert.equal(interludeAfterWave(r).id,'epilogue');assert(validState({...emptyState(),run:r}));assert(!validState({...emptyState(),version:4,run:r}));
 r.status='dock';r.wave=41;assert.equal(campaignProgress(r).endless,true);assert(validState({...emptyState(),run:r}));
 const old=clone(r);old.wave=99;old.cleared=99;old.status='won';delete old.support;delete old.mode;delete old.difficulty;assert.deepEqual(migrateState({...emptyState(),version:4,run:old}).run,{...old,mode:'campaign',difficulty:'normal',wave:100,status:'dock',support:{wing:0,repair:0,shield:0}});
 const invalid=clone(r);invalid.wave=20;invalid.cleared=20;invalid.status='won';assert(!validState({...emptyState(),run:invalid}));
});
