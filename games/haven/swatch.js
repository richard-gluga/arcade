import * as T from './engine.js';
import { batch, discard, transform, materials } from './kit.js';
import { partsFor } from './finishes.js';

// A small independent orthographic camera keeps finishes and proportions
// visible while the player adjusts sliders, even behind a phone-sized dialog.
export function createSwatch() {
  const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(560, 260);
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-2, 2, 1, -1, 0.01, 100);
  const sun = new T.DirectionalLight(0xffe5c1, 2.1),
    mats = materials();
  sun.position.set(-4, 7, 6);
  scene.add(sun, new T.HemisphereLight(0xfffafa, 0xffdeba, 2));
  let group, last;
  function update(p) {
    const key = JSON.stringify([p.i, p.c, p.m, p.detail, p.l, p.v]);
    if (key !== last) {
      discard(group);
      group = batch([{ parts: partsFor(p).filter((node) => !['ao', 'halo'].includes(node.key)) }], mats);
      group.matrixAutoUpdate = false;
      scene.add(group);
      last = key;
    }
    group.matrix.copy(transform({ ...p, x: 0, y: 0, z: 0, f: 0 }));
    group.matrixWorldNeedsUpdate = true;
    const bounds = new T.Box3().setFromObject(group);
    const center = bounds.getCenter(new T.Vector3()),
      size = bounds.getSize(new T.Vector3());
    const h = Math.max(size.y, size.x * 0.59, size.z * 0.72) * 0.74;
    camera.position.set(14, 15, 27).add(center);
    camera.lookAt(center);
    camera.left = (-h * 560) / 260;
    camera.right = -camera.left;
    camera.top = h;
    camera.bottom = -h;
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
  }
  return { canvas: renderer.domElement, update };
}
