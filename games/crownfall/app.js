import {
  emptyState,
  lands,
  cell,
  row,
  col,
  width,
  height,
  maximum,
  heroLevel,
  limit,
  migrate,
  conquered,
  campaign,
  technologies
} from "./contract.js";
import {
  realms,
  plans,
  study,
  learn,
  start,
  place,
  modify,
  stats,
  fortified,
  upgradePrice,
  repairPrice,
  refund,
  foes,
  wave,
  begin,
  groups,
  locks,
  cast,
  volley,
  tick,
  point
} from "./siege.js";
import { battlefield } from "./map.js";
import { icon, jewel } from "./icons.js";
import { sprite, liveries, livery, recolor } from "./art.js";
import { mix, preference, unlock, cue, soundState, danger } from "./audio.js";
import { connect } from "./account.js";
import {
  action,
  frontiers,
  atlas,
  campaignTitle,
  heroPanel,
  stylePanel,
  assembly,
  summary,
  library,
  codex
} from "./court.js";
import { champions, allowedHero, decide, equip, record, relics, village, weather } from "./realm.js";
let group = "Defense", mode = "siege", site = "pass";
const $ = (id) => document.getElementById(id), map = battlefield($("board")), panel = $("panel");
export const projectTile = (x, z) => map.project(x, z);
const coin = jewel("coin"), lore = jewel("lore"), heart = jewel("heart");
let state = emptyState(), land = "pass", fight = null, playing = false, external = false, saveLabel = "Checking save";
let returnToPause = false, privacyFromPause = false;
let tool = "", selected = null, hover = -1, speed = 1, previousFocus, history = [], lastInput = 0, lastHUD = "", noticeTimer;
const current = () => fight?.run || state.run;
const foreground = () => !document.hidden && true && !external;
const active = () => playing && !panel.open && foreground() && (!!fight || performance.now() - lastInput < 3e4);
function audio() {
  soundState(foreground(), !!fight, panel.open);
}
function restore(snapshot) {
  returnToPause = false;
  privacyFromPause = false;
  state = migrate(snapshot);
  land = "pass";
  mode = "siege";
  if (state.run) land = state.run.land;
  playing = false;
  if (panel.open) close();
  fight = null;
  history = [];
  tool = "";
  selected = null;
  hover = -1;
  showHome();
}
export const account = connect({
  state: () => state,
  live: current,
  active,
  restore,
  overlay(open) {
    external = open;
    hover = -1;
    if (!open && privacyFromPause && playing) {
      privacyFromPause = false;
      pause();
    }
    audio();
  },
  status(label) {
    saveLabel = label;
    if ($("save")) $("save").textContent = label;
    updateHome();
  }
});
const fmt = (n) => n.toLocaleString("en-US");
const best = () => lands.map((k) => "<p>" + realms[k].name + " · <b>" + fmt(state.best[k]) + " pts</b></p>").join("");
const price = (n) => '<span class="price">' + coin + n + "</span>";
const details = (b) => {
  const s = stats(current(), b);
  if (b.kind === "moat" && current().land === "tundra") return "Frozen solid · no slowing effect";
  return s.range ? s.damage + " damage · " + s.range.toFixed(1) + " range" + (fortified(current(), b) ? " · Fortified" : "") : s.slow ? Math.round(100 * s.slow) + "% slower" : s.income ? "+" + s.income + " gold each wave" : plans[b.kind].tip;
};
function notify(text) {
  $("notice").textContent = text;
  clearTimeout(noticeTimer);
  if (text)
    noticeTimer = setTimeout(() => {
      $("notice").textContent = "";
    }, 3e3);
}
function updateHome() {
  if (!document.querySelector('#choices [data-land="' + land + '"]')) cards();
  $("campaign").disabled = $("frontiers").disabled = !!map.unsupported || !account.available();
  $("resume").disabled = $("found").disabled = !!map.unsupported || !account.available();
  $("resume").hidden = !state.run;
  $("found").className = state.run ? "secondary" : "primary";
  $("found").innerHTML = state.run ? "New castle" : icon("castle") + "Build Castle";
  if (state.run) $("resume").innerHTML = "Resume · Wave " + (state.run.cleared + 1);
  document.querySelectorAll(".realm").forEach((el) => el.setAttribute("aria-pressed", el.dataset.land === land));
}
function layout() {
  $("home").hidden = playing;
  $("play").hidden = !playing;
  $("stats").hidden = !playing;
  $("game").classList.toggle("in-game", playing);
  $("pause").hidden = !playing;
  $("settings").hidden = playing;
  $("rank").hidden = playing;
  audio();
}
function showHome() {
  playing = false;
  fight = null;
  cards();
  notify("");
  layout();
  updateHome();
}
function deploy(fresh) {
  if (!account.available()) return;
  if (fresh) {
    if (state.run) {
      account.checkpoint();
      account.end("quit");
    }
    state.run = start(land, mode);
    account.start();
    account.save(true);
  }
  map.home?.();
  land = state.run.land;
  mode = state.run.mode;
  group = "Defense";
  playing = true;
  fight = null;
  speed = 1;
  lastInput = performance.now();
  layout();
  plan();
  if (state.run.event) meeting();
}
function plan() {
  fight = null;
  danger(false);
  tool = "";
  hover = -1;
  selected = null;
  history = [];
  map.reset(state.run);
  audio();
  render();
}
function render() {
  if (!playing) return;
  lastHUD = "";
  hud();
  const r = current(), w = wave(r);
  $("forecast").innerHTML = '<button data-action="scout" class="scout"><span><small>' + (weather(r).night ? "Night" : "Day") + " · " + weather(r).type + "</small><strong>" + w.name + '</strong></span><span class="foes">' + Object.entries(w.counts).map(([k,
 n]) => "<span>" + sprite(k) + n + "</span>").join("") + "</span></button>";
  if (fight) {
    $("actions").innerHTML = action(
      "cast",
      '<img alt="" src="assets/' + r.hero + '.webp"><span>' + champions[r.hero][1] + '<small id="spell"></small></span>',
      "cast"
    ) + '<div class="combat"><h3>' + icon("target") + ' Arrow volley</h3><p>Tap the map to rain arrows on a group of foes.</p><div class="bar"><i id="charge"></i></div><strong id="ready"></strong></div><div class="report" id="report"></div>';
    $("orders").innerHTML = action("speed", "Speed · " + speed + "×", "speed") + action("pause", icon("pause") + " Pause");
  } else {
    const cheap = technologies.some((id) => study(r, id).available);
    const b = selected, v = village(r);
    $("actions").innerHTML = '<div class="group tabs">' + Object.keys(groups).map((k) => action("tab-" + k, k, group === k ? "chosen" : "")).join("") + action("undo",
 icon("undo") + "<span>Undo</span>", "undo", !history.length) + "</div>" + (group === "Village" ? '<div class="stock">' + r.food + " food + " + v.harvest + " harvest · " + v.soldiers + "/" + v.capacity + " guards</div>" : "") + '<div class="tools">' + Object.entries(plans).filter(([key]) => groups[group].includes(key)).map(([key,
 p]) => {
      const lock = locks[key] && !r.tech.includes(locks[key]);
      return '<button class="tool" data-action="' + (lock ? "unlock-" + key : key) + '" aria-pressed="' + (tool === key) + '" title="' + p.tip + '" ' + (!lock && p.price > r.gold ? "disabled" : "") + ">" + sprite(key) + "<span>" + p.name + (lock ? '<span class="lock">Research</span>' : price(p.price)) + "</span></button>";
    }).join("") + "</div>" + (b ? '<div class="inspector"><div class="group"><strong>' + plans[b.kind].name + " · Lv " + b.level + "</strong><span>" + b.hp + "/" + maximum(b) + " HP</span></div><p>" + details(b) + '</p><div class="buttons">' + (b.level < 3 ? action("upgrade",
 "Upgrade " + price(upgradePrice(r, b)), "", r.gold < upgradePrice(r, b)) : "") + (repairPrice(b) ? action("repair", "Repair " + price(repairPrice(b)),
 "", r.gold < repairPrice(b)) : "") + (b.kind !== "keep" ? action("sell", "Sell " + price(refund(b))) : action("colors", "Design") + (!r.cleared ? action("move",
 "Move") : "")) + "</div></div>" : '<p class="hint">' + (tool ? tool === "rally" ? "Choose a tile where your hero and guards should stand." : tool === "keep" ? "Choose a highlighted site for the keep." : (tool === "moat" && r.land === "tundra" ? "Water freezes here. Use an oil moat instead." : plans[tool].tip) + " Tap a tile to build." : !r.cleared ? "Tap a defense, then a tile. Choose a hero below. Tap the keep to move it." : "Tap a structure to repair or upgrade it. Walls boost adjacent towers.") + "</p>");
    $("orders").innerHTML = action(
      "hero",
      '<img alt="" src="assets/' + r.hero + '.webp">Hero · ' + heroLevel(r) + (heroLevel(r) > 1 && !r.skill ? " ✦" : ""),
      "leader"
    ) + action("research", lore + " Research" + (cheap ? ' <i class="dot"></i>' : ""), "study") + action("launch", r.event ? "Royal council" : icon("swords") + "Wave " + (r.cleared + 1),
 "primary");
  }
}
function siegeWarning(units) {
  let approaching = false;
  let nextShot = Infinity;
  for (const u of units) {
    if (u.type !== "trebuchet" || u.hp <= 0) continue;
    if (u.phase && u.special > 0) nextShot = Math.min(nextShot, u.special + Math.max(0, u.stun));
    else approaching = true;
  }
  if (Number.isFinite(nextShot)) return "Trebuchet fires in " + Math.ceil(nextShot) + "s";
  return approaching ? "Trebuchet approaching" : "";
}
function hud() {
  const r = current(), k = r.built[0];
  const key = [r.gold, r.lore, k.hp, k.level, r.score, r.cleared].join(".");
  if (key !== lastHUD) {
    $("stats").innerHTML = '<span class="site">' + icon("castle") + realms[r.land].name + "</span><span>" + icon("flag") + (r.cleared + 1) + "<em>/" + (r.mode === "endless" ? "∞" : limit(r)) + "</em></span><span>" + heart + k.hp + "<em>/" + maximum(k) + "</em></span><span>" + coin + r.gold + "</span><span>" + lore + r.lore + '</span><span class="points">' + fmt(r.score) + " pts</span>";
    lastHUD = key;
  }
  if (fight && $("charge")) {
    $("charge").style.width = 100 * (1 - fight.cool / 7) + "%";
    $("ready").textContent = fight.cool ? Math.ceil(fight.cool) + "s to recharge" : "Volley ready";
    const castBtn = $("spell").parentElement.parentElement;
    if (fight.hero.hp <= 0) fight.aim = false;
    castBtn.classList.toggle("chosen", fight.aim);
    castBtn.disabled = fight.hero.hp <= 0 || fight.cast > 0;
    $("spell").textContent = fight.hero.hp <= 0 ? "Returns next wave" : fight.cast > 0 ? Math.ceil(fight.cast) + "s to recharge" : fight.aim ? "Aim on map · tap here to cancel" : "Tap to aim";
    const boss = fight.units.find((u) => foes[u.type].boss);
    $("report").textContent = siegeWarning(fight.units) || (r.land === "coast" && fight.spawned % 6 === 0 && fight.spawned < fight.queue.length ? "Ships approaching · " + Math.ceil(fight.clock) + "s" : boss ? foes[boss.type].name + " · " + Math.ceil(100 * boss.hp / boss.max) + "% HP" + (boss.phase ? boss.type === "wyrm" ? boss.landed ? " · Landed" : " · Circling" : " · Enraged" : "") : fight.defeated + " of " + (fight.queue.length + fight.raised) + " defeated" + (fight.ward ? " · Ward " + fight.ward : ""));
    danger(
      k.hp < maximum(k) * 0.4 || fight.units.some((u) => Math.hypot(u.x - col(k.pos), u.y - row(k.pos)) < 1.7)
    );
  }
}
function edit(change, event) {
  const r = state.run, old = structuredClone(r);
  if (!change()) return false;
  if (history.length >= 40) history.shift();
  history.push(old);
  if (event) account.track(event, r.cleared + 1);
  account.save();
  map.reset(r);
  render();
  return true;
}
function inspect(i) {
  if (i < 0 || !playing || !account.available() || external || panel.open) return;
  const r = current();
  if (fight) {
    if (fight.aim) {
      if (cast(fight, point(i))) account.track("cast", r.cleared + 1);
      return;
    }
    if (!volley(fight, point(i))) return;
    account.track("volley", r.cleared + 1);
    return;
  }
  if (tool === "rally") {
    if (edit(() => place(r, "rally", i), "rally")) {
      tool = "";
      render();
      cue("build");
      notify("Hero and guards will rally here.");
    } else notify("Choose open ground inside the border.");
    return;
  }
  const b = r.built.find((b2) => b2.pos === i);
  if (b) {
    selected = b;
    tool = "";
    render();
    $("actions").scrollTop = $("actions").scrollHeight;
    cue("select");
    return;
  }
  if (!tool) {
    selected = null;
    render();
    notify("Choose a fortification first.");
    return;
  }
  const kind = tool;
  if (edit(
    () => {
      if (!place(r, kind, i)) return false;
      if (kind === "keep" || r.gold < plans[kind].price) tool = "";
      return true;
    },
    kind === "keep" ? null : "build"
  )) {
    cue("build");
    map.emit({ kind: "build", ...point(i) });
    notify("");
  } else
    notify(
      kind === "keep" ? "Move the keep inside the highlighted area." : "Choose open ground inside the border."
    );
}
function launch() {
  close();
  notify("");
  tool = "";
  selected = null;
  hover = -1;
  history = [];
  account.save(true);
  fight = begin(state.run);
  audio();
  render();
  cue("launch");
}
function settle() {
  const { outcome, run: r, defeated, reward, income, drop } = fight;
  danger(false);
  const clear = outcome === "clear";
  if (outcome !== "lost") account.track("clear", r.cleared);
  const victory = record(state, r, outcome === "won");
  if (drop) account.track("relic", r.cleared);
  if (victory) account.track("conquer", r.cleared);
  const treasure = drop ? '<div class="entry"><b>Relic · ' + relics[drop][0] + "</b><p>" + relics[drop][1] + "</p></div>" : "";
  const leveled = heroLevel(r) > heroLevel(state.run);
  account.checkpoint();
  if (!clear) account.end(outcome);
  state.run = clear ? r : null;
  fight = null;
  account.save(true);
  cue(outcome);
  if (clear) {
    const next = wave(r);
    plan();
    modal(
      "clear",
      "Wave " + r.cleared + " cleared",
      "<p>" + defeated + " foes defeated · " + fmt(r.score) + ' points</p><div class="reward">' + coin + " +" + income + " income " + lore + " +" + reward + " lore</div>" + treasure + (leveled ? "<h3>" + champions[r.hero][0] + " reached level " + heroLevel(r) + "</h3>" : "") + '<div class="entry"><b>Next up &middot; ' + next.name + "</b><p>" + next.tip + "</p></div>" + (r.event ? action("meeting",
 "Royal council", "primary") : action("close", "Prepare defenses", "primary") + action("research", "Research " + lore + " " + r.lore))
    );
  } else {
    playing = false;
    showHome();
    modal(
      "result",
      outcome === "won" ? "The realm stands!" : "The keep has fallen",
      '<img class="banner" alt="" src="assets/' + r.land + '.webp"><p>' + realms[r.land].name + " · " + r.cleared + (r.mode === "endless" ? "" : " of " + limit(r)) + " waves held</p>" + treasure + "<h3>" + fmt(r.score) + " points</h3><p>Personal best · " + (r.mode === "endless" ? state.survival + " waves" : fmt(state.best[r.land])) + "</p>" + (victory ? "<p>" + victory + "</p>" : "") + (outcome === "lost" ? "<p>" + wave(r).tip + "</p>" : "") + (r.mode !== "siege" ? action("campaign",
 "World map", victory ? "primary" : "") : "") + action("retry", "Play again", victory ? "" : "primary") + action("close", "Choose terrain")
    );
  }
}
function modal(id, title, body) {
  returnToPause = panel.open && panel.dataset.scene === "pause" && ["help", "settings"].includes(id);
  if (!panel.open) previousFocus = document.activeElement;
  panel.dataset.scene = id;
  $("dialogTitle").textContent = title;
  $("contents").innerHTML = body;
  hover = -1;
  if (!panel.open) panel.showModal();
  $("contents").scrollTop = 0;
  (panel.querySelector(".primary:not(:disabled)") || $("close")).focus({ preventScroll: true });
  audio();
}
function close() {
  if (playing && panel.dataset.scene === "clear" && state.run?.event) return meeting();
  if (!panel.open) return;
  if (returnToPause) {
    returnToPause = false;
    pause();
    return;
  }
  panel.close();
  delete panel.dataset.scene;
  audio();
  if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true });
  else if (playing) $("board").focus({ preventScroll: true });
  else $("found").focus();
}
function research() {
  const r = state.run;
  modal("research", "Research · " + r.lore + " lore", library(r));
}
function meeting() {
  modal("meeting", ...assembly(state.run));
}
function heroMenu() {
  modal("heroes", "War council", heroPanel(state, state.run));
}
function world() {
  modal("campaign", campaignTitle(state), atlas(state, site));
}
function pause() {
  account.checkpoint();
  modal(
    "pause",
    "Siege paused",
    action("close", "Resume", "primary") + action("help", "How to play") + action("settings", "Settings") + action("home", "Terrain selection") + '<p id="save">' + saveLabel + "</p><p>Reloading or leaving returns you to planning for this wave.</p>"
  );
}
function help() {
  modal(
    "help",
    "How to play",
    "<h3>Hold the keep</h3><p>Red arrows mark enemy entrances. Ground troops follow the dotted routes, taking detours or smashing through defenses. Flying creatures head straight for the keep.</p><h3>Explore in 3D</h3><p>Drag to pan. Use the wheel or pinch to zoom. Right-drag or shift-drag to orbit and change the angle. Use Q and E to rotate, + and − to zoom, and Home to reset. Tap the castle camera button to inspect your keep.</p><h3>Build your castle</h3><p>Select a fortification and tap a tile. Try two archers and a cannon near the keep. Inspect a building to upgrade, repair or sell it. Tap your keep to change its colors or move it before wave 1. Towers and keeps beside a stone wall fire 25% faster.</p><h3>Command the battle</h3><p>Towers fire automatically. Tap the map to fire a volley every 7 seconds. Cannons hit groups on the ground. Archers favor flying enemies.</p><h3>Spend your spoils</h3><p>Kills and markets earn gold. Clear waves to earn lore and research new powers. Earn bonus points for keep health and taking down enemies far from the keep.</p><h3>Rule your realm</h3><p>Choose Campaign to reclaim seven lands. Each victory opens another territory. Win all seven to play endless waves. All heroes are available in a quick siege. Choose one before the first wave and set a rally point for your troops. Tap the hero ability during battle, then tap a target.</p><p>Farms feed trained guards and workers. Five workers eat one food, and each fed worker earns two gold. Guards " +
"cost two food per wave. Underfed units stay home. Tap the wave preview for your balance and weather.</p><p>Light oil moats with a volley. Blast chilled enemies with a cannon to double its damage. Boss relics last for one siege.</p><p>Use 1–6 for defenses, arrow keys and Enter on the map, Space to start or pause, and Escape to cancel.</p>" + action("close",
 "Got it", "primary")
  );
}
function settings() {
  account.feature("settings");
  modal(
    "settings",
    "Settings",
    '<h3>3D resolution</h3><div class="resolutions">' + ["balanced", "auto", "ultra"].map((k) => action("graphics-" + k, k, map.quality === k ? "chosen" : "")).join("") + "</div>" + action("mute",
 icon(mix.muted ? "silent" : "sound") + (mix.muted ? "Unmute" : "Mute")) + ["music", "effects"].map(
      (k) => "<label>" + k + '<input aria-label="' + k + '" type="range" min="0" max="100" value="' + mix[k] + '" data-volume="' + k + '"><output>' + mix[k] + "%</output></label>"
    ).join("") + (document.fullscreenEnabled ? action("fullscreen", icon("zoom") + "Toggle fullscreen") : "") + (account.settings ? action("privacy",
 "Privacy") : "") + '<p id="save">' + saveLabel + "</p>"
  );
}
function refreshMute() {
  $("mute").innerHTML = icon(mix.muted ? "silent" : "sound");
  $("mute").title = mix.muted ? "Unmute" : "Mute";
  $("mute").setAttribute("aria-label", $("mute").title);
  const el = panel.querySelector("[data-action=mute]");
  if (el) el.innerHTML = $("mute").innerHTML + " " + $("mute").title;
}
function command(id) {
  if (external) return;
  if (id === "close") return close();
  if (id === "settings") return settings();
  if (id.startsWith("graphics-")) {
    map.graphics?.(id.slice(9));
    for (const el of panel.querySelectorAll(".resolutions button"))
      el.classList.toggle("chosen", el.dataset.action === id);
    return;
  }
  if (id === "colors") {
    modal(
      "colors",
      "Castle design",
      "<p>Choose the colors of your roofs and banners on this device.</p>" + Object.keys(liveries).map(
        (k) => action(
          "color-" + k,
          '<i class="swatch" style="background:' + liveries[k][1] + '"></i>' + k + (livery === k ? icon("check") : "")
        )
      ).join("") + stylePanel(state, current())
    );
    return;
  }
  if (id.startsWith("style-")) {
    const style = Number(id.slice(6));
    if (style <= Math.floor(conquered(state) / 2))
      edit(() => {
        state.run.style = style;
        return true;
      });
    close();
    return;
  }
  if (id.startsWith("color-")) {
    recolor(id.slice(6));
    cue("build");
    close();
    return;
  }
  if (id === "help") return help();
  if (id === "mute") {
    preference("muted", !mix.muted);
    refreshMute();
    cue("select");
    return;
  }
  if (id === "fullscreen") {
    void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(() => {
      $("save").textContent = "Fullscreen unavailable";
    });
    return;
  }
  if (id === "privacy") {
    privacyFromPause = returnToPause;
    returnToPause = false;
    close();
    account.privacy();
    return;
  }
  if (id === "rank") {
    account.feature("leaderboard");
    if (account.rankings) account.boards($("rank"));
    else modal("records", "Personal bests", best());
    return;
  }
  if (!account.available()) return;
  lastInput = performance.now();
  if (id === "codex") return modal("codex", "Relic collection", codex(state, current()));
  if (!playing) {
    if (id === "campaign") {
      site = campaign[Math.min(6, conquered(state))];
      return world();
    }
    if (id.startsWith("province-")) {
      site = id.slice(9);
      return world();
    }
    if (id === "frontiers") return modal("frontiers", "Choose a terrain", frontiers(land));
    if (id.startsWith("site-")) {
      land = id.slice(5);
      cards();
      updateHome();
      close();
      return;
    }
    if (id === "found") mode = "siege";
    if (id === "march" || id === "endless") {
      if (campaign.indexOf(site) > conquered(state) || id === "endless" && conquered(state) < 7) return;
      land = site;
      mode = id === "march" ? "campaign" : "endless";
      id = "found";
      cards();
      updateHome();
    }
  }
  if (id === "resume" || id === "retry" || id === "replace" || id === "found") {
    if (id === "found" && state.run)
      return modal(
        "replace",
        "Start a new castle?",
        "<p>This replaces your " + realms[state.run.land].name + " castle at wave " + (state.run.cleared + 1) + ". Your best scores stay.</p>" + action("replace",
 "Start new castle") + action("close", "Cancel", "primary")
      );
    close();
    deploy(id !== "resume");
    cue("build");
    return;
  }
  if (!playing) return;
  if (id === "home") {
    account.checkpoint();
    close();
    showHome();
    return;
  }
  if (id === "pause") return pause();
  if (id === "speed") {
    speed = speed === 1 ? 2 : speed === 2 ? 3 : 1;
    render();
    return;
  }
  const r = current();
  if (id === "scout") {
    const w = wave(r);
    return modal(
      "scout",
      w.name,
      summary(r, fight?.town) + Object.entries(w.counts).map(
        ([type, n]) => '<div class="foe">' + sprite(type) + "<span><b>" + n + " × " + foes[type].name + "</b><p>" + foes[type].tip + "</p></span></div>"
      ).join("")
    );
  }
  if (fight) {
    if (id === "cast" && !fight.cast && fight.hero.hp > 0) {
      fight.aim = !fight.aim;
      hud();
      cue("select");
    }
    return;
  }
  if (id.startsWith("tab-")) {
    group = id.slice(4);
    tool = "";
    selected = null;
    render();
    $("actions").scrollTop = 0;
    return;
  }
  if (id === "hero") return heroMenu();
  if (id.startsWith("hero-")) {
    const hero = id.slice(5);
    if (!r.cleared && hero !== r.hero && allowedHero(state, r, hero))
      edit(() => {
        r.hero = hero;
        return true;
      }, "hero");
    return heroMenu();
  }
  if (id === "rally") {
    close();
    tool = "rally";
    selected = null;
    render();
    return;
  }
  if (id.startsWith("equip-") || id.startsWith("skill-")) {
    if (edit(() => equip(r, id.slice(6)), id.slice(0, 5))) cue("upgrade");
    return heroMenu();
  }
  if (id === "meeting" || r.event && ["anyway", "launch"].includes(id)) return meeting();
  if (id.startsWith("decide-")) {
    if (decide(r, Number(id.slice(7)))) {
      history = [];
      account.track("council", r.cleared);
      account.save(true);
      close();
      plan();
      cue("research");
    }
    return;
  }
  if (id === "research" || id.startsWith("unlock-")) {
    research();
    if (id.startsWith("unlock-")) {
      const target = panel.querySelector("[data-action=learn-" + locks[id.slice(7)] + "]");
      target?.scrollIntoView({ block: "center" });
      target?.classList.add("chosen");
    }
    return;
  }
  if (id.startsWith("learn-")) {
    if (edit(() => learn(r, id.slice(6)), "research")) {
      cue("research");
      research();
    }
    return;
  }
  if (id === "launch") {
    if (!r.built.some((b) => ["archer", "cannon", "frost", "ballista", "cauldron", "spike"].includes(b.kind)))
      return modal(
        "warning",
        "No towers yet",
        "<p>The keep fires slowly. Build archers or a cannon to protect it.</p>" + action("close", "Keep building", "primary") + action("anyway",
 "Start anyway")
      );
    return launch();
  }
  if (id === "anyway") return launch();
  if (id === "undo" && history.length) {
    state.run = history.pop();
    tool = "";
    selected = null;
    account.save();
    map.reset(state.run);
    render();
    return;
  }
  if (Object.hasOwn(plans, id) || id === "move") {
    const k = id === "move" ? "keep" : id;
    tool = tool === k ? "" : k;
    selected = null;
    notify("");
    render();
    cue("select");
    return;
  }
  if (selected && ["repair", "sell", "upgrade"].includes(id)) {
    if (edit(
      () => {
        if (!modify(r, selected, id)) return false;
        if (id === "sell") selected = null;
        return true;
      },
      id === "upgrade" ? "upgrade" : null
    ))
      cue(id === "upgrade" ? "upgrade" : "build");
  }
}
for (const el of document.querySelectorAll("[data-icon]")) el.innerHTML = icon(el.dataset.icon);
$("crown").innerHTML = jewel("crown");
$("motes").innerHTML = Array.from(
  { length: 32 },
  (_, i) => '<i style="left:' + i * 57 % 101 + "%;bottom:" + i * i * 7 % 32 + "%;animation-delay:-" + i % 7 + 's"></i>'
).join("");
function cards() {
  $("choices").innerHTML = (lands.indexOf(land) < 3 ? lands.slice(0, 3) : [land, "river", "plains"]).map((id) => {
    const a = realms[id];
    return '<button class="realm" data-land="' + id + '"><span class="trim"></span><span class="picture"><img class="scene" src="./assets/' + id + '.webp" alt=""></span><span class="tick">' + icon("check") + '</span><span class="copy"><span class="name">' + a.name + '</span><span class="difficulty">' + a.difficulty + '</span><span class="desc">' + a.text + "</span></span></button>";
  }).join("");
}
refreshMute();
showHome();
for (const type of ["pointerdown", "keydown"])
  window.addEventListener(
    type,
    () => {
      lastInput = performance.now();
      unlock();
    },
    { capture: true }
  );
document.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled || external) return;
  if (b.dataset.land) {
    land = b.dataset.land;
    updateHome();
    cue("select");
    return;
  }
  command(b.dataset.action || b.id);
});
panel.addEventListener("cancel", (e) => {
  e.preventDefault();
  close();
});
panel.addEventListener("input", (e) => {
  const k = e.target.dataset.volume;
  if (k) {
    preference(k, +e.target.value);
    e.target.nextElementSibling.textContent = e.target.value + "%";
    if (k === "effects") cue("archer");
  }
});
$("board").addEventListener("pointermove", (e) => {
  if (!external && !panel.open) hover = map.locate(e);
});
$("board").addEventListener("pointerleave", () => {
  hover = -1;
});
$("board").addEventListener("click", (e) => {
  inspect(map.locate(e, !fight && !tool));
  if (e.pointerType === "touch") hover = -1;
});
document.addEventListener("keydown", (e) => {
  if (external || panel.open || !playing || e.altKey || e.ctrlKey || e.metaKey || e.target.closest("#account"))
    return;
  if ((e.key === " " || e.key === "Enter") && e.repeat) {
    e.preventDefault();
    return;
  }
  const cameraKey = {
    q: "left",
    e: "right",
    Q: "left",
    E: "right",
    Home: "home",
    "+": "in",
    "=": "in",
    "-": "out"
  }[e.key];
  if (cameraKey) {
    e.preventDefault();
    map.command(cameraKey);
    return;
  }
  if (e.key === "Escape") {
    if (fight?.aim) {
      fight.aim = false;
      hud();
    } else if (tool || selected) {
      tool = "";
      selected = null;
      render();
    } else pause();
  } else if (e.key === " " && !e.repeat && e.target.tagName !== "BUTTON") {
    e.preventDefault();
    command(fight ? "pause" : "launch");
  } else if (/^Arrow/.test(e.key)) {
    e.preventDefault();
    $("board").focus();
    if (hover === -1) hover = cell(7, 5);
    const x = col(hover) + Number(e.key === "ArrowRight") - Number(e.key === "ArrowLeft");
    const y = row(hover) + Number(e.key === "ArrowDown") - Number(e.key === "ArrowUp");
    if (x >= 0 && y >= 0 && x < width && y < height) hover = cell(x, y);
  } else if (e.key === "Enter" && e.target === $("board")) {
    e.preventDefault();
    inspect(hover);
  } else if (/^[1-6]$/.test(e.key) && !fight) document.querySelectorAll(".tool")[+e.key - 1]?.click();
});
new ResizeObserver(() => {
  map.resize();
  if (playing) map.draw(current(), fight, tool, hover, selected, clock, 0);
}).observe($("board"));
for (const type of ["blur", "pagehide"])
  window.addEventListener(type, () => {
    hover = -1;
    soundState(false, false, false);
  });
for (const type of ["focus", "pageshow"])
  window.addEventListener(type, () => {
    last = performance.now();
    audio();
  });
document.addEventListener("visibilitychange", () => {
  last = performance.now();
  audio();
});
let last = performance.now(), clock = 0;
function frame(now) {
  const step = Math.min(0.25, (now - last) / 1e3);
  last = now;
  if (playing && foreground() && !panel.open && account.available()) {
    clock += step;
    if (fight) {
      let dt = step * speed;
      while (dt > 0) {
        tick(fight, Math.min(dt, 1 / 60));
        dt -= 1 / 60;
      }
      for (const e of fight.events) {
        map.emit(e);
        cue(e.kind);
      }
      fight.events.length = 0;
      if (fight.outcome) settle();
      else hud();
    }
    if (playing) map.draw(current(), fight, tool, hover, selected, clock, step);
  }
  requestAnimationFrame(frame);
}
void account.init().then(updateHome);
requestAnimationFrame(frame);
