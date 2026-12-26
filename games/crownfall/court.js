import {
  campaign,
  chapters,
  conquered,
  crownCount,
  heroLevel,
  heroes,
  lands,
  relicIds,
  unlockAt,
} from './contract.js';
import { realms, branch, study, studies } from './siege.js';
import {
  allowedHero,
  champions,
  styles,
  unlocks,
  relics,
  weather,
  village,
  council,
  affordable,
  objectives,
} from './realm.js';
import { icon, jewel } from './icons.js';

export const action = (id, text, cls = '', disabled = false) =>
  '<button data-action="' +
  id +
  '" class="' +
  cls +
  '" ' +
  (disabled ? 'disabled' : '') +
  '>' +
  text +
  '</button>';
const portrait = (id) => '<img src="assets/' + id + '.webp" alt="">';
export function frontiers(active) {
  return (
    '<div class="lands">' +
    lands
      .map((id) =>
        action(
          'site-' + id,
          portrait(id) +
            '<span><b>' +
            realms[id].name +
            '</b> · ' +
            realms[id].difficulty +
            '<small>' +
            realms[id].text +
            '</small></span>',
          active === id ? 'chosen' : '',
        ),
      )
      .join('') +
    '</div>'
  );
}
const positions = [
  [24, 24],
  [19, 49],
  [26, 77],
  [68, 72],
  [52, 45],
  [65, 19],
  [90, 32],
];
export function atlas(s, site) {
  const count = conquered(s),
    idx = campaign.indexOf(site),
    locked = idx > count,
    stars = s.crowns[site];
  return (
    '<div class="atlas">' +
    campaign
      .map((id, i) => {
        const [x, y] = positions[i];
        return (
          '<button data-action="province-' +
          id +
          '" class="' +
          (site === id ? 'chosen ' : '') +
          (s.crowns[id] ? 'claimed' : i > count ? 'locked' : '') +
          '" style="left:' +
          x +
          '%;top:' +
          y +
          '%" aria-label="' +
          realms[id].name +
          '">' +
          (s.crowns[id] ? jewel('crown') : i + 1) +
          '</button>'
        );
      })
      .join('') +
    '</div><div class="chapter"><span><h3>' +
    (idx + 1) +
    '. ' +
    realms[site].name +
    ' · ' +
    chapters[idx] +
    ' waves</h3><p>' +
    realms[site].text +
    '</p></span>' +
    action('march', locked ? 'Locked' : stars ? 'Replay' : 'March', 'primary', locked) +
    '</div>' +
    (locked
      ? '<p>Reclaim ' + realms[campaign[idx - 1]].name + ' first.</p>'
      : '<p>Reward · ' +
        unlocks[idx] +
        (idx < 6 && ![2, 4, 5].includes(idx) ? ' and ' + realms[campaign[idx + 1]].name : '') +
        '</p>') +
    '<div class="goals">' +
    ['Win', 'Keep ≥ 90% HP', 'Save 150 gold']
      .map(
        (name, i) =>
          '<span class="' + (stars & (1 << i) ? 'earned' : '') + '">' + jewel('crown') + name + '</span>',
      )
      .join('') +
    '</div>' +
    '<div class="chapter">' +
    action('codex', 'Relics · ' + s.codex.length + '/' + relicIds.length) +
    action(
      'endless',
      count === 7 ? 'Endless · ' + realms[site].name : 'Endless · ' + count + '/7 lands',
      '',
      count < 7,
    ) +
    '</div>'
  );
}
export const campaignTitle = (s) => 'Campaign · ' + crownCount(s) + '/21 crowns';
export function codex(s, r) {
  return (
    '<p>Defeat bosses to earn legendary relics for this siege. Discoveries stay in your collection.</p>' +
    relicIds
      .map(
        (id) =>
          '<div class="entry">' +
          (s.codex.includes(id)
            ? '<b>' +
              relics[id][0] +
              (r?.relics.includes(id) ? ' · Equipped' : '') +
              '</b><p>' +
              relics[id][1] +
              '</p>'
            : 'Undiscovered relic') +
          '</div>',
      )
      .join('')
  );
}
const talents = {
  paladin: ['Stun for 2.6 seconds', 'Add 30 ward per cast'],
  ranger: ['Double shot damage vs priority targets', 'Stun flying targets'],
  mage: ['Chain to two more enemies', 'Fireballs also chill'],
  necro: ['Raise every second kill', 'Restore all skeletons'],
};
export function heroPanel(s, r) {
  const lvl = heroLevel(r),
    hero = champions[r.hero];
  return (
    '<div class="roster">' +
    heroes
      .map((id) => {
        const ok = allowedHero(s, r, id);
        return action(
          'hero-' + id,
          portrait(id) +
            '<b>' +
            champions[id][0] +
            '</b>' +
            (!ok ? '<small>Win ' + unlockAt[heroes.indexOf(id)] + ' lands</small>' : ''),
          id === r.hero ? 'chosen' : '',
          !ok || r.cleared > 0,
        );
      })
      .join('') +
    '</div><h3>' +
    hero[0] +
    ' · Lv ' +
    lvl +
    ' · ' +
    r.xp +
    ' XP</h3><p><b>' +
    hero[1] +
    '</b> · ' +
    hero[2] +
    ' ' +
    (!r.cleared ? 'Pick a hero before wave 1.' : '') +
    '</p>' +
    action('rally', icon('flag') + ' Set rally point') +
    '<h3 class="equipment">Equipment · ' +
    jewel('coin') +
    ' ' +
    r.gold +
    '</h3><div class="pair">' +
    ['blade', 'charm']
      .map((k, i) =>
        action(
          'equip-' + k,
          (i ? 'Moon charm' : 'Rune blade') +
            '<small>' +
            (i ? '30% shorter cooldown' : '+40% hero damage') +
            '</small>' +
            (r.gear === k ? 'Equipped' : '60 gold'),
          r.gear === k ? 'chosen' : '',
          r.gear === k || r.gold < 60,
        ),
      )
      .join('') +
    '</div>' +
    '<h3>Choose one talent · ' +
    (lvl < 2 ? 'Lv 2 at 16 XP' : 'Lv 2') +
    '</h3><div class="pair">' +
    ['power', 'haste']
      .map((k, i) =>
        action(
          'skill-' + k,
          hero[i + 3] +
            '<small>' +
            (i ? '40% shorter cooldown' : '+55% hero damage') +
            ' · ' +
            talents[r.hero][i] +
            '</small>',
          r.skill === k ? 'chosen' : '',
          lvl < 2 || !!r.skill,
        ),
      )
      .join('') +
    '</div>' +
    action('codex', 'View relics · ' + r.relics.length + ' equipped')
  );
}
export function stylePanel(s, r) {
  return (
    '<h3>Architecture</h3>' +
    styles
      .map((name, i) =>
        action(
          'style-' + i,
          name + (r.style === i ? ' ✓' : conquered(s) < i * 2 ? ' · Win ' + i * 2 + ' lands' : ''),
          '',
          conquered(s) < i * 2,
        ),
      )
      .join('')
  );
}
export function assembly(r) {
  const [title, details, choices] = council[r.event];
  return [
    title,
    '<p>' +
      details +
      '</p><p>' +
      r.gold +
      ' gold · ' +
      r.food +
      ' food · ' +
      r.workers +
      ' workers · ' +
      r.lore +
      ' lore</p>' +
      choices.map((v, i) => action('decide-' + i, v.label, '', !affordable(r, v))).join(''),
  ];
}
export function summary(r, town) {
  const w = weather(r),
    v = town || village(r);
  return (
    '<h3>' +
    (w.night ? 'Night' : 'Day') +
    ' · ' +
    w.type +
    '</h3><p>' +
    w.tip +
    ' ' +
    realms[r.land].text +
    '</p>' +
    '<h3>Village · ' +
    v.soldiers +
    '/' +
    v.capacity +
    ' guards</h3><p>' +
    (town ? town.stored : r.food) +
    ' stored + ' +
    v.harvest +
    ' harvested · ' +
    v.food +
    ' food left after upkeep. ' +
    v.fed +
    ' of ' +
    r.workers +
    ' workers fed for ' +
    v.wages +
    ' gold. Weapons +' +
    v.smith +
    '%.</p>' +
    (r.mode === 'campaign'
      ? '<h3>Campaign goals</h3>' +
        objectives(r)
          .map(([label]) => '<p>' + label + '</p>')
          .join('')
      : '')
  );
}
export function library(r) {
  return (
    '<p>Earn lore by holding waves. Follow a branch to unlock its advanced discoveries.</p><div class="tree">' +
    Object.entries(branch)
      .map(
        ([tree, ids]) =>
          '<section><h3>' +
          tree +
          '</h3>' +
          ids
            .map((id) => {
              const s = study(r, id),
                [name, desc] = studies[id];
              return action(
                'learn-' + id,
                '<span><strong>' +
                  name +
                  '</strong><small>' +
                  desc +
                  '</small></span><span class="cost">' +
                  (s.known
                    ? icon('check')
                    : s.needs && !r.tech.includes(s.needs)
                      ? 'Needs ' + studies[s.needs][0]
                      : jewel('lore') + s.cost) +
                  '</span>',
                (s.known ? 'known ' : '') + (s.needs ? 'child' : ''),
                !s.available,
              );
            })
            .join('') +
          '</section>',
      )
      .join('') +
    '</div>'
  );
}
