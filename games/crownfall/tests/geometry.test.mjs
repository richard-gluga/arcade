import test from 'node:test';
import assert from 'node:assert/strict';
import { T, release } from '../geometry.js';
import { castle } from '../architecture.js';
import { figure, ship } from '../figures.js';
import { kinds, lands } from '../contract.js';
import { landscape } from '../landscape.js';
import { foes } from '../siege.js';

function checkMesh(model) {
  const bounds = new T.Box3().setFromObject(model);
  const size = bounds.getSize(new T.Vector3()).toArray();
  assert(
    size.every((side) => Number.isFinite(side) && side > 0 && side < 6),
    String(size),
  );
  model.traverse((obj) => {
    assert(obj.matrixWorld.elements.every(Number.isFinite));
    if (!obj.isMesh) return;
    const geometry = obj.geometry;
    assert(geometry.attributes.position.count > 0);
    assert(geometry.attributes.normal.array.every(Number.isFinite));
  });
  release(model);
}

test('all structures have finite geometry across upgrades, connected walls and castle designs', () => {
  const scene = new T.Scene();
  for (const kind of kinds)
    for (let level = 1; level <= 3; level++) {
      const b = { kind, level, pos: 86 };
      const model = castle(scene, b, level === 1 ? 0 : 15, level - 1, false, kind === 'moat' && level === 2);
      model.userData.update(2, true, { x: 2, y: 5, age: 0.18 }, true);
      checkMesh(model);
    }
  assert.equal(scene.children.length, 0);
});
test('enemies, heroes, villagers and ships have finite animated poses', () => {
  const scene = new T.Scene();
  for (const id of [
    ...Object.keys(foes),
    'worker',
    'guard',
    'knight',
    'paladin',
    'ranger',
    'mage',
    'necro',
  ]) {
    const model = figure(scene, id);
    model.userData.animate(2, 1, 0.9, false);
    checkMesh(model);
  }
  checkMesh(ship(scene));
});
test('each landscape has a height mesh and instanced scenery that can be unloaded', () => {
  const scene = new T.Scene();
  for (const land of lands) {
    const world = landscape(scene, land, true);
    world.animate(4, null);
    const children = world.staticRoot.children;
    assert(children.some((mesh) => mesh.isInstancedMesh && mesh.count > 0));
    const floor = children.find((o) => o.geometry?.attributes.strata);
    assert(floor.geometry.attributes.position.array.every(Number.isFinite), land);
    let disposed = false;
    floor.material.map.addEventListener('dispose', () => (disposed = true));
    release(world.root);
    assert(disposed && !scene.children.length);
  }
});
