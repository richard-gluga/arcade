import {test} from 'node:test';
import assert from 'node:assert/strict';
import {Controller,flightAxes} from '../controller.js';
const pad=(pressed=[],axes=[0,0],index=0)=>({index,connected:true,mapping:'standard',axes,buttons:Array.from({length:17},(_,i)=>({pressed:pressed.includes(i),value:pressed.includes(i)?1:0}))});
test('analog flight rejects drift and malformed values, keeps proportional speed and bounds diagonals',()=>{
  assert.deepEqual(flightAxes(.1,-.1),{x:0,z:0});assert.deepEqual(flightAxes(NaN,1),{x:0,z:0});
  const half=flightAxes(.6,0);assert.ok(Math.abs(half.x-.5)<1e-9);assert.equal(half.z,0);
  assert.ok(Math.abs(Math.hypot(...Object.values(flightAxes(1,1)))-1)<1e-9);
});
test('connecting and resuming require neutral controls before actions or movement',()=>{
  const c=new Controller();assert.deepEqual(c.sample([pad([0],[1,0])]).events,[]);
  c.sample([pad()]);assert.deepEqual(c.sample([pad([0],[.6,0])]).events,['confirm']);
  assert.deepEqual(c.sample([pad([0],[.6,0])]).events,[]);
  c.suspend();assert.equal(c.sample([pad([7],[1,0])]).x,0);assert.equal(c.sample([pad([7],[1,0])]).dash,false);
  c.sample([pad()]);assert.equal(c.sample([pad([7],[1,0])]).dash,true);
});
test('menus repeat navigation with delay; actions remain single presses',()=>{
  const c=new Controller();c.sample([pad()]);assert.deepEqual(c.sample([pad([13])]).events,['down']);
  assert.deepEqual(c.sample([pad([13])],.2).events,[]);assert.deepEqual(c.sample([pad([13])],.21).events,['down']);
  c.sample([pad()]);assert.deepEqual(c.sample([pad([3])]).events,['journal']);assert.deepEqual(c.sample([pad([3])],1).events,[]);
});
test('disconnect and controller replacement clear axes; unknown mappings stay inert',()=>{
  const c=new Controller();c.sample([pad()]);c.sample([pad([],[1,0])]);
  assert.equal(c.sample([]).disconnected,true);assert.equal(c.sample([]).disconnected,false);
  assert.equal(c.sample([{...pad(),mapping:''}]).connected,false);c.sample([pad()]);
  const replacement=c.sample([pad([0],[1,0],1)]);assert.equal(replacement.disconnected,true);assert.equal(replacement.x,0);assert.deepEqual(replacement.events,[]);
});
