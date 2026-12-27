import { figure } from './encounters.js';
import { repeat } from './instruments.js';
import { sfx } from './audio.js';
import { wrap } from './puzzles.js';

const tags = ['♜', '☀', '◆'];
const colors = ['#6f99b8', '#d4a155', '#b75a49'];
const suspect = (scarf, hat) => `<svg viewBox="-48 -55 96 105">${figure(scarf, hat)}</svg>`;
const bag = (i, tag) => `<svg viewBox="0 0 150 128">
  <path d="M51 42V21H99V42" fill="none" stroke="#f4d593" stroke-width="8"/>
  <rect x="8" y="34" width="134" height="83" rx="12" fill="${colors[i]}" stroke="#43291e" stroke-width="5"/>
  <path d="M11 67H139M35 34V116M115 34V116" stroke="#4d3127" stroke-width="8"/>
  <path d="M10 63H140M35 34V116M115 34V116" stroke="#f4ce80" stroke-width="3"/>
  <circle cx="75" cy="75" r="23" fill="#12263a" stroke="#ebc36f" stroke-width="3"/>
  <text x="75" y="86" fill="#ffdb8e" font-size="32" text-anchor="middle">${tag}</text>
</svg>`;

export function train({ field, say, tally, on, done, intel }, checkpoint) {
  let coach = checkpoint.coach || 0,
    time = 30,
    transition = 0,
    next,
    cursor = 1,
    misses = 0;
  // A checkpoint includes the stolen tag. The seats and luggage move after each retry.
  const tag = (checkpoint.tag ??= Math.floor(Math.random() * 3));
  let answer;
  function render() {
    time = 30 + misses * 10;
    answer = Math.floor(Math.random() * 3);
    const crowd = [suspect('#b6d2fa', true), suspect('#ec473d', false)];
    crowd.splice(answer, 0, suspect());
    checkpoint.coach = coach;
    const contents = [
      'The Fox stole your case! Look for a hat and red scarf in the glass.',
      'He dropped the tag ' + tags[tag] + '! Search the luggage rack for its twin.',
      'The Fox changed seats. Catch his reflection before London!',
    ];
    say(contents[coach]);
    field.innerHTML = `<div class="carriage">
      <div class="coach-number">EUROSTAR &nbsp; ✦ &nbsp; 0${coach + 1} / 03</div>
      <div class="train-row ${coach === 1 ? 'rack' : 'windows'}">
        ${repeat(
          3,
          (i) => `<button data-seat="${i}" aria-label="${coach === 1 ? 'Bag' : 'Window'} ${i + 1}">
          ${coach === 1 ? bag(i, tags[wrap(tag + i - answer, 3)]) : crowd[i]}<b>${i + 1}</b></button>`,
        )}
      </div>
      <div class="rail"><i></i></div>
    </div>`;
    highlight();
  }
  function highlight() {
    field.querySelectorAll('button').forEach((b, i) => b.classList.toggle('aimed', i === cursor));
  }
  function choose(i) {
    if (transition) return;
    if (i !== answer) {
      if (!intel?.relaxed) time = Math.max(0, time - 4);
      sfx('trivia_miss');
      field.querySelectorAll('button')[i].classList.add('searched');
      return;
    }
    sfx('stamp');
    transition = 1.2;
    next = coach + 1;
    if (next === 3) {
      field.querySelector('.train-row').innerHTML = '<div class="recovered">' + bag(1, tags[tag]) + '</div>';
      say('Case recovered! A seal and an abbey key are inside.');
    } else {
      say(
        next === 1
          ? 'A tag falls to the floor. Follow him!'
          : 'Empty! The Fox has the case in the next coach.',
      );
      field.querySelector('.carriage').classList.add('passing');
    }
  }
  on(field, 'click', (e) => {
    const b = e.target.closest('button');
    if (b) choose(+b.dataset.seat);
  });
  render();
  return {
    tick(dt) {
      if (transition) {
        if ((transition -= dt) <= 0) {
          transition = 0;
          if (next === 3) return done();
          coach = next;
          render();
        }
        return;
      }
      if (!intel?.relaxed) time -= dt;
      field.querySelector('.rail i').style.width = (100 * time) / (30 + misses * 10) + '%';
      tally(intel?.relaxed ? '∞' : Math.max(0, Math.ceil(time)) + ' s');
      if (time <= 0) {
        next = coach;
        misses++;
        transition = 1.6;
        say('Lost him! Retrying this coach with more time.');
        sfx('trivia_miss');
      }
    },
    key(k, d) {
      if (d === 0 || d === 2) {
        cursor = wrap(cursor + d - 1, 3);
        highlight();
      } else if (+k >= 1 && +k <= 3) choose(+k - 1);
      else if (k === 'enter' || k === ' ') choose(cursor);
      else return false;
    },
    hint: () =>
      coach === 1
        ? 'Match ' + tags[tag] + ' on the bag. Keys 1–3 search the rack.'
        : 'Look for a wide brim AND a trailing red scarf. Keys 1–3 pick windows.',
  };
}
