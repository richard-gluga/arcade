import { T, group, piece, shadow, light, tint } from './geometry.js';
import { pennant } from './architecture.js';

const gold = 0xffc14e,
  steel = 0xc7d6e6,
  iron = 0x44506a,
  ink = 0x182034,
  bone = 0xf4dfb2,
  oak = 0x774125,
  red = 0xb92328;
const pi = Math.PI;
const membraneColor = (id) => (id === 'bat' ? 0x783278 : 0xbc3922);
function wings(parent, id, hide) {
  const pair = [];
  for (const d of [-1, 1]) {
    const joint = group(parent, d * 0.061, 0.221, 0.039);
    const palm = [d * 0.44, 0.321, -0.05];
    piece(joint, id + '-shoulder' + d, (s) => {
      s.beam(hide, [0, 0, 0], palm, 0.055, 0.033);
      s.tri(membraneColor(id), [0, 0, 0], palm, [d * 0.24, 0.05, 0.31]);
      s.tri(membraneColor(id), [0, 0, 0], [d * 0.24, 0.05, 0.31], [d * 0.09, -0.05, 0.44]);
    });
    // Hinge the outer fan at the wrist. The membrane overlaps at the elbow.
    const wrist = group(joint, ...palm);
    const wing = piece(wrist, id + '-wing' + d, (s) => {
      const fingers = [
        [d * 0.99, 0.012, -0.289],
        [d * 0.89, -0.04, 0.064],
        [d * 0.748, -0.125, 0.354],
        [d * 0.464, -0.138, 0.51],
        [d * 0.157, -0.053, 0.453],
        [d * 0.135, 0.025, 0.308],
      ];
      for (let i = 0; i < 5; i++) {
        const a = fingers[i],
          b = fingers[i + 1];
        const web = [(a[0] + b[0]) * 0.405, (a[1] + b[1]) * 0.51 + 0.047, (a[2] + b[2]) * 0.365];
        const cloth = membraneColor(id);
        s.tri(cloth, palm, a, web);
        s.tri(tint(cloth, 1.39), palm, web, b);
        s.beam(hide, palm, a, 0.022, 0.004);
      }
      s.beam(bone, palm, [d * 0.504, 0.44, -0.086], 0.046, 0);
    });
    wing.position.set(-palm[0], -palm[1], -palm[2]);
    pair.push({ joint, wrist, d });
  }
  return (beat, land) => {
    for (const { joint, wrist, d } of pair) {
      joint.rotation.z = d * T.MathUtils.lerp(Math.sin(beat) * 0.59, 0.79, land);
      wrist.rotation.z = d * T.MathUtils.lerp(Math.sin(beat - 0.94) * 0.41, -1.12, land);
      wrist.rotation.y = d * (0.14 + 0.16 * Math.cos(beat) + land * 0.81);
    }
  };
}
function beast(parent, id) {
  const bat = id === 'bat',
    hide = bat ? 0x422351 : id === 'wyrm' ? 0x9a252c : 0x337367;
  piece(parent, id, (s) => {
    s.orb(hide, 0, 0.19, 0, 0.167, 0.155, 0.27);
    s.orb(bat ? 0x9048a4 : 0xe98932, 0, 0.15, 0.064, 0.142, 0.128, 0.185);
    if (!bat) {
      const chain = [
        [0, 0.19, 0.123],
        [0, 0.301, 0.296],
        [0, 0.42, 0.39],
        [0, 0.423, 0.601],
      ];
      for (let j = 0; j < chain.length - 1; j++)
        s.beam(hide, chain[j], chain[j + 1], 0.131 - j * 0.019, 0.108 - j * 0.013);
      for (let j = 0; j < 6; j++)
        s.beam(gold, [0, 0.316, 0.162 - j * 0.088], [0, 0.445 - j * 0.027, 0.105 - j * 0.088], 0.055, 0);
      for (const d of [-1, 1]) {
        s.beam(bone, [d * 0.08, 0.456, 0.445], [d * 0.154, 0.587, 0.272], 0.041, 0);
        for (const k of [-1, 1]) {
          s.beam(hide, [d * 0.106, 0.144, k * 0.144], [d * 0.157, 0.018, k * 0.165], 0.063, 0.044);
          s.beam(bone, [d * 0.157, 0.018, k * 0.165], [d * 0.15, 0.018, k * 0.165 + 0.109], 0.045, 0);
        }
      }
    }
    const h = bat ? 0.245 : 0.44,
      z = bat ? 0.168 : 0.498;
    s.orb(hide, 0, h, z, 0.151, 0.113, 0.144);
    s.orb(hide, 0, h - 0.044, z + 0.106, 0.099, 0.054, 0.141);
    for (const d of [-1, 1]) {
      s.orb(0xffc43f, d * 0.1, h + 0.01, z + 0.096, 0.036, 0.019, 0.03);
      s.drum(bone, d * 0.052, h - 0.086, z + 0.194, 0.002, 0.024, 0.088, 6);
      if (bat) s.drum(hide, d * 0.103, 0.36, 0.17, 0.071, 0.002, 0.177, 6, 0, 0, -d * 0.236);
    }
  });
  const flap = wings(parent, id, hide);
  const tail = group(parent, 0, 0.187, -0.181);
  const tip = group(tail, 0, -0.042, -0.392);
  if (!bat) {
    piece(tail, id + '-tail', (s) => {
      s.beam(hide, [0, 0.01, 0], [0, -0.042, -0.406], 0.127, 0.063);
      for (let j = 0; j < 4; j++)
        s.beam(
          gold,
          [0, 0.1 - j * 0.028, -j * 0.103],
          [0, 0.163 - j * 0.038, -j * 0.103 - 0.05],
          0.038 - j * 0.005,
          0,
        );
    });
    piece(tip, id + '-barb', (s) => {
      s.beam(hide, [0, 0, 0], [0, 0.097, -0.409], 0.069, 0.02);
      s.beam(gold, [0, 0.088, -0.39], [0, 0.134, -0.532], 0.066, 0);
    });
  }
  return (t, walk, attack, land, stride, bank) => {
    const beat = t * (bat ? 12 : 5.9);
    flap(beat, land);
    tail.rotation.y = Math.sin(t * 3) * 0.46 - bank * 0.8;
    tip.rotation.y = Math.sin(t * 3 - 1.1) * 0.51;
    tip.rotation.x = 0.12 * Math.cos(t * 2.9);
    parent.rotation.z = bank * (1 - land);
    parent.rotation.x = attack * 0.46 + Math.sin(beat - 0.7) * 0.077 * (1 - land);
  };
}
function wolf(parent) {
  piece(parent, 'wolf', (s) => {
    s.orb(0x473847, 0, 0.268, 0, 0.126, 0.136, 0.318);
    s.orb(0x736662, 0, 0.349, 0.205, 0.176, 0.18, 0.19);
    s.orb(0x55444a, 0, 0.383, 0.345, 0.128, 0.113, 0.137);
    s.orb(0x988974, 0, 0.337, 0.461, 0.081, 0.065, 0.127);
    s.orb(ink, 0, 0.352, 0.57, 0.047);
    s.beam(0x443647, [0, 0.3, -0.27], [0.039, 0.43, -0.52], 0.092, 0.001);
    for (const d of [-1, 1]) {
      s.drum(iron, d * 0.092, 0.477, 0.29, 0.062, 0.001, 0.145, 6);
      s.orb(0xff7e0e, d * 0.07, 0.401, 0.438, 0.025, 0.019, 0.018);
    }
  });
  const legs = [];
  for (const d of [-1, 1])
    for (const j of [-1, 1]) {
      const leg = piece(parent, 'paw', (s) => {
        s.beam(0x675054, [0, 0, 0], [0, -0.132, -0.031], 0.058, 0.038);
        s.beam(0x413344, [0, -0.132, -0.031], [0, -0.244, 0.02], 0.036, 0.025);
        s.orb(ink, 0, -0.248, 0.034, 0.041, 0.032, 0.065);
      });
      leg.position.set(d * 0.099, 0.274, j * 0.19);
      legs.push(leg);
    }
  return (t, walk, attack, land, stride) => {
    const pace = stride * 0.81;
    legs.forEach((leg, i) => {
      const beat = pace + (i % 2 ? 2.79 : 0) + (i >= 2 ? 0.87 : 0);
      leg.rotation.x = Math.sin(beat) * walk * 0.79;
      leg.position.y = 0.274 + Math.max(0, Math.cos(beat)) * 0.053 * walk;
    });
    parent.rotation.x = attack * 0.28 + 0.092 * Math.sin(pace) * walk;
    parent.position.z = attack * 0.13;
  };
}
function engine(parent) {
  piece(parent, 'siege-frame', (s) => {
    for (const d of [-1, 1]) {
      s.box(oak, d * 0.201, 0.158, 0, 0.091, 0.091, 0.834);
      for (const j of [-1, 1]) {
        s.beam(0x995530, [d * 0.191, 0.174, j * 0.341], [d * 0.191, 0.739, 0], 0.053);
        s.drum(iron, d * 0.242, 0.133, j * 0.253, 0.141, 0.141, 0.098, 14, 0, 0, pi / 2);
        s.drum(oak, d * 0.242, 0.133, j * 0.253, 0.113, 0.113, 0.114, 14, 0, 0, pi / 2);
      }
    }
    s.drum(iron, 0, 0.72, 0, 0.045, 0.045, 0.58, 10, 0, 0, pi / 2);
    for (const z of [-0.24, 0, 0.24]) s.box(oak, 0, 0.152, z, 0.43, 0.08, 0.096);
  });
  const arm = piece(parent, 'trebuchet-arm', (s) => {
    s.box(oak, 0, 0, -0.232, 0.086, 0.103, 1.16);
    s.box(iron, 0, -0.092, 0.25, 0.23, 0.234, 0.222);
    s.stone(slateStone, 0, 0.067, -0.767, 0.127);
  });
  arm.position.y = 0.722;
  return (t, walk, attack) => (arm.rotation.x = 0.456 + attack * 1.26);
}
const slateStone = 0x66595a;
function human(parent, id) {
  const mage = ['mage', 'necro', 'warlock', 'wraith', 'spirit'].includes(id),
    goblin = ['goblin', 'ladder'].includes(id);
  const helm = ['orc', 'sapper', 'knight', 'paladin', 'guard', 'king'].includes(id),
    labour = id === 'worker';
  const troll = id === 'troll',
    king = id === 'king',
    ranger = id === 'ranger';
  const robe =
    {
      guard: 0x2453a4,
      knight: 0x214a97,
      paladin: 0x3258ad,
      ranger: 0x187057,
      mage: 0x263aae,
      necro: 0x641389,
      warlock: 0x7b152b,
      wraith: 0x503994,
      spirit: 0x6dfaff,
      skeleton: bone,
      worker: 0x95501f,
    }[id] || red;
  const skin = goblin
    ? 0x81a938
    : id === 'orc'
      ? 0x6c8b46
      : troll
        ? 0x659188
        : id === 'paladin'
          ? 0x995331
          : id === 'skeleton' || mage
            ? bone
            : 0xe5a163;
  const armor = king ? 0x351d27 : helm ? (id === 'paladin' ? gold : steel) : troll ? oak : robe;
  const width = troll ? 0.149 : goblin ? 0.105 : 0.094;
  const face = goblin || troll ? 0.117 : 0.092;
  const torso = piece(parent, 'torso-' + id, (s) => {
    s.drum(robe, 0, 0.264, 0, 0.128, 0.088, 0.135, 9);
    s.orb(armor, 0, 0.344, 0, width * 1.22, 0.135, width);
    s.drum(oak, 0, 0.281, 0, width * 1.193, width * 1.217, 0.046, 11);
    s.box(gold, 0, 0.282, width * 1.185, 0.047, 0.042, 0.016);
    if (mage || king || helm || ranger) {
      s.drum(robe, 0, 0.425, 0, 0.115, 0.086, 0.048, 12);
      s.drum(gold, 0, 0.405, 0, 0.115, 0.117, 0.011, 12);
      s.orb(gold, 0, 0.415, 0.077, 0.025);
    }
    s.orb(skin, 0, 0.506, 0, face, 0.103, face);
    if (mage || ranger) {
      s.orb(robe, 0, 0.532, -0.027, 0.119, 0.127, 0.107);
      s.drum(robe, 0, 0.68, 0, 0.124, 0, 0.26, 9, 0, 0, -0.163);
      s.drum(gold, 0, 0.607, 0, 0.114, 0.105, 0.027, 9);
      s.drum(robe, 0, 0.58, 0, 0.158, 0.142, 0.031, 12);
    } else if (helm) {
      s.drum(king ? gold : iron, 0, 0.354, 0, width * 1.15, width * 1.23, 0.016);
      s.drum(gold, 0, 0.561, 0, 0.113, 0.113, 0.011, 12);
      s.orb(armor, 0, 0.556, -0.016, 0.112, 0.089, 0.115);
      s.drum(iron, 0, 0.544, 0, 0.115, 0.108, 0.032, 12);
      s.box(armor, 0, 0.515, 0.106, 0.021, 0.081, 0.024);
      if (king)
        for (let j = 0; j < 6; j++)
          s.drum(
            gold,
            Math.sin((j * pi) / 3) * 0.08,
            0.651,
            Math.cos((j * pi) / 3) * 0.08,
            0.037,
            0,
            0.128,
            6,
          );
      else if (id !== 'sapper') s.orb(robe, 0, 0.637, -0.042, 0.027, 0.059, 0.107);
    } else if (labour) {
      s.drum(0xe7b04b, 0, 0.597, 0, 0.143, 0.048, 0.134, 10);
      s.drum(woodTone, 0, 0.544, 0, 0.178, 0.175, 0.023, 12);
    }
    for (const d of [-1, 1]) {
      s.orb(ink, 0.041 * d, 0.518, face * 0.874, 0.019, 0.014, 0.015);
      if (goblin || troll) s.beam(skin, [0.1 * d, 0.507, 0], [d * 0.21, 0.591, -0.024], 0.054, 0);
      if (goblin || troll || id === 'orc') s.drum(bone, d * 0.049, 0.462, face * 0.821, 0.017, 0, 0.062, 6);
      s.orb(armor, width * d, 0.389, 0, 0.069, 0.064, 0.083);
      if (helm) {
        s.drum(gold, width * d, 0.375, 0, 0.076, 0.069, 0.017, 10);
        s.box(iron, 0.069 * d, 0.499, 0.067, 0.038, 0.09, 0.047, 0, 0.35 * d);
      }
    }
    if (troll) {
      s.drum(oak, 0, 0.278, 0.27, 0.083, 0.083, 0.668, 12, pi / 2);
      s.drum(iron, 0, 0.278, 0.573, 0.096, 0.096, 0.114, 12, pi / 2);
    }
    if (id === 'ladder')
      for (const d of [-1, 1]) {
        s.box(oak, d * 0.078, 0.454, -0.178, 0.029, 0.98, 0.032, -0.23);
        for (let j = 0; j < 6; j++)
          s.box(woodTone, 0, 0.079 + 0.153 * j, -0.088 - j * 0.036, 0.158, 0.026, 0.027);
      }
  });
  let cloak;
  if (mage || helm || ranger) {
    cloak = piece(parent, 'cloak-' + id, (s) => {
      const p = (i, j) => [i * (0.031 + 0.014 * j), -j * 0.182, -j * 0.093 + 0.014 * Math.cos(i * 2.804)];
      for (let i = -3; i < 3; i++)
        for (let j = 0; j < 2; j++) {
          const c = tint(robe, i % 2 ? 0.89 : 1.17);
          s.tri(c, p(i, j), p(i + 1, j), p(i, j + 1));
          s.tri(c, p(i + 1, j), p(i + 1, j + 1), p(i, j + 1));
        }
      for (const i of [-3, 3]) for (let j = 0; j < 2; j++) s.beam(gold, p(i, j), p(i, j + 1), 0.007);
    });
    cloak.position.set(0, 0.436, -0.058);
  }
  const limbs = [];
  for (const d of [-1, 1]) {
    const leg = piece(parent, 'leg-' + id, (s) => {
      s.beam(iron, [0, 0, 0], [0, -0.125, 0.028], 0.046, 0.037);
      s.beam(oak, [0, -0.115, 0.027], [0, -0.215, 0], 0.043, 0.036);
      s.orb(ink, 0, -0.22, 0.023, 0.049, 0.033, 0.073);
    });
    leg.position.set(d * 0.056, 0.246, 0);
    const arm = piece(parent, 'arm-' + id + d, (s) => {
      s.beam(robe, [0, 0, 0], [d * 0.026, -0.128, 0], 0.046, 0.035);
      s.beam(skin, [d * 0.026, -0.125, 0], [0, -0.158, 0.109], 0.036, 0.03);
      s.orb(oak, 0, -0.157, 0.116, 0.041);
      if (helm) s.beam(iron, [d * 0.025, -0.128, 0.016], [0, -0.146, 0.08], 0.043, 0.036);
      if (d === 1 && helm && !troll) {
        s.drum(gold, 0, -0.108, 0.15, 0.139, 0.147, 0.036, 16, pi / 2);
        s.drum(robe, 0, -0.108, 0.17, 0.127, 0.127, 0.014, 16, pi / 2);
        for (let k = 0; k < 8; k++) {
          const a = (k * pi) / 4;
          s.drum(
            gold,
            Math.sin(a) * 0.108,
            -0.108 + Math.cos(a) * 0.108,
            0.18,
            0.012,
            0.007,
            0.012,
            5,
            pi / 2,
          );
        }
        for (const d of [-1, 1]) s.tri(gold, [0, -0.238, 0.18], [d * 0.055, -0.108, 0.18], [0, 0.022, 0.18]);
        s.drum(gold, 0, -0.108, 0.171, 0.076, 0.023, 0.051, 7, pi / 2);
      }
      if (d === 1 || troll) return;
      if (mage) {
        s.beam(oak, [0, -0.371, 0.132], [0, 0.356, 0.132], 0.018);
        s.stone(id === 'mage' ? 0x27e9ff : 0x80ff67, 0, 0.37, 0.132, 0.063, 0.088, 0.063);
      } else if (ranger) {
        for (const j of [-1, 1]) {
          s.beam(gold, [0, -0.14, 0.153], [0, -0.14 + j * 0.27, 0.031], 0.022, 0.007);
          s.beam(bone, [0, -0.14, 0.016], [0, -0.14 + j * 0.27, 0.031], 0.003);
        }
      } else if (labour || id === 'sapper') {
        s.beam(oak, [0, -0.169, 0.124], [0, 0.072, 0.187], 0.02);
        s.box(iron, 0, 0.056, 0.185, 0.077, 0.066, 0.145);
      } else {
        s.beam(steel, [0, -0.153, 0.121], [0, 0.16, 0.312], 0.035, 0.003, 5);
        s.box(gold, 0, -0.103, 0.161, 0.142, 0.025, 0.036);
      }
    });
    arm.position.set(d * width * 1.36, 0.397, 0.01);
    limbs.push([leg, arm, d]);
  }
  if (mage) light(limbs[0][1], id === 'mage' ? 0x449fff : 0x39ff87, 0, 0.37, 0.132, 0.38);
  return (t, walk, attack, land, stride) => {
    const twist = Math.sin(stride) * walk;
    const breath = Math.sin(t * 2.86) * 0.006;
    torso.rotation.y = twist * 0.13 + attack * 0.26;
    torso.position.y = breath;
    if (cloak) {
      cloak.rotation.x = 0.14 + 0.1 * Math.sin(t * 3.25) + walk * (0.31 + 0.12 * Math.sin(stride - 0.5));
      cloak.rotation.z = twist * 0.12;
    }
    for (const [leg, arm, d] of limbs) {
      const step = d * twist;
      leg.rotation.x = step * 0.61;
      leg.position.y = 0.246 + Math.max(0, d * Math.cos(stride)) * 0.056 * walk;
      arm.position.y = 0.396 + breath;
      arm.rotation.x = -step * 0.4 + (d === -1 ? (mage ? 0.74 : 1.35) * attack : -attack * 0.23);
      arm.rotation.z = d * (0.062 + 0.038 * Math.sin(t * 2.86)) + (d === -1 ? -0.32 * attack : 0);
    }
    parent.rotation.x = attack * 0.19 + 0.067 * walk;
    parent.rotation.z = twist * 0.037;
    parent.position.z = attack * 0.071;
  };
}
const woodTone = 0xad6436;
export const sizeOf = (id) =>
  ({
    wyrm: 1.37,
    dragon: 1.04,
    troll: 1.55,
    king: 1.72,
    orc: 1.11,
    bat: 0.54,
    wolf: 1.03,
    goblin: 0.85,
    ladder: 0.857,
    sapper: 0.87,
    worker: 0.632,
    guard: 0.863,
    paladin: 1.23,
    necro: 1.17,
    ranger: 1.19,
    mage: 1.19,
  })[id] || 1;
export function figure(parent, id) {
  const root = group(parent),
    body = group(root);
  const fly = ['bat', 'dragon', 'wyrm', 'wraith'].includes(id);
  const animate =
    id === 'trebuchet'
      ? engine(body)
      : id === 'wolf'
        ? wolf(body)
        : ['dragon', 'bat', 'wyrm'].includes(id)
          ? beast(body, id)
          : human(body, id);
  const scale = sizeOf(id);
  root.userData.size = scale;
  body.scale.setScalar(scale);
  shadow(root, scale * 0.9, scale * 0.802);
  root.userData.animate = (
    t,
    walk,
    attack = 0,
    landed = false,
    stride = t * 10.8,
    bank = 0,
    land = Number(landed),
  ) => {
    const hover = 0.797 + 0.104 * Math.sin(t * (id === 'bat' ? 12 : 5.9) - 2);
    const bounce = id === 'trebuchet' ? 0 : walk * 0.033 * Math.abs(Math.cos(stride));
    body.position.y = fly ? T.MathUtils.lerp(hover, bounce, land) : bounce;
    animate(t, walk, attack, land, stride, bank);
  };
  return root;
}
export function ship(parent) {
  const root = group(parent);
  piece(root, 'galleon', (s) => {
    for (let i = -7; i <= 7; i++) {
      const width = 0.76 - Math.pow(i / 7, 2) * 0.526;
      s.box(i % 2 ? 0x814422 : 0x994f23, i * 0.115, 0.14, 0, 0.125, 0.364, width);
      s.box(gold, i * 0.115, 0.302, 0, 0.123, 0.036, width + 0.013);
      s.box(oak, i * 0.115, 0.378, 0, 0.124, 0.093, width + 0.012);
    }
    for (let i = -4; i <= 4; i++)
      for (const d of [-1, 1]) s.drum(iron, i * 0.138, 0.205, 0.31 * d, 0.053, 0.054, 0.211, 8, pi / 2);
    s.drum(oak, 0, 0.846, 0, 0.045, 0.029, 1.528, 8);
    s.box(oak, 0, 1.404, 0, 0.055, 0.049, 1.29);
    for (let j = 0; j < 8; j++) {
      const p = (i, d) => [0.184 * Math.sin((pi * i) / 8), 1.39 - i * 0.093, d * 0.562];
      s.tri(bone, p(j, 1), p(j, -1), p(j + 1, -1));
      s.tri(bone, p(j, 1), p(j + 1, -1), p(j + 1, 1));
    }
    s.box(red, 0.196, 1.01, 0, 0.025, 0.44, 0.075);
    s.box(red, 0.194, 1.049, 0, 0.028, 0.073, 0.366);
  });
  pennant(root, 0, 1.433, 0, 0.479, true);
  return root;
}
