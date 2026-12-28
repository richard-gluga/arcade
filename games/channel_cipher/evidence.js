import { corners, rivet } from './engraving.js';
import { board, disc, label, point, repeat } from './instruments.js';
import { dossier, suspects, printing, evidence } from './case.js';
import { figure } from './encounters.js';
import { sfx } from './audio.js';

const stops = ['Tower', 'Borough', 'City'];
const paper = '#f3e2bd',
  ink = '#162438',
  red = '#a73128';
const photo = (hat) => `<g transform="translate(0 2) scale(.72)">${figure('#df3732', hat)}</g>`;
function print(mark) {
  const type = printing.indexOf(mark);
  return `<g fill="none" stroke="#35436a" stroke-width="2.6">${repeat(8, (i) => {
    const r = 7 + 3 * i;
    return type === 2
      ? `<ellipse rx="${r * 0.86}" ry="${r}"/>`
      : `<path d="M${-r} 23 Q${type ? -42 : -r} ${-i * 7} 0 ${-i * 4} T${r} 23"/>`;
  })}</g>`;
}
const ticket = (title, subtitle) =>
  `<path fill="#edc16a" stroke="#70482b" stroke-width="2" d="M-54 -32H54V-6L47 0L54 6V32H-54L-45 23L-54 10L-45 -4L-54 -12Z"/>${label(0, -13, title, 18, ink)}${label(0, 12, subtitle, 20, red)}`;
function exhibits(c) {
  const d = dossier(c);
  const platform = (i) => ((i === (d.where + 1) % 3) !== !!(c.seed & 1024) ? '06' : '09');
  const hour = (i) => ((i === (d.where + 2) % 3) !== !!(c.seed & 2048) ? '22:15' : '21:40');
  return {
    items: [
      photo(d.hat(d.who)),
      print(printing[d.mark]),
      ticket('Platform', platform(d.where)),
      ticket('Cab fare', hour(d.where)),
    ],
    platform,
    hour,
  };
}

// The safe window is determined by the moving patrol, with identical timing for touch and keys.
export function collectEvidence({ field, controls, on, say, tally, done, reduced }, c, index, raid = false) {
  const { items } = exhibits(c);
  const pic = raid ? ticket(c.route === 'trap' ? 'Arrest' : 'Ledger', '✦') : items[index];
  const svg = board(
    field,
    560,
    410,
    `<rect x="21" y="38" width="518" height="338" rx="14" fill="url(#enamel)" stroke="url(#brass)" stroke-width="7"/>
 <rect x="28" y="45" width="504" height="324" rx="10" stroke="#ce9554" fill="url(#brocade)"/>
 ${corners(32, 49, 496, 316, 0.65)}
 ${repeat(
   3,
   (i) => `<g transform="translate(${108 + i * 172} 176)">
 <rect x="-71" y="-96" width="142" height="192" fill="url(#varnish)" stroke="#d6ad68" stroke-width="4"/>
 <rect x="-60" y="-85" width="120" height="170" fill="${c.kit & 1 ? '#a9efd3' : '#efcd92'}"/>
 <rect x="-60" y="-85" width="120" height="170" fill="url(#leaf)" opacity=".36"/>
 <path d="M-60 -55L-25 -85H-4L-60 -30ZM-60 43L55 -85H60V-67L-60 65Z" fill="#fff3"/>
 ${rivet(-60, -94)}${rivet(60, -94)}
 <path d="M-60 -42H60M0 -85V-42" stroke="#61442c" stroke-width="6"/>
 <g data-pane="${i}"></g>
 <rect x="-75" y="87" width="150" height="12" fill="url(#leaf)" rx="3"/>
 ${disc(0, 123, 18, 'url(#enamel)', 'url(#brass)', 2)}${label(0, 122, i + 1)}</g>`,
 )}
 <g id="guard"><path d="M0 333L-80 55H80Z" fill="#fb51375c"/>${disc(0, 335, 25, '#213659')}${label(0, 335, '★', 28)}</g>`,
  );
  const panes = [...svg.querySelectorAll('[data-pane]')],
    guard = svg.querySelector('#guard');
  const goal = (c.seed + index) % 3;
  let t = 0,
    block = false,
    cursor = 1,
    finished = 0,
    remaining = index === 1 && !raid ? 3 : 1;
  const decoys = [photo(false).replace('#df3732', '#226598'), ticket('VOID', '×')];
  panes.forEach((el, i) => (el.innerHTML = i === goal ? pic : decoys.pop()));
  const verb = raid ? (c.route === 'trap' ? 'Catch' : 'Seize') : ['Snap', 'Dust', 'Take', 'Take'][index];
  const prompt = raid
    ? 'Find the gold star'
    : [
        'Find the red scarf',
        'Dust the print three times',
        'Take the numbered ticket',
        'Grab the cab receipt',
      ][index];

  const safe = c.relaxed || !!(c.kit & 2);
  const instruction = prompt + (safe ? '.' : '. Avoid the red beam.');
  guard.style.display = safe ? 'none' : '';
  say(instruction);
  controls.innerHTML = `<button class="btn-primary">${verb}</button>`;
  function shine() {
    panes.forEach((el, i) =>
      el.parentNode.firstElementChild.setAttribute('stroke', i === cursor ? '#64ffdc' : '#d6ad68'),
    );
  }
  function take(i) {
    if (finished) return;
    cursor = i;
    shine();
    if (i !== goal || block) {
      sfx('trivia_miss');
      say(i !== goal ? 'Decoy! ' + instruction : 'Patrol! Try when the light moves off.');
      return;
    }
    sfx('spot');
    if (--remaining) {
      say('Dust × ' + remaining);
      panes[i].style.opacity = 0.6 + 0.2 * (3 - remaining);
      return;
    }
    finished = 0.48;
    guard.style.display = 'none';
    say(raid ? 'Operation complete' : evidence[index] + ' pinned to the board');
  }
  shine();
  on(controls, 'click', () => take(cursor));
  let brush;
  function inspect(p) {
    if (p.y > 48 && p.y < 318) take(Math.max(0, Math.min(2, Math.floor((p.x - 22) / 172))));
  }
  on(svg, 'pointerdown', (e) => {
    brush = point(svg, e);
    svg.setPointerCapture(e.pointerId);
    inspect(brush);
  });
  on(svg, 'pointermove', (e) => {
    if (index !== 1 || !brush || !svg.hasPointerCapture(e.pointerId)) return;
    const p = point(svg, e);
    if (Math.hypot(p.x - brush.x, p.y - brush.y) > 18) {
      brush = p;
      inspect(p);
    }
  });
  return {
    key(k, d) {
      if (/^[123]$/.test(k)) take(+k - 1);
      else if (d !== undefined) {
        cursor = (cursor + (d < 2 ? 2 : 1)) % 3;
        shine();
      } else if (k === ' ' || k === 'enter') take(cursor);
      else return false;
    },
    tick(dt) {
      if (finished) {
        if ((finished -= dt) <= 0) done();
        return;
      }
      t += dt;
      if (!reduced && !safe && index === 0)
        panes[goal].setAttribute(
          'transform',
          'translate(' + Math.cos(t * 2.7) * 27 + ' ' + Math.sin(t * 3.4) * 5 + ')',
        );
      const x = 280 + 205 * Math.sin(t * 1.45);
      block = !safe && Math.abs(108 + 172 * goal - x) < 72;
      guard.setAttribute('transform', 'translate(' + x + ' 0)');
      tally(block ? 'Patrol' : 'Clear');
    },
    hint: () => prompt + ' · Window ' + (goal + 1),
  };
}

export function connectBoard({ field, controls, on, say, tally, done }, c, wrong) {
  const d = dossier(c);
  const { items, hour, platform } = exhibits(c);
  let links = [-1, -1],
    row = 0,
    cursor = 0,
    drag;
  const pin = (x, y) =>
    disc(x + 1, y + 3, 8, '#1b112670', 'none') +
    disc(x, y, 7, red, paper, 1.8) +
    disc(x - 2, y - 2, 2, '#ffceb4', 'none');
  const paperCard = (x, y, w, h, content) =>
    `<g transform="translate(${x} ${y})"><rect x="${-w / 2 + 3}" y="${-h / 2 + 5}" width="${w}" height="${h}" fill="#20171288"/><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="4" fill="${paper}"/>${corners(-w / 2 + 4, -h / 2 + 4, w - 8, h - 8, 0.52)}<path d="M${w / 2 - 21} ${h / 2}l21 -21v21Z" fill="#cd986c77"/>${content}</g>`;
  const svg = board(
    field,
    600,
    534,
    `<rect id="backing" x="8" y="9" width="584" height="516" rx="10" fill="url(#varnish)" stroke="url(#brass)" stroke-width="7"/>
 ${repeat(
   2,
   (j) => `<g id="row${j}" transform="translate(0 ${j * 250})">
 <rect x="13" y="15" width="574" height="245" fill="url(#oak)"/>${repeat(12, (i) => `<path d="M15 ${24 + i * 20}h570" stroke="#ffd68d13" stroke-width="2"/>`)}
 ${paperCard(
   150,
   75,
   248,
   100,
   `<g transform="translate(-58 -10)">${items[2 * j]}</g><g transform="translate(58 -10)">${items[2 * j + 1]}</g>
 ${label(0, 36, j ? 'Ticket + receipt' : 'Photo + ' + printing[d.mark], 19, ink)}`,
 )}
 ${label(432, 52, j ? 'Which stop?' : 'Who is the Fox?', 27)}
 ${label(432, 88, j ? 'Platform + time' : 'Match hat + print', 19)}
 ${repeat(3, (i) =>
   paperCard(
     110 + i * 190,
     201,
     168,
     104,
     `${j ? label(0, -12, platform(i) + ' · ' + hour(i), 23, ink) : `<g transform="translate(-34 -10) scale(.85)">${photo(d.hat(i))}</g>${label(32, -9, d.print(i), 18, ink)}`}
 ${label(0, 32, j ? stops[i] : suspects[i], 23, red)}`,
   ),
 )}
 <g id="wire${j}"></g>${pin(150, 123)}${repeat(3, (i) => pin(110 + 190 * i, 151))}
 </g>`,
 )}
 <rect id="cursor" fill="none" width="178" height="114" rx="6" stroke="#6cffe8" stroke-width="4"/>`,
  );
  // Keep both rows readable in short landscape viewports.
  let wide;
  function layout() {
    wide = field.clientWidth > field.clientHeight * 1.85;
    svg.setAttribute('viewBox', wide ? '0 0 1200 284' : '0 0 600 534');
    const backing = svg.querySelector('#backing');
    backing.setAttribute('width', wide ? 1184 : 584);
    backing.setAttribute('height', wide ? 266 : 516);
    svg.querySelector('#row1').setAttribute('transform', wide ? 'translate(600 0)' : 'translate(0 250)');
    draw();
  }
  function boardPoint(e) {
    const p = point(svg, e);
    if (wide && p.x >= 600) {
      p.x -= 600;
      p.y += 250;
    }
    return p;
  }
  function draw() {
    svg
      .querySelector('#cursor')
      .setAttribute(
        'transform',
        `translate(${21 + 190 * cursor + (wide ? row * 600 : 0)} ${144 + (wide ? 0 : row * 250)})`,
      );
    links.forEach((v, i) => {
      const to = drag && i === row ? drag : v < 0 ? null : { x: 110 + 190 * v, y: 151 + 250 * i };
      svg.querySelector('#wire' + i).innerHTML = to
        ? `<path d="M150 123L${to.x} ${to.y - i * 250}" stroke="#650f22" stroke-width="6"/><path d="M150 122L${to.x} ${to.y - i * 250 - 1}" stroke="#fb6256" stroke-width="3"/>`
        : '';
    });
    tally(links.filter((x) => x >= 0).length + '/2');
  }
  function link(i) {
    links[row] = cursor = i;
    if (links[1 - row] < 0) row = 1 - row;
    sfx('click');
    draw();
  }
  function accuse() {
    if (links.includes(-1)) {
      say('Connect both pairs first.');
      return;
    }
    if (links[0] !== d.who || links[1] !== d.where) {
      wrong();
      sfx('trivia_miss');
      row = links[0] !== d.who ? 0 : 1;
      links[row] = -1;
      say(
        (c.relaxed ? 'False lead! ' : 'Fox alerted! ') +
          (row ? 'Check platform and time.' : 'Match both the hat and the print.'),
      );
      draw();
      return;
    }
    done();
  }
  say('Drag threads or tap one suspect and one stop.');
  controls.innerHTML = '<button class="btn-primary">Accuse</button>';
  on(controls, 'click', accuse);
  on(svg, 'pointerdown', (e) => {
    const p = boardPoint(e);
    row = p.y > 266 ? 1 : 0;
    drag = p;
    svg.setPointerCapture(e.pointerId);
    draw();
  });
  on(svg, 'pointermove', (e) => {
    if (drag) {
      drag = boardPoint(e);
      draw();
    }
  });
  on(svg, 'pointercancel', () => {
    drag = null;
    draw();
  });
  on(svg, 'pointerup', (e) => {
    if (!drag) return;
    drag = null;
    const p = boardPoint(e);
    if (Math.abs(p.y - 201 - row * 250) < 66) link(Math.max(0, Math.min(2, Math.floor((p.x - 15) / 190))));
    else draw();
  });
  layout();
  on(window, 'resize', layout);
  return {
    key(k, dir) {
      if (dir === 0 || dir === 2) cursor = (cursor + (dir === 0 ? 2 : 1)) % 3;
      else if (dir === 1 || dir === 3) row = 1 - row;
      else if (/^[123]$/.test(k)) link(+k - 1);
      else if (k === ' ') link(cursor);
      else if (k === 'enter') links.includes(-1) ? link(cursor) : accuse();
      else return false;
      draw();
    },
    hint: () => suspects[d.who] + ' · ' + stops[d.where],
  };
}
