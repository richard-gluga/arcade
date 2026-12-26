import { resident } from './residents.js';
import { piece } from './catalogue.js';
import { random } from './kit.js';
const blank = (name) => ({ name, items: [], light: 1 });
export function room(x, z, style = 0) {
  const p = [],
    floor = [24, 25, 26, 29][style],
    roof = [32, 33, 34, 35][style];
  for (const u of [-1, 1]) for (const v of [-2, 0, 2]) p.push(piece(floor, x + u, z + v));
  for (const sign of [-1, 1]) {
    for (const v of [-2, 0, 2]) p.push(piece(v === 0 ? 8 + style : 0, x + sign * 2, z + v, sign * 90));
    for (const u of [-1, 1])
      p.push(piece(sign > 0 && u === 1 ? 16 + style : 8 + style, x + u, z + sign * 3, sign > 0 ? 0 : 180));
  }
  p.push(piece(roof, x, z, 0, { y: 300 }));
  return p;
}
export function starter(type = 0) {
  if (type === 2) return blank('Meadow Plot');
  const modern = type === 1,
    plot = blank(modern ? 'Lake House' : 'Rosehill Cottage');
  const add = (...args) => plot.items.push(piece(...args)),
    r = random(581);
  const at = (id, x, z, y, rotation = 0, props = {}) => add(id, x, z, rotation, { y, ...props });
  const floor = (id, x, z, turn = 0, extra = {}) => at(id, x, z, 8, turn, extra);
  function windowBox(x, z, rot = 0) {
    at(192, x + 0.34 * Math.sin((rot * Math.PI) / 180), z + 0.34 * Math.cos((rot * Math.PI) / 180), 49, rot);
  }
  if (!modern) {
    // A cross-gabled cottage with an extended wing at the left.
    for (const x of [-4, -2, 0, 2, 4]) {
      for (const z of [-3, -1, 1]) add(x < 0 ? 24 : x > 2 ? 28 : 26, x, z);
      add(x === 0 || x === 4 ? 0 : 10, x, -4, 180);
      if (x < 0) {
        add(24, x, 3);
        add(8, x, 4);
        windowBox(x, 4);
      } else {
        add(x === 0 ? 16 : 8, x, 2);
        if (x) windowBox(x, 2);
      }
    }
    for (const z of [-3, -1, 1, 3]) {
      add(z === -1 ? 0 : 8, -5, z, 270);
      if (z === 3) add(1, -1, z, 90, { c: 0x92ac93 });
      else {
        add(z === -1 ? 8 : 1, 5, z, 90, { c: z === -1 ? -1 : 0x99b39d });
        if (z === -1) windowBox(5, z, 90);
      }
    }
    for (const z of [-3, -1, 1]) {
      add(z === -1 ? 7 : 5, -1, z, 270);
      if (z < 1) add(z === -1 ? 23 : 0, 3, z, 270);
    }
    for (const x of [-4, -2, 0, 2, 4]) add(x === 0 || x === -2 ? 7 : 5, x, 0, 180);
    at(32, 0, -1, 300, 90, { w: 150, d: 161, h: 125 });
    at(32, -3, 1.04, 300, 0, { d: 103, h: 117 });
    at(40, 2.51, -1.87, 378, 0, { h: 99 });
    at(39, 1.16, 1.015, 361, 0, { w: 114, h: 109, d: 116 });
    at(39, 3.67, 1.015, 361);
    at(38, 0.01, 2.57, 243, 90, { w: 32, d: 37, h: 42, c: 0x51796e });
    for (const x of [-0.94, 0.94]) add(41, x, 3.18, 0, { h: 83, w: 82, d: 82 });
    add(43, 0, 3.33, 0, { h: 32, d: 116 });
    for (const x of [-4.94, -1.04, 4.94]) add(41, x, x < 0 ? 4 : 2);
    for (const [x, z] of [
      [-4.95, 4.09],
      [-1.06, 4.1],
      [4.92, 2.16],
    ])
      add(193, x, z);
    for (const x of [-0.82, 0.82]) at(117, x, 2.235, 165);
    // Living and reading room, kitchen, bathroom and bedroom.
    floor(124, -3, 2.04, 90);
    floor(48, -4.35, 2.04, 90);
    floor(64, -3, 2.04, 90);
    at(140, -3, 2.04, 52);
    floor(49, -1.91, 3.04, 219);
    floor(68, -4.31, 3.51);
    at(114, -4.31, 3.51, 69);
    floor(111, -3.94, 0.399);
    floor(72, -4.15, -0.38, 180);
    floor(148, -1.65, 0.56);
    at(128, -4.84, 2.04, 183, 90);
    floor(80, -3, -2.72);
    floor(71, -4.36, -3.46);
    at(114, -4.36, -3.46, 67);
    floor(71, -1.64, -3.46);
    floor(78, -4.58, -1.55, 90);
    floor(123, -3, -1.24, 0, { w: 73, d: 62 });
    for (let j = 0; j < 4; j++) floor([91, 88, 89, 90][j], -0.39 + j * 0.956, -3.48);
    at(94, 2.47, -3.614, 170);
    floor(65, 0.98, -1.51);
    at(138, 1, -1.46, 85);
    for (const s of [-1, 1]) floor(56, 1 + s * 0.917, -1.51, -90 * s);
    floor(100, 4.03, -2.77, 90, { w: 91 });
    floor(103, 4.45, -0.74, 270);
    floor(104, 3.5, -0.6);
    floor(110, 3.64, 0.62);
    floor(60, 3.63, 1.35, 180);
    floor(70, 1.78, 0.454);
    at(312, 2.115, 0.482, 96, 0, { w: 72, h: 72, d: 72 });
    at(141, 1.54, 0.475, 96);
    at(132, 1.98, 0.206, 182);
    floor(121, 0.18, 1.09, 90, { w: 61, d: 61 });
    for (let a = 0; a < 5; a++)
      add(208, -0.2 + Math.sin(a * 0.91) * 0.57, 4.61 + a * 1.73, a * 9, { w: 93, d: 96 });
    add(228, 5.92, 6.51, 12, { w: 116, d: 111 });
    add(202, 7.46, 5.32);
    add(207, 5.68, 6.54);
    add(231, 3.916, 5.16);
    add(244, -6.04, 6.83, 38);
    add(253, -1.38, 5.31);
    add(253, 1.5, 4.64);
    for (const [x, z] of [
      [-6.9, 2.88],
      [-6.6, 3.75],
      [-1.7, 5.08],
      [-4.47, 5.067],
      [1.63, 3.037],
      [3.96, 3.09],
      [5.65, 0.76],
      [6, -1.46],
      [-5.48, 4.18],
    ]) {
      add(x > 0 ? 173 : 172, x, z);
      for (let a = 0; a < 4; a++) add([181, 180, 182, 180][a], x + r() * 1.66 - 0.83, z + 0.62 + r() * 0.46);
    }
    for (let j = 0; j < 4; j++) {
      add(180, -0.946 - j * 0.053, 6.36 + j * 0.84);
      add(181, 1.53 - j * 0.183, 5.867 + j * 0.91);
    }
    for (const a of [-1, 1]) {
      for (let j = 0; j < 5; j++) add(220, 2.19 * a + a * j * 1.88, 9.4);
      for (let j = 0; j < 8; j++) add(220, a * 10.48, 8.46 - 1.89 * j, 90);
      add(253, a * 1.245, 9.4);
    }
    add(252, 1.85, 9.84, -21);
    add(160, -7.44, 4.81, 31, { w: 134, h: 138, d: 134 });
    add(164, 8.4, -1.91, 0, { w: 109, h: 119, d: 113 });
    add(161, -5.85, -3.31, 45);
    add(162, 6.51, 1.81, 48);
    add(166, -8, -2.1);
    add(162, -6.1, 1.05);
    add(170, 9, 3.97);
    for (const [x, z] of [
      [8, 4],
      [-6.45, 7.57],
      [8.74, 7.05],
      [-8, -1.9],
      [5.9, 1.8],
      [-4.37, 8.5],
      [3.57, 8.726],
    ]) {
      add(177, x, z);
      add(188, x + 0.48, z + 0.54);
      add(173, x - 0.6, z + 0.22);
      add(180, x - 0.24, z + 0.93);
    }
  } else {
    for (let a = 0; a < 2; a++) {
      const x = a * 4 - 2;
      for (const p of room(x, -1, 3)) {
        if (p.x === 0 || p.i === 35) continue;
        if (p.i < 8) p.i = 4;
        plot.items.push(p);
      }
    }
    for (const p of room(-2, -1, 3)) {
      if (p.x === 0 && p.z === -100) p.i = 19;
      p.f = 1;
      plot.items.push(p);
    }
    // The stairs rise into a two-panel opening on the roof terrace.
    add(45, 2.91, -0.22);
    for (const x of [1, 3]) {
      for (const z of [-3, -1, 1]) if (x === 1 || z === -3) add(26, x, z, 0, { f: 1 });
      for (const z of [-3.96, 1.96]) add(44, x, z, 0, { f: 1 });
    }
    for (const z of [-3, -1, 1]) add(44, 3.96, z, 90, { f: 1 });
    for (const z of [-1, 1]) add(44, 2, z, 90, { f: 1 });
    add(245, 1, 0.83, 90, { f: 1, y: 8, w: 86 });
    add(152, 0.64, -3.41, 0, { f: 1, y: 8 });
    add(112, 1.36, -2.92, 0, { f: 1, y: 8 });
    add(192, 0.87, 2.12, 0, { f: 1, y: 61 });
    add(80, -2, -2, 0, { f: 1 });
    add(72, -3.61, 0.5, 90, { f: 1 });
    add(120, -2, 0.28, 0, { f: 1 });
    floor(50, -3.33, -0.82, 90);
    floor(120, -1, -0.82);
    floor(64, -1, -0.82);
    floor(112, -3, -2.9);
    floor(70, -1.48, -3.48);
    at(146, -1.48, -3.48, 96);
    at(312, -1.27, -0.79, 52, 90);
    floor(148, 1.19, 0.65);
    floor(90, 0.48, -3.38);
    floor(89, 1.43, -3.38);
    floor(91, 2.42, -3.38);
    for (const x of [-3, -1, 1, 3]) add(212, x, 3);
    add(229, 0.7, 6.6, 90);
    add(247, -3.6, 5);
    add(245, -3.663, 6.2, 90);
    add(245, -4.78, 6.2, 90);
    for (const x of [-7, 7]) for (let j = 0; j < 8; j++) add(176, x, 8 - 2 * j, 90);
    for (const x of [-6, 6]) {
      add(169, x, 2.42);
      add(205, x, -1.37);
      add(205, x, -2.66);
      add(169, x, 8.29);
    }
  }
  return plot;
}
export const initial = () => ({
  version: 1,
  active: 0,
  placed: 0,
  plots: [
    { ...starter(), household: [resident(0), resident(1), resident(0, 4)] },
    { ...starter(1), household: [resident(1), resident(1, 8)] },
    starter(2),
  ],
});
