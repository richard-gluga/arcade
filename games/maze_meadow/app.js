import { mazeForRun, newRun, move, settle, route, step, collectStar, allStars, rewards, DIFFICULTIES } from "./maze.js";
import { emptyState, validState, upgradeState, mergeRecords, recordsFromState, REWARDS, challengeTimeLimit, torchTimeLimit, TORCH_FADE_MS, isCaught } from "./contract.js";
import { advanceChallenge, capture, PlayClock } from "./chase.js";
import { advanceNight, captureNight } from "./night.js";
import { MeadowRenderer, THEMES, paintWelcomeScene, paintBramble, paintShadowSprite } from "./art.js";
import { CHARACTERS, characterInfo, paintPortrait } from "./characters.js";
import { RecentTrail } from "./trail.js";
import { MeadowAudio } from "./audio.js";
import { collection, continuousPlay, nextLevel, CelebrationClock } from "./rewards.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "maze-meadow:guest:v1", compactCount = new Intl.NumberFormat("en", { notation: "compact",
 maximumFractionDigits: 1 });
let progress = emptyState(), invalidGuest = false;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const saved = JSON.parse(raw);
    if (validState(saved)) progress = upgradeState(saved);
    else invalidGuest = true;
  }
} catch {
  invalidGuest = true;
}
const guestSeed = structuredClone(progress), renderer = new MeadowRenderer($("board")), sound = new MeadowAudio(), recentTrail = new RecentTrail(progress.run?.mode);
const celebration = new CelebrationClock();
let idleMs = 0, autoHint = false, pickupUntil = 0, gameMenu = null;
const playClock = new PlayClock();
let challengeSaveIn = 1e3, challengeLabel = "";
let pointerPressed = false, suppressModalClick = false;
let maze = null, selected = "tiny", selectedCharacter = "fox", inGame = false, identityLoading = true, resetting = false, platformPaused = false,
 focused = document.hasFocus();
let saves = null, scores = null, rankings = null, savePending = Promise.resolve(), hint = [], held = null, repeatAt = 0, pointer = null, target = -1,
 lastMove = 0, priorFocus = null, panel = "";
const run = () => progress.run;
const friend = () => characterInfo(inGame ? run()?.character : selectedCharacter);
const portrait = (id, css = "result-friend") => `<canvas class="${css}" width="240" height="220" data-character-art="${id}" role="img" aria-label="${characterInfo(id).name} the ${characterInfo(id).animal}"></canvas>`;
$("character-options").innerHTML = Object.entries(CHARACTERS).map(([id, c]) => `<button type="button" data-character="${id}" class="character-choice" aria-pressed="${id === "fox"}" aria-label="${c.name} the ${c.animal}" style="--friend-color:${c.color}">${portrait(id,
 "choice-portrait")}<strong>${c.name}</strong><small>${c.animal}</small><span class="chosen-mark" aria-hidden="true">✓</span></button>`).join("");
function paintPortraits() {
  for (const canvas of document.querySelectorAll("canvas[data-character-art]")) if (canvas.dataset.painted !== canvas.dataset.characterArt) {

    paintPortrait(canvas, canvas.dataset.characterArt);
    canvas.dataset.painted = canvas.dataset.characterArt;
  }
}
function paintWelcome() {
  const canvas = $("welcome-scene");
  paintWelcomeScene(canvas, selectedCharacter);
  canvas.setAttribute("aria-label", `${characterInfo(selectedCharacter).name} the ${characterInfo(selectedCharacter).animal} explores a leafy meadow.`);
}
function updateBoardLabel() {
  if (!maze || !run()) return;
  const r = run(), c = characterInfo(r.character), x = r.position % maze.cols + 1, y = Math.floor(r.position / maze.cols) + 1;
  $("board").setAttribute("aria-label", `${c.name} the ${c.animal}: column ${x}, row ${y}, in a ${maze.cols} by ${maze.rows} maze. Picnic: column ${maze.cols}, row ${maze.rows}. ${r.stars ? r.stars.found.length + " of " + r.stars.spots.length + " stars found. " : ""}Arrow keys move. H gives a hint.`);
}
const motionPreference = matchMedia("(prefers-reduced-motion: reduce)");
const reducedMotion = () => sound.preferences.reduced || motionPreference.matches;
const foreground = () => !document.hidden && focused && true && !identityLoading && !resetting && !platformPaused;
const active = () => inGame && !!run() && !run().completed && !isCaught(run()) && !identityLoading && !resetting && !platformPaused && !$("modal").open && !document.hidden && focused && true;
const analytics = createGameAnalytics({ gameId: "maze-meadow", isPlaying: active, mode: () => run()?.mode || selected });
function clearInput() {
  idleMs = 0;
  celebration.last = null;
  held = null;
  pointer = null;
  target = -1;
  recentTrail.pause();
  playClock.pause();
  renderer.pause();
}
function announce(text) {
  $("announcement").textContent = text;
  $("board-message").textContent = text;
}
function syncAudio() {
  sound.sync(!document.hidden && focused && true && !platformPaused && !identityLoading && !resetting, $("modal").open || !inGame, inGame && !!run()?.night);
}
function updateChallengeHUD() {
  const n = run()?.night, c = run()?.challenge || n, hud = $("challenge-hud");
  hud.hidden = !inGame || !c;
  if (!c) return;
  const seconds = Math.ceil((n && n.remainingMs === 0 ? TORCH_FADE_MS - n.fadeMs : c.remainingMs) / 1e3), clock = `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2,
 "0")}`;
  const chasing = n?.creatures.some((creature) => creature.chaseMs > 0);
  const torch = n ? n.remainingMs > 0 ? `Torch ${clock}` : n.fadeMs < TORCH_FADE_MS ? `Fading ${clock}` : "Ember only" : "";
  const label = c.caught ? "Tagged! Try again" : run().completed ? "Picnic reached!" : n ? `${chasing ? "Run! · " : ""}${torch}` : c.hunter >= 0 ? "Bramble is chasing!" : `Bramble arrives in ${clock}`;
  if (label !== challengeLabel) {
    $("challenge-label").textContent = label;
    challengeLabel = label;
  }
  hud.dataset.state = c.caught ? "caught" : chasing || c.hunter >= 0 ? "chasing" : n && n.remainingMs === 0 ? "fading" : seconds <= 10 ? "warning" : "waiting";
  $("challenge-tip").textContent = n ? "Hold arrows to run · sprites tire after 8 seconds" : "Reach the picnic before you’re tagged";
  $("challenge-meter").style.width = `${(n ? n.remainingMs > 0 ? n.remainingMs / torchTimeLimit(run().level) : 1 - n.fadeMs / TORCH_FADE_MS : c.remainingMs / challengeTimeLimit(run().level)) * 100}%`;
}
function update() {
  const r = run(), playing = inGame && !$("modal").open && !platformPaused;
  $("game").classList.toggle("is-playing", inGame);
  $("game").dataset.mode = r?.mode || selected;
  document.body.classList.toggle("playing", playing);
  document.body.classList.toggle("reduced", reducedMotion());
  $("account-menu").hidden = playing;
  $("celebration").hidden = !inGame || celebration.run !== r || !r?.completed;
  document.body.classList.toggle("celebrating", !$("celebration").hidden);
  document.querySelector(".play-body").inert = !$("celebration").hidden;
  $("sticker-count").textContent = compactCount.format(collection(progress.records).picnics);
  $("album").setAttribute("aria-label", `Sticker book: ${collection(progress.records).picnics} stickers collected`);
  for (const button of document.querySelectorAll("[data-character]")) {
    const on = button.dataset.character === selectedCharacter;
    button.setAttribute("aria-pressed", String(on));
    button.disabled = identityLoading || resetting || platformPaused;
  }
  for (const button of document.querySelectorAll("button[data-mode]")) {
    const on = button.dataset.mode === selected;
    button.classList.toggle("selected", on);
    button.setAttribute("aria-pressed", String(on));
    button.disabled = identityLoading || resetting || platformPaused;
  }
  $("difficulty-note").textContent = selected === "night" ? "✧ Fading torch · Chases" : selected === "expert" ? "◷ 90 seconds, then Bramble gives chase." : "✿ Untimed trails. Explore at your pace.";
  $("friend-intro").textContent = `Help ${characterInfo(selectedCharacter).name} the ${characterInfo(selectedCharacter).animal} find the picnic.`;
  paintWelcome();
  $("welcome").hidden = inGame;
  $("play").hidden = !inGame;
  const difficultyChanged = !!r && selected !== r.mode, resuming = !!r && !difficultyChanged, startLabel = difficultyChanged ? `Play ${DIFFICULTIES[selected].name}` : r ? "New trail" : "Play";
  $("start").disabled = identityLoading || resetting || platformPaused;
  $("start").innerHTML = identityLoading ? "…" : `<span class="play-symbol" aria-hidden="true">▶</span><span>${startLabel}</span>`;
  $("start").classList.toggle("secondary", resuming);
  $("start").classList.toggle("primary", !resuming);
  $("start").setAttribute("aria-label", resuming ? "Start a new trail" : startLabel);
  $("continue").hidden = !r;
  $("continue").disabled = identityLoading || resetting || platformPaused;
  $("continue").innerHTML = r ? `<span class="play-symbol" aria-hidden="true">▶</span><span>${difficultyChanged ? `Continue ${DIFFICULTIES[r.mode].name}` : "Play"} with ${characterInfo(r.character).name}</span>` : "Play";
  $("continue").setAttribute("aria-label", r ? `Continue ${DIFFICULTIES[r.mode].name} with ${characterInfo(r.character).name} · Maze ${r.level}` : "Continue your trail");
  $("continue").classList.toggle("primary", resuming);
  $("continue").classList.toggle("secondary", !resuming);
  const actions = $("start").parentElement, first = resuming ? $("continue") : $("start");
  if (actions.firstElementChild !== first) actions.prepend(first);
  $("mute").textContent = sound.preferences.muted ? "♪̸" : "♫";
  $("mute").setAttribute("aria-label", sound.preferences.muted ? "Unmute sound" : "Mute sound");
  $("mute").title = sound.preferences.muted ? "Unmute sound" : "Mute sound";
  if (r) {
    $("friend-portrait").dataset.characterArt = r.character;
    $("friend-portrait").setAttribute("aria-label", `${characterInfo(r.character).name} the ${characterInfo(r.character).animal}`);
    $("friend-heading").textContent = `Come along, ${characterInfo(r.character).name}!`;
    $("theme-name").textContent = THEMES[Math.floor((r.level - 1) / 4) % 3].name.toUpperCase();
    $("mode-name").textContent = DIFFICULTIES[r.mode].name;
    $("level-label").textContent = "Maze " + r.level;
    const count = Object.keys(DIFFICULTIES).reduce((n, m) => n + progress.records[m], 0);
    $("picnic-count").textContent = count + " picnic" + (count === 1 ? "" : "s") + " found";
    $("star-count").textContent = r.stars ? `${r.stars.found.length} / ${r.stars.spots.length}` : "Next maze";
    $("star-pips").innerHTML = r.stars ? r.stars.spots.map((_, i) => `<span class="${i < r.stars.found.length ? "collected" : ""}">${i < r.stars.found.length ? "★" : "☆"}</span>`).join("") + '<span class="pip-bonus">+100</span>' : "";
    $("star-tracker").classList.toggle("no-stars", !r.stars);
    $("star-tracker").classList.toggle("all-found", allStars(r));
    $("star-tracker").setAttribute("aria-label", r.stars ? `${r.stars.found.length} of ${r.stars.spots.length} stars collected. Collect all for ${REWARDS.allStars} bonus points at the picnic.` : "Stars start in your next maze.");
    $("star-note").textContent = allStars(r) ? r.completed ? "Star explorer!" : "All found! Picnic time" : `All stars: +${REWARDS.allStars} bonus`;
    $("points-count").textContent = progress.records.points.toLocaleString();
    $("pause").innerHTML = isCaught(r) ? "↻ <span>Try again</span>" : r.completed && !continuousPlay(r, sound.preferences) ? "→ <span>Next maze</span>" : "Ⅱ <span>Pause</span>";
    $("pause").setAttribute("aria-label", isCaught(r) ? "Try again" : r.completed && !continuousPlay(r, sound.preferences) ? "Next maze" : "Pause");
    $("hint").disabled = r.completed || isCaught(r);
    $("hint").setAttribute("aria-label", r.night ? "Torch tip" : "A little hint");
    $("encouragement").textContent = r.completed ? "You found it! A little rest, then a new adventure." : "There’s a lovely picnic somewhere in the meadow.";
  }
  paintPortraits();
  updateBoardLabel();
  updateChallengeHUD();
  syncAudio();
}
function status(value) {
  const text = { local: "Saved on this device", synced: "Cloud saved", sending: "Saving to your account…", loading: "Opening your trail…", queued: "Saved locally · waiting for cloud",
 offline: "Saved locally · offline", choice: "Choose a save in Account", conflict: "Choose a save in Account", unverified: "Device saved · verify email for cloud",
 unsupported: "Newer save preserved · session only", "storage-error": "Storage unavailable · session only", "session-only": "Session only", error: "Cloud unavailable · local progress kept",
 blocked: "Account saves unavailable" };
  $("save-status").textContent = text[value.kind] || "Device save ready";
}
function persist() {
  if (identityLoading || resetting || !run()) return Promise.resolve();
  const snapshot = structuredClone(progress);
  if (!validState(snapshot)) {
    $("save-status").textContent = "Previous checkpoint kept · save needs attention";
    return Promise.resolve();
  }
  if (saves) {
    const uid = saves.uid, epoch = saves.epoch;
    savePending = savePending.catch(() => {
    }).then(() => uid === saves.uid && epoch === saves.epoch && !identityLoading && !resetting ? saves.stage(snapshot) : false).catch(() => {

      $("save-status").textContent = "Storage unavailable · session only";
    });
    return savePending;
  }
  if (!invalidGuest) try {
    localStorage.setItem(guestKey, JSON.stringify(snapshot));
    $("save-status").textContent = "Saved on this device";
  } catch {
    $("save-status").textContent = "Storage unavailable · session only";
  }
  return Promise.resolve();
}
function checkpoint() {
  void scores?.checkpoint({ immediate: true });
  void persist();
}
function applyProgress(snapshot) {
  celebration.clear();
  clearInput();
  hint = [];
  closeModal(false);
  inGame = false;
  progress = validState(snapshot) ? upgradeState(snapshot) : emptyState();
  selected = progress.run?.mode || "tiny";
  selectedCharacter = progress.run?.character || "fox";
  maze = null;
  renderer.pickups = [];
  recentTrail.reset(progress.run?.mode);
  update();
}
function begin(mode, level = 1, character = selectedCharacter) {
  if (identityLoading || resetting || platformPaused) return;
  checkpoint();
  if (run() && !run().completed && !isCaught(run())) analytics.end("quit");
  celebration.clear();
  autoHint = false;
  idleMs = 0;
  $("pickup-reward").hidden = true;
  const oldSeed = run()?.seed;
  progress.run = newRun(mode, level, oldSeed, character);
  recentTrail.reset(mode);
  selected = mode;
  selectedCharacter = character;
  maze = mazeForRun(run());
  hint = [];
  renderer.pickups = [];
  challengeSaveIn = 1e3;
  clearInput();
  closeModal(false);
  inGame = true;
  update();
  renderer.resize();
  announce(run().night ? "Follow your torch. Hold arrows to run away from shadow sprites!" : run().challenge ? "Find the picnic before Bramble catches you!" : "Find the stars, then enjoy a picnic!");
  void persist();
  analytics.start(mode);
  $("board").focus({ preventScroll: true });
  sound.play("tap");
}
function resume() {
  if (!run() || identityLoading || resetting || platformPaused) return;
  maze = mazeForRun(run());
  inGame = true;
  selected = run().mode;
  selectedCharacter = run().character;
  closeModal(false);
  update();
  renderer.resize();
  $("board").focus({ preventScroll: true });
  if (isCaught(run())) showGameOver();
  else if (run().completed) showSuccess();
  else if (run().position === maze.cells.length - 1) arrive();
  else announce(run().challenge?.hunter >= 0 ? "Bramble is still following. Find the picnic!" : `Welcome back, ${friend().name}. Your ${run().stars ? "stars and picnic are" : "picnic is"} waiting.`);
}
function caught() {
  clearInput();
  hint = [];
  checkpoint();
  analytics.end("lost");
  sound.play("caught");
  announce(`${run().night ? "A shadow sprite" : "Bramble"} tagged you. Game over — try a fresh maze!`);
  update();
  showGameOver();
}
function showGameOver() {
  showModal("gameover", `<div class="success"><canvas id="bramble-portrait" class="bramble-badge" width="180" height="160" role="img" aria-label="Bramble, a fluffy purple meadow creature"></canvas><span class="eyebrow">${run().night ? "TAGGED BY A SHADOW SPRITE" : "TAGGED BY BRAMBLE"}</span><h2 id="modal-title">Game over</h2><p>A good adventure! Try a fresh maze at this level.<br>Your earned star points and picnic records are safe.</p><button class="primary" data-action="retry" autofocus>Start again →</button><button class="secondary" data-action="home">Choose another difficulty</button></div>`);
  (run().night ? paintShadowSprite : paintBramble)($("bramble-portrait"));
  $("bramble-portrait").setAttribute("aria-label", run().night ? "A sleepy shadow sprite" : "Bramble, a fluffy purple meadow creature");
}
function finish() {
  if (identityLoading || resetting || platformPaused || !maze || !settle(progress, maze)) return;
  clearInput();
  hint = [];
  checkpoint();
  analytics.end("completed");
  sound.play(continuousPlay(run(), sound.preferences) ? "sticker" : "win");
  announce(allStars(run()) ? "Every star and a lovely picnic! Bonus earned." : "You found the picnic! Lovely exploring.");
  update();
  showSuccess();
}
function arrive() {
  clearInput();
  hint = [];
  const r = run();
  if (r.night || continuousPlay(r, sound.preferences) || !r.stars || allStars(r)) {
    finish();
    return;
  }
  const left = r.stars.spots.length - r.stars.found.length;
  showModal("picnic", `<div class="success"><div class="success-art" aria-hidden="true">★</div><h2 id="modal-title">The picnic is ready!</h2><p>There ${left === 1 ? "is 1 star" : "are " + left + " stars"} still twinkling in the meadow.<br>Find them all for <strong>+${REWARDS.allStars} bonus points</strong>, or enjoy your picnic now.</p><button class="primary" data-action="explore" autofocus>Keep looking for stars ★</button><button class="secondary" data-action="finish">Have the picnic →</button><p class="small-note">Every star you’ve found is already yours. No rush.</p></div>`);
}
function doMove(direction) {
  if (!active()) return false;
  const from = run().position;
  if (!move(run(), maze, direction)) {
    if (run().night) void persist();
    if (held === null) announce("A leafy hedge! Try another path.");
    return false;
  }
  renderer.move(run(), maze, from, run().position);
  idleMs = 0;
  if (autoHint) {
    hint = [];
    autoHint = false;
  }
  recentTrail.record(from, run().position, reducedMotion());
  if (capture(run()) || captureNight(run())) {
    caught();
    return true;
  }
  lastMove = performance.now();
  const picked = collectStar(progress);
  if (picked) {
    flashReward(allStars(run()) ? "★ ★ ★" : progress.records.points % 250 < 25 ? "✦ +25" : "★ +25");
    renderer.pickup(run().position, lastMove);
    sound.play(allStars(run()) ? "all-stars" : "star");
    announce(allStars(run()) ? `All stars found! Take ${friend().name} to the picnic for your bonus.` : `A star! +${REWARDS.star} points. ${run().stars.found.length} of ${run().stars.spots.length} found.`);
    update();
  } else sound.play("step");
  if (hint.length) {
    const found = hint.indexOf(run().position);
    hint = found >= 0 ? hint.slice(found) : [];
  }
  if (picked) checkpoint();
  else void persist();
  if (run().position === maze.cells.length - 1) arrive();
  updateBoardLabel();
  return true;
}
function flashReward(text) {
  const node = $("pickup-reward");
  node.textContent = text;
  node.hidden = false;
  node.classList.remove("reward-pop");
  void node.offsetWidth;
  node.classList.add("reward-pop");
  pickupUntil = performance.now() + 1800;
}
function helpHint() {
  autoHint = false;
  if (!active()) return;
  if (run().night) {
    hint = [];
    sound.play("hint");
    announce("The torch follows your arrows. Hold to run. Look for the picnic in the lower-right corner; sprites give up after a short chase.");
    return;
  }
  const missing = run().stars?.spots.filter((cell) => !run().stars.found.includes(cell)) || [];
  const paths = missing.map((cell) => route(maze, run().position, cell)).sort((a, b) => a.length - b.length);
  hint = (paths[0] || route(maze, run().position)).slice(0, run().mode === "tiny" ? 7 : 5);
  sound.play("hint");
  const next = hint[1], direction = [0, 1, 2, 3].find((d) => step(maze, run().position, d) === next);
  announce(`Follow the dots to ${missing.length ? "a star" : "the picnic"}. Next, go ${["up", "right", "down", "left"][direction] || "to the basket"}.`);
}
function showModal(name, html) {
  if (pointerPressed) suppressModalClick = true;
  clearInput();
  void persist();
  priorFocus = $("modal").open ? priorFocus : document.activeElement;
  panel = name;
  $("modal").dataset.panel = name;
  $("modal-content").innerHTML = html;
  if (!$("modal").open) $("modal").showModal();
  $("modal-content").querySelector("[autofocus]")?.focus();
  update();
}
function closeModal(restore = true) {
  if (!$("modal").open) return;
  panel = "";
  $("modal").close();
  clearInput();
  update();
  if (inGame && run()?.completed && celebration.run && !continuousPlay(run(), sound.preferences)) {
    celebration.clear();
    showSuccess();
    return;
  }
  if (restore && priorFocus?.isConnected && !priorFocus.closest("[hidden]")) priorFocus.focus({ preventScroll: true });
}
function showPause() {
  if (isCaught(run())) {
    showGameOver();
    return;
  }
  if (run()?.completed && !continuousPlay(run(), sound.preferences)) {
    showSuccess();
    return;
  }
  showModal("pause", `<h2 id="modal-title">A little breather.</h2><p>${friend().name} will wait right here. Your trail is saved.</p><button class="primary big-resume" data-action="resume" aria-label="Keep exploring" autofocus>▶</button><div class="modal-actions"><button class="secondary" data-action="settings">Sound &amp; settings</button><button class="secondary" data-action="help">How to play</button></div><button class="secondary" data-action="shuffle">Fresh maze, same level</button><div class="modal-options"><button data-action="home">Choose a friend / trail</button><button data-action="album">Sticker book</button><button data-action="scores">Stars &amp; records</button><button data-action="account">Account &amp; arcade</button></div>`);
}
function showSuccess() {
  const r = run();
  if (!r?.completed) return;
  if (continuousPlay(r, sound.preferences)) {
    showCelebration();
    return;
  }
  const reward = rewards(r), sticker = collection(progress.records).latest;
  showModal("success", `<div class="success">${portrait(r.character)}${sticker ? `<div class="earned-sticker" role="img" aria-label="${sticker.name} sticker">${sticker.art}</div><div class="sticker-caption">A ${sticker.name} sticker for your book!</div>` : ""}${allStars(r) ? '<span class="explorer-badge">✦ STAR EXPLORER ✦</span>' : ""}<h2 id="modal-title">You found the picnic!</h2>${r.stars ? `<div class="reward-card"><div><span>★ ${r.stars.found.length} / ${r.stars.spots.length} stars</span><strong>+${reward.stars}</strong></div><div><span>Picnic found</span><strong>+${reward.picnic}</strong></div>${reward.bonus ? `<div class="bonus-row"><span>Every star bonus</span><strong>+${reward.bonus}</strong></div>` : ""}<div class="reward-total"><span>This adventure</span><strong>${reward.stars + reward.picnic + reward.bonus} points</strong></div></div>` : `<p>Lovely exploring, ${characterInfo(r.character).name}.<br>Your next maze has stars to find!</p>`}<button class="primary" data-action="next" autofocus>Next maze →</button><p class="small-note">The trail grows a little every four mazes.<br>Take all the time you need.</p><div class="modal-options"><button data-action="same">Another at this level</button><button data-action="home">Choose a trail</button></div></div>`);
}
function showCelebration() {
  const r = run();
  if (!r?.completed) return;
  closeModal(false);
  celebration.start(r);
  const reward = rewards(r), book = collection(progress.records), sticker = book.latest;
  $("celebration-content").innerHTML = `<div class="party-confetti" aria-hidden="true">${Array.from({ length: 18 }, (_, i) => `<i style="--x:${i * 37 % 100}%;--delay:${i % 5 * 0.12}s;--turn:${i * 47}deg;--color:${["#eebc51",
 "#d99eb0", "#8cba95", "#b4a1d4"][i % 4]}">${i % 3 ? "✦" : "✿"}</i>`).join("")}</div><div class="reward-crown" aria-label="${r.stars?.found.length || 0} stars collected">${(r.stars?.spots || [0,
 1, 2]).map((_, i) => `<span class="${i < (r.stars?.found.length || 0) ? "" : "empty"}">★</span>`).join("")}</div><div class="reward-friends">${portrait(r.character)}${sticker ? `<div class="earned-sticker" role="img" aria-label="${sticker.name} sticker">${sticker.art}</div>` : ""}</div><h2 class="celebrate-title">You did it!</h2><span class="sticker-caption">${sticker?.name || "A new friend"} · sticker ${book.picnics}</span><div class="reward-numbers"><span>✿ +${reward.picnic}</span>${reward.bonus ? `<span class="bonus">★ +${reward.bonus}</span>` : ""}</div>${book.ribbons > Math.floor((progress.records.points - reward.picnic - reward.bonus) / 250) ? '<div class="reward-ribbon">✦ A new golden ribbon! ✦</div>' : ""}`;
  $("celebration-next").disabled = true;
  update();
  paintPortraits();
}
function showAlbum() {
  const book = collection(progress.records);
  showModal("album", `<h2 id="modal-title">Your sticker meadow</h2><div class="album-totals"><span>✿ ${book.picnics}</span><span>✦ ${book.ribbons}</span></div><p>One sticker for every picnic. Every 250 points earns a golden ribbon. Your collection grows as you play.</p><div class="sticker-grid">${book.stickers.map((sticker) => `<div class="sticker-slot ${sticker.count ? "" : "locked"}" role="img" aria-label="${sticker.count ? sticker.name + " stickers: " + sticker.count : "Sticker to discover"}">${sticker.count ? sticker.art + '<span class="count">' + sticker.count + "</span>" : "?"}</div>`).join("")}</div><div class="album-progress"><span>✦</span><meter min="0" max="250" value="${book.ribbonProgress}" aria-label="Points toward the next golden ribbon"></meter><span>${book.ribbonProgress} / 250</span></div><button class="primary big-resume" data-action="close" aria-label="Back to the maze" autofocus>▶</button>`);
}
function advanceToNext() {
  if (run()?.completed && !identityLoading && !resetting && !platformPaused) begin(run().mode, nextLevel(run(), sound.preferences), run().character);
}
$("celebration-next").onclick = () => {
  if (foreground() && !$("modal").open && celebration.remaining < 3100) advanceToNext();
};
$("album").onclick = showAlbum;
$("celebration-pause").onclick = showPause;
function showSettings() {
  analytics.track("feature_used", { feature: "settings" });
  const p = sound.preferences;
  showModal("settings", `<h2 id="modal-title">Make yourself comfy.</h2><label class="setting-row">Keep playing automatically · easy trails<input id="set-continuous" type="checkbox" ${p.continuous ? "checked" : ""}></label><label class="setting-row">Butterfly guide · Tiny paws<input id="set-guidance" type="checkbox" ${p.guidance ? "checked" : ""}></label><label class="setting-row">Mute all sound<input id="set-muted" type="checkbox" ${p.muted ? "checked" : ""}></label><label class="setting-row">Music volume<input id="set-music" type="range" min="0" max="100" value="${Math.round(p.music * 100)}"></label><label class="setting-row">Sound effects<input id="set-effects" type="range" min="0" max="100" value="${Math.round(p.effects * 100)}"></label><label class="setting-row">Show footprints &amp; trails<input id="set-trail" type="checkbox" ${p.trail ? "checked" : ""}></label><label class="setting-row">Reduce motion<input id="set-reduced" type="checkbox" ${p.reduced ? "checked" : ""}></label><p class="small-note">Easy trails leave fading pawprints; pausing keeps them. Automatic play celebrates each picnic and opens the next maze. Tiny paws grows to 6 × 6, then stays small. A butterfly helps after a short pause. These settings stay on this device. Hints are always free. Maze master has a timed chase; Midnight maze has a fading torch and short shadow chases.</p><button class="primary big-resume" data-action="close" aria-label="Back to play">▶</button><div class="modal-options"><button da${
""}ta-action="fullscreen">Fullscreen</button><button data-action="account">Account &amp; arcade</button></div>`);
  for (const key of ["muted", "music", "effects", "trail", "reduced", "continuous", "guidance"]) $("set-" + key).oninput = (e) => {
    sound.set(key, ["music", "effects"].includes(key) ? Number(e.target.value) / 100 : e.target.checked);
    if (key === "guidance" && !e.target.checked && autoHint) {
      hint = [];
      autoHint = false;
    }
    void sound.unlock();
    update();
  };
}
function showHelp() {
  showModal("help", `<h2 id="modal-title">Let’s find the picnic.</h2><div class="help-item"><b>↝</b><p><strong>Follow the paths.</strong><br>Tap a path in your friend’s row or column. Your friend walks up to a hedge, then waits for your next turn. Or drag along the path.</p></div><div class="help-item"><b>↑</b><p><strong>One paw at a time.</strong><br>Use the big arrow buttons, arrow keys or W A S D. Hold to keep walking. Tiny paws and Meadow stroll leave fading pawprints so you can find your way back.</p></div><div class="help-item"><b>★</b><p><strong>A pocketful of stars.</strong><br>Walk over stars for +25 points each. Collect them all before the picnic for +100 bonus points and a Star explorer badge. The picnic always gives +10 points. Stars are optional.</p></div><div class="help-item"><b>✧</b><p><strong>A little help is always here.</strong><br>Tap Hint (or press H) for golden dots toward the nearest missing star, then the picnic. Ask as often as you like. Hints never cost points.</p></div><div class="help-item"><b>✿</b><p><strong>Grow at your pace.</strong><br>Easy trails play on automatically: each picnic earns a sticker and opens a fresh maze. Tiny paws grows every four wins up to 6 × 6; a butterfly helps when you pause to think. Every 250 points earns a golden ribbon. Turn automatic play off in Settings to choose when to continue.</p></div><div class="help-item"><b>◷</b><p><strong>Maze master: beat Bramble.</strong><br>Hard mazes have winding paths and a countdown. ${
""}After 90 seconds (longer in bigger mazes), fluffy Bramble follows the paths to you. Reach the picnic before you’re tagged. Getting caught means starting again. Pausing stops the clock and the chase; easier modes stay untimed.</p></div><div class="help-item"><b>✧</b><p><strong>Midnight maze: follow your torch.</strong><br>Only a cone ahead is lit; hedges block its beam. Arrows turn the torch even at a wall. Hold a direction to run. Nearby shadow sprites wake with a warning, chase for eight seconds, then rest. Find the picnic before the two-minute torch timer expires (longer in bigger mazes). The beam fades over thirty seconds until only a tiny dim glow remains. You can still finish in the dark. Stars are optional; reaching the picnic immediately wins. Pause freezes the torch and every creature.</p></div><button class="primary" data-action="close">Got it, let’s wander →</button>`);
}
function goHome() {
  celebration.clear();
  checkpoint();
  clearInput();
  closeModal(false);
  inGame = false;
  selected = run()?.mode || "tiny";
  update();
  $("continue").hidden ? $("start").focus() : $("continue").focus();
}
function confirmStart() {
  if (!run() || selected !== run().mode || run().completed || isCaught(run())) {
    begin(selected);
    return;
  }
  showModal("new", `<h2 id="modal-title">A fresh little trail?</h2><p>Start ${DIFFICULTIES[selected].name} at maze 1 with ${characterInfo(selectedCharacter).name} the ${characterInfo(selectedCharacter).animal}. This replaces the unfinished maze; your points and picnic records stay.</p><button class="primary" data-action="new">Start this trail →</button><button class="secondary" data-action="close">Keep my current trail</button>`);
}
$("modal-content").onclick = (e) => {
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!action) return;
  void sound.unlock();
  sound.play("tap");
  if (action === "resume" || action === "close") closeModal();
  if (action === "explore") {
    closeModal();
    helpHint();
  }
  if (action === "finish" && panel === "picnic") finish();
  if (action === "settings") showSettings();
  if (action === "album") showAlbum();
  if (action === "fullscreen") void toggleFullscreen();
  if (action === "account") {
    closeModal(false);
    if (gameMenu) {
      $("account-menu").hidden = false;
      gameMenu.open();
    } else goHome();
  }
  if (action === "help") showHelp();
  if (action === "home") goHome();
  if (action === "new") begin(selected);
  if (action === "retry" && isCaught(run())) begin(run().mode, run().level, run().character);
  if (action === "next") advanceToNext();
  if (action === "same") begin(run().mode, run().level, run().character);
  if (action === "shuffle") showModal("shuffle", '<h2 id="modal-title">A fresh patch of meadow?</h2><p>Replace this maze with a new one at the same level. Your points and picnic records stay.</p><button class="primary" data-action="same">New maze →</button><button class="secondary" data-action="close">Keep this maze</button>');
  if (action === "scores") {
    if (rankings) {
      closeModal();
      analytics.track("feature_used", { feature: "leaderboard" });
      rankings.open("maze-meadow");
    } else showModal("records", `<h2 id="modal-title">Picnics found</h2>${Object.entries(progress.records).map(([m, n]) => `<div class="setting-row"><span>${DIFFICULTIES[m]?.name || "Adventure points"}</span><strong>${n.toLocaleString()}</strong></div>`).join("")}<p>Account rankings are currently unavailable. Your local trail is still here.</p><button class="primary" data-action="close">Back to the meadow</button>`);
  }
};
for (const button of document.querySelectorAll("[data-character]")) button.onclick = () => {
  if (identityLoading || resetting || platformPaused) return;
  selectedCharacter = button.dataset.character;
  sound.play("tap");
  update();
  $("announcement").textContent = `${characterInfo(selectedCharacter).name} the ${characterInfo(selectedCharacter).animal} is ready for a new trail.`;
};
for (const button of document.querySelectorAll("button[data-mode]")) button.onclick = () => {
  if (identityLoading || resetting || platformPaused) return;
  selected = button.dataset.mode;
  sound.play("tap");
  update();
};
$("start").onclick = confirmStart;
$("continue").onclick = resume;
$("home").onclick = goHome;
$("hint").onclick = helpHint;
$("pause").onclick = showPause;
$("settings").onclick = showSettings;
$("welcome-help").onclick = showHelp;
$("modal-close").onclick = () => closeModal();
$("modal").addEventListener("cancel", (e) => {
  e.preventDefault();
  closeModal();
});
$("mute").onclick = () => {
  sound.set("muted", !sound.preferences.muted);
  void sound.unlock();
  update();
};
if (!document.fullscreenEnabled) $("fullscreen").hidden = true;
async function toggleFullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    announce("Fullscreen is not available in this browser.");
  }
}
$("fullscreen").onclick = toggleFullscreen;
document.addEventListener("fullscreenchange", () => {
  $("fullscreen").setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen");
  renderer.resize();
});
document.addEventListener("pointerdown", () => {
  pointerPressed = true;
  suppressModalClick = false;
  syncAudio();
  void sound.unlock();
}, { capture: true });
for (const event of ["pointerup", "pointercancel"]) document.addEventListener(event, () => {
  pointerPressed = false;
}, { capture: true });
$("modal").addEventListener("click", (e) => {
  if (suppressModalClick) {
    suppressModalClick = false;
    e.preventDefault();
    e.stopImmediatePropagation();
  }
}, { capture: true });
const keyDirections = { ArrowUp: 0, w: 0, W: 0, ArrowRight: 1, d: 1, D: 1, ArrowDown: 2, s: 2, S: 2, ArrowLeft: 3, a: 3, A: 3 };
document.addEventListener("keydown", (e) => {
  suppressModalClick = false;
  if (e.ctrlKey || e.altKey || e.metaKey || e.target.matches("input,select,textarea") || platformPaused || identityLoading) return;
  void sound.unlock();
  if ($("modal").open) return;
  if (e.key === "Escape" && inGame) {
    e.preventDefault();
    showPause();
    return;
  }
  if (!active()) return;
  if (e.key.toLowerCase() === "h") {
    e.preventDefault();
    if (!e.repeat) helpHint();
    return;
  }
  if (Object.hasOwn(keyDirections, e.key)) {
    e.preventDefault();
    if (e.repeat) return;
    target = -1;
    held = keyDirections[e.key];
    repeatAt = performance.now() + 280;
    doMove(held);
  }
});
document.addEventListener("keyup", (e) => {
  if (Object.hasOwn(keyDirections, e.key) && held === keyDirections[e.key]) held = null;
});
for (const b of document.querySelectorAll("[data-dir]")) {
  b.onpointerdown = (e) => {
    if (!active()) return;
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    target = -1;
    held = Number(b.dataset.dir);
    repeatAt = performance.now() + 300;
    doMove(held);
  };
  b.onpointerup = b.onpointercancel = b.onlostpointercapture = () => {
    held = null;
  };
  b.onclick = (e) => {
    if (e.detail === 0) doMove(Number(b.dataset.dir));
  };
}
function walkToward(cell) {
  if (cell < 0 || !active()) return;
  target = cell;
  const p = run().position, dx = cell % maze.cols - p % maze.cols, dy = Math.floor(cell / maze.cols) - Math.floor(p / maze.cols);
  if (!dx && !dy) {
    target = -1;
    return;
  }
  if (dx && dy) {
    target = -1;
    return;
  }
  const d = dx ? dx > 0 ? 1 : 3 : dy > 0 ? 2 : 0;
  if (!doMove(d) || run().position === cell) target = -1;
}
$("board").onpointerdown = (e) => {
  if (!active()) return;
  e.preventDefault();
  $("board").focus({ preventScroll: true });
  $("board").setPointerCapture(e.pointerId);
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY };
  held = null;
  walkToward(renderer.cellAt(e.clientX, e.clientY));
};
$("board").onpointermove = (e) => {
  if (!pointer || pointer.id !== e.pointerId || !active()) return;
  const distance = Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y), n = Math.max(1, Math.ceil(distance / Math.max(5, renderer.layout.size * 0.35)));
  for (let i = 1; i <= n; i++) {
    const f = i / n;
    walkToward(renderer.cellAt(pointer.x + (e.clientX - pointer.x) * f, pointer.y + (e.clientY - pointer.y) * f));
    if (!active()) break;
  }
  if (pointer) {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
  }
};
$("board").onpointerup = $("board").onlostpointercapture = () => {
  pointer = null;
};
$("board").onpointercancel = () => {
  pointer = null;
  target = -1;
};
function suspend() {
  clearInput();
  checkpoint();
  syncAudio();
}
window.addEventListener("blur", () => {
  focused = false;
  suspend();
});
window.addEventListener("focus", () => {
  focused = true;
  syncAudio();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspend();
  else syncAudio();
});
window.addEventListener("pagehide", suspend);
async function resetProgress() {
  if (identityLoading || resetting) return;
  const uid = saves?.uid, epoch = saves?.epoch, same = () => !identityLoading && uid === saves?.uid && epoch === saves?.epoch;
  const scoreFlush = scores?.checkpoint({ immediate: true });
  resetting = true;
  clearInput();
  syncAudio();
  try {
    await scoreFlush;
    await savePending;
    if (!same()) throw Error("Account changed. Review the reset again.");
    if (saves) await saves.reset();
    if (!same()) throw Error("Account changed. Review the reset again.");
    if (!uid && !invalidGuest) localStorage.removeItem(guestKey);
    location.reload();
  } catch (error) {
    $("save-status").textContent = "Reset incomplete · review Account and reload";
    throw error;
  }
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "maze-meadow", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress,
 onStatus: status, onIdentity: (value) => {
      identityLoading = value.loading;
      applyProgress(value.loading ? null : value.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting ? null : recordsFromState(progress), isPlaying: active });
    const openChange = (open) => {
      platformPaused = open;
      clearInput();
      if (open) checkpoint();
      update();
      if (!open && inGame && !$("modal").open) $("board").focus({ preventScroll: true });
    };
    gameMenu = sdk.mountGameMenu({
      gameId: "maze-meadow",
      title: "Little Maze Meadow",
      accountApi: saves.auth,
      container: $("account-menu"),
      saves,
      progress: { reset: resetProgress },
      onOpenChange: openChange,
      saveHint: "Your friend’s exact place is saved. Sign in to take your trail to another device.",
      saveSummary: (s) => s.run ? `${characterInfo(s.run.character).name} · ${DIFFICULTIES[s.run.mode].name} · Maze ${s.run.level}${s.run.completed ? " · Picnic found" : ""}` : "A fresh meadow",
      saveDetails: "Your friend, maze, position, stars, points, picnic records, Bramble chase and Midnight torch, direction and creatures travel together. Challenge time stops while you are away. Fading pawprints start fresh when you reopen the game.",
      formatAllTime: (r) => Object.keys(DIFFICULTIES).map((m) => `${DIFFICULTIES[m].name}: ${r[m] || 0}`).join(" · ") + ` · Points: ${r.points || 0}`,
      resetDescription: "Clear your current maze and resettable points and picnic counts. Signed-in account bests and sound settings remain.",
      resetScope: () => saves.uid ? "Meadow progress in my account" : "Meadow guest progress on this device",
      resetContext: () => "Only Little Maze Meadow resets. Account bests, preferences and other games stay.",
      hasActiveRun: () => !!run() && !run().completed && !isCaught(run()),
      beforeNavigate: async () => {
        checkpoint();
        await savePending;
        await saves.flush();
      }
    });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "maze-meadow", title: "Little Maze Meadow", hostingPath: "/maze-meadow/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.run || Object.values(guestSeed.records).some(Boolean) ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $("save-status").textContent = "Account unavailable · session only";
    } else {
      progress = guestSeed;
      selected = progress.run?.mode || "tiny";
      selectedCharacter = progress.run?.character || "fox";
      recentTrail.reset(progress.run?.mode);
      $("save-status").textContent = invalidGuest ? "Newer save preserved · session only" : "Device saves · accounts unavailable";
    }
    update();
  }
}
function frame(time) {
  if (inGame && run()?.completed && continuousPlay(run(), sound.preferences) && !celebration.run && !$("modal").open && foreground()) showCelebration();
  const elapsed = playClock.tick(time, active());
  if (celebration.run) {
    const ready = celebration.tick(time, inGame && celebration.run === run() && foreground() && !$("modal").open);
    $("celebration-next").disabled = celebration.remaining >= 3100;
    document.querySelectorAll(".next-paws i").forEach((dot, i) => dot.classList.toggle("filled", 3800 - celebration.remaining > (i + 1) * 950));
    if (ready) advanceToNext();
  }
  if (!$("pickup-reward").hidden && (time > pickupUntil || !active())) $("pickup-reward").hidden = true;
  if (elapsed && run()?.mode === "tiny" && sound.preferences.guidance) {
    idleMs += elapsed;
    if (idleMs >= 3500 && !hint.length) {
      helpHint();
      autoHint = true;
      hint = hint.slice(0, 3);
    }
  }
  if (elapsed && run()?.challenge) {
    const events = advanceChallenge(run(), maze, elapsed);
    if (events.includes("warning")) {
      sound.play("warning");
      announce("Ten seconds until Bramble joins the chase!");
    }
    if (events.includes("chase")) {
      sound.play("chase");
      announce("Bramble is here! You have a short head start. Keep moving toward the picnic.");
    }
    if (events.includes("caught")) caught();
    challengeSaveIn -= elapsed;
    if (challengeSaveIn <= 0 || events.length) {
      challengeSaveIn = 1e3;
      void persist();
    }
    updateChallengeHUD();
  }
  if (elapsed && run()?.night) {
    const events = advanceNight(run(), maze, elapsed);
    if (events.includes("wake")) {
      sound.play("chase");
      announce("A shadow sprite is waking. Run! It will get tired soon.");
    }
    if (events.includes("warning")) {
      sound.play("warning");
      announce("Ten seconds until your torch starts fading.");
    }
    if (events.includes("fading")) {
      sound.play("torch");
      announce("Your torch is fading. Keep looking for the picnic!");
    }
    if (events.includes("dark")) {
      sound.play("torch");
      announce("Only a faint glow remains. You can still find the picnic.");
    }
    if (events.includes("rest") && !run().night.creatures.some((c) => c.chaseMs)) announce("The shadow sprites are resting. Keep exploring.");
    if (events.includes("caught")) caught();
    challengeSaveIn -= elapsed;
    if (challengeSaveIn <= 0 || events.length) {
      challengeSaveIn = 1e3;
      void persist();
    }
    updateChallengeHUD();
  }
  recentTrail.tick(time, active(), reducedMotion());
  if (active()) {
    if (held !== null && time >= repeatAt) {
      doMove(held);
      repeatAt = time + 145;
    } else if (target >= 0 && time - lastMove > 110) walkToward(target);
  }
  if (inGame && maze && !document.hidden) renderer.draw(maze, run(), { time, hint, trail: sound.preferences.trail, recentTrail: recentTrail.sample(),
 reduced: reducedMotion(), celebrate: run().completed && !platformPaused, active: active() });
  requestAnimationFrame(frame);
}
update();
void connectPlatform();
analytics.loaded();
requestAnimationFrame(frame);
if (["localhost", "127.0.0.1"].includes(location.hostname)) window.__meadow = { inspect: () => ({ progress: structuredClone(progress), maze: maze ? structuredClone(maze) : null,
 active: active(), identityLoading, platformPaused, layout: renderer.layout ? { ...renderer.layout } : null, visualPose: renderer.motion.pose ? {
 ...renderer.motion.pose } : null, recentTrail: recentTrail.sample(), trailTime: recentTrail.elapsed, selectedCharacter, celebrationMs: celebration.remaining,
 autoHint, collection: collection(progress.records), preferences: { ...sound.preferences }, audioState: sound.ctx?.state, beat: sound.beat, scheduled: !!sound.timer }),
 audioSamples: () => {
  if (!sound.analyser) return [];
  const samples = new Float32Array(sound.analyser.fftSize);
  sound.analyser.getFloatTimeDomainData(samples);
  return [...samples];
}, saved: () => savePending };
