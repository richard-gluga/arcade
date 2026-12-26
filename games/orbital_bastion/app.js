import { hasWaveCheckpoint, waveCheckpoint } from "./wave-checkpoint.js";
import { DIFFICULTY_LEVELS, difficultyLevel } from "./difficulty.js";
import { createEngineeringUI } from "./engineering-ui.js";
import { hullPalette, hullSelection } from "./hull-ui.js";
import { isEndless } from "./orbital-endless.js";
import { assaultFor } from "./endless.js";
import { createEndlessView } from "./endless-ui.js";
import { bindShipControls } from "./ship-controls.js";
import { SUPPORT } from "./support-config.js";
import { weaponIcon } from "./icons.js";
import * as G from "./core.js";
import { emptyState, validState, migrateState, recordsFromState, mergeAllTime, mergeRecords } from "./progress.js";
import { Renderer, weaponPortrait } from "./renderer.js";
import { TECH, TECHNOLOGIES, researchRate, hasTech } from "./orbital-research.js";
import { createResearchView, duration } from "./research-ui.js";
import { Sound } from "./audio.js";
import { createThreatArchive } from "./threat-ui.js";
import { LEVELS, EPILOGUE, CAMPAIGN_WAVES, levelForWave, campaignProgress, interludeAfterWave } from "./campaign.js";
import { createCampaignMap, createStory } from "./campaign-ui.js";
import { createGameAnalytics } from "./analytics.js";
const $ = (id) => document.getElementById(id), guestKey = "orbital-bastion:guest:v1";
let progress = emptyState(), invalidGuest = false;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const value = JSON.parse(raw);
    if (validState(value)) progress = migrateState(value);
    else invalidGuest = true;
  }
} catch {
  invalidGuest = true;
}
const guestSeed = G.clone(progress), preview = G.newRun(42), renderer = new Renderer($("field")), sound = new Sound();
let run = null, battle = null, entry = null, playing = false, paused = false, platformPaused = false, identityLoading = true, resetting = false,
 saves = null, scores = null, rankings = null, pendingSave = Promise.resolve(), selected = { x: 0, y: -1 }, hover = { x: 0, y: -1 }, tool = "pulse",
 tab = "weapons", expand = false, placing = false, hullTool = "deck", speed = 1, modalKind = "", storyReturn = null, lastFocus = null, toastUntil = 0,
 audioPreviewUntil = 0, lastHud = 0, lastResearchSave = 0;
const engineering = createEngineeringUI({ state: () => ({ run: run || preview, playing, placing, expand, tool, hullTool, blocked: identityLoading || resetting || platformPaused }),
 changed: () => {
  clearGesture();
  if (engineering.isOpen && run?.status === "battle") void persist();
  sound.update(false);
  sync();
}, cancelPlacement: () => {
  placing = false;
  expand = false;
} });
const foreground = () => !document.hidden && true;
const active = () => playing && !!battle && !battle.ended && !paused && !platformPaused && !identityLoading && !resetting && !$("modal").open && !engineering.isOpen && foreground();
const canEngineer = () => playing && run?.status === "dock" && !identityLoading && !resetting && !platformPaused && !$("modal").open;
const canBuild = () => canEngineer() && !engineering.isOpen;
const canRetryWave = () => run?.status === "lost" && hasWaveCheckpoint(run, entry);
const analytics = createGameAnalytics({ gameId: "orbital-bastion", isPlaying: active, mode: () => isEndless(run) ? "endless" : "defense" });
const fmt = (n) => Math.floor(n).toLocaleString("en");
const waveFormat = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 0 });
const waveLabel = (n) => n < 1e4 ? String(n).padStart(2, "0") : waveFormat.format(n);
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("visible");
  toastUntil = performance.now() + 3300;
}
function capture() {
  if (run) {
    progress.records = mergeAllTime(progress.records, { score: run.score, waves: run.cleared });
    progress.run = waveCheckpoint(run, entry) || G.clone(run);
  }
  return G.clone(progress);
}
function persist() {
  if (identityLoading || resetting || !run && !progress.run && !Object.values(progress.records).some(Boolean)) return Promise.resolve();
  const snapshot = capture();
  if (!validState(snapshot)) {
    toast("Flight log unavailable. Your previous checkpoint is safe.");
    return Promise.resolve();
  }
  if (saves) {
    const epoch = saves.epoch, uid = saves.uid;
    pendingSave = pendingSave.catch(() => {
    }).then(() => epoch === saves.epoch && uid === saves.uid && !identityLoading && !resetting ? saves.stage(snapshot) : false).catch(() => {

      $("save-status").textContent = "Save unavailable · keep this tab open";
    });
    return pendingSave;
  }
  if (!invalidGuest) try {
    localStorage.setItem(guestKey, JSON.stringify(snapshot));
    $("save-status").textContent = "Flight log saved on this device";
  } catch {
    $("save-status").textContent = "Storage unavailable · session only";
  }
  return Promise.resolve();
}
function checkpoint() {
  capture();
  void scores?.checkpoint({ immediate: true });
}
function fresh(mode = "campaign", difficulty = run?.difficulty || "normal") {
  if (identityLoading || resetting) return;
  engineering.stopTour();
  engineering.close(false);
  placing = false;
  renderer.camera.reset();
  checkpoint();
  if (run && run.status !== "won" && (run.status !== "lost" || canRetryWave())) analytics.end(run.status === "lost" ? "lost" : "quit", run.score);
  run = G.newRun(void 0, mode, difficulty);
  battle = null;
  entry = null;
  playing = true;
  paused = false;
  selected = { x: 0, y: -1 };
  tool = "pulse";
  tab = "weapons";
  expand = false;
  hullTool = "deck";
  closeModal(false);
  $("welcome").hidden = true;
  analytics.start(mode === "endless" ? "endless" : "defense");
  void persist();
  sync();
  toast("Build adds turrets. Tap an installed turret to upgrade it.");
  $("field").focus();
  if (mode === "campaign") briefing(LEVELS[0], () => {
    if (engineering.guided) engineering.startTour();
  });
  else toast("ENDLESS WATCH · No final wave. Build, survive, repeat.");
}
function resume() {
  if (identityLoading || !progress.run) return;
  engineering.stopTour();
  engineering.close(false);
  placing = false;
  expand = false;
  renderer.camera.reset();
  run = G.clone(progress.run);
  battle = null;
  entry = null;
  playing = true;
  paused = false;
  $("welcome").hidden = true;
  closeModal(false);
  sync();
  $("field").focus();
  if (run.status === "lost" || run.status === "won") results();
  else toast(`Flight log restored · ready for wave ${run.wave}.`);
}
function startWave() {
  if (!canBuild()) return;
  clearGesture();
  if (!run.modules.some((m) => G.WEAPONS[m.type]?.damage > 0)) {
    toast("Mount at least one offensive turret before launching.");
    return;
  }
  entry = G.clone(run);
  void persist();
  battle = new G.Battle(run);
  paused = false;
  expand = false;
  placing = false;
  engineering.event("launch");
  sync();
  sound.play("complete");
  toast(G.bossForWave(run.wave) ? G.ENEMIES[G.bossForWave(run.wave)].name.toUpperCase() + " APPROACHING · check the threat archive." : `Wave ${String(run.wave).padStart(2,
 "0")} · weapons free.`);
  $("field").focus();
}
function order(action) {
  if (!canEngineer()) return;
  const focus = document.activeElement?.id;
  const result = G.build(run, action);
  if (result.ok) {
    engineering.event(action.kind);
    sound.play("build");
    analytics.track("orbital_engineering", { action: action.kind === "hull-salvage" ? "sell" : action.kind === "hull-refit" ? "upgrade" : action.kind,
 type: G.WEAPONS[action.type] ? action.type : "none" });
    void persist();
  } else sound.play("select");
  toast(result.message);
  sync();
  if (engineering.isOpen && focus) {
    const next = $(focus);
    if (next && !next.disabled) next.focus({ preventScroll: true });
    else {
      $("engineering-title").tabIndex = -1;
      $("engineering-title").focus({ preventScroll: true });
    }
  }
}
function pick(x, y) {
  if (!canBuild()) return;
  const m = G.mountAt(run, x, y);
  hover = { x, y };
  if (expand && !m) {
    const result = G.build(run, { kind: "expand", x, y, hullType: hullTool });
    if (result.ok) {
      selected = { x, y };
      engineering.event("expand");
      sound.play("build");
      analytics.track("orbital_engineering", { action: "expand", type: "none" });
      void persist();
    }
    toast(result.message);
    sync();
    return;
  }
  if (!m) {
    if (placing) toast("Choose an empty deck. Add more decks with Hull.");
    return;
  }
  selected = { x: m.x, y: m.y };
  if (!m.type && placing && !expand) {
    order({ kind: "mount", x: m.x, y: m.y, type: tool });
    return;
  }
  sound.play("select");
  engineering.open("inspect");
}
function armWeapon(id) {
  if (!canEngineer() || !run.unlocked.includes(id)) return;
  tool = id;
  tab = "weapons";
  expand = false;
  placing = true;
  engineering.close(false);
  sync();
  sound.play("select");
  $("field").focus({ preventScroll: true });
}
function endPlacement() {
  placing = false;
  expand = false;
  sync();
  $("field").focus({ preventScroll: true });
}
function startTutorial() {
  if (!canEngineer() && !(playing && run?.status === "dock" && !identityLoading && !resetting && !platformPaused)) return;
  closeModal(false);
  engineering.close(false);
  endPlacement();
  engineering.startTour();
}
function usePulse() {
  if (active() && battle.pulse()) {
    analytics.track("orbital_overdrive", {});
    sync();
  }
}
function toggleOverdrive() {
  if (!active()) return;
  if (battle.toggleOverdrive()) {
    analytics.track("orbital_thermal", { action: battle.thermal.enabled ? "enable" : "disable" });
    syncThermal();
  }
}
function summonSupport(id) {
  if (active() && battle.summonSupport(id)) {
    analytics.track("orbital_support", { ability: id });
    syncSupport();
  }
}
function syncSupport() {
  const panel = $("support-controls"), state = battle?.support.inspect(), live = playing && run?.status === "battle" && !battle?.ended, visible = live && Object.values(state?.abilities || {
}).some((a) => a.unlocked);
  panel.hidden = !visible;
  $("game").classList.toggle("has-support", !!visible);
  if (!visible) return;
  if (!panel.children.length) {
    panel.innerHTML = Object.entries(SUPPORT).map(([id, a]) => `<button data-support="${id}" style="--support:${a.color}" title="${a.name} (${a.key})"><span class="support-icon">${weaponIcon(a.icon)}</span><span><b>${a.short}</b><small></small></span><i></i></button>`).join("");
    for (const button of panel.querySelectorAll("button")) button.onclick = () => summonSupport(button.dataset.support);
  }
  for (const [id, a] of Object.entries(SUPPORT)) {
    const st = state.abilities[id], button = panel.querySelector(`[data-support="${id}"]`);
    button.disabled = !active() || !st.ready;
    button.classList.toggle("ready", st.ready);
    button.classList.toggle("deployed", st.active);
    const label = !st.unlocked ? "RESEARCH REQUIRED" : st.active ? id === "wing" ? state.fighters.length + " FIGHTERS ACTIVE" : id === "shield" ? "ACTIVE · " + Math.ceil(state.shield.time) + "s" : "WORKING · " + Math.ceil(state.crew.time) + "s" : st.remaining > 0 ? "RECHARGING " + duration(st.remaining) : id === "repair" && !st.ready ? "NO DAMAGE TO REPAIR" : a.key + " · READY";
    button.querySelector("small").textContent = label;
    button.querySelector("i").style.width = (st.unlocked ? Math.max(0, 1 - st.remaining / st.cooldown) * 100 : 0) + "%";
    button.setAttribute("aria-label", a.name + ", " + label);
  }
}
function rotateStation() {
  if (active() && battle.rotate()) {
    syncRotation();
  }
}
function syncRotation() {
  const button = $("rotate-button"), turn = battle?.rotation.inspect(), live = playing && run?.status === "battle" && !battle?.ended;
  button.hidden = !live;
  button.disabled = !active() || !!turn?.turning;
  button.classList.toggle("turning", !!turn?.turning);
  button.querySelector("small").textContent = turn?.turning ? turn.remaining.toFixed(1) + "s · WEAPONS ACTIVE" : "T · 4 SECOND TURN";
  button.querySelector("b").style.transform = `rotate(${(turn?.angle || 0) * 180 / Math.PI}deg)`;
  $("rotate-fill").style.width = (turn?.turning ? turn.progress * 100 : 0) + "%";
}
function syncThermal() {
  const state = battle?.thermal.inspect(), button = $("overdrive-toggle"), live = playing && run?.status === "battle" && !battle?.ended;
  button.hidden = !live;
  button.disabled = !active();
  button.setAttribute("aria-pressed", String(!!state?.enabled));
  button.classList.toggle("overheating", !!state && state.maxHeat >= 60);
  button.classList.toggle("burning", !!state?.fires);
  const boost = Math.round(((state?.boost || 1.5) - 1) * 100);
  const heat = Math.round(state?.maxHeat || 0), warning = state?.fires ? state.fires + " ON FIRE" : heat + "% HEAT";
  button.innerHTML = state?.enabled ? `OVERDRIVE ON <span>${warning} · O TO COOL</span>` : `OVERDRIVE <span>${heat ? "COOLING " + heat + "% · O TO BOOST" : "O · +" + boost + "% FIRE RATE"}</span>`;
  $("thermal-value").textContent = Math.round(state?.maxHeat || 0) + "%";
  $("thermal-fill").style.width = (state?.maxHeat || 0) + "%";
  $("thermal-label").textContent = state?.fires ? state.fires + " TURRET" + (state.fires === 1 ? "" : "S") + " ON FIRE" : state?.maxHeat >= 60 ? "IGNITION RISK" : state?.maxHeat > 0 ? state.enabled ? "WEAPONS HEATING" : "COOLING DOWN" : "WEAPONS COOL";
  $("thermal-note").textContent = state?.destroyed ? state.destroyed + " turret" + (state.destroyed === 1 ? "" : "s") + " destroyed. Replace empty mounts after this wave." : state?.fires ? "Fire damages the hull. Switch off and let suppression arrays work." : `Heat starts after ${battle?.thermal.settings.grace || 2.5}s. Holding Overdrive can ignite and destroy guns.`;
}
function setTab(value) {
  tab = value;
  engineering.open(value);
}
function sync() {
  const r = run || preview, isBattle = r.status === "battle", retryable = canRetryWave(), m = G.mountAt(r, selected?.x, selected?.y);
  $("game").classList.toggle("in-combat", isBattle && playing);
  $("wave").textContent = waveLabel(r.wave);
  $("wave").classList.toggle("compact-wave", r.wave >= 1e3);
  $("wave").parentElement.setAttribute("aria-label", `Wave ${fmt(r.wave)}${isEndless(r) ? ", endless mode" : ", of " + CAMPAIGN_WAVES}`);
  $("wave-max").textContent = isEndless(r) ? "∞" : String(CAMPAIGN_WAVES);
  $("hull-text").textContent = `${fmt(r.hull)} / ${G.maxHull(r)}`;
  $("hull-meter").style.width = r.hull / G.maxHull(r) * 100 + "%";
  $("hull-meter").style.background = r.hull < G.maxHull(r) * 0.3 ? "#ef8c7b" : "";
  $("planet-text").textContent = r.planet + "%";
  $("planet-meter").style.width = r.planet + "%";
  $("credits").textContent = fmt(r.credits);
  $("phase").textContent = isBattle ? "HOSTILES INBOUND" : retryable ? "DEFENSE LOST" : playing ? "ENGINEERING PHASE" : "STATION STANDBY";
  $("hardpoints").textContent = `${r.modules.filter((m2) => G.WEAPONS[m2.type]).length} weapons · ${r.modules.filter((m2) => G.WEAPONS[m2.type]).reduce((n,
 m2) => n + G.footprintSize(m2.type) ** 2, 0)} / ${r.modules.filter((m2) => m2.type !== "core" && G.hullSpec(m2).mount).length} slots`;
  $("power").textContent = r.modules.length + " hull sections";
  $("dock-title").textContent = isBattle ? "Combat command" : "Engineering bay";
  $("dock-status").textContent = isBattle ? "ENGAGED" : "DOCKED";
  $("combat-panel").hidden = !isBattle;
  $("start-button").disabled = identityLoading || resetting;
  $("start-endless").disabled = identityLoading || resetting;
  $("continue-button").hidden = !progress.run;
  $("continue-button").disabled = identityLoading || resetting;
  $("continue-button").firstChild.textContent = progress.run ? "RESUME · " + difficultyLevel(progress.run).name.toUpperCase() + " " : "RESUME DEFENSE ";
  $("weapon-list").innerHTML = Object.entries(G.WEAPONS).map(([id, w]) => {
    const locked = !r.unlocked.includes(id);
    return `<button class="weapon-card ${r.credits < G.mountCost(r, id) ? "unaffordable" : ""} ${id === tool && !locked && placing ? "selected" : ""} ${locked ? "locked" : ""}" style="--weapon:${w.color}" data-weapon="${id}" aria-pressed="${id === tool && !locked && placing}" ${!playing || isBattle ? "disabled" : ""} aria-label="${w.name}, ${locked ? "requires research" : G.mountCost(r,
 id) + " credits"}"><span class="weapon-icon">${weaponPortrait(id)}</span><span class="weapon-copy"><span class="weapon-name">${w.name}</span><span class="weapon-role">${G.footprintSize(id)}×${G.footprintSize(id)} · ${w.role}</span></span><span class="weapon-price">${locked ? "◇" : "◈ " + G.mountCost(r,
 id)}${locked ? "<small>RESEARCH</small>" : ""}</span></button>`;
  }).join("");
  for (const b of $("weapon-list").querySelectorAll("button")) b.onclick = () => {
    if (!canEngineer()) return;
    const id = b.dataset.weapon;
    if (!run.unlocked.includes(id)) {
      research(id);
      return;
    }
    armWeapon(id);
  };
  syncResearch();
  syncForceField();
  syncCampaign(r);
  syncReadiness(r);
  syncThermal();
  syncRotation();
  syncSupport();
  hullPalette($("hull-palette"), r, hullTool, canEngineer(), (type) => {
    if (!canEngineer()) return;
    hullTool = type;
    sync();
    $("hull-palette").querySelector(`[data-hull-type="${type}"]`).focus({ preventScroll: true });
  });
  $("hull-description").textContent = G.HULL_TYPES[hullTool].description;
  $("ship-view").hidden = !playing;
  syncView();
  $("expand-cost").textContent = r.modules.length >= G.MAX_SECTIONS ? "CAPACITY REACHED" : "◈ " + G.expansionCost(r, hullTool);
  $("expand-button").classList.toggle("selected", expand);
  $("expand-button").disabled = !playing || !expand && (r.modules.length >= G.MAX_SECTIONS || r.credits < G.expansionCost(r, hullTool));
  $("repair-cost").textContent = r.hull === G.maxHull(r) ? "HULL INTACT" : "+" + Math.min(120, G.maxHull(r) - r.hull) + " HULL · ◈ " + G.repairCost(r);
  $("repair-button").disabled = !playing || r.hull === G.maxHull(r);
  $("planet-button").disabled = !playing || r.planet === 100;
  if (engineering.view !== "inspect") $("selection-panel").innerHTML = "";
  else if (m?.type && G.WEAPONS[m.type]) {
    const w = G.turretStats(m, r);
    $("selection-panel").innerHTML = `<div class="inspect-portrait">${weaponPortrait(m.type)}</div><span class="eyebrow">HARDPOINT ${m.x}, ${m.y} · LEVEL ${m.level} / 3 · ${G.footprintSize(m.type)}×${G.footprintSize(m.type)}</span><h3>${w.name}</h3><p>${w.repair ? Math.round(w.repair / w.rate) + " HULL / SEC" : w.cooling ? Math.round(w.cooling) + " COOLING / SEC · " + w.targets + " TARGETS" : Math.round(G.fleetStats(r).weapons.find((w2) => w2.key === m.x + "," + m.y)?.dps || 0) + " DPS"} · ${w.repair ? "Station-wide repair" : w.range + " range"} · ${w.description}</p><div class="selection-actions"><button id="upgrade-button" ${m.level === 3 || r.credits < G.upgradeCost(m) ? "disabled" : ""}>${m.level === 3 ? "MAX LEVEL" : "UPGRADE · ◈ " + G.upgradeCost(m)}</button><button id="sell-button">SALVAGE</button></div><button id="target-button" class="target-button" ${w.repair || w.cooling ? "disabled" : ""}>Target priority <span>${{
 first: "CLOSEST TO PLANET", strong: "STRONGEST", weak: "WEAKEST" }[m.aim]} ↻</span></button>`;
    $("upgrade-button").onclick = () => order({ kind: "upgrade", ...selected });
    $("sell-button").onclick = () => order({ kind: "sell", ...selected });
    $("target-button").onclick = () => {
      if (!canEngineer()) return;
      const aims = ["first", "strong", "weak"];
      m.aim = aims[(aims.indexOf(m.aim) + 1) % 3];
      void persist();
      sync();
      $("target-button").focus({ preventScroll: true });
    };
  } else if (m?.type === "core") $("selection-panel").innerHTML = '<span class="eyebrow">COMMAND CORE</span><h3>Home is behind you.</h3><p>The core anchors every hull section. Build connected hardpoints around it to grow your station. Capital weapons require a 2×2, 3×3 or 4×4 empty square, selected at its top-left corner. The core cannot be covered.</p>';
  else if (m && !m.type) {
    hullSelection($("selection-panel"), r, m, hullTool, order);
    const chooser = document.createElement("div");
    chooser.id = "refit-palette";
    chooser.className = "hull-palette";
    $("selection-panel").querySelector(".hull-refit").before(chooser);
    hullPalette(chooser, r, hullTool, canEngineer(), (type) => {
      if (!canEngineer()) return;
      hullTool = type;
      sync();
      $("refit-palette").querySelector(`[data-hull-type="${type}"]`).focus({ preventScroll: true });
    });
    if (G.hullSpec(m).mount) {
      const build = document.createElement("button");
      build.id = "inspect-build";
      build.className = "primary";
      build.textContent = "BUILD A TURRET HERE →";
      build.onclick = () => setTab("weapons");
      $("selection-panel").prepend(build);
    }
  } else $("selection-panel").innerHTML = `<span class="eyebrow">${expand ? "HULL EXPANSION" : "SELECTED BLUEPRINT"}</span><h3>${expand ? G.HULL_TYPES[hullTool].name : G.WEAPONS[tool].name}</h3><p>${expand ? G.HULL_TYPES[hullTool].description + " Adds " + G.HULL_TYPES[hullTool].hp + " hull. Tap a highlighted + socket. Select an existing empty section to convert it or salvage it." : G.WEAPONS[tool].description + (G.footprintSize(tool) > 1 ? " Select the TOP-LEFT corner of " + G.footprintSize(tool) + "×" + G.footprintSize(tool) + " empty built hull sections." : "")}</p>`;
  $("intel-label").textContent = isBattle ? "CURRENT WAVE INTEL" : "NEXT WAVE INTEL";
  $("intel-wave").textContent = waveLabel(r.wave);
  $("intel-wave").title = "Wave " + fmt(r.wave);
  $("forecast").innerHTML = Object.entries(G.forecast(isBattle && battle ? battle.plan : r)).map(([id, n]) => `<button class="enemy-chip ${G.ENEMIES[id].boss ? "boss" : ""}" data-enemy="${id}" aria-label="Inspect ${G.ENEMIES[id].name}">${G.ENEMIES[id].name} ×${n}</button>`).join("");
  for (const chip of $("forecast").querySelectorAll("[data-enemy]")) chip.onclick = () => threats(chip.dataset.enemy);
  $("remaining").textContent = battle ? battle.enemies.length + battle.plan.length - battle.spawned : 0;
  $("score").textContent = fmt(r.score);
  $("pulse-button").disabled = !battle?.emp || !active();
  $("pulse-button").innerHTML = battle?.emp ? `⚡ EMP SURGE <span>SPACE · ${battle.emp} CHARGE${battle.emp === 1 ? "" : "S"} LEFT</span>` : "EMP SURGE SPENT <span>RECHARGES NEXT WAVE</span>";
  $("pulse-description").textContent = `Clears enemy shots and mines, interrupts charged attacks, exposes Wraiths, and boosts fire rate for ${hasTech(battle?.techRun || r,
 "overcharge") ? 9 : 6} seconds.`;
  $("launch-button").disabled = !playing || identityLoading || resetting || !isBattle && r.status !== "dock" && !retryable;
  $("launch-button").innerHTML = retryable ? `RETRY WAVE ${waveLabel(r.wave)} <span>↶</span>` : isBattle ? `${paused ? "RESUME DEFENSE" : "PAUSE DEFENSE"} <span>${paused ? "▷" : "Ⅱ"}</span>` : `LAUNCH WAVE ${waveLabel(r.wave)} <span>→</span>`;
  $("launch-button").setAttribute("aria-label", retryable ? "Retry wave " + fmt(r.wave) : isBattle ? paused ? "Resume defense" : "Pause defense" : "Launch wave " + fmt(r.wave));
  $("launch-note").textContent = !playing ? "Start your defense to enter the shipyard." : retryable ? "Return to the wave-start shipyard. Repair and refit before launching." : isBattle ? "All turrets fire automatically. T rotates the station. O toggles Overdrive. Space fires EMP Surge." : r.wave === 1 ? "Two cannons ready. Refit, research, then launch." : `Wave ${waveLabel(r.cleared)} cleared. Refit before the next assault.`;
  $("speed-button").textContent = speed + "× SPEED";
  $("sound-button").textContent = sound.settings.muted ? "SOUND OFF" : "SOUND ON";
  $("sound-button").setAttribute("aria-label", sound.settings.muted ? "Unmute audio" : "Mute audio");
  engineering.sync();
}
function openModal(title, html, kind) {
  engineering.close(false);
  clearGesture();
  if (run?.status === "battle") void persist();
  storyReturn = null;
  for (const name of ["research", "threat", "campaign", "story", "endless"]) $("modal").classList.toggle(name + "-modal", kind === ({ threat: "threats" }[name] || name));
  if (!$("modal").open) lastFocus = document.activeElement;
  $("modal-title").textContent = title;
  $("modal-body").innerHTML = html;
  modalKind = kind;
  if (!$("modal").open) $("modal").showModal();
  $("modal").querySelector(".modal-scroll").scrollTop = 0;
  sound.update(false);
  engineering.event("open:" + kind);
  engineering.refreshTour();
}
function closeModal(follow = true) {
  const after = follow ? storyReturn : null;
  storyReturn = null;
  audioPreviewUntil = 0;
  $("modal").classList.remove("research-modal", "threat-modal", "campaign-modal", "story-modal", "endless-modal");
  if ($("modal").open) $("modal").close();
  modalKind = "";
  if (after) after();
  engineering.refreshTour();
}
$("modal").addEventListener("cancel", (event) => {
  event.preventDefault();
  closeModal();
});
$("modal").addEventListener("close", () => {
  if ($("modal").open) return;
  modalKind = "";
  $("modal").classList.remove("research-modal", "threat-modal", "campaign-modal", "story-modal", "endless-modal");
  audioPreviewUntil = 0;
  if (!engineering.isOpen) lastFocus?.isConnected && lastFocus.focus();
  sync();
});
function syncCampaign(r) {
  const level = levelForWave(r.wave), progress2 = campaignProgress(r), assault = assaultFor(r);
  $("campaign-button").style.setProperty("--mission", progress2.endless ? assault?.color || "#8fe3f1" : level?.color || EPILOGUE.color);
  $("campaign-level").textContent = progress2.endless ? "∞ ENDLESS WATCH" : progress2.completed === LEVELS.length ? "CAMPAIGN COMPLETE" : `LEVEL ${String(level.number).padStart(2,
 "0")} / ${String(LEVELS.length).padStart(2, "0")}`;
  $("campaign-name").textContent = progress2.endless ? assault?.name || "The watch begins" : level?.name || "Aegis stands";
  $("campaign-button").setAttribute("aria-label", `Open ${progress2.endless ? "endless intel" : "campaign map"} · ${$("campaign-level").textContent} · ${$("campaign-name").textContent}`);
  $("sector-location").textContent = progress2.endless ? "AEGIS / ENDLESS WATCH" : level?.location.toUpperCase() || "AEGIS";
  $("campaign-button").disabled = identityLoading || resetting;
}
function endlessIntel() {
  if (identityLoading || resetting || platformPaused) return;
  const r = run || progress.run;
  if (!r) return;
  openModal("The watch continues", "", "endless");
  createEndlessView($("modal-body"), r, battle?.difficulty || G.waveDifficulty(r), { onClose: closeModal, onCampaign: campaign });
}
function campaign() {
  if (identityLoading || resetting || platformPaused) return;
  openModal("Operation First Light", "", "campaign");
  createCampaignMap($("modal-body"), run || progress.run, { onStory: (level) => briefing(level, campaign, true), onClose: closeModal });
}
function briefing(level, after = null, replay = false) {
  openModal(level.title, "", "story");
  storyReturn = after;
  createStory($("modal-body"), level, { onDone: closeModal, onAdvance: () => sound.play("select"), replay });
  sound.update(foreground() && !platformPaused && !identityLoading && !resetting, false, { mode: "story", wave: run?.wave || 1 });
  sound.play("select");
  $("story-next").focus({ preventScroll: true });
}
function syncReadiness(r) {
  const locked = r.status === "battle" && battle, d = locked ? battle.difficulty : G.waveDifficulty(r), fleet = d.fleet;
  $("fleet-dps").textContent = fmt(Math.round(fleet.sustainedDps));
  $("fleet-impact").textContent = fmt(Math.round(fleet.effectiveDps));
  $("wave-pressure").textContent = d.adaptation >= 2.8 ? "EXTREME" : d.adaptation >= 1.8 ? "HEAVY" : d.adaptation >= 1.2 ? "REINFORCED" : "STANDARD";
  $("wave-pressure").dataset.severity = d.adaptation >= 1.8 ? "high" : "normal";
  const warnings = [];
  if (fleet.effectiveDps < d.expectedDps * 0.75) warnings.push("Firepower below sector baseline.");
  if (r.hull < G.maxHull(r) * 0.45) warnings.push("Hull critical: repair before launch.");
  if (r.planet < 35) warnings.push("Planet shield critical.");
  $("readiness-note").textContent = `${DIFFICULTY_LEVELS[d.level].name} · ${Math.round(d.healthModifier * 100)}% enemy health. ` + (locked ? "Threat locked at launch. New research applies next wave." : warnings.join(" ") || "Stronger fleets draw a larger assault. Upgrade, cover the lanes and keep your hull ready.") + (d.hullPressure > 1 ? ` Large station: ×${d.hullPressure.toFixed(2)} incoming hull damage.` : "");
  $("readiness-note").classList.toggle("warning", !locked && warnings.length > 0);
}
function syncSystems() {
  const s = battle?.systems, items = [];
  if (s) {
    if (s.barrierMax) items.push(["BARRIER", `${Math.ceil(battle.barrier)} / ${s.barrierMax}`]);
    if (s.has("phoenix")) items.push(["PHOENIX", s.phoenixUsed ? "SPENT" : "ARMED"]);
    if (s.has("sanctuary")) items.push(["SANCTUARY", s.veilUsed ? "SPENT" : "READY"]);
    if (s.has("uplink")) items.push(["UPLINK", s.uplinkUsed ? "CHARGE EARNED" : `${Math.min(24, run.kills - battle.startKills)} / 24 KILLS`]);
  }
  const node = $("system-status");
  node.innerHTML = items.map(([label, value]) => `<div><span>${label}</span><b>${value}</b></div>`).join("");
  node.hidden = !items.length;
}
function syncResearch() {
  syncSystems();
  const r = run || preview, job = r.research.active;
  $("research-button").disabled = !playing || identityLoading || resetting;
  $("research-status").textContent = job ? `${TECH[job.id].name} · ${duration(job.remaining / researchRate(r))}` : `${r.research.completed.length} / ${TECHNOLOGIES.length} technologies · lab idle`;
  $("research-fill").style.width = job ? (1 - job.remaining / TECH[job.id].duration) * 100 + "%" : "0%";
  $("research-button").classList.toggle("working", !!job);
}
function research(initial) {
  if (!playing || !run || identityLoading || resetting || platformPaused) return;
  openModal("Technology atlas", "", "research");
  createResearchView($("modal-body"), { getRun: () => run, initial, onClose: closeModal, onOrder: (action) => {
    if (!playing || !["dock", "battle"].includes(run.status) || identityLoading || resetting || platformPaused) return;
    const result = G.build(run, action);
    if (result.ok) {
      if (action.kind === "research") engineering.event("research");
      const t = TECH[action.id];
      analytics.track("orbital_research", { action: action.kind === "research" ? "start" : "cancel", branch: t.branch, technology: t.id });
      sound.play("build");
      void persist();
      sync();
    }
    toast(result.message);
  } });
  engineering.refreshTour();
}
function menu() {
  openModal("Command deck", `<div class="menu-grid"><button class="primary" id="resume-menu">${playing ? "RETURN TO STATION" : "BACK"} <span>→</span></button><button id="campaign-menu">${isEndless(run) ? "Endless Watch intel" : "Campaign & transmissions"} <span>↗</span></button><button id="settings-menu">Sound & graphics <span>↗</span></button><button id="threats-menu">Threat archive <span>↗</span></button><button id="tour-menu" ${!playing || run?.status !== "dock" ? "disabled" : ""}>Replay guided start <span>↗</span></button><button id="manual-menu">Field manual <span>↗</span></button><button id="scores-menu">Defense rankings <span>↗</span></button>${playing ? '<button id="title-menu">Save & return to title <span>↗</span></button>' : ""}</div><p class="tiny">${difficultyLevel(run || progress.run).name} difficulty · ${Math.round(difficultyLevel(run || progress.run).health * 100)}% enemy health. Your station, purchases and wave-entry checkpoint save automatically. Closing during combat or after defeat restores that wave's shipyard checkpoint.</p>`,
 "menu");
  $("resume-menu").onclick = () => {
    paused = false;
    closeModal();
    sync();
  };
  $("campaign-menu").onclick = () => isEndless(run) ? endlessIntel() : campaign();
  $("settings-menu").onclick = settings;
  $("tour-menu").onclick = startTutorial;
  $("manual-menu").onclick = help;
  $("threats-menu").onclick = () => threats();
  $("scores-menu").onclick = () => {
    if (rankings) {
      closeModal();
      rankings.open("orbital-bastion", $("menu-button"));
    } else toast("Rankings need the shared arcade service.");
  };
  if ($("title-menu")) $("title-menu").onclick = () => {
    checkpoint();
    void persist();
    playing = false;
    paused = false;
    battle = null;
    run = null;
    engineering.stopTour();
    placing = false;
    expand = false;
    closeModal();
    $("welcome").hidden = false;
    sync();
  };
}
function threats(initial = "incoming") {
  openModal("Threat archive", "", "threats");
  createThreatArchive($("modal-body"), run || preview, initial, battle?.plan);
}
function settings() {
  analytics.track("feature_used", { feature: "settings" });
  openModal("Sound & graphics", `<p>Eight original sector themes evolve through ambient passages, battle rhythms and boss layers. Weapons have distinct stereo effects; critical cues briefly soften the music.</p><label class="settings-row">Mute all audio<input id="setting-muted" type="checkbox" ${sound.settings.muted ? "checked" : ""}></label><label class="settings-row">Music<input id="setting-music" type="range" min="0" max="100" value="${sound.settings.music * 100}"></label><label class="settings-row">Sound effects<input id="setting-effects" type="range" min="0" max="100" value="${sound.settings.effects * 100}"></label><h3 class="settings-divider">Visual presentation</h3><label class="settings-row">Effects quality<select id="setting-quality"><option value="auto" ${renderer.graphics.settings.quality === "auto" ? "selected" : ""}>Automatic</option><option value="high" ${renderer.graphics.settings.quality === "high" ? "selected" : ""}>High</option><option value="performance" ${renderer.graphics.settings.quality === "performance" ? "selected" : ""}>Performance</option></select></label><label class="settings-row">Cinematic motion<input id="setting-motion" type="checkbox" ${renderer.graphics.settings.motion ? "checked" : ""}></label><p class="tiny">Automatic adjusts effects for phones. Cinematic motion adds launch movement, impact shake and a slowly drifting planet. Reduced-motion preferences keep these still.</p><p class="tiny">Preferences stay on this device, including after a p${
""}rogress reset. Audio is silent in the background and during account menus.</p><button id="preview-audio">PREVIEW SOUND MIX</button><p id="audio-note" role="status"></p>`,
 "settings");
  $("setting-quality").onchange = (e) => renderer.setGraphics("quality", e.target.value);
  $("setting-motion").onchange = (e) => renderer.setGraphics("motion", e.target.checked);
  $("setting-muted").onchange = (e) => {
    sound.set("muted", e.target.checked);
    sync();
  };
  for (const k of ["music", "effects"]) $("setting-" + k).oninput = (e) => sound.set(k, e.target.value / 100);
  $("preview-audio").onclick = async () => {
    audioPreviewUntil = performance.now() + 3500;
    sound.update(true);
    await sound.unlock();
    sound.play("complete");
    $("audio-note").textContent = sound.settings.muted ? "Muted. Unmute above to hear the mix." : "Playing music and a wave-complete cue.";
  };
}
function help() {
  openModal("The field manual", `<button id="manual-tour" class="primary" ${!playing || run?.status !== "dock" ? "disabled" : ""}>REPLAY GUIDED START <span>→</span></button><p class="tiny">Available between waves. The tour is skippable; it never resets or grants resources.</p><div class="help-row"><span>01</span><p><b>Build your station.</b> Open Build, choose a weapon and tap an empty hardpoint. Done exits placement. Tap an installed turret to open its upgrade controls. Hull → choose a section → Place Hull adds connected sections in any direction, up to 1,024. Weapon decks add 32 hull and a hardpoint. Scaffolding costs 35% of a deck, adds 8 hull and connects wings without supporting weapons. Armored decks cost 180% and add 64 hull plus a hardpoint. Empty sections can be converted in place; a 65% trade-in is capped by the original section investment. All tiles beneath a capital weapon must be weapon or armored decks. Drag the battlefield to pan, scroll or pinch to zoom, and use Fit Ship to see the whole hull. Battles start in a closer Combat view. Overview shows the entire battlefield; Combat View or 0 returns to the action. Edge arrows count enemies outside the view. Long wings may extend offscreen in Combat view; pan to inspect them or choose Overview. Long wings, branches, rings and asymmetric layouts are supported. Larger ships spread enemy approach lanes across their forward decks; weapon range and placement still matter. Mount position changes weapon coverage. Gold ring${
""}s show selected weapon range.</p></div><div class="help-row"><span>02</span><p><b>Earn and improve.</b> Choose Easy (50% enemy health), Normal (100%) or Hard (130%) when starting a campaign or Endless Watch. The choice stays with that defense, including bosses and reinforcements. Existing saves use Normal. Enemy fleets scale to your installed weapons, upgrades and completed combat research at launch. More firepower attracts reinforcements and tougher hulls, but upgrades outpace this response. Every sector has a minimum threat: neglecting weapons or hull repairs can cost the defense. DPS is estimated and includes a modest allowance for safe Overdrive bursts; placement, armor and target priorities still matter. Kills award salvage automatically. Clear waves for a stipend and a bonus if the planet takes no damage. Select a mounted turret to upgrade it twice, change target priority or salvage it for 65%.</p></div><div class="help-row"><span>03</span><p><b>Match the threat.</b> Flak handles swarms. Railguns pierce armor. Cryo buys time. Missiles track distant ships. Prism lances burn through shields. Open the Technology atlas to research 88 technologies across four branches. Drones pursue ships, Tesla arcs jump between enemies, gravity wells pull fleets together, interceptors erase hostile fire and nanites repair your hull. Start or cancel a research project at the dock or during a wave, using available salvage credits. Research takes combat time; prerequisites must be complete${
""}. The atlas pauses combat while you choose. Research purchases and refunds are kept when retrying or reloading. Progress is saved every five seconds and when you pause. New combat upgrades activate next wave.</p></div><div class="help-row"><span>04</span><p><b>Call for support.</b> Research Valkyrie flight, Emergency repair crew and Bulwark projector in the atlas. Q launches fighters with their own hull: lost fighters stay lost. E sends service drones to cool and extinguish weapons, clear jams and repair hull. Battlefield reconstruction lets them rebuild one burned-out gun at level 1. F deploys a brief, finite shield for the station. Each ability has a long combat cooldown that carries between waves and pauses in menus. Surviving auxiliaries return to the ship at docking.<br><br><b>Turn your defenses.</b> Press T or tap Rotate 180° during a wave. The station turns over four active seconds while guns keep firing and enemies keep attacking. Turn again after it finishes; there is no charge cost. Mounted guns and hit positions follow the hull. Pausing stops the turn; the ship returns to its docking orientation after the wave.<br><br><b>Your automatic force field.</b> Every wave starts with a two-hit field around the station. The first hit cracks it; the second shatters it. Four active seconds without another station hit fully restore it, even at 2× speed. Hits during recharge restart the timer. The field does not protect the planet or stop Overdrive fire damage. Researched bar${
""}riers and Bulwark provide additional protection.<br><br><b>Protect both lifelines.</b> Enemies that hit the station damage hull. Ships slipping past damage the planet. Repair both between waves. Every fifth wave brings a capital ship: eight different bosses, from the Iron Dreadnought to the Crown of Silence. Each changes tactics below half hull. Operation First Light has eight levels of five waves, each ending with one of these capital ships. A short transmission opens between levels. Your station and research carry forward; the campaign map lets you reread unlocked scenes. Clear wave 40 to save Aegis, then keep your station in Endless Watch. Or start Endless Watch directly from the title. It has no final wave: defenses and research carry forward, the shipyard opens after every victory, and enemy doctrines rotate beyond wave 40. Endless runs started from the title do not unlock campaign transmissions.</p></div><div class="help-row"><span>05</span><p><b>Overdrive and EMP Surge.</b> Press O or use the Overdrive toggle for 50% faster guns (65% with couplers). After 2.5 seconds, weapons redden, smoke, ignite and can explode. Risk rises exponentially while you keep pushing; switching off visibly cools the guns. Fires damage hull and destroyed turrets must be replaced after the wave. Suppression arrays cool nearby guns and put out fires; their upgrades add targets. Heat and fires pause with combat. The separate EMP Surge is charge-limited: Once per wave, clear enemy projectiles,${
""} damage and slow the entire fleet, interrupt charged attacks, expose cloaked Wraiths, and boost turret fire for six seconds. Use it when your defenses are overwhelmed.</p></div><button id="open-threats" class="primary">OPEN THREAT ARCHIVE <span>↗</span></button><h3>At your command</h3><p><span class="key">+/−</span> Zoom · <span class="key">0</span> Reset ship / combat view<br><span class="key">Arrows</span> Select ship socket · <span class="key">Enter</span> Place blueprint / inspect<br><span class="key">1–6</span> Choose unlocked weapon · <span class="key">U</span> Upgrade<br><span class="key">R</span> Research · <span class="key">B</span> Hull workbench · <span class="key">Space</span> Launch / EMP Surge<br><span class="key">O</span> Toggle risky Overdrive · <span class="key">T</span> Rotate 180°<br><span class="key">Q</span> Fighters · <span class="key">E</span> Repair crew · <span class="key">F</span> Shield<br><span class="key">P</span> Pause · <span class="key">Esc</span> Cancel placement / menu · <span class="key">M</span> Mute</p><p class="tiny">The station is stationary. Turrets aim and shoot automatically. Touch and mouse have the same building controls. After defeat, Retry Wave restores the wave-start shipyard so you can repair and refit. Pre-wave hull, planet shield, loadout and support cooldowns return; research progress, purchases and refunds are kept. Remaining credits roll back after accounting for research spending. Unspent salvage and kills from the fail${
""}ed attempt are rolled back. The same checkpoint survives reloads. Signed-in best scores are recorded automatically.</p>`, "help");
  $("manual-tour").onclick = startTutorial;
  $("open-threats").onclick = () => threats("all");
}
function syncForceField() {
  const state = battle && ["battle", "lost"].includes(run?.status) ? battle.forceField.inspect() : { charges: 2, remaining: 0, progress: 1 },
 node = $("force-field-status");
  node.dataset.charges = state.charges;
  node.style.setProperty("--charge", state.progress * 100 + "%");
  $("force-field-label").textContent = state.charges === 2 ? "FIELD 2/2" : state.charges === 1 ? "FIELD 1/2" : `OFF · ${state.remaining.toFixed(1)}s`;
  node.setAttribute("aria-label", `Force field: ${state.charges} of 2 hits remaining${state.charges < 2 ? `, recharges after ${state.remaining.toFixed(1)} seconds without a station hit` : ""}`);
  node.title = "Blocks two station hits. Restores after four active seconds without another hit.";
  [...node.querySelectorAll(".field-pips i")].forEach((pip, i) => pip.classList.toggle("spent", i >= state.charges));
}
function retryWave() {
  if (identityLoading || resetting || platformPaused || !canRetryWave()) return;
  const restored = waveCheckpoint(run, entry);
  checkpoint();
  engineering.stopTour();
  engineering.close(false);
  clearGesture();
  run = restored;
  battle = null;
  entry = null;
  playing = true;
  paused = false;
  placing = false;
  expand = false;
  selected = { x: 0, y: -1 };
  hover = { ...selected };
  tool = "pulse";
  tab = "weapons";
  hullTool = "deck";
  renderer.camera.reset();
  lastFocus = $("field");
  closeModal(false);
  $("welcome").hidden = true;
  void persist();
  sync();
  toast(`Wave ${waveLabel(run.wave)} restored. Repair, refit, then launch when ready.`);
  $("field").focus({ preventScroll: true });
}
function results() {
  checkpoint();
  const win = run.status === "won", retryable = canRetryWave();
  const newDefense = `<div id="retry-difficulty">${difficultyPicker(run.difficulty, "retry-game-difficulty")}</div><button id="new-button" ${win || retryable ? "" : 'class="primary"'}>BUILD A NEW BASTION <span>→</span></button>`;
  const recovery = retryable ? `<section class="wave-recovery"><span class="eyebrow">WAVE ${waveLabel(run.wave)} CHECKPOINT READY · ${difficultyLevel(run).name.toUpperCase()}</span><button class="primary" id="retry-wave">RETRY WAVE ${waveLabel(run.wave)} <span aria-hidden="true">↶</span></button><p>Return to engineering with your pre-wave ship, hull, planet shield and support cooldowns. Repair or change your loadout before relaunching. Research progress, purchases and refunds are kept.</p><small>Unspent salvage, score gains, kills and damage from this attempt are rolled back. Your best score is retained.</small></section>` : win ? "" : '<p class="tiny">This older defeat has no wave-start checkpoint. Build a new bastion to continue; future waves can be retried.</p>';
  openModal(win ? "Aegis still stands." : "The line has fallen.", `<span class="eyebrow">${win ? "DEFENSE SUCCESSFUL" : "FLIGHT LOG RECOVERED"}</span><p>${win ? "Your station held against the armada. The homeworld gets another dawn." : run.planet <= 0 ? "The fleet broke through to the homeworld. Wider coverage and crowd control can catch the next assault." : "The station hull gave way. Repair between waves and prioritize ranged attackers before they wear you down."}</p>${recovery}<div class="result-stats"><div><span class="eyebrow">${retryable ? "ATTEMPT SCORE" : "SCORE"}</span><strong>${fmt(run.score)}</strong></div><div><span class="eyebrow">WAVES</span><strong>${run.cleared}</strong></div><div><span class="eyebrow">KILLS</span><strong>${fmt(run.kills)}</strong></div></div><div class="menu-grid">${win ? '<button class="primary" id="endless-button">KEEP THE WATCH · ENDLESS <span>→</span></button><button id="results-campaign">CAMPAIGN & EPILOGUE <span>↗</span></button>' : ""}${retryable ? `<details class="restart-options"><summary>Start a new defense instead</summary>${newDefense}</details>` : newDefense}<button id="back-title">RETURN TO TITLE <span>↗</span></button></div>`,
 "results");
  if ($("retry-wave")) {
    $("retry-wave").onclick = retryWave;
    $("retry-wave").focus({ preventScroll: true });
  }
  if ($("results-campaign")) $("results-campaign").onclick = campaign;
  $("new-button").onclick = () => fresh(isEndless(run) ? "endless" : "campaign", chosenDifficulty("retry-difficulty"));
  $("back-title").onclick = () => {
    checkpoint();
    void persist();
    playing = false;
    battle = null;
    run = null;
    entry = null;
    engineering.stopTour();
    placing = false;
    expand = false;
    closeModal();
    $("welcome").hidden = false;
    sync();
  };
  if ($("endless-button")) $("endless-button").onclick = () => {
    checkpoint();
    run.status = "dock";
    run.wave++;
    battle = null;
    entry = null;
    analytics.start("endless");
    closeModal();
    void persist();
    sync();
  };
}
function finishWave() {
  checkpoint();
  const scene = interludeAfterWave(run);
  if (run.status === "lost" || run.status === "won") {
    if (run.status === "won" || !canRetryWave()) analytics.end(run.status === "won" ? "won" : "lost", run.score);
    void persist();
    if (scene) briefing(scene, results);
    else results();
  } else {
    analytics.track("orbital_wave", { wave: run.cleared });
    toast(`WAVE ${run.cleared} SECURED · +${battle.reward} credits. Engineering bay open.`);
    battle = null;
    void persist();
    sync();
    if (scene) briefing(scene);
  }
}
function difficultyPicker(selected2, name) {
  return `<fieldset class="difficulty-picker"><legend>NEW GAME DIFFICULTY</legend><div>${Object.entries(DIFFICULTY_LEVELS).map(([id, level]) => `<label><input type="radio" name="${name}" value="${id}" ${id === selected2 ? "checked" : ""}><span><b>${level.name}</b><small>${Math.round(level.health * 100)}% HP</small></span></label>`).join("")}</div><p>Enemy health · includes bosses</p></fieldset>`;
}
function chosenDifficulty(id) {
  return $(id).querySelector("input:checked")?.value || "normal";
}
$("new-difficulty").innerHTML = difficultyPicker("normal", "new-game-difficulty");
function startNew(mode) {
  if (identityLoading || resetting) return;
  const difficulty = chosenDifficulty("new-difficulty");
  if (progress.run && progress.run.status === "dock") {
    openModal("Begin a new defense?", `<p>This replaces your current station and credits with a new ${mode === "endless" ? "Endless Watch" : "campaign"} run on <b>${DIFFICULTY_LEVELS[difficulty].name}</b>. Your best defense records stay.</p><div class="menu-grid"><button class="primary" id="confirm-new">BUILD A NEW BASTION <span>→</span></button><button id="cancel-new">KEEP MY STATION</button></div>`,
 "new");
    $("confirm-new").onclick = () => fresh(mode, difficulty);
    $("cancel-new").onclick = closeModal;
  } else fresh(mode, difficulty);
}
$("start-button").onclick = () => startNew("campaign");
$("start-endless").onclick = () => startNew("endless");
$("continue-button").onclick = resume;
$("launch-button").onclick = () => {
  if (run?.status === "battle") {
    paused = !paused;
    if (paused) void persist();
    sync();
  } else if (canRetryWave()) retryWave();
  else startWave();
};
$("campaign-button").onclick = () => isEndless(run || progress.run) ? endlessIntel() : campaign();
$("research-button").onclick = () => research();
$("weapons-tab").onclick = () => setTab("weapons");
$("hull-tab").onclick = () => setTab("hull");
$("expand-button").onclick = () => {
  if (!canEngineer()) return;
  expand = true;
  placing = false;
  engineering.close(false);
  sync();
  $("field").focus({ preventScroll: true });
};
$("repair-tab").onclick = () => engineering.open("repair");
$("intel-tab").onclick = () => engineering.open("intel");
$("placement-done").onclick = endPlacement;
$("placement-change").onclick = () => setTab(expand ? "hull" : "weapons");
$("repair-button").onclick = () => order({ kind: "repair" });
$("planet-button").onclick = () => order({ kind: "planet" });
$("pulse-button").onclick = usePulse;
$("overdrive-toggle").onclick = toggleOverdrive;
$("rotate-button").onclick = rotateStation;
$("title-settings").onclick = settings;
$("menu-button").onclick = menu;
$("help-button").onclick = help;
$("threat-button").onclick = () => threats();
$("modal-close").onclick = closeModal;
$("sound-button").onclick = () => {
  sound.set("muted", !sound.settings.muted);
  sync();
};
$("speed-button").onclick = () => {
  speed = speed === 1 ? 2 : 1;
  sync();
};
$("fullscreen-button").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else toast("Fullscreen is unavailable in this browser.");
  } catch {
    toast("Fullscreen is unavailable in this browser.");
  }
};
function syncView() {
  const fit = $("ship-fit"), close = battle && (renderer.camera.manual || renderer.camera.overview);
  fit.textContent = battle ? close ? "COMBAT VIEW" : "OVERVIEW" : "FIT SHIP";
  fit.title = battle ? close ? "Return to close combat view (0)" : "Show the entire battlefield" : "Fit ship (0)";
  $("ship-zoom").textContent = Math.round(renderer.scale * 100) + "%";
}
const canView = () => playing && !identityLoading && !resetting && !platformPaused && !$("modal").open && !engineering.isOpen;
const clearGesture = bindShipControls($("field"), { camera: renderer.camera, canUse: canView, canBuild, pick: (x, y) => {
  const p = renderer.grid(x, y);
  pick(p.x, p.y);
}, hover: (x, y) => {
  if (canBuild()) hover = renderer.grid(x, y);
} });
$("ship-zoom-in").onclick = () => {
  if (canView()) renderer.camera.zoom(1.35);
};
$("ship-zoom-out").onclick = () => {
  if (canView()) renderer.camera.zoom(1 / 1.35);
};
$("ship-fit").onclick = () => {
  if (canView()) {
    if (battle) renderer.camera.toggleOverview();
    else renderer.camera.reset();
    syncView();
  }
};
document.addEventListener("pointerdown", () => void sound.unlock(), { capture: true });
document.addEventListener("keydown", (e) => {
  void sound.unlock();
  if (e.target.matches("input,textarea,select") || $("modal").open || engineering.isOpen || platformPaused || identityLoading || resetting) return;
  if (e.key === "Escape") {
    e.preventDefault();
    if (placing || expand) endPlacement();
    else menu();
    return;
  }
  if (e.key.toLowerCase() === "m") {
    sound.set("muted", !sound.settings.muted);
    sync();
    return;
  }
  if (!playing) return;
  if (["+", "=", "-", "0"].includes(e.key)) {
    e.preventDefault();
    if (e.key === "0") renderer.camera.reset();
    else renderer.camera.zoom(e.key === "-" ? 1 / 1.2 : 1.2);
    return;
  }
  const summonKey = { q: "wing", e: "repair", f: "shield" }[e.key.toLowerCase()];
  if (summonKey) {
    e.preventDefault();
    if (!e.repeat) summonSupport(summonKey);
    return;
  }
  if (e.key.toLowerCase() === "t") {
    e.preventDefault();
    if (!e.repeat) rotateStation();
    return;
  }
  if (e.key.toLowerCase() === "o") {
    if (!e.repeat) {
      e.preventDefault();
      toggleOverdrive();
    }
    return;
  }
  if (e.key.toLowerCase() === "r") {
    research();
    return;
  }
  if (e.key.toLowerCase() === "p") {
    paused = !paused;
    if (paused) void persist();
    sync();
    return;
  }
  if (e.key === " " && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    if (run.status === "dock") startWave();
    else if (canRetryWave()) retryWave();
    else usePulse();
    return;
  }
  if (!canBuild()) return;
  const delta = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key];
  if (delta) {
    e.preventDefault();
    selected = { x: Math.max(-G.MAX_COORD, Math.min(G.MAX_COORD, selected.x + delta[0])), y: Math.max(-G.MAX_COORD, Math.min(G.MAX_COORD, selected.y + delta[1])) };
    hover = { ...selected };
    const p = G.position(selected);
    renderer.camera.reveal(p.x, p.y);
    sync();
    $("field").focus();
    return;
  }
  if (e.key === "Enter" && e.target === $("field")) {
    e.preventDefault();
    pick(selected.x, selected.y);
  }
  if (/^[1-6]$/.test(e.key)) {
    const id = Object.keys(G.WEAPONS)[Number(e.key) - 1];
    if (run.unlocked.includes(id)) armWeapon(id);
  }
  if (e.key.toLowerCase() === "u") order({ kind: "upgrade", ...selected });
  if (e.key.toLowerCase() === "b") setTab("hull");
});
function suspend() {
  audioPreviewUntil = 0;
  sound.update(false);
  if (active() || run?.status === "battle") paused = true;
  checkpoint();
  if (playing) void persist();
  sync();
}
window.addEventListener("blur", suspend);
window.addEventListener("focus", sync);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspend();
  else sync();
});
window.addEventListener("pagehide", suspend);
new ResizeObserver(() => renderer.resize()).observe($("field"));
function applyProgress(value) {
  engineering.stopTour();
  engineering.close(false);
  placing = false;
  expand = false;
  renderer.camera.reset();
  clearGesture();
  progress = value && validState(value) ? migrateState(value) : emptyState();
  run = null;
  battle = null;
  entry = null;
  playing = false;
  paused = false;
  closeModal(false);
  $("welcome").hidden = false;
  sync();
}
async function resetProgress() {
  if (!saves || resetting) return;
  capture();
  await scores?.checkpoint({ immediate: true });
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  try {
    await pendingSave;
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
  const labels = { loading: "Opening flight log…", local: "Flight log saved on this device", queued: "Saved locally · cloud queued", sending: "Saved locally · syncing",
 synced: state.uid ? "Flight log saved to your account" : "Flight log saved on this device", conflict: "Save choice waiting · open Account",
 candidate: "Cloud flight log available · open Account", choice: "Save choice waiting · open Account", offline: "Saved locally · offline", unsupported: "Newer flight log preserved · update required",
 unverified: "Verify email to sync", "profile-required": "Finish account setup to sync", "session-only": "Session only · keep this tab open",
 "storage-error": "Storage unavailable · session only", error: "Open Account for save details" };
  $("save-status").textContent = state.durable === false ? "Storage unavailable · session only" : labels[state.kind] || "Open Account for save details";
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "orbital-bastion", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress,
 onStatus: saveStatus, onIdentity: (state) => {
      identityLoading = state.loading;
      applyProgress(state.loading ? null : state.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting ? null : recordsFromState(capture()), isPlaying: active });
    const openChange = (open) => {
      platformPaused = open;
      if (open) {
        sound.update(false);
        checkpoint();
        void persist();
        analytics.track("feature_used", { feature: "account_menu" });
      }
      sync();
    };
    sdk.mountGameMenu({ gameId: "orbital-bastion", title: "Orbital Bastion", accountApi: saves.auth, container: $("account-menu"), saves, progress: {
 reset: resetProgress }, saveHint: "Your ship and wave-entry checkpoint travel with your account.", saveSummary: (s) => s.run ? `${difficultyLevel(s.run).name} · Wave ${s.run.wave} · ${s.run.modules.length} hull sections · ${s.run.credits} credits` : "A new defense awaits",
 formatAllTime: (r) => `${fmt(r.score || 0)} best score · ${r.waves || 0} waves cleared`, saveDetails: "Difficulty, loadout, technology tree, timed research, summon cooldowns, hull, planet shield and credits are saved. Combat and defeats restore the wave-start shipyard with its entry loadout, resources and cooldowns; research keeps its latest saved progress, purchases and refunds. Combat upgrades apply next wave.",
 resetDescription: "Clear Orbital Bastion progress. Signed-in best scores remain.", resetScope: () => saves.uid ? "Orbital Bastion progress in my account" : "Orbital Bastion guest progress on this device",
 resetContext: () => "Only this defense resets. Account bests, audio preferences and other games remain.", hasActiveRun: () => playing && run?.status === "battle",
 beforeNavigate: async () => {
      checkpoint();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "orbital-bastion", title: "Orbital Bastion", hostingPath: "/orbital-bastion/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.run || guestSeed.records.score ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $("save-status").textContent = "Account unavailable · session only";
    } else {
      progress = guestSeed;
      $("save-status").textContent = invalidGuest ? "Newer flight log preserved · session only" : "Device saves · accounts unavailable";
    }
    sync();
  }
}
void connectPlatform();
analytics.loaded();
sync();
let lastFrame = 0;
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastFrame) / 1e3));
  lastFrame = now;
  const live = active();
  sound.update(foreground() && !platformPaused && !identityLoading && !resetting && ((!$("modal").open || modalKind === "story") && !engineering.isOpen && !paused || now < audioPreviewUntil),
 live, { wave: run?.wave || 1, mode: modalKind === "story" ? "story" : live ? "combat" : playing ? "dock" : "title", boss: live && !!battle?.enemies.some((e) => e.boss),
 danger: live && (run.hull / G.maxHull(run) < 0.3 || run.planet < 25) });
  if (live) {
    for (let i = 0; i < speed; i++) battle?.update(dt, dt / speed);
    if (battle) {
      for (const id of battle.researchCompleted.splice(0)) {
        const t = TECH[id];
        analytics.track("orbital_research", { action: "complete", branch: t.branch, technology: id });
        toast(`RESEARCH COMPLETE · ${t.name}. Available next wave.`);
        sound.play("complete");
        void persist();
        syncResearch();
      }
      if (run.research.active && now - lastResearchSave > 5e3) {
        lastResearchSave = now;
        void persist();
      }
      for (const event of battle.events.splice(0)) sound.play(event);
      if (battle.ended) finishWave();
    }
  }
  renderer.draw(run || preview, battle, { time: now / 1e3, selected, hover, tool: placing ? tool : null, expand, hullTool, paused: playing && !!battle && (paused || platformPaused),
 title: !playing, suspended: !playing || !foreground() || platformPaused || $("modal").open || engineering.isOpen || paused });
  if (now > toastUntil) $("toast").classList.remove("visible");
  if (now - lastHud > 300) {
    lastHud = now;
    syncView();
    syncThermal();
    syncRotation();
    syncSupport();
    syncForceField();
    if (live) {
      syncResearch();
      $("hull-text").textContent = `${fmt(run.hull)} / ${G.maxHull(run)}`;
      $("hull-meter").style.width = run.hull / G.maxHull(run) * 100 + "%";
      $("planet-text").textContent = run.planet + "%";
      $("planet-meter").style.width = run.planet + "%";
      $("credits").textContent = fmt(run.credits);
      $("remaining").textContent = battle ? battle.enemies.length + battle.plan.length - battle.spawned : 0;
      $("score").textContent = fmt(run.score);
      $("pulse-button").disabled = !battle?.emp;
    }
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ run: run ? G.clone(run) : null, progress: capture(), playing, paused, identityLoading, platformPaused, active: active(),
 selected: { ...selected }, tool, placing, expand, hullTool, engineering: engineering.view, tutorial: engineering.tour, modal: modalKind, campaign: campaignProgress(run || progress.run),
 battle: battle ? { arena: { left: battle.arena.left, right: battle.arena.right, top: battle.arena.top, bottom: battle.arena.bottom }, support: battle.support.inspect(),
 forceField: battle.forceField.inspect(), rotation: battle.rotation.inspect(), mounts: run.modules.map((m) => ({ key: m.x + "," + m.y, ...battle.position(m) })),
 thermal: battle.thermal.inspect(), jammed: [...battle.doctrines.jammed], difficulty: G.clone(battle.difficulty), plan: G.clone(battle.plan),
 time: battle.time, enemies: battle.enemies.length, spawned: battle.spawned, total: battle.plan.length, emp: battle.emp, systems: { barrier: battle.barrier,
 phoenixUsed: battle.systems.phoenixUsed, veilUsed: battle.systems.veilUsed, uplinkUsed: battle.systems.uplinkUsed }, types: [...new Set(battle.enemies.map((e) => e.type))],
 bosses: battle.enemies.filter((e) => e.boss).map((e) => ({ type: e.type, stage: e.stage, charge: e.charge?.kind || null })), warnings: battle.enemies.filter((e) => e.charge).length } : null,
 audio: sound.inspect(), graphics: renderer.inspect(), saveState: saves?.state?.kind, scoreState: scores?.state?.kind, layout: { scale: renderer.scale,
 ox: renderer.ox, oy: renderer.oy } });
export { saves, scores, persist, resetProgress };
