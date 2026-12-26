import { branches, pairs } from './districts.js';
import { sectors } from './contract.js';
import { blueprints, resources, upgrades, requirement, reason } from './simulation.js';
import { goodsNames } from './catalogue.js';
import { canPay, creative } from './frontier.js';
import { fitting, quote, signals, skyStatus, partnerFor } from './development.js';

const label = (k) =>
  (
    ({
      storage: 'reserve capacity',
      food: 'meals',
      beds: 'beds',
      morale: 'morale',
      ammo: 'interceptor',
      armour: 'armour',
    })[k] ||
    goodsNames[k] ||
    resources[k]
  ).toLowerCase();
const units = (values, fn) =>
  Object.entries(values)
    .map(([k, v]) => fn(k, v))
    .join(' · ');
export function benefit(values) {
  return units(values, (k, v) =>
    k === 'armour'
      ? v === 1
        ? 'Shields this module'
        : 'Shields modules within 6 m'
      : '+' +
        v +
        ' ' +
        label(k) +
        (['power', 'storage', 'beds', 'food', 'morale'].includes(k) ? '' : k === 'ice' ? ' / 20s' : ' / 10s'),
  );
}
const price = (s, cost) =>
  creative(s)
    ? 'Free in Creative'
    : units(cost, (k, v) => {
        const available = s.stock[k] ?? s.x.goods[k];
        return (
          '<span class="' +
          (available < v ? 'warn' : '') +
          '">' +
          v +
          ' ' +
          label(k) +
          (available < v ? ' (' + available + ' held)' : '') +
          '</span>'
        );
      });
const button = (id, text, primary = false, disabled = false) =>
  '<button data-a="' +
  id +
  '" class="' +
  (primary ? 'primary' : '') +
  '" ' +
  (disabled ? 'disabled' : '') +
  '>' +
  text +
  '</button>';
const branchOf = (k) => Object.keys(branches).find((group) => sectors[group].split(' ').includes(k));
const art = (k) => '<i class="module-art" style="background-image:url(art/' + k + '.webp)"></i>';
export function pairTip(k) {
  const link = pairs[k];
  return link ? 'Within 8 m of ' + blueprints[link[0]][0] + ' · ' + benefit(link[1]) : '';
}
export function pairStatus(s, b) {
  if (!pairs[b.kind]) return '';
  if (b.kind === 'heliostat' && s.x.hazard === 'night') return 'Mirrors offline during extended night';
  return partnerFor(s, b)
    ? 'Linked · ' + benefit(pairs[b.kind][1])
    : 'Near ' + blueprints[pairs[b.kind][0]][0] + ' for ' + benefit(pairs[b.kind][1]);
}

export function researchTabs(group) {
  return (
    '<div class="actions tabs disciplines research-tabs">' +
    button('study:base', 'Core', group === 'base') +
    Object.entries(branches)
      .map(([k, [name]]) => button('study:' + k, name, k === group))
      .join('') +
    '</div>'
  );
}
export function studies(s, group) {
  const [title, desc] = branches[group];
  const types = sectors[group].split(' ').slice(1);
  const lab = s.buildings.some((b) => b.kind === 'lab' && !b.broken);
  const done = types.filter((k) => s.tech.includes(blueprints[k][5])).length;
  return (
    '<div class="row"><b>' +
    title +
    ' · ' +
    done +
    ' / 4</b><span>' +
    s.stock.science +
    ' science</span></div><p>' +
    desc +
    '</p>' +
    (!lab && !creative(s)
      ? '<div class="actions"><span class="warn">Research needs a powered science lab.</span>' +
        (!s.rover.driving ? button('choose-lab', 'Build lab', true, !!reason(s, 'lab')) : '') +
        '</div>'
      : '') +
    '<div class="tech-tree">' +
    types
      .map((k, i) => {
        const [name, , , , description, key] = blueprints[k],
          [tech, cost, , previous] = upgrades[key];
        const complete = s.tech.includes(key);
        const prerequisite = previous && !s.tech.includes(previous);
        const why = complete
          ? 'Researched'
          : prerequisite
            ? 'Needs ' + upgrades[previous][0]
            : requirement(s, key);
        const action = complete
          ? !s.rover.driving
            ? reason(s, k)
              ? button('category:' + group, 'Plans')
              : button('choose-' + k, 'Choose site')
            : ''
          : why
            ? prerequisite && !types.some((t) => blueprints[t][5] === previous)
              ? button('study:base', 'Core research')
              : ''
            : button('learn-' + key, 'Research', true);
        return (
          '<section class="study ' +
          (complete ? 'learned' : why ? '' : 'available') +
          '"><b>' +
          (complete ? '✓' : i + 1) +
          '</b>' +
          '<div class="study-body">' +
          art(k) +
          '<small>' +
          tech +
          ' · ' +
          cost +
          ' science</small><h3>' +
          name +
          '</h3><p>' +
          description +
          '</p>' +
          '<div class="actions">' +
          (why ? '<span class="' + (complete ? 'ok' : 'warn') + '">' + why + '</span>' : '') +
          action +
          '</div></div></section>'
        );
      })
      .join('') +
    '</div><div class="actions">' +
    (!s.rover.driving ? button('category:' + group, 'View buildings') : '') +
    button('page:sky', 'First Light') +
    '</div>'
  );
}

export function upgradePanel(s, b) {
  const installed = fitting(b);
  const match = partnerFor(s, b);
  const note = pairs[b.kind] ? '<p class="' + (match ? 'ok' : '') + '">' + pairStatus(s, b) + '</p>' : '';
  if (b.broken)
    return '<p>Repair to restore ' + (installed ? installed.name + ' and ' : '') + 'module services.</p>';
  return (
    note +
    '<div class="row upgrade-title"><h3>Module upgrades</h3><span>' +
    s.stock.alloy +
    ' alloy · ' +
    s.stock.science +
    ' science</span></div>' +
    (installed
      ? '<p class="equipped">' +
        installed.name +
        ' ' +
        (installed.tier === 1 ? 'I' : 'II') +
        ' · ' +
        benefit(installed.bonus) +
        '</p>'
      : '') +
    '<p>' +
    (installed
      ? 'Switching replaces the current upgrade with tier I. No refund.'
      : 'Pick one path for this building. An engineering bay unlocks tier II.') +
    '</p>' +
    '<div class="retrofits">' +
    [1, -1]
      .map((path) => {
        const offer = quote(s, b, path);
        const { name, tier, why, cost, switching, bonus } = offer;
        const max = why === 'Fully upgraded';
        return (
          '<div class="item"><small>' +
          (max ? 'INSTALLED' : switching ? 'SWITCH PATH' : 'TIER ' + (tier === 1 ? 'I' : 'II')) +
          '</small><h3>' +
          name +
          '</h3>' +
          '<p>' +
          benefit(bonus) +
          '</p>' +
          (max
            ? '<strong class="ok">Fully upgraded</strong>'
            : '<div>' +
              price(s, cost) +
              '</div>' +
              (why ? '<small class="warn">' + why + '</small>' : '') +
              button(
                'refit:' + path,
                (switching ? 'Replace' : tier === 1 ? 'Install' : 'Upgrade') +
                  ' · ' +
                  (tier === 1 ? 'I' : 'II'),
                !switching,
                !!why,
              )) +
          '</div>'
        );
      })
      .join('') +
    '</div>'
  );
}

export function skyPanel(s, g) {
  const { m, missing, met, why } = skyStatus(s, g);
  const { completed, remaining } = s.x.sky;
  const ongoing = remaining > 0;
  const status = ongoing
    ? why
      ? 'Paused'
      : 'Receiving'
    : completed >= signals.length
      ? 'Survey network'
      : 'Signal ' + (completed + 1) + ' of ' + signals.length;
  const next = signals[completed + 1];
  const ready = !why && canPay(s, m.cost) && completed < 99999;
  return (
    '<div class="row subhead">' +
    button('page:frontier', '‹ Frontier') +
    '<b>' +
    s.stock.science +
    ' science · ' +
    s.x.goods.credits +
    ' cr</b></div>' +
    '<section class="sky-banner">' +
    art(m.art) +
    '<small>' +
    status +
    ' · ' +
    (remaining || m.duration) +
    's</small><h3>' +
    m.name +
    '</h3><p>' +
    m.story +
    '</p>' +
    '<div class="sky-track">' +
    signals
      .map(
        (mission, i) =>
          '<i title="' +
          mission.name +
          '"><b style="width:' +
          (i < completed ? 100 : i === completed && ongoing ? 100 * (1 - remaining / m.duration) : 0) +
          '%"></b></i>',
      )
      .join('') +
    '</div></section>' +
    '<h3>Ground crew</h3>' +
    m.modules
      .map((k) => {
        const need = missing.includes(k);
        const group = branchOf(k);
        const action =
          need && !s.rover.driving
            ? reason(s, k)
              ? group
                ? button('category:' + group, 'Plans')
                : button('build', 'Build')
              : button('choose-' + k, 'Place')
            : '';
        return (
          '<div class="sky-goal">' +
          art(k) +
          '<span>' +
          blueprints[k][0] +
          '</span>' +
          (need ? action || '<small class="warn">Offline</small>' : '<b class="ok">Online</b>') +
          '</div>'
        );
      })
      .join('') +
    (m.goal ? '<p class="' + (met ? 'ok' : 'warn') + '">' + (met ? '✓ ' : '○ ') + m.goal + '</p>' : '') +
    '<section class="item"><h3>' +
    (m.perk ? 'Permanent bonus' : 'Survey payment') +
    '</h3><p class="ok">' +
    (m.perk ? benefit(m.perk) : units(m.reward, (k, v) => '+' + v + ' ' + label(k))) +
    '</p>' +
    (ongoing
      ? '<p>Materials committed. Close the panel to continue. Progress waits if services go offline.</p>'
      : '<p>' + (creative(s) ? '' : 'Reserve ') + price(s, m.cost) + '</p>') +
    (why ? '<p class="warn">' + why + '</p>' : '') +
    '<div class="actions">' +
    (ongoing
      ? button('close', 'Resume play', true)
      : button('transmit', 'Begin · ' + m.duration + 's', true, !ready)) +
    button('research', 'Research') +
    (completed === 0 && !met && !s.site ? button('page:expedition', 'Find a crater') : '') +
    '</div></section>' +
    (next ? '<p>Next signal · ' + next.name + '</p>' : '') +
    (completed
      ? '<h3>Active bonuses</h3>' +
        signals
          .slice(0, completed)
          .map((a) => '<p>' + a.name + ' · ' + benefit(a.perk) + '</p>')
          .join('')
      : '')
  );
}
