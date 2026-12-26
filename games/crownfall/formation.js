import { T, paint, clamp } from './geometry.js';

// The pose stays hierarchical. Identical moving parts share one draw call
// across the army, including a shared batch for their ground contact shadows.
export function formation(scene) {
  const batches = new Map();
  const armour = paint.clone();
  armour.shininess = 35;
  armour.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <lights_phong_fragment>',
        `
      #include <lights_phong_fragment>
      float metal = smoothstep(.46,.8,max(diffuseColor.r,diffuseColor.b));
      material.specularColor=mix(vec3(.012), vec3(.52,.42,.28),metal);
      `,
      )
      .replace(
        '#include <opaque_fragment>',
        `
        float edge = 1. - max(0.,dot(normal,normalize(vViewPosition)));
        outgoingLight+=vec3(.14,.22,.32)*edge*edge*(.4+.6*metal);
        #include <opaque_fragment>
      `,
      );
  };
  const color = new T.Color();
  function batchFor(part) {
    const geo = part.geometry;
    let batch = batches.get(geo);
    if (batch && batch.count < batch.instanceMatrix.count) return batch;
    const capacity = batch ? batch.count * 2 : 8;
    const skin = part.material === paint;
    const mesh = new T.InstancedMesh(geo, skin ? armour : part.material, capacity);
    mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    mesh.count = 0;
    mesh.frustumCulled = false;
    mesh.receiveShadow = skin;
    if (skin) {
      mesh.setColorAt(0, color);
      mesh.instanceColor.setUsage(T.DynamicDrawUsage);
    }
    if (batch) {
      mesh.count = batch.count;
      mesh.instanceMatrix.array.set(batch.instanceMatrix.array);
      if (skin) mesh.instanceColor.array.set(batch.instanceColor.array);
      batch.removeFromParent();
      batch.dispose();
    }
    batches.set(geo, mesh);
    scene.add(mesh);
    return mesh;
  }
  return {
    begin() {
      for (const m of batches.values()) m.count = 0;
    },
    add(root, chilled) {
      if (!root.userData.parts) {
        const parts = [];
        root.traverse((o) => {
          if (!o.isMesh) return;
          parts.push(o);
          // Exclude the original meshes while keeping child lights in the scene.
          o.layers.disableAll();
        });
        root.userData.parts = parts;
      }
      root.updateMatrixWorld();
      color.set(chilled ? 0x8edbff : 0xffffff);
      for (const part of root.userData.parts) {
        const batch = batchFor(part);
        batch.setMatrixAt(batch.count, part.matrixWorld);
        if (batch.instanceColor) batch.setColorAt(batch.count, color);
        batch.count++;
      }
    },
    submit() {
      for (const m of batches.values()) {
        m.visible = m.count > 0;
        if (!m.visible) continue;
        m.instanceMatrix.needsUpdate = true;
        if (m.instanceColor) m.instanceColor.needsUpdate = true;
      }
    },
  };
}

// Travel, rather than elapsed time, drives footfall. Use the shortest turn
// across the angle wrap and bank flying creatures as they change heading.
export function pose(obj, x, z, angle, t, dt, moving, attack, landed, motion) {
  const state = obj.userData;
  const fresh = state.stride === undefined;
  const distance = fresh ? 0 : Math.hypot(x - obj.position.x, z - obj.position.z);
  const turn = angle - obj.rotation.y;
  const delta = Math.atan2(Math.sin(turn), Math.cos(turn));
  const blend = fresh || !motion ? 1 : 1 - Math.exp(-dt * 15);
  obj.rotation.y += delta * blend;
  const speed = moving && (distance > 0.0001 || fresh) && motion ? 1 : 0;
  state.gait = (state.gait || 0) * (1 - blend) + speed * blend;
  state.bank = fresh || !motion ? 0 : state.bank * (1 - blend) + clamp(-delta, -0.48, 0.48) * blend;
  state.stride = (state.stride ?? t) + (motion ? (distance * 10.8) / state.size : 0);
  state.landing ??= Number(landed);
  state.landing += (Number(landed) - state.landing) * blend;
  obj.position.set(x, 0, z);
  state.animate(t, state.gait, motion ? attack : 0, landed, state.stride, state.bank, state.landing);
}

export function swing(remaining, duration) {
  const progress = clamp((duration - remaining) / 0.48, 0, 1);
  // A short backswing, a quick strike and a longer follow-through.
  if (progress < 0.21) return -0.31 * Math.sin(progress * 7.48);
  if (progress < 0.5) return -0.31 + 1.31 * T.MathUtils.smoothstep(progress, 0.21, 0.5);
  return 1 - T.MathUtils.smoothstep(progress, 0.5, 1);
}
