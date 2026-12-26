import { readPlayPrefs, writePlayPrefs, medalProgress, missionTargets, fieldStatus, savedBattleLabel, abilityForecast } from "./briefing.js";
import { createOperationsUI } from "./operations-ui.js";
import { ensureExpansion, newOperation, abandonOperation, settleOperation, medalLabels, MISSIONS, SPECIALTIES } from "./operations.js";
import { FACTIONS, UNITS, mapFor, headquarters, TERRAIN, inside, key, distance, nameOf, production, callsign, fixedPropertyCount } from "./data.js";
import * as E from "./engine.js";
import { Renderer, drawUnit, drawTitleMotes, drawCrystals, drawStructure, artReady } from "./art.js";
import { drawCombat } from "./combat-art.js";
import { createCombat, combatFrame, combatCues } from "./combat.js";
import { movementFrame } from "./motion.js";
import { Audio } from "./audio.js";
import { emptyState, validState, mergeRecords, recordsFromState } from "./progress.js";
import { createGameAnalytics } from "./analytics.js";
const $ = (id) => document.getElementById(id), guestKey = "hexsteel:guest:v1", sound = new Audio(), renderer = new Renderer($("field"));
let playPrefs = { pace: "standard" };
try {
  playPrefs = readPlayPrefs(localStorage);
} catch {
}
const pace = () => playPrefs.pace === "swift" ? 2 : 1;
let progress = emptyState(), invalidGuest = false;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const parsed = JSON.parse(raw);
    if (validState(parsed)) progress = parsed;
    else invalidGuest = true;
  }
} catch {
  invalidGuest = true;
}
const guestSeed = E.copy(progress);
let battle = null, preview = E.newBattle(), playing = false, selectedId = null, hover = { x: 4, y: 4 }, targetId = null, pending = null, unloadId = null,
 faction = 0, identityLoading = true, resetting = false, platformPaused = false, saves = null, scores = null, rankings = null, savePending = Promise.resolve(),
 lastModalFocus = null, modalKind = "", guideTab = "orders", rosterTeam = 0, settled = false;
const unit = () => battle?.units.find((u) => u.id === selectedId) || null;
const sessionActive = () => playing && battle && battle.winner === null && !$("modal").open && !clash && !platformPaused && !identityLoading && !resetting && !document.hidden && true;
const clashActive = () => !!clash && playing && !$("modal").open && !platformPaused && !identityLoading && !resetting && !document.hidden && true;
const isPlayable = () => sessionActive() && !travel;
const playerTurn = () => isPlayable() && battle.turn === battle.player;
const analytics = createGameAnalytics({ gameId: "hexsteel", isPlaying: () => !!isPlayable() && battle.turn === battle.player, mode: () => battle?.fog ? "fog" : "standard" });
let audioTimer, toastTimer, messageTimer, bannerTimer, clash = null, route = null, travel = null, buildPlan = null, buildTiles = [], abilityPlan = null,
 abilityTiles = [], moveTiles = /* @__PURE__ */ new Map(), attackTargets = [];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("visible"), 3e3);
}
function announce(message) {
  $("map-message").textContent = message;
  $("map-message").classList.add("visible");
  clearTimeout(messageTimer);
  messageTimer = setTimeout(() => $("map-message").classList.remove("visible"), 1500);
}
function captureProgress() {
  if (battle) {
    progress.battle = E.copy(battle);
    progress.records.merit = Math.max(progress.records.merit, battle.merit[battle.player]);
  }
  return E.copy(progress);
}
function persist() {
  if (identityLoading || resetting || pending || travel || !battle && !progress.battle && !Object.values(progress.records).some(Boolean) && !progress.campaign && !progress.warfront?.history.length) return Promise.resolve();
  const snapshot = captureProgress();
  if (!validState(snapshot)) {
    toast("Could not save this battle. Your previous checkpoint is safe.");
    return Promise.resolve();
  }
  if (saves) {
    const epoch = saves.epoch, uid = saves.uid;
    savePending = savePending.catch(() => {
    }).then(() => uid === saves.uid && epoch === saves.epoch && !identityLoading && !resetting ? saves.stage(snapshot) : false).catch(() => {

      $("save-status").textContent = "Save unavailable · keep this tab open";
    });
    return savePending;
  }
  if (!invalidGuest) {
    try {
      localStorage.setItem(guestKey, JSON.stringify(snapshot));
      $("save-status").textContent = "Battle saved on this device";
    } catch {
      $("save-status").textContent = "Storage unavailable · session only";
    }
  }
  return Promise.resolve();
}
function clearSelection() {
  renderer.clearEffects();
  abilityPlan = null;
  abilityTiles = [];
  buildPlan = null;
  buildTiles = [];
  route = null;
  travel = null;
  moveTiles = /* @__PURE__ */ new Map();
  attackTargets = [];
  if (clash) sound.stopEffects();
  clash = null;
  $("clash").hidden = true;
  selectedId = null;
  targetId = null;
  pending = null;
  unloadId = null;
}
function cancelMove() {
  abilityPlan = null;
  buildPlan = null;
  route = null;
  if (pending) {
    battle = pending;
    pending = null;
  }
  targetId = null;
  unloadId = null;
  sync();
}
function finish(result) {
  if (!result?.ok) {
    toast("That order is unavailable.");
    return;
  }
  abilityPlan = null;
  abilityTiles = [];
  buildPlan = null;
  route = null;
  pending = null;
  unloadId = null;
  targetId = null;
  if (!["attack", "ability"].includes(result.type)) sound.play(["harvest", "deliver", "construct"].includes(result.type) ? result.type : result.type === "capture" ? "capture" : result.type === "recruit" ? "recruit" : result.type === "power" ? "power" : result.type === "turn" ? "turn" : result.type === "move" ? "move" : "select");
  if (result.type === "attack") {
    clash = createCombat(result, reducedMotion.matches);
    $("clash").hidden = false;
    $("clash").setAttribute("aria-label", `${nameOf(result.a)} attacks ${nameOf(result.b)} for ${result.dealt} damage${result.counter ? `, taking ${result.counter} counter damage` : ""}. Select to skip animation.`);
    drawClash();
    $("clash").focus({ preventScroll: true });
  }
  if (result.type === "ability") {
    sound.ability(result.ability);
    renderer.skill(result);
    renderer.effect(result.x, result.y, E.ABILITIES[result.ability].name.toUpperCase(), "#a9f5ef");
    for (const hit of result.impacts || []) renderer.effect(hit.x, hit.y, `−${hit.damage} HP`, "#ead3ff");
    toast(result.description);
  }
  if (["harvest", "deliver", "construct"].includes(result.type) && battle.turn === battle.player) {
    const message = result.type === "harvest" ? `${result.amount.toLocaleString()} crystals collected · deliver to an HQ or refinery.` : result.type === "deliver" ? `+${result.amount.toLocaleString()} aether · cargo delivered.` : `${E.BUILDINGS[result.building].name} foundation laid · ready in ${result.turns} of your turns.`;
    toast(message);
    renderer.effect(result.x, result.y, result.type === "construct" ? "FOUNDATION" : `+${result.amount.toLocaleString()} ${result.type === "harvest" ? "CRYSTALS" : "AETHER"}`,
 "#a9f5ef");
  }
  if (result.type === "capture") toast(result.complete ? "Property secured. Its services are now yours." : `Capture underway · ${result.remaining} points remaining. Keep this unit here.`);
  if (result.type === "ambush") toast(result.message);
  if (result.type === "load") toast("Passenger aboard. Move the transport, then choose Unload.");
  if (result.type === "join") toast("Units combined. The reinforced unit has finished its turn.");
  if (result.type === "supply") toast(`Resupplied ${result.count} adjacent unit${result.count === 1 ? "" : "s"}.`);
  if (result.type === "turn") {
    clearSelection();
    announce(battle.turn === battle.player ? `DAY ${battle.day} · YOUR ORDERS` : `${FACTIONS[battle.turn].short.toUpperCase()} TURN`);
    if (battle.turn === battle.player) {
      void scores?.checkpoint({ immediate: true });
      if (result.completed?.length) toast(`${result.completed.map((p) => E.BUILDINGS[p.type].name).join(", ")} ready. Select the facility to inspect its services.`);
    }
  }
  if (battle.winner !== null && !settled) {
    settled = true;
    settleOperation(progress, battle);
    if (battle.winner === battle.player) progress.records.victories = Math.min(99999, progress.records.victories + 1);
    captureProgress();
    void scores?.checkpoint({ immediate: true });
    analytics.end(battle.winner === battle.player ? "won" : "lost", battle.merit[battle.player]);
    void persist();
    if (!clash) showResults();
  } else void persist();
  sync();
}
function fresh() {
  if (identityLoading || resetting) return;
  void scores?.checkpoint({ immediate: true });
  if (battle?.winner === null) analytics.end("quit", battle.merit[battle.player]);
  ensureExpansion(progress);
  abandonOperation(progress, battle || progress.battle);
  battle = E.enableOperations(E.newBattle({ player: faction, fog: $("fog").checked, difficulty: $("difficulty").value }));
  playing = true;
  settled = false;
  clearSelection();
  const first = battle.units.find((u) => u.team === faction);
  hover = { x: first.x, y: first.y };
  resetCamera();
  $("welcome").hidden = true;
  closeModal();
  analytics.start(battle.fog ? "fog" : "standard");
  finish({ ok: true, type: "turn" });
  $("field").focus();
}
function start() {
  if (progress.battle?.winner === null) {
    openModal("Replace this battle?", '<div class="guide-copy"><p>Your current battlefield will be replaced. Your best merit and victories stay with you.</p></div><div class="menu-buttons"><button id="confirm-new" class="primary">Begin new battle →</button><button id="keep-current">Keep current battle</button></div>',
 "confirm");
    $("confirm-new").onclick = fresh;
    $("keep-current").onclick = closeModal;
  } else fresh();
}
function resume() {
  if (identityLoading || !progress.battle) return;
  battle = E.copy(progress.battle);
  playing = true;
  settled = battle.winner !== null;
  clearSelection();
  const first = battle.units.find((u) => u.team === battle.player);
  hover = { x: first?.x || 0, y: first?.y || 0 };
  resetCamera();
  $("welcome").hidden = true;
  closeModal();
  sync();
  $("field").focus();
  if (settled) {
    settleOperation(progress, battle);
    void persist();
    showResults();
  } else announce(battle.turn === battle.player ? "BATTLE RESUMED" : "ENEMY TURN RESUMED");
}
function select(u) {
  abilityPlan = null;
  buildPlan = null;
  route = null;
  if (pending) {
    E.wait(battle, selectedId);
    pending = null;
    void persist();
  }
  selectedId = u?.id ?? null;
  targetId = null;
  unloadId = null;
  if (u) {
    hover = { x: u.x, y: u.y };
    sound.play("select");
  }
  sync();
}
function pick(x, y) {
  if (!playerTurn() || !inside(x, y, battle)) return;
  hover = { x, y };
  let u = unit(), other = E.at(battle, x, y);
  if (other && !E.visible(battle, other, battle.player)) other = null;
  if (abilityPlan && u) {
    const tile = abilityTiles.find((p2) => p2.x === x && p2.y === y);
    if (!tile) {
      toast("Choose a highlighted target.");
      return;
    }
    if (abilityPlan.type === "rift" && abilityPlan.allyId === null) {
      abilityPlan.allyId = tile.unit;
      abilityPlan.x = null;
      abilityPlan.y = null;
      sync();
      return;
    }
    if (abilityPlan.x === x && abilityPlan.y === y) {
      confirmAbility();
      return;
    }
    abilityPlan.x = x;
    abilityPlan.y = y;
    sound.play("select");
    sync();
    return;
  }
  if (buildPlan && u) {
    if (!buildTiles.some((p2) => p2.x === x && p2.y === y)) {
      toast("Choose a blue tile beside your builder.");
      sync();
      return;
    }
    if (buildPlan.x === x && buildPlan.y === y) {
      confirmBuild();
      return;
    }
    Object.assign(buildPlan, { x, y });
    sound.play("select");
    sync();
    return;
  }
  if (unloadId && u) {
    const r = E.unload(battle, u.id, unloadId, x, y);
    if (r.ok) {
      finish(r);
      return;
    }
    unloadId = null;
    toast("Choose a highlighted, empty landing tile.");
    sync();
    return;
  }
  if (u && u.team === battle.player && !u.acted) {
    if (other && other.team !== u.team && E.canAttack(battle, u, other)) {
      route = null;
      targetId = other.id;
      sync();
      return;
    }
    if (!u.moved && !(x === u.x && y === u.y) && moveTiles.has(key(x, y))) {
      if (route?.x === x && route?.y === y) {
        confirmRoute();
        return;
      }
      const destination = moveTiles.get(key(x, y));
      route = { ...E.copy(destination), unitId: u.id };
      targetId = null;
      unloadId = null;
      sound.play("select");
      sync();
      return;
    }
  }
  if (pending) {
    if (other?.team === battle.player && other.id !== selectedId) {
      select(other);
      return;
    }
    toast("Choose an action, select another friendly unit, or Undo move.");
    sync();
    return;
  }
  if (other) {
    select(other);
    return;
  }
  select(null);
  const p = E.propertyAt(battle, x, y);
  if (p?.owner === battle.player && production(p.type).length) showProduction(p);
  else sync();
}
function confirmRoute() {
  if (!playerTurn() || !route || route.unitId !== selectedId) return;
  const before = E.copy(battle), next = E.copy(battle), result = E.move(next, selectedId, route.x, route.y);
  route = null;
  if (!result.ok) {
    toast("That route is no longer available.");
    sync();
    return;
  }
  beginMovement(next, result, before);
}
function beginMovement(next, result, undo = null) {
  const stepMs = reducedMotion.matches ? 35 : UNITS[result.actor.type].mobility === "air" ? 125 : 170;
  travel = { next, result, undo, elapsed: 0, stepMs, frame: movementFrame(result.actor, result.path, 0, stepMs) };
  targetId = null;
  unloadId = null;
  route = null;
  sound.play("move");
  sync();
  if (!result.path.length) arrive();
}
function arrive() {
  if (!travel) return;
  const completed = travel;
  travel = null;
  battle = completed.next;
  if (battle.winner === null && completed.undo && completed.result.type === "move") {
    pending = completed.undo;
    hover = { x: unit().x, y: unit().y };
    sync();
  } else finish(completed.result);
}
function displayBattle() {
  if (!travel) return battle || preview;
  const f = travel.frame;
  return { ...battle, units: battle.units.map((u) => u.id === travel.result.unit ? { ...u, x: Math.round(f.x), y: Math.round(f.y) } : u) };
}
function focusObjective(team) {
  const s = battle || preview, hq = headquarters(s, team);
  renderer.focus(hq[0], hq[1]);
  hover = { x: hq[0], y: hq[1] };
  sync();
}
function actions(buttons) {
  const box = $("unit-actions"), active = box.contains(document.activeElement) ? document.activeElement.textContent : null;
  box.replaceChildren();
  for (const [label, fn, style = "", disabled = false] of buttons) {
    const b = document.createElement("button");
    b.textContent = label;
    b.className = style;
    b.disabled = disabled;
    b.onclick = fn;
    box.append(b);
  }
  if (active) {
    const next = [...box.children].find((b) => b.textContent === active && !b.disabled);
    (next || $("field")).focus({ preventScroll: true });
  }
}
function sync() {
  const s = battle || preview, field = mapFor(s), f = FACTIONS[s.player], u = unit(), sight = E.visibleTiles(s, s.player), scouted = !s.fog || sight.has(key(hover.x,
 hover.y)), rawProperty = E.propertyAt(s, hover.x, hover.y), p = scouted || s.properties.indexOf(rawProperty) < fixedPropertyCount(s) ? rawProperty : null,
 node = E.depositAt(s, hover.x, hover.y), site = scouted ? E.siteAt(s, hover.x, hover.y) : null, t = scouted || p ? E.terrainAt(s, hover.x, hover.y) : field.tiles[hover.y]?.[hover.x],
 busy = !playerTurn();
  abilityTiles = abilityPlan && u ? E.abilityTargets(s, u, abilityPlan.type, abilityPlan.allyId) : [];
  buildTiles = buildPlan && u ? E.buildTargets(s, u, buildPlan.type) : [];
  moveTiles = u && u.team === s.player && !u.acted && !u.moved && !travel && !buildPlan && !abilityPlan && playerTurn() ? E.reachable(s, u) : /* @__PURE__ */ new Map();
  attackTargets = u && u.team === s.player && !u.acted && !route && !travel && !buildPlan && !abilityPlan ? s.units.filter((b) => E.canAttack(s,
 u, b)) : [];
  $("game").dataset.order = travel ? "moving" : abilityPlan ? "ability" : buildPlan ? "building" : route ? "route" : u ? "selected" : "idle";
  $("operation-label").textContent = s.ops?.mode === "campaign" ? `OPERATION ${String(Object.keys(MISSIONS).indexOf(s.ops.mission) + 1).padStart(2,
 "0")}` : s.ops?.mode === "daily" ? `DAILY · ${s.ops.seed}` : s.ops?.mode === "warfront" ? `SEED ${s.ops.seed}` : "SKIRMISH";
  $("mission-name").textContent = MISSIONS[s.ops?.mission]?.name || field.name;
  $("map-caption-name").textContent = field.name.toUpperCase();
  $("map-size").textContent = `${field.width} × ${field.height}`;
  const enemyHQ = headquarters(s, 1 - s.player), enemyBase = E.propertyAt(s, enemyHQ[0], enemyHQ[1]);
  $("objective-title").textContent = "Capture the enemy HQ";
  $("objective-detail").textContent = `Capture their base at (${enemyHQ[0] + 1}, ${enemyHQ[1] + 1}) with infantry, or destroy their entire army.`;
  $("objective-progress").textContent = `${enemyBase.capture < 20 && sight.has(key(enemyBase.x, enemyBase.y)) ? `HQ capture: ${20 - enemyBase.capture}/20 · ` : ""}${s.units.filter((a) => a.team !== s.player && a.embarked === null && E.visible(s,
 a, s.player, sight)).length} enemies spotted · ${s.fog ? "Fog of war active" : "Full visibility"}`;
  if (s.ops) {
    const goal = E.objective(s);
    $("objective-title").textContent = goal.title;
    $("objective-detail").textContent = goal.detail;
    $("objective-progress").textContent = goal.progress;
  }
  $("objective-toggle").textContent = "◎ Mission objective";
  const status = fieldStatus(s);
  $("field-status").hidden = !playing || !status;
  $("field-status").classList.toggle("urgent", !!status?.urgent);
  $("field-status").textContent = status ? `${status.label} · ${status.value}` : "";
  $("resume-details").textContent = savedBattleLabel(progress.battle);
  $("resume-details").hidden = !progress.battle;
  $("continue-button").classList.toggle("has-save", !!progress.battle);
  $("start-button").disabled = identityLoading || resetting;
  $("continue-button").hidden = !progress.battle;
  $("continue-button").disabled = identityLoading || resetting;
  $("campaign-button").disabled = identityLoading || resetting;
  $("warfront-button").disabled = identityLoading || resetting;
  $("faction-label").textContent = f.name.toUpperCase();
  $("commander-name").textContent = f.commander;
  $("faction-mark").textContent = s.player ? "⬡" : "✧";
  $("faction-mark").style.color = f.color;
  $("day").textContent = String(s.day).padStart(2, "0");
  $("credits").textContent = s.credits[s.player].toLocaleString();
  $("income").textContent = "+" + E.income(s, s.player).toLocaleString();
  $("forces").textContent = s.units.filter((u2) => u2.team === s.player).length;
  $("power-label").textContent = f.power;
  $("power-percent").textContent = s.power[s.player] ? "ACTIVE" : s.charge[s.player] + "%";
  $("power-fill").style.width = s.charge[s.player] + "%";
  $("power-button").disabled = busy || s.charge[s.player] < 100 || s.power[s.player];
  $("power-button").title = f.description;
  $("phase-label").textContent = playing ? s.winner !== null ? "OPERATION CONCLUDED" : s.turn === s.player ? travel ? "UNIT IN MOTION" : buildPlan ? "PLACE FOUNDATION" : route ? "ROUTE PREVIEW" : "YOUR TURN · ISSUE ORDERS" : `${FACTIONS[s.turn].short.toUpperCase()} · THINKING` : field.name.toUpperCase();
  $("end-turn").disabled = busy;
  $("next-unit").disabled = busy;
  $("tile-coords").textContent = String(hover.x + 1).padStart(2, "0") + " : " + String(hover.y + 1).padStart(2, "0");
  $("battle-summary").textContent = `${s.captures[s.player]} properties captured · ${s.kills[s.player]} enemies defeated`;
  const portrait = $("portrait").getContext("2d");
  portrait.clearRect(0, 0, 220, 200);
  if (u) drawUnit(portrait, u.type, u.team, 110, 94, 166, performance.now() / 1e3, { kind: u.kind });
  else if (node && scouted) drawCrystals(portrait, 110, 100, 150, 0, node.remaining);
  else if (site) drawStructure(portrait, site.type, site.owner, 110, 105, 150);
  else if (p) drawStructure(portrait, p.type, scouted ? p.owner : -1, 110, 105, 150);
  else {
    portrait.fillStyle = "#bad6a2";
    portrait.font = "100px Georgia";
    portrait.textAlign = "center";
    portrait.fillText(p ? "⌂" : "✧", 110, 134);
  }
  $("unit-name").textContent = u ? nameOf(u) : node ? "Crystal seam" : site ? E.BUILDINGS[site.type].name + " foundation" : p ? TERRAIN[p.type].name : "Your command awaits";
  $("unit-role").textContent = u ? `${FACTIONS[u.team].short} · ${UNITS[u.type].role}${u.kind === "regular" ? ` · ${callsign(u)} · ${u.xp} XP` : ""}` : node ? scouted ? node.remaining.toLocaleString() + " crystals remaining" : "Unscouted crystal seam" : site ? `${FACTIONS[site.owner].short} · ${site.remaining} turn${site.remaining > 1 ? "s" : ""} to completion` : p ? !scouted ? "Unscouted property" : p.owner < 0 ? "Neutral property" : FACTIONS[p.owner].name : "Select a unit or production facility";
  const stats = u ? [[u.hp, "HP"], [["turret", "shield", "prisoner"].includes(u.kind) ? 0 : u.kind?.startsWith("boss-") ? 1 : UNITS[u.type].move + (u.specialty === "pathfinder" ? 1 : 0),
 "MOVE"], [u.type === "supply" && s.industry ? u.team === s.player ? (E.cargoAmount(s, u) / 1e3).toFixed(1) + "k" : "?" : u.ammo === 99 ? "∞" : u.ammo,
 u.type === "supply" && s.industry ? "CARGO" : "AMMO"], [u.fuel, "FUEL"]] : node ? [[scouted ? (node.remaining / 1e3).toFixed(1) + "k" : "?",
 "DEPOSIT"], ["3k", "HARVEST"], ["6k", "CARGO"], ["1:1", "AETHER"]] : site ? [[site.remaining, "TURNS"], [E.BUILDINGS[site.type].price / 1e3 + "k",
 "COST"], ["—", "INCOME"], ["—", "REPAIR"]] : p ? [[p.type === "refinery" ? "—" : "1k", "INCOME"], ["20", "CAPTURE"], ["+20", "REPAIR"], [p.type === "refinery" ? "1:1" : "50",
 p.type === "refinery" ? "REFINE" : "UNIT CAP"]] : [];
  $("unit-stats").innerHTML = stats.map(([v, k]) => `<span><b>${v}</b>${k}</span>`).join("");
  $("terrain-info").innerHTML = t ? `<span>${TERRAIN[t].name}${p?.capturer && scouted ? ` · Capture ${p.capture}/20` : ""}</span><b>${"◆".repeat(TERRAIN[t].defense)}${"◇".repeat(4 - TERRAIN[t].defense)} COVER</b>` : "";
  let hint = u ? u.team !== s.player ? "Enemy unit. Inspect its role, health and range before committing." : u.acted ? "Orders complete. This unit refreshes next turn." : UNITS[u.type].indirect ? u.moved ? "Artillery cannot fire after moving. Wait, or undo the move." : `Indirect fire: range ${UNITS[u.type].range.join("–")}. Cannot fire after moving; no counterattacks.` : UNITS[u.type].capture ? "Move onto a property to capture it. Full-health infantry capture in two turns." : UNITS[u.type].capacity ? `Transport: ${s.units.filter((a) => a.embarked === u.id).length}/${UNITS[u.type].capacity} aboard. Move a compatible ally onto this tile to load.` : `Range ${UNITS[u.type].range.join("–")}. Select a highlighted enemy to preview an attack.` : p ? `${p.owner === s.player ? "Yours" : "Capture with infantry"} · +1,000 aether each turn. ${production(p.type).length ? "Produces reinforcements." : "Repairs compatible friendly units."}` : "Capture neutral wells and foundries to fund your advance.";
  if (!u && p?.type === "refinery") hint = "Deliver crystals on or beside this refinery. Repairs and resupplies friendly ground units; no passive income.";
  if (!u && node) hint = scouted ? node.remaining ? "Move a collector onto this seam and choose Harvest crystals. Deliver its cargo to an HQ or refinery to gain aether." : "This seam is exhausted. Scout another crystal field." : "Scout this seam to learn how many crystals remain.";
  if (!u && site) hint = `Ready in ${site.remaining} of its owner’s turns. ${site.owner === s.player ? "Protect this foundation; the builder is free to leave." : "Occupy this foundation to overrun it."}`;
  if (!u && p && !scouted) hint = "Scout this property to discover its current owner. Terrain is known; enemy positions are hidden.";
  if (u && moveTiles.size > 1 && !u.moved && !u.acted) hint = `${moveTiles.size - 1} reachable destinations · movement budget ${Math.min(u.fuel,
 UNITS[u.type].move + (u.specialty === "pathfinder" ? 1 : 0) + (s.power[u.team] ? u.team ? 2 : UNITS[u.type].mobility === "air" ? 0 : 1 : 0))}. Select a tile to preview the route.`;
  if (u?.type === "supply" && s.industry && u.team === s.player && !u.acted) hint = `Cargo ${E.cargoAmount(s, u).toLocaleString()} / ${E.CARGO_CAP.toLocaleString()}. Harvest on a crystal seam; deliver beside an HQ or refinery. Move first, then choose one action.`;
  if (u?.kind === "regular" && s.ops) hint += ` ${SPECIALTIES[u.specialty].name}${u.cooldown ? ` · Spells ready in ${u.cooldown} own turn(s)` : ""}${u.heat === 2 ? " · Overclock primed / cooling" : u.heat ? " · Heat dissipating" : ""}.`;
  if (u && ["civilian", "prisoner"].includes(u.kind)) hint = u.kind === "prisoner" ? "Bring a combat unit beside this crew and choose Free crew." : "Protect this crew and move it to the mission destination. It cannot fight or build.";
  if (u?.kind === "shield") hint = "Stationary shield pylon. Friendly units within two squares take 30% less damage. Destroy the pylon to remove the field.";
  if (u?.kind === "turret") hint = "Stationary sentry. Range 1–3. It uses normal ammo, damage and counterattack rules.";
  if (u?.kind?.startsWith("boss-")) hint = u.kind === "boss-core" ? "Titan core. Destroy it to win. An intact ward generator reduces incoming damage by 75%." : "Targetable titan component. Destroy the ward to expose the core; destroy the battery to reduce its firepower.";
  if (!u && scouted && s.ops?.wrecks.some((w) => w.x === hover.x && w.y === hover.y)) hint = "Wreckage can be recovered once by a collector on or beside this square. Choose Recover salvage.";
  if (abilityPlan) hint = abilityPlan.type === "rift" && abilityPlan.allyId === null ? "Choose a highlighted adjacent ally, then its destination." : abilityPlan.x === null ? E.ABILITIES[abilityPlan.type].help : E.previewAbility(s,
 u.id, abilityPlan.type, abilityPlan.x, abilityPlan.y, abilityPlan.allyId)?.description || "Choose a valid target.";
  if (buildPlan) hint = `${E.BUILDINGS[buildPlan.type].name} · ${E.BUILDINGS[buildPlan.type].price.toLocaleString()} aether · ${E.BUILDINGS[buildPlan.type].turns} own turn(s). ${buildPlan.x === null ? "Select a blue tile beside the collector." : "Review the ghost building, then confirm to spend aether."}`;
  if (route) hint = `${route.path.length} squares along this route · ${route.cost} fuel. Confirm to move, or choose another highlighted destination.`;
  if (travel) hint = "Following the route. Orders unlock when the unit arrives.";
  if (unloadId) hint = "Select a violet tile beside the transport to land this passenger.";
  if (s.turn !== s.player && playing) hint = "The enemy is issuing orders. You can pause or inspect the field guide.";
  $("intel-hint").textContent = hint;
  const buttons = [];
  if (abilityPlan) buttons.push([`Confirm ${E.ABILITIES[abilityPlan.type].name} · ${E.ABILITIES[abilityPlan.type].cost}`, confirmAbility, "ability wide",
 busy || abilityPlan.x === null], ["Cancel ability", () => {
    abilityPlan = null;
    sync();
  }, "wide", busy]);
  if (buildPlan) buttons.push([`Build · ${E.BUILDINGS[buildPlan.type].price.toLocaleString()} aether`, confirmBuild, "primary wide confirm-build",
 busy || buildPlan.x === null], ["Cancel placement", () => {
    buildPlan = null;
    sync();
  }, "wide", busy]);
  if (route) {
    const other = E.at(s, route.x, route.y), verb = other?.team === s.player ? E.canLoad(s, u, other) ? "Embark" : "Join unit" : "Confirm move";
    buttons.push([`${verb} · ${route.cost} fuel`, confirmRoute, "primary wide confirm-move", busy], ["Cancel route", () => {
      route = null;
      sync();
    }, "wide", busy]);
  }
  const target = s.units.find((a) => a.id === targetId), forecast = u && target && E.forecast(s, u, target), abilityPreview = abilityPlan && abilityPlan.x !== null ? E.previewAbility(s,
 u.id, abilityPlan.type, abilityPlan.x, abilityPlan.y, abilityPlan.allyId) : null;
  $("forecast").hidden = !forecast && !abilityPreview;
  if (abilityPreview) $("forecast").innerHTML = abilityForecast(abilityPreview, s);
  if (forecast) {
    $("forecast").innerHTML = `<strong>${nameOf(target)}</strong><br>Strike <strong>−${forecast.dealt} HP</strong> · Counter <strong>−${forecast.counter} HP</strong>`;
    buttons.push([`Strike · ${forecast.dealt} damage`, () => finish(E.attack(battle, u.id, target.id)), "attack wide", busy]);
  }
  if (u && u.team === s.player && !u.acted && !route && !travel && !buildPlan && !abilityPlan) {
    const def = UNITS[u.type], prop = E.propertyAt(s, u.x, u.y);
    if (def.capture && prop && prop.owner !== u.team) buttons.push(["Capture", () => finish(E.capture(battle, u.id)), "capture", busy]);
    if (def.supply && s.industry && (!u.kind || u.kind === "regular")) {
      const amount = E.harvestAmount(s, u), cargo = E.cargoAmount(s, u);
      buttons.push([`Harvest crystals${amount ? " · " + amount.toLocaleString() : ""}`, () => finish(E.harvest(battle, u.id)), "crystal", busy || !amount],
 [`Deliver crystals${cargo ? " · " + Math.min(cargo, 999999 - s.credits[u.team]).toLocaleString() : ""}`, () => finish(E.deliver(battle, u.id)),
 "crystal", busy || !E.canDeliver(s, u)], ["Build structures", showConstruction, "crystal wide", busy]);
    }
    if (def.supply && (!u.kind || u.kind === "regular")) buttons.push(["Resupply", () => finish(E.resupply(battle, u.id)), "", busy]);
    if (def.dive) buttons.push([u.submerged ? "Surface" : "Dive", () => finish(E.dive(battle, u.id)), "", busy]);
    if (E.abilitiesFor(s, u).length) buttons.push(["Tactics & abilities", showAbilities, "ability wide", busy]);
    for (const cargo of s.units.filter((a) => a.embarked === u.id)) buttons.push([`Unload ${nameOf(cargo)}`, () => {
      unloadId = cargo.id;
      targetId = null;
      sync();
    }, "wide", busy || !E.unloadTargets(s, u, cargo).length]);
    buttons.push(["Wait", () => finish(E.wait(battle, u.id)), "", busy]);
    if (pending) buttons.push(["Undo move", cancelMove, "", busy]);
  }
  if (!u && p?.owner === s.player && production(p.type).length) buttons.push(["Recruit units", () => showProduction(p), "capture wide", busy || !!E.at(s,
 p.x, p.y)]);
  actions(buttons);
  $("command-hint").textContent = abilityPlan ? "Choose a highlighted tile · Preview consequences · Confirm ability" : travel ? "Unit moving along its route" : buildPlan ? "Choose a blue tile · Confirm foundation · Esc cancels" : route ? "Review the gold route · Confirm move, tap again, or press Enter · Esc cancels" : unloadId ? "Select an adjacent landing tile" : target ? "Review damage, then select Strike to confirm" : pending ? "Choose an action · Select another ally to Wait · Undo move to return" : u && !u.acted && u.team === s.player ? "Highlighted tiles show full movement range · Select a destination to preview" : "Select a unit · Move to a highlighted tile · Choose an action";
}
function openModal(title, html, kind = "menu") {
  clearTimeout(audioTimer);
  abilityPlan = null;
  route = null;
  buildPlan = null;
  if (pending && !["construction", "abilities"].includes(kind)) cancelMove();
  lastModalFocus = document.activeElement;
  modalKind = kind;
  $("modal-title").textContent = title;
  $("modal").dataset.kind = kind;
  $("modal-kicker").textContent = { campaign: "THE SUNDERING CAMPAIGN", barracks: "ARMY COMMAND", warfront: "WARFRONT OPERATIONS", abilities: "TACTICAL ORDERS",
 results: "AFTER-ACTION REPORT", objective: "MISSION INTELLIGENCE", settings: "YOUR COMMAND PREFERENCES" }[kind] || "COMMAND CENTER";
  $("modal-content").innerHTML = html;
  if (!$("modal").open) $("modal").showModal();
  $("modal-content").scrollTop = 0;
  sound.update(false);
  sync();
  $("close-modal").focus();
}
function closeModal() {
  clearTimeout(audioTimer);
  if ($("modal").open) $("modal").close();
}
$("modal").addEventListener("close", () => {
  modalKind = "";
  (lastModalFocus?.isConnected ? lastModalFocus : playing ? $("field") : $("continue-button").hidden ? $("start-button") : $("continue-button")).focus?.({
 preventScroll: true });
  sync();
});
$("close-modal").onclick = closeModal;
function showMenu() {
  if (!playing) return;
  openModal("Command center", `<div class="menu-buttons"><button id="resume-battle" class="primary">Resume battle →</button><button id="menu-campaign">Campaign & veteran army</button><button id="menu-warfront">Warfront operations</button><button id="menu-guide">Field guide & unit roster</button><button id="menu-settings">Audio & settings</button><button id="menu-scores">Rankings</button><button id="return-title">Save & return to title</button></div>`,
 "menu");
  $("resume-battle").onclick = () => battle?.winner !== null ? showResults() : closeModal();
  $("menu-campaign").onclick = operationsUI.showCampaign;
  $("menu-warfront").onclick = operationsUI.showWarfront;
  $("menu-guide").onclick = showGuide;
  $("menu-settings").onclick = showSettings;
  $("menu-scores").onclick = () => {
    closeModal();
    if (rankings) rankings.open("hexsteel");
    else toast("Rankings are available through the shared arcade account service.");
  };
  $("return-title").onclick = async () => {
    await persist();
    playing = false;
    clearSelection();
    $("welcome").hidden = false;
    closeModal();
    sync();
  };
}
function showSettings() {
  analytics.track("feature_used", { feature: "settings" });
  openModal("Sound & settings", `<div class="guide-copy"><p>An original ambient score: soft arpeggios, low drums and drifting harmonics for the crossing.</p></div><label class="settings-row">Battle pace <select id="battle-pace"><option value="standard">Standard · cinematic</option><option value="swift">Swift · 2× animations</option></select></label><p class="operation-note">Changes presentation speed only. Your orders, damage and rewards stay identical. Reduced motion follows your device setting.</p><label class="settings-row">Mute all audio <input id="mute" type="checkbox" ${sound.settings.muted ? "checked" : ""}></label><label class="settings-row">Music <input id="music" type="range" min="0" max="100" value="${sound.settings.music * 100}"></label><label class="settings-row">Sound effects <input id="effects" type="range" min="0" max="100" value="${sound.settings.effects * 100}"></label><div class="guide-copy"><p>Audio begins after interaction and goes silent when a menu is open, the window loses focus or the game is hidden. Your preferences stay on this device, including after progress resets.</p></div><button id="test-audio">Preview sound mix</button><p id="audio-preview-status" class="guide-copy"></p>`,
 "settings");
  $("battle-pace").value = playPrefs.pace;
  $("battle-pace").onchange = (e) => {
    playPrefs.pace = e.target.value;
    try {
      writePlayPrefs(localStorage, playPrefs);
    } catch {
    }
  };
  $("mute").onchange = (e) => sound.set("muted", e.target.checked);
  for (const k of ["music", "effects"]) $(k).oninput = (e) => sound.set(k, e.target.value / 100);
  $("test-audio").onclick = async () => {
    await sound.unlock();
    sound.update(true);
    sound.play("capture");
    $("audio-preview-status").textContent = "Playing a short sample. Close this panel to return to the battle.";
    clearTimeout(audioTimer);
    audioTimer = setTimeout(() => {
      if ($("modal").open && modalKind === "settings") sound.update(false);
    }, 2600);
  };
}
const orders = `<div class="guide-grid"><section><h3>01 / Issue an order</h3><p>Select one of your units. Green tiles show legal movement, including terrain and fuel costs. Select a destination to preview its gold route without moving. Select <b>Confirm move</b>, tap the destination again, or press Enter to follow the route. Then attack, capture, resupply, unload or wait. <b>Undo move</b> is available until you commit an action. Spent units carry a checkmark.</p><h3>02 / Fight with a plan</h3><p>Select a red-highlighted enemy to see the exact damage forecast, then confirm with <b>Strike</b>. Surviving defenders counter at reduced strength when they have a compatible direct weapon. Artillery must stay still to fire, has a minimum range and never counters.</p><h3>03 / Capture the economy</h3><p>Runekeepers / Wire troopers and Hexbreakers / Rail lancers capture properties. Capture strength is current HP divided by 10, rounded up, against 20 points. Moving or losing the capturer resets progress. Each property earns 1,000 aether per turn.</p><h3>04 / Produce reinforcements</h3><p>Select an empty owned foundry, sky gate or harbor. Every unit is available from the start if you can afford it. Newly recruited units act next turn. Each army is limited to 50 units, including passengers.</p></section><section><h3>05 / Use the terrain</h3><p>Meadows give 1 cover, forests 2, properties 3 and mountains / command spires 4. Each cover point reduces incoming damage by up to 7%, scaled by defen${
""}der health. Air units ignore cover. Forests slow vehicles; only infantry cross mountains. Air ignores terrain. Ships use deep water, ports and bridges; landing transports can also beach in shallows.</p><h3>06 / Keep the army supplied</h3><p>Moving spends fuel. Aircraft and ships also consume fuel each turn and are lost at zero. Submerged hunters consume 5 per turn. Owned compatible properties refill ammo and fuel, and repair up to 20 HP at proportional unit cost. Ground units use wells / foundries / HQ; air uses sky gates; ships use harbors. Supply transports refill adjacent allies; embarked units resupply each turn.</p><h3>07 / Finish the operation</h3><p>Capture the enemy command spire or eliminate their entire army. Earn merit from destroyed units, secured properties, and a victory bonus that rewards speed. Save & return from the menu resumes the exact turn; best merit and victories survive progress reset.</p></section></div>`;
const advanced = `<div class="guide-grid"><section><h3>Transports & combined units</h3><p>Move infantry onto a Root caravan / Relay crawler or Cloud manta / Lift drone to embark. Reef turtles / Landing skiffs carry two ground units; Tide sentinels / Aegis cruisers carry two rotor-class flyers. The transport can still move if it has not acted. Choose a passenger and an empty adjacent legal tile to unload; unloading ends both units' turns. Passengers are lost with their carrier.</p><p>Move a unit onto a damaged ally of the same class to combine HP, ammunition and fuel, capped at normal maxima. The reinforced unit is spent. Units that carry passengers cannot combine.</p><h3>Commander powers</h3><p>Damage dealt and received charges your commander. At 100%, Covenant's <b>Verdant resurgence</b> restores 20 HP army-wide, adds +1 non-air movement and +20% attack for the turn. Dominion's <b>System overclock</b> refills ammo and fuel, adds +2 movement and +30% attack. Each power ends when you end your turn.</p></section><section><h3>Fog & submerged hunters</h3><p>Fog of war is on by default. The 30 × 20 frontier has three crossings and a naval estuary. Fog uses each unit's vision. Recon sees 5 tiles; infantry on mountains gain 2 vision. Forest enemies require an adjacent scout. A submerged sea hunter is hidden until an enemy is adjacent and can only be attacked by a cruiser or another submarine. An unseen enemy stops a unit at the last free square along its route. Only traveled terrain${
""} costs fuel, and the ambushed unit's orders end.</p><h3>Controls</h3><p><b>Mouse / touch:</b> tap a unit for its movement range, then a destination for its route; confirm to move; drag empty space to pan; use + / − or the mouse wheel to zoom; Fit resets the view. Pinch to zoom on touch devices.</p><p><b>Keyboard:</b> arrows move the cursor; Enter or Space selects; Tab on the map cycles ready units; A focuses the action buttons; Shift+Tab leaves the map; E opens the end-turn prompt; Escape cancels a move or opens the menu; ? opens this guide. Keyboard orders stop while menus are open.</p><h3>Faction choice</h3><p>Both armies have the same tactical classes and costs, with original faction-specific unit designs. Commander powers change how each side turns an advantage into a breakthrough. Cadet limits enemy premium reinforcements; Field commander uses the full roster. No extra income or hidden combat bonuses.</p></section></div>`;
const operationGuide = `<div class="guide-grid"><section><h3>Faction tactics</h3><p>On a fresh battle, select a ready unit and open <b>Tactics & abilities</b>. Choose an ability, then a highlighted target. The preview shows its cost and consequences; confirm to commit or cancel for free. Abilities normally spend the unit’s action.</p><p><b>Covenant:</b> Runekeepers, Hexbreakers and collectors freeze water. Hexbreakers and Prism wards chain lightning through up to three enemies. A Hexbreaker can rift an adjacent ready ally to a visible tile within five squares; that ally can still attack. Spells need one own turn to cool down.</p><p><b>Dominion:</b> armed units can overclock their next attack for +35% damage without spending their action. After firing, they lose 8 HP and spend the next turn cooling. Collectors build shield pylons and anti-air turrets; each is limited to two. Pylons protect allies within two squares, with no stacking.</p><h3>Reshape the battlefield</h3><p>Heavy weapons can burn groves and destroy empty bridges. Fire damages ground troops, then leaves rubble. Collectors rebuild bridges, raise defensive cover and recover wreckage as spendable aether. Ice lasts two rounds, staying solid until ground troops leave. Salvage is paid only once.</p></section><section><h3>The Sundering campaign</h3><p>Open Campaign from command or the pause menu. Capture Ember Crossing, choose an escort or rescue branch, defend Last Light, then attack a three-part boss. Destroy the ward ${
""}to remove the core’s 75% damage reduction. Each mission has its own objective and three optional medals.</p><h3>Your veteran army</h3><p>Select up to eight healthy troops from a sixteen-unit roster. Survivors keep health and XP; repair casualties and recruit with reserve aether between missions. Thirty XP unlocks Bulwark, Siege breaker or Pathfinder training. Every fifty XP earns a rank, up to three, improving damage. Defeat grants recovery funds so you can rebuild.</p><h3>Warfront & daily operations</h3><p>Custom seeds recreate terrain, crystal seams and enemy deployments. Choose a commander and clear skies, forecast rift storms, scarce resources or veteran opposition. The daily operation changes at midnight UTC and fixes faction, difficulty and fog for everyone. Recent personal results retain all settings for Replay. Merit and victories continue to record automatically.</p><p>Legacy saved battles keep their original rules. Start a new skirmish, campaign or Warfront to use these tactics.</p></section></div>`;
function showGuide() {
  openModal("Commander’s field guide", `<div class="tabs"><button data-tab="orders">First orders</button><button data-tab="roster">Unit roster · 36 units</button><button data-tab="industry">Harvest & build</button><button data-tab="advanced">Advanced tactics</button><button data-tab="operations">Campaign & abilities</button></div><div id="guide-body"></div>`,
 "guide");
  for (const b of document.querySelectorAll("[data-tab]")) {
    b.classList.toggle("selected", b.dataset.tab === guideTab);
    b.onclick = () => {
      guideTab = b.dataset.tab;
      showGuide();
    };
  }
  if (guideTab === "roster") {
    const body = $("guide-body");
    body.innerHTML = `<div class="tabs"><button id="roster-covenant">Verdant Covenant</button><button id="roster-dominion">Chrome Dominion</button></div><div class="roster">${Object.keys(UNITS).map((type) => rosterCard(type,
 rosterTeam, false)).join("")}</div>`;
    $("roster-covenant").classList.toggle("selected", rosterTeam === 0);
    $("roster-dominion").classList.toggle("selected", rosterTeam === 1);
    $("roster-covenant").onclick = () => {
      rosterTeam = 0;
      showGuide();
    };
    $("roster-dominion").onclick = () => {
      rosterTeam = 1;
      showGuide();
    };
    paintCards();
  } else $("guide-body").innerHTML = `<div class="guide-copy">${guideTab === "orders" ? orders : guideTab === "industry" ? industryGuide : guideTab === "operations" ? operationGuide : advanced}</div>`;
}
function rosterCard(type, team, buy) {
  const d = UNITS[type];
  return `<article class="roster-card"><canvas width="220" height="180" data-unit="${type}" data-team="${team}" aria-hidden="true"></canvas><h3>${d.names[team]}</h3><p>${d.role}</p><div class="cost">${d.price.toLocaleString()} aether</div><p>Move ${d.move} · Range ${d.range[1] ? d.range.join("–") : "—"} · Ammo ${d.ammo === 99 ? "∞" : d.ammo}<br>${d.capture ? "Captures properties. " : ""}${d.indirect ? "Stationary indirect fire. " : ""}${d.supply ? "Harvests crystals, builds structures and resupplies adjacent allies. " : ""}${d.capacity ? `Carries ${d.capacity} ${d.carries.join("/")} unit${d.capacity > 1 ? "s" : ""}. ` : ""}${d.dive ? "Can submerge. " : ""}${Object.entries(d.damage).filter(([,
 v]) => v >= 65).length ? "Strong vs " + Object.entries(d.damage).filter(([, v]) => v >= 65).map(([k]) => k).join(", ") + "." : ""}</p>${buy ? `<button data-buy="${type}" ${battle.credits[team] < d.price || battle.units.filter((u) => u.team === team).length >= 50 ? "disabled" : ""}>${battle.credits[team] < d.price ? "Need more aether" : "Recruit"}</button>` : ""}</article>`;
}
function paintCards() {
  for (const canvas of document.querySelectorAll("canvas[data-structure]")) {
    const c = canvas.getContext("2d");
    c.clearRect(0, 0, canvas.width, canvas.height);
    drawStructure(c, canvas.dataset.structure, Number(canvas.dataset.team), canvas.width / 2, canvas.height / 2, canvas.height * 0.9);
  }
  for (const canvas of document.querySelectorAll("canvas[data-unit]")) {
    const c = canvas.getContext("2d");
    c.clearRect(0, 0, canvas.width, canvas.height);
    drawUnit(c, canvas.dataset.unit, Number(canvas.dataset.team), canvas.width / 2, canvas.height * 0.47, canvas.height * 0.94, 0);
  }
}
const industryGuide = `<div class="industry-flow"><span>01 · Harvest</span><b>→</b><span>02 · Deliver</span><b>→</b><span>03 · Build</span></div><p><b>Root caravans and Relay crawlers are your collectors and builders.</b> Move one onto a glowing crystal seam and choose <b>Harvest crystals</b>. A full-health collector gathers up to 3,000 per order and carries 6,000. Damaged collectors gather less. Seams are finite.</p><p>Move onto or beside a friendly <b>HQ or crystal refinery</b> and choose <b>Deliver crystals</b>. Each crystal becomes one spendable aether. Cargo stays aboard until delivery and is lost if its collector is destroyed.</p><p>Choose <b>Build structures</b>, select a plan, then select a blue tile beside the collector. Review the ghost building and confirm to spend aether. Canceling a preview is free. Refineries take one of your turns; foundries, sky gates and harbors take two. Construction advances when your turn begins, even if the builder leaves.</p><p>Harvesting, delivery and construction each use the unit’s action; you may move first. Completed facilities produce the normal roster, repair units and can be captured by infantry. Occupying an enemy foundation destroys it without a refund. Protect your supply lines!</p><p>Start new foundations while you own fewer than eight additional structures and foundations; captured additions count toward this limit. The battlefield supports sixteen additions in total. Refineries provide drop-off and ground repair, with no pa${
""}ssive income. Foundries, sky gates and harbors each add 1,000 aether per turn. Crystal income supplements captured properties; victory still requires the enemy HQ or army.</p>`;
function showIndustry() {
  const s = battle || preview, collectors = s.units.filter((u) => u.team === s.player && u.type === "supply" && u.embarked === null && (!s.ops || u.kind === "regular"));
  openModal("Harvest crystals · Build your front", `<div class="guide-copy">${s.industry ? `<div class="industry-ledger"><span><b>${collectors.length}</b> COLLECTORS</span><span><b>${s.industry.loads.filter((l) => s.units.some((u) => u.id === l.unit && u.team === s.player)).reduce((n,
 l) => n + l.amount, 0).toLocaleString()}</b> CARGO ABOARD</span><span><b>${E.ownedConstruction(s, s.player)} / ${E.STRUCTURE_LIMIT}</b> STRUCTURES</span></div>` : "<p><b>This older battle keeps its original economy. Start a new battle to play with crystal harvesting and construction.</b></p>"}${industryGuide}</div>${playing && s.industry && collectors.length ? '<div class="menu-buttons"><button id="locate-collector" class="primary">Locate my collector →</button></div>' : ""}`,
 "industry");
  if ($("locate-collector")) $("locate-collector").onclick = () => {
    closeModal();
    const u = collectors.find((u2) => !u2.acted) || collectors[0];
    select(u);
    renderer.focus(u.x, u.y);
  };
}
function showConstruction() {
  const u = unit();
  if (!playerTurn() || !u || u.acted || !battle.industry) return;
  openModal("Construction plans", `<div class="guide-copy"><p><b>${battle.credits[u.team].toLocaleString()} aether</b> available · ${E.ownedConstruction(battle,
 u.team)} / ${E.STRUCTURE_LIMIT} additional structures. Choose a plan, place it beside your collector, then confirm. The collector may leave once the foundation is laid.</p></div><div class="roster construction-roster">${Object.entries(E.BUILDINGS).map(([type,
 b]) => {
    const space = E.buildTargets(battle, u, type).length, funds = battle.credits[u.team] >= b.price;
    return `<article class="roster-card"><canvas width="220" height="180" data-structure="${type}" data-team="${u.team}" aria-hidden="true"></canvas><h3>${b.name}</h3><div class="cost">${b.price.toLocaleString()} aether · ${b.turns} turn${b.turns > 1 ? "s" : ""}</div><p>${b.description}</p><p>${b.terrain} · adjacent empty tile</p><button data-build="${type}" ${!space || !funds ? "disabled" : ""}>${!space ? "No eligible adjacent tile" : !funds ? "Need more aether" : "Place " + b.name}</button></article>`;
  }).join("")}</div>`, "construction");
  paintCards();
  for (const b of document.querySelectorAll("[data-build]")) b.onclick = () => {
    closeModal();
    buildPlan = { type: b.dataset.build, unitId: u.id, x: null, y: null };
    route = null;
    targetId = null;
    unloadId = null;
    renderer.focus(u.x, u.y);
    sync();
    $("field").focus();
  };
}
function confirmBuild() {
  if (!playerTurn() || !buildPlan || buildPlan.x === null) return;
  finish(E.construct(battle, buildPlan.unitId, buildPlan.type, buildPlan.x, buildPlan.y));
}
$("industry-toggle").onclick = showIndustry;
function showProduction(p) {
  if (!battle || battle.turn !== battle.player || E.at(battle, p.x, p.y)) return;
  openModal(`${TERRAIN[p.type].name} · Recruit`, `<div class="guide-copy"><p>${battle.credits[battle.player].toLocaleString()} aether available · Recruits activate next turn. One unit occupies a facility at a time.</p></div><div class="roster">${production(p.type).map((type) => rosterCard(type,
 battle.player, true)).join("")}</div>`, "production");
  paintCards();
  for (const b of document.querySelectorAll("[data-buy]")) b.onclick = () => {
    const result = E.recruit(battle, b.dataset.buy, p.x, p.y);
    if (result.ok) {
      closeModal();
      selectedId = result.unit;
      finish(result);
    } else toast("Could not recruit. Check your funds and facility.");
  };
}
function endTurnPrompt() {
  if (!playerTurn()) return;
  const remaining = E.army(battle).filter(E.allowed).length;
  openModal("End your turn?", `<div class="guide-copy"><p>${remaining ? `${remaining} unit${remaining === 1 ? " has" : "s have"} orders remaining.` : "All units have completed their orders."} The enemy will move, fight and recruit, then your army will receive income, repairs and new orders.</p></div><div class="menu-buttons"><button id="confirm-turn" class="primary">End turn →</button><button id="keep-playing">Keep issuing orders</button></div>`,
 "confirm");
  $("confirm-turn").onclick = () => {
    closeModal();
    void scores?.checkpoint({ immediate: true });
    finish(E.endTurn(battle));
  };
  $("keep-playing").onclick = closeModal;
}
function showResults() {
  const won = battle.winner === battle.player;
  openModal(won ? battle.ops?.mode === "campaign" ? "Operation secured" : "Crossing secured" : "Command lost", `<div class="result"><div class="seal">${won ? "✦" : "◇"}</div><span class="eyebrow">${MISSIONS[battle.ops?.mission]?.name || "RIFT COMMAND"} · ${won ? "VICTORY" : "DEFEAT"}</span><h3>${won ? "Your objective is secured." : "Your command must regroup."}</h3><p>${battle.reason}.<br>${won ? "Your forces have opened a path through the Sundering." : "Regroup, reconsider your routes and try a different opening."}</p>${battle.ops ? `<div class="operation-result"><div class="medal-stars">${[1,
 2, 4].map((bit) => battle.ops.medals & bit ? "★" : "☆").join(" ")}</div><p>${battle.winner === battle.player ? "Operation complete. Your medals are saved." : "Regroup and try again to earn these medals."}</p>${renderMedals(battle)}${battle.ops.mode === "campaign" ? `<p>Army saved · ${progress.campaign.reserve.toLocaleString()} reserve aether available for repairs and recruits.</p><button id="result-operations" class="primary">Campaign command →</button>` : ["warfront",
 "daily"].includes(battle.ops.mode) ? '<button id="result-operations" class="primary">Choose another Warfront →</button>' : ""}</div>` : ""}<div class="result-stats"><span><b>${battle.merit[battle.player].toLocaleString()}</b>MERIT</span><span><b>${battle.day}</b>DAYS</span><span><b>${battle.kills[battle.player]}</b>DEFEATED</span></div><button id="result-title" class="primary">Return to command →</button></div>`,
 "results");
  if ($("result-operations")) $("result-operations").onclick = () => {
    const campaign = battle.ops.mode === "campaign";
    playing = false;
    clearSelection();
    $("welcome").hidden = false;
    closeModal();
    sync();
    campaign ? operationsUI.showCampaign() : operationsUI.showWarfront();
  };
  $("result-title").onclick = () => {
    playing = false;
    clearSelection();
    $("welcome").hidden = false;
    closeModal();
    sync();
  };
  sound.update(true);
  sound.play(won ? "victory" : "defeat");
  clearTimeout(audioTimer);
  audioTimer = setTimeout(() => {
    if (modalKind === "results") sound.update(false);
  }, 1800);
}
function nextUnit() {
  if (!playerTurn()) return;
  route = null;
  if (pending) {
    E.wait(battle, selectedId);
    pending = null;
    void persist();
  }
  const units = E.army(battle).filter(E.allowed);
  if (!units.length) {
    toast("All orders complete. End your turn when ready.");
    return;
  }
  const index = units.findIndex((u) => u.id === selectedId);
  select(units[(index + 1) % units.length]);
  if (renderer.zoom > 1.1) renderer.focus(unit().x, unit().y);
}
function showAbilities() {
  const u = unit();
  if (!playerTurn() || !u) return;
  openModal(`${nameOf(u)} · Tactics`, `<p class="operation-note">Preview the target and consequences before spending aether. Abilities use this unit’s action, except Overclock. ${u.cooldown ? `Spells cool down for ${u.cooldown} more own turn(s).` : ""}</p><div class="ability-grid">${E.abilitiesFor(battle,
 u).map((id) => {
    const d = E.ABILITIES[id], status = E.abilityStatus(battle, u, id);
    return `<article class="ability-card"><span class="eyebrow">${d.cost ? d.cost.toLocaleString() + " AETHER" : "NO AETHER COST"} · ${d.range ? "RANGE " + d.range : "SELF"}</span><h3>${d.name}</h3><p>${d.help}</p><p class="ability-status ${status.ready ? "ready" : "blocked"}">${status.reason}</p><button data-ability="${id}" ${!status.ready ? "disabled" : ""}>${status.ready ? "Plan " + d.name : "Unavailable"}</button></article>`;
  }).join("")}</div>`, "abilities");
  for (const b of document.querySelectorAll("[data-ability]")) b.onclick = () => {
    closeModal();
    abilityPlan = { type: b.dataset.ability, unitId: u.id, allyId: null, x: null, y: null };
    if (b.dataset.ability === "overclock") {
      abilityPlan.x = u.x;
      abilityPlan.y = u.y;
    }
    targetId = null;
    route = null;
    sync();
    $("field").focus();
  };
}
function confirmAbility() {
  if (!playerTurn() || !abilityPlan || abilityPlan.x === null) return;
  const p = abilityPlan;
  finish(E.ability(battle, p.unitId, p.type, p.x, p.y, p.allyId));
}
function launchOperation(options) {
  if (identityLoading || resetting) return;
  const begin = () => {
    const updated = ensureExpansion(E.copy(progress));
    abandonOperation(updated, E.copy(battle || progress.battle));
    const next = newOperation({ player: faction, fog: $("fog").checked, difficulty: $("difficulty").value, ...options, campaign: updated.campaign });
    if (!next) {
      toast("Select at least one healthy unit and an unlocked operation.");
      return;
    }
    void scores?.checkpoint({ immediate: true });
    if (battle?.winner === null) analytics.end("quit", battle.merit[battle.player]);
    progress = updated;
    battle = next;
    playing = true;
    settled = false;
    clearSelection();
    const first = battle.units.find((u) => u.team === battle.player);
    hover = { x: first.x, y: first.y };
    resetCamera();
    $("welcome").hidden = true;
    closeModal();
    analytics.start(battle.fog ? "fog" : "standard");
    finish({ ok: true, type: "turn" });
    $("field").focus();
  };
  if ((battle || progress.battle)?.winner === null) {
    openModal("Replace this battle?", '<div class="guide-copy"><p>The unfinished battlefield will be replaced. Campaign troops keep their current health; defeated troops need repairs. Best merit and completed operations remain.</p></div><div class="menu-buttons"><button id="confirm-operation" class="primary">Replace and deploy →</button><button id="cancel-operation">Keep current battle</button></div>',
 "confirm");
    $("confirm-operation").onclick = begin;
    $("cancel-operation").onclick = closeModal;
  } else begin();
}
const operationsUI = createOperationsUI({ progress: () => progress, battle: () => battle, faction: () => faction, open: openModal, close: closeModal,
 persist, paint: paintCards, toast, launch: launchOperation, resume, settings: () => ({ player: faction, difficulty: $("difficulty").value, fog: $("fog").checked }) });
$("campaign-button").onclick = operationsUI.showCampaign;
$("warfront-button").onclick = operationsUI.showWarfront;
$("start-button").onclick = start;
$("continue-button").onclick = resume;
$("guide-button").onclick = showGuide;
$("welcome-guide").onclick = showGuide;
$("settings-button").onclick = showSettings;
$("pause-button").onclick = showMenu;
$("end-turn").onclick = endTurnPrompt;
$("next-unit").onclick = nextUnit;
$("power-button").onclick = () => {
  if (playerTurn()) {
    if (pending) cancelMove();
    finish(E.power(battle));
    toast(FACTIONS[battle.player].power + " activated.");
  }
};
for (const b of document.querySelectorAll("[data-faction]")) b.onclick = () => {
  faction = Number(b.dataset.faction);
  preview = E.newBattle({ player: faction });
  document.querySelectorAll("[data-faction]").forEach((a) => {
    a.classList.toggle("selected", a === b);
    a.setAttribute("aria-pressed", String(a === b));
  });
  sync();
};
function resetCamera() {
  const s = battle || preview, m = mapFor(s);
  renderer.setMap(s);
  renderer.fit();
  const base = Math.max(5, Math.min((renderer.w - 40) / m.width, (renderer.h - 70) / m.height)), target = innerWidth <= 950 ? 34 : 54;
  renderer.zoom = Math.min(4.5, Math.max(1, target / base));
  renderer.updateCamera();
  const first = s.units.find((u) => u.team === s.player && u.embarked === null);
  if (first) renderer.focus(first.x + (s.player ? -2 : 2), first.y + 2);
}
function zoom(value) {
  renderer.zoom = Math.min(4.5, Math.max(0.7, value));
  if (renderer.zoom <= 1) renderer.pan = { x: 0, y: 0 };
  renderer.updateCamera();
}
$("zoom-in").onclick = () => zoom(renderer.zoom * 1.2);
$("zoom-out").onclick = () => zoom(renderer.zoom / 1.2);
$("fit-map").onclick = () => renderer.fit();
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen?.();
  } catch {
    toast("Fullscreen is unavailable in this browser.");
  }
};
const pointers = /* @__PURE__ */ new Map();
let drag = null, pinch = null;
$("field").addEventListener("pointerdown", (e) => {
  if (!playing || $("modal").open || platformPaused) return;
  const r = $("field").getBoundingClientRect();
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  $("field").setPointerCapture(e.pointerId);
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    pinch = { distance: Math.hypot(a.x - b.x, a.y - b.y), zoom: renderer.zoom };
    if (drag) drag.moved = true;
  } else drag = { x: e.clientX, y: e.clientY, px: renderer.pan.x, py: renderer.pan.y, moved: false, rect: r };
});
$("field").addEventListener("pointermove", (e) => {
  const r = $("field").getBoundingClientRect();
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    zoom(pinch.zoom * Math.hypot(a.x - b.x, a.y - b.y) / Math.max(1, pinch.distance));
    return;
  }
  if (drag && pointers.has(e.pointerId)) {
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (Math.hypot(dx, dy) > 8) {
      drag.moved = true;
      renderer.pan = { x: drag.px + dx, y: drag.py + dy };
    }
    return;
  }
  const p = renderer.coordinates(e.clientX - r.left, e.clientY - r.top);
  if (inside(p.x, p.y, battle || preview) && (p.x !== hover.x || p.y !== hover.y)) {
    hover = p;
    if (playing && !$("modal").open) sync();
  }
});
$("field").addEventListener("pointerup", (e) => {
  if (drag && !drag.moved && !pinch && pointers.size === 1) {
    const r = $("field").getBoundingClientRect(), p = renderer.coordinates(e.clientX - r.left, e.clientY - r.top);
    pick(p.x, p.y);
  }
  pointers.delete(e.pointerId);
  if (!pointers.size) {
    drag = null;
    pinch = null;
  }
});
for (const event of ["pointercancel", "lostpointercapture"]) $("field").addEventListener(event, (e) => {
  pointers.delete(e.pointerId);
  if (!pointers.size) {
    drag = null;
    pinch = null;
  }
});
$("field").addEventListener("wheel", (e) => {
  if (!playing || $("modal").open) return;
  e.preventDefault();
  zoom(renderer.zoom * (e.deltaY > 0 ? 0.9 : 1.1));
}, { passive: false });
document.addEventListener("pointerdown", () => {
  void sound.unlock();
}, { capture: true });
document.addEventListener("keydown", (e) => {
  void sound.unlock();
  if ($("modal").open || platformPaused || identityLoading) return;
  if (e.key === "?" || e.key === "h") {
    e.preventDefault();
    showGuide();
    return;
  }
  if (!playing) return;
  if (clash && [" ", "Enter", "Escape"].includes(e.key)) {
    e.preventDefault();
    if (e.key === "Escape") showMenu();
    else endClash();
    return;
  }
  if (e.key === "Escape") {
    e.preventDefault();
    if (travel) {
      showMenu();
      return;
    }
    if (abilityPlan) {
      abilityPlan = null;
      sync();
    } else if (buildPlan) {
      buildPlan = null;
      sync();
    } else if (route || pending || targetId || unloadId) cancelMove();
    else if (selectedId) select(null);
    else showMenu();
    return;
  }
  if (!playerTurn()) return;
  const onMap = document.activeElement === $("field") || document.activeElement === document.body;
  if (e.key === "Tab" && (!onMap || e.shiftKey)) return;
  if (!onMap && ["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
  if (e.repeat && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    return;
  }
  if (e.key.toLowerCase() === "a") {
    e.preventDefault();
    const first = $("unit-actions").querySelector("button:not(:disabled)");
    if (first) first.focus();
    return;
  }
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " ", "Enter", "Tab", "e", "E"].includes(e.key)) e.preventDefault();
  if (e.key === "Tab") {
    nextUnit();
    return;
  }
  if (e.key.toLowerCase() === "e") {
    endTurnPrompt();
    return;
  }
  if (e.key === "Enter" || e.key === " ") {
    if (document.activeElement !== $("field") && document.activeElement?.tagName === "BUTTON") {
      document.activeElement.click();
      return;
    }
    pick(hover.x, hover.y);
    return;
  }
  const delta = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
  if (delta) {
    hover = { x: Math.max(0, Math.min(mapFor(battle).width - 1, hover.x + delta[0])), y: Math.max(0, Math.min(mapFor(battle).height - 1, hover.y + delta[1])) };
    if (renderer.zoom > 1.1) renderer.focus(hover.x, hover.y);
    $("field").focus();
    sync();
  }
});
function suspend() {
  clearTimeout(audioTimer);
  abilityPlan = null;
  buildPlan = null;
  route = null;
  drag = null;
  pointers.clear();
  pinch = null;
  sound.update(false);
  if (pending) cancelMove();
  void persist();
  sync();
}
window.addEventListener("blur", suspend);
window.addEventListener("focus", sync);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspend();
  else sync();
});
window.addEventListener("pagehide", suspend);
let viewportWidth = innerWidth;
window.addEventListener("resize", () => {
  renderer.resize();
  if (viewportWidth !== innerWidth) {
    viewportWidth = innerWidth;
    resetCamera();
  }
});
new ResizeObserver(() => renderer.resize()).observe($("field"));
function applyProgress(value) {
  clearSelection();
  progress = value && validState(value) ? E.copy(value) : emptyState();
  battle = null;
  playing = false;
  settled = false;
  $("welcome").hidden = false;
  closeModal();
  sync();
}
async function resetProgress() {
  if (!saves || resetting) return;
  if (pending) cancelMove();
  captureProgress();
  await scores?.checkpoint({ immediate: true });
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  try {
    await savePending;
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed; review reset again.");
    await saves.reset();
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed; review reset again.");
    applyProgress(null);
    if (!uid) try {
      localStorage.removeItem(guestKey);
    } catch {
    }
  } finally {
    resetting = false;
    sync();
  }
}
function saveStatus(state) {
  const labels = { loading: "Opening your command log…", local: "Saved on this device", queued: "Saved locally · cloud queued", sending: "Saved locally · syncing",
 synced: state.uid ? "Saved to your account" : "Saved on this device", conflict: "Save choice waiting · open Account", candidate: "Cloud battle available · open Account",
 choice: "Save choice waiting · open Account", offline: "Saved locally · offline", unsupported: "Newer save preserved · update required", unverified: "Verify email to sync",
 "profile-required": "Finish account setup to sync", "session-only": "Session only · keep this tab open", "storage-error": "Storage unavailable · session only",
 error: "Check Account for save details" };
  $("save-status").textContent = state.durable === false ? "Storage unavailable · session only" : labels[state.kind] || "Open Account for save details";
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "hexsteel", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress, onStatus: saveStatus,
 onIdentity: (state) => {
      identityLoading = state.loading;
      applyProgress(state.loading ? null : state.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting ? null : recordsFromState(captureProgress()), isPlaying: () => !!isPlayable() && battle.turn === battle.player });
    const openChange = (open) => {
      platformPaused = open;
      if (open) {
        suspend();
        analytics.track("feature_used", { feature: "account_menu" });
      }
      sync();
    };
    sdk.mountGameMenu({ gameId: "hexsteel", title: "Hexsteel", accountApi: saves.auth, container: $("account-menu"), saves, progress: { reset: resetProgress },
 saveHint: "Your battle, campaign army and Warfront records save after each order. Sign in to carry the crossing to another device.", saveSummary: (s) => s.battle ? `Day ${s.battle.day} · ${FACTIONS[s.battle.player].name} · ${s.battle.units.length} units` : "A new command awaits",
 formatAllTime: (r) => `${r.merit || 0} best merit · ${r.victories || 0} victories`, saveDetails: "Units, crystal deposits and cargo, construction progress, property captures and turn order travel together.",
 resetDescription: "Clear this battle and local progression. Signed-in account bests remain.", resetScope: () => saves.uid ? "Hexsteel progress in my account" : "Hexsteel guest progress on this device",
 resetContext: () => "Only Hexsteel battles, campaign army and Warfront records reset. Audio preferences, account bests and other games remain.",
 hasActiveRun: () => playing && battle?.winner === null, beforeNavigate: async () => {
      buildPlan = null;
      travel = null;
      route = null;
      if (pending) cancelMove();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "hexsteel", title: "Hexsteel", hostingPath: "/hexsteel/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.battle || Object.values(guestSeed.records).some(Boolean) ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $("save-status").textContent = "Account unavailable · session only";
    } else {
      progress = guestSeed;
      $("save-status").textContent = invalidGuest ? "Newer save preserved · session only" : "Device saves · accounts unavailable";
    }
    sync();
  }
}
void connectPlatform();
analytics.loaded();
sync();
let lastAI = 0, lastPortrait = 0, lastFrame = 0, lastDraw = 0;
function frame(now) {
  const dt = Math.min(80, Math.max(0, now - lastFrame));
  lastFrame = now;
  const time = now / 1e3;
  if (travel && sessionActive()) {
    travel.elapsed += dt * pace();
    travel.frame = movementFrame(travel.result.actor, travel.result.path, travel.elapsed, travel.stepMs);
    if (travel.frame.done) arrive();
  }
  if (clash) {
    if (clashActive()) {
      sound.update(true);
      clash.elapsed += dt * pace();
      for (const cue of combatCues(clash, clash.cueTime, clash.elapsed)) sound.combat(cue);
      clash.cueTime = clash.elapsed;
    }
    if (clashActive()) {
      drawClash();
      if (clash.elapsed >= clash.duration) endClash();
    }
  }
  if (sessionActive()) renderer.advanceEffects(dt * pace());
  if (!document.hidden && true && now - lastDraw >= ($("modal").open || !playing ? 32 : 0)) {
    lastDraw = now;
    const s = displayBattle(), u = unit(), cargo = s.units.find((a) => a.id === unloadId);
    renderer.draw(s, { selected: u, hover: playing ? hover : null, moves: moveTiles, targets: attackTargets, time, preview: !playing, route,
 movement: travel, buildPlan, buildTiles, abilityPlan, abilityTiles, unloads: cargo && u ? E.unloadTargets(s, u, cargo) : [] });
    if (playing) renderer.drawMinimap($("minimap"), s);
    if (!$("welcome").hidden) drawHero(time);
    if (u && now - lastPortrait > 120) {
      const c = $("portrait").getContext("2d");
      c.clearRect(0, 0, 220, 200);
      drawUnit(c, u.type, u.team, 110, 94, 166, time, { kind: u.kind });
      lastPortrait = now;
    }
  }
  if (isPlayable() && battle.turn !== battle.player && now - lastAI > 400 / pace()) {
    lastAI = now;
    const next = E.copy(battle), r = E.aiStep(next);
    if (r.ok && r.path?.length) beginMovement(next, r);
    else {
      battle = next;
      finish(r);
    }
  }
  if (!($("modal").open && ["settings", "results"].includes(modalKind))) sound.update(!!sessionActive() || clashActive());
  requestAnimationFrame(frame);
}
function renderMedals(s) {
  return `<div class="medal-checklist">${medalProgress(s).map((m) => `<div class="medal-check ${m.status === "Earned" || m.status === "On track" ? "good" : ""}"><span aria-hidden="true">${m.status === "Earned" ? "★" : "◇"}</span><div><strong>${m.name}</strong><small>${m.detail}</small></div><b>${m.status}</b></div>`).join("")}</div>`;
}
$("objective-toggle").onclick = () => {
  const s = battle || preview, targets = missionTargets(s);
  openModal("Operation briefing", `<div class="guide-copy"><h3>${E.objective(s).title}</h3><p>${E.objective(s).detail}</p><p><b>${E.objective(s).progress}</b></p><p>Protect your command spire and keep your army alive. ${s.fog ? "Fog is active: scout before committing to a route." : "Full battlefield visibility is enabled."}</p></div><div class="mission-targets">${targets.map((t,
 i) => `<button ${i ? 'data-objective="' + i + '"' : 'id="locate-target"'}><strong>${t.label} →</strong><small>${t.detail}</small><span>Column ${t.x + 1} · Row ${t.y + 1}</span></button>`).join("")}</div>${s.ops ? `<h3 class="briefing-subtitle">${s.winner === null ? "Optional medal goals" : "Operation medals"}</h3>${renderMedals(s)}` : ""}<button id="locate-home" class="quiet">Locate my HQ</button>`,
 "objective");
  const focus = (i) => {
    closeModal();
    const t = targets[i];
    renderer.focus(t.x, t.y);
    hover = { x: t.x, y: t.y };
    sync();
  };
  $("locate-target").onclick = () => focus(0);
  for (const b of document.querySelectorAll("[data-objective]")) b.onclick = () => focus(Number(b.dataset.objective));
  $("locate-home").onclick = () => {
    closeModal();
    focusObjective(s.player);
  };
};
$("field-status").onclick = () => $("objective-toggle").click();
$("minimap").onclick = (e) => {
  const r = e.currentTarget.getBoundingClientRect(), m = mapFor(battle || preview);
  renderer.focus((e.clientX - r.left) / r.width * m.width - 0.5, (e.clientY - r.top) / r.height * m.height - 0.5);
};
$("home-base").onclick = () => focusObjective((battle || preview).player);
function drawClash() {
  const f = drawCombat($("clash-art").getContext("2d"), clash);
  const label = `${f.active.side ? "COUNTER · " : ""}${f.active.weapon.label} · ${f.phase.toLowerCase()}`;
  if ($("clash-label").textContent !== label) $("clash-label").textContent = label;
}
function endClash() {
  if (!clash || !clashActive()) return;
  const result = clash;
  clash = null;
  $("clash").hidden = true;
  sound.stopEffects();
  $("field").focus({ preventScroll: true });
  lastAI = performance.now();
  renderer.effect(result.b.x, result.b.y, `−${result.dealt} HP`, "#ffb39b");
  if (result.counter) renderer.effect(result.a.x, result.a.y, `−${result.counter} HP`, "#e5d6a3");
  $("combat-banner").textContent = `${nameOf(result.a)} → ${nameOf(result.b)} · ${result.dealt} damage${result.counter ? ` / ${result.counter} counter` : ""}`;
  $("combat-banner").classList.add("visible");
  clearTimeout(bannerTimer);
  bannerTimer = setTimeout(() => $("combat-banner").classList.remove("visible"), 2200);
  if (battle && battle.winner !== null && settled) showResults();
  else $("field").focus({ preventScroll: true });
  sync();
}
$("clash").onclick = endClash;
function drawHero(time) {
  drawTitleMotes($("hero-art").getContext("2d"), time);
}
void artReady.then(() => {
  paintCards();
  sync();
});
requestAnimationFrame(frame);
export const inspect = () => ({ battle: battle ? E.copy(battle) : null, progress: E.copy(progress), playing, selectedId, hover: { ...hover },
 pending: !!pending, preferences: { ...playPrefs }, effects: { clock: renderer.effectTime, skills: renderer.skills.length }, combat: clash ? {
 ...combatFrame(clash), duration: clash.duration, reduced: clash.reduced, cueTime: clash.cueTime } : null, abilityPlan: abilityPlan ? E.copy(abilityPlan) : null,
 abilityTargets: E.copy(abilityTiles), buildPlan: buildPlan ? E.copy(buildPlan) : null, buildTargets: E.copy(buildTiles), route: route ? E.copy(route) : null,
 movement: travel ? { unitId: travel.result.unit, team: travel.result.actor.team, path: E.copy(travel.result.path), ...travel.frame } : null,
 reachable: [...moveTiles.values()].map((p) => ({ x: p.x, y: p.y, cost: p.cost })), visibleTiles: battle ? [...E.visibleTiles(displayBattle(),
 battle.player)] : [], modal: modalKind, identityLoading, active: !!isPlayable(), camera: { ...renderer.camera }, zoom: renderer.zoom, audio: sound.inspect(),
 saveState: saves?.state?.kind, scoreState: scores?.state?.kind });
export { saves, scores, persist, resetProgress };
