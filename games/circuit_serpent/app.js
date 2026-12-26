import { Game, SECTORS, UPGRADES } from "./core.js";
import { dailySignal, freshSignal, parseSignal, mixName, runPersona } from "./signals.js";
import { challengeURL, makeRunCard, downloadCard } from "./share.js";
import { Renderer } from "./renderer.js";
import { Synth } from "./audio.js";
import { worldDirection, portrait } from "./viewport.js";
import { emptyState, validState, mergeRecords, normalize } from "./progress.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "circuit-serpent:guest:v1", settingsKey = "circuit-serpent:settings:v1";
let progress = emptyState(), selectedMode = "circuit", identityLoading = false, resetting = false, runOwned = true, platformPaused = false, savePending = Promise.resolve(),
 countdown = 0, menuResume = false;
let saves, scores, menu, rankings, toastTimer, announcementTimer, recordToBeat = 0;
let selectedSignal = parseSignal(location.hash) || dailySignal(), runSignal = null, resultCard = null, captureCard = false, targetBeaten = false;
selectedMode = selectedSignal.mode;
let identityResolved = false, preserveInitialGuest = false, pendingStart = null;
export const audio = new Synth(), renderer = new Renderer($("game"));
let preferences = { sound: true, music: true, reduced: matchMedia("(prefers-reduced-motion: reduce)").matches };
try {
  const value = JSON.parse(localStorage.getItem(guestKey));
  if (validState(value)) progress = normalize(value);
  const prefs = JSON.parse(localStorage.getItem(settingsKey));
  for (const k of Object.keys(preferences)) if (typeof prefs?.[k] === "boolean") preferences[k] = prefs[k];
} catch {
}
const seed = structuredClone(progress);
audio.enabled = preferences.sound;
audio.music = preferences.music;
renderer.reduced = preferences.reduced;
export const game = new Game(onEvent);
const active = () => game.status === "playing" && !countdown && !platformPaused && !identityLoading && !resetting && !$("panel").open && !document.hidden && true;
const analytics = createGameAnalytics({ gameId: "circuit-serpent", isPlaying: () => active() && !game.guideHold, mode: () => game.mode });
void analytics.ready.then(() => {
  const privacy = document.querySelector("[data-arcade-analytics]");
  if (privacy && $("panel").open) $("panel").append(privacy);
});
const inRun = () => ["playing", "paused", "upgrade"].includes(game.status);
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("visible"), 3e3);
}
function announce(message) {
  $("announcement").textContent = message;
  $("announcement").classList.add("visible");
  clearTimeout(announcementTimer);
  announcementTimer = setTimeout(() => $("announcement").classList.remove("visible"), 3200);
}
function capture() {
  if (!identityLoading && !resetting && runOwned) void scores?.checkpoint({ immediate: true });
}
function sample() {
  const records = { ...progress.records };
  if (game.status !== "idle") {
    records[game.mode] = Math.max(records[game.mode], game.score);
    records.sectors = Math.max(records.sectors, game.cleared);
  }
  return records;
}
function persist() {
  if (identityLoading || resetting || !runOwned) return;
  progress.records = sample();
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
function onEvent(type, detail) {
  audio.play(type, detail);
  renderer.effect(type, detail);
  if (type === "last_chance") {
    progress.run = game.checkpoint();
    persist();
    announce("SECOND LIFE · YOUR GHOST HAS 2 SECONDS TO SAVE YOU");
  }
  if (type === "revive") {
    analytics.track("serpent_revive", { mode: game.mode });
    announce("SECOND LIFE · BACK FROM THE DEAD · KEEP MOVING");
  }
  if (type === "first_hunt") {
    analytics.track("serpent_first_hunt", { mode: game.mode });
    announce("THAT WAS YOUR TAIL. NOW GO FIND THE EXIT.");
  }
  if (type === "encounter") analytics.track("serpent_encounter", { mode: game.mode, encounter: detail.encounter });
  if (type === "return") announce(`OUROBOROS · +${detail.segments} TAIL CAPACITY · KEEP GROWING`);
  if (type === "conduct") announce("CONDUCTOR · BLUE RIVAL TRAILS ARE SAFE FOR 3 SECONDS");
  if (type === "reflect") announce("REFRACTION · GHOST REDIRECTED · +1 SECOND");
  if (type === "remix") announce("THE REMIXER SAMPLED YOUR LINE · DODGE THE AMBER TILES");
  if (type === "blackout") announce("BLACKOUT · TRUST THE LIGHT");
  if (type === "power_restored") announce("POWER RESTORED");
  if (type === "sector") {
    progress.run = game.checkpoint();
    persist();
    audio.sector = game.sector;
    announce(`SECTOR ${String(game.sector).padStart(2, "0")} · ${SECTORS[(game.sector - 1) % 8].name.toUpperCase()}`);
  }
  if (type === "pickup") audio.combo = game.combo;
  if (type === "echo") {
    analytics.track("serpent_echo", { mode: game.mode });
    announce("SHEDSKIN · YOUR TAIL IS ALIVE · GO MAKE TROUBLE");
  }
  if (type === "phase") analytics.track("serpent_phase", { mode: game.mode });
  if (type === "overdrive" || type === "loop") analytics.track("serpent_" + type, { mode: game.mode });
  if (type === "contract") analytics.track("serpent_contract", { mode: game.mode, contract: detail.id });
  if (type === "kill" && detail.warden) analytics.track("serpent_warden", { mode: game.mode });
  if (type === "kill") announce(detail.ghost ? "GHOST KILL · EVEN YOUR PAST IS DANGEROUS" : detail.warden ? "WARDEN BROKEN · THE GRID IS YOURS" : detail.trapped ? "RIVAL TRAPPED · +" + detail.points : "RIVAL DEREZZED · +" + detail.points);
  if (type === "armor") announce(`WARDEN ARMOR BROKEN · ${detail.armor ? "KEEP HUNTING" : "ONE MORE HIT"}`);
  if (type === "charged") announce("OVERDRIVE READY · PRESS F OR TAP ϟ");
  if (type === "overdrive") announce("OVERDRIVE · FREE PHASES · SLOW RIVALS · GO!");
  if (type === "loop") announce(`LOOP CAPTURE · ${detail.cells.length} CELLS HARVESTED`);
  if (type === "rush") announce("FLUX RUSH · GOLDEN SPARKS VANISH IN 9s");
  if (type === "wave") announce("INCOMING RIDER · WATCH THE SPAWN RING");
  if (type === "contract") announce("CONTRACT COMPLETE · GHOST SHELL + 25 CHARGE");
  if (type === "gate") announce("EXIT OPEN · FOLLOW THE GREEN PORTAL ↗");
  if (type === "shield") announce("GHOST SHELL SAVED YOU · KEEP MOVING");
  if (type === "powerup") announce("GHOST SHELL · ONE TRAIL HIT PROTECTED");
  if (type === "clear") {
    capture();
    progress.records = sample();
    analytics.track("serpent_sector_complete", { mode: game.mode, sector: game.sector });
    if (game.status === "won") {
      progress.run = null;
      persist();
      analytics.end("completed", game.score);
      result();
    } else {
      persist();
      upgrades();
    }
  }
  if (type === "death") {
    capture();
    progress.run = null;
    persist();
    analytics.end("lost", game.score);
    result();
  }
  syncUI();
}
function syncUI() {
  const title = game.status === "idle";
  document.body.dataset.screen = title ? "title" : "game";
  document.body.classList.toggle("platform-open", platformPaused);
  $("title").hidden = !title;
  $("pause").hidden = title || ["dead", "won", "upgrade"].includes(game.status);
  $("touch").hidden = title || !["playing", "paused"].includes(game.status) || !matchMedia("(pointer: coarse), (max-width: 640px)").matches;
  $("resume-checkpoint").hidden = !progress.run;
  $("resume-checkpoint").textContent = progress.run ? `Resume ${progress.run.mode} · sector ${String(progress.run.sector).padStart(2, "0")} →` : "";
  $("sector-label").textContent = title ? "THE GRID IS YOURS" : `${game.mode.toUpperCase()} / SECTOR ${String(game.sector).padStart(2, "0")}${game.mode === "circuit" ? " OF 08" : ""}`;
  $("sector-name").textContent = title ? "Circuit Serpent" : SECTORS[(game.sector - 1) % 8].name;
  $("sound").textContent = preferences.sound ? "♫" : "♩";
  $("sound").setAttribute("aria-pressed", String(preferences.sound));
  $("sound").setAttribute("aria-label", preferences.sound ? "Mute sound" : "Enable sound");
  for (const button of document.querySelectorAll("[data-mode]")) button.setAttribute("aria-pressed", String(button.dataset.mode === selectedMode));
  $("mix-name").textContent = mixName(selectedSignal.seed);
  $("mix-context").textContent = selectedSignal.source === "daily" ? `DAILY MIX · ${selectedSignal.day} UTC` : selectedSignal.source === "shared" ? `FRIEND’S MIX · BEAT ${selectedSignal.target.toLocaleString()} PTS` : "FRESH MIX · YOUR NEXT OBSESSION";
  $("daily-mix").setAttribute("aria-pressed", String(selectedSignal.source === "daily"));
  hud();
}
function hud() {
  const title = game.status === "idle";
  $("score").textContent = String(title ? 0 : game.score).padStart(6, "0");
  $("best").textContent = String(progress.records[title ? selectedMode : game.mode]).padStart(6, "0");
  $("objective-label").textContent = title ? "COLLECT ENERGY. OPEN THE EXIT." : game.gateOpen ? "EXIT OPEN · KEEP GOING OR ESCAPE" : "COLLECT FLUX TO OPEN THE EXIT";
  const warden = !title && game.bots.find((b) => b.alive && b.warden);
  $("objective-value").textContent = title ? "" : game.gateOpen ? "EXIT OPEN" : warden && game.flux >= game.target ? "BREAK THE WARDEN" : `${Math.min(game.flux,
 game.target)} / ${game.target} FLUX${warden ? " + WARDEN" : ""}`;
  $("combo").textContent = "×" + (title ? 1 : game.combo);
  $("combo-fill").style.width = (title ? 0 : game.chainLeft / (5 + game.count("resonance") * 3) * 100) + "%";
  $("combo-wrap").classList.toggle("quiet", title || game.combo <= 1);
  const ready = active() && game.canPhase;
  $("phase").disabled = !ready;
  $("phase").classList.toggle("ready", ready);
  $("phase-label").textContent = title ? "" : game.cooldown > 0 ? `${game.cooldown.toFixed(1)}s` : game.player.length <= game.phaseCost + 3 ? "GROW TAIL" : "READY";
  $("phase-hint").textContent = title ? "SPACE / TAP · BURN TAIL" : `${game.player.length} SEGMENTS · COST ${game.phaseCost}`;
  $("phase-fill").style.width = title ? "0%" : Math.max(0, 1 - game.cooldown / 4.5) * 100 + "%";
  $("shed").disabled = !active() || !game.canShed;
  $("shed").classList.toggle("ready", !title && game.canShed);
  $("shed").classList.toggle("engaged", !!game.echo && !title);
  $("shed-label").textContent = !title && game.echo ? `${Math.max(...game.echoes.map((e) => e.left)).toFixed(1)}s` : !title && game.canShed ? "READY" : title ? "" : `${game.player.length}/20`;
  $("shed-hint").textContent = title ? "X / TAP · YOUR TAIL COMES ALIVE" : game.echo ? "FRIENDLY · CROSS ITS TRAIL" : game.canShed ? "KEEP 10 SEGMENTS · RELEASE THE REST" : `${game.player.length}/20 SEGMENTS TO AWAKEN`;
  $("shed-fill").style.width = (title ? 0 : game.echo ? game.echo.left / 9 * 100 : Math.min(100, game.player.length / 20 * 100)) + "%";
  $("signal-live").hidden = title || !runSignal;
  if (!title && runSignal) $("signal-live").textContent = `${runSignal.source === "daily" ? "DAILY MIX" : "MIX"} / ${mixName(runSignal.seed)}${runSignal.target ? targetBeaten ? " · TARGET BEATEN ✓" : ` · BEAT ${runSignal.target.toLocaleString()}` : ""}`;
  const driven = !title && game.overdriveLeft > 0;
  $("overdrive").disabled = !active() || !game.canOverdrive;
  $("overdrive").classList.toggle("ready", !title && game.canOverdrive);
  $("overdrive").classList.toggle("engaged", driven);
  $("drive-label").textContent = driven ? `${game.overdriveLeft.toFixed(1)}s` : !title && game.canOverdrive ? "READY" : `${Math.floor(game.charge || 0)}%`;
  $("drive-hint").textContent = title ? "F / TAP · CHARGE THE DROP" : driven ? "FREE PHASE · RIVALS SLOWED" : game.canOverdrive ? "7 SECONDS · FREE PHASES" : `${Math.floor(game.charge)}% · FLUX + CLOSE CALLS`;
  $("drive-fill").style.width = (title ? 0 : driven ? game.overdriveLeft / 7 * 100 : game.charge) + "%";
  for (const [id, label, hint, name, key] of [["phase", "phase-label", "phase-hint", "Phase", "Space"], ["shed", "shed-label", "shed-hint", "Shedskin",
 "X"], ["overdrive", "drive-label", "drive-hint", "Overdrive", "F"]]) {
    const description = `${name} (${key}): ${$(label).textContent}. ${$(hint).textContent}`;
    $(id).setAttribute("aria-label", description);
    $(id).title = description;
  }
  $("contract-label").textContent = title ? "BONUS CONTRACTS" : `${game.contract.done ? "✓ COMPLETE" : "SIDE CONTRACT"} · ${game.contract.name.toUpperCase()}`;
  $("contract-text").textContent = title ? "Take a risk. Earn a ghost shell." : game.contract.done ? "Ghost shell equipped · +25 charge earned" : `${game.contract.text} · ${game.contract.progress}/${game.contract.goal}`;
  $("coach").textContent = title ? "Collect flux and skim rivals to charge Overdrive." : game.rushLeft > 0 ? `GOLD RUSH · ${Math.ceil(game.rushLeft)}s left · follow the gold sparks` : warden ? `WARDEN · ${warden.armor} armor · phase its head or capture it in a loop` : game.canShed ? "X · Shed your tail into a friendly ghost that hunts rivals for 9 seconds." : game.time < 8 && game.sector === 1 ? "Grow to 20 segments. Press X. Give your tail a second life." : game.shield ? "◇ GHOST SHELL · one trail hit protected · walls still hurt" : "Near misses charge Overdrive. Walls are always solid.";
  const guide = !title && game.guide !== "done" && !game.lastChance && !["dead", "won", "upgrade"].includes(game.status);
  $("guide").hidden = !guide;
  $("guide").classList.toggle("waiting", !!game.guideHold);
  if (guide) {
    $("guide-step").textContent = game.guide === "grow" ? "01 / GROW YOUR FUTURE" : game.guide === "shed" ? "02 / WAKE THE DEAD" : "03 / WATCH YOUR BACK";
    $("guide-text").textContent = game.guide === "grow" ? "You are lime. Follow the four green sparks. Turn with arrows, WASD or a swipe." : game.guide === "shed" ? "Your tail is ready. The grid is waiting for you." : "Violet is friendly. Your ghost hunts rivals. Turn before the edge!";
    $("guide-shed").hidden = !game.guideHold;
    $("guide-shed").disabled = !active();
  }
  $("last-chance").hidden = title || !game.lastChance;
  if (game.lastChance) $("last-chance").textContent = `SECOND LIFE / ${game.lastChance.left.toFixed(1)}s · GHOST KILL TO RETURN`;
  $("encounter-status").hidden = title || game.encounter === "open";
  if (!title) $("encounter-status").textContent = game.encounter === "mirror" ? "MIRROR CATHEDRAL / slash gates bend ghosts · +1s" : game.encounter === "blackout" ? game.blackoutWarning ? "BLACKOUT INCOMING / trails and walls stay visible" : game.blackout ? "BLACKOUT / follow the light" : "POWER ONLINE / next blackout approaching" : game.remix ? game.time < game.remix.fires ? `REMIX IN ${(game.remix.fires - game.time).toFixed(1)}s / leave amber tiles` : "REMIX LIVE / phase through or avoid red tiles" : "THE REMIXER / your recent route becomes its attack";
  const evolutions = !title ? game.upgrades.filter((id) => ["hydra", "ouroboros", "conductor", "second-life"].includes(id)) : [];
  $("evolution-build").hidden = !evolutions.length;
  $("evolution-build").textContent = evolutions.map((id) => UPGRADES.find((u) => u.id === id).name + (id === "second-life" && game.secondLifeUsed ? " · SPENT" : "")).join(" + ");
  audio.ghosts = game.echoes?.length || 0;
  document.body.classList.toggle("overdriven", driven);
}
function countdownStart(quick = false) {
  countdown = quick ? 0.8 : 2.4;
  $("countdown").hidden = false;
  $("countdown").textContent = quick ? "GO" : "3";
}
export function start(resume = false) {
  if (identityLoading && !identityResolved && !resetting && !platformPaused) {
    pendingStart = resume;
    audio.unlock();
    return false;
  }
  if (identityLoading || resetting || platformPaused) {
    toast("Account is changing. One moment…");
    return false;
  }
  const saved = resume ? progress.run : null;
  const quick = ["dead", "won"].includes(game.status);
  if (inRun()) {
    capture();
    analytics.end("quit", game.score);
  }
  runOwned = true;
  $("panel").close();
  audio.unlock();
  audio.combo = 1;
  recordToBeat = progress.records[saved?.mode || selectedMode];
  runSignal = saved ? null : { ...selectedSignal, mode: selectedMode };
  resultCard = null;
  captureCard = false;
  targetBeaten = false;
  game.start(saved || { mode: selectedMode, seed: runSignal.seed });
  selectedMode = game.mode;
  if (saved && selectedSignal.mode !== selectedMode) selectedSignal = freshSignal(selectedMode);
  if (!saved) {
    analytics.start(game.mode);
    analytics.track("serpent_signal_start", { mode: game.mode, source: runSignal.source });
  }
  countdownStart(quick);
  document.activeElement?.blur();
  syncUI();
  return true;
}
function openPanel(html) {
  $("run-details").hidden = true;
  $("panel-body").innerHTML = html;
  $("panel-body").querySelector("h2").id = "panel-title";
  const privacy = document.querySelector("[data-arcade-analytics]");
  if (privacy) $("panel").append(privacy);
  if (!$("panel").open) $("panel").showModal();
  game.turns = [];
  audio.setActive(false);
}
$("panel").addEventListener("close", () => {
  if (!$("panel").open) {
    const privacy = $("panel").querySelector("[data-arcade-analytics]");
    if (privacy) document.body.append(privacy);
  }
});
function closePanel() {
  if (platformPaused || identityLoading || resetting) return;
  $("panel").close();
  if (game.status === "paused") {
    game.status = "playing";
    countdownStart();
  }
  document.activeElement?.blur();
  syncUI();
}
function quit() {
  capture();
  if (inRun()) analytics.end("quit", game.score);
  persist();
  game.status = "idle";
  runSignal = null;
  resultCard = null;
  captureCard = false;
  countdown = 0;
  $("countdown").hidden = true;
  $("panel").close();
  syncUI();
}
function pause() {
  if (platformPaused || identityLoading || resetting) return;
  if (game.status === "paused") {
    closePanel();
    return;
  }
  if (game.status !== "playing") return;
  game.status = "paused";
  game.turns = [];
  capture();
  persist();
  openPanel('<div class="panel-kicker">SIGNAL ON HOLD</div><h2>Catch your breath.</h2><p>The grid can wait. Your next turn is right where you left it.</p><div class="dialog-actions"><button id="resume" class="primary">BACK TO THE GRID ↗</button><button id="restart" class="secondary">New run</button><button id="exit" class="secondary">Title screen</button></div><p class="tip">Leaving saves your sector entry. Reloading restarts this sector, with your earned records kept.</p>');
  const controls = document.createElement("div");
  controls.className = "pause-tools";
  controls.innerHTML = '<button id="pause-settings" class="secondary">Settings</button><button id="pause-help" class="secondary">Controls</button><button id="pause-fullscreen" class="secondary">Fullscreen</button><button id="pause-account" class="secondary">Account & arcade</button>';
  $("panel-body").append(controls);
  $("run-details").hidden = false;
  $("pause-settings").onclick = settings;
  $("pause-help").onclick = help;
  $("pause-fullscreen").onclick = () => $("fullscreen").click();
  $("pause-account").onclick = () => {
    if (menu) menu.open();
    else location.assign("/?game=circuit-serpent#account");
  };
  $("resume").onclick = closePanel;
  $("restart").onclick = () => start();
  $("exit").onclick = quit;
  syncUI();
}
function help() {
  if (game.status === "playing") game.status = "paused";
  openPanel('<div class="panel-kicker">A QUICK TRANSMISSION</div><h2>Your tail. Your rules.</h2><div class="rules"><div><kbd>ARROWS / WASD</kbd><b>Find your line</b><p>Move automatically. Turn at right angles. Collect flux to grow and chain up to ×8 points. Avoid walls and trails. No instant U-turns.</p></div><div><kbd>SPACE / SHIFT</kbd><b>Phase through danger</b><p>Burn four tail segments to cross trails for a moment. Ram rival heads. Your drive recharges in 4.5 seconds. Walls always hurt.</p></div><div><span class="flux-icon">⟳</span><b>Close the circuit</b><p>Make a loop with your tail, then phase into it. Everything inside is harvested: collect flux and destroy trapped rivals, even armored Wardens.</p></div><div><kbd>X / TAP ◌</kbd><b>Your tail gets a second life</b><p>Grow to 20 segments, then SHEDSKIN. Keep 10 segments and unleash the rest as a friendly ghost rider for nine seconds. It hunts rival heads and crosses all trails. Cross its dotted violet trail safely. One hit per rival; Wardens lose one armor plate.</p></div><div><kbd>EVOLVE BETWEEN SECTORS</kbd><b>Build your afterlife</b><p>Hydra splits three ghosts. Ouroboros ghosts return in their final three seconds: catch them to regrow. Conductor ghost kills turn nearby rival trails blue and safe for three seconds. Second Life gives your ghosts two seconds to kill after you crash and resurrect you, once per run.</p></div><div><kbd>READ THE ARENA</kbd><b>The grid changes its rules</b><p>Mirror Cathedral slash gates re' +
'direct friendly ghosts and add a second of life once per gate. Blackout dims scenery while walls and trails remain lit. The Remixer marks your recent route in amber for two seconds, then turns it into a red attack. Avoid it or phase through.</p></div><div><kbd>F / TAP ϟ</kbd><b>Drop into Overdrive</b><p>Flux, kills and close calls charge the meter. Activate it for seven seconds of free phases, wider pickup reach and slower rivals. You still need to dodge or phase!</p></div><div><span class="flux-icon">◆</span><b>Chase the golden rush</b><p>Golden sparks appear in timed lines. Finish a side contract for a ghost shell and extra charge. Reinforcements always announce their spawn.</p></div><div><span class="flux-icon">◇</span><b>Break the Warden</b><p>Sectors four and eight guard their exits. Hit the Warden head with three separate phases, trap it against a trail, or capture it in a loop.</p></div></div><p class="tip">Touch: swipe / D-pad and tap abilities. Gamepad: A phase, B Overdrive, X Shedskin, Start pause. Daily mixes reset at midnight UTC. Share a fresh run to challenge friends on the same starting seed. P / Escape pauses. M mutes. R retries after a crash.</p><div class="dialog-actions"><button id="got-it" class="primary">GOT IT. LET’S GLOW. ↗</button></div>');
  $("got-it").onclick = closePanel;
}
function upgrades() {
  openPanel(`<div class="panel-kicker">SECTOR ${String(game.sector).padStart(2, "0")} CLEARED${game.contract.done ? " · CONTRACT COMPLETE" : ""}</div><h2>A little more dangerous.</h2><p>Choose your next upgrade. Stack Shedskin evolutions into your own ghost build. Your loadout lasts for this run.</p><div class="loadout">${game.upgrades.length ? [...new Set(game.upgrades)].map((id) => {

    const u = UPGRADES.find((u2) => u2.id === id);
    return `<span>${u.icon} ${u.tag} ${game.count(id) > 1 ? "×" + game.count(id) : ""}</span>`;
  }).join("") : "<span>YOUR BUILD STARTS HERE</span>"}</div><div class="upgrade-list">${game.choices.map((u) => `<button class="upgrade" data-upgrade="${u.id}"><span class="glyph" aria-hidden="true">${u.icon}</span><small>${u.tag}</small><b>${u.name}</b><p>${u.text}</p></button>`).join("")}</div><p class="record">${game.score.toLocaleString()} POINTS · NEXT: SECTOR ${String(Math.min(99,
 game.sector + 1)).padStart(2, "0")}${(game.sector + 1) % 4 === 0 ? " · WARDEN INCOMING" : ""}</p>`);
  for (const button of document.querySelectorAll("[data-upgrade]")) button.onclick = () => {
    if (platformPaused || identityLoading || resetting) return;
    capture();
    const id = button.dataset.upgrade;
    if (game.choose(id)) {
      analytics.track("serpent_upgrade", { mode: game.mode, upgrade: id });
      $("panel").close();
      audio.unlock();
      countdownStart();
      syncUI();
    }
  };
}
function result() {
  countdown = 0;
  $("countdown").hidden = true;
  const won = game.status === "won";
  const reason = won ? "Eight sectors. Two Wardens. One unbroken signal. You made it out." : game.reason === "remix" ? "The Remixer replayed your line. Leave amber warning tiles before they turn red, or phase through the replay." : game.reason === "wall" ? "The walls always win. Turn earlier, and save your dash for trails." : game.charge >= 100 ? "Your Overdrive was ready. Press F next time for free phases and slower rivals." : game.cooldown <= 0 && game.player.length > game.phaseCost + 3 ? "Your phase was ready. A tap of Space could have cut through that trail." : "A trail caught you while your escape options were low. Collect flux and leave more room to turn.";
  openPanel(`<div class="panel-kicker">${won ? "TRANSMISSION COMPLETE" : "SIGNAL LOST · TRY A NEW LINE"}</div><h2>${won ? "You broke the circuit." : "One more run?"}</h2><p>${reason}</p><div class="result-score">${game.score.toLocaleString()}<span style="font-size:12px;letter-spacing:1px"> PTS</span></div><div class="result-details"><div><small>SECTORS CLEARED</small><b>${game.cleared}</b></div><div><small>RIVALS DEREZZED</small><b>${game.kills}</b></div><div><small>ENERGY COLLECTED</small><b>${game.totalFlux}</b></div></div><div class="dialog-actions"><button id="again" class="primary">${won ? "RUN IT BACK" : "BACK IN THE GRID"} ↗</button><button id="result-home" class="secondary">Title screen</button></div><p class="record">YOUR ${game.mode.toUpperCase()} BEST · ${progress.records[game.mode].toLocaleString()}</p>`);
  $("again").onclick = () => start();
  $("result-home").onclick = quit;
  const persona = runPersona(game.stats, game.totalFlux);
  const identity = document.createElement("div");
  identity.className = "run-persona";
  const title = document.createElement("strong");
  title.textContent = persona.name;
  const line = document.createElement("span");
  line.textContent = persona.line;
  identity.append(title, line);
  $("panel-body").querySelector(".result-score").after(identity);
  const mix = document.createElement("p");
  mix.className = "tip";
  mix.textContent = runSignal ? `${mixName(runSignal.seed)}${runSignal.target ? ` · ${game.score > runSignal.target ? "TARGET BEATEN" : "TARGET"} ${runSignal.target.toLocaleString()}` : " · Same mix on every rematch."}` : "Resumed checkpoint · start a fresh mix to create a score challenge.";
  $("panel-body").append(mix);
  const share = document.createElement("div");
  share.className = "share-actions";
  share.innerHTML = `<button id="share-challenge" class="secondary">${runSignal ? "Challenge a friend ↗" : "Share game ↗"}</button><button id="save-card" class="secondary" disabled>Save run card ↓</button><input id="challenge-link" aria-label="Challenge link — copy to share" readonly hidden>`;
  $("panel-body").append(share);
  const link = challengeURL(runSignal, game.score), shareText = runSignal ? `I scored ${game.score.toLocaleString()} in Circuit Serpent. Same mix. Beat my score.` : "Your tail gets a second life. Play Circuit Serpent.";
  $("share-challenge").onclick = async () => {
    try {
      if (navigator.share) await navigator.share({ title: "Circuit Serpent", text: shareText, url: link });
      else {
        await navigator.clipboard.writeText(link);
        toast("Challenge link copied. Send it to your rival.");
      }
      analytics.track("feature_used", { feature: "challenge_shared" });
    } catch (error) {
      if (error.name === "AbortError") return;
      const input = $("challenge-link");
      if (input) {
        input.hidden = false;
        input.value = link;
        input.focus();
        input.select();
        toast("Copy this link to challenge a friend.");
      }
    }
  };
  $("save-card").onclick = async () => {
    if (!resultCard) return;
    try {
      await downloadCard(resultCard);
      analytics.track("feature_used", { feature: "challenge_shared" });
      toast("Run card saved. Pair it with your challenge link.");
    } catch {
      toast("Could not create a card in this browser. You can still share the link.");
    }
  };
  captureCard = true;
  const stats = document.createElement("div");
  stats.className = "run-highlights";
  if (game.score > recordToBeat) {
    const badge = document.createElement("div");
    badge.className = "record-banner";
    badge.textContent = `NEW PERSONAL BEST · +${(game.score - recordToBeat).toLocaleString()} POINTS`;
    $("panel-body").querySelector(".result-score").before(badge);
  }
  stats.innerHTML = `<span>×${game.stats.bestCombo}<small>BEST COMBO</small></span><span>${game.stats.loops}<small>LOOP CAPTURES</small></span><span>${game.stats.closeCalls}<small>CLOSE CALLS</small></span><span>${game.stats.echoKills}<small>GHOST KILLS</small></span>`;
  $("panel-body").insertBefore(stats, $("panel-body").querySelector(".dialog-actions"));
  const retry = document.createElement("p");
  retry.className = "tip";
  retry.textContent = runSignal ? "R to rematch this mix · your rival gets the same starting conditions." : "R to start a fresh mix.";
  $("panel-body").append(retry);
}
function savePreferences() {
  try {
    localStorage.setItem(settingsKey, JSON.stringify(preferences));
  } catch {
  }
  audio.music = preferences.music;
  renderer.reduced = preferences.reduced;
  audio.setEnabled(preferences.sound);
  syncUI();
}
function settings() {
  if (platformPaused || identityLoading || resetting) return;
  if (game.status === "playing") game.status = "paused";
  if (["upgrade", "won", "dead"].includes(game.status)) return;
  openPanel(`<div class="panel-kicker">TUNE YOUR SIGNAL</div><h2>Make it your frequency.</h2><label class="setting"><span>Sound<small>Original synthesized effects and music</small></span><input id="pref-sound" type="checkbox" ${preferences.sound ? "checked" : ""}></label><label class="setting"><span>Techno soundtrack<small>Keep effects even when the music is off</small></span><input id="pref-music" type="checkbox" ${preferences.music ? "checked" : ""}></label><label class="setting"><span>Reduced motion<small>Less glow, fewer particles, no screen shake</small></span><input id="pref-reduced" type="checkbox" ${preferences.reduced ? "checked" : ""}></label><div class="dialog-actions"><button id="settings-done" class="primary">ALL TUNED UP ↗</button></div>`);
  for (const name of ["sound", "music", "reduced"]) $("pref-" + name).onchange = (event) => {
    preferences[name] = event.target.checked;
    savePreferences();
  };
  $("settings-done").onclick = closePanel;
  analytics.track("feature_used", { feature: "settings" });
}
function steer(direction) {
  if (active() || countdown && game.status === "playing" && !platformPaused && !$("panel").open) game.queue(worldDirection(direction, innerWidth,
 innerHeight));
}
function shed() {
  if (active()) {
    audio.unlock();
    if (!game.shed()) toast(game.echo ? "Your ghost is still hunting." : "Grow to 20 segments to awaken your tail.");
  }
}
function phase() {
  if (active()) {
    audio.unlock();
    if (!game.phase()) toast(game.cooldown > 0 ? "Phase drive is recharging." : "Collect energy to grow more tail.");
  }
}
function overdrive() {
  if (active()) {
    audio.unlock();
    game.overdrive();
  }
}
const keyDirections = { ArrowRight: 0, KeyD: 0, ArrowDown: 1, KeyS: 1, ArrowLeft: 2, KeyA: 2, ArrowUp: 3, KeyW: 3 };
document.addEventListener("keydown", (event) => {
  if (platformPaused || identityLoading || resetting || event.target?.closest("input,textarea,select") || event.ctrlKey || event.metaKey || event.altKey) return;
  if (event.code === "KeyR" && !event.repeat && ["dead", "won"].includes(game.status)) {
    event.preventDefault();
    start();
    return;
  }
  if ($("panel").open) return;
  if (event.code in keyDirections) {
    if (game.status !== "idle") event.preventDefault();
    if (!event.repeat) steer(keyDirections[event.code]);
  }
  if (["Space", "ShiftLeft", "ShiftRight"].includes(event.code) && game.status === "playing") {
    event.preventDefault();
    if (!event.repeat) phase();
  }
  if (event.code === "KeyX" && !event.repeat && game.status === "playing") {
    event.preventDefault();
    shed();
  }
  if (event.code === "KeyF" && !event.repeat && game.status === "playing") {
    event.preventDefault();
    overdrive();
  }
  if (event.code === "Enter" && !event.repeat && game.status === "idle" && event.target === document.body) {
    event.preventDefault();
    start();
  }
  if (["Escape", "KeyP"].includes(event.code) && !event.repeat) {
    event.preventDefault();
    pause();
  }
  if (event.code === "KeyM" && !event.repeat) {
    preferences.sound = !preferences.sound;
    savePreferences();
  }
});
$("panel").addEventListener("cancel", (event) => {
  event.preventDefault();
  if (["upgrade", "won", "dead"].includes(game.status)) return;
  closePanel();
});
for (const button of document.querySelectorAll("[data-dir]")) button.addEventListener("pointerdown", (e) => {
  e.preventDefault();
  steer(Number(button.dataset.dir));
});
let swipe = null;
$("game").addEventListener("pointerdown", (event) => {
  if (!active() && !countdown) return;
  swipe = { x: event.clientX, y: event.clientY, id: event.pointerId };
  $("game").setPointerCapture(event.pointerId);
});
$("game").addEventListener("pointermove", (event) => {
  if (!swipe || event.pointerId !== swipe.id) return;
  const dx = event.clientX - swipe.x, dy = event.clientY - swipe.y;
  if (Math.hypot(dx, dy) < 15) return;
  steer(Math.abs(dx) > Math.abs(dy) ? dx > 0 ? 0 : 2 : dy > 0 ? 1 : 3);
  swipe.x = event.clientX;
  swipe.y = event.clientY;
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) $("game").addEventListener(type, () => {
  swipe = null;
});
let previousPad = {};
function gamepad() {
  const pad = navigator.getGamepads?.()?.[0];
  if (!pad) {
    previousPad = {};
    return;
  }
  const buttons = pad.buttons, down = (i) => !!buttons[i]?.pressed;
  const direction = down(12) || pad.axes[1] < -0.55 ? 3 : down(13) || pad.axes[1] > 0.55 ? 1 : down(14) || pad.axes[0] < -0.55 ? 2 : down(15) || pad.axes[0] > 0.55 ? 0 : null;
  if (direction !== null && direction !== previousPad.direction) steer(direction);
  if (down(0) && !previousPad.phase) phase();
  if (down(9) && !previousPad.pause) {
    if ($("panel").open && game.status === "paused") closePanel();
    else if (!$("panel").open) pause();
  }
  if (down(1) && !previousPad.overdrive) overdrive();
  if (down(2) && !previousPad.shed) shed();
  previousPad = { shed: down(2), direction, phase: down(0), pause: down(9), overdrive: down(1) };
}
function lostFocus() {
  swipe = null;
  game.turns = [];
  if (game.status === "playing" && !platformPaused) pause();
  audio.setActive(false);
}
window.addEventListener("blur", lostFocus);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) lostFocus();
});
let wasPortrait = portrait(innerWidth, innerHeight);
window.addEventListener("resize", () => {
  const next = portrait(innerWidth, innerHeight);
  if (next !== wasPortrait) {
    swipe = null;
    game.turns = [];
    if (game.status === "playing") pause();
  }
  wasPortrait = next;
  syncUI();
});
$("start").onclick = () => start();
$("resume-checkpoint").onclick = () => start(true);
$("how").onclick = help;
$("settings").onclick = settings;
$("pause").onclick = pause;
$("phase").onclick = phase;
$("guide-shed").onclick = shed;
$("guide-skip").onclick = () => {
  if (active()) {
    game.dismissGuide();
    syncUI();
  }
};
$("overdrive").onclick = overdrive;
$("shed").onclick = shed;
$("game").addEventListener("webglcontextlost", () => {
  if (game.status === "playing") pause();
  toast("Graphics interrupted. Your run is paused.");
});
$("sound").onclick = () => {
  preferences.sound = !preferences.sound;
  savePreferences();
};
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("Fullscreen is unavailable in this browser.");
  }
};
document.addEventListener("fullscreenchange", () => {
  $("fullscreen").setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen");
});
function selectSignal(value) {
  selectedSignal = value;
  selectedMode = value.mode;
  history.replaceState(null, "", location.pathname + location.search);
  syncUI();
}
for (const button of document.querySelectorAll("[data-mode]")) button.onclick = () => {
  if (selectedMode !== button.dataset.mode) selectSignal(freshSignal(button.dataset.mode));
};
$("daily-mix").onclick = () => selectSignal(dailySignal());
$("shuffle-mix").onclick = () => selectSignal(freshSignal(selectedMode));
window.addEventListener("hashchange", () => {
  const signal = parseSignal(location.hash);
  if (signal && game.status === "idle") {
    selectedSignal = signal;
    selectedMode = signal.mode;
    syncUI();
  }
});
$("rankings").onclick = () => {
  if (rankings) {
    analytics.track("feature_used", { feature: "leaderboard" });
    void rankings.open("circuit-serpent", $("rankings"));
  } else toast("Rankings are unavailable right now. Your local best still saves.");
};
function applyProgress(value) {
  if (inRun()) analytics.end("quit", game.score);
  progress = validState(value) ? normalize(value) : emptyState();
  game.status = "idle";
  runSignal = null;
  resultCard = null;
  captureCard = false;
  game.score = 0;
  game.turns = [];
  runOwned = true;
  countdown = 0;
  $("countdown").hidden = true;
  $("panel").close();
  syncUI();
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "circuit-serpent", schemaVersion: 1, validate: validState, merge: mergeRecords, onIdentity(state) {

      if (state.loading) {
        preserveInitialGuest = !identityResolved && state.uid === null && game.status !== "idle";
        identityLoading = true;
        if (!preserveInitialGuest) {
          applyProgress(null);
          runOwned = false;
        }
      } else {
        identityLoading = false;
        if (preserveInitialGuest) {
          if (validState(state.snapshot)) progress = mergeRecords(progress, state.snapshot);
          runOwned = true;
          persist();
          syncUI();
        } else applyProgress(state.snapshot);
        preserveInitialGuest = false;
        identityResolved = true;
        if (pendingStart !== null) {
          const resume = pendingStart;
          pendingStart = null;
          start(resume);
        }
      }
    }, onApply: applyProgress });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting || !runOwned ? null : sample(), isPlaying: active });
    const openChange = (open) => {
      platformPaused = open;
      game.turns = [];
      swipe = null;
      if (open) {
        menuResume = game.status === "playing";
        if (menuResume) game.status = "paused";
        audio.setActive(false);
      } else if (menuResume && game.status === "paused" && !$("panel").open) {
        game.status = "playing";
        countdownStart();
      }
      if (!open) menuResume = false;
      syncUI();
    };
    menu = sdk.mountGameMenu({
      gameId: "circuit-serpent",
      title: "Circuit Serpent",
      accountApi: saves.auth,
      container: $("account-menu"),
      saves,
      saveHint: "Your sector checkpoint and records stay on this device. Sign in to carry them across devices.",
      progress: { reset: async () => {
        capture();
        await scores.checkpoint({ immediate: true });
        const uid = saves.uid, epoch = saves.epoch;
        resetting = true;
        game.turns = [];
        await savePending;
        if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
        await saves.reset();
        try {
          localStorage.removeItem(guestKey);
        } catch {
        }
      } },
      saveSummary: (s) => `Circuit ${s.records.circuit.toLocaleString()} · Endless ${s.records.endless.toLocaleString()}${s.run ? ` · sector ${s.run.sector} ready` : ""}`,
      formatAllTime: (r) => `Circuit ${(r.circuit || 0).toLocaleString()} · Endless ${(r.endless || 0).toLocaleString()} · ${r.sectors || 0} sectors`,
      saveDetails: "Resume at the start of your saved sector with its entry score and upgrades. Active trails restart. Account bests record during play.",
      resetDescription: "Clear this game’s checkpoint and resettable records. Signed-in account bests remain.",
      resetScope: () => saves.uid ? "Circuit Serpent progress in my account" : "Circuit Serpent guest progress on this device",
      resetContext: () => "Only Circuit Serpent progress resets. Account bests, audio settings and other games remain.",
      hasActiveRun: inRun,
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
    rankings = sdk.mountLeaderboards({ games: [{ id: "circuit-serpent", title: "Circuit Serpent", hostingPath: "/circuit-serpent/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(seed.run || Object.values(seed.records).some((v) => v > 0) ? seed : null);
  } catch {
    identityLoading = false;
    runOwned = true;
    if (saves) saves.blocked = true;
    syncUI();
  }
}
void connectPlatform();
syncUI();
analytics.loaded();
let lastTime = performance.now(), hudTime = 0;
function frame(now) {
  const dt = Math.min(0.05, Math.max(0, (now - lastTime) / 1e3));
  lastTime = now;
  gamepad();
  if (countdown && game.status === "playing" && !platformPaused && !identityLoading && !resetting && !$("panel").open && !document.hidden && true) {

    countdown = Math.max(0, countdown - dt);
    $("countdown").textContent = String(Math.ceil(countdown / 0.8));
    $("countdown").hidden = !countdown;
  }
  if (active()) {
    game.update(dt);
    if (runSignal?.target && !targetBeaten && game.score > runSignal.target) {
      targetBeaten = true;
      announce("TARGET BEATEN · NOW MAKE IT HARDER TO CATCH YOU");
    }
  }
  audio.setActive(active());
  audio.combo = game.combo || 1;
  audio.overdrive = game.overdriveLeft > 0;
  audio.tension = game.bots?.some((b) => b.alive && b.warden) || false;
  const title = game.status === "idle", visualDt = document.hidden ? 0 : dt;
  renderer.draw(title ? renderer.attract(renderer.reduced ? 4 : now / 1e3) : game, visualDt, title);
  if (captureCard && ["dead", "won"].includes(game.status)) {
    captureCard = false;
    try {
      resultCard = makeRunCard(game, runSignal, $("game"));
      $("save-card").disabled = false;
    } catch {
      toast("Run card unavailable. Your challenge link still works.");
    }
  }
  hudTime += dt;
  if (hudTime > 0.08) {
    hud();
    hudTime = 0;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ status: game.status, active: active(), countdown, mode: game.mode, sector: game.sector, score: game.score, flux: game.flux,
 head: game.player?.[0], phase: game.phaseLeft, tail: game.player?.length, time: game.time, charge: game.charge, overdrive: game.overdriveLeft,
 stats: game.stats, signal: runSignal ? { ...runSignal } : null, guide: game.guide, guideHold: game.guideHold, encounter: game.encounter, lastChance: game.lastChance,
 secondLifeUsed: game.secondLifeUsed, echoes: game.echoes?.length || 0, echo: game.echo ? { left: game.echo.left, head: game.echo.body[0] } : null,
 contract: game.contract, progress: structuredClone(progress), identityLoading, resetting, scoreState: scores?.state?.kind });
export { saves, scores };
