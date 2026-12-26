import { adventureView, customShop, fleetManagement, progressCabinet, cargoStatus, activityResultView } from "./expansion-ui.js";
import { PAINTS, STORIES, ACTIVITIES, CARGO, skillNames, activityLimit, activityTarget, chooseReward, configureDriver, FLEET_DISTRICTS, FLEET_CONTRACTS,
 fleetAllowed } from "./expansion.js";
import { SHORTCUTS } from "./shortcuts.js";
import { deliveryDetails, deliveryReward } from "./deliveries.js";
import { emblem } from "./delivery-art.js";
import { receiptView } from "./delivery-ui.js";
import { drawShowroomVehicle } from "./vehicle-art.js";
import { LICENCES, OFFENCES, drivenId, licensed, beginTest, withdrawTest, examStep, examSteps } from "./civic.js";
import { schoolView } from "./menus.js";
import { townPulse } from "./town.js";
import { PLACES, dist, clamp, districtAt } from "./world.js";
import { VEHICLES, JOBS, MILESTONES, newCareer, vehicle, spec, rank, target, nearby, offer, availability, acceptJob, interact, throwPaper, startStory,
 permanentContract, startActivity, leaveActivity, startJoint, buyVehicle, equip, upgrade, service, flightSchool, expandCompany, hire, toggleFlight,
 recover, cancelJob, tick, routeDistance, dateKey, rival } from "./core.js";
import { emptyState, validState, normalize, mergeRecords, mergeAllTime } from "./progress.js";
import { Renderer, drawVehicle } from "./renderer.js";
import { Sound } from "./audio.js";
import { coaching } from "./tutorial.js";
import { driving } from "./driving.js";
import { garageView, dispatchView, companyView, journalView, menuNavigation } from "./menus.js";
import { icon } from "./icons.js";
import { createGameAnalytics } from "./analytics.js";
const $ = (id) => document.getElementById(id), money = (n) => "$" + Math.round(n).toLocaleString(), guestKey = "last-mile:guest:v1", prefsKey = "last-mile:preferences:v1";
const renderer = new Renderer($("city"), $("minimap")), sound = new Sound(), preview = newCareer();
const keys = /* @__PURE__ */ new Set();
let stick = { x: 0, y: 0 }, touchBoost = false, touchBrake = false, gamepad = { x: 0, y: 0, boost: false, brake: false }, previousButtons = [],
 lastFocus = null;
let progress = emptyState(), invalidGuest = false, identityLoading = true, resetting = false, inGame = false, paused = false, platformPaused = false,
 panelName = null, savePending = Promise.resolve(), toastTimer, rankings, starting = false;
let tipsHidden = false, forceTips = false, inputMode = matchMedia("(pointer: coarse)").matches ? "touch" : "keyboard", coachId = null, tutorialSession = false,
 tutorialFinished = false, rivalNotice = null;
let aim = null;
let lastDelivery = null, receiptClock = 0, deliveryIdentityKey = null;
export let career = null, saves, scores;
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
try {
  const pref = JSON.parse(localStorage.getItem(prefsKey));
  if (pref) {
    sound.muted = pref.muted === true;
    sound.enabled = pref.sound !== false;
    sound.music = pref.music !== false;
    tipsHidden = pref.tipsHidden === true;
    if (Number.isFinite(pref.musicVolume)) sound.musicVolume = clamp(pref.musicVolume, 0, 1);
    if (Number.isFinite(pref.effectsVolume)) sound.effectsVolume = clamp(pref.effectsVolume, 0, 1);
  }
} catch {
}
function savePreferences() {
  try {
    localStorage.setItem(prefsKey, JSON.stringify({ sound: sound.enabled, music: sound.music, muted: sound.muted, musicVolume: sound.musicVolume,
 effectsVolume: sound.effectsVolume, tipsHidden }));
  } catch {
  }
}
const guestSeed = structuredClone(progress);
const active = () => inGame && !!career && !paused && !identityLoading && !resetting && !platformPaused && !$("panel").open && !renderer.mapMode && !document.hidden && true;
const analytics = createGameAnalytics({ gameId: "last-mile", mode: () => "career", isPlaying: active });
function notify(message) {
  $("toast").textContent = message;
  $("toast").hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").hidden = true, 3800);
}
function clearInput() {
  aim = null;
  renderer.aim = null;
  keys.clear();
  stick = { x: 0, y: 0 };
  touchBoost = false;
  touchBrake = false;
  gamepad = { x: 0, y: 0, boost: false, brake: false };
  $("stick").style.transform = "";
}
function updateRecords() {
  if (career) progress.records = mergeAllTime(progress.records, { earnings: career.earned, deliveries: career.delivered, streak: career.bestCombo });
}
function sample() {
  updateRecords();
  return { ...progress.records };
}
function snapshot() {
  updateRecords();
  if (career) progress.career = structuredClone(career);
  return structuredClone(progress);
}
export function persist() {
  if (identityLoading || resetting || !career) return savePending;
  const state = snapshot();
  if (!validState(state)) {
    notify("Your progress could not be saved. Your previous save is safe.");
    return savePending;
  }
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
function mutate(fn, { panel = panelName, event = null } = {}) {
  if (!career || identityLoading || resetting || platformPaused) return;
  const result = fn();
  if (result.ok) {
    capture();
    void persist();
    sound.play("buy");
    if (event) analytics.track(event.name, event.params);
  }
  notify(result.message);
  if (result.ok && panel) {
    const scroll = $("panel-content").scrollTop, focused = document.activeElement, selector = focused?.dataset.action ? '[data-action="' + focused.dataset.action + '"]' + (focused.dataset.index ? '[data-index="' + focused.dataset.index + '"]' : "") + (focused.dataset.id ? '[data-id="' + focused.dataset.id + '"]' : "") + (focused.dataset.field ? '[data-field="' + focused.dataset.field + '"]' : "") : null;
    openPanel(panel);
    $("panel-content").scrollTop = scroll;
    const replacement = selector && $("panel-content").querySelector(selector);
    if (replacement && !replacement.disabled) replacement.focus({ preventScroll: true });
    if (event?.params?.action === "upgrade") $("panel-content").querySelector(".upgrade-" + focused?.dataset.index)?.classList.add("just-upgraded");
  }
  hud();
  return result;
}
function closePanel() {
  if ($("panel").open) $("panel").close();
  panelName = null;
  clearInput();
  syncUI();
  if (lastFocus?.isConnected) lastFocus.focus({ preventScroll: true });
}
function modal(title, kicker, html, name = null) {
  if (!$("panel").open) lastFocus = document.activeElement;
  clearInput();
  capture();
  void persist();
  panelName = name;
  $("panel").dataset.scene = name || "";
  $("panel-title").textContent = title;
  $("panel-kicker").textContent = kicker;
  $("panel-content").innerHTML = (career && ["garage", "dispatch", "company", "journal"].includes(name) ? menuNavigation(career, name) : "") + html;
  $("panel-content").scrollTop = 0;
  if (!$("panel").open) $("panel").showModal();
  $("close-panel").focus({ preventScroll: true });
  syncUI();
  paintVehicles();
}
function paintVehicles() {
  for (const canvas of document.querySelectorAll("canvas[data-vehicle]")) {
    const rect = canvas.getBoundingClientRect(), w = rect.width || 320, h = rect.height || 140, dpr = Math.min(2, devicePixelRatio || 1);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    const c = canvas.getContext("2d");
    c.scale(dpr, dpr);
    const hero = canvas.hasAttribute("data-showroom"), scale = Math.min(w / (hero ? 140 : 145), h / (hero ? 85 : 48));
    if (hero) {
      c.save();
      c.translate(w / 2, h * 0.55);
      c.rotate(-0.16);
      c.strokeStyle = "#d5dc9a66";
      c.lineWidth = 1;
      c.beginPath();
      c.ellipse(0, 0, w * 0.34, h * 0.21, 0, 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([4, 8]);
      c.beginPath();
      c.ellipse(0, 0, w * 0.38, h * 0.26, 0, 0, Math.PI * 2);
      c.stroke();
      c.restore();
    }
    drawShowroomVehicle(c, canvas.dataset.vehicle, w, h, hero, career && PAINTS[career.extras.paint].color);
  }
}
window.addEventListener("resize", () => {
  if ($("panel").open) paintVehicles();
});
function syncUI() {
  document.body.classList.toggle("playing", inGame);
  document.body.classList.toggle("map-open", renderer.mapMode);
  $("welcome").hidden = inGame;
  $("hud").hidden = !inGame;
  $("pause-overlay").hidden = !inGame || !paused || $("panel").open || platformPaused;
  $("start").disabled = identityLoading || resetting || starting || platformPaused;
  $("start").innerHTML = identityLoading ? "Opening your dispatch book…" : "Start your first shift <span>→</span>";
  $("continue").hidden = !progress.career;
  $("continue").disabled = identityLoading || resetting || starting || platformPaused;
  if (progress.career) $("continue").innerHTML = `Continue · day ${progress.career.day} · ${money(progress.career.cash)} <span>↗</span>`;
  $("pause").textContent = paused ? "▶" : "Ⅱ";
  $("pause").setAttribute("aria-label", paused ? "Resume game" : "Pause game");
  $("map-toggle").setAttribute("aria-label", renderer.mapMode ? "Close city map" : "Open city map");
  hud();
}
function updateCoaching() {
  const showing = inGame && career && !paused && !platformPaused && !identityLoading && !$("panel").open && !renderer.mapMode;
  const tip = showing && !career.exam && !career.law.pursuit && !tipsHidden ? coaching(career, target(career), { input: inputMode, force: forceTips }) : null;
  $("coach").hidden = !tip;
  document.body.classList.toggle("coaching", !!tip);
  if (tip) {
    const signature = JSON.stringify(tip) + ":" + inputMode;
    if ($("coach").dataset.signature !== signature || coachId !== tip.id) {
      if (coachId !== tip.id && (coachId !== null || tutorialSession) && career.delivered < 4) analytics.track("delivery_tutorial", { action: "step",
 step: tip.id });
      coachId = tip.id;
      $("coach").classList.toggle("actionable", !!tip.action);
      $("coach").dataset.signature = signature;
      $("coach-title").textContent = tip.title;
      $("coach-copy").textContent = tip.copy;
      $("coach-controls").textContent = tip.control;
      $("coach-speaker").textContent = tip.speaker;
      $("coach-step").textContent = career.delivered < 4 ? `YOUR FIRST SHIFT · ${tip.step} / 6` : "LIVE DISPATCH";
      $("coach-portrait").src = tip.id === "rival" ? "./assets/juno.svg" : "./assets/mara.svg";
      $("coach-portrait").alt = tip.id === "rival" ? "Juno, your friendly rival" : "Mara, your dispatcher";
      const labels = { collect: "Collect your cargo ↓", deliver: "Make this delivery ↓", garage: "Open Garage · first upgrade →", dispatch: "Open Dispatch · choose a route →" };
      $("coach-action").hidden = !tip.action;
      $("coach-action").textContent = labels[tip.action] || "";
      $("coach-action").dataset.action = tip.action || "";
      for (const [i, dot] of Array.from(document.querySelectorAll(".coach-dots i")).entries()) dot.classList.toggle("done", i < tip.step);
    }
  } else if (showing && !tipsHidden && career.delivered >= 4 && !tutorialFinished && coachId) {
    tutorialFinished = true;
    coachId = null;
    analytics.track("delivery_tutorial", { action: "complete", step: "graduate" });
    notify("Mara: “You’ve got this, courier. Your first new bicycle is just around the corner.”");
  }
  const race = showing && !career.exam && !career.law.pursuit ? rival(career) : null;
  $("race-card").hidden = !race;
  document.body.classList.toggle("racing", !!race);
  if (race) {
    $("race-title").textContent = race.finished ? `${race.name} reached the door` : `Beat ${race.name} to the door`;
    $("race-bonus").textContent = race.finished ? "NEXT TIME" : `+${money(race.bonus)}`;
    $("race-clock").textContent = race.finished ? "Your delivery still pays" : race.headStart ? `${Math.ceil(race.headStart)}s head start` : `${Math.ceil(race.remaining)}s until rival arrives`;
    $("race-card").classList.toggle("race-lost", race.finished);
    $("race-card").classList.toggle("race-urgent", !race.finished && race.remaining < 6);
    $("race-you").style.left = `${clamp(1 - routeDistance(career) / Math.max(1, race.track.length), 0, 1) * 100}%`;
    $("race-them").style.left = `${race.progress * 100}%`;
    $("race-care").textContent = race.finished ? "Finish your delivery. The next race is a fresh start." : !race.clean ? "Cargo under 70% · protect the next load for a bonus." : "Finish first with 70% cargo care.";
    const key = `${career.delivered}:${career.job.index}`;
    if (race.finished && rivalNotice !== key) {
      rivalNotice = key;
      notify(`${race.name} is at the door. Keep going—your normal delivery pay is safe.`);
    }
  }
}
function hud() {
  updateCivicHUD();
  updateCoaching();
  updateDeliveryReceipt();
  if (!inGame || !career) return;
  const s = career, v = vehicle(s), cfg = spec(s), j = s.job;
  $("cash").textContent = money(s.cash);
  $("rank").textContent = rank(s);
  $("delivered").textContent = s.delivered.toLocaleString();
  $("day").textContent = "DAY " + String(s.day).padStart(2, "0");
  const minute = 7 * 60 + Math.floor(s.clock / 360 * 13 * 60), hour = Math.floor(minute / 60);
  $("time").textContent = `${hour % 12 || 12}:${String(minute % 60).padStart(2, "0")} ${hour >= 12 ? "PM" : "AM"} · Morrow Bay`;
  $("job-tag").textContent = j ? JOBS[j.type].tag : "YOUR NEXT CHAPTER";
  $("job-title").textContent = j ? j.loaded ? target(s).name : `Collect at ${target(s).name}` : s.delivered ? "One more good delivery?" : "Good morning, courier.";
  $("job-count").textContent = j ? `${j.loaded ? j.index + 1 : 0} / ${j.stops.length}` : "↗";
  const details = deliveryDetails(s), race = j?.loaded ? rival(s) : null, quote = j ? deliveryReward(j, s.combo, race && !race.finished && race.clean ? race.bonus : 0,
 s.extras) : null;
  $("delivery-identity").hidden = !j;
  const identity = details ? `${j.type}:${j.index}:${j.loaded}:${details.cargo}:${details.destination.id}` : null;
  if (identity !== deliveryIdentityKey) {
    deliveryIdentityKey = identity;
    $("delivery-identity").innerHTML = details ? `${emblem(details.icon, details.accent, details.tint)}<div><small>${details.label}</small><b>${details.cargo}</b></div><span class="destination-mini">${emblem(details.destination.icon,
 details.destination.accent, details.destination.tint)}</span>` : "";
  }
  $("cargo-status").innerHTML = cargoStatus(s);
  $("cargo-status").hidden = !j?.loaded;
  $("paper-help").querySelector("span").textContent = inputMode === "touch" ? "Hold TOSS. Drag to aim, release to throw." : inputMode === "controller" ? "Hold X. Aim with the right stick, then release." : "Hold Q. Aim with the mouse, then release.";
  $("paper-help").hidden = !j?.loaded || j.type !== "newspaper";
  document.body.classList.toggle("paper-loaded", !!j?.loaded && j.type === "newspaper");
  $("touch-throw").hidden = !j?.loaded || j.type !== "newspaper";
  $("job-copy").textContent = j ? j.loaded ? details.destination.copy : "Your cargo is waiting by the curb. Roll into the ring and press E to collect." : "A few familiar streets. A little money in your pocket. Let’s see what’s waiting.";
  $("job-progress").innerHTML = j ? j.stops.map((_, i) => `<i class="${i < j.index ? "done" : ""}"></i>`).join("") : "";
  const metres = j ? Math.round(routeDistance(s) * 0.55) : 0, remaining = j ? Math.max(0, Math.ceil(j.limit - j.elapsed)) : 0;
  $("delivery-clock").hidden = !j?.loaded;
  if (j) {
    const late = !quote.onTime;
    $("delivery-clock").dataset.state = late ? "late" : remaining < 20 ? "urgent" : "on-time";
    $("delivery-clock-label").textContent = late ? "LATE FEE · " + money(quote.penalty) : quote.early ? "EARLY BONUS · +" + money(quote.early) : "ON-TIME TIP · +" + money(quote.tip);
    $("delivery-clock-value").textContent = late ? "+" + Math.ceil(quote.lateSeconds) + "s late" : remaining + "s left";
    $("delivery-clock-bar").style.width = Math.max(0, Math.min(100, remaining / j.limit * 100)) + "%";
  }
  $("job-distance").textContent = j ? `${metres >= 1e3 ? (metres / 1e3).toFixed(1) + " km" : metres + " m"} · ${j.loaded ? Math.round(j.quality) + "% care" : "pickup"}` : "Your next route is ready";
  $("job-pay").textContent = j ? j.loaded ? money(quote.gross) + " before costs" : money(j.pay) + " base / stop" : "Find a delivery";
  $("job-action").innerHTML = j ? nearby(s) ? (j.loaded ? "Make this delivery" : "Collect your cargo") + " <span>↓</span>" : "View route & dispatch <span>↗</span>" : "Find your next delivery <span>→</span>";
  $("mission-note").textContent = j?.loaded ? `${s.combo ? s.combo + " on-time streak · " : ""}${quote.penalty ? "Late fee capped at 30% of base pay" : "Early arrival + tips + rival bonus"}` : "No rush to accept. Plan your next move.";
  const milestone = MILESTONES.find((_, i) => !s.milestones.includes(i));
  if (milestone) {
    const value = milestone.kind === "deliveries" ? s.delivered : s.earned;
    $("next-title").textContent = milestone.title;
    $("next-value").textContent = `${milestone.kind === "earnings" ? money(value) : value} / ${milestone.kind === "earnings" ? money(milestone.target) : milestone.target}`;
    $("next-progress").style.width = Math.min(100, value / milestone.target * 100) + "%";
  } else {
    $("next-title").textContent = "A city legend";
    $("next-value").textContent = "All chapters complete";
    $("next-progress").style.width = "100%";
  }
  $("ride-icon").innerHTML = icon(cfg.id.includes("bike") || cfg.id === "bicycle" ? "bike" : cfg.id === "plane" ? "plane" : cfg.id === "hatchback" ? "car" : "truck");
  $("ride-name").textContent = cfg.short;
  $("ride-brief").textContent = v.leased ? "Lease · 18% of each delivery" : cfg.fuel ? `${Math.round(v.fuel)}% fuel · ${Math.round(v.condition)}% condition` : s.delivered ? "A little effort. A little freedom." : "A little rusty. All yours.";
  $("condition-bar").style.width = v.condition + "%";
  $("fuel-bar").style.width = (cfg.fuel ? v.fuel : s.stamina) + "%";
  $("fuel-label").firstChild.textContent = cfg.fuel ? "FUEL " : "ENERGY ";
  $("speed").textContent = Math.round(s.position.speed * 0.22);
  $("district").textContent = s.airborne ? "ABOVE THE BAY" : districtAt(s.position);
  $("weather").textContent = townPulse(s).short + " · Morrow Bay";
  const show = active() && j && nearby(s);
  $("interact").hidden = !show;
  $("interact").querySelector("span").textContent = j?.loaded ? "Deliver · " + money(quote.gross) : "Collect your cargo";
  $("touch-action").textContent = drivenId(s) === "plane" && (!nearby(s) || s.airborne || s.exam) ? "F" : "E";
}
function updateDeliveryReceipt() {
  const show = active() && receiptClock > 0 && lastDelivery && !career.exam && !career.law.pursuit;
  $("delivery-receipt").hidden = !show;
  document.body.classList.toggle("delivery-celebrating", !!show);
}
$("delivery-receipt").addEventListener("click", (e) => {
  if (e.target.closest("#receipt-review") && lastDelivery) modal("A little delivery. Every dollar.", "YOUR LAST HANDOFF", receiptView(lastDelivery) + '<button class="primary" data-action="close">Back to the route →</button>',
 "delivery-details");
});
function updateCivicHUD() {
  const s = career, show = inGame && s && !paused && !platformPaused && !$("panel").open && !renderer.mapMode;
  const test = show && s.exam, q = show && s.law.pursuit, competition = show && s.extras.activity;
  $("civic-hud").hidden = !show || !test && !q && !competition;
  document.body.classList.toggle("civic-active", !!test || !!q || !!competition);
  if (!show) return;
  $("civic-hud").dataset.kind = test ? "exam" : q ? "police" : competition ? "competition" : "";
  if (test) {
    const step = examStep(s);
    $("civic-eyebrow").textContent = `PRACTICAL TEST · ${LICENCES[test.class].badge} · ${test.step + 1} / ${examSteps(s).length}`;
    $("civic-title").textContent = step.name;
    $("civic-copy").textContent = step.copy;
    $("civic-detail").textContent = `${Math.ceil(240 - test.elapsed)}s left · ${test.mistakes} / 3 minor faults${step.stop ? " · stopped " + Math.min(2,
 test.hold).toFixed(1) + " / 2s" : ""}`;
  } else if (q) {
    const search = s.extras.search;
    $("civic-eyebrow").textContent = search?.visible ? "PATROL · IN SIGHT" : search?.hiding ? "OUT OF SIGHT · HIDING" : "PATROL · SEARCHING";
    $("civic-title").textContent = OFFENCES[q.reason];
    $("civic-copy").textContent = search?.visible ? "Break line of sight around a building, or brake near the patrol to accept the fine." : search?.hiding ? "Stay still in cover. Reappearing in the patrol’s view restarts the search." : "The patrol is searching the amber area. Find a green hiding spot after breaking contact.";
    $("civic-detail").textContent = `${money(q.fine)} pending · ${q.points} points · ${search?.visible ? "spotted" : (search?.hidden || 0).toFixed(1) + " / " + (search?.hiding ? 4 : 8) + "s hidden"}`;
  } else if (competition) {
    const info = ACTIVITIES.find((a) => a.id === competition.id);
    $("civic-eyebrow").textContent = `${info.name} · ${["BRONZE", "SILVER", "GOLD"][competition.tier]}`;
    $("civic-title").textContent = competition.id === "parking" ? `Bay ${competition.stage + 1} of 3 · match the arrow` : s.job.loaded ? target(s).name : "Collect your competition bundle";
    $("civic-copy").textContent = competition.id === "parking" ? "Stop inside the blue box, face the arrow and hold still for two seconds." : competition.id === "championship" ? "Beat the purple courier on at least two of three legs. Cargo must stay above 70%." : "Three handoffs on one running clock. Each collision adds five seconds.";
    $("civic-detail").textContent = competition.started ? `${Math.max(0, activityLimit(s) - competition.elapsed).toFixed(1)}s left · ${competition.id === "parking" ? competition.hold.toFixed(1) + " / 2s held" : competition.id === "championship" ? competition.score + " races won" : competition.stage + " / 3 stops"} · ${competition.faults} bumps` : "Drive to the start. The event clock is waiting.";
  }
  $("activity-quit").hidden = !competition;
  $("exam-quit").hidden = !test;
}
$("activity-quit").onclick = () => {
  const kind = career.extras.activity?.id;
  const r = mutate(() => leaveActivity(career), { panel: null });
  if (r?.ok) {
    analytics.track("delivery_competition", { action: "quit", kind });
    renderer.path = [];
  }
};
$("exam-quit").onclick = () => modal("Withdraw from this test?", "MORROW BAY DRIVING ACADEMY", '<p class="intro">Your loan vehicle will be returned. Tuition is not refunded; you can enrol again when you’re ready.</p><div class="button-row"><button class="primary" data-action="close">Keep practising</button><button class="secondary" data-action="withdraw-test">Withdraw from test</button></div>',
 "test-withdraw");
function civicEvent(e) {
  renderer.path = [];
  capture();
  void persist();
  if (e.type === "pursuit" || e.type === "offence") {
    sound.play("bump");
  }
  if (e.type === "pursuit-dismissed") notify("Traffic lights have been removed. Your pending red-light ticket was cancelled.");
  if (e.type === "pursuit-escaped") notify("You lost the patrol. Take a breath and watch the next crossing.");
  if (e.type === "test-step") {
    sound.play("pickup");
  }
  if (e.type === "test-warning") {
    sound.play("bump");
    notify(`${e.reason} Minor fault ${e.mistakes} / 3.`);
  }
  if (e.type === "police-stop") {
    sound.play("bump");
    modal(e.suspended ? "Licence suspended." : "Traffic stop.", "MORROW BAY POLICE · INCIDENT NOTICE", `<div class="civic-receipt"><span class="licence-seal">${e.suspended ? "!" : "§"}</span><h3>${OFFENCES[e.reason]}</h3><div class="ledger"><div><span>FINE</span><strong>${money(e.fine)}</strong></div><div><span>PAID NOW</span><strong>${money(e.paid)}</strong></div><div><span>LICENCE POINTS</span><strong>${e.points}</strong></div></div><p>${e.suspended ? "Six points suspend this vehicle class. Your vehicle stays in the garage; we’ve brought your bicycle to dispatch. Pass the paid practical test again to recover your licence." : e.points ? `${career.licences[e.vehicle].points} of 6 points on your ${LICENCES[e.vehicle].name.toLowerCase()}. Drive carefully to keep your keys.` : "Your bicycle always stays available."}</p>${e.debt ? `<p>${money(e.debt)} remains. A quarter of future earnings repays it automatically, so you can keep delivering.</p>` : ""}<div class="button-row"><button class="primary" data-action="close">Back to the streets</button><button class="secondary" data-open="school">Review my licences</button></div></div>`,
 "police");
  }
  if (e.type === "test-pass" || e.type === "test-fail") {
    const pass = e.type === "test-pass";
    sound.play(pass ? "milestone" : "bump");
    if (pass) analytics.track("delivery_company", { action: "license" });
    modal(pass ? "Practical test passed." : "A little more practice.", pass ? "PRACTICAL TEST · PASSED" : "PRACTICAL TEST · TRY AGAIN", `<div class="civic-receipt"><span class="licence-seal">${pass ? "✓" : LICENCES[e.vehicle].badge}</span><h3>${LICENCES[e.vehicle].name}</h3><p>${e.reason}</p><p>${pass ? "Your licence is valid, with a clean six-point allowance. Your own vehicle is waiting where you left it." : "Your own vehicle has been returned. Each new attempt costs " + money(e.fee) + ", including the loan vehicle."}</p><div class="button-row"><button class="primary" data-open="${pass ? "garage" : "school"}">${pass ? "Explore the garage" : "Back to driving school"} →</button><button class="secondary" data-action="close">Back to the city</button></div></div>`,
 "test-result");
  }
}
async function begin(resume = false) {
  if (identityLoading || resetting || platformPaused || starting) return;
  if (!resume && progress.career) {
    modal("A fresh beginning?", "KEEP THE GOOD MEMORIES", `<p class="intro">Starting a new career replaces your current city journey. Your account bests stay with you.</p><div class="button-row"><button class="primary" data-action="keep">Keep my journey</button><button class="secondary" data-action="new-confirm">Begin again</button></div>`);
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
    if (identityLoading || resetting || uid !== saves?.uid || epoch !== saves?.epoch) return;
    if (!resume && career) analytics.end("quit", career.delivered);
    career = resume ? structuredClone(progress.career) : newCareer();
    if (!resume) {
      acceptJob(career, "newspaper");
      analytics.start("career");
    }
    lastDelivery = null;
    receiptClock = 0;
    inGame = true;
    paused = false;
    renderer.mapMode = false;
    renderer.path = [];
    coachId = null;
    rivalNotice = null;
    tutorialSession = !resume && !tipsHidden;
    tutorialFinished = false;
    if (tutorialSession) analytics.track("delivery_tutorial", { action: "start", step: "pickup" });
    closePanel();
    clearInput();
    sound.unlock();
    void persist();
    syncUI();
    $("city").focus({ preventScroll: true });
    if (!resume && tipsHidden) notify("Mara has your first newspaper route ready. Press E to collect, then follow the amber line.");
  } finally {
    starting = false;
    syncUI();
  }
}
async function home() {
  capture();
  await persist();
  inGame = false;
  paused = false;
  renderer.mapMode = false;
  clearInput();
  closePanel();
  syncUI();
}
function togglePause() {
  if (!inGame || platformPaused || identityLoading || resetting) return;
  if ($("panel").open) {
    closePanel();
    return;
  }
  if (renderer.mapMode) {
    toggleMap();
    return;
  }
  paused = !paused;
  clearInput();
  if (paused) {
    capture();
    void persist();
  } else sound.unlock();
  syncUI();
}
function toggleMap() {
  if (!inGame || platformPaused || $("panel").open) return;
  renderer.mapMode = !renderer.mapMode;
  clearInput();
  capture();
  void persist();
  syncUI();
  if (renderer.mapMode) notify("Morrow Bay · Press M or the map again to return to the road.");
}
function deliveryAction() {
  if (!active()) return;
  const result = interact(career);
  if (!result.ok) {
    notify(result.message);
    return;
  }
  sound.play(result.events.some((e) => e.type === "pickup") ? "pickup" : "delivery");
  handleEvents(result.events);
  capture();
  void persist();
  hud();
}
function flightAction() {
  if (!active()) return;
  mutate(() => toggleFlight(career), { panel: null });
}
function handleEvents(events) {
  for (const e of events) {
    expansionEvent(e);
    if (["pursuit", "offence", "pursuit-dismissed", "pursuit-escaped", "police-stop", "test-pass", "test-fail", "test-step", "test-warning"].includes(e.type)) civicEvent(e);
    if (e.type === "pickup") {
      notify("Cargo collected. Follow the amber route to your first stop.");
      renderer.path = [];
      analytics.track("delivery_job", { action: "pickup", kind: career.job.type });
    }
    if (e.type === "delivery") {
      lastDelivery = e;
      receiptClock = 7;
      $("delivery-receipt").innerHTML = receiptView(e, true);
      renderer.effect(career.position.x, career.position.y - 24, "+" + money(e.amount));
      analytics.track("delivery_job", { action: "deliver", kind: e.kind });
      renderer.path = [];
    }
    if (e.type === "bump") {
      sound.play("bump");
      renderer.impact();
    }
    if (e.type === "rival-result") {
      sound.play(e.result === "won" ? "rival-win" : "rival-lost");
      analytics.track("delivery_rival", { result: e.result, kind: lastJobType });
      renderer.effect(career.position.x, career.position.y - 62, e.result === "won" ? `OUTRODE ${e.name.toUpperCase()} · +${money(e.amount)}` : e.result === "damaged" ? "Beat the courier · protect that cargo" : `${e.name} got this one · next stop is yours`,
 e.result === "won" ? "#f7db87" : "#ecd7fa");
      notify(e.result === "won" ? `${e.name}: “Okay, you’re quick!” Rival bonus +${money(e.amount)}.` : e.result === "damaged" ? "First to the door! Keep cargo above 70% next time for the race bonus." : `${e.name} won this round. You can still earn on-time tips. Try boosting on the next straight.`);
    }
    if (e.type === "milestone") {
      sound.play("milestone");
      notify(`${MILESTONES[e.id].title} · ${money(e.amount)} milestone bonus!`);
      analytics.track("delivery_milestone", { chapter: e.id });
    }
    if (e.type === "paid-off") notify("The last lease payment is in. Your vehicle is now fully yours.");
    if (e.type === "daily") notify("Eight deliveries today! A well-earned $180 daily bonus.");
    if (e.type === "fleet") {
      renderer.effect(career.position.x, career.position.y - 40, "Team +" + money(e.amount), "#e6f1c9");
    }
    if (e.type === "route") {
      analytics.track("delivery_job", { action: "complete", kind: e.kind });
      capture();
      void persist();
      routeReceipt(e);
    }
    if (e.type === "shift") {
      capture();
      void persist();
      if (!$("panel").open) shiftReceipt(e.summary);
    }
  }
}
let lastJobType = "newspaper";
function routeReceipt(e) {
  receiptClock = 0;
  if (career.delivered === 3) {
    modal("Your first shift. A proper beginning.", "THREE NEIGHBOURS. ONE NEW COURIER.", `${receiptView(e.delivery)}<div class="route-receipt first-receipt"><img src="./assets/mara.svg" alt="Mara" width="76" height="76"><h3>Welcome to the neighbourhood.</h3><p>You earned your first pay, met the competition, and unlocked food delivery.<br>Now make those earnings work for you.</p><div class="ledger"><div><span>IN YOUR POCKET</span><strong>${money(career.cash)}</strong></div><div><span>FIRST UPGRADE</span><strong>$45</strong></div><div><span>FOOD DELIVERY</span><strong>$80<span> / STOP</span></strong></div></div><div class="next-purchase"><span>${icon("bike")}</span><div><b>The $280 Sunday Special</b><p>Your first new bicycle. A faster ride, more cargo, and a shot at bigger things.</p></div></div><div class="button-row"><button class="primary" data-open="garage">Upgrade my bicycle <span>→</span></button><button class="secondary" data-open="dispatch">Find a food route</button></div></div>`,
 "receipt");
    return;
  }
  modal("A route well travelled.", "SIGNED, SEALED, DELIVERED", `${receiptView(e.delivery)}<div class="route-receipt"><span class="receipt-mark">✓</span><h3>You made someone’s day.</h3><p>Every parcel has a person on the other end.<br>${career.combo ? `${career.combo} on-time deliveries in a row. Keep that good thing going.` : "A little experience. A little closer to your next chapter."}</p><div class="ledger"><div><span>LAST STOP EARNED</span><strong>${money(e.amount)}</strong></div><div><span>IN YOUR POCKET</span><strong>${money(career.cash)}</strong></div><div><span>CAREER DELIVERIES</span><strong>${career.delivered}</strong></div></div><div class="button-row"><button class="primary" data-action="repeat" data-kind="${e.kind}">Another ${JOBS[e.kind].tag.toLowerCase()} <span>→</span></button><button class="text-button" data-open="dispatch">Choose a different route</button></div></div>`,
 "receipt");
}
function shiftReceipt(summary) {
  modal(`Day ${career.day - 1}, beautifully delivered.`, "THE EVENING DISPATCH", `<div class="route-receipt"><span class="receipt-mark">☀</span><h3>A good day’s work.</h3><p>Your city rests when you do. No bills or missed deliveries while you’re away.</p><div class="ledger"><div><span>DELIVERIES</span><strong>${summary.delivered}</strong></div><div><span>EARNED</span><strong>${money(summary.earned)}</strong></div><div><span>AFTER EXPENSES</span><strong>${money(summary.earned - summary.costs)}</strong></div></div><p>${summary.fleet ? `Your team contributed ${money(summary.fleet)} after wages.` : "Tomorrow has a whole new set of possibilities."}</p><button class="primary" data-action="close">A fresh morning <span>→</span></button></div>`,
 "shift");
}
function dispatch() {
  const quote = offer(career, "fragile", "medicine"), reason = availability(career, "fragile");
  return `<section class="adventure-link"><div><span class="eyebrow">MORE THAN A PAYDAY</span><h3>Meet the neighbours. Master the city.</h3><p>Customer stories, rival championships, parking courses and delivery sprints.</p></div><button class="primary" data-open="adventures">Stories & competitions →</button></section><section class="medicine-offer"><span>${emblem("medical",
 "#548d98", "#dceeed")}</span><div><h3>The clinic can’t wait.</h3><p>${CARGO.medicine.copy}</p><small>${money(quote.pay)} base per stop · ${Math.ceil(quote.limit)}s per leg · ${quote.stops.length} stops · ${PLACES[quote.pickup].name}</small></div><button class="primary" data-action="accept" data-kind="fragile" data-variant="medicine" ${reason ? "disabled" : ""}>${reason || "Urgent medical delivery →"}</button></section>` + dispatchView(career);
}
function garage() {
  return garageView(career) + customShop(career);
}
function company() {
  return companyView(career) + fleetManagement(career);
}
function journal() {
  return progressCabinet(career) + journalView(career);
}
function help() {
  modal("A little guide to getting going.", "THE COURIER’S POCKET COMPANION", `<div class="guide-grid"><div><span class="eyebrow">01 · FIND YOUR FEET</span><h3>The first thirty-five dollars.</h3><p>Start with an old bicycle and a newspaper route. Move with <b>WASD or arrow keys</b>, steer with a controller’s left stick, or drag the touch joystick. Follow the amber line to the marked curb.</p></div><div><span class="eyebrow">02 · MAKE SOMEONE’S DAY</span><h3>Pick up. Roll out. Deliver.</h3><p>Slow down in the glowing ring. Press <b>E / controller A</b> to collect or deliver. Hold <b>Shift / right bumper</b> for a short boost; <b>Space / left trigger / touch brake</b> brakes. Hold it while steering into a corner to slide; release to recover grip. Let go of direction to coast, then brake to stop. Careful driving protects cargo and tips. Early arrivals earn extra; on-time tips reward cargo care. Late fees grow every 10 seconds, capped at 30% of the base fee.</p></div><div><span class="eyebrow">03 · THE NEXT CHAPTER</span><h3>Make your money go places.</h3><p>Garage sells rides, upgrades, repairs and fuel. More deliveries unlock food, parcels, priority work and freight. Leases take 18% per delivery, with no bills while away. Your free bicycle is always a way forward.</p></div><div><span class="eyebrow">04 · A WIDER HORIZON</span><h3>From one courier to a company.</h3><p>After 90 deliveries, pass the practical pilot test and get a plane. <b>F / controller X</b> takes off or lands n${
""}ear an airstrip. Earn $8,000 to start a company, then hire drivers, pay wages and grow your fleet.</p></div></div><div class="notice"><b>Newspaper toss:</b> hold Q, aim with the mouse and release when the arc meets the mailbox. Controller: hold X and aim with the right stick. Touch: hold TOSS and drag to adjust. You can keep riding; accurate long throws earn a larger skill bank. E still makes an ordinary handoff. Green map lanes fit bikes, blue lanes fit smaller vehicles, and the western express is made for freight. Stories & competitions in Dispatch unlock special parts and paint.</div><div class="notice"><b>1–4</b> opens Dispatch, Garage, Company and Journey. <b>M / controller Y</b> opens the city map. <b>Escape, P / controller Start</b> pauses. In menus, use Tab or controller D-pad to focus a button, A to select, B to return. All menus pause the city. Hidden tabs never advance.</div><p class="intro">Your full career autosaves every four seconds and after each meaningful change, including an unfinished delivery. Continue picks up where you left off. Account handles sign-in, cloud saves and reset. Reset clears this career while retaining account bests.</p><div class="notice"><b>Share the streets.</b> Keep an eye on pedestrians at crossings and give traffic room. The city speed limit is 50 km/h. Collisions with pedestrians, cars or buildings bring a police pursuit, as do speeding and driving on pavements. Brake and remain stopped near the patrol for two seconds to accept a${
""} fine, or break the patrol’s line of sight for eight seconds. Hiding at a green cover marker while out of sight reduces this to four seconds. Six points suspend the vehicle class; bicycle licences are never required. Unpaid fines take 25% of future earnings. Visit Garage → Driving School for paid practical tests, loan vehicles and retakes.</div><div class="notice"><b>Meet your competition.</b> Juno, Rafi and Skye race the same route as you. You get a head start. Boost on clear streets, brake around traffic, and reach the stop with at least 70% cargo care for the purple bonus. Rival rewards are separate from the delivery deadline and late fees.</div><div class="button-row"><button class="secondary" data-action="show-coach">Turn on live coaching</button><button class="primary" data-action="close">Let’s get going <span>→</span></button></div>`,
 "help");
}
function settings() {
  if (panelName !== "settings") analytics.track("feature_used", { feature: "settings" });
  modal("The sound of a good day.", "MORROW BAY RADIO · ORIGINAL SOUNDTRACK", `<div class="radio-art"><span>♫</span><div><small>NOW PLAYING</small><h3>${sound.inspect().track}</h3><p>Warm keys. Dusty drums. A little competitive spirit.</p></div><i></i></div><div class="settings-row"><div><b>All audio</b><small>One switch for music and vehicle sounds.</small></div><button data-action="master-toggle" aria-pressed="${!sound.muted}">${sound.muted ? "Muted" : "On"}</button></div><div class="settings-row"><div><b>Background music</b><small>The rhythm picks up when a rival is close.</small></div><button data-action="music-toggle" aria-pressed="${sound.music}">${sound.music ? "On" : "Off"}</button></div><div class="volume-row"><label for="music-volume">Music volume</label><button data-action="music-quieter" aria-label="Lower music volume">−</button><input id="music-volume" type="range" min="0" max="100" value="${Math.round(sound.musicVolume * 100)}"><output id="music-volume-value">${Math.round(sound.musicVolume * 100)}%</output><button data-action="music-louder" aria-label="Raise music volume">+</button></div><div class="settings-row"><div><b>Delivery sounds & feedback</b><small>Engines, freewheels, tyre slides, bells and rewards.</small></div><button data-action="sound-toggle" aria-pressed="${sound.enabled}">${sound.enabled ? "On" : "Off"}</button></div><div class="volume-row"><label for="effects-volume">Effects volume</label><button data-action="effects-quieter" aria-label="Lower e${
""}ffects volume">−</button><input id="effects-volume" type="range" min="0" max="100" value="${Math.round(sound.effectsVolume * 100)}"><output id="effects-volume-value">${Math.round(sound.effectsVolume * 100)}%</output><button data-action="effects-louder" aria-label="Raise effects volume">+</button></div><p class="notice">Music starts after an interaction and rests while you pause, open a menu, or leave the tab. Your volume and mute choices stay on this device. Every important cue is also shown on screen.</p>`,
 "settings");
}
function openPanel(name) {
  if (identityLoading || resetting || platformPaused) return;
  if (name === "help") {
    help();
    return;
  }
  if (name === "settings") {
    settings();
    return;
  }
  if (!career || !inGame) return;
  renderer.mapMode = false;
  const data = { dispatch: ["The dispatch board.", "GOOD THINGS ARE WAITING", dispatch], garage: ["A little more freedom.", "THE MORROW BAY MOTOR WORKS",
 garage], company: ["Built to go places.", "YOUR DELIVERY COMPANY", company], journal: ["Look how far you’ve come.", "THE COURIER’S JOURNAL",
 journal], adventures: ["People, places & possibilities.", "THE MORROW BAY COURIER CLUB", () => adventureView(career)], school: ["Earn your next set of keys.",
 "MORROW BAY DRIVING ACADEMY", () => schoolView(career)] }[name];
  if (data) modal(data[0], data[1], data[2](), name);
}
$("panel-content").addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.dataset.open) {
    openPanel(b.dataset.open);
    return;
  }
  const a = b.dataset.action, id = b.dataset.id;
  if (a === "close" || a === "keep") {
    closePanel();
    return;
  }
  if (a === "new-confirm") {
    closePanel();
    void launch(false);
    return;
  }
  if (a === "show-coach") {
    tipsHidden = false;
    forceTips = true;
    coachId = null;
    savePreferences();
    analytics.track("delivery_tutorial", { action: "show", step: "pickup" });
    closePanel();
    notify("Mara’s live coaching is on. Follow the highlighted task.");
    return;
  }
  if (a === "master-toggle") {
    sound.muted = !sound.muted;
    sound.unlock();
    savePreferences();
    settings();
    return;
  }
  if (a === "sound-toggle" || a === "music-toggle") {
    if (a === "sound-toggle") sound.enabled = !sound.enabled;
    else sound.music = !sound.music;
    sound.unlock();
    sound.play("pickup");
    savePreferences();
    settings();
    return;
  }
  if (["music-quieter", "music-louder", "effects-quieter", "effects-louder"].includes(a)) {
    const key = a.startsWith("music") ? "musicVolume" : "effectsVolume";
    sound[key] = Math.round(clamp(sound[key] + (a.endsWith("louder") ? 0.1 : -0.1), 0, 1) * 100) / 100;
    savePreferences();
    settings();
    return;
  }
  if (!career || identityLoading || resetting || platformPaused) return;
  if (a === "accept" || a === "repeat") {
    const kind = b.dataset.kind;
    const r = mutate(() => acceptJob(career, kind, b.dataset.variant), { panel: null, event: { name: "delivery_job", params: { action: "accept",
 kind } } });
    if (r?.ok) {
      lastJobType = kind;
      renderer.path = [];
      closePanel();
      paused = false;
      syncUI();
    }
    return;
  }
  if (["story", "permanent-contract", "activity", "joint"].includes(a)) {
    const result = mutate(() => a === "story" ? startStory(career, Number(id)) : a === "permanent-contract" ? permanentContract(career, Number(id)) : a === "activity" ? startActivity(career,
 id, Number(b.dataset.tier)) : startJoint(career), { panel: null });
    if (result?.ok) {
      if (a === "activity") {
        analytics.track("delivery_competition", { action: "start", kind: id });
      } else if (a === "story" || a === "permanent-contract") analytics.track("delivery_story", { action: a === "story" ? "start" : "contract",
 story: Number(id) });
      else analytics.track("delivery_career", { action: "joint-start" });
      lastJobType = career.job?.type || lastJobType;
      renderer.path = [];
      closePanel();
      paused = false;
      syncUI();
    }
    return;
  }
  if (a === "fit-part" || a === "paint") {
    mutate(() => chooseReward(career, a === "fit-part" ? "part" : "paint", id), { event: { name: "delivery_career", params: { action: a === "fit-part" ? "part" : "paint" } } });
    return;
  }
  if (a === "driver-cycle") {
    const driver = career.drivers[Number(id)], current = career.extras.assignments[Number(id)], field = b.dataset.field, options = field === "district" ? [0,
 1, 2, 3] : field === "contract" ? Object.keys(FLEET_CONTRACTS) : ["steady", "swift", "careful"], eligible = options.filter((value) => {
      const next2 = { ...current, [field]: value };
      return fleetAllowed(driver.vehicle, next2.contract, next2.district);
    }), next = eligible[(eligible.indexOf(current[field]) + 1) % eligible.length];
    mutate(() => configureDriver(career, Number(id), { [field]: next }), { event: { name: "delivery_career", params: { action: "assign" } } });
    return;
  }
  if (a === "cancel") {
    mutate(() => cancelJob(career), { panel: "dispatch" });
    return;
  }
  if (a === "buy" || a === "lease") {
    mutate(() => buyVehicle(career, id, a === "lease"), { event: { name: "delivery_vehicle", params: { action: a, vehicle: id } } });
    return;
  }
  if (a === "equip") {
    mutate(() => equip(career, id), { event: { name: "delivery_vehicle", params: { action: "equip", vehicle: id } } });
    return;
  }
  if (a === "upgrade") {
    mutate(() => upgrade(career, Number(b.dataset.index)), { event: { name: "delivery_vehicle", params: { action: "upgrade", vehicle: career.vehicle } } });
    return;
  }
  if (a === "repair" || a === "refuel") {
    mutate(() => service(career, a === "repair" ? "repair" : "fuel"), { event: { name: "delivery_vehicle", params: { action: a, vehicle: career.vehicle } } });
    return;
  }
  if (a === "recover") {
    modal("Return to the dispatch house?", "A FRESH START, AT NO CHARGE", `<p class="intro">This returns your vehicle to the depot and returns your current route to dispatch. Completed delivery payments are yours to keep.</p><div class="button-row"><button class="primary" data-action="recover-confirm">Return to depot</button><button class="text-button" data-open="garage">Keep driving</button></div>`,
 "recover");
    return;
  }
  if (a === "recover-confirm") {
    mutate(() => recover(career), { panel: "garage" });
    return;
  }
  if (a === "test") {
    const r = mutate(() => beginTest(career, id), { panel: null });
    if (r?.ok) {
      closePanel();
      paused = false;
      renderer.path = [];
      $("toast").hidden = true;
      syncUI();
    }
    return;
  }
  if (a === "withdraw-test") {
    const r = mutate(() => withdrawTest(career), { panel: null });
    if (r?.ok) {
      handleEvents(r.events);
      renderer.path = [];
    }
    return;
  }
  if (a === "expand") {
    mutate(() => expandCompany(career), { event: { name: "delivery_company", params: { action: "expand" } } });
    return;
  }
  if (a === "hire") {
    mutate(() => hire(career, id), { event: { name: "delivery_company", params: { action: "hire" } } });
    return;
  }
  if (a === "rankings") {
    closePanel();
    if (rankings) {
      paused = true;
      analytics.track("feature_used", { feature: "leaderboard" });
      void rankings.open("last-mile", $("help"));
    } else notify("Account rankings are unavailable. Your local records still count.");
  }
});
$("coach-skip").onclick = () => {
  tipsHidden = true;
  forceTips = false;
  savePreferences();
  analytics.track("delivery_tutorial", { action: "skip", step: coachId || "pickup" });
  updateCoaching();
  notify("Coaching hidden. Turn it on again in Help whenever you like.");
};
$("coach-action").onclick = () => {
  const a = $("coach-action").dataset.action;
  if (a === "garage" || a === "dispatch") openPanel(a);
  else deliveryAction();
};
$("race-map").onclick = toggleMap;
$("panel-content").addEventListener("input", (e) => {
  const key = e.target.id === "music-volume" ? "musicVolume" : e.target.id === "effects-volume" ? "effectsVolume" : null;
  if (!key) return;
  sound[key] = clamp(Number(e.target.value) / 100, 0, 1);
  $(e.target.id + "-value").textContent = Math.round(sound[key] * 100) + "%";
  savePreferences();
});
document.addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch") inputMode = "touch";
  sound.unlock();
}, { passive: true });
for (const node of document.querySelectorAll("[data-icon]")) node.innerHTML = icon(node.dataset.icon);
for (const b of document.querySelectorAll("[data-panel]")) b.onclick = () => openPanel(b.dataset.panel);
$("start").onclick = () => {
  sound.unlock();
  void begin(false);
};
$("continue").onclick = () => {
  sound.unlock();
  void begin(true);
};
$("pause").onclick = togglePause;
$("resume").onclick = togglePause;
$("home").onclick = () => void home();
$("close-panel").onclick = closePanel;
$("help").onclick = help;
$("sound").onclick = settings;
$("map-toggle").onclick = toggleMap;
$("interact").onclick = deliveryAction;
$("job-action").onclick = () => {
  if (career?.job && nearby(career)) deliveryAction();
  else openPanel("dispatch");
};
$("panel").addEventListener("cancel", (e) => {
  e.preventDefault();
  closePanel();
});
document.addEventListener("keydown", (e) => {
  inputMode = "keyboard";
  sound.unlock();
  if (e.ctrlKey || e.metaKey || e.altKey || ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName) || platformPaused) return;
  if (e.code === "Escape") {
    e.preventDefault();
    if ($("panel").open) closePanel();
    else togglePause();
    return;
  }
  if ($("panel").open) return;
  const k = e.key.toLowerCase();
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " ", "w", "a", "s", "d", "shift"].includes(k)) {
    if (inGame) e.preventDefault();
    keys.add(k);
  }
  if (e.repeat) return;
  if (k === "p") togglePause();
  if (k === "q") {
    e.preventDefault();
    startAim();
  }
  if (k === "e") deliveryAction();
  if (k === "f") flightAction();
  if (k === "m") toggleMap();
  if (["1", "2", "3", "4"].includes(k)) openPanel(["dispatch", "garage", "company", "journal"][Number(k) - 1]);
});
document.addEventListener("keyup", (e) => {
  keys.delete(e.key.toLowerCase());
  if (e.key.toLowerCase() === "q") releasePaper();
});
let joyId = null;
$("joystick").addEventListener("pointerdown", (e) => {
  inputMode = "touch";
  if (!active()) return;
  e.preventDefault();
  joyId = e.pointerId;
  $("joystick").setPointerCapture(e.pointerId);
  updateStick(e);
});
function updateStick(e) {
  if (e.pointerId !== joyId) return;
  const r = $("joystick").getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2, len = Math.hypot(x,
 y), radius = 33, f = Math.min(1, radius / Math.max(1, len));
  stick = { x: x * f / radius, y: y * f / radius };
  $("stick").style.transform = `translate(${x * f}px,${y * f}px)`;
}
$("joystick").addEventListener("pointermove", updateStick);
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("joystick").addEventListener(name, () => {
  joyId = null;
  stick = { x: 0, y: 0 };
  $("stick").style.transform = "";
});
$("touch-boost").addEventListener("pointerdown", (e) => {
  e.preventDefault();
  touchBoost = true;
  $("touch-boost").setPointerCapture(e.pointerId);
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("touch-boost").addEventListener(name, () => touchBoost = false);
$("touch-brake").addEventListener("pointerdown", (e) => {
  e.preventDefault();
  touchBrake = true;
  $("touch-brake").setPointerCapture(e.pointerId);
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("touch-brake").addEventListener(name, () => touchBrake = false);
$("touch-action").onclick = () => {
  if (career && drivenId(career) === "plane" && (career.airborne || !nearby(career) || career.exam)) flightAction();
  else deliveryAction();
};
function controller() {
  const pad = Array.from(navigator.getGamepads?.() || []).find(Boolean);
  if (!pad) {
    previousButtons = [];
    gamepad = { x: 0, y: 0, boost: false, brake: false };
    return;
  }
  if (pad.buttons.some((b) => b.pressed) || pad.axes.some((a) => Math.abs(a) > 0.2)) inputMode = "controller";
  const pressed = (i) => pad.buttons[i]?.pressed, edge = (i) => pressed(i) && !previousButtons[i];
  if ($("panel").open || !inGame || paused || platformPaused) {
    const shared = platformPaused ? Array.from(document.querySelectorAll("[data-arcade-menu],[data-arcade-leaderboards]")).map((h) => h.shadowRoot).find((r) => r?.querySelector("dialog[open]")) : null,
 root = shared?.querySelector("dialog[open]") || ($("panel").open ? $("panel") : paused ? $("pause-overlay") : $("welcome")), focused = shared?.activeElement || document.activeElement;
    const buttons = root ? Array.from(root.querySelectorAll("button:not(:disabled),a[href]")).filter((b) => b.getClientRects().length) : [];
    if (edge(12) || edge(14) || edge(13) || edge(15)) {
      const i = buttons.indexOf(focused), offset = edge(12) || edge(14) ? -1 : 1;
      buttons[(i + offset + buttons.length) % buttons.length]?.focus();
    }
    if (edge(0)) {
      if (buttons.includes(focused)) focused.click();
      else buttons[0]?.focus();
    }
    if (edge(1) || edge(9)) {
      if (shared) shared.querySelector("#close,.scores-close")?.click();
      else if ($("panel").open) closePanel();
      else if (paused) togglePause();
    }
  } else {
    gamepad = { x: Math.abs(pad.axes[0]) > 0.18 ? pad.axes[0] : 0, y: Math.abs(pad.axes[1]) > 0.18 ? pad.axes[1] : 0, boost: pressed(5), brake: pressed(6) };
    if (edge(0)) deliveryAction();
    if (career.job?.loaded && career.job.type === "newspaper") {
      if (edge(2)) startAim();
      if (previousButtons[2] && !pressed(2)) releasePaper();
      if (aim && Math.hypot(pad.axes[2] || 0, pad.axes[3] || 0) > 0.25) {
        aim.angle = Math.atan2(pad.axes[3], pad.axes[2]);
        aim.manual = true;
      }
    } else if (edge(2)) flightAction();
    if (edge(3)) toggleMap();
    if (edge(9) || edge(1)) togglePause();
    if (edge(4) || edge(12)) openPanel("dispatch");
    if (edge(14)) openPanel("garage");
    if (edge(15)) openPanel("company");
    if (edge(13)) openPanel("journal");
  }
  previousButtons = pad.buttons.map((b) => b.pressed);
}
function suspend() {
  clearInput();
  sound.update(0, false);
  sound.stopDrive();
  if (inGame) {
    paused = true;
    capture();
    void persist();
    syncUI();
  }
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspend();
});
window.addEventListener("blur", suspend);
window.addEventListener("pagehide", () => {
  capture();
  void persist();
});
function applyProgress(state) {
  lastDelivery = null;
  receiptClock = 0;
  coachId = null;
  rivalNotice = null;
  tutorialSession = false;
  tutorialFinished = false;
  forceTips = false;
  clearInput();
  if ($("panel").open) $("panel").close();
  panelName = null;
  progress = state == null ? emptyState() : normalize(state);
  career = null;
  inGame = false;
  paused = false;
  renderer.mapMode = false;
  syncUI();
}
export async function resetProgress() {
  if (!saves || resetting) return;
  capture();
  await scores?.checkpoint({ immediate: true });
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  paused = true;
  clearInput();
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
  const messages = { loading: "Opening your dispatch book…", local: "Saved on this device", queued: "Saved locally · cloud queued", sending: "Saved locally · syncing…",
 synced: state.uid ? "Saved to your account" : "Saved on this device", conflict: "Save choice waiting · open Account", candidate: "Cloud career available · open Account",
 choice: "Save choice waiting · open Account", offline: "Saved locally · offline", unsupported: "Newer save preserved · update needed", unverified: "Saved locally · verify email to sync",
 "profile-required": "Saved locally · finish account setup", "session-only": "Session only · keep this tab open", "storage-error": "Storage unavailable · session only",
 error: "Saved locally · check Account" };
  let message = messages[state.kind] || "Open Account for save details";
  if (state.durable === false) message = "Storage unavailable · session only";
  else if (state.sessionOnly && state.kind !== "synced") message = "Saved in this tab · " + (state.kind === "queued" ? "cloud queued" : "open Account for status");
  $("save-status").textContent = message;
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "last-mile", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress, onStatus: status,
 onIdentity: (state) => {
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
    sdk.mountGameMenu({ gameId: "last-mile", title: "Last Mile", accountApi: saves.auth, container: $("account-menu"), saves, progress: { reset: resetProgress },
 saveHint: "Your career saves locally as you play. Sign in to take it to another device.", saveSummary: (s) => s.career ? `Day ${s.career.day} · ${s.career.delivered} deliveries · ${money(s.career.cash)}` : "A new journey is waiting",
 formatAllTime: (r) => `${money(r.earnings || 0)} career earnings · ${r.deliveries || 0} deliveries · ${r.streak || 0} on-time streak`, saveDetails: "Your money, vehicles, upgrades, route, driver payroll and position travel together. Nothing advances while away.",
 resetDescription: "Clear this career, including money, vehicles and company. Signed-in account bests remain.", resetScope: () => saves.uid ? "Last Mile career in my account" : "Last Mile guest career on this device",
 resetContext: () => "Only this game resets. Account bests, sound preferences and other games remain.", hasActiveRun: () => inGame && !!career,
 beforeNavigate: async () => {
      capture();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "last-mile", title: "Last Mile", hostingPath: "/last-mile/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.career || Object.values(guestSeed.records).some(Boolean) ? guestSeed : null);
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
void connectPlatform();
syncUI();
analytics.loaded();
let last = performance.now(), accumulator = 0, saveClock = 0, hudClock = 0;
function frame(now) {
  const dt = Math.min(0.08, Math.max(0, (now - last) / 1e3));
  last = now;
  controller();
  if (active()) {
    if (aim) {
      aim.age += dt;
      const targetPoint = target(career);
      if (!aim.manual) aim.angle = Math.atan2(targetPoint.y - career.position.y, targetPoint.x - career.position.x);
      aim.power = clamp(aim.base + Math.sin(aim.age * 3) * 0.25, 0, 1);
      renderer.aim = aim;
    }
    receiptClock = Math.max(0, receiptClock - dt);
    accumulator += dt;
    while (accumulator >= 1 / 60) {
      lastJobType = career.job?.type || lastJobType;
      const input = { x: (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0) + stick.x + gamepad.x,
 y: (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0) + stick.y + gamepad.y, boost: keys.has("shift") || touchBoost || gamepad.boost,
 brake: keys.has(" ") || touchBrake || gamepad.brake };
      const events = tick(career, 1 / 60, input);
      accumulator -= 1 / 60;
      handleEvents(events);
      if (!active()) {
        accumulator = 0;
        break;
      }
    }
    saveClock += dt;
    if (saveClock > 4) {
      saveClock = 0;
      void persist();
    }
  } else accumulator = 0;
  const race = career ? rival(career) : null;
  sound.update(dt, active(), !!race && !race.finished && race.headStart === 0);
  sound.drive(career ? { ...career, vehicle: drivenId(career) } : null, career ? driving(career) : null, active());
  sound.siren(!!career?.law.pursuit && active());
  const motion = career ? driving(career) : null;
  $("drive-feedback").hidden = !active() || !(motion?.drifting || motion?.boosting);
  if (motion) $("drive-feedback").textContent = motion.drifting ? motion.braking ? "TYRE SLIDE · RELEASE BRAKE TO GRIP" : "TYRE SLIDE · STEER SMOOTHLY" : "BOOST · KEEP IT CLEAN";
  if (!document.hidden) renderer.draw(inGame && career ? career : preview, { playing: inGame, time: now / 1e3, dt, paused: !active() });
  hudClock += dt;
  if (hudClock > 0.18) {
    hudClock = 0;
    hud();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ career: career ? structuredClone(career) : null, progress: structuredClone(progress), inGame, paused, active: active(),
 identityLoading, panel: panelName, map: renderer.mapMode, camera: { ...renderer.camera }, saveState: saves?.state?.kind, scoreState: scores?.state?.kind,
 coach: coachId, inputMode, audio: sound.inspect(), driving: career ? { ...driving(career) } : null, rival: career ? rival(career) : null });
function startAim() {
  if (!active() || career.job?.type !== "newspaper" || !career.job.loaded || career.law.pursuit) return;
  const t = target(career), p = career.position;
  aim = { angle: Math.atan2(t.y - p.y, t.x - p.x), base: clamp((dist(p, t) - 35) / 165, 0, 1), power: clamp((dist(p, t) - 35) / 165, 0, 1), age: 0,
 manual: false };
  renderer.aim = aim;
}
function releasePaper() {
  if (!aim) return;
  const shot = aim;
  aim = null;
  renderer.aim = null;
  if (!active()) return;
  const result = throwPaper(career, shot.angle, shot.power);
  if (result.ok) {
    sound.play("throw");
    handleEvents(result.events);
    capture();
    void persist();
    hud();
  } else notify(result.message);
}
for (const id of ["touch-throw", "paper-throw"]) {
  const button = $(id);
  button.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    startAim();
    if (aim) {
      aim.pointerX = e.clientX;
      aim.initialAngle = aim.angle;
    }
    button.setPointerCapture(e.pointerId);
  });
  button.addEventListener("pointermove", (e) => {
    if (aim && aim.pointerX !== void 0 && Math.abs(e.clientX - aim.pointerX) > 5) {
      aim.angle = aim.initialAngle + (e.clientX - aim.pointerX) * 0.014;
      aim.manual = true;
    }
  });
  button.addEventListener("pointerup", releasePaper);
  button.addEventListener("pointercancel", () => {
    aim = null;
    renderer.aim = null;
  });
}
$("city").addEventListener("pointermove", (e) => {
  if (!aim) return;
  const r = $("city").getBoundingClientRect(), p = renderer.screen(career.position);
  aim.angle = Math.atan2(e.clientY - r.top - p.y, e.clientX - r.left - p.x);
  aim.manual = true;
});
function expansionEvent(e) {
  if (e.type === "paper-flight") {
    renderer.paperFlights ??= [];
    renderer.paperFlights.push({ ...e, age: 0 });
    if (!e.hit) {
      sound.play("rival-lost");
      notify("Just missed the mailbox. Adjust the arc and try again.");
    }
  }
  if (e.type === "skill") {
    sound.play("skill");
    renderer.effect(career.position.x, career.position.y - 55, `${skillNames[e.kind]} ×${e.chain} · +${money(e.amount)} BANK`, "#f6dc90");
    void persist();
  }
  if (e.type === "skill-broken") {
    renderer.effect(career.position.x, career.position.y - 45, "BUMP · SKILL CHAIN BROKEN", "#efb196");
  }
  if (e.type === "shortcut-discovered") {
    sound.play("pickup");
    notify("Route discovered · " + SHORTCUTS[e.id].name);
    void persist();
  }
  if (e.type === "story-chapter") {
    sound.play("milestone");
    notify(`${STORIES[e.id].name}: chapter ${e.chapter} complete. The next page is waiting in Stories.`);
    analytics.track("delivery_story", { action: "chapter", story: e.id });
    capture();
    void persist();
  }
  if (e.type === "story-complete") {
    sound.play("milestone");
    notify(`${STORIES[e.id].name}: “We made something good.” Exclusive part, paint, permanent contract and ${money(e.amount)} earned.`);
    analytics.track("delivery_story", { action: "complete", story: e.id });
    capture();
    void persist();
  }
  if (e.type === "story-retry") notify(`${STORIES[e.id].name}: “Let’s try that chapter again.” Deliver every stop on time with 60% care.`);
  if (e.type === "activity-gate") sound.play("pickup");
  if (e.type === "activity-result") {
    sound.play(e.passed ? "milestone" : "rival-lost");
    analytics.track("delivery_competition", { action: e.passed ? "complete" : "fail", kind: e.id });
    capture();
    void persist();
    modal(e.passed ? "A place on the podium." : "Your next attempt is waiting.", "MORROW BAY SKILL CIRCUIT", activityResultView(e), "activity-result");
  }
  if (e.type === "joint-complete") {
    sound.play("milestone");
    notify("The waterfront is stocked. You and your crew earned a $1,500 team bonus.");
    analytics.track("delivery_career", { action: "joint-complete" });
    capture();
    void persist();
  }
}
