import { lineupFor, featuredBonus } from "./inventory.js";
import { inventoryMarkup } from "./inventory-view.js";
import { levelInfo, talentChoice, talentDrive, managerRisk, discountCost, extraMargin, learnTalent, respec } from "./rpg.js";
import { skillsMarkup, xpMarkup, abilitiesMarkup } from "./rpg-view.js";
import { lotThings, thingAt, nearbyThing, thingDistance, beginLotExchange, answerLotExchange } from "./lot-life.js";
import { lotExchangeMarkup } from "./lot-life-view.js";
import { historyAdjustment } from "./conversation-depth.js";
import { threadsMarkup, carRequirementMarkup } from "./conversation-threads-view.js";
import { salesperson, validPersona, choiceTrait, driveTrait, baseCarCommission } from "./characters.js";
import { characterSelectorMarkup, characterProfile } from "./character-art.js";
import { TOOLS, PARTNERS, SPECIALS, partyFor, selectedCar, specialCar, quoteTotal, arcFor, arcGoal, partySatisfied, toolUnlocked } from "./expansion.js";
import { businessMarkup, nightMarkup, expansionRecap, dealToolsMarkup } from "./expansion-view.js";
import { CARS, TYPES, NAMES, RIVALS, EVENTS, DAYS, DAY_SECONDS, UPGRADES, EXTRAS, GREETINGS, PITCHES, OBJECTIONS, TACTICS, zoneAt, cash, rank } from "./content.js";
import { newCareer, tick, endDay, directMove, walkTo, greet, choose, finishConversation, nextDay, buyUpgrade, standings, updateRecords, fit,
 estimatedCommission, dealRisk, beginEvening, advanceEvening, serveCoffee, businessAction } from "./core.js";
import { emptyState, validState, normalize, mergeRecords } from "./progress.js";
import { Renderer, carSVG, portraitSVG } from "./renderer.js";
import { shiftClock, choiceMinutes } from "./shift.js";
import { eveningScript, eveningArt } from "./after-hours.js";
import { currentChaos, chaosBonus, chaosCopy, chaosLeft, complaint, memoryLabel, bluffRisk, managerArt, anticsRecap } from "./shenanigans.js";
import { coffeeActive, coffeeLeft, recommendation, plannedCustomers, bingoTasks, BINGO_PRIZE, driveChoices, driveHeading, driveArt, driveEffect } from "./sales-tools.js";
import { lifestyleFor, lifestyleAtDawn, lifestyleProgress, lifestyleRequirement, LIFESTYLES, HAPPINESS } from "./lifestyle.js";
import { lifestylePortrait } from "./lifestyle-art.js";
import { speechLine, adaptiveOffer, choiceOrder } from "./dialogue.js";
import { newPractice, preparePractice, tickPractice, practiceCanApproach, lesson } from "./tutorial.js";
import { conversationMarkup } from "./conversation-view.js";
import { Soundtrack } from "./audio.js";
import { SpeechPlayer } from "./speech.js";
import { ChatHistory } from "./chat-history.js";
import { createDialogueGate, renderAiDialogue } from "./ai-dialogue.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "lot-legend-v2:guest:v1", prefsKey = "lot-legend-v2:settings:v1";
export const renderer = new Renderer($("world")), audio = new Soundtrack();
export let game = null, saves = null, scores = null;
let selectedPersona = -1, characterMode = "career", lastKnownLevel = 1;
let progress = emptyState(), identityLoading = true, owned = true, resetting = false, platformPaused = false, paused = false, panelKind = "",
 returnPanel = null, oldFocus = null, pendingStart = false, toastTimer, guestUnsupported = false, dirty = true, lastDialogue = "", lastProspects = "",
 saveTimer = 0, saveQueue = Promise.resolve(), rankings, careerTab = "board", plannerSort = "urgent", plannerTab = "leads";
let businessTab = "kit", conversationViewKey = "", knownTools = /* @__PURE__ */ new Set();
let speechEcho = null, accountMenu = null, deferredWelcome = false;
let conversations = null, aiState = { kind: "loading" }, aiResult = null, aiApplying = false, aiPanelPending = false, aiBeat = null, aiBeatId = 0;
const chat = new ChatHistory();
let historyState = "", historyEpoch = 0;
function clearChat() {
  chat.clear();
  aiResult = null;
  historyState = "";
  historyEpoch++;
  for (const root of [$("conversation"), $("ai-panel-conversation")]) if (root) {
    root.replaceChildren();
    root.dataset.aiKey = "";
    delete root.dataset.chatId;
  }
}
const speech = new SpeechPlayer(audio, { onChange: () => {
  dirty = true;
}, onStop: () => conversations?.stopSpeech() });
audio.onSilence = () => speech.suspend();
const aiWaiting = () => !!aiBeat?.waiting && ["ready", "thinking", "pending"].includes(aiState.kind);
const aiReady = () => aiState.kind === "ready" && !conversations?.busy && !aiBeat?.waiting;
const aiGate = createDialogueGate({ onRetry: async () => {
  if (aiState.kind === "reload") {
    location.reload();
    return;
  }
  await saves?.auth.refresh().catch(() => {
  });
  await conversations?.connect();
}, onAccount: () => accountMenu ? accountMenu.open() : location.assign("/?game=lot-legend-v2#account"), onPrivacy: () => settings(() => {
  closePanel();
  aiGate.show(aiState, { inline: !!aiBeat || !!game });
}) });
let lotWalk = null, lotExchange = null;
let tutorial = null, tutorialReturn = null, coachKey = "", lastLifestyleTier = null;
const coach = document.createElement("section");
coach.id = "tutorial-coach";
coach.setAttribute("aria-label", "Deb’s guided practice");
coach.hidden = true;
const keys = /* @__PURE__ */ new Set();
let joystick = { x: 0, y: 0 }, pointerId = null;
try {
  const prefs = JSON.parse(localStorage.getItem(prefsKey));
  if (prefs) {
    audio.muted = prefs.muted === true;
    audio.music = Number.isFinite(prefs.music) ? Math.max(0, Math.min(1, prefs.music)) : 0.5;
    audio.voiceVolume = Number.isFinite(prefs.voice) ? Math.max(0, Math.min(1, prefs.voice)) : 0.8;
    audio.effects = Number.isFinite(prefs.effects) ? Math.max(0, Math.min(1, prefs.effects)) : 0.65;
    renderer.reduced = typeof prefs.reduced === "boolean" ? prefs.reduced : renderer.reduced;
  }
} catch {
}
const guestSeed = structuredClone(progress), preview = newCareer(4103);
const active = () => (aiReady() || aiWaiting()) && !!game && game.status === "playing" && !identityLoading && owned && !resetting && !paused && !platformPaused && !$("panel").open && !document.hidden && true;
const controls = () => active() && aiReady() && !game.dialog;
const engaged = () => !tutorial && !speech.blocking && aiReady() && active() && game.dialog?.stage !== "result";
const analytics = createGameAnalytics({ gameId: "lot-legend-v2", mode: () => "career", isPlaying: engaged });
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 4500);
}
function cancelLotWalk() {
  if (lotWalk?.career === game && game) {
    game.player.tx = game.player.x;
    game.player.ty = game.player.y;
    game.player.target = 0;
  }
  lotWalk = null;
}
function clearInput() {
  cancelLotWalk();
  keys.clear();
  joystick = { x: 0, y: 0 };
  pointerId = null;
  $("joystick").firstElementChild.style.transform = "";
}
function sample() {
  return !aiReady() || tutorial || identityLoading || resetting || !owned ? null : { ...updateRecords(progress) };
}
function capture() {
  if (!aiApplying && !aiBeat?.waiting && !conversations?.busy && !tutorial && !identityLoading && !resetting && owned) void scores?.checkpoint({
 immediate: true });
}
export function persist(immediate = false) {
  if (tutorial || identityLoading || resetting || !owned || aiApplying || aiBeat?.waiting || conversations?.busy || !saves?.uid) return;
  updateRecords(progress);
  clearTimeout(saveTimer);
  const write = () => {
    const snapshot = structuredClone(progress);
    if (!validState(snapshot)) {
      toast("This career could not be saved. Please keep this tab open.");
      return;
    }
    if (!saves) {
      try {
        localStorage.setItem(guestKey, JSON.stringify(snapshot));
        $("save-status").textContent = "LOCAL CAREER SAVED";
      } catch {
        $("save-status").textContent = "STORAGE UNAVAILABLE";
      }
      return;
    }
    if (!saves.ready || saves.blocked) return;
    const uid = saves.uid, epoch = saves.epoch;
    saveQueue = saveQueue.catch(() => {
    }).then(() => {
      if (uid === saves.uid && epoch === saves.epoch && !identityLoading && !resetting) return saves.stage(snapshot);
    }).catch(() => {
      $("save-status").textContent = "SAVE PENDING";
    });
  };
  if (immediate) write();
  else saveTimer = setTimeout(write, 120);
}
function savePrefs() {
  if (audio.muted || audio.voiceVolume === 0) speech.stop();
  audio.mix();
  try {
    localStorage.setItem(prefsKey, JSON.stringify({ muted: audio.muted, music: audio.music, effects: audio.effects, voice: audio.voiceVolume,
 reduced: renderer.reduced }));
  } catch {
  }
  $("sound").textContent = audio.muted ? "♫̸" : "♪";
  $("sound").setAttribute("aria-label", audio.muted ? "Unmute sound" : "Mute sound");
}
function onEvent(name) {
  dirty = true;
  audio.fx(name);
  if (name === "greet" && !aiApplying && !tutorial) queueMicrotask(() => void openAi({ kind: "customer", target: String(game.dialog.customer) }));
  if (tutorial) {
    if (name === "sale") {
      const c = game.customers.find((c2) => c2.id === game.dialog?.customer);
      if (c) renderer.celebrate(c.x, c.y);
    }
    if (name === "coffee" && tutorial.phase === "planner") tutorial.phase = "bingo";
    if (name === "day_end") {
      tutorial.phase = "evening";
      showReport();
    }
    if (name === "day_start") tutorial.phase = "complete";
    return;
  }
  if (name === "sale") {
    updateRecords(progress);
    capture();
    const c = game.customers.find((c2) => c2.id === game.dialog?.customer);
    if (c) renderer.celebrate(c.x, c.y);
    analytics.track("lot_progress", { action: "sale" });
    persist(true);
  }
  if (name === "bingo") {
    toast("BOSS BINGO! +$750. Mandatory enthusiasm. Optional dignity.");
    capture();
    persist(true);
  }
  if (["coffee", "drive_start", "drive_good", "drive_bad", "drive_end"].includes(name)) persist(true);
  if (["business", "ability"].includes(name)) persist(true);
  if (name === "coffee") toast("Coffee delivered. The mug timer is running; Chad has been warned.");
  if (name === "followup") analytics.track("lot_progress", { action: "followup" });
  if (name === "chaos_start") {
    toast(game.log[0]);
    persist(true);
  }
  if (["bluff_win", "bluff_caught", "comeback"].includes(name)) persist(true);
  if (name === "bluff_caught") toast("The customer found the manager. It has leaves.");
  if (["rival_sale", "poach", "lot_warning", "lot_expired"].includes(name)) toast(game.log[0]);
  if (name === "arrival" && game.customers.length) toast("A new customer just walked onto the lot.");
  if (name === "walkout") toast(game.log[0]);
  if (name === "last_hour") toast("4 PM · Last hour! The clock is closing faster than Gary.");
  if (name === "doors_closing") toast("4:30 PM · No new arrivals. Work the customers already here.");
  if (name === "closing") toast("5 PM · Finish this customer. Then clock out. Your microwave is waiting.");
  if (name === "day_end") {
    updateRecords(progress);
    capture();
    persist(true);
    analytics.end("completed", game.daily.earned);
    if (game.lastReport.monthWon) analytics.track("lot_progress", { action: "award" });
    showReport();
  }
  if (name === "day_start") {
    analytics.start("career");
    toast("9 AM · Fresh delivery! Planner → Stock shows today’s models. " + EVENTS[game.day - 1].text);
    persist(true);
  }
  if (["sale", "bingo", "day_end"].includes(name)) {
    const look = lifestyleFor(game), milestones = [];
    if (lastLifestyleTier !== null && look.tier > lastLifestyleTier) {
      audio.fx("upgrade");
      milestones.push(`LIFESTYLE UPGRADE · ${look.name}. New possessions. Happiness still ${HAPPINESS}/100.`);
    }
    lastLifestyleTier = look.tier;
    const unlocked = TOOLS.filter((t) => toolUnlocked(game, t) && !knownTools.has(t.id));
    if (unlocked.length) {
      unlocked.forEach((t) => knownTools.add(t.id));
      audio.fx("upgrade");
      milestones.push(`BRIEFCASE UNLOCK · ${unlocked.map((t) => t.name).join(" + ")}. Pack it before tomorrow’s first customer.`);
    }
    if (milestones.length) toast(milestones.join(" "));
  }
  if (["sale", "drive_end", "lost", "comeback", "day_end"].includes(name)) {
    const level = levelInfo(game);
    if (level.level > lastKnownLevel) toast(`LEVEL ${level.level}! ${level.points} skill point${level.points === 1 ? "" : "s"} ready. Open Career → Skills after this conversation. Your job now has a talent tree.`);
    lastKnownLevel = level.level;
  }
}
function closePanel() {
  speech.stop();
  lotExchange = null;
  if ($("panel").open) $("panel").close();
  panelKind = "";
  returnPanel = null;
  clearInput();
  dirty = true;
  oldFocus?.focus?.({ preventScroll: true });
}
function panel(kind, kicker, body, onBack = closePanel) {
  if (!["explore", "evening"].includes(kind)) speech.stop();
  if (["settings", "help"].includes(kind) && $("ai-panel-conversation")) aiPanelPending = true;
  if (kind !== "explore") lotExchange = null;
  clearInput();
  oldFocus = document.activeElement;
  panelKind = kind;
  returnPanel = onBack;
  $("panel").className = kind === "explore" ? "explore-panel" : kind === "title" ? "title-panel" : kind === "characters" ? "character-panel" : kind === "evening" ? "evening-panel" + (renderer.reduced ? " reduced-night" : "") : "";
  $("panel-kicker").textContent = kicker;
  $("panel-body").innerHTML = body;
  $("panel-close").hidden = kind === "title" || kind === "characters" || kind === "report" || kind === "evening";
  if (!$("panel").open) $("panel").showModal();
  $("panel").scrollTop = 0;
  dirty = true;
}
function resumeLabel() {
  const c = progress.career;
  return !c ? "Choose your salesperson" : c.status === "report" ? "Continue after work" : c.dialog?.stage === "result" ? "Finish the saved deal" : c.dialog ? "Continue customer conversation" : "Continue your career";
}
function focusPlay() {
  if (!game || paused || platformPaused || resetting || $("panel").open) return;
  const target = game.dialog ? $("conversation").querySelector("button[data-ai-choice]:not(:disabled),button[data-talk]:not(:disabled),button[data-choice]:not(:disabled),#finish-deal") : $("world");
  target?.focus({ preventScroll: true });
}
function openCareerReset() {
  if (tutorial || identityLoading || resetting) return;
  if (!accountMenu) {
    toast("Save controls are unavailable. Reload to reconnect before resetting.");
    return;
  }
  accountMenu.open();
}
function welcome() {
  panel("title", "A CAR SALES CAREER SIMULATOR", `<span class="title-stamp">YOUR NAME ON THE WHITEBOARD.</span><h1 id="panel-title">LOT<br><em>LEGEND II.</em></h1><p class="tagline">Big smiles. Small print.</p><p class="panel-intro">Welcome to Sunset Motors. Read the customer. Sell the dream. Bury the caveat. Beat Chad to the commission.<br>Your Employee of the Month mug awaits.</p>${!progress.career ? '<button class="tutorial-invite" id="tutorial-start"><strong>First day? Train with Deb ↗</strong><small>Optional · about 3 minutes · skip anytime</small></button>' : ""}<button class="primary" id="start">${resumeLabel()}<span>↗</span></button>${progress.career ? `<p class="resume-note">Month ${progress.career.month} · shift ${progress.career.day}${progress.career.dialog ? " · Finish your saved conversation to walk the lot again." : " · Your commissions and customers are saved."}</p><button class="new-career-link" data-new-career>New career…</button>` : ""}<div class="button-row"><button id="welcome-help">How to close a deal</button><button id="welcome-settings">Sound & settings</button></div><div class="title-features"><span>↗ A living dealership</span><span>♧ A cast of characters</span><span>▤ A career to build</span></div>`,
 () => {
  });
}
export function start(confirmed = false) {
  if (tutorial || !aiReady()) return;
  if (identityLoading) {
    pendingStart = true;
    toast("Opening your career…");
    return;
  }
  if (resetting || !owned || platformPaused) return;
  void audio.unlock();
  const fresh = !progress.career;
  if (fresh && (!confirmed || !validPersona(selectedPersona))) {
    showCharacters("career");
    return;
  }
  if (fresh) {
    progress.career = newCareer(Date.now() >>> 0, selectedPersona);
    selectedPersona = -1;
  }
  game = progress.career;
  knownTools = new Set(TOOLS.filter((t) => toolUnlocked(game, t)).map((t) => t.id));
  lastLifestyleTier = lifestyleFor(game).tier;
  lastKnownLevel = levelInfo(game).level;
  paused = false;
  lastDialogue = "";
  speechEcho = null;
  closePanel();
  if (game.status === "report") {
    if (game.lastReport?.evening?.venue && !game.lastReport.evening.seen) showEvening();
    else showReport();
  } else {
    if (fresh) {
      analytics.start("career");
      toast(`Click ${NAMES[game.customers[0].name]}, or walk with WASD and press E. Read the room. Work the angle.`);
      persist(true);
    } else toast(game.dialog ? "Your saved conversation is ready. Finish the deal, then return to the floor." : "Welcome back. Use WASD, arrow keys, or tap the floor to walk.");
  }
  dirty = true;
  render();
  focusPlay();
  if (game.dialog && (!aiResult || aiResult.scene.kind !== "customer" || aiResult.scene.target !== String(game.dialog.customer))) void openAi({
 kind: "customer", target: String(game.dialog.customer) });
}
function showCharacters(mode = "career") {
  if (progress.career || identityLoading || resetting || !owned || platformPaused) return;
  characterMode = mode;
  panel("characters", "SUNSET MOTORS · NOW HIRING", characterSelectorMarkup(selectedPersona, mode === "tutorial"), () => {
    selectedPersona = -1;
    welcome();
  });
  $("panel").querySelector(`[data-persona="${selectedPersona < 0 ? 0 : selectedPersona}"]`)?.focus({ preventScroll: true });
}
function pickCharacter(id) {
  if (!validPersona(id) || progress.career || identityLoading || resetting || !owned || platformPaused) return;
  selectedPersona = id;
  showCharacters(characterMode);
  audio.fx("choice");
}
function confirmCharacter() {
  if (panelKind !== "characters" || !validPersona(selectedPersona) || progress.career || identityLoading || resetting || !owned || platformPaused) return;
  characterMode === "tutorial" ? startTutorial(true) : start(true);
}
function help(back = closePanel) {
  panel("help", "THE SUNSET MOTORS FIELD GUIDE", `<h2 id="panel-title">A firm handshake.<br>A slightly firmer commission.</h2><p class="panel-intro">AI conversations use up to 1,000 turns per account and a shared 10,000-turn allowance each UTC day. Failed generation attempts can also use allowance. Choices depend on your skills, experience, sales and earlier replies. There is no free-text chat. The showroom stays animated while characters consider your reply. Reading and waiting cost no extra shift minutes.</p><p class="panel-intro">You have eight shifts to top this month’s dealership whiteboard. Most cars sold wins; commission breaks ties. Your shift runs from 9 AM to 5 PM. Walking advances the clock; pitches, paperwork and test drives also cost the minutes shown on each choice.</p><div class="help-grid"><div class="help-card"><strong>01 · Work the floor</strong><p>Click a customer to walk over and chat. Or use WASD / arrows and E. On a phone, use the thumbstick and CHAT / LOOK. Tap a car, coffee machine, sign or other marked object to walk over for a short exchange; E also interacts nearby. Reading these little scenes pauses the clock. The special trade-in still opens its inspection controls. Use the mini-map or Lot map to explore the premium wing, delivery plaza and café. The Planner’s Stock tab previews tomorrow’s delivery. Six models rotate through an eighteen-car catalogue; prices, strengths and commission change, so check the new shipment before chasing a sale. The Pla${
""}nner reaches anyone on the lot. Sort shoppers by urgency, potential commission or fit. Send one of three coffees to add 30 patience and keep a shopper safe from rivals for up to 45 shift minutes; delivery costs five minutes.</p></div><div class="help-card"><strong>02 · Read the room</strong><p>Listen for priorities and budget. Match the car, answer the objection, and watch commitment rise. Take a three-stop test drive: choose demonstrations that suit the customer and the car’s actual strengths. Each stop changes commitment; a bad demonstration can hurt. One test drive per customer. Or sell the wrong car very convincingly. Payment fog raises their spending ceiling to 165% of their original budget; the bigger loan is their problem.</p></div><div class="help-card"><strong>03 · Work the angle</strong><p>Commitment is your chance of a sale when the price fits. A discount adds 18 points but costs the commission shown below. Enter the manager’s office to stage up to two increasingly risky performances, then bank the commitment bonus. Getting caught costs 25 commitment and 4 reputation. Watch the buyer-remorse warning: slimy deals cost reputation.</p></div><div class="help-card"><strong>04 · Play the long game</strong><p>Pencil in a follow-up if they need time. Some return in 1–2 shifts; a poor reputation makes returns less likely. Buyers remember their deals: sensible cars bring cousins, while premium air, bad fits and giant loans bring complaints in 1–2 shifts. Bad deals can cos${
""}t buyers their home, job, partner or marriage. Offer $180 goodwill, spin the fallout, or pass it to Gary; cash does not undo their life story. Invest after work.</p></div></div><p class="menu-footer">At 11 AM and 2 PM, a 70-minute dealership event changes the game: a featured-car cash bounty, free-food patience, distracted rivals or a live price-check. Watch the event card. Reading and waiting for replies pause the shift. Each choice also advances the clock by its stated minutes, giving rivals time to work. New arrivals stop at 4:30 PM. At 5 PM, finish your current customer, then clock out for drinks or dinner. Other salespeople can claim waiting customers. Pause freezes everything. The Planner’s Boss bingo tab has three rotating challenges: finish all three for an automatic $750 bonus. Three sales in a day earn a $350 bonus; Employee of the Month earns $1,500. Month-long careers keep going after each award.</p>${!tutorial ? '<button id="tutorial-start" class="tutorial-invite"><strong>Try Deb’s guided practice ↗</strong><small>Learn by doing. Your career stays where you left it.</small></button>' : ""}${!tutorial ? '<p class="menu-footer">The briefcase button opens tools, crew relationships, the one-off trade-in and this month’s story. Pack up to three tools before greeting anyone. Buying companions can ask for proof or a real counteroffer. You can attempt an early close, change cars once, or split a deal with Gary. Each month has a final buyer on shift 8; the This month t' +
'ab shows the exact goal. All new choices save with your career.</p>' : ""}<p class="menu-footer">Earn 60 XP per sale, extra XP for paid extras and verified matches, 15 for finishing a test drive, and 25 per completed shift. Each level grants one skill point. Career → Skills opens three ridiculous talent trees; four points in a tree unlock its once-per-shift spell. Allocate points between customers. Cash upgrades remain separate. After work, $250 refunds all talent points without refreshing used spells.</p><button id="help-done" class="primary" style="margin-top:20px">I’ve got this ↗</button>`,
 back);
}
function settings(back = closePanel) {
  analytics.track("feature_used", { feature: "settings" });
  panel("settings", "TUNE YOUR WORKDAY", `<h2 id="panel-title">The showroom mix.</h2><p class="panel-intro">Original lounge grooves. Tasteful cash-register energy.</p><label class="settings-row"><span>Mute all sound<small>Music, effects and voices</small></span><input id="pref-muted" type="checkbox" ${audio.muted ? "checked" : ""}></label><label class="settings-row"><span>Music<small>Commission Bossa · original score</small></span><input id="pref-music" aria-label="Music volume" type="range" min="0" max="100" value="${audio.music * 100}"></label><label class="settings-row"><span>Sound effects<small>Arrivals, deals, and tiny victories</small></span><input id="pref-effects" aria-label="Effects volume" type="range" min="0" max="100" value="${audio.effects * 100}"></label><label class="settings-row"><span>Dialogue voices<small>Set to zero for text only</small></span><input id="pref-voice" aria-label="Voice volume" type="range" min="0" max="100" value="${audio.voiceVolume * 100}"></label><label class="settings-row"><span>Reduced motion<small>Calmer decorations and no confetti</small></span><input id="pref-reduced" type="checkbox" ${renderer.reduced ? "checked" : ""}></label><div class="button-row"><button id="preview-audio" class="secondary">Preview the showroom ♪</button><button id="settings-done" class="primary">All set ↗</button></div><section class="career-reset-card"><h3>Conversation privacy</h3><p>Dialogue is AI-generated using Google’s cloud service. The game sends relevant${
""} character and career context. Private conversation memory supports returning customers; raw history lasts up to 30 days. Spoken lines are also sent to Google Cloud Text-to-Speech. Replay audio stays briefly in this tab’s memory and is cleared on account changes. Set voice volume to zero to disable speech requests. Clear conversation memory whenever you like. Purchases, game consequences, scores and daily allowances remain.</p><button id="ai-export" class="secondary">Export conversation history</button><button id="ai-clear-review" class="secondary">Clear conversation memory…</button></section><p class="menu-footer">Audio starts after interaction and falls silent when you leave the window. Preferences stay on this device, including after a career reset. Privacy and account settings are in Account & arcade.</p>${!tutorial ? '<section class="career-reset-card"><h3>A fresh start?</h3><p>Start from shift 1. Account bests and sound settings stay.</p><button data-new-career class="secondary">New career…</button><small>Opens Account & arcade → Reset game progress.</small></section>' : ""}`,
 back);
}
function showBusiness(tab = businessTab) {
  if (!game || tutorial) return;
  businessTab = tab;
  panel("business", "SUNSET MOTORS · YOUR NEXT QUESTIONABLE ADVANTAGE", `<h2 id="panel-title">${{ kit: "The briefcase.", crew: "Colleagues. Allegedly.",
 lot: "One car. Quite a history.", story: "This month at Sunset." }[tab]}</h2>${businessMarkup(game, tab)}<button id="business-done" class="primary business-return">${game.status === "report" ? "Back to the evening" : "Back to the lot"} ↗</button>`,
 game.status === "report" ? showReport : closePanel);
}
function lifestyleSummary(s, report = false) {
  const l = lifestyleFor(s), upgraded = report && l.tier > lifestyleAtDawn(s).tier;
  return `<section class="lifestyle-summary" data-lifestyle-tier="${l.tier}"><div class="lifestyle-heading"><span class="eyebrow">${upgraded ? "✦ LIFESTYLE UPGRADED THIS SHIFT" : "YOUR COMMISSION LIFESTYLE"}</span><strong>${l.name}</strong></div><div class="lifestyle-facts"><div><span>THE OUTFIT</span><strong>${l.outfit}${l.leader ? " · #1 gold pin" : ""}</strong></div><div><span>THE CAR</span><strong>${l.car}</strong></div><div><span>THE ADDRESS</span><strong>${l.home}</strong></div><div><span>TONIGHT’S FLEX</span><strong>${l.barActivity}</strong></div></div><div class="happiness-meter"><div><span>HAPPINESS</span><strong>${HAPPINESS} / 100 ↔</strong></div><div class="happiness-track" role="meter" aria-label="Happiness remains unchanged" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${HAPPINESS}"><i></i></div><p>${l.desire}</p></div>${report ? '<button class="secondary" data-lifestyle-open>Inspect my increasingly successful life ↗</button>' : ""}</section>`;
}
function lifestylePanel(s) {
  const { look: l, earnings, proof } = lifestyleProgress(s), next = l.next;
  return `<p class="panel-intro">The clothes get sharper. The car gets louder. Your apartment gets less likely to contain another person.</p><div class="lifestyle-portrait">${lifestylePortrait(l)}</div>${lifestyleSummary(s)}<p class="lifestyle-observation">“${l.object}”</p>${next ? `<section class="lifestyle-next"><span class="eyebrow">SURELY THIS NEXT ONE WILL DO IT</span><h3>${next.name}</h3><p>${lifestyleRequirement(next)}.</p><label>Career earnings <strong>${cash(s.totalEarned)} / ${cash(next.earned)}</strong></label><div class="lifestyle-track"><i style="width:${earnings}%"></i></div><label>Sales or monthly awards <strong>${s.totalSales}/${next.sales} sales · ${s.awards}/${next.awards} awards</strong></label><div class="lifestyle-track"><i style="width:${proof}%"></i></div></section>` : '<div class="lifestyle-next"><h3>You own the complete lifestyle.</h3><p>Personal fulfilment was apparently a separate trim level. The sales leaderboard keeps going.</p></div>'}<ol class="lifestyle-ladder">${LIFESTYLES.map((item,
 i) => `<li class="${i === l.tier ? "current" : i < l.tier ? "owned" : "locked"}"><span>${i <= l.tier ? "✓" : i + 1}</span><div><strong>${item.name}${i === l.tier ? " · your life now" : ""}</strong><p>${item.outfit} · ${item.car}</p><small>${lifestyleRequirement(item)}</small></div></li>`).join("")}</ol><p class="menu-footer">Lifestyle milestones unlock automatically from this career’s lifetime earnings and sales or monthly awards. They cost no wallet cash and give no sales bonuses. Spending on useful upgrades or starting a new month keeps your earned lifestyle. Leading the current monthly whiteboard adds a gold lapel pin; Chad can take that lead back. Resetting the career starts from the borrowed blazer again.</p>`;
}
function boardRows(s, large = false) {
  return standings(s).map((r, i) => `<div class="board-row ${r.id === "you" ? "you" : ""}"><span>${i + 1}</span><i class="board-dot" style="background:${r.color}"></i><span>${r.name}${r.id === "you" ? " · " + rank(s.totalSales) : ""}</span><b>${r.sales} cars${large ? " · " + cash(r.earned) : ""}</b></div>`).join("");
}
function career(tab = "board", back = closePanel) {
  const s = game || progress.career;
  if (!s) {
    help(welcome);
    return;
  }
  careerTab = tab;
  const tabs = `<div class="career-tabs"><button data-tab="skills" class="${tab === "skills" ? "selected" : ""}">Skills · Lv ${levelInfo(s).level}${levelInfo(s).points ? " +" + levelInfo(s).points : ""}</button><button data-tab="board" class="${tab === "board" ? "selected" : ""}">Whiteboard</button><button data-tab="workshop" class="${tab === "workshop" ? "selected" : ""}">Upgrades</button><button data-tab="leads" class="${tab === "leads" ? "selected" : ""}">Leads</button><button data-tab="lifestyle" class="${tab === "lifestyle" ? "selected" : ""}">Lifestyle</button></div>`;
  let content = "";
  if (tab === "board") content = `<p class="panel-intro">Most cars sold wins. Commission breaks ties. ${DAYS - s.day + 1} shift${DAYS - s.day + 1 === 1 ? "" : "s"} left this month.</p>${!tutorial ? expansionRecap(s) : ""}${boardRows(s,
 true)}<div class="report-numbers"><div class="number-tile"><strong>${cash(s.wallet)}</strong><span>AVAILABLE TO INVEST</span></div><div class="number-tile"><strong>${s.totalSales}</strong><span>CAREER SALES</span></div><div class="number-tile"><strong>${s.awards}</strong><span>MONTHLY AWARDS</span></div></div><button id="public-board" class="secondary">Arcade leaderboards ↗</button><p class="menu-footer">The dealership whiteboard is your career’s local monthly contest. Arcade boards compare players’ best monthly commission, monthly sales, and career sales automatically when signed in.</p>`;
  else if (tab === "workshop") content = `<p class="panel-intro">${cash(s.wallet)} available. ${s.status === "playing" ? "Invest after your shift ends." : "A little investment goes a long way."}</p>${UPGRADES.map((u) => `<div class="upgrade"><div><h3>${u.name} <span style="color:#b28b54">${"●".repeat(s.skills[u.id])}${"○".repeat(3 - s.skills[u.id])}</span></h3><p>${u.desc}</p></div><button data-upgrade="${u.id}" ${s.status === "playing" || s.skills[u.id] >= 3 || s.wallet < u.cost * (s.skills[u.id] + 1) ? "disabled" : ""}>${s.skills[u.id] >= 3 ? "Maxed out" : cash(u.cost * (s.skills[u.id] + 1)) + " ↗"}</button></div>`).join("")}`;
  else if (tab === "skills") content = tutorial ? "<p>Practice is for learning the basics. Earn XP and allocate talents in your real career.</p>" : skillsMarkup(s);
  else if (tab === "lifestyle") content = lifestylePanel(s);
  else content = `<p class="panel-intro">A “maybe” can be tomorrow’s commission. Follow-ups return in one or two shifts, but they’re never guaranteed.</p><h3 class="section-heading">Pencilled-in follow-ups</h3><div class="leads-list">${s.leads.length ? s.leads.map((l) => `<p><strong>${NAMES[l.name]}</strong> · ${TYPES[l.type].label}<br>Due in ${Math.max(0,
 l.day - ((s.month - 1) * DAYS + s.day))} shift(s) · ${Math.round(l.commitment)}% interested</p>`).join("") : "No follow-ups yet. End a conversation with “Let’s catch up tomorrow.”"}</div><h3 class="section-heading">Your past is on its way back</h3><div class="leads-list">${s.callbacks.length ? s.callbacks.map((l) => `<p><strong>${NAMES[l.name]}</strong> · ${l.reason === "honest" ? "Bringing a cousin" : "Has questions about their " + CARS[l.car].name}<br>Due in ${Math.max(0,
 l.day - ((s.month - 1) * DAYS + s.day))} shift(s) · ${l.reason === "air" ? "The premium air has escaped" : l.reason === "honest" ? "Word of mouth. The nice kind." : "Word of mouth. The loud kind."}</p>`).join("") : "Every signed deal leaves a memory. Your future self sends regards."}</div><h3 class="section-heading">The lot lately</h3>${s.log.map((l) => `<div class="log-entry">${escapeText(l)}</div>`).join("") || '<p class="panel-intro">A clean slate. Make the first sale.</p>'}`;
  panel("career", `MONTH ${s.month} · ${rank(s.totalSales).toUpperCase()}`, `<h2 id="panel-title">${tab === "skills" ? "Lord of the small print." : tab === "lifestyle" ? "Everything you thought you wanted." : "Your name on the board."}</h2>${tabs}${tab === "lifestyle" ? characterProfile(s) : ""}${tab === "board" && !tutorial ? xpMarkup(s) : ""}${content}<div class="button-row"><button id="career-done" class="primary">${s.status === "report" ? "Back to the shift report" : "Back to the lot"} ↗</button></div>`,
 back);
  $("panel").classList.toggle("skills-panel", tab === "skills");
}
function showReport() {
  const s = game;
  if (!s?.lastReport) return;
  const r = s.lastReport, monthEnd = s.day === DAYS, winner = standings(s)[0], look = lifestyleFor(s);
  panel("report", `5:00 PM · CLOCKED OUT · SHIFT ${s.day} / ${DAYS}`, `<h2 id="panel-title">${monthEnd ? r.monthWon ? "That mug is yours." : "A month in the books." : r.sales >= 3 ? "Now that’s a good day." : r.sales ? "Keys handed over." : "Even legends have Mondays."}</h2><p class="panel-intro">${monthEnd ? `${winner.name} tops the whiteboard with ${winner.sales} sales. ${r.monthWon ? "Employee of the Month comes with a $1,500 bonus and deeply limited bragging rights." : "The next month is a fresh race. Your skills and career carry over."}` : "Eight hours. One lanyard. Several wildly different interpretations of “a good deal.”"}</p><div class="report-numbers"><div class="number-tile"><strong>${r.sales}</strong><span>CARS SOLD</span></div><div class="number-tile"><strong>${cash(r.earned)}</strong><span>TODAY’S EARNINGS</span></div><div class="number-tile"><strong>#${standings(s).findIndex((x) => x.id === "you") + 1}</strong><span>MONTHLY POSITION</span></div></div>${!tutorial ? xpMarkup(s) : ""}${r.bonus ? '<div class="report-award"><strong>Daily hustle complete · +$350</strong><p>Three keys. Three happy drivers. One very smug salesperson.</p></div>' : ""}${s.daily.bingo === 1 ? '<div class="report-award bingo-award"><strong>Boss bingo · +$750 included in earnings</strong><p>Three boxes. One bonus. Management calls this a substitute for a pension.</p></div>' : ""}${r.monthWon ? '<div class="report-award"><strong>★ Employee of the Month · +$1,500</strong><p>The mug says “Worl' +
'd’s Okayest Closer.” The money spends beautifully.</p></div>' : ""}${anticsRecap(s) ? `<div class="antics-recap"><strong>THE BITS PAYROLL DOESN’T CAPTURE</strong><p>${anticsRecap(s)}</p></div>` : ""}${boardRows(s,
 true)}${!tutorial ? expansionRecap(s) : ""}${lifestyleSummary(s, true)}${!tutorial && r.evening.seen ? nightMarkup(s) : ""}${!r.evening.seen ? `<div class="afterwork-invite"><span class="eyebrow">THE LOT IS CLOSED. THE STORIES ARE OPEN.</span><h3>Where does your day end?</h3>${r.evening.venue ? '<button id="evening-resume" class="primary">Continue your evening ↗</button>' : `<div class="evening-destinations"><button data-evening="bar"><strong>${look.tier ? look.barActivity : "Drinks with the closing crew"}</strong><small>${look.bar} · with Chad, Deb & Gary</small><span>“First round is a business expense.” ↗</span></button><button data-evening="home"><strong>${look.tier ? look.homeActivity : "TV dinner. Group chat. Solitude."}</strong><small>${look.home} · the group chat is still free</small><span>“Dinner for one. Payments for years.” ↗</span></button></div>`}</div>` : ""}<div class="button-row">${r.evening.seen ? `<button id="next-day" class="primary">${monthEnd ? "Start the next month" : "Clock in for shift " + (s.day + 1)} · 9 AM ↗</button>` : ""}<button id="report-upgrades" class="secondary">Invest in yourself</button></div><p class="menu-footer">${tutorial ? "PRACTICE ONLY · No earnings or progress from this shift are saved." : "Your career is saved. Returning leads, upgrades, and commissions continue next shift."}</p>`,
 () => {
  });
}
function showEvening() {
  if (!game?.lastReport?.evening?.venue || game.lastReport.evening.seen) {
    showReport();
    return;
  }
  if (aiResult?.scene.kind === "evening" && aiResult.scene.target === game.lastReport.evening.venue && aiResult.save?.state?.career?.day === game.day) {

    showAiPanel();
    return;
  }
  void openAi({ kind: "evening", target: game.lastReport.evening.venue });
}
function bingoMarkup(s) {
  const list = bingoTasks(s), done = list.filter((t) => t.done).length;
  return `<div class="bingo-banner"><span class="eyebrow">THE BOSS'S COMPLETELY NORMAL BINGO</span><h3>${s.daily.bingo === 1 ? "BINGO. Payroll is devastated." : "Three stamps. One questionable incentive."}</h3><p>${s.daily.bingo === 2 ? "Your saved shift keeps its original rules. A fresh bingo board starts tomorrow." : s.daily.bingo === 1 ? "$750 paid automatically. Already included in today’s earnings." : `Complete all three for +${cash(BINGO_PRIZE)}. One sale can stamp several boxes. The board changes each shift.`}</p><strong>${done} / 3 stamps${s.daily.bingo === 1 ? " · PAID" : ""}</strong></div><div class="bingo-grid">${list.map((t) => `<article class="bingo-tile ${t.done ? "stamped" : ""}"><div class="bingo-stamp" aria-label="${t.done ? "Complete" : "Incomplete"}">${t.done ? "✓" : "○"}</div><h3>${t.title}</h3><p>${t.line}</p><strong>${t.count} / ${t.goal}</strong></article>`).join("")}</div><p class="menu-footer">Actual signed sales count. Follow-ups, rivals and complaints do not. Cash is credited once when the final box is stamped.</p>`;
}
function customers(tab = plannerTab) {
  if (!game || game.status !== "playing") return;
  plannerTab = tab;
  const s = game;
  const tabs = `<div class="career-tabs planner-tabs"><button data-planner="leads" class="${tab === "leads" ? "selected" : ""}">Lead planner · ☕ ${s.daily.coffees}</button><button data-planner="bingo" class="${tab === "bingo" ? "selected" : ""}">Boss bingo · ${bingoTasks(s).filter((t) => t.done).length}/3</button><button data-planner="stock" class="${tab === "stock" ? "selected" : ""}">Stock · ${s.daily.stock.reduce((n,
 v) => n + v, 0)}</button></div>`;
  let body = tab === "stock" ? inventoryMarkup(s) : bingoMarkup(s);
  if (tab === "leads") body = `<p class="panel-intro">Plan while the clock is paused. See the best in-stock car within each shopper’s original budget. Coffee buys time; it does not promise a sale.</p><div class="planner-tools"><label>Prioritise <select id="planner-sort"><option value="urgent" ${plannerSort === "urgent" ? "selected" : ""}>Leaving soon</option><option value="commission" ${plannerSort === "commission" ? "selected" : ""}>Commission</option><option value="fit" ${plannerSort === "fit" ? "selected" : ""}>Customer fit</option></select></label><span>☕ ${s.daily.coffees}/3 cups left</span></div><p class="coffee-rules">Send a coffee: +30 patience, then up to 45 shift minutes without patience loss or rival poaching, until closing. Delivery spends 5 minutes. Gary considers this a promotion.</p><div class="lead-cards">${plannedCustomers(s,
 plannerSort).map((c) => {
    const pick = recommendation(s, c), held = coffeeActive(s, c), angry = complaint(c);
    return `<article class="lead-card" data-lead="${c.id}"><div class="lead-heading"><span class="avatar portrait">${portraitSVG(c)}</span><div><h3>${NAMES[c.name]}${angry ? " · has receipts" : ""}</h3><small>${TYPES[c.type].label} · ${cash(c.budget)} budget</small></div><strong class="${c.patience < 25 ? "urgent-lead" : ""}">${held ? "☕ " + coffeeLeft(s,
 c) + " min" : Math.round(c.patience) + "% patience"}</strong></div><div class="lead-match">${angry ? escapeText(memoryLabel(c)) + ". They want answers about their previous deal." : pick ? `${carSVG(CARS[pick.car])}<div><strong>${CARS[pick.car].name} · ${pick.fit}% fit</strong><small>${cash(CARS[pick.car].price)} · ${cash(pick.commission)} base + featured commission</small></div>` : "No in-stock model fits their original budget. A discount may help; pressure has consequences."}</div><div class="lead-actions"><button class="primary" data-customer="${c.id}" ${s.dialog ? "disabled" : ""}>Walk over & chat ↗</button><button data-coffee="${c.id}" ${s.dialog || s.daily.coffees === 0 || held || s.time >= DAY_SECONDS - 5 / 480 * DAY_SECONDS ? "disabled" : ""}>${held ? "☕ Mug protected" : "☕ Send coffee · 5 min"}</button></div></article>`;
  }).join("") || '<p class="empty-floor">No available shoppers. Close the planner to let the shift move on.</p>'}</div>`;
  panel("customers", "YOUR POCKET GUIDE TO QUESTIONABLE SUCCESS", `<h2 id="panel-title">Work smarter. Smile harder.</h2>${tabs}${body}<button id="planner-done" class="primary">Back to the lot ↗</button>`,
 closePanel);
}
function prospectsMarkup(full = false) {
  const list = (game?.customers || preview.customers).filter((c) => c.status === "browsing").sort((a, b) => Number(!!b.memory) - Number(!!a.memory) || a.id - b.id);
  return list.length ? list.slice(0, full ? 12 : 5).map((c) => `<button class="prospect" data-customer="${c.id}" aria-label="Speak to ${NAMES[c.name]}, ${TYPES[c.type].label}"><span class="avatar portrait">${portraitSVG(c)}</span><span class="prospect-text"><strong>${NAMES[c.name]}${c.memory ? complaint(c) ? " !" : " ★" : c.visits ? " ↩" : ""}</strong><small>${coffeeActive(game || preview,
 c) ? "☕ Coffee protection" : c.patience < 25 ? "About to leave!" : c.id === (game || preview).expansion.story.customer ? "★ FINALE BUYER" : memoryLabel(c) || (partyFor(game || preview,
 c) ? "Buying committee" : TYPES[c.type].label)}</small><span class="patience"><i style="width:${c.patience}%;background:${c.patience < 25 ? "#ce8655" : "#8aaa8d"}"></i></span></span><span class="prospect-arrow">↗</span></button>`).join("") : '<p class="empty-floor">A quiet moment. More customers will be along shortly.</p>';
}
function updateProspects() {
  const list = (game?.customers || preview.customers).filter((c) => c.status === "browsing").sort((a, b) => Number(!!b.memory) - Number(!!a.memory) || a.id - b.id).slice(0,
 5), key = JSON.stringify(list.map((c) => [c.id, c.name, c.type, c.skin, c.visits, c.memory?.reason, c.patience < 25, coffeeActive(game || preview,
 c)]));
  if (key !== lastProspects) {
    const focused = $("prospects").contains(document.activeElement) ? document.activeElement.closest("[data-customer]")?.dataset.customer : null;
    $("prospects").innerHTML = prospectsMarkup();
    lastProspects = key;
    if (focused) $("prospects").querySelector(`[data-customer="${focused}"]`)?.focus({ preventScroll: true });
  }
  for (const c of list) {
    const bar = $("prospects").querySelector(`[data-customer="${c.id}"] .patience i`);
    if (bar) {
      bar.style.width = c.patience + "%";
      bar.style.background = c.patience < 25 ? "#ce8655" : "#8aaa8d";
    }
  }
}
function escapeText(s) {
  return s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}
const talentBluffRisk = (d, id) => managerRisk(game, d, id, bluffRisk(d, id));
function choiceButton(id, title, hint, index, extra = "") {
  const d = game.dialog, c = game.customers.find((c2) => c2.id === d.customer), offer = id.startsWith("adapt:") ? adaptiveOffer(game, c, d) : null,
 action = offer?.action || id;
  const labels = { listen: "Listen", joke: "Break the ice", push: "Assume urgency", mirror: "Fake familiarity", needs: "Match priorities", drive: "Test drive",
 hype: "Sell the status", payment: "Payment fog", guilt: "Family guilt", numbers: "Show the total", proof: "Use evidence", space: "Give them space",
 manager: "Manager theatre", scarcity: "Invent competition", care: "Useful extra", finish: "Appearance extra", green: "Efficiency extra", air: "Sell atmosphere",
 none: "No extras", close: "Ask for the sale", discount: "$1,800 off", assume: "Assume the sale", followup: "Follow up", rehearse: "Low-stakes theatre",
 phone: "Risky theatre", bank: "Bank the bluff", repair: "Offer $180 goodwill", spin: "Spin the complaint", pass: "Pass to Gary", "committee:concede": "Accept the counteroffer",
 "switch-car": "Change the car", "committee:prove": "Answer their concern" };
  const trait = d.stage === "drive" ? driveTrait(game, driveEffect(c, selectedCar(game, d), d.drive.round, action)?.amount || 0) : choiceTrait(game,
 d.stage, action), traitLabel = trait ? `${salesperson(game).short} ${trait > 0 ? "+" : ""}${trait}` : "";
  const trained = d.stage === "drive" ? talentDrive(game, driveEffect(c, selectedCar(game, d), d.drive.round, action)?.amount || 0) : talentChoice(game,
 d.stage, action);
  const history = historyAdjustment(game, c, d.stage, action);
  if (history) hint += ` ${history > 0 ? "+" : ""}${history} commitment from known needs or a repeated return-visit tactic.`;
  const spoken = offer?.title || speechLine(game, c, d, id), product = d.stage === "extras" ? EXTRAS.find((e) => e.id === action) : null;
  if (spoken) title = escapeText(spoken);
  if (product) hint = hint.replace(product.text, "");
  if (action === "drive" && d.drive) hint = "Already driven. One test drive per customer; the valet has other plans.";
  const disabled = d.stage === "return" && action === "repair" && game.wallet < 180 || action === "drive" && d.drive, cost = id === "committee:prove" ? 8 : id === "committee:concede" ? 6 : id === "switch-car" ? 5 : offer ? offer.cost : action === "drive" && d.stage !== "drive" ? "5 + 3 × 6" : choiceMinutes(d.stage,
 action);
  return `<article class="reply-option ${extra}"><button class="choice ${extra}" data-choice="${id}" aria-describedby="choice-hint-${index}" ${disabled ? "disabled" : ""}><span class="choice-num">${index + 1}</span><span class="choice-approach">${offer ? "✦ " : ""}${labels[action] || "On the road"}</span><strong>${title}</strong>${product ? `<span class="choice-price">${product.name} · ${cash(product.price)} · +${cash(product.commission + extraMargin(game,
 true))} commission</span>` : action === "repair" ? '<span class="choice-price">$180 from your wallet</span>' : ""}<span class="choice-time">◷ ${cost} min${["rehearse",
 "phone"].includes(action) ? ` · ${talentBluffRisk(d, action)}% caught` : ""}${offer ? ` · ${offer.bonus > 0 ? "+" : ""}${offer.bonus} context` : ""}</span>${history ? `<span class="history-effect">${history > 0 ? "+" : ""}${history} remembered context</span>` : ""}${trained ? `<span class="talent-bonus">Talents +${trained} commitment</span>` : ""}${traitLabel ? `<span class="character-effect ${trait < 0 ? "weak" : ""}">${traitLabel} commitment</span>` : ""}</button><details class="choice-info"><summary aria-label="Details: ${labels[action] || "On the road"}">Why?</summary><small id="choice-hint-${index}">${hint}</small></details></article>`;
}
function dialogueOptions(extra = {}) {
  return { voice: { ...speech.status(aiResult?.operationId), enabled: speech.enabled() }, onReplay: () => speech.replay(aiResult?.operationId),
 onStop: () => speech.skip(), messages: chat.messages(speech.operationId === aiResult?.operationId ? aiResult?.operationId : null, (part) => speech.visible(part)),
 conversationId: chat.id, historyState, onHistoryRetry: () => void restoreChat(aiResult), busy: !aiReady(), beat: aiBeat, reduced: renderer.reduced,
 quota: aiState.quota, onChoice: selectAi, onRecover: () => void conversations?.connect(), ...extra };
}
function renderConversation() {
  const root = $("conversation"), d = game?.dialog, opening = aiWaiting() && ["customer", "tutorial"].includes(aiBeat.scene.kind);
  root.hidden = !d && !opening || paused || platformPaused || $("panel").open;
  if (root.hidden) return;
  const matched = aiResult && (tutorial ? aiResult.scene.kind === "tutorial" : aiResult.scene.kind === "customer" && aiResult.scene.target === String(d?.customer));
  renderAiDialogue(root, matched ? aiResult : null, dialogueOptions({ practice: !!tutorial, onDone: () => {
    if (!aiReady() || speech.blocking) return;
    if (!matched) {
      void openAi({ kind: tutorial ? "tutorial" : "customer", target: tutorial ? String(game.persona) : String(d.customer) });
      return;
    }
    if (tutorial) {
      finishTutorial();
      return;
    }
    if (finishConversation(game)) {
      speech.stop();
      clearChat();
      aiBeat = null;
      conversations.result = null;
      root.dataset.aiKey = "";
      persist(true);
      render();
      focusPlay();
    }
  }, doneLabel: tutorial ? "Finish training" : "Back to the lot" }));
}
function beginAiBeat(scene, playerLine = "") {
  const customer = scene.kind === "customer" || scene.kind === "tutorial" && aiResult?.scene.kind === "tutorial" ? game?.customers.find((c) => c.id === game.dialog?.customer) : null,
 same = aiResult?.scene.kind === scene.kind && aiResult.scene.target === scene.target;
  const speaker = same ? aiResult.lines[0]?.speaker : scene.kind === "customer" && customer ? NAMES[customer.name] : scene.kind === "tutorial" ? "Deb" : scene.kind === "staff" ? beginLotExchange(structuredClone(game),
 scene.target)?.speaker : "After hours";
  aiBeat = {
    id: ++aiBeatId,
    scene,
    playerLine,
    speaker,
    stage: game?.dialog?.stage,
    startedAt: performance.now(),
    waiting: true,
    recovering: false,
    portrait: customer && ["customer", "tutorial"].includes(scene.kind) ? "data:image/svg+xml," + encodeURIComponent(portraitSVG(customer, "neutral").replace("<svg",
 '<svg xmlns="http://www.w3.org/2000/svg"')) : null
  };
  clearTimeout(saveTimer);
  clearInput();
  void audio.unlock();
  if (["staff", "evening"].includes(scene.kind)) showAiPanel();
  dirty = true;
  render();
  return aiBeat;
}
async function requestAi(scene, choiceId = null) {
  if (!aiReady() || speech.blocking || !conversations) return;
  const choice = choiceId && aiResult?.choices.find((c) => c.choiceId === choiceId);
  if (choiceId && !choice) return;
  chat.begin(choice?.text || "");
  if (!choice) {
    historyState = "";
    historyEpoch++;
  }
  const snapshot = structuredClone(progress), uid = saves?.uid, beat = beginAiBeat(scene, choice?.text || "");
  speech.begin({ player: !!choice });
  try {
    await saveQueue.catch(() => {
    });
    if (aiBeat !== beat || identityLoading || resetting || !owned || uid !== saves?.uid) return;
    if (choiceId) await conversations.select(snapshot, choiceId);
    else {
      analytics.track("lot_dialogue", { action: "start", scene: scene.kind });
      await conversations.open(snapshot, scene);
    }
  } catch {
    if (aiBeat === beat) aiStatus({ kind: "error", reason: "CONVERSATION_UNAVAILABLE" });
  }
}
async function openAi(scene) {
  return requestAi(scene);
}
async function selectAi(choiceId) {
  if (aiResult) return requestAi(aiResult.scene, choiceId);
}
function renderAiPanel() {
  const root = $("ai-panel-conversation");
  if (!root || !["evening", "explore"].includes(panelKind)) return;
  const scene = aiBeat?.scene || aiResult?.scene;
  if (!scene) return;
  const matched = aiResult?.scene.kind === scene.kind && aiResult.scene.target === scene.target, evening = scene.kind === "evening";
  renderAiDialogue(root, matched ? aiResult : null, dialogueOptions({ onDone: () => {
    if (!aiReady() || speech.blocking) return;
    speech.stop();
    if (evening) showReport();
    else endLotExchange();
  }, doneLabel: evening ? "Back to the shift report" : "Back to the lot" }));
}
function showAiPanel() {
  const scene = aiBeat?.scene || aiResult?.scene;
  if (!scene) return;
  const evening = scene.kind === "evening";
  panel(evening ? "evening" : "explore", evening ? "AFTER HOURS" : "SUNSET MOTORS", '<div id="ai-panel-conversation"></div>', () => {
    if (aiReady() && !speech.blocking) {
      speech.stop();
      if (evening) showReport();
      else endLotExchange();
    }
  });
  renderAiPanel();
  if (evening) audio.setScene(game.lastReport.evening.venue);
}
function receiveAi(result, { dialogueOnly = false, restored = false } = {}) {
  if (!result) {
    speech.clear();
    clearChat();
    aiResult = null;
    aiBeat = null;
    $("conversation").dataset.aiKey = "";
    if (["evening", "explore"].includes(panelKind)) closePanel();
    dirty = true;
    render();
    return;
  }
  aiResult = result;
  chat.accept(result);
  if (aiBeat) aiBeat.waiting = false;
  if (!restored) speech.reply(result);
  if (restored) {
    speech.stop();
    aiBeat = null;
    void restoreChat(result);
  }
  if (!dialogueOnly && ["staff", "evening"].includes(result.scene.kind) && !$("ai-panel-conversation")) aiPanelPending = true;
  if (result.practiceState && !dialogueOnly) {
    game = normalize(result.practiceState).career;
  } else if (result.save && !dialogueOnly) {
    const playing = !!game;
    progress = normalize(result.save.state);
    if (playing && !tutorial) game = progress.career;
  }
  if (!dialogueOnly && !restored) {
    aiApplying = true;
    try {
      for (const event of result.events || []) onEvent(event);
    } finally {
      aiApplying = false;
    }
    analytics.track("lot_dialogue", { action: result.status === "fallback" ? "fallback" : "complete", scene: result.scene.kind });
  }
  dirty = true;
}
async function restoreChat(result) {
  if (!result || !conversations?.session) return;
  const epoch = ++historyEpoch, uid = saves?.uid, { careerId, memoryGeneration } = conversations.session, id = result.conversationId;
  historyState = "loading";
  dirty = true;
  try {
    const page = await conversations.call("lotHistory", { careerId, conversationId: id, after: null }, uid);
    if (epoch !== historyEpoch || uid !== saves?.uid || chat.id !== id || conversations.session?.careerId !== careerId || page.memoryGeneration !== memoryGeneration) return;
    chat.restore(id, page.conversations.find((c) => c.id === id)?.turns || []);
    historyState = "";
  } catch {
    if (epoch === historyEpoch) historyState = "error";
  }
  dirty = true;
}
async function exportAiHistory() {
  try {
    const data = await conversations.exportHistory(), url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" })),
 a = document.createElement("a");
    a.href = url;
    a.download = "lot-legend-ii-conversations.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    toast("Conversation history exported.");
  } catch (error) {
    toast(error.message);
  }
}
async function clearAiMemory() {
  speech.clear();
  clearChat();
  try {
    await conversations.clearMemory();
    aiResult = null;
    $("conversation").dataset.aiKey = "";
    toast("Conversation memory cleared. Your career and daily allowance are unchanged.");
  } catch (error) {
    toast(error.message);
  }
}
function aiStatus(state) {
  const reason = state.quota?.reason || state.reason, previous = aiState.quota?.reason || aiState.reason;
  if (state.kind === "limit" && reason !== previous && ["PERSONAL_DAILY_LIMIT", "GLOBAL_DAILY_LIMIT"].includes(reason)) analytics.track("lot_dialogue",
 { action: reason === "PERSONAL_DAILY_LIMIT" ? "personal_limit" : "global_limit", scene: aiResult?.scene.kind || "customer" });
  if (["thinking", "pending"].includes(state.kind) && !state.quota) state = { ...state, quota: aiState.quota };
  aiState = state;
  if (aiBeat) {
    aiBeat.recovering = state.kind === "pending";
    if (!["ready", "thinking", "pending"].includes(state.kind)) aiBeat = null;
  }
  clearInput();
  if (state.kind !== "ready" && !aiWaiting()) audio.setActive(false);
  if (!platformPaused) aiGate.show(state, { inline: !!aiBeat || !!game });
  if (state.kind === "ready" && game && aiPanelPending && !platformPaused && !paused && !["settings", "help"].includes(panelKind)) {
    aiPanelPending = false;
    showAiPanel();
  }
  dirty = true;
  render();
}
function render() {
  if (!platformPaused && !paused && !$("panel").open && aiPanelPending && (aiReady() || aiWaiting()) && game) {
    aiPanelPending = false;
    showAiPanel();
  }
  dirty = false;
  const event = currentChaos(game);
  $("chaos-card").hidden = !event || !!game?.dialog || paused || platformPaused || $("panel").open;
  if (event) {
    $("chaos-title").textContent = event.icon + " " + event.title;
    $("chaos-copy").textContent = chaosCopy(game);
    $("chaos-countdown").textContent = chaosLeft(game) + " shift min left";
    $("chaos-progress").style.width = Math.min(100, chaosLeft(game) / 70 * 100) + "%";
  }
  const s = game || progress.career;
  $("day-label").textContent = s ? `MONTH ${s.month} · SHIFT ${s.day} / ${DAYS}` : "YOUR NEXT BIG THING";
  const clock = shiftClock(s);
  $("clock").textContent = s ? clock.label : "9 AM – 5 PM";
  $("watch-time").textContent = clock.label;
  $("watch-left").textContent = clock.left;
  $("watch-phase").textContent = clock.phase;
  $("watch-goal").textContent = `${s?.daily.sales || 0}/3 sales · ${cash(s?.daily.earned || 0)} today`;
  $("watch-hour").setAttribute("transform", `rotate(${(9 + clock.elapsed / 60) * 30} 24 24)`);
  $("watch-minute").setAttribute("transform", `rotate(${clock.elapsed * 6} 24 24)`);
  $("watch-progress").style.width = clock.elapsed / 480 * 100 + "%";
  $("shift-watch").classList.toggle("urgent", clock.remaining <= 60);
  $("shift-watch").hidden = !game || s.status !== "playing" || $("panel").open || paused;
  $("shift-watch").setAttribute("aria-label", `Shift clock ${clock.label}. ${clock.left}. ${clock.phase}.`);
  $("shift-progress").style.width = (s ? s.time / DAY_SECONDS * 100 : 0) + "%";
  $("earnings").textContent = cash(s?.monthEarned || 0);
  $("earnings").classList.toggle("large-value", (s?.monthEarned || 0) >= 1e5);
  $("reputation").textContent = `${Math.round(s?.reputation ?? 60)} / 100`;
  $("zone-name").textContent = s ? zoneAt(s.player.x, s.player.y) : "THE MAIN SHOWROOM";
  $("sales").innerHTML = `${s?.monthSales || 0} <em>cars</em>`;
  const stamps = s ? bingoTasks(s).filter((t) => t.done).length : 0;
  $("bingo-summary").textContent = s?.daily.bingo === 1 ? "✓ BINGO · $750 paid" : s?.daily.bingo === 2 ? "Boss bingo starts next shift" : `Boss bingo · ${stamps}/3 · +$750`;
  $("briefcase").disabled = !game || !!tutorial;
  $("briefcase").title = game ? `${game.expansion.kit.slots.length - game.expansion.kit.spent.length} tools left · briefcase, crew, trade-ins and monthly story` : "Start a career first";
  const xp = levelInfo(s);
  $("career-level").textContent = tutorial ? "Practice" : `Lv ${xp.level}${xp.points ? " · +" + xp.points : ""}`;
  $("career-xp").style.width = (tutorial ? 0 : xp.fraction * 100) + "%";
  $("career-open").classList.toggle("has-points", !tutorial && xp.points > 0);
  $("xp-open").hidden = !!tutorial;
  $("xp-open").classList.toggle("has-points", xp.points > 0);
  $("xp-label").textContent = `Level ${xp.level} · ${xp.title}`;
  $("xp-caption").textContent = `${xp.needed ? xp.current + " / " + xp.needed + " XP" : "Max level"} · ${xp.points} points · view skills ↗`;
  const look = lifestyleFor(s);
  $("lifestyle-name").textContent = look.name;
  $("lifestyle-caption").textContent = (look.leader ? "#1 pin · " : "") + `Happiness ${HAPPINESS}/100 · view your life ↗`;
  updateProspects();
  $("mini-board").innerHTML = boardRows(s || preview);
  $("goal-dots").innerHTML = [0, 1, 2].map((i) => `<i class="${(s?.daily.sales || 0) > i ? "filled" : ""}"></i>`).join("");
  $("daily-goal").textContent = s?.daily.sales >= 3 ? "Target met! +$350 at closing" : "Sell 3 cars · +$350";
  $("boss-tip").textContent = s && !tutorial ? arcFor(s).beats[s.day - 1] : s ? EVENTS[s.day - 1].text : "“We’re not selling cars. We’re selling… okay, we’re selling cars.”";
  $("resume").textContent = game?.dialog ? "Back to the conversation ↗" : "Back to the lot ↗";
  $("pause-context").textContent = game?.dialog ? "Finish the conversation before walking the floor again." : "The customers can wait. For once.";
  $("pause-new-career").hidden = !!tutorial;
  $("pause-banner").hidden = !paused || !game || platformPaused || $("panel").open;
  $("pause").setAttribute("aria-label", paused ? "Resume game" : "Pause game");
  $("pause").innerHTML = paused ? "▶ <span>Resume</span>" : "Ⅱ <span>Pause</span>";
  $("touch-controls").hidden = !controls();
  $("floor-hint").hidden = !game || !!game.dialog || paused || $("panel").open || renderer.overview;
  renderer.lotEnabled = !!game && !tutorial && controls();
  const near = game && nearbyCustomer(), thing = game && !tutorial && !near ? nearbyThing(game) : null;
  renderer.lotFocus = renderer.lotEnabled ? lotWalk?.id || thing?.id : null;
  if (game) {
    $("floor-hint").textContent = near ? `Say hello to ${NAMES[near.name]} · E / CHAT` : thing ? `${thing.title} · E / LOOK` : "Tap customers, cars or scenery · explore the lot";
    $("floor-hint").disabled = !controls() || !near && !thing;
    $("interact").innerHTML = near ? "CHAT<br><small>NEARBY</small>" : "LOOK<br><small>NEARBY</small>";
    $("interact").setAttribute("aria-label", near ? "Talk to " + NAMES[near.name] : thing ? "Look at " + thing.title : "Interact with nearby customers or objects");
  }
  if (saves?.state) $("save-status").textContent = { guest: "LOCAL CAREER", synced: "CLOUD SAVED", dirty: "SAVING…", offline: "OFFLINE · LOCAL SAVE",
 choice: "CHOOSE A SAVE", error: "SAVE NEEDS ATTENTION", unsupported: "NEWER SAVE VERSION" }[saves.state.kind] || "CAREER READY";
  renderConversation();
  renderAiPanel();
  renderTutorial();
}
function startTutorial(confirmed = false) {
  if (!aiReady() || tutorial || resetting || !owned || platformPaused) return;
  if (!progress.career && (!confirmed || !validPersona(selectedPersona))) {
    showCharacters("tutorial");
    return;
  }
  const persona = progress.career?.persona ?? selectedPersona;
  tutorialReturn = { game, paused, persona };
  tutorial = { phase: "deal", customer: 1, coffee: 2 };
  paused = false;
  coachKey = "";
  closePanel();
  void openAi({ kind: "tutorial", target: String(validPersona(persona) ? persona : 0) });
}
function finishTutorial() {
  if (!tutorial || identityLoading || resetting || !owned || platformPaused) return;
  const previous = tutorialReturn;
  clearChat();
  aiBeat = null;
  conversations.result = null;
  tutorial = null;
  tutorialReturn = null;
  coachKey = "";
  lastDialogue = "";
  closePanel();
  game = previous?.game || null;
  paused = previous?.paused || false;
  if (!game) {
    selectedPersona = previous?.persona ?? -1;
    start(true);
    return;
  }
  if (game.status === "report") {
    if (game.lastReport?.evening.venue && !game.lastReport.evening.seen) showEvening();
    else showReport();
  }
  toast("Back to your career. Deb has filed your imaginary paperwork.");
  render();
}
function graduation() {
  panel("training", "SUNSET MOTORS · STAFF DEVELOPMENT", `<h2 id="panel-title">Your lanyard is ready.</h2><div class="training-diploma"><span>★</span><strong>DEB’S SCHOOL OF<br>PLAUSIBLE CONFIDENCE</strong><p>One practice shift. Zero legally binding friendships.</p></div><p class="panel-intro">${progress.career ? "Your existing career is waiting exactly where you left it." : "Your real career starts at 9 AM, shift one, with a fresh whiteboard."} Practice earnings, upgrades and scores do not carry over. You can replay this tutorial from Help.</p>`,
 finishTutorial);
}
function tutorialAction(action) {
  if (!tutorial || identityLoading || resetting || !owned || platformPaused) return;
  if (action === "skip" || action === "finish") {
    finishTutorial();
    return;
  }
  if (action === "back") {
    (returnPanel || closePanel)();
    render();
    return;
  }
  if (paused) return;
  if (action === "meet" && tutorial.phase === "deal") approach(tutorial.customer);
  if (action === "planner" && tutorial.phase === "planner") customers("leads");
  if (action === "bingo" && tutorial.phase === "bingo") customers("bingo");
  if (action === "clockout" && tutorial.phase === "bingo" && panelKind === "customers" && plannerTab === "bingo") {
    closePanel();
    endDay(game, onEvent);
  }
  render();
}
function renderTutorial() {
  coach.hidden = true;
}
function togglePause() {
  if (!game || game.status !== "playing" || platformPaused || $("panel").open) return;
  paused = !paused;
  clearInput();
  if (paused) {
    speech.suspend();
    capture();
    persist(true);
  } else void audio.unlock();
  dirty = true;
  render();
  if (!paused) focusPlay();
}
function approach(id) {
  cancelLotWalk();
  if (!aiReady() || !game || identityLoading || platformPaused || resetting || game.status !== "playing") return;
  const c = game.customers.find((c2) => c2.id === id);
  if (!c || c.status !== "browsing") return;
  if (!practiceCanApproach(tutorial, id)) {
    toast("Deb says: finish the highlighted lesson first.");
    return;
  }
  if (["customers", "business"].includes(panelKind)) closePanel();
  if (paused) return;
  if (!greet(game, id, onEvent)) walkTo(game, c.x, c.y, c.id);
  clearInput();
  dirty = true;
  render();
}
function nearbyCustomer() {
  return game?.customers.filter((c) => c.status === "browsing" && practiceCanApproach(tutorial, c.id) && Math.hypot(c.x - game.player.x, c.y - game.player.y) < 100).sort((a,
 b) => Math.hypot(a.x - game.player.x, a.y - game.player.y) - Math.hypot(b.x - game.player.x, b.y - game.player.y))[0] || null;
}
function endLotExchange() {
  aiPanelPending = false;
  closePanel();
  render();
  focusPlay();
}
function openLotThing(id) {
  if (!controls() || tutorial) return false;
  const o = lotThings(game).find((o2) => o2.id === id);
  if (!o || thingDistance(game.player, o) > 48) return false;
  clearInput();
  game.player.target = 0;
  game.player.tx = game.player.x;
  game.player.ty = game.player.y;
  if (o.kind === "tradein") {
    showBusiness("lot");
    return true;
  }
  void openAi({ kind: "staff", target: id });
  return true;
}
function approachThing(o) {
  if (!controls() || tutorial) return;
  clearInput();
  if (openLotThing(o.id)) return;
  if (walkTo(game, o.sx, o.sy)) {
    lotWalk = { career: game, id: o.id };
    toast(`Taking a look at ${o.title}. Walk or tap elsewhere to cancel.`);
    dirty = true;
  }
}
function interact() {
  if (!controls()) return;
  cancelLotWalk();
  const c = nearbyCustomer();
  if (c) {
    greet(game, c.id, onEvent);
    clearInput();
    dirty = true;
    render();
  } else {
    const o = !tutorial && nearbyThing(game);
    if (o) openLotThing(o.id);
    else toast(tutorial ? "Get a little closer to a browsing customer." : "Walk up to a customer, car or object. E / LOOK to interact.");
  }
}
$("floor-hint").onclick = interact;
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  if (b.id === "ai-export") {
    void exportAiHistory();
    return;
  }
  if (b.id === "ai-clear-review") {
    b.textContent = "Confirm: clear remembered dialogue";
    b.id = "ai-clear-confirm";
    return;
  }
  if (b.id === "ai-clear-confirm") {
    void clearAiMemory();
    return;
  }
  if (!aiReady() && !b.closest(".ai-gate,#account-menu,.slop-menu") && !["help-done", "settings-done"].includes(b.id) && !(panelKind === "settings" && ["ai-export",
 "ai-clear-review", "ai-clear-confirm"].includes(b.id))) return;
  if (b.dataset.choice || b.dataset.talk || b.dataset.dealAction || b.dataset.lotReply) return;
  void audio.unlock();
  if (b.id === "lot-done") {
    endLotExchange();
    return;
  }
  if (b.dataset.lotReply) {
    if (panelKind !== "explore" || !lotExchange || identityLoading || platformPaused || resetting || !owned) return;
    const reply = answerLotExchange(game, lotExchange, b.dataset.lotReply);
    if (reply) {
      lotExchange.reply = reply;
      $("panel-body").innerHTML = lotExchangeMarkup(game, lotExchange);
      $("panel").scrollTop = 0;
      $("panel-body").querySelector(`[data-lot-reply="${reply.action}"]`)?.focus({ preventScroll: true });
      audio.fx(reply.action === "horn" ? "lot_horn" : "text");
      persist(true);
    }
    return;
  }
  if (b.hasAttribute("data-skill-open")) {
    career("skills", game?.status === "report" ? showReport : closePanel);
    return;
  }
  if (b.dataset.learn || b.id === "talent-respec") {
    if (!game || tutorial || identityLoading || resetting || platformPaused || !owned) return;
    const back2 = returnPanel || closePanel, scroll = $("panel").scrollTop;
    if (b.dataset.learn ? learnTalent(game, b.dataset.learn) : respec(game)) {
      audio.fx("talent");
      persist(true);
      career("skills", back2);
      $("panel").scrollTop = scroll;
      dirty = true;
      render();
    }
    return;
  }
  if (b.dataset.persona !== void 0) {
    pickCharacter(Number(b.dataset.persona));
    return;
  }
  if (b.id === "character-confirm") {
    confirmCharacter();
    return;
  }
  if (b.id === "character-back") {
    selectedPersona = -1;
    welcome();
    return;
  }
  if (b.id === "briefcase" || b.dataset.openBusiness) {
    showBusiness(b.dataset.openBusiness || "kit");
    return;
  }
  if (b.dataset.businessTab) {
    showBusiness(b.dataset.businessTab);
    return;
  }
  if (b.id === "business-done") {
    (returnPanel || closePanel)();
    focusPlay();
    return;
  }
  if (b.dataset.business) {
    if (!game || tutorial || identityLoading || resetting || platformPaused || !owned) return;
    const kind = panelKind, scroll = $("panel").scrollTop;
    if (businessAction(game, b.dataset.business, onEvent)) {
      capture();
      persist(true);
      audio.fx("upgrade");
      if (kind === "business" && game.status === "playing") showBusiness(businessTab);
      else if (kind === "business") showBusiness("crew");
      else if (kind === "evening") showEvening();
      else showReport();
      if (kind === "business") {
        $("panel").scrollTop = scroll;
        $("panel").querySelector(`[data-business="${b.dataset.business}"]`)?.focus({ preventScroll: true });
      }
      render();
    }
    return;
  }
  if (b.dataset.dealAction) {
    if (!active() || tutorial) return;
    const c = game.customers.find((c2) => c2.id === game.dialog?.customer), before = c?.commitment || 0, line = b.childNodes[0]?.textContent || "";
    if (choose(game, b.dataset.dealAction, onEvent)) {
      speechEcho = { career: game, customer: c.id, feedback: game.dialog.feedback, line, delta: Math.round(c.commitment - before), secondary: true };
      capture();
      persist(true);
      render();
    }
    return;
  }
  if (b.hasAttribute("data-new-career")) {
    openCareerReset();
    return;
  }
  if (b.hasAttribute("data-lifestyle-open")) {
    career("lifestyle", game?.status === "report" ? showReport : closePanel);
    return;
  }
  if (b.dataset.tutorial) {
    tutorialAction(b.dataset.tutorial);
    return;
  }
  if (b.id === "tutorial-start") {
    startTutorial();
    return;
  }
  if (b.dataset.evening) {
    if (!identityLoading && !resetting && owned && !platformPaused && beginEvening(game, b.dataset.evening)) {
      persist(true);
      showEvening();
      dirty = true;
    }
    return;
  }
  if (b.dataset.planner) {
    customers(b.dataset.planner);
    return;
  }
  if (b.dataset.coffee) {
    if (tutorial && (tutorial.phase !== "planner" || Number(b.dataset.coffee) !== tutorial.coffee)) return;
    if (tutorial) preparePractice(game);
    if (!identityLoading && !resetting && owned && !platformPaused && panelKind === "customers" && !paused && game && serveCoffee(game, Number(b.dataset.coffee),
 onEvent)) {
      persist(true);
      customers("leads");
      dirty = true;
    }
    return;
  }
  if (b.dataset.customer) {
    approach(Number(b.dataset.customer));
    return;
  }
  if (b.dataset.talk) {
    if (!active() || tutorial) return;
    const c = game.customers.find((c2) => c2.id === game.dialog?.customer), before = c.commitment, line = b.querySelector("strong")?.textContent || "";
    if (choose(game, b.dataset.talk, onEvent)) {
      speechEcho = { career: game, customer: c.id, feedback: game.dialog.feedback, line, delta: Math.round(c.commitment - before) };
      capture();
      persist(true);
      dirty = true;
      render();
      $("conversation").querySelector(".customer-bubble")?.scrollIntoView({ block: "nearest" });
    }
    return;
  }
  if (b.dataset.choice) {
    if (!active()) return;
    if (tutorial) preparePractice(game);
    const c = game.customers.find((c2) => c2.id === game.dialog?.customer), line = game.dialog.stage === "car" ? `Let’s take a look at the ${b.dataset.choice === "special" ? specialCar(game).name : CARS.find((car) => car.id === b.dataset.choice)?.name}.` : b.querySelector("strong")?.textContent || "",
 before = c?.commitment || 0;
    if (choose(game, b.dataset.choice, onEvent)) {
      speechEcho = { career: game, customer: c.id, feedback: game.dialog.feedback, line, delta: Math.round(c.commitment - before) };
      capture();
      persist();
      dirty = true;
      render();
    }
    return;
  }
  if (b.dataset.tab) {
    career(b.dataset.tab, returnPanel || closePanel);
    return;
  }
  if (b.dataset.upgrade) {
    if (buyUpgrade(game, b.dataset.upgrade)) {
      audio.fx("upgrade");
      if (!tutorial) analytics.track("lot_progress", { action: "upgrade" });
      persist(true);
      career("workshop", returnPanel || closePanel);
    }
    return;
  }
  const back = returnPanel || closePanel;
  switch (b.id) {
    case "start":
      start();
      break;
    case "welcome-help":
      help(welcome);
      break;
    case "welcome-settings":
      settings(welcome);
      break;
    case "help-done":
    case "settings-done":
    case "career-done":
    case "planner-done":
      back();
      break;
    case "finish-deal":
      if (active()) {
        if (finishConversation(game) && tutorial) tutorial.phase = "planner";
        persist(true);
        lastDialogue = "";
        render();
        $("world").focus();
      }
      break;
    case "next-day":
      capture();
      if (nextDay(game, onEvent)) {
        closePanel();
        clearInput();
        if (tutorial?.phase === "complete") graduation();
        render();
      }
      break;
    case "evening-resume":
      showEvening();
      break;
    case "night-next":
      if (!identityLoading && !resetting && owned && !platformPaused && advanceEvening(game)) {
        audio.fx("text");
        persist(true);
        if (game.lastReport.evening.seen) showReport();
        else showEvening();
      }
      break;
    case "night-skip":
      if (!identityLoading && !resetting && owned && !platformPaused) {
        while (advanceEvening(game)) {
        }
        persist(true);
        showReport();
      }
      break;
    case "night-settings":
      settings(showEvening);
      break;
    case "report-upgrades":
      career("workshop", showReport);
      break;
    case "public-board":
      if (rankings) {
        analytics.track("feature_used", { feature: "leaderboard" });
        closePanel();
        void rankings.open("lot-legend-v2", $("career-open"));
      } else toast("Arcade boards are currently unavailable. Your career is still saved locally.");
      break;
    case "preview-audio":
      audio.setActive(true);
      audio.fx("sale");
      break;
  }
});
$("panel").addEventListener("cancel", (e) => {
  e.preventDefault();
  returnPanel?.();
});
$("panel-close").onclick = () => returnPanel?.();
$("pause").onclick = togglePause;
$("resume").onclick = togglePause;
$("conversation").addEventListener("click", (e) => {
  if (e.target.closest("#conversation-pause")) togglePause();
});
$("help").onclick = () => help(game ? closePanel : welcome);
$("settings").onclick = () => settings(game ? closePanel : welcome);
$("career-open").onclick = () => aiReady() && career(!tutorial && levelInfo(game || progress.career).points ? "skills" : "board", game?.status === "report" ? showReport : closePanel);
$("board-open").onclick = () => aiReady() && career("board", game?.status === "report" ? showReport : closePanel);
$("customers-open").onclick = () => {
  if (controls()) customers("leads");
};
$("planner-open").onclick = () => {
  if (controls()) customers("leads");
};
$("bingo-summary").onclick = () => {
  if (aiReady() && active()) customers("bingo");
};
$("panel").addEventListener("change", (e) => {
  if (e.target.id === "planner-sort") {
    plannerSort = e.target.value;
    customers("leads");
    $("planner-sort").focus();
  }
});
$("sound").onclick = () => {
  audio.muted = !audio.muted;
  if (audio.muted) audio.stop();
  savePrefs();
};
$("panel").addEventListener("input", (e) => {
  const v = e.target;
  if (v.id === "pref-muted") audio.muted = v.checked;
  if (v.id === "pref-music") audio.music = Number(v.value) / 100;
  if (v.id === "pref-voice") audio.voiceVolume = Number(v.value) / 100;
  if (v.id === "pref-effects") audio.effects = Number(v.value) / 100;
  if (v.id === "pref-reduced") renderer.reduced = v.checked;
  savePrefs();
});
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  } catch {
    toast("This browser already has the full game window.");
  }
};
document.addEventListener("fullscreenchange", () => $("fullscreen").setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Fullscreen"));
$("map-view").onclick = () => {
  renderer.overview = !renderer.overview;
  dirty = true;
  $("map-view").setAttribute("aria-pressed", String(renderer.overview));
};
$("brand").onclick = (e) => {
  e.preventDefault();
  if (identityLoading || platformPaused || !aiReady()) return;
  capture();
  persist(true);
  tutorial = null;
  tutorialReturn = null;
  game = null;
  paused = false;
  lastDialogue = "";
  welcome();
  render();
};
$("world").addEventListener("pointerdown", (e) => {
  if (!controls()) return;
  void audio.unlock();
  $("world").focus({ preventScroll: true });
  const r = $("world").getBoundingClientRect(), mx = e.clientX - r.left, my = e.clientY - r.top, map = renderer.mapPoint(mx, my);
  if (map) {
    clearInput();
    walkTo(game, map.x, map.y);
    return;
  }
  const p = renderer.unproject(mx, my), c = game.customers.filter((c2) => c2.status === "browsing").sort((a, b) => Math.hypot(a.x - p.x, a.y - 20 - p.y) - Math.hypot(b.x - p.x,
 b.y - 20 - p.y))[0];
  if (c && Math.hypot(c.x - p.x, c.y - 20 - p.y) < 45) {
    approach(c.id);
    return;
  }
  const o = !tutorial && thingAt(game, p);
  if (o) {
    approachThing(o);
    return;
  }
  clearInput();
  walkTo(game, p.x, p.y);
});
$("world").addEventListener("pointermove", (e) => {
  if (!controls() || tutorial) {
    $("world").style.cursor = "";
    return;
  }
  const r = $("world").getBoundingClientRect(), p = renderer.unproject(e.clientX - r.left, e.clientY - r.top);
  $("world").style.cursor = thingAt(game, p) || game.customers.some((c) => c.status === "browsing" && Math.hypot(c.x - p.x, c.y - 20 - p.y) < 45) ? "pointer" : "";
});
window.addEventListener("keydown", (e) => {
  if (e.target.closest(".ai-chat-log") && ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) return;
  if (e.target.matches("input,textarea,select") || platformPaused || identityLoading) return;
  if (panelKind === "characters" && e.target.closest("[data-persona]") && ["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp", "Home", "End"].includes(e.key)) {

    e.preventDefault();
    const id = Number(e.target.closest("[data-persona]").dataset.persona), next = e.key === "Home" ? 0 : e.key === "End" ? 5 : (id + { ArrowRight: 1,
 ArrowLeft: 5, ArrowDown: 3, ArrowUp: 3 }[e.key]) % 6;
    pickCharacter(next);
    return;
  }
  if (panelKind === "explore" && /^[1-4]$/.test(e.key) && !e.repeat) {
    e.preventDefault();
    $("panel").querySelectorAll("[data-lot-reply]")[Number(e.key) - 1]?.click();
    return;
  }
  if ($("panel").open) return;
  if (e.key === " " && e.target.closest("button,summary")) return;
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) e.preventDefault();
  if (e.repeat) {
    if (controls()) keys.add(e.key.toLowerCase());
    return;
  }
  void audio.unlock();
  if (["Escape", "p", "P", " "].includes(e.key)) {
    togglePause();
    return;
  }
  if (!active()) return;
  if (game.dialog && /^[1-9]$/.test(e.key)) {
    $("conversation").querySelectorAll("button[data-ai-choice]")[Number(e.key) - 1]?.click();
    return;
  }
  if (e.key.toLowerCase() === "e") {
    interact();
    return;
  }
  keys.add(e.key.toLowerCase());
});
window.addEventListener("keyup", (e) => keys.delete(e.key.toLowerCase()));
const stick = $("joystick");
function moveStick(e) {
  if (e.pointerId !== pointerId) return;
  const r = stick.getBoundingClientRect(), dx = (e.clientX - r.left - r.width / 2) / 32, dy = (e.clientY - r.top - r.height / 2) / 32, n = Math.max(1,
 Math.hypot(dx, dy));
  joystick = { x: dx / n, y: dy / n };
  stick.firstElementChild.style.transform = `translate(${joystick.x * 22}px,${joystick.y * 22}px)`;
}
stick.addEventListener("pointerdown", (e) => {
  if (!controls()) return;
  pointerId = e.pointerId;
  stick.setPointerCapture(e.pointerId);
  void audio.unlock();
  moveStick(e);
});
stick.addEventListener("pointermove", moveStick);
for (const event of ["pointerup", "pointercancel", "lostpointercapture"]) stick.addEventListener(event, clearInput);
$("interact").onclick = interact;
function background() {
  clearInput();
  if (game?.status === "playing") {
    paused = true;
    capture();
    persist(true);
  }
  audio.setActive(false);
  dirty = true;
  render();
}
window.addEventListener("blur", background);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) background();
});
window.addEventListener("pagehide", () => {
  capture();
  persist(true);
  audio.setActive(false);
});
function applyProgress(snapshot) {
  lastLifestyleTier = null;
  selectedPersona = -1;
  tutorial = null;
  tutorialReturn = null;
  speechEcho = null;
  clearInput();
  aiBeat = null;
  aiPanelPending = false;
  progress = snapshot == null ? emptyState() : normalize(snapshot);
  game = null;
  owned = true;
  paused = false;
  lastDialogue = "";
  deferredWelcome = platformPaused;
  closePanel();
  if (!platformPaused && !resetting) {
    welcome();
    aiGate.close();
    aiGate.show(aiState, { inline: !!aiBeat || !!game });
  }
  dirty = true;
  render();
}
export async function resetProgress() {
  if (!saves) throw Error("Save controls are unavailable. Reload before resetting.");
  if (resetting) throw Error("Reload before resetting again.");
  const uid = saves.uid, epoch = saves.epoch;
  await scores?.checkpoint({ immediate: true });
  if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Review the reset again.");
  resetting = true;
  speech.clear();
  clearChat();
  aiBeat = null;
  clearTimeout(saveTimer);
  clearInput();
  audio.setActive(false);
  try {
    await saveQueue;
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
    await saves.reset();
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Reload before resetting.");
    if (!uid) localStorage.removeItem(guestKey);
    progress = emptyState();
    selectedPersona = -1;
    game = null;
    owned = false;
    paused = true;
    tutorial = null;
    tutorialReturn = null;
    speechEcho = null;
    deferredWelcome = false;
    lastDialogue = "";
    closePanel();
    analytics.track("feature_used", { feature: "progress_reset" });
  } finally {
    dirty = true;
    render();
  }
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "lot-legend-v2", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress,
 onIdentity(state) {
      identityLoading = state.loading;
      clearTimeout(saveTimer);
      if (state.loading) {
        speech.clear();
        clearChat();
        aiBeat = null;
        aiPanelPending = false;
        selectedPersona = -1;
        tutorial = null;
        tutorialReturn = null;
        game = null;
        progress = emptyState();
        owned = false;
        clearInput();
        audio.setActive(false);
        dirty = true;
        render();
      } else {
        applyProgress(state.snapshot);
        queueMicrotask(() => void conversations?.connect());
        if (pendingStart) {
          const pending = pendingStart;
          pendingStart = false;
          pending === "tutorial" ? startTutorial() : start();
        }
      }
    } });
    scores = sdk.createGameScores({ saves, sample, isPlaying: engaged });
    conversations = sdk.createGameConversations({ saves, onStatus: aiStatus, onResult: receiveAi, speechEnabled: () => {
      const enabled = speech.accepting && speech.enabled();
      if (!enabled) speech.stop();
      return enabled;
    }, onSpeech: (chunk) => speech.chunk(chunk) });
    const openChange = (open) => {
      platformPaused = open;
      clearInput();
      if (open) {
        capture();
        persist(true);
        audio.setActive(false);
      } else if (deferredWelcome && !resetting) {
        deferredWelcome = false;
        welcome();
      }
      dirty = true;
      render();
      if (!open) {
        aiGate.close();
        aiGate.show(aiState, { inline: !!aiBeat || !!game });
        focusPlay();
      }
    };
    accountMenu = sdk.mountGameMenu({ gameId: "lot-legend-v2", title: "Lot Legend II", accountApi: saves.auth, container: $("account-menu"),
 saves, progress: { reset: resetProgress }, saveHint: "A verified account is required. Your career and conversation memory follow your account.",
 saveSummary: (s) => s.career ? `Month ${s.career.month}, shift ${s.career.day} · ${s.career.totalSales} career sales · ${cash(s.career.totalEarned)} earned` : "Your first day awaits.",
 formatAllTime: (r) => `${cash(r.month || 0)} best month · ${r.sales || 0} monthly sales · ${r.career || 0} career sales`, saveDetails: "Your customers, conversation, rivals, stock, upgrades and follow-ups resume together. Signed-in bests publish automatically to the arcade boards.",
 resetDescription: "Start a new Lot Legend II career at shift 1. Clear this career’s commissions, upgrades, lifestyle and leads. Account bests and sound settings remain.",
 resetScope: () => saves.uid ? "Lot Legend II progress in my account" : "Lot Legend II guest progress on this device", resetContext: () => "Other games and account bests remain.",
 hasActiveRun: () => !!progress.career, beforeNavigate: async () => {
      capture();
      persist(true);
      await saveQueue;
      await saves.flush();
    }, onOpenChange: (open) => {
      if (open) analytics.track("feature_used", { feature: "account_menu" });
      openChange(open);
    } });
    $("account-fallback").remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "lot-legend-v2", title: "Lot Legend II", hostingPath: "/lot-legend-v2/" }], loadSummary: () => saves.auth.leaderboardSummary(),
 loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(null);
    await conversations.connect();
  } catch {
    identityLoading = false;
    owned = false;
    if (saves) saves.blocked = true;
    aiStatus({ kind: "error", reason: "PLATFORM_UNAVAILABLE" });
  }
}
welcome();
savePrefs();
render();
aiGate.show(aiState, { inline: !!aiBeat || !!game });
analytics.loaded();
void connectPlatform();
let last = performance.now(), uiTime = 0, saveTime = 0;
function frame(now) {
  const dt = Math.min(0.1, Math.max(0, (now - last) / 1e3));
  last = now;
  if (active()) {
    if (controls()) {
      const dx = (keys.has("d") || keys.has("arrowright") ? 1 : 0) - (keys.has("a") || keys.has("arrowleft") ? 1 : 0) + joystick.x, dy = (keys.has("s") || keys.has("arrowdown") ? 1 : 0) - (keys.has("w") || keys.has("arrowup") ? 1 : 0) + joystick.y;
      if (Math.hypot(dx, dy) > 0.1) {
        cancelLotWalk();
        directMove(game, dx, dy, dt);
      }
    }
    if (aiReady() && !tutorial && !game.dialog) tick(game, dt, onEvent);
    if (lotWalk && controls()) {
      const o = lotThings(game).find((o2) => o2.id === lotWalk.id);
      if (lotWalk.career !== game || !o) cancelLotWalk();
      else if (thingDistance(game.player, o) <= 48) openLotThing(o.id);
    }
    saveTime += dt;
    if (saveTime > 12) {
      persist();
      saveTime = 0;
    }
  }
  if (panelKind !== "evening" && panelKind !== "settings") audio.setScene("day");
  const soundAllowed = (aiReady() || aiWaiting()) && !document.hidden && true && !platformPaused && !identityLoading;
  const duck = game?.dialog?.stage === "result" ? 0.6 : game?.dialog ? 0.7 : ["settings", "customers", "business", "explore"].includes(panelKind) ? 0.55 : 1;
  if (audio.duck !== duck) {
    audio.duck = duck;
    audio.mix();
  }
  audio.setActive(soundAllowed && (active() || ["settings", "evening", "customers", "business", "explore"].includes(panelKind)));
  if (audio.active) speech.resume();
  audio.update();
  renderer.thinkingCustomer = aiWaiting() && !paused && !platformPaused && !$("panel").open ? game?.dialog?.customer : null;
  if (!document.hidden) renderer.draw(game || progress.career || preview, now / 1e3, dt);
  uiTime += dt;
  if (dirty || uiTime > 0.35) {
    render();
    uiTime = 0;
  }
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
export const inspect = () => ({ dialogue: { listening: speech.blocking, visibleMessages: chat.messages(speech.operationId === aiResult?.operationId ? aiResult?.operationId : null,
 (part) => speech.visible(part)).length, historyState, timing: conversations?.lastTiming || null, waiting: aiWaiting(), kind: aiState.kind, reason: aiState.quota?.reason || aiState.reason,
 remaining: aiState.quota?.personalRemaining }, game: game ? structuredClone(game) : null, progress: structuredClone(progress), tutorial: tutorial ? {
 ...tutorial } : null, identityLoading, owned, resetting, active: active(), engaged: engaged(), paused, platformPaused, panel: panelKind, selection: selectedPersona,
 motion: renderer.playerGait ? { ...renderer.playerGait } : null, scoreState: scores?.state?.kind, audio: { active: audio.active, step: audio.step,
 state: audio.context?.state, muted: audio.muted, music: audio.music, effects: audio.effects, voice: audio.voiceVolume, speech: speech.state,
 speechSources: speech.sources.size, speechCacheBytes: speech.bytes, speaking: audio.speaking, voices: audio.voices.size } });
