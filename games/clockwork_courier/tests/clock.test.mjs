import test from 'node:test';
import assert from 'node:assert/strict';
import {SimulationClock} from '../clock.js';
test('frames and background timers share elapsed time without double simulation',()=>{
 const c=new SimulationClock(0);c.sync(true,1,0);let ticks=0;const step=()=>{ticks++;};for(const now of [16,50,100,250,250,500,750,1000])c.advance(now,true,1,step);assert.equal(ticks,20);c.advance(999,true,1,step);c.advance(1050,true,1,step);assert.equal(ticks,21);
});
test('a throttled background wake catches up in bounded batches and stops at a weekly choice',()=>{
 const c=new SimulationClock(0);c.sync(true,1,0);let elapsed=0;const step=dt=>{elapsed+=dt;return elapsed<25-1e-6;};c.advance(60000,true,1,step);assert(Math.abs(elapsed-10)<1e-6);assert(c.pending>49);c.advance(60000,true,1,step);assert(Math.abs(elapsed-20)<1e-6);c.advance(60000,true,1,step);assert(Math.abs(elapsed-25)<1e-6);assert.equal(c.running,false);assert.equal(c.pending,0);
});
test('manual/menu pauses and reopened pages discard paused time, while speed remains correct',()=>{
 const c=new SimulationClock(0);c.sync(true,1,0);let ticks=0;const step=()=>{ticks++;};c.advance(1000,true,1,step);c.sync(false,1,1000);c.advance(61000,false,1,step);c.sync(true,2,62000);c.advance(63000,true,2,step);assert.equal(ticks,60);c.sync(false,2,63000);c.sync(true,2,3600000);c.advance(3601000,true,2,step);assert.equal(ticks,100);
});
