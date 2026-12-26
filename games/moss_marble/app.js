import { ChessRenderer } from "./renderer.js";
import { ClassicBoard } from "./classic-board.js";
import { ChessAudio, SCORES } from "./audio.js";
import { ATTACKS } from "./attacks.js";
import { Opponent } from "./opponent.js";
import { PIECES, DIFFICULTIES, FILES } from "./catalog.js";
import { THEMES, themeFor } from "./themes.js";
import { readSettings } from "./settings.js";
import { freshState, restoreMatch, boardOf, uciOf, newMatch, settleResult, undoTurn } from "./match.js";
import * as contract from "./progress.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id);
const escape = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
let { state: progress, chess } = restoreMatch(), renderer, classicBoard, boardFlipped = false, selected = null, phase = "ready", epoch = 0, platformPaused = false,
 identityLoading = true, resetting = false, focused = document.hasFocus(), aiTimer = null, toastTimer = null, promotion = null, keyboardSquare = "e2",
 saves, scores, menu, savePending = Promise.resolve();
let storedSettings = null;
try {
  storedSettings = localStorage.getItem("moss-marble-settings-v1");
} catch {
}
let settings = readSettings(storedSettings, matchMedia("(prefers-reduced-motion: reduce)").matches), SIDES = themeFor(settings.theme).sides;
const opponent = new Opponent(), audio = new ChessAudio(settings);
const paused = () => platformPaused || identityLoading || resetting || document.hidden || !focused || !!document.querySelector("dialog[open]");
const playing = () => progress.started && !progress.result && !paused();
const humanTurn = () => progress.mode === "local" || chess.turn() === progress.human;
const analytics = createGameAnalytics({ gameId: "moss-marble", isPlaying: playing, mode: () => progress.mode });
function preferences() {
  try {
    localStorage.setItem("moss-marble-settings-v1", JSON.stringify(settings));
  } catch {
  }
}
function themeUI() {
  const t = themeFor(settings.theme);
  SIDES = t.sides;
  document.documentElement.dataset.theme = t.id;
  document.documentElement.style.setProperty("--gold", t.accent);
  $("world-chapter").textContent = t.chapter;
  $("world-tagline").textContent = t.tagline;
  $("world-intro").textContent = t.title;
  $("world-status").textContent = t.short.toUpperCase() + " KINGDOM";
  $("world-button").setAttribute("title", "Change world · " + t.short);
  for (const button of document.querySelectorAll("[data-world]")) {
    button.classList.toggle("selected", button.dataset.world === t.id);
    button.setAttribute("aria-pressed", String(button.dataset.world === t.id));
  }
  renderHUD();
  showPiece(selected);
}
function chooseTheme(id) {
  if (phase === "animating" || !Object.hasOwn(THEMES, id) || id === settings.theme) return false;
  settings.theme = id;
  audio.setTheme(id);
  renderer?.setTheme(id, boardOf(chess));
  preferences();
  themeUI();
  highlight();
  analytics.track("feature_used", { feature: "settings" });
  return true;
}
function worldChoices(compact = false) {
  return Object.values(THEMES).map((t) => `<button type="button" data-world="${t.id}" class="world-choice ${compact ? "compact" : ""} ${settings.theme === t.id ? "selected" : ""}" aria-pressed="${settings.theme === t.id}"><span class="world-swatch" aria-hidden="true"><span>${t.icon}</span></span><strong>${compact ? t.short : t.title}</strong>${compact ? "" : `<small>${t.description}</small>`}</button>`).join("");
}
function bindWorldChoices(root, close = false) {
  for (const button of root.querySelectorAll("[data-world]")) button.onclick = () => {
    chooseTheme(button.dataset.world);
    if (close) closeContent();
  };
}
function showWorlds() {
  if (phase === "animating") {
    toast("Let this move finish first.");
    return;
  }
  openContent(`<div class="eyebrow">CHOOSE YOUR KINGDOM</div><h2>Four worlds.<br><em>One timeless game.</em></h2><p>Change your scenery and army whenever you like. Your match stays right where you left it.</p><div class="world-grid">${worldChoices()}</div><div class="piece-key" aria-label="Recognize your pieces">${["p",
 "n", "b", "r", "q", "k"].map((type) => `<span><b>${PIECES[type].glyph}</b>${PIECES[type].role}</span>`).join("")}</div><p class="small-note">Small scouts · Mounted knights · Split-mitre bishops<br>Tower rooks · Wide-crowned queens · Cross-crowned kings</p>`);
  bindWorldChoices($("dialog-content"), true);
}
function toast(text) {
  $("toast").textContent = text;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 3600);
}
function checkpoint() {
  if (identityLoading || resetting || !progress.started || phase === "animating" || !saves?.ready) return;
  const value = structuredClone(progress), owner = saves.uid, generation = saves.epoch;
  savePending = savePending.catch(() => {
  }).then(() => {
    if (owner === saves.uid && generation === saves.epoch && !identityLoading && !resetting) return saves.stage(value);
  }).catch(() => {
    $("save-status").textContent = "Saving unavailable · keep this tab open";
  });
}
function captureScores() {
  void scores?.checkpoint({ immediate: true });
}
async function resetProgress() {
  const owner = saves.uid, generation = saves.epoch;
  const assertCurrent = () => {
    if (identityLoading || saves.uid !== owner || saves.epoch !== generation) throw Error("The account changed. Review the reset again.");
  };
  await scores.checkpoint({ immediate: true });
  assertCurrent();
  resetting = true;
  syncPause();
  try {
    await savePending;
    assertCurrent();
    await saves.reset();
  } finally {
    resetting = false;
    syncPause();
  }
}
function syncPause() {
  const pause = paused();
  renderer?.setPaused(pause);
  audio.setActive(!pause && progress.started);
  if (pause) {
    clearTimeout(aiTimer);
    if (phase === "thinking") {
      opponent.cancel();
      phase = "ready";
    }
  } else queueAI();
  $("game-shell").inert = platformPaused || identityLoading || resetting;
  renderHUD();
}
function openContent(html) {
  $("dialog-content").innerHTML = html;
  if (!$("content-dialog").open) $("content-dialog").showModal();
  syncPause();
}
function closeContent() {
  $("content-dialog").close();
  promotion = null;
  syncPause();
}
function showMenu() {
  if (phase === "animating") {
    toast("Let this move finish first.");
    return;
  }
  $("replace-notice").hidden = !progress.started || !!progress.result;
  $("menu-close").hidden = !progress.started;
  $("difficulty").value = progress.difficulty;
  $("human-side").value = progress.human;
  document.querySelector(`input[name=mode][value=${progress.mode}]`).checked = true;
  syncMode();
  $("menu-dialog").showModal();
  syncPause();
}
function syncMode() {
  $("solo-options").hidden = document.querySelector("input[name=mode]:checked").value === "local";
}
function checkSquare() {
  if (!chess.inCheck()) return null;
  return boardOf(chess).find((p) => p.type === "k" && p.color === chess.turn())?.square || null;
}
function syncClassicBoard() {
  classicBoard?.render({ board: boardOf(chess), selected, moves: selected ? chess.moves({ square: selected, verbose: true }) : [], check: checkSquare(),
 lastMove: chess.history({ verbose: true }).at(-1), disabled: !playing() || !humanTurn() || phase !== "ready", busy: phase !== "ready" });
  const color = chess.turn() === "w" ? "White" : "Black";
  $("classic-turn").textContent = !progress.started ? "White moves first" : progress.result ? "Game complete" : phase === "animating" ? "Move in progress…" : phase === "thinking" ? `${color} is thinking…` : `${color} to move${chess.inCheck() ? " · Check" : ""}`;
  $("arena").dataset.battle = String(phase === "animating" && !$("battle-banner").hidden);
}
function highlight() {
  renderer?.highlight(selected, selected ? chess.moves({ square: selected, verbose: true }) : [], checkSquare(), chess.history({ verbose: true }).at(-1));
  syncClassicBoard();
}
function cancelSelection() {
  selected = null;
  highlight();
  showPiece(null);
}
function cameraView(view2) {
  renderer?.setCamera(view2);
  boardFlipped = view2 === "flip" ? !boardFlipped : false;
  classicBoard?.setOrientation(boardFlipped ? "b" : "w");
  if (view2 !== "flip") for (const [button, active] of [["orbit-camera", view2 === "adventure"], ["top-camera", view2 === "top"]]) {
    $(button).classList.toggle("active", active);
    $(button).setAttribute("aria-pressed", String(active));
  }
}
function historyHTML(limit = Infinity) {
  const h = chess.history(), rows = [];
  for (let i = 0; i < h.length; i += 2) rows.push(`<div class="move-row"><span>${i / 2 + 1}.</span><span>${escape(h[i])}</span><span>${escape(h[i + 1] || "—")}</span></div>`);
  return rows.slice(-limit).join("") || "<p>The story starts with a single move.</p>";
}
function showPiece(square) {
  const piece = square ? chess.get(square) : null, details = piece ? PIECES[piece.type] : null;
  $("piece-glyph").textContent = details?.glyph || "✦";
  $("piece-role").textContent = piece ? `${SIDES[piece.color].short.toUpperCase()} / ${themeFor(settings.theme).names[piece.type].toUpperCase()}` : progress.started ? "A WORLD OF POSSIBILITY" : "THE BOARD IS ALIVE";
  $("piece-name").textContent = details?.role || (progress.started ? "Choose your next piece." : "Choose your adventure.");
  $("piece-tip").textContent = details?.move || (progress.started ? "The familiar symbols show every piece’s role." : "A computer rival or a friend beside you.");
}
function renderHUD() {
  const turn = chess.turn(), side = SIDES[turn], over = !!progress.result, thinking = phase === "thinking";
  $("mode-label").textContent = !progress.started ? "YOUR NEXT ADVENTURE" : progress.mode === "local" ? "SIDE BY SIDE" : `${DIFFICULTIES[progress.difficulty].label.toUpperCase()} / SOLO`;
  $("turn-number").textContent = "MOVE " + String(Math.floor(chess.history().length / 2) + 1).padStart(2, "0");
  $("turn-emblem").textContent = side.crest;
  $("turn-emblem").style.color = side.ink;
  $("turn-eyebrow").textContent = !progress.started ? "WELCOME, WANDERER" : over ? "THE CHAPTER IS COMPLETE" : phase === "animating" ? "A LITTLE COURAGE. A LITTLE MAGIC." : thinking ? "YOUR RIVAL IS THINKING" : chess.inCheck() ? "YOUR KING IS IN CHECK" : `${side.short.toUpperCase()} TO MOVE`;
  $("turn-title").textContent = !progress.started ? "Your kingdom awaits." : over ? progress.result.winner ? `${SIDES[progress.result.winner].short} triumphs.` : "A tale shared equally." : phase === "animating" ? "The guardians are in motion." : thinking ? "Plotting a little mischief…" : chess.inCheck() ? "Protect your Elder King." : progress.mode === "solo" && humanTurn() ? "Your move, adventurer." : `${side.short}’s move.`;
  $("turn-hint").textContent = !progress.started ? "Classic chess. A whole new world." : over ? "Begin a new adventure whenever you’re ready." : progress.assisted ? "Practice match · undo used · victories are unranked" : phase === "thinking" ? "The board stays responsive while your rival thinks." : "Select a guardian, then a glowing square.";
  $("undo-button").disabled = !progress.started || over || !progress.moves.length || phase === "animating";
  $("resign-button").disabled = !progress.started || over || phase === "animating";
  $("new-game-button").disabled = phase === "animating";
  $("player-name").textContent = SIDES.w.name;
  $("opponent-name").textContent = SIDES.b.name;
  document.querySelector(".side-card.moss .side-crest").textContent = SIDES.w.crest;
  document.querySelector(".side-card.moon .side-crest").textContent = SIDES.b.crest;
  $("world-button").disabled = phase === "animating";
  $("wins").textContent = progress.records.wins;
  $("player-detail").textContent = progress.mode === "local" ? "Player one" : progress.human === "w" ? "Your little kingdom" : "Computer rival";
  $("opponent-detail").textContent = progress.mode === "local" ? "Player two" : progress.human === "b" ? "Your little kingdom" : `${DIFFICULTIES[progress.difficulty].label} · Computer rival`;
  const board = boardOf(chess);
  $("white-count").textContent = board.filter((p) => p.color === "w").length;
  $("black-count").textContent = board.filter((p) => p.color === "b").length;
  for (const [color, id] of [["w", "captured-white"], ["b", "captured-black"]]) $(id).textContent = chess.history({ verbose: true }).filter((m) => m.captured && m.color !== color).map((m) => PIECES[m.captured].glyph).join("");
  $("last-moves").innerHTML = historyHTML(3);
  $("sound-button").setAttribute("aria-pressed", String(settings.sound));
  $("sound-button").setAttribute("aria-label", settings.sound ? "Mute sound" : "Enable sound");
  $("sound-button").textContent = settings.sound ? "♫" : "♩";
  syncClassicBoard();
}
export function start(options) {
  if (identityLoading || resetting || platformPaused) return false;
  captureScores();
  if (progress.started && !progress.result) analytics.end("quit");
  epoch++;
  opponent.cancel();
  clearTimeout(aiTimer);
  renderer?.cancelAnimation();
  ({ state: progress, chess } = newMatch(progress, options));
  selected = null;
  phase = "ready";
  promotion = null;
  for (const id of ["menu-dialog", "content-dialog"]) if ($(id).open) $(id).close();
  renderer?.setPosition(boardOf(chess));
  cameraView("adventure");
  if (progress.human === "b" && progress.mode === "solo") cameraView("flip");
  analytics.start(progress.mode);
  highlight();
  showPiece(null);
  checkpoint();
  audio.unlock();
  syncPause();
  return true;
}
function choose(square) {
  if (!square || !playing() || !humanTurn() || phase !== "ready") return;
  const piece = chess.get(square);
  if (selected) {
    const choices = chess.moves({ square: selected, verbose: true }).filter((m) => m.to === square);
    if (choices.length) {
      if (choices.some((m) => m.promotion)) {
        promotion = { from: selected, to: square };
        showPromotion();
        return;
      }
      void play({ from: selected, to: square });
      return;
    }
  }
  selected = piece?.color === chess.turn() ? square : null;
  keyboardSquare = square;
  highlight();
  showPiece(square);
  if (selected) audio.play("select");
}
function showPromotion() {
  openContent(`<div class="eyebrow">A SCOUT’S MOMENT TO SHINE</div><h2>A new guardian rises.</h2><p>Choose the hero your pawn becomes.</p><div class="promotion-options">${["q",
 "r", "b", "n"].map((type) => `<button data-promote="${type}"><span>${PIECES[type].glyph}</span><small>${PIECES[type].role}</small></button>`).join("")}</div>`);
  for (const b of document.querySelectorAll("[data-promote]")) b.onclick = () => {
    const move = { ...promotion, promotion: b.dataset.promote };
    closeContent();
    void play(move);
  };
}
export async function play(input, { computer = false } = {}) {
  if (!playing() || phase === "animating" || !computer && !humanTurn() || computer && humanTurn() || progress.result) return false;
  let move;
  try {
    move = chess.move(input);
  } catch {
    return false;
  }
  if (!move) return false;
  const generation = epoch;
  progress.moves.push(uciOf(move));
  selected = null;
  phase = "animating";
  opponent.cancel();
  highlight();
  renderHUD();
  audio.play("move");
  $("battle-banner").hidden = !move.captured;
  const attack = move.captured ? renderer?.nextAttack(move.piece) : null;
  if (attack) {
    $("battle-banner").textContent = `${attack.super ? "✦ SUPER · " : ""}${PIECES[move.piece].role} · ${attack.name}`;
    $("battle-banner").dataset.super = String(attack.super);
  }
  syncClassicBoard();
  await renderer?.animateMove(move, boardOf(chess), { fast: !settings.battles, attack });
  if (generation !== epoch) return false;
  phase = "ready";
  $("battle-banner").hidden = true;
  const result = settleResult(progress, chess);
  highlight();
  renderHUD();
  showPiece(null);
  if (result) {
    captureScores();
    analytics.end(result.winner === null ? "completed" : progress.mode === "local" || result.winner === progress.human ? "won" : "lost");
    checkpoint();
    showResult();
  } else {
    checkpoint();
    if (chess.inCheck()) {
      audio.play("check");
      toast(`${SIDES[chess.turn()].short} is in check!`);
    }
    queueAI();
  }
  return true;
}
function queueAI() {
  clearTimeout(aiTimer);
  if (!playing() || humanTurn() || phase !== "ready" || progress.result) return;
  aiTimer = setTimeout(async () => {
    if (!playing() || humanTurn() || phase !== "ready") return;
    phase = "thinking";
    renderHUD();
    const fen = chess.fen(), generation = epoch;
    try {
      const move = await opponent.search(fen, progress.difficulty);
      if (generation !== epoch || !move || !playing() || chess.fen() !== fen) return;
      phase = "ready";
      const legal = chess.moves({ verbose: true }).find((m) => m.from === move.from && m.to === move.to && (!m.promotion || m.promotion === move.promotion));
      if (!legal) throw Error("The rival returned an invalid move.");
      await play({ from: legal.from, to: legal.to, promotion: legal.promotion }, { computer: true });
    } catch {
      if (generation !== epoch) return;
      phase = "ready";
      renderHUD();
      openContent('<div class="eyebrow">A MOMENT TO THINK</div><h2>The rival needs a breather.</h2><p>Your match is safe. Close this panel to retry the computer’s move.</p><div class="dialog-actions"><button class="primary-button" id="retry-ai">Try again</button></div>');
      $("retry-ai").onclick = closeContent;
    }
  }, 300);
}
function showResult() {
  const result = progress.result;
  if (!result) return;
  const won = result.winner && (progress.mode === "local" || result.winner === progress.human), title = result.winner ? `${SIDES[result.winner].short} triumphs.` : "A beautifully even tale.",
 reasons = { checkmate: "Checkmate. The kings have spoken.", stalemate: "Stalemate. No legal move remains.", material: "A draw: neither kingdom has enough pieces to force mate.",
 repetition: "A draw: this position has appeared three times.", "fifty-move": "A draw after fifty moves without a pawn move or capture.", resigned: "The other kingdom has accepted the resignation.",
 "move-limit": "A draw after 256 full moves." };
  audio.play(won ? "win" : "move");
  openContent(`<div class="eyebrow">THE CHAPTER IS COMPLETE</div><div class="result-medal">${result.winner ? "♛" : "✦"}</div><h2>${title}</h2><p>${reasons[result.reason]}</p><div class="result-summary"><div><strong>${Math.ceil(progress.moves.length / 2)}</strong><span>MOVES PLAYED</span></div><div><strong>${chess.history({
 verbose: true }).filter((m) => m.captured).length}</strong><span>LITTLE BATTLES</span></div></div>${progress.assisted ? '<p class="small-note">A practice match with undo. No ranked victory was added.</p>' : ""}<div class="dialog-actions"><button class="primary-button" id="again-button">Another adventure →</button><button class="outline-button" id="review-button">Explore the board</button></div>`);
  $("again-button").onclick = () => {
    closeContent();
    showMenu();
  };
  $("review-button").onclick = closeContent;
}
function showHistory() {
  openContent(`<div class="eyebrow">THE CHRONICLE</div><h2>Every move, remembered.</h2><p>${progress.mode === "solo" ? "Solo adventure" : "Side by side"} · ${DIFFICULTIES[progress.difficulty].label} ${progress.assisted ? "· Practice match" : ""}</p><div class="history-list">${historyHTML()}</div>`);
}
function showHelp() {
  openContent(`<div class="eyebrow">THE GARDEN’S RULES</div><h2>A timeless game.<br><em>A living little world.</em></h2><ol class="help-list"><li><strong>Make a move.</strong> Select a piece, then a legal destination on either board. The smaller Classic board uses standard black-and-white shapes. Selection and moves stay in sync, even when you start on one board and finish on the other. A ring marks a capture. Every piece has three attacks and a rare super move. Regular attacks cycle without repeating; a super has an 8% chance when eligible, with at least three regular attacks between supers for that piece type. Battles never change who wins the capture.</li><li><strong>Meet your heroes.</strong> Pawns are small scouts; knights ride mounts; bishops wear a tall split mitre; rooks are broad towers; queens wear a wide crown; kings carry a cross-crowned crest. Classic symbols mark each role. Select a piece to see its standard name and legal movement. The Worlds button changes all six character models and the board while preserving your match.</li><li><strong>Protect your king.</strong> Check must be answered. Checkmate wins. Castling, en passant, and all four promotion choices follow standard chess rules. Stalemate, insufficient material, threefold repetition, and the fifty-move rule draw automatically.</li><li><strong>Explore.</strong> Drag the 3D board to orbit; scroll or pinch to zoom. Captures automatically zoom in on the battle, then return to your view. Use ▦ for an overhea${
""}d view and ↻ to flip both boards. Arrow keys move the square cursor; Enter selects, Escape cancels. F toggles fullscreen.</li><li><strong>Play together.</strong> Side by side gives both kingdoms to two players on this device. Flip the camera whenever you wish. No network connection is required for play.</li><li><strong>Try a new idea.</strong> Undo takes back the last full turn against the computer, or one move in local play. Using undo makes this a practice match; it won’t add a ranked victory.</li></ol><div class="attack-guide">${Object.entries(ATTACKS).map(([type,
 attacks]) => `<div><strong>${PIECES[type].glyph} ${PIECES[type].role}</strong><span>${attacks.slice(0, 3).map((a) => a.name).join(" · ")}</span><small>✦ ${attacks[3].name} · rare super</small></div>`).join("")}</div><p class="credits">Rules: <a href="https://github.com/jhlywa/chess.js" target="_blank" rel="noopener">chess.js</a> · Computer opponent: <a href="https://github.com/josefjadrny/js-chess-engine" target="_blank" rel="noopener">js-chess-engine</a> · Graphics: Three.js. Open-source licenses are included with the game.</p>`);
}
function showSettings() {
  openContent(`<div class="eyebrow">MAKE THE WORLD YOURS</div><h2>A little atmosphere.</h2><div class="now-playing"><span aria-hidden="true">♫</span><div><strong>${SCORES[settings.theme].name}</strong><small>Original ${themeFor(settings.theme).short.toLowerCase()} score</small></div></div><label class="settings-row"><span>Music<small>A different instrumental score in each world.</small></span><input type="checkbox" id="music-option" ${settings.music ? "checked" : ""}></label><label class="settings-row"><span>Sound effects<small>Footsteps, weapons, spells and super moves.</small></span><input type="checkbox" id="effects-option" ${settings.effects ? "checked" : ""}></label><label class="settings-row"><span>Volume <output id="volume-value">${Math.round(settings.volume * 100)}%</output><small>The top-bar speaker mutes all audio.</small></span><input type="range" id="volume-option" min="0" max="100" value="${Math.round(settings.volume * 100)}" aria-label="Volume"></label><label class="settings-row"><span>Classic piece symbols<small>Recognize every pawn, knight, bishop, rook, queen and king.</small></span><input type="checkbox" id="symbols-option" ${settings.symbols ? "checked" : ""}></label><label class="settings-row"><span>Little battles<small>Three attacks and a rare super for every piece. Turn off for brisk transitions.</small></span><input type="checkbox" id="battle-option" ${settings.battles ? "checked" : ""}></label><label class="settings-row"><span>Reduced motion<small>Stil${
""}l characters and shorter transitions, without battle effects, automatic zoom or camera shake.</small></span><input type="checkbox" id="motion-option" ${settings.reduced ? "checked" : ""}></label><p class="small-note">Settings stay on this device. Attacks are cosmetic: every capture follows the chess rules.</p>`);
  const track = () => {
    preferences();
    analytics.track("feature_used", { feature: "settings" });
  };
  $("symbols-option").onchange = () => {
    settings.symbols = $("symbols-option").checked;
    renderer?.setSymbols(settings.symbols);
    track();
  };
  $("music-option").onchange = () => {
    settings.music = $("music-option").checked;
    audio.setMusic(settings.music);
    track();
  };
  $("effects-option").onchange = () => {
    settings.effects = $("effects-option").checked;
    audio.setEffects(settings.effects);
    track();
  };
  $("volume-option").oninput = () => {
    settings.volume = Number($("volume-option").value) / 100;
    audio.setVolume(settings.volume);
    $("volume-value").textContent = Math.round(settings.volume * 100) + "%";
    preferences();
  };
  $("volume-option").onchange = track;
  $("battle-option").onchange = () => {
    settings.battles = $("battle-option").checked;
    track();
  };
  $("motion-option").onchange = () => {
    settings.reduced = $("motion-option").checked;
    renderer?.setReduced(settings.reduced);
    track();
  };
}
function apply(value) {
  epoch++;
  opponent.cancel();
  clearTimeout(aiTimer);
  phase = "ready";
  selected = null;
  promotion = null;
  $("battle-banner").hidden = true;
  for (const id of ["menu-dialog", "content-dialog"]) if ($(id).open) $(id).close();
  try {
    ({ state: progress, chess } = restoreMatch(value));
  } catch {
    ({ state: progress, chess } = restoreMatch());
    toast("This chess save could not be opened. Its original copy is preserved.");
  }
  renderer?.setPosition(boardOf(chess));
  cameraView("adventure");
  if (progress.human === "b" && progress.mode === "solo") cameraView("flip");
  highlight();
  showPiece(null);
  renderHUD();
  if (!identityLoading && !platformPaused) {
    if (!progress.started) showMenu();
    else if (progress.result) showResult();
  }
  syncPause();
}
function saveStatus(state) {
  const labels = { loading: "Opening your save…", local: "Saved on this device · Guest", synced: "Saved to your account", queued: "Saved locally · waiting to sync",
 sending: "Saving to your account…", offline: "Offline · saved locally", unverified: "Verify your email to sync", choice: "Choose your chess save in Account",
 conflict: "Save choice needed · open Account", unsupported: "A newer save is preserved · open Account", error: "Cloud unavailable · open Account",
 "storage-error": "Saving unavailable · keep this tab open", "session-only": "Session only · keep this tab open" };
  $("save-status").textContent = labels[state.kind] || "Opening your save…";
}
$("new-game-form").onsubmit = (e) => {
  e.preventDefault();
  start({ mode: document.querySelector("input[name=mode]:checked").value, difficulty: $("difficulty").value, human: $("human-side").value });
};
for (const input of document.querySelectorAll("input[name=mode]")) input.onchange = syncMode;
$("new-game-button").onclick = showMenu;
$("menu-close").onclick = () => {
  $("menu-dialog").close();
  syncPause();
};
$("menu-dialog").addEventListener("cancel", (e) => {
  if (!progress.started) e.preventDefault();
});
$("content-close").onclick = closeContent;
for (const id of ["content-dialog", "menu-dialog"]) $(id).addEventListener("close", syncPause);
$("world-button").onclick = showWorlds;
$("world-options").innerHTML = worldChoices(true);
bindWorldChoices($("world-options"));
$("help-button").onclick = showHelp;
$("settings-button").onclick = showSettings;
$("history-button").onclick = $("mobile-history").onclick = showHistory;
$("sound-button").onclick = () => {
  settings.sound = audio.toggle();
  preferences();
  renderHUD();
  analytics.track("feature_used", { feature: "settings" });
};
$("undo-button").onclick = () => {
  if (phase === "animating" || paused()) return;
  epoch++;
  opponent.cancel();
  phase = "ready";
  if (undoTurn(progress, chess)) {
    selected = null;
    renderer?.setPosition(boardOf(chess));
    highlight();
    renderHUD();
    showPiece(null);
    checkpoint();
    toast("A second chance. This is now a practice match.");
    queueAI();
  }
};
$("resign-button").onclick = () => {
  if (phase === "animating") return;
  openContent('<div class="eyebrow">LOWER YOUR BANNER?</div><h2>Every hero needs a rest.</h2><p>Resigning ends this match. Your previous victories remain.</p><div class="dialog-actions"><button id="confirm-resign" class="primary-button">Resign match</button><button id="cancel-resign" class="outline-button">Keep playing</button></div>');
  $("cancel-resign").onclick = closeContent;
  $("confirm-resign").onclick = () => {
    const loser = progress.mode === "solo" ? progress.human : chess.turn();
    opponent.cancel();
    epoch++;
    phase = "ready";
    settleResult(progress, chess, { winner: loser === "w" ? "b" : "w", reason: "resigned" });
    analytics.end(progress.mode === "local" ? "completed" : "lost");
    checkpoint();
    renderHUD();
    showResult();
  };
};
for (const [id, view2] of [["orbit-camera", "adventure"], ["top-camera", "top"], ["flip-camera", "flip"], ["classic-flip", "flip"]]) $(id).onclick = () => {

  cameraView(view2);
  analytics.track("feature_used", { feature: "settings" });
};
async function fullscreen() {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("Fullscreen is unavailable in this browser.");
  }
}
$("fullscreen-button").hidden = !document.fullscreenEnabled;
$("fullscreen-button").onclick = fullscreen;
document.addEventListener("fullscreenchange", () => {
  $("fullscreen-button").setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen");
});
$("board").addEventListener("keydown", (e) => {
  if (paused() || !progress.started) return;
  if (e.key === "Escape") {
    cancelSelection();
    return;
  }
  if (e.key.toLowerCase() === "f") {
    e.preventDefault();
    void fullscreen();
    return;
  }
  if (e.key === "Enter" || e.code === "Space") {
    e.preventDefault();
    choose(keyboardSquare);
    return;
  }
  const dirs = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, 1], ArrowDown: [0, -1] };
  if (dirs[e.key]) {
    e.preventDefault();
    const [dx, dy] = dirs[e.key];
    keyboardSquare = FILES[Math.max(0, Math.min(7, FILES.indexOf(keyboardSquare[0]) + dx))] + Math.max(1, Math.min(8, Number(keyboardSquare[1]) + dy));
    highlight();
    renderer?.ring(keyboardSquare, 16777215);
    showPiece(keyboardSquare);
  }
});
window.addEventListener("blur", () => {
  focused = false;
  syncPause();
});
window.addEventListener("focus", () => {
  focused = true;
  syncPause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    captureScores();
    checkpoint();
  }
  syncPause();
});
window.addEventListener("pagehide", () => {
  captureScores();
  checkpoint();
});
document.addEventListener("pointerdown", () => audio.unlock(), { capture: true });
document.addEventListener("keydown", (e) => {
  if (!e.repeat) void audio.unlock();
}, { capture: true });
classicBoard = new ClassicBoard($("classic-board"), { onSquare: choose, onInspect: (sq) => {
  if (!selected && phase === "ready") showPiece(sq);
}, onCancel: cancelSelection });
try {
  renderer = new ChessRenderer($("board"), { theme: settings.theme, symbols: settings.symbols, onSquare: choose, onHover: (sq) => {
    if (!selected && phase === "ready") showPiece(sq);
  }, onBattle: (attack, phase2, index) => audio.battle(attack, phase2, index) });
  renderer.setReduced(settings.reduced);
  renderer.setPosition(boardOf(chess));
  $("loading").hidden = true;
} catch (error) {
  console.error("Chess graphics:", error);
  $("loading").hidden = true;
  $("graphics-error").hidden = false;
}
themeUI();
syncPause();
try {
  const sdk = await import("./arcade-sdk.js");
  const valid = (value) => {
    if (!contract.validState(value)) return false;
    try {
      restoreMatch(value);
      return true;
    } catch {
      return false;
    }
  };
  saves = sdk.createGameSaves({ gameId: "moss-marble", schemaVersion: 1, validate: valid, merge: contract.mergeRecords, onIdentity(s) {
    identityLoading = s.loading;
    apply(s.loading ? null : s.snapshot);
  }, onApply: apply, onStatus: saveStatus });
  scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting || !progress.started ? null : { ...progress.records }, isPlaying: playing });
  menu = sdk.mountGameMenu({ gameId: "moss-marble", title: "Moss & Marble", accountApi: saves.auth, saves, progress: { reset: resetProgress },
 saveSummary: (s) => s?.started ? `${s.mode === "local" ? "Two players" : "Solo"} · ${Math.ceil(s.moves.length / 2)} moves · ${s.records.wins} victories` : "A new woodland adventure",
 formatAllTime: (r) => `${r.wins || 0} computer victories · ${r.sageWins || 0} Sage victories`, saveDetails: "Match settings, complete legal move history and victories sync at move boundaries. An interrupted animation resumes at the previous settled move.",
 resetDescription: "Clear this chess match and resettable victories. Signed-in account bests remain.", saveHint: "A verified arcade account carries your kingdom across devices.",
 resetScope: () => saves.uid ? "Chess progress in my account" : "Chess guest progress on this device", resetContext: () => "Only Moss & Marble progress is reset. Other games, account bests and sound settings remain.",
 hasActiveRun: () => progress.started && !progress.result, async beforeNavigate() {
    captureScores();
    checkpoint();
    await savePending;
    await saves.flush();
  }, onOpenChange(open) {
    platformPaused = open;
    syncPause();
  } });
  $("save-status").onclick = () => menu.open();
  await saves.open(null);
} catch {
  identityLoading = false;
  if (saves) saves.blocked = true;
  saveStatus({ kind: "storage-error" });
  $("account-fallback").hidden = false;
  $("account-fallback").onclick = () => toast("Account services are unavailable. You can still play this session.");
  apply(null);
}
analytics.loaded();
export const inspect = () => ({ progress: structuredClone(progress), fen: chess.fen(), turn: chess.turn(), phase, paused: paused(), selected,
 theme: settings.theme, symbols: settings.symbols, pieces: renderer?.pieces.size, animation: renderer?.animation ? { piece: renderer.animation.attacker.type,
 capture: !!renderer.animation.defender, attack: renderer.animation.attack?.id, super: !!renderer.animation.attack?.super, age: renderer.animation.age } : null });
export const view = () => renderer;
export const sound = () => audio;
