import test from 'node:test';
import assert from 'node:assert/strict';
import { validState, cargoCapacity, fuelCapacity, maxCharges } from '../contract.js';
import { BODY_DATA, STATION_DATA, QUEST_CHAIN, nextUpgradeCost, stationPrices } from '../data.js';
import { ROCK, SURFACE_ROW, tileIndex } from '../asteroid.js';
import { StarboreEngine } from '../engine.js';

test('Full Starbore core loop & 7-step Getting Started Tutorial transition into Frontier Quests', () => {
  const sounds = [];
  const tracked = [];
  const engine = new StarboreEngine({
    onSound: (k) => sounds.push(k),
    onTrack: (a, t) => tracked.push([a, t]),
  });

  // 1. Starts docked at Outpost Solis on Tutorial Step 0
  assert.ok(validState(engine.exportState()));
  assert.equal(engine.state.docked, true);
  assert.equal(engine.state.station, 'solis');
  assert.equal(engine.state.tutorialDone, false);
  assert.equal(engine.activeGuide().kind, 'tutorial');
  assert.equal(engine.activeGuide().index, 0);

  // 2. Undock and fly toward Pebble Reach
  assert.equal(engine.undock(), true);
  assert.equal(engine.state.docked, false);
  const target = BODY_DATA['pebble-reach'];
  engine.setAutopilot(target.x, target.y, target.id, 'body');
  const startFuel = engine.state.fuel;

  // Step flight until landed automatically by autopilot (completes Tutorial steps 0 & 1!)
  for (let i = 0; i < 600 && engine.mode === 'space'; i++) {
    engine.step(0.04);
  }
  assert.equal(engine.mode, 'dig', 'Autopilot should arrive and land on Pebble Reach');
  assert.ok(engine.state.fuel < startFuel, 'Rocket flight should consume fuel');
  assert.equal(engine.state.landed.bodyId, 'pebble-reach');
  assert.equal(engine.state.tutorialStep, 2, 'Landing should advance tutorial to Step 2 (Dig)');
  assert.ok(validState(engine.exportState()));

  // 3. Dig 3 seeded minerals to complete Tutorial Step 2 (Dig for Rare Minerals)
  const map = engine.dig.map;
  const digCol = Math.floor(engine.state.landed.px);
  for (let i = 0; i < 3; i++) {
    const idx = tileIndex(digCol, SURFACE_ROW + i);
    map.rock[idx] = ROCK.REGOLITH;
    map.mineral[idx] = i === 0 ? 'iron' : i === 1 ? 'copper' : 'quartz';
  }

  engine.input.down = true;
  for (let i = 0; i < 240 && engine.state.mineralsMined < 3; i++) {
    engine.step(0.04);
  }
  engine.input.down = false;

  assert.ok(engine.state.mineralsMined >= 3, 'Should mine and pick up 3+ minerals');
  assert.equal(engine.state.tutorialStep, 3, 'Mining 3 minerals should advance tutorial to Step 3 (Haul)');

  // Jetpack up & return to the parked Rocket Pad to unload into the Rocket Cargo Hold (Step 3 -> 4)
  engine.input.jet = true;
  for (let i = 0; i < 65; i++) engine.step(0.04);
  engine.input.left = true;
  for (let i = 0; i < 20; i++) engine.step(0.04);
  engine.input.jet = false;
  engine.input.left = false;
  for (let i = 0; i < 35; i++) engine.step(0.04);

  assert.ok(engine.cargoUsed() >= 3, 'Mined minerals should transfer from suit pack to Rocket Cargo Hold');
  assert.equal(engine.packUsed(), 0);
  assert.equal(engine.state.tutorialStep, 4, 'Depositing at Rocket Hatch should advance tutorial to Step 4 (Launch & Dock)');
  assert.ok(validState(engine.exportState()));

  // 4. Board & Launch back to Space, fly to Outpost Solis, Dock (Step 4 -> 5), and Sell (Step 5 -> 6)!
  assert.equal(engine.launchFromAsteroid(), true);
  assert.equal(engine.mode, 'space');
  assert.equal(engine.state.landed, null);

  const solis = STATION_DATA.solis;
  engine.setAutopilot(solis.x, solis.y, 'solis', 'station');
  for (let i = 0; i < 600 && !engine.state.docked; i++) {
    engine.step(0.04);
  }
  assert.equal(engine.state.docked, true);
  assert.equal(engine.state.station, 'solis');
  assert.equal(engine.state.tutorialStep, 5, 'Docking at Solis should advance tutorial to Step 5 (Sell)');

  const creditsBefore = engine.state.credits;
  const earnedBefore = engine.state.lifetimeEarned;
  const sale = engine.sellCargo('all');
  assert.ok(sale.sold >= 3);
  assert.ok(sale.totalGain > 0);
  assert.equal(engine.cargoUsed(), 0);
  assert.equal(engine.state.tutorialStep, 6, 'Selling cargo should advance tutorial to Step 6 (Upgrade)');
  assert.equal(engine.state.credits, creditsBefore + sale.totalGain + 80); // +80 cr Step 5 bonus
  assert.equal(engine.state.lifetimeEarned, earnedBefore + sale.totalGain + 80);
  assert.equal(engine.state.best.earned, engine.state.lifetimeEarned);

  // 5. Upgrade Cargo Hold -> Completes Tutorial Step 6 (+150 cr) & unlocks Frontier Quest 1!
  engine.state.credits = 1500;
  const earnedBeforeUpgrade = engine.state.lifetimeEarned;
  const cargoCost = nextUpgradeCost('cargo', 1);
  const up1 = engine.buyUpgrade('cargo');
  assert.equal(up1.ok, true);
  assert.equal(engine.state.upgrades.cargo, 2);
  assert.equal(engine.cargoMax(), cargoCapacity(2));
  assert.equal(engine.state.tutorialDone, true, 'Installing first upgrade completes Getting Started Tutorial');
  assert.equal(engine.activeGuide().kind, 'quest');
  assert.equal(engine.activeGuide().id, QUEST_CHAIN[0].id);
  assert.equal(engine.state.credits, 1500 - cargoCost + 150);
  assert.equal(engine.state.lifetimeEarned, earnedBeforeUpgrade + 150, 'Spending must not reduce lifetimeEarned');

  // Upgrade Fuel Tank Lv 2 -> still does not lower lifetimeEarned
  const earnedBeforeFuel = engine.state.lifetimeEarned;
  const up2 = engine.buyUpgrade('fuel');
  assert.equal(up2.ok, true);
  assert.equal(engine.state.upgrades.fuel, 2);
  assert.equal(engine.state.fuel, fuelCapacity(2));
  assert.equal(engine.state.lifetimeEarned, earnedBeforeFuel);
  assert.ok(validState(engine.exportState()));
});

test('Special equipment unlocks secret Precursor Vaults, Legendary Artifacts, Deep Sonar, and Lv 4 hatch reload', () => {
  const engine = new StarboreEngine();
  engine.skipTutorial();
  engine.state.credits = 200000;
  for (let i = 0; i < 4; i++) assert.equal(engine.buyUpgrade('breacher').ok, true);
  assert.equal(engine.buyUpgrade('scanner').ok, true);
  assert.equal(engine.buyUpgrade('drill').ok, true);

  engine.undock();
  const body = BODY_DATA['dusty-hollow'];
  engine.state.ship.x = body.x;
  engine.state.ship.y = body.y - body.radius - 30;
  engine.step(0.016);
  assert.equal(engine.landOnBody('dusty-hollow'), true);

  assert.equal(engine.triggerScan(), true);
  assert.ok(engine.dig.pulses.length > 0);

  const map = engine.dig.map;
  assert.ok(map.vaultCenter, 'Dusty Hollow must have a secret vault');
  assert.ok(map.artifactPos, 'Dusty Hollow must hold Chrono Compass relic');
  const sealCol = map.vaultCenter.c;
  const sealRow = map.vaultCenter.r - 2;
  assert.equal(map.rock[tileIndex(sealCol, sealRow)], ROCK.VAULT_SEAL);

  map.rock[tileIndex(sealCol, sealRow - 1)] = ROCK.EMPTY;
  engine.state.landed.px = sealCol + 0.5;
  engine.state.landed.py = sealRow - 0.5;
  const startCharges = engine.state.landed.charges;
  assert.equal(engine.deployBreacher(), true);
  assert.equal(engine.state.landed.charges, startCharges - 1);

  for (let i = 0; i < 45; i++) engine.step(0.04);
  assert.equal(map.rock[tileIndex(sealCol, sealRow)], ROCK.EMPTY, 'Seismic charge must shatter Precursor Vault Seal');
  assert.ok(engine.state.openedVaults.includes('dusty-hollow'));
  assert.equal(engine.state.vaultsOpened, 1);

  if (map.artifactPos) {
    engine.state.landed.px = map.artifactPos.c + 0.5;
    engine.state.landed.py = map.artifactPos.r + 0.4;
    engine.step(0.02);
  }
  assert.ok(engine.state.artifacts.includes('chrono-compass'));
  assert.equal(engine.state.best.artifacts, 1);

  // Breacher Lv 4 reloads charges automatically when returning to the Rocket Hatch!
  assert.equal(engine.recallToRocket(), true);
  assert.equal(engine.state.landed.charges, maxCharges(4), 'Breacher Lv 4+ must reload charges at Rocket Hatch');

  // Verify exact round-trip serialization & reload restoration
  const exported = engine.exportState();
  assert.ok(validState(exported));
  const restored = new StarboreEngine();
  restored.loadState(exported);
  assert.equal(restored.mode, 'dig');
  assert.equal(restored.state.landed.bodyId, 'dusty-hollow');
  assert.equal(restored.dig.map.rock[tileIndex(sealCol, sealRow)], ROCK.EMPTY);
  assert.equal(restored.dig.map.artifactPos, null);
});

test('New upgrades & progression: Refinery, Solar Scoop, Subspace Warp, Ore Cleave, Ring 6 strata, Quests & Ranks', () => {
  const engine = new StarboreEngine();
  engine.skipTutorial();
  assert.equal(engine.state.tutorialDone, true);

  // 1. Onboard Ore Refinery boosts sale payout significantly
  const baseUnit = stationPrices('solis', 1, 0).prices.gold.unit;
  const refinedUnit = stationPrices('solis', 1, 5).prices.gold.unit;
  assert.ok(refinedUnit > baseUnit * 1.6, 'Refinery Lv 5 (+70%) must substantially boost sale prices');
  engine.state.upgrades.refinery = 5;
  engine.state.cargo.gold = 2;
  const refSale = engine.sellCargo('gold');
  assert.equal(refSale.payout, refinedUnit * 2);

  // 2. Solar Fuel Scoop passively recharges fuel while coasting in space
  engine.state.upgrades.scoop = 3;
  engine.undock();
  engine.state.fuel = 40;
  for (let i = 0; i < 60; i++) engine.step(0.05); // 3 seconds coasting
  assert.ok(engine.state.fuel > 50, 'Solar Fuel Scoop must passively recharge fuel while coasting');

  // 3. Subspace Warp Drive jumps between discovered stations & Lv 4 warps to charted asteroids
  engine.state.upgrades.warp = 2;
  engine.state.upgrades.fuel = 5;
  engine.state.fuel = fuelCapacity(5);
  assert.equal(engine.canWarpTo('station', 'vesta').ok, false, 'Cannot warp to undiscovered station');
  engine.state.discoveredStations.push('vesta');
  assert.equal(engine.canWarpTo('station', 'vesta').ok, true);
  assert.equal(engine.warpTo('station', 'vesta'), true);
  assert.equal(engine.state.docked, true);
  assert.equal(engine.state.station, 'vesta');

  // Warp Lv 4 jumps straight to a charted Ring 6 meteorite!
  assert.equal(engine.canWarpTo('body', 'singularity-core').ok, false);
  engine.state.upgrades.warp = 4;
  engine.state.discovered.push('singularity-core');
  assert.equal(engine.canWarpTo('body', 'singularity-core').ok, true);
  assert.equal(engine.warpTo('body', 'singularity-core'), true);
  assert.equal(engine.state.docked, false);
  assert.equal(engine.space.nearbyBody.id, 'singularity-core');

  // 4. Bore-Beam Extender Lv 3+ cleaves adjacent ore veins & Drill Lv 8 breaks Ring 6 Diamondite!
  engine.state.upgrades.drill = 8;
  engine.state.upgrades.reach = 3;
  engine.state.upgrades.shield = 6;
  assert.equal(engine.landOnBody('singularity-core'), true);
  const map = engine.dig.map;
  const col = Math.floor(engine.state.landed.px);
  const mainIdx = tileIndex(col, SURFACE_ROW);
  const adjIdx = tileIndex(col + 1, SURFACE_ROW);
  map.rock[mainIdx] = ROCK.DIAMONDITE;
  map.mineral[mainIdx] = 'diamond';
  map.rock[adjIdx] = ROCK.QUANTUM;
  map.mineral[adjIdx] = 'voidium';

  engine.input.down = true;
  for (let i = 0; i < 200 && map.rock[mainIdx] !== ROCK.EMPTY; i++) engine.step(0.04);
  engine.input.down = false;
  assert.equal(map.rock[mainIdx], ROCK.EMPTY, 'Drill Lv 8 must break Abyssal Diamondite');
  assert.equal(map.rock[adjIdx], ROCK.EMPTY, 'Bore-Beam Extender Lv 3+ must chain-cleave adjacent ore vein');

  // 5. Frontier Quest Chain & Prospector Rank progression
  assert.ok(engine.state.questIndex >= 2, 'Meeting Quest 1 & 2 conditions must auto-complete chapters and award credits');
  assert.ok(engine.rankInfo().current.level >= 2, 'Earning credits & quest rewards must promote Prospector Rank');
  assert.ok(validState(engine.exportState()));
});

test('Running out of fuel offers non-softlocking Emergency Tow and affordable refuel', () => {
  const engine = new StarboreEngine();
  engine.undock();
  engine.state.ship.x = 1200;
  engine.state.ship.y = -600;
  engine.state.fuel = 0;
  engine.state.credits = 0;

  assert.equal(engine.emergencyTow(), true);
  assert.equal(engine.state.docked, true);
  assert.equal(engine.state.station, 'vesta');
  assert.ok(engine.state.discoveredStations.includes('vesta'));
  assert.ok(engine.state.fuel >= 40, 'Emergency tow must provide reserve fuel');
  assert.ok(validState(engine.exportState()));
});

test('Secret discoveries & unexpected cosmic events: Comets, Salvage Pods, Wormholes, Plasma Cores, Geodes, Shrines, Black-Boxes & Vein Fever', () => {
  const tracked = [];
  const engine = new StarboreEngine({ onTrack: (a, t) => tracked.push([a, t]) });
  engine.skipTutorial();
  engine.undock();

  // 1. Blazing Golden Comet spawn & mid-flight intercept
  engine.state.fuel = 40;
  assert.equal(engine.spawnGoldenComet(), true);
  assert.ok(engine.space.comet);
  engine.state.ship.x = engine.space.comet.x;
  engine.state.ship.y = engine.space.comet.y;
  engine.step(0.02);
  assert.equal(engine.space.comet, null, 'Intercepting Golden Comet claims it');
  assert.equal(engine.state.cometsCaught, 1);
  assert.ok(engine.state.secrets.includes('golden-comet'));
  assert.ok(engine.state.fuel > 60, 'Golden Comet grants instant fuel surge');

  // 2. Drifting Salvage Pod scoop
  const pod = engine.space.pods[0];
  engine.state.ship.x = pod.x;
  engine.state.ship.y = pod.y;
  engine.step(0.02);
  assert.equal(engine.state.podsOpened, 1);
  assert.ok(engine.state.secrets.includes('solis-hidden-cache'));
  assert.ok(pod.respawn > 0, 'Claimed pod starts respawn timer');

  // 3. Ancient Slipstream Wormhole Gates: awaken all 3 -> unmasks Phantom Geode & Chrono Sanctuary + 0-fuel Jump!
  for (const [id, x, y] of [
    ['wormhole-alpha', -1760, 1080],
    ['wormhole-beta', 3780, -2520],
    ['wormhole-omega', -5120, -5780],
  ]) {
    engine.state.ship.x = x;
    engine.state.ship.y = y + 30;
    engine.step(0.02);
    const res = engine.interactWormhole(id);
    assert.equal(res.ok, true);
    assert.equal(res.action, 'awaken');
  }
  assert.equal(engine.state.wormholes.length, 3);
  assert.ok(engine.state.discovered.includes('phantom-geode'), '3+ Secrets must unmask The Phantom Geode');
  assert.ok(engine.state.discovered.includes('chrono-vault'), 'All 3 Wormhole Gates must unmask The Chrono Sanctuary');
  assert.equal(engine.mastery().resonanceMagnet, true, '3+ Secrets activates Resonance Magnet perk');

  const fuelBeforeJump = engine.state.fuel;
  const jump = engine.interactWormhole('wormhole-omega');
  assert.equal(jump.ok, true);
  assert.equal(jump.action, 'jump');
  assert.equal(engine.state.fuel, fuelBeforeJump, 'Slipstream Wormhole Jump must consume ZERO fuel');
  assert.ok(Math.hypot(engine.state.ship.x - -1760, engine.state.ship.y - 1080) < 160, 'Omega links cyclically back to Alpha');

  // 4. Solar Market Surge (+80% prices across all markets!)
  const normalUnit = stationPrices('solis', 1, 0, 0, null).prices.quartz.unit;
  engine.triggerMarketSurge('quartz');
  const surgeUnit = stationPrices('solis', 1, 0, 0, engine.space.marketSurge.mineral).prices.quartz.unit;
  assert.ok(surgeUnit > normalUnit * 1.6, 'Solar Market Surge must boost price by +80%');

  // 5. Subterranean Surprises on Dusty Hollow: Geode, Black-Box, Overdrive Shrine, Volatile Plasma Core & x5 Vein Fever!
  const body = BODY_DATA['dusty-hollow'];
  engine.state.ship.x = body.x;
  engine.state.ship.y = body.y - body.radius - 30;
  engine.step(0.02);
  assert.equal(engine.landOnBody('dusty-hollow'), true);
  const map = engine.dig.map;

  // Trigger Living Crystal Geode
  assert.ok(map.geodes.length >= 1, 'Asteroid must contain a Living Crystal Geode');
  const g0 = map.geodes[0];
  engine.state.landed.px = g0.c + 0.5;
  engine.state.landed.py = g0.r + 0.5;
  engine.step(0.02);
  assert.equal(g0.triggered, true);
  assert.ok(engine.state.secrets.includes('first-geode'));
  assert.ok(engine.dig.drops.length >= 5, 'Living Geode must burst out 5+ bonus crystals');

  // Trigger Lost Prospector Black-Box
  assert.ok(map.cachePos, 'Asteroid must contain a buried Prospector Black-Box');
  const cacheIdx = tileIndex(map.cachePos.c, map.cachePos.r);
  engine.state.landed.px = map.cachePos.c + 0.5;
  engine.state.landed.py = map.cachePos.r + 0.5;
  engine.step(0.02);
  assert.equal(map.cachePos, null);
  assert.ok(engine.state.secrets.includes('black-box'));

  // Trigger Ancient Overdrive Shrine (2x drill speed for 35s!)
  assert.ok(map.shrinePos, 'Dusty Hollow must contain a deep Ancient Overdrive Shrine');
  engine.state.landed.px = map.shrinePos.c + 0.5;
  engine.state.landed.py = map.shrinePos.r + 0.5;
  engine.step(0.02);
  assert.equal(map.shrinePos, null);
  assert.ok(engine.dig.overdriveTimer > 30);
  assert.ok(engine.state.secrets.includes('ancient-shrine'));

  // Drill Volatile Plasma Core -> shatters adjacent Dense Basalt (tier 2) even with Drill Lv 1!
  const pc = 10;
  const pr = 8;
  map.rock[tileIndex(pc, pr - 1)] = ROCK.EMPTY;
  map.rock[tileIndex(pc, pr)] = ROCK.PLASMA_CORE;
  map.rock[tileIndex(pc + 1, pr)] = ROCK.BASALT;
  engine.state.landed.px = pc + 0.5;
  engine.state.landed.py = pr - 0.5;
  engine.input.down = true;
  for (let i = 0; i < 60 && map.rock[tileIndex(pc, pr)] !== ROCK.EMPTY; i++) engine.step(0.04);
  engine.input.down = false;
  // Step fuse until Volatile Plasma Core detonates
  for (let i = 0; i < 40; i++) engine.step(0.04);
  assert.equal(map.rock[tileIndex(pc + 1, pr)], ROCK.EMPTY, 'Plasma Core blast must shatter +1 hardness Basalt!');
  assert.ok(engine.state.secrets.includes('plasma-chain'));

  // Hit x5 VEIN FEVER streak by breaking 5 ore tiles rapidly!
  for (let i = 0; i < 5; i++) {
    const idx = tileIndex(4 + i, 5);
    map.rock[idx] = ROCK.REGOLITH;
    map.mineral[idx] = 'quartz';
    engine._breakTile(4 + i, 5, { bonusChance: 0, maxHardness: 1 });
  }
  assert.equal(engine.dig.fever, 5);
  assert.equal(engine.state.bestFever, 5);
  assert.ok(engine.state.secrets.includes('fever-master'));

  // Verify reload persistence: claimed Black-Box & Overdrive Shrine must NOT respawn!
  const saved = engine.exportState();
  assert.ok(validState(saved));
  const reloaded = new StarboreEngine();
  reloaded.loadState(saved);
  assert.equal(reloaded.dig.map.cachePos, null, 'Claimed Black-Box must persist across reload');
  assert.equal(reloaded.dig.map.shrinePos, null, 'Activated Overdrive Shrine must persist across reload');
  assert.equal(reloaded.dig.map.dug[cacheIdx], 1);
  assert.ok(tracked.some(([a]) => a === 'wormhole'));
  assert.ok(tracked.some(([a]) => a === 'comet'));
  assert.ok(tracked.some(([a]) => a === 'pod'));
  assert.ok(tracked.some(([a]) => a === 'secret'));
  assert.ok(tracked.some(([a]) => a === 'overdrive'));
});

test('Tutorial Introduction Mode provides 3-slide briefing metadata, loaned Training Sonar [Q], guaranteed training vein & graduation event', () => {
  const events = [];
  const engine = new StarboreEngine({ onEvent: (ev) => events.push(ev) });

  assert.equal(engine.startTutorialIntro({ resetState: true }), true);
  assert.equal(engine.tutorialIntro, true);
  assert.equal(engine.state.docked, false, 'Tutorial Intro begins undocked facing Pebble Reach');
  assert.equal(engine.hasTrainingSonar(), true, 'Tutorial Intro loans Training Sonar even at Scanner Lv 0');
  assert.equal(engine.activeGuide().tutorialIntro, true);
  assert.ok(engine.activeGuide().mechanicTag && engine.activeGuide().goalNote);

  // Land on Pebble Reach -> guaranteed shallow 4-crystal training vein & buried scannable motherlode!
  const pr = BODY_DATA['pebble-reach'];
  engine.state.ship.x = pr.x;
  engine.state.ship.y = pr.y - pr.radius - 30;
  engine.step(0.02);
  assert.equal(engine.landOnBody('pebble-reach'), true);

  const col = Math.floor(engine.state.landed.px);
  for (let r = SURFACE_ROW; r <= SURFACE_ROW + 3; r++) {
    const idx = tileIndex(col, r);
    assert.equal(engine.dig.map.rock[idx], ROCK.REGOLITH);
    assert.ok(engine.dig.map.mineral[idx], `Expected guaranteed training mineral at row ${r}`);
  }

  // Fire loaned Training Sonar [Q] underground -> illuminates buried motherlode & marks tutorialSonarUsed!
  assert.equal(engine.triggerScan(), true);
  assert.equal(engine.tutorialSonarUsed, true);
  assert.equal(engine.dig.map.scanned[tileIndex(col, SURFACE_ROW + 6)], 1);

  // Complete remaining tutorial steps -> emits tutorialGraduated & transitions cleanly into Quest 1/14!
  assert.equal(engine.launchFromAsteroid(), true);
  engine.state.ship.x = 0;
  engine.state.ship.y = 60;
  engine._advanceTutorialTo(5);
  assert.equal(engine.dockAt('solis'), true);
  engine.state.credits = 500;
  assert.equal(engine.buyUpgrade('fuel').ok, true);
  assert.equal(engine.state.tutorialDone, true);
  assert.equal(engine.tutorialIntro, false);
  assert.ok(events.includes('tutorialGraduated'), 'Completing Step 7/7 in Tutorial Intro must emit tutorialGraduated');
  assert.equal(engine.activeGuide().kind, 'quest');
  assert.ok(validState(engine.exportState()));
});
