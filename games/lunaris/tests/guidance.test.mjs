import test from 'node:test';
import assert from 'node:assert/strict';
import { nextStep, suggestedSite } from '../guidance.js';
import { command } from '../frontier.js';
import { beginWork, advanceWork, blocked } from '../work.js';
import { walkRoute, remaining } from '../surface.js';
import { planSite } from '../construction.js';
import {
  initial,
  build,
  scan,
  move,
  collect,
  grid,
  tick,
  advance,
  home,
  collectible,
  dist,
  fields,
  manage,
} from '../simulation.js';
import { validState } from '../contract.js';

test('guidance follows the active save without reserving a site, unlocking items or charging the player', () => {
  const s = initial('survival', 17);
  const before = structuredClone(s);
  const first = nextStep(s);
  assert.equal(first.building, 'lab');
  const tool = first.building,
    point = suggestedSite(s, tool);
  assert.equal(nextStep(s, { tool, point: s.buildings[0] }).action, 'suggest');
  assert.equal(nextStep(s, { tool, point }).action, 'place');
  assert.equal(nextStep(s, { paused: true }).action, 'pause');
  assert.deepEqual(s, before);

  // Finish the field objective first, then come back and finish the lab.
  s.rover = { ...s.rover, driving: true, x: -10, y: 6 };
  scan(s, true);
  assert.equal(collect(s).v.kind, 'ice');
  assert.equal(nextStep(s).action, 'home');
  home(s);
  assert.equal(nextStep(s).building, 'lab');
  assert(build(s, tool, suggestedSite(s, tool)));
  assert(advance(s));
  assert.equal(nextStep(s).action, 'drive');
  s.rover.driving = true;
  assert.equal(nextStep(s).action, 'scan');
  scan(s, true);
  assert.equal(nextStep(s).target.kind, 'gas');
  s.x.battery = 0;
  assert.equal(nextStep(s).action, 'home');
});

test('repair, supply and power problems take precedence over progression', () => {
  const s = initial();
  s.stock.alloy = 1;
  assert.equal(nextStep(s).action, 'cargo');
  s.x.independent = true;
  assert.equal(nextStep(s).action, 'page:market');
  s.x.independent = false;
  s.stock.alloy = 120;
  assert(build(s, 'lab', suggestedSite(s, 'lab')));
  const solar = s.buildings[1];
  solar.broken = true;
  assert.equal(nextStep(s).action, 'inspect-1');
  assert(manage(s, solar, false));
  assert(grid(s).power < 0);
  assert.equal(nextStep(s).building, 'solar');
  s.x.hazard = 'night';
  assert.equal(nextStep(s).action, 'page:safety');
});

test('a suggested grid extension leaves a surveyed deposit clear for the mine', () => {
  const s = initial('survival', 16);
  s.chapter = 2;
  s.tech.push('drilling');
  s.seen = [fields[0][7].id];
  s.stock.alloy = 200;
  for (const kind of ['lab', 'works']) assert(build(s, kind, suggestedSite(s, kind)));
  assert.equal(suggestedSite(s, 'mine'), null);
  assert.equal(nextStep(s).building, 'solar');
  assert(build(s, 'solar', suggestedSite(s, 'solar')));
  assert.equal(nextStep(s).building, 'mine');
  assert(build(s, 'mine', suggestedSite(s, 'mine')));
});

for (const [mode, seed, speed] of [
  ['survival', 756, 1],
  ['hardcore', 7, 4],
]) {
  test(`guided ${mode} at ${speed}× reaches orbit with normal travel, job times and supplies`, () => {
    const s = initial(mode, seed);
    s.started = true;
    let elapsed = 0,
      g = grid(s);
    const milestones = [];
    // Driving uses real time. Colony time, including work and the next storm, advances at the selected speed.
    function step(seconds) {
      if (s.work.length && advanceWork(s, seconds, g).length) g = grid(s);
      elapsed += seconds;
      if (elapsed >= 1 - 1e-6) {
        elapsed--;
        tick(s, () => {});
        g = grid(s);
      }
      while (advance(s)) milestones.push(s.time);
      assert(s.time < 900, 'No progress on mission ' + (s.chapter + 1));
    }
    function work(...args) {
      assert.equal(beginWork(s, ...args), '', args[0]);
      assert(validState(s));
      g = grid(s);
      while (s.work.some((j) => !blocked(s, j, g))) step(0.1);
    }
    function travel(target, foot) {
      if (foot) assert.equal(command(s, g, 'park'), '');
      const goal = foot ? remaining(s)[0] : target;
      const route = walkRoute(s, goal, foot ? 2.5 : 1.35, !foot);
      assert(route, 'reachable ' + goal.kind);
      for (const point of route) {
        while (dist(point, s.rover) >= 0.13) {
          move(s, point.x - s.rover.x, point.y - s.rover.y, 1 / 30, 'waypoint');
          scan(s, false);
          step(speed / 30);
          const sample = !foot && collectible(s);
          if (sample) return work('extract', sample);
        }
      }
      work(foot ? 'core' : 'extract', goal);
    }
    while (s.chapter < 6) {
      step(1);
      const tip = nextStep(s, { speed });
      if (!tip) break;
      const { action, building, tech, target } = tip;
      switch (action) {
        case 'drive':
          s.rover.driving = true;
          break;
        case 'home':
        case 'scan':
          work(action);
          break;
        case 'build': {
          const site = suggestedSite(s, building);
          assert(site, building);
          const { error, point } = planSite(s, building, site);
          assert(!error, error);
          work('build', building, { point, rotation: 0 });
          break;
        }
        case 'research':
          work('learn', tech);
          break;
        case 'course':
        case 'surveyCore':
          travel(target, action === 'surveyCore');
          break;
        case 'launch':
          work('flight', 1);
          break;
        case 'cargo':
          s.cargo = ['crew', 'crew', 'crew'];
          break;
        case 'speed': // Keep the chosen speed and let production continue.
        case 'work':
        case 'page:safety':
        case null:
          break;
        default:
          assert.match(action, /^inspect-/);
          work('repair', +action.split('-')[1]);
      }
    }
    assert.equal(milestones.length, 6);
    assert(milestones[1] < 120, 'first surveys should finish before the first supply drop');
    assert(milestones[4] >= 240, 'the original three bays need two flights to seat eight new settlers');
    assert.deepEqual(s.taken.slice(0, 3), [0, 1, 3]);
    assert(s.stock.crew >= 12);
    assert.equal(s.best.expeditions, 1);
    assert.equal(s.x.goods.parts, 4);
    assert.equal(s.x.goods.robots, 1);
    assert.equal(nextStep(s), null);
    assert(validState(s));
  });
}
