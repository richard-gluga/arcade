import { icon } from './icons.js';
import {
  dossier,
  evidence,
  suspects,
  drops,
  upgrades,
  countBits,
  advanceFox,
  nextFox,
  pursuitLead,
} from './case.js';
import { DEST_BY_ID } from './data-world.js';
import { collectEvidence, connectBoard } from './evidence.js';
import { sfx } from './audio.js';
const $ = (id) => document.getElementById(id);
const name = (id) => DEST_BY_ID[id].short;
const button = (action, text, primary = false) =>
  `<button class="btn-${primary ? 'primary' : 'secondary'}" data-act="trail-${action}">${text}</button>`;
export function createTrail({ state: s, stage, active, save, render, notify, dialog, close, visit }) {
  function update(msg) {
    save(true);
    render();
    if (msg) notify(msg);
  }
  function hud() {
    const c = s.intel;
    $('sceneView').classList.toggle('night', !!(c?.kit & 1));
    const b = $('foxSignal');
    b.hidden = !c || s.phase !== 'active';
    if (b.hidden) return;
    const near = c.fox === s.loc;
    b.classList.toggle('danger', near || c.heat >= 2);
    b.querySelector('strong').textContent = c.relaxed
      ? 'Safehouse'
      : (near ? 'Intercept' : c.heat >= 2 ? 'Hunted' : c.stolen ? 'UV stolen' : 'Fox') +
        ' · ' +
        c.seconds +
        's';
    b.querySelector('small').textContent = c.relaxed ? 'Relaxed' : name(c.fox);
    b.title =
      'Fox · ' +
      name(c.fox) +
      ' · ' +
      (c.heat >= 2 ? 'Hunting you' : c.stolen ? 'Escaping' : 'Stealing the torch') +
      ' · Open safehouse';
  }
  function sheet(type) {
    const c = s.intel,
      d = dossier(c);
    const london = s.region !== 'paris',
      near = c.fox === s.loc;
    const funds = countBits(c.clues) + s.stamps.length - 2 * countBits(c.kit);
    if (type === 'choice')
      return `<span class="eyebrow">Positive match</span><h2 id="dialogTitle" tabindex="-1">${suspects[d.who]} · ${name(drops[d.where])}</h2>
 <div class="trail-grid">${button('trap', 'Ambush the Fox at the drop', true)}${button('tail', 'Tail the Fox through Hampton Court')}</div>`;
    const tracked = c.tagged || c.kit & 4;
    const title = type === 'base' ? (london ? 'London · Safehouse' : 'Paris · Safehouse') : 'Evidence board';
    const objective =
      c.heat >= 2 ? 'Hunting you' : c.stolen ? 'Fleeing with your UV torch' : 'Targeting your UV torch';
    const evidenceButtons = d.locations
      .map((loc, i) =>
        button('find' + i, c.clues & (1 << i) ? '✓ ' + evidence[i] : evidence[i] + ' · ' + name(loc)),
      )
      .join('');
    const gear = upgrades
      .map(
        (tool, i) =>
          `<button class="btn-secondary" data-act="trail-kit${i}" ${c.kit & (1 << i) || funds < 2 ? 'disabled' : ''}>${icon(['uv', 'lens', 'spark'][i])}<span>${tool} · ${c.kit & (1 << i) ? '✓' : '◆2'}</span><small>${['Spot hidden glints', 'Slip past patrols', 'Scout routes + assist chases'][i]}</small></button>`,
      )
      .join('');
    return `<span class="eyebrow">${type === 'base' ? funds + ' ◆ · 1 per clue or seal' : countBits(c.clues) + ' / 4 finds'}</span>
 <h2 id="dialogTitle" tabindex="-1">${title}</h2>
 <div class="trail-grid">${
   type === 'base'
     ? gear + button('board', 'Evidence board')
     : evidenceButtons +
       (c.clues === 15
         ? button(
             c.traced ? 'choice' : 'link',
             c.route
               ? '✓ ' + suspects[d.who] + ' · ' + c.route
               : c.traced
                 ? 'Pick a mission'
                 : 'Connect the threads',
             true,
           )
         : '') +
       button('base', (london ? 'London' : 'Paris') + ' safehouse')
 }</div>
 <p class="fox-report">${icon('lens')}Fox · ${name(c.fox)} ${tracked ? '→ ' + name(nextFox(c, s)) : ''}<br>${c.relaxed ? 'Relaxed' : objective + ' · ' + c.seconds + 's'}</p>
 <div class="trail-grid">
 ${near ? button('intercept', 'Intercept', true) : button('pursue', 'Follow Fox')}
 ${button('tag', c.tagged ? '✓ Tracker' : 'Plant tracker')}
 ${button('snare', c.trapped ? '✓ Trap armed' : 'Set trap')}
 ${button('lure', 'Send diversion')}
 </div><div class="dialog-actions">${button('notes', 'Journal')}</div>`;
  }
  function action(id) {
    const c = s.intel,
      d = dossier(c);
    close(false);
    if (id === 'board')
      return c.clues === 15 && !c.route ? action(c.traced ? 'choice' : 'link') : dialog('board');
    if (id === 'base' || id === 'notes') return dialog(id === 'notes' ? 'casebook' : 'base');
    if (id === 'choice') {
      if (!c.route) return dialog('choice');
      return $('dockTaskBtn').click();
    }
    if (id === 'link')
      return stage.mount(
        { loc: s.loc, kind: 'board', title: 'Identify the Fox' },
        (ctx) =>
          connectBoard(ctx, c, () => {
            if (!c.relaxed) {
              c.heat = 3;
              c.seconds = 5;
              save();
            }
          }),
        () => {
          c.traced = true;
          update();
          dialog('choice');
        },
      );
    if (id === 'trap' || id === 'tail') {
      c.route = id;
      return update(id === 'tail' ? 'Follow the Fox to Hampton Court' : 'Ambush at ' + name(drops[d.where]));
    }
    if (id.startsWith('find')) {
      const i = +id.at(-1);
      if (c.clues & (1 << i)) return notify(evidence[i] + ' · ' + name(d.locations[i]));
      if (s.loc !== d.locations[i]) return visit(d.locations[i]);
      return action('clue');
    }
    if (id === 'bike')
      return stage.race('bike', () => {
        c.ride = true;
        update('Shortcut secured · Search the quay');
      });
    if (id === 'clue') {
      const i = d.locations.indexOf(s.loc);
      if (i < 0 || c.clues & (1 << i)) return;
      if (s.loc === 'seine' && !c.ride) return action('bike');
      return stage.mount(
        { loc: s.loc, kind: 'evidence', title: evidence[i] },
        (ctx) => collectEvidence(ctx, c, i),
        () => {
          c.clues |= 1 << i;
          update(evidence[i] + ' secured · +1 ◆');
        },
      );
    }
    if (id === 'raid' || id === 'intercept') {
      return stage.mount(
        { loc: s.loc, kind: 'evidence', title: id === 'raid' ? 'The drop' : 'Intercept' },
        (ctx) => collectEvidence(ctx, c, 4, true),
        () => {
          if (id === 'raid') {
            c.resolved = true;
            c.proof = c.route === 'tail' || !!(c.tagged || c.trapped || c.kit & 4);
          }
          c.stolen = false;
          c.heat = 0;
          c.fox = nextFox(c);
          c.seconds = 45;
          c.trapped = false;
          update(
            id === 'raid'
              ? c.route === 'tail'
                ? 'Ledger secured'
                : 'Drop secured · Follow the boat'
              : 'Escaped · All tools recovered',
          );
        },
      );
    }
    if (id === 'pursue') return visit(c.fox);
    if (id.startsWith('kit')) {
      const i = +id.at(-1);
      if (countBits(c.clues) + s.stamps.length >= 2 * (countBits(c.kit) + 1)) c.kit |= 1 << i;
      update(upgrades[i] + ' equipped');
      return;
    }
    if (id === 'tag') {
      c.tagged = true;
      update('Tracker active · Next stop marked');
      return;
    }
    if (id === 'snare') {
      c.trapped = true;
      c.seconds = Math.min(c.seconds, 8);
      if (c.relaxed) c.stolen = false;
      return update('Trap set · Next move blocked');
    }
    if (id === 'lure') {
      c.heat = 0;
      c.fox = nextFox(c);
      if (c.fox === s.loc) c.fox = nextFox(c);
      c.seconds = 45;
      update('Decoy away · Trail clear');
      return;
    }
  }
  $('foxSignal').onclick = () => action(s.intel.fox === s.loc && !s.intel.relaxed ? 'intercept' : 'base');
  setInterval(() => {
    const c = s.intel;
    if (
      !c ||
      !active() ||
      document.hidden ||
      !document.hasFocus() ||
      stage.active ||
      s.phase !== 'active' ||
      c.relaxed
    )
      return;
    const msg = advanceFox(s);
    if (msg) {
      sfx(c.fox === s.loc ? 'trivia_miss' : 'click');
      update(msg);
    } else {
      hud();
      if (c.seconds % 10 === 0) save();
    }
  }, 1000);
  return { action, hud, sheet, blocked: () => !!pursuitLead(s) };
}
