import { pages, briefing } from './briefing.js?belt=1';
import {
  ores,
  ships,
  parts,
  worlds,
  cost,
  price,
  dockBonus,
  proceeds,
  contract,
  docked,
} from './flight.js?belt=1';
import { capacity, load, missions } from './progress.js';
import { icon } from './icons.js?belt=1';
import { mix } from './audio.js?belt=1';
import { thumbnail } from './scene.js?belt=1';
export const fmt = (n) => n.toLocaleString('en-US');
export const money = (n) => icon('credit') + fmt(n);
const $ = (id) => document.getElementById(id);
const button = (id, text, css = 'secondary', off = false) =>
  `<button class="${css}" data-do="${id}" ${off ? 'disabled' : ''}>${text}</button>`;
const go = (id, text) => `<button class="secondary" data-view="${id}">${text}</button>`;
const art = (i, ship = false) =>
  `<canvas width="160" height="150" data-art="${i}" data-ship="${ship}"></canvas>`;
const row = (first, name, desc, action, css = '') =>
  `<div class="row ${css}">${first}<div><strong>${name}</strong><small>${desc}</small></div>${action}</div>`;
const actions = (...buttons) => `<div class="buttons">${buttons.join('')}</div>`;
const back = () => button('back', 'Resume flight', 'gold');
const titles = {
  pause: ['Driftforge', 'Flight paused'],
  help: ['Pilot manual', 'How to play'],
  market: ['Orbital exchange', 'Ore market'],
  galaxy: ['Navigation', 'Galaxy map'],
  shipyard: ['Shipyard', 'Upgrades'],
  fleet: ['Shipyard', 'Fleet'],
  signal: ['Signal decoded', 'Discovery'],
  contracts: ['Mining guild', 'Contracts'],
  cycle: ['Jump gate', 'Next galaxy'],
};
function content(view, s, receipt) {
  const c = contract(s);
  switch (view) {
    case 'pause':
      return `<div class="spread"><b>Sound</b><label class="line"><input type="checkbox" id="silent" ${mix.muted ? 'checked' : ''}>Mute all</label></div>
      ${['music', 'effects'].map((k) => `<label class="line">${k === 'music' ? 'Music' : 'Effects'}<input type="range" id="${k}" min="0" max="100" value="${mix[k]}"><output>${mix[k]}%</output></label>`).join('')}
      ${actions(go('help', 'How to play'), button('records', 'Rankings'), s.front.job?.id === missions ? '' : s.front.job ? go('orders', 'Orders') : go('campaign', 'Campaign'))}
      ${actions(button('privacy', 'Privacy'), document.fullscreenEnabled ? button('screen', document.fullscreenElement ? 'Exit fullscreen' : 'Fullscreen') : '')}
      ${back()}`;
    case 'help':
      return `<p><b>Campaign (C).</b> Fight the Hollow Fleet. Steer to evade, press Space to repel shots, Shift to dash and E to fly to the objective. Between stages your hull repairs automatically after five seconds. Choose ×2 for a tougher fight with double the next bounty and no repair.</p><p><b>Fly.</b> Tap open space or use WASD / arrow keys. Tap a crystal asteroid or press Space to track it. Steer while cutting to dodge. Leave laser range and your cut fades.</p>
      <p><b>Time your cut.</b> Let the laser finish, or tap Mine again as the white line crosses the gold band for an instant cut worth ${s.front.ratings[53] ? 75 : 50}% more. Land three perfect cuts in a row for 12 seconds of double prices on all ore.</p>
      <p><b>Rivals.</b> Green beams mark rival claims. Beat their green ring for +25%. Tap too early and your cutter stalls.</p>
      <p><b>Pirates.</b> Keep mining or tap a pirate or Fight (F) to divert power to guns. Shoot from behind asteroids to block red fire. Win +60% cargo value and a core. Lose half its value if your hull fails.</p>
      <p><b>Escape.</b> Boost (Shift) or steer more than 620 m clear for 1.2 seconds. Tap Cargo or press M during a raid to run for the station.</p>
      <p><b>Chain cuts.</b> Break another rock within 8 seconds to build up to a 50% chain bonus.</p>
      <p><b>Scan (Q).</b> Glowing deposits marked ×2 pay double. Tap the signal marker to fly to a hidden discovery. Each sector has one. Red vent forming? Move outside it or finish a cut before it blows.</p>
      <p><b>Trade.</b> Use Sell (R) for instant credits when safe. Open your cargo manifest (M) to route to the station and automatically sell for an extra ${dockBonus(s)}%. Spend credits at Shipyard (U) or unlock a sector in Galaxy (G). Each rock pays the rate from the sector where you mined it.</p>
      <p>Esc pauses flight. Cargo and equipment save automatically. Reloading cancels a cut in progress.</p>
      ${actions(go('pause', 'Settings'), back())}`;
    case 'market':
      return `<div class="spread"><b>Hold · ${load(s)} / ${capacity(s)} t</b><span class="tag">${worlds[s.world].name}</span></div>
        ${ores.map((o, i) => row(art(i), o.name, `${fmt(price(s, i))} credits / t before bonuses`, `<div><b>${s.cargo[i]} t</b><small>${fmt(s.value[i])} cr</small></div>`)).join('')}
        ${receipt ? `<p class="receipt" role="status">${receipt}</p>` : ''}
        ${button('sell', (docked(s) ? 'Sell at station (+' + dockBonus(s) + '%) · ' : 'Sell all cargo · ') + money(proceeds(s)), 'gold', !load(s))}
        ${!docked(s) && load(s) ? button('dock', art(3, true) + 'Dock & sell for +' + dockBonus(s) + '%', 'secondary dock') : ''}
        ${actions(go('campaign', 'Campaign'), go('shipyard', 'Shipyard'), go('galaxy', 'Galaxy map'), button('back', 'Fly'))}`;
    case 'shipyard':
      return `${row(art(s.ship, true), ships[s.ship].name, capacity(s) + ' t capacity · Upgrades apply to all ships', go('fleet', 'Fleet'))}
       ${parts
         .map((p, i) =>
           row(
             icon(p.icon),
             p.name + ' · ' + s.parts[i] + '/5',
             p.text,
             button(
               'upgrade-' + i,
               s.parts[i] < 5 ? money(cost(s, i)) : 'Max',
               'purchase',
               s.parts[i] >= 5 || s.credits < cost(s, i),
             ),
           ),
         )
         .join('')}
       ${actions(go('refit', 'Armory'), go('market', 'Sell ore'), back())}`;
    case 'fleet':
      return (
        ships
          .map((p, i) => {
            const owned = s.fleet & (1 << i),
              heavy = load(s) > capacity({ ...s, ship: i });
            return row(
              art(i, true),
              p.name,
              p.text,
              button(
                'ship-' + i,
                i === s.ship ? 'Flying' : heavy ? 'Sell ore first' : owned ? 'Equip' : money(p.cost),
                'purchase',
                i === s.ship || heavy || (!owned && s.credits < p.cost),
              ),
            );
          })
          .join('') + go('shipyard', 'Back to upgrades')
      );
    case 'galaxy':
      return (
        `<p>Unlock sectors in order. Return jumps are free. Decode all four signals to reach the next galaxy.</p>` +
        worlds
          .map((w, i) => {
            const here = i === s.world,
              open = s.unlocked >= i,
              locked = i > s.unlocked + 1;
            return row(
              '',
              w.name + ' · ×' + w.rate,
              w.text +
                `<br><span class="tag">${s.signals & (1 << i) ? w.relic + ' ✓' : 'Signal undiscovered'}</span>`,
              button(
                'jump-' + i,
                here ? 'In orbit' : locked ? 'Locked' : open ? 'Jump' : money(w.fee),
                'purchase',
                here || locked || (!open && s.credits < w.fee),
              ),
              'world ' + w.key + (here ? ' current' : ''),
            );
          })
          .join('') +
        (s.signals & (1 << s.world) ? go('signal', 'Discovery · ' + worlds[s.world].relic) : '') +
        (s.signals === 15 ? go('cycle', 'Enter the jump gate') : '')
      );
    case 'cycle':
      return `<p>All signals decoded. Galaxy ${s.cycle + 2} has new fields and new surveys. Take your fleet, parts, credits and contracts with you. Sector access and signal perks start over.</p>
      <p>New ore will sell for ${100 + Math.min(10, s.cycle + 1) * 25}% of its original value, up to 350%.</p>
      ${load(s) ? go('market', 'Empty your hold first') : button('jump-4', 'Start next galaxy', 'gold', s.cycle === 999)}`;
    case 'signal':
      return `<div class="row world ${worlds[s.world].key}"><canvas data-art="${s.world}" data-relic width="240" height="238"></canvas><h3>${worlds[s.world].name}</h3></div>
        <p>${worlds[s.world].note}</p><b class="gold-text">${receipt}</b>${actions(go('galaxy', 'Galaxy map'), back())}`;
    case 'contracts':
      return `<p>Contracts pay automatically. Keep the ore you mine and sell it at the market.</p>
        ${row(icon('contract'), c.label, s.progress + ' / ' + c.goal, `<b class="gold-text">${money(c.reward)}</b>`)}
        <small>Up next</small>${[1, 2]
          .map((n) => {
            const next = contract({ contract: s.contract + n });
            return row('', next.label, '', `<b class="gold-text">${money(next.reward)}</b>`);
          })
          .join('')}
        <p>${fmt(s.contract)} completed · ${fmt(s.best.earned)} lifetime credits · ${fmt(s.best.tons)} t mined</p>${back()}`;
  }
}
export function panel(view, s, receipt, selected) {
  const [tag, name, body] = pages.includes(view) ? briefing(view, s, receipt, selected) : titles[view];
  $('eyebrow').textContent = view === 'galaxy' ? tag + ' · Galaxy ' + (s.cycle + 1) : tag;
  $('heading').textContent = view === 'signal' ? worlds[s.world].relic : name;
  $('funds').innerHTML = money(s.credits);
  $('content').innerHTML = body ?? content(view, s, receipt);
  for (const canvas of $('content').querySelectorAll('canvas'))
    thumbnail(canvas, +canvas.dataset.art, canvas.dataset.ship === 'true');
}
