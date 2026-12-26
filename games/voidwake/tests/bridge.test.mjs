import {test} from 'node:test';
import assert from 'node:assert/strict';
import {newRun,available,load,command} from '../core.js';
import {applyPreset,currentPreset,nearby,nextTech} from '../bridge.js';

test('one-tap power orders keep life support and repairs powered, including a damaged reactor',()=>{
  for(const health of [0,20,50,100])for(const preset of ['balanced','explore','battle','repair']){
    const s=newRun(41);s.systems.reactor.health=health;
    assert(applyPreset(s,preset));assert(load(s)<=available(s));
    assert(s.systems.support.power>=2);assert(s.systems.workshop.power>=1);
    assert(Object.values(s.systems).every(v=>v.power>=0&&v.power<=4));
    assert.notEqual(currentPreset(s),'custom');
    if(health===100)assert.equal(currentPreset(s),preset);
    if(preset==='repair')assert(s.hullRepair);
  }
});
test('changing power during travel and research keeps the exact expedition and resources',()=>{
  const s=newRun(73);command(s,'course',2);command(s,'research','alloy');
  const before=structuredClone({travel:s.travel,research:s.research,fuel:s.fuel,data:s.data,crew:s.crew,rng:s.rng});
  applyPreset(s,'battle');applyPreset(s,'explore');
  assert.deepEqual({travel:s.travel,research:s.research,fuel:s.fuel,data:s.data,crew:s.crew,rng:s.rng},before);
  assert.equal(s.systems.engines.power,4);assert.equal(s.systems.weapons.power,0);
  s.status='lost';assert.equal(applyPreset(s,'repair'),false);
});
test('nearby choices respect route range and surface fuel or avoid-hostile constraints',()=>{
  const s=newRun(1);assert.deepEqual(nearby(s).map(n=>n.id),[1,2,3,4]);
  s.fuel=0;assert(nearby(s).some(n=>n.id===2),'low fuel must still explain destinations');
  s.fuel=65;s.nodes[1].type='hostile';s.avoid=true;assert(nearby(s).some(n=>n.id===1));
  command(s,'course',2);assert.equal(nearby(s).length,0);
});
test('next upgrades expose discoveries and prerequisites without hiding unaffordable projects',()=>{
  const s=newRun(1);s.data=0;assert.equal(nextTech(s).length,5);assert(!nextTech(s).some(t=>t.id==='memory'));
  s.discoveries.push('echo');assert(nextTech(s).some(t=>t.id==='memory'));
  s.tech.push('alloy');assert(!nextTech(s).some(t=>t.id==='alloy'));assert(nextTech(s).some(t=>t.id==='drones'));
  s.tech.push('memory','zero','sentinel');assert(!nextTech(s).some(t=>t.id==='beacon'));
  s.tech.push('singularity');assert(nextTech(s).some(t=>t.id==='beacon'));
});
