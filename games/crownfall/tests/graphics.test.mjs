import test from 'node:test';
import assert from 'node:assert/strict';
import { T } from '../geometry.js';
import { figure } from '../figures.js';
import { formation, pose, swing } from '../formation.js';
import { autoResolution } from '../map.js';

test('Auto waits through transient hitches and gestures, then recovers in steps', () => {
  const auto = autoResolution();
  function frames(count, hz, dragging = false) {
    let changes = 0;
    for (let i = 0; i < count; i++) if (auto.sample(1 / hz, dragging)) changes++;
    return changes;
  }
  assert.equal(frames(1, 4), 0);
  assert.equal(frames(60, 60), 0);
  assert.equal(frames(100, 15, true), 0);
  assert.equal(auto.scale, 1);
  assert.equal(frames(36, 20), 1);
  assert.equal(auto.scale, 0.86);
  assert.equal(frames(100, 20), 1);
  assert.equal(auto.scale, 0.72);
  assert.equal(frames(239, 60), 0);
  assert.equal(frames(1, 60), 1);
  assert.equal(auto.scale, 0.86);
  assert.equal(frames(240, 60), 1);
  assert.equal(auto.scale, 1);
  frames(120, 20);
  auto.reset();
  assert.equal(auto.scale, 1);
});

test('Footfalls follow distance, including at different frame rates and when stopped', () => {
  function walk(steps) {
    const unit = figure(null, 'knight');
    for (let i = 0; i <= steps; i++) pose(unit, i / steps, 0, 0, i / steps, 1 / steps, true, 0, false, true);
    const traveled = unit.userData.stride;
    pose(unit, 1, 0, 0, 2, 1 / 2, false, 0, false, true);
    assert.equal(unit.userData.stride, traveled);
    assert(unit.userData.gait < 0.01);
    return traveled;
  }
  assert(walk(30) > 0);
  assert(Math.abs(walk(60) - walk(30)) < 1e-8);
});

test('Flight banks on the short turn across pi, lands gradually and respects reduced motion', () => {
  const unit = figure(null, 'wyrm');
  const state = unit.userData;
  pose(unit, 1, 2, Math.PI - 0.1, 0, 1 / 60, true, 0, false, true);
  assert.equal(state.bank, 0);
  pose(unit, 1, 1.9, -Math.PI + 0.1, 0.01, 1 / 60, true, 0, true, true);
  assert(state.bank < 0);
  assert(unit.rotation.y > Math.PI - 0.1 && unit.rotation.y < Math.PI + 0.1);
  assert(state.landing > 0 && state.landing < 1);
  const stride = state.stride;
  pose(unit, 1, 1.8, 0, 0.02, 1 / 60, true, 1, true, false);
  assert.equal(state.bank, 0);
  assert.equal(state.landing, 1);
  assert.equal(state.stride, stride);
  assert.equal(state.gait, 0);
});

test('Attack poses wind up, strike, then finish without jumping between phases', () => {
  const at = (elapsed) => swing(1.1 - elapsed, 1.1);
  assert(Math.abs(at(0)) < 1e-8);
  assert(at(0.1) < 0);
  assert.equal(at(0.24), 1);
  assert.equal(at(0.48), 0);
  for (const elapsed of [0.21 * 0.48, 0.24, 0.48])
    assert(Math.abs(at(elapsed - 1e-6) - at(elapsed + 1e-6)) < 0.00001);
});

test('A growing army shares draws, retains individual transforms and clears empty batches', () => {
  const scene = new T.Scene();
  const army = formation(scene);
  const units = Array.from({ length: 12 }, () => figure(null, 'paladin'));
  const draw = (count) => {
    army.begin();
    for (let i = 0; i < count; i++) {
      const unit = units[i];
      pose(unit, i, 0, 0.2, i, 1 / 60, true, 0, false, true);
      army.add(unit, i === 0);
    }
    army.submit();
  };
  draw(1);
  const single = scene.children.length;
  assert(single > 1);
  draw(units.length);
  assert.equal(scene.children.length, single);
  const parts = units[0].userData.parts;
  assert.equal(
    scene.children.reduce((sum, m) => sum + m.count, 0),
    parts.length * units.length,
  );
  for (const batch of scene.children) {
    assert(batch.isInstancedMesh && batch.visible);
    const last = new T.Matrix4();
    batch.getMatrixAt(batch.count - 1, last);
    assert(last.elements.every(Number.isFinite));
    assert(last.elements[12] > 10);
    if (batch.instanceColor) {
      const color = new T.Color();
      batch.getColorAt(0, color);
      assert.equal(color.getHex(), 0x8edbff);
      batch.getColorAt(batch.count - 1, color);
      assert.equal(color.getHex(), 0xffffff);
    }
  }
  draw(0);
  assert(scene.children.every((m) => !m.visible && m.count === 0));
});
