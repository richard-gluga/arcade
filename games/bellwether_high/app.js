import * as clothes from "./clothing.js";
import { wardrobeView, drawWardrobe } from "./clothing-ui.js";
import { traffic, nearbyObjects } from "./objects.js";
import { objectView } from "./objects-ui.js";
import * as journal from "./quests.js";
import * as questUI from "./quest-ui.js";
import * as navigation from "./navigation.js";
import * as atlas from "./atlas.js";
import * as direction from "./direction.js";
import * as directionUI from "./direction-ui.js";
import * as guide from "./onboarding.js";
import * as guideUI from "./onboarding-ui.js";
import { changes } from "./feedback.js";
import * as oddities from "./oddities.js";
import * as oddUI from "./oddities-ui.js";
import { drawOddities } from "./oddities-art.js";
import * as curios from "./curios.js";
import * as curioUI from "./curios-ui.js";
import { drawCurios } from "./curios-art.js";
import * as saga from "./saga.js";
import * as sagaUI from "./saga-ui.js";
import { drawZone } from "./saga-art.js";
import { AdventureGame } from "./adventure-games.js";
import { adventureMarkup, drawAdventure } from "./adventure-view.js";
import * as atmosphere from "./weather.js";
import * as surprises from "./surprises.js";
import * as weatherUI from "./weather-ui.js";
import * as field from "./exploration.js";
import * as fieldUI from "./exploration-ui.js";
import * as city from "./leisure.js";
import * as cityUI from "./leisure-ui.js";
import { Pastime } from "./pastimes.js";
import { pastimeMarkup, drawPastime, photoThumbnail } from "./pastime-view.js";
import * as campus from "./campus.js";
import * as schoolUI from "./campus-ui.js";
import { Practice, practiceMarkup, drawPractice } from "./practice.js";
import * as rules from "./core.js";
import { CAST, ITEMS, PROJECTS, LESSONS, EVENTS, GOSSIP } from "./content.js";
import { WORLD, PLACES, BUILDINGS, mapPlaces, place, route, nearest, district, npcDestination, roomSpots, moveBody, ensureWalkable } from "./world.js";
import { Renderer } from "./art.js";
import { Sound } from "./audio.js";
import * as ui from "./ui.js";
import { emptyState, validState, normalize, mergeRecords, mergeAllTime } from "./progress.js";
import { createGameAnalytics } from "./analytics.js";
const $ = (id) => document.getElementById(id), KEY = "bellwether-high:guest:v1";
let guestSeed = emptyState(), invalidGuest = false;
try {
  const raw = localStorage.getItem(KEY);
  if (raw) {
    const p = JSON.parse(raw);
    if (validState(p)) guestSeed = normalize(p);
    else invalidGuest = true;
  }
} catch {
  invalidGuest = true;
}
export let progress = structuredClone(guestSeed), life = progress.life;
let windowFocused = document.hasFocus(), inGame = false, paused = false, platformPaused = false, identityLoading = true, resetting = false, saves = null, scores = null, rankings = null, savePending = Promise.resolve(), look = 0, keys = /* @__PURE__ */ new Set(), path = [], near = null, npcs = [], frameTime = 0, lastWorldDraw = -1, last = performance.now(), saveClock = 0, hudClock = 0, walk = 0, dir = "down", toastClock = 0, audioPreviewUntil = 0, dialogueId = null, panelKind = null, panelTab = "today", townTab = "outings", mini = null, priorFocus = null, queuedSound = null, observedWeather = null, sagaTab = "years", sagaClub = "band", sagaSpot = null, sagaPracticeClub = "";
let focusProject = "", questPin = "", questOwner = "guest", questTab = "active", mapTab = "campus", worldSelection = "", mapTarget = null, navPoint = null, navPath = { points: [] };
const findNav = navigation.navigator();
let sceneryObject = null, routeStall = 0;
let fitting = { shop: null, slot: "outfit", selected: "classic-0", mode: "owned", direction: "down" };
let panelBefore = null, actionLabel = "", actionContext = {}, guideWalk = 0;
let oddId = null;
let curioId = null, curioNotes = [], curioAudioUntil = 0;
const joystick = { x: 0, y: 0, pointer: null };
const renderer = new Renderer($("world")), sound = new Sound();
const foreground = () => windowFocused && !document.hidden && true;
export const active = () => inGame && !!life && !paused && !platformPaused && !identityLoading && !resetting && (!$("panel").open || !!mini) && foreground();
const analytics = createGameAnalytics({ gameId: "bellwether-high", mode: () => "school-life", isPlaying: active });
function clearInput() {
  if (mini?.adventure?.kind === "canoe") mini.adventure.input("release");
  keys.clear();
  joystick.x = joystick.y = 0;
  joystick.pointer = null;
  $("joystick").firstElementChild.style.transform = "";
}
function suspend() {
  curioAudioUntil = 0;
  clearInput();
  sound.gate(false);
}
function resetNPCs() {
  const s = life || rules.newLife();
  npcs = CAST.map((n) => ({ ...n, ...npcDestination(n, s), walk: 0, dir: "down", target: null, path: [] }));
  for (const n of npcs) ensureWalkable(n);
}
resetNPCs();
export function capture() {
  if (!life || identityLoading || resetting) return;
  progress.life = structuredClone(life);
  progress.records = mergeAllTime(progress.records, rules.score(life));
}
export function persist() {
  if (!life || identityLoading || resetting) return Promise.resolve();
  capture();
  const snapshot = structuredClone(progress);
  if (!validState(snapshot)) {
    notify("This save could not be validated. Your previous save is preserved.");
    return Promise.resolve();
  }
  if (!saves) {
    if (!invalidGuest) try {
      localStorage.setItem(KEY, JSON.stringify(snapshot));
      $("save-status").textContent = "Saved on this device";
    } catch {
      $("save-status").textContent = "Storage unavailable · this session only";
    }
    return Promise.resolve();
  }
  const uid = saves.uid, epoch = saves.epoch;
  savePending = savePending.catch(() => {
  }).then(() => {
    if (uid === saves.uid && epoch === saves.epoch && !identityLoading && !resetting) return saves.stage(snapshot);
  }).catch(() => {
    $("save-status").textContent = "Storage unavailable · this session only";
  });
  return savePending;
}
function checkpoint() {
  capture();
  void scores?.checkpoint({ immediate: true });
  void persist();
}
function apply(snapshot) {
  questPin = "";
  mapTarget = null;
  navPoint = null;
  focusProject = "";
  panelBefore = null;
  guideWalk = 0;
  $("panel-feedback").hidden = true;
  observedWeather = null;
  suspend();
  path = [];
  mini = null;
  progress = snapshot && validState(snapshot) ? normalize(snapshot) : emptyState();
  life = progress.life;
  if (life) {
    ensureWalkable(life);
    questPin = journal.readPin(localStorage, questOwner, life);
    focusProject = questPin.startsWith("project:") ? questPin.slice(8) : "";
  }
  inGame = false;
  paused = false;
  if ($("panel").open) closePanel();
  resetNPCs();
  traffic.reset(life && !life.room ? [life, ...npcs] : []);
  sync();
}
async function resetProgress() {
  capture();
  await scores?.checkpoint({ immediate: true });
  resetting = true;
  suspend();
  if (saves) await saves.reset();
  else if (!invalidGuest) localStorage.removeItem(KEY);
  location.reload();
}
function status(state) {
  const labels = { loading: "Opening your school planner…", local: "Saved on this device", queued: "Saved locally · cloud queued", sending: "Saved locally · syncing", synced: state.uid ? "Saved to your account" : "Saved on this device", conflict: "Save choice waiting · open Account", candidate: "Cloud story available · open Account", choice: "Choose a save in Account", offline: "Saved locally · offline", unsupported: "Newer save preserved · update needed", unverified: "Saved locally · verify email to sync", "profile-required": "Saved locally · finish account setup", "session-only": "Saved in this tab · session only", "storage-error": "Storage unavailable · session only", error: "Saved locally · check Account" };
  $("save-status").textContent = state.durable === false ? "Storage unavailable · session only" : labels[state.kind] || "Open Account for save details";
}
async function connect() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "bellwether-high", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: apply, onStatus: status, onIdentity: (state) => {
      questOwner = state.uid || "guest";
      identityLoading = state.loading;
      apply(state.loading ? null : state.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting || !life ? null : rules.score(life), isPlaying: active });
    const openChange = (open2) => {
      platformPaused = open2;
      if (open2) {
        suspend();
        analytics.track("feature_used", { feature: "account_menu" });
      }
      sync();
    };
    sdk.mountGameMenu({ gameId: "bellwether-high", title: "Bellwether High", container: $("account-menu"), accountApi: saves.auth, saves, progress: { reset: resetProgress }, saveHint: "Your little life saves as you play. Sign in to bring it to another device.", saveSummary: (s) => s.life ? `${rules.date(s.life).season} ${rules.date(s.life).day} · ${s.life.merit} school spirit · ${s.life.done.length} projects` : "A fresh school year", formatAllTime: (r) => `${r.merit || 0} school spirit · ${r.friendships || 0} friends · ${r.projects || 0} projects`, saveDetails: "Your calendar, classes, friendships, garden, projects, city activities, recipes, album, neighbourhood stories, campus discoveries, shortcuts, weather forecasts, surprise choices, four school years, club teams and budgets, hidden routes, family stories, companions, travel, activity mastery, hidden curiosities, keepsakes, Room 0, goose court verdicts, your paper double, Crumborough, room, backpack, wardrobe purchases and equipped outfit travel together. Time stops while away.", resetDescription: "Clear this school-life story. Signed-in account bests remain.", resetScope: () => saves.uid ? "Bellwether High story in my account" : "Bellwether High guest story on this device", resetContext: () => "Only this game resets. Account bests, audio preferences and other games remain.", hasActiveRun: () => inGame, beforeNavigate: async () => {
      checkpoint();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "bellwether-high", title: "Bellwether High", hostingPath: "/bellwether-high/" }], loadSummary: () => saves.auth.leaderboardSummary(), loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.life ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $("save-status").textContent = "Account saves unavailable · session only";
    } else {
      apply(guestSeed);
      $("save-status").textContent = invalidGuest ? "Newer save preserved · session only" : "Device saves · account service unavailable";
    }
    sync();
  }
}
function showFeedback(message, ok = true, delta = [], label = "", unchanged = false) {
  const box = $("panel-feedback");
  box.hidden = false;
  box.classList.toggle("is-error", !ok);
  box.innerHTML = `<div class="feedback-heading"><strong>${ok ? "✓ " + (label || "What happened") : "Couldn’t do that" + (label ? " · " + label : "")}</strong><button data-action="feedback-dismiss" aria-label="Dismiss result">✕</button></div><p>${ui.esc(message)}</p>${delta.length ? `<ul class="outcome-changes">${delta.map((d) => `<li class="${d.positive ? "gain" : "cost"}">${ui.esc(d.label)} <b>${ui.esc(d.value)}</b></li>`).join("")}</ul>` : unchanged ? "<small>No resources, time or progress changed.</small>" : ""}${guide.current(life) ? `<div class="guide-next"><small>Guide ${guide.step(life)}/8 · ${guide.current(life).title}</small><button class="action" data-action="guide-continue">Continue guide ↗</button></div>` : ""}`;
  box.scrollTop = 0;
}
function notify(message, kind = "success") {
  if (!message) return;
  if ($("panel").open) {
    showFeedback(message, kind !== "error");
    queuedSound = kind;
    return;
  }
  $("toast").textContent = message;
  $("toast").hidden = false;
  toastClock = 6;
  queuedSound = kind;
}
function result(r, refresh = true, category = null, track = true) {
  const before = panelBefore, changed = !before || JSON.stringify(before) !== JSON.stringify(life), delta = $("panel").open ? changes(before, life) : [], learned = r.ok && guide.observe(life, before, actionContext);
  const message = r.msg + (r.ok ? direction.unlocks(before, life).map((n) => " " + n).join("") : "");
  if ($("panel").open) {
    showFeedback(message, r.ok, delta, ui.esc(actionLabel), !changed);
    queuedSound = r.kind;
  } else notify(message, r.kind);
  if (r.ok && changed) {
    if (questPin && journal.findQuest(life, questPin)?.done) {
      questPin = "";
      journal.writePin(localStorage, questOwner, life, "");
    }
    if (life.done.includes(focusProject)) focusProject = "";
    checkpoint();
    if (track) analytics.track("school_progress", { action: category || (panelKind === "garden" ? "garden" : panelKind === "dialogue" ? "friendship" : "activity") });
  } else if (learned) void persist();
  panelBefore = life ? structuredClone(life) : null;
  if (refresh) refreshPanel();
  sync();
  return r;
}
const localKinds = ["activity", "garden", "park", "field-area", "board", "shop", "canal", "mystery"];
function modal(title, kicker, body, kind) {
  if (!kind.endsWith("-result")) $("panel-feedback").hidden = true;
  actionLabel = "";
  actionContext = {};
  panelBefore = life ? structuredClone(life) : null;
  if (life) body = guideUI.tip(life, kind, panelTab) + body;
  if (life && localKinds.includes(kind)) body = sagaUI.local(life) + weatherUI.local(life) + body;
  suspend();
  path = [];
  if (!$("panel").open) {
    priorFocus = document.activeElement;
    $("panel").showModal();
  }
  panelKind = kind;
  mini = null;
  $("panel-title").textContent = title;
  $("panel-kicker").textContent = kicker;
  $("panel-body").innerHTML = body;
  $("panel-body").scrollTop = 0;
  $("close-panel").focus();
  sync();
}
function closePanel() {
  if (!$("panel").open) return;
  const message = !$("panel-feedback").hidden ? $("panel-feedback").querySelector("p")?.textContent : null;
  mini = null;
  $("panel").close();
  panelKind = null;
  clearInput();
  if (message && inGame) notify(message, queuedSound || "talk");
  if (priorFocus?.isConnected) priorFocus.focus({ preventScroll: true });
  sync();
}
function open(kind) {
  const s = life || rules.newLife(look);
  if (["quests", "planner", "bag", "friends", "map", "calendar", "weather", "saga", "curios", "oddities"].includes(kind) && !inGame) return;
  switch (kind) {
    case "oddities":
      modal("Unexpected affairs", "THREE VERY UNOFFICIAL EXTRACURRICULARS", oddUI.journal(s), "oddities");
      break;
    case "curios":
      modal("Small wonders", "CURIOSITIES · LOST & FOUND", curioUI.journal(s), "curios");
      break;
    case "saga":
      modal("A bigger little life", "FOUR YEARS · A WHOLE WORLD", sagaUI.view(s, sagaTab, sagaClub), "saga");
      break;
    case "weather":
      modal("Whatever the day brings", "FORECAST & LITTLE SURPRISES", weatherUI.view(s), "weather");
      break;
    case "quests":
      modal("Your quest book", "ONE QUEST AT A TIME", questUI.book(s, questPin, questTab), "quests");
      break;
    case "planner":
      modal("Your planner", "THINGS WORTH MAKING TIME FOR", ui.planner(s, panelTab, townTab, focusProject), "planner");
      break;
    case "bag":
      modal("A pocketful of possibilities", "YOUR BACKPACK", ui.bag(s), "bag");
      break;
    case "friends":
      modal("Your people", "A SMALL CITY OF BIG PERSONALITIES", ui.friends(s), "friends");
      break;
    case "calendar":
      modal("Days to look forward to", "THE SCHOOL YEAR", sagaUI.brief(s) + sagaUI.inviteCard(s) + ui.calendar(s), "calendar");
      break;
    case "map":
      mapTab = s.room ? "area" : "campus";
      showMap();
      break;
    case "settings":
      analytics.track("feature_used", { feature: "settings" });
      modal("Settle in", "SOUND & SETTINGS", ui.settings(sound), "settings");
      break;
    case "guide":
      modal("Your first-day guide", "ONE SMALL STEP AT A TIME", life ? guideUI.view(s) : guideUI.welcome(), "guide");
      break;
    case "help":
      modal("Find your own rhythm", "WELCOME TO BELLWETHER", ui.help(), "help");
      break;
    case "pause":
      paused = true;
      checkpoint();
      modal("The world can wait.", "A LITTLE BREATHER", `<p class="lede">${GOSSIP[((s.day || 1) - 1) % 7]}</p><button class="primary" data-action="resume">Back to your day <span>→</span></button><div class="grid" style="margin-top:15px">${[["help", "How to play"], ["settings", "Sound & settings"], ["planner", "Your planner"], ["calendar", "Calendar"]].map(([id, label]) => `<button class="action" data-action="open" data-id="${id}">${label}</button>`).join("")}</div><div class="row"><button class="action" data-action="title">Save & title screen</button><button class="action" data-action="rankings">School spirit rankings</button></div>`, "pause");
      break;
  }
}
function refreshPanel() {
  if (!$("panel").open) return;
  const scroll = $("panel-body").scrollTop, focus = document.activeElement, inside = $("panel-body").contains(focus), data = focus?.dataset ? { ...focus.dataset } : null;
  let html;
  if (panelKind === "wardrobe") html = wardrobeView(life, fitting);
  if (panelKind === "quests") html = questUI.book(life, questPin, questTab);
  if (panelKind === "dialogue") html = ui.dialogue(life, dialogueId);
  if (panelKind === "guide") html = guideUI.view(life);
  if (panelKind === "calendar") html = sagaUI.brief(life) + sagaUI.inviteCard(life) + ui.calendar(life);
  if (panelKind === "oddities") html = oddUI.journal(life);
  if (panelKind === "oddity") html = oddUI.object(life, oddId);
  if (panelKind === "curios") html = curioUI.journal(life);
  if (panelKind === "curio") html = curioUI.object(life, curioId, curioNotes);
  if (panelKind === "saga") html = sagaUI.view(life, sagaTab, sagaClub);
  if (panelKind === "saga-spot" && sagaSpot) html = sagaUI.spot(life, sagaSpot);
  if (panelKind === "saga-challenge") html = sagaUI.challenge(life, dialogueId, sagaPracticeClub);
  if (panelKind === "weather") html = weatherUI.view(life);
  if (panelKind === "field-area") html = fieldUI.areaView(life, dialogueId);
  if (panelKind === "discovery") html = fieldUI.secretView(life, dialogueId);
  if (panelKind === "mystery") html = schoolUI.mysteryView(life, dialogueId) + cityUI.localOptions(life);
  if (panelKind === "board") html = boardBody();
  if (panelKind === "planner") html = ui.planner(life, panelTab, townTab, focusProject);
  if (panelKind === "bag") html = ui.bag(life);
  if (panelKind === "shop") html = ui.bag(life, true);
  if (panelKind === "garden") html = ui.gardenView(life);
  if (panelKind === "activity") html = ui.activities(life);
  if (panelKind === "settings") html = ui.settings(sound);
  if (html !== void 0) {
    html = guideUI.tip(life, panelKind, panelTab) + html;
    if (localKinds.includes(panelKind)) html = sagaUI.local(life) + weatherUI.local(life) + html;
    $("panel-body").innerHTML = html;
    $("panel-body").scrollTop = scroll;
    if (data?.action && inside) {
      const candidate = [...$("panel-body").querySelectorAll("[data-action]")].find((b) => Object.entries(data).every(([k, v]) => b.dataset[k] === v) && !b.disabled);
      (candidate || (!$("panel-feedback").hidden ? $("panel-feedback") : $("close-panel"))).focus({ preventScroll: true });
    }
    if (panelKind === "wardrobe") drawWardrobe($("panel-body"), life, fitting);
  }
}
function showWardrobe() {
  if (!clothes.canChange(life)) {
    notify("Walk up to your home wardrobe or a clothing-shop fitting room.", "talk");
    return;
  }
  const shop = clothes.currentShop(life);
  fitting = { shop, slot: "outfit", selected: life.wardrobe.outfit, mode: shop ? "shop" : "owned", direction: "down" };
  modal(shop ? clothes.SHOP_SPOTS[shop].name : "Your wardrobe", shop ? clothes.SHOP_SPOTS[shop].tag : "A LITTLE MORE YOU", wardrobeView(life, fitting), "wardrobe");
  drawWardrobe($("panel-body"), life, fitting);
}
function showActivities() {
  if (life.room === "shop") modal("Bits & Bobs", "VERY REASONABLE RETAIL THERAPY", ui.bag(life, true), "shop");
  else modal(place(life.room).name, place(life.room).subtitle || "MAKE A LITTLE TIME", ui.activities(life), "activity");
}
function showFriend(id, message) {
  dialogueId = id;
  const n = CAST.find((n2) => n2.id === id);
  modal(n.name, "SOMEONE WORTH KNOWING", ui.dialogue(life, id, message), "dialogue");
}
function boardBody() {
  const r = rules.request(life);
  return oddUI.link() + curioUI.link() + '<p class="notice">' + curios.rumour(life) + '</p><button class="action" data-action="open" data-id="saga">Your four-year story, clubs & weekend world</button><button class="action" data-action="open" data-id="weather">Forecast & little surprises</button>' + (city.todayFestival(life) ? cityUI.festivalCard(life, city.todayFestival(life)) : "") + '<button class="action" data-action="field-notebook">Explore the new campus grounds</button><button class="action" data-action="town-open" data-id="outings">City activities & neighbourhood stories</button>' + schoolUI.incidentCard(life) + `<p class="lede">${GOSSIP[(life.day - 1) % 7]}</p><div class="card"><span class="tag">TODAY’S FAVOUR · ${CAST.find((n) => n.id === r.who).name}</span><h3>One ${ITEMS[r.item].name.toLowerCase()}</h3><p>${r.text}</p><p>Reward: $${r.reward}. In your backpack: ${life.inventory[r.item]}.</p><button class="action" data-action="deliver" ${life.daily.includes("request") ? "disabled" : ""}>${life.daily.includes("request") ? "Delivered ✓" : "Deliver the item"}</button></div><div class="row"><button class="action" data-action="open" data-id="planner">Longer-term projects</button><button class="action" data-action="open" data-id="calendar">This term’s calendar</button></div>`;
}
function interact() {
  if (!active() || mini) return;
  near = nearest(life, npcs);
  if (!near) {
    notify("Walk a little closer to a door, classmate or noticeboard.", "talk");
    return;
  }
  if (near.type === "wardrobe") {
    showWardrobe();
    return;
  }
  if (near.type === "scenery") {
    sceneryObject = near.object;
    modal(near.name, "A LITTLE LIFE IN THE CITY", objectView(sceneryObject), "scenery");
    return;
  }
  if (near.type === "oddity") {
    oddId = near.odd;
    modal(near.name, "AN UNEXPECTED AFFAIR", oddUI.object(life, oddId), "oddity");
    return;
  }
  if (near.type === "curiosity") {
    curioId = near.curio;
    curioNotes = [];
    modal(near.name, "A LITTLE OFF THE MAIN PATH", curioUI.object(life, curioId), "curio");
    return;
  }
  if (near.type === "saga") {
    if (near.action === "union") {
      relocate(saga.enterUnion(life));
      return;
    }
    if (near.action === "hidden") {
      relocate(saga.enterHidden(life));
      return;
    }
    sagaSpot = near;
    modal(near.name, saga.ZONES[life.room]?.name || "A BIGGER LIFE", sagaUI.spot(life, near), "saga-spot");
    return;
  }
  if (near.type === "door") {
    result(rules.enter(life, near.id), false);
    renderer.camera = { x: 320, y: 245 };
    path = [];
    return;
  }
  if (near.type === "exit") {
    result(rules.leave(life), false);
    renderer.camera = { x: life.x, y: life.y - 45 };
    path = [];
    return;
  }
  if (near.type === "npc") {
    showFriend(near.id);
    return;
  }
  if (near.type === "activity") {
    showActivities();
    return;
  }
  if (near.type === "sleep") {
    sleepPrompt();
    return;
  }
  if (near.type === "board") {
    modal("The noticeboard", "ODD JOBS & GOOD INTENTIONS", boardBody(), "board");
    return;
  }
  if (near.type === "explore") {
    dialogueId = near.id;
    modal(field.AREAS[near.id].name, "BEYOND THE MAIN PATH", fieldUI.areaView(life, near.id), "field-area");
    return;
  }
  if (near.type === "discovery") {
    dialogueId = near.id;
    modal(life.exploration.clues.includes(near.id) ? field.SECRETS[near.id].name : "A little curiosity", "LOOK A LITTLE CLOSER", fieldUI.secretView(life, near.id), "discovery");
    return;
  }
  if (near.type === "trailgate") {
    const id = Object.keys(field.SHORTCUTS).find((k) => field.SHORTCUTS[k].gate === near.id);
    modal(field.SHORTCUTS[id].name, "A FAMILIAR WAY THROUGH", `<p class="lede">A passage you discovered. Ten quiet minutes to the other side.</p><button class="primary" data-action="explore-shortcut" data-id="${id}">Take the shortcut</button>`, "field-gate");
    return;
  }
  if (near.type === "secret") {
    dialogueId = near.id;
    modal(campus.SECRETS[near.id].name, "A CITY WITH SECRETS", schoolUI.mysteryView(life, near.id) + cityUI.localOptions(life), "mystery");
    return;
  }
  if (near.type === "garden") {
    modal("A little growing room", "COMMUNITY GARDEN", ui.gardenView(life), "garden");
    return;
  }
  if (near.type === "park") {
    modal("Nothing urgent. Just this.", "WILLOW PARK", `<p class="lede">The trees have never heard of a grade point average. You like that about them.</p><button class="primary" data-action="activity" data-id="rest">Rest on a bench · 30 min <span>+22 energy</span></button>${schoolUI.localStories(life)}${life.school.secrets.includes("tunnel") ? '<button class="action" data-action="passage">Take the library passage</button>' : ""}${cityUI.localOptions(life)}`, "park");
    return;
  }
  if (near.type === "fish") {
    modal("A little room by the water", "THE CANAL", `<p class="lede">The city has a quieter side. It comes with ducks.</p><button class="primary" data-action="mini" data-id="fish">Go fishing · 30 min <span>→</span></button>${cityUI.localOptions(life)}`, "canal");
    return;
  }
  if (near.type === "goose") {
    modal("An audience with the principal.", "ACTING PRINCIPAL. SELF-APPOINTED.", '<p class="lede">“HONK.”</p><p class="notice">The goose presents an unsigned memo demanding radish greens. It appears to be on official letterhead.</p><button class="primary" data-action="goose">Offer one radish <span>+15 mood</span></button>', "goose");
    return;
  }
  if (near.type === "bus") {
    modal("Take the scenic shortcut", "BELLWETHER CITY TRANSIT", '<p class="lede">A twenty-minute ride between campus and Old Town. The driver calls everyone “professor.”</p><button class="primary" data-action="activity" data-id="bus">Ride the bus · ' + (life.oddities.court.verdict ? "free with your goose pass" : "$2") + ' <span>→</span></button><button class="action" data-action="saga-tab" data-id="trips">Weekend destinations & competitions</button>', "bus");
  }
}
function navigate(id) {
  if (typeof id === "string" && life.room === id) {
    const p2 = roomSpots(life.room).find((p3) => p3.id === "activity");
    if (p2) {
      path = route(life, p2, life.room);
      closePanel();
      paused = false;
      notify("Follow the route, then press E to interact.", "talk");
      return;
    }
  }
  if (saga.ZONES[life.room]) {
    open("map");
    notify("Follow the local exit or transit signs back to campus, then use the route again.", "talk");
    return;
  }
  if (life.room) {
    rules.leave(life);
    renderer.camera = { x: life.x, y: life.y - 45 };
  }
  const p = typeof id === "string" ? mapPlaces(life).find((p2) => p2.id === id) || place(id) : id;
  if (!p) return;
  path = route(life, p);
  if (!path.length && Math.hypot(life.x - p.x, life.y - p.y) > 55) {
    notify("That path is blocked. Try a nearby open space.", "error");
    return;
  }
  closePanel();
  paused = false;
  notify(`Walking to ${p.name || "your destination"}. Move to cancel.`, "talk");
  sync();
}
function relocate(r) {
  result(r, false, "activity");
  if (r.ok) {
    closePanel();
    path = [];
    near = null;
    paused = false;
    renderer.camera = { x: life.x, y: life.y - 45 };
    sync();
  }
}
function walkSaga(id) {
  const p = saga.ZONES[life.room]?.spots.find((p2) => p2.id === id);
  if (!p) return;
  path = route(life, p, life.room);
  if (!path.length) {
    if (Math.hypot(life.x - p.x, life.y - p.y) < 85) {
      closePanel();
      paused = false;
      near = p;
      sync();
      notify(`You are at ${p.name}. Press E or use the interact button.`, "talk");
    } else notify("Walk a little closer to this spot.", "talk");
    return;
  }
  closePanel();
  paused = false;
  notify(`Walking to ${p.name}.`, "talk");
}
function sleepPrompt() {
  modal("Tomorrow is a fresh page.", "YOUR BED, A FAITHFUL FRIEND", `<p class="lede">${life.minute < 1080 ? "An early night? Perfectly valid. There is no trophy for being tired." : "You did enough today. Let the rest wait."}</p><p class="notice">Watered crops grow overnight. You wake at 7:30 am with restored energy. The calendar moves forward one day.</p>${directionUI.sleepNotes(life)}<button class="primary" data-action="sleep-now">Sleep until morning <span>☾</span></button>`, "sleep");
}
function newDay(forced = false) {
  checkpoint();
  const before = structuredClone(life), report = rules.sleep(life, forced), learned = guide.observe(life, before);
  showMorning(report, forced);
  if (learned && life.tutorial === 9) {
    $("panel-body").insertAdjacentHTML("afterbegin", '<div class="guide-card"><span class="tag">FIRST-DAY GUIDE COMPLETE</span><h3>You know how to build a day.</h3><p>Keep a friendship growing and work toward your first project. Clubs, surprises and four school years are waiting.</p><button class="action" data-action="guide-open">What can I try next?</button></div>');
  }
}
function showMorning(report, forced = false, away = false) {
  observedWeather = rules.weather(life);
  checkpoint();
  resetNPCs();
  renderer.camera = saga.ZONES[life.room] ? { x: life.x, y: life.y - 45 } : { x: 320, y: 245 };
  analytics.track("school_progress", { action: "day" });
  let body = weatherUI.brief(life) + `<p class="lede">${away ? "A quiet morning away from home. The guest bunk is warm, and there is a whole day ahead." : forced ? "You ran out of midnight. A kind bus driver got you home. You wake a little late and a little tired." : "A new day. The kettle is on. Your story is still yours."}</p><div class="stat-line"><span class="pill">${rules.date(life).season} ${rules.date(life).day}</span><span class="pill">${rules.date(life).weekday}</span><span class="pill">${atmosphere.watersGarden(life) ? "The garden will get a drink today" : atmosphere.CONDITIONS[rules.weather(life)].name}</span></div>`;
  if (report.news?.length) body += `<div class="notice"><b>THE MORNING NEWS</b>${report.news.map((n) => `<p>${ui.esc(n)}</p>`).join("")}</div>`;
  const festival = city.todayFestival(life);
  if (festival) body += `<h3>Something to look forward to today</h3>${cityUI.festivalCard(life, festival)}`;
  if (report.term) {
    analytics.end("completed", life.merit);
    body += `<div class="report"><span class="eyebrow">YOUR END-OF-TERM REPORT</span><div class="grade">${report.term.letter}</div><p>${report.term.grade}% rounded learning average<br>${report.term.friends} friends · ${report.term.projects} completed projects<br>${report.term.merit} school spirit earned</p><p>There are many ways to have a good term. Thank you for showing up.</p></div>`;
  }
  body += directionUI.morning(life);
  body += '<button class="primary" style="margin-top:18px" data-action="wake">Let’s see what today brings <span>→</span></button>';
  modal(report.term ? "A term to remember." : "Good morning, Bellwether.", "ONE DAY AT A TIME", body, report.term ? "term" : "morning");
  notify("Progress saved. The garden has had a little time to grow.", "milestone");
}
function showAdventure(id, club = "") {
  if (!saga.CHALLENGES[id]) return;
  dialogueId = id;
  sagaPracticeClub = club;
  modal(saga.CHALLENGES[id].name, "PLAY · MASTER · COMPETE", sagaUI.challenge(life, id, club), "saga-challenge");
}
function beginAdventure(id, mode, club) {
  const r = saga.beginChallenge(life, id, mode, club);
  if (!r.ok) {
    result(r, false);
    return;
  }
  checkpoint();
  paused = false;
  modal(saga.CHALLENGES[id].name, mode === "rehearsal" ? "FREE REHEARSAL" : "YOUR MOMENT", adventureMarkup(id, mode), "adventure");
  mini = { kind: id, ticket: r.ticket, adventure: new AdventureGame(id, { seed: atmosphere.hash(life.atmosphere.seed, life.day, 17), gear: life.saga.trips.games[id].gear, look: life.look, wardrobe: life.wardrobe, companion: life.saga.social.companion !== "none" }) };
  drawAdventure(mini.adventure);
  sync();
}
function adventureInput(action) {
  if (!active() || !mini?.adventure) return;
  const hit = mini.adventure.input(action);
  if (hit !== null) sound.play(hit ? "success" : "talk");
  drawAdventure(mini.adventure);
  if (mini.adventure.done) finishAdventure();
}
function finishAdventure() {
  if (!mini?.adventure?.done) return;
  const { adventure, ticket } = mini;
  mini = null;
  const r = saga.finishChallenge(life, ticket, adventure.quality);
  result(r, false, "activity");
  modal("A little better. A little braver.", "ACTIVITY COMPLETE", `<p class="lede">${ui.esc(r.msg)}</p><div class="row"><button class="action" data-action="saga-challenge" data-id="${ticket.id}" data-club="${ticket.club}">Rehearse / play again</button><button class="action" data-action="saga-tab" data-id="trips">Mastery & next adventures</button><button class="action" data-action="close">Back to your day</button></div>`, "adventure-result");
}
function practiceIntro(kind) {
  const p = campus.PRACTICES[kind];
  if (!p) return;
  modal(p.name, "MAKE TIME TO PLAY", `<p class="lede">${p.desc}</p><p class="notice">${p.time} in-game minutes · ${kind === "band" && campus.ending(life, "ash", 1) ? 6 : p.energy} energy. Closing the activity early spends these resources. The clock pauses if you leave the window. Equipment makes timing more forgiving.</p><button class="primary" data-action="practice-start" data-id="${kind}">Begin <span>→</span></button>`, "practice-intro");
}
function beginPractice(kind) {
  const r = campus.beginPractice(life, kind);
  result(r, false);
  if (!r.ok) return;
  const p = campus.PRACTICES[kind];
  modal(p.name, "YOUR MOMENT", practiceMarkup(kind), "practice");
  mini = { kind, practice: new Practice(kind, { gear: life.school.skills[kind].gear, level: campus.level(life, kind), day: life.day }) };
}
function finishPractice() {
  if (!mini?.practice?.done) return;
  const { kind, practice } = mini;
  mini = null;
  const r = campus.finishPractice(life, kind, practice.quality);
  result(r, false);
  modal("A little better every time.", "ACTIVITY COMPLETE", `<p class="lede">${ui.esc(r.msg)}</p><div class="row"><button class="action" data-action="practice" data-id="${kind}">Play again</button><button class="action" data-action="close">Back to your day</button></div>`, "practice-result");
}
function practiceInput(lane) {
  if (!active() || !mini?.practice) return;
  const hit = mini.practice.input(lane);
  sound.play(hit ? "success" : "talk");
}
function pastimeIntro(id) {
  const kind = id === "memory" ? "memory" : "photo", p = city.PASTIMES[kind], photo = city.PHOTOS[id], reason = city.pastimeReason(life, kind, kind === "photo" ? id : "");
  if (kind === "photo" && !photo) return;
  modal(photo?.name || p.name, "A DIFFERENT LITTLE CHALLENGE", `<p class="lede">${p.desc}</p><p class="notice">${p.time} minutes · ${p.energy} energy. ${reason || "Ready when you are. Leaving early earns no reward."}</p><div class="row"><button class="action primary-action" data-action="pastime-start" data-id="${id}" ${reason ? "disabled" : ""}>Begin ${kind === "photo" ? "photograph" : "desk shift"}</button><button class="action" data-action="route" data-id="${photo?.place || "library"}">Find the spot</button></div>`, "pastime-intro");
}
function beginPastime(id) {
  const kind = id === "memory" ? "memory" : "photo", r = city.beginPastime(life, kind, kind === "photo" ? id : "");
  if (!r.ok) {
    result(r, false);
    return;
  }
  checkpoint();
  paused = false;
  modal(city.PHOTOS[id]?.name || city.PASTIMES[kind].name, "YOUR LITTLE MOMENT", pastimeMarkup(kind), "pastime");
  mini = { kind, pastime: new Pastime(kind, { day: life.day, subject: city.PHOTOS[id]?.subject }), ticket: r.ticket };
  drawPastime(mini.pastime);
}
function pastimeInput(action) {
  if (!active() || !mini?.pastime) return;
  const hit = mini.pastime.input(action);
  if (hit !== null) sound.play(hit ? "success" : "talk");
  drawPastime(mini.pastime);
}
function finishPastime() {
  if (!mini?.pastime?.done) return;
  const { pastime, ticket } = mini;
  mini = null;
  const r = city.finishPastime(life, ticket, pastime.quality);
  result(r, false);
  modal("A little moment, kept.", "ACTIVITY COMPLETE", `<p class="lede">${ui.esc(r.msg)}</p>${ticket.kind === "photo" && life.leisure.photos.includes(ticket.id) ? `<img class="result-photo" src="${photoThumbnail(city.PHOTOS[ticket.id].subject)}" alt="${city.PHOTOS[ticket.id].name}">` : ""}<div class="row"><button class="action" data-action="town-open" data-id="${ticket.kind === "photo" ? "album" : "outings"}">${ticket.kind === "photo" ? "Open your album" : "More things to do"}</button><button class="action" data-action="close">Back to your day</button></div>`, "pastime-result");
}
function townResult(title, r, tab = "outings", category = "activity") {
  result(r, false, category);
  if (r.ok) modal(title, "A LITTLE MORE LIFE", `<p class="lede">${ui.esc(r.msg)}</p><div class="row"><button class="action" data-action="town-open" data-id="${tab}">Back to city life</button><button class="action" data-action="close">Back to your day</button></div>`, "town-result");
}
function startMini(kind) {
  if (kind === "fish" && life.room) return;
  if (kind === "basket" && life.room !== "gym") return;
  if (kind === "arcade" && life.room !== "arcade") return;
  const names = { fish: "A little patience.", basket: "Find your moment.", arcade: "Pixel Panic." };
  modal(names[kind], kind === "fish" ? "CANAL FISHING" : kind === "basket" ? "SHOOT YOUR SHOT" : "SIDE QUEST ARCADE", `<p class="lede">${kind === "fish" ? "The water is quiet. Your float has opinions." : kind === "basket" ? "Breathe. Set your feet. Trust the arc." : "One button. One perfect moment."}</p><p class="notice">Press Space or tap the button when the white marker is in the green zone. ${kind === "fish" ? "30 minutes, 4 energy." : kind === "basket" ? "20 minutes, 8 energy." : "20 minutes, $2 and 4 energy."}</p><div class="minigame"><div class="timing-track"><div class="timing-zone"></div><i id="timing-pointer" class="timing-pointer"></i></div><button class="primary" data-action="mini-stop">${kind === "fish" ? "Reel it in" : kind === "basket" ? "Take the shot" : "Hit it!"} <span>Space</span></button></div>`, "mini");
  mini = { kind, started: performance.now(), position: 0 };
}
function stopMini() {
  if (!mini) return;
  const { kind, position } = mini;
  mini = null;
  const r = rules.miniResult(life, kind, position >= 0.38 && position <= 0.62);
  result(r, false, "activity");
  modal(r.kind === "milestone" ? "That felt good." : "There is always another go.", "A SMALL MOMENT", `<p class="lede">${ui.esc(r.msg)}</p><div class="row"><button class="action" data-action="mini" data-id="${kind}">Try again</button><button class="action primary-action" data-action="close">Back to your day</button></div>`, "mini-result");
}
function start(resume = false) {
  if (identityLoading || resetting) return;
  if (!resume && life) {
    modal("A fresh school year?", "YOUR CURRENT STORY IS SAFE", `<p class="lede">Your current story will be replaced on this save slot. Your signed-in bests and sound preferences stay.</p><div class="row"><button class="action" data-action="close">Keep my story</button><button class="action" data-action="new-confirm">Start a new story</button></div>`, "new-confirm");
    return;
  }
  if (!resume) {
    questPin = "";
    mapTarget = null;
    focusProject = "";
    life = rules.newLife(look);
    journal.writePin(localStorage, questOwner, life, "");
    guide.begin(life);
    guideWalk = 0;
    progress.life = life;
    analytics.start("school-life");
    checkpoint();
  }
  inGame = true;
  observedWeather = rules.weather(life);
  paused = false;
  closePanel();
  ensureWalkable(life);
  resetNPCs();
  traffic.reset(life.room ? npcs : [life, ...npcs]);
  renderer.camera = { x: life.x, y: life.y - 45 };
  sound.gate(true);
  void sound.unlock();
  sync();
  if (!resume) modal("Welcome, new kid.", "YOUR FIRST DAY AT BELLWETHER", guideUI.welcome(), "guide-welcome");
}
function sync() {
  const s = life || rules.newLife(look);
  $("panel-hint").textContent = mini?.practice || mini?.pastime || mini?.adventure ? "Activity running · leave the window to pause." : "Take your time. The clock is paused.";
  sound.gate((active() || performance.now() < audioPreviewUntil || performance.now() < curioAudioUntil && panelKind === "curio" || !inGame && !$("panel").open) && foreground() && !platformPaused && !identityLoading, s.minute > 1130);
  $("welcome").hidden = inGame;
  for (const id of ["hud", "dock", "location", "bottom-hint", "objective", "area-minimap"]) $(id).hidden = !inGame;
  $("touch").hidden = !inGame || !matchMedia("(pointer:coarse)").matches;
  $("interact").hidden = !inGame || !near || $("panel").open || paused || platformPaused;
  $("continue").hidden = !life;
  $("continue").disabled = identityLoading;
  $("start").disabled = identityLoading;
  $("load-status").textContent = identityLoading ? "Opening your school planner…" : invalidGuest ? "Newer save preserved. Play here is session only." : "Make a little room for everyday magic.";
  $("weather-icon").innerHTML = ui.icon(s.minute >= 1140 && rules.weather(s) === "sun" ? "moon" : rules.weather(s));
  $("weather-icon").title = `${atmosphere.CONDITIONS[rules.weather(s)].name} · Forecast & surprises (V)`;
  $("weather-icon").setAttribute("aria-label", $("weather-icon").title);
  $("weather-icon").classList.toggle("has-surprise", atmosphere.available(s).length > 0);
  $("season-date").textContent = `${rules.date(s).season.toUpperCase()} ${rules.date(s).day} · ${saga.yearName(s).toUpperCase()}`;
  $("time").textContent = rules.clock(s.minute);
  $("weekday").textContent = rules.date(s).weekday;
  $("energy-number").textContent = Math.floor(s.energy);
  $("hunger-number").textContent = Math.floor(s.hunger);
  $("energy-bar").style.width = s.energy + "%";
  $("hunger-bar").style.width = s.hunger + "%";
  $("money").innerHTML = ui.icon("coin") + "$" + s.cash;
  $("location-name").textContent = s.room ? place(s.room).name : district(s.x, s.y);
  $("location-sub").textContent = saga.ZONES[s.room] ? saga.ZONES[s.room].outdoor ? "EXPLORING" : "DISCOVERING" : s.room ? "INSIDE" : "OUT & ABOUT";
  $("location-icon").innerHTML = ui.icon(s.room ? place(s.room).icon : "leaf");
  if (near) $("interaction-name").textContent = near.type === "npc" ? "Talk to " + near.name : near.name;
  const guided = guide.current(s), q = journal.selectedQuest(s, questPin), goal = guided ? { title: guided.title, text: guided.text, id: null } : objective(s);
  $("objective-label").textContent = guided ? `FIRST-DAY GUIDE · ${guide.step(s)}/8` : mapTarget ? "MAP DESTINATION" : "TRACKED QUEST";
  $("guide-button").textContent = guided ? "Guide details / pause" : guide.pausedStep(s) ? "Resume the first-day guide" : "Learn the basics";
  $("objective-title").textContent = guided ? goal.title : mapTarget ? goal.title : q?.title || goal.title;
  $("objective-step").textContent = guided ? "" : goal.title;
  $("objective-text").textContent = guided ? goal.text : (goal.title === q?.title ? "" : goal.title + ". ") + goal.text;
  $("objective-route").dataset.id = goal.id || "";
  $("objective-route").textContent = guided ? guided.action + " ↗" : goal.label + " ↗";
  $("quest-progress").hidden = !!guided || !!mapTarget || !q;
  if (q) {
    const count = q.steps.filter((t) => t.done).length, percent = Math.round((q.progress ?? count / q.steps.length) * 100);
    $("quest-progress-text").textContent = `${percent}% · ${count}/${q.steps.length} steps${q.ready ? " · reward ready" : ""}`;
    $("quest-progress-fill").style.width = percent + "%";
  }
  $("clear-map-pin").hidden = !mapTarget;
  const navTask = guided ? guideTask(s) : goal;
  navPoint = navigation.waypoint(s, navTask, npcs);
  navPath = findNav(s, navPoint);
  $("objective-nav").hidden = !navPoint;
  $("objective-arrow").style.transform = `rotate(${navPath.bearing || 0}deg)`;
  if (navPoint) {
    $("objective-nav-text").textContent = navPoint.arrived ? `${goal.waiting ? "Waiting" : navPoint.verb} · ${navPoint.name}` : `${navPoint.name} · ${Math.ceil(navPoint.distance / 16)} paces`;
    $("objective-nav").title = navPoint.note;
    if (!guided) $("objective-route").textContent = navPoint.arrived ? goal.waiting ? "See timing & requirements →" : "Next step · E / open →" : navPath.reachable ? "Walk to next step →" : "Open directions →";
  }
  if (inGame) {
    $("minimap-name").textContent = atlas.areaName(s);
    atlas.drawArea($("minimap-canvas"), s, renderer, npcs, navPoint, navPath.points);
  }
}
function objective(s) {
  if (mapTarget) {
    if (mapTarget.regional && s.room === mapTarget.target.room) return { action: "open", id: "map", title: mapTarget.title, text: "You have arrived. Explore the area map, or resume your tracked quest.", label: "Explore this area" };
    return mapTarget;
  }
  return journal.selectedQuest(s, questPin)?.task || direction.recommendations(s, focusProject)[0];
}
function guideTask(s) {
  const n = guide.step(s);
  if (n === 2) {
    const friend = [...npcs].sort((a, b) => Math.hypot(a.x - s.x, a.y - s.y) - Math.hypot(b.x - s.x, b.y - s.y))[0];
    return { action: "find-friend", id: friend?.id };
  }
  if (n === 4) return { action: "route", id: ["library", "home"].includes(s.room) ? s.room : "library" };
  if (n === 6) return { action: "route", id: "garden" };
  if (n === 8) return { action: "quest-location", target: { room: "home", x: 526, y: 220, name: "Your bed" } };
  return null;
}
function pinQuest(id) {
  const q = journal.findQuest(life, id);
  if (!q || q.done) return;
  questPin = id;
  mapTarget = null;
  focusProject = id.startsWith("project:") ? id.slice(8) : "";
  journal.writePin(localStorage, questOwner, life, id);
  if (guide.step(life)) {
    guide.pause(life);
    void persist();
  }
  sync();
}
function goQuest() {
  const t = objective(life), p = navigation.waypoint(life, t, npcs);
  if (!p) {
    followTask(t);
    return;
  }
  if (p.arrived) {
    if (t.waiting) {
      open("quests");
      showFeedback(t.text, true, [], "Before this next step");
      return;
    }
    if (t.action === "saga-tab" && p.room === p.final.room) {
      sagaTab = t.id;
      open("saga");
      return;
    }
    if (t.action === "route" && p.room === p.final.room && t.id === life.room && journal.selectedQuest(life, questPin)?.group === "friends") {
      panelTab = "adventures";
      open("planner");
      return;
    }
    closePanel();
    paused = false;
    interact();
    return;
  }
  const next = route(life, p, life.room);
  if (!next.length) {
    open("map");
    notify("This approach is blocked. Use the marked paths and entrances.", "talk");
    return;
  }
  closePanel();
  paused = false;
  path = next;
  notify(`${p.verb}: ${p.name}. ${p.note} Move to stop walking; your compass stays on.`, "talk");
  sync();
}
function selectWorld(id) {
  if (!atlas.worldNodes(life).some((n) => n.id === id)) return;
  worldSelection = id;
  showMap();
  const detail = $("panel-body").querySelector(".atlas-destination");
  detail?.scrollIntoView({ block: "nearest" });
  detail?.focus({ preventScroll: true });
}
function showMap() {
  const s = life;
  let html = atlas.mapTabs(mapTab);
  if (mapTab === "world") {
    modal("The wider world", "PLACES & CONNECTIONS", html + atlas.worldView(s, worldSelection), "world-map");
    return;
  }
  if (mapTab === "area" && saga.ZONES[s.room]) {
    modal(saga.ZONES[s.room].name, "YOUR LOCAL MAP", html + sagaUI.map(s), "region-map");
    const c = $("region-map").getContext("2d");
    drawZone(c, s, frameTime);
    drawCurios(c, s, frameTime);
    drawOddities(c, s, frameTime);
    c.fillStyle = "#bd6b49";
    c.beginPath();
    c.arc(s.x, s.y, 10, 0, Math.PI * 2);
    c.fill();
    atlas.markTarget($("region-map"), navPoint, 1024, 768);
    return;
  }
  if (mapTab === "area") {
    modal(atlas.areaName(s), "YOUR LOCAL MAP", html + atlas.areaView(s), "area-map");
    atlas.drawArea($("area-map-canvas"), s, renderer, npcs, navPoint, navPath.points);
    return;
  }
  const campus2 = saga.ZONES[s.room] ? { ...s, room: null, x: place(saga.HIDDEN.includes(s.room) || s.room === "lostroom" ? "oldstairs" : s.room === "clubhouse" ? "union" : s.room === "crumborough" ? "vending" : "bus").x, y: place(saga.HIDDEN.includes(s.room) || s.room === "lostroom" ? "oldstairs" : s.room === "clubhouse" ? "union" : s.room === "crumborough" ? "vending" : "bus").y } : s;
  modal("Campus & Old Town", "FIND YOUR BEARINGS", html + (saga.ZONES[s.room] ? '<p class="notice">You are away from campus. The coral marker shows your campus connection; use Area to see your current position.</p>' : "") + ui.mapView(s), "map");
  ui.drawMap($("map-canvas"), campus2, renderer, npcs);
  const target = navigation.taskTarget(s, guide.step(s) ? guideTask(s) : objective(s), npcs);
  let marker = target;
  if (target?.room) {
    marker = place(saga.HIDDEN.includes(target.room) || target.room === "lostroom" ? "oldstairs" : target.room === "clubhouse" ? "union" : target.room === "crumborough" ? "vending" : saga.ZONES[target.room] ? "bus" : target.room);
  }
  atlas.markTarget($("map-canvas"), marker, WORLD.w, WORLD.h);
}
for (const id of ["school-stamp"]) $(id).innerHTML = ui.icon("school");
$("energy-icon").innerHTML = ui.icon("bolt");
$("food-icon").innerHTML = ui.icon("sandwich");
$("calendar-button").innerHTML = ui.icon("calendar");
document.querySelectorAll("[data-icon]").forEach((el) => el.innerHTML = ui.icon(el.dataset.icon));
$("look-picker").innerHTML = "<span>Your look</span>" + ["#dfaa57", "#7ea6a1", "#ce8d9c", "#829ac1", "#b2a16a", "#9c8cb3"].map((c, i) => `<button data-look="${i}" aria-label="Outfit ${i + 1}" aria-pressed="${i === look}" style="background:${c}"></button>`).join("");
$("start").onclick = () => start();
$("continue").onclick = () => start(true);
$("weather-icon").onclick = () => open("weather");
$("calendar-button").onclick = () => open("calendar");
$("interact").onclick = interact;
$("touch-action").onclick = interact;
$("close-panel").onclick = dismiss;
$("panel").addEventListener("cancel", (e) => {
  e.preventDefault();
  dismiss();
});
function dismiss() {
  const wasPause = panelKind === "pause", returnToPause = paused && !wasPause;
  if (wasPause) paused = false;
  closePanel();
  if (returnToPause) open("pause");
}
$("objective-route").onclick = () => {
  if (guide.step(life)) {
    guideGo();
    return;
  }
  goQuest();
};
function followTask(t) {
  if (!t) return;
  paused = false;
  if (t.action === "route") {
    navigate(t.id);
    return;
  }
  if (t.action === "find-friend") {
    navigate(npcs.find((n) => n.id === t.id));
    return;
  }
  if (t.action === "open") {
    open(t.id);
    return;
  }
  if (t.action === "project") {
    const before = structuredClone(life), r = rules.completeProject(life, t.id);
    panelTab = "projects";
    open("planner");
    panelBefore = before;
    actionLabel = t.label;
    result(r, true, "project");
    return;
  }
  if (t.action === "saga-tab") {
    sagaTab = t.id;
    open("saga");
    return;
  }
  if (t.action === "town-open") {
    panelTab = "town";
    townTab = t.id;
  } else panelTab = t.id;
  open("planner");
}
function guideGo() {
  if (!inGame) {
    start(!!life);
    if (panelKind === "guide-welcome") closePanel();
    if (life && !guide.step(life)) {
      guide.begin(life);
      void persist();
    }
    sync();
    return;
  }
  const n = guide.step(life);
  if (!n) return;
  paused = false;
  if (n === 1) {
    closePanel();
    return;
  }
  if (n === 2) {
    if (saga.ZONES[life.room]) {
      open("map");
      notify("Use the transit sign to return to campus, then find a classmate.", "talk");
      return;
    }
    const friend = [...npcs].sort((a, b) => Math.hypot(a.x - life.x, a.y - life.y) - Math.hypot(b.x - life.x, b.y - life.y))[0];
    navigate(friend);
    return;
  }
  if (n === 3) {
    open("bag");
    return;
  }
  if (n === 5) {
    panelTab = "projects";
    open("planner");
    return;
  }
  if (n === 7) {
    open("calendar");
    return;
  }
  const destination = n === 4 ? ["library", "home"].includes(life.room) ? life.room : "library" : n === 6 ? "garden" : "home";
  if (life.room === destination) {
    const target = roomSpots(life.room).find((p) => p.id === (n === 8 ? "bed" : "activity"));
    path = route(life, target, life.room);
    closePanel();
    notify("Follow the route, then press E or tap the interact button.", "talk");
    return;
  }
  navigate(destination);
}
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  if (b.dataset.look !== void 0) {
    look = Number(b.dataset.look);
    document.querySelectorAll("[data-look]").forEach((x) => x.setAttribute("aria-pressed", String(Number(x.dataset.look) === look)));
    return;
  }
  if (b.dataset.open) {
    open(b.dataset.open);
    return;
  }
  const a = b.dataset.action, id = b.dataset.id;
  if (!a || b.disabled) return;
  actionContext = { action: a, id };
  actionLabel = (b.querySelector("strong")?.textContent || b.textContent).trim().slice(0, 90);
  if (life) panelBefore = structuredClone(life);
  if (a === "quest-tab") {
    questTab = id;
    open("quests");
    return;
  }
  if (a === "quest-pin") {
    pinQuest(id);
    open("quests");
    showFeedback("Tracking " + journal.findQuest(life, id).title + ". Your compass now follows its next step.");
    return;
  }
  if (a === "quest-go") {
    pinQuest(id);
    goQuest();
    return;
  }
  if (a === "map-tab") {
    mapTab = id;
    showMap();
    return;
  }
  if (a === "world-select") {
    selectWorld(id);
    return;
  }
  if (a === "clear-map-pin") {
    mapTarget = null;
    sync();
    return;
  }
  if (a === "world-route") {
    const node = atlas.worldNodes(life).find((n) => n.id === id);
    if (!node || node.locked) return;
    if (node.here) {
      mapTab = "area";
      showMap();
      return;
    }
    mapTarget = { regional: true, action: "quest-location", title: node.name, text: node.note, label: "Follow route", target: id === "campus" ? { ...place("bus"), room: null } : navigation.placeTarget(id) };
    goQuest();
    return;
  }
  if (a === "map-local") {
    const p = atlas.localMarkers(life)[Number(id)];
    if (p) {
      mapTarget = { action: "quest-location", title: p.name, text: "Follow the gold marker. Press E to interact on arrival.", label: "Follow route", target: { ...p, room: life.room } };
      goQuest();
    }
    return;
  }
  if (a === "clothes-slot") {
    if (!Object.hasOwn(clothes.SLOTS, id)) return;
    fitting.slot = id;
    fitting.selected = life.wardrobe[id];
    refreshPanel();
    return;
  }
  if (a === "clothes-mode") {
    if (!["shop", "owned"].includes(id)) return;
    fitting.mode = id;
    refreshPanel();
    return;
  }
  if (a === "clothes-preview") {
    if (id !== "none" && clothes.clothing(id)?.slot !== fitting.slot) return;
    fitting.selected = id;
    refreshPanel();
    $("panel-feedback").hidden = true;
    const preview = $("panel-body").querySelector(".fitting-preview");
    preview.focus({ preventScroll: true });
    preview.scrollIntoView({ block: "start" });
    return;
  }
  if (a === "clothes-turn") {
    const dirs = ["down", "left", "up", "right"];
    fitting.direction = dirs[(dirs.indexOf(fitting.direction) + 1) % 4];
    refreshPanel();
    return;
  }
  if (a === "clothes-wear") {
    result(clothes.wearClothing(life, fitting.slot, id), true, null, false);
    return;
  }
  if (a === "clothes-buy") {
    result(clothes.buyClothing(life, id), true, "activity");
    return;
  }
  if (a === "clothes-route") {
    const p = id === "boutique" ? { ...clothes.SHOP_SPOTS.boutique } : navigation.placeTarget("threads");
    mapTarget = { action: "quest-location", target: p, title: p.name, text: "Visit the fitting room to browse clothes and accessories.", label: "Go shopping" };
    goQuest();
    return;
  }
  if (a === "scenery-rest") {
    const p = nearbyObjects(life).find((p2) => p2.id === sceneryObject?.id);
    if (!p?.rest) {
      showFeedback("Move closer to a place to sit.", false);
      return;
    }
    result(rules.action(life, "rest"), false, "activity");
    return;
  }
  if (a === "scenery-garden") {
    if (nearbyObjects(life).some((p) => p.id === sceneryObject?.id && p.kind === "bed" && p.object.x < 300)) modal("A little growing room", "COMMUNITY GARDEN", ui.gardenView(life), "garden");
    return;
  }
  if (a === "pantry") {
    result(rules.pantry(life));
    return;
  }
  if (a === "follow-project") {
    pinQuest("project:" + id);
    focusProject = id;
    panelTab = "today";
    open("planner");
    return;
  }
  if (a === "unfollow-project") {
    questPin = "";
    journal.writePin(localStorage, questOwner, life, "");
    focusProject = "";
    refreshPanel();
    sync();
    return;
  }
  if (a === "year-preview") {
    modal("A new chapter, at your pace", "THE CALENDAR WILL MOVE FORWARD", directionUI.yearPreview(life), "year-preview");
    return;
  }
  if (a === "year-advance") {
    const r = saga.advanceYear(life);
    if (r.ok) {
      showMorning(r.report);
    } else result(r, false);
    return;
  }
  if (a === "feedback-dismiss") {
    $("panel-feedback").hidden = true;
    $("close-panel").focus();
    return;
  }
  if (a === "guide-open") {
    open("guide");
    return;
  }
  if (a === "guide-go" || a === "guide-continue") {
    guideGo();
    return;
  }
  if (a === "guide-begin") {
    if (!inGame) {
      guideGo();
      return;
    }
    guide.begin(life);
    guideWalk = 0;
    void persist();
    open("guide");
    return;
  }
  if (a === "guide-projects") {
    panelTab = "projects";
    open("planner");
    return;
  }
  if (a === "guide-pause") {
    guide.pause(life);
    void persist();
    paused = false;
    closePanel();
    sync();
    return;
  }
  if (a === "guide-decline") {
    if (life) life.tutorial = 20;
    void persist();
    closePanel();
    sync();
    return;
  }
  if (a === "guide-skip") {
    if (guide.next(life)) {
      void persist();
      open("guide");
    }
    return;
  }
  if (a === "guide-reviewed") {
    if (guide.canReview(life, panelKind, panelTab)) {
      guide.next(life);
      void persist();
      refreshPanel();
      showFeedback("Step complete. " + (guide.current(life)?.text || "Your next day is yours to make."));
      sync();
    }
    return;
  }
  if (a === "open") {
    open(id);
    return;
  }
  if (a === "close") {
    closePanel();
    return;
  }
  if (a === "resume") {
    paused = false;
    closePanel();
    return;
  }
  if (a === "title") {
    checkpoint();
    closePanel();
    inGame = false;
    paused = false;
    sync();
    return;
  }
  if (a === "new-confirm") {
    checkpoint();
    life = null;
    closePanel();
    start();
    return;
  }
  if (a === "wake") {
    const term = panelKind === "term";
    paused = false;
    closePanel();
    if (term) analytics.start("school-life");
    return;
  }
  if (a === "mute") {
    sound.set("muted", !sound.muted);
    refreshPanel();
    return;
  }
  if (a === "sound-test") {
    audioPreviewUntil = performance.now() + 650;
    sound.gate(true);
    void sound.unlock().then(() => {
      sound.play("milestone");
      setTimeout(() => sound.gate(false), 650);
    });
    return;
  }
  if (a === "fullscreen") {
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {
    });
    else void document.documentElement.requestFullscreen?.().catch(() => notify("Fullscreen is not available here. The game already fills your window."));
    return;
  }
  if (a === "rankings") {
    if (rankings) {
      closePanel();
      void rankings.open("bellwether-high", $("dock").lastElementChild);
      analytics.track("feature_used", { feature: "leaderboard" });
    } else notify("Account rankings are unavailable in this preview. Your local story still saves.");
    return;
  }
  if (!life || identityLoading || resetting) return;
  if (a === "odd-route") {
    const p = oddities.oddSpots(life).find((p2) => p2.odd === id);
    if (!p) return;
    const next = route(life, p, life.room);
    if (!next.length && Math.hypot(life.x - p.x, life.y - p.y) > 55) {
      notify("Approach from nearby open ground.", "talk");
      return;
    }
    closePanel();
    paused = false;
    path = next;
    return;
  }
  if (a === "odd-do") {
    const choice = Number(b.dataset.choice);
    if (id === "enter") {
      relocate(oddities.enter(life));
      return;
    }
    if (id === "exit") {
      relocate(oddities.leave(life));
      return;
    }
    const actions = { plead: () => oddities.plead(life, choice), verdict: () => oddities.verdict(life, choice), print: () => oddities.print(life, choice), meet: () => oddities.meet(life, choice), release: () => oddities.release(life, choice), practice: () => oddities.paperPractice(life), relay: () => oddities.relay(life, choice), power: () => oddities.power(life), charter: () => oddities.charter(life, choice), parcel: () => oddities.parcel(life, choice), deliver: () => oddities.deliver(life) };
    const r = actions[id] ? actions[id]() : oddities.evidence(life, id);
    result(r, true, r.completed ? "event" : "activity");
    return;
  }
  if (a === "curio-inspect") {
    result(curios.inspect(life, id));
    return;
  }
  if (a === "curio-solve") {
    const r = curios.solve(life, id, Number(b.dataset.choice));
    result(r, true, r.discovered ? "event" : "activity");
    return;
  }
  if (a === "curio-clear") {
    curioNotes = [];
    refreshPanel();
    return;
  }
  if (a === "curio-note") {
    if (id !== curioId || curios.reason(life, id)) return;
    if (foreground() && !platformPaused) {
      curioAudioUntil = performance.now() + 450;
      sound.activity = "puzzle";
      sound.mix();
      sound.gate(true);
      void sound.unlock().then(() => sound.puzzleNote(Number(b.dataset.note)));
    }
    curioNotes.push(Number(b.dataset.note));
    if (curioNotes.length === 3) {
      const r = curios.solve(life, id, curioNotes);
      curioNotes = [];
      result(r, true, r.discovered ? "event" : "activity");
    } else refreshPanel();
    return;
  }
  if (a === "curio-enter") {
    relocate(curios.enter(life));
    return;
  }
  if (a === "curio-exit") {
    relocate(curios.leave(life));
    return;
  }
  if (a === "curio-route") {
    const p = curios.curioSpots(life).find((p2) => p2.curio === id);
    if (!p) return;
    const next = route(life, p, life.room);
    if (!next.length && Math.hypot(life.x - p.x, life.y - p.y) > 55) {
      notify("Try approaching from nearby open ground.", "talk");
      return;
    }
    closePanel();
    paused = false;
    path = next;
    return;
  }
  if (a === "saga-tab") {
    sagaTab = id;
    open("saga");
    return;
  }
  if (a === "saga-club") {
    sagaTab = "clubs";
    sagaClub = id;
    open("saga");
    return;
  }
  if (a === "saga-walk") {
    walkSaga(id);
    return;
  }
  if (a === "saga-union") {
    relocate(saga.enterUnion(life));
    return;
  }
  if (a === "saga-travel") {
    relocate(saga.travel(life, id));
    return;
  }
  if (a === "saga-passage") {
    relocate(saga.passage(life, id));
    return;
  }
  if (a === "saga-return") {
    relocate(saga.returnCampus(life, id === "lift"));
    return;
  }
  if (a === "saga-challenge") {
    showAdventure(id, b.dataset.club || "");
    return;
  }
  if (a === "saga-play") {
    beginAdventure(id, b.dataset.mode, b.dataset.club || "");
    return;
  }
  if (a === "adventure-input") {
    if (mini?.kind === "canoe" && ["left", "right"].includes(id)) {
      if (e.detail === 0) {
        adventureInput(id);
        setTimeout(() => adventureInput("release"), 160);
      }
      return;
    }
    adventureInput(id);
    return;
  }
  if (a === "saga-night") {
    const r = saga.night(life, id);
    if (r.newDay) {
      result(r, false, "activity");
      showMorning(r.report, false, true);
    } else result(r);
    return;
  }
  const sagaActions = { "saga-elective": () => saga.elective(life, Number(id), Number(b.dataset.choice)), "saga-study": () => saga.study(life, Number(id)), "saga-capstone": () => saga.capstone(life, Number(id), Number(b.dataset.choice)), "saga-prom": () => saga.seniorEvent(life, Number(id)), "saga-graduate": () => saga.graduate(life, Number(id)), "saga-found": () => saga.foundClub(life, id, Number(b.dataset.choice)), "saga-recruit": () => saga.recruit(life, id, $("club-role-" + b.dataset.role)?.value, Number(b.dataset.role)), "saga-fund": () => saga.fundClub(life, id, Number(b.dataset.amount)), "saga-meeting": () => saga.meeting(life, id), "saga-plan": () => saga.planClub(life, id, Number(b.dataset.choice)), "saga-finish-club": () => saga.finishClub(life, id), "saga-host": () => saga.host(life, id), "saga-note": () => saga.note(life, id), "saga-valve": () => saga.valve(life, Number(id)), "saga-mechanism": () => saga.mechanism(life, id, Number(b.dataset.choice)), "saga-relic": () => saga.relic(life, id), "saga-companion": () => saga.companion(life, id), "saga-chat": () => saga.socialChat(life, id), "saga-social": () => saga.socialStory(life, id, Number(b.dataset.choice)), "saga-support": () => saga.support(life, id), "saga-celebrate": () => saga.celebrate(life, id), "saga-invite": () => saga.invitation(life, id, Number(b.dataset.choice) || 1), "saga-postcard": () => saga.postcard(life, id), "saga-rest": () => saga.rest(life), "saga-intern": () => saga.internship(life), "saga-equipment": () => saga.equipment(life, id) };
  if (sagaActions[a]) {
    result(sagaActions[a](), true, a.includes("capstone") || a.includes("graduate") || a.includes("finish-club") ? "project" : a.includes("social") || a.includes("invite") || a.includes("support") ? "friendship" : "activity");
    return;
  }
  if (a === "weather-kit") {
    result(surprises.buyKit(life));
    return;
  }
  if (a === "surprise") {
    result(surprises.choose(life, Number(id), Number(b.dataset.choice)), true, "event");
    return;
  }
  if (a === "field-notebook") {
    panelTab = "explore";
    open("planner");
    return;
  }
  if (a === "explore-inspect") {
    result(field.inspect(life, id));
    return;
  }
  if (a === "explore-solve") {
    result(field.discover(life, id, Number(b.dataset.choice)));
    return;
  }
  if (a === "explore-activity") {
    result(field.activity(life, id));
    return;
  }
  if (a === "explore-finish") {
    result(field.finishTrail(life), true, "project");
    return;
  }
  if (a === "explore-shortcut") {
    const r = result(field.shortcut(life, id), false);
    if (r.ok) {
      closePanel();
      paused = false;
      renderer.camera = { x: life.x, y: life.y - 45 };
    }
    return;
  }
  if (a === "town-open" || a === "town-tab") {
    panelTab = "town";
    townTab = id;
    open("planner");
    return;
  }
  if (a === "outing-intro") {
    if (city.OUTINGS[id]) modal(city.OUTINGS[id].name, "MAKE TIME FOR SOMETHING", cityUI.outingIntro(life, id), "outing-intro");
    return;
  }
  if (a === "outing-choice") {
    townResult(city.OUTINGS[id]?.name || "Your afternoon", city.outing(life, id, Number(b.dataset.choice)));
    return;
  }
  if (a === "craft") {
    result(city.craft(life, id));
    return;
  }
  if (a === "festival-intro") {
    const e2 = city.FESTIVALS.find((e3) => e3.id === id);
    if (e2) modal(e2.name, "A DAY TO REMEMBER", cityUI.festivalIntro(life, id), "festival-intro");
    return;
  }
  if (a === "festival-choice") {
    townResult(city.FESTIVALS.find((e2) => e2.id === id)?.name || "A day together", city.attendFestival(life, id, Number(b.dataset.choice)), "outings", "event");
    return;
  }
  if (a === "town-job") {
    townResult(city.JOBS[id]?.name || "Good neighbours", city.job(life, id, Number(b.dataset.choice)), "neighbours", "friendship");
    return;
  }
  if (a === "claim-stamp") {
    result(city.claimStamp(life, id), true, "project");
    return;
  }
  if (a === "pastime-intro") {
    pastimeIntro(id);
    return;
  }
  if (a === "pastime-start") {
    beginPastime(id);
    return;
  }
  if (a === "pastime-input") {
    pastimeInput(id);
    return;
  }
  if (a === "school-tab") {
    panelTab = id;
    open("planner");
    return;
  }
  if (a === "story") {
    const r = campus.story(life, id, Number(b.dataset.choice));
    result(r, false);
    if (r.ok && campus.storyState(life, id).step === 3) modal(campus.ADVENTURES[id].title, "A STORY YOU MADE TOGETHER", schoolUI.storyCard(life, id) + '<button class="primary" data-action="close">Carry this with you <span>→</span></button>', "story-result");
    else refreshPanel();
    return;
  }
  if (a === "incident") {
    result(campus.chooseIncident(life, Number(id)), true, "event");
    return;
  }
  if (a === "build") {
    result(campus.build(life, id, Number(b.dataset.choice)), true, "project");
    return;
  }
  if (a === "gather") {
    if (result(campus.gather(life)).ok) resetNPCs();
    return;
  }
  if (a === "investigate") {
    result(campus.investigate(life, id));
    return;
  }
  if (a === "passage") {
    const r = result(campus.passage(life), false);
    if (r.ok) {
      closePanel();
      renderer.camera = { x: life.x, y: life.y - 45 };
    }
    return;
  }
  if (a === "odd-trade") {
    result(campus.oddTrade(life));
    return;
  }
  if (a === "practice") {
    practiceIntro(id);
    return;
  }
  if (a === "practice-start") {
    beginPractice(id);
    return;
  }
  if (a === "practice-input") {
    practiceInput(Number(id));
    return;
  }
  if (a === "equipment") {
    result(campus.equipment(life, id));
    return;
  }
  if (a === "route") {
    navigate(id);
    return;
  }
  if (a === "find-friend") {
    navigate(npcs.find((n) => n.id === id));
    return;
  }
  if (a === "planner-tab") {
    panelTab = id;
    if (panelKind === "planner") refreshPanel();
    else open("planner");
    return;
  }
  if (a === "talk") {
    result(rules.talk(life, dialogueId, id));
    return;
  }
  if (a === "project") {
    result(rules.completeProject(life, id), true, "project");
    return;
  }
  if (a === "eat") {
    result(rules.eat(life, id));
    return;
  }
  if (a === "buy") {
    result(rules.buy(life, id));
    return;
  }
  if (a === "sell") {
    result(rules.sell(life, id));
    return;
  }
  if (a === "garden") {
    result(rules.garden(life, Number(id)));
    return;
  }
  if (a === "deliver") {
    const r = result(rules.deliver(life), false);
    if (r.ok) {
      closePanel();
    }
    return;
  }
  if (a === "activity") {
    const r = result(rules.action(life, id));
    if (r.ok && id === "bus") {
      closePanel();
      renderer.camera = { x: life.x, y: life.y - 45 };
    }
    return;
  }
  if (a === "upgrade") {
    result(rules.upgrade(life, id));
    return;
  }
  if (a === "event") {
    result(rules.attendEvent(life, id || "exhibit"), true, "event");
    return;
  }
  if (a === "goose") {
    const r = result(rules.feedGoose(life), false);
    if (r.ok) closePanel();
    return;
  }
  if (a === "open-shop") {
    modal("A little something", "EXTRA CREDIT CAFÉ", ui.bag(life, true), "shop");
    return;
  }
  if (a === "sleep") {
    sleepPrompt();
    return;
  }
  if (a === "sleep-now") {
    newDay();
    return;
  }
  if (a === "outfit") {
    if (clothes.canChange(life)) showWardrobe();
    else if (life.room === "home") {
      path = route(life, clothes.HOME_WARDROBE, "home");
      closePanel();
      paused = false;
      notify("Walk to your wardrobe, then press E to change.", "talk");
    }
    return;
  }
  if (a === "lesson") {
    const index = Number(id), l = LESSONS[index], q = l.questions[Math.floor((life.day - 1) / 7) % l.questions.length], order = [0, 1, 2].sort((a2, b2) => (a2 + life.day) % 3 - (b2 + life.day) % 3);
    modal(l.subject, "A LITTLE MOMENT OF LEARNING", `<p class="lede">${q[0]}</p><div class="grid">${order.map((n) => `<button class="action" data-action="answer" data-id="${n}" data-lesson="${index}">${q[1][n]}</button>`).join("")}</div><p class="notice">You will spend the rest of the lesson here. Learning matters more than being perfect.</p>`, "lesson");
    return;
  }
  if (a === "answer") {
    const r = result(rules.lesson(life, Number(b.dataset.lesson), Number(id)), false, "class");
    modal("Another thing you know.", "LESSON COMPLETE", `<p class="lede">${ui.esc(r.msg)}</p><button class="primary" data-action="close">Back to the day <span>→</span></button>`, "lesson-result");
    return;
  }
  if (a === "mini") {
    startMini(id);
    return;
  }
  if (a === "mini-stop") {
    stopMini();
    return;
  }
});
document.addEventListener("input", (e) => {
  const key = e.target.dataset.volume;
  if (key) {
    sound.set(key, Number(e.target.value) / 100);
    $(key + "-value").textContent = e.target.value + "%";
  }
});
addEventListener("pointerdown", () => {
  sound.enabled = active() || !inGame && !$("panel").open;
  void sound.unlock();
}, { capture: true });
addEventListener("keydown", (e) => {
  if (e.key === "Tab") return;
  void sound.unlock();
  const key = e.key.toLowerCase();
  if (["input", "textarea", "select"].includes(e.target.tagName.toLowerCase())) return;
  if ($("panel").open) {
    if (mini?.adventure) {
      const g = mini.adventure;
      let action = { arrowleft: "left", a: "left", arrowright: "right", arrowup: "up", arrowdown: "down", " ": g.kind === "skate" ? "jump" : "dig" }[key];
      if (key === "d" && g.kind !== "music") action = "right";
      if (g.kind === "robot") action = { "1": "F", "2": "L", "3": "R", "4": "run", "5": "undo", backspace: "undo" }[key];
      if (["music", "cook"].includes(g.kind)) action = { "1": 0, "2": 1, "3": 2, "4": 3, ...g.kind === "music" ? { d: 0, f: 1, j: 2 } : {} }[key];
      if (action !== void 0) {
        e.preventDefault();
        if (!e.repeat || ["left", "right", "up", "down"].includes(action)) adventureInput(action);
      }
      return;
    }
    if (mini?.pastime) {
      const action = mini.kind === "photo" ? { arrowleft: "left", a: "left", arrowright: "right", d: "right", arrowup: "up", w: "up", arrowdown: "down", s: "down", " ": "shutter", e: "shutter" }[key] : { "1": 0, "2": 1, "3": 2, "4": 3, "5": 4, "6": 5, "7": 6, "8": 7, "9": 8, q: 9, w: 10, e: 11 }[key];
      if (action !== void 0) {
        e.preventDefault();
        if (!e.repeat || ["left", "right", "up", "down"].includes(action)) pastimeInput(action);
      }
      return;
    }
    if (mini?.practice) {
      const lane = mini.kind === "basket" ? [" ", "e", "1"].includes(key) ? 0 : void 0 : { "1": 0, "2": 1, "3": 2, d: 0, f: 1, j: 2 }[key];
      if (lane !== void 0) {
        e.preventDefault();
        if (!e.repeat) practiceInput(lane);
      }
      return;
    }
    if (mini && [" ", "e"].includes(key)) {
      e.preventDefault();
      if (!e.repeat) stopMini();
    }
    return;
  }
  if (platformPaused || identityLoading || resetting) return;
  if (["arrowup", "arrowdown", "arrowleft", "arrowright", " "].includes(key)) e.preventDefault();
  if (e.repeat) return;
  if (key === "escape") {
    e.preventDefault();
    if (inGame) {
      if (paused) {
        paused = false;
        sync();
      } else open("pause");
    }
    return;
  }
  if (!inGame) return;
  const panels = { q: "quests", j: "planner", b: "bag", f: "friends", m: "map", c: "calendar", v: "weather", l: "saga", k: "curios", o: "oddities" };
  if (panels[key]) {
    open(panels[key]);
    return;
  }
  if (key === "e" || key === " ") {
    interact();
    return;
  }
  keys.add(key);
  if (["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"].includes(key)) path = [];
});
addEventListener("keyup", (e) => {
  keys.delete(e.key.toLowerCase());
  if (mini?.kind === "canoe" && ["arrowleft", "arrowright", "a", "d"].includes(e.key.toLowerCase())) adventureInput("release");
});
document.addEventListener("pointerdown", (e) => {
  const b = e.target.closest('[data-action="adventure-input"]');
  if (b && mini?.kind === "canoe") adventureInput(b.dataset.id);
});
for (const name of ["pointerup", "pointercancel"]) addEventListener(name, () => {
  if (mini?.kind === "canoe") adventureInput("release");
});
addEventListener("focus", () => {
  windowFocused = true;
});
addEventListener("blur", () => {
  windowFocused = false;
  suspend();
  checkpoint();
});
document.addEventListener("visibilitychange", () => {
  suspend();
  if (document.hidden) checkpoint();
});
addEventListener("pagehide", () => {
  suspend();
  checkpoint();
});
addEventListener("resize", () => {
  renderer.resize();
  clearInput();
  sync();
});
$("world").addEventListener("pointerdown", (e) => {
  if (!active() || mini) return;
  const p = renderer.screenToWorld(e.clientX, e.clientY, life.room);
  path = route(life, p, life.room);
});
$("joystick").addEventListener("pointerdown", (e) => {
  if (!active() || joystick.pointer !== null) return;
  e.preventDefault();
  joystick.pointer = e.pointerId;
  e.currentTarget.setPointerCapture(e.pointerId);
  path = [];
  joyMove(e);
});
function joyMove(e) {
  if (e.pointerId !== joystick.pointer) return;
  const r = $("joystick").getBoundingClientRect(), dx = e.clientX - r.x - r.width / 2, dy = e.clientY - r.y - r.height / 2, d = Math.hypot(dx, dy), limit = r.width * 0.32;
  joystick.x = d > 6 ? dx / Math.max(limit, d) : 0;
  joystick.y = d > 6 ? dy / Math.max(limit, d) : 0;
  $("joystick").firstElementChild.style.transform = `translate(${joystick.x * limit}px,${joystick.y * limit}px)`;
}
$("joystick").addEventListener("pointermove", joyMove);
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) $("joystick").addEventListener(name, (e) => {
  if (e.pointerId === joystick.pointer) clearInput();
});
$("panel-body").addEventListener("keydown", (e) => {
  const p = e.target.closest("[data-world-pin]");
  if (p && ["Enter", " "].includes(e.key)) {
    e.preventDefault();
    selectWorld(p.dataset.worldPin);
  }
});
$("panel-body").addEventListener("click", (e) => {
  const pin = e.target.closest("[data-world-pin]");
  if (pin) {
    selectWorld(pin.dataset.worldPin);
    return;
  }
  if (e.target.id === "region-map") {
    const r2 = e.target.getBoundingClientRect(), p2 = { x: (e.clientX - r2.x) / r2.width * 1024, y: (e.clientY - r2.y) / r2.height * 768 };
    path = route(life, p2, life.room);
    closePanel();
    paused = false;
    return;
  }
  if (e.target.id !== "map-canvas") return;
  const r = e.target.getBoundingClientRect(), p = { x: (e.clientX - r.x) / r.width * WORLD.w, y: (e.clientY - r.y) / r.height * WORLD.h }, closest = mapPlaces(life).map((n) => ({ ...n, d: Math.hypot(n.x - p.x, n.y - p.y) })).sort((a, b) => a.d - b.d)[0];
  if (closest.d < 130) navigate(closest.type === "curiosity" ? closest : closest.id);
  else navigate(p);
});
function tick(now) {
  const elapsed = Math.max(0, (now - last) / 1e3), practiceDelta = elapsed < 1 ? Math.min(0.25, elapsed) : 0, dt = Math.min(0.05, elapsed);
  last = now;
  frameTime += dt;
  const s = life || rules.newLife(look), playing = active();
  const puzzleAudio = now < curioAudioUntil && panelKind === "curio", audioActivity = puzzleAudio ? "puzzle" : mini?.practice && mini.kind === "band" || mini?.adventure && mini.kind === "music" ? "band" : null;
  if (sound.activity !== audioActivity) {
    sound.activity = audioActivity;
    sound.mix();
  }
  sound.gate((playing || puzzleAudio || now < audioPreviewUntil || !inGame && !$("panel").open) && foreground() && !platformPaused && !identityLoading, s.minute > 1130);
  sound.ambience(inGame && (!s.room || saga.ZONES[s.room]?.outdoor) ? rules.weather(s) : "sun");
  if (queuedSound && playing) {
    sound.play(queuedSound);
    queuedSound = null;
  }
  if (playing && mini?.adventure) {
    const before = mini.adventure.time, hits = mini.adventure.hits, misses = mini.adventure.misses;
    mini.adventure.update(practiceDelta);
    if (["skate", "canoe", "robot"].includes(mini.kind)) {
      if (mini.adventure.hits > hits) sound.play("success");
      else if (mini.adventure.misses > misses) sound.play("talk");
    }
    if (mini.kind === "music") {
      for (const n of mini.adventure.events) if (n.at > before && n.at <= mini.adventure.time) sound.bandBeat(n.lane);
    }
    drawAdventure(mini.adventure);
    if (mini.adventure.done) finishAdventure();
  } else if (playing && mini?.pastime) {
    mini.pastime.update(practiceDelta);
    drawPastime(mini.pastime);
    if (mini.pastime.done) finishPastime();
  } else if (playing && mini?.practice) {
    const before = mini.practice.time, pulse = mini.practice.pulse;
    mini.practice.update(practiceDelta);
    if (mini.kind === "band") {
      for (const n of mini.practice.notes) if (n.at > before && n.at <= mini.practice.time) sound.bandBeat(n.lane);
    }
    if (mini.kind === "lab" && mini.practice.phase === "watch" && mini.practice.pulse >= 0 && mini.practice.pulse !== pulse) sound.play("talk");
    drawPractice($("practice-canvas"), mini.practice);
    if (mini.practice.done) finishPractice();
  } else if (playing && mini) {
    mini.position = (Math.sin((now - mini.started) / 1e3 * (mini.kind === "arcade" ? 4.5 : mini.kind === "basket" ? 3.5 : 2.8)) + 1) / 2;
    const p = $("timing-pointer");
    if (p) p.style.left = `calc(${mini.position * 100}% - 3px)`;
  }
  if (playing && !mini && !$("panel").open) {
    traffic.step(dt, s.room ? npcs : [s, ...npcs]);
    rules.advance(s, dt * 0.8);
    let dx = joystick.x + (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0), dy = joystick.y + (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0);
    const following = !dx && !dy && path.length;
    if (following) {
      const p = path[0];
      dx = p.x - s.x;
      dy = p.y - s.y;
    }
    if (dx || dy || following) {
      const oldX = s.x, oldY = s.y;
      if (following) rules.followPath(s, path, dt, keys.has("shift"));
      else rules.move(s, dx, dy, dt, keys.has("shift"));
      const moved = Math.hypot(s.x - oldX, s.y - oldY);
      routeStall = following && moved < 0.01 ? routeStall + dt : 0;
      if (routeStall > 0.65 && path.length) {
        const end = path.at(-1), next = route(s, end, s.room);
        if (next.length) path = next;
        routeStall = 0;
      }
      if (guide.step(s) === 1) {
        guideWalk += Math.hypot(s.x - oldX, s.y - oldY);
        if (guideWalk >= 32) {
          guide.next(s);
          void persist();
          notify("You’ve got your bearings. Next: meet a classmate. Use the guide to find someone.", "milestone");
        }
      }
      walk += dt * 13;
      dir = Math.abs(dx) > Math.abs(dy) ? dx > 0 ? "right" : "left" : dy > 0 ? "down" : "up";
    } else walk = 0;
    for (const n of npcs) {
      const target = npcDestination(n, s), key = `${Math.round(target.x)},${Math.round(target.y)}`;
      if (n.target !== key) {
        n.target = key;
        n.path = route(n, target);
      }
      if (n.path.length) {
        const p = n.path[0], x = p.x - n.x, y = p.y - n.y, d = Math.hypot(x, y);
        if (d < 1e-7) {
          n.x = p.x;
          n.y = p.y;
          n.path.shift();
        } else {
          const ox = n.x, oy = n.y, step = Math.min(d, dt * 38);
          moveBody(n, x / d * step, y / d * step, null);
          n.stalled = Math.hypot(n.x - ox, n.y - oy) < 0.01 ? (n.stalled || 0) + dt : 0;
          if (n.stalled > 0.65) {
            n.path = route(n, target);
            n.stalled = 0;
          }
          n.walk += dt * 9;
          n.dir = Math.abs(x) > Math.abs(y) ? x > 0 ? "right" : "left" : y > 0 ? "down" : "up";
        }
      } else n.walk = 0;
    }
    const sky = rules.weather(s);
    if (observedWeather && sky !== observedWeather && !s.room) notify(`${atmosphere.CONDITIONS[sky].name}. ${s.atmosphere.kit ? "Your all-weather kit has you covered." : atmosphere.CONDITIONS[sky].note}`, "talk");
    observedWeather = sky;
    const surprise = atmosphere.updateNotices(s);
    if (surprise) {
      checkpoint();
      notify(`${surprise.name} · ${place(surprise.place).name}. Open Weather & surprises (V).`, "talk");
    }
    const discovery = field.visit(s);
    if (discovery) result(discovery, false);
    near = nearest(s, npcs);
    saveClock += dt;
    if (saveClock > 12) {
      saveClock = 0;
      void persist();
    }
    if (s.minute >= 1440) newDay(true);
  } else if (!inGame) near = null;
  if (toastClock > 0) {
    toastClock -= dt;
    if (toastClock <= 0) $("toast").hidden = true;
  }
  hudClock += dt;
  if (hudClock > 0.16) {
    sync();
    hudClock = 0;
  }
  if (!$("panel").open || frameTime - lastWorldDraw > 0.25) {
    renderer.draw({ ...s, walk, dir }, npcs, near, path, frameTime, !inGame);
    lastWorldDraw = frameTime;
  }
  requestAnimationFrame(tick);
}
export const inspect = () => ({ progress: structuredClone(progress), life: life ? structuredClone(life) : null, active: active(), inGame, paused, platformPaused, identityLoading, panel: panelKind, near: near ? { id: near.id, type: near.type } : null, pathLength: path.length, traffic: traffic.cars.map((c) => ({ ...c })), quest: { pin: questPin, active: life ? journal.selectedQuest(life, questPin)?.id : null }, navigation: navPoint ? { name: navPoint.name, x: navPoint.x, y: navPoint.y, room: navPoint.room, arrived: navPoint.arrived, reachable: navPath.reachable } : null, npcs: npcs.map((n) => ({ id: n.id, x: n.x, y: n.y })), audio: sound.inspect(), mini: mini ? { kind: mini.kind, position: mini.position, adventure: mini.adventure ? structuredClone(mini.adventure) : null, practice: mini.practice ? structuredClone(mini.practice) : null, pastime: mini.pastime ? structuredClone(mini.pastime) : null } : null });
export { saves, scores };
sync();
void connect();
analytics.loaded();
requestAnimationFrame(tick);
