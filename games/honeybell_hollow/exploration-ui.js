import { EXPEDITIONS, LANDMARKS, TRAILS, WORLD_EDGE, environment, trailProgress } from "./expeditions.js";
import { COLONY_SITES } from "./colonies.js";
import { FROGS, THORNS, GUSTS } from "./frontier.js";
import { chips, pips, note } from "./journal-ui.js";
const distance = (a, b) => Math.round(Math.hypot(a.x - b.x, a.z - b.z));
const HOME = { x: -5, z: 2 };
export const MAP_REGIONS = { meadow: { name: "Meadow", x: 0, z: 0, edge: 144 }, glass: { name: "Glasshouse", x: 175, z: -140, edge: 73 }, fen: {
 name: "Firefly fen", x: 175, z: 150, edge: 73 }, bay: { name: "Bramble coast", x: -175, z: 150, edge: 73 }, cloud: { name: "Highlands", x: -175,
 z: -170, edge: 73 }, all: { name: "Whole world", x: 0, z: 0, edge: WORLD_EDGE } };
export const mapRegion = (selection, s) => selection ? selection.type === "flower" ? selection.i < 12 ? "meadow" : ["glass", "fen", "bay", "cloud"][Math.floor((selection.i - 12) / 2)] : selection.i < 18 ? "meadow" : ["glass",
 "fen", "bay", "cloud"][Math.floor((selection.i - 18) / 3)] : s.run && Math.hypot(s.run.x, s.run.z) > 145 ? s.run.x >= 0 ? s.run.z < 0 ? "glass" : "fen" : s.run.z < 0 ? "cloud" : "bay" : "meadow";
const icons = { cache: "◆", rescue: "♥", observe: "✧", camp: "⌂" };
const doneSite = (s, i) => s.world.visited.includes(i), doneFlower = (s, i) => s.world.returned.includes(i);
export function atlas(s, selection, scope = "meadow") {
  const view = MAP_REGIONS[scope] || MAP_REGIONS.meadow, cx = (x) => 160 + (x - view.x) / view.edge * 145, cz = (z) => 160 + (z - view.z) / view.edge * 145;
  const included = (i, type) => scope === "all" || mapRegion({ type, i }, s) === scope;
  const point = (p, i, type) => {
    if (!included(i, type)) return "";
    const done = type === "flower" ? doneFlower(s, i) : doneSite(s, i), on = selection?.type === type && selection.i === i, icon = type === "flower" ? "✿" : icons[p.kind];
    return `<g class="atlas-pin ${done ? "mapped" : ""} ${on ? "chosen" : ""}" role="button" tabindex="0" data-atlas="${type}:${i}" aria-label="${p.name}${done ? ", discovered" : ""}" transform="translate(${cx(p.x)},${cz(p.z)})"><circle r="${on ? 10 : 8}"/><text y="3.5">${icon}</text><title>${p.name}</title></g>`;
  };
  return `<svg class="world-atlas" viewBox="0 0 320 320" role="group" aria-label="${view.name} atlas. Select a flower or landmark to plan your route."><defs><pattern id="atlas-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M32 0H0V32" fill="none" stroke="#a4b59c" stroke-width=".5" opacity=".3"/></pattern></defs><rect width="320" height="320" rx="18" fill="#e4e6ca"/><rect x="9" y="9" width="302" height="302" rx="13" fill="url(#atlas-grid)" stroke="#c4cbb0"/>${EXPEDITIONS.filter((p,
 i) => included(i, "flower")).map((p, i) => `<ellipse cx="${cx(p.x)}" cy="${cz(p.z)}" rx="20" ry="16" fill="#${p.color.toString(16).padStart(6,
 "0")}" opacity=".4"/>`).join("")}${scope !== "meadow" ? [...FROGS.map((p) => ({ ...p, icon: "△" })), ...THORNS.map((p) => ({ ...p, icon: "✕" })),
 ...GUSTS.map((p) => ({ ...p, icon: "≋" }))].filter((p) => Math.abs(p.x - view.x) < view.edge && Math.abs(p.z - view.z) < view.edge).map((p) => `<text x="${cx(p.x)}" y="${cz(p.z)}" text-anchor="middle" font-size="9" fill="#9b5f70" aria-hidden="true">${p.icon}</text>`).join("") : ""}${TRAILS.filter((t,
 i) => scope === "all" || (scope === "meadow" ? i < 6 : t.id === scope)).map((t) => `<polyline points="${[...scope === "all" || scope === "meadow" ? [HOME] : [],
 ...t.sites.map((i) => LANDMARKS[i]), ...t.flowers.map((i) => EXPEDITIONS[i])].map((p) => `${cx(p.x)},${cz(p.z)}`).join(" ")}" fill="none" stroke="#9eae93" stroke-width="1" stroke-dasharray="2 3"/>`).join("")}<text x="160" y="21" class="atlas-compass">N</text><text x="160" y="308" class="atlas-compass">S</text><text x="18" y="163" class="atlas-compass">W</text><text x="302" y="163" class="atlas-compass">E</text>${EXPEDITIONS.map((p,
 i) => point(p, i, "flower")).join("")}${LANDMARKS.map((p, i) => point(p, i, "site")).join("")}<g transform="translate(${cx(HOME.x)},${cz(HOME.z)})"><circle r="11" fill="#d6aa60" stroke="#fff5d2" stroke-width="2"/><text y="4" text-anchor="middle" font-size="14" fill="#655537">⌂</text></g>${COLONY_SITES.filter((p) => scope === "all" || scope === p.id).map((p) => `<g role="button" tabindex="0" data-colony-pin="${COLONY_SITES.indexOf(p)}" aria-label="${p.name}" transform="translate(${cx(p.x)},${cz(p.z)})"><circle r="9" fill="#4b8b7c" stroke="#fff4d1"/><text y="4" text-anchor="middle" font-size="12" fill="#fff4d1">⚑</text></g>`).join("")}${s.run ? `<circle class="atlas-you" cx="${cx(s.run.x)}" cy="${cz(s.run.z)}" r="4" fill="#fffef0" stroke="#527960" stroke-width="2"/>` : ""}</svg>`;
}
export function explorationPage(s, tab = "flowers", selection = null, scope = mapRegion(selection, s)) {
  const env = environment(s), active = s.run?.phase === "active";
  let detail = '<span class="map-invitation" aria-hidden="true">⌁</span><strong>Follow your curiosity</strong><p>Choose a flower or place on the map.</p>';
  if (selection) {
    const { type, i } = selection, p = (type === "flower" ? EXPEDITIONS : LANDMARKS)[i];
    if (p) {
      const done = type === "flower" ? doneFlower(s, i) : doneSite(s, i);
      detail = `<small>${type === "flower" ? "FLOWER" : p.kind === "camp" ? "REST CAMP" : "DISCOVERY"} · ${distance(p, HOME)} M FROM HOME</small><strong>${p.name}${done ? " ✓" : ""}</strong><p>${type === "site" && done ? p.story : p.description}</p>${chips(type === "flower" ? [["⬡",
 p.honey, "honey"], ["♥", p.growth, "growth"]] : [["⬡", p.honey, "honey"], ["✦", 25, "XP"]])}${type === "flower" ? `<span class="bloom-time">${p.bloom === "any" ? "☀ ☾ Always in bloom" : p.bloom === "day" ? "☀ Blooms 05:00–19:00" : "☾ Blooms 19:00–05:00"}</span>` : ""}<button class="primary" data-route="${type}:${i}" ${!active || type === "flower" && done ? "disabled" : ""}>${type === "flower" && done ? "Shared with the hive ✓" : type === "flower" && s.world.found.includes(i) ? "Bring the map home ↗" : "Let’s go ↗"}</button>`;
    }
  }
  const tiles = (points, type) => points.map((p, i) => {
    const done = type === "flower" ? doneFlower(s, i) : doneSite(s, i), attr = type === "flower" ? "expedition" : "landmark";
    return `<article class="destination-tile ${type === "flower" ? "expedition-card" : ""} ${done ? "claimed" : ""}"><button class="destination-preview" data-preview="${type}:${i}"><span aria-hidden="true" ${type === "flower" ? `style="color:#${p.color.toString(16).padStart(6,
 "0")}"` : ""}>${type === "flower" ? "✿" : icons[p.kind]}</span><b>${p.name}</b><small>${distance(p, HOME)} m · ${done ? "Discovered ✓" : type === "flower" ? p.bloom === "night" ? "Night bloom" : p.bloom === "day" ? "Day bloom" : "Always blooming" : p.kind === "camp" ? "Rest camp" : p.kind === "rescue" ? "Help a friend" : p.kind === "cache" ? "Treasure" : "Wonder"}</small></button><button class="destination-go" data-${attr}="${i}" aria-label="Route to ${p.name}" ${!active || type === "flower" && done ? "disabled" : ""}>${done && type === "flower" ? "✓" : "↗"}</button></article>`;
  }).join("");
  const trails = TRAILS.map((t, i) => {
    const p = trailProgress(s, i), done = s.world.trails.includes(i), ready = p.done === p.total;
    return `<article class="trail-card ${done ? "claimed" : ""}"><h3>${t.name}${done ? " ✓" : ""}</h3>${pips(p.done, p.total, "Discoveries")}${chips([["⬡",
 t.honey, "honey"], ["♥", t.growth, "growth"]])}<details class="journal-note"><summary>${p.done}/${p.total} stops · see route</summary><div class="trail-stops">${t.sites.map((k) => `<button data-landmark="${k}" ${!active ? "disabled" : ""}>${doneSite(s,
 k) ? "✓" : "○"} ${LANDMARKS[k].name} ↗</button>`).join("")}${t.flowers.map((k) => `<button data-expedition="${k}" ${!active || doneFlower(s,
 k) ? "disabled" : ""}>${doneFlower(s, k) ? "✓" : "✿"} ${EXPEDITIONS[k].flower} ↗</button>`).join("")}</div></details>${ready ? `<button class="secondary" data-trail-home ${done || !active ? "disabled" : ""}>${done ? "Shared ✓" : "Tell your story at the hive ↗"}</button>` : ""}</article>`;
  }).join("");
  return `${chips([["✿", s.world.returned.length + "/" + EXPEDITIONS.length, "flowers"], ["⌂", s.world.visited.length + "/" + LANDMARKS.length,
 "places"], ["✧", s.world.trails.length + "/" + TRAILS.length, "trails"]])}<nav class="atlas-regions" aria-label="Map regions">${Object.entries(MAP_REGIONS).map(([key,
 p]) => `<button data-map-region="${key}" aria-pressed="${key === scope}">${p.name}</button>`).join("")}</nav><div class="atlas-layout">${atlas(s,
 selection, scope)}<div class="atlas-detail" tabindex="-1">${detail}</div></div><button class="secondary" data-journal="colonies">⚑ Frontier colonies · plan an expansion</button><p class="atlas-key">✿ Flowers · ◆ Treasures · ♥ Friends · ✧ Wonders · ⌂ Rest<br>White dot: you · Gold hive: home<br>△ Frogs · ✕ Brambles · ≋ Gusts</p><nav class="explore-tabs" aria-label="Field guide sections">${[["flowers",
 "Flowers", EXPEDITIONS.length], ["sites", "Places", LANDMARKS.length], ["trails", "Trails", TRAILS.length]].map(([key, label, n]) => `<button data-explore-tab="${key}" aria-pressed="${key === tab}">${label} <span>${n}</span></button>`).join("")}</nav><details class="atlas-collection journal-note" ${tab === "flowers" ? "" : "open"}><summary>Browse ${tab === "sites" ? LANDMARKS.length + " places" : tab === "trails" ? TRAILS.length + " discovery trails" : EXPEDITIONS.length + " flowers"}</summary><div class="explore-cards">${tab === "sites" ? tiles(LANDMARKS,
 "site") : tab === "trails" ? trails : tiles(EXPEDITIONS, "flower")}</div></details>${note(`${env.night ? "☾" : "☀"} ${env.clock} · ${env.weather.name} · forecast`,
 `${env.next.name} in ${Math.ceil(env.remaining)}s. Rain slows flight; wind causes drift; mist hides distant scenery. Farther from home means more predators. Leaves restore energy; rest camps restore hearts too. Frogs strike striped lanes; fly sideways. Avoid purple thorns. Dash through gusts or wait for their rings to fade.`)}<button id="expeditions-done" class="menu-return">Back to the meadow ↗</button>`;
}
export function drawLocalMap(canvas, s, goal, rules) {
  const c = canvas.getContext("2d"), r = s.run;
  if (!r) return;
  const scale = 2.7, px = (x) => 96 + (x - r.x) * scale, pz = (z) => 96 + (z - r.z) * scale;
  c.clearRect(0, 0, 192, 192);
  c.fillStyle = "#d6dfb9";
  c.fillRect(0, 0, 192, 192);
  c.strokeStyle = "#b1c29f";
  c.lineWidth = 1;
  for (let j = 0; j < 5; j++) {
    c.beginPath();
    c.moveTo(j * 48, 0);
    c.lineTo(j * 48, 192);
    c.moveTo(0, j * 48);
    c.lineTo(192, j * 48);
    c.stroke();
  }
  const dot = (p, color, size) => {
    c.fillStyle = color;
    c.beginPath();
    c.arc(px(p.x), pz(p.z), size, 0, Math.PI * 2);
    c.fill();
  };
  for (const p of EXPEDITIONS) dot(p, "#" + p.color.toString(16).padStart(6, "0"), 6);
  for (const [i, p] of LANDMARKS.entries()) dot(p, s.world.visited.includes(i) ? "#9fae92" : p.kind === "camp" ? "#729a83" : "#d7a870", p.kind === "camp" ? 4 : 3.5);
  for (const p of rules.PATCHES) dot(p, "#" + p.color.toString(16).padStart(6, "0"), 7);
  for (const p of rules.SHELTERS) dot(p, "#6b926b", 2);
  for (const p of THORNS) dot(p, "#926b94", p.r * scale);
  for (const p of FROGS) dot(p, "#44654e", 4);
  for (const p of GUSTS) {
    c.strokeStyle = "#ae8a4e";
    c.beginPath();
    c.arc(px(p.x), pz(p.z), p.r * scale, 0, Math.PI * 2);
    c.stroke();
  }
  for (const [i, p] of COLONY_SITES.entries()) {
    dot(p, s.colonies.sites[i].phase === "established" ? "#428e81" : "#d6a15a", 6);
    c.fillStyle = "#fff9df";
    c.font = "bold 12px sans-serif";
    c.textAlign = "center";
    c.fillText("⚑", px(p.x), pz(p.z) + 4);
  }
  dot(HOME, "#c4974f", 8);
  for (const w of [...r.enemies, ...r.threats.wasps]) if (w.hp) {
    const x = px(w.x), z = pz(w.z);
    c.fillStyle = "#a4374a";
    c.strokeStyle = "#fff4db";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(x, z - 4);
    c.lineTo(x + 4, z);
    c.lineTo(x, z + 4);
    c.lineTo(x - 4, z);
    c.closePath();
    c.fill();
    c.stroke();
  }
  if (goal) {
    let dx = (goal.x - r.x) * scale, dz = (goal.z - r.z) * scale;
    const n = Math.max(1, Math.abs(dx) / 82, Math.abs(dz) / 82);
    dx /= n;
    dz /= n;
    c.strokeStyle = "#6d8862";
    c.setLineDash([3, 4]);
    c.beginPath();
    c.moveTo(96, 96);
    c.lineTo(96 + dx, 96 + dz);
    c.stroke();
    c.setLineDash([]);
    c.fillStyle = "#56754f";
    c.font = "bold 15px sans-serif";
    c.textAlign = "center";
    c.fillText("✧", 96 + dx, 101 + dz);
  }
  dot(r, "#70d9f4", 6);
  c.strokeStyle = "#173f54";
  c.lineWidth = 2;
  c.stroke();
  dot(r, "#fffbe9", 2);
  c.fillStyle = "#58734f";
  c.font = "bold 10px sans-serif";
  c.textAlign = "center";
  c.fillText("N", 96, 14);
}
