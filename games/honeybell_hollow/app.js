import { hiveMapPage, updateHiveHud } from "./hive-ui.js";
import { journalNav, hiveNav, chips, pips, helpPage } from "./journal-ui.js";
import { Controller, navigateMenu } from "./controller.js";
import { Comfort } from "./comfort.js";
import { coloniesPage } from "./colonies-ui.js";
import { lifePage, updateLifeHud } from "./life-ui.js";
import { mapRegion, explorationPage, drawLocalMap } from "./exploration-ui.js";
import { trainingPage } from "./training-ui.js";
import * as rules from "./core.js";
import { validState, emptyState, mergeRecords, recordsFromState, normalizeState } from "./contract.js";
import { Meadow } from "./scene.js";
import { MeadowAudio } from "./audio.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "honeybell:guest:v1";
let state = emptyState(), selected = "worker", playing = false, identityLoading = true, resetting = false, platformPaused = false, focused = document.hasFocus(), destination = null, scene, invalidGuest = false;
export let saves, scores;
let rankings, savePending = Promise.resolve(), toastTimer, actionHeld = false, stick = { x: 0, z: 0 }, dashHeld = false, lastHud = 0, saveClock = 0;
let celebration = null, trackedQuest = null, xpTimer, lastJournal = null, hiveVisit = null;
const journalChoice = { outing: 0, building: "nursery", friend: 0 };
const keys = /* @__PURE__ */ new Set(), audio = new MeadowAudio(), controller = new Controller(), comfort = new Comfort();
let panelPage = null, panelTrail = [], goingBack = false, inputMode = matchMedia("(pointer:coarse)").matches ? "touch" : "keyboard", padState = { x: 0, z: 0, dash: false }, wasBoosting = false, lastDashSound = -Infinity, feedbackTimer;
function inputType(type) {
  if (inputMode === type) return;
  inputMode = type;
  $("shell").dataset.input = type;
  document.querySelector("#action kbd").textContent = type === "gamepad" ? "A" : "E";
  document.querySelector(".control-hint").innerHTML = type === "gamepad" ? "<span><kbd>L</kbd> fly</span><span><kbd>RT</kbd> dash</span><span><kbd>Y</kbd> journal · <kbd>☰</kbd> pause</span>" : "<span><kbd>W A S D</kbd> fly</span><span><kbd>SHIFT</kbd> dash</span><span>or click the meadow</span>";
}
$("shell").dataset.input = inputMode;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const v = JSON.parse(raw);
    if (validState(v)) state = normalizeState(v);
    else invalidGuest = true;
  }
} catch {
}
const guestSeed = structuredClone(state);
const active = () => playing && state.run?.phase === "active" && !$("panel").open && !platformPaused && !identityLoading && !resetting && !document.hidden && focused && !celebration;
const analytics = createGameAnalytics({ gameId: "honeybell-hollow", isPlaying: active, mode: () => state.run?.role || selected });
function beeSVG(role) {
  return `<svg viewBox="0 0 110 85" aria-hidden="true"><ellipse cx="55" cy="73" rx="28" ry="5" fill="#7c8d5b" opacity=".1"/><g transform="rotate(-9 55 42)"><ellipse cx="45" cy="26" rx="17" ry="9" transform="rotate(-35 45 26)" fill="#f7ffff" stroke="#d9e6df"/><ellipse cx="65" cy="25" rx="17" ry="9" transform="rotate(30 65 25)" fill="#f7ffff" stroke="#d9e6df"/><ellipse cx="55" cy="47" rx="29" ry="21" fill="#f4c557"/><path d="M39 30Q32 47 40 65M53 27Q47 49 54 68" stroke="#76604b" stroke-width="9" fill="none"/><ellipse cx="75" cy="45" rx="18" ry="18" fill="#ffd66a"/><circle cx="77" cy="42" r="3.3" fill="#4a4034"/><circle cx="85" cy="43" r="2.6" fill="#4a4034"/><circle cx="76" cy="41" r="1" fill="#fff"/><ellipse cx="72" cy="49" rx="4" ry="2.5" fill="#ed9f7f"/><path d="M78 50q3 4 6 0M72 29q-7-14-12-10M82 29q4-13 9-10" fill="none" stroke="#76604b" stroke-width="2" stroke-linecap="round"/>${role === "worker" ? '<rect x="29" y="51" width="16" height="17" rx="5" fill="#b6854b"/><ellipse cx="37" cy="52" rx="8" ry="3" fill="#e4aa49"/><ellipse cx="76" cy="27" rx="15" ry="3" fill="#6e9067"/><path d="M67 26q1-12 15-7l3 7" fill="#86a577"/>' : role === "scout" ? '<path d="M62 56l-18 10 3-10 15-5" fill="#d88e75"/><rect x="25" y="33" width="13" height="20" rx="5" fill="#7c9b75"/><circle cx="77" cy="42" r="6" fill="none" stroke="#bc8d52" stroke-width="2"/><circle cx="87" cy="42" r="5" fill="none" stroke="#bc8d52" stroke-width="2"/>' : '<path d="M59 32q-1-19 22-16 14 1 14 16z" fill="#9ba5bd"/><path d="M75 17l3-11 6 12" fill="#d8b97b"/><path d="M39 43l13 5-2 15-11 7-10-8-2-14z" fill="#789889"/><path d="M39 49v13m-5-7h10" stroke="#e8d1a0" stroke-width="3"/>'}</g></svg>`;
}
document.querySelectorAll("[data-bee]").forEach((el) => el.innerHTML = beeSVG(el.dataset.bee));
try {
  scene = new Meadow($("meadow"));
} catch (error) {
  $("fatal").hidden = false;
  $("home").hidden = true;
  console.error("Meadow renderer could not start:", error);
}
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 3200);
}
function clearInput() {
  controller.suspend();
  controller.stopRumble();
  padState = { x: 0, z: 0, dash: false };
  keys.clear();
  stick = { x: 0, z: 0 };
  dashHeld = false;
  actionHeld = false;
  destination = null;
  $("joystick-knob").style.transform = "";
}
function capture() {
  return structuredClone(state);
}
function persist() {
  if (identityLoading || resetting || invalidGuest && !saves) return Promise.resolve(false);
  const snap = capture();
  if (!validState(snap)) {
    console.error("Rejected invalid meadow snapshot");
    return Promise.resolve(false);
  }
  if (saves) {
    const client = saves, epoch = client.epoch, uid = client.uid;
    savePending = savePending.catch(() => {
    }).then(() => client.epoch === epoch && client.uid === uid && !identityLoading && !resetting ? client.stage(snap) : false).catch(() => {
      status({ kind: "error" });
      return false;
    });
    return savePending;
  }
  try {
    localStorage.setItem(guestKey, JSON.stringify(snap));
    $("save-status").textContent = "Saved on this device";
  } catch {
    $("save-status").textContent = "Device storage unavailable";
  }
  return Promise.resolve(true);
}
function checkpoint() {
  void scores?.checkpoint({ immediate: true });
}
function syncHome() {
  $("shell").classList.toggle("inside-hive", !!hiveVisit && playing);
  $("shell").classList.toggle("at-home", !playing);
  $("home").hidden = playing;
  $("postcard").hidden = playing;
  $("hud").hidden = !playing;
  if (!playing) {
    $("danger").hidden = true;
    $("celebration").hidden = true;
    $("shell").classList.remove("is-hidden", "is-night", "on-expedition");
    $("shell").dataset.threat = "";
  }
  const resume = !!state.run, block = rules.classBlock(state, selected);
  $("start").disabled = identityLoading || resetting || !!block;
  $("start").innerHTML = identityLoading ? "Preparing your meadow…" : block ? block : `${resume ? "Continue your adventure" : "Let’s bee off"} <span aria-hidden="true">↗</span>`;
  $("role-description").textContent = block ? block : resume ? `Shift ${state.day} · Your ${rules.ROLES[selected].name.toLowerCase()} is ready to fly again.` : rules.ROLES[selected].description;
  document.querySelectorAll("[data-role]").forEach((b) => {
    const on = b.dataset.role === selected;
    b.classList.toggle("selected", on);
    b.setAttribute("aria-pressed", String(on));
  });
  const mute = audio.prefs.muted;
  $("sound").setAttribute("aria-label", mute ? "Unmute audio" : "Mute audio");
  $("sound").title = mute ? "Unmute audio" : "Mute audio";
  $("sound").innerHTML = `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/>${mute ? '<path d="m17 9 5 6m0-6-5 6"/>' : '<path d="M16 8q5 4 0 8m3-11q8 7 0 14"/>'}</svg>`;
}
function start() {
  const firstFlight = !state.run;
  if (identityLoading || resetting || platformPaused || rules.classBlock(state, selected)) return;
  audio.unlock();
  clearInput();
  if (!state.run) {
    trackedQuest = null;
    celebration = null;
    const previousRole = state.training.role;
    if (!rules.startShift(state, selected)) return;
    if (previousRole && previousRole !== selected) analytics.track("bee_training", { action: "class_change", item: selected, mode: selected });
    analytics.start(selected);
    void persist();
  }
  playing = true;
  syncHome();
  $("meadow").focus({ preventScroll: true });
  if (state.run.phase === "complete") showResult();
  else if (firstFlight && !rules.dangerAt(state) && state.world.selected < 0) toast({ worker: `Visit the daisies. ${inputMode === "gamepad" ? "Press A" : inputMode === "touch" ? "Tap Gather" : "Press E or tap Gather"} to fill your basket.`, scout: "Explore flower patches, survey them, then report home.", fighter: "Watch for wasps and hornets. Get close and use two wing bursts!" }[state.run.role]);
  hud();
}
function home() {
  hiveVisit = null;
  celebration = null;
  $("celebration").hidden = true;
  checkpoint();
  void persist();
  playing = false;
  dismissPanel();
  clearInput();
  clearTimeout(toastTimer);
  $("toast").classList.remove("show");
  syncHome();
}
function visitHive() {
  if (!active() || hiveVisit) return;
  const visit = rules.enterHive(state);
  if (!visit) return;
  clearInput();
  hiveVisit = visit;
  audio.unlock();
  audio.effect("hive_enter");
  void persist();
  hud();
  toast("Home, sweet hive. Follow the moon to your leaf bed.");
  $("meadow").focus({ preventScroll: true });
}
function leaveHive() {
  clearInput();
  hiveVisit = null;
  audio.effect("hive_leave");
  void persist();
  hud();
  $("meadow").focus({ preventScroll: true });
}
function interactHive() {
  const event = rules.hiveAction(state, hiveVisit);
  if (!event) return;
  clearInput();
  audio.effect(event.type);
  if (event.type === "hive_leave") {
    leaveHive();
    return;
  }
  if (event.type === "hive_chat") {
    chatHive(event.bee, event.turn);
    return;
  }
  void persist();
  hud();
}
function openHiveMap() {
  if (!hiveVisit) return;
  showPanel(openHiveMap, "Your hive", hiveMapPage(state));
  for (const button of document.querySelectorAll("[data-hive-room]")) button.onclick = () => {
    const room = rules.HIVE_ROOMS.find((r) => r.id === button.dataset.hiveRoom);
    dismissPanel();
    if (active() && hiveVisit) {
      hiveVisit.goal = room.id;
      destination = { ...room };
    }
    hud();
  };
  $("hive-map-done").onclick = closePanel;
}
function chatHive(id, turn = 0) {
  if (!hiveVisit) return;
  const bee = rules.HIVE_RESIDENTS.find((b) => b.id === id), task = id === "queen" ? rules.prompt(state) : null, handIn = task && task.kind !== "rest";
  showPanel(() => chatHive(id, turn), bee.name, `<div class="hive-conversation"><span class="chat-portrait">${beeSVG(bee.role)}</span><p>${rules.hiveDialogue(state, id, turn)}</p></div><div class="hive-chat-actions"><button class="secondary" id="hive-chat-again">Another little buzz</button><button class="secondary" id="hive-chat-action">${id === "queen" ? handIn ? task.label : "Colony requests" : id === "nella" ? "Nursery" : id === "bumble" ? "Kitchen" : "Friendship"}</button><button class="primary" id="hive-chat-done">See you soon ♥</button></div>`);
  $("hive-chat-again").onclick = () => {
    hiveVisit.chats[id] = (turn + 2) % 3;
    chatHive(id, (turn + 1) % 3);
  };
  $("hive-chat-done").onclick = dismissPanel;
  $("hive-chat-action").onclick = () => {
    if (id === "queen") {
      if (handIn) {
        dismissPanel();
        audio.setActive(active());
        handle(rules.interact(state));
      } else requestBoard();
    } else if (id === "nella" || id === "bumble") {
      journalChoice.building = id === "nella" ? "nursery" : "kitchen";
      adventureJournal("hive");
    } else {
      journalChoice.friend = bee.friend;
      adventureJournal("friends");
    }
  };
}
function showPanel(render, title, body, journal = null) {
  const same = panelPage?.title === title, oldFocus = document.activeElement, focusKey = (el) => el ? ["id", "data-choice", "data-value", "data-journal", "data-life-tab", "data-skill", "data-training-tab", "data-hive-tab", "data-upgrade", "data-colony-pick", "data-colony-action"].map((k) => el.getAttribute(k) || "").join("|") : "";
  const key = focusKey(oldFocus), scroll = same ? $("panel").scrollTop : 0;
  if ($("panel").open && panelPage?.title !== title && !goingBack && !(journal && panelPage?.journal)) panelTrail.push(panelPage);
  panelPage = { render, title, journal };
  if (journal) lastJournal = render;
  clearInput();
  audio.setActive(false);
  $("panel").classList.toggle("atlas-open", journal === "map");
  $("panel").classList.toggle("journal-open", !!journal);
  $("panel-content").innerHTML = `${journal ? journalNav(journal) : ""}<h2 id="panel-title" class="panel-title">${title}</h2>${body}`;
  for (const button of $("panel").querySelectorAll("[data-journal]")) button.onclick = () => openJournalSection(button.dataset.journal);
  for (const button of $("panel").querySelectorAll("[data-hive-tab]")) button.onclick = () => ({ buildings: () => adventureJournal("hive"), upgrades: workshop, requests: requestBoard })[button.dataset.hiveTab]();
  for (const button of $("panel").querySelectorAll("[data-journal-home]")) button.onclick = () => {
    dismissPanel();
    if (active()) destination = hiveVisit ? { ...rules.HIVE_ROOMS[5] } : { ...rules.HIVE, name: "Home, sweet hive" };
  };
  if (panelTrail.length) for (const id of ["settings-done", "help-done", "workshop-done", "training-done", "requests-done", "expeditions-done", "life-done"]) {
    const back = $(id);
    if (back) back.textContent = "Back ←";
  }
  if (!$("panel").open) $("panel").showModal();
  $("panel").scrollTop = scroll;
  $("close-panel").hidden = false;
  $("close-panel").textContent = panelTrail.length ? "←" : "×";
  $("close-panel").setAttribute("aria-label", panelTrail.length ? "Back to previous menu" : "Close menu");
  const restored = (same || journal && oldFocus?.hasAttribute("data-journal")) && key.replaceAll("|", "") ? [...$("panel").querySelectorAll("button,input,select,summary")].find((el) => focusKey(el) === key && !el.disabled) : null;
  if (restored) restored.focus({ preventScroll: true });
  else if (inputMode === "gamepad") ($("panel-content").querySelector(".primary:not(:disabled),button:not(:disabled)") || $("close-panel")).focus({ preventScroll: true });
}
function openJournalSection(key) {
  if (key === "map") expeditionBoard();
  else if (key === "skills") training();
  else if (key === "colonies") colonyBoard();
  else adventureJournal(key);
}
function openJournal() {
  if (lastJournal) lastJournal();
  else adventureJournal();
}
function dismissPanel() {
  panelTrail = [];
  panelPage = null;
  if ($("panel").open) $("panel").close();
  clearInput();
  if (playing && state.run?.phase === "complete" && !platformPaused && !celebration) {
    showResult();
    return;
  }
  if (playing) $("meadow").focus({ preventScroll: true });
  else $("start").focus({ preventScroll: true });
}
function closePanel() {
  const previous = panelTrail.pop();
  if (previous) {
    goingBack = true;
    previous.render();
    goingBack = false;
  } else dismissPanel();
}
function pause() {
  if (!playing || platformPaused || identityLoading || resetting) return;
  void persist();
  showPanel(pause, "Rest your wings", `<div class="pause-overview">${chips([["✦", rules.trainingInfo(state).level, "level"], ["⬡", state.honey, "honey"], ["♥", rules.colonyInfo(state).bees, "bees"]])}</div><button class="primary" id="resume">Keep flying <span>↗</span></button><div class="pause-tiles"><button id="pause-adventures"><span>✧</span><b>Journal</b><small>Choose an adventure</small></button><button id="pause-expeditions"><span>⌁</span><b>Map</b><small>Find somewhere new</small></button><button id="pause-settings"><span>⚙</span><b>Settings</b><small>Sound & comfort</small></button></div><div class="pause-links"><button id="pause-help">How to play</button><button id="pause-home">Change bee</button><button id="pause-rankings">Rankings</button></div><p class="pause-save">${$("save-status").textContent}</p>`);
  $("resume").onclick = dismissPanel;
  $("pause-adventures").onclick = openJournal;
  $("pause-expeditions").onclick = () => expeditionBoard();
  $("pause-home").onclick = home;
  $("pause-settings").onclick = settings;
  $("pause-rankings").onclick = openRankings;
  $("pause-help").onclick = help;
}
function help() {
  showPanel(help, "A little guide", helpPage(state.run?.role || selected, inputMode));
  $("help-done").onclick = closePanel;
}
function settings() {
  analytics.track("feature_used", { feature: "settings" });
  showPanel(settings, "Make yourself cozy", `<div class="settings-group"><h3>Sound</h3><label class="setting">Mute<input id="mute-setting" type="checkbox" ${audio.prefs.muted ? "checked" : ""}></label><label class="setting" for="music-volume">Music<input id="music-volume" type="range" min="0" max="100" value="${Math.round(audio.prefs.music * 100)}"></label><label class="setting" for="effects-volume">Effects<input id="effects-volume" type="range" min="0" max="100" value="${Math.round(audio.prefs.effects * 100)}"></label></div><div class="settings-group"><h3>Comfort</h3><label class="setting" for="motion-setting">Camera & animation<select id="motion-setting"><option value="system">Follow device</option><option value="full">Full motion</option><option value="reduced">Reduced motion</option></select></label><label class="setting">Gentle impact shake<input id="shake-setting" type="checkbox" ${comfort.prefs.shake ? "checked" : ""}></label><label class="setting">Controller vibration<input id="vibration-setting" type="checkbox" ${comfort.prefs.vibration ? "checked" : ""}></label></div><details class="controls-guide"><summary>Keyboard, touch & controller controls</summary><p>WASD / left stick: fly · Shift / RT: dash<br>E / A: interact · R / X: ability<br>B / Y: adventures · J / LB: atlas · K / RB: skills<br>H / left-stick click: hide · F / right-stick click: snack<br>Esc / Start: pause · B on controller: back<br>D-pad: menus · A: choose · left/right: adjust sliders<br>On phones, use the thumbstick and on-screen buttons.</p><p>Standard-mapped controllers are supported. Press a controller button to connect, then release it. Disconnecting pauses your adventure.</p></details><div class="panel-buttons"><button id="settings-done" class="primary">Done <span>✓</span></button></div>`);
  $("mute-setting").onchange = (e) => {
    audio.set("muted", e.target.checked);
    syncHome();
  };
  for (const k of ["music", "effects"]) $(k + "-volume").oninput = (e) => audio.set(k, Number(e.target.value) / 100);
  $("motion-setting").value = comfort.prefs.motion;
  $("motion-setting").onchange = (e) => comfort.set("motion", e.target.value);
  for (const key of ["shake", "vibration"]) $(key + "-setting").onchange = (e) => {
    comfort.set(key, e.target.checked);
    if (key === "vibration" && !e.target.checked) controller.stopRumble();
  };
  $("settings-done").onclick = closePanel;
}
function workshop() {
  showPanel(workshop, "Hive upgrades", `${hiveNav("upgrades")}${chips([["⬡", state.honey, "honey"]])}<div class="upgrade-grid">${[["basket", "✿", "Baskets", "+2 nectar capacity"], ["wings", "➶", "Wings", "+10% flight speed"], ["heart", "♥", "Hearts", "+1 heart"]].map(([key, icon, name, desc]) => `<article class="upgrade-card"><span class="upgrade-art">${icon}</span><h3>${name}</h3><p>${desc} / rank</p>${pips(state.upgrades[key], 3, "Upgrade rank")}<button class="secondary" data-upgrade="${key}" ${state.upgrades[key] >= 3 || state.honey < rules.upgradeCost(state, key) ? "disabled" : ""}>${state.upgrades[key] >= 3 ? "Maxed ✓" : "⬡ " + rules.upgradeCost(state, key)}</button></article>`).join("")}</div><button id="shop-skills" class="text-link">Spend skill points instead ↗</button><button id="workshop-done" class="menu-return">Back to the meadow ↗</button>`, "hive");
  document.querySelectorAll("[data-upgrade]").forEach((b) => b.onclick = () => {
    if (rules.buyUpgrade(state, b.dataset.upgrade)) {
      void persist();
      audio.effect("buy");
      workshop();
      hud();
      toast("Upgrade ready ✓");
    }
  });
  $("workshop-done").onclick = closePanel;
  $("shop-skills").onclick = () => training();
}
function colonyBoard(i = state.colonies.focus >= 0 ? state.colonies.focus : 0, confirm = false) {
  if (!playing || !state.run || platformPaused || identityLoading || resetting) return;
  showPanel(() => colonyBoard(i), "Little wings, new homes", coloniesPage(state, i, confirm), "colonies");
  for (const b of document.querySelectorAll("[data-colony-pick]")) b.onclick = () => colonyBoard(Number(b.dataset.colonyPick));
  for (const b of document.querySelectorAll("[data-colony-action]")) b.onclick = () => {
    const action = b.dataset.colonyAction;
    if (action === "confirm") {
      colonyBoard(i, true);
      return;
    }
    if (action === "cancel") {
      colonyBoard(i);
      return;
    }
    const event = rules.frontierColonyAction(state, action, i);
    if (!event) return;
    dismissPanel();
    if (action === "travel" || action === "route") hiveVisit = null;
    audio.setActive(active());
    handle(event);
    void persist();
    if (action === "route") {
      trackedQuest = null;
      destination = goalPoint();
    } else if (!["found", "evacuate", "travel"].includes(action)) colonyBoard(i);
  };
  $("colonies-done").onclick = closePanel;
}
function adventureJournal(tab = "outings") {
  if (!playing || !state.run || platformPaused || identityLoading || resetting) return;
  showPanel(() => adventureJournal(tab), { outings: "A little outing", hive: "Home, sweet hive", friends: "Better together", surprises: "In the meadow" }[tab], lifePage(state, tab, journalChoice, beeSVG), tab);
  document.querySelectorAll("[data-choice]").forEach((b) => b.onclick = () => {
    journalChoice[b.dataset.choice] = b.dataset.choice === "building" ? b.dataset.value : Number(b.dataset.value);
    adventureJournal(tab);
  });
  document.querySelectorAll("[data-life-tab]").forEach((b) => b.onclick = () => adventureJournal(b.dataset.lifeTab));
  document.querySelectorAll("[data-life]").forEach((b) => b.onclick = () => {
    const kind = b.dataset.life, arg = ["ramble_start", "friend_claim", "companion", "tunnel"].includes(kind) ? Number(b.dataset.arg) : b.dataset.arg;
    const event = rules.colonyAction(state, kind, arg);
    if (!event) return;
    handle(event);
    checkpoint();
    void persist();
    if (["ramble_start", "ramble_heading", "ramble_cancel", "trip_track", "event_track", "tunnel", "snack", "friend_claim", "build"].includes(kind)) {
      dismissPanel();
      if (["ramble_start", "ramble_heading", "trip_track", "event_track"].includes(kind)) {
        state.colonies.focus = -1;
        trackedQuest = null;
        state.world.selected = -1;
        state.world.landmark = -1;
        hiveVisit = null;
        destination = active() ? goalPoint() : null;
        toast("Route set · fly with the marker ↗");
      }
    } else adventureJournal(tab);
  });
  $("life-done").onclick = closePanel;
}
function training(tab = "skills") {
  if (identityLoading || resetting || platformPaused) return;
  showPanel(() => training(tab), "Growing wings", trainingPage(state, tab, beeSVG), "skills");
  document.querySelectorAll("[data-training-tab]").forEach((b) => b.onclick = () => training(b.dataset.trainingTab));
  document.querySelectorAll("[data-skill]").forEach((b) => b.onclick = () => {
    const event = rules.learnSkill(state, b.dataset.skill);
    if (!event) return;
    checkpoint();
    void persist();
    analytics.track("bee_training", { action: "learn", item: event.skill, mode: state.run?.role || selected });
    training(tab);
    if (playing) hud();
  });
  document.querySelectorAll("[data-change-class]").forEach((b) => b.onclick = () => {
    checkpoint();
    const event = rules.changeClass(state, b.dataset.changeClass);
    if (!event) return;
    selected = event.role;
    void persist();
    analytics.track("bee_training", { action: "class_change", item: event.role, mode: event.role });
    syncHome();
    training("classes");
  });
  const reset = $("training-reset");
  if (reset) reset.onclick = () => {
    if (!rules.respec(state)) return;
    void persist();
    analytics.track("bee_training", { action: "respec", item: "none", mode: state.run?.role || selected });
    training(tab);
    if (playing) hud();
  };
  $("training-workshop").onclick = workshop;
  $("training-done").onclick = closePanel;
}
function requestBoard() {
  if (!playing || !state.run || platformPaused || identityLoading || resetting) return;
  const colony = rules.colonyInfo(state), r = state.run, next = colony.next;
  showPanel(requestBoard, "Hive requests", `${hiveNav("requests")}<div class="colony-compact"><span>⌂</span><div><strong>${colony.name}</strong><small>${colony.bees} happy bees · ${next ? `${next.at - state.colony.growth} growth to ${next.name}` : "Your colony is flourishing"}</small></div></div><div class="request-grid">${r.requests.map((request) => {
    const q = rules.QUESTS[request.id], n = rules.questProgress(state, request.id), ready = n >= q.goal;
    return `<article class="request-card ${request.claimed ? "claimed" : ""}"><small>${q.from}</small><h3>${q.title}${request.claimed ? " ✓" : ""}</h3><p>${q.description}</p><div class="life-progress"><span style="width:${Math.min(100, n / q.goal * 100)}%"></span></div><div class="request-meta"><b>${Math.min(n, q.goal)}/${q.goal}</b><span>⬡ ${q.honey} · ♥ ${q.growth}</span></div><button class="secondary" data-track="${request.id}" ${request.claimed || r.phase === "complete" ? "disabled" : ""}>${request.claimed ? "Done ✓" : ready ? "Collect at the hive ↗" : trackedQuest === request.id ? "Continue ↗" : "Track this ↗"}</button></article>`;
  }).join("")}</div><button id="requests-done" class="menu-return">Back to the meadow ↗</button>`, "hive");
  document.querySelectorAll("[data-track]").forEach((button) => button.onclick = () => {
    state.colonies.focus = -1;
    state.life.focus = "none";
    trackedQuest = button.dataset.track;
    state.world.selected = -1;
    state.world.landmark = -1;
    void persist();
    dismissPanel();
    if (active()) {
      hiveVisit = null;
      destination = goalPoint();
    }
    hud();
  });
  $("requests-done").onclick = closePanel;
}
function expeditionBoard(tab = "flowers", selection = null, scope = mapRegion(selection, state)) {
  if (hiveVisit) {
    openHiveMap();
    return;
  }
  if (!playing || !state.run || platformPaused || identityLoading || resetting) return;
  if (typeof tab !== "string") tab = "flowers";
  const route = (type, i) => {
    state.colonies.focus = -1;
    state.life.focus = "none";
    const changed = type === "flower" ? rules.selectExpedition(state, i) : rules.selectLandmark(state, i);
    if (changed) {
      void persist();
      if (type === "flower") analytics.track("bee_expedition", { action: "set_out", flower: rules.EXPEDITIONS[i].id, mode: state.run.role });
    }
    trackedQuest = null;
    dismissPanel();
    if (active()) {
      hiveVisit = null;
      destination = goalPoint();
    }
    hud();
  };
  showPanel(() => expeditionBoard(tab, selection, scope), "Where next?", explorationPage(state, tab, selection, scope), "map");
  document.querySelectorAll("[data-map-region]").forEach((b) => b.onclick = () => expeditionBoard(tab, null, b.dataset.mapRegion));
  document.querySelectorAll("[data-explore-tab]").forEach((b) => b.onclick = () => {
    expeditionBoard(b.dataset.exploreTab, selection, scope);
    document.querySelector(".atlas-collection").open = true;
    document.querySelector(".atlas-collection").scrollIntoView({ block: "nearest" });
  });
  document.querySelectorAll("[data-atlas]").forEach((b) => {
    const choose = () => {
      const [type, id] = b.dataset.atlas.split(":");
      const scroll = $("panel").scrollTop;
      expeditionBoard(tab, { type, i: Number(id) });
      $("panel").scrollTop = scroll;
      document.querySelector(".atlas-detail")?.scrollIntoView({ block: "nearest" });
      (document.querySelector("[data-route]:not(:disabled)") || document.querySelector(".atlas-detail"))?.focus({ preventScroll: true });
    };
    b.onclick = choose;
    b.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        choose();
      }
    };
  });
  document.querySelectorAll("[data-preview]").forEach((b) => b.onclick = () => {
    const [type, i] = b.dataset.preview.split(":");
    expeditionBoard(tab, { type, i: Number(i) });
    document.querySelector(".atlas-detail")?.scrollIntoView({ block: "nearest" });
    (document.querySelector("[data-route]:not(:disabled)") || document.querySelector(".atlas-detail"))?.focus({ preventScroll: true });
  });
  document.querySelectorAll("[data-route]").forEach((b) => b.onclick = () => {
    const [type, i] = b.dataset.route.split(":");
    route(type, Number(i));
  });
  document.querySelectorAll("[data-expedition]").forEach((b) => b.onclick = () => route("flower", Number(b.dataset.expedition)));
  document.querySelectorAll("[data-landmark]").forEach((b) => b.onclick = () => route("site", Number(b.dataset.landmark)));
  document.querySelectorAll("[data-trail-home]").forEach((b) => b.onclick = () => {
    state.world.selected = -1;
    state.world.landmark = -1;
    trackedQuest = null;
    void persist();
    dismissPanel();
    if (active()) destination = { ...rules.HIVE, name: "Share your adventure stories" };
  });
  document.querySelectorAll("[data-colony-pin]").forEach((b) => {
    b.onclick = () => colonyBoard(Number(b.dataset.colonyPin));
    b.onkeydown = (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        b.onclick();
      }
    };
  });
  $("expeditions-done").onclick = closePanel;
}
function showResult() {
  const r = state.run;
  if (!r) return;
  showPanel(showResult, "A sweet day’s work", `<div class="result-seal">✺</div><p class="colony-result">${rules.colonyInfo(state).name} · ${rules.colonyInfo(state).bees} happy bees<br>${r.requests.filter((q) => q.claimed).length} colony requests completed this shift</p><div class="result-summary"><div><strong>+${40 + rules.target(state) * 5 + r.requests.filter((q) => q.claimed).reduce((sum, q) => sum + rules.QUESTS[q.id].honey, 0)}</strong><small>HONEY EARNED</small></div><div><strong>${state.jobs}</strong><small>JOBS FINISHED</small></div><div><strong>${state.merit}</strong><small>HIVE SPIRIT</small></div></div><div class="panel-buttons"><button id="next-day" class="primary">Next shift <span>↗</span></button><button id="result-training" class="secondary">Skills & classes</button><button id="result-shop" class="secondary">Hive upgrades</button></div>`);
  $("next-day").onclick = () => {
    checkpoint();
    rules.nextShift(state);
    void persist();
    home();
  };
  $("result-shop").onclick = workshop;
  $("result-training").onclick = () => training();
}
function finishCelebration() {
  if (!celebration) return;
  celebration = null;
  $("celebration").hidden = true;
  clearInput();
  if (playing && state.run?.phase === "complete") showResult();
}
function continueCelebration() {
  if (celebration && celebration.duration - celebration.remaining >= 0.65) finishCelebration();
}
function celebrate(event) {
  const important = ["ramble_bank", "friendship", "building", "meadow_reward", "complete", "quest", "expedition_return", "trail_return", "colony_found", "colony_establish"].includes(event.type) || !!event.levelUp;
  if (!important && !["help", "discover", "landmark"].includes(event.type)) return;
  clearInput();
  const growth = event.growth || 0;
  celebration = { remaining: important ? 3.6 : 1.5, duration: important ? 3.6 : 1.5, type: event.type, growth };
  $("celebration-title").textContent = event.milestones?.length ? event.milestones.at(-1) + "!" + (event.levelUp ? ` · Level ${event.levelUp.level}` : "") : event.levelUp ? `Level ${event.levelUp.level}! Growing little wings.` : event.type === "landmark" ? "Another page in your little field guide!" : event.type === "help" ? "A little kindness. A happy buzz!" : event.type === "discover" ? "A new flower. A new adventure!" : "A waggle for a job well done!";
  $("celebration-copy").textContent = event.levelUp ? `+${event.levelUp.points} skill point${event.levelUp.points === 1 ? "" : "s"} · ${event.levelUp.classUnlocked ? "Class changes unlocked!" : "Open Skills (K) to choose a talent."}${event.growth ? " · +" + event.growth + " colony growth" : ""}` : event.milestones?.length ? rules.colonyInfo(state).description : growth ? `+${growth} colony growth · ${rules.colonyInfo(state).bees} happy neighbours` : event.type === "discover" ? "Bring your flower map home to help the colony grow." : event.text || "Your friend is on the way home.";
  $("celebration-continue").disabled = true;
  $("celebration").hidden = false;
  scene?.celebrate(state.run.x, state.run.z);
  audio.celebrate(event.levelUp ? "level" : event.milestones?.length ? "growth" : event.type);
}
function handle(event) {
  if (!event) return;
  if (event.type === "tunnel" || event.type === "colony_travel") hiveVisit = null;
  if (event.type === "hurt") {
    scene?.impact();
    $("shell").classList.add("impact");
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => $("shell").classList.remove("impact"), 450);
  }
  if (comfort.prefs.vibration && active() && ["hurt", "gather", "evade", "deliver"].includes(event.type)) controller.rumble(event.type);
  if (["hide", "unhide", "rescue", "ramble_end"].includes(event.type)) clearInput();
  if (event.xp) {
    $("xp-gain").textContent = `+${event.xp} XP`;
    $("xp-gain").classList.add("show");
    clearTimeout(xpTimer);
    xpTimer = setTimeout(() => $("xp-gain").classList.remove("show"), 2200);
  }
  audio.effect(event.type, event.kind || event.ability);
  if (event.type === "ability") scene?.power(state, event);
  if (event.type === "block" || event.type === "companion_block") scene?.burst(state.run.x, state.run.z);
  if (event.type === "gather") {
    if (event.perfect) {
      audio.effect("perfect");
      toast(event.text);
    }
    scene?.emit(event.x, event.z);
    if (state.run.bag === rules.capacity(state)) toast("Basket full! Tap “Home, sweet hive” to fly back.");
  } else if (event.type === "burst") {
    scene?.burst(state.run.x, state.run.z);
    if (event.hit) toast(event.text);
  } else {
    if (["wasp_warning", "bird_warning"].includes(event.type)) {
      clearTimeout(toastTimer);
      $("toast").classList.remove("show");
    } else toast(event.text);
    if (["survey", "deliver", "complete", "quest", "help", "clear", "discover", "expedition_return", "landmark", "trail_return"].includes(event.type)) scene?.emit(state.run.x, state.run.z, 16769952, 24);
  }
  if (event.type.startsWith("colony_") || ["ramble_start", "ramble_stop", "ramble_bank", "ramble_end", "building", "friendship", "meadow_reward", "rainbow_step", "race_start", "race_ring", "race_end", "trade", "snack", "tunnel", "companion", "deliver", "survey", "complete", "quest", "help", "clear", "rescue", "hide", "unhide", "evade", "discover", "expedition_return", "landmark", "trail_return"].includes(event.type) || event.kills || event.levelUp || event.type === "ability") {
    checkpoint();
    void persist();
  }
  if (["gather", "deliver", "survey", "complete", "quest", "help", "clear"].includes(event.type) || event.kills) analytics.track("bee_job", { action: event.kills ? "protect" : event.type, mode: state.run.role });
  if (event.quests?.length && event.type !== "quest") analytics.track("bee_job", { action: "quest", mode: state.run.role });
  if (event.type === "hide" || event.type === "evade") analytics.track("bee_encounter", { action: event.type === "hide" ? "hide" : "dodge", threat: event.threat, mode: state.run.role });
  if (event.wasps) analytics.track("bee_encounter", { action: "shoo", threat: "wasp", mode: state.run.role });
  if (["ramble_start", "ramble_bank", "ramble_end", "building", "friendship", "meadow_reward", "trade", "snack", "tunnel", "companion", "race_start"].includes(event.type)) analytics.track("bee_life", { action: event.type, mode: state.run.role });
  if (["colony_found", "colony_supply", "colony_provision", "colony_guard", "colony_establish", "colony_evacuate", "colony_collect", "colony_travel"].includes(event.type)) analytics.track("bee_colony", { action: event.type.slice(7), site: event.site, mode: state.run.role });
  if (event.type === "discover") analytics.track("bee_expedition", { action: "discover", flower: event.expedition, mode: state.run.role });
  if (event.type === "expedition_return") for (const flower of event.expeditions) analytics.track("bee_expedition", { action: "return", flower, mode: state.run.role });
  if (event.type === "landmark") analytics.track("bee_explore", { action: "visit", place: event.site, mode: state.run.role });
  if (event.type === "trail_return") for (const place of event.trails) analytics.track("bee_explore", { action: "trail", place, mode: state.run.role });
  if (event.type === "ability") analytics.track("bee_training", { action: "ability", item: event.ability, mode: state.run.role });
  if (event.milestones?.length) analytics.track("bee_job", { action: "grow", mode: state.run.role });
  if (event.type === "complete") analytics.end("completed", state.merit);
  celebrate(event);
  hud();
}
function useAbility() {
  if (!active() || hiveVisit) return;
  audio.unlock();
  handle(rules.castAbility(state, rules.FLOWERS));
}
function act() {
  if (!active()) return;
  audio.unlock();
  if (hiveVisit) {
    interactHive();
    return;
  }
  if (rules.prompt(state)?.kind === "colony") {
    colonyBoard(rules.prompt(state).site);
    return;
  }
  if (rules.prompt(state)?.kind === "rest" && rules.canEnterHive(state)) {
    visitHive();
    return;
  }
  handle(rules.interact(state));
}
function goalPoint() {
  if (hiveVisit) return rules.hiveGoal(hiveVisit);
  const r = state.run;
  if (!r) return rules.HIVE;
  const colonyGoal = rules.colonyGoal(state);
  if (colonyGoal) return colonyGoal;
  const lifeGoal = rules.lifeGoal(state);
  if (lifeGoal) return lifeGoal;
  const site = rules.landmarkGoal(state);
  if (site) return site;
  const expedition = rules.expeditionGoal(state);
  if (expedition) return expedition;
  if (rules.readyExpeditions(state).length || rules.readyTrails(state).length) return { ...rules.HIVE, name: "Bring your discovery home" };
  if (trackedQuest && r.requests.find((q) => q.id === trackedQuest)?.claimed) trackedQuest = null;
  if (r.role === "worker" && r.bag >= rules.capacity(state)) return { ...rules.HIVE, name: "Home, sweet hive" };
  if (trackedQuest) return rules.questDestination(state, trackedQuest);
  if (rules.readyRequests(state).length || rules.readyToReport(state)) return { ...rules.HIVE, name: "Home, sweet hive" };
  if (r.role === "worker") {
    const f = rules.nearestFlower(state);
    return f ? { ...f, name: rules.PATCHES[f.patch].name } : { ...rules.HIVE, name: "Home, sweet hive" };
  }
  if (r.role === "scout") {
    const p = rules.PATCHES.filter((_, i) => !r.surveyed.includes(i)).sort((a, b) => rules.distance(a, r) - rules.distance(b, r))[0];
    return p ? { ...p, name: p.name } : { ...rules.HIVE, name: "Home, sweet hive" };
  }
  const e = [...r.enemies, ...r.threats.wasps].filter((e2) => e2.hp).sort((a, b) => rules.distance(a, r) - rules.distance(b, r))[0];
  return e ? { ...e, name: "Wasp & hornet patrol" } : { ...rules.HIVE, name: "Home, sweet hive" };
}
function hud() {
  const r = state.run;
  if (!r) return;
  updateLifeHud(state, $);
  if (inputMode !== "keyboard") {
    $("rhythm-caption").textContent = $("rhythm-caption").textContent.replace("tap E", inputMode === "gamepad" ? "tap A" : "tap");
    $("snack").textContent = $("snack").textContent.replace(" · F", inputMode === "gamepad" ? " · R3" : "");
  }
  $("gather-rhythm").hidden = $("gather-rhythm").hidden || rules.prompt(state)?.kind !== "gather";
  const info = rules.trainingInfo(state), ability = rules.abilityInfo(state, rules.FLOWERS);
  $("level-badge").textContent = info.level;
  $("skill-label").textContent = info.points ? `Skills · ${info.points}` : "Skills";
  $("xp-fill").style.width = `${info.progress * 100}%`;
  $("training").title = `Level ${info.level} · ${info.xp} XP · ${info.points} skill points (K)`;
  $("ability").hidden = !ability.learned || !!celebration;
  $("ability").disabled = !ability.ready;
  $("ability").title = ability.reason || ability.description;
  $("ability").setAttribute("aria-label", `${ability.name}: ${ability.reason || "Ready, costs 25 wing energy"}`);
  $("ability-name").textContent = ability.name;
  $("ability-icon").textContent = { worker: "❀", scout: "➶", fighter: "⬡" }[r.role];
  $("ability-short").textContent = ability.cooldown ? Math.ceil(ability.cooldown) + "s" : { worker: "SONG", scout: "WIND", fighter: "SHIELD" }[r.role];
  $("ability-status").textContent = ability.reason || (inputMode === "gamepad" ? "X · " : inputMode === "keyboard" ? "R · " : "") + "25 energy";
  const role = rules.ROLES[r.role], n = rules.progress(state), goal = rules.target(state), ready = rules.readyToReport(state);
  if ($("hud-portrait").dataset.bee !== r.role) {
    $("hud-portrait").innerHTML = beeSVG(r.role);
    $("hud-portrait").dataset.bee = r.role;
  }
  $("hud-role").textContent = "YOU · " + r.role.toUpperCase();
  $("hud-name").textContent = role.tag;
  $("hearts").textContent = rules.maxHealth(state) > 6 ? `♥ ${r.health} / ${rules.maxHealth(state)}` : "♥".repeat(r.health) + "♡".repeat(Math.max(0, rules.maxHealth(state) - r.health));
  $("hearts").setAttribute("aria-label", `${r.health} of ${rules.maxHealth(state)} hearts`);
  const env = rules.environment(state), range = rules.rangeInfo(state);
  $("shell").classList.toggle("is-night", env.night);
  $("shell").classList.toggle("on-expedition", state.world.selected >= 0 || state.world.landmark >= 0);
  document.querySelector(".day-pill>span").textContent = env.night ? "☾" : "✳";
  $("day").textContent = `Day ${env.day} · ${env.clock}`;
  $("weather-label").textContent = `${env.night ? "☾" : env.weather.icon} ${env.remaining < 6 ? env.next.name + " soon" : env.night && env.weather.id === "sunshine" ? "Clear skies" : env.weather.name} · ${range.name}`;
  $("weather-label").title = `${Math.round(range.distance)} m from the hive. Open the field guide and forecast (J).`;
  $("colony-label").textContent = `${rules.colonyInfo(state).bees} happy bees · ${state.colony.growth} growth`;
  const readyCount = rules.readyRequests(state).length, notices = readyCount + state.life.pals.filter((p2, i) => rules.PALS[i].chapters[p2.chapter]?.goal === p2.progress).length;
  $("journal-badge").hidden = !notices;
  $("journal-badge").textContent = notices;
  $("adventures").setAttribute("aria-label", notices ? `Journal · ${notices} rewards ready` : "Journal");
  $("requests").hidden = !readyCount;
  $("requests").textContent = `✿ ${readyCount} rewards ready ↗`;
  $("requests").classList.toggle("ready", readyCount > 0);
  const danger = rules.dangerAt(state);
  $("danger").hidden = !danger || !!celebration;
  if (danger && $("danger").textContent !== danger.text) $("danger").textContent = danger.text;
  $("danger").dataset.kind = danger?.kind || "";
  $("shelter").hidden = !danger || !["wasp", "bird", "weather", "distance"].includes(danger.kind) || !!celebration;
  $("shell").dataset.threat = danger?.kind || "";
  $("shell").classList.toggle("is-hidden", rules.hidden(state));
  $("honey").textContent = state.honey.toLocaleString();
  let title = ready ? "Return to the hive" : { worker: "Gather nectar", scout: "Discover flower patches", fighter: "Shoo the pests" }[r.role], detail = ready ? "Finish your shift at home." : { worker: "Fill your basket, then deliver.", scout: "Survey a new patch.", fighter: "Two bursts when close." }[r.role], count = Math.min(n, goal), total = goal, reward = `+${40 + goal * 5} honey`;
  if (state.colonies.focus >= 0) {
    const i = state.colonies.focus, c = state.colonies.sites[i];
    title = rules.COLONY_SITES[i].name;
    detail = c.phase === "settling" ? `${Math.ceil(c.food)} food · ${Math.ceil(c.health)} shelter · ${c.raid <= 25 ? "Guard now!" : "3 nectar deliveries needed"}` : c.phase === "established" ? "Your frontier home is thriving." : "Fly to the clearing to begin.";
    count = c.deliveries;
    total = c.phase === "settling" ? 3 : 0;
    reward = c.phase === "settling" ? Math.ceil(Math.max(0, rules.COLONY_SITES[i].seconds - c.age)) + "s to settle" : c.phase === "established" ? c.surplus + " surplus honey" : "New colony";
  } else if (state.life.focus === "trip" && state.life.trip) {
    const t = state.life.trip;
    title = rules.RAMBLES[t.route].name;
    detail = t.heading === "home" ? "Return home to bank." : t.heading === "detour" ? "Find the golden seed." : t.stops === 3 ? "Bank now, or take a detour." : "Follow the next satchel.";
    count = t.stops;
    total = 3;
    reward = `${Math.floor(t.remaining / 60)}:${String(Math.floor(t.remaining % 60)).padStart(2, "0")} left`;
  } else if (state.life.focus === "event" && rules.lifeGoal(state)) {
    const event = rules.meadowEvent(state);
    title = event.name;
    detail = "Follow the meadow marker.";
    count = event.step;
    total = event.points.length;
    reward = "A little surprise";
  } else if (state.world.landmark >= 0) {
    title = rules.LANDMARKS[state.world.landmark].name;
    detail = "Follow the marker to explore.";
    count = 0;
    total = 0;
    reward = "Field notes";
  } else if (state.world.selected >= 0) {
    const flower = rules.EXPEDITIONS[state.world.selected];
    title = flower.name;
    detail = state.world.found.includes(state.world.selected) ? "Bring your map home." : "Find the flowers and map them.";
    count = 0;
    total = 0;
    reward = `+${flower.honey} honey`;
  } else if (trackedQuest) {
    const q = rules.QUESTS[trackedQuest];
    title = q.title;
    detail = q.description;
    count = Math.min(rules.questProgress(state, trackedQuest), q.goal);
    total = q.goal;
    reward = `+${q.honey} honey`;
  }
  $("quest-title").textContent = title;
  $("quest-detail").textContent = detail;
  $("quest-fill").style.width = `${total ? count / total * 100 : 0}%`;
  $("quest-progress").textContent = total ? `${count} / ${total}` : "Exploring";
  $("quest-reward").textContent = reward;
  $("quest-tip").textContent = "";
  document.querySelector(".quest-track").hidden = !total;
  const near = rules.PATCHES.find((p2) => rules.distance(p2, r) < 5);
  $("location-name").textContent = rules.distance(r, rules.HIVE) < 5 ? "Home, Sweet Hive" : rules.LANDMARKS.find((p2) => rules.distance(p2, r) < 9)?.name || rules.EXPEDITIONS.find((p2) => rules.distance(p2, r) < 12)?.name || near?.name || range.name;
  $("cargo-label").textContent = r.role === "worker" ? "NECTAR BASKET" : r.role === "scout" ? "PATCHES FOUND" : "PESTS SHOOED";
  $("cargo-icon").textContent = r.role === "worker" ? "✿" : r.role === "scout" ? "✧" : "♧";
  $("cargo").textContent = r.role === "worker" ? `${r.bag} / ${rules.capacity(state)}` : `${n} / ${goal}`;
  $("energy-fill").style.width = r.energy + "%";
  const p = rules.prompt(state);
  $("action-wrap").hidden = !p || r.phase === "complete" || !!celebration;
  if (p) {
    $("action-label").textContent = p.label;
    $("action-hint").textContent = p.hint;
  }
  const notice = rules.colonyNotice(state);
  if (notice) {
    $("life-status").hidden = false;
    $("life-status").textContent = "⚑ " + notice.text;
  }
  const g = goalPoint();
  $("destination-label").textContent = g.name;
  $("destination-distance").textContent = Math.round(rules.distance(g, r)) + " m";
  drawMap();
  updateHiveHud(state, hiveVisit, $);
  if (celebration) $("action-wrap").hidden = true;
}
function drawMap() {
  drawLocalMap($("map"), state, goalPoint(), rules);
}
function status(s) {
  $("save-status").textContent = { loading: "Opening your hive…", local: "Saved on this device", synced: "Cloud saved", queued: "Saved · cloud pending", offline: "Saved locally · offline", unverified: "Local save · verify account", choice: "Choose a save in Account", conflict: "Save conflict · open Account", error: "Cloud unavailable · local play", unsupported: "Newer save · update required", "storage-error": "Device storage unavailable", "session-only": "Saved for this session" }[s.kind] || "Saving your little adventure…";
  const hint = document.querySelector(".pause-save");
  if (hint) hint.textContent = $("save-status").textContent;
}
function apply(value) {
  hiveVisit = null;
  clearInput();
  celebration = null;
  trackedQuest = null;
  $("celebration").hidden = true;
  playing = false;
  state = normalizeState(value) || emptyState();
  selected = state.run?.phase === "active" ? state.run.role : state.training.role || state.run?.role || "worker";
  $("xp-gain").textContent = "";
  if ($("panel").open) $("panel").close();
  panelTrail = [];
  panelPage = null;
  lastJournal = null;
  Object.assign(journalChoice, { outing: 0, building: "nursery", friend: 0 });
  syncHome();
}
async function resetProgress() {
  checkpoint();
  await scores?.prepareReset();
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  clearInput();
  await savePending;
  if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Your account changed. Reload before resetting.");
  await saves.reset();
  try {
    localStorage.removeItem(guestKey);
  } catch {
  }
}
async function connect() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "honeybell-hollow", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: apply, onStatus: status, onIdentity: (s) => {
      identityLoading = s.loading;
      apply(s.loading ? null : s.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting ? null : recordsFromState(state), isPlaying: active });
    const openChange = (open) => {
      platformPaused = open;
      clearInput();
      audio.setActive(false);
      if (open) {
        checkpoint();
        void persist();
      }
      syncHome();
    };
    sdk.mountGameMenu({ gameId: "honeybell-hollow", title: "Honeybell Hollow", container: $("account-menu"), accountApi: saves.auth, saves, progress: { reset: resetProgress }, saveHint: "Your meadow saves as you play. Sign in to take it with you.", saveSummary: (s) => `Shift ${s.day} · ${s.jobs} jobs · ${s.merit} hive spirit`, formatAllTime: (r) => `${r.merit || 0} hive spirit · ${r.jobs || 0} jobs`, saveDetails: "Your role, position, nectar, discoveries, hazards, requests, rescued friends, colony growth, honey, upgrades, shelter, adversary attack phases, expedition discoveries, landmark visits, trail rewards, world time, weather, XP, talents, class, ability cooldowns, outings, gathering chains, seeds, buildings, snacks, friendship chapters, companions and meadow surprises travel together. Time stops while away. Frontier colonies keep their supplies, shelter, settlement progress, raid warnings and surplus. Hive visits resume at the safe doorway; recovered health and colony progress are kept.", resetDescription: "Start a fresh life in Honeybell Hollow. Signed-in account bests remain.", resetScope: () => saves.uid ? "Honeybell Hollow progress in my account" : "Honeybell Hollow guest progress on this device", resetContext: () => "Only this meadow resets. Audio preferences, account bests and other games remain.", hasActiveRun: () => !!state.run && state.run.phase === "active", beforeNavigate: async () => {
      checkpoint();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "honeybell-hollow", title: "Honeybell Hollow", hostingPath: "/honeybell-hollow/" }], loadSummary: () => saves.auth.leaderboardSummary(), loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.run || guestSeed.jobs || guestSeed.merit ? guestSeed : null);
  } catch (error) {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      status({ kind: "error" });
    } else {
      state = guestSeed;
      $("save-status").textContent = invalidGuest ? "Newer save preserved · session only" : "Device saves · accounts unavailable";
    }
    syncHome();
  }
}
async function openRankings() {
  if (!rankings) {
    toast("Rankings are unavailable. Your little adventure still saves locally.");
    return;
  }
  analytics.track("feature_used", { feature: "leaderboard" });
  dismissPanel();
  await rankings.open("honeybell-hollow", $("home-rankings"));
}
document.querySelectorAll("[data-role]").forEach((b) => b.onclick = () => {
  selected = b.dataset.role;
  audio.unlock();
  syncHome();
});
$("celebration-continue").onclick = continueCelebration;
$("adventures").onclick = openJournal;
$("life-status").onclick = () => {
  const notice = rules.colonyNotice(state);
  if (notice) {
    colonyBoard(notice.i);
    return;
  }
  const event = rules.meadowEvent(state);
  adventureJournal(state.life.trip ? "outings" : event && !event.done ? "surprises" : "friends");
};
$("snack").onclick = () => {
  if (active()) handle(rules.colonyAction(state, "snack"));
};
$("training").onclick = () => training();
$("ability").onclick = useAbility;
$("open-atlas").onclick = () => expeditionBoard();
$("weather-label").onclick = expeditionBoard;
$("return-home").onclick = () => {
  if (!active()) return;
  if (hiveVisit) {
    hiveVisit.goal = "door";
    destination = { ...rules.HIVE_ROOMS[5] };
  } else if (rules.canEnterHive(state)) {
    visitHive();
    return;
  } else destination = { ...rules.HIVE, name: "Home, sweet hive" };
  audio.unlock();
  $("meadow").focus({ preventScroll: true });
};
$("requests").onclick = requestBoard;
$("start").onclick = start;
$("how").onclick = help;
$("settings").onclick = settings;
$("pause").onclick = pause;
$("home-rankings").onclick = openRankings;
$("close-panel").onclick = closePanel;
$("sound").onclick = () => {
  audio.unlock();
  audio.set("muted", !audio.prefs.muted);
  syncHome();
};
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("Fullscreen isn’t available in this browser.");
  }
};
$("action").onclick = () => {
  act();
  $("meadow").focus({ preventScroll: true });
};
$("shelter").onclick = () => {
  if (!active()) return;
  destination = { ...rules.closestShelter(state) };
  audio.unlock();
  $("meadow").focus({ preventScroll: true });
  toast("Follow the green leaf ring, then tap Hide or press H.");
};
$("destination").onclick = () => {
  if (!active()) return;
  destination = goalPoint();
  audio.unlock();
  $("meadow").focus({ preventScroll: true });
};
$("panel").addEventListener("cancel", (e) => {
  e.preventDefault();
  closePanel();
});
addEventListener("pointerdown", (e) => inputType(e.pointerType === "touch" ? "touch" : "keyboard"));
addEventListener("keydown", (e) => {
  inputType("keyboard");
  if (e.ctrlKey || e.metaKey || e.altKey || platformPaused || identityLoading || resetting || e.target.closest?.("input,textarea,select")) return;
  if (celebration && ["Enter", "Space", "KeyE"].includes(e.code) && !e.repeat && !$("panel").open) {
    e.preventDefault();
    continueCelebration();
    return;
  }
  if ($("panel").open) {
    if (e.code === "Escape") return;
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
      e.preventDefault();
      navigateMenu($("panel"), e.code.slice(5).toLowerCase());
    }
    return;
  }
  if (["Escape", "KeyP"].includes(e.code) && !e.repeat && playing) {
    e.preventDefault();
    pause();
    return;
  }
  if (e.code === "KeyB" && !e.repeat && playing) {
    e.preventDefault();
    openJournal();
    return;
  }
  if (e.code === "KeyK" && !e.repeat && playing) {
    e.preventDefault();
    training();
    return;
  }
  if (["KeyJ", "KeyM"].includes(e.code) && !e.repeat && playing) {
    e.preventDefault();
    expeditionBoard();
    return;
  }
  if (e.code === "KeyQ" && !e.repeat && playing) {
    e.preventDefault();
    requestBoard();
    return;
  }
  if (!active()) return;
  if (e.code === "KeyF" && !e.repeat && !hiveVisit) {
    e.preventDefault();
    handle(rules.colonyAction(state, "snack"));
    return;
  }
  if (e.code === "KeyR" && !e.repeat) {
    e.preventDefault();
    useAbility();
    return;
  }
  if (e.code === "KeyH" && !e.repeat) {
    e.preventDefault();
    audio.unlock();
    if (hiveVisit) return;
    if (rules.canEnterHive(state)) visitHive();
    else handle(rules.toggleHide(state));
    return;
  }
  if (["KeyW", "KeyA", "KeyS", "KeyD", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "ShiftLeft", "ShiftRight", "KeyE", "Space"].includes(e.code)) {
    e.preventDefault();
    keys.add(e.code);
    audio.unlock();
    if (["KeyE", "Space"].includes(e.code) && !e.repeat) act();
    if (!["KeyE", "Space", "ShiftLeft", "ShiftRight"].includes(e.code)) destination = null;
  }
});
addEventListener("keyup", (e) => keys.delete(e.code));
$("meadow").addEventListener("pointerdown", (e) => {
  if (!active()) return;
  audio.unlock();
  destination = scene?.worldPoint(e.clientX, e.clientY);
  $("meadow").focus({ preventScroll: true });
});
let stickPointer = null;
$("joystick").addEventListener("pointerdown", (e) => {
  if (!active()) return;
  e.preventDefault();
  stickPointer = e.pointerId;
  $("joystick").setPointerCapture(e.pointerId);
  audio.unlock();
  moveStick(e);
});
function moveStick(e) {
  if (stickPointer !== e.pointerId) return;
  const rect = $("joystick").getBoundingClientRect();
  let x = (e.clientX - rect.left - rect.width / 2) / 28, z = (e.clientY - rect.top - rect.height / 2) / 28;
  const d = Math.hypot(x, z);
  if (d > 1) {
    x /= d;
    z /= d;
  }
  stick = { x, z };
  destination = null;
  $("joystick-knob").style.transform = `translate(${x * 23}px,${z * 23}px)`;
}
$("joystick").addEventListener("pointermove", moveStick);
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("joystick").addEventListener(name, () => {
  stickPointer = null;
  stick = { x: 0, z: 0 };
  $("joystick-knob").style.transform = "";
});
$("dash").addEventListener("pointerdown", (e) => {
  if (!active()) return;
  e.preventDefault();
  $("dash").setPointerCapture(e.pointerId);
  dashHeld = true;
  audio.unlock();
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("dash").addEventListener(name, () => dashHeld = false);
addEventListener("blur", () => {
  focused = false;
  clearInput();
  audio.setActive(false);
  if (playing && !$("panel").open && !platformPaused) pause();
});
addEventListener("focus", () => {
  focused = true;
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInput();
    checkpoint();
    void persist();
    audio.setActive(false);
    if (playing && !$("panel").open && !platformPaused) pause();
  }
});
addEventListener("pagehide", () => {
  checkpoint();
  void persist();
  audio.setActive(false);
});
function pollController(dt) {
  let pads = [];
  try {
    pads = navigator.getGamepads?.() || [];
  } catch {
  }
  const sample = controller.sample(pads, dt);
  padState = sample;
  if (sample.disconnected) {
    clearInput();
    if (playing && !$("panel").open && !platformPaused) pause();
    toast("Controller disconnected. Your meadow is paused.");
  }
  if (!focused || document.hidden || identityLoading || resetting || platformPaused) {
    controller.suspend();
    return;
  }
  if (sample.events.length || sample.x || sample.z) {
    inputType("gamepad");
    audio.unlock();
  }
  for (const event of sample.events) {
    if ($("panel").open || !playing) {
      const root = $("panel").open ? $("panel") : $("home");
      if (["up", "down", "left", "right"].includes(event)) navigateMenu(root, event);
      else if (event === "confirm") {
        const target = document.activeElement;
        if (root.contains(target)) {
          if (target.matches("button,input[type=checkbox],summary,[data-atlas],[data-colony-pin]")) target.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        } else root.querySelector(".primary:not(:disabled)")?.click();
      } else if (event === "back" && $("panel").open) closePanel();
      else if (event === "pause") {
        if ($("panel").open) dismissPanel();
        else start();
      }
      continue;
    }
    if (celebration) {
      if (event === "confirm") continueCelebration();
      else if (event === "pause") pause();
      continue;
    }
    if (event === "pause" || event === "back") pause();
    else if (event === "journal") openJournal();
    else if (event === "atlas") expeditionBoard();
    else if (event === "skills") training();
    else if (event === "confirm") act();
    else if (event === "ability") useAbility();
    else if (event === "hide" && active() && !hiveVisit) {
      if (rules.canEnterHive(state)) visitHive();
      else handle(rules.toggleHide(state));
    } else if (event === "snack" && active() && !hiveVisit) handle(rules.colonyAction(state, "snack"));
    else if (event === "home" && active()) $("return-home").click();
  }
  if (active() && (sample.x || sample.z)) destination = null;
}
let last = performance.now();
function frame(now) {
  const animationDt = Math.min(0.25, (now - last) / 1e3), dt = Math.min(0.05, animationDt);
  last = now;
  pollController(dt);
  const run = state.run;
  const reducedMotion = comfort.reduced;
  $("shell").classList.toggle("reduced-motion", reducedMotion);
  let boosting = false;
  document.body.classList.toggle("is-flying", active() || !!celebration);
  document.body.classList.toggle("is-celebrating", !!celebration);
  if (celebration && focused && !document.hidden && !platformPaused && !$("panel").open) {
    celebration.remaining -= animationDt;
    $("celebration-continue").disabled = celebration.duration - celebration.remaining < 0.65;
    if (celebration.remaining <= 0) finishCelebration();
  }
  if (active()) {
    let x = padState.x + stick.x + (keys.has("KeyD") || keys.has("ArrowRight") ? 1 : 0) - (keys.has("KeyA") || keys.has("ArrowLeft") ? 1 : 0), z = padState.z + stick.z + (keys.has("KeyS") || keys.has("ArrowDown") ? 1 : 0) - (keys.has("KeyW") || keys.has("ArrowUp") ? 1 : 0);
    if (destination && run) {
      const position = hiveVisit || run, d = rules.distance(destination, position);
      if (d < 0.3) destination = null;
      else {
        x = (destination.x - position.x) / d;
        z = (destination.z - position.z) / d;
      }
    }
    boosting = !!(padState.dash || dashHeld || keys.has("ShiftLeft") || keys.has("ShiftRight")) && Math.hypot(x, z) > 0.1 && run.energy > 1;
    const events = hiveVisit ? rules.tickHive(state, hiveVisit, dt, { x, z, boost: boosting }) : rules.tick(state, dt, { x, z, boost: boosting });
    for (const e of events) {
      handle(e);
      if (e.type === "hive_recovered") void persist();
    }
    if (!hiveVisit && (keys.has("KeyE") || keys.has("Space") || actionHeld) && rules.prompt(state)?.kind !== "rest") handle(rules.interact(state, { timed: false }));
    saveClock += dt;
    if (saveClock > 8) {
      saveClock = 0;
      void persist();
    }
  }
  if (boosting && !wasBoosting && now - lastDashSound > 1200) {
    audio.effect("dash");
    lastDashSound = now;
  }
  wasBoosting = boosting;
  const soundOn = focused && !document.hidden && !platformPaused && !$("panel").open && (!playing || active() || !!celebration || state.run?.phase === "complete");
  audio.setActive(soundOn);
  audio.setEnvironment({ ...rules.environment(state), hive: !!hiveVisit });
  audio.update();
  if (!document.hidden) scene?.render(state, { home: !playing, role: selected, dt, time: now / 1e3, target: destination, celebration, reducedMotion, boosting, shake: comfort.prefs.shake && active(), hive: hiveVisit });
  if (now - lastHud > 140 && playing) {
    hud();
    lastHud = now;
  }
  requestAnimationFrame(frame);
}
syncHome();
void connect();
analytics.loaded();
requestAnimationFrame(frame);
export const inspect = () => ({ hive: hiveVisit ? structuredClone(hiveVisit) : null, inputMode, controller: { connected: controller.index !== null }, comfort: { ...comfort.prefs, reduced: comfort.reduced }, menuDepth: panelTrail.length, state: capture(), active: active(), playing, identityLoading, platformPaused, resetting, selected, training: rules.trainingInfo(state), ability: rules.abilityInfo(state, rules.FLOWERS), trackedQuest, destination: destination ? { ...destination } : null, celebration: celebration ? { ...celebration } : null, colony: rules.colonyInfo(state), environment: rules.environment(state), range: rules.rangeInfo(state), danger: rules.dangerAt(state), scene: scene?.inspect(), audio: audio.inspect(), saveKind: saves?.state?.kind, scoreKind: scores?.state?.kind, drawCalls: scene?.renderer.info.render.calls });
export { persist, checkpoint };
