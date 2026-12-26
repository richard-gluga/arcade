import { modes, dayNumber, challenge, todayScore, goal } from './contract.js';
import { styles, achievements, dayCode, dailyRules, powerInfo, par } from './adventure.js';

const $ = (id) => document.getElementById(id);
const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + 'Icon"/></svg>';
const medalText = ['Unplayed', 'Bronze', 'Silver', 'Gold'];
export function collection(state, page, equip) {
  const shelf = $('shelf');
  document
    .querySelectorAll('[data-tab]')
    .forEach((el) => el.setAttribute('aria-pressed', el.dataset.tab === page));
  if (page === 'medals') {
    const count = (type) => Array.from(state.medals).filter((m) => m === type).length;
    let index = 0;
    shelf.innerHTML =
      '<div class="medalCount">' +
      [3, 2, 1]
        .map(
          (t) =>
            '<span class="metal' +
            t +
            '">' +
            icon('trophy') +
            count(String(t)) +
            ' ' +
            medalText[t] +
            '</span>',
        )
        .join('') +
      '</div>' +
      ['ascent', 'hunt', 'precision']
        .map((mode) => {
          const info = modes[mode];
          return (
            '<div class="medalRow"><strong>' +
            info.title +
            '</strong><div>' +
            Array.from({ length: info.levels }, (_, i) => {
              const medal = state.medals[index++],
                level = i + 1;
              const title =
                info.title +
                ' ' +
                level +
                ' · ' +
                medalText[medal] +
                ' · Gold in ' +
                par({ mode, level }) +
                ' cuts';
              return (
                '<button class="metal' +
                medal +
                '" title="' +
                title +
                '" aria-label="' +
                title +
                '" data-info="' +
                title +
                '">' +
                level +
                '</button>'
              );
            }).join('') +
            '</div></div>'
          );
        })
        .join('') +
      '<p class="fine" id="medalHint">Bronze for a clear. Silver for a flawless clear or meeting par. Do both for gold. Tap a level to see its target.</p>';
    for (const b of shelf.querySelectorAll('[data-info]'))
      b.onclick = () => ($('medalHint').textContent = b.dataset.info);
  } else if (page === 'badges') {
    shelf.innerHTML =
      '<div class="badges">' +
      achievements
        .map(([name, desc], i) => {
          const unlocked = state.badges & (1 << i);
          const [category, options] = Object.entries(styles).find(([, list]) =>
            list.some(([, badge]) => badge === i),
          );
          const [reward, , color] = options.find(([, badge]) => badge === i);
          return (
            '<div class="' +
            (unlocked ? 'earned' : 'locked') +
            '" style="--tone:' +
            color +
            '"><strong>' +
            icon(['ascent', 'precision', 'blitz', 'gem', 'trophy', 'ascent', 'hunt', 'daily'][i]) +
            name +
            '</strong><span>' +
            desc +
            '</span><b>' +
            (unlocked ? '✓ ' : 'Unlocks ') +
            reward +
            ' ' +
            category +
            '</b></div>'
          );
        })
        .join('') +
      '</div>';
  } else {
    shelf.innerHTML =
      Object.entries(styles)
        .map(
          ([k, items]) =>
            '<div class="styleRow"><strong>' +
            { orb: 'Orbs', beam: 'Beams', trail: 'Trails', sky: 'Background' }[k] +
            '</strong><div>' +
            items
              .map(([label, badge, color], i) => {
                const locked = badge >= 0 && !(state.badges & (1 << badge));
                return (
                  '<button data-skin="' +
                  k +
                  '" data-index="' +
                  i +
                  '" aria-pressed="' +
                  (state.skin[k] === i) +
                  '" aria-disabled="' +
                  !!locked +
                  '" style="--tone:' +
                  color +
                  '"><i></i>' +
                  label +
                  (locked ? ' · 🔒' : '') +
                  '</button>'
                );
              })
              .join('') +
            '</div></div>',
        )
        .join('') +
      '<p class="fine" id="styleHint" role="status">Choose a look or tap a lock to see its challenge.</p>';
    for (const b of shelf.querySelectorAll('[data-skin]'))
      b.onclick = () => {
        const k = b.dataset.skin,
          i = Number(b.dataset.index);
        const [name, badge] = styles[k][i];
        if (b.getAttribute('aria-disabled') === 'true') {
          $('styleHint').textContent = achievements[badge].join(' · ');
          return;
        }
        equip(k, i);
        for (const option of b.parentElement.children) option.setAttribute('aria-pressed', option === b);
        $('styleHint').textContent = name + ' equipped';
      };
  }
}
export function dailyInfo(state, day, confirming) {
  const today = dayNumber(),
    rule = challenge(day),
    c = state.calendar;
  const streak = c.day >= today - 1 ? c.streak : 0;
  const old = state.mode === 'daily' ? state.run : state.parked.daily;
  $('challengeTitle').textContent = rule;
  $('dailyRule').textContent = 'Capture ' + goal({ mode: 'daily', day }) + '% · ' + dailyRules[rule];
  $('todayStats').textContent =
    'Today’s best ' +
    todayScore(state.best.today).toLocaleString('en-US') +
    ' · Streak ' +
    streak +
    ' · Longest ' +
    c.longest;
  $('copyCode').textContent = 'Copy ' + dayCode(day);
  $('codeStatus').textContent = confirming
    ? 'Starting this date replaces your unfinished daily run.'
    : day === today
      ? 'New board at midnight UTC. Paste a past code to replay.'
      : 'Past board · Only today’s wins continue your streak.';
  return confirming
    ? 'Replace daily run'
    : old?.day === day && old.phase === 'live'
      ? 'Resume challenge'
      : day === today
        ? 'Play today'
        : 'Play ' + dayCode(day);
}
export function powerGuide() {
  $('powerGuide').innerHTML =
    '<p>Capture a crystal in an empty slice. Store one, then tap its button or press E. Unused crystals travel to the next board.</p>' +
    Object.entries(powerInfo)
      .map(
        ([name, [symbol, detail, color]]) =>
          '<p><strong style="color:' + color + '">' + symbol + ' ' + name + '</strong> ' + detail + '</p>',
      )
      .join('');
}
