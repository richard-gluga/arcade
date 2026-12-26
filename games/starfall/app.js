import { Game } from "./core.js";
import { SECTORS, POWERS, SHIPS, ENCOUNTERS, dailySeed } from "./content.js";
import { Renderer } from "./renderer.js";
import { Soundtrack } from "./audio.js";
import { emptyState, validState, normalize, mergeRecords, waveReward, researchModule, buyModule } from "./progress.js";
import { workshopHTML } from "./workshop.js";
import { EQUIPMENT } from "./equipment.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "starfall:guest:v1", prefsKey = "starfall:settings:v1";
export const renderer = new Renderer($("game")), audio = new Soundtrack();
let progress = emptyState(), mode = "campaign", identityLoading = true, resetting = false, runOwned = true, platformPaused = false, pendingStart = false,
 savePending = Promise.resolve(), toastTimer, announceTimer, panelReturn, menu, rankings;
let auto = true, pointerDown = false, touch = { x: 0, y: 0 }, joyPointer = null;
const keys = /* @__PURE__ */ new Set();
const touchEnabled = () => navigator.maxTouchPoints > 0 || matchMedia("(pointer: coarse)").matches;
try {
  const saved = JSON.parse(localStorage.getItem(guestKey));
  if (validState(saved)) progress = normalize(saved);
  const p = JSON.parse(localStorage.getItem(prefsKey));
  if (p) {
    audio.music = p.music !== false;
    audio.effects = p.effects !== false;
    renderer.reduced = p.reduced ?? renderer.reduced;
    auto = p.auto !== false;
  }
} catch {
}
const guestSeed = structuredClone(progress);
let selectedShip = "wayfarer", route = "free", challengeSeed = 0;
const query = new URLSearchParams(location.search), rawSeed = query.get("seed");
if (/^[1-9][0-9]{0,9}$/.test(rawSeed || "") && Number(rawSeed) <= 4294967295) {
  challengeSeed = Number(rawSeed);
  route = "shared";
  if (Object.hasOwn(SHIPS, query.get("ship"))) selectedShip = query.get("ship");
  if (query.get("mode") === "endless") mode = "endless";
}
const freshSeed = () => crypto.getRandomValues(new Uint32Array(1))[0] || 1;
export let saves, scores;
const active = () => game.playing && !identityLoading && !resetting && !platformPaused && !$("panel").open && !document.hidden && true;
const analytics = createGameAnalytics({ gameId: "starfall", mode: () => game.mode, isPlaying: active });
export const game = new Game((type, data) => {
  renderer.event(type, data);
  audio.fx(type);
  if (type === "wave") {
    progress.run = game.snapshot();
    persist();
    announce(`WAVE ${String(game.wave).padStart(2, "0")} / ${game.sector.encounters[(game.wave - 1) % 4]}`, 2200);
    syncUI();
  }
  if (type === "sling") analytics.track("starfall_sling", { mode: game.mode, action: data.action });
  if (type === "gate") analytics.track("starfall_gate", { mode: game.mode });
  if (type === "encounter") {
    analytics.track("starfall_encounter", { mode: game.mode, encounter: data.type, result: data.result });
    if (data.result === "completed") {
      announce("BONUS SECURED / HULL + SHIELD + NOVA", 1800);
      record();
      capture();
    }
  }
  if (type === "power") {
    announce(`${POWERS[data.type].name} ONLINE`, 1700);
    analytics.track("starfall_power", { mode: game.mode, power: data.type });
  }
  if (type === "bossPhase") {
    capture();
    announce(data.phase === 1 ? "ARMOR BREACHED / CORE EXPOSED" : "CRITICAL MASS / FINISH THE FIGHT", 2e3);
  }
  if (type === "bossDefeated") {
    capture();
    announce("TITAN DESTROYED", 2e3);
    analytics.track("starfall_boss", { mode: game.mode, sector: game.sectorIndex + 1 });
  }
  if (type === "checkpoint") {
    const reward = waveReward(game.wave);
    progress.hangar.credits = Math.min(1e6, progress.hangar.credits + reward.credits);
    progress.hangar.data = Math.min(9999, progress.hangar.data + reward.data);
    progress.run = data.final ? null : game.snapshot();
    record(game.wave);
    capture();
    persist();
  }
  if (type === "choice") analytics.track("starfall_upgrade", { mode: game.mode, upgrade: data.id });
  if (type === "upgrade") showUpgrade();
  if (type === "dash") analytics.track("starfall_dash", { mode: game.mode });
  if (type === "nova") {
    announce("NOVA DISCHARGED", 900);
    analytics.track("starfall_nova", { mode: game.mode });
  }
  if (type === "death" || type === "win") {
    record(type === "win" ? game.wave : game.wave - 1);
    capture();
    progress.run = null;
    persist();
    analytics.end(type === "win" ? "completed" : "lost", game.score);
    showResult();
  }
});
function record(waves = game.wave - 1) {
  progress.records[game.mode] = Math.max(progress.records[game.mode], game.score);
  progress.records.waves = Math.max(progress.records.waves, waves);
}
function sample() {
  return { ...progress.records, [game.mode]: Math.max(progress.records[game.mode], game.score || 0) };
}
function capture() {
  if (!identityLoading && !resetting && runOwned) void scores?.checkpoint({ immediate: true });
}
function persist() {
  if (identityLoading || resetting || !runOwned) return;
  if (!saves) {
    try {
      localStorage.setItem(guestKey, JSON.stringify(progress));
    } catch {
    }
    return;
  }
  if (!saves.ready || saves.blocked) return;
  const snapshot = structuredClone(progress), uid = saves.uid, epoch = saves.epoch;
  savePending = savePending.catch(() => {
  }).then(() => {
    if (uid === saves.uid && epoch === saves.epoch && !identityLoading && !resetting) return saves.stage(snapshot);
  }).catch(() => {
  });
}
function toast(message) {
  $("toast").textContent = message;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").hidden = true, 4e3);
}
function announce(message, duration = 1800) {
  $("announcement").textContent = message;
  clearTimeout(announceTimer);
  announceTimer = setTimeout(() => $("announcement").textContent = "", duration);
}
function clearInput() {
  keys.clear();
  pointerDown = false;
  touch = { x: 0, y: 0 };
  joyPointer = null;
  $("stick").style.transform = "";
}
function syncUI() {
  const idle = game.status === "idle";
  $("launch").hidden = !idle;
  $("announcement").hidden = idle;
  $("ship-caption").hidden = !idle;
  $("hud").hidden = idle;
  $("combat-footer").hidden = idle;
  document.body.classList.toggle("in-flight", !idle);
  if (idle) game.shipId = selectedShip;
  document.querySelectorAll("[data-ship]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.ship === selectedShip)));
  $("hangar-wallet").textContent = `${progress.hangar.credits.toLocaleString()} CR · ${progress.hangar.data} DATA`;
  $("workshop").disabled = identityLoading || resetting || platformPaused;
  $("ship-detail").textContent = SHIPS[selectedShip].description;
  $("ship-name").textContent = "THE " + SHIPS[selectedShip].name;
  $("ship-caption").lastElementChild.textContent = SHIPS[selectedShip].role;
  $("route-free").setAttribute("aria-pressed", String(route === "free"));
  $("route-daily").setAttribute("aria-pressed", String(route === "daily"));
  $("flight-code").textContent = route === "daily" ? (/* @__PURE__ */ new Date()).toISOString().slice(0, 10) + " UTC" : route === "shared" ? "FLIGHT " + challengeSeed.toString(36).toUpperCase() : "NEW HORIZONS";
  $("touch-controls").hidden = idle || !touchEnabled();
  $("sector-label").textContent = game.sector.short;
  $("best").textContent = String(progress.records[mode]).padStart(6, "0");
  $("start").firstChild.textContent = mode === "campaign" ? "LAUNCH EXPEDITION " : "LAUNCH ENDLESS RUN ";
  $("mode-campaign").setAttribute("aria-pressed", String(mode === "campaign"));
  $("mode-endless").setAttribute("aria-pressed", String(mode === "endless"));
  $("continue-flight").hidden = !progress.run;
  if (progress.run) $("continue-flight").firstChild.textContent = `${progress.run.phase === "dock" ? "RETURN TO DOCK" : "CONTINUE WAVE " + progress.run.wave} `;
  $("sound").innerHTML = `${audio.music || audio.effects ? "♫" : "♪"} <span>SOUND ${audio.music || audio.effects ? "ON" : "OFF"}</span>`;
  $("sound").setAttribute("aria-pressed", String(!audio.music && !audio.effects));
  document.body.classList.toggle("reduced-motion", renderer.reduced);
}
function hud() {
  $("score").textContent = String(game.score).padStart(6, "0");
  $("combo").textContent = "×" + game.combo;
  $("wave-number").textContent = `WAVE ${String(game.wave).padStart(2, "0")}${game.mode === "campaign" ? " / 12" : " / ENDLESS"}`;
  $("threat-level").textContent = `${SHIPS[game.shipId].name} · THREAT ${Math.round(game.threat.rating)}`;
  $("encounter").textContent = game.sector.encounters[(game.wave - 1) % 4];
  $("hull").textContent = Array.from({ length: game.maxHull }, (_, i) => i < game.ship.hull ? "▰" : "▱").join(" ") + (game.ship.shield ? " ⬡" + game.ship.shield : "");
  $("hull").setAttribute("aria-label", `${game.ship.hull} of ${game.maxHull} hull; ${game.ship.shield} shield hits`);
  $("dash-meter").style.width = (1 - game.dashCooldown / game.dashDelay) * 100 + "%";
  $("nova-meter").style.width = game.novaCharge + "%";
  for (const id of ["dash", "touch-dash"]) $(id).disabled = !active() || game.dashCooldown > 0;
  for (const id of ["nova", "touch-nova"]) $(id).disabled = !active() || game.novaCharge < 100;
  for (const id of ["sling", "touch-sling"]) $(id).disabled = !active() || game.slingCooldown > 0;
  $("sling-meter").style.width = (game.held ? game.held.life / 8 : 1 - (game.slingCooldown || 0) / 3) * 100 + "%";
  $("sling-label").innerHTML = game.held ? "↗ LAUNCH <kbd>Q</kbd>" : "◎ SLING <kbd>Q</kbd>";
  $("touch-sling").querySelector("small").textContent = game.held ? "THROW" : "SLING";
  const event = game.encounter;
  $("encounter-objective").hidden = !event || game.status === "idle";
  if (event) {
    $("encounter-objective").style.color = ENCOUNTERS[event.type].color;
    $("encounter-objective").textContent = event.done ? ENCOUNTERS[event.type].name + " / BONUS SECURED" : event.failed ? ENCOUNTERS[event.type].name + " / SIGNAL LOST" : `${ENCOUNTERS[event.type].name} · ${["salvage",
 "hunter"].includes(event.type) ? Math.ceil(event.time) + "s · " : ""}${event.type !== "hunter" ? event.collected + "/3 · " : ""}${ENCOUNTERS[event.type].tip}`;
  }
  $("nova").setAttribute("aria-label", game.novaCharge >= 100 ? "Nova blast ready. E." : `Nova charge ${Math.floor(game.novaCharge)} percent`);
  const powers = Object.entries(game.powers).filter(([, t]) => t > 0).map(([id, t]) => `<span style="color:${POWERS[id].color}">${POWERS[id].symbol} ${POWERS[id].name} ${Math.ceil(t)}s</span>`).join("");
  if ($("powers").innerHTML !== powers) $("powers").innerHTML = powers;
  const boss = game.boss;
  $("boss-hud").hidden = !boss || boss.dead || game.status === "idle";
  if (boss) {
    $("boss-name").textContent = game.sector.boss;
    $("boss-phase").textContent = "PHASE 0" + (boss.phase + 1);
    $("boss-health").style.width = Math.max(0, boss.hp / boss.maxHp * 100) + "%";
  }
  $("inflight-tip").hidden = !game.playing || game.wave !== 1 || game.waveTime > 10;
  $("inflight-tip").textContent = touchEnabled() ? "STICK: LEFT/RIGHT TURN · UP/DOWN THRUST · RELEASE TO COAST" : "← → TURN · ↑ FORWARD THRUST · ↓ REVERSE THRUST · RELEASE TO COAST";
}
function showPanel(html, close = null) {
  clearInput();
  audio.setActive(false);
  panelReturn = close;
  $("panel-body").innerHTML = html;
  if (!$("panel").open) $("panel").showModal();
}
function closePanel() {
  $("panel").close();
  panelReturn = null;
  clearInput();
}
function dimensions() {
  const r = $("game").getBoundingClientRect();
  if (!r.width || !r.height) return;
  const ratio = r.width / r.height, height = Math.max(720, 530 / ratio), width = height * ratio;
  if (Math.abs(game.width - width) < 0.01 && Math.abs(game.height - height) < 0.01) return;
  const sx = width / game.width, sy = height / game.height;
  game.resize(width, height);
  for (const point of [...renderer.particles, ...renderer.rings, ...renderer.trails]) {
    point.x *= sx;
    point.y *= sy;
  }
  clearInput();
}
export function start(resume2 = false) {
  if (identityLoading) {
    pendingStart = resume2 ? "resume" : "new";
    return;
  }
  if (resetting || platformPaused) return;
  const checkpoint = resume2 ? progress.run : null;
  capture();
  if (["playing", "paused", "upgrade"].includes(game.status)) analytics.end("quit", game.score);
  closePanel();
  runOwned = true;
  game.status = "playing";
  syncUI();
  dimensions();
  renderer.particles = [];
  renderer.rings = [];
  renderer.trails = [];
  audio.unlock();
  audio.step = 0;
  game.start(mode, checkpoint, { ship: selectedShip, source: route, fit: progress.hangar.levels, seed: route === "daily" ? dailySeed() : route === "shared" ? challengeSeed : freshSeed() });
  mode = game.mode;
  selectedShip = game.shipId;
  if (!checkpoint) {
    analytics.start(mode);
    analytics.track("starfall_loadout", { mode, ship: game.shipId, source: game.source });
  }
  audio.setActive(true);
  syncUI();
  hud();
  $("game").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "instant" });
}
function resume() {
  if (identityLoading || resetting || platformPaused || game.status !== "paused") return;
  closePanel();
  game.status = "playing";
  audio.unlock();
  $("game").focus({ preventScroll: true });
}
function home() {
  capture();
  if (["playing", "paused", "upgrade"].includes(game.status)) {
    record();
    persist();
    analytics.end("quit", game.score);
  }
  closePanel();
  game.status = "idle";
  clearInput();
  syncUI();
}
function pause() {
  if (!game.playing || platformPaused) return;
  capture();
  record();
  persist();
  game.status = "paused";
  showPanel('<div class="eyebrow">FLIGHT SUSPENDED</div><h2 id="panel-title">Even stars take a breath.</h2><p>Your ship is safe here. Continue when you’re ready.</p><button class="primary" id="resume">RESUME FLIGHT <span>↗</span></button><div class="dialog-actions"><button id="sf-restart">Restart run</button><button id="exit">Back to hangar</button></div>',
 resume);
  $("resume").onclick = resume;
  $("sf-restart").onclick = () => start();
  $("exit").onclick = home;
}
function showUpgrade() {
  showPanel(`<div class="eyebrow">WAVE ${game.wave} CLEARED / +1 HULL ON DEPARTURE</div><h2 id="panel-title">Make it your kind of trouble.</h2><p>Choose an upgrade. It stays with your ship for this run. Your ship, route and upgrades travel with your wave checkpoint.</p><div class="dock-reward">SALVAGE SECURED · +${waveReward(game.wave).credits} CREDITS · +${waveReward(game.wave).data} DATA</div><div class="dialog-actions"><button id="dock-workshop">RESEARCH & UPGRADE SHOP ↗</button><button id="dock-home">Save & return to hangar</button></div><div class="upgrade-grid">${game.choices.map((u,
 i) => `<button class="upgrade-card" id="upgrade-${u.id}"><span class="symbol">${u.symbol}</span><span class="micro">${u.tag}</span><strong>${u.name}</strong><p>${u.description}</p><small>INSTALL ${i + 1} ↗</small></button>`).join("")}</div>`);
  $("dock-workshop").onclick = () => showWorkshop("shop");
  $("dock-home").onclick = home;
  for (const u of game.choices) $("upgrade-" + u.id).onclick = () => {
    capture();
    closePanel();
    game.equip(progress.hangar.levels);
    game.choose(u.id);
    audio.unlock();
    $("game").focus({ preventScroll: true });
  };
}
function showWorkshop(tab = "research") {
  if (identityLoading || resetting || platformPaused || !["idle", "upgrade", "dead", "won"].includes(game.status)) return;
  const done = () => {
    if (game.status === "upgrade") showUpgrade();
    else if (["dead", "won"].includes(game.status)) showResult();
    else {
      closePanel();
      syncUI();
      $("workshop").focus();
    }
  };
  showPanel(workshopHTML(progress.hangar, tab, game.status === "upgrade" ? game.upgrades : {}), done);
  $("tab-research").onclick = () => showWorkshop("research");
  $("tab-shop").onclick = () => showWorkshop("shop");
  $("workshop-done").onclick = done;
  $("workshop-close").onclick = done;
  document.querySelectorAll("[data-module]").forEach((button) => button.onclick = () => {
    if (identityLoading || resetting || platformPaused) return;
    const id = button.dataset.module, next = (tab === "research" ? researchModule : buyModule)(progress.hangar, id);
    if (!next) return;
    progress.hangar = next;
    persist();
    analytics.track("starfall_engineering", { mode, module: id, action: tab === "research" ? "research" : "purchase" });
    toast(`${EQUIPMENT[id].name} ${tab === "research" ? "blueprint unlocked. Buy it in the shop." : `rank ${next.levels[id]} equipped for your next departure.`}`);
    showWorkshop(tab);
    syncUI();
    const focus = $("module-" + id);
    (focus.disabled ? $("tab-" + tab) : focus).focus({ preventScroll: true });
  });
}
function showResult() {
  const won = game.status === "won";
  showPanel(`<div class="eyebrow">${won ? "EXPEDITION COMPLETE / LEGEND CONFIRMED" : "SIGNAL LOST / THE VOID REMEMBERS"}</div><h2 id="panel-title">${won ? "You outshone the stars." : "A little stardust. A lot of fight."}</h2><div class="result-score">${game.score.toLocaleString()}</div><div class="result-stats"><div><strong>${won ? game.wave : game.wave - 1}</strong><span>WAVES CLEARED</span></div><div><strong>${game.kills}</strong><span>TARGETS BROKEN</span></div><div><strong>${Math.floor(game.time / 60)}:${String(Math.floor(game.time % 60)).padStart(2,
 "0")}</strong><span>FLIGHT TIME</span></div></div><p>${won ? "Three titans, twelve waves, one very small ship. Take your next build into Endless and see how far you can go." : "Keep moving, dash through danger, and use your nova when the sky gets crowded. Your next build could be the one."}</p><button class="primary" id="again">${won ? "INTO THE ENDLESS" : "ONE MORE RUN"} <span>↗</span></button><div class="dialog-actions"><button id="exit">Back to hangar</button><button id="result-workshop">Research & shop</button><button id="share">Copy seeded challenge</button><button id="retry-seed">Retry this seed</button></div>`);
  $("again").onclick = () => {
    if (won) mode = "endless";
    start();
  };
  $("exit").onclick = home;
  $("result-workshop").onclick = () => showWorkshop("research");
  $("retry-seed").onclick = () => {
    route = "shared";
    challengeSeed = game.seed;
    selectedShip = game.shipId;
    mode = game.mode;
    start();
  };
  $("share").onclick = async () => {
    try {
      await navigator.clipboard.writeText(`I scored ${game.score.toLocaleString()} in Starfall: Void Raiders. Your ship. Your turn. Open Slop Arcade`);
      toast("Challenge copied. Find a rival.");
      analytics.track("feature_used", { feature: "challenge_shared" });
    } catch {
      toast("Play Starfall at Open Slop Arcade/starfall/");
    }
  };
  syncUI();
  hud();
}
function savePrefs() {
  try {
    localStorage.setItem(prefsKey, JSON.stringify({ music: audio.music, effects: audio.effects, reduced: renderer.reduced, auto }));
  } catch {
  }
  syncUI();
}
function settings() {
  if (platformPaused || resetting || $("panel").open) return;
  const wasPlaying = game.playing;
  if (wasPlaying) {
    capture();
    game.status = "paused";
  }
  const done = () => {
    closePanel();
    if (wasPlaying) resume();
  };
  showPanel('<div class="eyebrow">SHIP CONFIGURATION</div><h2 id="panel-title">Tune your universe.</h2><label>Original synth soundtrack<input id="pref-music" type="checkbox"></label><label>Combat sound effects<input id="pref-effects" type="checkbox"></label><label>Reduce motion & screen shake<input id="pref-reduced" type="checkbox"></label><label>Automatic forward fire<input id="pref-auto" type="checkbox"></label><p>Left/right or A/D rotate. Up/down or W/S apply forward/reverse thrust. Release thrust to coast; counter-thrust changes your momentum. With automatic fire off, hold Space or the left mouse button to fire along your heading. Touch always fires automatically.</p><button class="primary" id="sf-settings-done">BACK TO THE STARS <span>↗</span></button>',
 done);
  for (const [id, value] of Object.entries({ music: audio.music, effects: audio.effects, reduced: renderer.reduced, auto })) $("pref-" + id).checked = value;
  $("panel").querySelectorAll("input").forEach((input2) => input2.onchange = () => {
    audio.music = $("pref-music").checked;
    audio.effects = $("pref-effects").checked;
    renderer.reduced = $("pref-reduced").checked;
    auto = $("pref-auto").checked;
    savePrefs();
  });
  $("sf-settings-done").onclick = done;
  analytics.track("feature_used", { feature: "settings" });
}
function how() {
  if (platformPaused || $("panel").open) return;
  const wasPlaying = game.playing;
  if (wasPlaying) {
    capture();
    game.status = "paused";
  }
  const done = () => {
    closePanel();
    if (wasPlaying) resume();
  };
  showPanel(`<div class="eyebrow">WAYFARER FLIGHT MANUAL</div><h2 id="panel-title">Space is yours. Act like it.</h2><p><strong>← / → rotate. ↑ thrusts forward. ↓ thrusts backward.</strong> A/D and W/S do the same. Thrust accelerates along the direction your ship points; turning alone never redirects your momentum. Release thrust to keep coasting, or apply counter-thrust to slow down and change course. Cross any edge to reappear on the opposite side with the same velocity. Cannons fire along your heading, without turning the ship for you. Hold Space or click to fire if you turn auto-fire off in Settings. On touch screens, drag left/right to turn and up/down for forward/reverse thrust; release the stick to coast.</p><p><strong>Shift / right click: dash.</strong> Slip through hazards without taking damage. <strong>E: nova.</strong> Shatter surrounding threats and clear enemy fire. Kills recharge it. Esc / P pauses. F toggles fullscreen. A controller uses the left stick or D-pad for turning and forward/reverse thrust, RT to fire, A / LB to dash, B / RB for nova, and Start to pause. Dash adds a forward impulse to your existing momentum.</p><p><strong>Q: gravity sling.</strong> Catch a nearby asteroid, use it as a rotating bullet shield, then press Q again to throw it through enemies. It launches automatically after eight seconds. Wayfarer has the longest reach and hardest throw; Wraith leaves a firing echo when dashing; Bulwark brings two escort drones. Controller X activates the ${
""}sling.</p><p><strong>Choose your route.</strong> Fresh flights roll a new seed. Daily Seed uses the UTC date for a repeatable route. Copy a seeded challenge after a run to share your ship, mode and route. Salvage sprints, explosive crystal blooms, timed bounty hunters and jump gates offer bonus points, repair and shield rewards. Clear the wave even if you miss a bonus.</p><p><strong>Research and shop.</strong> Start with 240 salvage credits and 2 research data. Cleared waves earn both; bosses pay extra. Unlock blueprints along Arsenal, Survival and Flight Systems, then buy permanent ranks in the shop. Visit from the hangar, results or between waves. Equipment applies at departure, and enemies gain bounded armor, firing speed and extra contacts based on installed gear plus run upgrades. Attack damage and warning times do not increase. A saved wave keeps its original equipment; buying in the hangar affects it at the next dock. Shared seeds repeat the route; each pilot brings their own equipment.</p><p><strong>Build your ship.</strong> Clear all threats to pick one of three permanent run upgrades. Every new wave restores one hull. Chain kills quickly for up to ×8 points. Collect glowing capsules for temporary powers:</p><div class="power-guide">${Object.values(POWERS).map((p) => `<div><b style="color:${p.color}">${p.symbol} ${p.name}</b><span>${p.description}</span></div>`).join("")}</div><p><strong>Read the sky.</strong> Solar warning rings fill before erupting. The void wel${
""}l pulls without damaging you. Bosses paint a dashed warning before firing a lance; move perpendicular to it. Break their cores through three phases.</p><p><strong>Expedition:</strong> twelve waves across three sectors, with a boss every fourth wave. <strong>Endless:</strong> repeat the regions with stronger threats, up to wave 99. Continue restarts your saved wave from its entry state. Scores save automatically; shared account bests survive progress resets.</p><button class="primary" id="got-it">READY TO LAUNCH <span>↗</span></button>`,
 done);
  $("got-it").onclick = done;
}
function input() {
  const right = keys.has("ArrowRight") || keys.has("KeyD"), left = keys.has("ArrowLeft") || keys.has("KeyA");
  const forward = keys.has("ArrowUp") || keys.has("KeyW"), reverse = keys.has("ArrowDown") || keys.has("KeyS");
  return { rotate: Number(right) - Number(left) + touch.x, thrust: Number(forward) - Number(reverse) - touch.y, auto: auto || touchEnabled(),
 fire: keys.has("Space") || pointerDown };
}
function dash() {
  if (active()) {
    audio.unlock();
    game.dash();
  }
}
function sling() {
  if (active()) {
    audio.unlock();
    if (!game.sling()) toast("Fly closer to an asteroid, then press SLING.");
  }
}
function nova() {
  if (active()) {
    audio.unlock();
    game.nova();
  }
}
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || identityLoading || resetting || platformPaused) return;
  if ($("panel").open) {
    if (game.status === "upgrade" && /^Digit[123]$/.test(e.code)) {
      e.preventDefault();
      const choice = game.choices[Number(e.code.at(-1)) - 1];
      if (choice) $("upgrade-" + choice.id)?.click();
    }
    return;
  }
  if (e.target.closest("button,a,input,select,textarea")) return;
  if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "KeyW", "KeyA", "KeyS", "KeyD", "ShiftLeft", "ShiftRight", "KeyE", "KeyQ",
 "Escape", "KeyP", "KeyF"].includes(e.code)) e.preventDefault();
  if (game.status === "idle" && e.code === "Space" && !e.repeat) {
    start();
    return;
  }
  if (e.code === "KeyF" && !e.repeat) {
    void toggleFullscreen();
    return;
  }
  keys.add(e.code);
  if (!e.repeat) {
    if (["ShiftLeft", "ShiftRight"].includes(e.code)) dash();
    if (e.code === "KeyE") nova();
    if (e.code === "KeyQ") sling();
    if (["Escape", "KeyP"].includes(e.code)) pause();
  }
});
addEventListener("keyup", (e) => keys.delete(e.code));
$("panel").addEventListener("cancel", (e) => {
  e.preventDefault();
  if (panelReturn) panelReturn();
});
$("game").addEventListener("pointerdown", (e) => {
  if (!active() || e.pointerType !== "mouse") return;
  e.preventDefault();
  $("game").focus({ preventScroll: true });
  if (e.button === 2) dash();
  else {
    pointerDown = true;
    audio.unlock();
  }
});
addEventListener("pointerup", () => pointerDown = false);
$("game").addEventListener("contextmenu", (e) => e.preventDefault());
function steer(e) {
  const r = $("joystick").getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx,
 dy), range = 38, factor = d > range ? range / d : 1;
  touch = { x: dx * factor / range, y: dy * factor / range };
  $("stick").style.transform = `translate(${dx * factor}px,${dy * factor}px)`;
}
$("joystick").addEventListener("pointerdown", (e) => {
  if (!active()) return;
  e.preventDefault();
  joyPointer = e.pointerId;
  $("joystick").setPointerCapture(e.pointerId);
  steer(e);
  audio.unlock();
});
$("joystick").addEventListener("pointermove", (e) => {
  if (e.pointerId === joyPointer) {
    e.preventDefault();
    steer(e);
  }
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("joystick").addEventListener(name, (e) => {
  if (e.pointerId === joyPointer) {
    joyPointer = null;
    touch = { x: 0, y: 0 };
    $("stick").style.transform = "";
  }
});
for (const id of ["dash", "touch-dash"]) $(id).onclick = () => {
  dash();
  $("game").focus({ preventScroll: true });
};
for (const id of ["sling", "touch-sling"]) $(id).onclick = () => {
  sling();
  $("game").focus({ preventScroll: true });
};
for (const id of ["nova", "touch-nova"]) $(id).onclick = () => {
  nova();
  $("game").focus({ preventScroll: true });
};
addEventListener("blur", () => {
  clearInput();
  if (!$("panel").open) pause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    clearInput();
    capture();
    if (!$("panel").open) pause();
    audio.setActive(false);
  }
});
addEventListener("pagehide", () => {
  capture();
  if (game.status !== "idle") {
    record();
    persist();
  }
});
$("workshop").onclick = () => showWorkshop();
$("start").onclick = () => start();
$("continue-flight").onclick = () => start(true);
$("pause").onclick = pause;
$("settings").onclick = settings;
$("how").onclick = how;
for (const id of ["campaign", "endless"]) $("mode-" + id).onclick = () => {
  mode = id;
  syncUI();
};
document.querySelectorAll("[data-ship]").forEach((b) => b.onclick = () => {
  selectedShip = b.dataset.ship;
  syncUI();
});
$("route-free").onclick = () => {
  route = "free";
  syncUI();
};
$("route-daily").onclick = () => {
  route = "daily";
  syncUI();
};
$("sound").onclick = () => {
  const on = audio.music || audio.effects;
  audio.music = audio.effects = !on;
  audio.unlock();
  savePrefs();
};
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
    $("game").focus({ preventScroll: true });
  } catch {
    toast("Fullscreen is unavailable here. The arena still fills your browser window.");
  }
}
$("fullscreen").onclick = toggleFullscreen;
document.addEventListener("fullscreenchange", () => {
  const full = !!document.fullscreenElement;
  $("fullscreen").setAttribute("aria-pressed", String(full));
  $("fullscreen").setAttribute("aria-label", full ? "Exit fullscreen" : "Fullscreen");
  $("fullscreen").title = full ? "Exit fullscreen (F)" : "Fullscreen (F)";
});
$("rankings").onclick = () => {
  if (rankings) {
    analytics.track("feature_used", { feature: "leaderboard" });
    void rankings.open("starfall", $("rankings"));
  } else toast("Rankings are unavailable. Your local best still saves.");
};
let padButtons = [];
function controller(inputs) {
  const pad = Array.from(navigator.getGamepads?.() || []).find(Boolean);
  if (!pad) {
    padButtons = [];
    return inputs;
  }
  const buttons = pad.buttons.map((b) => b.pressed), edge = (i) => buttons[i] && !padButtons[i];
  if (edge(9) && !platformPaused) {
    if (game.status === "paused" && $("resume")) resume();
    else pause();
  }
  if (active()) {
    const dead = (n) => Math.abs(n || 0) > 0.18 ? n : 0;
    inputs.rotate += dead(pad.axes[0]) + Number(!!buttons[15]) - Number(!!buttons[14]);
    inputs.thrust += -dead(pad.axes[1]) + Number(!!buttons[12]) - Number(!!buttons[13]);
    inputs.fire ||= buttons[7];
    if (edge(0) || edge(4)) game.dash();
    if (edge(1) || edge(5)) game.nova();
    if (edge(2)) game.sling();
  }
  padButtons = buttons;
  return inputs;
}
function applyProgress(snapshot) {
  if (["playing", "paused", "upgrade"].includes(game.status)) analytics.end("quit", game.score);
  progress = snapshot === null || snapshot === void 0 ? emptyState() : validState(snapshot) ? normalize(snapshot) : (() => {
    throw Error("Unsupported Starfall progress.");
  })();
  game.status = "idle";
  game.score = 0;
  game.wave = 1;
  clearInput();
  closePanel();
  runOwned = true;
  syncUI();
}
export async function resetProgress() {
  if (!saves || resetting) return;
  capture();
  await scores.checkpoint({ immediate: true });
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  clearInput();
  try {
    await savePending;
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
    await saves.reset();
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
    applyProgress(null);
    try {
      localStorage.removeItem(guestKey);
    } catch {
    }
  } finally {
    resetting = false;
  }
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "starfall", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress, onIdentity(state) {

      identityLoading = state.loading;
      clearInput();
      if (state.loading) {
        applyProgress(null);
        runOwned = false;
      } else {
        applyProgress(state.snapshot);
        if (pendingStart) {
          const resume2 = pendingStart === "resume";
          pendingStart = false;
          start(resume2);
        }
      }
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting || !runOwned ? null : sample(), isPlaying: active });
    let pausedByPlatform = false;
    const openChange = (open) => {
      platformPaused = open;
      clearInput();
      if (open) {
        pausedByPlatform = game.playing;
        if (pausedByPlatform) {
          capture();
          game.status = "paused";
        }
        audio.setActive(false);
      } else if (pausedByPlatform) {
        pausedByPlatform = false;
        game.status = "playing";
        pause();
      }
    };
    menu = sdk.mountGameMenu({
      gameId: "starfall",
      title: "Starfall",
      accountApi: saves.auth,
      container: $("account-menu"),
      saves,
      saveHint: "Your hangar and flight checkpoints save locally. Sign in to take them across devices.",
      progress: { reset: resetProgress },
      saveSummary: (s) => `${s.hangar?.credits ?? 240} credits · ${s.records.waves} waves cleared · best ${Math.max(s.records.campaign, s.records.endless).toLocaleString()}${s.run ? ` · wave ${s.run.wave} ready to continue` : ""}`,
      formatAllTime: (r) => `Expedition ${(r.campaign || 0).toLocaleString()} · Endless ${(r.endless || 0).toLocaleString()} · ${r.waves || 0} waves`,
      saveDetails: "Research and purchases save together. Continue restarts a flight wave or reopens a cleared dock without repeating its reward. Account scores checkpoint during active play and after each wave.",
      resetDescription: "Clear Starfall research, equipment, currencies and its saved expedition. Signed-in account bests remain.",
      resetScope: () => saves.uid ? "Starfall progress in my account" : "Starfall guest progress on this device",
      resetContext: () => "Only Starfall progress resets. Account bests, preferences and other games remain.",
      hasActiveRun: () => ["playing", "paused", "upgrade"].includes(game.status),
      beforeNavigate: async () => {
        capture();
        persist();
        await savePending;
        await saves.flush();
      },
      onOpenChange: (open) => {
        if (open) analytics.track("feature_used", { feature: "account_menu" });
        openChange(open);
      }
    });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "starfall", title: "Starfall", hostingPath: "/starfall/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.run || Object.values(guestSeed.records).some((v) => v > 0) || JSON.stringify(guestSeed.hangar) !== JSON.stringify(emptyState().hangar) ? guestSeed : null);
  } catch {
    identityLoading = false;
    runOwned = true;
    if (saves) saves.blocked = true;
    if (pendingStart) {
      const resume2 = pendingStart === "resume";
      pendingStart = false;
      start(resume2);
    }
    syncUI();
  }
}
void connectPlatform();
syncUI();
dimensions();
hud();
analytics.loaded();
let last = performance.now(), accumulator = 0, uiClock = 0;
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
  last = now;
  dimensions();
  const inputs = controller(input());
  if (active()) {
    accumulator += dt;
    while (accumulator >= 1 / 120) {
      game.update(1 / 120, inputs);
      accumulator -= 1 / 120;
    }
  } else accumulator = 0;
  audio.sector = game.sectorIndex;
  audio.boss = !!game.boss && !game.boss.dead;
  audio.setActive(active());
  if (!document.hidden) renderer.draw(game, dt, now / 1e3);
  uiClock += dt;
  if (uiClock > 0.1) {
    hud();
    uiClock = 0;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ status: game.status, active: active(), mode: game.mode, wave: game.wave, sector: game.sectorIndex, ship: game.shipId,
 seed: game.seed, source: game.source, encounter: game.encounter?.type, score: game.score, hull: game.ship.hull, time: game.time, progress: structuredClone(progress),
 identityLoading, scoreState: scores?.state?.kind, auto, controls: "inertial" });
