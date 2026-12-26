import { homeSlots, originalSlots, validPlot, validState, validHome } from './contract.js';
import { initial } from './plots.js';

// Keep slots 1–3 in their original SDK document. Later slots are independent
// records, so a large build can never use a neighbouring home's allowance.
export function progress(state) {
  const { active, placed, plots, version } = state;
  return {
    version: active >= originalSlots ? 2 : version,
    active,
    placed,
    plots: plots.slice(0, originalSlots),
  };
}
export function collection(main, homes) {
  const state = validState(main) ? structuredClone(main) : initial();
  for (let i = originalSlots; i < homeSlots; i++) {
    if (validHome(homes[i])) state.plots[i] = structuredClone(homes[i].plot);
  }
  if (!state.plots[state.active]) state.active = 0;
  return state;
}
export const slots = Array.from({ length: homeSlots }, (_, i) => i);
export const openSlot = (state, unavailable) =>
  slots.find((i) => i >= originalSlots && !state.plots[i] && !unavailable(i));
export function namedHome(plot, name) {
  const copy = { ...structuredClone(plot), name: name.trim() };
  return validPlot(copy) ? copy : null;
}

// A small plan view from the saved geometry. Drawing it in 2D keeps the
// active WebGL scene, camera and household untouched while browsing homes.
export function drawHome(canvas, plot) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { items, land } = plot;
  const colour = (c) => '#' + c.toString(16).padStart(6, '0');
  const span = Math.min(
    21,
    Math.max(7, ...items.map((p) => Math.max(Math.abs(p.x), Math.abs(p.z)) / 100 + 1.5)),
  );
  const scale = canvas.width / (2 * span);
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.scale(scale, scale);
  ctx.fillStyle = [
    '#a5bf71',
    '#bacb83',
    '#e9efe9',
    '#c1cf89',
    '#94c385',
    '#86b781',
    '#caba75',
    '#cebfaa',
    '#f6d49a',
  ][plot.site || 0];
  ctx.fillRect(-21, -21, 42, 42);
  for (let j = 0; j < 1681; j++) {
    const t = land ? Number(land[j * 3 + 2]) : 0;
    ctx.fillStyle = [
      '#ffffff0c',
      '#edce90',
      '#a2785c',
      '#dde0dc',
      '#58b7bf',
      '#d5c3a8',
      '#849d52',
      '#726b65',
      '#d18a6a',
    ][t];
    if (t || (j * 31) % 7 < 2) ctx.fillRect((j % 41) - 20.5, Math.floor(j / 41) - 20.5, 1.03, 1.03);
  }
  const sorted = items.slice().sort((a, b) => a.f - b.f || a.y - b.y || a.i - b.i);
  for (const p of sorted) {
    const { i } = p;
    ctx.save();
    ctx.translate(p.x / 100, p.z / 100);
    ctx.rotate((-p.r * Math.PI) / 180);
    ctx.scale(((p.v & 2 ? -1 : 1) * p.w) / 100, p.d / 100);
    const box = (w, d, c, x = 0, z = 0) => {
      ctx.fillStyle = c;
      ctx.fillRect(x - w / 2, z - d / 2, w, d);
    };
    const dot = (r, c, x = 0, z = 0) => {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(x, z, r, 0, Math.PI * 2);
      ctx.fill();
    };
    const tint = (c) => (p.c < 0 ? c : colour(p.c));
    if (i === 256) {
      ctx.restore();
      continue;
    }
    if (p.plan) {
      ctx.fillStyle = p.v & 1 ? '#6c9c45' : tint(i === 35 ? '#f6ebdc' : i === 36 ? '#d6eeeb' : '#dbb288');
      ctx.beginPath();
      for (const pair of p.plan.match(/.{8}/g))
        ctx.lineTo((parseInt(pair.slice(0, 4), 16) - 4000) / 100, (parseInt(pair.slice(4), 16) - 4000) / 100);
      ctx.fill();
    } else if (i <= 23) box(2, 0.28, tint('#6b503f'));
    else if (i < 32 || (i >= 208 && i < 220) || i === 46)
      box(2, i === 46 ? 1.3 : 2, p.v & 1 ? '#739d45' : tint('#e3b885'));
    else if (i <= 38) {
      box(4.55, 6.6, '#53644766', 0.14, 0.26);
      box(
        4.3,
        6.35,
        p.v & 1
          ? '#769d43'
          : tint(['#d5764e', '#607886', '#b28561', '#f6eee1', '#bde3e1', '#955346', '#ae886b'][i - 32]),
      );
      if (i !== 35 && i !== 36) {
        box(2.1, 6.35, '#48252033', 1.06);
        box(0.1, 6.35, '#fff5d4bb');
      }
    } else if (i >= 160 && i < 172) {
      dot(1.55, '#324e4255', 0.24, 0.3);
      dot(1.35, tint(i === 160 ? '#efb2bb' : '#396a47'));
      dot(1.06, i === 160 ? '#ffdbd3' : '#619646', -0.18, -0.21);
    } else if (i >= 172 && i <= 207) dot(0.52, i >= 180 && i <= 191 ? '#f1baa7' : '#537e39');
    else if (i === 228 || i === 229 || i === 232) {
      box(5.2, 3.8, '#f8edcb');
      box(4.7, 3.3, '#58bdc9');
    } else if (i >= 2320 && i < 2336) box(7, 6, tint('#e7d6ae'));
    else box(0.84, 0.69, tint('#937161'));
    ctx.restore();
  }
}
