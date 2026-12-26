import test from 'node:test';
import assert from 'node:assert/strict';
import {steps, validState, maxRepairs} from '../contract.js';
import {fresh, fit, next, settled, puzzle, village, clips, names, customers, friends} from '../jobs.js';
import {piece} from '../toys.js';
import {scene} from '../scenes.js';

test('the whole workshop loops with stable clues, one reward per repair and a coherent village',()=>{
  assert.equal(names.length,16);
  assert.equal(new Set(customers).size,friends.length);
  for (const seed of [0,17,147,1010,0xffffffff]) {
    let s=fresh(seed);
    for (let i=0;i<48;i++) {
      const job=i%steps.length;
      assert.equal(s.job,job);
      const prior=village(s);
      for (let step=0;step<steps[job];step++) {
        assert.ok(validState(s));
        assert.equal(s.repairs,i);
        assert.equal(next(s),s);
        assert.equal(s.step,step);
        const p=puzzle(s);
        assert.deepEqual(p,puzzle(JSON.parse(JSON.stringify(s))));
        assert.deepEqual(village(s),prior);
        assert.equal(p.plan.length,steps[job]);
        assert.equal(new Set(p.choices).size,p.choices.length);
        assert.ok(clips[p.cue] && clips['won'+job] && p.choices.includes(p.answer));
        if (p.choices.length===1) assert.equal(p.answer,'button');
        for (const name of p.choices) {
          assert.doesNotMatch(piece(name,job)+scene(p,name),/undefined|NaN|Infinity/);
        }
        assert.doesNotMatch(scene(p),/undefined|NaN|Infinity/);
        s=fit(s);
      }
      assert.ok(settled(s)&&validState(s));
      assert.equal(s.repairs,i+1);
      assert.equal(fit(s),s);
      assert.equal(village(s).length,Math.min(16,i+1));
      assert.deepEqual(village(s)[job],puzzle(s));
      assert.doesNotMatch(scene(puzzle(s)),/undefined|NaN|Infinity/);
      s=next(s);
    }
    assert.equal(s.job,0);
    assert.equal(s.repairs,48);
  }
});
test('a saturated repair record still allows a complete loop',()=>{
  let s={...fresh(31),repairs:maxRepairs};
  for (let i=0;i<16;i++) {
    while (!settled(s)) s=fit(s);
    assert.ok(validState(s));
    assert.equal(s.repairs,maxRepairs);
    s=next(s);
  }
  assert.equal(s.job,0);
});
test('each puzzle offers varied layouts or clues over successive village visits',()=>{
  for (let job=0;job<16;job++) {
    const rounds=Array.from({length:25},(_,i)=>puzzle({...fresh(37),job,repairs:i*16+job}));
    assert.ok(new Set(rounds.map(p=>p.plan.join()+p.choices.join())).size>=2);
    if ([2,4,9,11].includes(job)) for(const {plan} of rounds) assert.notEqual(plan[0],plan[1]);
  }
});
