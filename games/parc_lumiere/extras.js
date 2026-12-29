import {
  games,
  startGame,
  available,
  attend,
  completeGame,
  updateGame,
  litNote,
  roundProgress,
} from './festival.js';
import { token, renderGame } from './fair.js';
import { plan, booking, atm, timeAt, stormStart } from './campaign.js';
import { clamp, icon } from './park.js';
import { pin } from './daylight.js';
import { fx, rush } from './audio.js';
const $ = (s) => document.querySelector(s);
export function festivalUI(api) {
  const {
    state: s,
    dialog,
    close,
    title,
    refresh,
    start,
    leave,
    controls,
    backToDay,
    walk,
    passport,
    openHunt,
  } = api;
  function venue(i) {
    $('#shade').dataset.venue = i;
  }
  function festival() {
    dialog(
      token(2) + title('Day ' + s.day + ' · ' + atm(s) + ' · ' + timeAt(s.time), 'Festival of Stars'),
      [
        [token(4) + ' Carnival arcade', arcade],
        [token(13) + ' Show times', agenda, 'paper'],
        [token(8) + ' Balloon dock', () => invite(4), 'paper'],
        [pin(3) + ' Souvenir shop', () => walk(9), 'paper'],
        [pin(6) + ' Park Passport', passport, 'paper'],
      ],
    );
  }
  function arcade() {
    dialog(
      title('Win tickets at the fair', 'Carnival arcade') + '<p>Each game takes 30 park minutes.</p>',
      [0, 1]
        .map((i) => [
          token(games[i].badge) +
            '<span>' +
            games[i].name +
            '<small>Best ' +
            s.scores[i] +
            ' / ' +
            games[i].rounds +
            '</small></span>',
          () => invite(i),
          'paper',
        ])
        .concat([['Festival guide', festival]]),
      festival,
    );
    venue(0);
  }
  function agenda() {
    dialog(
      title('Day ' + s.day + ' · ' + timeAt(s.time), 'Show times') +
        '<p class="letter">Storm ' +
        timeAt(stormStart(s)) +
        ' – ' +
        timeAt(stormStart(s) + 3) +
        ' · Canyon Express and Carousel close during rain.</p>',
      plan(s).map((e) => [
        token(e.badge) +
          '<span>' +
          e.name +
          '<small>' +
          timeAt(e.at) +
          ' – ' +
          timeAt(Math.min(24, e.at + e.span)) +
          ' · ' +
          (booking(s, e) || 'Book') +
          '</small></span>',
        () => invite(e.id),
        'paper',
      ]),
      festival,
    );
  }
  function invite(id) {
    if (id === 6) return openHunt();
    const g = games[id],
      no = available(s, id),
      event = plan(s).find((e) => e.id === id),
      when = event ? Math.max(event.at, s.time) : s.time;
    const startText = when > s.time ? 'Skip to ' + timeAt(when) + ' & start' : 'Start';
    const parent = id < 2 ? arcade : id === 4 ? festival : agenda;
    const text =
      token(g.badge) +
      title(g.stage, g.name) +
      '<p>' +
      g.how +
      '</p><p class="cue">Goal ' +
      g.goal +
      ' / ' +
      g.rounds +
      ' · Best ' +
      s.scores[id] +
      '</p><p>' +
      (no || timeAt(when) + ' – ' + timeAt(Math.min(24, when + 1)) + ' · Up to 5 tickets') +
      '</p>';
    dialog(
      text,
      [
        no
          ? [
              no.startsWith('Find') || no.startsWith('Complete') ? 'View passport' : 'Plan tomorrow',
              no.startsWith('Find') || no.startsWith('Complete') ? passport : backToDay,
            ]
          : [startText, () => launch(id)],
        ['Back', parent, 'paper'],
      ],
      parent,
    );
    venue([0, 0, 1, 4, 4, 1][id]);
  }
  function launch(id) {
    if (!attend(s, id)) return;
    refresh();
    const g = startGame(id, s.day * 177 + s.shows * 673 + id * 73);
    g.fair = true;
    start(g);
    const game = games[id];
    $('#rideName').innerHTML =
      '<b>' +
      game.name +
      '</b><div class="stage">' +
      game.stage +
      '</div><div>' +
      icon(11) +
      '<span>0 / ' +
      game.rounds +
      '</span></div><div class="progress"></div>';
    controls(game.action, id === 0 || id === 2 || id === 3 || id === 5);
  }
  function play(c, g, w, h, dt, dir, go) {
    const last = g.flash,
      note = g.id === 5 ? litNote(g) : -1;
    if (g.id === 1 && g.held && !go && !g.flight && !g.flash) fx(220, 1140, 0.33, 0.11, 'triangle');
    if (g.id === 4) rush(g);
    const done = updateGame(g, dt, dir, go, g.tap ?? null);
    g.tap = null;
    if (g.id === 5 && litNote(g) >= 0 && litNote(g) !== note)
      fx(400 + 180 * litNote(g), 510 + 160 * litNote(g), 0.28);
    if (!last && g.flash) {
      if (g.id === 0) fx(135, 747, 0.33, 0.28, 'triangle');
      if (g.hazard) fx(105, 30, 0.59, 0.31, 'triangle');
      else fx(g.correct ? 520 : 205, g.correct ? 1300 : 90, 0.24);
      $('#rideName span').textContent = g.hits + ' / ' + games[g.id].rounds;
    }
    $('#rideName .progress').style.transform =
      'scaleX(' + clamp((g.index + clamp(roundProgress(g))) / g.steps.length) + ')';
    renderGame(c, g, w, h);
    if (done) {
      rush(null);
      const out = completeGame(s, g);
      refresh();
      const game = games[g.id];
      dialog(
        token(game.badge) +
          title(game.name, out.won ? 'Bravo!' : 'So close') +
          '<p>' +
          g.hits +
          ' / ' +
          game.rounds +
          ' · +' +
          out.tickets +
          ' tickets</p><p>' +
          (out.won
            ? out.record
              ? 'New personal best!'
              : 'Challenge complete.'
            : 'Aim for ' + game.goal + ' next time.') +
          '</p>',
        [
          ['Back to the park', leave],
          ...(!available(s, g.id)
            ? [
                [
                  'Play again',
                  () => {
                    leave();
                    invite(g.id);
                  },
                  'paper',
                ],
              ]
            : []),
          [
            'Festival guide',
            () => {
              leave();
              festival();
            },
            'paper',
          ],
        ],
        leave,
      );
    }
  }
  return { festival, arcade, invite, agenda, play };
}
