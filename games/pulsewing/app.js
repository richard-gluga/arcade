import { Flight, DURATION, BOSS_START, POWERUPS, FOCUS, BOOST } from "./core.js";
import { Renderer } from "./renderer.js";
import { Soundtrack } from "./audio.js";
import { LEVELS, getLevel } from "./levels.js";
import { emptyState, validState, mergeRecords, normalize, fieldsFor } from "./progress.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "pulsewing:guest:v1", prefsKey = "pulsewing:settings:v1";
export const renderer = new Renderer($("game")), audio = new Soundtrack();
let selectedId = "reactor", progress = emptyState(), saves, scores, menu, rankings, identityLoading = false, identityResolved = false, preserveGuest = false,
 runOwned = true, resetting = false, platformPaused = false, pendingStart = false, savePending = Promise.resolve(), toastTimer, noticeTimer,
 bestAtStart = 0;
try {
  const s = JSON.parse(localStorage.getItem(guestKey));
  if (validState(s)) progress = normalize(s);
  const p = JSON.parse(localStorage.getItem(prefsKey));
  if (p) {
    audio.music = p.music !== false;
    audio.effects = p.effects !== false;
    renderer.reduced = p.reduced ?? renderer.reduced;
  }
} catch {
}
const seed = structuredClone(progress);
const active = () => game.status === "playing" && !identityLoading && !resetting && !platformPaused && !$("panel").open && !document.hidden && true;
const analytics = createGameAnalytics({ gameId: "pulsewing", mode: () => game.level.id, isPlaying: active });
export const game = new Flight((type, data) => {
  renderer.event(type, data);
  audio.fx(type, data);
  if (type === "phase") announce(game.level.phases[data.phase] + (data.restored ? " // SHIELD +1" : ""));
  if (type === "gate") {
    if (data.graze) announce("CLOSE CALL +240");
    else if (data.perfect) announce("PERFECT LINE +180");
  }
  if (type === "focus") announce("FOCUS // MAKE EVERY TAP COUNT", 1e3);
  if (type === "focusReady") announce("FOCUS RECHARGED // F / SHIFT", 1300);
  if (type === "boost") announce("BOOST // PUNCH THROUGH THE GAP", 900);
  if (type === "boostReady") announce("BOOST RECHARGED // D / →", 1300);
  if (type === "overdrive") announce("OVERDRIVE // 6 SECONDS");
  if (type === "powerup") announce(`${POWERUPS[data.type].name} // ${POWERUPS[data.type].detail.toUpperCase()}`, 1900);
  if (type === "route") announce(data.route === "arsenal" ? "ARSENAL ROUTE // WEAPONS ONLINE" : "SALVAGE ROUTE // BONUS +150", 1800);
  if (type === "boss") {
    capture();
    announce(`${game.level.boss.name} // BREAK BOTH SEALS`, 2400);
  }
  if (type === "bossPhase") {
    capture();
    announce(data.phase === 1 ? "SHIELDS DOWN // TARGET THE CORE" : `${game.level.boss.stages[2]} // FINISH THE CORE`, 2200);
  }
  if (type === "core") {
    capture();
    announce(`${game.level.boss.name} DESTROYED // SECTOR CLEAR`, 1800);
  }
  if (type === "death" || type === "win") {
    capture();
    const f = fieldsFor(game.level.id);
    progress.records[f.best] = Math.max(progress.records[f.best], game.score);
    progress.records[f.gates] = Math.max(progress.records[f.gates], game.passed);
    progress.records[f.clears] = Math.min(1e6, progress.records[f.clears] + (type === "win" ? 1 : 0));
    if (type === "win") progress.medals[game.level.id] = Math.max(progress.medals[game.level.id], game.score >= 4e4 ? 3 : game.score >= 25e3 ? 2 : 1);
    persist();
    analytics.end(type === "win" ? "completed" : "lost", game.score);
    result();
  }
});
function sample() {
  const values = {};
  for (const level of LEVELS) {
    const f2 = fieldsFor(level.id);
    values[f2.best] = progress.records[f2.best];
    values[f2.gates] = progress.records[f2.gates];
  }
  const f = fieldsFor(game.level.id);
  values[f.best] = Math.max(values[f.best], game.score || 0);
  values[f.gates] = Math.max(values[f.gates], game.passed || 0);
  return values;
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
function toast(text) {
  $("toast").textContent = text;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").hidden = true, 3500);
}
function announce(text, duration = 1300) {
  $("announcement").textContent = text;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => $("announcement").textContent = "", duration);
}
function syncUI() {
  const idle = game.status === "idle";
  $("launch").hidden = !idle;
  $("systems").hidden = idle;
  $("pause").disabled = idle || ["dead", "won"].includes(game.status);
  const level = getLevel(selectedId), f = fieldsFor(selectedId);
  $("best").textContent = progress.records[f.best] ? progress.records[f.best].toLocaleString() : "—";
  $("record-note").textContent = progress.records[f.clears] ? `${progress.records[f.clears]} clears · ${["", "BRONZE", "SILVER", "GOLD"][progress.medals[selectedId]]} MEDAL` : "Clear this sector to earn your first medal.";
  $("destination").textContent = level.name.toUpperCase();
  $("destination-detail").textContent = `Sector ${level.number} · 90 seconds · ${level.music.bpm} BPM`;
  $("sector-description").textContent = level.description;
  $("launch-tagline").textContent = level.tagline;
  $("launch-track").textContent = `${level.music.genre} / ${level.music.bpm} BPM`;
  for (const [key, value] of Object.entries({ "--bg": level.background, "--cyan": level.accent, "--pink": level.danger, "--lime": level.highlight })) document.documentElement.style.setProperty(key,
 value);
  for (const item of LEVELS) {
    const button = $("level-" + item.id), medal = progress.medals[item.id];
    button.setAttribute("aria-pressed", String(item.id === selectedId));
    button.querySelector(".sector-medal").textContent = medal ? ["", "◆ BRONZE", "◆ SILVER", "◆ GOLD"][medal] : "UNEXPLORED";
  }
  $("campaign-progress").textContent = `${Object.values(progress.medals).filter(Boolean).length} / 4 SECTORS CLEARED`;
  $("sound").textContent = audio.music || audio.effects ? "SOUND ON" : "SOUND OFF";
  $("sound").setAttribute("aria-pressed", String(!audio.music && !audio.effects));
  document.body.classList.toggle("in-flight", !idle);
}
function hud() {
  $("score").textContent = String(game.score || 0).padStart(6, "0");
  $("multiplier").textContent = "×" + (game.multiplier || 1);
  $("hull").textContent = Array.from({ length: 3 }, (_, i) => i < (game.hull ?? 3) ? "▰" : "▱").join(" ");
  $("hull").setAttribute("aria-label", `${game.hull ?? 3} shields`);
  const left = Math.max(0, Math.ceil(DURATION - (game.time || 0)));
  $("timer").textContent = `${String(Math.floor(left / 60)).padStart(2, "0")}:${String(left % 60).padStart(2, "0")}`;
  $("phase").textContent = game.status === "idle" ? game.level.short.toUpperCase() + " RUN" : game.level.phases[game.phase];
  $("timeline").style.width = Math.min(100, (game.time || 0) / DURATION * 100) + "%";
  const energy = game.overdrive > 0 ? game.overdrive / 6 * 100 : game.charge || 0;
  $("charge").style.width = energy + "%";
  $("charge-label").textContent = game.overdrive > 0 ? "UNLEASHED" : "OVERDRIVE";
  $("charge-value").textContent = game.overdrive > 0 ? game.overdrive.toFixed(1) + "s" : Math.round(energy) + "%";
  const focusing = game.focusTime > 0, focusCharge = game.focusCharge ?? 100;
  document.body.classList.toggle("focus-mode", focusing);
  document.body.classList.toggle("reduced-motion", renderer.reduced);
  $("focus").disabled = !active() || focusing || focusCharge < 100 || game.boss?.defeatedAt != null;
  $("focus").classList.toggle("ready", !focusing && focusCharge >= 100);
  $("focus").classList.toggle("engaged", focusing);
  $("focus-state").textContent = focusing ? `${game.focusTime.toFixed(1)}s` : focusCharge >= 100 ? "READY · F" : `${Math.floor(focusCharge)}%`;
  $("focus-meter").style.width = (focusing ? game.focusTime / FOCUS.duration * 100 : focusCharge) + "%";
  $("focus").setAttribute("aria-label", focusing ? `Focus active, ${game.focusTime.toFixed(1)} seconds remaining` : focusCharge >= 100 ? "Activate Focus: three seconds of slow motion. F or Shift." : `Focus recharging: ${Math.floor(focusCharge)} percent`);
  $("focus-banner").hidden = !focusing;
  $("focus-countdown").textContent = `${game.focusTime.toFixed(1)}s`;
  const boosting = game.boostTime > 0, boostCharge = game.boostCharge;
  $("boost").disabled = !active() || boosting || boostCharge < 100 || game.boss?.defeatedAt != null;
  $("boost").classList.toggle("ready", !boosting && boostCharge >= 100);
  $("boost").classList.toggle("engaged", boosting);
  $("boost-state").textContent = boosting ? "THRUST" : boostCharge >= 100 ? "READY · D" : `${Math.floor(boostCharge)}%`;
  $("boost-meter").style.width = (boosting ? game.boostTime / BOOST.duration * 100 : boostCharge) + "%";
  $("boost").setAttribute("aria-label", boosting ? "Forward boost active" : boostCharge >= 100 ? "Activate forward boost. D or right arrow." : `Boost recharging: ${Math.floor(boostCharge)} percent`);
  $("flight-help").hidden = game.status !== "playing" || game.time > 7;
  const loadout = Object.entries(game.powers || {}).filter(([, seconds]) => seconds > 0).map(([type, seconds]) => `<span class="power-chip" style="--power:${POWERUPS[type].color}"><b>${POWERUPS[type].symbol}</b> ${POWERUPS[type].name} <strong>${type === "aegis" ? `${game.aegis} HIT · ` : ""}${Math.ceil(seconds)}s</strong></span>`).join("");
  const content = loadout || '<span class="loadout-empty">COLLECT HEX CAPSULES · POWERS STACK</span>';
  if ($("active-powers").innerHTML !== content) $("active-powers").innerHTML = content;
  $("route-status").textContent = game.routes?.length ? `${game.routes.length}/4 FORKS · ${game.routes.at(-1).toUpperCase()}` : "CHOOSE YOUR LINE";
  $("track-name").textContent = game.boss && game.status !== "idle" ? game.level.boss.stages[game.boss.phase] : game.level.music.title.toUpperCase();
  $("flight-window").classList.toggle("boss-active", game.status !== "idle" && !!game.boss);
}
function panel(html) {
  game.held = false;
  audio.setActive(false);
  $("panel-body").innerHTML = html;
  if (!$("panel").open) $("panel").showModal();
}
export function start() {
  if (identityLoading && !identityResolved) {
    pendingStart = true;
    return;
  }
  if (identityLoading || resetting || platformPaused) return;
  capture();
  if (["playing", "paused"].includes(game.status)) analytics.end("quit", game.score);
  $("panel").close();
  bestAtStart = progress.records[fieldsFor(selectedId).best];
  runOwned = true;
  game.status = "playing";
  syncUI();
  window.scrollTo({ top: 0, behavior: "instant" });
  const rect = $("game").getBoundingClientRect();
  game.start(Math.max(360, Math.min(1500, rect.width / rect.height * 620)), selectedId);
  renderer.trail = [];
  renderer.particles = [];
  renderer.rings = [];
  renderer.focusMix = 0;
  $("announcement").textContent = "";
  audio.levelId = selectedId;
  audio.unlock();
  audio.step = 0;
  audio.setActive(true);
  analytics.start(selectedId);
  hud();
  $("game").focus({ preventScroll: true });
}
function focus() {
  if (active() && game.activateFocus()) {
    audio.unlock();
    hud();
    $("game").focus({ preventScroll: true });
  }
}
function boost() {
  if (active() && game.activateBoost()) {
    audio.unlock();
    hud();
    $("game").focus({ preventScroll: true });
  }
}
function selectLevel(id) {
  if (game.status !== "idle" || identityLoading || resetting) return;
  selectedId = getLevel(id).id;
  game.start(game.width, selectedId);
  game.status = "idle";
  renderer.trail = [];
  renderer.particles = [];
  renderer.rings = [];
  renderer.focusMix = 0;
  syncUI();
  hud();
}
function home() {
  capture();
  if (["playing", "paused"].includes(game.status)) analytics.end("quit", game.score);
  game.start(game.width, selectedId);
  game.status = "idle";
  $("panel").close();
  syncUI();
  hud();
}
function resume() {
  if (identityLoading || resetting || platformPaused) return;
  $("panel").close();
  game.status = "playing";
  game.held = false;
  audio.unlock();
  $("game").focus({ preventScroll: true });
}
function pause() {
  if (game.status !== "playing" || platformPaused) return;
  capture();
  game.status = "paused";
  game.held = false;
  panel('<span class="eyebrow">TRANSMISSION PAUSED</span><h2>Hold that frequency.</h2><p>Your run is right here. Take a breath, then find your flow again.</p><button class="primary" id="resume">RESUME FLIGHT ↗</button><div class="dialog-actions"><button class="secondary" id="retry">Restart run</button><button class="secondary" id="exit">Title screen</button></div><div class="dialog-actions"><button class="secondary" id="pause-settings">Settings</button><button class="secondary" id="pause-help">How to fly</button><button class="secondary" id="pause-fullscreen">Fullscreen</button></div>');
  $("resume").onclick = resume;
  $("retry").onclick = start;
  $("exit").onclick = home;
  $("pause-settings").onclick = settings;
  $("pause-help").onclick = how;
  $("pause-fullscreen").onclick = () => $("fullscreen").click();
}
function result() {
  const won = game.status === "won", record = game.score > bestAtStart;
  const rank = won ? game.score >= 4e4 ? "S" : game.score >= 25e3 ? "A" : "B" : game.passed >= 10 ? "C" : "D";
  panel(`<span class="eyebrow">${won ? game.level.name.toUpperCase() + " CLEAR" : "SIGNAL LOST"} · RANK ${rank}${record ? " · NEW BEST" : ""}</span><h2>${won ? "You became the storm." : "Find your next frequency."}</h2><div class="result-score">${game.score.toLocaleString()}</div><div class="result-stats"><div><strong>${game.passed}</strong><span>GATES CLEARED</span></div><div><strong>${game.kills}</strong><span>DRONES BROKEN</span></div><div><strong>${game.perfect}</strong><span>PERFECT LINES</span></div></div><p>${won ? ` ${game.level.boss.name} down in ${game.time.toFixed(1)}s. ${game.collected.length} power-ups collected. ${["",
 "Bronze", "Silver", "Gold"][progress.medals[selectedId]]} medal secured. Silver: 25,000 · Gold: 40,000.` : game.reason}</p>${won && selectedId !== "void" ? `<button class="primary" id="next">NEXT SECTOR · ${LEVELS[LEVELS.findIndex((l) => l.id === selectedId) + 1].short.toUpperCase()} ↗</button>` : ""}<button class="${won && selectedId !== "void" ? "secondary replay" : "primary"}" id="again">${won ? "CHASE A HIGHER SCORE" : "ONE MORE RUN"} <span>↗</span></button><div class="dialog-actions"><button class="secondary" id="exit">Title screen</button><button class="secondary" id="share">Copy challenge</button></div>`);
  if ($("next")) $("next").onclick = () => {
    capture();
    selectedId = LEVELS[LEVELS.findIndex((l) => l.id === selectedId) + 1].id;
    start();
  };
  $("again").onclick = start;
  $("exit").onclick = home;
  $("share").onclick = async () => {
    try {
      await navigator.clipboard.writeText(`I scored ${game.score.toLocaleString()} in Pulsewing. Can you beat my ${game.level.name} run? Open Slop Arcade`);
      toast("Challenge copied. Send it to your wingmate.");
      analytics.track("feature_used", { feature: "challenge_shared" });
    } catch {
      toast("Challenge link: Open Slop Arcade/pulsewing/");
    }
  };
  syncUI();
  hud();
}
function savePrefs() {
  try {
    localStorage.setItem(prefsKey, JSON.stringify({ music: audio.music, effects: audio.effects, reduced: renderer.reduced }));
  } catch {
  }
  syncUI();
}
function settings() {
  if (platformPaused) return;
  const wasPlaying = game.status === "playing", wasPaused = game.status === "paused";
  if (wasPlaying) game.status = "paused";
  panel('<span class="eyebrow">TUNE YOUR TRANSMISSION</span><h2>Make it your flow.</h2><label>Original sector soundtrack<input id="pref-music" type="checkbox"></label><label>Flight & combat sounds<input id="pref-effects" type="checkbox"></label><label>Reduce motion & screen shake<input id="pref-reduced" type="checkbox"></label><button id="done" class="primary">BACK TO THE SIGNAL ↗</button>');
  $("pref-music").checked = audio.music;
  $("pref-effects").checked = audio.effects;
  $("pref-reduced").checked = renderer.reduced;
  $("done").onclick = () => {
    audio.music = $("pref-music").checked;
    audio.effects = $("pref-effects").checked;
    renderer.reduced = $("pref-reduced").checked;
    savePrefs();
    $("panel").close();
    if (wasPlaying) resume();
    else if (wasPaused) {
      game.status = "playing";
      pause();
    }
  };
  analytics.track("feature_used", { feature: "settings" });
}
function how() {
  if (platformPaused) return;
  const wasPlaying = game.status === "playing", wasPaused = game.status === "paused";
  if (wasPlaying) game.status = "paused";
  panel(`<span class="eyebrow">PILOT BRIEFING / SECTOR ${game.level.number}</span><h2>Find your way through.</h2><p><strong>Tap Space, ↑, W or the flight field</strong> to kick upward. Hold to climb; release to fall. Your cannons fire automatically.</p><p><strong>Focus when it gets tight.</strong> Press F / Shift, tap FOCUS, or use controller LB for three seconds of grayscale slow motion and gentler taps. The level clock slows too. Focus refills in 18 seconds of active play; clean gates add 10% and capsules add 15%. It refills after the effect ends. Reduced motion keeps the grayscale cue and skips the zoom.</p><p><strong>Boost through an opening.</strong> Press D / →, tap BOOST, or use controller RB for a 1.1-second forward thrust, then drift gently back. Keep steering vertically and aim for a clear gap: walls and enemy fire still hurt. Boost refills in 10 seconds after thrust ends; clean gates add 12% and capsules add 20%. Combine it with Focus for a slower, precise dash.</p><p><strong>Choose your passage.</strong> At each fork, the wider upper <strong>Arsenal</strong> route supplies weapons. The tighter lower <strong>Salvage</strong> route supplies utility powers and +150 bonus points. Fly into the hex capsules to collect them; powers stack.</p><div class="power-guide">${Object.values(POWERUPS).map((p) => `<div><b style="color:${p.color}">${p.symbol} / ${p.name}</b><span>${p.detail}${p.duration ? ` · ${p.duration}s` : " · instant"}</span></div>`).join("")}</div><p><strong>${game.level.name}.${
""}</strong> ${game.level.description} Gates drift and squeeze. Arrow columns push you up or down. Shoot or dodge spinning mines. Leave dashed laser lines before their countdown ends.</p><p><strong>Break the formations.</strong> Waves grow from three to five drones and arrive faster as the sector heats up. Pink diamonds return fire from the first wave. Amber triangles drop shootable mines: their ARMING ring gives you time to react. Lime arrowheads pause, mark your position, then dive along that line. Pink hexagons fire aimed shots; amber sentries fire a three-shot fan. Dashed aim lines and charging rings mark a locked target—move before the attack commits, or shoot the attacker to cancel it. Focus and Boost help you dodge the crossfire.</p><p><strong>Fly clean.</strong> Gate centers earn +180; safe edge grazes earn +240. Chain gates to reach ×8. Gates and kills charge six seconds of automatic invulnerability and triple fire. Each encounter transition restores one missing shield.</p><p><strong>At ${BOSS_START} seconds, face ${game.level.boss.name}.</strong> ${game.level.boss.briefing} Match the core’s height to fire, and finish it before the 90-second shutdown.</p><p>Esc / P pauses. Controller A or right trigger rises; Start pauses. Best scores save automatically.</p><button id="got-it" class="primary">READY TO FLY ↗</button>`);
  $("got-it").onclick = () => {
    $("panel").close();
    if (wasPlaying) resume();
    else if (wasPaused) {
      game.status = "playing";
      pause();
    }
  };
}
function blockedInput(e) {
  return platformPaused || identityLoading || resetting || $("panel").open || e?.target?.closest("button,a,input,select,textarea");
}
addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey || platformPaused || identityLoading || resetting) return;
  if (["Space", "ArrowUp", "KeyW"].includes(e.code)) {
    if (blockedInput(e)) return;
    e.preventDefault();
    if (game.status === "idle" && !e.repeat) {
      start();
      return;
    }
    if (active()) {
      if (!e.repeat) {
        game.flap();
        audio.unlock();
      }
      game.held = true;
    }
  }
  if (["KeyF", "ShiftLeft", "ShiftRight"].includes(e.code) && !e.repeat && !blockedInput(e)) {
    e.preventDefault();
    focus();
  }
  if (["KeyD", "ArrowRight"].includes(e.code) && !blockedInput(e)) {
    e.preventDefault();
    if (!e.repeat) boost();
  }
  if (["Escape", "KeyP"].includes(e.code) && !e.repeat && !$("panel").open) {
    e.preventDefault();
    pause();
  }
});
addEventListener("keyup", (e) => {
  if (["Space", "ArrowUp", "KeyW"].includes(e.code)) game.held = false;
});
$("game").addEventListener("pointerdown", (e) => {
  e.preventDefault();
  if (blockedInput(e) || !active()) return;
  $("game").setPointerCapture(e.pointerId);
  game.flap();
  game.held = true;
  audio.unlock();
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("game").addEventListener(name, () => game.held = false);
addEventListener("blur", () => {
  game.held = false;
  pause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    game.held = false;
    pause();
  }
});
$("panel").addEventListener("cancel", (e) => {
  e.preventDefault();
});
for (const level of LEVELS) $("level-" + level.id).onclick = () => selectLevel(level.id);
for (const [id, activate] of [["focus", focus], ["boost", boost]]) {
  $(id).onclick = activate;
  $(id).addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.pointerType === "pen") {
      e.preventDefault();
      activate();
    }
  });
}
$("start").onclick = start;
$("pause").onclick = pause;
$("how").onclick = how;
$("settings").onclick = settings;
$("sound").onclick = () => {
  const on = audio.music || audio.effects;
  audio.music = audio.effects = !on;
  audio.unlock();
  savePrefs();
};
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("Fullscreen is unavailable in this browser.");
  }
};
$("rankings").onclick = () => {
  if (rankings) {
    analytics.track("feature_used", { feature: "leaderboard" });
    void rankings.open("pulsewing", $("rankings"));
  } else toast("Rankings are unavailable. Your local best still saves.");
};
let padDown = false, padPause = false, padFocus = false, padBoost = false;
function controller() {
  const pad = navigator.getGamepads?.()?.[0];
  if (!pad) {
    if (padDown) game.held = false;
    padDown = padPause = padFocus = padBoost = false;
    return;
  }
  const down = !!(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed), p = !!pad.buttons[9]?.pressed, f = !!pad.buttons[4]?.pressed, b = !!pad.buttons[5]?.pressed;
  if (!platformPaused && !identityLoading && !resetting && !$("panel").open) {
    if (p && !padPause) pause();
    if (f && !padFocus) focus();
    if (b && !padBoost) boost();
    if (down && !padDown) {
      if (game.status === "idle") start();
      else if (active()) game.flap();
    }
    if (down || padDown) game.held = down && active();
  }
  padDown = down;
  padPause = p;
  padFocus = f;
  padBoost = b;
}
function applyProgress(value) {
  if (["playing", "paused"].includes(game.status)) analytics.end("quit", game.score);
  progress = validState(value) ? normalize(value) : emptyState();
  game.start(game.width, selectedId);
  game.status = "idle";
  runOwned = true;
  $("panel").close();
  syncUI();
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "pulsewing", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress, onIdentity(state) {

      if (state.loading) {
        preserveGuest = !identityResolved && state.uid === null && game.status !== "idle";
        identityLoading = true;
        game.held = false;
        if (!preserveGuest) {
          applyProgress(null);
          runOwned = false;
        }
      } else {
        identityLoading = false;
        if (preserveGuest) {
          if (validState(state.snapshot)) progress = mergeRecords(progress, state.snapshot);
          runOwned = true;
          persist();
        } else applyProgress(state.snapshot);
        preserveGuest = false;
        identityResolved = true;
        syncUI();
        if (pendingStart) {
          pendingStart = false;
          start();
        }
      }
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting || !runOwned ? null : sample(), isPlaying: active });
    let pausedByPlatform = false;
    const openChange = (open) => {
      platformPaused = open;
      game.held = false;
      if (open) {
        pausedByPlatform = game.status === "playing";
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
      gameId: "pulsewing",
      title: "Pulsewing",
      accountApi: saves.auth,
      container: $("account-menu"),
      saves,
      saveHint: "Your records save locally. Sign in to take them across devices.",
      progress: { reset: async () => {
        capture();
        await scores.checkpoint({ immediate: true });
        const uid = saves.uid, epoch = saves.epoch;
        resetting = true;
        game.held = false;
        await savePending;
        if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
        await saves.reset();
        try {
          localStorage.removeItem(guestKey);
        } catch {
        }
      } },
      saveSummary: (s) => {
        const n = normalize(s);
        return `${Object.values(n.medals).filter(Boolean).length}/4 sectors cleared · ${LEVELS.reduce((sum, l) => sum + n.records[fieldsFor(l.id).clears],
 0)} total clears`;
      },
      formatAllTime: (r) => LEVELS.map((l) => `${l.short} ${(r[fieldsFor(l.id).best] || 0).toLocaleString()}`).join(" · "),
      saveDetails: "Separate sector records and medals sync. Flights restart from the beginning. Account bests checkpoint automatically during play.",
      resetDescription: "Clear Pulsewing’s resettable records. Signed-in account bests remain.",
      resetScope: () => saves.uid ? "Pulsewing progress in my account" : "Pulsewing guest progress on this device",
      resetContext: () => "Only Pulsewing records reset. Account bests, sound preferences and other games remain.",
      hasActiveRun: () => ["playing", "paused"].includes(game.status),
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
    rankings = sdk.mountLeaderboards({ games: [{ id: "pulsewing", title: "Pulsewing", hostingPath: "/pulsewing/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(Object.values(seed.records).some((v) => v > 0) ? seed : null);
  } catch {
    identityLoading = false;
    runOwned = true;
    if (saves) saves.blocked = true;
    if (pendingStart) {
      pendingStart = false;
      start();
    }
    syncUI();
  }
}
void connectPlatform();
syncUI();
hud();
analytics.loaded();
let last = performance.now(), accumulator = 0, hudClock = 0;
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
  last = now;
  controller();
  if (active()) {
    accumulator += dt;
    while (accumulator >= 1 / 120) {
      game.update(1 / 120);
      accumulator -= 1 / 120;
    }
  } else accumulator = 0;
  audio.levelId = game.level.id;
  audio.phase = game.phase || 0;
  audio.bossPhase = game.boss?.phase ?? -1;
  audio.overdrive = game.overdrive > 0;
  audio.setFocus(active() && game.focusTime > 0);
  audio.setActive(active());
  if (game.status === "idle") {
    const rect = $("game").getBoundingClientRect();
    game.width = Math.max(360, Math.min(1500, rect.width / rect.height * 620));
  }
  if (!document.hidden) renderer.draw(game, dt, now / 1e3);
  hudClock += dt;
  if (hudClock > 0.08) {
    hud();
    hudClock = 0;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ level: game.level.id, music: game.level.music.title, status: game.status, active: active(), time: game.time,
 x: game.x, y: game.y, score: game.score, hull: game.hull, focusTime: game.focusTime, focusCharge: game.focusCharge, focusUses: game.focusUses,
 boostTime: game.boostTime, boostCharge: game.boostCharge, boostUses: game.boostUses, boostOffset: game.boostOffset, routes: [...game.routes || []],
 collected: [...game.collected || []], bossPhase: game.boss?.phase, bossHealth: game.boss?.hp, powers: { ...game.powers }, identityLoading, progress: structuredClone(progress),
 scoreState: scores?.state?.kind });
export { saves, scores };
