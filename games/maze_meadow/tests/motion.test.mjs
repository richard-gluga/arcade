import test from 'node:test';
import assert from 'node:assert/strict';
import {MeadowMotion} from '../motion.js';
import {torchRay,lightPolygon} from '../night.js';

const setup=()=>{
  const maze={cols:3,rows:3,cells:[2,12,0,0,3,8,0,0,0]},run={position:0,night:{facing:1}},motion=new MeadowMotion();
  motion.sample(run,maze,0);return {maze,run,motion};
};
test('confirmed moves glide through intermediate positions and reach the next cell before held repeat',()=>{
  const {maze,run,motion}=setup();run.position=1;motion.move(run,maze,0,1);
  for(const time of [20,40,60,80,100,120]){const pose=motion.sample(run,maze,time);assert.ok(pose.x>.5&&pose.x<1.5);assert.equal(pose.y,.5);}
  assert.deepEqual(motion.sample(run,maze,140),{x:1.5,y:.5,angle:0});assert.equal(run.position,1);
});
test('rapid steps and reversals follow the confirmed passage corners, never a diagonal shortcut',()=>{
  const {maze,run,motion}=setup();
  for(const [from,to]of [[0,1],[1,4],[4,1]]){run.position=to;motion.move(run,maze,from,to);}
  for(let time=10;time<=400;time+=10){const p=motion.sample(run,maze,time);assert.ok(p.y===.5||p.x===1.5,'each frame lies on one of the passage segments');assert.ok(p.x>=.5&&p.x<=1.5&&p.y>=.5&&p.y<=1.5);}
  assert.deepEqual(motion.pose,{x:1.5,y:.5,angle:0});assert.equal(motion.path.length,0);
});
test('torch turns gradually by the shortest angle and retargets without jumping',()=>{
  const {maze,run,motion}=setup();run.night.facing=3;
  const a=motion.sample(run,maze,40).angle;assert.ok(a>0&&a<Math.PI);
  run.night.facing=0;const before=motion.pose.angle;motion.sample(run,maze,40);assert.equal(motion.pose.angle,before);
  for(const time of [80,120,160,200,240])motion.sample(run,maze,time);
  assert.equal(motion.pose.angle,-Math.PI/2);
  run.night.facing=3;const corner=motion.sample(run,maze,280).angle;assert.ok(corner<-Math.PI/2&&corner>-Math.PI,'up to left takes a quarter-turn');
});
test('pause freezes both animations and reduced motion or a restored run settles immediately',()=>{
  const {maze,run,motion}=setup();run.position=1;run.night.facing=2;motion.move(run,maze,0,1);
  motion.sample(run,maze,40);const paused={...motion.pose};motion.pause();
  assert.deepEqual(motion.sample(run,maze,1000,{active:false}),paused);
  assert.deepEqual(motion.sample(run,maze,2000),paused,'returning to the tab does not consume hidden time');
  const resumed=motion.sample(run,maze,2020);assert.ok(resumed.x>paused.x&&resumed.x<1.5);
  assert.deepEqual(motion.sample(run,maze,2040,{reduced:true}),{x:1.5,y:.5,angle:Math.PI/2});
  const restored={position:4,night:{facing:3}};assert.deepEqual(motion.sample(restored,maze,2060),{x:1.5,y:1.5,angle:Math.PI});assert.equal(motion.path.length,0);
});
test('moving torch rays use their fractional origin and intermediate heading',()=>{
  const maze={cols:4,rows:1,cells:[2,8,0,0]},run={position:1,night:{facing:1}},origin={x:.8,y:.5,angle:.2};
  const ray=torchRay(maze,run.position,0,4,origin);assert.ok(Math.abs(ray.wallDistance-1.2)<1e-6);assert.ok(Math.abs(ray.x-origin.x-ray.distance)<1e-6);
  const rays=lightPolygon(maze,run,4,.3,false,origin),middle=rays[Math.floor(rays.length/2)];assert.ok(Math.abs(Math.atan2(middle.y-origin.y,middle.x-origin.x)-origin.angle)<1e-6);
});
