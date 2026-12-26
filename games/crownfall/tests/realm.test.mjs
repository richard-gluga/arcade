import test from 'node:test';
import assert from 'node:assert/strict';
import {
  cell,
  campaign,
  conquered,
  crownCount,
  emptyState,
  validState,
  heroLevel,
  limit,
  maximum,
  incidents,
} from '../contract.js';
import {
  start,
  place,
  stats,
  study,
  learn,
  begin,
  point,
  tick,
  cast,
  volley,
  wave,
  branch,
} from '../siege.js';
import {
  village,
  weather,
  castDelay,
  heroPower,
  decide,
  equip,
  spoils,
  record,
  allowedHero,
} from '../realm.js';

function encounter(r, ...types) {
  const f = begin(r);
  f.queue = types;
  tick(f, 1 / 60);
  return f;
}
function seconds(f, amount) {
  for (let i = 0; i < 60 * amount && !f.outcome; i++) tick(f, 1 / 60);
}
test('The harvest pays for villagers and a trained garrison before each attack', () => {
  const r = start('plains');
  r.food = 0;
  place(r, 'barracks', cell(6, 6));
  assert.equal(village(r).soldiers, 0);
  place(r, 'farm', cell(6, 7));
  place(r, 'forge', cell(6, 8));
  place(r, 'archer', cell(6, 4));
  const v = village(r);
  assert.equal(v.harvest, 14);
  assert.equal(v.soldiers, 2);
  assert.equal(v.food, 8);
  assert.equal(v.wages, 12);
  assert.equal(stats(r, r.built.at(-1)).damage, 13);
  const f = begin(r);
  assert.equal(f.run.food, 8);
  assert.equal(r.food, 0);
  assert.equal(f.allies.length, 3);
  r.land = 'tundra';
  assert.equal(village(r).harvest, 8);
  assert.equal(stats(r, { kind: 'moat', level: 3 }).slow, 0);
});
test('Rain slows troops, fog limits range, and eruptions damage only structures near vents', () => {
  const r = start('plains');
  const dry = encounter(r, 'wolf');
  seconds(dry, 0.5);
  r.cleared = 1;
  const wet = encounter(r, 'wolf');
  seconds(wet, 0.5);
  assert.equal(weather(r).type, 'Rain');
  assert(wet.units[0].x > 14 - dry.units[0].x);
  const tower = { kind: 'archer', level: 1 },
    normal = stats(r, tower).range;
  r.cleared = 3;
  assert(stats(r, tower).range < normal);
  const v = start('volcano');
  place(v, 'wall', cell(4, 5));
  place(v, 'wall', cell(6, 4));
  const f = encounter(v, 'king');
  seconds(f, 6.1);
  assert(f.run.built[1].hp < maximum(v.built[1]));
  assert.equal(f.run.built[2].hp, maximum(v.built[2]));
  assert(f.units[0].hp < f.units[0].max);
});
test('Each council has an affordable fallback and only resolves once', () => {
  for (const event of incidents) {
    const r = { ...start('pass'), cleared: 2, event, gold: 0, food: 0 };
    assert.throws(() => begin(r));
    assert(decide(r, 2));
    assert(!decide(r, 2));
    assert(validState({ ...emptyState(), run: r }));
  }
  const r = { ...start('pass'), cleared: 2, event: 'refugees' };
  assert(decide(r, 0));
  assert.equal(r.food, 4);
  assert.equal(r.workers, 26);
  r.event = 'wizard';
  r.built[0].hp = 45;
  assert(!decide(r, 1));
  assert.equal(r.lore, 0);
});
test('Hero equipment, skill commitment, targeting and guard healing affect battle', () => {
  const r = start('pass');
  assert(!equip(r, 'power'));
  r.xp = 16;
  assert.equal(heroLevel(r), 2);
  assert(equip(r, 'haste'));
  assert(!equip(r, 'power'));
  assert(equip(r, 'charm'));
  assert(castDelay(r) < 6);
  const f = encounter(r, 'troll');
  f.hero.hp = 10;
  assert(cast(f, f.hero));
  assert(f.hero.hp > 10);
  assert(!cast(f, f.hero));
  const a = start('pass', 'siege', 'ranger');
  assert(equip(a, 'blade'));
  assert(heroPower(a) > 1);
  const ranger = encounter(a, 'trebuchet');
  cast(ranger, point(cell(0, 5)));
  assert(ranger.units[0].hp <= 0);
  const mage = encounter(start('pass', 'siege', 'mage'), 'king', 'troll');
  seconds(mage, 9.2);
  assert(mage.events.filter((e) => e.kind === 'bolt').length >= 2);
  const necro = encounter(start('pass', 'siege', 'necro'), 'orc');
  cast(necro, necro.units[0]);
  assert.equal(necro.allies.filter((a) => a.type === 'skeleton').length, 2);
});
test('Ladders bypass stone, rams break iron, and gates expose sappers early', () => {
  const r = start('pass');
  place(r, 'wall', cell(4, 5));
  const f = encounter(r, 'ladder');
  seconds(f, 5.5);
  assert(f.units[0].x > 4);
  assert.equal(f.run.built[1].hp, 180);
  const gate = start('pass');
  place(gate, 'gate', cell(4, 5));
  const sapper = encounter(gate, 'sapper');
  assert(sapper.units[0].hidden);
  seconds(sapper, 2);
  assert(!sapper.units[0].hidden);
  const ram = encounter(gate, 'troll');
  seconds(ram, 8);
  assert.equal(ram.run.built.length, 1);
});
test('Bone callers consume corpses, fire drakes ignite towers, trebuchets bombard from range', () => {
  const r = start('pass');
  const f = encounter(r, 'goblin', 'warlock');
  volley(f, f.units[0]);
  seconds(f, 3);
  assert.equal(f.raised, 1);
  assert(f.units.some((u) => u.raised));
  assert.equal(f.fallen.length, 0);
  const dragon = encounter(r, 'dragon');
  seconds(dragon, 8);
  assert(dragon.fires.size);
  const siege = encounter(r, 'trebuchet');
  seconds(siege, 10);
  assert(siege.run.built[0].hp < 220);
  assert(siege.units[0].x < 6);
});
test('Volleys light oil, spike and bridge traps reset, cannonballs shatter chilled armor', () => {
  const r = start('pass');
  place(r, 'oil', cell(1, 5));
  const f = encounter(r, 'king');
  volley(f, point(cell(1, 5)));
  assert(f.burning.has(cell(1, 5)));
  seconds(f, 3);
  assert(f.units[0].hp < 850);
  for (const kind of ['spike', 'bridge']) {
    const arena = start('pass');
    place(arena, kind, cell(1, 5));
    const trial = encounter(arena, 'king');
    seconds(trial, 0.7);
    assert(trial.weapons[1].timer > 0);
    if (kind === 'bridge') assert(trial.units[0].stun > 0);
    seconds(trial, 6);
    assert(trial.weapons[1].timer <= 0);
  }
  const a = start('pass');
  a.lore = 2;
  learn(a, 'ice');
  place(a, 'frost', cell(1, 4));
  place(a, 'cannon', cell(1, 6));
  const shatter = encounter(a, 'king');
  assert(shatter.events.some((e) => e.kind === 'shatter'));
  assert.equal(shatter.units[0].hp, 920 - 8 - 84);
});
test('All three research trees gate powerful branches and respect limited lore', () => {
  const r = start('forest');
  r.lore = 5;
  assert.equal(Object.keys(branch).length, 3);
  assert(!study(r, 'summon').available);
  assert(learn(r, 'enchant'));
  assert(learn(r, 'summon'));
  assert.equal(begin(r).allies.length, 3);
  assert(!learn(r, 'barrier'));
  r.lore = 3;
  learn(r, 'barrier');
  assert.equal(begin(r).ward, 100);
});
test('The wyrm circles before landing, damages nearby buildings and leaves a unique relic', () => {
  const r = start('plains');
  place(r, 'wall', cell(10, 5));
  place(r, 'wall', cell(4, 5));
  const f = encounter(r, 'wyrm');
  seconds(f, 7);
  assert.equal(f.units[0].phase, 1);
  seconds(f, 4);
  assert(f.units[0].landed);
  assert(f.events.some((e) => e.kind === 'sweep'));
  assert(f.run.built.some((b) => b.kind === 'wall' && b.hp <= 90));
  f.bossKills = 1;
  spoils(f, () => 0);
  assert.deepEqual(f.run.relics, ['horn']);
  spoils(f, () => 0);
  assert.deepEqual(f.run.relics, ['horn', 'sun']);
  assert.equal(begin(f.run).allies.length, 3);
});
test('Each chapter unlocks the next. Endless continues with escalating mixed armies', () => {
  const s = emptyState();
  for (const [i, land] of campaign.entries()) {
    const r = start(land, 'campaign');
    assert.equal(conquered(s), i);
    assert(validState({ ...s, run: r }));
    assert.equal(allowedHero(s, r, 'necro'), i >= 4);
    r.cleared = limit(r);
    r.relics = ['sun'];
    record(s, r, true);
    assert.equal(crownCount(s), 3 * (i + 1));
    assert(validState(s));
  }
  const r = start('coast', 'endless', 'mage');
  r.cleared = 12;
  assert(validState({ ...s, run: r }));
  assert(wave(r).queue.length > 20);
  const f = encounter(r, 'bat');
  assert.equal(f.units.length, 0);
  seconds(f, 1.25);
  assert.equal(f.units.length, 1);
  f.units[0].hp = 0;
  tick(f, 0.1);
  assert.equal(f.outcome, 'clear');
  record(s, f.run, false);
  assert.equal(s.survival, 13);
});
