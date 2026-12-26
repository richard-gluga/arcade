import {
  beginWork,
  advanceWork,
  group,
  fieldWork,
  current,
  workTitle,
  manual,
  cancelWork,
  pointFor,
  conflict,
  workTime
} from "./work.js";
import { workSummary, workPanel, describeOrders } from "./work-view.js";
import { branches, discoveries, pairs } from "./districts.js";
import { startObservation } from "./development.js";
import { pairTip, pairStatus, researchTabs, studies, upgradePanel } from "./development-ui.js";
import {
  enter,
  passages,
  nearbyAction,
  consolePoint,
  walkInside,
  craters,
  remaining,
  walkRoute
} from "./surface.js";
import { planSite, modelName, powerAfter, linkNames, linkColors } from "./construction.js";
import { briefing, debrief, missions, nextStep, preference, remember, suggestedSite } from "./guidance.js";
import { panel, panels, journey } from "./frontier-ui.js";
import { obstacles, command, actions, engCost, hold, migrate, creative } from "./frontier.js";
import { vehicles, goodsNames, hazards, expansions, extraCosts } from "./catalogue.js";
import { sectors, workGroups } from "./contract.js";
import { radius, district, coordinates, marks, signal } from "./terrain.js";
import {
  vein,
  collectible,
  relics,
  archive,
  blueprints,
  initial,
  dist,
  grid,
  connection,
  upgrades,
  requirement,
  move,
  scan,
  field,
  destinations,
  reason,
  resources,
  crates,
  has,
  tasks,
  chapters,
  rewardText,
  objectiveText,
  meteorCount,
  tick,
  advance,
  STORM,
  DAY
} from "./simulation.js";
import { icon } from "./icons.js";
import { createMap, ready } from "./map.js";
import { nightLevel } from "./lighting.js";
import { mix, unlock, audioState, setMix, sound, soundscape } from "./sound.js";
import { connect } from "./account.js";
const $ = (s2) => document.querySelector(s2);
const canvas = $("#world"), modal = $("dialog"), map = createMap(canvas, $("#mini"), () => {
  refresh = true;
});
let s = initial(), speed = 1, paused = false, external = false, focused = document.hasFocus(), folded = false, tool = "", point = null, rawSite = null,
 plan = null, pinned = false, rotation = 0, snap = true, hover = null, selected = null, menu = "", room = null, route = null, target = null;
let operatingGrid, nextWorkUpdate = 0, recent = [], skippedSample = null;
let status = "Loading…", loaded = false;
const pad = (n) => String(n).padStart(2, "0"), clock = (n) => pad(Math.floor(n / 60)) + ":" + pad(n % 60);
const action = (id, label, i, highlight = false) => '<button class="action ' + (highlight ? "primary" : "") + '" data-a="' + id + '">' + icon(i) + label + "</button>";
const button = (id, label, primary = false, disabled = false) => '<button data-a="' + id + '" class="' + (primary ? "primary" : "") + '" ' + (disabled ? "disabled" : "") + ">" + label + "</button>";
const fmt = (n) => n >= 1e4 ? Math.floor(n / 1e3) + "k" : n;
for (const el of document.querySelectorAll("[data-icon]")) el.innerHTML = icon(el.dataset.icon);
$("[data-a=settings]").innerHTML = icon("settings");
$("#stats").innerHTML = ["power", "alloy", "ice", "gas", "science", "crew"].map(
  (k) => '<button class="stat" data-a="colony" title="' + resources[k] + '">' + icon(k) + "<span><small>" + resources[k] + '</small><strong id="stat-' + k + '"></strong></span></button>'
).join("");
let lastObjectives, guideChoice = preference(), lesson, lastGuide, expanded = false;
const guided = () => guideChoice === "guided" && !creative(s) && s.chapter < chapters.length;
function setGuide(on) {
  guideChoice = on ? "guided" : "full";
  remember(guideChoice);
  folded = false;
  if (modal.open) close();
  if (on && tool && !point) suggest();
  update();
  refresh = true;
}
function updateGuide(g) {
  const coach = $("#coach");
  const active2 = guided() && !s.x.walking;
  document.body.classList.toggle("guided", active2);
  coach.hidden = !active2;
  lesson = active2 ? nextStep(s, { tool, point, paused, speed }, g) : null;
  document.body.dataset.stage = !active2 ? "full" : s.chapter === 0 && !g.n.lab ? "lab" : s.chapter === 0 ? "ice" : s.chapter === 1 ? "survey" : s.chapter === 2 ? "industry" : s.chapter < 5 ? "town" : "flight";
  const next = lesson?.action;
  for (const btn of document.querySelectorAll("#dock .action, #drive, .tempo button")) {
    btn.classList.toggle("recommended", btn.dataset.a === next);
  }
  if (!lesson) {
    $("#waypoint").hidden = true;
    return;
  }
  const { title, text, label, arrival } = lesson;
  const chapter = chapters[s.chapter];
  const html = `<div class="guide-head"><button data-a="mission" title="Mission log">${icon("goal")}${s.chapter + 1} / ${chapters.length} · ${chapter[0]}</button>
  <button data-a="guide:off" title="Exit the guide and show all controls">Full controls</button></div>
  <div class="progress">${chapters.map((_, i) => '<i class="' + (i < s.chapter ? "finished" : i === s.chapter ? "current" : "") + '"></i>').join("")}</div>
  <div class="tip"><b>${title}</b><p>${text}</p></div>
  ${arrival ? '<div class="arrival" aria-live="off">' + icon("time") + " Earth flight in <span></span></div>" : ""}
  ${label ? '<button class="step-link" data-a="guide:next">' + label + icon("arrow") + "</button>" : ""}`;
  if (lastGuide !== html) {
    coach.innerHTML = html;
    lastGuide = html;
  }
  if (arrival) coach.querySelector(".arrival span").textContent = clock(Math.max(0, arrival - s.time));
  const marker = $("#waypoint");
  if (!lesson.target) marker.hidden = true;
  else if (marker.textContent !== lesson.marker) marker.textContent = lesson.marker;
}
function positionMarker() {
  const marker = $("#waypoint");
  if (!lesson?.target || !s.rover.driving || modal.open) {
    marker.hidden = true;
    return;
  }
  const p = map.project(lesson.target);
  const y = p.y - map.scale * 1.45;
  const rect = $("#coach").getBoundingClientRect();
  const visible = p.x >= 40 && p.x <= innerWidth - 40 && y >= $("header").clientHeight + 42 && y < innerHeight - 80 && (p.x > rect.right + 26 || y > rect.bottom + 42);
  marker.hidden = !visible;
  if (visible)
    marker.style.transform = "translate(" + Math.round(p.x) + "px," + Math.round(y) + "px) translate(-50%,-100%)";
}
function suggest(site = suggestedSite(s, tool)) {
  if (!site) {
    toast(
      tool === "mine" ? "Survey a seam close to the base first." : "Find clear ground near a working building."
    );
    return;
  }
  map.center();
  map.pan(site.x, site.y - 1.8, 0);
  aim({ x: site.x, y: site.y });
}
function guideAction(value) {
  if (value === "on" || value === "off") {
    setGuide(value === "on");
    return;
  }
  if (value === "all") {
    expanded = true;
    open(menu);
    return;
  }
  if (!guided()) return;
  const next = nextStep(s, { tool, point, paused, speed });
  if (!next?.action) return;
  if (value === "course" && next.action !== "course") return;
  if (next.action === "course") {
    const path = walkRoute(s, next.target, 1.35, true);
    if (!path) return toast("Path blocked · drive around the settlement");
    if (path.length) {
      skippedSample = null;
      route = { goal: next.target, points: path, name: next.marker };
      target = path[0];
    } else driveTo(next.target);
    if (target) toast("Course set · steer to change direction");
  } else if (next.action === "surveyCore") {
    if (!s.x.walking) doAction("act:park");
    if (s.x.walking) doAction("crater:next");
  } else if (next.action === "suggest") suggest();
  else doAction(next.action);
}
function update() {
  const g = operatingGrid = grid(s);
  workSummary(s, g, paused);
  const job = fieldWork(s);
  const travel = room || !s.rover.driving ? 0 : s.x.walking ? 0.46 : 1;
  const away = s.site || job?.op === "flight" || job?.op === "fly";
  soundscape(nightLevel(s), travel, away ? 1 : 0);
  const scanButton = $("#dock [data-a=scan]");
  if (scanButton) scanButton.disabled = !!job || !!current(s, "sensor");
  const parkButton = $('#dock [data-a="act:park"]');
  if (parkButton) parkButton.disabled = !!job || !!current(s, "garage");
  $("#drive").disabled = !!job || !!current(s, "garage");
  const baseButton = $("#dock [data-a=home]");
  if (baseButton) {
    const label = manual(job) ? "Stop" : s.site ? "Return" : "Base";
    if (baseButton.lastChild.textContent !== label) baseButton.lastChild.textContent = label;
    baseButton.disabled = !!job && !manual(job);
  }
  if (tool) {
    const balance = powerAfter(s, tool, point);
    $("#grid-after").textContent = "Grid " + (balance > 0 ? "+" : "") + balance;
    $("#grid-after").classList.toggle("warn", balance < 0);
  }
  for (const k of Object.keys(resources)) {
    if (k === "ammo") continue;
    const el = $("#stat-" + k);
    el.innerHTML = k === "power" ? (g.power >= 0 ? "+" : "") + g.power : fmt(s.stock[k]) + (k === "crew" ? "<em> / " + g.capacity + "</em>" : "");
    el.classList.toggle("warn", k === "power" ? g.power < 0 : k === "ice" && !s.stock.ice);
  }
  $("#sol").textContent = "SOL " + String(1 + Math.floor(s.time / DAY)).padStart(2, "0");
  $("#clock").textContent = clock((360 + s.time * 6) % 1440);
  $("#eta").innerHTML = icon("time") + (s.x.independent ? "Local" : clock(Math.max(0, s.x.arrival - s.time)));
  $("#region").textContent = s.site ? destinations[s.site] : district(map.cam.x, map.cam.y);
  if (!$("#frontier svg")) $("#frontier").innerHTML = icon("launch") + "Frontier" + icon("arrow");
  $("#drive span + span").textContent = s.x.vehicle ? vehicles[s.x.vehicle][0] : "Drive buggy";
  const vehicleIcon = $("#drive .car");
  const sprite = s.x.vehicle ? "rig" + s.x.vehicle + "_2" : "rover2";
  if (vehicleIcon.dataset.sprite !== sprite) {
    vehicleIcon.dataset.sprite = sprite;
    vehicleIcon.style.backgroundImage = "url(art/" + sprite + ".webp)";
  }
  if (s.rover.driving && !room) {
    const nearby = !s.site && dist(s.rover, signal(s, "tube")) < 5;
    if (s.x.walking) updateSuit();
    else if (job) $("#odometer").textContent = workTitle(s, job);
    else $("#odometer").textContent = s.x.battery + " m · " + s.x.haul + "/" + hold(s) + " samples";
    const controls2 = button("page:expedition", "Expedition") + (nearby ? button("act:cave", "Enter tube", true) : s.site && s.site < 6 ? button("page:fleet",
 "Settlement", true) : "");
    if ($("#fieldActions").dataset.state !== controls2) {
      $("#fieldActions").dataset.state = controls2;
      $("#fieldActions").innerHTML = controls2;
    }
  }
  $("[data-a=pause]").innerHTML = icon(paused ? "play" : "pause");
  $("[data-a=pause]").ariaLabel = paused ? "Resume" : "Pause";
  $("[data-a=speed]").textContent = speed + "×";
  const notice = [
    "Save conflict",
    "Choose a save",
    "Update needed",
    "Storage error",
    "Sync unavailable"
  ].includes(status) ? status + " · open Account" : "";
  const damaged = s.buildings.filter((b) => b.broken).length;
  const incoming = s.time % STORM >= STORM - 20 ? meteorCount(s) : 0;
  $("#alert").dataset.a = s.x.hazard || incoming ? "page:safety" : s.rover.driving ? "page:expedition" : "colony";
  $("#alert").textContent = notice ? notice : paused ? "Simulation paused" : job?.op !== "home" && s.rover.driving && !s.x.walking && !s.x.battery ? "Battery flat · use Base for reserve drive" : job?.op !== "home" && s.rover.driving && s.x.vehicle !== 4 && s.x.haul >= hold(s) && !creative(s) ? "Hold full · choose Base to unload" : s.x.hazard ? hazards[s.x.hazard] + " · Safety" : incoming ? incoming + " incoming in " + (STORM - s.time % STORM) + "s · " + (g.shots + g.lasers) + " shots" : g.power < 0 ? "Power deficit · build solar" : !s.stock.ice ? "Out of ice · request supplies" : s.stock.crew > g.capacity ? "More living space needed" : damaged ? damaged + " damaged · open Colony" : s.site ? destinations[s.site] + " · " + s.taken.filter((i) => s.site === 6 ? i >= 800 : i >= 120 && i < 138).length + " / 18 samples" : "";
  updateGuide(g);
  const title = chapters[s.chapter];
  const html = '<button class="heading" data-a="fold">' + icon("goal") + "Objectives" + icon("down") + "</button>" + (folded ? "" : title ? tasks(s,
 g).map(
    (done, i) => '<button class="link ' + (done ? "done" : "") + '" data-a="mission"><i>' + (done ? icon("check") : "") + "</i>" + objectiveText(s,
 s.chapter, i) + "</button>"
  ).join("") : '<button class="link ok" data-a="page:fleet">' + journey(s) + "</button>") + (!folded && !guided() && (s.x.sky.remaining || s.chapter === 6) ? '<button class="guide-link" data-a="page:sky">First Light · ' + (s.x.sky.remaining ? s.x.sky.remaining + "s" : Math.min(6,
 s.x.sky.completed) + " / 6") + "</button>" : "") + (title && !folded && !guided() && !creative(s) ? '<button class="guide-link" data-a="guide:on">Guide my next step ' + icon("arrow") + "</button>" : "");
  if (lastObjectives !== html) {
    $("#objectives").innerHTML = html;
    lastObjectives = html;
  }
}
function updateSuit() {
  const prompt = nearbyAction(s), item = prompt?.item;
  const text = item?.name || (item?.id != null ? marks[item.kind] || { ore: "Alloy", relic: "Artefact" }[item.kind] || resources[item.kind] : item ? blueprints[item.kind][0] : "");
  const label = fieldWork(s) ? "Stop" : route ? "Stop" : prompt?.label || "Crater";
  const distance = Math.round(dist(s.rover, s.x.parked));
  const board = dist(s.rover, s.x.parked) <= 3;
  $("#odometer").textContent = route ? route.name + " · " + Math.ceil(dist(s.rover, route.goal)) + " m" : text || "On foot · " + coordinates(s.rover);
  $("#suit-title").textContent = route ? "Walking" : prompt ? "Nearby" : "Astronaut";
  const panel2 = $("#interact");
  panel2.disabled = !!fieldWork(s) && !manual(fieldWork(s));
  panel2.hidden = !fieldWork(s) && !route && !prompt && (s.site !== 0 || !remaining(s).length);
  if (panel2.dataset.label !== label) {
    panel2.dataset.label = label;
    panel2.innerHTML = icon(
      { Stop: "close", Collect: "alloy", Enter: "door", Survey: "science", Crater: "goal" }[label] || "scan"
    ) + label;
  }
  const vehicle = $("#vehicle");
  vehicle.disabled = !!fieldWork(s);
  vehicle.dataset.a = board ? "act:park" : "board";
  const caption = board ? "Board" : "Find ride";
  if (vehicle.lastChild.textContent !== caption) vehicle.lastChild.textContent = caption;
  vehicle.title = vehicles[s.x.vehicle][0] + " · " + distance + " m (F)";
}
function dock() {
  document.body.classList.toggle("walking", s.x.walking);
  document.body.classList.toggle("inside", !!room);
  document.body.classList.toggle("driving", s.rover.driving);
  document.body.classList.toggle("placing", !!tool);
  if (room) {
    $("#dock").innerHTML = '<div class="mode"><b>' + blueprints[room.module.kind][0] + "</b><small>Inside · " + (room.first ? "First visit" : "Airlock open") + "</small></div>" + action("console",
 room.label, "focus", true) + (passages(s, room.module).length ? action("passages", "Doors", "corridors") : "") + action("exit", "Outside", "door");
    return;
  }
  if (s.x.walking) {
    $("#dock").innerHTML = '<div class="mode"><b id="suit-title">Astronaut</b><small id="odometer"></small></div><button class="action primary" data-a="interact" id="interact" title="Interact (E)"></button>' + action("scan",
 "Scan", "scan") + '<button class="action" id="vehicle" data-a="act:park">' + icon("car") + "Board</button>" + action("home", s.site ? "Return" : "Base",
 "back");
    return;
  }
  $("#dock").innerHTML = tool ? `<div class="mode site-status">
      <div class="site-title"><b>${blueprints[tool][0]}</b><span id="bearing"></span>
      <span class="projection" title="Spare grid power after construction">${icon("power")}<span id="grid-after"></span></span></div>
      <small id="hint"></small>
      <small id="position"></small></div>` + action("rotate", "Rotate", "rotate") + action("snap", "Snap", "magnet") + action("cancel", "Cancel",
 "close") + action("place", "Place", "check", true) : s.rover.driving ? '<div class="mode"><b>' + vehicles[s.x.vehicle][0] + '</b><small id="odometer">Tap to move</small></div>' + action("scan",
 "Scan", "scan", true) + (s.x.vehicle !== 4 ? action("act:park", "Get out", "suit") : "") + action("home", s.site ? "Return" : "Base", "back") : action("build",
 "Build", "build", true) + action("research", "Research", "science") + action("colony", "Colony", "colony") + action("cargo", "Supplies", "cargo") + action("launch",
 "Launch", "launch") + (s.x.vehicle !== 4 ? action("act:park", "Walk", "suit") : "");
}
const keys = /* @__PURE__ */ new Set();
let drag = null, toastTimeout, acc = 0, frame = performance.now(), refresh = true, underground = false, manifest = [], slot = 0;
const canInput = () => loaded && account.available() && !external && !modal.open && focused;
const active = () => canInput() && !paused;
function release() {
  canvas.style.cursor = "";
  keys.clear();
  drag = null;
  target = route = null;
  hover = null;
  refresh = true;
}
function sync() {
  release();
  audioState(!focused || external, paused || modal.open);
}
const account = connect({
  current: () => s,
  restore(v) {
    s = v ? migrate(v) : initial();
    recent = [];
    skippedSample = null;
    if (modal.open) modal.close();
    room = null;
    menu = "";
    paused = false;
    tool = "";
    selected = null;
    resetSite();
    underground = false;
    acc = 0;
    speed = 1;
    folded = false;
    map.clear();
    map.center();
    if (s.rover.driving) map.pan(s.rover.x, s.rover.y, s.site);
    if (s.x.walking) map.cam.zoom = 1.48;
    clearTimeout(toastTimeout);
    $("#toast").textContent = "";
    dock();
    update();
    sync();
  },
  overlay: (open2) => {
    external = open2;
    sync();
  },
  active,
  status: (text) => {
    status = text;
    if (loaded) update();
  }
});
function toast(message) {
  $("#toast").textContent = message;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => $("#toast").textContent = "", 3300);
}
const cost = (k) => {
  const [, a, g, p] = blueprints[k];
  return '<div class="cost">' + icon("alloy") + a + (g ? icon("gas") + g : "") + icon("power") + (p > 0 ? "−" : "+") + Math.abs(p) + "</div>";
};
const photo = (k) => '<div class="photo" style="background-image:url(art/' + k + '.webp)"></div>';
const pair = (a, b) => '<div class="row"><span>' + a + "</span><b>" + b + "</b></div>";
const badges = () => '<div class="actions">' + Object.keys(s.stock).map((k) => '<span class="inline" title="' + resources[k] + '">' + icon(k) + s.stock[k] + "</span>").join("") + "</div>";
let buildGroup = "base", studyGroup = "base", pageArg = "";
const titles = {
  ...panels,
  work: "Colony activity",
  intro: "Landing briefing",
  foothold: "Water secured",
  build: "Construction",
  research: "Research",
  cargo: "Earth supply",
  colony: "Colony overview",
  settings: "Settings",
  launch: "Asteroid flights",
  mission: "Mission log",
  help: "Field guide",
  radar: "Sector map",
  inspect: "Module",
  archive: "Artefact archive",
  passages: "Connecting doors",
  complete: "A new frontier"
};
function content(id) {
  const g = grid(s), a = s.stock;
  if (panels[id]) return panel(s, id, pageArg || "0");
  switch (id) {
    case "work":
      return workPanel(s, g, recent);
    case "passages":
      return "<p>Walk to a connected module. Your vehicle stays parked outside.</p>" + passages(s, room.module).map(
        ({ module, type }) => '<div class="item row"><span>' + linkNames[type] + " · " + dist(room.module, module).toFixed(1) + " m</span>" + button("door:" + s.buildings.indexOf(module),
 blueprints[module.kind][0]) + "</div>"
      ).join("");
    case "foothold":
      return debrief();
    case "build":
      if (lesson?.building && !expanded) {
        const k = lesson.building, [name, alloy, gas, , description] = blueprints[k];
        const after = powerAfter(s, k);
        return `<p class="guide-note">Suggested for ${chapters[s.chapter][0]}</p>
        <section class="blueprint">${photo(k)}<div><h3>${name}</h3><p>${description}</p></div></section>
        ${pair("Alloy required", alloy + " / " + a.alloy + " available")}
        ${gas ? pair("Gas required", gas + " / " + a.gas + " available") : ""}
        ${pair("Spare power after building", g.power + " → " + after)}
        <p>We’ll mark a suitable site. You can move it before you commit.</p>
        <div class="actions">${button("choose-" + k, "Choose site", true)}${button("guide:all", "All structures")}</div>`;
      }
      return badges() + '<div class="actions tabs disciplines build-tabs">' + Object.entries({
        base: "Base",
        city: "City",
        industry: "Industry",
        safety: "Safety",
        space: "Space",
        ...Object.fromEntries(Object.entries(branches).map(([key, [name]]) => [key, name]))
      }).map(([k, label]) => button("category:" + k, label, k === buildGroup)).join("") + "</div>" + (branches[buildGroup] ? '<div class="row"><b>' + branches[buildGroup][0] + "</b>" + button("study:" + buildGroup,
 "Research this branch") + "</div><p>Bonuses need a working neighbour within 8 m. Each cycle lasts 10s. You have " : "<p>Place within 8 m of a connected module. Inspect a building to upgrade it. You have ") + g.power + ' spare power.</p><div class="cards">' + Object.entries(blueprints).filter(
        ([k]) => k !== "hub" && (buildGroup === "base" ? !expansions[k] : sectors[buildGroup].split(" ").includes(k))
      ).map(([k, [name, , , , text]]) => {
        const why = reason(s, k);
        return '<button class="card" data-a="choose-' + k + '" ' + (why ? "disabled" : "") + ">" + photo(k) + "<strong>" + name + "</strong>" + cost(k) + (extraCosts[k] ? '<small class="extras">' + Object.entries(extraCosts[k]).map(([good,
 n]) => n + " " + goodsNames[good].toLowerCase()).join(" · ") + "</small>" : "") + '<span class="muted">' + text + "</span>" + (pairs[k] ? '<span class="muted ok">' + pairTip(k) + "</span>" : "") + (why ? '<small class="warn">' + why + "</small>" : "") + "</button>";
      }).join("") + "</div>";
    case "research":
      if (lesson?.tech && !expanded) {
        const k = lesson.tech, [name, cost2, description] = upgrades[k], why = requirement(s, k);
        return `<p class="guide-note">Suggested research</p><h3>${name}</h3><p>${description}</p>
        ${pair("Science required", cost2 + " / " + a.science + " available")}
        ${why ? '<p class="warn">' + why + ". Close this menu to resume production.</p>" : ""}
        <div class="actions">${why ? button("close", "Back to the colony", true) : button("learn-" + k, "Research", true)}${button("guide:all",
 "All research")}</div>`;
      }
      if (branches[studyGroup]) return researchTabs(studyGroup) + studies(s, studyGroup);
      return researchTabs("base") + '<div class="actions">' + button("page:sky", "First Light") + button("page:academy", "100 advances") + button("page:mystery",
 "Alien research") + "</div>" + pair("Available science", icon("science") + " " + a.science) + "<p>Each powered lab earns " + g.lab + " science every 10 seconds. Find artefacts with the buggy for an extra boost.</p>" + (!g.n.lab && !s.rover.driving ? button("choose-lab",
 "Build a science lab", true, !!reason(s, "lab")) : "") + Object.entries(upgrades).filter(([k]) => !discoveries[k]).map(([k, [name, cost2, text]]) => {

        const why = requirement(s, k);
        return '<div class="item"><div class="row"><b>' + name + '</b><span class="inline">' + icon("science") + cost2 + "</span></div><p>" + text + "</p>" + (why ? '<small class="' + (has(s,
 k) ? "ok" : "warn") + '">' + why + "</small>" : button("learn-" + k, "Research", true)) + "</div>";
      }).join("");
    case "cargo": {
      const draft = lesson?.action === "cargo" && nextStep({ ...s, cargo: manifest });
      return (draft ? '<p class="guide-note">Delivery plan</p><p>' + (draft.action !== "cargo" ? "Confirm the manifest to bring the crew to the Moon." : draft.text) + "</p>" : button("page:market",
 "Trade, crew & cargo upgrades")) + pair("Next arrival", s.x.independent ? "Local" : clock(Math.max(0, s.x.arrival - s.time))) + (s.x.disabled ? '<p class="warn">Freight damaged · the final bay will be lost.</p>' : "") + '<p>Choose a bay, then select its cargo. The same order repeats every two minutes of colony time. Crew without space wait on Earth.</p><div class="actions">' + manifest.map((k,
 i) => button("slot-" + i, i + 1 + " · " + resources[k], i === slot)).join("") + "</div><p>Load bay " + (slot + 1) + '</p><div class="cards">' + Object.entries(crates).map(([k,
 q]) => button("load-" + k, icon(k) + " +" + q + " " + resources[k])).join("") + "</div><p>" + g.capacity + " places · " + a.crew + " occupied · " + Math.max(0,
 g.capacity - a.crew) + " free</p>" + button("confirm", "Confirm manifest", true);
    }
    case "colony":
      return badges() + '<div class="actions">' + button("work", "Activity · " + s.work.length) + button("page:crew", "Residents") + button("page:factory",
 "Industry") + button("page:sky", "First Light") + button("page:safety", "Safety") + "</div><p>Sol " + (1 + Math.floor(s.time / DAY)) + " · " + s.buildings.length + " / 512 structures</p>" + pair("Grid load",
 g.load + " / " + g.supply) + (!creative(s) ? pair(s.time % DAY < DAY / 2 ? "Sunset in" : "Sunrise in", clock(DAY / 2 - s.time % (DAY / 2))) + pair("Night power before storage",
 (g.nightBalance >= 0 ? "+" : "") + g.nightBalance) + pair("Stored power", s.x.power + " / " + g.storage) : "") + pair("Crew · beds · food",
 a.crew + " · " + g.beds + " · " + g.food) + pair("Ice per 20s", g.ice) + pair(
        "Next shower",
        meteorCount(s) ? meteorCount(s) + " incoming · " + clock(STORM - s.time % STORM) : "Clear"
      ) + pair(
        "Defence",
        [
          g.lasers ? g.lasers + " laser shots" : "",
          g.protected ? g.shots + " shots · " + a.ammo + " stored" : ""
        ].filter(Boolean).join(" · ") || "Vulnerable"
      ) + pair("Artefacts", s.best.relics) + pair("Sample returns", s.best.expeditions) + "<p>" + (g.online ? "Systems online." : "Production paused. Restore power, beds, food and ice. The hub keeps recovering alloy.") + " " + status + '.</p><div class="actions">' + button("radar",
 "Sector map") + button("mission", "Missions") + button("archive", "Artefacts") + button("boards", "Rankings") + "</div>" + (g.n.tunnel || g.n.rail ? "<p>" + button("tunnels",
 underground ? "Surface view" : "Show tunnels") + "</p>" : "") + s.buildings.map(
        (b, i) => '<div class="item row"><span>' + blueprints[b.kind][0] + (b.fit ? " · Tier " + (Math.abs(b.fit) === 2 ? "II" : "I") : "") + (b.broken ? ' <small class="warn">Damaged</small>' : g.sheltered(b) ? ' <small class="ok">Sheltered</small>' : "") + "</span>" + button("inspect-" + i,
 "Inspect") + "</div>"
      ).join("");
    case "inspect": {
      const b = selected, k = b.kind;
      const link = connection(s.buildings, b, k, s.buildings.indexOf(b));
      const travel = ["rail", "outpost", "tunnel", "hub"].includes(k) && (g.n.tunnel || g.n.rail) && !b.broken && !s.site;
      return '<div class="photo" style="height:162px;background:center 48%/278px no-repeat url(art/' + modelName(b) + '.webp)"></div><p>' + blueprints[k][4] + "</p>" + pair("Condition",
 b.broken ? "Damaged" : g.sheltered(b) ? "Sheltered" : "Operational") + (b.vein ? pair("Seam", b.vein) : "") + (k === "solar" ? pair("Current array output",
 b.broken ? 0 : g.solar) : pair("Base power", k === "heliostat" && s.x.hazard === "night" ? 0 : -blueprints[k][3])) + (link ? pair(
        linkNames[link.type],
        blueprints[link.parent.kind][0] + " · " + link.distance.toFixed(1) + " m"
      ) : "") + (k !== "outpost" && k !== "hub" ? pair("Orientation", b.rotation * 90 + "°") : "") + '<div class="actions">' + (!b.broken && !s.site && !s.rover.driving && !tool && s.x.vehicle !== 4 ? button("walkin:" + s.buildings.indexOf(b),
 "Walk inside", true) : "") + (b.broken ? button("repair", "Repair · " + engCost(s) + " alloy", true, a.alloy < engCost(s)) : "") + (travel ? button("travel",
 "Send buggy by tunnel", true, !g.online) : "") + (k === "rocket" ? button("launch", "Launch", true) : "") + (k === "hub" ? button("colony",
 "Colony overview", true) : button("scrap", "Salvage · +" + Math.floor(blueprints[k][1] * 0.6) + " alloy")) + "</div>" + upgradePanel(s, b);
    }
    case "archive":
      return "<p>Excavate gold monoliths on the Moon to unlock permanent colony upgrades. Each find also yields science. Asteroid fragments contribute double science.</p>" + relics.map(
        ([name, text], i) => '<div class="item"><h3 class="' + (archive(s).includes(i) ? "ok" : "") + '">' + name + "</h3><p>" + (archive(s).includes(i) ? text : "Undiscovered") + "</p></div>"
      ).join("");
    case "mission": {
      const progress = tasks(s, g);
      return (s.chapter < chapters.length ? "<h3>" + chapters[s.chapter][0] + "</h3><p>" + missions[s.chapter] + "</p>" + guideOptions() : "") + "<p>Mission rewards arrive automatically. Work ahead and your discoveries will count when you reach that mission.</p>" + chapters.map(
        ([name, ...goals], i) => '<div class="item"><h3 class="' + (i < s.chapter ? "ok" : i === s.chapter ? "warn" : "") + '">' + (i + 1) + " · " + name + "</h3><p>" + rewardText(i) + "</p>" + goals.map(
          (_, j) => '<div class="link ' + (i < s.chapter || i === s.chapter && progress[j] ? "done" : "") + '">' + objectiveText(s, i, j) + "</div>"
        ).join("") + "</div>"
      ).join("") + button("help", "Field guide");
    }
    case "launch":
      return button("page:fleet", "Design ships & settle worlds", true) + "<p>Spend 8 gas to send your buggy to an asteroid. Stop beside a deposit to drill for double yields. Bring back a sample to unlock fusion.</p>" + (!g.n.rocket ? '<p class="warn">Research Orbital flight, then build a launch pad.</p>' : !g.online || a.gas < 8 ? "<p>Restore life support and reserve 8 gas.</p>" : "") + destinations.slice(1,
 4).map(
        (name, i) => '<div class="item row"><div><b>' + name + '</b><div class="muted">' + ["Metal-rich basalt", "Frozen volatiles", "Helium pockets"][i] + "</div></div>" + button("flight-" + (i + 1),
 "Launch", true, !g.n.rocket || !g.online || a.gas < 8) + "</div>"
      ).join("") + button("research", "Research");
    case "settings":
      return guideOptions() + '<div class="row"><h3>Sound</h3>' + button("mute", mix.muted ? "Unmute" : "Mute") + "</div>" + ["music", "effects"].map(
        (k) => '<label class="row">' + (k === "music" ? "Music" : "Effects") + '<input type="range" min="0" max="100" data-mix="' + k + '" value="' + mix[k] + '"><output>' + mix[k] + "%</output></label>"
      ).join("") + "<p>" + status + ' · Open the account menu for saves and resets.</p><div class="actions">' + button("help", "Field guide",
 true) + button("page:newgame", "Game modes") + button("boards", "Rankings") + button("privacy", "Privacy") + (document.fullscreenEnabled ? button("screen",
 document.fullscreenElement ? "Exit full screen" : "Full screen") : "") + "</div>";
    case "help":
      return "<h3>Establish the outpost</h3><p>Build a science lab. Move over clear terrain to preview a building. Tap to pin the footprint, then drag it to adjust. Green means clear, red means blocked. Rotate with R or Q. Snap (G) aligns to the grid, nearby diamonds or surveyed seams. Check the proposed connection and spare power before pressing Place. Gold cables and blue corridors join the power grid. Purple tunnels reach 14 m from a shaft. Drag the terrain to pan, scroll to zoom or select the radar to travel around the map. Use Space to pause and the speed button to cycle 1×, 2× and 4×.</p><h3>Explore</h3><p>Select Walk to go out in your suit, or use Get out when driving. Tap a module to walk inside. Visit its console or use Doors to follow a corridor or tunnel. Tap the parked vehicle to board. F switches between walking and riding. Scan, then tap a mineral or press E nearby to collect by hand for extra science. Choose Crater or open Expedition to find the next survey site. On foot, survey the gold marker for minerals and science.</p><p>Choose Drive buggy, then Scan. Tap the ground or drive with WASD or arrow keys. Go over a signal to collect it. Ice is cyan, gas is purple and artefacts glow gold. Look southwest of the hub for ice and south for gas. Base engages autopilot. The buggy drives home, unloads and recharges. Steer to take over.</p><h3>Grow</h3><p>Each group of six settlers needs one ice every 20 seconds. A biodome feeds eight and recycles one ice. Solar panels d" +
"rop from 14 power to 10 at night. Check the night balance in Colony and store surplus power in batteries. Order more crew, materials and gas under Supplies. Build an extractor on a scanned seam to keep mining it after collection.</p><h3>Survive impacts</h3><p>Research ballistics. Each powered defence battery can fire twice per shower. Each shot uses one interceptor. Order ammunition or manufacture it from alloy. A tunnel protects nearby buildings. Select damaged structures to repair them. The command hub always supplies alloy.</p><h3>Reach orbit</h3><p>Recover three lunar artefacts, research deep drilling and subsurface routes, then orbital flight. Build a launch pad. Explore an asteroid and return with at least one sample.</p><h3>Work in progress</h3><p>Materials are reserved when you start. Watch construction on the surface. Up to three sites can run alongside research. Stop beside a signal to drill. Steer to interrupt drilling or autopilot. Base walks you back to your parked vehicle first. Select the timer to locate work or cancel a building or discovery for a refund. Menus pause work. Speed up to 4× on the map.</p><h3>Specialise your colony</h3><p>Look under Utilities, Living, Fabrication and Deep space in Build and Research. An orange or turquoise mark shows an installed upgrade. Inspect any module to pick a path. A science lab unlocks tier I. An engineering bay unlocks tier II. Nearby partners earn one bonus per module within 8 m. Production cycles last 10 seconds.</p>" +
"<h3>First Light</h3><p>Open Frontier and select First Light. Place a seismic array near a lab, then survey a crater on foot. Begin an observation and return to the map. Six signals lead to a permanent link with the stars.</p><h3>Build a city</h3><p>Open Frontier to train residents, take Earth contracts and install vehicle upgrades. Choose a landmark in Expedition, then use Scan. Found a town from the vehicle or get out and visit modules on foot. Recover three lunar artefacts to start The silent atlas.</p><h3>Settle other worlds</h3><p>Fabricate chips, robots and ship parts under Industry. Build a ship assembly, pick a captain from Residents and fly from Spaceflight. Start in lunar orbit, then establish an asteroid colony before heading to Mars. Use Settlement at each destination to expand it.</p>" + button("mission",
 "Mission log") + button("page:frontier", "Frontier");
    case "radar": {
      const r = radius(s.site);
      const marker = (b, color) => '<i style="background:' + color + ";left:" + (50 + 50 * b.x / r) + "%;top:" + (50 + 50 * b.y / r) + '%"></i>';
      return (s.site ? "" : button("page:expedition", "Landmarks & towns") + " " + s.x.fog.length + " sectors mapped") + "<p>" + destinations[s.site] + " · " + (s.rover.driving ? "Tap the map to set a destination." : "Tap the map to move the camera.") + (s.x.walking ? " Orange marks you. Mint marks your vehicle." : " Orange marks the vehicle.") + ' Gold marks unsurveyed craters. Grey signals are unscanned.</p><div id="fullmap">' + (s.site ? "" : s.x.fog.map(
        (i) => '<span class="charted" style="left:' + i % 40 * 2.5 + "%;top:" + Math.floor(i / 40) * 2.5 + '%"></span>'
      ).join("")) + field(s).filter((v) => !s.taken.includes(v.id) && (v.id < 138 || s.site || s.seen.includes(v.id))).map(
        (v) => marker(
          v,
          s.seen.includes(v.id) ? { ice: "#56e2ff", gas: "#eb79ff", ore: "#ffca60", relic: "#fff4a1" }[v.kind] || "#67ffd6" : "#8b97aa"
        )
      ).join("") + (s.site ? "" : s.buildings.map((b) => marker(b, b.broken ? "#ff6455" : "white")).join("")) + (s.x.walking ? marker(s.x.parked,
 "#73ffdc") : "") + remaining(s).map((v) => marker(v, "#ffd377")).join("") + marker(s.rover, "orange") + "</div>";
    }
    case "complete":
      return '<h3 class="ok">Six missions complete</h3><p class="ok">' + rewardText(5) + "</p><p>Your first asteroid samples are back on the Moon. Fusion research is now available. Your next goal is a permanent orbital station. Use Industry to make ship parts, oxygen and hydrogen. Build Ship assembly and select Spaceflight to design a vessel.</p>" + button("close",
 "Back to the colony", true) + button("page:fleet", "Next · Spaceflight") + button("page:sky", "First Light");
  }
}
function guideOptions() {
  if (creative(s) || s.chapter >= chapters.length) return "";
  return '<div class="actions guide-options">' + button(
    guided() ? "guide:off" : "guide:on",
    guided() ? "Show full controls" : "Guide my next step",
    true
  ) + button("intro", "Landing briefing") + "</div>";
}
function open(id, keep = false, showAll = false) {
  const top = keep ? $(".content")?.scrollTop || 0 : 0;
  const first = id === "intro" && !s.started && !guideChoice;
  if (menu !== id) expanded = false;
  if (showAll) expanded = true;
  menu = id;
  modal.classList.toggle("briefing", id === "intro");
  const title = id === "inspect" ? blueprints[selected.kind][0] : titles[id];
  $("#panel").innerHTML = id === "intro" ? briefing(first) : '<div class="row head"><h2 id="title">' + title + '</h2><button data-a="close" aria-label="Close">' + icon("close") + '</button></div><div class="content">' + content(id) + "</div>";
  describeOrders($("#panel"), s, selected);
  if (panels[id] && id !== "frontier") $(".content").classList.add("expanded");
  if (!modal.open) {
    account.save();
    modal.showModal();
  } else $("#panel button").focus({ preventScroll: true });
  if ($(".content")) $(".content").scrollTop = top;
  sync();
}
function close() {
  if (menu === "intro" && !s.started && !guideChoice) {
    guideChoice = "full";
    remember(guideChoice);
  }
  modal.close();
  menu = "";
  sync();
}
function event(key, text, p) {
  sound(key);
  toast(text);
  if (p && !s.site) map.effect(key, p);
  if (["supply", "intercept", "award"].includes(key)) account.track(key);
  account.save(true);
}
function settle(action2, notice, checkpoint = false) {
  if (action2) {
    account.track(action2);
    sound(action2);
  }
  if (notice) toast(notice);
  const firstMission = guided() && s.chapter === 0;
  let completed = false;
  while (advance(s)) {
    completed = true;
    account.track("chapter");
    sound("chapter");
    const milestone = chapters[s.chapter - 1][0] + " complete · " + rewardText(s.chapter - 1);
    toast(checkpoint && notice ? notice + "\n" + milestone : milestone);
    if (s.chapter === 6) {
      account.end("completed");
      open("complete");
    }
  }
  if (firstMission && s.chapter === 1) {
    clearTimeout(toastTimeout);
    $("#toast").textContent = "";
    open("foothold");
  }
  account.save(
    checkpoint || completed || ["research", "launch", "return", "discover", "build"].includes(action2)
  );
  update();
  refresh = true;
}
function resetSite() {
  point = rawSite = plan = null;
  pinned = false;
  rotation = 0;
}
function aim(p, lock = false, retain = false) {
  rawSite = p;
  pinned = lock;
  plan = planSite(s, tool, p, snap, retain ? point : null);
  point = plan.point;
  const { link, error, alignment } = plan;
  const hint = $("#hint");
  hint.textContent = error || linkNames[link.type] + " · " + blueprints[link.parent.kind][0] + " · " + link.distance.toFixed(1) + " m";
  hint.style.color = error ? "#ff9786" : linkColors[link.type];
  const seam = tool === "mine" && vein(s, point);
  $("#position").textContent = (seam ? seam.kind.toUpperCase() + " seam" : alignment || "Free") + " · " + (pinned ? "Pinned · drag to move" : "Tap to pin");
  $("#bearing").textContent = rotation * 90 + "°";
  if (pairs[tool] && !error) {
    $("#position").textContent = (pinned ? "Pinned · " : "") + pairStatus(s, { ...point, kind: tool });
    if (pairs[tool][1].power) {
      const balance = powerAfter(s, tool, point);
      $("#grid-after").textContent = "Grid " + (balance > 0 ? "+" : "") + balance;
      $("#grid-after").classList.toggle("warn", balance < 0);
    }
  }
  const magnet = $("[data-a=snap]");
  magnet.setAttribute("aria-pressed", String(snap));
  magnet.lastChild.textContent = snap ? "Snap on" : "Snap off";
  magnet.title = "Toggle snapping (G)";
  $("[data-a=rotate]").title = "Rotate 90° (R or Q)";
  $("[data-a=place]").disabled = !!error;
  $("[data-a=place]").title = "Construction · " + workTime(s, "build", tool) + "s";
  if (!error) hint.textContent += " · " + workTime(s, "build", tool) + "s";
  if (guided()) updateGuide(grid(s));
  refresh = true;
}
function mode(interior = null) {
  room = interior;
  tool = "";
  resetSite();
  release();
  dock();
  update();
}
function reportError(message) {
  if (!modal.open) return toast(message);
  const box = $(".content");
  if (!box) return;
  box.querySelector(".feedback")?.remove();
  const item = document.createElement("p");
  item.className = "warn feedback";
  item.textContent = message;
  box.prepend(item);
  box.scrollTop = 0;
}
function start(op, key, extra) {
  const error = beginWork(s, op, key, extra);
  if (error) {
    reportError(error);
    return false;
  }
  const job = s.work.at(-1);
  account.begin();
  if (modal.open) close();
  paused = false;
  if (["scan", "extract", "core", "home"].includes(op)) {
    clearTimeout(toastTimeout);
    $("#toast").textContent = "";
  }
  if (group(job) === "field") {
    if (room) leaveRoom();
    release();
  }
  if (job.op === "build") {
    if (tool) mode();
    if (!s.rover.driving) map.pan(job.key.x, job.key.y - 1.5, 0);
  }
  if (job.op === "home") skippedSample = null;
  if (["flight", "fly"].includes(op)) {
    const pad2 = pointFor(s, job);
    if (pad2 && !s.rover.driving) map.pan(pad2.x, pad2.y - 1.5, 0);
  }
  sound(op === "scan" ? "scan" : ["extract", "core"].includes(op) ? "tool" : "start");
  if (op !== "scan") sync();
  else audioState(!focused || external, false);
  update();
  account.save(true);
  return true;
}
function stopTask(job, notice = true) {
  if (!job || !cancelWork(s, job)) return false;
  if (job.op === "extract") skippedSample = pointFor(s, job);
  if (notice)
    toast(
      job.op === "home" ? "Manual control" : manual(job) ? "Collection stopped" : "Cancelled · materials returned"
    );
  if (modal.open) close();
  account.save(true);
  update();
  refresh = true;
  return true;
}
function steer() {
  const job = fieldWork(s);
  return !job || stopTask(job, false);
}
function finishJobs(events) {
  if (!events.length) return;
  for (const e of events) {
    if (e.transition) {
      map.clear();
      if (e.transition === "dock") map.center();
      else {
        map.pan(s.rover.x, s.rover.y, s.site);
        map.cam.zoom = 1.06;
        map.effect("arrival", s.rover);
      }
      skippedSample = null;
      mode();
    }
    if (e.point && (!s.site || e.action === "discover"))
      map.effect(e.action === "discover" ? "discover" : "build", e.point);
    if (e.action) {
      account.track(e.action);
      sound(e.action);
    } else if (e.op !== "scan") sound("dock");
    recent.unshift(e.message);
    recent.length = Math.min(recent.length, 8);
  }
  if (room && !s.buildings.includes(room.module)) leaveRoom();
  if (tool && point) aim(rawSite, pinned, true);
  settle("", events.map((e) => e.message).join(" · "), true);
}
function doAction(a, el) {
  if (external || !loaded) return;
  const [key, arg] = a.split("-");
  if (key === "close") {
    close();
    return;
  }
  if (key === "settings") {
    account.feature("settings");
    open("settings");
    return;
  }
  if (!account.available() && !["mute", "privacy", "help", "screen"].includes(key)) {
    toast("Check your save in the account menu");
    return;
  }
  const [cmd, value, arg1, arg2] = a.split(":");
  if (cmd === "stopWork") return stopTask(s.work[+value]);
  if (cmd === "focusWork") {
    const pt = pointFor(s, s.work[+value]);
    close();
    if (pt && !s.rover.driving) map.pan(pt.x, pt.y - 1.5, 0);
    return;
  }
  if ((key === "home" || key === "interact") && fieldWork(s)) return stopTask(fieldWork(s));
  if (cmd === "act" && (value === "outpost" || Object.hasOwn(workGroups, value))) {
    return start(value, arg1, arg2);
  }
  if (["drive", "park", "ship"].includes(cmd === "act" ? value : key)) {
    const error = conflict(s, cmd === "act" ? value : key);
    if (error) return reportError(error);
  }
  if (fieldWork(s) && ["door", "walkin", "crater", "way", "board"].includes(cmd))
    return reportError("Finish or stop the current route first");
  if (["drive", "depart", "crater", "way", "walkin"].includes(cmd) && current(s, "garage"))
    return reportError("Wait for the garage to finish");
  if (cmd === "walkin" || cmd === "door" || cmd === "act" && value === "visit") {
    const b = s.buildings[Number(cmd === "act" ? arg1 : value)];
    if (!b || b.broken) return;
    if (modal.open) close();
    if (cmd === "walkin" && !s.rover.driving) doAction("act:park");
    if (cmd !== "door" && room) leaveRoom();
    if (cmd === "door" && room) visit(b);
    else if (s.x.walking) approach(b);
    return;
  }
  if (cmd === "crater") {
    const next = remaining(s);
    const v = value === "next" ? next[0] : next.find((v2) => v2.id === Number(value));
    if (!v) return;
    if (modal.open) close();
    if (room) leaveRoom();
    if (!s.rover.driving) doAction("drive");
    paused = false;
    if (s.x.walking) approach(v);
    else {
      driveTo(v);
      toast(v.name + " · get out to survey the core");
    }
    return;
  }
  if (cmd === "guide") {
    guideAction(value);
    return;
  }
  if (cmd === "study") {
    if (value !== "base" && !branches[value]) return;
    studyGroup = value;
    open("research", false, true);
    return;
  }
  if (cmd === "refit") {
    if (menu === "inspect") start("refit", s.buildings.indexOf(selected), Number(value));
    return;
  }
  if (cmd === "transmit") {
    if (menu === "sky" && startObservation(s, grid(s))) {
      account.begin();
      paused = false;
      close();
      settle("mission", "Observation underway · Frontier › First Light");
      account.save(true);
    }
    return;
  }
  if (cmd === "page") {
    pageArg = arg1 || "";
    open(value);
    return;
  }
  if (cmd === "restart") {
    if (menu !== "replace" || value !== pageArg) return;
    account.end("quit");
    const previous = { ...s.best };
    s = initial(value);
    recent = [];
    skippedSample = null;
    s.best = previous;
    close();
    paused = false;
    acc = 0;
    speed = 1;
    buildGroup = "base";
    underground = false;
    selected = null;
    folded = false;
    clearTimeout(toastTimeout);
    $("#toast").textContent = "";
    map.clear();
    map.center();
    account.begin();
    mode();
    account.save(true);
    return;
  }
  if (cmd === "category") {
    if (s.rover.driving) return;
    buildGroup = value;
    open("build", false, true);
    return;
  }
  if (cmd === "town") {
    const b = s.buildings[Number(value)];
    if (s.rover.driving) return reportError("Return to base before managing a town");
    close();
    mode();
    map.pan(b.x, b.y, 0);
    account.save(true);
    return;
  }
  if (cmd === "way") {
    const p = value === "parked" ? s.x.parked : field(s).find((v) => v.id === +value);
    if (!p) return;
    close();
    if (room) leaveRoom();
    if (!s.rover.driving) doAction("drive");
    paused = false;
    if (s.x.walking) {
      approach(p);
      return;
    }
    driveTo(p);
    toast("Course set · " + coordinates(p));
    return;
  }
  if (cmd === "depart") {
    close();
    doAction("drive");
    return;
  }
  if (cmd === "recall") {
    close();
    doAction("home");
    return;
  }
  if (cmd === "act") {
    const error = command(s, grid(s), value, arg1, arg2);
    if (error) return reportError(error);
    account.begin();
    if (value === "park") {
      if (modal.open) close();
      paused = false;
      map.clear();
      map.pan(s.rover.x, s.rover.y, s.site);
      map.cam.zoom = s.x.walking ? 1.48 : 1.06;
      mode();
    } else if (modal.open) open(menu, true);
    settle(
      actions[value],
      value === "park" ? s.x.walking ? "Tap a building to enter or a mineral to collect" : "Vehicle boarded" : ""
    );
    account.save(true);
    return;
  }
  if (["drive", "scan", "speed", "confirm", "home", "travel", "repair", "scrap", "learn", "flight"].includes(
    key
  ))
    account.begin();
  if (!["scan", "drive", "place", "flight", "learn"].includes(key)) sound("click");
  switch (key) {
    case "interact": {
      if (route) {
        route = target = null;
        updateSuit();
        return;
      }
      const prompt = nearbyAction(s);
      if (prompt) approach(prompt.item);
      else if (!s.site && remaining(s).length) doAction("crater:next");
      else doAction("scan");
      return;
    }
    case "board":
      if (s.x.walking) approach(s.x.parked);
      return;
    case "console":
      if (room) walkRoom(consolePoint, room.action);
      return;
    case "exit":
      if (room) leaveRoom();
      return;
    case "research":
      studyGroup = "base";
      open("research");
      break;
    case "build":
      buildGroup = "base";
      open("build");
      break;
    case "fold":
      folded = !folded;
      break;
    case "pause":
      paused = !paused;
      sync();
      if (paused) account.save(true);
      break;
    case "speed":
      speed = speed === 4 ? 1 : speed * 2;
      paused = false;
      sync();
      break;
    case "center":
      if (s.rover.driving) map.pan(s.rover.x, s.rover.y, s.site);
      else map.center();
      break;
    case "in":
      map.zoom(1.2);
      break;
    case "out":
      map.zoom(1 / 1.2);
      break;
    case "cargo":
      manifest = [...s.cargo];
      slot = 0;
      open("cargo");
      break;
    case "slot":
      slot = +arg;
      open("cargo", true);
      break;
    case "load":
      manifest[slot] = arg;
      slot = (slot + 1) % manifest.length;
      open("cargo", true);
      break;
    case "confirm":
      s.cargo = [...manifest];
      close();
      settle("", "Manifest confirmed · repeats every 2 minutes");
      break;
    case "choose":
      if (s.rover.driving) return;
      if (!reason(s, arg)) {
        close();
        tool = arg;
        resetSite();
        dock();
        const site = suggestedSite(s, tool);
        if (guided() && site) suggest(site);
        else {
          const near = site && (dist(site, map.cam) < 10 || planSite(s, tool, map.cam, snap).error);
          if (near) {
            map.pan(site.x, site.y - 1.8, 0);
            aim({ x: site.x, y: site.y });
          } else aim({ x: map.cam.x, y: map.cam.y });
        }
      }
      break;
    case "rotate":
    case "reverse":
      if (!tool) return;
      rotation = (rotation + (key === "rotate" ? 1 : 3)) % 4;
      $("#bearing").textContent = rotation * 90 + "°";
      break;
    case "snap":
      if (!tool) return;
      snap = !snap;
      aim(rawSite, pinned);
      break;
    case "cancel":
      mode();
      break;
    case "place":
      if (point && !start("build", tool, { point, rotation })) aim(rawSite, pinned, true);
      return;
    case "learn":
      return start("learn", arg);
    case "drive":
      paused = false;
      sync();
      s.rover.driving = true;
      map.clear();
      map.pan(s.rover.x, s.rover.y, 0);
      map.cam.zoom = 1.06;
      mode();
      settle("drive", "Scan for deposits · tap to drive");
      break;
    case "scan":
      if (start("scan")) map.effect("scan", s.rover);
      return;
    case "home":
      return start("home");
    case "inspect":
      selected = s.buildings[+arg];
      open("inspect");
      break;
    case "repair":
    case "scrap":
    case "travel":
      return start(key, s.buildings.indexOf(selected));
    case "flight":
      return start("flight", +arg);
    case "tunnels":
      underground = !underground;
      close();
      break;
    case "mute":
      setMix("muted", !mix.muted);
      open("settings", true);
      break;
    case "screen":
      (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).then(() => open("settings")).catch(() => {

      });
      break;
    case "boards":
    case "privacy":
      close();
      account[key](el);
      break;
    default:
      if (titles[key]) open(key);
  }
  refresh = true;
  update();
}
modal.addEventListener("cancel", (e) => {
  e.preventDefault();
  close();
});
document.addEventListener("input", (e) => {
  const k = e.target.dataset.mix;
  if (k) {
    setMix(k, +e.target.value);
    e.target.nextElementSibling.value = e.target.value + "%";
  }
});
document.addEventListener("click", (e) => {
  if (e.target === modal) {
    close();
    return;
  }
  if (e.target.id === "fullmap") {
    const rect = e.target.getBoundingClientRect(), edge = radius(s.site);
    const p = { x: (e.offsetX / rect.width * 2 - 1) * edge, y: (e.offsetY / rect.height * 2 - 1) * edge };
    close();
    if (room) leaveRoom();
    if (s.rover.driving) driveTo(p);
    else map.pan(p.x, p.y, s.site);
    return;
  }
  const el = e.target.closest("[data-a]");
  if (el) {
    if (e.detail && !modal.open && el.matches(":focus")) canvas.focus({ preventScroll: true });
    doAction(el.dataset.a, el);
  }
});
function hit(x, y) {
  return [...s.buildings].sort((a, b) => b.y - a.y).find((b) => {
    const p = map.project(b), u = map.scale;
    return Math.hypot(
      (p.x - x) / (b.kind === "hub" ? 2.35 : 1.98),
      (p.y - y - u * (b.kind === "rocket" ? 1.8 : 0.87)) / (b.kind === "rocket" ? 3 : 1.79)
    ) < u;
  });
}
function pickup(requested = null) {
  if (fieldWork(s)) return;
  if (skippedSample && dist(s.rover, skippedSample) > 1.75) skippedSample = null;
  const v = collectible(s, requested);
  if (v && (requested || v !== skippedSample)) {
    skippedSample = null;
    start("extract", v);
  } else if (requested)
    toast(s.x.haul >= hold(s) ? "Hold full · return to Base" : "Cannot collect yet · check Expedition");
}
function visit(b) {
  const interior = enter(s, b, room?.module);
  if (!interior) {
    toast(b.broken ? "Repair the module first" : "No clear entrance nearby");
    return;
  }
  paused = false;
  map.clear();
  mode(interior);
  sound("hatch");
  settle(
    "walk",
    interior.first ? "First visit · +8 science · +10 credits" : "Entered " + blueprints[b.kind][0]
  );
  account.save(true);
}
function leaveRoom() {
  map.pan(s.rover.x, s.rover.y, s.site);
  mode();
  sound("hatch");
}
function walkRoom(p, action2 = "") {
  if (paused) return toast("Resume to walk");
  target = { x: Math.max(-2.84, Math.min(2.84, p.x)), y: Math.max(-1.4, Math.min(3.2, p.y)), action: action2 };
}
function interactWith(goal) {
  if (goal === s.x.parked) return doAction("act:park");
  if (goal.kind === "crater") return start("core", goal);
  if (goal.id != null) {
    scan(s, false);
    pickup(goal);
  } else if (goal.kind) visit(goal);
}
function approach(goal) {
  if (!steer()) return;
  if (paused) return toast("Resume to walk");
  if (!s.x.walking || room) return;
  target = route = null;
  const board = goal === s.x.parked, crater = goal.kind === "crater";
  const name = board ? vehicles[s.x.vehicle][0] : crater ? goal.name : goal.id != null ? "Sample" : goal.kind ? blueprints[goal.kind][0] : "Destination";
  const reach = board ? 2.86 : crater ? 2.5 : goal.id != null ? 1.43 : goal.kind ? 3.49 : 0.38;
  const points = walkRoute(s, goal, reach);
  if (!points) return toast("Path blocked · choose open ground");
  if (!points.length) return interactWith(goal);
  route = { goal, points, name };
  target = points[0];
  updateSuit();
}
function surfaceTap(x, y, p) {
  if (room) {
    if (p.y < -1.38 && Math.abs(p.x) < 2.09) walkRoom(consolePoint, room.action);
    else if (p.y > 3.25 && Math.abs(p.x) < 1.6) walkRoom({ x: 0, y: 3.16 }, "exit");
    else walkRoom(p);
    return;
  }
  const u = map.scale;
  const tapped = (v, width, height) => {
    const q = map.project(v);
    return Math.abs(x - q.x) < Math.max(14, u * width) && y > q.y - u * height - 16 && y < q.y + Math.max(9, u * 0.48);
  };
  if (tapped(s.x.parked, 1.22, 1.55)) return approach(s.x.parked);
  const site = remaining(s).find((v) => tapped(v, 1.04, 1.05));
  if (site) return approach(site);
  const sample = field(s).find((v) => !s.taken.includes(v.id) && tapped(v, 0.84, 1.5));
  if (sample) return approach(sample);
  const b = !s.site && hit(x, y);
  if (b && !b.broken) return approach(b);
  if (b?.broken) return toast("Repair this building at base first");
  driveTo(p);
}
function driveTo(p) {
  if (!steer()) return;
  if (skippedSample && dist(skippedSample, p) < 1.65) skippedSample = null;
  route = null;
  const bound = radius(s.site);
  const cap = (n) => Math.min(bound, Math.max(-bound, n));
  target = { x: cap(p.x), y: cap(p.y) };
  if (s.x.walking) {
    if (room) walkRoom(p);
    else approach(target);
    return;
  }
  if (!s.site && s.x.vehicle !== 4 && obstacles(s).some((b) => dist(b, target) < (b.kind === "hub" ? 2.8 : 2.2))) {
    target = null;
    toast("Drive around structures");
  }
}
function tap(x, y) {
  const p = map.world(x, y);
  if (tool) aim(p, true);
  else if (s.x.walking) surfaceTap(x, y, p);
  else if (s.rover.driving) {
    driveTo(p);
    if (paused) toast("Resume to drive");
  } else if (s.work.some((j) => j.op === "build" && dist(j.key, p) < 2.55)) open("work");
  else if (dist(p, s.rover) < 1.8) doAction("drive");
  else {
    const b = hit(x, y);
    if (b) {
      selected = b;
      open("inspect");
    } else if (field(s, 0).some((v) => dist(p, v) < 1.8)) doAction("drive");
  }
}
function frameSite() {
  const p = map.project(point);
  const x = map.scale * 2.65, y = map.scale * 1.8;
  const covered = ["#dock", "#coach", "#radar", "#zoom", "header"].some((selector) => {
    const r = $(selector).getBoundingClientRect();
    return r.width && p.x + x > r.left && p.x - x < r.right && p.y + y > r.top && p.y - y < r.bottom;
  });
  if (covered || p.x < x || p.x + x > innerWidth || p.y < y || p.y + y > innerHeight) {
    map.pan(point.x, point.y - 1.5, 0);
    refresh = true;
  }
}
document.addEventListener("pointerdown", unlock, true);
canvas.onpointerdown = (e) => {
  if (!canInput() || drag || e.button > 0) return;
  canvas.setPointerCapture(e.pointerId);
  const pickup2 = tool && point && (pinned || e.pointerType === "touch") && dist(map.world(e.clientX, e.clientY), point) < 2.65;
  drag = {
    pickup: pickup2,
    x: e.clientX,
    y: e.clientY,
    camX: map.cam.x,
    camY: map.cam.y,
    id: e.pointerId,
    moved: false
  };
};
canvas.onpointermove = (e) => {
  if (!canInput()) return;
  const x = e.clientX, y = e.clientY;
  if (!drag) {
    if (tool && !pinned && e.pointerType !== "touch") aim(map.world(x, y));
    else if (e.pointerType === "mouse" && !tool && !s.rover.driving) {
      hover = hit(x, y);
      canvas.style.cursor = hover || dist(map.world(x, y), s.rover) < 1.8 ? "pointer" : "";
    }
    return;
  }
  if (e.pointerId !== drag.id) return;
  const dx = x - drag.x, dy = y - drag.y;
  if (Math.hypot(dx, dy) < 6 && !drag.moved) return;
  drag.moved = true;
  if (room) walkRoom(map.world(x, y));
  else if (s.x.walking) {
    if (!steer()) return;
    route = null;
    target = map.world(x, y);
  } else if (s.rover.driving) driveTo(map.world(x, y));
  else if (drag.pickup) aim(map.world(x, y), true);
  else {
    const p = map.world(x, y), q = map.world(drag.x, drag.y);
    map.pan(drag.camX + q.x - p.x, drag.camY + q.y - p.y, s.site);
  }
  refresh = true;
};
canvas.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  const { moved, pickup: pickup2 } = drag;
  drag = null;
  if (!canInput()) return;
  if (!moved) tap(e.clientX, e.clientY);
  if (tool && pinned && !plan.error && (!moved || pickup2)) frameSite();
};
canvas.onpointercancel = () => release();
canvas.onpointerleave = () => {
  hover = null;
};
canvas.onwheel = (e) => {
  e.preventDefault();
  if (canInput()) {
    if (!room) map.zoom(Math.exp(-1e-3 * e.deltaY));
    refresh = true;
  }
};
const controls = ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "KeyW", "KeyA", "KeyS", "KeyD"];
document.addEventListener("keydown", (e) => {
  unlock();
  if (!canInput() || e.altKey || e.ctrlKey || e.metaKey) return;
  if (e.target instanceof HTMLButtonElement && ["Space", "Enter"].includes(e.code) && e.target.matches(":focus-visible"))
    return;
  if (controls.includes(e.code)) {
    if (e.repeat && fieldWork(s)) return;
    if (!steer()) return;
    keys.add(e.code);
    e.preventDefault();
    target = route = null;
    return;
  }
  if (e.repeat) return;
  const a = {
    Space: "pause",
    Escape: room ? "exit" : tool ? "cancel" : s.rover.driving ? "home" : "settings",
    KeyB: !tool && !s.rover.driving ? "build" : "",
    KeyF: !tool && !room && s.x.vehicle !== 4 ? s.x.walking ? "board" : "act:park" : "",
    KeyR: room ? "" : tool ? "rotate" : s.rover.driving ? "scan" : "drive",
    KeyQ: tool ? "reverse" : "",
    KeyE: tool ? "rotate" : room ? "console" : s.x.walking ? "interact" : s.rover.driving && s.x.vehicle !== 4 ? "act:park" : "",
    KeyG: tool ? "snap" : "",
    Enter: tool ? "place" : "",
    Equal: "in",
    Minus: "out"
  }[e.code];
  if (a) {
    e.preventDefault();
    doAction(a);
  }
});
document.addEventListener("keyup", (e) => keys.delete(e.code));
function focus() {
  focused = !document.hidden && true;
  if (!focused) account.save(true);
  sync();
  frame = performance.now();
}
window.addEventListener("focus", focus);
window.addEventListener("blur", focus);
document.addEventListener("visibilitychange", focus);
window.addEventListener("pagehide", () => account.save(true));
window.addEventListener("resize", () => {
  refresh = true;
});
let nextStepSound = 0, nextSuitUpdate = 0;
function step(dt) {
  const dir = (a, b) => Number(keys.has("Arrow" + a) || keys.has("Key" + b));
  let x = dir("Right", "D") - dir("Left", "A"), y = dir("Down", "S") - dir("Up", "W");
  const job = fieldWork(s);
  if (!s.rover.driving) {
    if (x || y) map.pan(map.cam.x + x * dt * 10, map.cam.y + y * dt * 10, s.site);
  } else if (!job) {
    const player = room || s.rover;
    if (target) {
      x = target.x - player.x;
      y = target.y - player.y;
      if (Math.hypot(x, y) < (s.x.walking || route ? 0.13 : 0.32)) {
        const action2 = target.action;
        target = null;
        x = y = 0;
        if (route) {
          route.points.shift();
          target = route.points[0] || null;
          if (!target) {
            const item = route.goal;
            route = null;
            interactWith(item);
            return;
          }
        } else if (action2) {
          doAction(action2);
          return;
        }
      }
    }
    if (x || y) {
      const start2 = { x: player.x, y: player.y };
      if (room) {
        walkInside(room, x, y, dt);
        if (y > 0 && room.y >= 3.12 && Math.abs(room.x) < 1.09) {
          leaveRoom();
          return;
        }
      } else move(s, x, y, dt, target ? "waypoint" : "");
      if (s.x.walking && dist(start2, player) > 2e-3 && performance.now() >= nextStepSound) {
        sound("boot");
        nextStepSound = performance.now() + 380;
      }
    }
    if (!room) {
      if (scan(s, false) && guided() && !s.x.walking) updateGuide(grid(s));
      if (!s.x.walking) pickup();
      else if (performance.now() >= nextSuitUpdate) {
        updateSuit();
        nextSuitUpdate = performance.now() + 100;
      }
    }
  }
  if (!s.started || modal.open) return;
  if (s.work.length) {
    const wasWalking = s.x.walking;
    const events = advanceWork(s, dt * speed, operatingGrid);
    if (wasWalking !== s.x.walking) {
      dock();
      map.cam.zoom = 1.06;
      update();
    }
    finishJobs(events);
    if (modal.open) return;
    if (performance.now() >= nextWorkUpdate) {
      workSummary(s, operatingGrid, paused);
      nextWorkUpdate = performance.now() + 65;
    }
  }
  acc += dt * speed;
  while (acc >= 1) {
    acc--;
    tick(s, event);
    if (room && room.module.broken) {
      leaveRoom();
      toast("Module damaged · evacuated to the surface");
    }
    if (s.time % 10 === 0) {
      const goals = tasks(s);
      if (goals.length && goals.every(Boolean)) settle("");
      if (tool && point) aim(rawSite, pinned, true);
    }
    if (s.time % 5 === 0) account.save();
    update();
  }
}
function offerBriefing() {
  if (!s.started && !guideChoice && !modal.open && !external && account.available()) open("intro");
}
function loop(now) {
  const dt = Math.min(0.25, Math.max(0, (now - frame) / 1e3));
  frame = now;
  if (active() || refresh) {
    offerBriefing();
    const steps = Math.ceil(dt * 30);
    for (let i = 0; i < steps && active(); i++) step(dt / steps);
    if (active() || refresh) {
      map.draw(s, active() ? dt : 0, {
        tool,
        plan,
        rotation,
        pinned,
        hover,
        target,
        moving: keys.size || target || fieldWork(s)?.op === "home",
        sidebar: lesson && innerWidth > innerHeight && innerWidth < 1250 && (s.rover.driving || tool) ? $("#coach").offsetWidth : 0,
        underground,
        room,
        route
      });
      positionMarker();
      refresh = false;
    }
  }
  requestAnimationFrame(loop);
}
export const inspect = () => ({
  state: structuredClone(s),
  status,
  loaded,
  guided: guided(),
  menu,
  paused,
  active: active(),
  scale: map.scale,
  preview: plan ? structuredClone({
    point,
    rotation,
    pinned,
    snap,
    error: plan.error,
    link: plan.link,
    alignment: plan.alignment,
    screen: map.project(point)
  }) : null,
  tool,
  room: room ? { kind: room.module.kind, x: room.x, y: room.y } : null,
  walkingTo: route?.name || null,
  playerScreen: map.project(room || s.rover)
});
export { account };
dock();
update();
sync();
await Promise.all([ready, account.init()]);
loaded = true;
offerBriefing();
refresh = true;
requestAnimationFrame(loop);
