import { emptyState, validState, mergeRecords, recordsFromState, ITEMS, LETTERS, item, upgradeState, graphemeFor, ADVENTURE_GOALS } from "./contract.js?v=20261222-worlds";
import { activities, drumming, prompt, reward, rhythmArt, beatModel, gardenArt, friendSounds } from "./activities.js?v=20261222-worlds";
import { scenery } from "./scenery.js?v=20261222-worlds";
import { WORLDS } from "./contract.js?v=20261222-worlds";
import { beginRound, answer, tapBeat, worldAt, swipeDirection, DIRECTIONS, adventureDone, finishAdventure, changeScene, anotherAdventure, fillFourChoices } from "./game.js?v=20261222-worlds";
import { picture, flower } from "./art.js?v=20261222-worlds";
import { ADVENTURES, adventureArt, companion, outsidePrompt } from "./adventures.js?v=20261222-worlds";
import { GardenAudio } from "./audio.js?v=20261222-worlds";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id), guestKey = "little-sound-garden:guest:v1";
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
const guestSeed = structuredClone(progress);
let inGame = false, identityLoading = true, resetting = false, platformPaused = false, focused = document.hasFocus(), saves = null, scores = null,
 menu = null, rankings = null;
let savePending = Promise.resolve(), priorFocus = null, pointer = null, suppressClickUntil = 0, feedbackBusy = false, feedbackReady = false,
 advanceMs = 0, lastFrame = 0, needsClue = false;
let saveLabel = "Saved on this device", flowId = 0, echoStage = null, echoRemaining = 0, sceneKey = "";
let reminderMs = 0, journeyReady = false, journeyMs = 0;
const r = () => progress.round;
const target = () => r() ? item(r().options[r().target]) : null;
const privacyOpen = () => document.querySelector("[data-arcade-analytics]")?.shadowRoot?.querySelector(".consent-panel")?.hidden === false;
const foreground = () => !document.hidden && focused && true && !identityLoading && !resetting && !platformPaused && !privacyOpen();
const running = () => inGame && progress.adventure.phase === "playing" && !!r() && foreground() && !$("modal").open;
const active = () => running() && !r().complete && !feedbackBusy;
let failedVoice = false, failedClip = false;
const visualCue = () => (r()?.lesson === "call" ? failedClip : failedVoice) || sound.preferences.muted || !sound.preferences.voice || !sound.context;
const sound = new GardenAudio((on) => {
  $("listen").classList.toggle("speaking", on);
}, (kind) => {
  if (kind === "speech") failedVoice = true;
  else failedClip = true;
  if (r()?.lesson && !r().complete) renderCue();
  const n = $("speech-note");
  n.hidden = false;
  n.textContent = kind === "phoneme" ? "The sound could not load. Tap Listen again, or say the sound together." : kind === "audio" ? "Sound is unavailable in this browser. You can still play together." : "Spoken prompts aren’t available here. The letter sounds still play.";
});
const analytics = createGameAnalytics({ gameId: "little-sound-garden", isPlaying: active, mode: () => r()?.mode || "four" });
for (const el of document.querySelectorAll("[data-art]")) el.innerHTML = picture(el.dataset.art);
function clearPointer() {
  pointer = null;
  $("drag-food")?.remove();
  $("listen").classList.remove("drop");
}
function clearInput() {
  clearPointer();
  lastFrame = 0;
}
function syncAudio() {
  sound.musicQuiet = inGame && ["outside", "rest"].includes(progress.adventure.phase);
  sound.sync(foreground(), $("modal").open || !inGame || progress.adventure.phase !== "playing");
}
function stopFlow() {
  ++flowId;
  sound.cancel();
  echoStage = null;
  echoRemaining = 0;
  feedbackBusy = false;
  feedbackReady = false;
  advanceMs = 0;
  reminderMs = 0;
  journeyReady = false;
  journeyMs = 0;
  clearInput();
}
function canNarrate(token) {
  return token === flowId && inGame && foreground() && !$("modal").open;
}
function message(text) {
  $("feedback").textContent = text;
}
function renderCue() {
  const round = r(), t = target(), info = prompt(round, visualCue()), tapping = drumming(round);
  const show = info && (!round.complete || ["feed", "rhyme"].includes(round.lesson));
  $("board").classList.toggle("tapping", tapping);
  $("drum").hidden = !tapping;
  $("drum").disabled = !active();
  if (tapping) $("drum").innerHTML = rhythmArt(t.id, round.beats);
  $("listen").classList.toggle("illustrated", !!show);
  $("cue-art").hidden = !show;
  if (show) {
    $("cue-art").innerHTML = info.art;
    $("listen").setAttribute("aria-label", "Hear the clue again. " + info.question);
  }
  if (info && !round.complete) {
    $("round-kicker").textContent = info.title.toUpperCase();
    $("clue").textContent = info.question;
  }
}
function renderWorld() {
  const round = r();
  const world = !inGame || progress.adventure.phase !== "playing" ? "" : WORLDS.includes(round?.lesson) ? round.lesson : worldAt(Math.max(0,
 progress.matches - (round?.complete ? 1 : 0)));
  if (sound.world === world) return;
  sound.world = world;
  $("scenery").dataset.world = world;
  $("scenery").innerHTML = world ? scenery(world) : "";
}
function render() {
  renderWorld();
  $("welcome").hidden = inGame;
  $("play").hidden = !inGame || progress.adventure.phase !== "playing";
  $("journey").hidden = !inGame || progress.adventure.phase === "playing";
  $("game").classList.toggle("playing", inGame);
  $("game").classList.toggle("is-paused", !foreground() || $("modal").open);
  const adventure = progress.adventure, goal = ADVENTURE_GOALS[adventure.kind];
  $("adventure-hud").innerHTML = `<span class="adventure-mini">${adventureArt(adventure)}</span><span>${ADVENTURES[adventure.kind].title}</span><span class="adventure-dots" aria-label="${adventure.found} of ${goal} discoveries">${Array.from({
 length: goal }, (_, i) => `<i class="${i < adventure.found ? "found" : ""}" aria-hidden="true">✿</i>`).join("")}</span>`;
  if (inGame && adventure.phase !== "playing") renderJourney();
  $("skip-echo").hidden = sound.preferences.automatic;
  $("echo-coach").hidden = !echoStage;
  $("echo-title").textContent = echoStage === "copy" ? "Your turn…" : "My turn…";
  $("echo-copy").textContent = echoStage === "copy" ? "Say it with Pip, or just listen." : "Listen to the sound with Pip.";
  $("start").disabled = identityLoading || resetting || platformPaused;
  $("start").innerHTML = `<span aria-hidden="true">▶</span> ${identityLoading ? "Opening the garden…" : r() ? "Keep playing" : "Let’s play"}`;
  $("mute").textContent = sound.preferences.muted ? "♪̸" : "♫";
  $("mute").setAttribute("aria-label", sound.preferences.muted ? "Unmute sound" : "Mute sound");
  $("flowers").innerHTML = Array.from({ length: Math.min(10, inGame ? progress.matches : Math.max(3, progress.matches)) }, (_, i) => flower(i)).join("");
  if (r()) {
    const t = target();
    $("board").classList.toggle("two", r().mode === "two");
    $("board").classList.toggle("complete", r().complete);
    $("letter").textContent = graphemeFor(t.letter);
    $("listen").classList.toggle("digraph", t.letter === "q");
    $("capital").textContent = graphemeFor(t.letter).toUpperCase();
    $("listen").setAttribute("aria-label", `Hear the ${graphemeFor(t.letter)} sound and clue again`);
    document.querySelector(".control-hint").textContent = drumming(r()) ? "Tap the drum · Arrow keys" : "Tap a picture · Swipe · Arrow keys";
    $("round-kicker").textContent = r().complete ? "A LOVELY DISCOVERY" : "LET’S LISTEN";
    $("clue").textContent = r().complete ? `You found the ${t.id}!` : t.letter === "x" ? "I spy something ending with…" : "I spy something beginning with…";
    for (const b of document.querySelectorAll("[data-dir]")) {
      const i = Number(b.dataset.dir), id = r().options[i];
      b.hidden = !id || drumming(r());
      b.disabled = !active() || r().misses.includes(i);
      b.classList.toggle("missed", r().misses.includes(i));
      b.classList.toggle("correct", r().complete && i === r().target);
      b.classList.toggle("hint", !r().complete && r().misses.length >= r().options.filter(Boolean).length - 1 && i === r().target);
      if (id) {
        b.setAttribute("aria-label", `${id}, ${DIRECTIONS[i]}`);
        if (b.dataset.item !== id) {
          b.dataset.item = id;
          b.toggleAttribute("data-long-word", id.length >= 8);
          b.innerHTML = `${picture(id)}<span class="picture-name">${id}</span><span class="direction" aria-hidden="true">${["↑", "→", "↓", "←"][i]}</span>`;
        }
      }
    }
    renderCue();
    $("next").hidden = !r().complete || sound.preferences.automatic || !!echoStage;
    $("next").disabled = !feedbackReady;
    $("next").textContent = adventureDone(progress) ? "See our garden →" : "Another little sound →";
  }
  syncAudio();
}
function persist(force = false) {
  if (identityLoading || resetting || !validState(progress) || !force && !progress.round && !progress.matches) return Promise.resolve();
  const snapshot = structuredClone(progress);
  if (saves) {
    const uid = saves.uid, epoch = saves.epoch;
    savePending = savePending.catch(() => {
    }).then(() => !identityLoading && !resetting && uid === saves.uid && epoch === saves.epoch ? saves.stage(snapshot) : false).catch(() => {

      saveLabel = "Storage unavailable · session only";
    });
    return savePending;
  }
  if (!invalidGuest) try {
    localStorage.setItem(guestKey, JSON.stringify(snapshot));
  } catch {
    saveLabel = "Storage unavailable · session only";
  }
  return Promise.resolve();
}
function checkpoint() {
  void scores?.checkpoint({ immediate: true });
  return persist();
}
function applyProgress(snapshot) {
  stopFlow();
  sceneKey = "";
  inGame = false;
  progress = validState(snapshot) ? upgradeState(snapshot) : emptyState();
  if ($("modal").open) $("modal").close();
  render();
}
function status(value) {
  const labels = { local: "Saved on this device", synced: "Cloud saved", sending: "Saving to your account…", loading: "Opening your garden…",
 queued: "Saved locally · waiting for cloud", offline: "Saved locally · offline", choice: "Choose a save in Account", conflict: "Choose a save in Account",
 unverified: "Device saved · verify email for cloud", unsupported: "Newer save preserved · session only", "storage-error": "Storage unavailable · session only",
 "session-only": "Session only", error: "Cloud unavailable · local progress kept", blocked: "Account saves unavailable" };
  saveLabel = labels[value.kind] || "Device save ready";
  if ($("save-status")) $("save-status").textContent = saveLabel;
}
function renderJourney() {
  const a = progress.adventure, definition = ADVENTURES[a.kind], prompt2 = outsidePrompt(progress), key = JSON.stringify([a, progress.matches,
 prompt2.word, sound.preferences.outside, sound.preferences.automatic]);
  if (key === sceneKey) return;
  sceneKey = key;
  $("journey").dataset.phase = a.phase;
  const outside = a.phase === "outside", rest = a.phase === "rest", automatic = sound.preferences.automatic;
  $("journey-kicker").textContent = outside ? "I SPY TOGETHER" : rest ? "LOVELY LISTENING" : "OUR LITTLE ADVENTURE";
  $("journey-title").textContent = outside ? "A little I spy around you." : rest ? "All done. Well done!" : definition.complete;
  $("journey-description").textContent = outside ? "Look around with your grown-up." : rest ? "Your garden will be here whenever you’re ready." : definition.description;
  $("journey-art").innerHTML = outside ? `<div class="outside-picture">${picture(prompt2.word)}<span>${prompt2.label} <small>${prompt2.word}</small></span></div>` : rest ? adventureArt(a) : gardenArt(progress.matches);
  $("journey-prompt").textContent = automatic ? "Tap a garden friend to listen!" : outside ? `${prompt2.text} Like ${prompt2.word}. Point, say a word, or imagine one together.` : rest ? "Time for a little breather." : sound.preferences.outside ? "Fancy a little I spy away from the screen?" : "Every little discovery helped.";
  $("journey-again").textContent = rest ? "Play again →" : "Another adventure →";
  $("journey-again").hidden = automatic;
  $("journey-listen").hidden = automatic;
  $("journey-outside").hidden = automatic || outside || rest || !sound.preferences.outside;
  $("journey-done").hidden = automatic || rest;
}
$("journey-art").addEventListener("click", async (e) => {
  const friend = e.target.closest("[data-friend]");
  if (!friend || !inGame || !foreground() || $("modal").open || progress.adventure.phase !== "finished" || performance.now() < suppressClickUntil) return;
  stopFlow();
  sound.unlock();
  const token = flowId;
  $("journey-prompt").textContent = friend.dataset.friend;
  await sound.sequence(friendSounds(friend.dataset.friend));
  if (canNarrate(token)) journeyReady = true;
});
async function narrateScene() {
  if (!inGame || !foreground() || $("modal").open || progress.adventure.phase === "playing") return;
  stopFlow();
  needsClue = false;
  const token = flowId, a = progress.adventure;
  render();
  if (a.phase === "outside") {
    const p = outsidePrompt(progress);
    await sound.sequence(["Let’s play I spy together. Look around with your grown-up.", p.speech, { sound: p.letter }, p.example]);
  } else await sound.sequence(a.phase === "rest" ? ["Lovely listening. All done for now. Your garden will be here when you’re ready."] : [ADVENTURES[a.kind].complete,
 sound.preferences.automatic ? "Let’s find some more little sounds." : sound.preferences.outside ? "You could play I spy around you with your grown-up, start another adventure, or finish for now." : "You can start another adventure, or finish for now."]);
  if (canNarrate(token) && progress.adventure === a && a.phase === "finished") journeyReady = true;
}
async function clue(intro = false) {
  if (!running()) return;
  needsClue = false;
  if (r().complete) {
    await celebrate(r());
    return;
  }
  stopFlow();
  render();
  if (r().lesson) {
    const info = prompt(r(), visualCue()), isDrum = drumming(r());
    message(isDrum ? "Tap the drum with Pip." : r().lesson === "feed" ? "Tap the food or drag it to your friend." : r().lesson === "rhyme" ? "Listen for the same ending." : "Tap a picture or listen again.");
    const speech = isDrum ? beatModel(target().id, bounce) : info.speech;
    await sound.sequence([...intro ? [ADVENTURES[progress.adventure.kind].intro] : [], ...speech]);
    return;
  }
  message(target().letter === "x" ? "Listen at the end of the word. Which picture ends with this sound?" : "Take your time. Which picture starts with this sound?");
  await sound.sequence([...intro ? [ADVENTURES[progress.adventure.kind].intro] : [], target().letter === "x" ? "Listen to the end! I spy with my little eye, something ending with" : "I spy with my little eye, something beginning with",
 { sound: target().letter, repeat: 3 }]);
}
async function celebrate(round) {
  stopFlow();
  const token = flowId, t = item(round.options[round.target]);
  render();
  message(`${t.id[0].toUpperCase() + t.id.slice(1)} ${t.letter === "x" ? "ends" : t.id === "underpants" ? "begin" : "begins"} with ${graphemeFor(t.letter)}. A flower for your garden!`);
  await sound.sequence([{ sound: t.letter }, `${t.id}!`, ...reward(round, t.id)]);
  if (r() !== round || !canNarrate(token)) return;
  if (sound.preferences.echo) {
    echoStage = "listen";
    render();
    await sound.sequence(["My turn.", { sound: t.letter }, t.id, "Your turn. Say the sound with me.", { sound: t.letter }]);
    if (r() !== round || !canNarrate(token)) return;
    echoStage = "copy";
    echoRemaining = 3500;
    render();
  } else {
    feedbackReady = true;
    render();
  }
}
function finishEcho() {
  sound.cancel();
  ++flowId;
  echoStage = null;
  echoRemaining = 0;
  feedbackReady = true;
  advanceMs = 0;
  render();
}
function resumeNarration() {
  if (!inGame || !foreground() || $("modal").open) return;
  if (sound.preferences.automatic && ["outside", "rest"].includes(progress.adventure.phase)) {
    sceneAction("again");
    return;
  }
  if (progress.adventure.phase === "playing") void clue();
  else void narrateScene();
}
function start() {
  if (identityLoading || resetting || platformPaused) return;
  inGame = true;
  syncAudio();
  sound.unlock();
  if (progress.adventure.phase !== "playing") {
    render();
    resumeNarration();
    (progress.adventure.phase === "playing" ? $("board") : $("journey-title")).focus({ preventScroll: true });
  } else {
    if (sound.preferences.mode === "four" && fillFourChoices(r())) void persist();
    if (!r()) nextRound();
    else {
      render();
      void clue();
    }
    $("board").focus({ preventScroll: true });
  }
}
function nextRound() {
  if (!foreground() || $("modal").open || progress.adventure.phase !== "playing") return;
  void checkpoint();
  stopFlow();
  if (adventureDone(progress)) {
    if (finishAdventure(progress)) {
      void persist();
      render();
      sound.effect("adventure");
      void narrateScene();
      $("journey-title").focus({ preventScroll: true });
    }
    return;
  }
  const intro = progress.adventure.found === 0 && !r();
  if (!beginRound(progress, sound.preferences)) return;
  render();
  void persist();
  analytics.start(r().mode);
  void clue(intro);
}
function sceneAction(action) {
  if (!inGame || !foreground() || $("modal").open || progress.adventure.phase === "playing") return;
  void checkpoint();
  stopFlow();
  sound.unlock();
  if (action === "again") {
    if (anotherAdventure(progress)) {
      sceneKey = "";
      void persist();
      nextRound();
      $("board").focus({ preventScroll: true });
    }
  } else if (changeScene(progress, action)) {
    sceneKey = "";
    void persist();
    render();
    void narrateScene();
    $("journey-title").focus({ preventScroll: true });
  }
}
function sceneDirection(direction) {
  if (!inGame || sound.preferences.automatic || progress.adventure.phase === "playing" || !foreground() || $("modal").open) return;
  if (direction === 0) {
    sound.unlock();
    void narrateScene();
  }
  if (direction === 1) sceneAction("again");
  if (direction === 2 && progress.adventure.phase !== "rest") sceneAction("rest");
  if (direction === 3 && progress.adventure.phase === "finished" && sound.preferences.outside) sceneAction("outside");
}
function namePicture(id) {
  if (id === "underpants") return "Those are underpants";
  if (["yarn", "ink", "jam", "jelly", "yoghurt"].includes(id)) return `That’s some ${id}`;
  return `That’s ${/^[aeiou]/.test(id) ? "an" : "a"} ${id}`;
}
function bounce(index) {
  const drum = $("drum");
  drum.querySelectorAll(".beat-dots b").forEach((b, i) => b.classList.toggle("playing-beat", i === index));
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) drum.querySelector(".beat-pip")?.animate([{ transform: "translateY(0)" }, { transform: "translateY(-18%)" },
 { transform: "translateY(0)" }], 350);
}
function choose(direction) {
  if (!active()) return;
  reminderMs = 0;
  sound.unlock();
  const round = r(), tapping = drumming(round), result = tapping ? tapBeat(progress) : answer(progress, direction);
  if (result === "ignored") return;
  if (result === "drum") {
    void persist();
    void clue();
    return;
  }
  if (tapping) {
    stopFlow();
    sound.playTone(175 + round.beats * 30, 0, 0.3, 0.35, "effects");
    if (result === "beat") {
      void persist();
      render();
      bounce(round.beats - 1);
      return;
    }
  }
  void checkpoint();
  if (result === "correct") {
    analytics.end("completed");
    sound.effect("correct");
    render();
    void celebrate(round);
    return;
  }
  stopFlow();
  const token = flowId;
  feedbackBusy = true;
  const chosen = item(round.options[direction]);
  render();
  const hint = round.misses.length >= round.options.filter(Boolean).length - 1 ? `Let’s find the ${target().id} together.` : `${namePicture(chosen.id)}. Have another little listen.`;
  message(hint);
  sound.effect("hint");
  void sound.sequence([hint, ...prompt(round, visualCue())?.speech ?? [{ sound: target().letter, repeat: 3 }]]).finally(() => {
    if (r() === round && canNarrate(token)) {
      feedbackBusy = false;
      render();
    }
  });
}
function openModal(kind = "settings") {
  if (identityLoading || resetting) return;
  priorFocus = $("modal").open ? priorFocus : document.activeElement;
  needsClue = inGame;
  stopFlow();
  void checkpoint();
  $("modal-content").innerHTML = kind === "pause" ? `<span class="eyebrow">TAKE YOUR TIME</span><h2 id="modal-title">A little breather.</h2><p>Your garden will wait right here.</p><button class="primary" data-action="resume" autofocus><span aria-hidden="true">▶</span> Keep playing</button><div class="modal-actions"><button data-action="settings">Grown-up settings</button><button data-action="home">Title screen</button></div>` : settingsHTML();
  if (!$("modal").open) $("modal").showModal();
  $("modal-content").querySelector("[autofocus]")?.focus();
  render();
  if (kind === "settings") {
    analytics.track("feature_used", { feature: "settings" });
    populateVoices();
  }
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
function settingsHTML() {
  const p = sound.preferences;
  return `<span class="eyebrow">FOR GROWN-UPS</span><h2 id="modal-title">A garden at their pace.</h2><p>Listen to a sound, then find its picture. Tap, swipe in its direction, or use an arrow key. Tap the centre to listen again.</p><label class="settings-row">Activity<select id="set-activity">${Object.entries(activities).map(([value,
 title]) => `<option value="${value}" ${p.activity === value ? "selected" : ""}>${title}</option>`).join("")}</select></label><p class="small-info">All 26 letters with two or four pictures enables these activities. Pick specific sounds or Grow with me for focused letter practice. Tap or drag food to a friend, tap the drum for each part of a word and visit your growing garden between adventures.</p><label class="settings-row">Sounds to explore<select id="set-practice"><option value="all" ${p.practice === "all" ? "selected" : ""}>All 26 letters</option><option value="first" ${p.practice === "first" ? "selected" : ""}>12 first sounds</option>${LETTERS.map((l) => `<option value="${l}" ${p.practice === l ? "selected" : ""}>Practise ${graphemeFor(l)}${l === "x" ? " · ending sound" : ""}</option>`).join("")}</select></label><label class="settings-row">Picture choices<select id="set-mode"><option value="four" ${p.mode === "four" ? "selected" : ""}>Four pictures · up, right, down, left</option><option value="auto" ${p.mode === "auto" ? "selected" : ""}>Grow with me · adaptive</option><option value="two" ${p.mode === "two" ? "selected" : ""}>Two pictures · gentler</option></select></label><p class="small-info">Four pictures is the default, with a picture above, below and on each side of the letter. Each letter clue plays the letter sound three times; after six quiet seconds it repeats gently. Grow with me is optional and starts with two pictures and six sounds. Three first-try matches ${
""}invite four pictures; a missed choice brings two back next round. New sounds join gradually, with gentle review. These are practice hints, not a reading assessment.</p><label class="settings-row"><span>Say it with Pip<small>Optional turn-taking. No microphone or grading.</small></span><input id="set-echo" type="checkbox" ${p.echo ? "checked" : ""}></label><label class="settings-row"><span>I spy around us<small>Available with manual play.</small></span><input id="set-outside" type="checkbox" ${p.automatic ? "disabled" : ""} ${p.outside ? "checked" : ""}></label><label class="settings-row"><span>Keep playing automatically<small>Continue through pictures and adventures. No reading or menu choices needed.</small></span><input id="set-automatic" type="checkbox" ${p.automatic ? "checked" : ""}></label><label class="settings-row">Mute all sound<input id="set-muted" type="checkbox" ${p.muted ? "checked" : ""}></label>${[["voice",
 "Voice & letter sounds"], ["music", "Background music"], ["effects", "Sound effects"]].map(([key, label]) => `<label class="settings-row">${label}<span class="volume"><input id="set-${key}" aria-label="${label}" type="range" min="0" max="100" value="${Math.round(p[key] * 100)}"><output>${Math.round(p[key] * 100)}</output></span></label>`).join("")}<label class="settings-row">Speaking voice<select id="set-voiceName" aria-label="Speaking voice"></select></label><p id="voice-help">British English is preferred when installed. Letter sounds use the same recordings on every device.</p><p class="small-info">${LETTERS.length} letters, ${ITEMS.length} pictures. We use short vowels, hard c and g, and show q with u as qu. For x, listen at the end of fox, box, ox or six. Choose 12 first sounds or practise one letter for a gentler start. We show lowercase with capitals. Enjoy short sessions together; stop whenever your little listener is ready. Most rounds explore beginning sounds; x explores the ending sound.</p><div class="modal-actions"><button data-action="account">Account & saves</button><button data-action="records">Garden records</button><button data-action="fullscreen">Full screen</button></div><p id="save-status">${esc(saveLabel)}</p><p class="credit">Phonics sounds: <a href="https://phonicademy.com" target="_blank" rel="noopener">Phonicademy (phonicademy.com)</a>. Short o /ɒ/: <a href="https://commons.wikimedia.org/wiki/File:Open_back_rounded_vowel.ogg" target="_blank" rel="noo${
""}pener">Denelson83</a>, <a href="https://creativecommons.org/licenses/by-sa/3.0/" target="_blank" rel="noopener">CC BY-SA 3.0</a> (converted to WAV; level adjusted). <a href="./assets/calls/credits.json" target="_blank" rel="noopener">Animal recordings from Freesound (CC0)</a>. Original garden illustrations and music.<br>Voice availability depends on your browser and device.</p><button class="primary" data-action="resume">Back to the garden →</button>`;
}
function populateVoices() {
  const select = $("set-voiceName");
  if (!select) return;
  select.innerHTML = '<option value="">Automatic · prefer British English</option>' + sound.voices.map((v) => `<option value="${esc(v.name)}">${esc(v.name)} (${esc(v.lang)})</option>`).join("");
  select.value = sound.preferences.voiceName;
}
sound.speech?.addEventListener("voiceschanged", populateVoices);
function closeModal() {
  if (!$("modal").open) return;
  $("modal").close();
  clearInput();
  render();
  priorFocus?.focus?.({ preventScroll: true });
  if (needsClue) resumeNarration();
}
$("modal").addEventListener("cancel", (e) => {
  e.preventDefault();
  closeModal();
});
$("close-modal").onclick = closeModal;
$("modal-content").addEventListener("change", (e) => {
  const key = e.target.id.replace("set-", "");
  if (!Object.hasOwn(sound.preferences, key) || ["voice", "music", "effects"].includes(key)) return;
  sound.preferences[key] = e.target.type === "checkbox" ? e.target.checked : e.target.value;
  sound.save();
  if (key === "automatic") $("set-outside").disabled = sound.preferences.automatic;
  if (["activity", "practice", "mode"].includes(key) && r() && progress.adventure.phase === "playing" && !adventureDone(progress)) {
    checkpoint();
    if (!r().complete) analytics.end("quit");
    progress.round = null;
    inGame = false;
    void persist(true);
    needsClue = false;
  }
  render();
});
$("modal-content").addEventListener("input", (e) => {
  const key = e.target.id.replace("set-", "");
  if (!["voice", "music", "effects"].includes(key)) return;
  sound.preferences[key] = Number(e.target.value) / 100;
  e.target.nextElementSibling.textContent = e.target.value;
  sound.save();
});
$("modal-content").addEventListener("click", (e) => {
  const action = e.target.closest("[data-action]")?.dataset.action;
  if (!action) return;
  sound.unlock();
  if (action === "resume") closeModal();
  if (action === "settings") openModal("settings");
  if (action === "home") {
    void checkpoint();
    inGame = false;
    needsClue = false;
    closeModal();
    render();
    $("start").focus();
  }
  if (action === "fullscreen") void (async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await document.documentElement.requestFullscreen();
    } catch {
      if ($("save-status")) $("save-status").textContent = "Full screen is not available here.";
    }
  })();
  if (action === "account") {
    needsClue = false;
    closeModal();
    if (menu) menu.open();
    else location.href = "/?game=little-sound-garden#account";
  }
  if (action === "records") {
    needsClue = false;
    closeModal();
    if (rankings) {
      analytics.track("feature_used", { feature: "leaderboard" });
      rankings.open("little-sound-garden");
    } else {
      openModal("pause");
      $("modal-content").innerHTML = `<h2 id="modal-title">Your little garden</h2><p>${progress.matches} pictures found. Every discovery counts.</p><p>Account records are unavailable right now.</p><button class="primary" data-action="resume">Back to the garden</button>`;
    }
  }
});
$("start").onclick = start;
$("grownups").onclick = () => openModal("settings");
$("pause").onclick = () => openModal("pause");
$("drum").onclick = () => {
  if (drumming(r()) && performance.now() >= suppressClickUntil) choose(0);
};
$("listen").onclick = () => {
  if (performance.now() < suppressClickUntil) return;
  sound.unlock();
  void clue();
};
$("next").onclick = () => {
  if (r()?.complete && feedbackReady) nextRound();
};
$("mute").onclick = () => {
  stopFlow();
  sound.preferences.muted = !sound.preferences.muted;
  sound.save();
  sound.unlock();
  render();
  resumeNarration();
};
$("pip").innerHTML = companion();
$("skip-echo").onclick = () => {
  if (echoStage && running()) {
    finishEcho();
    nextRound();
  }
};
for (const [id, direction] of [["journey-again", 1], ["journey-done", 2], ["journey-outside", 3], ["journey-listen", 0]]) $(id).onclick = () => {

  if (performance.now() >= suppressClickUntil) sceneDirection(direction);
};
for (const b of document.querySelectorAll("[data-dir]")) b.onclick = () => {
  if (performance.now() >= suppressClickUntil) choose(Number(b.dataset.dir));
};
$("board").addEventListener("pointerdown", (e) => {
  if (!active() || e.button !== 0) return;
  reminderMs = 0;
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, scope: "board", food: r().lesson === "feed" ? e.target.closest("[data-dir]")?.dataset.dir : null };
});
const overFriend = (x, y) => {
  const box = $("listen").getBoundingClientRect();
  return x >= box.left - 10 && x <= box.right + 10 && y >= box.top - 10 && y <= box.bottom + 10;
};
window.addEventListener("pointermove", (e) => {
  if (pointer?.food == null || pointer.id !== e.pointerId || !active()) return;
  let ghost = $("drag-food");
  if (!ghost) {
    if (Math.hypot(e.clientX - pointer.x, e.clientY - pointer.y) < 12) return;
    ghost = document.createElement("div");
    ghost.id = "drag-food";
    ghost.innerHTML = picture(r().options[Number(pointer.food)]);
    $("game").append(ghost);
  }
  ghost.style.left = e.clientX + "px";
  ghost.style.top = e.clientY + "px";
  $("listen").classList.toggle("drop", overFriend(e.clientX, e.clientY));
});
$("journey").addEventListener("pointerdown", (e) => {
  if (!inGame || !foreground() || $("modal").open || e.button !== 0) return;
  pointer = { id: e.pointerId, x: e.clientX, y: e.clientY, scope: "scene" };
});
window.addEventListener("pointerup", (e) => {
  if (!pointer || pointer.id !== e.pointerId) return;
  const { x, y, scope, food } = pointer, d = swipeDirection(e.clientX - x, e.clientY - y);
  const dragged = food != null && ($("drag-food") || d !== null);
  clearPointer();
  if (dragged) {
    suppressClickUntil = performance.now() + 300;
    if (overFriend(e.clientX, e.clientY)) choose(Number(food));
  } else if (d !== null) {
    suppressClickUntil = performance.now() + 300;
    if (scope === "scene") sceneDirection(d);
    else choose(d);
  }
});
window.addEventListener("pointercancel", clearPointer);
const keys = { ArrowUp: 0, ArrowRight: 1, ArrowDown: 2, ArrowLeft: 3 };
document.addEventListener("keydown", (e) => {
  if ($("modal").open || platformPaused) return;
  if (e.repeat && (e.key === " " || e.key === "Enter") && e.target === $("drum")) {
    e.preventDefault();
    return;
  }
  if (Object.hasOwn(keys, e.key) && inGame) {
    e.preventDefault();
    if (!e.repeat) {
      if (progress.adventure.phase === "playing") choose(keys[e.key]);
      else sceneDirection(keys[e.key]);
    }
  }
  if (e.key === "Escape" && inGame) openModal("pause");
  if ((e.key === " " || e.key.toLowerCase() === "r") && inGame && e.target === document.body) {
    e.preventDefault();
    if (!e.repeat) void clue();
  }
});
function suspend() {
  needsClue = inGame;
  stopFlow();
  void checkpoint();
  render();
}
function resume() {
  syncAudio();
  render();
  if (needsClue) resumeNarration();
}
window.addEventListener("blur", () => {
  focused = false;
  suspend();
});
window.addEventListener("focus", () => {
  focused = true;
  resume();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) suspend();
  else resume();
});
window.addEventListener("pagehide", suspend);
async function resetProgress() {
  if (identityLoading || resetting) return;
  const uid = saves?.uid, epoch = saves?.epoch, same = () => !identityLoading && uid === saves?.uid && epoch === saves?.epoch;
  const scoreFlush = scores?.checkpoint({ immediate: true });
  resetting = true;
  stopFlow();
  render();
  try {
    await scoreFlush;
    await savePending;
    if (!same()) throw Error("Account changed. Review the reset again.");
    if (saves) await saves.reset();
    if (!same()) throw Error("Account changed. Review the reset again.");
    if (!uid && !invalidGuest) localStorage.removeItem(guestKey);
    location.reload();
  } catch (error) {
    saveLabel = "Reset incomplete · review Account and reload";
    throw error;
  }
}
async function connectPlatform() {
  try {
    const sdk = await import("./arcade-sdk.js");
    saves = sdk.createGameSaves({ gameId: "little-sound-garden", schemaVersion: 1, validate: validState, merge: mergeRecords, onApply: applyProgress,
 onStatus: status, onIdentity: (value) => {
      identityLoading = value.loading;
      applyProgress(value.loading ? null : value.snapshot);
    } });
    scores = sdk.createGameScores({ saves, sample: () => identityLoading || resetting ? null : recordsFromState(progress), isPlaying: active });
    const openChange = (open) => {
      platformPaused = open;
      stopFlow();
      needsClue = inGame;
      if (open) void checkpoint();
      render();
      if (!open) {
        (progress.adventure.phase === "playing" ? $("board") : $("journey-title")).focus({ preventScroll: true });
        resumeNarration();
      }
    };
    menu = sdk.mountGameMenu({
      gameId: "little-sound-garden",
      title: "Little Sound Garden",
      accountApi: saves.auth,
      container: $("account-menu"),
      saves,
      progress: { reset: resetProgress },
      onOpenChange: openChange,
      saveHint: "Your pictures and flowers are saved. Grown-ups can sign in to carry the garden to another device.",
      saveSummary: (s) => `${s.matches} pictures found${s.round ? " · a " + item(s.round.options[s.round.target]).letter + " sound waiting" : ""}`,
      saveDetails: "The exact round, adventure, gentle practice history and flowers travel together. Sound preferences stay on this device.",
      formatAllTime: (value) => `${value.matches || 0} pictures found`,
      resetDescription: "Clear this garden and its current round. Account bests and sound settings remain.",
      resetScope: () => saves.uid ? "Garden progress in my account" : "Garden guest progress on this device",
      resetContext: () => "Only Little Sound Garden resets. Other games and account bests stay.",
      hasActiveRun: () => !!r() && !r().complete,
      beforeNavigate: async () => {
        await checkpoint();
        await saves.flush();
      }
    });
    const skin = document.createElement("link");
    skin.rel = "stylesheet";
    skin.href = new URL("./account-theme.css", import.meta.url).href;
    $("account-menu").querySelector("[data-arcade-menu]").shadowRoot.append(skin);
    $("account-fallback")?.remove();
    rankings = sdk.mountLeaderboards({ games: [{ id: "little-sound-garden", title: "Little Sound Garden", hostingPath: "/little-sound-garden/" }],
 loadSummary: () => saves.auth.leaderboardSummary(), loadBoard: (id) => saves.auth.leaderboard(id), onOpenChange: openChange });
    await saves.open(guestSeed.round || guestSeed.matches ? guestSeed : null);
  } catch {
    identityLoading = false;
    if (saves) {
      saves.blocked = true;
      saveLabel = "Account unavailable · session only";
    } else {
      progress = guestSeed;
      saveLabel = invalidGuest ? "Newer save preserved · session only" : "Device saves · accounts unavailable";
    }
    render();
  }
}
function frame(at) {
  const dt = lastFrame ? Math.min(100, Math.max(0, at - lastFrame)) : 0;
  lastFrame = at;
  if (active() && !sound.speaking && !pointer && !sound.preferences.muted && sound.preferences.voice > 0 && sound.context?.state === "running") {

    reminderMs += dt;
    if (reminderMs >= 6e3) {
      reminderMs = 0;
      void clue();
    }
  } else reminderMs = 0;
  if (running() && echoStage === "copy") {
    echoRemaining -= dt;
    if (echoRemaining <= 0) finishEcho();
  }
  if (running() && r().complete && feedbackReady && sound.preferences.automatic) {
    advanceMs += dt;
    if (advanceMs >= 2400) nextRound();
  }
  if (inGame && foreground() && !$("modal").open && progress.adventure.phase === "finished" && sound.preferences.automatic && journeyReady) {

    journeyMs += dt;
    if (journeyMs >= 3e3) sceneAction("again");
  }
  requestAnimationFrame(frame);
}
render();
analytics.loaded();
void connectPlatform();
requestAnimationFrame(frame);
void analytics.ready.then(() => {
  const panel = document.querySelector("[data-arcade-analytics]")?.shadowRoot?.querySelector(".consent-panel");
  if (panel) new MutationObserver(() => {
    if (privacyOpen()) suspend();
    else resume();
  }).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
});
if (["localhost", "127.0.0.1"].includes(location.hostname)) window.__soundGarden = { inspect: () => structuredClone({ progress, identityLoading,
 resetting, inGame, active: active(), running: running(), feedbackBusy, feedbackReady, advanceMs, reminderMs, journeyReady, journeyMs, echoStage,
 echoRemaining, preferences: sound.preferences, audioState: sound.context?.state || "locked", speaking: sound.speaking, voice: sound.voiceChoice()?.lang || null,
 saveLabel }), saved: () => savePending, audioSamples: () => sound.samples() };
