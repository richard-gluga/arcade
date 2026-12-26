import { rivalStatus, truckPortrait } from "./rival-view.js";
import { SimulationClock } from "./clock.js";
import { networkMarkup, engineeringPortrait } from "./network-view.js";
import { network, pathReserved } from "./network.js";
import { TRAIN_TYPES, dailyRule, DAILY_RULES, ruleForSeed } from "./fleet.js";
import { settleJournal, journalMarkup, chooseLivery, BADGES, weeklyGoal } from "./journal.js";
import { enginePortrait } from "./locomotives.js";
import { closedTrack } from "./weather.js";
import { newRun, addTown, addTrack, removeTrack, bypassTrack, chooseUpgrade, tick, route, distance, dailySeed, NAMES, COLORS, WEEK, MAX_TOWNS,
 MAX_TRAINS, regionName, townCapacity, stationCode, market, networkHealth, side } from "./core.js";
import { emptyState, validState, normalize, mergeRecords } from "./progress.js";
import { Renderer } from "./renderer.js";
import { constructionQuote, commitConstruction, CONSTRUCTION_NAMES } from "./construction.js";
import { workshopMarkup } from "./workshop.js";
import { workshopArt } from "./scenery.js";
import { Sound } from "./audio.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "clockwork-courier:guest:v1", prefsKey = "clockwork-courier:preferences:v1";
const renderer = new Renderer($("map"));
let audioPrefs;
try {
  audioPrefs = JSON.parse(localStorage.getItem(prefsKey));
} catch {
}
export const sound = new Sound(audioPrefs);
const simulationClock = new SimulationClock(performance.now());
let pageAway = false, catchUpTimer = null, saveClock = 0;
let networkOpen = false, networkLens = false, networkEdge = null, networkKind = "local", networkTab = "railway";
let starting = false, lastBuild = null, panDrag = null, shopTown = 0, shopTab = "network", shopTrainKind = "local", journalLauncher = null, journalTab = "dispatches",
 queueWarning = false, pendingBuild = null;
let progress = emptyState(), mode = "standard", identityLoading = true, resetting = false, platformPaused = false, paused = false, inGame = false,
 tool = "track", selected = null, draft = [], cursor = null, dragging = false, dragStart = null, speed = 1, savePending = Promise.resolve(),
 toastTimer, rankings, invalidGuest = false;
export let run = null, saves, scores;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const value = JSON.parse(raw);
    if (validState(value)) progress = normalize(value);
    else invalidGuest = true;
  }
} catch {
  invalidGuest = true;
}
const guestSeed = structuredClone(progress);
const preview = newRun("calm", 1924);
for (let i = 0; i < 5; i++) addTown(preview);
preview.rails = 250;
preview.bridges = 10;
for (const [a, b] of [[0, 1], [1, 2], [1, 3], [3, 4], [3, 5], [0, 6], [2, 7], [4, 7]]) addTrack(preview, a, b);
const active = () => inGame && run?.phase === "running" && !pendingBuild && !paused && !identityLoading && !resetting && !platformPaused && !networkOpen && !$("dialog").open && !$("menu-dialog").open && $("stations-panel").hidden && !pageAway;
const analytics = createGameAnalytics({ gameId: "clockwork-courier", mode: () => run?.mode || mode, isPlaying: () => active() && !document.hidden && true });
function notify(message) {
  $("toast").textContent = message;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").hidden = true, 2800);
}
function clearDraw() {
  selected = null;
  draft = [];
  cursor = null;
  dragging = false;
  dragStart = null;
  panDrag = null;
  deferredTouch = null;
}
function updateRecords() {
  if (!run) return;
  progress.records[run.mode] = Math.max(progress.records[run.mode], run.delivered);
  if (run.mode !== "calm") progress.records.weeks = Math.max(progress.records.weeks, Math.min(99, Math.floor(run.elapsed / WEEK)));
}
const sample = () => {
  updateRecords();
  return { ...progress.records };
};
function settleCollection(events = []) {
  const award = settleJournal(progress, run, events);
  if (award.badges.length) {
    sound.play("contract");
    notify(`${award.badges.map((id) => BADGES[id].name).join(" · ")} earned! Open Journal for rewards.`);
  } else if (award.daily || award.weekly) {
    sound.play("contract");
    notify(`${award.daily ? "Daily dispatch" : "Weekly objective"} complete! Your stamp is in the Journal.`);
  }
  return award.badges.length || award.daily || award.weekly;
}
function snapshot() {
  updateRecords();
  settleCollection();
  progress.run = run ? structuredClone(run) : progress.run;
  return structuredClone(progress);
}
export function persist() {
  if (identityLoading || resetting) return savePending;
  const state = snapshot();
  if (!saves) {
    if (invalidGuest) {
      $("save-status").textContent = "Newer save preserved · session only";
      return savePending;
    }
    try {
      localStorage.setItem(guestKey, JSON.stringify(state));
      $("save-status").textContent = "Saved on this device";
    } catch {
      $("save-status").textContent = "Storage unavailable · session only";
    }
    return savePending;
  }
  if (!saves.ready || saves.blocked) return savePending;
  const uid = saves.uid, epoch = saves.epoch;
  savePending = savePending.catch(() => {
  }).then(() => {
    if (uid === saves.uid && epoch === saves.epoch && !identityLoading && !resetting) return saves.stage(state);
  }).catch(() => {
    $("save-status").textContent = "Storage unavailable · session only";
  });
  return savePending;
}
function capture() {
  if (!identityLoading && !resetting) {
    updateRecords();
    void scores?.checkpoint({ immediate: true });
  }
}
function setTool(value) {
  tool = value;
  clearDraw();
  $("map").style.cursor = value === "pan" ? "grab" : "crosshair";
  for (const id of ["track", "bypass", "erase", "pan"]) {
    $("tool-" + id).classList.toggle("selected", id === value);
    $("tool-" + id).setAttribute("aria-pressed", String(id === value));
  }
  refreshHint();
}
const firstPlan = () => inGame && run?.elapsed === 0 && !run.towns.every((t) => route(run, 0, t.id));
const planning = () => firstPlan() || selected !== null;
function refreshHint() {
  $("hint").textContent = selected !== null ? `Planning from ${NAMES[selected]}. Choose a station; the clock is paused.` : tool === "bypass" ? "Select a railway for a faster, two-way express track." : tool === "erase" ? "Select an unused railway. Every supply is refunded." : tool === "pan" ? "Drag or scroll to explore. Use + / − to zoom; Shift + wheel moves sideways. Arrow keys also move the map." : "Drag empty ground to pan · wheel to zoom · drag between stations to build.";
}
function coach() {
  const show = inGame && run?.phase === "running" && run.elapsed < 25 && run.delivered < 3;
  $("coach").hidden = !show;
  if (!show) return;
  const step = run.tracks.length === 0 ? 0 : firstPlan() ? 1 : 2;
  $("coach-step").textContent = String(step + 1).padStart(2, "0");
  $("coach-title").textContent = ["Your first connection", "Bring the whole valley together", "You’re a railway operator!"][step];
  $("coach-copy").textContent = ["Tap Bramble, then Honeywick. Or draw between them.", "Connect the remaining station. The clock starts when all three are linked.",
 "Watch the parcels arrive. Short routes make happy customers."][step];
  $("coach-tag").textContent = step < 2 ? "CLOCK PAUSED" : "ALL ABOARD";
}
function syncUI() {
  simulationClock.sync(active() && !planning(), speed, performance.now());
  document.body.classList.toggle("playing", inGame);
  document.body.classList.toggle("paused", inGame && paused);
  document.body.classList.toggle("placing", !!pendingBuild);
  $("construction-panel").hidden = !pendingBuild;
  $("welcome").hidden = inGame;
  $("pause-banner").hidden = !inGame || !paused || networkOpen || $("dialog").open || $("menu-dialog").open || !$("stations-panel").hidden || platformPaused;
  $("network-toggle").hidden = !inGame || !!pendingBuild || !$("stations-panel").hidden;
  $("network-toggle").disabled = !inGame || run?.phase !== "running" || !!pendingBuild || identityLoading || platformPaused;
  $("expert-economy").disabled = mode === "daily";
  $("expert-economy").closest("label").hidden = mode === "daily";
  $("rival-choice").hidden = mode !== "standard";
  $("rival-company").disabled = mode !== "standard";
  const resumable = !identityLoading && !!progress.run && progress.run.phase !== "ended";
  if ($("welcome").classList.contains("has-save") !== resumable) {
    $("new-railway").open = !resumable;
    $("welcome-title").innerHTML = resumable ? "All aboard.<br><em>Welcome back.</em>" : "Little trains.<br><em>Big possibilities.</em>";
    $("welcome-copy").innerHTML = resumable ? "Your next delivery is waiting.<br>Pick up right where you left off." : "Connect sleepy towns. Keep parcels moving.<br>Build a little world that works.";
  }
  $("welcome").classList.toggle("has-save", resumable);
  $("saved-railway").hidden = !resumable;
  $("new-railway-toggle").hidden = !resumable;
  $("start").disabled = starting || identityLoading || resetting || platformPaused;
  $("start").classList.toggle("primary", !resumable);
  $("start").classList.toggle("secondary", resumable);
  $("start").innerHTML = identityLoading ? "Opening the dispatch book…" : `${resumable ? "Start a new railway" : "Start your railway"} <span aria-hidden="true">→</span>`;
  $("continue").hidden = !resumable;
  $("continue").disabled = starting || identityLoading || resetting || platformPaused;
  if (resumable) {
    $("saved-mode").textContent = { standard: "Timetable", daily: "Daily route", calm: "Slow Sunday" }[progress.run.mode] + (progress.run.metrics.expert ? " · Expert economy" : "") + (progress.run.rival ? " · Rival Company" : "");
    $("saved-summary").textContent = `Week ${progress.run.week} · ${progress.run.towns.length} towns · ${progress.run.delivered.toLocaleString()} delivered`;
  }
  $("stations-toggle").disabled = !!pendingBuild || !inGame || run?.phase !== "running" || identityLoading || resetting || platformPaused;
  $("menu-resume").innerHTML = inGame ? "Back to the railway <span>→</span>" : "Back to the title screen <span>→</span>";
  $("workshop").disabled = !inGame || run?.phase !== "running" || identityLoading || resetting || platformPaused;
  for (const id of ["pause", "speed", "home"]) $(id).disabled = !!pendingBuild || !inGame || identityLoading || resetting || platformPaused;
  $("pause").textContent = paused ? "▶" : "Ⅱ";
  $("pause").setAttribute("aria-label", paused ? "Resume railway" : "Pause railway");
  $("speed").textContent = speed + "×";
  for (const b of document.querySelectorAll("[data-open-journal]")) b.disabled = identityLoading || resetting || platformPaused || !!pendingBuild || inGame && run?.phase !== "running";
  audioUI();
  $("mode-label").textContent = inGame ? { standard: "Timetable · a growing network", daily: "Daily route · " + dailyRule(run).name, calm: "Slow Sunday · no pressure" }[run.mode] + (run.metrics.expert ? " · Expert economy" : "") + (run.rival ? " · Rival Company" : "") : "Your next great little adventure";
  for (const b of document.querySelectorAll("[data-mode]")) b.classList.toggle("selected", b.dataset.mode === mode);
  hud();
  refreshHint();
}
const hudNumber = (n) => n < 1e4 ? n.toLocaleString() : new Intl.NumberFormat(void 0, { notation: "compact", maximumFractionDigits: 1 }).format(n);
function audioScene() {
  sound.setScene({ foreground: !pageAway && !document.hidden && true && !platformPaused && !identityLoading, ducked: !active() || planning(),
 towns: run?.towns.length || 3 });
}
function audioUI() {
  $("sound").setAttribute("aria-pressed", String(sound.enabled));
  $("sound").setAttribute("aria-label", sound.enabled ? "Mute all audio" : "Enable audio");
  $("sound-label").textContent = sound.enabled ? "Audio on" : "Audio muted";
  for (const [id, key] of [["music-volume", "musicVolume"], ["effects-volume", "effectsVolume"]]) {
    const value = Math.round(sound.preferences[key] * 100);
    $(id).value = value;
    $(id + "-value").value = value === 0 ? "Off" : value + "%";
    $(id).setAttribute("aria-valuetext", value === 0 ? "Off" : value + " percent");
  }
  $("audio-status").textContent = sound.unavailable ? "Audio is unavailable. Your railway still runs." : sound.enabled ? "Music softens while you plan. Audio pauses when you leave this tab." : "All audio is muted. Your volume settings are kept.";
}
function saveAudio() {
  try {
    const existing = JSON.parse(localStorage.getItem(prefsKey)) || {};
    localStorage.setItem(prefsKey, JSON.stringify({ ...existing, ...sound.preferences }));
  } catch {
    try {
      localStorage.setItem(prefsKey, JSON.stringify(sound.preferences));
    } catch {
    }
  }
}
function weatherUI(s) {
  const event = s.weather?.event, damage = s.weather?.damage || [], show = inGame && (event || damage.length);
  $("weather-panel").hidden = !show;
  if (!show) return;
  $("weather-panel").classList.toggle("warning", event?.stage === "warning");
  $("weather-title").textContent = event ? `${event.kind === "flood" ? "River flooding" : "Windstorm"} · ${event.stage === "warning" ? "in " : ""}${Math.ceil(event.remaining)}s` : "Railway recovery";
  $("weather-detail").textContent = event?.stage === "warning" ? `Near ${NAMES[event.region]}. Amber routes are at risk. Plan a detour.` : damage.length ? `${damage.length} closed route(s). Free crews: ${Math.ceil(Math.max(...damage.map((d) => d.remaining)))}s of play. Overflow pressure eases during recovery.` : "Routes are open. Crews are keeping watch.";
  $("weather-repair").hidden = !damage.length;
  $("weather-repair").textContent = `Repairs · ${damage.length}`;
}
$("weather-repair").onclick = () => beginConstruction("repair");
$("weather-focus").onclick = () => {
  const event = run?.weather.event, damage = run?.weather.damage[0], edge = run?.tracks.find((e) => e.id === (event?.targets[0] ?? damage?.edge));
  if (edge) renderer.focus(run.towns[edge.b]);
};
function hud() {
  $("journal-count").textContent = progress.journal.badges.length;
  const objective = weeklyGoal();
  $("journal-toggle").title = `Dispatch Journal · ${progress.journal.weekly.key === objective.key ? progress.journal.weekly.progress : 0} / ${objective.target} weekly deliveries`;
  if (!inGame && mode === "daily") {
    const d = DAILY_RULES[ruleForSeed(dailySeed())];
    $("mode-description").textContent = `Today: ${d.name}. ${d.description} Deliver ${d.goal} parcels to earn a stamp.`;
  }
  audioScene();
  const s = inGame && run ? run : newRun(mode, 1924);
  $("rival-status").hidden = !inGame || !run?.rival;
  $("rival-status").textContent = inGame && run?.rival ? rivalStatus(run) : "";
  $("network-toggle").classList.toggle("with-rival", !!(inGame && run?.rival));
  $("region-progress").textContent = `${regionName(s)} · ${s.towns.length} / ${MAX_TOWNS} stations · ${s.towns.filter((t) => t.level >= 4).length} cities`;
  weatherUI(s);
  $("coins").textContent = hudNumber(s.coins);
  $("coins").title = s.coins.toLocaleString() + " coins";
  $("delivered").textContent = hudNumber(s.delivered);
  $("delivered").title = s.delivered.toLocaleString() + " deliveries";
  $("record").textContent = progress.records[s.mode] ? `PERSONAL BEST · ${progress.records[s.mode].toLocaleString()} DELIVERIES` : "Every parcel has somewhere to be.";
  $("week-label").textContent = "WEEK " + String(s.week).padStart(2, "0");
  const days = ["Monday, gently does it", "Tuesday, on the rails", "Wednesday wanderings", "Thursday deliveries", "Friday, full steam", "Saturday special",
 "Sunday, nearly there"];
  $("day-label").textContent = inGame ? days[Math.min(6, Math.floor(s.elapsed % WEEK / WEEK * 7))] : "A fresh beginning";
  $("week-ring").style.strokeDashoffset = 94.25 * (1 - s.elapsed % WEEK / WEEK);
  for (const key of ["rails", "bridges", "bypasses"]) $(key).textContent = s[key];
  $("engines").textContent = s.trains.length;
  const count = s.delivered - s.contract.start;
  $("contract-text").textContent = s.contract.reward ? "Goal complete. Beautifully delivered." : `${count} / ${s.contract.target} parcels delivered`;
  $("contract-bar").style.width = Math.min(100, count / s.contract.target * 100) + "%";
  $("contract-reward").textContent = s.contract.reward ? "✓ +4 rails and +30 coins earned." : "Complete the goal for +4 rails and +30 coins.";
  $("town-count").textContent = String(s.towns.length).padStart(2, "0");
  const rush = market(s), health = networkHealth(s);
  $("market-panel").classList.toggle("rush", rush.active && inGame);
  $("market-title").textContent = rush.active && inGame ? `${NAMES[rush.town]} market rush` : `Market day in ${rush.seconds}s`;
  $("market-detail").textContent = rush.active && inGame ? `Extra parcels heading to ${NAMES[rush.town]} · ${rush.seconds}s left` : `Get routes to ${NAMES[rush.town]} ready for extra parcels.`;
  $("streak").textContent = `${s.combo % 8} / 8`;
  $("map-clock").textContent = inGame ? paused ? "PAUSED" : planning() ? "PLANNING · CLOCK PAUSED" : `${Math.ceil(WEEK - s.elapsed % WEEK)}s TO NEXT WEEK` : "BRAMBLE VALLEY · EST. 1924";
  $("route-info").hidden = !inGame || selected === null;
  $("route-info").textContent = selected !== null ? `Planning from ${NAMES[selected]} · clock paused` : "";
  $("undo").disabled = !canBuild() || lastBuild === null || run.trains.some((t) => t.edge === lastBuild) || !run.tracks.some((t) => t.id === lastBuild);
  $("dispatch-note").textContent = inGame ? health.connected === s.towns.length ? `${health.moving} of ${s.trains.length} engines moving · ${health.waiting} parcels waiting. Every station is connected.` : `${s.towns.length - health.connected} station(s) still need a connection. Parcels show the destination’s letter.` : "Connect the stations. Your trains collect and deliver automatically.";
  coach();
  if (active()) {
    const crowded = run.mode !== "calm" && run.towns.some((t) => t.pressure >= 15);
    if (crowded && !queueWarning) sound.play("warning");
    queueWarning = crowded;
  }
  const list = $("town-list");
  if (list.children.length !== s.towns.length) {
    list.replaceChildren();
    for (const t of s.towns) {
      const b = document.createElement("button");
      b.className = "town-button";
      b.dataset.town = t.id;
      b.innerHTML = `<span class="town-dot" style="background:${COLORS[t.id]}">${stationCode(t.id)}</span><span>${NAMES[t.id]}</span><span class="queue"></span>`;
      b.onclick = () => selectTown(t.id);
      const row = document.createElement("div");
      row.className = "town-row";
      const manage = document.createElement("button");
      manage.className = "manage-town";
      manage.dataset.manage = t.id;
      manage.textContent = "Manage";
      manage.setAttribute("aria-label", `Manage ${NAMES[t.id]}`);
      manage.onclick = () => {
        closeStations();
        openWorkshop(t.id);
      };
      row.append(b, manage);
      list.append(row);
    }
  }
  for (const t of s.towns) {
    const row = list.children[t.id], b = row.querySelector("[data-town]");
    b.classList.toggle("chosen", selected === t.id);
    b.classList.toggle("warn", t.parcels.length >= townCapacity(t) * 0.75);
    b.querySelector(".queue").textContent = t.parcels.length >= townCapacity(t) && s.mode !== "calm" ? `${Math.ceil(30 - t.pressure)}s · ${t.parcels.length}/${townCapacity(t)}` : !s.tracks.some((e) => e.a === t.id || e.b === t.id) ? "connect +" : `${t.parcels.length} / ${townCapacity(t)}`;
    b.setAttribute("aria-label", `${NAMES[t.id]}, ${t.parcels.length} parcels waiting${t.parcels.length >= townCapacity(t) && s.mode !== "calm" ? ", overflowing" : ""}. Select to connect.`);
    b.disabled = !inGame || run?.phase !== "running" || identityLoading || platformPaused;
    row.querySelector("[data-manage]").disabled = b.disabled;
  }
}
function closeDialog() {
  if ($("dialog").open) $("dialog").close();
  $("dialog").classList.remove("journal-dialog");
}
function showDialog(html) {
  closeNetwork(false);
  closeMenu(false);
  closeStations(false);
  closeDialog();
  $("dialog").innerHTML = html;
  $("dialog").showModal();
  syncUI();
}
function togglePause() {
  if (!inGame || run?.phase !== "running" || platformPaused || $("dialog").open || $("menu-dialog").open) return;
  closeStations(false);
  paused = !paused;
  clearDraw();
  if (paused) {
    capture();
    void persist();
  } else sound.unlock();
  syncUI();
}
async function begin(resume = false) {
  if (identityLoading || resetting || platformPaused) return;
  if (!resume && progress.run && progress.run.phase !== "ended") {
    showDialog('<p class="eyebrow">A FRESH START</p><h2 id="dialog-title">Leave this railway behind?</h2><p>A new route replaces your saved railway. Your records, badges and unlocked liveries stay in the dispatch book.</p><div class="dialog-actions"><button id="keep-route">Keep my railway</button><button id="replace-route" class="primary">Start a new route →</button></div>');
    $("keep-route").onclick = () => {
      closeDialog();
      syncUI();
    };
    $("replace-route").onclick = () => {
      closeDialog();
      void launch(false);
    };
    return;
  }
  await launch(resume);
}
async function launch(resume) {
  if (starting) return;
  starting = true;
  syncUI();
  try {
    const uid = saves?.uid, epoch = saves?.epoch;
    capture();
    await scores?.checkpoint({ immediate: true });
    if (identityLoading || resetting || uid !== saves?.uid || epoch !== saves?.epoch || resume && !progress.run) return;
    if (!resume && run && run.phase !== "ended") analytics.end("quit", run.delivered);
    closeNetwork(false);
    networkLens = false;
    closeMenu(false);
    closeStations(false);
    run = resume ? structuredClone(progress.run) : newRun(mode, mode === "daily" ? dailySeed() : crypto.getRandomValues(new Uint32Array(1))[0],
 { expert: $("expert-economy").checked, rival: $("rival-company").checked });
    mode = run.mode;
    networkTab = run.rival ? "rival" : "railway";
    inGame = true;
    paused = false;
    speed = 1;
    lastBuild = null;
    queueWarning = false;
    pendingBuild = null;
    clearDraw();
    renderer.fit(run);
    closeDialog();
    sound.unlock();
    if (!resume) {
      analytics.start(mode);
      sound.play("depart");
    }
    void persist();
    syncUI();
    $("map").focus({ preventScroll: true });
    if (run.phase === "upgrade") showUpgrade(false);
  } finally {
    starting = false;
    syncUI();
  }
}
async function returnHome() {
  if (!inGame || platformPaused) return;
  closeMenu(false);
  closeStations(false);
  capture();
  await persist();
  inGame = false;
  paused = false;
  pendingBuild = null;
  clearDraw();
  renderer.fit(null);
  closeDialog();
  syncUI();
  $("new-railway").open = $("continue").hidden;
  ($("continue").hidden ? $("start") : $("continue")).focus({ preventScroll: true });
}
function selectTown(id) {
  if (pendingBuild) {
    selectConstructionTown(id);
    return;
  }
  if (!inGame || !run || run.phase !== "running" || platformPaused || identityLoading || resetting || $("dialog").open || $("menu-dialog").open) return;
  if (tool === "pan") setTool("track");
  if (tool !== "track") {
    if (selected === null) {
      selected = id;
      notify("Now select the town at the other end of the railway.");
    } else {
      const e = run.tracks.find((e2) => e2.a === id && e2.b === selected || e2.b === id && e2.a === selected);
      actOnEdge(e);
      clearDraw();
    }
    refreshHint();
    hud();
    return;
  }
  if (selected === null) {
    selected = id;
    draft = [];
    cursor = run.towns[id];
  } else if (selected === id) {
    clearDraw();
  } else {
    const result = addTrack(run, selected, id, draft);
    if (result.ok) {
      lastBuild = run.tracks.at(-1).id;
      sound.play(result.bridge ? "bridge" : "track");
      notify(`${NAMES[selected]} ↔ ${NAMES[id]} · ${result.cost} rail pieces${result.bridge ? " + 1 bridge" : ""}${result.crossings ? " · " + result.crossings + " level crossing(s)" : ""}${result.cashCost ? " · " + result.cashCost + " coins" : ""}`);
      analytics.track("courier_build", { mode: run.mode, kind: result.bridge ? "bridge" : "track" });
      if (result.cashCost) analytics.track("courier_purchase", { mode: run.mode, item: "connection" });
      void persist();
      closeStations(false);
    } else {
      sound.play("error");
      notify(result.message);
    }
    clearDraw();
  }
  refreshHint();
  hud();
}
function actOnEdge(edge) {
  if (!edge) {
    notify("Select an existing railway.");
    return;
  }
  const result = tool === "bypass" ? bypassTrack(run, edge.id) : removeTrack(run, edge.id);
  if (result.ok) {
    if (result.cashCost) analytics.track("courier_purchase", { mode: run.mode, item: "bypass" });
    notify(tool === "bypass" ? "Express service! Trains can pass and travel 65% faster." : "Rails recovered. Time to try a different route.");
    sound.play(tool === "bypass" ? "express" : "remove");
    analytics.track("courier_build", { mode: run.mode, kind: tool === "bypass" ? "bypass" : "remove" });
    void persist();
    hud();
  } else notify(result.message);
}
const canBuild = () => inGame && run?.phase === "running" && !platformPaused && !identityLoading && !resetting && !networkOpen && !$("dialog").open && !$("menu-dialog").open;
const pointers = /* @__PURE__ */ new Map();
let pinch = null, groundTap = null, deferredTouch = null;
const middle = () => {
  const [a, b] = [...pointers.values()];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.max(1, Math.hypot(a.x - b.x, a.y - b.y)) };
};
function startPan(e) {
  panDrag = { x: e.clientX, y: e.clientY };
  groundTap = null;
  $("map").setPointerCapture(e.pointerId);
  $("map").style.cursor = "grabbing";
}
function deferTouch(e, action) {
  startPan(e);
  deferredTouch = { x: e.clientX, y: e.clientY, action };
}
$("map").addEventListener("pointerdown", (e) => {
  if (!canBuild() || ![0, 1, 2].includes(e.button)) return;
  e.preventDefault();
  closeStations(false);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  $("map").setPointerCapture(e.pointerId);
  if (pointers.size >= 2) {
    clearDraw();
    groundTap = null;
    const m = middle(), rect = $("map").getBoundingClientRect();
    pinch = { world: renderer.point({ clientX: m.x, clientY: m.y }), zoom: renderer.zoom, d: m.d, rect };
    return;
  }
  if (e.button !== 0 || e.altKey || tool === "pan" && !pendingBuild) {
    startPan(e);
    return;
  }
  const point = renderer.point(e), town = renderer.townAt(run, point);
  cursor = point;
  if (pendingBuild) {
    if (["bypass", "repair", "overpass", "tunnel"].includes(pendingBuild.kind)) {
      const edge = renderer.edgeAt(run, point);
      if (edge) {
        pendingBuild.edgeId = edge.id;
        renderConstruction();
        return;
      }
    } else if (town && !["town", "rails"].includes(pendingBuild.kind)) {
      selectConstructionTown(town.id);
      return;
    }
    startPan(e);
    return;
  }
  $("map").focus({ preventScroll: true });
  if (!town) {
    const edge = renderer.edgeAt(run, point);
    if (tool !== "track" && edge) {
      if (e.pointerType === "touch") deferTouch(e, () => actOnEdge(edge));
      else actOnEdge(edge);
      return;
    }
    groundTap = selected !== null ? { point, x: e.clientX, y: e.clientY } : null;
    panDrag = { x: e.clientX, y: e.clientY };
    $("map").style.cursor = "grabbing";
    return;
  }
  if (tool !== "track") {
    if (e.pointerType === "touch") deferTouch(e, () => selectTown(town.id));
    else selectTown(town.id);
    return;
  }
  if (selected !== null && selected !== town.id) {
    if (e.pointerType === "touch") deferTouch(e, () => selectTown(town.id));
    else selectTown(town.id);
    return;
  }
  selected = town.id;
  draft = [];
  dragging = true;
  dragStart = point;
  refreshHint();
  hud();
});
$("map").addEventListener("pointermove", (e) => {
  if (pointers.has(e.pointerId)) pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pinch && pointers.size >= 2) {
    const m = middle();
    renderer.gesture(pinch.world, { x: m.x - pinch.rect.left, y: m.y - pinch.rect.top }, pinch.zoom * m.d / pinch.d);
    return;
  }
  if (deferredTouch) {
    if (Math.hypot(e.clientX - deferredTouch.x, e.clientY - deferredTouch.y) < 6) return;
    deferredTouch = null;
  }
  if (panDrag) {
    if (groundTap && Math.hypot(e.clientX - groundTap.x, e.clientY - groundTap.y) < 6) return;
    groundTap = null;
    renderer.pan(e.clientX - panDrag.x, e.clientY - panDrag.y);
    panDrag = { x: e.clientX, y: e.clientY };
    return;
  }
  cursor = renderer.point(e);
  if (dragging && selected !== null && distance(cursor, draft.at(-1) || dragStart) > 45 && draft.length < 30 && !renderer.townAt(run, cursor)) draft.push({
 x: Math.round(cursor.x), y: Math.round(cursor.y) });
});
function finishPointer(e, cancel = false) {
  pointers.delete(e.pointerId);
  if ($("map").hasPointerCapture(e.pointerId)) $("map").releasePointerCapture(e.pointerId);
  if (pinch) {
    pinch = null;
    const remaining = [...pointers.values()][0];
    panDrag = remaining ? { ...remaining } : null;
    groundTap = null;
    dragging = false;
    return;
  }
  if (cancel) {
    groundTap = null;
    clearDraw();
    refreshHint();
    return;
  }
  if (deferredTouch) {
    const action = deferredTouch.action;
    deferredTouch = null;
    panDrag = null;
    $("map").style.cursor = tool === "pan" ? "grab" : "crosshair";
    if (canBuild()) action();
    return;
  }
  if (panDrag) {
    if (groundTap && selected !== null && draft.length < 30) draft.push({ x: Math.round(groundTap.point.x), y: Math.round(groundTap.point.y) });
    groundTap = null;
    panDrag = null;
    $("map").style.cursor = tool === "pan" ? "grab" : "crosshair";
    return;
  }
  if (!dragging) return;
  const point = renderer.point(e), town = renderer.townAt(run, point);
  dragging = false;
  if (town && town.id !== selected) selectTown(town.id);
  else if (dragStart && distance(point, dragStart) > 35) {
    clearDraw();
    notify("Finish your route on a town station.");
  }
  dragStart = null;
  refreshHint();
}
$("map").addEventListener("pointerup", (e) => finishPointer(e));
$("map").addEventListener("pointercancel", (e) => finishPointer(e, true));
$("map").addEventListener("contextmenu", (e) => e.preventDefault());
$("map").addEventListener("wheel", (e) => {
  if (!canBuild()) return;
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1, dx = e.deltaX * unit, dy = e.deltaY * unit;
  if (e.shiftKey || tool === "pan" || Math.abs(dx) > Math.abs(dy) * 0.35 && !e.ctrlKey) {
    renderer.pan(-(dx || e.shiftKey && dy || 0), -(e.shiftKey ? 0 : dy));
  } else renderer.zoomBy(Math.exp(-Math.max(-100, Math.min(100, dy)) * 1e-3), e);
}, { passive: false });
$("zoom-in").onclick = () => renderer.zoomBy(1.09);
$("zoom-out").onclick = () => renderer.zoomBy(1 / 1.09);
$("zoom-fit").onclick = () => renderer.fit(inGame ? run : null, true);
$("undo").onclick = () => {
  if (!canBuild() || lastBuild === null) return;
  const result = removeTrack(run, lastBuild);
  if (result.ok) {
    lastBuild = null;
    clearDraw();
    analytics.track("courier_build", { mode: run.mode, kind: "remove" });
    void persist();
    sound.play("remove");
    notify("Track undone. All supplies returned.");
    hud();
  } else notify(result.message);
};
function beginConstruction(kind) {
  if (!inGame || run?.phase !== "running" || identityLoading || resetting || platformPaused) return;
  closeNetwork(false);
  closeDialog();
  closeStations(false);
  clearDraw();
  pendingBuild = { kind, townId: shopTown, from: null, to: null, edgeId: kind === "repair" ? run.weather.damage[0]?.edge ?? null : ["overpass",
 "tunnel", "bypass"].includes(kind) ? networkEdge : null, trainKind: shopTrainKind, previousCenter: { ...renderer.center }, previousZoom: renderer.zoom };
  syncUI();
  renderConstruction();
  if (kind === "repair" && pendingBuild.preview?.points) renderer.fit({ towns: pendingBuild.preview.points }, true);
  else if (kind === "bridge" || ["bypass", "repair", "overpass", "tunnel"].includes(kind)) renderer.fit(run, true);
  else if (pendingBuild.preview?.town) renderer.focus(pendingBuild.preview.town);
  $("construction-cancel").focus({ preventScroll: true });
}
function cancelConstruction(restore = true) {
  if (!pendingBuild) return;
  const old = pendingBuild;
  pendingBuild = null;
  if (restore) renderer.aim(old.previousCenter, old.previousZoom);
  syncUI();
  $("workshop").focus({ preventScroll: true });
}
function selectConstructionTown(id) {
  if (!pendingBuild || !run.towns[id] || pendingBuild.kind === "town" || ["bypass", "repair", "overpass", "tunnel"].includes(pendingBuild.kind)) return;
  if (pendingBuild.kind === "bridge") {
    if (pendingBuild.from === null || pendingBuild.to !== null) {
      pendingBuild.from = id;
      pendingBuild.to = null;
    } else pendingBuild.to = id;
  } else {
    pendingBuild.townId = id;
    renderer.focus(run.towns[id]);
  }
  renderConstruction();
}
function renderConstruction() {
  if (!pendingBuild) return;
  const q = constructionQuote(run, pendingBuild.kind, pendingBuild);
  pendingBuild.preview = q;
  const kind = pendingBuild.kind;
  $("construction-title").textContent = kind === "engine" ? TRAIN_TYPES[pendingBuild.trainKind].name + " engine" : CONSTRUCTION_NAMES[kind];
  $("construction-description").textContent = q.message;
  $("construction-cost").textContent = q.ok ? q.cashCost ? `${q.cashCost.toLocaleString()} coins` : "Uses owned supplies" : "Choose a valid project";
  $("construction-confirm").disabled = !q.ok;
  $("construction-confirm").textContent = kind === "rails" ? "Add to supplies →" : kind === "repair" ? "Repair railway →" : "Confirm build →";
  const options = (value, empty = false) => `${empty ? '<option value="">Choose a station</option>' : ""}${run.towns.map((t) => `<option value="${t.id}" ${t.id === value ? "selected" : ""}>${NAMES[t.id]} · level ${t.level}</option>`).join("")}`;
  const targets = $("construction-targets");
  if (kind === "bridge") targets.innerHTML = `<label>From <select id="construction-from">${options(pendingBuild.from, true)}</select></label><label>To <select id="construction-to">${options(pendingBuild.to,
 true)}</select></label>`;
  else if (["bypass", "repair", "overpass", "tunnel"].includes(kind)) targets.innerHTML = `<label>Railway <select id="construction-edge"><option value="">Choose a railway</option>${run.tracks.map((e) => `<option value="${e.id}" ${e.id === pendingBuild.edgeId ? "selected" : ""} ${kind === "repair" ? !closedTrack(run,
 e.id) ? "disabled" : "" : kind === "bypass" ? e.fast ? "disabled" : "" : e.structure === kind ? "disabled" : ""}>${NAMES[e.a]} ↔ ${NAMES[e.b]}${kind === "repair" ? closedTrack(run,
 e.id) ? " · damaged" : " · open" : kind === "bypass" ? e.fast ? " · already express" : "" : e.structure === kind ? " · already built" : ""}</option>`).join("")}</select></label>`;
  else if (!["town", "rails"].includes(kind)) targets.innerHTML = `<label>Build at <select id="construction-town">${options(pendingBuild.townId)}</select></label>`;
  else targets.replaceChildren();
  if (kind === "engine") targets.insertAdjacentHTML("afterbegin", `<label>Train type<select id="construction-train">${Object.entries(TRAIN_TYPES).map(([id,
 t]) => `<option value="${id}" ${id === pendingBuild.trainKind ? "selected" : ""}>${t.name} · ${t.summary}</option>`).join("")}</select></label>`);
  if ($("construction-train")) $("construction-train").onchange = (e) => {
    pendingBuild.trainKind = e.target.value;
    renderConstruction();
    $("construction-train").focus({ preventScroll: true });
  };
  for (const [id, key] of [["construction-town", "townId"], ["construction-from", "from"], ["construction-to", "to"], ["construction-edge", "edgeId"]]) if ($(id)) $(id).onchange = (e) => {

    pendingBuild[key] = e.target.value === "" ? null : Number(e.target.value);
    if (key === "townId") renderer.focus(run.towns[pendingBuild.townId]);
    renderConstruction();
    if (key === "edgeId" && pendingBuild.preview?.points) renderer.fit({ towns: pendingBuild.preview.points }, true);
    $(id).focus({ preventScroll: true });
  };
  $("construction-note").textContent = kind === "bridge" ? "Tap two towns across the river, or use the station lists." : kind === "repair" ? "Choose a damaged route. Free crews work while the clock runs; paying reopens it immediately." : ["bypass",
 "overpass", "tunnel"].includes(kind) ? "Tap a railway, or choose it above. The highlighted route is the one you will upgrade." : kind === "town" ? "The ghost town marks its surveyed site. Confirm to reveal and connect this new region." : kind === "rails" ? "These are supplies. A railway appears when you draw a connection with Build." : "Tap any town on the map or use the list. The highlighted town receives the project.";
}
$("construction-cancel").onclick = () => cancelConstruction();
$("construction-confirm").onclick = () => {
  if (!pendingBuild || identityLoading || resetting || platformPaused) return;
  const choice = pendingBuild, result = commitConstruction(run, choice.kind, choice);
  if (!result.ok) {
    renderConstruction();
    sound.play("error");
    return;
  }
  pendingBuild = null;
  shopTown = result.town?.id ?? shopTown;
  if (choice.kind === "engine") shopTrainKind = choice.trainKind;
  if (["town", "bridge", "connection"].includes(choice.kind)) {
    lastBuild = run.tracks.at(-1).id;
    analytics.track("courier_build", { mode: run.mode, kind: run.tracks.at(-1).bridge ? "bridge" : "track" });
  }
  if (choice.kind === "bypass") analytics.track("courier_build", { mode: run.mode, kind: "bypass" });
  if (result.cashCost) analytics.track("courier_purchase", { mode: run.mode, item: ["repair", "overpass", "tunnel"].includes(choice.kind) ? "connection" : choice.kind });
  sound.play(choice.kind === "tunnel" ? "tunnel" : choice.kind === "overpass" ? "bridge" : choice.kind === "repair" ? "repair" : choice.kind === "town" ? "town" : choice.kind === "bridge" ? "bridge" : choice.kind === "bypass" ? "express" : choice.kind === "engine" ? choice.trainKind === "local" ? "depart" : choice.trainKind + "_depart" : "purchase");
  void persist();
  syncUI();
  if (choice.kind === "rails") {
    setTool("track");
    document.querySelector(".supplies").classList.add("new-supplies");
    setTimeout(() => document.querySelector(".supplies").classList.remove("new-supplies"), 3500);
  } else if (result.town) {
    renderer.focus(result.town);
    renderer.highlight(result.town, choice.kind === "town" ? `${NAMES[result.town.id]} is open!` : choice.kind === "repair" ? "Railway reopened" : `${CONSTRUCTION_NAMES[choice.kind]} built`);
  }
  notify(result.description);
  $("map").focus({ preventScroll: true });
};
function renderWorkshop(focus = null, message = "") {
  $("dialog").innerHTML = workshopMarkup(run, shopTown, shopTab, shopTrainKind);
  $("shop-feedback").textContent = message;
  document.querySelectorAll("[data-workshop-art]").forEach((c) => c.dataset.workshopArt === "engine" ? enginePortrait(c, c.dataset.trainArt,
 progress.journal.livery) : workshopArt(c, c.dataset.workshopArt));
  document.querySelectorAll("[data-engineering-art]").forEach((c) => engineeringPortrait(c, c.dataset.engineeringArt));
  document.querySelectorAll("[data-shop-tab]").forEach((b) => b.onclick = () => {
    shopTab = b.dataset.shopTab;
    renderWorkshop(`[data-shop-tab="${shopTab}"]`);
  });
  if ($("shop-train-type")) $("shop-train-type").onchange = (e) => {
    shopTrainKind = e.target.value;
    renderWorkshop("#shop-train-type");
  };
  if ($("shop-town")) $("shop-town").onchange = (e) => {
    shopTown = Number(e.target.value);
    renderWorkshop("#shop-town");
  };
  document.querySelectorAll("[data-purchase]").forEach((b) => b.onclick = () => beginConstruction(b.dataset.purchase));
  $("shop-close").onclick = $("shop-done").onclick = () => {
    closeDialog();
    syncUI();
    $("workshop").focus({ preventScroll: true });
  };
  if (focus) {
    const target = $("dialog").querySelector(focus);
    (target && !target.disabled ? target : $("shop-done")).focus({ preventScroll: true });
  }
}
function openWorkshop(town = null) {
  if (pendingBuild) cancelConstruction(false);
  if (!inGame || run?.phase !== "running" || identityLoading || resetting || platformPaused) return;
  clearDraw();
  if (town !== null) {
    shopTown = town;
    shopTab = "town";
  }
  shopTown = Math.min(shopTown, run.towns.length - 1);
  showDialog('<h2 id="dialog-title">Railway workshop</h2>');
  renderWorkshop();
  $("shop-done").focus({ preventScroll: true });
}
$("workshop").onclick = () => openWorkshop();
$("map").addEventListener("dblclick", (e) => {
  if (!canBuild()) return;
  const town = renderer.townAt(run, renderer.point(e));
  if (town) openWorkshop(town.id);
});
function showUpgrade(announce = true) {
  capture();
  void persist();
  clearDraw();
  if (announce) sound.play("upgrade");
  showDialog(`<p class="eyebrow">THE SUNDAY SUPPLY TRAIN · WEEK ${run.week}</p><h2 id="dialog-title">A little room to grow.</h2><p>${run.towns.some((t) => !route(run,
 0, t.id)) ? "A new station is waiting to join your network. " : ""}Choose one delivery for your railway. <strong>Every choice includes 8 rail pieces and 40 coins.</strong> The clock is paused while you plan.</p><label class="upgrade-train-picker">Choosing an engine? Pick its type.<select id="upgrade-train-type">${Object.entries(TRAIN_TYPES).map(([id,
 t]) => `<option value="${id}">${t.name} · ${t.summary}</option>`).join("")}</select></label><div class="upgrade-grid"><button class="upgrade-card" data-upgrade="bridge"><span class="symbol"><svg viewBox="0 0 84 50" aria-hidden="true"><path d="M5 34q17-8 36 0t38 0" stroke="#75a59a" stroke-width="12" fill="none"/><path d="M8 35V15h68v20H64V25H50v10H37V25H23v10Z" fill="#b8a071"/><path d="M7 12h70v7H7z" fill="#eed59a"/><path d="M12 10h3m8 0h3m8 0h3m8 0h3m8 0h3m8 0h3" stroke="#5d6e4e" stroke-width="7"/></svg></span><strong>A bridge kit</strong><p>One crossing in your supplies. Use Build & expand to choose its two riverbank stations.</p><small>+1 BRIDGE · +3 BONUS RAILS</small></button><button class="upgrade-card" data-upgrade="engine" ${run.trains.length >= MAX_TRAINS ? "disabled" : ""}><span class="symbol"><svg viewBox="0 0 84 50" aria-hidden="true"><path d="M5 31h48V8h25v30H5z" fill="#b65e37"/><path d="M10 20h40v14H10z" fill="#dba451"/><path d="M56 12h17v13H56z" fill="#f8e5b8"/><path d="M21 12v11M48 7h34" stroke="#3a6149" stroke-width="6"/><path d="M12 7q5-8 10-3" stroke="#f5e6bf" stroke-width="4" fill="none"/><g fill="#365a46" stroke="#e3be75" stroke-width="2"><circle cx="19" cy="38" r="8"/><circle cx="43" cy="38" r="8"/><circle cx="67" cy="38" r="8"/></g></svg></span><strong>Helping wheels</strong><p><span id="upgrade-engine-info">Local engine · 3 parcels · balanced speed. Starts at your busiest station.</span></p><small>${run.trains.length >= MAX_TRAINS ? "FLEET COMPLETE" : "+" +
"1 ENGINE"}</small></button><button class="upgrade-card" data-upgrade="bypass"><span class="symbol"><svg viewBox="0 0 84 50" aria-hidden="true"><rect x="5" y="7" width="74" height="36" rx="8" fill="#dfcd9e"/><path d="M9 16h66M9 34h66" stroke="#5b7152" stroke-width="7"/><path d="M9 16h66M9 34h66" stroke="#f9edc6" stroke-width="2"/><path d="m38 11 9 5-9 5M46 29l-9 5 9 5" fill="none" stroke="#d19c43" stroke-width="3"/></svg></span><strong>Express track kits</strong><p>Two upgrades in your supplies. Choose railways with Express to let trains pass and travel 65% faster.</p><small>+2 BYPASSES</small></button></div><p class="eyebrow">Take your time. The clock is paused.</p><button id="upgrade-home" class="text-button">Save & return to station →</button>`);
  $("upgrade-train-type").onchange = () => {
    $("upgrade-engine-info").textContent = TRAIN_TYPES[$("upgrade-train-type").value].name + " engine · " + TRAIN_TYPES[$("upgrade-train-type").value].summary + ". Starts at your busiest station.";
  };
  const needsBridge = run.bridges === 0 && run.towns.some((t) => !route(run, 0, t.id) && !run.towns.some((other) => route(run, 0, other.id) && side(t) === side(other))),
 recommend = needsBridge ? "bridge" : run.trains.length < Math.ceil(run.towns.length * 0.7) ? "engine" : "bypass";
  const card = document.querySelector(`[data-upgrade="${recommend}"]`);
  card.classList.add("recommended");
  const label = document.createElement("span");
  label.className = "recommend";
  label.textContent = "GOOD FIT FOR YOUR NETWORK";
  card.prepend(label);
  document.querySelectorAll("[data-upgrade]").forEach((b) => b.onclick = () => {
    if (chooseUpgrade(run, b.dataset.upgrade, $("upgrade-train-type").value)) {
      sound.play("purchase");
      analytics.track("courier_upgrade", { mode: run.mode, upgrade: b.dataset.upgrade });
      closeDialog();
      renderer.fit(run, true);
      void persist();
      syncUI();
      notify("Supplies unloaded: +40 coins. Build & expand can connect your new station.");
    }
  });
  $("upgrade-home").onclick = () => void returnHome();
}
function showResult(reason) {
  capture();
  void persist();
  analytics.end(reason === "completed" ? "completed" : "lost", run.delivered);
  clearDraw();
  const complete = reason === "completed";
  sound.play(complete ? "complete" : "end");
  showDialog(`<p class="eyebrow">${complete ? "A ROUTE WELL TRAVELLED" : "THE END OF THIS LITTLE LINE"}</p><h2 id="dialog-title">${complete ? "A splendid delivery." : "Every railway tells a story."}</h2><div class="result-number">${run.delivered.toLocaleString()}</div><p>parcels found their way across ${run.towns.length} towns in ${run.week} weeks. ${run.badges} special deliveries completed.</p><p>${complete ? "Your dispatch is complete. Try another valley or tomorrow’s daily route." : "One post office stayed full for 30 seconds. Try shorter connections, a bypass on a busy link, or an extra engine near the longest queue."}</p><div class="dialog-actions"><button id="result-home">Back to station</button><button id="retry" class="primary">One more railway →</button></div>`);
  $("result-home").onclick = () => void returnHome();
  $("retry").onclick = () => {
    closeDialog();
    void launch(false);
  };
}
function help() {
  if (inGame) {
    capture();
    void persist();
  }
  clearDraw();
  showDialog(`<button id="help-close" class="overlay-close" aria-label="Close help">×</button><p class="eyebrow">THE CONDUCTOR’S POCKET GUIDE</p><h2 id="dialog-title">Small connections. Happy deliveries.</h2><div class="guide-grid"><div><b>01 · Draw your railway</b><p>Drag from one town to another. Or click two towns for a smooth direct track. Click empty ground between towns to add bends. The route preview shows the price before you build. Planning pauses the clock. Open Stations to connect with Tab and Enter. Manage opens a town’s buildings. Drag empty ground to move the map. Use the mouse wheel or camera buttons to zoom; two fingers pan and pinch on touch screens.</p></div><div><b>02 · Follow the parcels</b><p>Each parcel has its destination’s color and letter. Engines find routes and deliver automatically. Locals carry three parcels; Couriers carry two and travel 50% faster; Freight engines carry six and travel 25% slower. Choose a type in Build & expand or with your weekly engine reward. Surface crossings are signal-controlled junctions: trains can switch tracks there. An overpass or tunnel separates levels and removes the crossing queue. Meet the parcel’s distance-aware delivery target to build a streak; eight prompt deliveries earn two rails and 20 coins.</p></div><div><b>03 · Keep queues moving</b><p>One train at a time fits on a normal link. Use bypasses for faster, two-way traffic. A full post office has 30 seconds before the railway closes. Town expansions and ware${
""}houses make room for more parcels.</p></div><div><b>04 · Plan for tomorrow</b><p>Each week brings supplies and a new town, until all 64 are settled. Bridges cross rivers. Empty tracks can be removed to recover their rails, bridge and bypass. Weekly goals earn four rails and 30 coins. Delivery income reflects the required distance, with extra coins for arriving on time. Extra loops earn nothing. Build & expand previews each project on the map. Choose a town for buildings and engines, two towns across the river for a bridge, or a railway for express tracks. Confirm spends the displayed price; Cancel spends nothing. Rail packs refill your supplies for drawing tracks. Expand towns, build warehouses for capacity, depots for speed, and trading halls for income. Preview new town shows its surveyed site and connection before you confirm. Up to 64 stations open new regions, and town upgrades add visible homes and services. Market rushes send extra parcels to a marked station for 18 seconds, so plan ahead. Grow villages through five levels into cities. Drag empty ground to pan; wheel or + / − zooms. Shift + wheel scrolls, and arrow keys pan. On touch screens, drag empty ground or use two fingers to pan and pinch. Storms and floods give 15 seconds of warning, then close marked routes. Trains shelter safely with their parcels. Bypass the trouble, pay for repairs, or let free crews work while the clock runs. During recovery the overflow timer eases, giving you time to adapt.</p></div><${
""}/div><p><b>Timetable:</b> keep expanding for up to 99 weeks. <b>Daily route:</b> the same fresh seed for everyone, eight weeks long. <b>Slow Sunday:</b> no overflowing penalty. Space / P pauses, 1–3 selects tools, F changes speed, B opens the workshop, Escape cancels drawing.</p><p><b>Rival Company:</b> optional for a new Timetable railway. Bramble Haulage arrives after four weeks, six towns and 20 deliveries. Dotted roads give one week of notice. Trucks compete only for new orders between towns served by road; your accepted parcels stay yours, and lost orders mean smaller queues. Railway deliveries and growing towns win customers back. Each town retains at least half its shared-route demand for rail. New roads pay for crossings over existing rails; crossing a road with a new railway costs 12 coins. Signals alternate vehicles fairly. Overpasses and tunnels remove road waits. Network shows customer preference, planned roads and service pledges worth 45 coins and three rails. Rival expansion and customer losses pause during railway weather recovery. All rival state saves with your railway.</p><p>Open Network (N) to inspect traffic, compare terrain and engineering projects, and earn efficiency medals. Hills and wetlands add construction costs; hills slow Freight most. Expert economy is optional before a new run and charges fuel and weekly upkeep only while playing. Your tracks, trains, signals, delivery plans, parcels and supplies save together, every four seconds and after i${
""}mportant changes. The railway keeps running in another tab or window. Pause before stepping away; closing the game stops it. The Dispatch Journal has daily rules, weekly delivery objectives, permanent badges and earned train liveries. New railways keep your collection. Progress reset clears it. Guest saves stay on this device; the Account menu manages cloud saves, conflicts and progress reset.</p><button id="help-done" class="primary">All aboard →</button>`);
  $("help-close").onclick = $("help-done").onclick = () => {
    closeDialog();
    syncUI();
    $("menu-toggle").focus({ preventScroll: true });
  };
}
$("dialog").addEventListener("cancel", (e) => {
  e.preventDefault();
  if ($("dialog").classList.contains("journal-dialog")) {
    closeJournal();
    return;
  }
  if (run?.phase === "upgrade" || run?.phase === "ended") {
    void returnHome();
  } else {
    closeDialog();
    syncUI();
  }
});
for (const t of ["track", "bypass", "erase", "pan"]) $("tool-" + t).onclick = () => setTool(t);
for (const b of document.querySelectorAll("[data-mode]")) b.onclick = () => {
  mode = b.dataset.mode;
  for (const x of document.querySelectorAll("[data-mode]")) x.classList.toggle("selected", x === b);
  $("mode-description").textContent = { standard: "Build, deliver, adapt. A fresh challenge every week.", daily: "One shared daily valley. Eight weeks to make your mark.",
 calm: "All the little trains. None of the pressure. Take your time." }[mode];
  syncUI();
};
$("start").onclick = () => void begin(false);
$("continue").onclick = () => void begin(true);
$("pause").onclick = togglePause;
$("resume").onclick = togglePause;
$("home").onclick = () => void returnHome();
$("speed").onclick = () => {
  speed = speed === 1 ? 2 : 1;
  syncUI();
};
$("help").onclick = help;
$("sound").onclick = () => {
  sound.setPreferences({ sound: !sound.enabled });
  sound.unlock();
  sound.play("click");
  saveAudio();
  audioUI();
};
for (const [id, key] of [["music-volume", "musicVolume"], ["effects-volume", "effectsVolume"]]) {
  $(id).oninput = () => {
    sound.setPreferences({ [key]: Number($(id).value) / 100 });
    sound.unlock();
    saveAudio();
    audioUI();
  };
  if (key === "effectsVolume") $(id).onchange = () => sound.play("delivery");
}
document.addEventListener("pointerdown", () => sound.unlock(), { capture: true, passive: true });
document.addEventListener("keydown", (e) => {
  if (networkOpen && e.key === "Escape") {
    e.preventDefault();
    closeNetwork();
    return;
  }
  if (networkOpen) return;
  if (!e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey) sound.unlock();
}, { capture: true });
window.addEventListener("storage", (e) => {
  if (e.key === prefsKey) {
    try {
      sound.setPreferences(JSON.parse(e.newValue));
      audioUI();
    } catch {
    }
  }
});
$("rankings").onclick = () => {
  closeMenu(false);
  if (rankings) {
    analytics.track("feature_used", { feature: "leaderboard" });
    void rankings.open("clockwork-courier", $("rankings"));
  } else notify("Account rankings are unavailable. Your local records still count.");
};
document.addEventListener("keydown", (e) => {
  if (networkOpen && e.key === "Escape") {
    e.preventDefault();
    closeNetwork();
    return;
  }
  if (networkOpen) return;
  if (e.key === "Escape" && pendingBuild && !platformPaused && !networkOpen && !$("dialog").open && !$("menu-dialog").open) {
    e.preventDefault();
    cancelConstruction();
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey || ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName) || platformPaused || $("dialog").open || $("menu-dialog").open) return;
  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key) && canBuild() && document.activeElement?.tagName !== "BUTTON") {
    e.preventDefault();
    const step = e.shiftKey ? 100 : 45;
    renderer.pan(e.key === "ArrowLeft" ? step : e.key === "ArrowRight" ? -step : 0, e.key === "ArrowUp" ? step : e.key === "ArrowDown" ? -step : 0);
    return;
  }
  if (e.key === "Escape") {
    if (pendingBuild) {
      e.preventDefault();
      cancelConstruction();
      return;
    }
    if (!$("stations-panel").hidden) {
      e.preventDefault();
      closeStations();
      return;
    }
    if (selected !== null) {
      clearDraw();
      refreshHint();
    } else if (inGame && !paused) togglePause();
  }
  if (e.code === "Space" && !["BUTTON", "SUMMARY"].includes(document.activeElement?.tagName) || e.key.toLowerCase() === "p") {
    e.preventDefault();
    togglePause();
  }
  if (e.key.toLowerCase() === "n") openNetwork();
  if (e.key.toLowerCase() === "b") openWorkshop();
  if (e.key.toLowerCase() === "t") toggleStations();
  if (e.key.toLowerCase() === "m") openMenu();
  if (["1", "2", "3"].includes(e.key)) setTool(["track", "bypass", "erase"][Number(e.key) - 1]);
  if (e.key.toLowerCase() === "f" && inGame) {
    speed = speed === 1 ? 2 : 1;
    syncUI();
  }
});
function suspend() {
  if (inGame) {
    paused = true;
    clearDraw();
    capture();
    void persist();
  }
  syncUI();
}
function releaseInput() {
  for (const id of pointers.keys()) if ($("map").hasPointerCapture(id)) $("map").releasePointerCapture(id);
  pointers.clear();
  pinch = null;
  groundTap = null;
  panDrag = null;
  dragging = false;
  dragStart = null;
  deferredTouch = null;
}
function visibilityChanged() {
  audioScene();
  pumpSimulation();
  if (document.hidden) {
    releaseInput();
    capture();
    void persist();
  }
  syncUI();
}
document.addEventListener("visibilitychange", visibilityChanged);
window.addEventListener("blur", () => {
  releaseInput();
  audioScene();
  pumpSimulation();
  capture();
  void persist();
  syncUI();
});
window.addEventListener("focus", () => {
  audioScene();
  pumpSimulation();
  syncUI();
});
window.addEventListener("pagehide", () => {
  pumpSimulation();
  pageAway = true;
  simulationClock.sync(false, speed, performance.now());
  clearTimeout(catchUpTimer);
  catchUpTimer = null;
  sound.setScene({ foreground: false, ducked: true, towns: 3 });
  capture();
  void persist();
});
window.addEventListener("pageshow", () => {
  pageAway = false;
  simulationClock.sync(active() && !planning(), speed, performance.now());
  syncUI();
});
function applyProgress(state) {
  closeNetwork(false);
  networkLens = false;
  pendingBuild = null;
  lastBuild = null;
  queueWarning = false;
  if (!platformPaused) closeMenu(false);
  closeStations(false);
  closeDialog();
  progress = state == null ? emptyState() : normalize(state);
  run = null;
  inGame = false;
  paused = false;
  pendingBuild = null;
  clearDraw();
  syncUI();
}
export async function resetProgress() {
  if (!saves || resetting) return;
  capture();
  await scores?.checkpoint({ immediate: true });
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  paused = true;
  clearDraw();
  try {
    await savePending;
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("The account changed. Review the reset again.");
    await saves.reset();
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("The account changed. Review the reset again.");
    applyProgress(null);
    if (!uid) try {
      localStorage.removeItem(guestKey);
    } catch {
    }
  } finally {
    resetting = false;
    syncUI();
  }
}
function status(state) {
  const text = { loading: "Opening your dispatch book…", local: "Saved on this device", queued: "Saved locally · cloud queued", sending: "Saved locally · syncing…",
 synced: state.uid ? "Saved to your account" : "Saved on this device", conflict: "Save choice waiting · open Account", candidate: "Cloud railway available · open Account",
 choice: "Save choice waiting · open Account", offline: "Saved locally · offline", unsupported: "Newer save preserved · update needed", unverified: "Saved locally · verify email to sync",
 "profile-required": "Saved locally · finish account setup", "session-only": "Session only · keep this tab open", "storage-error": "Storage unavailable · session only",
 error: "Saved locally · check Account" };
  let message = text[state.kind] || "Open Account for save details";
  if (state.durable === false) message = "Storage unavailable · session only";
  else if (state.sessionOnly && state.kind !== "synced") message = "Saved in this tab · " + (state.kind === "queued" ? "cloud queued" : "open Account for status");
  $("save-status").textContent = message;
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "clockwork-courier", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress,
 onStatus: status, onIdentity: (state) => {
      identityLoading = state.loading;
      applyProgress(state.loading ? null : state.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting ? null : sample(), isPlaying: active });
    const openChange = (open) => {
      platformPaused = open;
      if (open) {
        suspend();
        analytics.track("feature_used", { feature: "account_menu" });
      }
      syncUI();
    };
    sdk.mountGameMenu({ gameId: "clockwork-courier", title: "Clockwork Courier", accountApi: saves.auth, container: $("account-menu"), saves,
 progress: { reset: resetProgress }, saveHint: "Your whole railway saves locally. Sign in to carry it to another device.", saveSummary: (s) => s.run ? `Week ${s.run.week} · ${s.run.delivered} deliveries · ${s.run.towns.length} towns · ${s.run.coins ?? 0} coins` : "Ready for a new railway",
 formatAllTime: (r) => `Timetable ${r.standard || 0} · Daily ${r.daily || 0} · Slow Sunday ${r.calm || 0}`, saveDetails: "Tracks, engines in transit, waiting parcels, coins, town expansions, buildings, supplies, weather, repairs and weekly choices, train types and your Dispatch Journal resume exactly. The open railway runs in the background. Closing the game stops its clock.",
 resetDescription: "Clear this railway, journal badges, dispatch stamps and unlocked liveries. Signed-in account bests remain.", resetScope: () => saves.uid ? "Clockwork Courier progress in my account" : "Clockwork Courier guest progress on this device",
 resetContext: () => "Only this game resets. Account bests, preferences and other games remain.", hasActiveRun: () => inGame && run?.phase !== "ended",
 beforeNavigate: async () => {
      capture();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    const accountHost = $("account-menu").querySelector("[data-arcade-menu]");
    if (accountHost) {
      const theme = document.createElement("style");
      theme.textContent = '#toggle{width:100%;min-height:54px;height:auto;background:#e8ecd5;color:#234b3d;border:1px solid #d6ddbf;box-shadow:none;font-family:inherit}#login-status,#toggle[data-auth="signed-in"] #login-status{color:#6b8060}';
      accountHost.shadowRoot.append(theme);
    }
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "clockwork-courier", title: "Clockwork Courier", hostingPath: "/clockwork-courier/" }],
 loadSummary: () => saves.auth.leaderboardSummary(), loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.run || guestSeed.journal.badges.length || guestSeed.journal.days.length || guestSeed.journal.weeks.length || Object.values(guestSeed.records).some(Boolean) ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $("save-status").textContent = "Account saves unavailable · session only";
    } else {
      progress = guestSeed;
      $("save-status").textContent = invalidGuest ? "Newer save preserved · session only" : "Device saves · account service unavailable";
    }
    syncUI();
  }
}
function closeStations(focus = true) {
  const wasOpen = !$("stations-panel").hidden;
  $("stations-panel").hidden = true;
  $("stations-toggle").setAttribute("aria-expanded", "false");
  if (wasOpen) syncUI();
  if (focus && wasOpen) $("stations-toggle").focus({ preventScroll: true });
}
function toggleStations() {
  closeNetwork(false);
  if (!inGame || run?.phase !== "running" || identityLoading || platformPaused) return;
  if (!$("stations-panel").hidden) {
    closeStations();
    return;
  }
  clearDraw();
  closeMenu(false);
  $("stations-panel").hidden = false;
  $("stations-toggle").setAttribute("aria-expanded", "true");
  capture();
  void persist();
  syncUI();
  $("stations-close").focus({ preventScroll: true });
}
function closeMenu(focus = true) {
  const wasOpen = $("menu-dialog").open;
  if (wasOpen) $("menu-dialog").close();
  if (wasOpen) syncUI();
  if (focus && wasOpen) $("menu-toggle").focus({ preventScroll: true });
}
function openMenu() {
  if ($("dialog").open || platformPaused) return;
  closeNetwork(false);
  closeStations(false);
  clearDraw();
  if (inGame) {
    capture();
    void persist();
  }
  if (!$("menu-dialog").open) {
    $("menu-dialog").showModal();
    analytics.track("feature_used", { feature: "settings" });
  }
  syncUI();
  $("menu-resume").focus({ preventScroll: true });
}
function closeJournal() {
  closeDialog();
  syncUI();
  if (journalLauncher?.isConnected) journalLauncher.focus({ preventScroll: true });
}
function renderJournal(focus = null) {
  $("dialog").innerHTML = journalMarkup(progress, run, journalTab);
  $("dialog").classList.add("journal-dialog");
  document.querySelectorAll("[data-journal-tab]").forEach((b) => b.onclick = () => {
    journalTab = b.dataset.journalTab;
    renderJournal(`[data-journal-tab="${journalTab}"]`);
  });
  document.querySelectorAll("[data-livery-art]").forEach((c) => enginePortrait(c, "local", c.dataset.liveryArt));
  document.querySelectorAll("[data-livery]").forEach((b) => b.onclick = () => {
    if (!chooseLivery(progress, b.dataset.livery)) return;
    sound.play("purchase");
    void persist();
    renderJournal(`[data-journal-tab="liveries"]`);
  });
  $("journal-close").onclick = $("journal-done").onclick = closeJournal;
  if ($("journal-daily")) $("journal-daily").onclick = () => {
    closeDialog();
    if (inGame && run?.mode === "daily" && run.phase !== "ended") {
      paused = false;
      syncUI();
      if (run.phase === "upgrade") showUpgrade(false);
      return;
    }
    if (progress.run?.mode === "daily" && progress.run.phase !== "ended") {
      void begin(true);
      return;
    }
    mode = "daily";
    void begin(false);
  };
  if (focus) $("dialog").querySelector(focus)?.focus({ preventScroll: true });
}
function openJournal(launcher) {
  if (identityLoading || resetting || platformPaused || pendingBuild || inGame && run?.phase !== "running") return;
  journalLauncher = $("menu-dialog").open ? $("menu-toggle") : launcher;
  clearDraw();
  if (inGame) {
    capture();
    void persist();
  }
  showDialog('<h2 id="dialog-title">Your dispatch journal.</h2>');
  renderJournal();
  $("journal-close").focus({ preventScroll: true });
}
for (const b of document.querySelectorAll("[data-open-journal]")) b.onclick = () => openJournal(b);
$("stations-toggle").onclick = toggleStations;
$("stations-close").onclick = () => closeStations();
$("menu-toggle").onclick = openMenu;
$("pause-menu").onclick = openMenu;
$("menu-close").onclick = () => closeMenu();
$("menu-resume").onclick = () => {
  if (inGame) paused = false;
  closeMenu();
};
$("menu-dialog").addEventListener("cancel", (e) => {
  e.preventDefault();
  closeMenu();
});
$("fullscreen").hidden = !document.fullscreenEnabled;
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    notify("Fullscreen is unavailable here. The game still fills this window.");
  }
};
document.addEventListener("fullscreenchange", () => {
  const full = !!document.fullscreenElement;
  $("fullscreen").setAttribute("aria-label", full ? "Exit fullscreen" : "Enter fullscreen");
  $("fullscreen").title = full ? "Exit fullscreen" : "Enter fullscreen";
  renderer.resize();
});
void analytics.ready.then(() => {
  const host = document.querySelector("[data-arcade-analytics]");
  if (!host) return;
  $("privacy-settings").append(host);
  const style = document.createElement("style");
  style.textContent = ":host{position:static;display:block}.privacy-toggle{position:static;width:100%;font-size:12px;border:1px solid #d9dcc2;background:#eeecd7;color:#234b3d;min-height:42px;border-radius:9px}.consent-panel{position:fixed;inset:auto 12px 12px;width:auto;max-height:calc(100dvh - 24px);overflow:auto}";
  host.shadowRoot.append(style);
});
$("daily-date").textContent = "TODAY’S DAILY ROUTE · " + (/* @__PURE__ */ new Date()).toLocaleDateString(void 0, { month: "short", day: "numeric",
 timeZone: "UTC" }).toUpperCase() + " UTC";
void connectPlatform();
syncUI();
analytics.loaded();
function advanceRailway(dt) {
  const events = tick(run, dt);
  if (events.some((e) => e.type.startsWith("rival_"))) void persist();
  if (settleCollection(events)) void persist();
  for (const e of events) {
    if (e.type.startsWith("rival_")) {
      sound.play(e.type === "rival_pledge" ? "medal" : e.type === "rival_road" ? "road_open" : "rival_notice");
      notify(e.type === "rival_plan" ? `Bramble Haulage plans a road to ${NAMES[e.town]} in 65 seconds. Open Network for the survey.` : e.type === "rival_road" ? `Haulage road opened at ${NAMES[e.town]}. Open Network to win customers with reliable service.` : e.type === "rival_pledge" ? `${NAMES[e.town]} loyalty earned! +45 coins, +3 rails and more railway customers.` : "The road survey was withdrawn to respect your railway. Another route will be planned.");
      renderer.highlight(run.towns[e.town], e.type === "rival_plan" ? "Haulage road planned" : e.type === "rival_pledge" ? "Railway loyalty earned" : "Bramble Haulage");
    }
    if (e.type.startsWith("weather_")) {
      sound.play(e.type === "weather_hit" ? e.kind : e.type === "weather_repaired" ? "repair" : "warning");
      notify(e.type === "weather_warning" ? `${e.kind === "flood" ? "Rising river" : "Storm approaching"}: highlighted routes may close in 15 seconds.` : e.type === "weather_hit" ? `${e.count} route(s) closed. Parcels are safe; use Repairs or let free crews work.` : e.type === "weather_repaired" ? "Free crews reopened the railway." : "The weather is clearing. Repair crews are finishing their work.");
      void persist();
    }
    if (e.type === "efficiency") {
      sound.play("medal");
      notify("Efficiency medal earned! +35 coins and +3 rails. Open Network to review.");
      void persist();
    }
    if (e.type === "delivery") sound.play("delivery");
    if (e.type === "arrival") renderer.effect(run.towns[e.town], e.count, e.express, e.income);
    if (e.type === "streak") {
      sound.play("streak");
      notify("Eight prompt deliveries! +2 rails and +20 coins.");
      void persist();
    }
    if (e.type === "contract") {
      sound.play("contract");
      notify("Weekly goal complete. +4 rails and +30 coins!");
      analytics.track("courier_contract", { mode: run.mode });
      void persist();
    }
    if (e.type === "week") {
      analytics.track("courier_week", { mode: run.mode, week: run.week });
      showUpgrade();
      break;
    }
    if (e.type === "end") {
      showResult(e.reason);
      break;
    }
  }
  return active() && !planning();
}
function pumpSimulation(now = performance.now()) {
  const advanced = simulationClock.advance(now, active() && !planning(), speed, advanceRailway);
  if (advanced) {
    saveClock += advanced / speed;
    if (saveClock >= 4) {
      saveClock %= 4;
      void persist();
    }
    if (document.hidden) hud();
  }
  if (simulationClock.running && simulationClock.pending >= 0.05 && catchUpTimer === null) catchUpTimer = setTimeout(() => {
    catchUpTimer = null;
    pumpSimulation();
  }, 0);
}
setInterval(() => {
  if (document.hidden || !document.hasFocus()) pumpSimulation();
}, 250);
let last = performance.now(), previewClock = 0, hudClock = 0;
function frame(now) {
  const dt = Math.min(0.08, Math.max(0, (now - last) / 1e3));
  last = now;
  pumpSimulation(now);
  if (!inGame && !document.hidden && !renderer.reduced) {
    previewClock += dt;
    if (previewClock > 0.05) {
      previewClock = 0;
      tick(preview, 0.05);
      if (preview.phase === "upgrade") {
        chooseUpgrade(preview, "bridge");
      }
    }
  }
  if (!document.hidden) renderer.draw(inGame && run ? run : preview, { selected, draft, cursor, tool, time: now / 1e3, preview: !inGame, planning: firstPlan(),
 placement: pendingBuild?.preview, livery: progress.journal.livery, networkLens, inspectedEdge: networkEdge });
  hudClock += dt;
  if (hudClock > 0.3) {
    hudClock = 0;
    if (inGame) hud();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ run: run ? structuredClone(run) : null, progress: structuredClone(progress), inGame, paused, active: active(),
 identityLoading, tool, selected, construction: pendingBuild ? { kind: pendingBuild.kind, trainKind: pendingBuild.trainKind, townId: pendingBuild.townId,
 from: pendingBuild.from, to: pendingBuild.to, edgeId: pendingBuild.edgeId, ok: pendingBuild.preview?.ok, cashCost: pendingBuild.preview?.cashCost } : null,
 planning: planning(), networkOpen, networkLens, stationsOpen: !$("stations-panel").hidden, menuOpen: $("menu-dialog").open, view: { ...renderer.view },
 zoom: renderer.zoom, saveState: saves?.state?.kind, scoreState: scores?.state?.kind });
function closeNetwork(focus = true) {
  const wasOpen = networkOpen;
  networkOpen = false;
  $("network-panel").hidden = true;
  $("network-toggle").setAttribute("aria-expanded", "false");
  if (wasOpen) {
    syncUI();
    if (focus) $("network-toggle").focus({ preventScroll: true });
  }
}
function renderNetwork(focus = null) {
  const edge = run.tracks.find((e) => e.id === networkEdge) || run.tracks[0];
  networkEdge = edge?.id ?? null;
  $("network-panel").innerHTML = networkMarkup(run, networkEdge, networkKind, networkTab);
  for (const b of document.querySelectorAll("[data-network-tab]")) b.onclick = () => {
    networkTab = b.dataset.networkTab;
    renderNetwork('[data-network-tab="' + networkTab + '"]');
  };
  for (const canvas of document.querySelectorAll("[data-rival-art]")) truckPortrait(canvas);
  for (const b of document.querySelectorAll("[data-rival-focus],[data-rival-depot],[data-rival-town]")) b.onclick = () => {
    const points = b.hasAttribute("data-rival-focus") ? run.rival.plan?.points : null, town = run.towns[Number(b.dataset.rivalTown ?? run.rival.depot)];
    closeNetwork(false);
    if (points) renderer.fit({ towns: points }, true);
    else if (town) renderer.focus(town);
    $("map").focus({ preventScroll: true });
  };
  for (const b of document.querySelectorAll("[data-rival-manage]")) b.onclick = () => openWorkshop(Number(b.dataset.rivalManage));
  if ($("network-lens")) {
    $("network-lens").checked = networkLens;
    $("network-lens").onchange = (e) => {
      networkLens = e.target.checked;
    };
  }
  $("network-close").onclick = $("network-done").onclick = () => closeNetwork();
  if ($("network-edge")) $("network-edge").onchange = (e) => {
    networkEdge = Number(e.target.value);
    const edge2 = run.tracks.find((t) => t.id === networkEdge);
    renderer.fit({ towns: edge2.points }, true);
    renderNetwork("#network-edge");
  };
  if ($("network-kind")) $("network-kind").onchange = (e) => {
    networkKind = e.target.value;
    renderNetwork("#network-kind");
  };
  for (const b of document.querySelectorAll("[data-network-build]")) b.onclick = () => beginConstruction(b.dataset.networkBuild);
  if (focus) $("network-panel").querySelector(focus)?.focus({ preventScroll: true });
}
function openNetwork() {
  if (networkOpen) {
    closeNetwork();
    return;
  }
  if (!inGame || run?.phase !== "running" || identityLoading || platformPaused || pendingBuild || $("dialog").open) return;
  closeMenu(false);
  closeStations(false);
  clearDraw();
  networkOpen = true;
  networkLens = true;
  $("network-panel").hidden = false;
  $("network-toggle").setAttribute("aria-expanded", "true");
  capture();
  void persist();
  renderNetwork();
  syncUI();
  $("network-close").focus({ preventScroll: true });
}
$("network-toggle").onclick = openNetwork;
