import { mission, trophies, chapters, gear, refitCost, weapons, objectives } from './campaign.js?belt=1';
import { maxHull, missions, stageCount, unlockedMission, load } from './progress.js';
import { proceeds, worlds } from './flight.js?belt=1';
const num = (n) => n.toLocaleString('en-US');
const stars = (n) => '★'.repeat(n) + '☆'.repeat(3 - n);
const face = (id) => '<canvas width="240" height="204" data-raider data-art="' + id + '"></canvas>';
const btn = (id, label, style = 'secondary', locked = false) =>
  '<button class="' +
  style +
  '" data-do="' +
  id +
  '" ' +
  (locked ? 'disabled' : '') +
  '>' +
  label +
  '</button>';
const buttons = (...items) => '<div class="buttons">' + items.join('') + '</div>';
const link = (id, label) => '<button class="secondary" data-view="' + id + '">' + label + '</button>';
const pilots = () =>
  '<p><b>Auto-fire</b> targets the closest ship. Tap a foe to focus fire. Tap open space or use WASD to dodge. <b>Pulse</b> clears nearby shots and stuns enemies. <b>Dash</b> grants a moment of safety. <b>Guide</b> flies toward your next objective.</p>';
const tips =
  '<p>Pick up green repairs, yellow weapon boosts and purple loot caches. Lure enemies into red blast zones. Focus fire on green repair ships first. Pulse in the gold band while drilling or hacking for a faster finish and 100 bonus credits.</p>';
function portrait(i) {
  const m = mission(i);
  return (
    '<div class="brief ' +
    worlds[m.world].key +
    ' world">' +
    face(m.sprite) +
    '<div><small>Chapter ' +
    (m.chapter + 1) +
    ' / 12 · ' +
    worlds[m.world].name +
    '</small><strong>' +
    m.title +
    '</strong><span>Commander · ' +
    m.boss +
    '</span></div></div>'
  );
}
function route(m, start = 0) {
  return (
    '<div class="itinerary">' +
    [...m.route]
      .map(
        (key, i) =>
          '<span class="' +
          (i < start ? 'done' : i === start ? 'current' : '') +
          '">' +
          (i < start ? '✓' : i + 1) +
          ' ' +
          objectives[key][0] +
          '</span>',
      )
      .join('') +
    '</div>'
  );
}
export const pages = ['campaign', 'atlas', 'refit', 'debrief', 'orders', 'evac', 'controls'];
export function briefing(view, s, data, selected) {
  const p = s.front,
    j = p.job,
    next = unlockedMission(p);
  const id = j?.id ?? selected;
  const m = id < missions ? mission(id) : null;
  const gearLink = link('refit', 'Armory · ' + p.cores + ' cores');
  const flight = btn('back', 'Free flight');
  switch (view) {
    case 'campaign': {
      const label = next === missions ? 'Campaign complete' : next + ' / 72 complete';
      const unlocked = id <= next;
      return [
        'The Hollow Fleet · ' + label,
        m.name,
        portrait(id) +
          '<p>' +
          m.intro +
          '</p>' +
          route(m) +
          (m.route.endsWith('B')
            ? '<p><b>Blueprint · ' + trophies[m.chapter][0] + '.</b> ' + trophies[m.chapter][1] + '</p>'
            : '') +
          '<p><b>' +
          objectives[m.route[0]][1] +
          '.</b> ' +
          objectives[m.route[0]][2] +
          ' Earn ' +
          num(m.pay) +
          '+ credits per stage. ' +
          (id === 0 ? 'Your cannons fire automatically. Use Pulse to repel raiders.' : '') +
          '</p>' +
          (load(s)
            ? btn('depart-' + id, 'Sell ore for ' + num(proceeds(s)) + ' cr & launch', 'gold', !unlocked)
            : btn(
                'launch-' + id,
                (p.ratings[id] ? 'Replay' : 'Launch') + ' mission ' + (id + 1) + '  ↗',
                'gold',
                !unlocked,
              )) +
          buttons(link('atlas', 'Missions'), gearLink, link('controls', 'Flight guide')) +
          '<div class="spread"><small>' +
          num(p.kills) +
          ' hostiles down</small><span class="tag">' +
          p.ratings.reduce((a, b) => a + b, 0) +
          ' / 216 ★</span></div>',
      ];
    }
    case 'atlas':
      return [
        'Campaign · ' + next + ' / 72',
        'Mission chart',
        chapters
          .map(
            (c, index) =>
              '<section class="chart"><strong>' +
              (index + 1) +
              '. ' +
              c.title +
              '</strong><div>' +
              c.routes
                .map(([title], k) => {
                  const n = index * 6 + k;
                  return btn(
                    'select-' + n,
                    '<b>' +
                      (n + 1) +
                      ' · ' +
                      title +
                      '</b><span>' +
                      (n > next ? 'Locked' : p.ratings[n] ? stars(p.ratings[n]) : 'Next ↗') +
                      '</span>',
                    'secondary',
                    n > next,
                  );
                })
                .join('') +
              '</div></section>',
          )
          .join('') + link('campaign', 'Mission details'),
      ];
    case 'refit':
      return [
        'Fleet equipment · ' + p.cores + ' cores',
        'Armory',
        '<p>Complete missions for cores. All ships share these upgrades. Change weapons for free between missions.</p>' +
          weapons
            .map(
              ([name, text, at], i) =>
                '<div class="row"><div><strong>' +
                name +
                '</strong><small>' +
                text +
                '</small></div>' +
                btn(
                  'gun-' + i,
                  p.weapon === i ? 'Equipped' : next < at ? 'Beat #' + at : 'Equip',
                  'purchase',
                  p.weapon === i || next < at,
                ) +
                '</div>',
            )
            .join('') +
          gear
            .map(([name, text], i) => {
              const { cores, credits } = refitCost(s, i),
                rank = p.gear[i];
              return (
                '<div class="row"><div><strong>' +
                name +
                ' · ' +
                rank +
                '/10</strong><small>' +
                text +
                '</small></div>' +
                btn(
                  'gear-' + i,
                  rank === 10 ? 'Max' : num(credits) + ' cr · ' + cores + ' ◆',
                  'purchase',
                  rank === 10 || p.cores < cores || s.credits < credits,
                ) +
                '</div>'
              );
            })
            .join('') +
          '<b>Commander blueprints · always active once earned</b>' +
          trophies
            .map(
              ([name, text], i) =>
                '<div class="row"><div><strong>' +
                (p.ratings[i * 6 + 5] ? '✓ ' : 'Ch ' + (i + 1) + ' · ') +
                name +
                '</strong><small>' +
                text +
                '</small></div></div>',
            )
            .join('') +
          buttons(link('campaign', 'Campaign'), link('shipyard', 'Shipyard')),
      ];
    case 'orders':
      return [
        'Mission in progress',
        m?.name || 'Pirate patrol',
        '<p><b>' +
          objectives[m?.route[j.leg] || 'H'][1] +
          '.</b> ' +
          objectives[m?.route[j.leg] || 'H'][2] +
          '</p>' +
          (m ? route(m, j.leg) : '') +
          buttons(
            btn('back', 'Continue', 'gold'),
            link('evac', m ? 'Cash out' : 'Surrender'),
            link('pause', 'Settings'),
          ) +
          pilots() +
          tips,
      ];
    case 'evac':
      return [
        'Return to mining',
        'Leave the fight?',
        '<p>' +
          (m
            ? 'Keep 65% of your bounty. You will need to restart this mission from the first stage.'
            : 'The pirates take half the value of the ore in your hold.') +
          '</p>' +
          buttons(
            btn('leave', m ? 'Bank ' + num(Math.floor(0.65 * j.pot)) + ' cr' : 'Surrender', 'gold'),
            btn('back', 'Cancel'),
          ),
      ];
    case 'debrief': {
      if (data.result === 'quit')
        return [
          'Safe return',
          'Bounty secured',
          '<p>Banked ' +
            num(data.payout) +
            ' credits. Your fleet is ready for another run.</p>' +
            buttons(link('campaign', 'Campaign'), flight),
        ];
      const won = mission(data.id),
        final = data.id === missions - 1;
      const unlocked = weapons.find((x) => x[2] === data.id + 1);
      return [
        'Mission ' + (data.id + 1) + ' complete · ' + stars(data.rating),
        final ? 'Twin sunrise' : won.name,
        (won.route.endsWith('B')
          ? portrait(data.id) +
            '<p>' +
            won.outro +
            '</p><p><b>' +
            trophies[won.chapter][0] +
            ' online.</b> ' +
            trophies[won.chapter][1] +
            '</p>'
          : '') +
          '<b class="gold-text">+' +
          num(data.payout) +
          ' credits · +' +
          data.cores +
          ' cores</b>' +
          (unlocked && data.first ? '<p>New weapon available · ' + unlocked[0] + '</p>' : '') +
          (final
            ? '<p>You saved both galaxies. Return to mining or replay earlier missions to earn all 216 stars.</p>'
            : btn('launch-' + (data.id + 1), 'Launch · ' + mission(data.id + 1).name, 'gold')) +
          buttons(gearLink, link('atlas', 'Missions'), flight),
      ];
    }
    case 'controls':
      return [
        'Flight school',
        'Combat controls',
        pilots() +
          tips +
          '<p><b>Keyboard</b> · E to guide, Shift to dash, Space to pulse, P to pause. Tap your objective to review orders. Enemies mark their aim with a red line before firing. Shields regenerate after a few seconds without damage.</p>' +
          '<p>Repair starts the next stage automatically. Choose ×2 within five seconds to fight extra enemies for double the next bounty without repairs. Stage launches are saved. Reloading restarts the current stage. Early extraction banks 65% of the pot.</p>' +
          link('campaign', 'Back to campaign'),
      ];
  }
}
