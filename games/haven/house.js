import * as T from './engine.js';
import { transform, kit, batch, discard } from './kit.js';
import { partsFor } from './finishes.js';
import { worldPiece } from './design.js';
import { createLife } from './life.js';
import { cast } from './characters.js';
import { inDoor } from './walk.js';
import { members } from './residents.js';

// Automatic doors and screens are temporary poses of the existing pieces.
// They never edit the plot, change a user's switch setting or create undo steps.
export function createHousehold(scene, mats, reduced, player) {
  const life = createLife({ items: [] });
  let figures,
    doors = [],
    screens = [],
    lastTime = 0;
  function update(plot) {
    if (!life.reset(plot)) return;
    discard(figures?.group);
    figures = life.actors.length ? cast(members(plot), mats) : null;
    if (figures) scene.add(figures.group);
  }
  function setup(plot, objects, visible) {
    for (const screen of screens) discard(screen.group);
    screens = [];
    doors = [];
    const lookup = new Map();
    for (const { id, p } of life.map?.doors || []) {
      if (p.v & 1 || !visible(p)) continue;
      const dest = partsFor({ ...p, v: (p.v || 0) | 1 });
      const world = transform(worldPiece(plot, p));
      const door = { id, p, world, open: false, parts: [], dest };
      lookup.set(id, door);
      doors.push(door);
    }
    if (lookup.size)
      for (const mesh of objects.children) {
        if (!mesh.isInstancedMesh || mesh.userData.soft) continue;
        for (let i = 0; i < mesh.count; i++) {
          const door = lookup.get(mesh.userData.ids[i]);
          if (!door) continue;
          const part = mesh.userData.parts[i],
            end = door.dest.find((q) => q.part === part);
          if (!end) continue;
          const closed = new T.Matrix4(),
            opened = new T.Matrix4().multiplyMatrices(door.world, end.m);
          if (door.world.determinant() < 0) for (let k = 0; k < 3; k++) opened.elements[k] *= -1;
          mesh.getMatrixAt(i, closed);
          if (!closed.elements.every((v, j) => Math.abs(v - opened.elements[j]) < 0.00001))
            door.parts.push({ mesh, i, closed, opened });
        }
      }
    plot.items.forEach((p, id) => {
      if (p.i !== 144 || !visible(p)) return;
      const k = kit(140);
      k.glow(0xe6a387, 0, 0.562, 0.058, 1.467, 0.793, 0.009);
      k.cyl(0xffdc81, 0.31, 0.687, 0.072, 0.22, 0.019, 0.22, Math.PI / 2);
      for (const [j, x] of [-0.402, 0, 0.4].entries())
        k.cone([0x496884, 0x365769, 0x4c6776][j], x, 0.472, 0.09, 0.655, j === 1 ? 0.48 : 0.33, 0.019);
      k.glow(0x409ab5, 0, 0.285, 0.102, 1.46, 0.222, 0.016);
      k.glow(0xffcc83, 0.291, 0.299, 0.122, 0.32, 0.021, 0.017);
      const group = batch([{ parts: k.parts, transform: transform(worldPiece(plot, p)) }], mats, {
        cast: false,
      });
      screens.push({ id, group, on: !!(p.v & 1) });
      scene.add(group);
    });
    draw();
  }
  function draw() {
    figures?.draw(life.actors, show, reduced);
    const visitor = player();
    for (const door of doors) {
      const { p } = door;
      const open =
        !!(visitor && inDoor(p, visitor)) ||
        life.actors.some(
          (a) => !a.hidden && a.f === p.f && Math.hypot(a.x - p.x / 100, a.z - p.z / 100) < 1.17,
        );
      if (open === door.open) continue;
      door.open = open;
      for (const { mesh, i, opened, closed } of door.parts) {
        mesh.setMatrixAt(i, open ? opened : closed);
        mesh.instanceMatrix.needsUpdate = true;
        mesh.boundingSphere = null;
      }
    }
    for (const screen of screens)
      screen.group.visible =
        screen.on || life.actors.some((a) => a.job?.screen === screen.id && a.phase === 'doing');
  }
  let show = () => true;
  return {
    life,
    update,
    hit: (ray) => figures?.hit(ray),
    held: (id) => doors.some((d) => d.id === id && d.open),
    greet(id, q, kind) {
      const result = life.greet(id, q, kind);
      if (result === true) draw();
      return result;
    },
    rebuild(plot, objects, visible, view) {
      show = view;
      setup(plot, objects, visible);
    },
    tick(dt, clock, weather) {
      if (!figures) return false;
      life.tick(dt, clock, weather);
      // Reduced motion keeps poses and interactions, without gait cycles.
      lastTime += dt;
      if (reduced && lastTime < 0.35) return false;
      lastTime = 0;
      draw();
      return true;
    },
  };
}
