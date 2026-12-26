import test from 'node:test';
import assert from 'node:assert/strict';
import {R,DT,rack,ball,step,strike,simulate,createSimulation,cloneBalls,moving,evaluateShot,legalTargets,canPlace,aiShot} from '../physics.js';

test('rack contains every ball, has no overlaps, and 8 is at the center',()=>{
  const balls=rack();assert.equal(balls.length,16);assert.deepEqual(balls.map(b=>b.id),Array.from({length:16},(_,i)=>i));
  for(const a of balls)for(const b of balls)if(a!==b)assert.ok(Math.hypot(a.x-b.x,a.z-b.z)>=2*R-.00001);
  assert.equal(balls[8].z,0);
});
test('head-on collisions transfer velocity and report first contact',()=>{
  const balls=[ball(0,-.2,.2),ball(1,.2,.2)];strike(balls,0,.1);let events=[];
  for(let i=0;i<120;i++)step(balls,DT,events);
  assert.ok(balls[1].vx>.5);assert.ok(balls[0].vx<.1);assert.ok(events.some(e=>e.type==='hit'&&e.a===0&&e.b===1));
});
test('prediction uses precisely the same trajectory as a real shot',()=>{
  const balls=rack(),prediction=simulate(balls,.13,.7,.5,-.5),actual=cloneBalls(balls),events=[];
  strike(actual,.13,.7,.5,-.5);
  for(let i=0;i<16/DT;i++){step(actual,DT,events);if(!moving(actual))break;}
  assert.deepEqual(actual,prediction.balls);assert.deepEqual(events,prediction.events);
  assert.deepEqual(balls,rack(),'prediction does not mutate live balls');
});
test('yielding prediction in chunks preserves the exact result and live table',()=>{
  const balls=rack();
  for(const [angle,power,side,roll] of [[0,.8,0,0],[.35,.35,.7,-.5],[-1.2,.95,-.5,.5]]){
    const expected=simulate(balls,angle,power,side,roll),job=createSimulation(balls,angle,power,side,roll);
    while(!job.advance(48)){}
    assert.deepEqual(job.result,expected);
  }
  assert.deepEqual(balls,rack());
});
test('side spin changes cushion departure, and backspin draws after contact',()=>{
  const right=simulate([ball(0,-.7,0)],.6,.3,1,0),left=simulate([ball(0,-.7,0)],.6,.3,-1,0);
  assert.ok(right.events.some(e=>e.type==='rail'));assert.ok(Math.hypot(right.balls[0].x-left.balls[0].x,right.balls[0].z-left.balls[0].z)>.05);
  const setup=[ball(0,-.3,.1),ball(1,.1,.1)];
  const follow=simulate(setup,0,.22,0,1,.8),draw=simulate(setup,0,.22,0,-1,.8);
  assert.ok(follow.balls[0].x>draw.balls[0].x+.1);
});
test('power changes travel distance and pockets remove balls',()=>{
  const soft=simulate([ball(0,-.8,.3)],0,.05),hard=simulate([ball(0,-.8,.3)],0,.2);
  assert.ok(hard.paths.get(0).length>soft.paths.get(0).length);
  const p=simulate([ball(0,0,0)],-Math.PI/2,.2);assert.equal(p.balls[0].active,false);assert.ok(p.events.some(e=>e.type==='pot'&&e.id===0));
});
const hit=id=>({type:'hit',a:0,b:id}),pot=id=>({type:'pot',id}),rail=id=>({type:'rail',id});
test('casual 8-ball claims groups and respects legal continuation',()=>{
  const result=evaluateShot({balls:rack(),events:[hit(3),pot(3)],group:null,targets:[1,2,3,9],isBreak:false});
  assert.equal(result.group,'solids');assert.equal(result.keepTurn,true);assert.equal(result.foul,null);
  const open=evaluateShot({balls:rack(),events:[hit(3),pot(3)],group:null,targets:[3],isBreak:true});assert.equal(open.group,null);
});
test('scratch, wrong contact, no contact, and no cushion are fouls',()=>{
  for(const events of [[hit(1),pot(0)],[hit(9),rail(9)],[],[hit(1)]]){
    const result=evaluateShot({balls:rack(),events,group:'solids',targets:[1,2],isBreak:false});assert.ok(result.foul);assert.equal(result.keepTurn,false);
  }
});
test('8-ball wins only after clearing group without scratching',()=>{
  const base={balls:rack(),events:[hit(8),pot(8)],group:'solids',targets:[8],isBreak:false};
  assert.equal(evaluateShot(base).winner,'shooter');
  assert.equal(evaluateShot({...base,targets:[1,2]}).winner,'opponent');
  assert.equal(evaluateShot({...base,events:[hit(8),pot(8),pot(0)]}).winner,'opponent');
  assert.equal(evaluateShot({...base,isBreak:true}).rerack,true);
});
test('ball in hand rejects overlaps, edges, and pocket mouths',()=>{
  assert.ok(canPlace(rack(),-1.1,.4));assert.equal(canPlace(rack(),.92,0),false);assert.equal(canPlace(rack(),2,0),false);assert.equal(canPlace(rack(),0,.93),false);
});
test('AI can identify and execute a direct legal pocket shot',()=>{
  const balls=[ball(0,-1,0),ball(1,-.5,-.5),ball(8,1,.5)];
  const shot=aiShot(balls,'solids',1,()=>.5),result=simulate(balls,shot.angle,shot.power);
  assert.ok(result.events.some(e=>e.type==='pot'&&e.id===1));
  assert.deepEqual(legalTargets(result.balls,'solids').map(b=>b.id),[8]);
});
