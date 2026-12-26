import test from 'node:test';
import assert from 'node:assert/strict';
import '../bullet-time.js';
const Focus=globalThis.StrikeBulletTime;
const near=(a,b)=>assert(Math.abs(a-b)<1e-8,`${a} != ${b}`);
test('four real seconds of focus slow combat strongly while retaining responsive steering',()=>{
 const f=new Focus();const t=f.advance(1,true);near(t.world,.18);near(t.pilot,.6);near(f.charge,3);assert(f.active);
 const end=f.advance(3,true);near(end.world,.54);near(end.pilot,1.8);near(f.charge,0);assert(!f.active);assert(f.blocked);
});
test('recharge takes twelve regular seconds and holding an exhausted key cannot reactivate',()=>{
 const f=new Focus();f.advance(4,true);const t=f.advance(6,true);near(t.world,6);near(f.charge,2);assert(!f.active);
 f.advance(6,true);near(f.charge,4);assert(!f.active);f.advance(0,false);f.advance(.1,true);assert(f.active);near(f.charge,3.9);
});
test('partial depletion frames split both clocks and only normal time recharges',()=>{
 const f=new Focus();f.advance(3.9,true);const t=f.advance(.4,true);near(t.world,.1*.18+.3);near(t.pilot,.1*.6+.3);near(f.charge,.1);assert(!f.active);
 f.advance(0,false);f.advance(.2,true);assert(!f.active);assert(f.blocked);f.advance(2,true);assert(!f.active);f.advance(0,false);f.advance(.1,true);assert(f.active);
});
test('energy and clocks are independent of frame rate, with no recharge while active',()=>{
 for(const fps of [20,30,60,120]){const f=new Focus();let world=0,pilot=0;for(let i=0;i<fps*3;i++){const t=f.advance(1/fps,true);world+=t.world;pilot+=t.pilot;}near(f.charge,1);near(world,.54);near(pilot,1.8);for(let i=0;i<fps*9;i++)f.advance(1/fps,false);near(f.charge,4);}
});
test('cancellation removes visual state without granting energy, and reduced motion removes easing',()=>{
 const f=new Focus();f.advance(1,true);assert(f.visual>.99);f.cancel();assert(!f.active);assert.equal(f.visual,0);near(f.charge,3);
 f.advance(0,true,true);assert.equal(f.visual,1);f.advance(0,false,true);assert.equal(f.visual,0);near(f.charge,3);
});
