import * as T from './engine.js';
import { batch, kit, ivory, metal, brass, pi, tint } from './kit.js';
import { isPet, scale, skin, fur, hair, colours } from './residents.js';
const sides = [-1, 1],
  ink = 0x282130,
  rose = 0xe58c79;
const sin = Math.sin,
  cos = Math.cos;

// Each rig has a hierarchy of joints, but the household shares one draw
// batch per primitive. Moving a hand updates its sleeve, fingers and prop.
function skeleton(person, entries, nodes) {
  const root = new T.Group();
  function bone(parent, x, y, z, paint) {
    const joint = new T.Group();
    joint.position.set(x, y, z);
    parent.add(joint);
    if (paint) {
      const k = kit(24);
      paint(k);
      const index = nodes.length;
      k.parts.forEach((part, i) => (part.part = i));
      nodes.push({ joint, root, parts: k.parts });
      entries.push({ index, parts: k.parts });
    }
    return joint;
  }
  const shadow = bone(root, 0, 0, 0, (k) => k.shadow(0, 0, 0.89, isPet(person) ? 1.25 : 0.69, 0.016));
  const hips = bone(root, 0, 0, 0);
  const gait = [],
    arms = [],
    props = [];
  const colour = colours[person.colour];
  if (isPet(person)) {
    const { kind, style } = person,
      rabbit = kind === 11,
      cat = kind >= 8 && !rabbit,
      fluffy = kind === 7 || kind === 10;
    const coat = fur[person.tone],
      accent = fur[person.hair],
      ear = [4, 7].includes(style) || kind === 5 ? accent : coat;
    const bib = kind === 9 || [1, 3, 5].includes(style) ? ivory : tint(coat, 1.21);
    const short = kind === 6 || rabbit;
    const body = bone(hips, 0, 0, 0, ({ round, ball }) => {
      round(coat, 0, 0, 0, 0.324, fluffy ? 0.431 : 0.352, rabbit ? 0.434 : 0.626);
      ball(bib, 0, 0.018, 0.181, 0.308, 0.354, 0.397);
      if (style === 2 || style === 6)
        for (const a of sides) ball(accent, a * 0.128, 0.06, a * 0.096, 0.104, 0.177, 0.214);
      if (kind === 8)
        for (let j = 0; j < 3; j++) ball(accent, 0, 0.143, -0.185 + j * 0.127, 0.273, 0.105, 0.055);
      if (fluffy)
        for (let j = 0; j < 6; j++) ball(coat, 0.102 * sin(j), 0.116, 0.16 * cos(j), 0.234, 0.246, 0.24);
    });
    const neck = bone(body, 0, 0.158, 0.259, ({ cyl, ball }) => {
      cyl(colour, 0, -0.052, 0, 0.307, 0.058, 0.31);
      ball(brass, 0, -0.081, 0.154, 0.056, 0.068, 0.025);
    });
    const head = bone(neck, 0, 0.081, 0.027, ({ ball, cone, stick }) => {
      ball(coat, 0, 0.033, 0, 0.39, 0.371, 0.377);
      if (style === 5 || kind === 5 || kind === 9) ball(bib, 0, 0.078, 0.141, 0.082, 0.26, 0.091);
      for (const s of sides) {
        if (rabbit) {
          ball(ear, s * 0.093, 0.293, 0, 0.139, 0.421, 0.105, 0, 0, -s * 0.154);
          ball(rose, s * 0.094, 0.309, 0.041, 0.073, 0.312, 0.051, 0, 0, -s * 0.154);
        } else if (cat || kind === 6 || kind === 5) {
          cone(ear, s * 0.137, 0.19, 0, 0.157, kind === 6 ? 0.269 : 0.206, 0.146, 0, 0, -s * 0.244);
          cone(rose, s * 0.14, 0.192, 0.045, 0.093, 0.139, 0.061, 0, 0, -s * 0.244);
        } else ball(ear, s * 0.183, 0, -0.021, 0.129, 0.321, 0.179, 0, 0, s * 0.132);
        if (style === 7) ball(accent, 0.09 * s, 0.064, 0.123, 0.139, 0.137, 0.083);
        ball(ink, s * 0.089, 0.072, 0.165, 0.049, 0.057, 0.033);
        ball(ivory, s * 0.09 + 0.007, 0.083, 0.181, 0.012, 0.014, 0.008);
        if (cat)
          for (const y of [0, -0.036]) stick(ivory, 0.069 * s, -0.018, 0.193, 0.242 * s, y, 0.214, 0.009);
        ball(bib, s * 0.046, -0.016, 0.17, 0.133, 0.128, cat ? 0.087 : 0.174);
      }
      ball(cat ? rose : ink, 0, 0.011, cat ? 0.219 : 0.252, 0.078, 0.051, 0.056);
      if (!rabbit && !cat) ball(rose, 0, -0.079, 0.21, 0.063, 0.091, 0.046);
      if (kind === 7) ball(coat, 0, 0.176, 0.023, 0.383, 0.208, 0.328);
    });
    const tail = bone(body, 0, 0.061, -0.249, ({ ball, stick }) => {
      if (rabbit || kind === 6) ball(ivory, 0, 0.013, -0.072, 0.178, 0.159, 0.184);
      else {
        stick(coat, 0, 0, 0, 0, 0.128, -0.218, cat ? 0.066 : 0.093);
        stick(coat, 0, 0.128, -0.218, 0, cat ? 0.421 : 0.221, -0.284, cat ? 0.07 : 0.092);
        ball(bib, 0, cat ? 0.413 : 0.224, -0.286, fluffy ? 0.166 : 0.091, 0.122, 0.092);
      }
    });
    for (const side of sides)
      for (const dir of sides) {
        const leg = bone(body, side * 0.095, -0.057, dir * (rabbit ? 0.117 : 0.194), ({ round, ball }) => {
          round(coat, 0, -0.091, 0, 0.109, 0.232, 0.128);
          if (kind === 7) ball(coat, 0, -0.158, 0, 0.153, 0.149, 0.144);
          round(style === 1 ? ivory : bib, 0, -0.19, 0.022, 0.118, 0.107, 0.17);
        });
        gait.push({ leg, side, dir });
      }
    const bowl = bone(root, 0, 0, 0.55, ({ cyl, ball }) => {
      cyl(colour, 0, 0.052, 0, 0.322, 0.104, 0.322);
      cyl(ivory, 0, 0.105, 0, 0.295, 0.021, 0.295);
      for (let j = 0; j < 7; j++) ball(0x924c26, 0.085 * sin(j), 0.125, 0.081 * cos(j), 0.077, 0.065, 0.075);
    });
    return { root, hips, head, tail, body, gait, shadow, short, bowl };
  }
  const tone = skin[person.tone],
    locks = hair[person.hair],
    style = person.style,
    jeans = person.kind === 3 ? 0x6b5040 : 0x344257;
  const ripple = bone(root, 0, 0.033, 0, ({ add }) => {
    for (const s of sides) add('ring', 0xd2ffff, s * 0.143, 0, 0.13 * s, 0.549, 0.406, 0.104, -pi / 2);
  });
  const waist = bone(hips, 0, 0, 0, ({ round }) => round(jeans, 0, 0.01, 0, 0.391, 0.198, 0.264));
  const torso = bone(waist, 0, 0.07, 0, ({ round, cyl, ball }) => {
    round(colour, 0, 0.217, 0, 0.411, 0.525, 0.277);
    round(tint(colour, 0.78), 0, 0.002, 0, 0.422, 0.063, 0.282);
    cyl(tone, 0, 0.522, 0, 0.163, 0.176, 0.16);
    cyl(ivory, 0, 0.47, 0, 0.219, 0.042, 0.2);
    if (person.kind === 2)
      for (const y of [0.112, 0.241, 0.356]) round(ivory, 0, y, 0.134, 0.393, 0.057, 0.022);
    else {
      round(tint(colour, 1.36), -0.104, 0.32, 0.144, 0.109, 0.111, 0.022);
      for (let j = 0; j < 3; j++) ball(ivory, 0.009, 0.401 - 0.1 * j, 0.143, 0.021, 0.021, 0.011);
    }
  });
  const head = bone(torso, 0, 0.563, 0, ({ round, ball, stick, add }) => {
    round(tone, 0, 0.185, 0.019, 0.422, 0.457, 0.415);
    ball(tone, 0, 0.133, 0.23, 0.066, 0.067, 0.057);
    for (const s of sides) {
      ball(tone, s * 0.212, 0.154, 0, 0.087, 0.132, 0.094);
      ball(ink, s * 0.091, 0.18, 0.227, 0.043, 0.06, 0.024);
      ball(ivory, s * 0.091 + 0.005, 0.191, 0.239, 0.012, 0.012, 0.007);
      stick(locks, s * 0.056, 0.246, 0.228, s * 0.125, 0.251, 0.218, 0.016);
      ball(tint(tone, 0.89), s * 0.134, 0.119, 0.212, 0.071, 0.038, 0.021);
      stick(0x874641, 0, 0.065, 0.226, 0.044 * s, 0.08, 0.221, 0.012);
      if (person.kind === 3) add('ring', metal, s * 0.091, 0.177, 0.245, 0.149, 0.132, 0.084);
      if (style === 1 || style === 3)
        round(locks, s * 0.185, 0.164, 0.012, 0.099, style === 3 ? 0.519 : 0.334, 0.346);
    }
    if (person.kind === 3) stick(metal, -0.024, 0.179, 0.248, 0.024, 0.179, 0.248, 0.016);
    const buzz = style === 6;
    round(locks, 0, 0.381, -0.014, buzz ? 0.424 : 0.476, buzz ? 0.116 : 0.208, buzz ? 0.443 : 0.479);
    round(locks, 0, 0.221, -0.141, 0.446, style === 3 ? 0.657 : 0.388, 0.221);
    if (!buzz) ball(locks, -0.084, 0.336, 0.179, 0.296, 0.148, 0.117, 0, 0, 0.242);
    if (style === 2)
      for (let j = 0; j < 12; j++)
        ball(
          locks,
          0.169 * cos(j * 0.524),
          0.382 + 0.034 * sin(j),
          0.176 * sin(j * 0.524),
          0.179,
          0.172,
          0.18,
        );
    if (style === 4) ball(locks, 0, 0.542, -0.058, 0.25, 0.235, 0.248);
    if (style === 5) ball(locks, 0.041, 0.393, 0.111, 0.412, 0.172, 0.322, 0, 0, -0.207);
    if (style === 7) {
      ball(colour, 0, 0.312, -0.29, 0.129, 0.117, 0.098);
      ball(locks, 0, 0.113, -0.345, 0.229, 0.441, 0.199, 0.163);
    }
  });
  for (const side of sides) {
    const thigh = bone(waist, side * 0.112, -0.011, 0, ({ round }) =>
      round(jeans, 0, -0.198, 0, 0.169, 0.439, 0.204),
    );
    const shin = bone(thigh, 0, -0.397, 0, ({ round }) => {
      round(jeans, 0, -0.166, 0, 0.145, 0.403, 0.168);
      round(ivory, 0, -0.388, 0.046, 0.162, 0.127, 0.276);
      round(tint(colour, 0.76), 0, -0.434, 0.046, 0.168, 0.043, 0.284);
    });
    gait.push({ thigh, shin, side });
    const upper = bone(torso, side * 0.243, 0.396, 0, ({ round, ball }) => {
      ball(colour, 0, 0, 0, 0.156, 0.16, 0.209);
      round(colour, 0, -0.122, 0, 0.155, 0.286, 0.178);
    });
    const lower = bone(upper, 0, -0.249, 0, ({ round, ball }) => {
      round(tone, 0, -0.126, 0, 0.112, 0.313, 0.117);
      ball(tone, 0, -0.296, 0.016, 0.119, 0.143, 0.127);
    });
    arms.push({ upper, lower, side });
    const prop = (kinds, paint) => props.push({ kinds, node: bone(lower, 0, -0.322, 0.028, paint) });
    prop(['weights'], ({ cyl, stick }) => {
      stick(metal, -0.117, 0, 0, 0.117, 0, 0, 0.042);
      for (const i of sides) cyl(ink, i * 0.113, 0, 0, 0.131, 0.065, 0.131, 0, 0, pi / 2);
    });
    if (side === 1) {
      prop(['garden'], ({ pot, stick }) => {
        pot(0x2e8489, 0, -0.074, 0, 0.179, 0.211, 0.2);
        stick(metal, 0, -0.096, 0, 0.167, -0.31, 0.081, 0.049);
      });
      prop(['paint', 'cook'], ({ stick, ball }) => {
        stick(brass, 0, 0.041, 0, 0, -0.233, 0, 0.019);
        ball(0xb2633a, 0, -0.246, 0, 0.047, 0.087, 0.048);
      });
      prop(['coffee', 'snack'], ({ cyl, add }) => {
        cyl(ivory, 0, 0, 0, 0.094, 0.124, 0.094, 1.27);
        add('ring', ivory, 0.055, 0, 0, 0.078, 0.077, 0.077);
      });
      prop(['tennis'], ({ stick, add }) => {
        stick(metal, 0, 0, 0, 0, -0.277, 0, 0.035);
        add('ring', colour, 0, -0.394, 0, 0.251, 0.345, 0.273);
      });
    }
  }
  props.push({
    kinds: ['read'],
    node: bone(torso, 0, 0.214, 0.336, ({ box }) => {
      for (const s of sides) {
        box(0xb44f35, s * 0.104, 0, 0, 0.218, 0.248, 0.032, -0.49, -s * 0.25);
        box(ivory, s * 0.104, 0, -0.019, 0.187, 0.219, 0.015, -0.49, -s * 0.25);
      }
    }),
  });
  const goggles = bone(head, 0, 0, 0, ({ round, stick }) => {
    for (const s of sides) round(0x3d849b, s * 0.098, 0.182, 0.241, 0.162, 0.101, 0.044);
    stick(ink, -0.04, 0.182, 0.248, 0.04, 0.182, 0.248, 0.029);
  });
  return { root, hips, torso, head, gait, arms, props, shadow, goggles, ripple };
}
function animate(r, a, reduced) {
  const u = scale(a.person),
    t = reduced ? 0 : a.age,
    moving = a.speed && !a.visitor && !reduced ? 1 : 0;
  const phase = reduced ? 0 : a.gait;
  const routine = a.blend ? a.job.kind : '';
  const action = a.visitor?.kind || routine;
  const { root, hips, head } = r;
  root.position.set(a.x, a.y, a.z);
  root.rotation.y = a.yaw;
  root.scale.setScalar(u);
  const sleep = ['sleep', 'nap'].includes(action),
    swimming = routine === 'swim';
  r.shadow.scale.setScalar(a.job?.target && a.blend > 0.15 ? 0 : 1);
  if (a.pet) {
    const excited = ['chase', 'play', 'greet'].includes(action),
      sniff = action === 'sniff' || action === 'groom' || action === 'treat';
    r.bowl.scale.setScalar(action === 'treat' ? 1 : 0);
    const hop = (moving && a.person.kind === 11 ? 0.067 : excited ? 0.047 : 0) * Math.abs(sin(t * 6));
    hips.position.y =
      (r.short ? 0.265 : 0.304) +
      hop +
      (moving ? 0.023 * Math.abs(sin(phase)) : 0.011 * sin(t * 2)) -
      (sleep ? 0.092 * a.blend : 0);
    r.body.rotation.x = sniff ? 0.241 : excited ? 0.128 * sin(t * 5) : 0;
    head.rotation.set(
      sleep ? 0.546 : sniff ? 0.741 + 0.157 * sin(t * 6) : action === 'cuddle' ? -0.37 : sin(t * 2) * 0.087,
      0.18 * sin(t * 2.3),
      action === 'cuddle' ? 0.22 * sin(t * 3) : 0,
    );
    r.tail.rotation.y = sin(t * (excited || action === 'cuddle' ? 11 : 4)) * (sleep ? 0.036 : 0.619);
    for (const { leg, side, dir } of r.gait)
      leg.rotation.x = sleep
        ? dir * 1.26
        : side * dir * (moving ? 0.56 * sin(phase) : excited ? 0.38 * sin(6 * t) : 0);
    return;
  }
  r.ripple.scale.setScalar(swimming ? 0.91 + 0.31 * sin(6 * t) : 0);
  r.goggles.scale.setScalar(swimming ? 1 : 0);
  const sit = a.job?.sit ? a.blend : 0,
    run = action === 'run',
    bend = action === 'pet' || action === 'feed',
    dance = action === 'dance',
    swim = swimming ? a.blend : 0;
  const step = run ? sin(t * 10) : moving * sin(phase);
  hips.position.y =
    0.867 -
    0.776 * sit -
    (sleep ? 0.682 * a.blend : 0) -
    1.014 * swim -
    (routine === 'spa' ? 1.21 * a.blend : 0) -
    (bend ? 0.258 : 0) +
    (dance ? 0.074 * sin(6 * t) : 0.032 * Math.abs(step)) +
    0.006 * sin(2 * t);
  hips.rotation.x = sleep ? -1.57 * a.blend : 1.31 * swim;
  const reach = ['wash', 'cook', 'garden', 'music', 'paint', 'work', 'billiards', 'game'].includes(action);
  r.torso.rotation.set(
    bend ? 0.696 : reach ? 0.212 : run ? 0.15 : action === 'stretch' ? -0.27 : 0.009 * sin(t),
    dance ? 0.38 * sin(t * 4) : -0.081 * step,
    dance ? 0.184 * sin(t * 3) : action === 'stretch' ? 0.333 * sin(t) : 0,
  );
  head.rotation.set(
    -0.84 * swim +
      (action === 'doze' ? 0.48 : action === 'read' ? 0.371 : bend ? 0.248 : sin(t * 2.9) * 0.061),
    0.121 * sin(t * 1.7),
    action === 'doze' ? 0.19 : action === 'chat' ? 0.088 * sin(t * 4) : 0,
  );
  for (const { thigh, shin, side } of r.gait) {
    const stride = side * step;
    thigh.rotation.x =
      -sit * 1.54 +
      (bend ? -0.833 : run ? -0.78 * stride : swimming ? side * 0.168 * sin(t * 8) : -0.491 * stride);
    shin.rotation.x = sit * 1.54 + (bend ? 1.59 : Math.max(0, stride) * (run ? 1 : 0.51));
  }
  for (const { upper, lower, side } of r.arms) {
    const wave = sin(t * 4 + side);
    let swing = side * step * 0.491,
      elbow = run ? -1.26 : -0.17,
      away = side * 0.101;
    if (action === 'wave' && side === 1) {
      swing = -1.93;
      elbow = -0.97;
      away = 0.54 + 0.32 * sin(7 * t);
    } else if (dance) {
      swing = -1.538 + 0.58 * wave;
      away = side * (0.8 + 0.427 * sin(t * 3));
    } else if (swimming) {
      swing = (t * 3.81 + (side * pi) / 2) % (2 * pi);
      away = side * 0.412;
    } else if (bend) {
      swing = -0.33 + 0.21 * sin(t * 5);
      elbow = -0.31;
    } else if (action === 'weights') {
      elbow = -1.136 + wave * 0.821;
    } else if (action === 'chat' && side === 1) {
      swing = -0.481;
      elbow = -0.852 + wave * 0.42;
      away = 0.34;
    } else if (reach || ['read', 'coffee', 'snack', 'bowl', 'tennis'].includes(action)) {
      swing = action === 'tennis' || action === 'bowl' ? sin(t * 2.5) * 1.16 : -0.556 + wave * 0.19;
      elbow = ['coffee', 'snack'].includes(action) ? -1.38 + 0.72 * sin(t * 2) : -0.96 + 0.09 * wave;
      if (action === 'read') away = side * -0.15;
    } else if (sit) {
      swing = -0.52;
      elbow = -0.81;
    }
    upper.rotation.set(swing, 0, away);
    lower.rotation.x = elbow;
  }
  for (const { kinds, node } of r.props) node.scale.setScalar(kinds.includes(action) ? 1 : 0);
}
export function cast(people, mats) {
  const entries = [],
    nodes = [];
  const rigs = people.map((person) => skeleton(person, entries, nodes));
  const group = batch(entries, mats, { cast: false });
  const matrix = new T.Matrix4(),
    empty = new T.Matrix4().makeScale(0, 0, 0);
  for (const mesh of group.children) mesh.frustumCulled = false;
  function draw(actors, visible, reduced) {
    for (const [i, r] of rigs.entries()) {
      const a = actors[i];
      r.root.visible = !a.hidden && visible(a);
      if (r.root.visible) {
        animate(r, a, reduced);
        r.root.updateMatrixWorld(true);
      }
    }

    for (const mesh of group.children) {
      for (let i = 0; i < mesh.count; i++) {
        const node = nodes[mesh.userData.ids[i]],
          part = node.parts[mesh.userData.parts[i]];
        mesh.setMatrixAt(
          i,
          node.root.visible ? matrix.multiplyMatrices(node.joint.matrixWorld, part.m) : empty,
        );
      }
      mesh.instanceMatrix.needsUpdate = true;
      mesh.boundingSphere = null;
    }
  }
  function hit(ray) {
    const h = ray.intersectObjects(
      group.children.filter((m) => !m.userData.soft),
      false,
    )[0];
    if (!h) return;
    const node = nodes[h.object.userData.ids[h.instanceId]];
    return { person: rigs.findIndex((r) => r.root === node.root), distance: h.distance };
  }
  return { group, draw, hit };
}
