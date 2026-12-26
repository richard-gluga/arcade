import {
  fieldWork,
  workTitle,
  stageName,
  pointFor,
  percent,
  returnPath,
  routeDistance,
  group,
  blocked,
  cancellable,
  workTime,
  conflict,
} from './work.js';
import { icon } from './icons.js';
import { workGroups } from './contract.js';
import { quote } from './development.js';

const timeText = (s, j) =>
  j.op === 'home' && j.left === j.total ? Math.ceil(routeDistance(s)) + ' m' : Math.ceil(j.left) + 's';
const symbols = {
  sensor: 'scan',
  safety: 'power',
  lab: 'science',
  site: 'build',
  module: 'build',
  crew: 'crew',
  garage: 'car',
  factory: 'build',
  cargo: 'cargo',
  yard: 'launch',
};
export function workSummary(s, g, paused) {
  const button = document.getElementById('work');
  if (!s.work.length) {
    button.hidden = true;
    return;
  }
  const j = fieldWork(s) || s.work.at(-1);
  const why = blocked(s, j, g);
  const text = paused ? 'Paused' : why ? 'On hold' : stageName(s, j);
  const count = s.work.length > 1 ? ' +' + (s.work.length - 1) : '';
  const title = workTitle(s, j),
    team = group(j);
  const symbol = symbols[team] || { home: 'car', core: 'science', extract: 'alloy' }[j.op] || 'launch';
  const time = timeText(s, j);
  button.hidden = false;
  const key = [title, text, count, symbol, why].join('/');
  if (button.dataset.label !== key) {
    button.dataset.label = key;
    button.dataset.team = team;
    button.classList.toggle('held', !!why || paused);
    button.innerHTML =
      icon(symbol) +
      '<span><small>' +
      text +
      count +
      '</small><b>' +
      title +
      '</b></span><strong></strong><i></i>';
    button.title = why || 'View all work';
  }
  if (button.querySelector('strong').textContent !== time) button.querySelector('strong').textContent = time;
  const offset = percent(j);
  button.classList.toggle('enroute', j.op === 'home' && j.total === j.left);
  button.style.setProperty('--progress', offset);
}
export function workPanel(s, g, history) {
  return (
    '<p>Close the panel to resume work. Timers follow colony speed.</p>' +
    s.work
      .map((j, i) => {
        const why = blocked(s, j, g);
        const where = pointFor(s, j);
        const canFocus = where && !s.rover.driving;
        const f = Math.round(percent(j) * 100);
        return (
          '<section class="item order"><div class="row"><b>' +
          workTitle(s, j) +
          '</b><span>' +
          timeText(s, j) +
          '</span></div>' +
          '<progress max="100" value="' +
          f +
          '"></progress><div class="actions">' +
          (why
            ? '<span class="warn">On hold · ' + why + '</span>'
            : '<span class="ok">' +
              stageName(s, j) +
              (j.op === 'home' && j.left === j.total ? '' : ' · ' + f + '%') +
              '</span>') +
          (canFocus ? '<button data-a="focusWork:' + i + '">Locate</button>' : '') +
          (cancellable(j)
            ? '<button data-a="stopWork:' +
              i +
              '">' +
              (['build', 'learn'].includes(j.op) ? 'Cancel & refund' : 'Stop') +
              '</button>'
            : '') +
          '</div></section>'
        );
      })
      .join('') +
    (history.length
      ? '<h3>Recently completed</h3>' + history.map((v) => '<p>✓ ' + v + '</p>').join('')
      : '') +
    '<button class="primary" data-a="close">Back to map</button>'
  );
}

// Quotes are computed on panel open and match the price checks used to start work.
export function describeOrders(panel, s, selected) {
  for (const el of panel.querySelectorAll('[data-a]')) {
    if (el.disabled) continue;
    const [cmd, value, arg] = el.dataset.a.split(/[:-]/);
    if (cmd === 'build') continue;
    const op = cmd === 'act' ? value : cmd === 'choose' ? 'build' : cmd;
    if (!Object.hasOwn(workGroups, op) && op !== 'outpost') continue;
    const k = ['repair', 'scrap', 'refit', 'travel'].includes(op)
      ? s.buildings.indexOf(selected)
      : op === 'learn' || op === 'build'
        ? value
        : Number(cmd === 'act' ? arg : value) || 0;
    const busy = conflict(s, op, k);
    if (busy) {
      el.disabled = true;
      el.title = busy;
      if (!el.classList.contains('card')) el.textContent = busy;
      continue;
    }
    const key = op === 'refit' ? { fit: quote(s, selected, Number(value))?.tier } : k;
    const t = workTime(s, op, key);
    if (!t) continue;
    const unit = document.createElement('span');
    unit.className = 'duration';
    unit.textContent = ' · ' + t + 's';
    (el.querySelector('strong') || el).append(unit);
  }
}

// Animation is derived from the job, so a reload reconstructs the same site.
function stroke(c, x, y, a, b, color, size = 1.4) {
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(a, b);
  c.strokeStyle = color;
  c.lineWidth = size;
  c.stroke();
}
function sparks(c, x, y, u, t) {
  c.fillStyle = '#e5fffe';
  c.beginPath();
  c.arc(x, y, Math.max(2, u * 0.09), 0, Math.PI * 2);
  c.fill();
  for (let i = 0; i < 11; i++) {
    const f = (t * 2.6 + i * 0.37) % 1;
    const dx = Math.cos(i * 2.38) * f * u * 0.66,
      dy = u * f * (1.45 * f - 0.8 - Math.sin(i * 2.38) * 0.42);
    stroke(c, x + dx * 0.79, y + dy * 0.68, x + dx, y + dy, i % 3 ? '#ffbd5d' : '#b3ffff', 1.4);
  }
}
export function construction(c, p, u, j, draw) {
  const f = percent(j),
    t = j.total - j.left;
  const tall = ['arcology', 'elevator', 'observatory', 'rocket'].includes(j.key.kind);
  const w = 2.2 * u,
    h = (tall ? 6.6 : 3.9) * u;
  c.save();
  c.translate(p.x, p.y);
  c.lineJoin = 'round';
  // Octagonal foundation with alternating hazard strips.
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = ((i + 0.5) * Math.PI) / 4;
    c.lineTo(Math.cos(a) * w * 1.17, Math.sin(a) * w * 0.67);
  }
  c.closePath();
  c.fillStyle = '#19273ce6';
  c.fill();
  c.strokeStyle = '#b1c0ce';
  c.lineWidth = 2;
  c.stroke();
  c.setLineDash([u * 0.32, u * 0.25]);
  c.strokeStyle = '#ffa443';
  c.lineWidth = 3;
  c.stroke();
  c.setLineDash([]);
  const height = Math.min(1, f * 3) * h;
  for (const sign of [-1, 1]) {
    const x = sign * w;
    for (let a = 0; a < height; a += u * 0.6) {
      const b = Math.min(height, a + u * 0.6);
      stroke(c, x, -a, x + sign * u * 0.2, -b, '#c3d7e2');
      stroke(c, x + sign * u * 0.2, -a, x, -b, '#c3d7e2');
    }
    for (const edge of [0, 0.2])
      stroke(
        c,
        x + sign * u * edge,
        u * 0.33,
        x + sign * u * edge,
        -height,
        '#f7a448',
        Math.max(1.5, u * 0.07),
      );
    stroke(c, x - 0.16 * u, -height, x + 0.16 * u, -height, '#fff3a2', 3);
  }
  stroke(c, -w, -height, w, -height, '#ffb14d', 3);
  stroke(c, -w, -height + 3, w, -height + 3, '#634130', 1);
  const cut = 1.25 * u - (h + 1.8 * u) * Math.min(1, Math.max(0, (f - 0.11) / 0.81));
  c.restore();
  c.save();
  c.globalAlpha = 0.18;
  draw();
  c.restore();
  c.save();
  c.beginPath();
  c.rect(p.x - w * 2, p.y + cut, w * 4, h + 4 * u);
  c.clip();
  draw();
  c.restore();
  c.save();
  c.translate(p.x, p.y);
  const weldX = w * 0.78 * Math.sin(t * 4),
    weldY = Math.max(cut, -height + u * 0.25);
  stroke(c, weldX, -height, weldX, weldY, '#cdddeb', 1.7);
  c.fillStyle = '#e9aa5f';
  c.fillRect(weldX - u * 0.25, -height - u * 0.12, u * 0.5, u * 0.32);
  stroke(c, -w * 0.84, weldY, w * 0.84, weldY, '#89ffffb0', 1.2);
  sparks(c, weldX, weldY, u, t);
  c.restore();
}
export function workOverlay(c, s, project, u, visible) {
  for (const j of s.work) {
    if (j.op === 'home') {
      const path = returnPath(j);
      if (!path?.length) continue;
      const p = project(s.rover);
      c.save();
      c.beginPath();
      c.moveTo(p.x, p.y);
      for (const pt of path) {
        const q = project(pt);
        c.lineTo(q.x, q.y);
      }
      c.strokeStyle = '#071b2ec9';
      c.lineWidth = 4;
      c.stroke();
      c.setLineDash([8, 6]);
      c.lineDashOffset = -s.x.distance * 3;
      c.strokeStyle = '#8ffff0';
      c.lineWidth = 2;
      c.stroke();
      c.restore();
      continue;
    }
    const field = ['core', 'extract'].includes(j.op);
    if (!field && s.site) continue;
    const b = pointFor(s, j);
    if (!b || !visible(b, 8)) continue;
    const p = project(b),
      f = percent(j),
      t = j.total - j.left;
    const color = group(j) === 'lab' ? '#94e9ff' : field ? '#6bffde' : '#ffb763';
    c.save();
    if (field) {
      const r = project(s.rover);
      stroke(c, r.x, r.y - u * 0.68, p.x, p.y - u * 0.25, '#6efff7', 2);
      sparks(c, p.x, p.y - u * 0.25, u, t);
      c.beginPath();
      c.arc(p.x, p.y - u * 0.45, u * 1.15, -Math.PI / 2, Math.PI * (2 * f - 0.5));
      c.strokeStyle = color;
      c.lineWidth = 3;
      c.stroke();
    }
    if (group(j) === 'module')
      sparks(c, p.x + u * Math.cos(4 * t), p.y - u * (1 + Math.sin(4 * t) * 0.5), u, t);
    const name = stageName(s, j) + '  ' + Math.floor(f * 100) + '%';
    c.font = 'bold 11px system-ui';
    c.textAlign = 'center';
    const w = c.measureText(name).width + 20;
    const y =
      p.y -
      u * (field ? 2 : ['rocket', 'elevator', 'arcology', 'observatory'].includes(b.kind) ? 7 : 4.2) -
      23;
    c.translate(Math.round(p.x), Math.round(y));
    c.beginPath();
    c.roundRect(-w / 2, 0, w, 24, 6);
    c.fillStyle = '#08111eec';
    c.fill();
    c.fillStyle = color;
    c.fillText(name, 0, 15);
    c.fillRect(-w / 2 + 4, 20, (w - 8) * f, 2);
    c.restore();
  }
}
