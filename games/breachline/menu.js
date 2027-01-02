import {
  hulls,
  missions,
  factions,
  trees,
  mods,
  modInfo,
  rank,
  modules,
  skills,
  weapons,
  contracts,
  counters,
  doctrine,
  available,
  budget,
  sockets,
  fits,
  challenges,
  clock,
  digits,
  factors,
} from './data.js'
export const icons = {
  play: 'M4 20V4l16 8z M9 11v2',
  flag: 'M5 22V3m0 1h8l2 2h6v10h-7l-2-2H5',
  bay: 'M2 15h20l-3 5H5z M5 15l1-5h12l1 5M10 10V7h5l5-4',
  pilot: 'M3 5l9 4 9-4v5l-9 4-9-4z M3 14l9 4 9-4',
  endless: 'M12 12C3-3-3 21 7 17c4-1 7-10 11-10 7 0 3 18-6 5Z',
  help: 'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',
  cog: 'M10 3h4l.7 2.4 2 .9 2.5-.7 2.1 3.5-1.8 1.9v2l1.8 1.9-2.1 3.5-2.5-.7-2 .9L14 21h-4l-.7-2.4-2-.9-2.5.7-2.1-3.5L4.5 13v-2L2.7 9.1l2.1-3.5 2.5.7 2-.9z M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
  coin: 'M12 2l9 5v10l-9 5-9-5V7z M15 8H9v8h6',
  plan: 'M4 4h16v16H4z M9 4v16 M13 9h3v3',
  box: 'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  sound: 'M2 9h4l5-5v16l-5-5H2z M15 8q4 4 0 8m3-11q7 7 0 14',
  mute: 'M2 9h4l5-5v16l-5-5H2z M16 9l6 6m0-6l-6 6',
  arrow: 'M3 12h18m-7-7 7 7-7 7',
  back: 'M21 12H3l7-7m-7 7 7 7',
  pause: 'M7 4v16h3V4zm8 0v16h3V4z',
  target: 'M19 12a7 7 0 1 1-14 0 7 7 0 1 1 14 0M12 1v7m0 8v7M1 12h7m8 0h7',
}
export function icon(key) {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + icons[key] + '"/></svg>'
}
const btn = (act, label, cls = '', title = '') =>
  '<button data-act="' +
  act +
  '" class="' +
  cls +
  '" ' +
  (title ? 'aria-label="' + title + '"' : '') +
  '>' +
  label +
  '</button>'
const row = (left, right) => '<span>' + left + '</span><em>' + right + '</em>'
const mark = (on) => (on ? 'selected' : '')
export const unlocked = (s) => Math.min(12, Math.floor(s.xp / 370))
const count = (n, noun) => n + ' ' + noun + (n === 1 ? '' : 's')
export const points = (s) => unlocked(s) - s.trees.reduce((n, k) => n + k, 0)
export const letters = (s) => (s.prefs.layout ? 'ABXY' : 'BAYX')
export const cost = (s, n) => Math.ceil(n * (s.trees[2] >= 4 ? 0.5 : 1))
export const pages = [
  [
    'Field operations',
    [
      [
        'Drive',
        'WASD or arrows. Screen steering turns the hull toward travel. Switch to tank steering in Settings to steer and reverse.',
      ],
      [
        'Laptop controls',
        'Tap R to toggle auto fire. L cycles targets. Hold J or K for primary or secondary fire. Auto fire pauses while cloaked or hacking.',
      ],
      [
        'Manual fire',
        'Click to take over aiming. Hold left or right to fire. Z and X also fire with assisted aim.',
      ],
      [
        'Active systems',
        'Q and E spend capacitor energy. Space boosts. Overheating locks weapons until heat falls below 42%.',
      ],
      [
        'Subversion',
        'Hold F near a structure to override it. Press 1, 2 or 3 on a clear landing zone to swap. G signals an escort. Esc or P pauses.',
      ],
    ],
  ],
  [
    'Battle tactics',
    [
      [
        'Follow the diamond',
        'Gold marks the current target. Blue rings mark landing zones. Clear enemies within eight meters and hold the pad until captured. Swaps take four seconds.',
      ],
      [
        'Armor & momentum',
        'Face incoming shells to halve damage. Shoot the rear for 175%. Chain close kills and hacks for faster reload, field repairs and explosive Heroic fire.',
      ],
      [
        'Cripple the grid',
        'Destroy or hack turbines to cut defense power and slow production. Hack a factory for three allies or a turret for 30 seconds. Siphon a refinery to fund upgrades.',
      ],
      [
        'Black box',
        'On defeat you keep all XP, blueprints, scouted targets and 70% of salvage. Refit in the bay and try again.',
      ],
    ],
  ],
  [
    'Equipment',
    [
      [
        'Hardpoints',
        'Slots alternate between primary and secondary. Atlas fires its heavy mount on primary. Slot letters mean Light, Medium, Heavy and Utility.',
      ],
      [
        'Field supplies',
        'Drive into green crates for repairs or blast them from a distance. Crystal fields eat bare hulls and recharge shields. Red fuel tanks chain together.',
      ],
      [
        'Mastery',
        'Earn mastery by dealing damage with a weapon. Ranks 3 and 7 open mod slots. Ace kills drop prototypes. Earn a new finish for every three medals.',
      ],
      [
        'War map',
        'Take either branch to push forward. Airfields and foundries weaken nearby defenses. Completed sectors accept stackable contracts.',
      ],
    ],
  ],
  [
    'Controller & touch',
    [
      [
        'Movement',
        'Use the D-pad or left stick. Aim with the right stick. R2 fires primary and L2 fires secondary. Release aim for assisted fire.',
      ],
      [
        'Tactics',
        'L1 and R1 trigger active systems. Bottom boosts, left holds a hack and top cycles your bay at a pad. Select signals a convoy. Start pauses.',
      ],
      [
        'Menus',
        'Move with arrows, D-pad or stick. Confirm with Enter or the bottom button, return with Esc or the right button. Change lettering in Settings.',
      ],
      [
        'Touch',
        'Drag the left side to move. Drag the right side to aim and fire. Hold ALT for alternate fire. Tap ability keys and hold the contextual hack button.',
      ],
    ],
  ],
]
export function partOptions(s, id, kit, kind, n) {
  const slot = sockets(id, kit)[n]
  if (kind === 'gun')
    return [
      ...(n ? [{ i: -1, title: 'Empty mount', desc: 'Free up weight and power.' }] : []),
      ...weapons.flatMap((w, i) =>
        w.slot.includes(slot)
          ? [
              {
                i,
                title: w.name,
                desc: w.info + '   /   ' + [w.weight + ' t', w.draw + ' MW', w.heat + ' heat'].join(' · '),
                price: s.gear.includes(i) ? 0 : i > 11 ? -1 : 280,
                plans: i > 3 ? cost(s, 2) : 0,
              },
            ]
          : [],
      ),
    ]
  if (kind === 'active')
    return skills.map(([title, cd, cap, desc], i) => ({
      i,
      title,
      desc: desc + '   /   ' + cd + 's · ' + cap + ' energy',
    }))
  if (kind === 'part')
    return modules.flatMap(([title, desc, w, d, h], i) =>
      Math.floor(i / 4) === n
        ? [
            {
              i,
              title,
              desc: desc + '   /   ' + w + ' t · ' + d + ' MW · ' + h + ' heat',
              price: s.parts.includes(i) ? 0 : 160,
              plans: cost(s, 1),
            },
          ]
        : [],
    )
  return mods.map((title, i) => ({ title, i, desc: modInfo[i] }))
}
export function candidate(kit, id, kind, n, i) {
  let c = structuredClone(kit)
  if (kind === 'part') {
    c.parts[n] = i
    const slots = sockets(id, c)
    c.guns = Array.from(slots, (slot, k) => {
      const w = c.guns[k] ?? -1
      return w === -1 || weapons[w].slot.includes(slot) ? w : -1
    })
  }
  if (kind === 'gun') c.guns[n] = i
  if (kind === 'active') c.active[n] = i
  return c
}
import { dispatches, regions } from './sectors.js'
const number = (n) => n.toLocaleString('en-US')
function recoveryTip(g) {
  if (g.lastSource === 'Fuel blast' || g.lastSource === 'Burning ground')
    return 'Pull away from red drums when they spark. Their fire lingers after the blast.'
  if (g.reason === 'Base lockdown')
    return 'Use the Jackal cloak to cross patrols. Hack the uplink before the depot.'
  if (g.boss)
    return [
      'Circle behind the landship. Boost past the line of impact rings.',
      'Use pulse scan to expose decoys. Change direction when the barrage starts.',
      'Break the orbiting pylons. Move through the gap before the EMP ring closes.',
    ][g.f]
  if (g.id === 0)
    return g.linked
      ? 'Bring a fresh hull to the final assault. Disable a turbine to lower the command shield.'
      : 'Hijack the gate cannon to speed up the uplink. Change hulls inside the pad when damaged.'
  return missions[g.id].brief
}
export function menu(a) {
  let { s, page, id, tab, choice, slot, first, threat, g, pad } = a
  const caps = letters(s),
    m = missions[id],
    f = m.f,
    fac = factions[f],
    sector = s.maps[id],
    clear = s.wins.includes(id)
  const wallet =
    '<div class="wallet">' +
    icon('coin') +
    number(s.credits) +
    ' <b>CR</b>' +
    icon('plan') +
    s.plans +
    ' <b>BP</b>' +
    icon('pilot') +
    number(s.xp) +
    ' <b>XP</b></div>'
  const head = (title) =>
    '<header>' + btn('back', icon('back'), 'square', 'Back') + '<h2>' + title + '</h2>' + wallet + '</header>'
  const label = (t) => '<small>' + t + '</small>'
  const desc = (t) => '<p>' + t + '</p>'
  const large = (t) => '<h3>' + t + '</h3>'
  const box = (body) => '<div class="box">' + body + '</div>'
  const footer =
    '<footer><span><kbd>' +
    (pad ? 'D-PAD' : '↑ ↓') +
    '</kbd> Navigate</span><span><kbd>' +
    (pad ? caps[0] : 'ENTER') +
    '</kbd> Select</span>' +
    (page !== 'home' ? '<span><kbd>' + (pad ? caps[1] : 'ESC') + '</kbd> Back</span>' : '') +
    '<i></i><span class="brand">OPEN SLOP ARCADE</span></footer>'
  const buttons = (items, style = '') => '<div class="stack ' + style + '">' + items.join('') + '</div>'
  const switcher = (n, id) =>
    btn('slot:' + n, '<b>0' + (n + 1) + '</b>' + hulls[id].name, mark(n === (page === 'map' ? first : slot)))
  const screen = (title, content) => head(title) + '<div class="content">' + content + '</div>' + footer
  const sheet = (sub, title, body) => '<div class="sheet">' + label(sub) + large(title) + body + '</div>'
  const sid = s.bay[slot],
    h = hulls[sid],
    kit = s.kits[sid]
  if (page === 'play') return ''
  if (page === 'home') {
    const list = [
      ['map', 'flag', 'Campaign'],
      ['bay', 'bay', 'Strike bay'],
      ['pilot', 'pilot', 'Pilot skills'],
      ['tide', 'endless', 'Iron Tide'],
      ['guide', 'help', 'Field manual'],
      ['settings', 'cog', 'Settings'],
    ]
    return (
      '<div class="embers"></div><div class="tools">' +
      btn('mute', icon(s.prefs.sound || s.prefs.music ? 'sound' : 'mute'), 'square', 'Toggle audio') +
      btn('full', icon('box'), 'square', 'Fullscreen') +
      '</div><div class="home"><div class="insignia">' +
      icon('pilot') +
      '<span>ORBITAL STRIKE COMMAND</span><i></i></div><h1>BREACH<span>LINE</span></h1>' +
      buttons(
        list.map(([act, ic, title], n) =>
          btn(act, icon(ic) + title + (n === 0 ? icon('arrow') : ''), n ? '' : 'prime'),
        ),
        'homeList',
      ) +
      '</div>' +
      footer
    )
  }
  if (page === 'map') {
    const route = id === 15 ? '' : theater(s, f, id)
    const choices =
      id === 15
        ? ''
        : buttons(
            ['Iron', 'Obsidian', 'Aegis'].map((t, i) => btn('sector:' + i * 5, t, mark(i === f))),
            'tabs',
          )
    const deploy = available(s, id)
    const info =
      label(id === 15 ? 'Endless  /  Randomized terrain' : digits(id + 1) + '    /    ' + m.type) +
      large(m.name) +
      desc(m.brief) +
      (id === 15
        ? desc('Each wave changes the terrain and opposing faction. Surviving hulls keep their damage.')
        : label(fac[0] + '   /   ' + fac[1]) +
          desc(fac[4]) +
          desc(
            (m.effect
              ? (m.effect === 'air' ? 'Airfield raid · fewer aircraft' : 'Foundry raid · fewer heavy tanks') +
                '<br>'
              : '') +
              'Countermeasures   /   ' +
              counters[doctrine(s, f)] +
              s.wins
                .filter((i) => missions[i].effect && i < id && id - i <= 3)
                .map((i) => (missions[i].effect === 'air' ? ' · Air support cut' : ' · Armor reduced'))
                .join('') +
              (s.wins.some((i) => missions[i].mode === 'intel')
                ? '<br>Regional forecast   /   ' + counters[doctrine(s, Math.min(f + 1, 2))]
                : '') +
              (s.aces[f] && s.aces[f] < 15
                ? '<br>' + fac[2] + ' adapted to ' + weapons[s.aces[f] - 1].name
                : ''),
          ))
    const left = box(
      choices +
        route +
        (id === 15
          ? label('Operation  /  Iron Tide') +
            large('Endless') +
            desc('Three hulls. One life. Extract between waves to cash in your multiplier.')
          : label(regions[id] + '  /  ' + s.wins.length + ' of 15 secured') +
            desc(dispatches[id][clear ? 1 : 0]) +
            label('Sector medals') +
            challenges(id)
              .map(
                (c, j) =>
                  '<div class="medal">' + (sector.medals.includes(j) ? '★' : '☆') + ' ' + c + '</div>',
              )
              .join('') +
            (sector.best ? desc('Fastest clear  ' + clock(sector.best)) : '')),
    )
    const right = box(
      info +
        (clear
          ? btn(
              'contracts',
              row('Contracts', '+' + Math.round(threat.reduce((x, i) => x + factors[i] * 100, 0)) + '%'),
            )
          : '') +
        label('First drop') +
        buttons(
          s.bay.map((id, n) => switcher(n, id)),
          'tabs',
        ) +
        '<div class="bar">' +
        (id === 0 ? btn('training', 'Training') : '') +
        btn('bay', icon('bay') + ' Refit') +
        btn('deploy', deploy ? 'Deploy ' + icon('arrow') : 'Locked', deploy ? 'prime' : 'locked') +
        '</div>',
    )
    return screen(id === 15 ? 'Iron Tide' : 'Campaign', left + right)
  }
  if (page === 'contracts')
    return sheet(
      m.name,
      'Contracts',
      buttons(
        contracts.map((v, i) =>
          btn('toggle:' + i, row(v, '+' + factors[i] * 100 + '%'), mark(threat.includes(i))),
        ),
      ) + btn('back', 'Confirm', 'prime'),
    )
  if (page === 'bay') {
    let slots = sockets(sid, kit)
    const names = ['Armament', 'Systems', 'Modules']
    let items =
      tab === 0
        ? kit.guns.map((w, n) =>
            btn(
              'gun:' + n,
              row(
                '<b>' + slots[n] + '</b> ' + (weapons[w]?.name ?? 'Empty'),
                w >= 0 ? 'Rank ' + rank(s.mastery[w]) : 'Equip',
              ),
            ),
          )
        : tab === 1
          ? kit.active.map((v, n) =>
              btn('active:' + n, row('<b>' + (n ? 'E' : 'Q') + '</b> ' + skills[v][0], skills[v][1] + 's')),
            )
          : kit.parts.map((v, n) => btn('part:' + n, row(modules[v][0], 'Change')))
    const bars = budget(sid, kit)
      .map(
        ([a, b], i) =>
          '<div class="stat">' +
          ['Weight', 'Reactor', 'Thermal'][i] +
          '<meter min="0" max="' +
          b +
          '" value="' +
          a +
          '"></meter>' +
          a +
          ' / ' +
          b +
          '</div>',
      )
      .join('')
    return screen(
      'Strike bay',
      '<div class="preview">' +
        buttons(
          s.bay.map((id, n) => switcher(n, id)),
          'tabs',
        ) +
        '<div id="display"></div>' +
        label(h.role + '    /    ' + h.hp + ' HP') +
        large(h.name) +
        desc(h.info) +
        '<div class="bar">' +
        btn('roster', 'Change chassis') +
        btn('paint', 'Livery 0' + (kit.paint + 1)) +
        '</div></div>' +
        box(
          label('Engineering') +
            bars +
            buttons(
              names.map((t, i) => btn('tab:' + i, t, mark(tab === i))),
              'tabs',
            ) +
            buttons(items) +
            (tab === 0 ? btn('master', 'Weapon mods ' + icon('arrow')) : '') +
            btn('back', 'Confirm', 'prime'),
        ),
    )
  }
  if (page === 'roster')
    return sheet(
      'Bay 0' + (slot + 1),
      'Chassis',
      buttons(
        hulls.map((o, j) =>
          btn(
            'hull:' + j,
            '<div>' +
              row(o.name + ' · ' + o.role, s.owned.includes(j) ? 'Owned' : o.price + ' CR') +
              desc(o.info) +
              '</div>',
            mark(j === sid) + ' item',
          ),
        ),
      ) + btn('back', 'Back'),
    )
  if (page === 'master')
    return sheet(
      h.name,
      'Weapon mastery',
      buttons(
        [...new Set(kit.guns.filter((w) => w >= 0))].map((j) =>
          btn('mod:' + j, row(weapons[j].name, 'Rank ' + rank(s.mastery[j]) + ' / 10')),
        ),
      ) + btn('back', 'Back'),
    )
  if (page === 'equip') {
    const { kind, n } = choice
    const entries = partOptions(s, sid, kit, kind, n)
    return sheet(
      kind === 'mod' ? 'Slots at rank 3 & 7' : 'Strike bay  /  ' + h.name,
      kind === 'mod' ? weapons[n].name : 'Select equipment',
      buttons(
        entries.map(({ title, desc: info, i, price, plans }) => {
          let selected =
            kind === 'mod'
              ? s.mods[n].includes(i)
              : i === (kind === 'gun' ? kit.guns : kind === 'part' ? kit.parts : kit.active)[n]
          let fit = fits(sid, candidate(kit, sid, kind, n, i))
          return btn(
            'equip:' + i,
            '<div>' +
              row(
                title,
                price < 0
                  ? 'Ace drop'
                  : !fit
                    ? 'Over budget'
                    : selected
                      ? 'Mounted'
                      : price
                        ? price + ' CR · ' + plans + ' BP'
                        : '',
              ) +
              desc(info) +
              '</div>',
            mark(selected) + ' item',
          )
        }),
      ) + btn('back', 'Back'),
    )
  }
  if (page === 'pilot') {
    return screen(
      'Pilot skills',
      box(
        label('Pilot level  ' + (1 + unlocked(s))) +
          large(count(points(s), 'point')) +
          desc(number(s.xp) + ' XP · Earn a point every 370 XP. Respec freely.') +
          label('Combat record') +
          desc(
            s.wins.length +
              ' / 15 sectors cleared<br>' +
              count(
                s.maps.reduce((n, m) => n + m.medals.length, 0),
                'medal',
              ) +
              '<br>' +
              number(s.records.highScore) +
              ' best score',
          ) +
          btn('reset', 'Respec skills'),
      ) +
        box(
          trees
            .map(
              ([t, ...v], i) =>
                label(t + '  /  ' + s.trees[i] + ' of 4') +
                desc(v.map((x, n) => (n < s.trees[i] ? '<strong>' + x + '</strong>' : x)).join(' · ')) +
                btn('tree:' + i, v[s.trees[i]] ? 'Learn ' + v[s.trees[i]] : 'Complete'),
            )
            .join(''),
        ),
    )
  }
  if (page === 'guide') {
    let [title, items] = pages[tab]
    return screen(
      'Field manual',
      box(
        label('Operations handbook') + buttons(pages.map(([t], i) => btn('tab:' + i, t, mark(i === tab)))),
      ) + box(large(title) + items.map(([sub, body]) => label(sub) + desc(body)).join('')),
    )
  }
  if (page === 'settings') {
    let prefs = s.prefs
    return sheet(
      'Configuration',
      'Settings',
      buttons(
        [
          'Steering',
          'Corner assist',
          'Graphics',
          'Camera shake',
          'Sound effects',
          'Music',
          'Button labels',
          'Large HUD',
          'Field tips',
          'Radio voice',
          'Briefing flyover',
        ].map((t, i) =>
          btn(
            'pref:' +
              [
                'tank',
                'assist',
                'quality',
                'shake',
                'sound',
                'music',
                'layout',
                'large',
                'tips',
                'radio',
                'intro',
              ][i],
            row(
              t,
              [
                prefs.tank ? 'Tank' : 'Screen',
                ['Off', 'On'][+prefs.assist],
                ['Full', 'Performance', 'Auto'][prefs.quality],
                ...['shake', 'sound', 'music'].map((k) => (prefs[k] ? 'On' : 'Off')),
                prefs.layout ? 'Xbox' : 'RG477V',
                prefs.large ? 'On' : 'Off',
                ...['tips', 'radio', 'intro'].map((k) => (prefs[k] === false ? 'Off' : 'On')),
              ][i],
            ),
          ),
        ),
      ) + btn('back', 'Done', 'prime'),
    )
  }
  if (page === 'pause')
    return sheet(
      m.name + '  /  ' + clock(g.time),
      'Paused',
      desc(g.order || m.brief) +
        buttons([
          btn('back', 'Resume', 'prime'),
          btn('guide', 'Field manual'),
          btn('settings', 'Settings'),
          g.drill ? btn('map', 'Leave training') : btn('drop', 'Black box eject'),
        ]),
    )
  if (page === 'drop')
    return sheet(
      m.name,
      'Eject?',
      desc('End this run and keep all XP, blueprints and 70% of salvage.') +
        btn('back', 'Stay in combat', 'prime') +
        btn('quit', 'Eject now'),
    )
  if (page === 'choice') {
    let options =
      g.mode === 'hold'
        ? ['Gun turret', 'Minefield', 'Landing zone']
        : ['Firepower +20%', 'Damage taken −7%', 'Repair 45%', 'Extract now']
    return sheet(
      'Wave ' + g.wave + ' clear',
      g.mode === 'hold' ? 'Field requisition' : 'Push deeper?',
      desc(
        g.mode === 'hold'
          ? g.req + ' requisition left · Spend one'
          : number(g.cash) + ' CR · ' + (1 + 0.25 * (g.wave - 1)) + '× extraction bonus',
      ) + buttons(options.map((t, i) => btn('take:' + i, t))),
    )
  }
  if (page === 'result' && g.drill)
    return sheet(
      'Training  /  8 of 8',
      'Cleared for duty',
      desc('The gate is yours. Choose a first vehicle and lead the evacuation team through Breaker Pass.') +
        buttons([
          btn('map', 'Campaign', 'prime'),
          btn('training', 'Repeat training'),
          btn('home', 'Main menu'),
        ]),
    )
  if (page === 'result') {
    const r = g.result
    return sheet(
      m.name + '   /   ' + clock(g.time),
      r.won ? (id === 15 ? 'Extracted' : id === 14 ? 'Campaign clear' : 'Sector clear') : 'Black box saved',
      desc(
        r.won
          ? count(g.kills, 'kill') + ' · ' + count(g.hacks, 'hack') + ' · ' + count(r.medals.length, 'medal')
          : (g.reason || 'Emergency eject') + ' · Retained 70% of salvage, all intel and XP',
      ) +
        (r.won ? desc(dispatches[id][1]) : desc(recoveryTip(g))) +
        label(number(r.score) + ' points') +
        large('+' + r.credits + ' CR') +
        desc('+' + r.xp + ' XP    /    +' + count(r.plans, 'blueprint')) +
        (Object.keys(g.awards).length
          ? desc(
              'Tactics included   +' +
                Object.values(g.awards).reduce((a, b) => a + b, 0) +
                ' CR before modifiers',
            )
          : '') +
        g.loot.map((j) => desc('Recovered ' + weapons[j].name)).join('') +
        buttons([
          r.won
            ? btn('next', id === 15 ? 'New gauntlet' : 'War map', 'prime')
            : btn('deploy', 'Retry', 'prime'),
          btn('bay', 'Strike bay'),
          btn('map', 'Mission briefing'),
          btn('home', 'Main menu'),
        ]),
    )
  }
}
// A compact campaign chart. Coordinates describe the routes between operations.
// Amber links mark branches opened by a previous victory.
function theater(s, f, id) {
  const points = [
    [13, 70],
    [36, 23],
    [43, 78],
    [66, 38],
    [87, 65],
  ]
  let ink = ''
  for (let [x, y, r] of [
    [0, 30, 1],
    [88, 4, 0.7],
    [59, 93, 0.44],
    [33, 58, 0.32],
  ]) {
    for (let i = 0; i < 12; i++) {
      let path = ''
      for (let j = 0; j <= 80; j++) {
        let a = (j * Math.PI) / 40,
          R = (14 + i * 4) * r
        let u = x + R * Math.cos(a) + Math.sin(a * 4 + i * 0.03) * 1.6
        let v = y * 0.44 + R * 0.52 * Math.sin(a) + Math.cos(a * 5) * 1.4
        path += (j ? 'L' : 'M') + u.toFixed(2) + ' ' + v.toFixed(2)
      }
      ink += '<path d="' + path + '"/>'
    }
  }
  let lines = [
    [0, 1],
    [0, 2],
    [1, 3],
    [2, 3],
    [3, 4],
  ]
    .map(
      ([a, b]) =>
        '<line x1="' +
        points[a][0] +
        '" y1="' +
        points[a][1] * 0.44 +
        '" x2="' +
        points[b][0] +
        '" y2="' +
        points[b][1] * 0.44 +
        '" stroke="' +
        (s.wins.includes(f * 5 + a) ? '#ffb528' : '#aed7d8') +
        '"/>',
    )
    .join('')
  let nodes = points
    .map((_, i) => {
      const n = f * 5 + i
      return btn(
        'sector:' + n,
        '<b>' + digits(n + 1) + '</b><span>' + missions[n].name + '</span>',
        mark(id === n) + (available(s, n) ? '' : ' locked') + (s.wins.includes(n) ? ' won' : ''),
      )
    })
    .join('')
  return (
    '<div class="theater"><svg viewBox="0 0 100 44" preserveAspectRatio="none"><g>' +
    ink +
    '</g>' +
    lines +
    '</svg>' +
    nodes +
    '</div>'
  )
}
