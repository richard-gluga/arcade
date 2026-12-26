import { T, group, fadeTexture, random } from './geometry.js';
import { col, row, maximum } from './contract.js';
import { heights } from './architecture.js';

const rng = random(971);
const shades = {
  bolt: 0x75ecff,
  fireball: 0xff691b,
  cannon: 0xff9c36,
  flame: 0xff7d1f,
  shatter: 0x62eaff,
  frost: 0x76caff,
  paladin: 0xffef97,
  ranger: 0x51f74a,
  necro: 0x8fff67,
  hit: 0xff4b25,
  rubble: 0xa08e7d,
  sweep: 0xf87c47,
  volley: 0xffdc94,
};
const instance = new T.Object3D();
function pool(parent, geometry, material, count) {
  const batch = new T.InstancedMesh(geometry, material, count);
  batch.frustumCulled = false;
  batch.count = 0;
  batch.instanceMatrix.setUsage(T.DynamicDrawUsage);
  parent.add(batch);
  const color = new T.Color();
  return {
    clear() {
      batch.count = 0;
    },
    add(c, x, y, z, w, h = w, d = w, rx = 0, ry = 0, rz = 0) {
      if (batch.count >= count) return;
      instance.position.set(x, y, z);
      instance.scale.set(w, h, d);
      instance.rotation.set(rx, ry, rz, 'YXZ');
      instance.updateMatrix();
      batch.setMatrixAt(batch.count, instance.matrix);
      batch.setColorAt(batch.count++, color.set(c));
    },
    submit() {
      batch.visible = batch.count > 0;
      if (batch.count) {
        batch.instanceMatrix.needsUpdate = true;
        batch.instanceColor.needsUpdate = true;
      }
    },
  };
}
export function effects(scene, camera, low) {
  const parent = group(scene),
    events = [];
  const cube = new T.BoxGeometry(),
    glitter = new T.MeshBasicMaterial(),
    lit = new T.MeshLambertMaterial();
  const flecks = pool(parent, cube, glitter, 1580);
  const debris = pool(parent, new T.IcosahedronGeometry(1, 0), lit, 560);
  const radiance = pool(
    parent,
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({
      map: fadeTexture(2.4),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    644,
  );
  const smoke = pool(
    parent,
    new T.PlaneGeometry(),
    new T.MeshBasicMaterial({ map: fadeTexture(1.7), transparent: true, depthWrite: false, opacity: 0.56 }),
    512,
  );
  const bursts = pool(
    parent,
    new T.RingGeometry(0.96, 1, 64).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ transparent: true, opacity: 0.56, depthWrite: false }),
    96,
  );
  const pools = pool(
    parent,
    new T.PlaneGeometry().rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      map: fadeTexture(2),
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
    128,
  );
  const sheets = [flecks, debris, radiance, smoke, bursts, pools];
  const drops = Array.from({ length: low ? 300 : 680 }, () => [rng() * 25 - 5, rng() * 4.2, rng() * 18 - 4]);
  const angles = new T.Euler();
  function billboard(batch, c, x, y, z, size) {
    batch.add(c, x, y, z, size, size, 1, angles.x, angles.y, angles.z);
  }
  function flame(x, y, z, t, scale) {
    for (let i = 0; i < 6; i++) {
      const u = (i / 6 + t * 2) % 1;
      billboard(
        radiance,
        i % 2 ? 0xff4813 : 0xff9827,
        x + Math.sin(t * 9 + i * 2) * 0.114 * scale,
        y + u * 0.571 * scale,
        z + Math.cos(i) * 0.086 * scale,
        (0.89 - 0.58 * u) * scale,
      );
      if (i % 2)
        billboard(
          smoke,
          0x433837,
          x + u * 0.27 * scale,
          y + (0.51 + u * 0.6) * scale,
          z,
          (0.44 + u * 0.41) * scale,
        );
    }
  }
  function draw(r, f, t, dt, weather) {
    angles.setFromQuaternion(camera.quaternion, 'YXZ');
    sheets.forEach((v) => v.clear());
    const night = weather.night;
    for (const [x, y, z] of drops) {
      if (weather.type === 'Rain' || weather.type === 'Storm')
        flecks.add(0xafc7da, x, 4.2 - ((y + t * 6.6) % 4.2), z, 0.009, 0.172, 0.009, 0, 0, -0.25);
      else if (weather.type === 'Snow')
        flecks.add(
          0xffffff,
          x + 0.21 * Math.cos(t + y),
          4.2 - ((y + t * 0.64) % 4.2),
          z,
          0.032,
          0.032,
          0.032,
          t,
          y,
        );
      else if (y < 0.91 && (r.land === 'forest' || night || r.land === 'volcano')) {
        const a = 0.071 + 0.083 * Math.sin(t * 2 + x + y);
        if (a > 0)
          billboard(
            radiance,
            r.land === 'volcano' ? 0xff671d : r.land === 'forest' ? 0x61fffd : 0xffe378,
            x + 0.17 * Math.sin(z + t),
            0.19 + ((y + t * 0.33) % 1.35),
            z,
            a,
          );
      }
    }
    if (f) {
      for (const pos of f.fires.keys()) flame(col(pos), 0.45, row(pos), t, 1.24);
      for (const pos of f.burning.keys())
        for (let i = 0; i < 4; i++)
          flame(col(pos) + 0.21 * Math.sin(i * 1.5), 0.1, row(pos) + 0.29 * Math.cos(i * 1.5), t + i, 1);
      if (r.land === 'volcano' && f.eruption < 2)
        bursts.add(
          0xff4c19,
          Math.floor((f.time + f.eruption + 0.01) / 6) % 2 ? 3 : 11,
          0.165,
          5,
          2.3,
          1,
          2.3,
        );
      if (f.ward) bursts.add(0x84c9ff, col(r.built[0].pos), 0.104, row(r.built[0].pos), 1.12, 1, 1.12);
    }
    for (const b of r.built) {
      if (b.hp < maximum(b) * 0.53) {
        for (let i = 0; i < 7; i++) {
          const u = (i / 7 + t * 0.58) % 1;
          billboard(
            smoke,
            0x282024,
            col(b.pos) + 0.186 + 0.38 * u,
            heights[b.kind] * 0.61 + u,
            row(b.pos) + 0.167,
            0.235 + 0.48 * u,
          );
        }
      }
      if (night && ['keep', 'wall', 'gate', 'forge', 'frost', 'archer', 'barracks'].includes(b.kind)) {
        const x = col(b.pos),
          z = row(b.pos);
        const flicker = Math.sin(t * 9 + x) * 0.08 + Math.sin(t * 17 + z) * 0.043;
        pools.add(
          b.kind === 'frost' ? 0x2367b9 : 0xb64e12,
          x,
          0.022,
          z + (b.kind === 'keep' ? 0.92 : 0.39),
          1.83 + flicker,
          1,
          1.55 + flicker,
        );
      }
      if (night && b.kind === 'keep') {
        for (const d of [-1, 1])
          for (let j = -1; j <= 1; j++) {
            billboard(
              radiance,
              0xff9927,
              col(b.pos) + j * 0.19,
              0.95 + 0.15 * (b.level - 1),
              row(b.pos) + d * 0.36 - 0.065,
              0.438,
            );
            billboard(
              radiance,
              0xffad27,
              col(b.pos) + d * 0.39,
              0.95 + 0.15 * (b.level - 1),
              row(b.pos) + j * 0.19 - 0.065,
              0.416,
            );
          }
      }
      if (b.kind === 'forge')
        for (let i = 0; i < 4; i++) {
          const u = (i / 4 + t * 0.73) % 1;
          billboard(
            smoke,
            0x75757c,
            col(b.pos) - 0.18 + 0.36 * u,
            1.04 + u,
            row(b.pos) - 0.19,
            0.19 + 0.42 * u,
          );
        }
      if (b.kind === 'cauldron') flame(col(b.pos), 0.61, row(b.pos), t, 0.47);
    }
    for (let j = events.length - 1; j >= 0; j--) {
      const e = events[j];
      e.age += dt;
      if (e.age > e.life) {
        events.splice(j, 1);
        continue;
      }
      const p = e.age / e.life,
        c = shades[e.kind] || 0xff9d32;
      const arc = ['cannon', 'fireball', 'boulder', 'cauldron'].includes(e.kind);
      const x = e.x,
        z = e.y;
      let progress = p;
      if (e.source) {
        const flight = Math.min(1, p * 1.55);
        const { x: sx, y: sz } = e.source;
        const sy = e.height;
        const magic = ['bolt', 'frost', 'necro'].includes(e.kind);
        const burning = ['fireball', 'flame', 'boulder'].includes(e.kind);
        const span = Math.hypot(x - sx, z - sz);
        const lift = Math.min(arc ? 1.25 : 0.23, span * 0.28);
        const tx = mix(sx, x, flight),
          tz = mix(sz, z, flight),
          ty = mix(sy, e.end, flight) + 4 * lift * flight * (1 - flight);
        if (magic) {
          // The bolt and its halo share joints, so the beam stays connected even
          // across long shots. Taper displacement to zero at each endpoint.
          const steps = Math.max(4, Math.min(19, Math.ceil(span * 5)));
          let ax = sx,
            ay = sy,
            az = sz;
          for (let i = 1; i <= steps; i++) {
            const k = i / steps;
            const jitter = Math.sin(k * Math.PI) * (e.kind === 'frost' ? 0.038 : 0.117);
            const bx = mix(sx, x, k) + jitter * Math.cos(i * 4 + t * 24);
            const by = mix(sy, e.end, k) + jitter * Math.sin(i * 2.3 + t * 19);
            const bz = mix(sz, z, k) + jitter * Math.sin(i * 4 + t * 24);
            const dx = bx - ax,
              dy = by - ay,
              dz = bz - az;
            const width = 0.022 * (1 - p) + 0.006;
            flecks.add(
              0xdfffff,
              (ax + bx) * 0.5,
              (ay + by) * 0.5,
              (az + bz) * 0.5,
              width,
              width,
              Math.hypot(dx, dy, dz) + 0.006,
              -Math.atan2(dy, Math.hypot(dx, dz)),
              Math.atan2(dx, dz),
            );
            billboard(radiance, c, bx, by, bz, 0.34 * (1 - p) + 0.093);
            ax = bx;
            ay = by;
            az = bz;
          }
        } else if (flight < 1) {
          if (arc) debris.add(burning ? 0xe88824 : 0x2c2730, tx, ty, tz, 0.104);
          else
            flecks.add(
              0xffde9a,
              tx,
              ty,
              tz,
              0.026,
              0.023,
              0.346,
              Math.atan2(sy - e.end - 4 * lift * (1 - 2 * flight), span),
              Math.atan2(x - sx, z - sz),
            );
          if (e.kind === 'cannon')
            billboard(radiance, 0xffac39, sx, sy, sz, 1.42 * Math.max(0.01, 1 - flight * 2));
          if (burning) billboard(radiance, 0xffffa2, tx, ty, tz, 0.58);
          if (burning)
            for (let i = 0; i < 6; i++)
              billboard(
                radiance,
                0xff691f,
                mix(tx, sx, i * 0.027),
                ty - i * 0.014,
                mix(tz, sz, i * 0.027),
                0.51 - 0.059 * i,
              );
        }
        if (arc)
          for (let i = 0; i < 6; i++)
            billboard(
              smoke,
              0x88847e,
              sx + 0.27 * p * Math.sin(i),
              sy + p * 0.57,
              sz + Math.cos(i) * 0.26 * p,
              (1 - p) * 0.853,
            );
        progress = Math.max(0, (p - 0.62) * 2.63);
      }
      if (e.kind === 'volley') {
        for (let i = 0; i < 22; i++) {
          const u = Math.min(1, p * (1.22 + (i % 6) * 0.092));
          flecks.add(
            0xffdf87,
            x + Math.cos(i * 2) * 1.38 - (1 - u),
            0.162 + 3.6 * (1 - u),
            z + Math.sin(i * 1.1) * 0.923,
            0.023,
            0.45,
            0.024,
            0,
            0,
            0.26,
          );
        }
      }
      if (progress <= 0) continue;
      if (e.kind === 'cannon' || e.kind === 'fireball' || e.kind === 'boulder' || e.kind === 'shatter') {
        const life = 1 - progress;
        pools.add(c, x, 0.027, z, life * 2.35, 1, life * 2.35);
        billboard(radiance, e.kind === 'shatter' ? 0xccfaff : 0xffdb72, x, e.end, z, life * 1.08);
        for (let i = 0; i < 8; i++) {
          const d = progress * (0.24 + 0.05 * i);
          billboard(
            radiance,
            c,
            x + d * Math.sin(i * 2.4),
            e.end + progress * (1.2 - progress),
            z + d * Math.cos(i * 2.4),
            life * 0.27,
          );
        }
      }
      if (e.radius) {
        const radius = Math.max(0.031, progress * e.radius);
        bursts.add(c, x, 0.125, z, radius, 1, radius);
        billboard(radiance, c, x, 0.395, z, e.radius * (1 - progress) * 2.32);
      }
      const rubble = e.kind === 'rubble',
        build = e.kind === 'build';
      const n = rubble ? 14 : build ? 5 : e.radius ? 17 : 7;
      for (let i = 0; i < n; i++) {
        const a = i * 2.4,
          rad = (0.19 + (i / n) * 0.44) * (rubble ? Math.min(1, p * 6) : progress);
        const y =
          0.083 +
          Math.sin(Math.PI * (rubble ? Math.min(1, progress * 6) : progress)) * (0.243 + (i / n) * 0.514);
        if (rubble)
          debris.add(
            c,
            x + rad * Math.cos(a),
            y,
            z + rad * Math.sin(a),
            0.124 * (1 - p),
            0.139 * (1 - p),
            0.167 * (1 - p),
            a,
            y,
          );
        else
          flecks.add(
            c,
            x + rad * Math.cos(a),
            y,
            z + rad * Math.sin(a),
            0.046 * (1 - progress),
            0.101 * (1 - progress),
            0.039,
            a,
            p,
          );
      }
    }
    sheets.forEach((v) => v.submit());
  }
  return {
    events,
    draw,
    emit(e, run) {
      const building =
        e.source && run?.built.find((b) => col(b.pos) === e.source.x && row(b.pos) === e.source.y);
      events.push({
        ...e,
        age: 0,
        height: e.fromAir ? 1.18 : building ? (heights[building.kind] || 0.56) * 0.87 : 0.59,
        end: e.toAir ? 1.08 : 0.35,
        life:
          e.kind === 'rubble'
            ? 3
            : e.kind === 'build'
              ? 1.13
              : e.kind === 'volley'
                ? 0.68
                : e.source
                  ? 0.339
                  : 0.45,
      });
      if (events.length > 108) events.shift();
    },
  };
}
function mix(a, b, t) {
  return a + (b - a) * t;
}
