import { World, newWorld, BLOCKS, RECIPES, terrain, biome, clamp } from "./core.js";
import { nearestRuin, SITE_KINDS, RELICS, MILESTONES, claimMilestone, useRelic, updateAdventure } from "./expedition.js";
import { MAX_EDITS } from "./contract.js";
import { Renderer } from "./renderer.js";
import { createExpansionUI } from "./expansion-ui.js";
import { BLUEPRINTS, blueprintFor, isDoor } from "./building-parts.js";
import { PROJECTS, projectProgress } from "./homestead.js";
import { WorldSaves, AUTOSAVE_MS, statusLabel } from "./saves.js";
import { createGameAnalytics } from "./arcade-sdk.js";
const $ = (id) => document.getElementById(id);
export let world = null, storage = null, menu = null;
let expansion = null, renderer, paused = true, platformPaused = false, resetting = false, panelKind = "", target = null, focus = null, previous = performance.now(),
 hudTimer = 0, mineTimer = 0, saveTimer = null, touchLook = null, modeChoice = "creative", createSlot = 0, inventoryTab = "palette", currentChest = null,
 resetTarget = null, deletePrompt = null;
const keys = /* @__PURE__ */ new Set(), touchKeys = /* @__PURE__ */ new Set(), miningInputs = /* @__PURE__ */ new Set(), touchDevice = matchMedia("(pointer: coarse)").matches;
const CONTROLS_KEY = "wildwood:controls:v1";
let lookSensitivity = 1;
try {
  const saved = JSON.parse(localStorage.getItem(CONTROLS_KEY));
  if (saved?.version === 1 && Number.isFinite(saved.lookSensitivity)) lookSensitivity = clamp(saved.lookSensitivity, 0.25, 2);
} catch {
}
let pendingResume = null;
const analytics = createGameAnalytics({ gameId: "wildwood", isPlaying: active, mode: () => world?.state.mode || "creative" });
function active() {
  return !!world && !paused && !platformPaused && !resetting && storage?.ready && !$("panel").open && !document.hidden && world.state.player.health > 0;
}
let toastTimer;
function toast(message) {
  $("toast").textContent = message;
  $("toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("show"), 5e3);
}
function clearInput() {
  keys.clear();
  touchKeys.clear();
  miningInputs.clear();
  mineTimer = 0;
  touchLook = null;
}
function pause() {
  paused = true;
  expansion?.cancel();
  clearTimeout(pendingResume?.timer);
  pendingResume = null;
  if (renderer) renderer.needsFrame = true;
  clearInput();
  if (document.pointerLockElement === $("world")) document.exitPointerLock();
}
function closePanel() {
  if ($("panel").open) $("panel").close();
  panelKind = "";
  currentChest = null;
  deletePrompt = null;
}
function showPanel(title, kind) {
  pause();
  if (kind !== "delete") deletePrompt = null;
  panelKind = kind;
  $("panel-title").textContent = title;
  $("panel-body").replaceChildren();
  $("panel").scrollTop = 0;
  if (!$("panel").open) $("panel").showModal();
}
function element(tag, text, cls) {
  const e = document.createElement(tag);
  if (text !== void 0) e.textContent = text;
  if (cls) e.className = cls;
  return e;
}
function button(text, fn, cls = "small-button") {
  const b = element("button", text, cls);
  b.type = "button";
  b.onclick = () => Promise.resolve().then(fn).catch((e) => toast(e.message));
  return b;
}
function itemIcon(id) {
  if (id >= 24 && id < 40) return element("span", { 24: "╱", 25: "⛏", 26: "⛏", 27: "⛏", 28: "●", 29: "▰", 30: "◆", 31: "⚒", 32: "➤", 33: "⌁",
 34: "◈", 35: "❧", 36: "☀", 37: "◉", 38: "❦", 39: "◡" }[id], "tool-icon");
  const icon = element("span", void 0, "cube");
  icon.style.setProperty("--color", BLOCKS[id].color);
  return icon;
}
function intro(text) {
  $("panel-body").append(element("p", text, "intro"));
}
function demoWorld() {
  const w = new World(newWorld("Clover meadows", 18427));
  const [x, , z] = w.state.player.position.map(Math.floor), h = terrain(x, z, w.state.seed) + 1;
  w.state.player.position = [x, h, z];
  for (let dx = -7; dx <= 7; dx++) for (let dz = -6; dz <= 6; dz++) {
    for (let y = h; y < h + 12; y++) w.set(x + dx, y, z + dz, 0);
    w.set(x + dx, h - 1, z + dz, 1);
  }
  for (let dx = -4; dx <= 4; dx++) for (let dz = -3; dz <= 3; dz++) {
    w.set(x + dx, h, z + dz, 12);
    for (let y = 1; y <= 5; y++) if (Math.abs(dx) === 4 || Math.abs(dz) === 3) {
      let id = Math.abs(dx) === 4 && Math.abs(dz) === 3 ? 6 : 17;
      if (y >= 2 && y <= 3 && (Math.abs(dz) === 3 && Math.abs(dx) === 2 || Math.abs(dx) === 4 && dz === 0)) id = 9;
      if (dz === 3 && dx === 0 && y < 4) id = 0;
      w.set(x + dx, h + y, z + dz, id);
    }
  }
  for (let level = 0; level < 5; level++) for (let dx = -5 + level; dx <= 5 - level; dx++) for (let dz = -4; dz <= 4; dz++) if (Math.abs(dx) === 5 - level || level === 4) w.set(x + dx,
 h + 5 + level, z + dz, 23);
  for (let dz = 4; dz < 15; dz++) for (let dx = -1; dx <= 1; dx++) w.set(x + dx, terrain(x + dx, z + dz, w.state.seed), z + dz, 4);
  for (const dx of [-5, 5]) {
    w.set(x + dx, h + 1, z + 5, 6);
    w.set(x + dx, h + 2, z + 5, 11);
  }
  w.state.time = 240;
  return w;
}
const demo = demoWorld();
function updateHud() {
  const playing = !!world;
  document.body.classList.toggle("playing", playing);
  $("hud").hidden = !playing;
  $("touch").hidden = !playing || paused || !touchDevice;
  $("save-button").hidden = !playing;
  $("worlds-button").disabled = !storage?.ready || resetting;
  $("play").disabled = !storage?.ready || resetting;
  $("continue").disabled = resetting;
  $("continue").hidden = !storage?.worlds[storage.selected];
  if (!playing) return;
  const s = world.state, p = s.player, flying = s.mode === "creative" && p.flying;
  $("jump-hint").textContent = flying ? "Fly up" : "Jump / swim up";
  $("descend-hint").hidden = !flying;
  $("flight-hint").hidden = s.mode !== "creative";
  $("biome").textContent = biome(p.position[0], p.position[2], s.seed);
  $("coordinates").textContent = `${s.name} · ${s.mode} · ${p.position.map(Math.floor).join(" / ")} · Day ${Math.floor(s.time / 1200) + 1}`;
  $("health").textContent = s.mode === "survival" ? `♥ ${Math.ceil(p.health)}   ${p.breath < 12 ? "Air " + Math.ceil(p.breath) : ""}` : p.flying ? "✦ Creative flight" : "";
  $("hunger").textContent = s.mode === "survival" ? `◒ ${Math.ceil(p.hunger)} · B to eat` : "";
  $("selected-name").textContent = BLOCKS[s.hotbar[s.selected]].name;
  $("target").textContent = focus ? focus.label : target ? `${BLOCKS[target.id].name}${isDoor(target.id) ? " · F to open / close" : target.id === 18 ? " · F to open" : [16,
 74].includes(target.id) ? " · F to craft" : target.id === 58 ? " · F to register home" : target.id === 72 ? " · F for village" : target.id === 73 ? " · F to harvest" : ""}` : "";
  $("save-status").textContent = statusLabel(storage?.current.state);
  const waypoint = s.homestead.waypoint, ruin = waypoint ? { x: waypoint.at[0], z: waypoint.at[2] } : s.inventory[32] ? nearestRuin(world) : null,
 weather = s.adventure.weather.kind;
  $("weather").textContent = { clear: "☀ Clear skies", mist: "≋ Valley mist", rain: "☂ Passing rain" }[weather];
  if (ruin) {
    const dx = ruin.x - p.position[0], dz = ruin.z - p.position[2], angle = Math.atan2(-dx, -dz) - p.yaw;
    $("compass-arrow").style.transform = `rotate(${-angle}rad)`;
    $("compass-label").textContent = `${waypoint?.label || "Unopened ruin"} · ${Math.round(Math.hypot(dx, dz))} m`;
  } else $("compass-label").textContent = "A whole world to explore";
  $("relic-status").textContent = s.adventure.equipped ? `${RELICS[s.adventure.equipped - 1].icon} ${RELICS[s.adventure.equipped - 1].name}${s.adventure.equipped === 3 ? " · R " + (s.adventure.cooldown > 0 ? Math.ceil(s.adventure.cooldown) + "s" : "return to camp") : ""}` : "Find the ruins. Follow the old stories.";
  const builder = expansion?.builder;
  $("builder-hint").textContent = builder ? `${{ single: "Single block", line: "Line", wall: "Wall", floor: "Floor" }[builder.mode]} · ${["N",
 "E", "S", "W"][builder.rotation]}${builder.anchor ? " · choose the second corner" : ""}` : "";
  const pinned = s.homestead.pinned;
  $("project-hint").hidden = pinned < 0;
  if (pinned >= 0) {
    const progress = projectProgress(world, pinned);
    $("project-hint").textContent = `${PROJECTS[pinned].name} · ${progress.detail}${progress.ready ? " · J to collect" : ""}`;
  }
  const signature = s.hotbar.map((id) => `${id}:${s.inventory[id]}`).join(",") + s.selected + s.mode;
  if ($("hotbar").dataset.state !== signature) {
    $("hotbar").dataset.state = signature;
    $("hotbar").replaceChildren();
    s.hotbar.forEach((id, i) => {
      const b = button("", () => {
        s.selected = i;
        updateHud();
      }, "slot" + (s.selected === i ? " selected" : ""));
      b.setAttribute("aria-label", `Slot ${i + 1}: ${BLOCKS[id].name}`);
      b.append(element("small", String(i + 1)), itemIcon(id), element("b", s.mode === "creative" && BLOCKS[id].placeable ? "∞" : String(s.inventory[id])));
      $("hotbar").append(b);
    });
  }
}
async function save(manual = false) {
  if (!world || resetting) return;
  try {
    await storage.checkpoint(world, { immediate: manual });
    if (manual) {
      void storage.flush();
      toast(storage.current.uid ? "World saved locally. Cloud status is shown below." : "World saved on this device. Sign in for cloud saves.");
    }
    updateHud();
  } catch (e) {
    pause();
    toast(e.message);
    throw e;
  }
}
function handleSaveError(e) {
  if (world && !$("panel").open && !platformPaused && !resetting) showPause(false, false);
  toast(e.message);
}
function scheduleAutosave() {
  clearInterval(saveTimer);
  saveTimer = setInterval(() => {
    if (world && !resetting && storage?.ready) void save().catch(handleSaveError);
  }, AUTOSAVE_MS);
}
function enterWorld(state, { created = false } = {}) {
  pause();
  if (expansion) Object.assign(expansion.builder, { mode: "single", rotation: 0, anchor: null });
  world = new World(state);
  target = null;
  renderer?.setWorld(world);
  closePanel();
  updateHud();
  scheduleAutosave();
  if (created) analytics.start(state.mode);
  showPause(true);
}
async function launchSlot(index, state = null) {
  const created = !!state;
  const result = await storage.switchTo(index, world, state);
  if (created && world) analytics.end("quit");
  enterWorld(result, { created });
}
function choiceRow(client, index) {
  if (!client.row.conflict) return null;
  const c = client.row.conflict, box = element("div", void 0, "warning");
  box.append(element("p", c.type === "import" ? "This account has guest progress available. Choose explicitly which world to keep." : "A different version of this save is available. Choose the whole world to keep."));
  const summary = (s) => s?.name ? `${s.name} · ${Math.floor(s.playTime / 60)} min · ${s.records.built} built` : s ? "World selection and records" : "Empty slot";
  box.append(element("p", `This device: ${summary(c.local || c.guest)}. Cloud: ${summary(c.cloud?.state || c.remote)}.`));
  const actions = element("div", void 0, "button-row");
  for (const [choice, label] of [["cloud", "Use cloud"], ["local", "Keep this device"], ["guest", "Import guest"]]) {
    if (choice === "guest" && !c.guest) continue;
    if (choice === "local" && !c.local) continue;
    actions.append(button(label, async () => {
      pause();
      if (world && (index < 0 || index === storage.selected && choice === "local")) await storage.checkpoint(world);
      await storage.resolve(index, choice);
      if (index === storage.selected) {
        world = null;
        target = null;
      }
      showWorlds();
    }));
  }
  box.append(actions);
  return box;
}
function showWorlds(notice = "") {
  showPanel("Your little worlds", "worlds");
  if (notice) {
    const note = element("p", notice, "warning");
    note.setAttribute("role", "status");
    $("panel-body").append(note);
  }
  intro("Five places to call your own. Your current world is saved before switching. Guest worlds stay on this device; signed-in worlds sync to your account.");
  if (!storage) {
    intro("Preparing saves…");
    return;
  }
  const metaChoice = choiceRow(storage.meta, -1);
  if (metaChoice) $("panel-body").append(metaChoice);
  storage.clients.forEach((client, i) => {
    const s = storage.worlds[i], row = element("div", void 0, "world-slot");
    row.append(element("span", String(i + 1).padStart(2, "0"), "slot-number"));
    const info = element("div", void 0, "world-info");
    info.append(element("h3", s?.name || "An unwritten world"), element("p", s ? `${s.mode.toUpperCase()} · ${Math.floor(s.playTime / 60)} min played · ${s.edits.length / 8} / ${MAX_EDITS} changed blocks` : "A fresh seed. A new beginning."),
 element("p", storage.deleting(i) ? "Deletion pending · reconnect to finish" : statusLabel(client.state)));
    row.append(info);
    const b = button(s ? "Explore →" : "Create +", () => s ? launchSlot(i) : showCreate(i));
    b.disabled = !storage.ready || storage.busy || storage.deleting(i) || !!client.row.conflict || client.blocked || !!storage.meta.row.conflict || storage.meta.blocked;
    const actions = element("div", void 0, "world-actions");
    actions.append(b);
    if (s) {
      const remove = button("Delete", () => showDeleteWorld(i), "small-button danger");
      remove.setAttribute("aria-label", `Delete ${s.name} from slot ${i + 1}`);
      remove.disabled = b.disabled;
      actions.append(remove);
    }
    row.dataset.slot = String(i);
    row.append(actions);
    $("panel-body").append(row);
    const choice = choiceRow(client, i);
    if (choice) $("panel-body").append(choice);
  });
  if (world) {
    const actions = element("div", void 0, "button-row");
    actions.append(button("Back to current world", () => showPause()));
    $("panel-body").append(actions);
  }
}
async function showDeleteWorld(slot) {
  showPanel("Delete this world?", "delete");
  intro("Preparing the latest saved world…");
  const prompt = {};
  deletePrompt = prompt;
  try {
    if (world) await save();
    await Promise.all([...storage.writes]);
    if (deletePrompt !== prompt) return;
    const context = storage.removalContext(slot), snapshot = storage.worlds[slot];
    if (!snapshot) throw Error("This world slot is already empty.");
    $("panel-body").replaceChildren();
    intro(`World slot ${slot + 1} · ${snapshot.name}`);
    const warning = element("div", void 0, "warning");
    warning.append(element("strong", `Delete “${snapshot.name}”?`), element("p", "This permanently removes this world’s player, builds, inventory, chests and exploration progress. The other worlds and your account bests are kept."));
    warning.append(element("p", context.uid ? "Deletion also removes the cloud world from your account. Stay online until it is confirmed." : "This deletes the saved world from this device."));
    $("panel-body").append(warning);
    const field = element("label", "Type DELETE to confirm", "field"), input = element("input");
    input.id = "delete-confirmation";
    input.autocomplete = "off";
    input.spellcheck = false;
    input.maxLength = 6;
    field.append(input);
    $("panel-body").append(field);
    const actions = element("div", void 0, "button-row"), cancel = button("Keep world", () => showWorlds(), "primary");
    const remove = button("Delete world", async () => {
      if (deletePrompt !== prompt || input.value !== "DELETE" || resetting) return;
      remove.disabled = true;
      cancel.disabled = true;
      input.disabled = true;
      $("close-panel").disabled = true;
      remove.textContent = "Deleting…";
      resetting = true;
      updateHud();
      let failure;
      try {
        await storage.removeSlot(context);
        analytics.track("feature_used", { feature: "progress_reset" });
      } catch (e) {
        failure = e;
      } finally {
        resetting = false;
        $("close-panel").disabled = false;
        updateHud();
      }
      if (storage.meta.uid !== context.uid || storage.meta.epoch !== context.epoch) return;
      showWorlds(failure ? storage.deleting(slot) ? "Deletion is awaiting cloud confirmation. Reconnect to finish; this slot cannot be reused yet." : failure.message : `“${snapshot.name}” was deleted. Slot ${slot + 1} is ready for a new world.`);
    }, "small-button danger");
    remove.id = "delete-world";
    remove.disabled = true;
    input.oninput = () => remove.disabled = input.value !== "DELETE";
    actions.append(cancel, remove);
    $("panel-body").append(actions);
    input.focus();
  } catch (e) {
    if (deletePrompt === prompt) showWorlds(e.message);
  }
}
function showCreate(slot) {
  if (storage.deleting(slot)) {
    showWorlds("Deletion is still pending. Reconnect before reusing this slot.");
    return;
  }
  createSlot = slot;
  modeChoice = "creative";
  showPanel("A world, made by you", "create");
  intro(`World slot ${slot + 1} of 5. Choose how you want to explore.`);
  const nameLabel = element("label", "World name", "field"), name = element("input");
  name.id = "world-name";
  name.maxLength = 40;
  name.value = ["Clover meadows", "A quiet corner", "The great build", "Beyond the hills", "My wild frontier"][slot];
  nameLabel.append(name);
  $("panel-body").append(nameLabel);
  const modes = element("div", void 0, "mode-grid");
  for (const mode of ["creative", "survival"]) {
    const b = button("", () => {
      modeChoice = mode;
      modes.querySelectorAll("button").forEach((el) => el.classList.toggle("selected", el === b));
    }, "mode-card" + (mode === "creative" ? " selected" : ""));
    b.dataset.mode = mode;
    b.append(element("strong", mode === "creative" ? "✦ Creative" : "◈ Survival"), element("span", mode === "creative" ? "Every block at your fingertips. Fly freely and build without limits on materials." : "Gather resources, craft tools, explore caves, and look after yourself."));
    modes.append(b);
  }
  $("panel-body").append(modes);
  const seedLabel = element("label", "World seed · optional", "field"), seed = element("input");
  seed.id = "world-seed";
  seed.placeholder = "Leave blank for a surprise";
  seed.maxLength = 30;
  seedLabel.append(seed);
  $("panel-body").append(seedLabel);
  const start = button("Let’s make a world ↗", async () => {
    let n = crypto.getRandomValues(new Uint32Array(1))[0];
    if (seed.value) {
      n = 2166136261;
      for (const c of seed.value) n = Math.imul(n ^ c.charCodeAt(0), 16777619) >>> 0;
    }
    start.disabled = true;
    try {
      await launchSlot(createSlot, newWorld(name.value, n, modeChoice));
    } finally {
      start.disabled = false;
    }
  }, "primary");
  start.id = "create-world";
  $("panel-body").append(start);
}
function showPause(first = false, checkpoint = true) {
  if (!world) {
    showWorlds();
    return;
  }
  pause();
  if (checkpoint) void save().catch(handleSaveError);
  showPanel(first ? "Welcome to your world" : "Take a little breather", "pause");
  intro(first ? "Your world is ready. Click Explore to look around with your mouse or trackpad. Q places a block; hold C to gather. Use 1–9 to select blocks and E for your bag. G opens building tools; V rotates parts and Z / Y undo or redo. M opens your map. Press J for projects, villages and discoveries, and Esc to pause, save, or switch worlds." : "Everything stays right where you left it. Click Resume game or press P to keep exploring.");
  if (world.state.mode === "creative") intro(touchDevice ? "Creative flight: use the flight button below, then hold Jump / Up to rise or Down to descend." : "Creative flight: press X to toggle flight. Hold Space to fly up and Ctrl to fly down.");
  const s = world.state, stats = element("div", void 0, "pause-stats");
  for (const [n, label] of [[s.records.built, "blocks built"], [s.records.mined, "blocks gathered"], [s.records.crafted, "items crafted"]]) {

    const d = element("div");
    d.append(element("strong", String(n)), element("span", label));
    stats.append(d);
  }
  $("panel-body").append(stats);
  intro(`${statusLabel(storage.current.state)} · autosave every 60 seconds`);
  const row = element("div", void 0, "button-row");
  const resume = button(first ? "Explore →" : "Resume game →", resumePlay, "primary");
  resume.id = "resume";
  row.append(resume, button("Save world", () => save(true)), button("Switch worlds", showWorlds), button("Projects & journal [J]", showJournal),
 button("Builder tools [G]", () => expansion.showBuilder()), button("Map [M]", () => expansion.showMap()), button("Field guide", showHelp), button("Account & arcade",
 () => {
    closePanel();
    menu?.open();
  }));
  $("panel-body").append(row);
  if (s.player.health <= 0) {
    resume.disabled = true;
    row.append(button("Return to your camp", () => {
      world.respawn();
      void save(true).catch(handleSaveError);
      showPause();
    }, "primary"));
    intro("You keep your inventory when returning to camp.");
  }
  const controls = element("div", void 0, "button-row");
  if (s.mode === "creative") controls.append(button(s.player.flying ? "Turn off flight [X]" : "Fly freely [X]", () => {
    s.player.flying = !s.player.flying;
    s.player.velocity = [0, 0, 0];
    showPause();
  }));
  controls.append(button("Set camp here", () => {
    if (!s.player.grounded) {
      toast("Stand on solid ground before setting camp.");
      return;
    }
    s.player.spawn = [...s.player.position];
    toast("Camp set.");
    void save(true).catch(handleSaveError);
  }), button("Export this world", exportWorld));
  $("panel-body").append(controls);
  showLookSettings();
  intro("Storage: " + Math.round(world.edits.size / MAX_EDITS * 100) + "% of 48,000 persistent block changes. The world stops new edits at capacity; it never drops old builds.");
  if (!resume.disabled) resume.focus({ preventScroll: true });
}
function showLookSettings() {
  const box = element("div", void 0, "look-settings"), label = element("label", "Look sensitivity"), value = element("output", `${lookSensitivity.toFixed(2)}×`),
 slider = element("input");
  label.htmlFor = "look-sensitivity";
  value.htmlFor = "look-sensitivity";
  slider.id = "look-sensitivity";
  slider.type = "range";
  slider.min = ".25";
  slider.max = "2";
  slider.step = ".05";
  slider.value = String(lookSensitivity);
  slider.setAttribute("aria-describedby", "look-help");
  slider.oninput = () => {
    lookSensitivity = Number(slider.value);
    value.textContent = `${lookSensitivity.toFixed(2)}×`;
  };
  slider.onchange = () => {
    try {
      localStorage.setItem(CONTROLS_KEY, JSON.stringify({ version: 1, lookSensitivity }));
    } catch {
      toast("Look sensitivity changed for this tab. Browser storage is unavailable.");
    }
    analytics.track("feature_used", { feature: "settings" });
  };
  const help = element("small", "Lower for steadier aiming with a trackpad. This setting is remembered on this device.");
  help.id = "look-help";
  box.append(label, value, slider, help);
  $("panel-body").append(box);
}
function resumePlay() {
  if (!world || !storage?.ready || platformPaused || resetting || document.hidden || world.state.player.health <= 0 || pendingResume) return;
  const request = { world, timer: null };
  pendingResume = request;
  closePanel();
  clearInput();
  if (touchDevice) {
    completeResume(request);
    return;
  }
  request.timer = setTimeout(() => failResume(request), 3e3);
  try {
    const result = $("world").requestPointerLock();
    result?.catch(() => failResume(request));
  } catch {
    failResume(request);
  }
}
function completeResume(request) {
  if (request !== pendingResume) return;
  if (request.world !== world || !storage?.ready || platformPaused || resetting || document.hidden) {
    pause();
    recoverPause();
    return;
  }
  clearTimeout(request.timer);
  pendingResume = null;
  paused = false;
  clearInput();
  renderer.needsFrame = true;
  updateHud();
}
function failResume(request) {
  if (!request || request !== pendingResume) return;
  showPause();
  toast("Mouse control was not enabled. Click Resume game to try again.");
}
function dismissPanel() {
  if (resetting) return;
  if (panelKind === "delete") {
    showWorlds();
    return;
  }
  if (!world) closePanel();
  else if (panelKind === "pause") resumePlay();
  else showPause();
}
function pauseForInterruption() {
  if (!world) return;
  pause();
  if (!$("panel").open && !platformPaused && !resetting) showPause();
  else void save().catch(handleSaveError);
}
function recoverPause() {
  if (world && paused && !pendingResume && !$("panel").open && !platformPaused && !resetting) showPause();
}
function showHelp() {
  showPanel("A field guide to Wildwood", "guide");
  intro("Start small. Follow a river. Build something wonderful.");
  const grid = element("div", void 0, "help-grid");
  for (const [title, content] of [["Build with imagination", "G opens building tools: single blocks, lines, walls and floors. Choose two corners with Q, or Build on touch. V rotates stairs, chairs and doors. Z undoes and Y redoes recent edits, including after reloading. Green previews are clear; red previews need more room or materials. Craft a builder’s mallet for area tools in Survival."],
 ["A living village", "Place a noticeboard and use F to found a village. Enclose and furnish a home with a roof, two-block door, bed, light and chair or table. F at the bed registers it. Workstations choose professions. Neighbours arrive during active play; F talks and trades. Harvest kitchen gardens with F and cook garden soup."],
 ["Make your own journey", "J offers three optional project paths, each with lasting rewards. Pin a project for a reminder. New discoveries include abandoned mines, hidden gardens, crystal caves and broken observatories. Read their clues in New discoveries. Rescue an explorer to welcome a neighbour who charts new places. M opens a map with named markers and compass destinations."],
 ["The old stories", "Your compass points toward an unopened ruin. Approach it to discover its inscription in the journal [J]. Awaken its three sigils with F in the written order, then open the treasure. Artefacts can be attuned in your journal."],
 ["Life in the valley", "Foxes and deer wander the wilds. Offer 3 berries with F to befriend one companion. F again asks it to stay or follow. Rain and mist change over time. Hold Jump while falling with a crafted glider in your pack."],
 ["Find your way", "Esc or P pauses. Click Resume game, press P, or close the pause panel to continue. WASD / arrows to move. Mouse to look. Space to jump or swim up. Shift to sprint."],
 ["Creative flight", "Press X to toggle flight. Hold Space to fly up and Ctrl to fly down. Release the keys to stop rising or descending."],
 ["Laptop & trackpad", "Move one finger on the trackpad to look around; no click or drag is needed while exploring. Tap Q to place one block, and hold C to gather. Use 1–9 to select blocks without scrolling. Lower Look sensitivity in the pause menu for steadier aim."],
 ["Shape the world", "C or left click gathers a block; hold either to keep mining. Q or right click places the selected block. Each Q press places one block. Use 1–9 or the mouse wheel to switch hotbar slots. E opens your bag, crafting, and Creative palette."],
 ["Make something new", "Craft planks from logs, sticks from planks, then a pickaxe. Craft and place a workbench to unlock stone tools, chests, glass, lanterns and decorative blocks. Select tools from your bag."],
 ["A place for everything", "Aim at a chest and press F to move supplies in or out. Empty chests before mining them. Mine leaves to gather berries; press B to eat in Survival."],
 ["Your five worlds", "Open My worlds at any time while paused. Delete beside a world frees its slot after you type DELETE and confirm. Switching saves the outgoing world first. Save world or Ctrl+S saves manually. Autosave runs every 60 seconds and when the tab is hidden."],
 ["Pick up where you left off", "Worlds remember builds, chests, inventory, player motion, camp, daylight, weather, animals, discoveries, sigils, treasure artefacts, building history, projects, village residents, crops, new puzzles and map markers. Sign in for cloud sync. Wait for Cloud saved before moving to another device."],
 ["Touch controls", "Drag the world to look. Use the directional pad to walk, Jump / Up to rise, Down to descend in flight, and Mine / Build for blocks. Bag opens crafting. Tap Pause to switch worlds."],
 ["Save conflicts", "Different devices may change the same world. Pause and choose which complete version to keep. Export the current world first if you want a backup. The other slots are independent."]]) {

    const d = element("div");
    d.append(element("h3", title), element("p", content));
    grid.append(d);
  }
  $("panel-body").append(grid);
  $("panel-body").append(button(world ? "Back to world" : "Create a world", () => world ? showPause() : showWorlds()));
}
function showInventory(tab = inventoryTab) {
  if (!world) return;
  inventoryTab = tab;
  showPanel(tab === "craft" ? "The crafting bench" : "Your field bag", "inventory");
  intro("Click an item to equip it in the selected hotbar slot. Number keys select a slot while exploring.");
  const tabs = element("div", void 0, "panel-tabs");
  for (const [id, name] of [["palette", "Blocks"], ["bag", "Inventory"], ["craft", "Crafting"]]) {
    if (id === "palette" && world.state.mode !== "creative") continue;
    tabs.append(button(name, () => showInventory(id), "small-button" + (tab === id ? " active" : "")));
  }
  $("panel-body").append(tabs);
  if (tab === "craft") {
    intro(world.nearby(16) || world.nearby(74) ? "Workbench nearby · learned recipes available." : "Place a workbench nearby to unlock advanced recipes.");
    for (const recipe of RECIPES) {
      const row = element("div", void 0, "recipe");
      row.append(itemIcon(recipe.id));
      const text = element("div");
      text.append(element("h3", `${BLOCKS[recipe.id].name} × ${recipe.count}`), element("p", recipe.cost.map(([id, n]) => `${n} ${BLOCKS[id].name} (${world.state.inventory[id]})`).join(" · ")),
 element("p", blueprintFor(recipe.id) >= 0 && !world.state.homestead.blueprints[blueprintFor(recipe.id)] && world.state.mode === "survival" ? `Blueprint: ${BLUEPRINTS[blueprintFor(recipe.id)].source}` : recipe.note));
      row.append(text);
      const b = button("Craft", () => {
        const error = world.craft(recipe);
        if (error) toast(error);
        else {
          toast(`Crafted ${BLOCKS[recipe.id].name}`);
          void save().catch(handleSaveError);
          showInventory("craft");
        }
      });
      b.disabled = recipe.cost.some(([id, n]) => world.state.inventory[id] < n) || recipe.bench && !world.nearby(16) && !world.nearby(74) || world.state.mode === "survival" && blueprintFor(recipe.id) >= 0 && !world.state.homestead.blueprints[blueprintFor(recipe.id)];
      row.append(b);
      $("panel-body").append(row);
    }
  } else {
    const grid = element("div", void 0, "inventory-grid");
    for (const item of BLOCKS.slice(1)) {
      if (item.hidden || tab === "palette" && !item.placeable || tab === "bag" && !world.state.inventory[item.id]) continue;
      const b = button("", () => {
        world.state.hotbar[world.state.selected] = item.id;
        world.dirty = true;
        toast(`${item.name} equipped in slot ${world.state.selected + 1}`);
        updateHud();
      }, "item");
      b.setAttribute("aria-label", `Equip ${item.name}`);
      b.append(itemIcon(item.id), element("span", tab === "palette" ? "∞" : String(world.state.inventory[item.id]), "count"), element("span",
 item.name));
      grid.append(b);
    }
    $("panel-body").append(grid);
    if (!grid.children.length) intro("Your bag is empty. Gather some timber to get started.");
  }
  const actions = element("div", void 0, "button-row");
  if (world.state.mode === "survival") actions.append(button("Eat food", () => {
    if (world.eat()) {
      toast("A little nourishment for the journey.");
      void save().catch(handleSaveError);
      showInventory(tab);
    } else toast("Gather berries by mining leaves.");
  }));
  actions.append(button("Back to world", resumePlay, "primary"));
  $("panel-body").append(actions);
}
function showChest(chest) {
  currentChest = chest;
  showPanel("A place for your treasures", "chest");
  currentChest = chest;
  intro("Store 10 at a time, or take 10 back. Every chest and its contents are part of this world’s save.");
  for (let id = 1; id < BLOCKS.length; id++) {
    const have = world.state.inventory[id], stored = chest.items[id];
    if (!have && !stored) continue;
    const row = element("div", void 0, "recipe");
    row.append(itemIcon(id));
    const text = element("div");
    text.append(element("h3", BLOCKS[id].name), element("p", `Bag ${have} · Chest ${stored}`));
    row.append(text);
    for (const [n, label] of [[10, "Store 10"], [-10, "Take 10"]]) {
      const b = button(label, () => {
        world.transfer(chest, id, n);
        void save().catch(handleSaveError);
        showChest(chest);
      });
      b.disabled = n > 0 ? !have : !stored;
      row.append(b);
    }
    $("panel-body").append(row);
  }
}
function interact() {
  if (!active()) return;
  if (expansion.interactTarget(target, focus)) {
    updateHud();
    return;
  }
  if (focus) {
    const result = world.interact(focus);
    if (result.error) {
      toast(result.error);
      return;
    }
    toast(result.message);
    sound(result.relic ? 660 : 440);
    if (result.event) analytics.track(result.event, { mode: world.state.mode, ...result.params });
    void save().catch(handleSaveError);
    if (result.loot) showTreasure(result);
    updateHud();
    return;
  }
  if (!target) return;
  if (target.id === 18) {
    const c = world.state.chests.find((c2) => c2.at.join(",") === target.at.join(","));
    if (c) showChest(c);
  } else if ([16, 74].includes(target.id)) showInventory("craft");
}
function showTreasure(result) {
  showPanel(result.relic ? "An old power, a new beginning" : "A little piece of history", "treasure");
  intro(result.message);
  const grid = element("div", void 0, "treasure-loot");
  for (const [id, n] of result.loot) {
    const item = element("div", void 0, "loot-item");
    item.append(itemIcon(id), element("strong", BLOCKS[id].name), element("span", `+${n}`));
    grid.append(item);
  }
  $("panel-body").append(grid);
  intro(result.event === "wildwood_frontier" ? "This discovery, its restored mechanisms, rewards and new appearances are saved with your world. Your journal shows the blueprints you can now craft." : "This treasure and its sigils are saved with your world. New ruins hold more supplies and the other artefacts.");
  const actions = element("div", void 0, "button-row");
  actions.append(button("Keep exploring", resumePlay, "primary"), button("Open journal", showJournal));
  $("panel-body").append(actions);
}
function activateRelic() {
  const error = useRelic(world);
  if (error) toast(error);
  else {
    sound(520);
    toast("The Sunstone carries you home.");
    analytics.track("wildwood_relic", { mode: world.state.mode, relic: "sunstone", action: "return" });
    void save().catch(handleSaveError);
  }
}
function showJournal() {
  expansion.showProjects();
}
function showOldStories() {
  if (!world) return;
  showPanel("The world has stories", "journal");
  expansion.tabs("stories");
  void save().catch(handleSaveError);
  const s = world.state, a = s.adventure;
  intro("Follow the compass. Read the stones. Leave your own mark. Every discovery belongs to this world.");
  const closest = nearestRuin(world), lead = element("div", void 0, "journal-lead");
  lead.append(element("span", "YOUR NEXT EXPEDITION", "smallcaps"), element("h3", closest ? `A ruin lies ${Math.round(Math.hypot(closest.x - s.player.position[0],
 closest.z - s.player.position[2]))} m away` : "Beyond the familiar"), element("p", "The compass turns toward the nearest unopened ruin. All three sigils must wake in the order on its inscription."));
  $("panel-body").append(lead);
  const discovered = [...a.sites].reverse().slice(0, 12);
  if (discovered.length) {
    $("panel-body").append(element("h3", "Inscriptions & discoveries", "section-label"));
    for (const row of discovered) {
      const [gx, gz] = row.id.split(",").map(Number), kind = ((gx + 2 * gz) % 3 + 3) % 3, info = SITE_KINDS[kind], card = element("div", void 0,
 "discovery-card");
      card.append(element("span", row.opened ? "TREASURE CLAIMED" : `SIGILS ${row.seals} / 3`, "smallcaps"), element("h3", info.name), element("p",
 info.hint, "inscription"), element("p", info.lore));
      $("panel-body").append(card);
    }
  }
  $("panel-body").append(element("h3", "The three artefacts", "section-label"));
  const relics = element("div", void 0, "relic-grid");
  for (const relic of RELICS) {
    const found = a.relics[relic.id - 1], card = element("div", void 0, "relic-card" + (found ? " found" : ""));
    card.append(element("span", found ? relic.icon : "◇", "relic-icon"), element("h3", relic.name), element("p", found ? relic.effect : `Hidden in ${SITE_KINDS[relic.source].name.toLowerCase()}.`));
    if (found) {
      const b = button(a.equipped === relic.id ? "Attuned · put away" : "Attune", () => {
        a.equipped = a.equipped === relic.id ? 0 : relic.id;
        world.dirty = true;
        if (a.equipped) analytics.track("wildwood_relic", { mode: s.mode, relic: ["moon_lens", "verdant_heart", "sunstone"][relic.id - 1], action: "attune" });
        void save().catch(handleSaveError);
        showOldStories();
      });
      card.append(b);
    }
    relics.append(card);
  }
  $("panel-body").append(relics);
  $("panel-body").append(element("h3", "Little journeys", "section-label"));
  MILESTONES.forEach((m, i) => {
    const row = element("div", void 0, "journey"), text = element("div");
    text.append(element("h3", m.name), element("p", m.description), element("small", "Reward: " + m.reward.map(([id, n]) => `${n} ${BLOCKS[id].name}`).join(" · ")));
    const b = button(a.milestones[i] ? "Complete" : m.ready(s) ? "Collect reward" : "In progress", () => {
      if (claimMilestone(world, i)) {
        toast("Journey complete. Rewards added to your bag.");
        analytics.track("wildwood_journey", { mode: s.mode, journey: ["builder", "explorer", "keeper"][i] });
        void save().catch(handleSaveError);
        showOldStories();
      } else toast("Make room in your bag for this reward.");
    });
    b.disabled = a.milestones[i] || !m.ready(s);
    row.append(text, b);
    $("panel-body").append(row);
  });
  const companion = a.creatures.find((c) => c.tamed);
  if (companion) {
    const row = element("div", void 0, "companion-card");
    row.append(element("h3", `Your ${companion.kind ? "meadow deer" : "red fox"} companion`), element("p", companion.following ? "Following your footsteps." : "Waiting where you left it."),
 button(companion.following ? "Stay here" : "Follow me", () => {
      companion.following = !companion.following;
      void save().catch(handleSaveError);
      showOldStories();
    }), button("Release into the wild", () => {
      companion.tamed = false;
      companion.following = false;
      void save().catch(handleSaveError);
      showOldStories();
    }));
    $("panel-body").append(row);
  }
  const actions = element("div", void 0, "button-row");
  actions.append(button("Back to exploring", resumePlay, "primary"));
  if (world.relic(3)) actions.append(button("Return to camp [R]", activateRelic));
  $("panel-body").append(actions);
}
function startMining(source) {
  if (!active() || miningInputs.has(source)) return;
  const idle = miningInputs.size === 0;
  miningInputs.add(source);
  if (idle) {
    edit("mine");
    mineTimer = 0.25;
  }
}
function stopMining(source) {
  miningInputs.delete(source);
  if (!miningInputs.size) mineTimer = 0;
}
function edit(kind) {
  if (!active() || !target) return;
  try {
    if (kind === "place") {
      expansion.place(target);
      sound(250);
      updateHud();
      return;
    }
    const error = world.mine(target.at);
    if (error) toast(error);
    else {
      sound(kind === "mine" ? 160 : 250);
      target = null;
      updateHud();
    }
  } catch (e) {
    toast(e.message);
  }
}
let audioContext;
function sound(frequency) {
  try {
    audioContext ??= new AudioContext();
    if (audioContext.state === "suspended") void audioContext.resume();
    const osc = audioContext.createOscillator(), gain = audioContext.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(frequency, audioContext.currentTime);
    osc.frequency.exponentialRampToValueAtTime(frequency * 0.6, audioContext.currentTime + 0.08);
    gain.gain.setValueAtTime(0.035, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(1e-3, audioContext.currentTime + 0.09);
    osc.connect(gain);
    gain.connect(audioContext.destination);
    osc.start();
    osc.stop(audioContext.currentTime + 0.1);
  } catch {
  }
}
function exportWorld() {
  if (!world) return;
  const blob = new Blob([JSON.stringify(world.snapshot(), null, 2)], { type: "application/json" }), url = URL.createObjectURL(blob), a = element("a");
  a.href = url;
  a.download = "wildwood-world.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1e3);
}
function refreshCloudUI() {
  updateHud();
  if (panelKind === "worlds" && $("panel").open) {
    clearTimeout(refreshCloudUI.timer);
    refreshCloudUI.timer = setTimeout(() => {
      if (panelKind === "worlds" && $("panel").open) showWorlds();
    }, 150);
  }
}
async function connect() {
  try {
    const sdk = await import("./arcade-sdk.js");
    storage = new WorldSaves(sdk, { isPlaying: active, sample: () => !resetting && world ? world.state.records : null, onIdentity: (s) => {
      pause();
      world = null;
      target = null;
      closePanel();
      updateHud();
    }, onChange: ({ applied } = {}) => {
      if (applied !== void 0 && world && (applied === storage.selected || applied < 0)) {
        pause();
        world = null;
        target = null;
        if (!resetting) closePanel();
      }
      refreshCloudUI();
    } });
    menu = sdk.mountGameMenu({ gameId: "wildwood", title: "Wildwood", container: $("account-menu"), accountApi: storage.meta.auth, scores: storage.scores,
 saveHint: "Use My worlds to manage five independent saves and resolve cloud choices.", hasActiveRun: () => false, saveDetails: "Complete worlds save every 60 seconds, on pause, and before switching.",
 progress: { reset: async () => {
      const check = () => {
        if (!resetTarget || resetTarget.slot !== storage.selected || resetTarget.epoch !== storage.meta.epoch || resetTarget.uid !== storage.meta.uid) throw Error("The selected world or account changed. Review the reset again.");
      };
      check();
      pause();
      if (world) await storage.checkpoint(world, { immediate: true });
      check();
      resetting = true;
      try {
        await storage.removeSelected();
        world = null;
      } finally {
        resetting = false;
      }
    } }, resetDescription: "Permanently clear only the currently selected world slot, including its player, builds and chest contents. Other world slots and account bests remain.",
 resetScope: () => `Wildwood slot ${storage.selected + 1}`, resetContext: () => {
      resetTarget = { slot: storage.selected, epoch: storage.meta.epoch, uid: storage.meta.uid };
      return `Only world slot ${storage.selected + 1} will be reset. Other worlds, games and account bests remain.`;
    }, beforeNavigate: async () => {
      pause();
      if (world) await save();
    }, onOpenChange: (open) => {
      platformPaused = open;
      pause();
      if (open) {
        if (world) void save().catch(handleSaveError);
        analytics.track("feature_used", { feature: "account_menu" });
      } else if (world) showPause();
      updateHud();
    } });
    await storage.open();
    $("loading").hidden = true;
    updateHud();
    for (const [index, c] of [[-1, storage.meta], ...storage.clients.map((c2, i) => [i, c2])]) c.subscribe((s) => {
      if (s.kind === "choice" && s.choice?.type === "candidate" && !world && !platformPaused && !resetting && !$("panel").open && !c.row.dirty && !c.autoResolving) {

        c.autoResolving = true;
        void storage.resolve(index, "cloud").catch(handleSaveError).finally(() => {
          c.autoResolving = false;
        });
      }
    });
  } catch (e) {
    $("loading").textContent = "Saves could not initialize. Reload to protect your worlds.";
    toast(e.message);
  }
}
$("play").onclick = () => {
  const slot = storage.worlds.findIndex((s, i) => !s && !storage.deleting(i));
  slot >= 0 ? showCreate(slot) : showWorlds();
};
$("continue").onclick = () => void launchSlot(storage.selected).catch(handleSaveError);
$("worlds-button").onclick = () => {
  pause();
  if (world) void save().catch(handleSaveError);
  showWorlds();
};
$("save-button").onclick = () => void save(true).catch(handleSaveError);
$("guide-button").onclick = showHelp;
$("pause-button").onclick = () => {
  void save().catch(handleSaveError);
  showPause();
};
$("close-panel").onclick = dismissPanel;
$("panel").addEventListener("cancel", (event) => {
  event.preventDefault();
  dismissPanel();
});
$("panel").addEventListener("keydown", (event) => {
  event.stopPropagation();
  if (event.code === "Escape") {
    event.preventDefault();
    if (!event.repeat) dismissPanel();
  } else if (panelKind === "pause" && event.code === "KeyP" && !event.ctrlKey && !event.metaKey && !event.altKey) {
    event.preventDefault();
    if (!event.repeat) resumePlay();
  }
});
window.addEventListener("keydown", (e) => {
  if (e.composedPath().some((el) => el?.tagName === "DIALOG" || ["INPUT", "SELECT", "TEXTAREA"].includes(el?.tagName)) || platformPaused || resetting) return;
  if ((e.ctrlKey || e.metaKey) && e.code === "KeyS") {
    e.preventDefault();
    void save(true).catch(handleSaveError);
    return;
  }
  if (e.code === "Escape" || e.code === "KeyP" && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    if (world && !e.repeat) {
      if (paused) resumePlay();
      else showPause();
    }
    return;
  }
  if (!active()) return;
  if (["KeyZ", "KeyY"].includes(e.code) && !e.altKey) {
    e.preventDefault();
    if (!e.repeat) void expansion.undo(e.code === "KeyY" || e.shiftKey).catch(handleSaveError);
    return;
  }
  if (e.metaKey || e.altKey || e.ctrlKey && e.code !== "ControlLeft" && e.code !== "ControlRight") return;
  if ((e.code === "KeyQ" || e.code === "KeyC") && !e.ctrlKey && !e.metaKey && !e.altKey) {
    e.preventDefault();
    if (!e.repeat) {
      if (e.code === "KeyQ") edit("place");
      else startMining("keyboard");
    }
    return;
  }
  if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Tab"].includes(e.code)) e.preventDefault();
  keys.add(e.code);
  if (e.repeat) return;
  if (/^Digit[1-9]$/.test(e.code)) {
    world.state.selected = Number(e.code.at(-1)) - 1;
    updateHud();
  }
  if (e.code === "KeyE") {
    void save().catch(handleSaveError);
    showInventory(world.state.mode === "creative" ? "palette" : "bag");
  }
  if (e.code === "KeyF") interact();
  if (e.code === "KeyJ") showJournal();
  if (e.code === "KeyG") expansion.showBuilder();
  if (e.code === "KeyM") expansion.showMap();
  if (e.code === "KeyV") expansion.rotate();
  if (e.code === "KeyR") activateRelic();
  if (e.code === "KeyX" && world.state.mode === "creative") {
    world.state.player.flying = !world.state.player.flying;
    world.state.player.velocity = [0, 0, 0];
  }
  if (e.code === "KeyB" && world.eat()) {
    toast("A little nourishment for the journey.");
    void save().catch(handleSaveError);
  }
});
window.addEventListener("keyup", (e) => {
  keys.delete(e.code);
  if (e.code === "KeyC") stopMining("keyboard");
});
window.addEventListener("blur", pauseForInterruption);
window.addEventListener("focus", recoverPause);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pauseForInterruption();
  else recoverPause();
});
window.addEventListener("pagehide", () => {
  if (world) void save().catch(() => {
  });
});
window.addEventListener("beforeunload", (e) => {
  if (world?.dirty || storage?.current.row.dirty) {
    e.preventDefault();
    e.returnValue = "";
  }
});
document.addEventListener("pointerlockchange", () => {
  if (document.pointerLockElement === $("world")) {
    if (pendingResume) completeResume(pendingResume);
    else if (paused) document.exitPointerLock();
  } else if (world && !paused) pauseForInterruption();
});
document.addEventListener("pointerlockerror", () => failResume(pendingResume));
$("world").addEventListener("mousemove", (e) => {
  if (active() && document.pointerLockElement) {
    const p = world.state.player;
    p.yaw = (p.yaw - e.movementX * 25e-4 * lookSensitivity + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    p.pitch = clamp(p.pitch - e.movementY * 25e-4 * lookSensitivity, -1.55, 1.55);
  }
});
$("world").addEventListener("contextmenu", (e) => e.preventDefault());
$("world").addEventListener("mousedown", (e) => {
  if (!touchDevice && active()) {
    if (e.button === 2) edit("place");
    else if (e.button === 0) startMining("mouse");
  }
});
window.addEventListener("mouseup", (e) => {
  if (e.button === 0) stopMining("mouse");
});
$("world").addEventListener("wheel", (e) => {
  if (active()) {
    e.preventDefault();
    world.state.selected = (world.state.selected + (e.deltaY > 0 ? 1 : 8)) % 9;
    updateHud();
  }
}, { passive: false });
$("world").addEventListener("pointerdown", (e) => {
  if (e.pointerType === "touch" && active()) {
    touchLook = { id: e.pointerId, x: e.clientX, y: e.clientY };
    $("world").setPointerCapture(e.pointerId);
  }
});
$("world").addEventListener("pointermove", (e) => {
  if (touchLook?.id === e.pointerId && active()) {
    const p = world.state.player;
    p.yaw = (p.yaw - (e.clientX - touchLook.x) * 6e-3 * lookSensitivity + Math.PI * 3) % (Math.PI * 2) - Math.PI;
    p.pitch = clamp(p.pitch - (e.clientY - touchLook.y) * 6e-3 * lookSensitivity, -1.55, 1.55);
    touchLook = { id: e.pointerId, x: e.clientX, y: e.clientY };
  }
});
$("world").addEventListener("pointerup", () => touchLook = null);
$("world").addEventListener("pointercancel", () => touchLook = null);
for (const b of document.querySelectorAll("[data-move]")) {
  b.onpointerdown = (e) => {
    e.preventDefault();
    b.setPointerCapture(e.pointerId);
    touchKeys.add(b.dataset.move);
  };
  b.onpointerup = b.onpointercancel = () => touchKeys.delete(b.dataset.move);
}
$("touch-mine").onclick = () => edit("mine");
$("touch-place").onclick = () => edit("place");
$("builder-button").onclick = () => expansion.showBuilder();
$("map-button").onclick = () => expansion.showMap();
$("journal-button").onclick = showJournal;
$("touch-use").onclick = interact;
$("touch-bag").onclick = () => showInventory(world.state.mode === "creative" ? "palette" : "bag");
window.addEventListener("resize", () => renderer?.resize());
function frame(now) {
  const dt = Math.min((now - previous) / 1e3, 0.05);
  previous = now;
  if (active()) {
    const down = (...names) => names.some((n) => keys.has(n) || touchKeys.has(n));
    world.update(dt, { forward: (down("KeyW", "ArrowUp", "forward") ? 1 : 0) - (down("KeyS", "ArrowDown", "back") ? 1 : 0), right: (down("KeyD",
 "ArrowRight", "right") ? 1 : 0) - (down("KeyA", "ArrowLeft", "left") ? 1 : 0), jump: down("Space", "jump"), down: down("ControlLeft", "ControlRight",
 "down"), sprint: down("ShiftLeft", "ShiftRight") });
    if (world.state.player.health <= 0) {
      void save(true).catch(handleSaveError);
      showPause();
    }
    if (mineTimer > 0) {
      mineTimer -= dt;
      if (mineTimer <= 0) {
        edit("mine");
        mineTimer = 0.25;
      }
    }
  }
  if (!world) {
    demo.state.time += dt * 0.2;
    updateAdventure(demo, dt);
    demo.events.length = 0;
  }
  if (world) {
    for (const event of world.events.splice(0)) {
      toast(event.message);
      if (event.event) analytics.track(event.event, { mode: world.state.mode, ...event.params });
      if (event.type === "discovery") analytics.track("wildwood_discovery", { mode: world.state.mode, ruin: ["sanctuary", "observatory", "archive"][event.kind] });
    }
  }
  if (renderer) {
    if (!world || active() || renderer.needsFrame || renderer.queue.length || world.changed.size) renderer.draw(world || demo, dt, { title: !world,
 target: active() ? target : null, preview: active() ? expansion.preview(target) : null });
    if (active()) {
      const p = world.state.player.position;
      target = world.ray([p[0], p[1] + 1.62, p[2]], renderer.direction());
      focus = world.focus([p[0], p[1] + 1.62, p[2]], renderer.direction());
    }
  }
  hudTimer += dt;
  if (hudTimer > 0.12) {
    hudTimer = 0;
    updateHud();
  }
  requestAnimationFrame(frame);
}
expansion = createExpansionUI({ world: () => world, element, button, showPanel, intro, toast, save, resumePlay, track: (name, params) => analytics.track(name,
 params), changed: () => {
  if (renderer) renderer.needsFrame = true;
  updateHud();
}, showStories: showOldStories, saveError: handleSaveError });
try {
  renderer = new Renderer($("world"));
  requestAnimationFrame(frame);
  void connect();
  analytics.loaded();
} catch (e) {
  $("loading").textContent = "Wildwood needs WebGL. Enable hardware acceleration or try a newer browser.";
  console.error(e);
}
export const inspect = () => ({ active: active(), paused, world: world?.snapshot() || null, selected: storage?.selected, ready: storage?.ready,
 status: storage?.current.state?.kind, slots: storage?.worlds.map((s) => s?.name || null), chunks: renderer?.chunks.size });
export { launchSlot, save, pause, showWorlds, showInventory, resumePlay, showJournal, showOldStories, interact, expansion };
