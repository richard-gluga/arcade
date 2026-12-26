import { raceLaps } from "./sunset-slipstream-tracks.js";
import { DriverControls, bindKey, keyName, defaults as controlDefaults } from "./controls.js";
import { RaceBroadcast, RaceAwareness } from "./race-presentation.js";
import { ClubController } from "./club-controller.js";
import { launchClub, retireClub, settleClub, ghostAt, ghostTimeAt } from "./club.js";
import { LICENSES, EVENTS, RIVALS } from "./sunset-slipstream-club.js";
import { clubResultHTML, activityName, lapTime } from "./club-view.js";
import { SOUNDTRACKS, songForRun } from "./music-scores.js";
import { GarageController } from "./garage-controller.js";
import { CARS, vehicleSpec, buildLocked } from "./sunset-slipstream-garage.js";
import { enterCup, restoreCareerUnlocks, setDifficulty, launchRound, settleRace, CUPS, TRACKS } from "./career.js";
import { careerHTML, resultHTML, money } from "./career-view.js";
import { newRun, newClubRun, step, MAX_SPEED, LENGTH, STAGES, roadAt, zoneAt, raceLength, racePosition, retireRace } from "./core.js";
import { emptyState, validState, mergeRecords, recordsFromState, mergeAllTime, migrateState } from "./progress.js";
import { Renderer } from "./render.js";
import { RacingAudio } from "./audio.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), clone = structuredClone, guestKey = "sunset-slipstream:guest:v1";
const renderer = new Renderer($("road")), sound = new RacingAudio(), keys = /* @__PURE__ */ new Set(), pointers = /* @__PURE__ */ new Map();
let progress = emptyState(), guestSeed = emptyState(), invalidGuest = false;
try {
  const raw = localStorage.getItem(guestKey);
  if (raw) {
    const value = JSON.parse(raw);
    if (validState(value)) {
      progress = guestSeed = migrateState(value);
      restoreCareerUnlocks(progress.career);
    } else invalidGuest = true;
  }
} catch {
  invalidGuest = true;
}
let run = null, mode = "arcade", playing = false, paused = false, platformPaused = false, identityLoading = true, resetting = false, saves = null,
 scores = null, rankings = null, pendingSave = Promise.resolve(), countdown = 0, lastCount = 0, toastUntil = 0, modalKind = "", lastFocus = null,
 audioPreview = false, privacyPaused = false, garageOrigin = "career", clubReceipt = null;
const driver = new DriverControls(), broadcast = new RaceBroadcast(), awareness = new RaceAwareness();
driver.apply();
let padControls = { steer: 0, throttle: 0, brake: 0, boost: false }, practiceStats = null;
const demo = newRun("cruise");
demo.distance = 31e3;
demo.speed = 4500;
const foreground = () => !document.hidden && true;
const privacyOpen = () => document.querySelector("[data-arcade-analytics]")?.shadowRoot?.querySelector(".consent-panel")?.hidden === false;
const active = () => !privacyPaused && playing && run?.status === "racing" && !paused && !platformPaused && !identityLoading && !resetting && !$("race-menu").open && countdown <= 0 && !broadcast.kind && foreground();
const analytics = createGameAnalytics({ gameId: "sunset-slipstream", isPlaying: active, mode: () => run?.mode || mode });
const garage = new GarageController({ career: () => progress.career, show: openModal, back: () => garageOrigin === "club" ? openClub() : openCareer(),
 backLabel: () => garageOrigin === "club" ? "MOTORSPORT CLUB" : "CAREER", save: () => {
  checkpoint();
  void persist();
}, track: (name, params) => analytics.track(name, params), sound: () => sound.play("checkpoint"), notice: toast, testDrive: startTestDrive });
const club = new ClubController({ career: () => progress.career, show: openModal, careerMenu: openCareer, garage: () => openGarage("club"), start: startClub,
 retire: retireSavedClub, save: () => {
  checkpoint();
  void persist();
}, track: (n, p) => analytics.track(n, p), notice: toast });
const fmt = (n) => Math.floor(n).toLocaleString("en");
function clearInput() {
  driver.capture = null;
  keys.clear();
  pointers.clear();
  document.querySelectorAll(".held").forEach((b) => b.classList.remove("held"));
}
function input() {
  return driver.read(keys, pointers, padControls, run);
}
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("visible");
  toastUntil = performance.now() + 2600;
}
function capture() {
  if (run && run.mode !== "practice") {
    if (run.activity) {
      progress.career.club.run = clone(run);
    } else if (run.mode === "career") {
      if (progress.career.cup && progress.career.cup.id === run.cup) progress.career.cup.run = clone(run);
    } else progress.run = clone(run);
  }
  progress.records = mergeAllTime(progress.records, recordsFromState(progress));
  return clone(progress);
}
function checkpoint() {
  capture();
  void scores?.checkpoint({ immediate: true });
}
function persist() {
  if (identityLoading || resetting) return Promise.resolve();
  const snapshot = capture();
  if (!validState(snapshot)) return Promise.resolve();
  if (saves) {
    const uid = saves.uid, epoch = saves.epoch;
    pendingSave = pendingSave.catch(() => {
    }).then(() => !identityLoading && !resetting && uid === saves.uid && epoch === saves.epoch ? saves.stage(snapshot) : false).catch(() => {

      $("save-status").textContent = "SAVE UNAVAILABLE · KEEP THIS TAB OPEN";
    });
    return pendingSave;
  }
  if (!invalidGuest) try {
    localStorage.setItem(guestKey, JSON.stringify(snapshot));
    $("save-status").textContent = "PROGRESS SAVED ON THIS DEVICE";
  } catch {
    $("save-status").textContent = "SESSION ONLY · KEEP THIS TAB OPEN";
  }
  return Promise.resolve();
}
function sync() {
  if ($("controller-status")) $("controller-status").textContent = driver.connected ? "CONTROLLER CONNECTED · RT GAS / LT BRAKE" : "Press a controller button to connect. Click or tap once to enable audio.";
  $("welcome").hidden = playing;
  $("hud").hidden = !playing;
  $("dashboard").hidden = !playing;
  $("touch-controls").hidden = !playing || $("race-menu").open || platformPaused || privacyPaused || !!broadcast.kind;
  $("race-awareness").hidden = !playing || !!broadcast.kind;
  $("crew-message").hidden = !playing || !!broadcast.kind || awareness.messageTime <= 0;
  $("start").disabled = identityLoading || resetting;
  $("resume-run").hidden = mode === "career" || !progress.run;
  $("start").firstChild.textContent = mode === "career" ? "OPEN CAREER " : "HIT THE ROAD ";
  $("resume-run").disabled = identityLoading || resetting;
  $("sound").textContent = sound.settings.muted ? "♪̸" : "♪";
  $("sound").setAttribute("aria-label", sound.settings.muted ? "Unmute audio" : "Mute audio");
  document.body.classList.toggle("racing", playing);
  const r = run || demo, stage = Math.min(2, Math.floor(r.distance / (LENGTH / 3)));
  $("stage-number").textContent = `0${stage + 1} / 03`;
  $("stage-name").textContent = STAGES[stage];
  $("route-progress").style.width = r.distance / LENGTH * 100 + "%";
  const seconds = r.mode === "cruise" ? r.elapsed : r.time;
  $("clock").innerHTML = `${Math.floor(seconds).toString().padStart(2, "0")}<small>.${Math.floor(seconds % 1 * 100).toString().padStart(2, "0")}</small>`;
  $("clock-label").textContent = r.mode === "cruise" ? "CRUISE TIME" : "TIME LEFT";
  $("clock").parentElement.classList.toggle("danger", r.mode === "arcade" && r.time < 10);
  $("stage-label").textContent = "STAGE";
  $("score-label").textContent = "SCORE";
  $("passes-label").textContent = "OVERTAKES";
  $("score").textContent = Math.floor(r.score).toString().padStart(6, "0");
  $("passes").textContent = r.passed;
  document.body.classList.toggle("career-race", playing && r.mode === "career");
  if (r.mode === "career") {
    const t = TRACKS[r.track];
    $("stage-label").textContent = "LAP";
    $("stage-number").textContent = `${Math.min(raceLaps(r), Math.floor(r.distance / t.length) + 1)} / ${raceLaps(r)} · R${r.round + 1}`;
    $("stage-name").textContent = t.name.toUpperCase();
    $("route-progress").style.width = r.distance / raceLength(r) * 100 + "%";
    $("clock-label").textContent = "POSITION";
    $("clock").innerHTML = `${racePosition(r)}<small> / 6</small>`;
    $("score-label").textContent = "RACE TIME";
    $("score").textContent = `${Math.floor(r.elapsed / 60)}:${(r.elapsed % 60).toFixed(1).padStart(4, "0")}`;
    $("passes").textContent = money(progress.career.wallet);
    $("passes-label").textContent = "WALLET";
  }
  $("vehicle-readout").hidden = !playing;
  if (!r.vehicle) {
    $("vehicle-name").textContent = "KESTREL S1";
    $("handling-state").textContent = "CLEAN PASSES BUILD YOUR CHAIN";
  }
  if (r.dynamics) {
    const car = CARS[r.vehicle?.car || 0], d = r.dynamics;
    $("vehicle-name").textContent = car.name + " · " + car.drive;
    $("handling-state").textContent = d.lock > 0.15 ? "WHEELS LOCKING · EASE BRAKES" : d.spin > 0.12 ? "WHEELSPIN · EASE THROTTLE" : Math.abs(d.yaw) > 0.075 && d.slip > 0.16 ? "SLIDING · EASE GAS / COUNTERSTEER" : d.slip > 0.2 ? "GRIP LIMIT · EASE YOUR STEERING" : "GRIP " + Math.round((1 - d.slip) * 100) + "%";
    $("vehicle-readout").classList.toggle("sliding", d.slip > 0.2);
  }
  syncClubHUD(r);
  if (r.mode === "practice") {
    $("stage-label").textContent = "TEST DRIVE";
    $("clock-label").textContent = "SESSION TIME";
    $("club-objective-readout").textContent = "FREE TEST · MENU TO RETURN TO GARAGE";
    $("score-label").textContent = "TOP SPEED";
    $("score").textContent = Math.round((practiceStats?.top || 0) * 0.026) + " KM/H";
    $("passes-label").textContent = "0–100 KM/H";
    $("passes").textContent = practiceStats?.sprint ? practiceStats.sprint.toFixed(2) + "s" : "—";
  }
  const boostKey = driver.prefs.keys.boost.map(keyName).join(" / ");
  document.querySelector("#dashboard .boost small").textContent = driver.connected ? "A / CROSS NITRO" : boostKey || "TOUCH N₂O";
  $("control-hint").textContent = driver.connected ? "STICK STEER · RT GAS · LT BRAKE · A NITRO" : driver.prefs.keys.throttle.map(keyName).join(" / ") + " GAS · " + boostKey + " NITRO";
  $("speed").textContent = Math.floor(r.speed * 0.026).toString().padStart(3, "0");
  $("gear").textContent = r.speed < 100 ? "N" : Math.min(5, Math.floor(r.speed / (r.vehicle ? vehicleSpec(r.vehicle).top / 5 : 2100)) + 1);
  $("revs").style.width = Math.min(100, r.speed / MAX_SPEED * 100) + "%";
  $("boost-text").textContent = Math.floor(r.boost) + "%";
  $("boost-fill").style.width = r.boost + "%";
}
function closeModal(focus = true) {
  $("race-menu").close();
  modalKind = "";
  $("race-menu").classList.remove("career-dialog", "garage-dialog", "club-dialog");
  audioPreview = false;
  clearInput();
  if (focus) (playing ? $("road") : lastFocus || $("start")).focus({ preventScroll: true });
  sync();
}
function openModal(title2, html, kind) {
  clearInput();
  void persist();
  lastFocus = document.activeElement;
  modalKind = kind;
  $("race-menu").classList.toggle("club-dialog", ["club", "club-results"].includes(kind));
  $("race-menu").classList.toggle("garage-dialog", kind === "garage");
  $("race-menu").classList.toggle("career-dialog", ["career", "career-results", "garage", "club", "club-results"].includes(kind));
  $("menu-title").textContent = title2;
  $("menu-body").innerHTML = html;
  if (!$("race-menu").open) $("race-menu").showModal();
  $("close-menu").focus();
  sync();
}
function start(resume = false, quick = false) {
  if (identityLoading || resetting || privacyOpen()) return;
  if (!resume && mode === "career") {
    openCareer();
    return;
  }
  checkpoint();
  if (!resume) {
    if (run?.status === "racing") analytics.end("quit");
    run = newRun(mode);
    analytics.start(mode);
  } else run = clone(progress.run);
  sound.setTrack(songForRun(run), { force: true, offset: resume ? run.elapsed : 0 });
  playing = true;
  paused = false;
  closeModal(false);
  prepareStart(resume, quick);
  void persist();
  sync();
  $("road").focus();
  if (run.status !== "racing") results();
}
function requestNew() {
  if (mode === "career") {
    openCareer();
    return;
  }
  if (progress.run?.status === "racing") {
    openModal("Start a fresh run?", '<p>Your current run will be replaced. Your best scores stay.</p><button class="primary" id="confirm-new">START NEW RUN <span>→</span></button><div class="menu-actions"><button id="keep-run">KEEP MY RUN</button></div>',
 "confirm");
    $("confirm-new").onclick = () => start();
    $("keep-run").onclick = () => closeModal();
  } else start();
}
function title() {
  broadcast.clear();
  checkpoint();
  void persist();
  if (run?.mode === "career" || run?.activity) run = null;
  playing = false;
  paused = false;
  countdown = 0;
  closeModal(false);
  $("start-lights").hidden = true;
  sync();
  $("start").focus();
}
function settingsHTML() {
  const song = SOUNDTRACKS[songForRun(playing ? run : null)];
  return `<div class="soundtrack-info"><span>ON THE RADIO · ${song.bpm} BPM</span><strong>${song.title}</strong><small>${song.style} · Original 16-bit soundtrack</small></div><div class="settings"><label>Mute all audio <input id="master-mute" type="checkbox" ${sound.settings.muted ? "checked" : ""}></label><label>Music <input id="music-volume" aria-label="Music volume" type="range" min="0" max="100" value="${sound.settings.music * 100}"></label><label>Sound effects <input id="effects-volume" aria-label="Sound effects volume" type="range" min="0" max="100" value="${sound.settings.effects * 100}"></label><div class="menu-actions"><button id="test-audio">PREVIEW AUDIO</button><button id="menu-help">HOW TO PLAY</button></div></div>`;
}
function menu() {
  if (platformPaused || identityLoading) return;
  if (playing && run?.status !== "racing" && !broadcast.kind) {
    results();
    return;
  }
  paused = playing;
  openModal(playing ? "Taking a pit stop." : "The open road awaits.", `${playing ? '<button id="resume" class="primary">BACK TO THE ROAD <span>→</span></button>' : ""}<div class="menu-actions"><button id="menu-rankings">LEADERBOARDS</button><button id="menu-title-button">${run?.mode === "practice" ? "GARAGE" : run?.activity ? "MOTORSPORT CLUB" : run?.mode === "career" ? "CAREER & GARAGE" : "TITLE SCREEN"}</button></div>${run?.mode === "career" || run?.activity && run.mode !== "practice" ? '<div class="menu-actions"><button id="retire-race">RETIRE THIS RACE</button></div>' : ""}${run?.mode === "trial" ? '<button id="trial-restart">RESTART TIME TRIAL ↻</button>' : ""}${run?.mode === "practice" ? '<button id="test-drive-return" class="primary">RETURN TO GARAGE →</button>' : ""}<button id="controls-open">CONTROLS & ACCESSIBILITY</button>${settingsHTML()}`,
 "pause");
  $("controls-open").onclick = openControls;
  if ($("test-drive-return")) $("test-drive-return").onclick = returnFromTest;
  if ($("resume")) $("resume").onclick = () => {
    paused = false;
    closeModal();
  };
  $("menu-title-button").onclick = run?.mode === "practice" ? returnFromTest : run?.activity ? () => openClub(run.mode) : run?.mode === "career" ? openCareer : title;
  if ($("trial-restart")) $("trial-restart").onclick = restartTrial;
  if ($("retire-race")) $("retire-race").onclick = run?.activity ? confirmClubRetire : confirmRetire;
  $("menu-rankings").onclick = openRankings;
  $("menu-help").onclick = help;
  for (const [id, key] of [["music-volume", "music"], ["effects-volume", "effects"], ["master-mute", "muted"]]) $(id).oninput = (e) => {
    sound.set(key, key === "muted" ? e.target.checked : Number(e.target.value) / 100);
    sync();
  };
  $("test-audio").onclick = () => {
    audioPreview = !audioPreview;
    $("test-audio").textContent = audioPreview ? "STOP PREVIEW" : "PREVIEW AUDIO";
    sound.update(audioPreview && foreground());
    if (audioPreview) sound.play("checkpoint");
  };
  analytics.track("feature_used", { feature: "settings" });
}
function help() {
  openModal("Find your slipstream.", `<p>Reach all three stages before the clock runs out. Checkpoints add <b>25 seconds</b>. Pass traffic for points, brake into bends, and save your nitro for the straights.</p><div class="controls-list"><span>Accelerate / brake</span><kbd>${["throttle",
 "brake"].map((k) => driver.prefs.keys[k].map(keyName).join("/")).join(" · ")}</kbd><span>Steer left / right</span><kbd>${["left", "right"].map((k) => driver.prefs.keys[k].map(keyName).join("/")).join(" · ")}</kbd><span>Nitro boost</span><kbd>${driver.prefs.keys.boost.map(keyName).join("/")}</kbd><span>Pause / sound</span><kbd>ESC / ${driver.prefs.keys.mute.map(keyName).join("/")}</kbd></div><p><b>Carry your momentum:</b> Turn in early, then ease the steering as you exit. A quick brake tap in a fast bend helps the rear rotate. Ease the gas and briefly steer against the slide to catch it. Tyre squeal, smoke and the car’s angle show the grip limit.</p><p><b>Career:</b> Race five rivals through eight championships and 33 rounds, growing from two to four laps. Every finish pays cash; podiums and cup wins pay more. Choose Rookie, Sport or Pro in Career with equal prizes. A top-three cup finish unlocks the next tournament. Buy cars in Garage & Dealership, then fit parts and save a setup between races. Each car has its own build. Brake before bends; wheelspin and sliding mean you are asking too much of the tires. Traction control, ABS and the Grip & control preset help you learn.</p><p><b>Slipstream:</b> Follow close behind another car until DRAFT fills, then pull out for a free slingshot boost. Clean passes chain together; contact or leaving the road breaks the chain.</p><p><b>Motorsport Club:</b> Six loaner-car license tests teach braking, lines, gates, overtaking, slides and draf${
""}ting. Improve medals for cash; all bronze and all gold award cars and liveries. Ghost Laps saves your best standing-start lap and setup on each circuit. Press <b>${driver.prefs.keys.restart.map(keyName).join("/") || "the touch menu"}</b> or use the pause menu to restart a time trial. Rivals offer rematches and special objectives. Special Events check the selected car’s weight, drivetrain or fitted cost before entry.</p><p>On a phone, hold <b>GAS</b> and the steering buttons together. Nitro refills when released. Free Drive has no countdown and keeps its scores separate from the arcade records.</p><button class="primary" id="help-back">GOT IT <span>→</span></button>`,
 "help");
  $("help-back").onclick = () => {
    paused = false;
    closeModal();
  };
}
function results() {
  broadcast.clear();
  if (run?.mode === "practice") {
    testDriveResults();
    return;
  }
  if (run?.activity) {
    clubResults();
    return;
  }
  if (run?.mode === "career") {
    careerResults();
    return;
  }
  const r = run;
  openModal(r.status === "won" ? "You caught the sunset." : "One more run?", `<p>${r.status === "won" ? "Three stages. One perfect escape." : "The clock ran out. Brake before tight bends and use nitro on the straights."}</p><div class="result-stats"><div><span>RUN SCORE</span><strong>${fmt(r.score)}</strong></div><div><span>OVERTAKES</span><strong>${r.passed}</strong></div><div><span>DISTANCE</span><strong>${(r.distance / 6e4).toFixed(1)} <small>km</small></strong></div><div><span>ARCADE BEST</span><strong>${fmt(progress.records.arcade)}</strong></div></div><button id="race-again" class="primary">RACE AGAIN <span>→</span></button><div class="menu-actions"><button id="results-title">TITLE SCREEN</button><button id="results-rankings">LEADERBOARDS</button></div>`,
 "results");
  $("race-again").onclick = () => start(false, true);
  $("results-title").onclick = title;
  $("results-rankings").onclick = openRankings;
}
function openRankings() {
  checkpoint();
  if (rankings) {
    closeModal(false);
    rankings.open("sunset-slipstream");
  } else openModal("Your personal best.", `<p>Signed-in arcade and career bests appear in the shared leaderboard when accounts are available.</p><div class="result-stats"><div><span>ARCADE SCORE</span><strong>${fmt(progress.records.arcade)}</strong></div><div><span>BEST OVERTAKES</span><strong>${progress.records.overtakes}</strong></div><div><span>CAREER WINNINGS</span><strong>${money(progress.records.earnings)}</strong></div><div><span>CUP TITLES</span><strong>${progress.records.titles}</strong></div></div>`,
 "rankings");
}
function openCareer() {
  broadcast.clear();
  if (identityLoading || resetting || privacyOpen()) return;
  checkpoint();
  void persist();
  run = null;
  playing = false;
  paused = false;
  countdown = 0;
  $("start-lights").hidden = true;
  openModal("Your road to the crown.", careerHTML(progress.career), "career");
  $("menu-body").querySelectorAll("[data-cup]").forEach((b) => b.onclick = () => chooseCup(Number(b.dataset.cup)));
  $("career-difficulty").onchange = () => {
    if (setDifficulty(progress.career, $("career-difficulty").value)) {
      void persist();
      openCareer();
    }
  };
  $("garage-open").onclick = () => openGarage("career");
  $("career-club").onclick = () => openClub();
  if ($("career-race")) $("career-race").onclick = () => driveCareer(!!progress.career.cup.run && !progress.career.cup.run.settled);
}
function chooseCup(id) {
  const current = progress.career.cup;
  if (current?.id === id && !current.paid) {
    $("career-race")?.focus();
    $("career-race")?.scrollIntoView({ block: "nearest" });
    return;
  }
  const enter = () => {
    if (enterCup(progress.career, id)) {
      analytics.track("sunset_career", { action: "enter", cup: id });
      void persist();
      sound.play("select");
      openCareer();
    }
  };
  if (current && !current.paid) {
    openModal("Leave this tournament?", `<p>This abandons your current cup and unfinished race. Prize money already banked and garage upgrades stay.</p><button class="primary" id="abandon-cup">ENTER ${CUPS[id].name.toUpperCase()} <span>→</span></button><div class="menu-actions"><button id="keep-cup">KEEP MY TOURNAMENT</button></div>`,
 "career-confirm");
    $("abandon-cup").onclick = () => {
      if (current.run?.status === "racing") analytics.end("quit");
      analytics.track("sunset_career", { action: "abandon", cup: current.id });
      progress.career.cup = null;
      enter();
    };
    $("keep-cup").onclick = openCareer;
  } else enter();
}
function driveCareer(resume = false) {
  if (identityLoading || resetting || privacyOpen()) return;
  checkpoint();
  const cup = progress.career.cup;
  if (!cup) return;
  if (resume) {
    if (!cup.run) return;
    run = clone(cup.run);
  } else {
    const next = launchRound(progress.career);
    if (!next) return;
    run = clone(next);
    analytics.start("career");
  }
  sound.setTrack(songForRun(run), { force: true, offset: resume ? run.elapsed : 0 });
  mode = "career";
  playing = true;
  paused = false;
  closeModal(false);
  prepareStart(resume);
  void persist();
  sync();
  $("road").focus();
  if (run.status !== "racing") {
    settleCareer();
    careerResults();
  }
}
function settleCareer() {
  capture();
  const receipt = settleRace(progress.career);
  run = clone(progress.career.cup.run);
  if (receipt) {
    if (receipt.overall !== null) analytics.track("sunset_career", { action: "complete", cup: run.cup });
    checkpoint();
    void persist();
  }
  return receipt;
}
function careerResults() {
  openModal(progress.career.cup.paid ? "Championship settled." : "The chequered flag.", resultHTML(progress.career), "career-results");
  $("career-next").onclick = () => progress.career.cup.paid ? openCareer() : driveCareer();
  $("career-garage").onclick = openCareer;
  $("results-title").onclick = title;
}
function confirmRetire() {
  openModal("Retire this race?", '<p>You will finish sixth with no race prize. You can continue to the next round, and already earned money stays.</p><button class="primary" id="confirm-retire">RETIRE RACE <span>→</span></button><div class="menu-actions"><button id="keep-racing">KEEP RACING</button></div>',
 "retire");
  $("keep-racing").onclick = () => {
    paused = false;
    closeModal();
  };
  $("confirm-retire").onclick = () => {
    if (retireRace(run)) {
      settleCareer();
      checkpoint();
      void persist();
      analytics.end("quit");
      careerResults();
    }
  };
}
function openGarage(origin) {
  garageOrigin = origin;
  garage.open();
}
function openClub(tab = club.tab) {
  broadcast.clear();
  if (identityLoading || resetting || privacyOpen()) return;
  checkpoint();
  void persist();
  run = null;
  playing = false;
  paused = false;
  countdown = 0;
  $("start-lights").hidden = true;
  club.open(tab);
}
function startClub(kind, id, resume = false, quick = false) {
  if (identityLoading || resetting || privacyOpen()) return;
  checkpoint();
  const next = resume ? progress.career.club.run : launchClub(progress.career, kind, id);
  if (!next) {
    toast("CHECK YOUR CAR AND SAVED ACTIVITY");
    club.render();
    return;
  }
  run = clone(next);
  clubReceipt = null;
  if (!resume) {
    analytics.start(kind);
    analytics.track("sunset_club", { action: "enter", mode: kind, choice: id });
  }
  sound.setTrack(songForRun(run), { force: true, offset: resume ? run.elapsed : 0 });
  playing = true;
  paused = false;
  closeModal(false);
  prepareStart(resume, quick);
  void persist();
  sync();
  $("road").focus();
  if (run.status !== "racing") {
    settleClubRun();
    clubResults();
  }
}
function settleClubRun() {
  capture();
  const receipt = settleClub(progress.career);
  run = clone(progress.career.club.run);
  if (receipt) {
    clubReceipt = receipt;
    analytics.track("sunset_club", { action: "complete", mode: run.mode, choice: run.activity.id });
    checkpoint();
    void persist();
  }
  return receipt;
}
function retireSavedClub() {
  checkpoint();
  const saved = progress.career.club.run;
  if (!saved || saved.activity.settled) return;
  run = clone(saved);
  capture();
  if (retireClub(progress.career)) {
    run = clone(progress.career.club.run);
    settleClubRun();
    analytics.end("quit");
    checkpoint();
    void persist();
  }
  run = null;
  playing = false;
  paused = false;
}
function confirmClubRetire() {
  openModal("Retire this activity?", '<p>This run ends with no new prize or ghost. Already banked rewards stay.</p><button id="club-retire-now" class="primary">RETIRE RUN <span>→</span></button><button id="club-keep-running" class="text-button">KEEP RACING</button>',
 "club-retire");
  $("club-keep-running").onclick = () => {
    paused = false;
    closeModal();
  };
  $("club-retire-now").onclick = () => {
    capture();
    if (retireClub(progress.career)) {
      run = clone(progress.career.club.run);
      settleClubRun();
      analytics.end("quit");
      checkpoint();
      void persist();
      clubResults();
    }
  };
}
function restartTrial() {
  if (!run || run.mode !== "trial" || identityLoading || resetting || platformPaused || privacyPaused) return;
  const id = run.activity.id;
  if (run.status === "racing") {
    capture();
    retireClub(progress.career);
    run = clone(progress.career.club.run);
    settleClubRun();
    analytics.end("quit");
  }
  checkpoint();
  startClub("trial", id, false, true);
}
function clubResults() {
  const r = progress.career.club.run;
  if (!r) return;
  openModal("Every run teaches you something.", clubResultHTML(progress.career, clubReceipt), "club-results");
  $("club-again").onclick = () => startClub(r.mode, r.activity.id, false, r.mode !== "event");
  $("club-results-hub").onclick = () => openClub(r.mode);
  $("club-results-garage").onclick = () => {
    checkpoint();
    void persist();
    run = null;
    playing = false;
    openGarage("club");
  };
  if ($("club-abandon-event")) $("club-abandon-event").onclick = () => {
    openClub("event");
    club.confirmAbandon(() => club.render());
  };
}
function syncClubHUD(r) {
  const skill = r.skill;
  $("draft-readout").hidden = !skill || !r.rivals?.length && !r.traffic.length;
  if (skill) {
    $("draft-label").textContent = skill.burst > 0 ? "SLINGSHOT BOOST" : skill.charge === 1 ? "READY · PULL OUT" : skill.charge > 0 ? "DRAFT " + Math.round(skill.charge * 100) + "%" : "FOLLOW A CAR · BUILD DRAFT";
    $("draft-fill").style.width = (skill.burst > 0 ? skill.burst / 2.2 : skill.charge) * 100 + "%";
    $("chain-label").textContent = skill.chain ? "CHAIN ×" + skill.chain : "";
  }
  const objective = $("club-objective-readout");
  objective.hidden = !r.activity;
  if (!r.activity) return;
  const a = r.activity, t = TRACKS[r.track];
  document.body.classList.add("career-race");
  $("stage-label").textContent = r.mode === "license" ? "LICENSE" : r.mode === "trial" ? "TIME ATTACK" : "LAP";
  $("stage-number").textContent = r.mode === "license" ? "0" + (a.id + 1) + " / 06" : r.mode === "trial" ? "01 / 01" : Math.min(a.laps, r.checkpoint + 1) + " / " + a.laps;
  $("stage-name").textContent = t.name.toUpperCase();
  $("route-progress").style.width = r.distance / a.length * 100 + "%";
  $("clock-label").textContent = r.rivals ? "POSITION" : "RUN TIME";
  $("clock").innerHTML = r.rivals ? `${racePosition(r)}<small> / ${r.rivals.length + 1}</small>` : `${Math.floor(r.elapsed)}<small>.${Math.floor(r.elapsed % 1 * 100).toString().padStart(2,
 "0")}</small>`;
  $("score-label").textContent = r.mode === "trial" ? "PERSONAL BEST" : "RUN TIME";
  $("score").textContent = r.mode === "trial" ? lapTime(progress.career.club.ghosts[r.track]?.time ?? null) : lapTime(Math.round(r.elapsed * 1e3));
  $("passes-label").textContent = "CLEAN PASSES";
  $("passes").textContent = skill.cleanPasses;
  if (r.mode === "license") {
    const l = LICENSES[a.id];
    $("score-label").textContent = "GOLD TARGET";
    $("score").textContent = l.targets[2] + (a.id === 5 ? " BOOSTS" : " s");
    $("passes-label").textContent = "BEST MEDAL";
    $("passes").textContent = ["NONE", "BRONZE", "SILVER", "GOLD"][progress.career.club.licenses[a.id].medal];
    objective.textContent = a.id === 2 ? `GATES ${skill.gatesHit} / 5` : a.id === 4 ? `CONTROLLED SLIDE ${skill.drift.toFixed(1)} s` : a.id === 5 ? `SLINGSHOTS ${skill.slings} / 3` : a.id === 0 ? "BRAKE TO A STOP IN THE BLUE BOX" : a.id === 3 ? `CLEAN PASSES ${skill.cleanPasses} / 3 · CONTACTS ${skill.hits}` : l.goal;
  } else if (r.mode === "trial") {
    const g = progress.career.club.ghosts[r.track], time = ghostTimeAt(g, r.distance, r.track), delta = time === null ? null : r.elapsed - time;
    $("passes-label").textContent = "TO GHOST";
    $("passes").textContent = delta === null ? "—" : (delta > 0 ? "+" : "") + delta.toFixed(2) + "s";
    objective.textContent = driver.prefs.keys.restart.map(keyName).join(" / ") + " · RESTART LAP" + (delta === null ? " · SET YOUR FIRST GHOST" : delta < 0 ? " · AHEAD OF GHOST" : " · CHASE YOUR GHOST");
  } else if (r.mode === "practice") objective.textContent = "FREE TEST DRIVE";
  else objective.textContent = r.mode === "duel" ? RIVALS[a.id].challenge : EVENTS[a.id].name + " · ROUND " + (a.round + 1);
}
function applyProgress(value) {
  broadcast.clear();
  awareness.reset();
  practiceStats = null;
  clearInput();
  progress = value && validState(value) ? migrateState(value) : emptyState();
  restoreCareerUnlocks(progress.career);
  run = null;
  playing = false;
  paused = false;
  countdown = 0;
  closeModal(false);
  $("start-lights").hidden = true;
  sync();
}
async function resetProgress() {
  if (!saves || resetting) return;
  checkpoint();
  await scores?.checkpoint({ immediate: true });
  const uid = saves.uid, epoch = saves.epoch;
  resetting = true;
  try {
    await pendingSave;
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Review reset again.");
    await saves.reset();
    if (uid !== saves.uid || epoch !== saves.epoch) throw Error("Account changed. Review reset again.");
    applyProgress(null);
    if (!uid) try {
      localStorage.removeItem(guestKey);
    } catch {
    }
  } finally {
    resetting = false;
    sync();
  }
}
function saveStatus(s) {
  const labels = { loading: "OPENING RACE LOG…", local: "SAVED ON THIS DEVICE", queued: "SAVED LOCALLY · CLOUD QUEUED", sending: "SYNCING RACE LOG",
 synced: s.uid ? "RACE LOG SAVED TO YOUR ACCOUNT" : "SAVED ON THIS DEVICE", offline: "SAVED LOCALLY · OFFLINE", conflict: "SAVE CHOICE WAITING · OPEN ACCOUNT",
 candidate: "CLOUD RACE LOG AVAILABLE · OPEN ACCOUNT", choice: "SAVE CHOICE WAITING · OPEN ACCOUNT", unverified: "VERIFY EMAIL TO SYNC", "profile-required": "FINISH ACCOUNT SETUP TO SYNC",
 unsupported: "NEWER SAVE PRESERVED · UPDATE REQUIRED", "session-only": "SESSION ONLY · KEEP THIS TAB OPEN" };
  $("save-status").textContent = s.durable === false ? "SESSION ONLY · KEEP THIS TAB OPEN" : labels[s.kind] || "OPEN ACCOUNT FOR SAVE DETAILS";
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "sunset-slipstream", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress,
 onStatus: saveStatus, onIdentity: (state) => {
      identityLoading = state.loading;
      applyProgress(state.loading ? null : state.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting ? null : recordsFromState(capture()), isPlaying: () => active() && run?.mode !== "practice" });
    const openChange = (open) => {
      platformPaused = open;
      clearInput();
      sound.update(false);
      if (open) {
        checkpoint();
        void persist();
      } else if (playing && !$("race-menu").open) {
        if (run?.status !== "racing") results();
        else if (paused) menu();
      }
      sync();
    };
    sdk.mountGameMenu({ gameId: "sunset-slipstream", title: "Sunset Slipstream", accountApi: saves.auth, container: $("account-menu"), saves,
 progress: { reset: resetProgress }, saveHint: "Your race resumes exactly where you left the road.", saveSummary: (s) => s.career?.cup ? `${CUPS[s.career.cup.id].name} · ${s.career.cup.results.length}/${CUPS[s.career.cup.id].tracks.length} rounds · ${money(s.career.wallet)}` : s.run ? `${s.run.mode === "arcade" ? "Arcade" : "Free Drive"} · ${(s.run.distance / 6e4).toFixed(1)} km · ${Math.floor(s.run.score)} points` : "Ready for the coast",
 formatAllTime: (r) => `${fmt(r.arcade || 0)} points · ${money(r.earnings || 0)} winnings · ${r.titles || 0} cups · ${r.license || 0}/18 license points · ${r.trial || 0}/${TRACKS.length * 3} time-attack points · ${r.events || 0} event titles`,
 saveDetails: "Arcade runs and career tournaments save separately. Career and Motorsport Club saves include exact races, rivals, championships, prize money, garage builds, license medals, earned cars and personal-best ghosts with their setups. Resuming never pays a result twice.",
 resetDescription: "Clear Sunset Slipstream race progress. Signed-in best scores remain.", resetScope: () => saves.uid ? "Sunset Slipstream progress in my account" : "Sunset Slipstream guest progress on this device",
 resetContext: () => "Audio preferences, account bests and other games remain.", hasActiveRun: () => run?.status === "racing" || progress.career.club.run?.status === "racing",
 beforeNavigate: async () => {
      checkpoint();
      await persist();
      await saves.flush();
    }, onOpenChange: openChange });
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "sunset-slipstream", title: "Sunset Slipstream", hostingPath: "/sunset-slipstream/" }],
 loadSummary: () => saves.auth.leaderboardSummary(), loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.run || guestSeed.records.arcade || guestSeed.career.cup || guestSeed.career.earnings || guestSeed.career.club.run || guestSeed.career.club.event || guestSeed.career.club.ghosts.some(Boolean) || guestSeed.career.difficulty !== "sport" || guestSeed.career.setups.length ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      $("save-status").textContent = "ACCOUNT UNAVAILABLE · SESSION ONLY";
    } else {
      progress = guestSeed;
      $("save-status").textContent = invalidGuest ? "NEWER RACE LOG PRESERVED · SESSION ONLY" : "LOCAL RECORDS · READY TO ROLL";
    }
    sync();
  }
}
$("driver-settings").onclick = openControls;
$("club-open").onclick = () => openClub();
$("start").onclick = requestNew;
$("resume-run").onclick = () => start(true);
$("help").onclick = help;
$("rankings").onclick = openRankings;
$("pause").onclick = menu;
for (const m of ["arcade", "career", "cruise"]) $("mode-" + m).onclick = () => {
  mode = m;
  for (const n of ["arcade", "career", "cruise"]) {
    $("mode-" + n).classList.toggle("selected", m === n);
    $("mode-" + n).setAttribute("aria-pressed", String(m === n));
  }
  sound.play("select");
};
function dismiss() {
  if (driver.capture) {
    driver.capture = null;
    return;
  }
  if (modalKind === "controls") {
    menu();
    return;
  }
  if (modalKind === "test-results") {
    returnFromTest();
    return;
  }
  if (modalKind === "garage") {
    garageOrigin === "club" ? openClub() : openCareer();
    return;
  }
  if (modalKind.startsWith("club")) {
    if (modalKind === "club") {
      title();
      return;
    }
    openClub();
    return;
  }
  if (modalKind === "career" || modalKind === "career-results") {
    title();
    return;
  }
  if (modalKind === "results") {
    title();
    return;
  }
  paused = false;
  closeModal();
}
$("close-menu").onclick = dismiss;
$("race-menu").addEventListener("cancel", (e) => {
  e.preventDefault();
  dismiss();
});
$("sound").onclick = () => {
  sound.set("muted", !sound.settings.muted);
  sync();
};
$("fullscreen").onclick = async () => {
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen();
    else toast("Fullscreen is unavailable in this browser.");
  } catch {
    toast("Fullscreen is unavailable in this browser.");
  }
};
document.addEventListener("fullscreenchange", () => {
  $("fullscreen").setAttribute("aria-label", document.fullscreenElement ? "Exit fullscreen" : "Enter fullscreen");
  renderer.resize();
});
document.addEventListener("pointerdown", () => void sound.unlock(), { capture: true });
document.addEventListener("keydown", (e) => {
  if (platformPaused || privacyPaused || identityLoading || resetting) return;
  void sound.unlock();
  if (driver.capture) {
    e.preventDefault();
    if (e.code === "Escape") {
      driver.capture = null;
      $("binding-status").textContent = "Binding cancelled.";
      return;
    }
    if (bindKey(driver.prefs, driver.capture, e.code)) {
      driver.save();
      driver.capture = null;
      openControls();
      $("binding-status").textContent = "KEY SAVED · " + keyName(e.code);
    }
    return;
  }
  if (e.target.matches("input,textarea,select") || platformPaused || privacyPaused || identityLoading || resetting) return;
  const action = driver.action(e.code);
  if ($("race-menu").open) return;
  if (broadcast.kind && ["Enter", "Space"].includes(e.code)) {
    e.preventDefault();
    broadcast.skip();
    return;
  }
  if ((e.code === "Escape" || action === "pause") && !e.repeat) {
    e.preventDefault();
    menu();
    return;
  }
  if (action === "mute" && !e.repeat) {
    sound.set("muted", !sound.settings.muted);
    sync();
    return;
  }
  if (action === "restart" && run?.mode === "trial" && playing && !e.repeat) {
    e.preventDefault();
    broadcast.clear();
    restartTrial();
    return;
  }
  if (!playing && e.code === "Enter" && e.target === $("road")) {
    requestNew();
    return;
  }
  if (playing && action) {
    e.preventDefault();
    keys.add(e.code);
  }
});
document.addEventListener("keyup", (e) => keys.delete(e.code));
document.querySelectorAll("[data-control]").forEach((b) => {
  b.onpointerdown = (e) => {
    if (!playing || $("race-menu").open || platformPaused || privacyPaused || broadcast.kind) return;
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, b.dataset.control);
    b.classList.add("held");
  };
  const release = (e) => {
    pointers.delete(e.pointerId);
    if (![...pointers.values()].includes(b.dataset.control)) b.classList.remove("held");
  };
  b.onpointerup = release;
  b.onpointercancel = release;
  b.onlostpointercapture = release;
});
function suspend() {
  const was = playing && run?.status === "racing";
  clearInput();
  sound.update(false);
  audioPreview = false;
  checkpoint();
  void persist();
  if (was) {
    paused = true;
    if (!$("race-menu").open && !platformPaused) menu();
  }
}
window.addEventListener("blur", suspend);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspend();
});
window.addEventListener("pagehide", suspend);
window.addEventListener("resize", () => renderer.resize());
let last = 0, lastSave = 0, lastHud = 0;
function frame(now) {
  const consentOpen = privacyOpen();
  if (consentOpen !== privacyPaused) {
    privacyPaused = consentOpen;
    clearInput();
    if (consentOpen) {
      sound.update(false);
      checkpoint();
      void persist();
    }
    sync();
  }
  const dt = Math.min(0.05, Math.max(0, (now - last) / 1e3));
  last = now;
  const pad = driver.poll();
  padControls = pad.input;
  if (pad.lost && playing) {
    suspend();
    toast("CONTROLLER DISCONNECTED · RACE PAUSED");
  }
  handlePad(pad.pressed);
  const controls = input(), live = active();
  sound.setTrack(songForRun(playing ? run : null));
  sound.finalLap = !!(playing && (run?.mode === "career" ? run.checkpoint === raceLaps(run) - 1 : run?.rivals && run.checkpoint === run.activity.laps - 1));
  sound.update(foreground() && !platformPaused && !privacyPaused && !identityLoading && !resetting && (!$("race-menu").open && !paused || audioPreview),
 live, run?.speed || 0, live && controls.boost, run?.vehicle ? CARS[run.vehicle.car].voice : 1, run?.dynamics?.slip || 0, Math.abs(run?.x || 0) > 1.03,
 Number.isInteger(run?.track) ? TRACKS[run.track].zone : zoneAt(run?.distance || 0));
  if (broadcast.kind && !paused && !platformPaused && !privacyPaused && !$("race-menu").open && foreground()) {
    broadcast.update(dt);
    sync();
  }
  if (playing && !broadcast.kind && countdown > 0 && !paused && !platformPaused && !privacyPaused && !$("race-menu").open && foreground()) {

    countdown -= dt;
    const count = Math.ceil(countdown);
    if (count !== lastCount) {
      lastCount = count;
      sound.play(count > 0 ? "count" : "go");
      if (!driver.prefs.reducedMotion) $("start-lights").animate([{ opacity: 0.3, transform: "translate(-50%,-50%) scale(1.3)" }, { opacity: 1,
 transform: "translate(-50%,-50%) scale(1)" }], { duration: 260 });
    }
    $("start-lights").hidden = false;
    $("start-lights").textContent = count > 0 ? count : "GO!";
    if (countdown <= 0) {
      toast("FULL THROTTLE · CHASE THE SUN");
      setTimeout(() => $("start-lights").hidden = true, 600);
    }
  }
  if (live) {
    const events = step(run, controls, dt);
    if (practiceStats) {
      practiceStats.top = Math.max(practiceStats.top, run.speed);
      if (practiceStats.start === null && controls.throttle) practiceStats.start = run.elapsed;
      if (!practiceStats.sprint && run.speed * 0.026 >= 100 && practiceStats.start !== null) practiceStats.sprint = run.elapsed - practiceStats.start;
    }
    for (const event of events) {
      sound.play(event);
      if (event === "checkpoint") {
        toast("CHECKPOINT · +25 SECONDS");
        checkpoint();
        void persist();
      }
      if (event === "lap") {
        awareness.say(run.checkpoint === (run.activity?.laps || 2) - 1 ? "Final lap. Bring it home." : "Lap complete. Keep your rhythm.");
        toast(run?.activity && run.checkpoint < run.activity.laps - 1 ? "LAP " + (run.checkpoint + 1) + " · KEEP YOUR RHYTHM" : "FINAL LAP · BRING IT HOME");
        sound.play("checkpoint");
        checkpoint();
        void persist();
      }
      if (event === "crash") toast("CONTACT! GET BACK UP TO SPEED");
      if (event === "draft-ready") toast("SLINGSHOT READY · PULL OUT");
      if (event === "slingshot") toast("SLINGSHOT! FREE BOOST");
      if (event === "combo") toast("CLEAN PASS · CHAIN ×" + run.skill.chain);
      if (event === "gate") toast("GATE " + run.skill.gatesHit + " / 5");
      if (event === "gate-miss") toast("MISSED GATE · LOOK AHEAD");
      if (event === "split") {
        const g = progress.career.club.ghosts[run.track], i = run.activity.splits.length - 1, d = g ? (run.activity.splits[i] - (i ? run.activity.splits[i - 1] : 0) - (g.splits[i] - (i ? g.splits[i - 1] : 0))) / 1e3 : null;
        toast("SECTOR " + (i + 1) + (d === null ? " COMPLETE" : " · " + (d > 0 ? "+" : "") + d.toFixed(2) + "s"));
        if (d !== null && d < 0) awareness.say("Personal-best pace in sector " + (i + 1) + ". Keep it clean.");
        checkpoint();
      }
      if (event === "finish" || event === "timeout") {
        if (run.mode === "career") settleCareer();
        if (run.activity && run.mode !== "practice") settleClubRun();
        checkpoint();
        void persist();
        analytics.end(run.status === "won" ? "completed" : "lost");
        finishPresentation();
      }
    }
    if (now - lastSave > 5e3) {
      lastSave = now;
      void persist();
    }
  }
  if (!playing && foreground() && !$("race-menu").open && !platformPaused) {
    demo.distance = (demo.distance + dt * 4500) % (LENGTH / 3 - 3e4);
    if (demo.distance < 1e4) demo.distance = 1e4;
    demo.x = Math.sin(now * 1e-4) * 0.15;
  }
  const r = playing ? run : demo, boost = live && (controls.boost && r.boost > 0 && r.speed > 2500 || r.skill?.burst > 0) && Math.abs(r.x) < 1.08 && !controls.brake;
  if (playing) awareness.update(r, dt, live);
  const fly = broadcast.camera(r);
  document.body.classList.toggle("boosting", !!boost && !driver.prefs.reducedMotion);
  renderer.draw(fly || r, { time: now / 1e3, title: !playing, steer: playing ? controls.steer : -roadAt(demo.distance).curve * 0.3, boost, brake: controls.brake,
 reducedMotion: driver.prefs.reducedMotion, flyover: !!fly, ghost: playing && r.mode === "trial" ? progress.career.club.ghosts[r.track] : null });
  if (now > toastUntil) $("toast").classList.remove("visible");
  if (now - lastHud > 70) {
    lastHud = now;
    sync();
  }
  requestAnimationFrame(frame);
}
function prepareStart(resume = false, quick = false) {
  broadcast.clear();
  awareness.reset();
  practiceStats = null;
  countdown = run.status === "racing" ? resume ? 1.2 : quick ? 0.5 : 3.1 : 0;
  lastCount = 0;
  if (!resume && !quick && run.status === "racing" && driver.prefs.intros) broadcast.start(run, { reduced: driver.prefs.reducedMotion, done: () => {

    $("road").focus();
    clearInput();
    sync();
  } });
}
function finishPresentation() {
  if (run.mode === "practice") {
    results();
    return;
  }
  if (run.status === "won" && driver.prefs.intros) {
    const quick = ["career", "event"].includes(run.mode) ? null : () => run.activity ? startClub(run.mode, run.activity.id, false, true) : start(false,
 true);
    broadcast.start(run, { finish: true, reduced: driver.prefs.reducedMotion, quick, done: results });
    clearInput();
    sync();
  } else results();
}
function startTestDrive(build, track) {
  if (identityLoading || resetting || buildLocked(progress.career)) return;
  checkpoint();
  void persist();
  run = newClubRun("trial", track, build);
  run.mode = "practice";
  run.activity.capture = [];
  playing = true;
  paused = false;
  broadcast.clear();
  awareness.reset();
  practiceStats = { top: 0, sprint: null, start: null };
  countdown = 0.6;
  lastCount = 0;
  analytics.start("practice");
  sound.setTrack(track, { force: true });
  closeModal(false);
  $("road").focus();
  sync();
}
function returnFromTest() {
  if (run?.mode === "practice" && run.status === "racing") analytics.end("quit");
  broadcast.clear();
  run = null;
  practiceStats = null;
  playing = false;
  paused = false;
  countdown = 0;
  $("start-lights").hidden = true;
  garage.render();
}
function testDriveResults() {
  openModal("How did it feel?", `<p>Your test drive is complete. Compare this build with your current car, or adjust the preview and try again.</p><div class="result-stats"><div><span>TOP SPEED</span><strong>${Math.round(practiceStats.top * 0.026)} km/h</strong></div><div><span>0–100 KM/H</span><strong>${practiceStats.sprint?.toFixed(2) || "—"} s</strong></div></div><button id="practice-again">TEST AGAIN ↻</button><button id="practice-done" class="primary">RETURN TO GARAGE →</button>`,
 "test-results");
  $("practice-again").onclick = () => startTestDrive(run.vehicle, run.track);
  $("practice-done").onclick = returnFromTest;
}
function openControls() {
  if (modalKind !== "controls") analytics.track("feature_used", { feature: "settings" });
  driver.capture = null;
  clearInput();
  paused = playing;
  openModal("Make it your drive.", driver.html(), "controls");
  document.querySelectorAll("[data-bind]").forEach((b) => b.onclick = () => {
    driver.capture = b.dataset.bind;
    $("binding-status").textContent = "PRESS A KEY FOR " + b.querySelector("span").textContent.toUpperCase() + " · ESC CANCELS";
  });
  document.querySelectorAll("[data-pref]").forEach((el) => el.oninput = () => {
    const key = el.dataset.pref;
    driver.prefs[key] = el.type === "checkbox" ? el.checked : el.type === "range" ? Number(el.value) : el.value;
    if ($("pref-value-" + key)) $("pref-value-" + key).textContent = Math.round(driver.prefs[key] * 100) + "%";
    driver.save();
    sync();
  });
  $("controls-reset").onclick = () => {
    driver.prefs = controlDefaults();
    driver.save();
    openControls();
  };
  $("controls-back").onclick = () => playing ? menu() : title();
}
function handlePad(pressed) {
  if (!pressed.some(Boolean) || !foreground() || identityLoading || resetting || privacyPaused || platformPaused) return;
  void sound.unlock();
  if (broadcast.kind && !$("race-menu").open) {
    if (pressed[0]) broadcast.skip();
    else if (pressed[9]) menu();
    return;
  }
  if ($("race-menu").open || !playing) {
    if (pressed[1] && $("race-menu").open) {
      dismiss();
      return;
    }
    if (pressed[9] && modalKind === "pause") {
      $("resume")?.click();
      return;
    }
    const root = $("race-menu").open ? $("race-menu") : $("welcome"), items = [...root.querySelectorAll("button:not(:disabled),input:not(:disabled),select:not(:disabled)")].filter((e) => e.getClientRects().length && !e.closest("[hidden]")),
 focused = document.activeElement, index = items.indexOf(focused);
    if ((pressed[14] || pressed[15]) && focused?.matches("input[type=range],select")) {
      if (focused.tagName === "SELECT") focused.selectedIndex = Math.max(0, Math.min(focused.options.length - 1, focused.selectedIndex + (pressed[15] ? 1 : -1)));
      else focused.value = Number(focused.value) + (pressed[15] ? 1 : -1) * Number(focused.step || 1);
      focused.dispatchEvent(new Event("input", { bubbles: true }));
      focused.dispatchEvent(new Event("change", { bubbles: true }));
      return;
    }
    const delta = pressed[13] || pressed[15] ? 1 : pressed[12] || pressed[14] ? -1 : 0;
    if (delta && items.length) {
      const next = items[(index + delta + items.length) % items.length];
      next.focus();
      next.scrollIntoView({ block: "nearest" });
    }
    if (pressed[0]) {
      if (index < 0) items[0]?.focus();
      else focused.click();
    }
    return;
  }
  if (pressed[9]) menu();
  else if (pressed[3] && run?.mode === "trial") restartTrial();
}
void connectPlatform();
analytics.loaded();
sync();
requestAnimationFrame(frame);
export const inspect = () => ({ run: run ? clone(run) : null, progress: capture(), mode, playing, paused, platformPaused, privacyPaused, identityLoading,
 active: active(), countdown, modal: modalKind, audio: sound.inspect(), visual: renderer.pose, saveState: saves?.state?.kind, scoreState: scores?.state?.kind,
 held: [...keys], pointers: pointers.size, presentation: broadcast.kind, presentationPhase: broadcast.phase, preferences: clone(driver.prefs),
 controller: driver.connected, practiceStats: practiceStats ? clone(practiceStats) : null });
export { sound as audio };
export { saves, scores };
