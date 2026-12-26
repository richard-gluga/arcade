import test from 'node:test';
import assert from 'node:assert/strict';
import {createAction,advanceAction,actionPose,advanceGait} from '../animation.js';
import {Combat,freshProfile} from '../core.js';

test('every action contacts once, after anticipation and before recovery finishes',()=>{
  for(const reduced of [false,true])for(const action of ['attack','spark','fire','heal','potion','ether','guard','burst','overload','charge','flee','interrupt','anchor','ward','duet','stagger']){
    const clip=createAction({action,reduced});assert(clip.impact>0&&clip.impact<clip.duration);
    assert.deepEqual(advanceAction(clip,clip.impact*.8),{impact:false,done:false});
    const frozen=structuredClone(clip);for(let i=0;i<50;i++)advanceAction(clip,0);assert.deepEqual(clip,frozen,'pausing holds the exact pose and contact state');
    assert.equal(advanceAction(clip,clip.impact*.21).impact,true);
    assert.deepEqual(advanceAction(clip,10),{impact:false,done:true});assert.equal(actionPose(clip).drive,0);
    assert.equal(advanceAction(clip,10).impact,false,'late frames never duplicate damage or supplies');
  }
});
test('large frame steps still emit exactly one contact; reduced motion retains timing semantics',()=>{
  const regular=createAction({action:'burst'}),reduced=createAction({action:'burst',reduced:true});
  assert(reduced.duration<regular.duration);assert.deepEqual(advanceAction(reduced,10),{impact:true,done:true});
  assert.equal(actionPose(reduced).drive,0);assert.equal(actionPose(reduced).lift,0);assert.equal(actionPose(reduced).lean,0);
});
test('walking uses travelled distance and ignores paused frames and scene teleports',()=>{
  let gait=advanceGait(null,100,100,false,.016);gait=advanceGait(gait,121,100,true,.016);assert.equal(gait.distance,21);
  const frozen=structuredClone(gait);advanceGait(gait,121,100,false,0);assert.deepEqual(gait,frozen);
  advanceGait(gait,121,100,true,.016);assert.equal(gait.distance,21,'blocked movement must not advance the feet');
  advanceGait(gait,900,900,true,.016);assert.equal(gait.distance,21,'teleports cannot emit hundreds of footsteps');
});
test('the enemy hits its telegraphed target, with guard and fallback still respected',()=>{
  const b=new Combat({...freshProfile(),quest:1},{variant:1,random:()=>0});b.act('guard');b.act('guard');
  const hp=b.heroes.map(h=>h.hp);b.enemyStep(1);assert.equal(b.heroes[0].hp,hp[0]);assert.equal(b.heroes[1].hp,hp[1]-7);assert.equal(b.events[0].target,1);assert(b.events[0].guarded);
  b.phase='enemy';b.enemyIndex=0;b.heroes[1].hp=0;b.enemyStep(1);assert.equal(b.events[0].target,0,'a fallen target cannot be attacked');
});
