import test from 'node:test';
import assert from 'node:assert/strict';
import { Game } from '../core.js';
const near = (a, b) => assert(Math.abs(a-b) < 1e-7, `${a} ≈ ${b}`);
const wrap = (value, span) => ((value % span) + span) % span;
const arena = () => {
  const g = new Game(() => {}, 1234); g.start(); g.remaining = 1; g.spawnClock = 1e9;
  g.enemies = []; g.pickups = []; g.encounter = null; g.ship.angle = 0;
  return g;
};
test('coasting retains velocity and travels the expected distance without any thrust', () => {
  const g = arena(); Object.assign(g.ship, { x: 200, y: 200, vx: 137, vy: -82 });
  for (let i=0; i<360; i++) g.update(1/120, { auto: false });
  assert.equal(g.ship.vx, 137); assert.equal(g.ship.vy, -82);
  near(g.ship.x, wrap(200+137*3, g.width)); near(g.ship.y, wrap(200-82*3, g.height));
  assert.equal(g.ship.thrust, 0);
});
test('left/right rotation changes heading without redirecting inertia or adding acceleration', () => {
  const g = arena(); Object.assign(g.ship, { vx: 120, vy: -55 });
  for (let i=0; i<10; i++) g.update(.05, { rotate: 1 });
  near(g.ship.angle, 1.85); assert.equal(g.ship.vx, 120); assert.equal(g.ship.vy, -55);
  for (let i=0; i<10; i++) g.update(.05, { rotate: -1 });
  near(g.ship.angle, 0); assert.equal(g.ship.vx, 120); assert.equal(g.ship.vy, -55);
});
test('forward/reverse thrust adds signed acceleration along heading to existing velocity', () => {
  const g = arena(); Object.assign(g.ship, { angle: Math.PI/3, vx: 120, vy: -45 });
  g.update(.05, { thrust: 1 }); near(g.ship.vx, 127.5); near(g.ship.vy, -45 + Math.sin(Math.PI/3)*15);
  g.update(.05, { thrust: -1 }); near(g.ship.vx, 120); near(g.ship.vy, -45); assert.equal(g.ship.thrust, -1);
  g.ship.angle = Math.PI/2; g.update(.05, { thrust: 1 }); near(g.ship.vx, 120); near(g.ship.vy, -30);
});
test('counter-thrust slows, stops and reverses motion instead of acting as an instant brake', () => {
  const g = arena(); g.ship.vx = 60;
  g.update(.05, { thrust: -1 }); near(g.ship.vx, 45);
  for (let i=0; i<3; i++) g.update(.05, { thrust: -1 }); near(g.ship.vx, 0);
  for (let i=0; i<4; i++) g.update(.05, { thrust: -1 }); near(g.ship.vx, -60);
  g.update(.05); near(g.ship.vx, -60);
});
test('analog thrust has proportional acceleration and combined controls stay bounded', () => {
  const analog = arena(); analog.update(.05, { thrust: .25 }); near(analog.ship.vx, 3.75);
  const a = arena(), b = arena(); a.update(.05, { thrust: 1, rotate: -1 }); b.update(.05, { thrust: 5, rotate: -5 });
  assert.deepEqual(b.ship, a.ship);
});
test('all four edges, corners and high-speed crossings preserve velocity and orientation', () => {
  for (const [x,y,vx,vy] of [[1199,300,100,0],[1,300,-100,0],[400,719,0,100],[400,1,0,-100],[1199,719,100,100],[1,1,-100,-100],[1,1,-120000,-72000]]) {
    const g = arena(); Object.assign(g.ship, { x,y,vx,vy,angle:.73 }); g.update(.05, { auto:false });
    near(g.ship.x, wrap(x+vx*.05,g.width)); near(g.ship.y,wrap(y+vy*.05,g.height));
    assert.equal(g.ship.vx,vx); assert.equal(g.ship.vy,vy); assert.equal(g.ship.angle,.73);
    assert.equal(g.ship.hull,5); assert.equal(g.score,0);
  }
});
test('dash adds a forward impulse and preserves crosswise drift after its immunity ends', () => {
  const g = arena(); Object.assign(g.ship, { vx:60,vy:80 }); assert(g.dash());
  near(g.ship.vx,580); near(g.ship.vy,80);
  for(let i=0;i<60;i++) g.update(1/60,{auto:false});
  assert.equal(g.ship.dash,0); near(g.ship.vx,580); near(g.ship.vy,80);
});
test('cannon shots inherit the ship velocity while firing along its heading', () => {
  const g=arena(); Object.assign(g.ship,{angle:Math.PI/2,vx:420,vy:-120}); g.fire();
  const bullet=g.bullets[0]; near(bullet.vx,420); near(bullet.vy,600); near(bullet.angle,Math.PI/2);
});
