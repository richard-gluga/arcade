import { AREAS, HEROES, ACTIONS, EDICTS, ENGINE_PHASES, Combat, restoreParty, stats, levelFor, settleCombat, move, findPath, distance, clamp } from "./core.js";
import { Renderer } from "./renderer.js";
import { AudioScene } from "./audio.js";
import { createAction, advanceAction } from "./animation.js";
import { contract, readCheckpoint, commitStory, checkpointAt, checkpointSummary } from "./checkpoints.js";
import { objectiveFor, journalFor, travel, worldPresentation } from "./world.js";
import { createOpening } from "./opening.js";
import { createSwitchyard } from "./switchyard.js";
import { createGlassroot } from "./glassroot.js";
import { createObservatory } from "./observatory.js";
import { createMemorial } from "./memorial.js";
import { createArchive } from "./archive.js";
import { createPreparation } from "./preparation.js";
import { createSpire } from "./spire.js";
import { createEnding, MEMORY_POLICIES } from "./ending.js";
import { endingStory } from "./ending-story.js";
import { spireStory } from "./spire-story.js";
import { preparationStory } from "./preparation-story.js";
import { archiveStory } from "./archive-story.js";
import { createCrownward } from "./crownward.js";
import { crownwardStory } from "./crownward-story.js";
import { memorialStory } from "./memorial-story.js";
import { createPersonal } from "./personal.js";
import { personalStory } from "./personal-story.js";
import { observatoryStory } from "./observatory-story.js";
import { glassrootStory } from "./glassroot-story.js";
import { createBrinewake } from "./brinewake.js";
import { createFloodworks } from "./floodworks.js";
import { floodworksStory } from "./floodworks-story.js";
import { createStation } from "./station.js";
import { commitCue } from "./story.js";
import { openingStory } from "./opening-story.js";
import { switchyardStory } from "./switchyard-story.js";
import { stationStory } from "./station-story.js";
import { brinewakeStory } from "./brinewake-story.js";
import { WORLD, TOWNS, destinationStatus, routeTo, routesFrom, movedProfile } from "./travel.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), fmt = (n) => Math.round(n).toLocaleString();
const titleSaveButton = document.createElement("button");
titleSaveButton.className = "title-save-status";
titleSaveButton.hidden = true;
titleSaveButton.onclick = () => menu?.open();
document.querySelector(".title-note").after(titleSaveButton);
const savedLocationNote = document.createElement("p");
savedLocationNote.className = "title-note";
savedLocationNote.hidden = true;
titleSaveButton.after(savedLocationNote);
const PREFS = "neon-requiem:preferences:v1";
let preferences = {};
try {
  preferences = JSON.parse(localStorage.getItem(PREFS)) || {};
} catch {
}
export const renderer = new Renderer($("scene"));
export const audio = new AudioScene(preferences.sound !== false);
renderer.reduced = preferences.reduced ?? matchMedia("(prefers-reduced-motion: reduce)").matches;
document.body.classList.toggle("reduced", renderer.reduced);
$("motion-option").checked = renderer.reduced;
let profile = readCheckpoint(null), mode = "title", combat = null, identityLoading = true, resetting = false, platformPaused = false, focused = document.hasFocus(),
 saves = null, scores = null, menu = null, rankings = null;
let player = { x: 785, y: 740, flip: false, back: false }, companion = { x: 735, y: 768, flip: false, moving: false }, path = [], pendingPoint = null,
 nearby = null, dialogue = null, transitionTask = null;
let moving = false, busy = 0, selectedAction = null, selectedTarget = 0, portraitVersion = 0, markerKey = "", last = 0, hudTimer = 0, saveTimer = 0,
 stepTimer = 0, toastTimer = null, savePending = Promise.resolve(), sceneGeneration = 0, privacyPaused = false, unsupportedCheckpoint = false;
let battleSequence = null;
const keys = /* @__PURE__ */ new Set();
let touchDirection = null;
const unavailableScene = () => !Object.hasOwn(AREAS, profile.area);
const locked = () => identityLoading || resetting || platformPaused || privacyPaused;
const paused = () => locked() || !focused || document.hidden || !!document.querySelector("dialog[open]");
const analyticsMode = () => {
  const area = combat?.profile.area ?? profile.area;
  return combat?.practice ? "practice" : combat?.boss ? "guardian" : area.startsWith("station_") ? "station" : area.startsWith("reactor") ? "reactor" : "field";
};
const analytics = createGameAnalytics({ gameId: "neon-requiem", mode: analyticsMode, isPlaying: () => !paused() && !dialogue && !transitionTask && ["explore",
 "battle"].includes(mode) });
function storePreferences() {
  try {
    localStorage.setItem(PREFS, JSON.stringify(preferences));
  } catch {
  }
}
function clearInput() {
  keys.clear();
  touchDirection = null;
  path = [];
  pendingPoint = null;
  moving = false;
}
function clearBattleAnimation() {
  battleSequence = null;
  renderer.action = null;
  renderer.effects = [];
}
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("visible"), 3800);
}
function syncPause() {
  if (paused() || dialogue) clearInput();
  audio.setActive(!locked() && focused && !document.hidden && !document.querySelector("dialog[open]:not(#result-dialog)"));
  $("game").inert = locked();
  last = performance.now();
}
function openDialog(id) {
  clearInput();
  if (!$(id).open) $(id).showModal();
  syncPause();
}
function closeDialog(id) {
  $(id).close();
  syncPause();
}
function soundscape() {
  const visible = worldPresentation(profile), restored = profile.area === "clinic" ? visible.clinicLight === "steady" : profile.area === "market" && visible.marketLight === "steady" || profile.area === "glassroot" && visible.glassrootSupply === "measured";
  audio.setScene(mode === "battle" ? "battle" : profile.area === "market" && profile.journey.events.includes("ending_settled") ? "market-morning" : profile.area + (restored ? "-restored" : ""));
}
function setMode(next) {
  mode = next;
  document.body.dataset.mode = mode;
  $("title-screen").hidden = mode !== "title";
  $("explore-hud").hidden = mode !== "explore";
  $("battle-hud").hidden = !["battle", "result"].includes(mode);
  soundscape();
  markerKey = "";
}
function updateStart() {
  const unavailable = unavailableScene(), ready = renderer.loaded && !identityLoading && !resetting && !unavailable && !unsupportedCheckpoint;
  $("start-button").disabled = !ready;
  $("start-label").textContent = !renderer.loaded ? "Painting the city…" : identityLoading ? "Opening your progress…" : unsupportedCheckpoint ? "Newer save needs an updated build" : unavailable ? "Saved district needs a newer build" : profile.started ? "Continue your journey" : "Enter the district";
  savedLocationNote.hidden = !unavailable || identityLoading;
  savedLocationNote.textContent = unavailable ? `Saved in ${WORLD[profile.area]?.name ?? "another district"}. This location is not available in this build. Your checkpoint is preserved.` : "";
  if (unavailable && !identityLoading) titleSaveButton.hidden = false;
}
function saveStatus(state2) {
  if (state2.kind === "loading") unsupportedCheckpoint = false;
  if (state2.kind === "unsupported") unsupportedCheckpoint = true;
  updateStart();
  const labels = { loading: "Opening your progress…", local: "Progress saved on this device · Guest", synced: "Progress saved to your account",
 queued: "Saved locally · waiting to sync", sending: "Syncing your progress…", offline: "Offline · saved locally", unverified: "Verify your email for cloud saves",
 choice: "Cloud progress is ready · choose your save", conflict: "Save conflict · open Account", unsupported: "Newer save preserved · update needed",
 error: "Cloud unavailable · open Account", "storage-error": "Storage unavailable · keep this tab open", "session-only": "Session only · keep this tab open" };
  const label = labels[state2.kind] ?? "Progress ready · open Account";
  $("save-status").textContent = label;
  titleSaveButton.textContent = label;
  titleSaveButton.hidden = !unavailableScene() && !["choice", "conflict", "unsupported", "storage-error", "error"].includes(state2.kind);
}
function apply(snapshot) {
  sceneGeneration++;
  renderer.echoTrain = null;
  renderer.capacityPreview = null;
  if (snapshot && !contract.validState(snapshot)) {
    saveStatus({ kind: "unsupported" });
    return;
  }
  if (combat && mode === "battle") analytics.end("quit", profile.score);
  profile = readCheckpoint(snapshot);
  combat = null;
  dialogue = null;
  transitionTask = null;
  busy = 0;
  selectedAction = null;
  $("dialogue").hidden = true;
  $("transition").hidden = true;
  clearInput();
  clearBattleAnimation();
  for (const d of document.querySelectorAll("dialog[open]")) d.close();
  setMode("title");
  player = { x: profile.x, y: profile.y, flip: false, back: false };
  companion = { x: player.x - 42, y: player.y + 22, flip: false, moving: false };
  updateStart();
  renderHUD();
  syncPause();
}
function checkpoint() {
  if (identityLoading || resetting || !saves?.ready || saves.blocked || unavailableScene() || mode === "battle" || !profile.started) return;
  const snapshot = checkpointAt(profile, player);
  profile = snapshot;
  if (!contract.validState(snapshot)) {
    saveStatus({ kind: "unsupported" });
    return;
  }
  savePending = saves.stage(snapshot);
  void savePending.catch(() => saveStatus({ kind: "storage-error" }));
}
function captureScore() {
  if (!identityLoading && !resetting && profile.started) void scores?.checkpoint({ immediate: true });
}
function transition(label, callback, assets = Promise.resolve()) {
  clearInput();
  dialogue = null;
  $("dialogue").hidden = true;
  $("transition-label").textContent = label;
  $("transition").dataset.phase = "loading";
  $("transition").hidden = false;
  const task = { time: 0, applied: false, ready: false, generation: sceneGeneration, callback };
  transitionTask = task;
  void assets.then(() => {
    if (transitionTask === task && task.generation === sceneGeneration) task.ready = true;
  }).catch(() => {
    if (transitionTask !== task || task.generation !== sceneGeneration) return;
    transitionTask = null;
    $("transition").hidden = true;
    toast("This scene’s artwork could not load. Check your connection and try that route again.");
  });
}
function renderParty(container, heroes, { battle = false } = {}) {
  const html = heroes.map((h, i) => {
    const live = battle ? h : { ...stats(i, profile.xp), hp: profile.hp[i], mp: profile.mp[i] }, canTarget = battle && selectedAction && ACTIONS[selectedAction].target === "ally" && combat.allowed(selectedAction,
 i), active = battle && combat.actor === i && combat.phase === "player";
    return `<${battle ? "button" : "div"} class="hero-card ${live.hp <= 0 ? "fallen" : ""} ${active ? "active" : ""} ${canTarget ? "targetable" : ""}" ${battle ? `data-hero="${i}" aria-label="${live.name}, ${live.hp} of ${live.maxHp} HP${canTarget ? ", choose target" : ""}"` : ""}><canvas width="100" height="130" data-portrait="${live.sprite}" aria-hidden="true"></canvas><div class="hero-info"><div class="hero-title"><b>${live.name}</b><small>LV. ${live.level}</small></div><div class="hero-role">${live.role}</div><div class="stat-line"><span>HP</span><b>${live.hp} <span>/ ${live.maxHp}</span></b></div><div class="bar"><i style="width:${live.hp / live.maxHp * 100}%"></i></div><div class="stat-line"><span>MP</span><b>${live.mp} <span>/ ${live.maxMp}</span></b></div><div class="bar mp"><i style="width:${live.mp / live.maxMp * 100}%"></i></div></div>${battle ? `<span class="hero-guard">${[live.guard ? "GUARD" : null,
 combat?.enemies.some((e) => (e.kind === "conductor" || e.kind === "requiem_engine" && e.queuedMode === "marked") && e.charging && e.marked === i) ? "MARKED" : null,
 live.wardRounds ? `WARD ${live.wardRounds}` : null, live.shield ? `SHIELD ${live.shield}` : null, live.anchorSource !== null ? "ANCHORED" : null].filter(Boolean).join(" · ")}</span>` : ""}</${battle ? "button" : "div"}>`;
  }).join("");
  const signature = html + portraitVersion;
  if (container.dataset.signature !== signature) {
    container.innerHTML = html;
    container.dataset.signature = signature;
    container.querySelectorAll("[data-portrait]").forEach((c) => renderer.portrait(c, +c.dataset.portrait));
  }
}
function renderHUD() {
  if (!profile || unavailableScene()) return;
  const a = AREAS[profile.area], objective = objectiveFor(profile);
  $("location-sub").textContent = a.subtitle;
  $("location-name").textContent = a.name;
  $("area-state").textContent = a.safe ? "Sanctuary · No encounters" : "Placed sentries · Cleared routes stay clear";
  $("area-dot").style.background = a.safe ? "var(--mint)" : "var(--red)";
  $("map-label").textContent = a.safe ? "DISTRICT MAP" : profile.area.startsWith("station_") ? "STATION MAP" : profile.area.startsWith("flood_") ? "FLOODWORKS MAP" : "DUNGEON MAP";
  document.querySelector(".weather").textContent = profile.area === "market" ? profile.journey.events.includes("ending_settled") ? " / MORNING HAZE" : " / LIGHT RAIN" : a.safe ? " / SHELTER" : " / AETHER STATIC";
  $("objective-title").textContent = objective.title;
  $("objective-copy").textContent = objective.text;
  const chapter = contract.journey.chapter(profile);
  document.querySelector("#objective .eyebrow").textContent = "◇ " + ({ 1: "A BORROWED HEARTBEAT", 2: "THE LAST TRAIN", 3: "THE DROWNED REGISTER",
 4: "WHAT THE GARDEN KEEPS", 7: "AFTER THE REQUIEM" }[chapter] ?? "CHAPTER " + chapter);
  renderParty($("party-hud"), HEROES.slice(0, profile.quest >= 1 ? 2 : 1));
  if (["battle", "result"].includes(mode)) renderBattle();
}
function renderMarkers() {
  if (mode !== "explore") return;
  const points = renderer.getPoints(profile), key = profile.area + ":" + JSON.stringify([profile.campaign, profile.journey]) + ":" + profile.chest;
  if (markerKey !== key) {
    markerKey = key;
    const container = $("world-markers"), existing = new Map([...container.children].map((el) => [el.dataset.point, el]));
    for (const [index, p] of points.entries()) {
      let el = existing.get(p.id);
      existing.delete(p.id);
      if (!el) {
        el = document.createElement("button");
        el.className = "marker";
        el.dataset.point = p.id;
        el.innerHTML = '<span class="marker-symbol"><span></span></span><span class="marker-name"></span>';
      }
      el.style.setProperty("--marker-color", p.color);
      el.setAttribute("aria-label", `${p.name}: ${p.role}`);
      el.querySelector(".marker-symbol span").textContent = p.icon;
      el.querySelector(".marker-name").textContent = p.name;
      if (container.children[index] !== el) container.insertBefore(el, container.children[index] ?? null);
    }
    for (const el of existing.values()) {
      if (el === document.activeElement) $("scene").focus({ preventScroll: true });
      el.remove();
    }
  }
  const objectiveRect = $("objective").getBoundingClientRect(), headerBottom = document.querySelector(".topbar").getBoundingClientRect().bottom;
  for (const p of points) {
    const el = $("world-markers").querySelector(`[data-point="${p.id}"]`), screen = renderer.project(p.x, p.y - (p.markerOffset ?? (p.sprite === null ? 26 : ["warden",
 "conductor", "dredger", "glasshart", "memorial_keeper", "adjudicator", "requiem_engine"].includes(p.id) ? 147 : 111))), w = el.offsetWidth,
 h = el.offsetHeight;
    if (screen.x > 0 && screen.x < renderer.width) {
      screen.y = Math.max(screen.y, headerBottom + h + 10);
      if (screen.y > objectiveRect.top && screen.y - h < objectiveRect.bottom && screen.x + w / 2 > objectiveRect.left && screen.x - w / 2 < objectiveRect.right) screen.x = objectiveRect.right < renderer.width / 2 ? objectiveRect.right + w / 2 + 10 : objectiveRect.left - w / 2 - 10;
    }
    el.style.left = screen.x + "px";
    el.style.top = screen.y + "px";
    el.classList.toggle("near", nearby?.id === p.id);
  }
  const canInteract = nearby && !dialogue && !transitionTask;
  $("interact-button").hidden = !canInteract;
  if (canInteract) $("interact-label").textContent = (nearby.sprite === null ? "" : "Talk to ") + nearby.name;
  renderer.minimap($("map"), profile, player);
}
function start() {
  if (locked() || !renderer.loaded || transitionTask || unavailableScene() || unsupportedCheckpoint) return;
  void audio.unlock();
  const enter = () => {
    setMode("explore");
    profile.started = true;
    clearInput();
    checkpoint();
    renderHUD();
    $("scene").focus({ preventScroll: true });
    toast(objectiveFor(profile).text);
  };
  if (profile.area === "market" && !profile.journey.events.includes("broadcast_sent")) enter();
  else transition(AREAS[profile.area].name, enter, renderer.loadArea(profile.area, profile));
}
function approach(id) {
  if (mode !== "explore" || paused() || dialogue || transitionTask) return;
  const point = renderer.getPoints(profile).find((p) => p.id === id);
  if (!point) return;
  if (distance(player, point) < 105) {
    interact(point);
    return;
  }
  path = findPath(profile.area, player, { x: point.x, y: point.y + 35 });
  pendingPoint = point;
  renderer.pointer = { x: point.x, y: point.y, area: profile.area, born: renderer.time };
}
function say(speaker, role, sprite, text, choices) {
  clearInput();
  dialogue = { speaker, role, sprite, text, choices };
  const spoken = dialogue, generation = sceneGeneration;
  $("dialogue").hidden = false;
  $("speaker-name").textContent = speaker;
  $("speaker-role").textContent = role;
  $("dialogue-text").textContent = text;
  $("dialogue-choices").innerHTML = "";
  for (const [label, run] of choices) {
    const button = document.createElement("button");
    button.textContent = label;
    button.onclick = () => {
      if (paused() || dialogue !== spoken || generation !== sceneGeneration) return;
      audio.effect("ui");
      run();
    };
    $("dialogue-choices").append(button);
  }
  $("dialogue-portrait").hidden = sprite === null;
  renderer.portrait($("dialogue-portrait"), sprite, true);
  $("dialogue-choices").firstElementChild?.focus({ preventScroll: true });
}
function closeDialogue() {
  renderer.echoTrain = null;
  opening.cancel();
  switchyard.cancel();
  station.cancel();
  brinewake.cancel();
  floodworks.cancel();
  glassroot.cancel();
  observatory.cancel();
  personal.cancel();
  memorial.cancel();
  crownward.cancel();
  archive.cancel();
  preparation.cancel();
  spire.cancel();
  ending.cancel();
  dialogue = null;
  $("dialogue").hidden = true;
  clearInput();
  $("scene").focus({ preventScroll: true });
}
function recover() {
  restoreParty(profile);
  audio.effect("heal");
  renderHUD();
  checkpoint();
}
function commit(command) {
  if (locked() || mode !== "explore") return false;
  const result = commitStory(profile, command);
  if (!result.changed) {
    if (result.reason !== "unchanged") toast(result.reason === "missing_prerequisite" ? "Finish the earlier step in your journal first." : result.reason === "wrong_power" ? "Check the intake power selector." : result.reason === "wrong_puzzle" ? "Review the written puzzle instructions." : "That step is already recorded.");
    return false;
  }
  profile = result.profile;
  markerKey = "";
  soundscape();
  const cue = commitCue(command, openingStory) ?? commitCue(command, switchyardStory) ?? commitCue(command, stationStory) ?? commitCue(command,
 brinewakeStory) ?? commitCue(command, floodworksStory) ?? commitCue(command, glassrootStory) ?? commitCue(command, observatoryStory) ?? commitCue(command,
 personalStory) ?? commitCue(command, memorialStory) ?? commitCue(command, crownwardStory) ?? commitCue(command, archiveStory) ?? commitCue(command,
 preparationStory) ?? commitCue(command, spireStory) ?? commitCue(command, endingStory);
  if (cue) audio.effect(cue);
  renderHUD();
  checkpoint();
  return true;
}
const opening = createOpening({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, buy, finish: showEpilogue, route: (id) => travel(profile, id), travel: changeArea, areaName: (area) => WORLD[area].name,
 battle: beginBattle, transit: openTransit });
const switchyard = createSwitchyard({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, buy, finish: showStationEpilogue });
const station = createStation({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, battle: beginBattle, approach, echo: () => {
  renderer.echoTrain = { age: 0 };
  audio.effect("voice");
} });
const brinewake = createBrinewake({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, buy });
const floodworks = createFloodworks({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, battle: beginBattle, approach });
const glassroot = createGlassroot({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, buy });
const observatory = createObservatory({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, battle: beginBattle, approach, previewCapacity: (value) => {
  renderer.capacityPreview = value;
} });
const personal = createPersonal({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, base: baseInteract });
const memorial = createMemorial({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, battle: beginBattle, approach, base: (point) => switchyard(point) });
const crownward = createCrownward({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, buy, battle: beginBattle, approach, base: (point) => opening(point) });
const archive = createArchive({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, battle: beginBattle, approach, other: (point) => {
  if (personal(point)) return;
  baseInteract(point);
} });
const preparation = createPreparation({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, toast, approach, other: (point) => {
  if (archive(point)) return;
  if (personal(point)) return;
  baseInteract(point);
} });
const spire = createSpire({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, recover, toast, battle: beginBattle, approach });
const ending = createEnding({ profile: () => profile, epoch: () => sceneGeneration, canAct: () => !paused() && mode === "explore" && !transitionTask,
 say, close: closeDialogue, commit, toast, approach, other: (point) => {
  if (point.id === "city_notice") {
    priorInteraction(point);
    return;
  }
  if (personal(point)) return;
  baseInteract(point);
}, finish: showCampaignComplete });
function interact(point = nearby) {
  if (!point || paused() || mode !== "explore" || transitionTask) return;
  void audio.unlock();
  opening.cancel();
  switchyard.cancel();
  station.cancel();
  brinewake.cancel();
  floodworks.cancel();
  glassroot.cancel();
  observatory.cancel();
  personal.cancel();
  memorial.cancel();
  crownward.cancel();
  archive.cancel();
  preparation.cancel();
  spire.cancel();
  ending.cancel();
  if (ending(point)) return;
  priorInteraction(point);
}
function priorInteraction(point) {
  if (spire(point)) return;
  if (preparation(point)) return;
  if (archive(point)) return;
  if (personal(point)) return;
  baseInteract(point);
}
function baseInteract(point) {
  if (crownward(point)) return;
  if (memorial(point)) return;
  if (profile.area === "switchyard" && switchyard(point)) return;
  if (profile.area === "brinewake" && brinewake(point)) return;
  if (observatory(point)) return;
  if (profile.area === "glassroot" && glassroot(point)) return;
  if ((profile.area.startsWith("flood_") || profile.area === "brinewake") && floodworks(point)) return;
  if (profile.area.startsWith("station_") && station(point)) return;
  opening(point);
}
function buy(item, cost, label, reopen = () => opening(AREAS.market.points.find((p) => p.id === "ren"))) {
  if (profile.credits < cost) {
    toast("Not enough credits. Public recovery is always free.");
    reopen();
    return;
  }
  if (profile[item] >= 99) {
    toast("You cannot carry any more.");
    reopen();
    return;
  }
  profile.credits -= cost;
  profile[item]++;
  audio.effect("ui");
  checkpoint();
  toast(label + " added to your supplies.");
  reopen();
}
function changeArea(route) {
  const next = movedProfile(profile, route, AREAS);
  if (next.reason) {
    toast(next.reason);
    return;
  }
  route = next.route;
  station.resetReview();
  floodworks.resetReview();
  observatory.resetReview();
  personal.resetReview();
  renderer.echoTrain = null;
  captureScore();
  checkpoint();
  transition(AREAS[route.area].name, () => {
    const arrival = movedProfile(profile, route, AREAS);
    if (arrival.reason) {
      toast(arrival.reason);
      return;
    }
    profile = arrival.profile;
    player = { x: profile.x, y: profile.y, flip: false, back: false };
    companion = { x: player.x - 35, y: player.y + 20, flip: false, moving: false };
    setMode("explore");
    checkpoint();
    renderHUD();
  }, renderer.loadArea(route.area, profile));
}
function beginBattle(encounterId) {
  if (mode !== "explore" || locked() || transitionTask) return;
  const practice = encounterId === "guardian_practice", command = { type: "encounter", id: encounterId };
  const status = practice ? profile.area === "market" && profile.campaign.events.includes("heart_voice") ? "ready" : "missing_prerequisite" : Object.hasOwn(contract.journey.ENCOUNTERS,
 encounterId) ? contract.journey.actionStatus(profile, command) : contract.campaign.campaignActionStatus(profile.campaign, command, profile.area);
  if (status !== "ready") {
    toast("Follow the current journal objective before engaging this sentry.");
    return;
  }
  const engine = encounterId === "requiem_engine", adjudicator = encounterId === "adjudicator", keeper = encounterId === "memorial_keeper", glasshart = encounterId === "glasshart",
 dredger = encounterId === "dredger", conductor = encounterId === "conductor", rail = profile.area.startsWith("station_"), boss = practice || encounterId === "warden" || conductor || dredger || glasshart || keeper || adjudicator || engine;
  checkpoint();
  clearInput();
  clearBattleAnimation();
  audio.effect("encounter");
  transition(practice ? "GUARDIAN PRACTICE" : engine ? "REQUIEM ENGINE" : adjudicator ? "THE ADJUDICATOR" : keeper ? "MEMORIAL KEEPER" : conductor ? "THE CONDUCTOR" : dredger ? "THE DREDGER" : glasshart ? "THE GLASSHART" : boss ? "THE HOLLOW WARDEN" : "A HOSTILE FREQUENCY",
 () => {
    combat = new Combat(profile, { boss, practice, encounterId: practice ? null : encounterId });
    selectedAction = null;
    selectedTarget = 0;
    busy = 0.55;
    setMode("battle");
    analytics.start(analyticsMode());
    $("battle-title").textContent = practice ? "Guardian practice" : engine ? "Requiem Engine" : adjudicator ? "The Adjudicator" : keeper ? "Memorial Keeper" : conductor ? "The Conductor" : dredger ? "The Dredger" : glasshart ? "The Glasshart" : boss ? "The Hollow Warden" : encounterId === "intake_drone" ? "The intake watch" : rail ? "The station watch" : profile.area.startsWith("flood_") ? "The floodworks watch" : profile.area.startsWith("observatory_") ? "The observatory watch" : profile.area.startsWith("spire_") ? encounterId === "echo_sentry" ? "Echo guardian" : "Distribution guardian" : profile.area.startsWith("archive_") ? encounterId === "records_sentry" ? "The records sentry" : "The archive indexer" : "The maintenance watch";
    $("battle-label").textContent = practice ? "TRAINING / MECHANICAL RECORDING" : engine ? "RESET ASSEMBLY / THREE PHASES" : adjudicator ? "CIVIC GUARDIAN / COMMAND SEALS" : keeper ? "SIGNAL GUARDIAN / ADAPTIVE COILS" : conductor ? "RAIL GUARDIAN / MARKED SEQUENCES" : dredger ? "PUMP GUARDIAN / ARMORED INTAKE" : glasshart ? "LOCAL GUARDIAN / SHIELD & MENDING" : boss ? "GUARDIAN / CONTROL SHELL" : rail ? "SENTRY / SEALED STATION" : profile.area.startsWith("flood_") ? "SENTRY / FLOODWORKS" : profile.area.startsWith("observatory_") ? "SENTRY / ROOTBOUND OBSERVATORY" : profile.area.startsWith("spire_") ? "SENTRY / CHOIR SPIRE" : profile.area.startsWith("archive_") ? "SENTRY / CIVIC ARCHIVE" : "SENTRY / HOLLOW REACTOR";
    message(practice ? "Practice freely. Your real supplies and score stay as they were. Withdraw at any time." : engine ? "Lantern care is holding. Break the Martial routing seal to remove siphon armor. Watch phase, weakness and announced targets." : adjudicator ? "Read ACTIVE and NEXT edicts. Break a seal to lift its ban; Guard and Mend remain available." : keeper ? "Fire leaves it weak to lightning; lightning leaves it weak to fire. Interrupt its sweep, or Guard both heroes." : conductor ? "Watch the marked hero. Interrupt an announced charge, or guard its target. Track changes also change the weakness." : dredger ? "Braced hull reduces damage by 45%. Bypass and grounding expose the charging intake. Interrupt, or Guard both heroes." : glasshart ? "Choose a support: Shield root reduces guardian damage; Mending root heals it. Interrupt announced restoration." : boss ? "Disable the shell. Containment has its independent feed." : "Strike the machine’s weakness. Cleared sentries stay cleared.");
    renderBattle();
  }, Promise.all([renderer.loadBattle(encounterId), ...profile.journey.events.includes("broadcast_sent") ? [renderer.loadArea("market", profile)] : []]));
}
function message(text) {
  $("battle-message").textContent = text;
}
function renderBattle() {
  if (!combat) return;
  $("round-label").textContent = "ROUND " + String(combat.round).padStart(2, "0");
  $("turn-order").innerHTML = '<span class="turn-label">TURN ORDER</span>' + combat.heroes.map((h, i) => h.hp > 0 ? `<span class="turn-chip ${combat.phase === "player" && combat.actor === i ? "current" : ""}">${h.name}</span>` : "").join("") + combat.enemies.filter((e) => e.hp > 0 && !e.support).map((e) => `<span class="turn-chip enemy">${e.kind === "requiem_engine" ? "Engine" : e.kind === "echo_watch" ? "Echo guardian" : e.kind === "distribution_watch" ? "Distribution" : e.kind === "adjudicator" ? "Adjudicator" : e.kind === "memorial_keeper" ? "Keeper" : e.kind === "glasshart" ? "Glasshart" : e.kind === "conductor" ? "Conductor" : e.kind === "dredger" ? "Dredger" : e.kind === "warden" ? "Warden" : ["drone",
 "signal", "root_watch", "archive_indexer"].includes(e.kind) ? "Drone" : "Sentinel"}</span>`).join("");
  renderParty($("battle-party"), combat.heroes, { battle: true });
  if (combat.encounterId === "requiem_engine") $("battle-label").textContent = "PHASE " + combat.engineStage + " / " + ENGINE_PHASES[combat.engineStage].toUpperCase();
  const status = (e) => e.kind === "requiem_engine" ? e.interrupted ? "SEQUENCE INTERRUPTED" : e.charging ? "⚠ NEXT: " + (e.queuedMode === "marked" ? combat.heroes[e.marked]?.name : "BOTH HEROES") : combat.engineStage === 1 && combat.supportActive("martial_seal") ? "SIPHON ARMOR · Damage −35%" : "ARMOR RELEASED · Full damage" : e.kind === "echo_coil" ? "Guardian damage −35% · Lightning weak" : e.kind === "echo_watch" ? e.interrupted ? "DISCHARGE INTERRUPTED" : e.charging ? "⚠ DISCHARGE · BOTH HEROES" : combat.supportActive("echo_coil") ? "BRACED · Damage −35% · Fire weak" : "UNBRACED · Fire weak" : e.kind === "martial_seal" ? combat.engineStage && combat.engineStage < 3 ? "Phase 3: weapon ban · Fire weak" : "Bans Attack / Interrupt · Fire weak" : e.kind === "arcane_seal" ? combat.engineStage && combat.engineStage < 3 ? "Phase 3: spell ban · Lightning weak" : "Bans Arc bolt / Cinder · Lightning weak" : e.kind === "adjudicator" ? "NEXT: " + (EDICTS[combat.edict("next")]?.name ?? "No seal") : e.kind === "shield_root" ? "Guardian damage −40% · Fire weak" : e.kind === "mending_root" ? "Guardian heals 30 HP · Fire weak" : e.kind === "glasshart" ? e.interrupted ? "RESTORATION INTERRUPTED" : e.charging ? "RESTORE: " + (e.restoreTarget === null ? "guardian +80 HP" : combat.enemies[e.restoreTarget].name) : combat.supportActive("shield_root") ? "SHIELDED · Damage −40%" : "UNSHIELDED · Full damage" : e.interrupted ? "SEQUENCE INTERRUPTED" : e.charging ? e.kind === "conductor" ? "⚠ MARKED" +
": " + combat.heroes[e.marked]?.name : "⚠ OVERLOAD NEXT ROUND" : e.weak === "fire" ? "♨ Weak to fire" : "ϟ Weak to lightning";
  const targetHTML = combat.enemies.map((e, i) => `<button class="enemy-target ${combat.encounterId === "requiem_engine" ? "engine-target" : ""} ${e.kind === "dredger" ? "dredger" : ""} ${["glasshart",
 "adjudicator", "requiem_engine"].includes(combat.encounterId) ? "glasshart-target" : ""} ${e.hp <= 0 ? "dead" : ""} ${selectedAction && ACTIONS[selectedAction].target === "enemy" ? "pickable" : ""} ${selectedTarget === i ? "selected" : ""}" data-enemy="${i}" aria-label="Target ${e.name}, ${e.hp} HP, weak to ${e.weak}, ${status(e)}" ${e.hp <= 0 ? "disabled" : ""}><b>${e.name}</b><small>${status(e)}</small>${e.kind === "requiem_engine" ? `<small>Weak to ${e.weak} · ${e.hp} HP</small>` : ""}${e.kind === "memorial_keeper" ? `<small>ADAPTIVE COILS · Weak to ${e.weak}</small>` : ""}${["glasshart",
 "adjudicator"].includes(e.kind) ? "<small>Weak to lightning · " + e.hp + " HP</small>" : ""}${e.kind === "dredger" ? `<small>${e.braced ? "BRACED HULL · Damage −45%" : "INTAKE EXPOSED · Full damage"} · Weak to lightning</small>` : ""}${e.kind === "conductor" ? `<small>TRACK ${e.track + 1} · Weak to ${e.weak}</small>` : ""}<div class="bar"><i style="width:${e.hp / e.maxHp * 100}%"></i></div></button>`).join("");
  if ($("enemy-targets").dataset.markup !== targetHTML) {
    $("enemy-targets").innerHTML = targetHTML;
    $("enemy-targets").dataset.markup = targetHTML;
  }
  positionTargets();
  const ready = combat.phase === "player" && busy <= 0 && !battleSequence && mode === "battle";
  $("command-title").textContent = battleSequence ? "ACTION IN PROGRESS" : combat.phase === "player" ? combat.heroes[combat.actor].name.toUpperCase() + "’S TURN" : combat.phase === "enemy" ? "ENEMY TURN" : "ENCOUNTER RESOLVED";
  $("command-hint").textContent = selectedAction ? "Choose a target" : `RESONANCE ${combat.energy}%`;
  const markup = combat.actionIds().map((id, index) => {
    const a = ACTIONS[id];
    return [id, a, index];
  }).map(([id, a, index]) => {
    const target = a.target === "enemy" ? combat.enemies.findIndex((e) => e.hp > 0) : a.target === "ally" ? id === "potion" ? 0 : combat.heroes.findIndex((h) => h.hp > 0 && (id !== "anchor" || h.id !== combat.actor)) : 0;
    const enabled = ready && combat.allowed(id, target);
    const cost = id === "potion" ? `×${combat.potions}` : id === "ether" ? `×${combat.ethers}` : id === "burst" ? `${combat.energy}%` : id === "duet" ? "50 RES" : a.cost ? `${a.cost} MP` : "";
    return `<button data-action="${id}" ${enabled ? "" : "disabled"} class="${selectedAction === id ? "selected" : ""} ${id === "burst" && combat.energy >= 100 ? "burst-ready" : ""}" title="${index < 9 ? index + 1 + " · " : ""}${combat.description(id)}" aria-label="${a.name}${cost ? ", " + cost : ""}${combat.restriction(id) ? ". " + combat.restriction(id) : ""}"><span class="action-icon">${a.icon}</span>${a.name}<small class="action-cost">${combat.restriction(id) ? "SEALED" : cost}</small></button>`;
  }).join("");
  if ($("commands").dataset.markup !== markup) {
    $("commands").innerHTML = markup;
    $("commands").dataset.markup = markup;
  }
  $("target-cancel").hidden = !selectedAction;
  $("action-description").textContent = selectedAction ? combat.description(selectedAction) : ready ? combat.encounterId === "requiem_engine" ? engineSummary() : combat.encounterId === "adjudicator" ? edictSummary() : "Choose an action, then choose its target." : "Wait for the action to resolve.";
}
function engineSummary() {
  return ENGINE_PHASES[combat.engineStage] + ". " + (combat.engineStage === 1 ? combat.supportActive("martial_seal") ? "Care holds; Martial seal armor is active." : "Care holds; Martial seal broken, armor removed." : combat.engineStage === 2 ? "Armor removed. New charges mark one hero." : "Finite reserve applied. ACTIVE: " + (EDICTS[combat.edict()]?.name ?? "None") + ". NEXT: " + (EDICTS[combat.edict("next")]?.name ?? "None") + ".");
}
function edictSummary() {
  return "ACTIVE: " + (EDICTS[combat.edict()]?.name ?? "None") + ". NEXT: " + (EDICTS[combat.edict("next")]?.name ?? "None") + ". Break a seal to remove its ban. Guard and Mend stay available.";
}
function positionTargets() {
  if (!combat) return;
  const width = renderer.width, height = renderer.height, mobile = width < 600;
  const consoleTop = document.querySelector(".battle-console").getBoundingClientRect().top;
  renderer.engineArena = null;
  if (mobile && combat.encounterId === "requiem_engine") {
    const buttons = [...$("enemy-targets").querySelectorAll("button")], bottom = consoleTop - 12;
    const cardHeight = Math.max(...buttons.map((button) => button.offsetHeight));
    renderer.engineArena = { floor: bottom - cardHeight - 18, top: $("battle-message").getBoundingClientRect().bottom + 8 };
    buttons.forEach((button, i) => {
      button.style.left = 12 + (width - 24) * (i + 0.5) / 3 + "px";
      button.style.top = bottom + "px";
    });
    return;
  }
  const supports = ["glasshart", "adjudicator", "requiem_engine"].includes(combat.encounterId);
  combat.enemies.forEach((enemy, i) => {
    const p = renderer.unitPosition("enemy", i, combat.boss, enemy), button = $("enemy-targets").querySelector(`[data-enemy="${i}"]`);
    if (!button) return;
    const half = button.offsetWidth / 2;
    let x = Math.max(8 + half, Math.min(p.x, width - 8 - half));
    if (supports && i === 1) x = Math.min(x, width - 16 - button.offsetWidth * 1.5);
    let top = mobile && supports ? height * (i === 0 ? 0.44 : 0.65) : mobile ? p.y + 56 : p.y - p.height - 10;
    if (mobile) {
      const controlsTop = combat.encounterId === "memorial_keeper" ? $("battle-party").getBoundingClientRect().top : consoleTop;
      top = Math.min(top, controlsTop - 12);
    } else if (supports) top = Math.max(top, $("turn-order").getBoundingClientRect().bottom + button.offsetHeight + 10);
    button.style.left = x + "px";
    button.style.top = top + "px";
  });
}
function selectAction(action) {
  if (paused() || busy > 0 || battleSequence || mode !== "battle" || combat?.phase !== "player" || !ACTIONS[action]) return;
  const a = ACTIONS[action];
  if (combat.restriction(action)) {
    message(combat.restriction(action));
    return;
  }
  if (a.target === "self" || a.target === "all" || a.target === "allies") {
    executeAction(action, 0);
    return;
  }
  selectedAction = action;
  audio.effect("ui");
  message(a.target === "ally" ? "Choose a party member below." : "Choose an enemy above.");
  renderBattle();
  if (a.target === "enemy") $("enemy-targets").querySelector("button:not(:disabled)")?.focus({ preventScroll: true });
  else $("battle-party").querySelector(".targetable")?.focus({ preventScroll: true });
}
function executeAction(action, target) {
  if (paused() || busy > 0 || battleSequence || mode !== "battle" || !combat) return;
  if (!combat.allowed(action, target)) {
    toast("That action is unavailable. Check MP, supplies, and your target.");
    return;
  }
  const source = combat.actor, actor = combat.heroes[source].name;
  queueAction({ action, sourceSide: "hero", source, target }, () => combat.act(action, target), () => action === "flee" ? "You slip away into the green haze." : action === "guard" ? actor + " guards and gathers aether." : `${actor} · ${ACTIONS[action].name}${combat.events.some((e) => e.weak) ? " — weakness struck!" : ""}`);
  message(`${actor} · ${ACTIONS[action].name}`);
}
function queueAction(options, resolve, caption) {
  const clip = createAction({ ...options, reduced: renderer.reduced });
  battleSequence = { clip, resolve, caption, generation: sceneGeneration, combat };
  renderer.action = clip;
  selectedAction = null;
  audio.cue(clip.action, "prepare");
  renderBattle();
}
function processCombat(dt) {
  if (battleSequence) {
    const sequence = battleSequence;
    if (sequence.generation !== sceneGeneration || sequence.combat !== combat) {
      clearBattleAnimation();
      return;
    }
    const progress = advanceAction(sequence.clip, dt);
    if (progress.impact) {
      if (!sequence.resolve()) {
        clearBattleAnimation();
        renderBattle();
        return;
      }
      for (const e of combat.events) renderer.effect({ ...e, source: sequence.clip.source, sourceSide: sequence.clip.sourceSide, action: e.action ?? sequence.clip.action });
      audio.cue(sequence.clip.action, "impact");
      message(sequence.caption());
      renderBattle();
    }
    if (progress.done) {
      battleSequence = null;
      renderer.action = null;
      renderBattle();
    }
    return;
  }
  if (busy > 0) {
    busy -= dt;
    if (busy <= 0) renderBattle();
    return;
  }
  if (combat.phase === "player") return;
  if (combat.phase === "enemy") {
    const enemy = combat.enemies.slice(combat.enemyIndex).find((e) => e.hp > 0 && !e.support);
    if (!enemy) {
      combat.enemyStep();
      renderBattle();
      return;
    }
    const action = combat.enemyAction(enemy), target = combat.enemyTarget(enemy), rail = enemy.kind === "conductor", pump = enemy.kind === "dredger",
 hart = enemy.kind === "glasshart", keeper = enemy.kind === "memorial_keeper", engine = enemy.kind === "requiem_engine", echo = enemy.kind === "echo_watch",
 queuedMode = enemy.queuedMode;
    queueAction({ action, sourceSide: "enemy", source: enemy.id, target, kind: enemy.kind }, () => combat.enemyStep(target), () => engine ? (action === "charge" ? "CHARGE QUEUED · " + (enemy.queuedMode === "marked" ? combat.heroes[enemy.marked].name : "Both heroes") + ". Interrupt, or Guard the announced targets. " : action === "overload" ? "DISCHARGE · " + (queuedMode === "marked" ? combat.heroes[target].name : "Both heroes") + ". " : action === "stagger" ? "Charge interrupted. " : "Engine pulse resolved. ") + engineSummary() : echo ? action === "charge" ? "DISCHARGE QUEUED · Both heroes. Break the coil, Interrupt, or Guard." : action === "stagger" ? "Echo discharge interrupted." : action === "overload" ? "ECHO DISCHARGE · Both heroes." : "Echo guardian strikes." : enemy.kind === "adjudicator" ? edictSummary() : action === "restore" ? "Restoration resolves on the announced target. Interrupt can cancel the next sequence." : action === "stagger" ? "The interrupted sequence fizzles. The guardian will recover." : action === "charge" ? keeper ? "SIGNAL SWEEP QUEUED · Both heroes. Interrupt, or Guard both heroes next round!" : hart ? "RESTORATION QUEUED · " + (enemy.restoreTarget === null ? "Guardian reserve +80 HP" : combat.enemies[enemy.restoreTarget].name + " will regrow at half HP") + ". Interrupt to cancel." : rail ? `The Conductor marks ${combat.heroes[target].name} and changes tracks. Interrupt, or guard the marked hero next round!` : pump ? enemy.braced ? "Hydraulic charge" +
" · Hull stays BRACED. Interrupt, or Guard both heroes!" : "Hydraulic charge · INTAKE EXPOSED. Interrupt, or Guard both heroes!" : "The Warden draws in aether. Guard both heroes or interrupt the charge next round!" : action === "overload" ? keeper ? "SIGNAL SWEEP · Both heroes are targeted." : rail ? "MARKED DISCHARGE · " + combat.heroes[target].name : pump ? "HYDRAULIC DISCHARGE · Both heroes are targeted." : "AETHER OVERLOAD · The reactor shakes." : enemy.name + " strikes.");
    message(action === "restore" ? "The Glasshart restores its announced target…" : action === "stagger" ? "The guardian’s queued attack has been interrupted." : action === "charge" ? enemy.name + " gathers aether…" : action === "overload" ? engine ? "RESET DISCHARGE · " + (queuedMode === "marked" ? combat.heroes[target].name : "Both heroes") : keeper ? "SIGNAL SWEEP · Both heroes are targeted." : rail ? "DISCHARGE TARGET · " + combat.heroes[target].name : "AETHER OVERLOAD · Brace for impact!" : enemy.name + " takes aim.");
  } else finishBattle();
}
function finishBattle() {
  if (!combat || combat.settled) return;
  const outcome = combat.phase, reward = settleCombat(profile, combat);
  if (outcome === "won" && combat.encounterId) {
    const result = commitStory(profile, { type: "encounter", id: combat.encounterId });
    if (!result.changed) throw Error("Encounter settlement lost its campaign boundary.");
    profile = result.profile;
  }
  captureScore();
  analytics.end(outcome === "won" ? "won" : outcome === "lost" ? "lost" : "quit", profile.score);
  if (combat.practice) {
    $("result-symbol").textContent = "◇";
    $("result-eyebrow").textContent = "PRACTICE COMPLETE";
    $("result-title").textContent = outcome === "won" ? "Sequence understood." : outcome === "lost" ? "A safe place to learn." : "Practice paused.";
    $("result-copy").textContent = "The mechanical recording fades. Your party, supplies, experience and score are exactly as they were before practice.";
    $("result-rewards").innerHTML = "";
    $("result-note").textContent = "Return to the shrine whenever you want to rehearse. No living imprint is involved.";
    setMode("result");
    checkpoint();
    renderHUD();
    openDialog("result-dialog");
    return;
  }
  if (outcome === "fled") {
    setMode("explore");
    combat = null;
    clearBattleAnimation();
    checkpoint();
    toast("Escaped safely.");
    renderHUD();
    return;
  }
  if (outcome === "lost") {
    player = { x: profile.x, y: profile.y, flip: false, back: false };
    companion = { x: player.x - 40, y: player.y + 20, flip: false, moving: false };
  }
  setMode("result");
  checkpoint();
  renderHUD();
  $("result-symbol").textContent = outcome === "won" ? "✦" : "◇";
  $("result-eyebrow").textContent = outcome === "won" ? combat.boss ? "THE HEART IS YOURS" : "ENCOUNTER COMPLETE" : "THE CITY CATCHES YOU";
  $("result-title").textContent = outcome === "won" ? combat.boss ? "A borrowed heartbeat." : "A little more light." : "Not your last chapter.";
  $("result-copy").textContent = outcome === "won" ? combat.boss ? "The control shell falls silent. Containment stays lit. Lyra safely recovers the regulator." : "The static clears. You gather what the machines left behind." : "Mira found you at the gate. The party is fully restored, and your earned records are safe.";
  $("result-rewards").innerHTML = reward && !reward.lost ? `<div><b>+${reward.xp}</b><small>EXPERIENCE</small></div><div><b>+${reward.credits}</b><small>CREDITS</small></div><div><b>+${reward.score}</b><small>RESONANCE SCORE</small></div>` : "";
  $("result-note").textContent = reward?.levelUp ? `LEVEL UP · Both heroes reached level ${levelFor(profile.xp)}. HP and MP fully restored.` : outcome === "won" ? combat.boss ? "Bring the regulator to Mira in her clinic. The journal records the return route." : "Surviving heroes recover 3 MP. Visit a memory conduit to restore the party." : "Try elemental weaknesses, Mend, and guarding charged attacks. Med capsules can revive a fallen ally.";
  if (outcome === "won" && combat.encounterId === "memorial_keeper") {
    $("result-eyebrow").textContent = "PASSENGER CASE RELEASED";
    $("result-title").textContent = "The last signal rests.";
    $("result-copy").textContent = "The nonliving Keeper’s control lock falls silent. The passenger case can now be opened; the isolated recording remains separate from inhabited channels.";
    $("result-note").textContent = (reward?.levelUp ? `LEVEL UP · Both heroes reached level ${levelFor(profile.xp)}. ` : "") + "Inspect the passenger case, then return through the tunnel to Pell in Switchyard. The manual route remains open.";
  }
  if (outcome === "won" && combat.encounterId === "adjudicator") {
    $("result-eyebrow").textContent = "EARLY REQUIEM DISPATCH";
    $("result-title").textContent = "The order leaves the room.";
    $("result-copy").textContent = "The nonliving guardian and command seals shut down. Voss’s authenticated message advances the reset queue at the Spire. Inhabited containment remains on independent care; the full withdrawal has not completed.";
    $("result-note").textContent = (reward?.levelUp ? `LEVEL UP · Both heroes reached level ${levelFor(profile.xp)}. ` : "") + "Read the retained dispatch, then return to Sen’s public relay in Crownward. Menus, manual returns and care remain available.";
  }
  if (outcome === "won" && combat.encounterId === "glasshart") {
    $("result-eyebrow").textContent = "LOCAL SERVICE CIRCUIT RELEASED";
    $("result-title").textContent = "The roots grow quiet.";
    $("result-copy").textContent = "The nonliving guardian and both support controls are disabled. The regulator is available for a present load test; its historical rating is not proof of current capacity.";
    $("result-note").textContent = (reward?.levelUp ? `LEVEL UP · Both heroes reached level ${levelFor(profile.xp)}. ` : "") + "Return to Iona and the public meter in Glassroot. Manual returns and free recovery remain open.";
  }
  if (outcome === "won" && combat.encounterId === "conductor") {
    $("result-eyebrow").textContent = "STATION CONTROL RELEASED";
    $("result-title").textContent = "The last signal holds.";
    $("result-copy").textContent = "The Conductor’s mechanical control shell falls silent. The independent containment feed stays on. The district controller can now be restored from Tamsin’s workshop.";
    $("result-note").textContent = (reward?.levelUp ? `LEVEL UP · Both heroes reached level ${levelFor(profile.xp)}. ` : "") + "Bring the copied passenger record back to Tamsin. The manual return passages remain open.";
  }
  if (outcome === "won" && combat.encounterId === "dredger") {
    $("result-eyebrow").textContent = "PUBLIC DRAINAGE RELEASED";
    $("result-title").textContent = "The water can fall.";
    $("result-copy").textContent = "The nonliving pump controller stops its repeating emergency cycle. No person’s containment was disconnected. Lantern’s clinic regulator stays installed.";
    $("result-note").textContent = (reward?.levelUp ? `LEVEL UP · Both heroes reached level ${levelFor(profile.xp)}. ` : "") + "Return to Sela with the copied orders and confirm stable drainage. The raised manual passages remain open.";
  }
  if (outcome === "won" && combat.encounterId === "requiem_engine") {
    $("result-eyebrow").textContent = "FORCED RESET CANCELLED";
    $("result-title").textContent = "The city holds.";
    $("result-copy").textContent = "The nonliving actuator and routing seals fall silent. Crownward’s original authority cancels the queued requisitions. Lantern care, Switchyard timing, Brinewake cooling and Glassroot’s finite regulation hold their separate feeds. Inhabited channels remain supplied.";
    $("result-note").textContent = (reward?.levelUp ? `LEVEL UP · Both heroes reached level ${levelFor(profile.xp)}. ` : "") + "No ending has been selected. Review both proposals at the network policy console; care, travel and personal quests remain open while you decide.";
  }
  openDialog("result-dialog");
  if (outcome === "won") audio.effect("win");
}
function continueAfterBattle() {
  closeDialog("result-dialog");
  if (combat?.phase === "lost") {
    player = { x: profile.x, y: profile.y, flip: false, back: false };
    companion = { x: player.x - 40, y: player.y + 20, flip: false, moving: false };
  }
  combat = null;
  clearBattleAnimation();
  setMode("explore");
  renderHUD();
  checkpoint();
  $("scene").focus({ preventScroll: true });
}
function showCampaignComplete() {
  $("result-symbol").textContent = "☀";
  $("result-eyebrow").textContent = "NEON REQUIEM · CAMPAIGN COMPLETE";
  $("result-title").textContent = "The next ordinary morning.";
  $("result-copy").textContent = MEMORY_POLICIES[profile.journey.choices.memory_policy].name + " is recorded. The forced reset is stopped, inhabited care remains protected, and the districts have work ahead.";
  $("result-rewards").innerHTML = "";
  $("result-note").textContent = "Explore all five towns, visit people and finish suitable personal quests. The journal retains your ending, Voss’s separate disposition and the operation’s actual assistance. Your progress is saved.";
  openDialog("result-dialog");
  audio.effect("memory");
  renderHUD();
  checkpoint();
}
function showEpilogue() {
  $("result-symbol").textContent = "✧";
  $("result-eyebrow").textContent = "CHAPTER 01 COMPLETE";
  $("result-title").textContent = "A borrowed heartbeat.";
  $("result-copy").textContent = "The clinic has steady power. Through its regulator, Tomas named a missing train: Switchyard, Platform Nine. Kai and Lyra have a new lead.";
  $("result-rewards").innerHTML = "";
  $("result-note").textContent = "Take the northern service road to Switchyard and speak to Tamsin. You can return to Elin’s keepsake story, the clinic or the cleared reactor at any time.";
  openDialog("result-dialog");
  audio.effect("win");
  renderHUD();
  checkpoint();
}
function showStationEpilogue() {
  $("result-symbol").textContent = "◇";
  $("result-eyebrow").textContent = "CHAPTER 02 COMPLETE";
  $("result-title").textContent = "The last train had passengers.";
  $("result-copy").textContent = "Twenty-three names return to Switchyard’s public record. Tamsin has restored the district tram. The transfer authorization leads to Edda’s handwritten register in Brinewake.";
  $("result-rewards").innerHTML = "";
  $("result-note").textContent = "Seek Sela and Edda in Brinewake by the canal road or district tram. You can also return to Lantern, revisit the carriage or rest at the canteen.";
  openDialog("result-dialog");
  audio.effect("win");
  renderHUD();
  checkpoint();
}
const escapeText = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function openJournal() {
  closeDialogue();
  const journal = journalFor(profile);
  $("journal-title").textContent = journal.objective.title;
  $("journal-intro").textContent = journal.objective.text;
  document.querySelector("#journal-dialog .eyebrow").textContent = "FIELD NOTES / CHAPTER " + String(contract.journey.chapter(profile)).padStart(2,
 "0");
  const list = (items) => items.length ? items.map((text) => `<li>${escapeText(text)}</li>`).join("") : "<li>Nothing recorded yet.</li>";
  $("quest-steps").innerHTML = `<li class="current">${escapeText(journal.objective.text)}</li>` + journal.quests.map((quest) => `<li class="optional-quest" data-quest-id="${escapeText(quest.id)}"><details ${["active",
 "available"].includes(quest.status) ? "open" : ""}><summary><b>${escapeText(quest.title)}</b><span>${escapeText(quest.status)}</span></summary><p>${escapeText(quest.text)}</p></details></li>`).join("");
  $("journal-clues").innerHTML = list(journal.clues);
  $("journal-choices").innerHTML = list(journal.choices);
  $("journal-recaps").innerHTML = list(journal.recaps);
  $("journal-waypoint").textContent = journal.objective.area === profile.area ? "Approach the next objective" : "Show the route to " + AREAS[journal.objective.area].name;
  $("journal-waypoint").disabled = mode !== "explore";
  const district = WORLD[profile.area].district, destinations = [...TOWNS, ...Object.keys(WORLD).filter((id) => WORLD[id].district === district && !TOWNS.includes(id))];
  $("journal-routes").innerHTML = destinations.map((id) => {
    const status = destinationStatus(profile, id, AREAS), route = routeTo(profile, id, AREAS), here = id === profile.area;
    return `<li><div><b>${escapeText(WORLD[id].name)}</b><small>${escapeText(here ? "You are here." : status.reason)}</small></div><button data-destination="${id}" ${mode !== "explore" || !route?.length ? "disabled" : ""}>Show route</button></li>`;
  }).join("");
  renderParty($("journal-party"), HEROES.slice(0, profile.quest >= 1 ? 2 : 1));
  $("inventory").innerHTML = `<span>Credits <b>${profile.credits}</b></span><span>Med capsules <b>${profile.potions}</b></span><span>Ether cells <b>${profile.ethers}</b></span><span>XP <b>${profile.xp}</b></span><span>Best resonance <b>${fmt(profile.records.resonance)}</b></span>`;
  renderProgression();
  openDialog("journal-dialog");
}
function renderProgression() {
  const { GEAR, SKILLS, availableGear, skillAvailable } = contract.progression;
  const milestones = { station_access: "Station briefing", tram_restored: "Restore the tram", floodworks_restored: "Restore the floodworks",
 regulator_proven: "Restore the regulator", lyra_repaired: "Complete Lyra’s repairs", memorial_complete: "Explore the Memorial Line", garden_restored: "Restore the hospice garden",
 crew_rescued: "Rescue the dock crew" };
  $("equipment").innerHTML = ["kai", "lyra", "charm"].map((slot) => {
    const selected = profile.journey.equipment[slot], owned = availableGear(profile, slot), label = slot === "charm" ? "Shared charm" : slot === "kai" ? "Kai’s blade" : "Lyra’s focus";
    return `<label class="equipment-slot"><b>${label}</b><select data-equipment="${slot}" aria-label="${label}" ${mode !== "explore" ? "disabled" : ""}>${Object.entries(GEAR).filter(([,
 g]) => g.slot === slot).map(([id, g]) => `<option value="${id}" ${selected === id ? "selected" : ""} ${owned.includes(id) ? "" : "disabled"}>${g.name}${owned.includes(id) ? "" : " · " + milestones[g.requires]}</option>`).join("")}</select><small>${escapeText(GEAR[selected].description)}</small></label>`;
  }).join("");
  $("party-skills").innerHTML = Object.entries(SKILLS).map(([id, s]) => `<li><b>${HEROES[s.hero].name} · ${s.name}</b><span>${skillAvailable(profile,
 id, s.hero) ? "Available" : milestones[s.requires]}</span><p>${escapeText(s.description)}</p></li>`).join("");
}
function followDestination(area) {
  if (mode !== "explore") return;
  const route = routeTo(profile, area, AREAS);
  if (!route?.length) {
    toast(destinationStatus(profile, area, AREAS).reason);
    return;
  }
  closeDialog("journal-dialog");
  approach(route[0].point);
}
function followObjective() {
  if (mode !== "explore") return;
  const objective = objectiveFor(profile);
  if (objective.area === profile.area) {
    closeDialog("journal-dialog");
    approach(objective.point);
    return;
  }
  followDestination(objective.area);
  toast(objective.text);
}
function openTransit(mode2) {
  if (mode2 === "ferry" && !profile.journey.events.includes("floodworks_restored")) {
    say("District ferry", "PASSAGE CLOSED", null, "Restore the floodworks to reopen the ferry channel. The emergency discharge is still running. The raised road and district tram remain available.",
 [["Stay on the raised route", closeDialogue]]);
    return;
  }
  const choices = routesFrom(profile).filter((route) => route.mode === mode2).map((route) => [WORLD[route.to].name, () => {
    const next = travel(profile, route.id);
    if (next.reason) {
      toast(next.reason);
      return;
    }
    closeDialogue();
    changeArea(next);
  }]);
  say(mode2 === "tram" ? "City tram" : "District ferry", "DISTRICT CONNECTIONS", null, "Travel to an open district. You can return after arriving.",
 [...choices, ["Stay here.", closeDialogue]]);
}
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
  last = now;
  const stop = paused();
  moving = false;
  if (!stop) {
    if (transitionTask) {
      const t = transitionTask;
      if (t.ready) t.time += dt;
      if (t.generation !== sceneGeneration) {
        transitionTask = null;
        $("transition").hidden = true;
      } else {
        if (!t.applied && t.time > 0.35) {
          t.applied = true;
          t.callback();
        }
        if (t.time > 0.65) $("transition").dataset.phase = "leaving";
        if (t.time > 1) {
          transitionTask = null;
          $("transition").hidden = true;
        }
      }
    } else if (mode === "explore" && !dialogue) {
      let dx = (keys.has("KeyD") || keys.has("ArrowRight") || touchDirection === "right" ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") || touchDirection === "left" ? 1 : 0),
 dy = (keys.has("KeyS") || keys.has("ArrowDown") || touchDirection === "down" ? 1 : 0) - (keys.has("KeyW") || keys.has("ArrowUp") || touchDirection === "up" ? 1 : 0);
      if (dx || dy) {
        path = [];
        pendingPoint = null;
      } else if (path.length) {
        const target = path[0], d = distance(player, target);
        if (d < 5) path.shift();
        else {
          dx = (target.x - player.x) / d;
          dy = (target.y - player.y) / d;
        }
      }
      if (dx || dy) {
        const norm = Math.hypot(dx, dy), before = { ...player }, speed = 178 * (keys.has("ShiftLeft") || keys.has("ShiftRight") ? 1.4 : 1), next = move(profile.area,
 player, dx / norm * speed * dt, dy / norm * speed * dt);
        player.x = next.x;
        player.y = next.y;
        const traveled = distance(before, player);
        moving = traveled > 0.01;
        if (moving) {
          player.back = dy < -0.2;
          player.flip = player.back ? dx > 0.1 : dx < -0.1;
          stepTimer += dt;
          if (stepTimer > 0.35) {
            audio.effect("step");
            stepTimer = 0;
          }
        } else if (path.length && speed * dt > 0.01) path = [];
      }
      const separation = distance(player, companion);
      companion.moving = separation > 58;
      if (companion.moving) {
        const next = move(profile.area, companion, (player.x - companion.x) / separation * 178 * dt, (player.y - companion.y) / separation * 178 * dt);
        companion.back = next.y < companion.y - 0.1;
        companion.flip = companion.back ? next.x > companion.x : next.x < companion.x;
        companion.x = next.x;
        companion.y = next.y;
        if (separation > 200) {
          companion.x = player.x;
          companion.y = player.y;
        }
      }
      const points = renderer.getPoints(profile);
      nearby = points.filter((p) => distance(player, p) < 106).sort((a, b) => distance(player, a) - distance(player, b))[0] ?? null;
      if (pendingPoint && distance(player, pendingPoint) < 95) {
        const p = pendingPoint;
        pendingPoint = null;
        path = [];
        interact(p);
      }
      saveTimer += dt;
      if (saveTimer > 15) {
        saveTimer = 0;
        checkpoint();
      }
    } else if (mode === "battle") processCombat(dt);
  }
  renderer.render({ profile, mode, player, companion, moving: !stop && moving, combat }, stop ? 0 : dt);
  hudTimer += dt;
  if (hudTimer > 0.08) {
    hudTimer = 0;
    renderMarkers();
    if (mode === "battle") positionTargets();
  }
  requestAnimationFrame(frame);
}
$("scene").addEventListener("pointerdown", (e) => {
  if (mode !== "explore" || paused() || dialogue || transitionTask) return;
  e.preventDefault();
  $("scene").focus({ preventScroll: true });
  void audio.unlock();
  const rect = $("scene").getBoundingClientRect(), point = renderer.unproject(e.clientX - rect.left, e.clientY - rect.top);
  path = findPath(profile.area, player, point);
  pendingPoint = null;
  renderer.pointer = { ...point, area: profile.area, born: renderer.time };
});
$("world-markers").onclick = (e) => {
  const b = e.target.closest("[data-point]");
  if (b) approach(b.dataset.point);
};
$("commands").onclick = (e) => {
  const b = e.target.closest("[data-action]");
  if (b) selectAction(b.dataset.action);
};
$("commands").onfocusin = $("commands").onpointerover = (e) => {
  const b = e.target.closest("[data-action]");
  if (b) $("action-description").textContent = combat.description(b.dataset.action);
};
$("enemy-targets").onclick = (e) => {
  const b = e.target.closest("[data-enemy]");
  if (!b) return;
  selectedTarget = +b.dataset.enemy;
  if (selectedAction && ACTIONS[selectedAction].target === "enemy") executeAction(selectedAction, selectedTarget);
  else {
    message("Choose an action below, then this enemy.");
    renderBattle();
  }
};
$("battle-party").onclick = (e) => {
  const b = e.target.closest("[data-hero]");
  if (b && selectedAction && ACTIONS[selectedAction].target === "ally") executeAction(selectedAction, +b.dataset.hero);
};
$("target-cancel").onclick = () => {
  selectedAction = null;
  renderBattle();
};
$("equipment").onchange = (e) => {
  const select = e.target.closest("[data-equipment]");
  if (!select || !$("journal-dialog").open || locked() || mode !== "explore") return;
  const slot = select.dataset.equipment;
  if (commit({ type: "equipment", slot, item: select.value })) {
    renderProgression();
    $("equipment").querySelector(`[data-equipment="${slot}"]`).focus();
  }
};
$("journal-routes").onclick = (e) => {
  const button = e.target.closest("[data-destination]");
  if (button) followDestination(button.dataset.destination);
};
$("journal-waypoint").onclick = followObjective;
$("start-button").onclick = start;
$("interact-button").onclick = () => interact();
$("touch-interact").onclick = () => interact();
$("dialogue-close").onclick = closeDialogue;
$("reload-button").onclick = () => location.reload();
$("help-button").onclick = () => openDialog("help-dialog");
$("objective").onclick = openJournal;
$("pause-button").onclick = () => {
  checkpoint();
  openDialog("menu-dialog");
};
$("resume-button").onclick = () => closeDialog("menu-dialog");
$("journal-button").onclick = () => {
  closeDialog("menu-dialog");
  openJournal();
};
$("title-button").onclick = () => {
  captureScore();
  if (mode === "battle") analytics.end("quit", profile.score);
  checkpoint();
  sceneGeneration++;
  renderer.echoTrain = null;
  renderer.capacityPreview = null;
  transitionTask = null;
  $("transition").hidden = true;
  closeDialog("menu-dialog");
  combat = null;
  clearBattleAnimation();
  setMode("title");
  clearInput();
  updateStart();
};
$("result-continue").onclick = continueAfterBattle;
$("result-dialog").addEventListener("cancel", (e) => {
  e.preventDefault();
  continueAfterBattle();
});
document.querySelectorAll("[data-close]").forEach((b) => b.onclick = () => closeDialog(b.dataset.close));
document.querySelectorAll("dialog").forEach((d) => d.addEventListener("close", syncPause));
$("sound-button").onclick = () => {
  audio.setEnabled(!audio.enabled);
  preferences.sound = audio.enabled;
  storePreferences();
  void audio.unlock();
  renderSound();
};
function renderSound() {
  $("sound-button").textContent = audio.enabled ? "♫" : "♩";
  $("sound-button").setAttribute("aria-label", audio.enabled ? "Mute sound" : "Enable sound");
  $("sound-button").setAttribute("aria-pressed", String(audio.enabled));
}
$("motion-option").onchange = () => {
  renderer.reduced = $("motion-option").checked;
  preferences.reduced = renderer.reduced;
  document.body.classList.toggle("reduced", renderer.reduced);
  storePreferences();
};
$("privacy-button").onclick = async () => {
  try {
    const client = await analytics.ready;
    if (client?.showSettings) {
      closeDialog("menu-dialog");
      privacyPaused = true;
      syncPause();
      client.showSettings();
    } else toast("Privacy settings are available through the arcade’s Privacy link.");
  } catch {
    privacyPaused = false;
    syncPause();
    toast("Privacy settings are available on the arcade.");
  }
};
$("account-button").onclick = () => {
  closeDialog("menu-dialog");
  if (menu) {
    analytics.track("feature_used", { feature: "account_menu" });
    menu.open();
  } else toast("Account services are unavailable. This session remains playable.");
};
$("leaderboard-button").onclick = () => {
  if (!rankings) {
    toast("Records are unavailable offline.");
    return;
  }
  closeDialog("menu-dialog");
  analytics.track("feature_used", { feature: "leaderboard" });
  rankings.open("neon-requiem", $("pause-button"));
};
document.querySelectorAll("[data-dir]").forEach((b) => {
  b.onpointerdown = (e) => {
    e.preventDefault();
    if (paused()) return;
    b.setPointerCapture(e.pointerId);
    touchDirection = b.dataset.dir;
  };
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => {
    touchDirection = null;
  };
});
window.addEventListener("keydown", (e) => {
  if (e.target.closest?.("input,textarea,select") || e.composedPath().some((el) => el?.hasAttribute?.("data-arcade-menu")) || locked()) return;
  if (document.querySelector("dialog[open]")) return;
  if (e.code === "Escape") {
    e.preventDefault();
    if (dialogue) closeDialogue();
    else if (selectedAction) {
      selectedAction = null;
      renderBattle();
    } else {
      checkpoint();
      openDialog("menu-dialog");
    }
    return;
  }
  if (dialogue) {
    if (["KeyE", "Space", "Enter"].includes(e.code) && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      if (!e.repeat) $("dialogue-choices").firstElementChild?.click();
    }
    return;
  }
  if (mode === "title") {
    if (e.code === "Enter" && e.target.tagName !== "BUTTON") {
      e.preventDefault();
      start();
    }
    return;
  }
  if (mode === "battle") {
    if (/^Digit[1-9]$/.test(e.code)) {
      e.preventDefault();
      if (!e.repeat) selectAction(combat.actionIds()[Number(e.code.at(-1)) - 1]);
    }
    return;
  }
  if (e.code === "KeyJ") {
    e.preventDefault();
    if (!e.repeat) openJournal();
    return;
  }
  if (["KeyE", "Space"].includes(e.code)) {
    if (e.target.tagName !== "BUTTON") {
      e.preventDefault();
      if (!e.repeat) interact();
    }
    return;
  }
  if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight"].includes(e.code)) {
    e.preventDefault();
    keys.add(e.code);
  }
});
window.addEventListener("keyup", (e) => keys.delete(e.code));
window.addEventListener("blur", () => {
  focused = false;
  clearInput();
  syncPause();
});
window.addEventListener("focus", () => {
  focused = true;
  syncPause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    captureScore();
    checkpoint();
  }
  syncPause();
});
window.addEventListener("pagehide", () => {
  captureScore();
  checkpoint();
});
renderer.ready.then(() => {
  portraitVersion++;
  updateStart();
  renderHUD();
}).catch(() => {
  $("load-error").hidden = false;
  $("start-label").textContent = "Artwork unavailable";
});
renderSound();
updateStart();
requestAnimationFrame((now) => {
  last = now;
  frame(now);
});
try {
  const sdk = await import("./arcade-sdk.js");
  saves = sdk.createGameSaves({ gameId: "neon-requiem", schemaVersion: 1, validate: contract.validState, merge: contract.mergeRecords, onIdentity(state2) {

    identityLoading = state2.loading;
    apply(state2.loading ? null : state2.snapshot);
  }, onApply: apply, onStatus: saveStatus });
  scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting || !profile.started ? null : { resonance: profile.score },
 isPlaying: () => !paused() && !dialogue && !transitionTask && ["explore", "battle"].includes(mode) });
  menu = sdk.mountGameMenu({ gameId: "neon-requiem", title: "Neon Requiem", accountApi: saves.auth, saves, progress: { async reset() {
    await scores.checkpoint({ immediate: true });
    const epoch = saves.epoch, uid = saves.uid;
    resetting = true;
    syncPause();
    await savePending;
    if (epoch !== saves.epoch || uid !== saves.uid) throw Error("Account changed during reset.");
    await saves.reset();
  } }, saveSummary: checkpointSummary, formatAllTime: (r) => `Best resonance: ${fmt(r.resonance ?? 0)}`, saveDetails: "Party, equipment, supplies, campaign choices, clues and exploration checkpoints sync. An unfinished battle restarts from its pre-battle checkpoint.",
 resetDescription: "Clear Neon Requiem chapter progress, party, supplies and local records. Signed-in all-time bests remain.", saveHint: "A verified arcade account carries this journey across devices.",
 resetScope: () => saves.uid ? "Neon Requiem progress in my account" : "Neon Requiem guest progress on this device", resetContext: () => "Account bests, other games and sound settings remain.",
 hasActiveRun: () => mode === "battle" || mode === "explore", async beforeNavigate() {
    captureScore();
    checkpoint();
    await savePending;
    await saves.flush();
  }, onOpenChange(open) {
    platformPaused = open;
    syncPause();
  } });
  document.querySelector("[data-arcade-menu]")?.shadowRoot?.getElementById("toggle")?.setAttribute("hidden", "");
  rankings = sdk.mountLeaderboards({ games: [{ id: "neon-requiem", title: "Neon Requiem", hostingPath: "/neon-requiem/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange(open) {
    platformPaused = open;
    syncPause();
  } });
  await saves.open(null);
} catch {
  identityLoading = false;
  if (saves) saves.blocked = true;
  saveStatus({ kind: "storage-error" });
  updateStart();
  syncPause();
}
void renderer.ready.then(() => analytics.loaded()).catch(() => {
});
void analytics.ready.then((client) => {
  if (!client) return;
  const root = document.querySelector("[data-arcade-analytics]")?.shadowRoot, panel = root?.querySelector(".consent-panel");
  if (!root || !panel) return;
  const style = document.createElement("style");
  style.textContent = ".privacy-toggle{display:none}";
  root.append(style);
  new MutationObserver(() => {
    privacyPaused = !panel.hidden;
    syncPause();
  }).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
});
export const state = () => ({ profile: structuredClone(profile), mode, player: { ...player }, companion: { ...companion }, combat: combat ? JSON.parse(JSON.stringify(combat)) : null,
 animation: battleSequence ? { ...battleSequence.clip } : null, paused: paused(), identityLoading, dialogue: dialogue?.speaker ?? null, nearby: nearby?.id ?? null,
 pathLength: path.length, transitioning: !!transitionTask });
