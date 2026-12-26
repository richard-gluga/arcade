import { WORLD, BUILDINGS, roomSpots, mapPlaces, district, place } from "./world.js";
import { ZONES, ZONE_SIZE, DESTINATIONS, HIDDEN, PINE_RIVER } from "./saga-content.js";
import { destinationReason, travelReason } from "./saga.js";
import { curioSpots } from "./curios-content.js";
import { oddSpots } from "./oddities-content.js";
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
export const areaName = (s) => s.room ? place(s.room)?.name || ZONES[s.room]?.name : district(s.x, s.y);
export function localMarkers(s) {
  return s.room ? [...roomSpots(s.room).filter((p) => (p.type !== "discovery" || s.exploration.clues.includes(p.id)) && (p.action !== "parcel" || s.saga.trips.nightSteps[DESTINATIONS.indexOf(s.room)] === 1)),
 ...curioSpots(s).filter((p) => p.curio === "exit" || p.curio === "door" && s.curios.found.includes("canopy") || s.curios.clues.includes(p.curio)),
 ...s.room === "crumborough" ? oddSpots(s) : []] : mapPlaces(s);
}
export function viewport(s, full = false) {
  if (s.room) return { x: 0, y: 0, w: ZONES[s.room] ? ZONE_SIZE.w : 640, h: ZONES[s.room] ? ZONE_SIZE.h : 480 };
  if (full) return { x: 0, y: 0, ...WORLD };
  const w = 900, h = 675;
  return { x: Math.max(0, Math.min(WORLD.w - w, s.x - w / 2)), y: Math.max(0, Math.min(WORLD.h - h, s.y - h / 2)), w, h };
}
function dot(c, x, y, color, r = 4) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = color;
  c.fill();
  c.strokeStyle = "#fff4db";
  c.lineWidth = 1.7;
  c.stroke();
}
export function drawArea(canvas, s, renderer, npcs = [], waypoint = null, points = [], full = false) {
  if (!canvas) return;
  const c = canvas.getContext("2d"), v = viewport(s, full), w = canvas.width, h = canvas.height, sx = w / v.w, sy = h / v.h;
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.fillStyle = "#c8d8b8";
  c.fillRect(0, 0, w, h);
  c.save();
  c.scale(sx, sy);
  c.translate(-v.x, -v.y);
  if (!s.room) {
    const gx = renderer.ground.width / WORLD.w, gy = renderer.ground.height / WORLD.h;
    c.drawImage(renderer.ground, v.x * gx, v.y * gy, v.w * gx, v.h * gy, v.x, v.y, v.w, v.h);
  } else if (!ZONES[s.room]) c.drawImage(renderer.room(s.room), 0, 0, 640, 480);
  else {
    c.fillStyle = ZONES[s.room].outdoor ? "#b8ccb1" : "#d3c9b2";
    c.fillRect(0, 0, ZONE_SIZE.w, ZONE_SIZE.h);
    c.strokeStyle = "#f0e3c5";
    c.lineWidth = 30;
    c.strokeRect(120, 120, 780, 544);
    c.fillStyle = "#72968b";
    for (const b of ZONES[s.room].blocks) {
      c.fillRect(b.x, b.y, b.w, b.h);
      c.strokeStyle = "#547c70";
      c.lineWidth = 3;
      c.strokeRect(b.x, b.y, b.w, b.h);
    }
    if (s.room === "pines") {
      c.fillStyle = "#82afb4";
      c.beginPath();
      PINE_RIVER.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
      c.fill();
    }
  }
  c.restore();
  const px = (x) => (x - v.x) * sx, py = (y) => (y - v.y) * sy;
  if (points.length) {
    c.strokeStyle = "#a76a33";
    c.lineWidth = Math.max(2, w / 280);
    c.setLineDash([4, 5]);
    c.beginPath();
    c.moveTo(px(s.x), py(s.y));
    for (const p of points) c.lineTo(px(p.x), py(p.y));
    c.stroke();
    c.setLineDash([]);
  }
  for (const p of localMarkers(s)) {
    if (p.x < v.x || p.x > v.x + v.w || p.y < v.y || p.y > v.y + v.h) continue;
    dot(c, px(p.x), py(p.y), p.type === "exit" || ["return", "transit", "passage"].includes(p.action) ? "#497a93" : "#47745a", Math.max(3, w / 180));
  }
  if (!s.room) for (const n of npcs) dot(c, px(n.x), py(n.y), "#805c80", Math.max(2, w / 230));
  if (waypoint) {
    const x = Math.max(12, Math.min(w - 12, px(waypoint.x))), y = Math.max(12, Math.min(h - 12, py(waypoint.y)));
    c.save();
    c.translate(x, y);
    c.rotate(Math.PI / 4);
    c.fillStyle = "#e9b752";
    c.strokeStyle = "#6b4b2d";
    c.lineWidth = 2;
    const size = Math.max(6, w / 80);
    c.fillRect(-size, -size, size * 2, size * 2);
    c.strokeRect(-size, -size, size * 2, size * 2);
    c.restore();
  }
  dot(c, px(s.x), py(s.y), "#bc6344", Math.max(5, w / 95));
  c.font = `bold ${Math.max(12, w / 32)}px sans-serif`;
  c.fillStyle = "#304d44";
  c.textAlign = "left";
  c.fillText("N ↑", 10, 22);
  canvas.setAttribute("aria-label", `${areaName(s)}. You are marked in coral; your next objective is gold. Open Maps for named destinations.`);
}
export const mapTabs = (tab) => `<nav class="tabs atlas-tabs" aria-label="Map scale">${[["area", "Area"], ["campus", "Campus & town"], ["world",
 "World"]].map(([id, label]) => `<button class="tab ${tab === id ? "selected" : ""}" data-action="map-tab" data-id="${id}" aria-pressed="${tab === id}">${label}</button>`).join("")}</nav>`;
export function areaView(s) {
  return `<p class="atlas-breadcrumb">Bellwether world / ${esc(areaName(s))} <b>· You are here</b></p><canvas id="area-map-canvas" width="960" height="720" class="map-view"></canvas><div class="atlas-key"><span>● You</span><span>◆ Next objective</span><span>● Places</span><span>● Classmates</span></div><p class="notice">North stays up. Gold marks your next doorway or objective. Walk there, then press E to interact.</p><div class="map-legend">${localMarkers(s).map((p,
 i) => `<button class="action" data-action="map-local" data-id="${i}">${esc(p.name)}</button>`).join("")}</div>`;
}
export function worldNodes(s) {
  return [{ id: "campus", name: "Bellwether & Old Town", x: 310, y: 245, here: !s.room || !!BUILDINGS.find((b) => b.id === s.room), note: "Your school, home, garden and neighbourhood." },
 { id: "clubhouse", name: ZONES.clubhouse.name, x: 310, y: 120, here: s.room === "clubhouse", note: "Enter beside Arts & Clubhouse. Five student clubs." },
 ...DESTINATIONS.map((id, i) => ({ id, name: ZONES[id].name, x: [115, 135, 535, 490, 500][i], y: [340, 105, 120, 355, 245][i], here: s.room === id,
 locked: destinationReason(s, id), note: `${ZONES[id].subtitle} · $${ZONES[id].fare} bus fare.`, travel: travelReason({ ...s, room: null, x: 920,
 y: 1050 }, id) })), ...HIDDEN.filter((id) => s.saga.hidden.visited.includes(id)).map((id, i) => ({ id, name: ZONES[id].name, x: 90 + i * 110,
 y: 480, here: s.room === id, note: "A discovered route below or above the city. Follow connecting passages; puzzle gates still apply." })),
 ...s.room === "lostroom" || s.curios.found.includes("canopy") ? [{ id: "lostroom", name: ZONES.lostroom.name, x: 590, y: 480, here: s.room === "lostroom",
 note: "Through the unnumbered door in Yesterday Arcade." }] : [], ...s.oddities.city.visited ? [{ id: "crumborough", name: ZONES.crumborough.name,
 x: 310, y: 370, here: s.room === "crumborough", note: "Through the tiny service hatch beside the vending machine." }] : []];
}
export function worldView(s, selection = "") {
  const nodes = worldNodes(s), selected = nodes.find((n) => n.id === selection) || nodes.find((n) => n.here) || nodes[0];
  return `<p class="atlas-breadcrumb">You are in <b>${esc(areaName(s))}</b></p><p class="lede">A school day can become a whole adventure.</p><svg class="world-atlas" viewBox="0 0 680 550" role="group" aria-label="Regional connections around Bellwether. Select a map marker or use the destinations below."><rect width="680" height="550" rx="24" fill="#e8e0c5"/><path d="M0 390 Q130 440 240 370 T500 390 T700 380 L700 550 H0Z" fill="#b4ceca"/><path d="M20 75 Q150 10 270 70 T640 50" fill="none" stroke="#b6c8a5" stroke-width="45"/><text x="32" y="36" fill="#567260" font-size="14">BELLWETHER & BEYOND</text><text x="558" y="36" fill="#567260" font-size="12">Connections</text>${nodes.slice(1).map((n) => `<path d="M310 245 Q${n.x} 245 ${n.x} ${n.y}" fill="none" stroke="#9eaa8b" stroke-width="3" stroke-dasharray="6 7"/>`).join("")}${nodes.map((n,
 i) => `<g class="world-node" role="button" tabindex="0" data-world-pin="${n.id}" aria-label="${esc(n.name)}${n.here ? " · you are here" : n.locked ? " · locked" : ""}"><circle cx="${n.x}" cy="${n.y}" r="${n.here ? 19 : 15}" fill="${n.here ? "#bd6b49" : n.locked ? "#a7a28e" : "#4b7866"}" stroke="${selected.id === n.id ? "#c68d35" : "#fff5dc"}" stroke-width="4"/><text x="${n.x}" y="${n.y + 5}" text-anchor="middle" font-size="13" font-weight="bold" fill="#fff5dc">${i + 1}</text><text x="${n.x}" y="${n.y + 34}" text-anchor="middle" font-size="12" fill="#355749">${esc(n.name)}</text>${n.here ? `<text x="${n.x}" y="${n.y - 27}" text-anchor="middle" font-size="10" fill="#8a4b34">YOU ARE HERE</text>` : ""}</g>`).join("")}</svg><div class="world-destinations" aria-label="World destinations">${nodes.map((n,
 i) => `<button class="action ${selected.id === n.id ? "selected" : ""}" data-action="world-select" data-id="${n.id}" aria-pressed="${selected.id === n.id}">${i + 1}. ${esc(n.name)}${n.here ? " · here" : n.locked ? " · locked" : ""}</button>`).join("")}</div><article class="card atlas-destination" tabindex="-1" aria-label="Destination details"><span class="tag">${selected.here ? "CURRENT REGION" : selected.locked ? "NOT YET AVAILABLE" : "PLAN YOUR WAY"}</span><h3>${esc(selected.name)}</h3><p>${esc(selected.note)}</p>${selected.locked || selected.travel ? `<p class="notice">${esc(selected.locked || selected.travel)}</p>` : ""}<button class="action primary-action" data-action="world-route" data-id="${selected.id}" ${selected.locked ? "disabled" : ""}>${selected.here ? "Explore this area" : "Guide me there"} →</button></article><p class="notice">Outbound buses run 7:30 am–6 pm on weekends and Friday after 3 pm; sophomores can also visit downtown on weekdays. At night, transit signs offer a free lift home. This is a connection map; undiscovered secret places appear only after you visit.</p>`;
}
export function markTarget(canvas, p, width, height) {
  if (!canvas || !p) return;
  const c = canvas.getContext("2d"), x = p.x / width * canvas.width, y = p.y / height * canvas.height;
  c.save();
  c.setTransform(1, 0, 0, 1, 0, 0);
  c.translate(x, y);
  c.rotate(Math.PI / 4);
  c.fillStyle = "#efbc57";
  c.strokeStyle = "#715b31";
  c.lineWidth = 3;
  c.fillRect(-10, -10, 20, 20);
  c.strokeRect(-10, -10, 20, 20);
  c.restore();
}
