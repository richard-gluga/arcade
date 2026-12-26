import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createClimate, forecast, weatherWindow, sunlight, clockMode, weatherMode } from '../climate.js';
import { random } from '../kit.js';
import { initial } from '../plots.js';
import { createLife } from '../life.js';
import { validPlot } from '../contract.js';
const p = { name: 'Dawn', light: 1, items: [] };
function step(s, seconds) {
  for (let i = 0; i < seconds * 10; i++) s.tick(0.1);
  return s.state;
}
test('Saved world options stay bounded while the live sky leaves the saved plot untouched', () => {
  const s = createClimate(random(33));
  assert.equal(weatherMode(p), 8);
  assert.equal(clockMode(p), 2);
  assert.equal(clockMode({ ...p, clock: 0 }), 0);
  const plot = { ...p, clock: 1435, weather: 8, pace: 3 };
  assert(validPlot(plot));
  assert(!validPlot({ ...plot, pace: 4 }));
  assert(!validPlot({ ...plot, weather: -1 }));
  const original = structuredClone(plot);
  s.install(plot);
  assert.equal(step(s, 1).clock, '00:03');
  const time = s.state.minute;
  s.install({ ...plot, items: [{}] });
  assert.equal(s.state.minute, time);
  s.install({ ...plot, pace: 0, clock: 600 });
  assert.equal(step(s, 180).minute, 600);
  assert.deepEqual(original, plot);
});
test('Cold climates have snowstorms, thunderstorms ease into rain and daylight showers can uncover a rainbow', () => {
  assert.equal(
    forecast(0, 2, 1, 800, () => 0.51),
    6,
  );
  assert.equal(
    forecast(0, 1, 3, 800, () => 0.51),
    6,
  );
  assert.equal(
    forecast(2, 0, 0, 700, () => 0.23),
    1,
  );
  assert.equal(
    forecast(1, 0, 0, 800, () => 0.4),
    7,
  );
  assert.notEqual(
    forecast(1, 0, 0, 1320, () => 0.4),
    7,
  );
  const climates = new Set();
  for (const season of [0, 3]) {
    const s = createClimate(random(421));
    s.install({ ...p, weather: 8, pace: 0, season });
    for (let i = 0; i < 2600; i++) climates.add(step(s, 1).kind);
  }
  assert.deepEqual([...climates].sort(), [0, 1, 2, 3, 4, 5, 6, 7]);
});
test('Lighting, delayed thunder, snowfall, melting and drying respond to changes', () => {
  const s = createClimate(() => 0);
  s.install({ ...p, pace: 0, weather: 2 });
  const flash = step(s, 2);
  assert.equal(flash.flash, 1);
  assert(!flash.thunder);
  assert(flash.lamps > 0.72);
  assert(step(s, 0.7).thunder);
  assert(!s.tick(0.1).thunder);
  assert(step(s, 9).wet > 0.8);
  s.install({ ...p, pace: 0, weather: 6 });
  assert.equal(step(s, 21).snow, 1);
  s.install({ ...p, pace: 0, weather: 0 });
  assert.equal(s.state.snow, 1);
  assert.equal(s.state.lamps, 0);
  assert(step(s, 24).snow < 0.6);
  assert.equal(step(s, 95).wet, 0);
  s.install({ ...p, clock: 120, pace: 0, weather: 0 });
  assert.equal(s.state.lamps, 1);
  assert(sunlight(360, 1).rise < sunlight(360, 3).rise);
  assert(sunlight(360, 1).set > sunlight(360, 3).set);
});
test('Swimmers exit the pool, both species shelter, sleep through midnight and wake at dawn', () => {
  const l = createLife(initial().plots[1]);
  l.tick(11, 800, 0);
  assert.equal(l.status()[0].key, 'swim');
  l.tick(12, 825, 2);
  assert(l.status().every((a) => a.sheltered && a.key !== 'swim'));
  l.tick(20, 845, 6);
  assert(l.status().every((a) => a.sheltered && a.key !== 'swim'));
  l.tick(36, 1400, 0);
  assert.deepEqual(
    l.status().map((a) => a.key),
    ['sleep', 'nap'],
  );
  l.tick(44, 150, 0);
  assert.deepEqual(
    l.status().map((a) => a.key),
    ['sleep', 'nap'],
  );
  l.tick(10, 470, 0);
  assert.notEqual(l.status()[0].key, 'sleep');
});

test('Changing the clock during automatic weather keeps the storm and preserves open mirrored windows', () => {
  const sky = createClimate(() => 0.47);
  sky.install({ ...p, weather: 8, pace: 0 });
  const storm = step(sky, 73);
  assert.equal(storm.kind, 2);
  sky.install({ ...p, weather: 8, pace: 2, clock: 1100 });
  assert.equal(sky.state.kind, storm.kind);
  assert.equal(sky.state.remaining, storm.remaining);
  const sash = { i: 8, v: 3 };
  assert.equal(weatherWindow(sash, 2).v, 2);
  assert.equal(weatherWindow(sash, 0), sash);
  assert.equal(sash.v, 3);
  assert.equal(weatherWindow({ i: 16, v: 1 }, 5).v, 1);
});
