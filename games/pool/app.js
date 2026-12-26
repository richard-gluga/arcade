import { createGameAnalytics } from "./arcade-sdk.js";
import { rack, step, strike, moving, legalTargets, ballGroup, otherGroup, canPlace, placeCue, evaluateShot, aiShot, DT } from "./physics.js";
import { PoolRenderer, COLORS } from "./renderer.js";
import { ShotPredictor } from "./prediction.js";
import { PoolAudio } from "./audio.js";
import { VIEWS } from "./views.js";
import { createProgressStorage, createGameSaves, createGameScores, mountGameMenu } from "./arcade-sdk.js";
import { createPoolProgress, summary, formatBest } from "./cloud-save.js";
const $ = (id) => document.getElementById(id), money = (n) => "$" + n.toLocaleString("en-US");
const SAVE_KEY = "baize-career-v1";
const legacy = createProgressStorage({ gameId: "pool", keys: [SAVE_KEY] });
let platformPaused = false, identityLoading = true, resetLocked = false, arcadeMenu;
const isPaused = () => platformPaused || identityLoading || resetLocked;
export const EVENTS = [
  { id: "club", name: "The Club Open", venue: "THE CLUB ROOM", rounds: 2, prize: 1e3, unlock: 0, difficulty: 0.25, names: ["Alex Morgan", "Jamie Reid"] },
  { id: "city", name: "Metropolitan Masters", venue: "THE CITY CIRCUIT", rounds: 3, prize: 5e3, unlock: 2, difficulty: 0.58, names: ["Taylor Brooks",
 "Jordan Lee", "Casey Hart"] },
  { id: "championship", name: "The Baize Championship", venue: "THE CHAMPIONSHIP ROOM", rounds: 3, prize: 12e3, unlock: 5, difficulty: 0.86,
 names: ["Riley Chen", "Morgan Blake", "Avery King"] }
];
const PREFERENCES = "baize-preferences-v1";
let preferences = {};
try {
  preferences = JSON.parse(localStorage.getItem(PREFERENCES)) || {};
} catch {
}
const freshCareer = () => ({ wins: 0, losses: 0, earnings: 0, titles: 0, history: [] });
const saved = null;
export const game = { profile: saved?.profile || null, career: saved?.career || freshCareer(), tournament: saved?.tournament || null, match: saved?.match || null,
 balls: saved?.balls || rack(), angle: 0, power: 0.65, side: 0, roll: 0, view: VIEWS.includes(preferences.view) ? preferences.view : "top", prediction: true,
 moving: false, placement: saved?.placement || false, sound: preferences.sound !== false, music: preferences.music !== false, volume: Number.isFinite(preferences.volume) ? Math.max(0,
 Math.min(1, preferences.volume)) : 0.45 };
let renderer, predictor, predictionDirty = true, controlsDirty = false, frameRequest = 0, accumulator = 0, lastFrame = 0, shot = null, aiTimer = null,
 toastTimer = null, pocketTimer = null;
export const audio = new PoolAudio({ music: game.music, sound: game.sound, volume: game.volume });
let currentEvents = [], matchSequence = 0;
const analytics = createGameAnalytics({ gameId: "pool", isPlaying: () => !!game.profile && !!game.match && !game.match.completed && !isPaused() && !document.querySelector("dialog[open]") && !document.querySelector("[popover]:popover-open"),
 mode: () => game.match?.practice ? "practice" : "tournament" });
function snapshot() {
  return { version: 1, profile: game.profile, career: game.career, tournament: game.tournament, match: game.match, balls: game.balls, placement: game.placement };
}
function save() {
  if (identityLoading || resetLocked || game.moving || !game.profile) return;
  if (game.match?.completed) void saves.scores.checkpoint({ immediate: true });
  try {
    const pending = progress.checkpoint(snapshot());
    if (pending) void pending.catch(() => {
      $("save-status").textContent = "Saving unavailable — keep this tab open";
    });
  } catch {
    $("save-status").textContent = "This checkpoint could not be saved. Keep this tab open.";
  }
}
function updateAvatar(id) {
  const image = $(id).querySelector("img"), gender = game.profile?.avatar === "female" ? "female" : "male", source = `./assets/portraits/player-${gender}-v1.webp`;
  if (image.getAttribute("src") !== source) image.src = source;
  image.alt = `${gender === "female" ? "Female" : "Male"} player portrait`;
}
function savePreferences() {
  try {
    localStorage.setItem(PREFERENCES, JSON.stringify({ view: game.view, music: game.music, sound: game.sound, volume: game.volume }));
  } catch {
  }
}
function syncAudio() {
  audio.setActive(!isPaused() && !!game.profile && !document.hidden && true && !document.querySelector("dialog[open]") && !$("club-panel").matches(":popover-open"));
}
function unlockAudio() {
  if (game.music || game.sound) void audio.unlock().then(syncAudio);
}
function syncAudioControls() {
  for (const [id, key, label] of [["music-button", "music", "Music"], ["sound-button", "sound", "Effects"]]) {
    $(id).textContent = `${label} ${game[key] ? "on" : "off"}`;
    $(id).setAttribute("aria-pressed", String(game[key]));
    $(id).setAttribute("aria-label", `Turn ${label.toLowerCase()} ${game[key] ? "off" : "on"}`);
  }
  $("volume").value = Math.round(game.volume * 100);
}
const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const event = () => EVENTS.find((e) => e.id === game.tournament?.id);
const roundName = (index, total) => index === total - 1 ? "Final" : index === total - 2 ? "Semifinal" : "Quarterfinal";
const ready = () => !isPaused() && !!game.profile && !!renderer && !game.moving && !game.match?.completed && game.match?.turn === "human";
function toast(message, time = 3800) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), time);
}
function showPocket(id) {
  const badge = document.createElement("span");
  badge.className = "pocket-ball";
  badge.textContent = id || "•";
  badge.style.setProperty("--ball", COLORS[id]);
  if (id > 8) badge.classList.add("striped");
  const label = document.createElement("span");
  label.textContent = id === 0 ? "Scratch" : `Ball ${id} pocketed`;
  const feedback = $("pocket-feedback");
  feedback.replaceChildren(badge, label);
  feedback.dataset.foul = String(id === 0);
  feedback.classList.remove("show");
  void feedback.offsetWidth;
  feedback.classList.add("show");
  clearTimeout(pocketTimer);
  pocketTimer = setTimeout(() => feedback.classList.remove("show"), 2200);
}
function closeTrays() {
  for (const id of ["audio-panel", "fine-panel", "club-panel"]) if ($(id).matches(":popover-open")) $(id).hidePopover();
}
function openDialog(html) {
  closeTrays();
  $("dialog-content").innerHTML = html;
  if (!$("content-dialog").open) $("content-dialog").showModal();
  syncAudio();
}
function closeDialog() {
  $("content-dialog").close();
  syncAudio();
}
function wake() {
  if (!isPaused() && !frameRequest && !document.hidden) frameRequest = requestAnimationFrame(frame);
}
function markDirty() {
  predictionDirty = true;
  predictor?.invalidate();
  if (renderer) renderer.needsRender = true;
  wake();
}
function sound(type, strength = 0.4, pan = 0) {
  if (!isPaused()) audio.effect(type, strength, pan);
}
export function startMatch({ practice = true } = {}) {
  if (isPaused()) return false;
  clearTimeout(aiTimer);
  clearTimeout(toastTimer);
  $("toast").classList.remove("show");
  matchSequence++;
  shot = null;
  currentEvents = [];
  accumulator = 0;
  clearTimeout(pocketTimer);
  $("pocket-feedback").classList.remove("show");
  game.balls = rack();
  game.moving = false;
  game.placement = false;
  game.angle = 0;
  game.power = 0.82;
  game.side = game.roll = 0;
  const e = event();
  game.match = { practice, turn: "human", groups: { human: null, ai: null }, isBreak: true, shots: 0, completed: false, opponent: practice ? "Alex Morgan" : e.names[game.tournament.round] };
  analytics.start(practice ? "practice" : "tournament");
  markDirty();
  syncControls();
  updateUI();
  save();
}
export function enterTournament(id) {
  if (isPaused()) throw new Error("Close the arcade menu before playing.");
  const e = EVENTS.find((e2) => e2.id === id);
  if (!e || game.career.wins < e.unlock || game.moving || game.tournament) throw new Error("This tournament is not available right now.");
  game.tournament = { id, round: 0 };
  startMatch({ practice: false });
  closeDialog();
  toast(`${e.name} · ${roundName(0, e.rounds)}. Your break.`);
}
export function setAim({ angle = game.angle, power = game.power, side = game.side, roll = game.roll } = {}) {
  if (isPaused()) return false;
  if (![angle, power, side, roll].every(Number.isFinite) || power < 0.05 || power > 1 || Math.abs(side) > 1 || Math.abs(roll) > 1) throw new Error("Invalid shot settings.");
  game.angle = Math.atan2(Math.sin(angle), Math.cos(angle));
  game.power = power;
  const length = Math.hypot(side, roll), scale = length > 1 ? 1 / length : 1;
  game.side = side * scale;
  game.roll = roll * scale;
  markDirty();
  controlsDirty = true;
}
export function takeShot() {
  if (!ready() || game.placement) return false;
  launchShot("human");
  return true;
}
function launchShot(shooter) {
  if (isPaused() || game.moving || game.match.completed) return;
  closeTrays();
  save();
  shot = { shooter, group: game.match.groups[shooter], targets: legalTargets(game.balls, game.match.groups[shooter]).map((b) => b.id), isBreak: game.match.isBreak };
  currentEvents = [];
  game.moving = true;
  game.match.shots++;
  game.placement = false;
  predictor?.invalidate();
  predictionDirty = false;
  lastFrame = performance.now();
  accumulator = 0;
  strike(game.balls, game.angle, game.power, game.side, game.roll);
  unlockAudio();
  sound("cue", game.power);
  wake();
  renderer?.setPaths(null, false);
  updateUI();
}
export function settleShot(events = currentEvents) {
  if (isPaused() || !shot) return;
  game.moving = false;
  for (const b of game.balls) {
    b.vx = b.vz = 0;
    b.roll = b.side = 0;
  }
  const result = evaluateShot({ balls: game.balls, events, ...shot });
  const shooter = shot.shooter, opponent = shooter === "human" ? "ai" : "human";
  game.match.isBreak = false;
  shot = null;
  if (result.rerack) {
    toast("8-ball on the break — a fresh rack.");
    const practice = game.match.practice;
    startMatch({ practice });
    return;
  }
  if (result.winner) {
    finishMatch(result.winner === "shooter" ? shooter : opponent, result.foul);
    return;
  }
  if (result.group && !game.match.groups[shooter]) {
    game.match.groups[shooter] = result.group;
    game.match.groups[opponent] = otherGroup(result.group);
  }
  if (result.foul) {
    game.match.turn = opponent;
    placeCue(game.balls);
    game.placement = opponent === "human";
    if (game.placement && game.view === "cue") setView("split");
    toast(`${result.foul} ${opponent === "human" ? "Ball in hand: click the cloth to place the cue ball." : "Opponent has ball in hand."}`, 5500);
  } else {
    game.match.turn = result.keepTurn ? shooter : opponent;
    toast(result.keepTurn ? shooter === "human" ? "Nicely done. Your turn again." : `${game.match.opponent} keeps the table.` : opponent === "human" ? "Your turn. Find your next shot." : `${game.match.opponent} is lining up.`);
  }
  game.side = game.roll = 0;
  game.power = 0.5;
  markDirty();
  syncControls();
  updateUI();
  save();
  scheduleAI();
}
function scheduleAI() {
  clearTimeout(aiTimer);
  if (!game.profile || isPaused() || game.match?.completed || game.match?.turn !== "ai" || game.moving) return;
  const sequence = matchSequence;
  aiTimer = setTimeout(() => {
    if (isPaused() || sequence !== matchSequence || game.match?.completed || game.match?.turn !== "ai") return;
    const choice = aiShot(game.balls, game.match.groups.ai, event()?.difficulty ?? 0.25);
    Object.assign(game, { angle: choice.angle, power: choice.power, side: 0, roll: 0 });
    syncControls();
    markDirty();
    aiTimer = setTimeout(() => {
      if (!isPaused() && sequence === matchSequence && game.match.turn === "ai" && !game.match.completed) launchShot("ai");
    }, 600);
  }, 1050);
}
function finishMatch(winner, foul) {
  if (game.match.completed) return;
  analytics.end(winner === "human" ? "won" : "lost");
  game.match.completed = true;
  game.match.winner = winner;
  game.match.foul = foul;
  const won = winner === "human", e = event();
  let title = won ? "That’s your rack." : "A lesson for the next rack.", detail = won ? "A clean finish. Nicely played." : `${game.match.opponent} takes this one.`,
 prize = 0, next = false;
  if (!game.match.practice) {
    if (won) {
      game.career.wins++;
      if (game.tournament.round === e.rounds - 1) {
        prize = e.prize;
        game.career.earnings += prize;
        game.career.titles++;
        title = "A new club champion.";
        detail = `You won ${e.name}. The trophy is yours.`;
        game.career.history.unshift({ event: e.name, result: "Champion", prize, date: Date.now() });
        game.tournament = null;
      } else {
        game.tournament.round++;
        next = true;
        title = "One step closer.";
        detail = `You’re through to the ${roundName(game.tournament.round, e.rounds).toLowerCase()} of ${e.name}.`;
      }
    } else {
      game.career.losses++;
      title = "Your run ends here.";
      detail = `${e.name} · ${roundName(game.tournament.round, e.rounds)}. Another tournament is always waiting.`;
      game.career.history.unshift({ event: e.name, result: roundName(game.tournament.round, e.rounds), prize: 0, date: Date.now() });
      game.tournament = null;
    }
    game.career.history = game.career.history.slice(0, 20);
  }
  game.match.result = { won, title, detail, prize, next, practice: game.match.practice, foul };
  save();
  updateUI();
  renderer?.setPaths(null, false);
  showResult();
}
function showResult() {
  const r = game.match.result;
  if (!r) return;
  openDialog(`<div class="eyebrow">${r.practice ? "PRACTICE COMPLETE" : r.won ? "MATCH WON" : "MATCH COMPLETE"}</div><div class="result-medal">${r.won ? "♛" : "8"}</div><h2>${escapeHTML(r.title)}</h2><p>${escapeHTML(r.detail)}${r.foul ? " " + escapeHTML(r.foul) : ""}</p>${r.prize ? `<div class="result-prize">${money(r.prize)}</div><p>Prize money added to your career</p>` : ""}<div class="dialog-actions"><button class="primary-button" id="result-continue">${r.next ? "Play the next round" : r.practice ? "Play another rack" : "Back to tournaments"}</button><button class="outline-button" id="result-career">View career</button></div>`);
  $("result-continue").onclick = () => {
    if (r.next) {
      startMatch({ practice: false });
      closeDialog();
    } else if (r.practice) {
      startMatch();
      closeDialog();
    } else showTournaments();
  };
  $("result-career").onclick = showCareer;
}
function updateUI() {
  const m = game.match, e = event(), isHuman = m?.turn === "human", canShoot = ready() && !game.placement;
  document.querySelector(".app").dataset.turn = m?.turn || "human";
  document.querySelector(".app").dataset.motion = String(game.moving);
  $("profile-name").textContent = game.profile?.name || "Your career";
  $("player-name").textContent = game.profile?.name || "You";
  updateAvatar("profile-avatar");
  updateAvatar("score-avatar");
  $("opponent-name").textContent = m?.opponent || "Alex Morgan";
  for (const who of ["human", "ai"]) {
    const group = m?.groups[who], prefix = who === "human" ? "player" : "opponent";
    const targets = group ? legalTargets(game.balls, group) : [];
    $(prefix + "-group").textContent = group ? targets.length === 1 && targets[0].id === 8 ? "On the 8-ball" : group[0].toUpperCase() + group.slice(1) : "Open table";
    $(prefix + "-balls").innerHTML = group ? game.balls.filter((b) => ballGroup(b.id) === group).map((b) => `<span class="inventory-ball ${b.active ? "" : "potted"}" title="Ball ${b.id}${b.active ? "" : " pocketed"}" style="background:${b.id > 8 ? `linear-gradient(#eee 20%,${COLORS[b.id]} 20%,${COLORS[b.id]} 80%,#eee 80%)` : COLORS[b.id]}"></span>`).join("") : "";
  }
  $("human-score").classList.toggle("current", isHuman);
  $("opponent-score").classList.toggle("current", !isHuman);
  $("round-label").textContent = e ? roundName(game.tournament.round, e.rounds).toUpperCase() : "PRACTICE";
  $("match-eyebrow").textContent = e ? `${e.venue} · ${roundName(game.tournament.round, e.rounds).toUpperCase()}` : "AFTER HOURS / TABLE 01";
  $("match-title").textContent = e ? e.name : "Your table. Your night.";
  $("shot-number").textContent = m?.isBreak ? "YOUR OPENING SHOT" : `SHOT ${String((m?.shots || 0) + 1).padStart(2, "0")} / 8-BALL`;
  $("shot-heading").textContent = m?.completed ? "Rack complete." : game.placement ? "Ball in hand." : game.moving ? "Watch it roll." : !isHuman ? "The rival’s move." : m.isBreak ? "Make the break." : "Find your angle.";
  $("turn-badge").textContent = m?.completed ? "Rack complete" : game.moving ? "In motion" : isHuman ? "Your turn" : "Opponent’s turn";
  $("shoot-button").disabled = !canShoot;
  $("shoot-button").innerHTML = (m?.completed ? "Rack complete" : game.placement ? "Place the cue ball" : game.moving ? "Balls in motion" : !isHuman ? "Opponent’s turn" : "Take the shot") + " <kbd>SPACE</kbd>";
  $("shot-message").textContent = m?.completed ? "Open your career or start the next rack." : game.placement ? "Ball in hand. Click a clear spot on the cloth to place your cue ball." : game.moving ? "Let the balls settle. Your next angle is waiting." : !isHuman ? `${m.opponent} is choosing a shot.` : m.isBreak ? "The table is yours. Line up the break and let it fly." : "Find your angle, set your spin, and make it count.";
  $("table-hint").textContent = game.placement ? "Ball in hand · click to place the cue ball" : game.view === "split" ? "Two perspectives. One shot." : game.view === "cue" ? "Drag left or right to aim down the cue" : "Click the cloth to aim · Set power · Take the shot";
  for (const id of ["power", "aim-angle", "side-spin", "top-spin", "reset-spin"]) $(id).disabled = !ready();
  $("rerack-button").disabled = !m?.practice || game.moving;
  $("career-wins").textContent = game.career.wins;
  $("career-money").textContent = money(game.career.earnings);
}
function syncControls() {
  $("power").value = Math.round(game.power * 100);
  $("power-value").innerHTML = Math.round(game.power * 100) + "<span>%</span>";
  $("power").style.background = `linear-gradient(to right,var(--gold) ${game.power * 100}%,#405044 ${game.power * 100}%)`;
  const degrees = game.angle * 180 / Math.PI;
  $("aim-angle").value = degrees;
  $("aim-value").textContent = degrees.toFixed(1) + "°";
  $("side-spin").value = Math.round(game.side * 100);
  $("top-spin").value = Math.round(game.roll * 100);
  $("side-value").textContent = Math.round(game.side * 100);
  $("top-value").textContent = Math.round(game.roll * 100);
  const horizontal = Math.abs(game.side) > 0.1 ? game.side < 0 ? "Left" : "Right" : "", vertical = Math.abs(game.roll) > 0.1 ? game.roll > 0 ? "Topspin" : "Backspin" : "";
  $("spin-type").textContent = [horizontal, vertical].filter(Boolean).join(" + ") || "Center ball";
  $("spin-description").textContent = vertical ? game.roll > 0 ? "Follow through after contact." : "Draw back after contact." : horizontal ? "Change the angle off cushions." : "A clean, natural roll.";
  drawSpin();
}
function drawSpin() {
  const c = $("spin-pad"), ctx = c.getContext("2d"), center = 75, r = 53;
  ctx.clearRect(0, 0, 150, 150);
  const grad = ctx.createRadialGradient(58, 49, 2, 75, 75, 56);
  grad.addColorStop(0, "#fffdf0");
  grad.addColorStop(0.72, "#e2dfca");
  grad.addColorStop(1, "#9caa98");
  ctx.shadowColor = "#0005";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(center, center, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.shadowOffsetY = 0;
  ctx.strokeStyle = "#73847055";
  ctx.setLineDash([3, 4]);
  ctx.beginPath();
  ctx.moveTo(25, 75);
  ctx.lineTo(125, 75);
  ctx.moveTo(75, 25);
  ctx.lineTo(75, 125);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(75, 75, 35, 0, Math.PI * 2);
  ctx.stroke();
  ctx.setLineDash([]);
  const x = 75 + game.side * 42, y = 75 - game.roll * 42;
  ctx.fillStyle = "#9b7439";
  ctx.strokeStyle = "#fff9e5";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}
function viewLabels(panes) {
  $("table-stage").dataset.layout = panes.length === 2 && panes[1].y > panes[0].y ? "stacked" : "side";
  for (const name of ["top", "cue"]) {
    const label = $(name + "-pane"), pane = panes.find((p) => p.view === name);
    label.hidden = game.view !== "split" || !pane;
    if (pane) Object.assign(label.style, { left: pane.x + "px", top: pane.y + "px", width: pane.width + "px", height: pane.height + "px" });
  }
}
export function setView(view) {
  if (isPaused()) return false;
  if (!VIEWS.includes(view)) throw new Error("Unknown camera view.");
  if (game.placement && view === "cue") view = "split";
  game.view = view;
  $("table-stage").dataset.view = view;
  renderer?.setView(view);
  for (const value of VIEWS) {
    $(value + "-view").classList.toggle("selected", view === value);
    $(value + "-view").setAttribute("aria-pressed", String(view === value));
  }
  $("view-indicator").textContent = view === "split" ? "DUAL CAMERA" : view === "top" ? "OVERHEAD VIEW" : "DOWN THE CUE";
  updateUI();
  savePreferences();
  wake();
}
function showTournaments() {
  if (game.moving) {
    toast("Let the current shot finish first.");
    return;
  }
  const active = event();
  openDialog(`<div class="eyebrow">THE TOURNAMENT CIRCUIT</div><h2>Earn your place at the table.</h2><p>Win each rack to advance. Every match win counts toward your career; lift the trophy to collect the prize. Entry is always free.</p>${active ? `<div class="event-card"><div><div class="event-meta">TOURNAMENT IN PROGRESS</div><h3>${active.name}</h3><p>${roundName(game.tournament.round,
 active.rounds)}</p></div><div class="prize">${money(active.prize)}</div><button class="primary-button" id="resume-tournament">Continue tournament</button></div><div class="dialog-actions"><button class="text-button" id="withdraw-tournament">Withdraw from this tournament</button></div>` : `<div class="event-list">${EVENTS.map((e) => {

    const locked = game.career.wins < e.unlock;
    return `<article class="event-card"><div><div class="event-meta">${e.venue}</div><h3>${e.name}</h3><p>${2 ** e.rounds} players · ${e.rounds} rounds · ${e.difficulty < 0.4 ? "Club" : e.difficulty < 0.7 ? "Circuit" : "Expert"} opponents</p></div><div class="prize">${money(e.prize)}</div><button class="${locked ? "outline-button" : "primary-button"}" data-event="${e.id}" ${locked ? "disabled" : ""}>${locked ? `Unlocks at ${e.unlock} career wins` : "Enter tournament"}</button></article>`;
  }).join("")}</div>`}`);
  document.querySelectorAll("[data-event]").forEach((b) => b.onclick = () => enterTournament(b.dataset.event));
  if (active) {
    $("resume-tournament").onclick = () => {
      if (game.match.completed) startMatch({ practice: false });
      closeDialog();
    };
    $("withdraw-tournament").onclick = () => openDialog(`<div class="eyebrow">LEAVE TOURNAMENT</div><h2>Call it a night?</h2><p>You will lose your place in ${active.name}. Your previous career wins and prize money stay with you.</p><div class="dialog-actions"><button id="confirm-withdraw" class="primary-button">Withdraw</button><button id="cancel-withdraw" class="outline-button">Keep playing</button></div>`) || wireWithdrawal();
  }
}
function wireWithdrawal() {
  $("confirm-withdraw").onclick = () => {
    game.tournament = null;
    startMatch();
    closeDialog();
  };
  $("cancel-withdraw").onclick = closeDialog;
}
function showCareer() {
  const c = game.career;
  openDialog(`<div class="eyebrow">${escapeHTML(game.profile?.name || "YOUR")} · PLAYER RECORD</div><h2>Your story on the cloth.</h2><p>Every tournament rack is a chance to climb. Practice games are a place to sharpen your shot.</p><div class="career-stats"><div><strong>${c.wins}</strong><span>Match wins</span></div><div><strong>${money(c.earnings)}</strong><span>Prize money</span></div><div><strong>${c.titles}</strong><span>Tournament titles</span></div></div><p>${c.wins + c.losses} tournament matches played · ${c.losses} losses</p><h3>Recent tournaments</h3>${c.history.length ? `<ul class="history">${c.history.map((h) => `<li><span>${escapeHTML(h.event)}<br><small>${escapeHTML(h.result)} · ${new Date(h.date).toLocaleDateString()}</small></span><span>${money(h.prize)}</span></li>`).join("")}</ul>` : '<p style="margin-top:14px">Your record starts with your first tournament.</p>'}<div class="dialog-actions"><button class="primary-button" id="career-tournaments">Find a tournament</button><button class="outline-button" id="edit-profile">Edit player</button></div><p class="small-note" style="margin-top:20px">Verified arcade accounts can sync careers and keep personal bests. Open Account to check your save status. Guest careers stay on this device. Prize money is fictional.</p>`);
  $("career-tournaments").onclick = showTournaments;
  $("edit-profile").onclick = () => {
    closeDialog();
    showWelcome();
  };
}
function showWelcome() {
  const p = game.profile;
  $("player-input").value = p?.name || "Player One";
  document.querySelector(`input[name=avatar][value=${p?.avatar || "male"}]`).checked = true;
  syncAvatarSelection();
  $("start-button").textContent = p ? "Save player" : "Step up to the table";
  $("welcome-dialog").showModal();
  syncAudio();
}
function syncAvatarSelection() {
  document.querySelectorAll(".avatar-option").forEach((el) => el.classList.toggle("selected", el.querySelector("input").checked));
}
function showHelp() {
  openDialog(`<div class="eyebrow">A FEW CLUB RULES</div><h2>Find your angle.</h2><ol class="help-list"><li><strong>Aim:</strong> click or drag on the overhead table. Split view shows both cameras at once: click the overhead pane to aim or drag left/right in the cue pane. The views share one shot. On a phone the panes stack vertically; the single overhead camera turns the table to fit portrait screens. Use ← and → for fine aim (hold Shift for finer aim).</li><li><strong>Power & spin:</strong> adjust shot power, then click the cue-ball control. Topspin follows after contact; backspin draws back. Left and right spin change cushion rebounds. Adjust shot opens keyboard-accessible sliders for fine adjustments.</li><li><strong>Shoot:</strong> press Space or Take the shot. V cycles Split, Top down and Cue view. F enters or exits fullscreen. Open the music-note button for music, effects and volume; volume and camera preferences stay on this device. Prediction shows the simulated cue-ball path in cream and first object-ball path in mint. Power and spin both affect it.</li><li><strong>8-ball:</strong> pocket a solid or stripe after the break to claim that group. Clear your group, then pocket the 8-ball to win. An early 8-ball, or scratching while sinking it, loses the rack.</li><li><strong>Fouls:</strong> scratching, missing every ball, hitting the wrong group first, or failing to reach a cushion or pocket after contact gives the other player ball in hand. Click a clear spot in top-dow${
""}n view to place it.</li><li><strong>The break:</strong> groups stay open. An 8-ball on the break starts a fresh rack. This is casual 8-ball: no called pockets or four-cushion break requirement.</li><li><strong>Career:</strong> beat computer opponents in consecutive tournament rounds. Tournament match wins unlock tougher events. Win a final to collect fictional prize money; practice does not affect your record.</li></ol><p>The spin model is an approximation for play, not a professional billiards simulator. Careers and settled tables save locally and can sync to a verified arcade account. A shot in motion restores the previous settled table.</p>`);
}
$("welcome-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("player-input").value.trim();
  if (!name) {
    $("player-input").setCustomValidity("Enter a player name.");
    $("player-input").reportValidity();
    return;
  }
  const firstPlayer = !game.profile;
  game.profile = { name, avatar: document.querySelector("input[name=avatar]:checked").value };
  $("welcome-dialog").close();
  if (!game.match) startMatch();
  else if (firstPlayer && !game.match.completed) analytics.start(game.match.practice ? "practice" : "tournament");
  markDirty();
  updateUI();
  save();
  scheduleAI();
  unlockAudio();
  syncAudio();
});
$("player-input").addEventListener("input", () => $("player-input").setCustomValidity(""));
document.querySelectorAll("input[name=avatar]").forEach((el) => el.onchange = syncAvatarSelection);
$("welcome-dialog").addEventListener("cancel", (e) => {
  if (!game.profile) e.preventDefault();
});
$("close-dialog").onclick = closeDialog;
$("enter-tournament").onclick = showTournaments;
$("club-panel").addEventListener("toggle", syncAudio);
$("audio-button").addEventListener("click", () => {
  if ($("club-panel").matches(":popover-open")) $("club-panel").hidePopover();
});
$("career-nav").onclick = $("profile-button").onclick = showCareer;
$("help-button").onclick = showHelp;
for (const view of VIEWS) $(view + "-view").onclick = () => {
  setView(view);
  analytics.track("feature_used", { feature: "settings" });
};
$("prediction-toggle").onchange = (e) => {
  game.prediction = e.target.checked;
  markDirty();
  if (!game.prediction) renderer?.setPaths(null, false);
};
$("power").oninput = (e) => setAim({ power: Number(e.target.value) / 100 });
$("aim-angle").oninput = (e) => setAim({ angle: Number(e.target.value) * Math.PI / 180 });
$("side-spin").oninput = (e) => setAim({ side: Number(e.target.value) / 100 });
$("top-spin").oninput = (e) => setAim({ roll: Number(e.target.value) / 100 });
$("reset-spin").onclick = () => setAim({ side: 0, roll: 0 });
$("shoot-button").onclick = takeShot;
$("rerack-button").onclick = () => {
  if (game.match?.practice && !game.moving) {
    startMatch();
    toast("Fresh rack. Your break.");
  }
};
for (const [id, key] of [["music-button", "music"], ["sound-button", "sound"]]) $(id).onclick = () => {
  game[key] = !game[key];
  if (key === "music") audio.setMusic(game.music);
  else audio.setSfx(game.sound);
  syncAudioControls();
  savePreferences();
  unlockAudio();
  analytics.track("feature_used", { feature: "settings" });
};
$("volume").oninput = (e) => {
  game.volume = Number(e.target.value) / 100;
  audio.setVolume(game.volume);
  savePreferences();
};
$("volume").onchange = () => analytics.track("feature_used", { feature: "settings" });
function syncFullscreen() {
  const active = !!document.fullscreenElement;
  const button = $("fullscreen-button");
  button.setAttribute("aria-pressed", String(active));
  button.setAttribute("aria-label", active ? "Exit fullscreen" : "Enter fullscreen");
  button.title = active ? "Exit fullscreen (F)" : "Fullscreen (F)";
}
async function toggleFullscreen() {
  if (isPaused()) return;
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
    analytics.track("feature_used", { feature: "settings" });
  } catch {
    toast("Fullscreen is unavailable here. The table still fits your screen.");
  }
  syncFullscreen();
}
$("fullscreen-button").hidden = !document.fullscreenEnabled;
$("fullscreen-button").onclick = () => {
  closeTrays();
  void toggleFullscreen();
};
document.addEventListener("fullscreenchange", () => {
  syncFullscreen();
  markDirty();
});
document.addEventListener("pointerdown", unlockAudio, { capture: true });
document.addEventListener("keydown", (e) => {
  if (!e.repeat) unlockAudio();
}, { capture: true });
for (const id of ["content-dialog", "welcome-dialog"]) $(id).addEventListener("close", syncAudio);
window.addEventListener("blur", () => audio.setActive(false));
window.addEventListener("focus", syncAudio);
window.addEventListener("pagehide", () => audio.setActive(false));
let draggingSpin = false;
function spinInput(e) {
  if (!ready()) return;
  const r = $("spin-pad").getBoundingClientRect();
  setAim({ side: Math.max(-1, Math.min(1, (e.clientX - r.left - r.width / 2) / (r.width * 0.28))), roll: Math.max(-1, Math.min(1, -(e.clientY - r.top - r.height / 2) / (r.height * 0.28))) });
}
$("spin-pad").onpointerdown = (e) => {
  draggingSpin = true;
  $("spin-pad").setPointerCapture(e.pointerId);
  spinInput(e);
};
$("spin-pad").onpointermove = (e) => {
  if (draggingSpin) spinInput(e);
};
$("spin-pad").onpointerup = $("spin-pad").onpointercancel = () => draggingSpin = false;
$("spin-pad").onkeydown = (e) => {
  if (!ready() || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home"].includes(e.key)) return;
  e.preventDefault();
  e.stopPropagation();
  if (e.key === "Home") setAim({ side: 0, roll: 0 });
  else setAim({ side: Math.max(-1, Math.min(1, game.side + (e.key === "ArrowLeft" ? -0.05 : e.key === "ArrowRight" ? 0.05 : 0))), roll: Math.max(-1,
 Math.min(1, game.roll + (e.key === "ArrowUp" ? 0.05 : e.key === "ArrowDown" ? -0.05 : 0))) });
};
let draggingTable = false, lastPointerX = 0, dragView = null;
function tableInput(e) {
  if (!ready() || !renderer || renderer.paneAt(e.clientX, e.clientY)?.view !== "top") return;
  const point = renderer.tablePoint(e.clientX, e.clientY);
  if (!point) return;
  if (game.placement) {
    if (canPlace(game.balls, point.x, point.z)) {
      placeCue(game.balls, point.x, point.z);
      game.placement = false;
      draggingTable = false;
      markDirty();
      updateUI();
      save();
      toast("Cue ball placed. Aim your shot.");
    } else toast("Choose a clear spot inside the cushions.");
    return;
  }
  {
    const cue = game.balls.find((b) => b.id === 0);
    setAim({ angle: Math.atan2(point.z - cue.z, point.x - cue.x) });
  }
}
$("table").onpointerdown = (e) => {
  if (!ready()) return;
  const pane = renderer.paneAt(e.clientX, e.clientY);
  if (!pane) return;
  dragView = pane.view;
  draggingTable = true;
  lastPointerX = e.clientX;
  $("table").setPointerCapture(e.pointerId);
  if (dragView === "top") tableInput(e);
};
$("table").onpointermove = (e) => {
  if (!draggingTable || !ready()) return;
  const pane = renderer.paneAt(e.clientX, e.clientY);
  if (pane?.view !== dragView) {
    lastPointerX = e.clientX;
    return;
  }
  if (dragView === "cue" && !game.placement) {
    setAim({ angle: game.angle + (e.clientX - lastPointerX) * 4e-3 });
    lastPointerX = e.clientX;
  } else tableInput(e);
};
$("table").onpointerup = $("table").onpointercancel = $("table").onlostpointercapture = () => {
  draggingTable = false;
  dragView = null;
};
document.addEventListener("keydown", (e) => {
  if (isPaused() || document.querySelector("dialog[open], [popover]:popover-open") || ["INPUT", "TEXTAREA", "BUTTON", "SUMMARY"].includes(e.target.tagName)) return;
  if (e.key.toLowerCase() === "f" && document.fullscreenEnabled) {
    e.preventDefault();
    if (!e.repeat) void toggleFullscreen();
    return;
  }
  if (e.key.toLowerCase() === "v") {
    e.preventDefault();
    setView(VIEWS[(VIEWS.indexOf(game.view) + 1) % VIEWS.length]);
    return;
  }
  if (!ready()) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (!e.repeat) takeShot();
  } else if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    e.preventDefault();
    setAim({ angle: game.angle + (e.key === "ArrowRight" ? 1 : -1) * (e.shiftKey ? 9e-4 : 6e-3) });
  }
});
document.addEventListener("visibilitychange", () => {
  syncAudio();
  if (document.hidden) {
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    predictor?.invalidate();
  } else {
    lastFrame = performance.now();
    accumulator = 0;
    markDirty();
  }
});
function frame(now) {
  frameRequest = 0;
  if (isPaused()) return;
  const elapsed = Math.min(0.15, (now - (lastFrame || now)) / 1e3);
  lastFrame = now;
  if (controlsDirty) {
    controlsDirty = false;
    syncControls();
  }
  if (game.moving) {
    accumulator += elapsed;
    let sounds = 0;
    const events = [];
    while (accumulator >= DT) {
      step(game.balls, DT, events);
      accumulator -= DT;
    }
    currentEvents.push(...events);
    for (const e of events) if (e.type === "pot") showPocket(e.id);
    for (const e of events) if (sounds < 6 && (e.type === "hit" && e.speed > 0.3 || e.type === "pot" || e.type === "rail")) {
      const ball = game.balls[e.id ?? e.a ?? 0], force = e.speed ? Math.min(1, e.speed / 4) : Math.min(1, Math.hypot(ball.vx, ball.vz) / 3);
      sound(e.type, force, ball.x / 2);
      sounds++;
    }
    if (!moving(game.balls)) settleShot();
  } else if (predictionDirty) {
    predictionDirty = false;
    if (game.prediction && ready() && !game.placement) predictor?.request(game);
    else renderer?.setPaths(null, false);
  }
  renderer?.render(game.balls, { angle: game.angle, power: game.power, side: game.side, roll: game.roll, ready: ready(), moving: game.moving,
 placement: game.placement, now });
  $("table").style.visibility = "";
  if (game.moving || predictionDirty || controlsDirty || renderer?.needsRender) wake();
}
try {
  renderer = new PoolRenderer($("table"));
  renderer.onInvalidate = wake;
  renderer.onLayout = viewLabels;
  $("table-stage").dataset.view = game.view;
  renderer.setView(game.view);
  predictor = new ShotPredictor((result) => {
    if (game.prediction && ready() && !game.placement) {
      renderer.setPaths(result, true);
      wake();
    }
  });
} catch (error) {
  console.error("Unable to initialize pool graphics:", error);
  $("renderer-error").hidden = false;
}
if (!game.match) game.match = { practice: true, turn: "human", groups: { human: null, ai: null }, isBreak: true, shots: 0, completed: false,
 opponent: "Alex Morgan" };
for (const b of game.balls) {
  b.vx = b.vz = 0;
  b.side = b.roll = 0;
}
syncControls();
syncAudioControls();
updateUI();
const context = document.modelContext;
if (context?.registerTool) {
  const lifecycle = new AbortController();
  window.addEventListener("pagehide", () => lifecycle.abort(), { once: true });
  const register = (tool) => {
    try {
      Promise.resolve(context.registerTool(tool, { signal: lifecycle.signal })).catch(() => {
      });
    } catch {
    }
  };
  register({ name: "read_pool_game", description: "Read the current pool table, turn, and local career.", inputSchema: { type: "object", properties: {
}, additionalProperties: false }, annotations: { readOnlyHint: true, untrustedContentHint: false }, execute: () => ({ profile: game.profile,
 career: game.career, turn: game.match.turn, moving: game.moving, placement: game.placement, balls: game.balls.filter((b) => b.active).map(({
 id, x, z }) => ({ id, x, z })), angle: game.angle, power: game.power }) });
  register({ name: "configure_pool_shot", description: "Stage a shot using an angle in degrees, power from 0.05 to 1, and side and top spin from -1 to 1. Does not shoot.",
 inputSchema: { type: "object", properties: { angle: { type: "number" }, power: { type: "number", minimum: 0.05, maximum: 1 }, side: { type: "number",
 minimum: -1, maximum: 1 }, roll: { type: "number", minimum: -1, maximum: 1 } }, required: ["angle", "power"], additionalProperties: false },
 annotations: { readOnlyHint: false, untrustedContentHint: false }, execute: (input) => {
    if (!ready() || game.placement) throw new Error("Wait until it is your turn and the cue ball is placed.");
    if (!input || typeof input.angle !== "number" || typeof input.power !== "number") throw new Error("Angle and power are required.");
    setAim({ ...input, angle: input.angle * Math.PI / 180 });
    return { angle: game.angle * 180 / Math.PI, power: game.power, side: game.side, roll: game.roll };
  } });
  register({ name: "take_pool_shot", description: "Strike the cue ball using the currently staged settings. Starts the shot immediately.", inputSchema: {
 type: "object", properties: {}, additionalProperties: false }, annotations: { readOnlyHint: false, untrustedContentHint: false }, execute: () => {

    if (!takeShot()) throw new Error("Cannot shoot right now.");
    return { status: "shot_started" };
  } });
}
function presentGame() {
  if (isPaused()) return;
  if (!game.profile) {
    if (!$("welcome-dialog").open) showWelcome();
  } else if (game.match.completed && game.match.result) showResult();
  else scheduleAI();
}
function pauseGame() {
  document.querySelector(".app").inert = isPaused();
  draggingSpin = draggingTable = false;
  clearTimeout(aiTimer);
  if (isPaused()) {
    closeTrays();
    cancelAnimationFrame(frameRequest);
    frameRequest = 0;
    predictor?.invalidate();
  } else {
    lastFrame = performance.now();
    setView(game.view);
    markDirty();
    presentGame();
  }
  updateUI();
  syncAudio();
}
function applySnapshot(value) {
  $("table").style.visibility = "hidden";
  clearTimeout(aiTimer);
  cancelAnimationFrame(frameRequest);
  frameRequest = 0;
  matchSequence++;
  shot = null;
  currentEvents = [];
  accumulator = 0;
  clearTimeout(pocketTimer);
  $("pocket-feedback").classList.remove("show");
  lastFrame = performance.now();
  predictor?.invalidate();
  for (const id of ["welcome-dialog", "content-dialog"]) if ($(id).open) $(id).close();
  const p = value?.progress;
  Object.assign(game, {
    profile: p ? structuredClone(p.profile) : null,
    career: p ? structuredClone(p.career) : freshCareer(),
    tournament: p ? structuredClone(p.tournament) : null,
    match: p ? structuredClone(p.match) : { practice: true, turn: "human", groups: { human: null, ai: null }, isBreak: true, shots: 0, completed: false,
 opponent: "Alex Morgan" },
    balls: p ? structuredClone(p.balls) : rack(),
    placement: p?.placement ?? false,
    moving: false,
    angle: 0,
    power: 0.65,
    side: 0,
    roll: 0
  });
  markDirty();
  syncControls();
  pauseGame();
}
function renderSaveStatus(state) {
  const labels = { loading: "Opening your save…", local: "Career saved on this device · Guest", synced: "Career saved to your account", queued: "Saved locally · waiting to sync",
 sending: "Saving to your account…", offline: "Offline · saved locally", unverified: "Verify your email to sync", choice: "Choose your Pool save in Account",
 conflict: "Another save exists · open Account", unsupported: "Save needs a newer version · copies preserved", error: state.message || "Cloud unavailable · open Account",
 "storage-error": "Storage unavailable · keep this tab open", "session-only": "Session only · keep this tab open" };
  $("save-status").textContent = labels[state.kind] || "Opening your save…";
}
export const progress = createPoolProgress({
  createGameSaves,
  createGameScores,
  legacy,
  onIdentity({ loading, snapshot: snapshot2 }) {
    identityLoading = loading;
    applySnapshot(loading ? null : snapshot2);
  },
  onApply(snapshot2) {
    applySnapshot(snapshot2);
  },
  onStatus: renderSaveStatus
});
export const saves = progress.saves;
export const scores = createGameScores({ saves, sample: () => identityLoading || resetLocked || !game.profile ? null : { wins: game.career.wins,
 titles: game.career.titles, earnings: game.career.earnings }, isPlaying: () => !!game.profile && !!game.match && !game.match.completed && !isPaused() && !document.querySelector("dialog[open]") });
arcadeMenu = mountGameMenu({
  gameId: "pool",
  title: "Baize · Pool Club",
  accountApi: saves.auth,
  saves,
  progress: { async reset() {
    await scores.checkpoint({ immediate: true });
    resetLocked = true;
    pauseGame();
    await progress.reset();
  } },
  saveSummary: summary,
  formatAllTime: formatBest,
  saveDetails: "Career, tournaments and the last settled table sync. A shot in motion restores the previous checkpoint. Your local player name is separate from your permanent arcade name.",
  resetDescription: "Clear the current Pool player, career, tournament, table and resettable records. Your signed-in account’s best career wins, titles and prize money are retained.",
  saveHint: "Sign in with a verified arcade account to save across devices. Account bests remain after a progress reset.",
  resetScope: () => saves.uid ? "Pool progress and resettable records in my account" : "Pool guest progress on this device",
  resetContext: () => saves.uid ? "This clears Pool progress in your account and its local snapshot. Your username’s all-time career bests and other games stay intact. Pending saves must finish syncing first." : "This clears only Pool’s guest player, career, table and records on this device. Your account and other games stay intact.",
  hasActiveRun: () => !!game.profile && !game.match?.completed && (game.moving || game.match?.shots > 0 || !!game.tournament),
  async beforeNavigate() {
    save();
    await progress.flush();
  },
  onOpenChange(open) {
    platformPaused = open;
    pauseGame();
  }
});
$("save-status").onclick = () => arcadeMenu.open();
$("welcome-account").onclick = () => {
  $("welcome-dialog").close();
  arcadeMenu.open();
};
pauseGame();
try {
  await progress.open();
} catch {
  identityLoading = false;
  saves.blocked = true;
  applySnapshot(null);
  renderSaveStatus({ kind: "storage-error" });
}
analytics.loaded();
