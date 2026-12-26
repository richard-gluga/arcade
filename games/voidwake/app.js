import { patchHud } from "./hud.js";
import { incomingThreats, freeDrones } from "./operations.js";
import { CAPTAINS, captainOf } from "./captains.js";
import { captainPicker, captainButton } from "./captain-ui.js";
import { BattleSpoils } from "./battle-spoils.js";
import { veterancy, encounterLoot } from "./combat-rewards.js";
import { Guidance } from "./guidance.js";
import { guided, tutorialReason } from "./tutorial.js";
import { CommandScene } from "./command-scene.js";
import { environmentFor, fieldState, incidentPresentation } from "./cosmos.js";
import { art, destinationArt, mapArt } from "./art.js";
import { SYSTEMS, TECHS, TECH, BRANCHES, ENEMIES, SECTORS, NODE_TYPES, ANOMALIES, OBJECTIVES, CREW, EVENTS, SPECIALS, TREASURES, TREASURE, ABILITIES,
 SHIP_FORMS } from "./content.js";
import { newRun, command, tick, efficiency, available, capacity, load, maxHull, maxShield, has, adjacent, jumpCost, courseReason, researchStatus,
 crisisOptions, abilityReason, equipped, shipForm, travelSpeed } from "./core.js";
import { emptyState, validState, normalize, mergeRecords, mergeAllTime } from "./progress.js";
import { Renderer } from "./renderer.js";
import { Soundtrack } from "./audio.js";
import { PRESETS, applyPreset, currentPreset, nearby, nextTech, icon, nodeIcon, techIcon } from "./bridge.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "voidwake:guest:v1", prefsKey = "voidwake:settings:v1";
export const audio = new Soundtrack(), renderer = new Renderer($("space"));
export let game = null, saves, scores;
export const scene = new CommandScene(renderer, { act, notice: toast, canAct: () => !!game && !identityLoading && !resetting && !platformPaused && !$("panel").open,
 openView: changeView });
let progress = emptyState(), identityLoading = true, resetting = false, owned = true, platformPaused = false, paused = false, speed = 1, view = "ship",
 selected = "reactor", selectedNode = 2, branch = "next", mode = "expedition", pendingStart = null, saveTimer = 0, saveQueue = Promise.resolve(),
 rankings, menu, dialogKind = "", dialogReturn = null, previousFocus = null, lastRendered = "", dirty = true, toastTimer, momentTimer, systemsOpen = false,
 selectionOpen = false, fullChart = false, tacticsOpen = false;
let guidedStart = true, selectedCaptain = "voss";
const guidance = new Guidance({ act, scene, renderer, home: () => changeView("ship") });
const spoils = new BattleSpoils({ fit: (id) => {
  changeView("ship");
  scene.state = game;
  scene.setMode("build");
  scene.selectToken("blueprint:" + id);
} });
const preview = newRun(731391);
try {
  const state = JSON.parse(localStorage.getItem(guestKey));
  if (validState(state)) progress = normalize(state);
  const p = JSON.parse(localStorage.getItem(prefsKey));
  if (p) {
    audio.muted = p.muted === true;
    audio.music = Number.isFinite(p.music) ? Math.max(0, Math.min(1, p.music)) : 0.48;
    audio.effects = Number.isFinite(p.effects) ? Math.max(0, Math.min(1, p.effects)) : 0.65;
    renderer.reduced = p.reduced ?? renderer.reduced;
  }
} catch {
}
const guestSeed = structuredClone(progress);
const active = () => !!game && game.status === "playing" && !paused && !platformPaused && !identityLoading && !resetting && !$("panel").open && !game.incident && !document.hidden && true;
const analytics = createGameAnalytics({ gameId: "voidwake", mode: () => game?.mode || mode, isPlaying: active });
const fmt = (n) => Math.floor(n).toLocaleString(), clock = (n) => Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function put(id, html) {
  const el = $(id);
  if (el.__markup !== html) {
    if (id === "abilities" || id === "command-content") patchHud(el, html);
    else el.innerHTML = html;
    el.__markup = html;
  }
}
function toast(text) {
  $("toast").textContent = text;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").hidden = true, 4200);
}
function record() {
  if (game && owned && !identityLoading && !resetting) {
    progress.records[game.mode] = Math.max(progress.records[game.mode], game.score);
    progress.records.sectors = Math.max(progress.records.sectors, game.sector);
    progress.run = game;
  }
}
function sample() {
  return identityLoading || resetting || !owned ? null : game ? mergeAllTime(progress.records, { [game.mode]: game.score, sectors: game.sector }) : progress.records;
}
function capture() {
  if (!identityLoading && !resetting && owned) void scores?.checkpoint({ immediate: true });
}
function persist(immediate = false) {
  if (identityLoading || resetting || !owned) return;
  record();
  clearTimeout(saveTimer);
  const write = () => {
    const snapshot = structuredClone(progress);
    if (!validState(snapshot)) {
      toast("The archive could not be updated. Your current expedition is still running.");
      return;
    }
    if (!saves) {
      try {
        localStorage.setItem(guestKey, JSON.stringify(snapshot));
        $("save-status").textContent = "LOCAL ARCHIVE SAVED";
      } catch {
        $("save-status").textContent = "LOCAL STORAGE UNAVAILABLE";
      }
      return;
    }
    if (!saves.ready || saves.blocked) return;
    const uid = saves.uid, epoch = saves.epoch;
    saveQueue = saveQueue.catch(() => {
    }).then(() => {
      if (uid === saves.uid && epoch === saves.epoch && !identityLoading && !resetting) return saves.stage(snapshot);
    }).catch(() => {
      $("save-status").textContent = "ARCHIVE PENDING";
    });
  };
  if (immediate) write();
  else saveTimer = setTimeout(write, 250);
}
function event(type, data = {}) {
  dirty = true;
  audio.fx(type === "captain-power" ? "captain-" + data.id : type);
  renderer.effect(type, data);
  if (type === "captain-power") toast(CAPTAINS[data.id].power + " active · " + CAPTAINS[data.id].detail);
  if (type === "tutorial-step") {
    scene.mode = "";
    scene.selection = null;
    scene.focusHazard = null;
    renderer.commandMode = "";
    speed = 1;
    syncCutaway();
  }
  if (type === "victory") {
    clearTimeout(momentTimer);
    $("moment").hidden = true;
    spoils.show(game, data);
  }
  if (type === "blueprint") toast(TECH[data.id].name + " blueprint ready · place it with Build");
  if (type === "hazard" && !guided(game)) {
    speed = 1;
    if (view !== "ship") changeView("ship");
    toast(SYSTEMS[data.room].name + " emergency · tap the marked room");
  }
  if (["construction", "cargo", "hazard-cleared", "drone-lost", "intercept"].includes(type)) {
    record();
    capture();
    persist();
  }
  const celebrations = { treasure: data.text, arrival: "Arrived · " + game?.nodes[game?.location]?.name, discovery: "Alien technology discovered",
 victory: null, sector: "A new frontier", research: data.action === "complete" ? "Upgrade installed" : null };
  if (celebrations[type]) {
    clearTimeout(momentTimer);
    $("moment").textContent = celebrations[type];
    $("moment").hidden = false;
    momentTimer = setTimeout(() => $("moment").hidden = true, 3e3);
  }
  if (["research", "discovery", "sector", "victory", "contact"].includes(type) && (type !== "research" || data.action === "complete")) analytics.track("voidwake_progress",
 { action: type === "contact" ? "encounter" : type });
  if (["arrival", "research", "discovery", "sector", "victory", "salvage", "ending", "milestone"].includes(type)) {
    record();
    capture();
    persist();
  }
  if (type === "checkpoint") persist();
  if (type === "treasure") {
    toast(data.text);
    if (data.id) analytics.track("voidwake_progress", { action: "discovery" });
    record();
    capture();
    persist();
  }
  if (type === "crisis") {
    speed = 1;
    changeView("ship");
    toggleSystems(false);
  }
  if (type === "crisis-result") {
    toast(data.text);
    record();
    capture();
    persist();
  }
  if (type === "anomaly-ready") showAnomaly();
  if (type === "ending") {
    capture();
    showEnding();
  }
  if (type === "end") {
    record();
    capture();
    persist(true);
    analytics.end(data.outcome, game.score);
    showResult();
  }
}
export function act(action, value) {
  if (identityLoading || resetting || platformPaused || !game) return false;
  const reason = tutorialReason(game, action, value);
  if (reason) {
    toast(reason);
    return false;
  }
  const success = command(game, action, value, event);
  if (success) {
    audio.fx("click");
    dirty = true;
    render(true);
  }
  return success;
}
function showPanel(html, kind, close = null) {
  previousFocus = $("panel").open ? previousFocus : document.activeElement;
  dialogKind = kind;
  $("panel").dataset.kind = kind;
  dialogReturn = close;
  $("panel-body").innerHTML = html;
  const heading = $("panel-body").querySelector("h1,h2");
  if (heading) heading.id = "panel-title";
  $("panel-close").hidden = !close;
  if (!$("panel").open) $("panel").showModal();
  audio.setActive(false);
}
function closePanel() {
  if ($("panel").open) $("panel").close();
  dialogKind = "";
  dialogReturn = null;
  previousFocus?.focus?.({ preventScroll: true });
  dirty = true;
}
function welcome() {
  showPanel(`<div class="launch-heading"><div class="eyebrow">VOIDWAKE · A NEW EXPEDITION</div><h1>Your captain. Your journey.</h1></div>${progress.run?.status === "playing" ? `<button class="primary" id="resume-voyage">Continue expedition ${icon("arrow")}</button><p class="small-label">${captainOf(progress.run) ? captainOf(progress.run).name + " · " : ""}Sector ${progress.run.sector} · ${progress.run.tech.length} upgrades</p>` : ""}${captainPicker(selectedCaptain,
 progress.run?.status === "playing")}<div class="launch-settings"><div class="mode-picker"><button data-mode="expedition" class="${mode === "expedition" ? "selected" : ""}">Expedition<small>Think fast. Stay alive.</small></button><button data-mode="explorer" class="${mode === "explorer" ? "selected" : ""}">Explorer<small>A gentler voyage</small></button></div><label class="guided-choice"><input type="checkbox" id="guided-start" ${guidedStart ? "checked" : ""}><span><strong>Guided start</strong><small>Learn one tool at a time. Signature power unlocks afterward.</small></span></label><button class="primary full" id="start">${progress.run?.status === "playing" ? "New expedition" : "Launch with " + CAPTAINS[selectedCaptain].surname} ${icon("arrow")}</button><div class="dialog-actions"><button id="welcome-help">How to play</button><button id="welcome-settings">Settings</button></div></div>`,
 "welcome");
  document.querySelectorAll("[data-captain]").forEach((b) => b.onclick = () => {
    selectedCaptain = b.dataset.captain;
    welcome();
    document.querySelector(`[data-captain="${selectedCaptain}"]`)?.focus({ preventScroll: true });
  });
  $("guided-start").onchange = () => {
    guidedStart = $("guided-start").checked;
  };
  $("start").onclick = () => {
    if (progress.run?.status === "playing") confirmNew();
    else start(false);
  };
  $("resume-voyage")?.addEventListener("click", () => start(true));
  document.querySelectorAll("[data-mode]").forEach((b) => b.onclick = () => {
    mode = b.dataset.mode;
    welcome();
  });
  $("welcome-help").onclick = () => help(welcome);
  $("welcome-settings").onclick = () => settings(welcome);
}
function confirmNew() {
  showPanel('<div class="eyebrow">NEW EXPEDITION</div><h2 id="panel-title">A different horizon?</h2><p>Your current ship, discoveries and research will be replaced. Expedition records and sound settings are retained.</p><button id="confirm-new" class="primary">Launch a new expedition ↗</button><button id="cancel-new" class="subtle full">Keep this expedition</button>',
 "confirm", welcome);
  $("confirm-new").onclick = () => start(false);
  $("cancel-new").onclick = welcome;
}
export function start(resume = false) {
  if (identityLoading) {
    pendingStart = resume;
    toast("Establishing your local archive…");
    return;
  }
  if (resetting || platformPaused) return;
  capture();
  if (game?.status === "playing" && !resume) analytics.end("quit", game.score);
  game = resume && progress.run?.status === "playing" ? structuredClone(progress.run) : newRun(crypto.getRandomValues(new Uint32Array(1))[0] || 1,
 mode, { tutorial: guidedStart, captain: selectedCaptain });
  mode = game.mode;
  if (!resume) applyPreset(game, "balanced");
  owned = true;
  paused = false;
  speed = 1;
  selectedNode = game.location === 0 ? 2 : game.location;
  selected = "reactor";
  scene.mode = "";
  scene.selection = null;
  scene.focusHazard = null;
  renderer.commandMode = "";
  closePanel();
  void audio.unlock();
  audio.setActive(true);
  progress.run = game;
  changeView("ship");
  if (!resume) analytics.start(game.mode);
  persist(true);
  render(true);
  if (game.incident) showAnomaly();
}
function changeView(next) {
  if (game && guided(game) && next !== "ship") {
    toast("Detailed stations unlock after the guided voyage.");
    return;
  }
  if (!["ship", "map", "research", "crew", "journal"].includes(next) || platformPaused) return;
  view = next;
  $("app").dataset.screen = view;
  document.querySelectorAll("[data-view]").forEach((b) => {
    b.classList.toggle("selected", b.dataset.view === view);
    b.setAttribute("aria-current", b.dataset.view === view ? "page" : "false");
  });
  for (const id of ["map", "research", "crew", "journal"]) $("view-" + id).hidden = view !== id;
  if (view === "map" && game && !nearby(game).some((n) => n.id === selectedNode)) selectedNode = nearby(game)[0]?.id ?? game.location;
  dirty = true;
  render(true);
}
function toggleSystems(open = !systemsOpen) {
  systemsOpen = open;
  $("systems-panel").hidden = !open;
  $("systems-toggle").setAttribute("aria-expanded", String(open));
  selectionOpen = false;
  $("ship-selection").hidden = true;
}
function selectSystem(id) {
  selected = id;
  selectionOpen = true;
  dirty = true;
  render(true);
}
function syncCutaway() {
  $("cutaway").setAttribute("aria-pressed", String(renderer.cutaway));
  $("cutaway").textContent = renderer.cutaway ? "Exterior" : "Interior";
}
function pause() {
  if (!game || platformPaused || $("panel").open || identityLoading) return;
  paused = !paused;
  if (paused) {
    capture();
    persist(true);
  } else void audio.unlock();
  dirty = true;
  render(true);
}
function savePrefs() {
  $("app").dataset.reduced = String(renderer.reduced);
  try {
    localStorage.setItem(prefsKey, JSON.stringify({ muted: audio.muted, music: audio.music, effects: audio.effects, reduced: renderer.reduced }));
  } catch {
  }
  audio.mix();
  $("sound").textContent = audio.muted ? "♪" : "♫";
  $("sound").setAttribute("aria-label", audio.muted ? "Unmute sound" : "Mute sound");
  $("sound").setAttribute("aria-pressed", String(audio.muted));
}
function settings(back = closePanel) {
  analytics.track("feature_used", { feature: "settings" });
  showPanel('<div class="eyebrow">A LITTLE SPACE TO BREATHE</div><h2 id="panel-title">Your command environment.</h2><p>Original ambient score and synthesized ship sounds. Audio stays silent while you are away.</p><label class="setting-row">Mute all sound<input type="checkbox" id="pref-muted"></label><label class="setting-row">Music volume<input type="range" min="0" max="100" id="pref-music" aria-label="Music volume"></label><label class="setting-row">Effects volume<input type="range" min="0" max="100" id="pref-effects" aria-label="Effects volume"></label><label class="setting-row">Reduce animation<input type="checkbox" id="pref-motion"></label><div class="dialog-actions"><button id="sound-test">Preview sound</button><button id="settings-done">Done</button></div><button class="subtle full" id="command-home" style="margin-top:14px">Save & command menu ↗</button>',
 "settings", back);
  $("pref-muted").checked = audio.muted;
  $("pref-music").value = audio.music * 100;
  $("pref-effects").value = audio.effects * 100;
  $("pref-motion").checked = renderer.reduced;
  for (const id of ["muted", "music", "effects", "motion"]) $("pref-" + id).oninput = () => {
    audio.muted = $("pref-muted").checked;
    audio.music = Number($("pref-music").value) / 100;
    audio.effects = Number($("pref-effects").value) / 100;
    renderer.reduced = $("pref-motion").checked;
    savePrefs();
  };
  $("sound-test").onclick = async () => {
    await audio.unlock();
    audio.setActive(true);
    audio.beat(audio.context?.currentTime + 0.03);
    audio.fx("discovery");
    setTimeout(() => {
      if ($("panel").open) audio.setActive(false);
    }, 2400);
  };
  $("settings-done").onclick = back;
  $("command-home").hidden = !game;
  $("command-home").onclick = () => {
    capture();
    persist(true);
    game = null;
    welcome();
    render(true);
  };
}
function help(back = closePanel) {
  showPanel(`<h2 id="panel-title">Give the orders.<br>Enjoy the view.</h2><div class="handbook"><div>${icon("compass")}<strong>Touch the universe</strong><p>Travel reveals nearby worlds. Tap one to go, then tap floating cargo to launch drones.</p></div><div>${icon("balance")}<strong>Command the crew</strong><p>Tap a fire or breach to send an engineer. Drag crew, drones and power directly onto rooms.</p></div><div>${icon("spark")}<strong>Build your ship</strong><p>Research a blueprint, then drag it onto its glowing hardpoint. Watch drones install the upgrade.</p></div></div><details class="help-details"><summary>More captain’s notes</summary><p>Four drones share salvage, repairs, missile interception and construction. Press X or use the fixed Intercept button to send available drones at incoming threats, nearest impact first. Green targets already have an interceptor; busy drones keep their current job. Seal burning rooms to contain a fire, but their systems shut down. Salvage attracts patrols; recall drones before they are destroyed. Crew leave their stations while repairing; leave life support powered. Tap enemy guns, shields or engines to suppress them. Fight or escape during the first-contact countdown; standing orders apply when it expires. Victories grant 100 crew XP, supplies and faction blueprints; elite ships also carry relics. Crew ranks automatically improve batteries, repairs and research. Recovered blueprints bypass research but still need alloy and a construction${
""} drone. Automatic retreat starts at 28% hull. Unexpected events have countdowns: tap a response beside the threat, or switch power to unlock a better one. Space pauses deadlines; Explorer gives you longer. Havens and shipyards are safe. Quick responses build bonus streaks. Your captain’s signature power (C) recharges during active play. Boost engines (Q), raise a barrier (E), send a repair team (R), or scan for treasure (G). Tap a damaged section to repair it. Systems below 13% health stop working. With no alloy, a repair team can restart a failed system at 13%. Emergency fuel prevents stranding.</p><p>Follow the lost signal: recover 3 fragments, research Dawn beacon and Singularity calculus, then cross the eighth gate. Space pauses, 1–5 change views, M mutes, F opens fullscreen. Account provides cloud saves and automatic scores.</p></details><button id="help-done" class="primary">Ready ${icon("arrow")}</button>`,
 "help", back);
  $("help-done").onclick = back;
}
function showAnomaly() {
  if (!game?.incident) return;
  const a = ANOMALIES[game.incident.index], chance = Math.round(Math.min(0.95, 0.64 + efficiency(game, "sensors") * 0.1 + (has(game, "analysis") ? 0.1 : 0)) * 100);
  showPanel(`<div class="anomaly-art illustrated">${art("anomaly:" + game.incident.index)}</div><div class="eyebrow">SOMETHING EXTRAORDINARY</div><h2 id="panel-title">${a.name}</h2><p>${a.text}</p><div class="choice-grid"><button class="primary" id="anomaly-safe">${a.safe}<small>+45 data · artifact</small></button><button id="anomaly-risk">${a.risky}<small>Treasure on success · ${100 - chance}% damage risk</small></button></div><button class="subtle full" id="anomaly-leave">Leave it undisturbed</button>`,
 "anomaly");
  for (const choice of ["safe", "risk", "leave"]) $("anomaly-" + choice).onclick = () => {
    closePanel();
    act("choice", choice);
    if (game.hull <= 0) tick(game, 0.01, event);
  };
}
function showEnding() {
  showPanel('<div class="anomaly-art">◎</div><div class="eyebrow">THE SIGNAL WAS NEVER A WARNING</div><h2 id="panel-title">It was a way home.</h2><p>The beacon wakes. Across the dark, a thousand sleeping ships answer. The expedition did not disappear. They were waiting for someone to finish the map.</p><p>Your crew watches their lights return to the sky. Beyond them, there are still stars with no names.</p><button class="primary" id="beyond">Continue beyond the wake <span>↗</span></button>',
 "ending");
  $("beyond").onclick = () => {
    closePanel();
    render(true);
  };
}
function showResult() {
  const s = game;
  showPanel(`<div class="eyebrow">${s.status === "won" ? "EXPEDITION COMPLETE" : "THE CREW MADE IT OUT"}</div><h2 id="panel-title">${s.status === "won" ? "A horizon without end." : "Every voyage leaves a wake."}</h2><p>${s.status === "won" ? "Ninety-nine sectors charted. Your expedition has become a legend." : "Your ship is lost, but your archive survives. Your next captain will know a little more about what waits out there."}</p><div class="outcome-stats"><div><strong>${fmt(s.score)}</strong><small>EXPEDITION MERIT</small></div><div><strong>${s.sector}</strong><small>SECTOR REACHED</small></div><div><strong>${s.tech.length}</strong><small>TECHNOLOGIES</small></div></div><p>Keep shields powered, reserve engine power for escape, and prioritize engineers when systems fail. Your best records have been retained.</p><button id="again" class="primary">A new expedition <span>↗</span></button><div class="dialog-actions"><button id="result-log">Review the archive</button><button id="result-home">Command menu</button></div>`,
 "result");
  $("again").onclick = () => {
    capture();
    game = null;
    welcome();
  };
  $("result-log").onclick = () => {
    closePanel();
    changeView("journal");
  };
  $("result-home").onclick = () => {
    game = null;
    welcome();
  };
}
function inspectTech(id) {
  if (!game) return;
  const t = TECH[id], reason = researchStatus(game, id), ready = game.deck.blueprints.includes(id) && !game.deck.build;
  showPanel(`<div class="upgrade-art" style="--accent:${BRANCHES.find((b) => b.id === t.branch).color}">${art("tech:" + t.id)}</div><h2 id="panel-title">${t.name}</h2><p>${t.description}</p><div class="upgrade-cost"><span>✧ ${t.cost} data</span><span>◷ ${t.time}s base time</span></div><button id="begin-research" class="primary" ${reason && !ready ? "disabled" : ""}>${ready ? "Place blueprint" : reason || "Research blueprint"}</button><button id="research-back" class="subtle full">Back</button>`,
 "tech", closePanel);
  $("begin-research").onclick = () => {
    closePanel();
    if (ready) {
      changeView("ship");
      scene.setMode("build");
      scene.selectToken("blueprint:" + id);
      return;
    }
    if (act("research", id)) {
      changeView("ship");
      toast(t.name + " is on its way.");
    }
  };
  $("research-back").onclick = closePanel;
}
function systemMarkup() {
  put("systems", Object.entries(SYSTEMS).map(([id, r]) => `<div class="system" style="--system-color:${r.color}"><div class="system-head"><button class="system-select ${selected === id ? "selected" : ""}" data-system="${id}" aria-label="Select ${r.name}">${art("system:" + id,
 "system-thumb")}${r.name}</button><span class="system-health" id="health-${id}">100%</span></div><div class="power-row">${id === "reactor" ? '<span class="small-label" id="reactor-output">16 CELLS ONLINE</span>' : `<button data-power="${id}:-1" aria-label="Decrease ${r.name} power">−</button><span class="power-pips" id="pips-${id}">${[0,
 1, 2, 3].map(() => "<i></i>").join("")}</span><button data-power="${id}:1" aria-label="Increase ${r.name} power">+</button>`}</div></div>`).join(""));
}
function renderSystems(s) {
  if (!$("systems").children.length) systemMarkup();
  document.querySelectorAll("[data-system]").forEach((b) => b.classList.toggle("selected", selectionOpen && b.dataset.system === selected));
  for (const [id, v] of Object.entries(s.systems)) {
    $("health-" + id).textContent = v.health <= 12 ? "OFFLINE" : Math.ceil(v.health) + "%";
    $("health-" + id).style.color = v.health < 40 ? "#ff9b87" : "";
    if (id !== "reactor") {
      $("pips-" + id).querySelectorAll("i").forEach((p, i) => p.classList.toggle("on", i < v.power));
      for (const d of [-1, 1]) {
        const b = document.querySelector(`[data-power="${id}:${d}"]`);
        b.disabled = !game || d < 0 && v.power === 0 || d > 0 && (v.power === 4 || load(s) >= available(s));
      }
    }
  }
  $("reactor-output").textContent = available(s) + " / " + capacity(s) + " CELLS ONLINE";
  $("power-budget").textContent = load(s) + " / " + available(s);
  $("power-hint").textContent = load(s) > available(s) ? "Grid overloaded. Systems share reduced output until the reactor is repaired." : available(s) - load(s) + " reserve cells ready to allocate.";
  $("hull-repair").innerHTML = `↟ Repair hull <small>${s.hullRepair ? "ON" : "OFF"}</small>`;
  $("hull-repair").classList.toggle("selected", s.hullRepair);
  const r = SYSTEMS[selected];
  put("ship-selection", `${art("system:" + selected, "selection-art")}<div class="selection-title"><strong style="color:${r.color}">${r.name}</strong><button data-close-selection aria-label="Close system detail">×</button></div><div class="selection-stats"><span>${Math.ceil(s.systems[selected].health)}% health</span><span>${Math.round(efficiency(s,
 selected) * 100)}% output</span></div><button data-patch="${selected}" ${s.systems[selected].health >= 100 || s.ops.cooldowns.patch > 0 || s.alloy < 8 && s.systems[selected].health > 12 ? "disabled" : ""}>${s.ops.cooldowns.patch > 0 ? "Repair team · " + Math.ceil(s.ops.cooldowns.patch) + "s" : s.alloy < 8 ? "Restart at 13% · free" : "Repair now · 8 alloy"}</button><button data-priority="${selected}" ${s.priority === selected ? "disabled" : ""}>${s.priority === selected ? "Auto-repair priority set" : "Prioritize auto-repairs"}</button>`);
  $("ship-selection").hidden = !selectionOpen;
  renderer.selected = selectionOpen ? selected : null;
  const preset = currentPreset(s);
  put("presets", Object.entries(PRESETS).map(([id, p]) => `<button data-preset="${id}" title="${p.name} power allocation" aria-pressed="${preset === id}" class="${preset === id ? "selected" : ""}">${icon(p.icon)}${p.name}</button>`).join(""));
}
const hints = { haven: "Refuel & repair", anomaly: "Discover alien technology", resource: "Gather alloy & fuel", salvage: "Recover lost supplies",
 hostile: "Alien ship ahead", signal: "Follow the lost expedition", gate: "Enter the next sector", ruins: "Treasure & hidden research", comet: "Harvest 40 fuel",
 vault: "Recover a rare treasure", observatory: "Unlock alien science · +100 data", shipyard: "Safe repairs & resupply", garden: "Heal 40 hull & refill oxygen" };
function locationHTML(s) {
  const n = s.nodes[s.travel?.to ?? s.location], busy = !!(s.travel || s.job);
  return `<div class="destination-status">${art(destinationArt(n), "status-art")}<div><span>${s.travel ? "TRAVELLING" : s.job ? "AWAY TEAM" : n.resolved ? "EXPLORED" : NODE_TYPES[n.type][0].toUpperCase()}</span><strong>${esc(s.travel ? s.nodes[s.travel.to].name : n.name)}</strong></div>${s.travel ? `<b class="travel-percent">${Math.floor(s.travel.progress * 100)}%</b>` : s.job ? `<b>${Math.ceil(s.job.remaining)}s</b>` : ""}</div><div class="context-actions">${busy ? "" : ["haven",
 "shipyard"].includes(n.type) ? '<button class="primary" data-open-map>Explore ↗</button><button data-open-trade>Dock</button>' : n.type === "gate" ? '<button class="primary" data-action="gate">Jump to next sector ↗</button><button data-open-map>Explore</button>' : !n.resolved && n.type !== "hostile" ? `<button class="primary" data-action="investigate">${n.type === "anomaly" ? "Investigate" : n.type === "signal" ? "Recover signal" : "Send drones"} ${icon("arrow")}</button><button data-open-map>Explore</button>` : '<button class="primary" data-open-map>Next destination ↗</button>'}${s.fuel < 10 && !busy ? `<button data-action="distill" ${s.cooldowns.distill > 0 ? "disabled" : ""}>${s.cooldowns.distill > 0 ? "Fuel in " + Math.ceil(s.cooldowns.distill) + "s" : "Collect fuel +14"}</button>` : ""}</div>`;
}
function combatHTML(s) {
  const e = s.encounter, t = ENEMIES[e.kind];
  return `<div class="destination-status hostile">${art("enemy:" + e.kind, "status-art")}<div><span>${e.phase === "decision" ? "FIRST CONTACT" : e.fleeing ? "ESCAPING" : "IN COMBAT"}</span><strong>${t.name}</strong></div><b>${Math.max(0,
 Math.ceil(e.hp / e.maxHp * 100))}%</b></div><div class="context-actions">${e.phase === "decision" ? '<button class="primary" data-encounter="fight">Fight</button>' : ""}<button data-encounter="flee" ${e.fleeing ? "disabled" : ""}>${e.fleeing ? "Jump " + Math.floor(e.escape * 100) + "%" : "Escape"}</button>${e.phase === "combat" ? `<button data-action="overcharge" ${s.cooldowns.overcharge > 0 ? "disabled" : ""}>${s.cooldowns.overcharge > 0 ? "Charge " + Math.ceil(s.cooldowns.overcharge) + "s" : "Overcharge"}</button>${has(s,
 "missiles") ? `<button data-action="missile" ${!s.missiles || s.cooldowns.missile > 0 ? "disabled" : ""}>Missile · ${s.missiles}</button>` : ""}` : ""}${has(s,
 "diplomacy") && e.kind !== "titan" ? `<button data-encounter="parley" ${s.data < 25 ? "disabled" : ""}>Negotiate · 25 data</button>` : ""}<button data-tactics aria-expanded="${tacticsOpen}">Tactics</button></div>${tacticsOpen ? `<div class="tactics"><p>${t.trait} Victory: +100 crew XP, supplies${encounterLoot(s,
 e.kind).blueprint ? ", " + TECH[encounterLoot(s, e.kind).blueprint].name + " blueprint" : ""}${encounterLoot(s, e.kind).relic ? " and a relic" : ""}.</p><span>Stance</span><div class="stance-controls">${["balanced",
 "aggressive", "evasive"].map((x) => `<button data-stance="${x}" class="${s.stance === x ? "selected" : ""}">${x}</button>`).join("")}</div><span>Target</span><div class="target-controls">${["weapons",
 "shields", "engines"].map((x) => `<button data-target="${x}" class="${s.target === x ? "selected" : ""}">${x}</button>`).join("")}</div></div>` : ""}`;
}
function orders(s) {
  put("command-content", s.encounter ? combatHTML(s) : locationHTML(s));
  $("app").classList.toggle("has-contact", !!s.encounter);
}
function trade() {
  if (!game) return;
  showPanel(`<div class="upgrade-art">${icon("gate")}</div><h2 id="panel-title">Welcome aboard.</h2><p>Trade alloy for supplies.</p><div class="shop-grid">${[["fuel",
 "fuel", "Fuel +35", 20], ["hull", "repair", "Hull +65", 30], ["missiles", "target", "Missiles +4", 25], ["data", "lab", "Data +55", 35], ["alloy",
 "crate", "Alloy +35", 40]].map(([id, symbol, name, cost]) => `<button data-trade="${id}">${icon(symbol)}<strong>${name}</strong><small>${Math.ceil(cost * (has(game,
 "diplomacy") ? 0.7 : 1) * (equipped(game, "coin") ? 0.8 : 1))} ${id === "alloy" ? "data" : "alloy"}</small></button>`).join("")}</div><button id="trade-done" class="primary">Undock</button>`,
 "trade", closePanel);
  $("trade-done").onclick = closePanel;
}
function map(s) {
  const selectedPoint = s.nodes[selectedNode] || s.nodes[s.location];
  const sector = SECTORS[(s.sector - 1) % SECTORS.length];
  $("map-title").textContent = "Where next?";
  const routes = nearby(s);
  put("route-options", routes.length ? routes.map((n2) => `<button class="route-card ${n2.type} ${selectedNode === n2.id ? "selected" : ""}" data-node="${n2.id}"><div class="destination-art ${n2.type}">${art("cosmos:" + environmentFor(s,
 n2).art)}</div><span>${environmentFor(s, n2).name} · ${NODE_TYPES[n2.type][0]}</span><strong>${esc(n2.name)}</strong><small>${hints[n2.type]}</small><b>ϟ ${jumpCost(s,
 n2.id)} fuel ${n2.resolved ? "· visited" : ""}</b></button>`).join("") : '<p class="route-notice">' + (s.travel ? "Your ship is already travelling." : s.encounter ? "Resolve the encounter first." : s.job ? "Your away team is working." : "Open the sector map to plan your route.") + "</p>");
  $("map-subtitle").textContent = sector[1];
  let links = "";
  for (const a2 of s.nodes) for (const b2 of s.nodes) if (a2.id < b2.id && Math.abs(a2.col - b2.col) <= 1 && Math.hypot(a2.x - b2.x, a2.y - b2.y) < 275) links += `<line x1="${a2.x}" y1="${a2.y}" x2="${b2.x}" y2="${b2.y}" stroke="${a2.known && b2.known ? "#44606d" : "#263746"}" stroke-width="${a2.id === s.location || b2.id === s.location ? 1.4 : 0.7}" stroke-dasharray="${a2.known && b2.known ? "4 6" : "2 8"}"/>`;
  const nodes = s.nodes.map((n2) => {
    const [type, glyph2, color2] = NODE_TYPES[n2.type], current = s.location === n2.id, sel = selectedNode === n2.id;
    return `<g class="map-node" data-node="${n2.id}" role="button" tabindex="0" aria-label="${esc(n2.known ? n2.name + ", " + type : "Uncharted system")}${current ? ", current location" : ""}"><circle cx="${n2.x}" cy="${n2.y}" r="33" fill="transparent"/><circle class="outer" cx="${n2.x}" cy="${n2.y}" r="${current ? 24 : sel ? 23 : 19}" fill="${sel ? "#2f3f47" : "#101c2a"}" stroke="${current ? "#e8dac0" : sel ? "#b9d4d1" : n2.known ? color2 + "88" : "#344c5a"}" stroke-width="${sel || current ? 2 : 1}"/>${current ? `<circle cx="${n2.x}" cy="${n2.y}" r="30" fill="none" stroke="#d6c39c44" stroke-dasharray="3 5"/>` : ""}<text x="${n2.x}" y="${n2.y + 6}" text-anchor="middle" fill="${n2.known ? color2 : "#4d6370"}" font-size="21">${n2.known ? "" : "·"}</text>${n2.known ? mapArt(destinationArt(n2),
 n2.x - 17, n2.y - 17, 34) : ""}<text x="${n2.x}" y="${n2.y + 39}" text-anchor="middle" fill="${n2.known ? "#adbfca" : "#516778"}" font-size="10" font-family="system-ui">${n2.known ? esc(n2.name.split(" ")[0]) : "UNCHARTED"}</text>${n2.resolved ? `<text x="${n2.x + 19}" y="${n2.y - 18}" font-size="11" fill="#a4c4a3">✓</text>` : ""}</g>`;
  }).join("");
  const tr = s.travel, a = tr ? s.nodes[tr.from] : null, b = tr ? s.nodes[tr.to] : null;
  put("star-map", `<svg viewBox="0 0 850 480" aria-label="Sector systems and routes"><defs><radialGradient id="chartglow"><stop stop-color="#63818a" stop-opacity=".16"/><stop offset="1" stop-color="#63818a" stop-opacity="0"/></radialGradient></defs><circle cx="425" cy="240" r="230" fill="url(#chartglow)"/>${links}${nodes}${tr ? `<circle cx="${a.x + (b.x - a.x) * tr.progress}" cy="${a.y + (b.y - a.y) * tr.progress}" r="5" fill="#f2e4bf"/>` : ""}</svg>`);
  const n = selectedPoint, [label, glyph, color] = NODE_TYPES[n.type], reason = courseReason(s, n.id), here = n.id === s.location;
  put("map-detail", `<div>${n.known ? art("cosmos:" + environmentFor(s, n).art, "detail-art") : ""}<span class="badge ${n.type === "hostile" ? "danger" : ""}">${n.known ? label : "Uncharted"}</span><h2>${n.known ? esc(n.name) : "Beyond sensor range"}</h2><p>${n.known ? hints[n.type] : "Visit a neighboring system to reveal it."}</p>${n.known ? `<div class="route-weather" style="--field:${environmentFor(s,
 n).color}"><strong>${environmentFor(s, n).name}</strong><span>${environmentFor(s, n).counter}</span>${environmentFor(s, n).bonus ? `<small>Survey bonus +${environmentFor(s,
 n).bonus} data</small>` : ""}</div>` : ""}</div><div class="map-actions">${here ? `<button class="primary" data-return-ship>Back to ship</button>` : `<button class="primary" data-course="${n.id}" ${reason ? "disabled" : ""}>Travel · ${jumpCost(s,
 n.id)} fuel ${icon("arrow")}</button>`}${reason && !here ? `<small>${reason}</small>` : ""}${s.fuel < 10 ? `<button data-action="distill" ${s.cooldowns.distill > 0 || s.encounter || s.travel ? "disabled" : ""}>Collect fuel +14</button>` : ""}</div>`);
}
function research(s) {
  const r = s.research;
  put("research-current", r ? `${icon("lab")}<div><strong>${TECH[r.id].name}</strong><div class="meter"><b style="width:${r.progress / TECH[r.id].time * 100}%"></b></div></div><span>${Math.floor(r.progress / TECH[r.id].time * 100)}%</span>` : `${icon("lab")}<strong>✧ ${fmt(s.data)} data</strong><span>${s.tech.length} upgrades installed</span>`);
  const unlocked = BRANCHES.filter((b) => !b.hidden || s.discoveries.includes(b.hidden));
  put("branch-tabs", `<button data-branch="next" class="${branch === "next" ? "selected" : ""}">Up next</button><button data-branch="treasures" class="${branch === "treasures" ? "selected" : ""}">Treasures · ${s.relics.length}</button><button data-branch="all" class="${branch === "all" ? "selected" : ""}">Full tree</button>` + unlocked.map((b) => `<button data-branch="${b.id}" class="${branch === b.id ? "selected" : ""}">${b.name}</button>`).join(""));
  if (branch === "treasures") {
    renderTreasures(s);
    return;
  }
  const show = branch === "next" ? nextTech(s) : TECHS.filter((t) => unlocked.some((b) => b.id === t.branch) && (branch === "all" || branch === t.branch));
  put("research-tree", `<div class="upgrade-grid">${show.map((t) => {
    const reason = researchStatus(s, t.id), installed = has(s, t.id), working = s.research?.id === t.id, color = BRANCHES.find((b) => b.id === t.branch).color;
    return `<button class="tech-card ${installed ? "installed" : working || !reason ? "available" : "locked"}" data-tech="${t.id}" style="--accent:${color}"><div class="upgrade-art">${art("tech:" + t.id)}<span>${installed ? "✓" : "0" + t.tier}</span></div><strong>${t.name}</strong><p>${t.description.split(". ")[0].replace(/\.$/,
 "")}</p><span class="tech-state">${installed ? "✓ Installed" : working ? "Researching…" : t.cost + " data"}${reason && !installed && !working ? "<small>" + reason + "</small>" : ""}</span></button>`;
  }).join("")}</div>${!show.length ? "<p>All available projects complete. Explore to uncover new science.</p>" : ""}<div class="discovery-teaser">${icon("atom")}<span>${5 - s.discoveries.length} hidden branches${s.discoveries.length < 5 ? " · discover them in anomalies" : " · all discovered"}</span><button data-open-map>Explore ↗</button></div>`);
}
function renderAbilities(s) {
  const symbols = { boost: "↗", brace: "◈", patch: "✚", pulse: "◎" }, keys = { boost: "Q", brace: "E", patch: "R", pulse: "G" };
  const focus = document.activeElement?.dataset.ability, captainFocus = document.activeElement?.hasAttribute("data-captain-power");
  put("abilities", Object.entries(ABILITIES).map(([id, a]) => {
    const reason = abilityReason(s, id), cool = s.ops.cooldowns[id], active2 = s.ops[id] > 0;
    return `<button data-ability="${id}" ${reason ? "disabled" : ""} class="${active2 ? "engaged" : ""}" title="${keys[id]} · ${a.detail}${reason ? " · " + reason : ""}" aria-label="${a.name}${reason ? ": " + reason : ""}"><b>${symbols[id]}</b><span>${id === "patch" ? "Repair" : a.name}<small>${cool > 0 ? Math.ceil(cool) + "s" : id === "pulse" ? s.nodes[s.location].searched ? "Searched" : "8 data" : id === "patch" ? s.alloy < 8 && !s.hullRepair && s.systems[s.priority].health <= 12 ? "Free restart" : "8 alloy" : "3 fuel"}</small></span></button>`;
  }).join("") + captainButton(s));
  if (captainFocus) $("abilities").querySelector("[data-captain-power]:not(:disabled)")?.focus({ preventScroll: true });
  if (focus) $("abilities").querySelector(`[data-ability="${focus}"]:not(:disabled)`)?.focus({ preventScroll: true });
}
function renderDefense(s) {
  const button = $("point-defense"), show = s.status === "playing" && s.encounter?.phase === "combat" && !guided(s);
  button.hidden = !show;
  $("app").classList.toggle("has-defense", !!show);
  if (!show) return;
  const threats = incomingThreats(s), ready = freeDrones(s).length, covered = s.deck.projectiles.length - threats.length;
  button.disabled = !threats.length || !ready;
  button.classList.toggle("incoming", threats.length > 0);
  button.classList.toggle("covered", !threats.length && covered > 0);
  $("defense-title").textContent = threats.length ? "Intercept · " + threats.length + " incoming" : covered ? "Interceptors away" : "Point defense";
  $("defense-status").textContent = threats.length ? ready ? ready + " drones ready · impact in " + threats[0].remaining.toFixed(1) + "s" : "No drones ready · recall or rebuild drones" : covered ? covered + " targets covered · " + ready + " drones ready" : "Watching for threats · " + ready + " drones ready";
  button.setAttribute("aria-label", $("defense-title").textContent + ". " + $("defense-status").textContent + ". Press X.");
}
function renderTreasures(s) {
  put("research-tree", `<div class="treasure-loadout"><strong>${s.equipped.length} / 3 relics active</strong><span>Find treasures in ruins, vaults, deep scans, and unexpected encounters.</span></div><div class="upgrade-grid treasure-grid">${TREASURES.map((t) => {

    const found = s.relics.includes(t.id), on = equipped(s, t.id);
    return `<button class="tech-card ${found ? "available" : "undiscovered"} ${on ? "installed" : ""}" data-treasure="${t.id}" ${!found ? "disabled" : ""}><div class="upgrade-art">${art("treasure:" + t.id)}<span>${on ? "✓" : found ? "◆" : "?"}</span></div><strong>${found ? t.name : "Uncharted treasure"}</strong><p>${found ? t.description : "Explore to uncover this relic"}</p><span class="tech-state">${on ? "Equipped" : found ? "Equip relic" : "Undiscovered"}</span></button>`;
  }).join("")}</div>`);
}
function inspectTreasure(id) {
  if (!game?.relics.includes(id)) return;
  const t = TREASURE[id], on = equipped(game, id), full = game.equipped.length >= 3;
  showPanel(`<div class="upgrade-art">${art("treasure:" + id)}</div><h2>${t.name}</h2><p>${t.description}</p><p class="small-label">${game.equipped.length} / 3 relic slots occupied</p><button class="primary" id="equip-relic" ${!on && full ? "disabled" : ""}>${on ? "Unequip relic" : full ? "Unequip another relic first" : "Equip relic"}</button><button class="subtle full" id="relic-back">Back</button>`,
 "treasure", closePanel);
  $("equip-relic").onclick = () => {
    if (act("equip", id)) {
      closePanel();
      research(game);
    }
  };
  $("relic-back").onclick = closePanel;
}
function crew(s) {
  put("crew-roster", s.crew.map((c) => {
    const [name, role, , color] = CREW[c.id];
    return `<article class="crew-card" style="--crew-color:${color}"><div class="crew-top"><div class="crew-avatar">${icon("crew")}</div><div><h3>${name}</h3><p>${role} · ${veterancy(s).name}</p></div></div><label>Assigned station<select data-crew="${c.id}" aria-label="${name} assigned station">${Object.entries(SYSTEMS).map(([id,
 r]) => `<option value="${id}" ${c.room === id ? "selected" : ""}>${r.name}</option>`).join("")}</select></label></article>`;
  }).join(""));
  put("standing-orders", `<label><input type="checkbox" data-order="avoid" ${s.avoid ? "checked" : ""}><span>Avoid hostile routes</span></label><label><input type="checkbox" data-order="retreat" ${s.retreat ? "checked" : ""}><span>Auto-escape at low hull</span></label>`);
}
function journal(s) {
  $("journal-stats").textContent = `${s.visited} systems visited · ${s.victories} encounters won · ${veterancy(s).xp} crew XP (${veterancy(s).name}) · ${s.fragments} signal fragments · ${s.tech.length} technologies · ${s.relics.length} treasures · best quick orders ×${s.ops.bestCombo} · ${fmt(s.score)} merit`;
  put("objectives", OBJECTIVES.map((o, i) => `<div class="objective"><span class="check">${s.objectives.includes(i) ? "✓" : "○"}</span><div><strong>${o.name}</strong><p>${o.text}</p><small>${s.objectives.includes(i) ? "COMPLETE" : "REWARD · " + o.reward + " ALLOY"}</small></div></div>`).join(""));
  put("journal-log", s.log.map((l) => `<div class="log-entry ${l.tone}"><time>${clock(l.time)}</time><span>${esc(l.text)}</span></div>`).join(""));
}
let crisisKey = "", lastWarning = -1;
function renderCrisis(s) {
  const c = game && s.status === "playing" ? s.director.crisis : null, el = $("crisis");
  el.hidden = !c || paused;
  if (!c) {
    crisisKey = "";
    lastWarning = -1;
    return;
  }
  const spec = { ...EVENTS[c.kind], ...incidentPresentation(s) }, name = c.kind === "volley" ? SPECIALS[s.encounter.kind][0] : spec.name, key = c.kind + ":" + s.director.count;
  if (key !== crisisKey) {
    crisisKey = key;
    lastWarning = -1;
    $("crisis-announcement").textContent = name + ". Choose an order beside the marked object. " + Math.ceil(c.total) + " seconds.";
  }
  put("crisis", `<h2 id="crisis-title">${name}</h2><strong id="crisis-clock">${Math.ceil(c.remaining)}s</strong><div class="deadline"><b style="width:${c.remaining / c.total * 100}%"></b></div>`);
  el.classList.toggle("urgent", c.remaining <= 3);
  const second = Math.ceil(c.remaining);
  if (second <= 3 && second !== lastWarning && active()) {
    audio.fx("deadline");
    lastWarning = second;
  }
}
function renderEnvironment(s) {
  const f = fieldState(s), shield = efficiency(s, "shields") >= 1.2 || has(s, "harmonics"), sensor = ["pulsar", "nebula"].includes(f.id) && (efficiency(s,
 "sensors") >= 1.15 || has(s, "analysis"));
  const held = s.encounter || s.director.crisis;
  const status = f.id === "sanctuary" ? "Civilian traffic · safe orbit" : held ? "Weather exposure suspended" : s.ops.brace > 0 ? "Barrier holding" : f.burst ? f.pressure ? f.exposed ? shield || sensor ? "Defenses absorbing " + (f.id === "blackhole" ? "tidal stress" : "burst") : s.shield > 0 ? f.active + " · shields draining" : "Hull exposed · raise defenses" : "Burst at destination" : f.active : f.warning ? f.cue + " in " + Math.ceil(f.seconds) + "s" : f.pressure ? f.cue + " · " + Math.ceil(f.seconds) + "s" : "Starbirth · calm skies";
  const urgent = !held && f.pressure > 0 && (f.warning || f.burst);
  put("environment", `${art("cosmos:" + f.art)}<div><strong>${f.name}</strong><span>${status}</span></div>`);
  $("environment").style.setProperty("--field", f.color);
  $("environment").classList.toggle("hazard", !!urgent);
  $("environment").dataset.kind = f.id;
  $("environment").title = f.counter;
}
function render(force = false) {
  syncCutaway();
  const s = game || preview;
  renderCrisis(s);
  renderEnvironment(s);
  const warning = s.oxygen < 35 ? ["Low oxygen", "balanced"] : s.hull < maxHull(s) * 0.35 ? ["Hull critical", "repair"] : Object.values(s.systems).some((v) => v.health < 35) ? ["System damage",
 "repair"] : null;
  $("ship-alert").hidden = !warning || !game;
  if (warning) put("ship-alert", `<span>! ${warning[0]}</span><button data-preset="${warning[1]}">${warning[1] === "repair" ? "Repair" : "Restore life support"}</button>`);
  $("hull-value").innerHTML = Math.ceil(s.hull) + ` <small>/ ${maxHull(s)}</small>`;
  $("shield-value").innerHTML = Math.ceil(s.shield) + ` <small>/ ${maxShield(s)}</small>`;
  $("hull-bar").style.width = s.hull / maxHull(s) * 100 + "%";
  $("shield-bar").style.width = s.shield / maxShield(s) * 100 + "%";
  $("alloy-value").textContent = fmt(s.alloy);
  $("data-value").textContent = fmt(s.data);
  $("fuel-value").textContent = fmt(s.fuel);
  $("oxygen-value").innerHTML = Math.floor(s.oxygen) + `% <small>· ${s.crew.length}</small>`;
  $("sector-number").textContent = "SECTOR " + String(s.sector).padStart(2, "0");
  $("sector-name").textContent = SECTORS[(s.sector - 1) % SECTORS.length][0];
  $("research-dot").hidden = !s.research;
  const veteran = veterancy(s);
  $("crew-experience").hidden = !game || !!game.tutorial;
  $("crew-experience").textContent = "✦ " + veteran.name + " crew · " + fmt(veteran.xp) + " XP";
  $("crew-experience").title = "Battery damage +" + veteran.level * 4 + "% · repair speed +" + veteran.level * 5 + "% · research speed +" + veteran.level * 3 + "%" + (veteran.next ? " · Next rank at " + veteran.next + " XP" : "");
  const form = shipForm(s), next = SHIP_FORMS.find((f) => f.at > s.tech.length);
  $("ship-form").textContent = (captainOf(s) ? captainOf(s).ship + " · " : form.name + " · ") + s.tech.length + " upgrades" + (next ? " / " + next.at + " to " + next.name : "");
  $("quick-streak").hidden = s.ops.combo < 2;
  $("quick-streak").textContent = "Quick orders ×" + s.ops.combo;
  $("pause").textContent = paused ? "▶" : "Ⅱ";
  $("pause").setAttribute("aria-label", paused ? "Resume simulation" : "Pause simulation");
  $("pause-shade").hidden = !paused || !game;
  $("stardate").textContent = "STARDATE " + (2401 + s.sector / 100 + s.time / 1e5).toFixed(2);
  $("flight-status").innerHTML = '<b class="status-dot"></b> ' + (s.encounter ? "Hostile contact" : s.travel ? "On our way" : s.job ? "Drones deployed" : Object.values(s.systems).some((v) => v.health <= 12) ? Object.values(s.systems).filter((v) => v.health <= 12).length + " systems offline" : s.hull < maxHull(s) * 0.4 ? "Hull integrity critical" : "All stations ready");
  $("transit").hidden = !s.travel;
  if (s.travel) {
    $("transit-text").textContent = s.encounter || s.director.crisis ? "HOLDING POSITION" : travelSpeed(s) <= 0 ? "ENGINES OFFLINE" : (s.ops.boost > 0 ? "BOOST · " : "CRUISE · ") + travelSpeed(s).toFixed(1) + "× · " + Math.ceil((1 - s.travel.progress) * s.travel.duration / travelSpeed(s)) + "s TO ARRIVAL";
    $("transit-bar").style.width = s.travel.progress * 100 + "%";
  }
  $("latest-log").lastElementChild.textContent = s.log[0]?.text || "All stations standing by.";
  document.querySelectorAll("[data-speed]").forEach((b) => b.classList.toggle("selected", Number(b.dataset.speed) === speed));
  if (saves?.state) $("save-status").textContent = { "guest": "LOCAL ARCHIVE", "synced": "CLOUD ARCHIVE SAVED", "dirty": "ARCHIVING…", "offline": "OFFLINE ARCHIVE" }[saves.state.kind] || "ARCHIVE READY";
  const focus = document.activeElement, interacting = focus?.tagName === "SELECT" || focus?.closest("#star-map");
  if (view === "ship") {
    renderSystems(s);
    orders(s);
    renderAbilities(s);
    renderDefense(s);
  } else if (!interacting || force) {
    if (view === "map") map(s);
    if (view === "research") research(s);
    if (view === "crew" && (dirty || force)) crew(s);
    if (view === "journal") journal(s);
  }
  spoils.render(game, view === "ship" && !paused && !platformPaused && !$("panel").open && !identityLoading && !resetting);
  guidance.render(game, view === "ship" && !paused && !platformPaused && !$("panel").open && !identityLoading);
  dirty = false;
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button,[data-node]");
  if (!b || b.disabled) return;
  void audio.unlock();
  if (b.dataset.preset && game && !platformPaused && !identityLoading) {
    applyPreset(game, b.dataset.preset, event);
    audio.fx("click");
    dirty = true;
    persist();
    render(true);
  }
  if (b.hasAttribute("data-close-selection")) {
    selectionOpen = false;
    render(true);
  }
  if (b.hasAttribute("data-open-trade")) trade();
  if (b.hasAttribute("data-tactics")) {
    tacticsOpen = !tacticsOpen;
    orders(game);
  }
  if (b.dataset.view) {
    if (b.closest(".command-dock") && ["map", "crew", "research"].includes(b.dataset.view)) {
      changeView("ship");
      scene.setMode({ map: "routes", crew: "crew", research: "build" }[b.dataset.view]);
    } else changeView(b.dataset.view);
  }
  if (b.dataset.system) selectSystem(b.dataset.system);
  if (b.dataset.power) {
    const [id, d] = b.dataset.power.split(":");
    act("power", [id, Number(d)]);
  }
  if (b.dataset.priority) act("priority", b.dataset.priority);
  if (b.dataset.action) {
    if (!act(b.dataset.action)) toast(b.dataset.action === "gate" ? "Complete the Dawn beacon and recover 3 signal fragments to open the final crossing." : "That operation is not available right now.");
  }
  if (b.hasAttribute("data-open-map")) {
    changeView("ship");
    scene.setMode("routes");
  }
  if (b.hasAttribute("data-return-ship")) changeView("ship");
  if (b.dataset.node) {
    selectedNode = Number(b.dataset.node);
    map(game || preview);
  }
  if (b.dataset.course) {
    if (act("course", Number(b.dataset.course))) changeView("ship");
  }
  if (b.hasAttribute("data-captain-power")) act("captain");
  if (b.dataset.ability) act("ability", b.dataset.ability);
  if (b.dataset.treasure) inspectTreasure(b.dataset.treasure);
  if (b.dataset.patch) {
    act("priority", b.dataset.patch);
    if (game.hullRepair) act("repair");
    act("ability", "patch");
  }
  if (b.dataset.response) act("respond", b.dataset.response);
  if (b.dataset.encounter) act("encounter", b.dataset.encounter);
  if (b.dataset.stance) act("stance", b.dataset.stance);
  if (b.dataset.target) act("target", b.dataset.target);
  if (b.dataset.trade) {
    if (!act("trade", b.dataset.trade)) toast("Not enough resources, or supplies already full.");
    else toast("Supplies transferred.");
  }
  if (b.dataset.tech) inspectTech(b.dataset.tech);
  if (b.dataset.branch) {
    branch = b.dataset.branch;
    research(game || preview);
  }
  if (b.dataset.speed) {
    speed = game?.director.crisis || guided(game) ? 1 : Number(b.dataset.speed);
    render(true);
  }
});
document.addEventListener("change", (e) => {
  if (e.target.dataset.crew) act("crew", [Number(e.target.dataset.crew), e.target.value]);
  if (e.target.dataset.order) act(e.target.dataset.order);
});
document.addEventListener("keydown", (e) => {
  if (e.target.closest?.("[data-node]") && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    selectedNode = Number(e.target.closest("[data-node]").dataset.node);
    map(game || preview);
    return;
  }
  if (platformPaused || $("panel").open || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.target.isContentEditable || e.isComposing || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.key.toLowerCase() === "x") {
    e.preventDefault();
    if (!e.repeat) act("intercept");
    return;
  }
  if (e.target.tagName === "BUTTON") return;
  if (["1", "2", "3", "4", "5"].includes(e.key)) {
    e.preventDefault();
    changeView(["ship", "map", "research", "crew", "journal"][Number(e.key) - 1]);
  }
  if (e.code === "Space" || e.key === "Escape") {
    e.preventDefault();
    pause();
  }
  const ability = { q: "boost", e: "brace", r: "patch", g: "pulse" }[e.key.toLowerCase()];
  if (ability) {
    e.preventDefault();
    act("ability", ability);
  }
  if (e.key.toLowerCase() === "c") {
    e.preventDefault();
    act("captain");
  }
  if (e.key.toLowerCase() === "m") mute();
  if (e.key.toLowerCase() === "f") void fullscreen();
});
$("panel").addEventListener("cancel", (e) => {
  e.preventDefault();
  dialogReturn?.();
});
$("panel-close").onclick = () => dialogReturn?.();
$("pause").onclick = pause;
$("resume-inline").onclick = pause;
$("hull-repair").onclick = () => act("repair");
$("help").onclick = () => help(game ? closePanel : welcome);
$("settings").onclick = () => settings(game ? closePanel : welcome);
$("point-defense").onclick = () => act("intercept");
new ResizeObserver(([entry]) => {
  const height = entry.borderBoxSize?.[0]?.blockSize ?? entry.target.offsetHeight;
  scene.bridgeHeight = height;
  document.documentElement.style.setProperty("--bridge-height", height + "px");
}).observe(document.querySelector(".bridge-bar"));
function mute() {
  audio.muted = !audio.muted;
  void audio.unlock();
  savePrefs();
}
$("sound").onclick = mute;
async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("Fullscreen is unavailable. The game already fills this window.");
  }
}
$("fullscreen").onclick = fullscreen;
document.addEventListener("fullscreenchange", () => $("fullscreen").setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Fullscreen"));
function background() {
  if (game?.status === "playing" && !paused) {
    paused = true;
    capture();
    persist(true);
  }
  audio.setActive(false);
  dirty = true;
  render(true);
}
window.addEventListener("blur", background);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) background();
});
window.addEventListener("pagehide", () => {
  capture();
  persist(true);
  audio.setActive(false);
});
$("space").onclick = (e) => {
  if (!game || platformPaused || $("panel").open) return;
  const r = $("space").getBoundingClientRect(), id = renderer.at(e.clientX - r.left, e.clientY - r.top);
  if (id === "ship") {
    renderer.cutaway = !renderer.cutaway;
    syncCutaway();
  } else if (id) {
    const hazard = game.deck.hazards.find((h) => h.room === id);
    if (hazard) scene.activate({ kind: "hazard", id: hazard.id, room: id });
    else if (game.systems[id].health < 100) {
      act("dispatch", { room: id });
      renderer.cutaway = true;
    } else {
      scene.setMode(id === "reactor" ? "crew" : "power");
      if (id !== "reactor") scene.selection = { type: "power", id };
    }
  }
};
$("rankings").onclick = () => {
  if (rankings) {
    analytics.track("feature_used", { feature: "leaderboard" });
    void rankings.open("voidwake", $("rankings"));
  } else toast("Rankings are unavailable. Your local records still save.");
};
function applyProgress(snapshot) {
  progress = snapshot == null ? emptyState() : normalize(snapshot);
  game = null;
  owned = true;
  paused = false;
  closePanel();
  welcome();
  dirty = true;
  render(true);
}
export async function resetProgress() {
  if (!saves || resetting) return;
  capture();
  await scores.checkpoint({ immediate: true });
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  clearTimeout(saveTimer);
  try {
    await saveQueue;
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
    await saves.reset();
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
    applyProgress(null);
    localStorage.removeItem(guestKey);
  } finally {
    resetting = false;
  }
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "voidwake", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress, onIdentity(state) {

      identityLoading = state.loading;
      clearTimeout(saveTimer);
      if (state.loading) {
        game = null;
        progress = emptyState();
        owned = false;
        audio.setActive(false);
      } else {
        applyProgress(state.snapshot);
        if (pendingStart !== null) {
          const resume = pendingStart;
          pendingStart = null;
          start(resume);
        }
      }
    } });
    scores = sdk.createGameScores({ saves, sample, isPlaying: active });
    const openChange = (open) => {
      platformPaused = open;
      if (open) {
        capture();
        persist(true);
        audio.setActive(false);
      }
      dirty = true;
      render(true);
    };
    menu = sdk.mountGameMenu({ gameId: "voidwake", title: "Voidwake", accountApi: saves.auth, container: $("account-menu"), saves, progress: {
 reset: resetProgress }, saveHint: "Your ship, crew and discoveries save locally. Sign in to carry your expedition across devices.", saveSummary: (s) => s.run ? `Sector ${s.run.sector} · ${s.run.tech.length} technologies · ${fmt(s.run.score)} merit` : "A new expedition awaits.",
 formatAllTime: (r) => `Expedition ${fmt(r.expedition || 0)} · Explorer ${fmt(r.explorer || 0)} · Sector ${r.sectors || 0}`, saveDetails: "The complete ship, current journey, encounter, research and discoveries resume exactly where you left them. Account best scores are recorded automatically.",
 resetDescription: "Clear your current Voidwake expedition, research and discoveries. Signed-in account bests and audio settings remain.", resetScope: () => saves.uid ? "Voidwake progress in my account" : "Voidwake guest progress on this device",
 resetContext: () => "Only Voidwake progress resets. Other games and account bests remain.", hasActiveRun: () => game?.status === "playing" || progress.run?.status === "playing",
 beforeNavigate: async () => {
      capture();
      persist(true);
      await saveQueue;
      await saves.flush();
    }, onOpenChange: (open) => {
      if (open) analytics.track("feature_used", { feature: "account_menu" });
      openChange(open);
    } });
    $("account-fallback").remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "voidwake", title: "Voidwake", hostingPath: "/voidwake/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.run || Object.values(guestSeed.records).some(Boolean) ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      owned = false;
      toast("Account archive unavailable. Reload to reconnect safely.");
    } else {
      owned = true;
      progress = normalize(guestSeed);
      welcome();
      if (pendingStart !== null) {
        const resume = pendingStart;
        pendingStart = null;
        start(resume);
      }
    }
    render(true);
  }
}
document.querySelectorAll("[data-icon]").forEach((el) => el.innerHTML = icon(el.dataset.icon));
$("systems-toggle").onclick = () => toggleSystems();
$("systems-close").onclick = () => toggleSystems(false);
$("cutaway").onclick = () => {
  renderer.cutaway = !renderer.cutaway;
  selectionOpen = false;
  syncCutaway();
  render(true);
};
$("sector-chart").onclick = () => changeView("map");
$("chart-toggle").onclick = () => {
  fullChart = !fullChart;
  $("star-map").hidden = !fullChart;
  $("route-options").hidden = fullChart;
  $("chart-toggle").textContent = fullChart ? "Nearby destinations" : "See sector map";
  $("chart-toggle").setAttribute("aria-expanded", String(fullChart));
};
welcome();
systemMarkup();
savePrefs();
render(true);
analytics.loaded();
void connectPlatform();
let last = performance.now(), uiTime = 0, saveTime = 0, accumulator = 0;
function frame(now) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1e3));
  last = now;
  if (active()) {
    accumulator += dt * speed;
    while (accumulator >= 0.05 && active()) {
      tick(game, 0.05, event);
      accumulator -= 0.05;
    }
    saveTime += dt;
    if (saveTime >= 15) {
      persist();
      saveTime = 0;
    }
  } else accumulator = 0;
  const field = game ? fieldState(game) : null;
  audio.travel = game?.travel && !game.encounter && !game.director.crisis ? travelSpeed(game) : 0;
  audio.environment = field?.id;
  audio.danger = !!game?.deck.hazards.length || !!game?.deck.projectiles.length || !!(field?.exposed && (field.burst || field.warning)) || !!game && game.hull < maxHull(game) * 0.35;
  audio.combat = !!game?.encounter || !!game?.director.crisis;
  const previewing = dialogKind === "settings" && audio.active;
  audio.setActive(previewing || active());
  audio.update();
  if (!document.hidden) {
    renderer.draw(game || preview, now / 1e3, active() || !game, speed);
    if (game) scene.draw(game, view === "ship" && !paused && !platformPaused && !$("panel").open && !identityLoading);
    else {
      $("world-controls").hidden = $("scene-modes").hidden = $("order-tray").hidden = $("order-hint").hidden = true;
    }
  }
  uiTime += dt;
  if (uiTime > 0.25 || dirty) {
    render();
    uiTime = 0;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ game: game ? structuredClone(game) : null, progress: structuredClone(progress), identityLoading, owned, active: active(),
 paused, platformPaused, view, speed, scoreState: scores?.state?.kind, audio: { state: audio.context?.state, muted: audio.muted, music: audio.music,
 effects: audio.effects, voices: audio.voices.size } });
