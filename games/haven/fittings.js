import * as T from './engine.js';

// A pose is applied in the room's frame before the player's scale, rotation
// and mirror. The saved flag is the end pose, never a playback timestamp.
const offset = new T.Matrix4(),
  pivot = new T.Matrix4(),
  result = new T.Matrix4(),
  color = new T.Color();
const fraction = (x) => Math.min(1, Math.max(0, x));
export function poseMatrix(motion, t, on) {
  const { type, x, z, delay } = motion;
  offset.identity();
  if (type === 'rotor') return offset.makeRotationY(on ? t * 6 : 0);
  if (type === 'door') {
    const u = fraction(t / 1.1);
    const angle = ((on ? u : 1 - u) * Math.PI) / 2;
    return offset
      .makeTranslation(0, 2.69, 3.32)
      .multiply(pivot.makeRotationX(angle))
      .multiply(pivot.makeTranslation(0, -2.69, -3.32));
  }
  if (!on) return offset;
  if (type === 'bowl') {
    const u = fraction(t / 1.77);
    return offset.makeTranslation(0.16 * Math.sin(u * Math.PI), 0, -10.45 * u);
  }
  if (type === 'pins') {
    const u = fraction((t - 1.54 - delay) / 0.31);
    offset.makeTranslation(
      x * (1 + 0.37 * u),
      0.205 + 0.17 * Math.sin(u * Math.PI) + 0.061 * u,
      z - 0.36 * u,
    );
    offset.multiply(pivot.makeRotationX(-u * 1.56));
    offset.multiply(pivot.makeRotationZ(x * 0.42 * u));
    offset.multiply(pivot.makeTranslation(-x, -0.205, -z));
  }
  return offset;
}
export function animateFittings(group, time = 0, startTimes) {
  const entries = group.userData.fittings;
  if (!entries) return;
  for (const entry of entries) {
    const { mesh, index, part, world, motion } = entry;
    const { on, type, phase } = motion;
    const age = Math.max(0, time - (startTimes?.get(mesh.userData.ids[index]) ?? -10));
    if (entry.still && age > 2) continue;
    if (type === 'pulse') {
      color.set(part.c).multiplyScalar(on ? 0.72 + 0.46 * Math.sin(time * 4.4 - phase) : 0.24);
      mesh.setColorAt(index, color);
      mesh.instanceColor.needsUpdate = true;
      entry.still = !on;
    } else {
      const local = poseMatrix(motion, type === 'rotor' ? time : age, on);
      result.multiplyMatrices(world, local).multiply(part.m);
      if (world.determinant() < 0) for (let q = 0; q < 3; q++) result.elements[q] *= -1;
      mesh.setMatrixAt(index, result);
      mesh.instanceMatrix.needsUpdate = true;
      mesh.boundingSphere = null;
      entry.still = age > 2 && !(type === 'rotor' && on);
    }
  }
}
