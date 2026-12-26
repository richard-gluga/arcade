import * as R from "./estate.js";
import { estateHTML, floorHTML, estateReceipt } from "./estate-ui.js";
import { ChefKeyboard, keyboardHelp, usable } from "./keyboard.js";
import * as A from "./ambition.js";
import { ambitionHTML, ambitionLinks, ambitionHUD, ambitionReceipt } from "./ambition-ui.js";
import { cityGuide, wireCityGuide, venueNotice } from "./city-guide.js";
import * as V from "./business.js";
import { FOOD_NAMES, FRIENDS, JOBS, RADIO } from "./business-data.js";
import { businessHTML, businessLinks, stationPicker, jobHUD, jobReceipt, esc } from "./business-ui.js";
import { BOSSES } from "./bosses.js";
import { bossAt, rivalsHTML, invitationHTML, updateDuelHUD, rivalResultHTML } from "./rivals.js";
import { skillsHTML, xpMeter } from "./skills.js";
import { skillPoints, abilityPoints } from "./progress.js";
import { CHEFS, chefFor, chefPortrait, learning } from "./chefs.js";
import { castingHTML, storyHTML, firstSaleHTML, townLessonHTML, LESSONS } from "./onboarding.js";
import { ViewControls } from "./camera.js";
import * as E from "./engine.js";
import { SPOTS, RECIPES, TOPPINGS, PEOPLE, UPGRADES, GOALS, eventFor, money } from "./data.js";
import { TownRenderer, foodSVG, icons, portrait } from "./art.js";
import { ChefAudio } from "./audio.js";
import { emptyState, validState, upgradeState, mergeRecords, mergeAllTime, recordsFromState } from "./progress.js";
import { createGameAnalytics } from "./analytics.js";
const $ = (id) => document.getElementById(id), guestKey = "little-chef:guest:v1";
let progress = emptyState(), invalidGuest = false;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const value = JSON.parse(raw);
    if (validState(value)) progress = upgradeState(value);
    else invalidGuest = true;
  }
} catch {
  invalidGuest = true;
}
const guestSeed = E.copy(progress), preview = E.newCareer(), renderer = new TownRenderer($("town")), sound = new ChefAudio(), keys = /* @__PURE__ */ new Set();
let focused = document.hasFocus(), inGame = false, identityLoading = true, resetting = false, platformPaused = false, saves = null, scores = null,
 rankings = null, savePending = Promise.resolve(), panel = "", priorFocus = null, toastTimer, food = 0, touch = { x: 0, y: 0 }, lastTicketSignature = null,
 lastGrillSignature = "", lastTraySignature = "";
let keyboard = null, accountMenu = null, keyboardPlatformFocus = null;
let estateTab = "venues", floorSignature = "";
let bookTab = "craft", lastRecipeOrder = 0, ambitionTab = "prix";
let selectedChef = 0, castLegacy = false, castGuided = true, castCareer = null, guideSignature = "";
const state = () => progress.career;
const active = () => !renderer.lost && inGame && !!state() && !identityLoading && !resetting && !platformPaused && !keyboard?.opened && !$("modal").open && !document.hidden && focused && true && state().phase !== "closed";
const view = new ViewControls($("town"), renderer, () => !renderer.lost && inGame && !identityLoading && !resetting && !platformPaused && !keyboard?.opened && !$("modal").open && !document.hidden && focused,
 updateView);
function updateView() {
  const v = renderer.rig.inspect();
  $("zoom-level").textContent = Math.round(v.zoom * 100) + "%";
  $("camera-follow").classList.toggle("selected", v.following);
  $("camera-follow").setAttribute("aria-pressed", String(v.following));
  $("view-compass").style.transform = `rotate(${-v.yaw}rad)`;
}
$("view-toggle").onclick = () => {
  const opened = $("view-panel").hidden;
  $("view-panel").hidden = !opened;
  $("view-toggle").setAttribute("aria-expanded", String(opened));
  updateView();
};
for (const b of document.querySelectorAll("[data-view]")) b.onclick = () => view.action(b.dataset.view);
updateView();
const analytics = createGameAnalytics({ gameId: "little-chef", mode: () => state()?.mode || "career", isPlaying: () => !!active() });
function notify(message) {
  if (!message) return;
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 3600);
}
function capture() {
  const s = state();
  if (!s || identityLoading || resetting) return;
  progress.records = mergeAllTime(progress.records, { earnings: s.earnings, served: s.served, bestDay: Math.max(s.bestDay, s.shift.revenue),
 streak: s.bestStreak });
}
function persist() {
  if (identityLoading || resetting || !state()) return Promise.resolve();
  capture();
  const snapshot = E.copy(progress);
  if (!validState(snapshot)) {
    $("save-status").textContent = "Save needs attention · previous checkpoint kept";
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
  capture();
  void scores?.checkpoint({ immediate: true });
  void persist();
}
function applyProgress(snapshot) {
  keyboard?.close(false);
  castCareer = null;
  guideSignature = "";
  clearGuide();
  renderer.rig.follow();
  view.cancel();
  keys.clear();
  touch = { x: 0, y: 0 };
  closeModal();
  inGame = false;
  progress = validState(snapshot) ? upgradeState(snapshot) : emptyState();
  food = 0;
  lastRecipeOrder = 0;
  invalidate();
  sync();
}
function status(value) {
  $("save-status").textContent = { local: "Saved on this device", choice: "Choose a save in Account", sending: "Saving to your account…", guest: "Saved on this device",
 synced: "Cloud saved", saving: "Saving…", queued: "Saved locally · waiting for cloud", offline: "Saved locally · offline", conflict: "Choose a save in Account",
 loading: "Opening your recipe book…", error: "Cloud unavailable · local progress kept", blocked: "Account saves unavailable" }[value.kind] || "Device save ready";
}
function invalidate() {
  floorSignature = "";
  lastTicketSignature = null;
  lastGrillSignature = "";
  lastTraySignature = "";
}
function sync() {
  const s = state(), playing = inGame && !!s;
  document.body.classList.toggle("playing", playing);
  document.body.classList.toggle("booking-mode", playing && !!V.activeJob(s));
  document.body.classList.toggle("duel-mode", playing && (!!E.activeRival(s) || A.special(s)));
  document.body.classList.toggle("ambition-mode", playing && A.special(s));
  document.body.classList.toggle("learning-mode", playing && learning(s));
  document.body.classList.toggle("service-mode", playing && s.phase === "service");
  document.body.classList.toggle("truck-mode", playing && !!s.upgrades.truck);
  $("welcome").hidden = playing;
  $("reopen-receipt").hidden = !playing || s.phase !== "closed";
  for (const id of ["hud", "game-nav", "location-label"]) $(id).hidden = !playing;
  $("daily-note").hidden = !playing || s.phase === "service" || learning(s);
  $("journey").hidden = !playing || !["planning", "travel"].includes(s.phase);
  $("kitchen").hidden = !playing || s.phase !== "service";
  $("mini-button").hidden = !playing || s.phase === "service";
  $("touch-move").hidden = !playing || !["planning", "travel"].includes(s.phase);
  $("start").disabled = identityLoading || resetting || platformPaused;
  $("start").textContent = identityLoading ? "Opening your recipe book…" : progress.career ? "New career" : "Start cooking";
  $("continue").hidden = !progress.career;
  $("continue").disabled = identityLoading || resetting || platformPaused;
  $("coach").hidden = !playing || !s.tutorial || s.phase === "closed" || learning(s) || V.special(s);
  $("lesson-card").hidden = !playing || !learning(s);
  if (!playing) clearGuide();
  for (const b of document.querySelectorAll("[data-panel=map],[data-panel=shop],[data-panel=career],[data-panel=skills]")) b.disabled = playing && learning(s);
  $("price").disabled = playing && learning(s);
  $("pack").disabled = playing && learning(s);
  if (!playing) {
    $("view-panel").hidden = true;
    $("view-toggle").setAttribute("aria-expanded", "false");
    sound.sync(!renderer.lost && !document.hidden && focused && true && !platformPaused, true);
    return;
  }
  hud();
  sound.sync(!renderer.lost && !document.hidden && focused && true && !platformPaused, $("modal").open || keyboard?.opened, !!E.activeRival(s) || A.special(s) || s.clock > 55 && s.clock < 105);
}
function hud() {
  const s = state();
  if (!s || !inGame) return;
  if (lastRecipeOrder !== s.selected) {
    lastRecipeOrder = s.selected;
    const selected = s.orders.find((o) => o.id === s.selected);
    if (selected) {
      food = V.recipeFor(s, selected.recipe).food;
      document.querySelectorAll("[data-food]").forEach((el) => el.classList.toggle("selected", Number(el.dataset.food) === food));
    }
  }
  const chef = chefFor(s);
  $("chef-hud").src = chefPortrait(s.chef);
  $("chef-hud").alt = chef.name;
  $("chef-hud").title = chef.name + " · " + chef.power;
  const power = $("chef-power");
  power.disabled = !E.powerReady(s);
  power.style.setProperty("--chef-color", chef.color);
  power.setAttribute("aria-label", chef.power + ". " + E.powerSummary(s) + (s.power.cooldown > 0 ? " Recharging: " + Math.ceil(s.power.cooldown) + " seconds." : ""));
  power.title = E.powerSummary(s) + " Recharge: " + E.powerCooldown(s) + "s.";
  power.innerHTML = `<img src="${chefPortrait(s.chef)}" alt=""><span>${s.power.time > 0 ? chef.power + " · " + Math.ceil(s.power.time) + "s" : s.power.cooldown > 0 ? "Special · " + Math.ceil(s.power.cooldown) + "s" : chef.power}</span><kbd>Q</kbd>`;
  power.classList.toggle("power-active", s.power.time > 0);
  const ev = eventFor(s.day), p = SPOTS[s.location];
  $("day-label").textContent = "DAY " + String(s.day).padStart(2, "0") + " ▸";
  $("day-label").disabled = learning(s);
  $("time-label").textContent = A.activeEncore(s) ? `Encore ${s.ambition.encore.round} · ${Math.ceil(s.ambition.encore.time)}s` : learning(s) ? "First-order lesson" : !s.started ? "A fresh start" : s.phase === "closed" ? "That’s a wrap!" : `${Math.max(0,
 Math.ceil(E.shiftLength(s) - s.clock))}s to closing`;
  $("time-fill").style.width = (A.activeEncore(s) ? s.ambition.encore.time / 30 : 1 - s.clock / E.shiftLength(s)) * 100 + "%";
  $("cash").textContent = money(s.cash);
  $("rep").textContent = "✦ " + Math.floor(s.reputation);
  const xp = xpMeter(s), points = skillPoints(s.training) + abilityPoints(s.training);
  $("chef-level-label").textContent = chef.name + " · Lv. " + xp.level;
  $("rank").textContent = xp.level === 21 ? "MASTER CHEF" : `${xp.xp} / ${xp.next} XP`;
  $("chef-xp-fill").style.width = xp.ratio * 100 + "%";
  $("xp-points").hidden = !points;
  $("xp-points").textContent = "+" + points;
  $("chef-skills").classList.toggle("has-points", points > 0);
  $("chef-skills").setAttribute("aria-label", `${chef.name}, level ${xp.level}. ${points} training points available. Open chef skills.`);
  $("weather").textContent = ev.icon + " " + ev.weather.toUpperCase();
  $("event-name").textContent = RADIO[s.venture.town.kind].title;
  $("event-note").textContent = s.venture.town.phase === 0 ? RADIO[s.venture.town.kind].forecast : RADIO[s.venture.town.kind].alert;
  $("location-name").textContent = s.phase === "travel" ? "On the way to " + SPOTS[s.destination].name : p.name;
  $("location-state").textContent = s.phase === "service" ? venueNotice(s) || "OPEN FOR GOOD THINGS" : "FIND YOUR CORNER";
  $("journey-kicker").textContent = s.phase === "travel" ? "A NEW CORNER, A NEW CROWD" : s.day === 1 ? "YOUR FIRST PITCH" : "SET THE TABLE FOR TODAY";
  $("journey-title").textContent = s.phase === "travel" ? "Taking the scenic route…" : p.name;
  $("journey-description").textContent = s.phase === "travel" ? "Follow the marked route. Arrow keys let you take the wheel." : p.blurb;
  if (s.venture.restaurant && s.location === 13 && s.phase !== "travel") {
    $("journey-title").textContent = s.venture.brand.name;
    $("journey-kicker").textContent = "YOUR VERY OWN ORCHARD RESTAURANT";
    $("journey-description").textContent = "The terrace is yours. Your team, your signature and 25% more neighbourhood customers. Book opening night in My story → Bookings.";
    $("location-name").textContent = s.venture.brand.name + " · Orchard Heights";
  }
  const near = Math.hypot(s.x - p.x, s.y - p.y) < 115;
  $("open-cart").disabled = s.phase === "travel" || !near || learning(s) && s.lesson !== 1;
  $("open-cart").innerHTML = s.phase === "travel" ? "On our way…" : !near ? "Move closer to a pitch" : s.venture.restaurant && s.location === 13 ? "Open the terrace kitchen <span>E</span>" : "Open for business <span>E</span>";
  $("price").value = String(s.price);
  $("stock-count").textContent = s.stock + " left";
  $("streak").textContent = s.streak > 1 ? "✦ " + s.streak + " in a row" : s.shift.served + " served";
  $("service-info").textContent = s.venture.town.phase === 1 || s.venture.town.phase === 2 ? "♫ Morrow FM · live bulletin" : venueNotice(s) || s.venture.brand.name;
  $("service-info").title = venueNotice(s) && ![1, 2].includes(s.venture.town.phase) ? "Open city guide" : "Open town radio";
  $("more-stations").hidden = !s.venture.stations.some(Boolean);
  $("food-toggle").classList.toggle("expanded-menu", s.venture.stations.some(Boolean));
  $("more-stations").textContent = FOOD_NAMES[food] + " ▾";
  $("flourish").disabled = learning(s) || s.venture.craft.flair < 3 || s.tray.food < 0 || s.venture.craft.finish;
  $("flourish").textContent = s.venture.craft.finish ? "✦ Finished" : `✦ Finish ${s.venture.craft.flair}/3`;
  if (s.venture.craft.chain > 1) $("streak").textContent = "✦ Relay ×" + s.venture.craft.chain;
  $("cheer").disabled = learning(s) || s.cheer > 0 || !s.orders.length;
  $("cheer").innerHTML = s.cheer > 0 ? `♡ Kindness · ${Math.ceil(s.cheer)}s` : "♡ Kindness <kbd>R</kbd>";
  $("restock").disabled = learning(s) || s.supply > 0 || s.cash < 20;
  $("restock").textContent = s.supply > 0 ? `Delivery in ${Math.ceil(s.supply)}s…` : `+${A.gear(s).cooler ? 20 : 16} ingredients · $20`;
  $("food-toggle").hidden = !s.upgrades.truck;
  $("drink").hidden = !s.upgrades.truck;
  const rival = bossAt(s.location);
  $("pitch-rival").hidden = !rival || s.phase !== "planning";
  if (rival) {
    $("pitch-rival").dataset.rival = String(rival.index);
    $("pitch-rival").textContent = "✦ Challenge " + rival.name;
  }
  const duel = E.activeRival(s);
  $("duel-hud").hidden = !duel && !V.activeJob(s) && !A.special(s);
  if (A.special(s)) ambitionHUD(s, $("duel-hud"));
  else if (duel) updateDuelHUD(s, $("duel-hud"));
  else if (V.activeJob(s)) jobHUD(s, $("duel-hud"));
  $("pack").textContent = V.special(s) ? "Forfeit…" : "Pack up ↗";
  $("pack").title = duel ? "Leave this duel and keep your sales" : "Choose another pitch";
  updateEstate(s);
  if (s.phase === "service") renderKitchen(s);
  renderer.minimap($("minimap"), s);
  coach(s);
  guide(s);
}
function coach(s) {
  let text = "Every corner has its own appetite. Open here for a gentle first shift, or explore the city map.";
  if (s.phase === "travel") text = "Your cart follows the roads. You can also explore with WASD or the arrow keys.";
  if (s.phase === "service") {
    if (!s.orders.length && !s.served) text = "Your first customer is on the way. Tap an empty grill to get a hot dog cooking.";
    else if (!s.served) {
      if (s.tray.food >= 0) text = "The Classic needs MUSTARD. Tap the yellow bottle, then Serve it up. The ticket shows every topping.";
      else if (s.grills.some((g) => g && g.heat >= E.cookTime(s))) text = "Green means ready! Tap the grill again to put the hot dog on your board.";
      else text = "Tap an empty grill. When it turns green, tap it again. Start the other grill while you wait.";
    } else if (s.served < 4) text = "Choose any ticket. Each recipe has different toppings. Tap a bottle again to remove it; clear the board to start over.";
    else if (s.served < 10) text = "Keep both grills busy. Serve the most impatient customer first. A little kindness adds 9 seconds to everyone’s wait.";
    else text = "You’re getting the hang of it! Save $1,250 for a food truck, or invest in a faster grill first.";
  }
  $("coach-text").textContent = text;
}
const recipeToppings = (r) => V.toppingsFor(r.food).filter((t) => r.toppings & t.bit).map((t) => t.name).join(" + ");
function renderKitchen(s) {
  const signature = s.orders.map((o2) => `${o2.id}/${o2.id === s.selected}/${o2.patience / o2.max < 0.3}`).join(",");
  if (signature !== lastTicketSignature) {
    lastTicketSignature = signature;
    $("tickets").innerHTML = s.orders.length ? s.orders.map((o2) => {
      const r = V.recipeFor(s, o2.recipe);
      return `<button class="ticket ${o2.id === s.selected ? "selected" : ""} ${o2.patience / o2.max < 0.3 ? "urgent" : ""}" data-order="${o2.id}" aria-label="${PEOPLE[o2.person]}: ${esc(r.name)}${o2.drink ? " and lemonade" : ""}. ${recipeToppings(r)}">${portrait(o2.person)}<div class="ticket-top"><b>${o2.regular ? "♡ " : ""}${PEOPLE[o2.person]}</b><span>${R.orderLabel(s,
 o2.id) || s.venture.town.ids.includes(o2.id) ? R.orderLabel(s, o2.id) || "OFFICE" : FRIENDS.some((f, i) => f.person === o2.person && s.venture.stories[i].accepted) ? "REQUEST" : o2.regular ? "REGULAR" : "#" + o2.id}</span></div><div class="ticket-food">${foodSVG(r.food,
 r.toppings, o2.drink)}<div><strong>${esc(r.name)}</strong>${o2.drink ? "<small>+ Lemonade</small>" : ""}</div></div><div class="ticket-sauces">${V.toppingsFor(r.food).filter((t) => r.toppings & t.bit).map((t) => `<span class="sauce-dot" style="color:${t.color}">${t.name}</span>`).join("")}</div><div class="patience"><i id="patience-${o2.id}"></i></div></button>`;
    }).join("") : '<div class="empty-line"><b>A little breathing room.</b><span>Prep the grill. Good things are coming.</span></div>';
  }
  for (const o2 of s.orders) {
    const el = $("patience-" + o2.id);
    if (el) {
      el.style.width = Math.max(0, o2.patience / o2.max * 100) + "%";
      el.style.background = o2.patience / o2.max < 0.3 ? "#cd7b59" : "#92aa70";
    }
  }
  const phase = (g, i) => !g ? "empty" : V.technique(s, i, E.cookTime(s, g.food)) ? "technique" : g.heat < E.cookTime(s, g.food) ? "cooking" : !learning(s) && V.perfect(s,
 i, E.cookTime(s, g.food)) ? "perfect" : g.heat < E.cookTime(s, g.food) + E.burnWindow(s) ? "ready" : "burnt";
  const gs = Array.from({ length: E.slotCount(s) }, (_, i) => phase(s.grills[i], i) + s.grills[i]?.food + s.venture.craft.tech[i]).join(",");
  if (gs !== lastGrillSignature) {
    lastGrillSignature = gs;
    $("grills").innerHTML = Array.from({ length: E.slotCount(s) }, (_, i) => {
      const g = s.grills[i], p = phase(g, i), cue = { empty: "GRILL " + (i + 1), cooking: g?.food === 4 ? "CHILLING" : "SIZZLING", ready: "READY ✓",
 perfect: "PERFECT ✦", burnt: "BURNT · CLEAR", technique: V.technique(s, i, g ? E.cookTime(s, g.food) : 1) }[p];
      return `<button data-grill="${i}" class="${p}" aria-label="Grill ${i + 1}: ${p}. ${cue}">${g ? foodSVG(g.food) : ""}<span class="grill-label">${cue}</span><i class="grill-fill" id="heat-${i}"></i></button>`;
    }).join("");
  }
  for (let i = 0; i < E.slotCount(s); i++) {
    const g = s.grills[i], el = $("heat-" + i);
    if (el) el.style.width = g ? Math.min(1, g.heat / E.cookTime(s, g.food)) * 100 + "%" : "0%";
  }
  const ts = JSON.stringify([s.tray, s.venture.craft.quality, s.venture.craft.finish, food]);
  if (ts !== lastTraySignature) {
    lastTraySignature = ts;
    for (const b of document.querySelectorAll("[data-food]")) {
      const chosen = Number(b.dataset.food) === food;
      b.classList.toggle("selected", chosen);
      b.setAttribute("aria-pressed", String(chosen));
    }
    $("tray").classList.toggle("perfect-plate", s.venture.craft.quality === 2);
    $("tray").classList.toggle("finished", s.venture.craft.finish);
    const sauces = V.toppingsFor(s.tray.food < 0 ? food : s.tray.food);
    for (const [i, b] of [...document.querySelectorAll("[data-topping]")].entries()) b.innerHTML = `<i></i>${sauces[i].name} <kbd>${i + 1}</kbd>`;
    $("tray").innerHTML = s.tray.food < 0 ? "" : foodSVG(s.tray.food, s.tray.toppings, s.tray.drink);
    for (const b of document.querySelectorAll("[data-topping]")) {
      const selected = !!(s.tray.toppings & Number(b.dataset.topping));
      b.classList.toggle("selected", selected);
      b.setAttribute("aria-pressed", String(selected));
    }
    $("drink").classList.toggle("selected", s.tray.drink);
    $("drink").setAttribute("aria-pressed", String(s.tray.drink));
  }
  const o = s.orders.find((o2) => o2.id === s.selected);
  $("selected-recipe").textContent = o ? `${PEOPLE[o.person]}’s ${V.recipeFor(s, o.recipe).name}${o.drink ? " + lemonade" : ""}` : "Choose a customer ticket";
  $("serve").disabled = !o || s.tray.food < 0;
}
function rewardGoals() {
  const found = E.claimGoals(state());
  for (const g of found) {
    sound.play("win");
    notify(g.name + " · " + money(g.reward) + " dream fund bonus!");
    analytics.track("chef_action", { action: "milestone", mode: state().mode });
  }
}
function act(fn) {
  if (!active()) return;
  const before = E.chefLevel(state()), result = fn(state());
  if (result === false || result?.ok === false) {
    if (result?.message) notify(result.message);
    if (result?.type) sound.play(result.type);
    checkpoint();
    hud();
    return;
  }
  if (result?.type) sound.play(result.type);
  if (result?.message) notify(result.message);
  if (result?.type === "toss") renderer.burst(state().x, state().y - 55, "✦ NICE TECHNIQUE", "#f1ce81");
  if (result?.type === "flourish") renderer.burst(state().x, state().y - 55, "✦ CHEF’S FINISH", "#ffe4a5");
  if (result?.power) {
    const c = chefFor(state());
    renderer.burst(state().x, state().y - 55, c.symbol + " " + c.power, c.color);
    analytics.track("chef_training", { action: "power", chef: state().chef, mode: state().mode });
  }
  if (result?.amount) renderer.burst(state().x, state().y - 55, "+" + money(result.amount) + (result.judged ? " · +" + result.judged + " pts" : result.xp ? " · +" + result.xp + " XP" : ""));
  if (result?.regular) notify("A new regular! They’ll remember your cooking.");
  for (const event of result?.estate || []) {
    estateEvent(event.action, event.choice);
    notify(event.message);
    sound.play("win");
  }
  for (const event of result?.ambition || []) {
    ambitionEvent(event.action, event.choice);
    notify(event.message);
    sound.play("win");
  }
  rewardGoals();
  announceLevel(before);
  checkpoint();
  sync();
  if (state()?.lesson === 7) lessonPage();
}
function start(resume = false) {
  if (identityLoading || resetting || platformPaused) return;
  if (!resume && progress.career) {
    modal("A new little story?", "FRESH START", '<p class="modal-note">This replaces your current career. Your account bests and audio settings stay with you.</p><div class="pause-actions"><button class="secondary" data-action="close">Keep my career</button><button class="primary" data-action="fresh">Start fresh</button></div>',
 "new");
    return;
  }
  if (!resume || state()?.chef === -1) openCast(resume);
  else launch(true);
}
function launch(resume, chef = 0, guided = true) {
  if (identityLoading || resetting || platformPaused) return;
  capture();
  void scores?.checkpoint({ immediate: true });
  if (!resume) {
    if (state()?.started && state().phase !== "closed") analytics.end("quit", state().shift.revenue);
    progress.career = E.newCareer($("relaxed").checked ? "relaxed" : "career", chef, guided);
  }
  inGame = true;
  closeModal();
  invalidate();
  const s = state();
  renderer.rig.follow();
  renderer.cam = { x: s.x, y: s.y + 90, z: 0.8 * renderer.rig.zoom };
  updateView();
  void sound.unlock();
  sync();
  if (!resume) void persist();
  if (s.phase === "closed") results();
  else if (learning(s) && [0, 7, 8].includes(s.lesson)) lessonPage();
  else if (resume) notify("Welcome back, chef. Everything is right where you left it.");
  if (!$("modal").open) $("town").focus();
}
function openService() {
  act((s) => {
    const first = !s.started;
    if (!E.open(s)) return false;
    if (first) analytics.start(s.mode);
    analytics.track("chef_action", { action: "open", mode: s.mode });
    return { ok: true, type: "sizzle", message: "OPEN FOR BUSINESS · Let’s cook!" };
  });
}
function announceLevel(before) {
  const s = state();
  if (!s) return;
  const level = E.chefLevel(s);
  if (level <= before) return;
  sound.play("win");
  renderer.burst(s.x, s.y - 110, "LEVEL " + level, "#f2cf80");
  notify(`Level ${level}! ${level - before} skill point${level - before === 1 ? "" : "s"} earned${Math.floor(level / 4) > Math.floor(before / 4) ? " + ability points" : ""}. Open your chef portrait to train.`);
  analytics.track("chef_progression", { action: "level", choice: "none", level, mode: s.mode });
  checkpoint();
}
function train(kind, key) {
  if (!inGame || panel !== "skills" || identityLoading || resetting || platformPaused) return;
  const s = state();
  if (!E.learn(s, kind, key)) return;
  checkpoint();
  sound.play("buy");
  analytics.track("chef_progression", { action: kind, choice: key, level: E.chefLevel(s), mode: s.mode });
  const scroll = $("modal-body").scrollTop;
  $("modal-body").innerHTML = skillsHTML(s);
  $("modal-body").scrollTop = scroll;
  sync();
  const button = document.querySelector(`[data-learn="${key}"]`);
  if (button && !button.disabled) button.focus({ preventScroll: true });
  else $("modal-close").focus({ preventScroll: true });
}
function openCast(legacy = false) {
  if (identityLoading || resetting || platformPaused) return;
  castLegacy = legacy;
  castGuided = !legacy;
  castCareer = state();
  selectedChef = 0;
  modal("Choose your chef.", "SIX CHEFS. SIX BIG DREAMS.", castingHTML(selectedChef, legacy, castGuided), "casting");
}
function onboard(action) {
  if (identityLoading || resetting || platformPaused) return;
  if (action === "confirm-chef") {
    if (panel !== "casting" || castCareer !== state()) return;
    castGuided = $("guided-start")?.checked ?? false;
    const legacy = castLegacy;
    if (legacy) {
      if (state()?.chef !== -1) return;
      state().chef = selectedChef;
      checkpoint();
      launch(true);
    } else launch(false, selectedChef, castGuided);
    analytics.track("chef_training", { action: "choose", chef: selectedChef, mode: state().mode });
    if (!legacy && !castGuided) analytics.track("chef_training", { action: "skip", chef: selectedChef, mode: state().mode });
    return;
  }
  const s = state();
  if (!inGame || !s || !learning(s)) return;
  if (action === "skip") {
    E.finishTutorial(s);
    s.tutorial = false;
    closeModal();
    analytics.track("chef_training", { action: "skip", chef: s.chef, mode: s.mode });
  } else if (action === "begin" && s.lesson === 0) {
    s.lesson = 1;
    closeModal();
  } else if (action === "town" && s.lesson === 7) {
    s.lesson = 8;
    lessonPage();
  } else if (action === "graduate" && s.lesson === 8) {
    E.finishTutorial(s);
    closeModal();
    sound.play("win");
    analytics.track("chef_training", { action: "complete", chef: s.chef, mode: s.mode });
    notify("Your story starts here. Your special is ready when you need it.");
  } else if (action === "lesson-page") {
    lessonPage();
    return;
  } else return;
  guideSignature = "";
  checkpoint();
  sync();
  if (action === "begin") $("open-cart").focus();
  else if (action === "graduate" || action === "skip") $("town").focus();
}
function lessonPage() {
  const s = state();
  if (!s || !inGame || !learning(s)) return;
  if (s.lesson === 0) modal(chefFor(s).name + "’s first morning.", "CHAPTER ONE · A LITTLE CART", storyHTML(s), "story");
  if (s.lesson === 7) modal("Good food brings people back.", "YOUR FIRST SALE", firstSaleHTML(s), "first-sale");
  if (s.lesson === 8) {
    modal("A bigger dream, one lunch at a time.", "THE ROAD TO YOUR OWN FOOD TRUCK", townLessonHTML(s), "town-lesson");
    renderer.minimap($("lesson-map"), s, true);
  }
}
function clearGuide() {
  for (const el of document.querySelectorAll(".lesson-target")) {
    el.classList.remove("lesson-target");
    el.removeAttribute("aria-describedby");
  }
  $("lesson-card").hidden = true;
}
function guide(s) {
  if (!learning(s)) {
    clearGuide();
    for (const b of document.querySelectorAll("#grills button,[data-topping],#clear-tray")) b.disabled = false;
    return;
  }
  const step = LESSONS[s.lesson], ready = s.lesson === 4 && s.grills[0]?.heat >= E.cookTime(s), signature = s.lesson + "/" + ready;
  $("lesson-card").hidden = false;
  if (guideSignature !== signature) {
    guideSignature = signature;
    $("lesson-step").textContent = s.lesson >= 1 && s.lesson <= 6 ? "FIRST ORDER · " + s.lesson + " / 6" : "YOUR FIRST CHAPTER";
    $("lesson-title").textContent = ready ? "Perfect. Onto the board!" : step.title;
    $("lesson-copy").textContent = ready ? "The grill is green. Tap it again to collect your hot dog, then we’ll add the mustard." : step.copy;
    $("lesson-key").textContent = step.key || "";
    $("lesson-resume").hidden = !step.page;
    $("lesson-resume").textContent = step.action || "Continue";
  }
  for (const el of document.querySelectorAll(".lesson-target")) if (!el.matches(step.target || "nothing")) {
    el.classList.remove("lesson-target");
    el.removeAttribute("aria-describedby");
  }
  const target = step.target && document.querySelector(step.target);
  if (target) {
    target.classList.add("lesson-target");
    target.setAttribute("aria-describedby", "lesson-copy");
  }
  for (const b of document.querySelectorAll("#grills button")) b.disabled = Number(b.dataset.grill) !== 0 || ![3, 4].includes(s.lesson);
  for (const b of document.querySelectorAll("[data-topping]")) b.disabled = b.dataset.topping !== "2" || ![5, 6].includes(s.lesson);
  $("clear-tray").disabled = true;
  $("serve").disabled = s.lesson !== 6;
}
function closeModal() {
  if ($("modal").open) $("modal").close();
  panel = "";
  keys.clear();
  touch = { x: 0, y: 0 };
  priorFocus?.focus?.({ preventScroll: true });
  priorFocus = null;
  syncAudio();
}
function modal(title, kicker, html, kind) {
  if (identityLoading || resetting || platformPaused) return;
  $("modal").dataset.panel = kind;
  const already = $("modal").open, focus = already && panel === kind ? keyboard?.captureFocus() : null;
  if (!already) priorFocus = document.activeElement;
  keys.clear();
  touch = { x: 0, y: 0 };
  view.cancel();
  $("view-panel").hidden = true;
  $("view-toggle").setAttribute("aria-expanded", "false");
  panel = kind;
  $("modal-title").textContent = title;
  $("modal-kicker").textContent = kicker;
  $("modal-body").innerHTML = html;
  $("modal-body").scrollTop = 0;
  if (!already) $("modal").showModal();
  if (!keyboard?.restoreFocus(focus)) $("modal-close").focus();
  syncAudio();
}
function openPanel(name) {
  if (name === "estate") {
    showEstate();
    return;
  }
  if (identityLoading || resetting || platformPaused) return;
  if (inGame) checkpoint();
  if (inGame && learning(state()) && ["map", "shop", "career", "skills", "rivals"].includes(name)) {
    notify("Finish your first order, or use Skip lesson to explore freely.");
    return;
  }
  if (name === "stations" && inGame && !learning(state())) {
    modal("Choose your station.", "YOUR WORKING MENU", stationPicker(state()), "stations");
    return;
  }
  if (name === "business" && inGame && !learning(state())) {
    showBook(bookTab);
    return;
  }
  if (name === "rivals" && inGame) {
    modal("A seat at the champions’ table.", "RIVAL CHEF CHALLENGES", rivalsHTML(state()), "rivals");
    return;
  }
  if (name === "skills" && inGame) {
    modal("Every level, a little more you.", "CHEF SKILLS & SPECIAL TRAINING", skillsHTML(state()), "skills");
    return;
  }
  if (name === "map" && inGame) {
    const s = state();
    modal("A bigger city. Your next corner.", "THE MORROW BAY CITY GUIDE", cityGuide(s), "map");
    wireCityGuide(s, renderer);
    return;
  }
  if (name === "shop" && inGame) {
    const s = state();
    modal("Small upgrades. Big dreams.", "THE MORROW BAY MOTOR & KITCHEN WORKS", `<p class="modal-note">Your dream fund: <b>${money(s.cash)}</b>. Every upgrade is permanent for this career. A new day’s wholesale ingredients cost $12–$21; emergency deliveries cost $20.</p><button class="secondary" data-ambition-tab="rig">Equipment loadouts & combinations →</button>${businessLinks(s)}<div class="shop-grid">${UPGRADES.map((u,
 i) => {
      const level = s.upgrades[u.id], max = level >= u.max, cost = u.cost * (level + 1);
      return `<article class="upgrade-card ${i === 0 ? "feature" : ""}"><div class="upgrade-icon">${icons[u.icon]}</div><div><span class="eyebrow">${i === 0 ? "THE NEXT CHAPTER" : "LEVEL " + level + " / " + u.max}</span><h3>${u.name}</h3><p>${u.desc}</p></div><button class="primary" data-buy="${u.id}" ${max || s.cash < cost ? "disabled" : ""}>${max ? "Yours ✓" : `Make it yours · ${money(cost)}`}</button></article>`;
    }).join("")}</div>`, "shop");
    return;
  }
  if (name === "career" && inGame) {
    const s = state();
    modal("A story worth cooking.", "YOUR LITTLE CHEF CAREER", `${ambitionLinks(s)}<div class="career-chef"><img src="${chefPortrait(s.chef)}" alt="${chefFor(s).name}"><div><span class="eyebrow">${chefFor(s).title}</span><h3>${chefFor(s).name} · ${chefFor(s).power}</h3><p>${chefFor(s).story}</p><p><b>${chefFor(s).goal}</b></p><small>${E.powerSummary(s)} ${E.powerCooldown(s)}s recharge.</small></div></div><button class="primary career-training" data-panel="skills">Level ${E.chefLevel(s)} · Chef skills <span>${skillPoints(s.training) + abilityPoints(s.training)} points →</span></button><button class="secondary circuit-link" data-panel="rivals">✦ Rival chef circuit · ${s.rivals.wins.filter(Boolean).length} / 4 trophies →</button>${businessLinks(s)}<div class="career-stats"><div><strong>${money(s.earnings)}</strong><small>Lifetime sales</small></div><div><strong>${s.served}</strong><small>Happy customers</small></div><div><strong>${E.totalFans(s)}</strong><small>Neighbourhood fans</small></div><div><strong>${s.bestStreak}</strong><small>Best service streak</small></div></div><p class="modal-note">${E.careerRank(s)} · Day ${s.day}. Milestone bonuses go straight into your dream fund. Finish the story, then keep building your reputation around town.</p><div class="goal-grid">${GOALS.map((g,
 i) => {
      const done = s.claimed.includes(i), v = Math.min(E.goalValue(s, g), g.target);
      return `<article class="goal-card ${done ? "done" : ""}"><h3>${done ? "✓ " : "✦ "}${g.name}</h3><p>${g.desc}</p><progress value="${v}" max="${g.target}"></progress><p>${Math.floor(v)} / ${g.target}</p><small>${done ? "Added to your dream fund" : money(g.reward) + " dream fund bonus"}</small></article>`;
    }).join("")}</div><p class="modal-note" style="margin-top:20px">Your signed-in bests record automatically. Career resets keep account records.</p><button class="secondary" data-action="leaderboards">Neighbourhood legends ↗</button>`,
 "career");
    return;
  }
  if (name === "settings") {
    analytics.track("feature_used", { feature: "settings" });
    modal("Set the mood.", "YOUR LITTLE ESCAPE", `<div class="settings"><p class="modal-note">Original café swing: warm keys, a walking bass, brushed drums, and a little extra energy for the lunch rush.</p><label class="setting">Mute all audio<input id="mute-setting" type="checkbox" ${sound.prefs.muted ? "checked" : ""}></label><label class="setting">Music<input id="music-setting" type="range" min="0" max="1" step=".05" value="${sound.prefs.music}" aria-label="Music volume"></label><label class="setting">Sound effects<input id="effects-setting" type="range" min="0" max="1" step=".05" value="${sound.prefs.effects}" aria-label="Sound effects volume"></label><button class="secondary" data-action="fullscreen">Fill the screen ↗</button><p class="modal-note" style="margin-top:20px">Music starts with your first interaction. Your mix is saved on this device, including after a career reset.</p></div>`,
 "settings");
    return;
  }
  if (name === "help") {
    modal("Good things start small.", "THE LITTLE CHEF HANDBOOK", `${keyboardHelp()}${inGame ? businessLinks(state()) : ""}<div class="help-grid"><article class="help-step"><span>01</span><h3>Find your people.</h3><p>Explore 32 vendor districts across 80 blocks. Stadiums, train stations and other venues have their own timed crowd surges. Daily events bring crowds. Offices pay well but hurry; parks are patient. Rival carts take a share of the foot traffic. Tap a city-map pitch to travel there, or use WASD / arrow keys.</p></article><article class="help-step"><span>02</span><h3>Keep the grill going.</h3><p>Tap an empty grill to cook. Tap again when it turns green to put the food on your board. Food burns after 11 extra seconds; Composure training extends that window. You have two grills; a food truck gives you four.</p></article><article class="help-step"><span>03</span><h3>Every order is personal.</h3><p>Choose a ticket, match its toppings, then Serve. Tap a sauce again to remove it. A truck unlocks burgers and lemonade. A wrong order costs patience. The queue’s coloured bars show time left.</p></article><article class="help-step"><span>04</span><h3>Build something lasting.</h3><p>Quick service earns tips and fans. Customers remember you and return as regulars. Use kindness to add nine seconds to everyone’s wait. Invest in upgrades and save $1,250 for your first truck.</p></article></div><div class="recipe-guide">${RECIPES.map((r) => `<div>${foodSVG(r.food,
 r.toppings)}<span>${esc(r.name)}<small>${recipeToppings(r)}</small></span></div>`).join("")}</div><p class="modal-note" style="margin-top:20px"><b>Your special:</b> six chefs, six powers. Press Q or tap your chef’s Special button during service. Powers recharge only during active play and reset each morning. Tap your chef portrait or press P to spend skill and ability points. Every level grants a skill point; every fourth level grants an ability point. Correct orders, quick service, regulars, streaks, completed shifts and milestones earn XP. My story also opens your training journal.<br><b>Your next chapter:</b> tap the day at the top of the screen or open My story for the seven-day Grand Prix, equipment loadouts, regional cookbook and neighbourhood projects. Ordinary shifts can finish with optional 30-second overtime rushes. Bank the bonus between rounds; your normal sales always stay safe.<br><b>Rival chefs:</b> press B or open the chef circuit in My story or the city map. Meet four bosses, beginning at level 2. Travel to their pitch before opening a new shift, then accept a timed cook-off. Win trophies, cash and XP; your normal sales remain yours even if you lose.<br><b>Keyboard:</b> B = rival challenges · P = skills · Q = chef special · G / H / J / K = grills · 1 / 2 / 3 = sauces · 4 = lemonade · Space = serve · Z / V = previous / next ticket · Shift+V = least patient · F2 = all actions · R = kindness · E = open · M = map · Esc = pause.<br><b>Camera:</b> mouse wheel or +${
""} / − to zoom; right-drag, Shift-drag or [ / ] to rotate; drag to pan; C follows your chef; 0 resets the view. On a phone, pinch to zoom and twist two fingers to rotate. The View button has touch controls too.<br><b>Touch:</b> tap the same controls. Menus pause your shift. Nothing advances while you are away.</p>`,
 "help");
    return;
  }
  if (name === "pause") {
    modal("Take a little breather.", "THE GRILL CAN WAIT", '<div class="pause-art">♨</div><p class="pause-copy">Good food takes time.<br>So can you.</p><div class="pause-actions"><button class="primary" data-action="close">Back to the kitchen →</button><button class="secondary" data-panel="skills">Chef skills & experience</button><button class="secondary" data-panel="settings">Sound & settings</button><button class="secondary" data-panel="help">Handbook</button><button class="secondary" data-action="title">Save & title screen</button></div>',
 "pause");
  }
}
function results() {
  const s = state(), rating = s.shift.served ? Math.round(s.shift.served / (s.shift.served + s.shift.lost) * 100) : 0;
  modal("That’s a wrap, chef.", "DAY " + String(s.day).padStart(2, "0") + " · THE DAILY SPECIAL", `${estateReceipt(s)}${ambitionReceipt(s)}${jobReceipt(s)}${rivalResultHTML(s)}<div class="receipt"><div class="result-icon">${rating >= 80 ? "✦" : "♨"}</div><h3>${s.shift.served === 0 ? "Every chef starts somewhere." : rating >= 85 ? "They’ll be back for seconds." : rating >= 60 ? "A little better every day." : "A busy day. A fresh start tomorrow."}</h3><p>${s.upgrades.truck ? "Your brand is finding its people." : `${money(Math.max(0,
 1250 - s.cash))} more to your first food truck.`}</p><div class="receipt-line"><span>Happy customers</span><b>${s.shift.served}</b></div><div class="receipt-line"><span>Walked away</span><b>${s.shift.lost}</b></div><div class="receipt-line"><span>Food & tips</span><b>${money(s.shift.revenue)}</b></div><div class="receipt-line"><span>Tips included</span><b>${money(s.shift.tips)}</b></div><div class="receipt-line"><span>Ingredients & crew wages</span><b>−${money(s.shift.costs)}</b></div><div class="receipt-line receipt-xp"><span>Experience this shift</span><b>+${s.training.shiftXp} XP · Level ${E.chefLevel(s)}</b></div><button class="secondary receipt-training" data-panel="skills">Chef skills · ${skillPoints(s.training)} skill / ${abilityPoints(s.training)} ability points →</button><div class="receipt-total">${money(s.cash)} <small>in the dream fund</small></div><div class="receipt-actions"><button class="primary" data-action="next-day">A new day awaits →</button><button class="secondary" data-panel="shop">Visit the workshop</button></div></div>`,
 "results");
}
function syncAudio() {
  sound.sync(!renderer.lost && !document.hidden && focused && true && !platformPaused, $("modal").open || keyboard?.opened || !inGame, !!E.activeRival(state()) || A.special(state()) || state()?.clock > 55 && state()?.clock < 105);
}
document.addEventListener("pointerdown", () => {
  syncAudio();
  void sound.unlock();
}, { capture: true });
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  const d = b.dataset;
  if (d.estateTab) {
    showEstate(d.estateTab);
    return;
  }
  if (d.estate) {
    estateAction(d);
    return;
  }
  if (d.ambitionTab) {
    showAmbition(d.ambitionTab);
    return;
  }
  if (d.ambition) {
    ambitionAction(d);
    return;
  }
  if (d.businessTab) {
    showBook(d.businessTab);
    return;
  }
  if (d.business) {
    businessAction(d);
    return;
  }
  if (d.selectFood !== void 0) {
    food = Number(d.selectFood);
    closeModal();
    invalidate();
    sync();
    return;
  }
  if (d.rival !== void 0) {
    showRival(Number(d.rival));
    return;
  }
  if (d.enterRival !== void 0) {
    enterRival(Number(d.enterRival));
    return;
  }
  if (d.chef !== void 0) {
    if (panel !== "casting" || identityLoading || resetting || platformPaused) return;
    castGuided = $("guided-start")?.checked ?? false;
    selectedChef = Number(d.chef);
    const focus = keyboard.captureFocus();
    $("modal-body").innerHTML = castingHTML(selectedChef, castLegacy, castGuided);
    keyboard.restoreFocus(focus);
    return;
  }
  if (d.onboard) {
    onboard(d.onboard);
    return;
  }
  if (d.learn) {
    train(d.kind, d.learn);
    return;
  }
  if (d.panel) {
    openPanel(d.panel);
    return;
  }
  if (d.action) {
    if (d.action === "close") {
      closeModal();
      sync();
    }
    if (d.action === "receipt") {
      results();
      return;
    }
    if (d.action === "forfeit") {
      if (panel !== "forfeit" || !V.special(state()) || identityLoading || resetting || platformPaused) return;
      const before = E.chefLevel(state());
      E.finishDay(state());
      announceLevel(before);
      duelEnded();
      checkpoint();
      analytics.end("quit", state().shift.revenue);
      sync();
      results();
      return;
    }
    if (d.action === "fresh") openCast(false);
    if (d.action === "title") {
      checkpoint();
      inGame = false;
      closeModal();
      sync();
    }
    if (d.action === "next-day" && state()?.phase === "closed") {
      checkpoint();
      E.nextDay(state());
      closeModal();
      invalidate();
      sync();
      checkpoint();
    }
    if (d.action === "leaderboards") {
      if (rankings) {
        closeModal();
        rankings.open("little-chef");
        analytics.track("feature_used", { feature: "leaderboard" });
      } else notify("Account leaderboards are currently unavailable. Your bests stay saved.");
    }
    if (d.action === "fullscreen") {
      const p = document.fullscreenElement ? document.exitFullscreen?.() : document.documentElement.requestFullscreen?.();
      p?.catch(() => notify("Fullscreen is unavailable in this browser."));
    }
    return;
  }
  if (d.travel !== void 0) {
    const index = Number(d.travel);
    if (state()?.phase === "service" && state().orders.length) {
      modal("Moving on?", "PACK UP YOUR PITCH", `<p class="modal-note">${state().orders.length} waiting customers will leave. Grilled food will be discarded. The shift clock keeps running during the journey.</p><div class="pause-actions"><button class="secondary" data-action="close">Keep cooking</button><button class="primary" data-confirm-travel="${index}">Head to ${SPOTS[index].name}</button></div>`,
 "relocate");
    } else relocate(index);
    return;
  }
  if (d.confirmTravel !== void 0) {
    relocate(Number(d.confirmTravel));
    return;
  }
  if (d.buy) {
    if (!state() || identityLoading || resetting || platformPaused) return;
    const before = E.chefLevel(state());
    if (E.purchase(state(), d.buy)) {
      rewardGoals();
      announceLevel(before);
      checkpoint();
      sound.play("buy");
      analytics.track("chef_action", { action: "upgrade", mode: state().mode });
      openPanel("shop");
      sync();
      notify(d.buy === "truck" ? "Your very own food truck. Welcome to the next chapter!" : "A little investment in your big dream.");
    }
    return;
  }
  if (d.order) {
    act((s) => {
      if (!E.selectOrder(s, Number(d.order))) return false;
      food = V.recipeFor(s, s.orders.find((o) => o.id === s.selected).recipe).food;
      document.querySelectorAll("[data-food]").forEach((el) => el.classList.toggle("selected", Number(el.dataset.food) === food));
      return { ok: true };
    });
    return;
  }
  if (d.grill !== void 0) {
    act((s) => E.grill(s, Number(d.grill), food));
    return;
  }
  if (d.topping) {
    act((s) => E.topping(s, Number(d.topping)) ? { ok: true, type: "click" } : false);
    return;
  }
  if (d.food !== void 0) {
    if (!active()) return;
    food = Number(d.food);
    document.querySelectorAll("[data-food]").forEach((el) => el.classList.toggle("selected", Number(el.dataset.food) === food));
    return;
  }
});
function relocate(index) {
  closeModal();
  act((s) => {
    if (!E.travel(s, index)) return false;
    analytics.track("chef_action", { action: "travel", mode: s.mode });
    return { ok: true, type: "click" };
  });
}
$("reopen-receipt").onclick = results;
$("start").onclick = () => start();
$("continue").onclick = () => start(true);
$("open-cart").onclick = openService;
$("pause-button").onclick = () => openPanel("pause");
$("modal-close").onclick = () => {
  closeModal();
  sync();
};
$("modal").addEventListener("cancel", (e) => {
  e.preventDefault();
  closeModal();
  sync();
});
$("coach-dismiss").onclick = () => act((s) => {
  s.tutorial = false;
  return { ok: true };
});
$("price").onchange = (e) => act((s) => {
  s.price = Number(e.target.value);
  return { ok: true };
});
$("serve").onclick = () => act((s) => {
  const r = E.serve(s);
  if (r.ok) analytics.track("chef_action", { action: "serve", mode: s.mode });
  return r;
});
$("cheer").onclick = () => act((s) => E.cheer(s) ? { ok: true, type: "cheer", message: "“Thanks for waiting. You’re the best!” +9s patience." } : false);
$("restock").onclick = () => act((s) => E.restock(s) ? { ok: true, message: "Your ingredients will arrive in " + Math.ceil(s.supply) + " seconds." } : false);
$("drink").onclick = () => act((s) => {
  if (!s.upgrades.truck) return false;
  s.tray.drink = !s.tray.drink;
  return { ok: true, type: "click" };
});
$("clear-tray").onclick = () => act((s) => {
  if (learning(s)) return false;
  V.clearTray(s);
  return { ok: true };
});
$("flourish").onclick = () => act(V.flourish);
$("service-info").onclick = () => venueNotice(state()) && ![1, 2].includes(state().venture.town.phase) ? openPanel("map") : showBook("radio");
$("service-info").onkeydown = (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    $("service-info").click();
  }
};
$("pack").onclick = () => {
  if (A.special(state())) {
    modal("Leave this challenge?", "KEEP YOUR NORMAL SALES", `<p class="modal-note">${A.activeEncore(state()) ? "Leaving this rush loses the unbanked encore bonus." : "Leaving the finale forfeits this week’s trophy and prize."} Your normal sales and earned XP remain yours.</p><div class="pause-actions"><button class="secondary" data-action="close">Keep cooking</button><button class="primary" data-action="forfeit">Leave challenge</button></div>`,
 "forfeit");
    return;
  }
  if (V.activeJob(state())) {
    modal("Leave this booking?", "THE GUESTS ARE STILL ARRIVING", '<p class="modal-note">Ending early forfeits the booking bonus. You keep your food sales and earned XP. You can book again on a fresh day.</p><div class="pause-actions"><button class="secondary" data-action="close">Keep cooking</button><button class="primary" data-action="forfeit">End this booking</button></div>',
 "forfeit");
    return;
  }
  if (E.activeRival(state())) modal("Call it a day?", "LEAVE THE COOK-OFF", '<p class="modal-note">This ends today’s duel. Your food sales and XP stay with you. You can challenge a rival again tomorrow.</p><div class="pause-actions"><button class="secondary" data-action="close">Keep cooking</button><button class="primary" data-action="forfeit">Forfeit this duel</button></div>',
 "forfeit");
  else openPanel("map");
};
$("chef-power").onclick = () => act(E.usePower);
document.addEventListener("input", (e) => {
  const map = { "mute-setting": "muted", "music-setting": "music", "effects-setting": "effects" };
  if (map[e.target.id]) sound.set(map[e.target.id], e.target.type === "checkbox" ? e.target.checked : e.target.value);
});
document.addEventListener("keydown", (e) => {
  syncAudio();
  void sound.unlock();
  keyboard.handle(e);
});
document.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
for (const b of document.querySelectorAll("[data-dir]")) {
  b.addEventListener("pointerdown", (e) => {
    if (!active()) return;
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    touch = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } }[b.dataset.dir];
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) b.addEventListener(type, () => touch = { x: 0, y: 0 });
}
$("town").addEventListener("click", (e) => {
  if (view.consumedClick() || !active() || state().phase === "service") return;
  const p = renderer.screenToWorld(e.clientX, e.clientY), index = SPOTS.findIndex((s) => Math.hypot(p.x - s.x, p.y - s.y) < 100);
  if (index >= 0) relocate(index);
});
function suspend() {
  view.cancel();
  keys.clear();
  touch = { x: 0, y: 0 };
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
document.addEventListener("visibilitychange", suspend);
window.addEventListener("pagehide", suspend);
window.addEventListener("resize", () => renderer.resize());
async function resetProgress() {
  if (identityLoading || resetting) return;
  const uid = saves?.uid, epoch = saves?.epoch;
  const sameIdentity = () => !identityLoading && uid === saves?.uid && epoch === saves?.epoch;
  capture();
  const scoreFlush = scores?.checkpoint({ immediate: true });
  resetting = true;
  keys.clear();
  touch = { x: 0, y: 0 };
  try {
    await scoreFlush;
    if (!sameIdentity()) throw Error("Account changed");
    if (saves) {
      await savePending;
      if (!sameIdentity()) throw Error("Account changed");
      await saves.reset();
      if (!sameIdentity()) throw Error("Account changed");
    }
    if (!uid && !invalidGuest) localStorage.removeItem(guestKey);
    location.reload();
  } catch (error) {
    resetting = false;
    notify(error.message === "Account changed" ? "Your account changed. Review the reset again." : "The reset could not complete. Check Account before trying again.");
    sync();
    throw error;
  }
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "little-chef", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress,
 onStatus: status, onIdentity: (value) => {
      identityLoading = value.loading;
      applyProgress(value.loading ? null : value.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => {
      if (identityLoading || resetting) return null;
      capture();
      return recordsFromState(progress);
    }, isPlaying: () => !!active() });
    const openChange = (open) => {
      platformPaused = open;
      if (open) {
        keyboard?.close(false);
        suspend();
      }
      sync();
      if (!open && keyboardPlatformFocus) {
        const previous = keyboardPlatformFocus;
        keyboardPlatformFocus = null;
        queueMicrotask(() => {
          if (!identityLoading && !resetting) (usable(previous) && (previous.tabIndex >= 0 || previous.isContentEditable) ? previous : $("modal").open ? $("modal-close") : inGame ? $("town") : progress.career ? $("continue") : $("start")).focus({
 preventScroll: true });
        });
      }
    };
    accountMenu = sdk.mountGameMenu({ gameId: "little-chef", title: "Little Chef, Big City", accountApi: saves.auth, container: $("account-menu"),
 saves, progress: { reset: resetProgress }, saveHint: "Your career saves as you cook. Sign in to take it across devices.", saveSummary: (s) => s.career ? `Day ${s.career.day} · ${s.career.served} happy customers · ${money(s.career.cash)}` : "A little cart and a big dream",
 formatAllTime: (r) => `${money(r.earnings || 0)} lifetime sales · ${r.served || 0} customers · ${r.streak || 0} best streak`, saveDetails: "Your venues, helpers, tables, menus, branch kitchens, city circuit, Grand Prix week, overtime bonus, equipment, cookbook, neighbourhood growth, business name, signature, stations, regulars’ stories, crew, catering bookings, restaurant, rival trophies, active duel, chef XP, skill ranks, ability points, town position, queue, grill, ingredients, money and upgrades travel together. Nothing advances while you are away.",
 resetDescription: "Clear this career, including your venues, restaurant helpers, menus, tables, championship, equipment, recipes, neighbourhood growth, business, regulars, crew, restaurant, bookings, rival trophies, XP, skill and ability ranks, cash, customers, recipes and upgrades. Account bests remain.",
 resetScope: () => saves.uid ? "Little Chef career in my account" : "Little Chef guest career on this device", resetContext: () => "Only Little Chef progress resets. Audio settings, account bests and other games remain.",
 hasActiveRun: () => inGame && !!state(), beforeNavigate: async () => {
      checkpoint();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "little-chef", title: "Little Chef, Big City", hostingPath: "/little-chef/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.career || Object.values(guestSeed.records).some(Boolean) ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $("save-status").textContent = "Account unavailable · session only";
    } else {
      progress = guestSeed;
      $("save-status").textContent = invalidGuest ? "Newer save preserved · session only" : "Device saves · accounts unavailable";
    }
    sync();
  }
}
void connectPlatform();
analytics.loaded();
sync();
let last = performance.now(), uiClock = 0, saveClock = 0;
function frame(now) {
  const dt = Math.min(0.075, Math.max(0, (now - last) / 1e3));
  last = now;
  const s = state();
  if (active()) {
    const movement = renderer.rig.groundDelta((keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0) + touch.x,
 (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0) + touch.y, 1, renderer.elevation);
    E.walk(s, movement.x, movement.y, dt);
    const levelBefore = E.chefLevel(s), events = E.tick(s, dt);
    announceLevel(levelBefore);
    for (const e of events) {
      if (e.type === "closed") {
        duelEnded();
        checkpoint();
        analytics.end("completed", s.shift.revenue);
        sound.play(s.rivals.current && s.rivals.current.status !== "won" ? "lost" : "win");
        sync();
        results();
      } else {
        if (e.type === "venue") estateEvent(e.action, e.choice);
        if (e.type === "arrived") {
          checkpoint();
          sync();
        }
        if (e.message) notify(e.message);
        sound.play(e.type);
      }
    }
    saveClock += dt;
    if (saveClock > 4) {
      saveClock = 0;
      void persist();
    }
  }
  if (!document.hidden) renderer.draw(inGame && s ? s : preview, { title: !inGame, dt });
  uiClock += dt;
  if (uiClock > 0.12) {
    uiClock = 0;
    hud();
    syncAudio();
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ keyboard: { open: !!keyboard?.opened, food }, progress: E.copy(progress), inGame, active: !!active(), identityLoading,
 resetting, panel, platformPaused, audio: sound.inspect(), saveState: saves?.state?.kind, scoreState: scores?.state?.kind, camera: { ...renderer.cam,
 ...renderer.rig.inspect() }, renderer: renderer.inspect?.() || { mode: "canvas" } });
document.addEventListener("chef:renderer-lost", () => {
  if (inGame) openPanel("pause");
  notify("Graphics paused. Your career is safe; reload if the scene does not return.");
});
function showRival(id) {
  if (!inGame || !BOSSES[id] || identityLoading || resetting || platformPaused || learning(state())) return;
  checkpoint();
  const b = BOSSES[id];
  modal(b.event, "AN INVITATION FROM " + b.name.toUpperCase(), invitationHTML(state(), id), "rival");
}
function enterRival(id) {
  if (panel !== "rival" || !inGame || identityLoading || resetting || platformPaused) return;
  if (!E.enterRival(state(), id)) {
    notify("Visit this rival before opening a fresh shift.");
    return;
  }
  food = id === 2 ? 1 : 0;
  document.querySelectorAll("[data-food]").forEach((el) => el.classList.toggle("selected", Number(el.dataset.food) === food));
  closeModal();
  invalidate();
  checkpoint();
  analytics.start(state().mode);
  analytics.track("chef_rival", { action: "enter", boss: id, mode: state().mode });
  sound.play("rival");
  renderer.rig.follow();
  sync();
  notify(BOSSES[id].name + " is ready. Let’s cook!");
  $("town").focus();
}
function duelEnded() {
  const s = state(), f = s?.ambition.cup.finale, e = s?.ambition.encore;
  if (f && f.status !== "active") ambitionEvent("cup_" + f.status, s.ambition.cup.tier);
  if (e && ["won", "failed"].includes(e.status)) ambitionEvent("encore_" + e.status, e.round);
  const job = s?.venture.catering.current;
  if (job && job.status !== "active") businessEvent("booking_" + job.status, job.kind);
  const c = s?.rivals?.current;
  if (!c || c.status === "active") return;
  analytics.track("chef_rival", { action: { won: "win", lost: "lose", draw: "draw", forfeit: "forfeit" }[c.status], boss: c.boss, mode: s.mode });
}
function showBook(tab = "craft") {
  if (!inGame || identityLoading || resetting || platformPaused || learning(state())) return;
  if (!["craft", "regulars", "radio", "brand", "team", "jobs"].includes(tab)) return;
  bookTab = tab;
  checkpoint();
  modal("A little kitchen. A bigger story.", "YOUR CHEF’S NOTEBOOK", businessHTML(state(), tab), "business");
}
function businessEvent(action, choice = 0) {
  analytics.track("chef_business", { action, choice, mode: state().mode });
}
function businessAction(d) {
  if (panel !== "business" || !inGame || identityLoading || resetting || platformPaused) return;
  const s = state(), before = E.chefLevel(s), id = Number(d.id || 0);
  let result = false;
  if (d.business === "signature") result = V.signature(s);
  if (d.business === "station") result = V.station(s, id);
  if (d.business === "story") result = V.story(s, id, d.choice === "accept" ? "accept" : Number(d.choice));
  if (d.business === "radio") result = V.radioChoice(s, id);
  if (d.business === "hire") result = V.hire(s, id);
  if (d.business === "train") result = V.trainStaff(s, id);
  if (d.business === "restaurant") result = V.buyRestaurant(s);
  if (d.business === "job") {
    result = V.enterJob(s, id, E.open);
    if (result) {
      closeModal();
      invalidate();
      analytics.start(s.mode);
      businessEvent("booking_start", id);
      checkpoint();
      sync();
      sound.play("rival");
      notify(JOBS[id].name + " · Your guests are on their way.");
      return;
    }
  }
  if (!result) {
    notify("Check the requirements and begin on a fresh day when needed.");
    return;
  }
  businessEvent(d.business, id);
  checkpoint();
  sound.play(result.type || "buy");
  announceLevel(before);
  showBook(bookTab);
  sync();
  if (result.message) notify(result.message);
}
document.addEventListener("submit", (e) => {
  if (e.target.id !== "brand-form") return;
  e.preventDefault();
  if (panel !== "business" || identityLoading || resetting || platformPaused) return;
  const f = new FormData(e.target), mask = (name) => f.getAll(name).reduce((n, x) => n | Number(x), 0);
  const result = V.configure(state(), { name: String(f.get("name")).trim(), dish: String(f.get("dish")).trim(), paint: Number(f.get("paint")),
 food: Number(f.get("food")), toppings: mask("topping"), menu: mask("menu") });
  if (!result) {
    notify("Choose a menu and at least one topping. Names use letters, numbers, spaces and simple punctuation, up to 24 characters.");
    return;
  }
  checkpoint();
  businessEvent("brand");
  sound.play("buy");
  showBook("brand");
  notify(result.message);
});
document.addEventListener("change", (e) => {
  if (panel !== "business" || identityLoading || resetting || platformPaused) return;
  if (e.target.id === "signature-base") {
    const sauces = V.toppingsFor(Number(e.target.value));
    document.querySelectorAll("#signature-toppings span").forEach((el, i) => el.textContent = sauces[i].name);
  }
  if (e.target.dataset.staffRole !== void 0) {
    const id = Number(e.target.dataset.staffRole);
    if (V.assign(state(), id, Number(e.target.value))) {
      checkpoint();
      businessEvent("assign", id);
      showBook("team");
    }
  }
});
function ambitionEvent(action, choice = 0) {
  analytics.track("chef_ambition", { action, choice, mode: state().mode });
}
function showAmbition(tab = "prix") {
  if (!inGame || identityLoading || resetting || platformPaused || !A.eligible(state()) || !["prix", "rig", "recipes", "districts"].includes(tab)) return;
  ambitionTab = tab;
  checkpoint();
  modal("A city full of possibilities.", "YOUR NEXT CHAPTER", ambitionHTML(state(), tab), "ambition");
}
function ambitionAction(d) {
  if (!inGame || identityLoading || resetting || platformPaused || !A.eligible(state()) || !["ambition", "results"].includes(panel)) return;
  const s = state(), before = E.chefLevel(s), id = Number(d.id || 0);
  let result = false, choice = id;
  if (d.ambition === "module") result = A.purchaseModule(s, id);
  if (d.ambition === "qualifier") result = A.enterQualifier(s, id);
  if (d.ambition === "feature") {
    result = A.featureRecipe(s, id);
    choice = id < 0 ? 9 : id;
  }
  if (d.ambition === "district") {
    result = A.growDistrict(s, id);
    choice = result?.choice || 0;
  }
  if (d.ambition === "finale") result = A.enterFinale(s, E.open);
  if (d.ambition === "encore") result = A.startEncore(s);
  if (d.ambition === "bank") {
    result = A.bankEncore(s);
    choice = s.ambition.encore.round;
  }
  if (!result || result.ok === false) {
    notify(result?.message || "Check the requirements and plan before opening a fresh shift.");
    return;
  }
  if (["finale", "encore"].includes(d.ambition)) {
    choice = d.ambition === "finale" ? s.ambition.cup.tier : s.ambition.encore.round;
    closeModal();
    invalidate();
    checkpoint();
    analytics.start(s.mode);
    ambitionEvent(d.ambition === "finale" ? "cup_start" : "encore_start", choice);
    sound.play("rival");
    sync();
    $("town").focus();
    return;
  }
  ambitionEvent(d.ambition, choice);
  checkpoint();
  sound.play(result.type || "buy");
  announceLevel(before);
  if (d.ambition === "bank") results();
  else showAmbition(ambitionTab);
  sync();
  if (result.message) notify(result.message);
}
document.addEventListener("change", (e) => {
  if (e.target.dataset.rigSlot === void 0 || panel !== "ambition" || identityLoading || resetting || platformPaused) return;
  const result = A.equip(state(), Number(e.target.dataset.rigSlot), Number(e.target.value));
  if (result) {
    ambitionEvent("equip", Number(e.target.value) < 0 ? 9 : Number(e.target.value));
    checkpoint();
    invalidate();
    showAmbition("rig");
    notify(result.message);
    sound.play("buy");
  }
});
document.addEventListener("submit", (e) => {
  if (e.target.id !== "recipe-lab") return;
  e.preventDefault();
  if (panel !== "ambition" || identityLoading || resetting || platformPaused) return;
  const f = new FormData(e.target), before = E.chefLevel(state()), result = A.discover(state(), Number(f.get("ingredient-0")), Number(f.get("ingredient-1")));
  if (!result || result.ok === false) {
    notify(result?.message || "Collect two ingredients and experiment before opening.");
    return;
  }
  ambitionEvent("recipe", result.choice);
  checkpoint();
  sound.play("win");
  announceLevel(before);
  showAmbition("recipes");
  notify(result.message);
});
function keyboardAction(id, arg, available = false) {
  const s = state(), blocked = identityLoading || resetting || platformPaused;
  if (blocked) return false;
  const direct = { seat: "#venue-seat", clearTable: "#venue-clear", rally: "#venue-rally", houseTreats: "#venue-fix", open: "#open-cart", serve: "#serve",
 clear: "#clear-tray", restock: "#restock", power: "#chef-power", kindness: "#cheer", flourish: "#flourish", drink: "#drink", pack: "#pack",
 receipt: "#reopen-receipt" };
  const selector = direct[id] || (/^grill[0-3]$/.test(id) ? `[data-grill="${id.at(-1)}"]` : /^sauce[0-2]$/.test(id) ? `[data-topping="${1 << Number(id.at(-1))}"]` : null);
  if (selector) {
    const b = document.querySelector(selector), ok = usable(b) && !$("modal").open;
    if (available) return ok;
    if (ok) {
      $("town").focus({ preventScroll: true });
      b.click();
    }
    return ok;
  }
  if (/^food[0-4]$/.test(id)) {
    const value = Number(id.at(-1)), ok = inGame && s.phase === "service" && !learning(s) && V.availableFoods(s).includes(value) && (!panel || panel === "stations");
    if (available) return ok;
    if (ok) {
      food = value;
      if (panel === "stations") closeModal();
      invalidate();
      sync();
      $("town").focus({ preventScroll: true });
    }
    return ok;
  }
  if (["next", "previous", "urgent", "ticket"].includes(id)) {
    const ok = active() && s.phase === "service" && s.orders.length > 0;
    if (available) return ok;
    if (!ok) return false;
    let index = s.orders.findIndex((o) => o.id === s.selected);
    if (id === "ticket") index = arg;
    else if (id === "urgent") index = s.orders.reduce((best, o, i) => o.patience < s.orders[best].patience ? i : best, 0);
    else index = (index + (id === "next" ? 1 : -1) + s.orders.length) % s.orders.length;
    const button = document.querySelector(`[data-order="${s.orders[index]?.id}"]`);
    if (usable(button)) {
      button.click();
      button.scrollIntoView({ block: "nearest", inline: "nearest" });
      $("town").focus({ preventScroll: true });
    }
    return true;
  }
  if (id === "price-down" || id === "price-up") {
    const b = $("price"), ok = inGame && s.phase === "planning" && !learning(s) && !panel && usable(b);
    if (available) return ok;
    if (ok) {
      b.value = String(Math.max(0, Math.min(2, Number(b.value) + (id === "price-up" ? 1 : -1))));
      b.dispatchEvent(new Event("change", { bubbles: true }));
      notify("Menu prices: " + b.selectedOptions[0].textContent);
      $("town").focus({ preventScroll: true });
    }
    return ok;
  }
  const menus = { estate: "estate", map: "map", shop: "shop", skills: "skills", rivals: "rivals", career: "career", settings: "settings", help: "help" },
 books = ["craft", "regulars", "radio", "brand", "team", "jobs"], journals = ["prix", "rig", "recipes", "districts"];
  if (menus[id] || books.includes(id) || journals.includes(id)) {
    const ok = ["settings", "help"].includes(id) || inGame && !learning(s);
    if (available) return ok;
    if (!ok) {
      notify("Finish or skip the first-order lesson to explore the city.");
      return false;
    }
    if (menus[id]) {
      openPanel(menus[id]);
      if (id === "map") $("city-pitch")?.focus();
    } else if (books.includes(id)) showBook(id);
    else showAmbition(id);
    return true;
  }
  if (id === "account" || id === "friends") {
    const ok = !!accountMenu;
    if (available) return ok;
    if (!ok) return false;
    keyboardPlatformFocus = document.activeElement;
    if (id === "account") accountMenu.open();
    else accountMenu.openSocial();
    return true;
  }
  if (id === "mute") {
    if (available) return true;
    sound.set("muted", !sound.prefs.muted);
    if ($("mute-setting")) $("mute-setting").checked = sound.prefs.muted;
    notify(sound.prefs.muted ? "Sound muted · Shift+M to restore" : "Sound restored");
    return true;
  }
  if (available) return false;
  if (id === "camera") return view.key(arg);
  if (id === "pan") {
    if (!inGame || panel || renderer.lost) return false;
    view.pan(arg === "ArrowLeft" ? 70 : arg === "ArrowRight" ? -70 : 0, arg === "ArrowUp" ? 70 : arg === "ArrowDown" ? -70 : 0);
    view.changed();
    return true;
  }
  if (id === "escape") {
    if ($("modal").open) {
      closeModal();
      sync();
    } else if (!$("view-panel").hidden) {
      $("view-panel").hidden = true;
      $("view-toggle").setAttribute("aria-expanded", "false");
      $("town").focus();
    } else if (inGame) openPanel("pause");
    return true;
  }
  if (id === "confirm") {
    const form = document.activeElement.closest("form");
    if (form) {
      form.requestSubmit();
      return true;
    }
    const b = [...$("modal-body").querySelectorAll("button.primary")].find(usable);
    b?.click();
    return !!b;
  }
  if (id === "primary") {
    if (!inGame) {
      (progress.career ? $("continue") : $("start")).click();
    } else if (s.phase === "closed") results();
    else if (s.phase === "planning") $("open-cart").click();
    return true;
  }
  return false;
}
keyboard = new ChefKeyboard({ canvas: $("town"), modal: $("modal"), context: () => ({ inGame, panel, service: inGame && state()?.phase === "service",
 blocked: identityLoading || resetting || platformPaused }), run: keyboardAction, hold: (k) => keys.add(k), clear: () => {
  keys.clear();
  touch = { x: 0, y: 0 };
}, onToggle: () => {
  keys.clear();
  touch = { x: 0, y: 0 };
  view.cancel();
  syncAudio();
} });
function estateEvent(action, choice = 0) {
  analytics.track("chef_venue", { action, choice, mode: state().mode });
}
function showEstate(tab = estateTab) {
  if (!inGame || identityLoading || resetting || platformPaused || learning(state())) return;
  if (!["venues", "people", "guide"].includes(tab)) return;
  estateTab = tab;
  checkpoint();
  modal("A table with your name on it.", "YOUR RESTAURANT STORY", estateHTML(state(), tab), "estate");
}
function updateEstate(s) {
  const v = R.current(s), i = R.venueAt(s), alerts = s.estate.venues.filter((v2) => v2.issue).length, network = $("venue-network");
  network.textContent = alerts ? "Venues · " + alerts + " need help" : "My venues";
  network.classList.toggle("needs-help", alerts > 0);
  network.disabled = learning(s);
  $("venue-floor").hidden = !v || s.phase !== "service";
  if (v) {
    const key = JSON.stringify([s.estate.active, v.waiting, v.dayPersonal, v.tables.map((t) => [t.state, t.order, t.course]), Math.ceil(v.rally),
 v.issue, s.stock < 2, s.orders.length]);
    if (key !== floorSignature) {
      floorSignature = key;
      const focus = keyboard?.captureFocus();
      $("venue-floor").innerHTML = floorHTML(s);
      if (focus) keyboard?.restoreFocus(focus);
    }
    if (s.phase === "service") {
      $("location-name").textContent = R.VENUES[s.estate.active].name;
      $("pack").textContent = "Leave team in charge ↗";
    }
  }
  if (i >= 0 && s.phase === "planning") {
    $("journey-title").textContent = R.VENUES[i].name;
    $("journey-kicker").textContent = R.VENUES[i].kind.toUpperCase();
    $("journey-description").textContent = s.estate.venues[i].open ? "Your team is already serving. Step back onto the pass." : "Seat, cook, serve, clear. Open this kitchen to begin today’s service.";
    $("open-cart").innerHTML = "Open my kitchen <span>E</span>";
  }
}
function estateAction(d) {
  if (!inGame || identityLoading || resetting || platformPaused || learning(state())) return;
  const s = state(), id = Number(d.id || 0), a = d.estate;
  if (["seat", "clear", "rally", "fix", "table"].includes(a)) {
    act((s2) => {
      let result2;
      if (a === "seat") result2 = R.seat(s2, E.addOrder);
      if (a === "clear") result2 = R.clear(s2);
      if (a === "rally") result2 = R.rally(s2);
      if (a === "fix") result2 = R.fix(s2);
      if (a === "table") {
        const t = R.current(s2)?.tables[id];
        if (t?.state === "ordered") return E.selectOrder(s2, t.order);
        if (t?.state === "dirty") result2 = R.clear(s2, id);
        if (t?.state === "free") result2 = R.seat(s2, E.addOrder, id);
      }
      if (result2) estateEvent(a === "table" ? "floor" : a, s2.estate.active);
      return result2;
    });
    return;
  }
  if (panel !== "estate") return;
  if (a === "visit") {
    const v = s.estate.venues[id];
    if (!v?.owned || R.busy(s) || s.phase === "closed") return;
    if (!(s.estate.active === id && s.phase === "service")) estateEvent("visit", id);
    closeModal();
    if (s.location === v.spot && Math.hypot(s.x - SPOTS[v.spot].x, s.y - SPOTS[v.spot].y) < 115) {
      if (s.phase === "service") {
        sync();
        $("town").focus();
      } else openService();
    } else relocate(v.spot);
    return;
  }
  let result = false;
  if (a === "buy") result = R.buy(s, id);
  if (a === "hire") result = R.hire(s, Number($("estate-hire-" + id)?.value), id);
  if (a === "expand") result = R.expand(s, id);
  if (a === "train") result = R.train(s, id);
  if (a === "cover") result = R.rescueRemote(s, id);
  if (!result) {
    notify("Check the funds, crew capacity and morning planning requirements.");
    return;
  }
  estateEvent(a, a === "train" ? s.estate.staff[id].venue < 0 ? 0 : s.estate.staff[id].venue : id);
  checkpoint();
  sound.play("buy");
  showEstate(a === "buy" && id === 0 ? "guide" : estateTab);
  sync();
  if (result.message) notify(result.message);
}
document.addEventListener("change", (e) => {
  if (panel !== "estate" || identityLoading || resetting || platformPaused) return;
  const d = e.target.dataset, s = state();
  let result = false, id = 0, action = "assign";
  if (d.estateStaff !== void 0) {
    const h = s.estate.staff[Number(d.estateStaff)];
    id = d.field === "venue" ? Number(e.target.value) : h.venue;
    result = R.assign(s, Number(d.estateStaff), id, d.field === "role" ? Number(e.target.value) : h.role);
  }
  if (d.estateMenu !== void 0) {
    id = Number(d.estateMenu);
    result = R.menu(s, id, Number(e.target.value));
    action = "menu";
  }
  if (d.estateMove !== void 0) {
    id = Number(d.estateMove);
    result = R.move(s, id, Number(e.target.value));
    action = "move";
  }
  if (result) {
    estateEvent(action, Math.max(0, id));
    checkpoint();
    sound.play("click");
  } else notify("This needs a free crew slot or a fresh planning day.");
  showEstate();
});
