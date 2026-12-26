import { COMPANY, rivalTown, serviceOffer, truckPosition } from "./rivalry.js";
import { roadPoint, roadCrossings, along } from "./roadways.js";
import { NAMES, riverX } from "./core.js";
import { round, ellipse, polygon } from "./scenery.js";
const path = (c, points) => {
  c.beginPath();
  points.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y));
};
export function paintRoad(road, c) {
  path(c, road.points);
  c.strokeStyle = "#425a3b30";
  c.lineWidth = 24;
  c.stroke();
  c.strokeStyle = "#d9c69c";
  c.lineWidth = 20;
  c.stroke();
  c.strokeStyle = "#918e78";
  c.lineWidth = 15;
  c.stroke();
  c.strokeStyle = "#b1aa8e";
  c.lineWidth = 12;
  c.stroke();
  for (let d = 0; d < road.length; d += 10) {
    const p = along(road, d / road.length);
    if (Math.abs(p.x - riverX(p.y)) < 43) {
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.angle);
      c.fillStyle = "#d7c5a1";
      c.fillRect(-6, -13, 12, 26);
      c.fillStyle = "#8e9382";
      c.fillRect(-6, -8, 12, 16);
      c.fillStyle = "#f3e3bc";
      c.fillRect(-6, -13, 12, 3);
      c.fillRect(-6, 10, 12, 3);
      c.restore();
    }
  }
  path(c, road.points);
  c.setLineDash([7, 13]);
  c.lineWidth = 1.5;
  c.strokeStyle = "#f9e6b2";
  c.stroke();
  c.setLineDash([]);
}
export function paintTruck(c, cargo = 0) {
  round(c, -23, -8, 45, 19, 5, "#304a3935");
  c.fillStyle = "#33463e";
  for (const x of [-16, 10]) {
    c.fillRect(x - 3, -11, 7, 5);
    c.fillRect(x - 3, 7, 7, 5);
  }
  round(c, -23, -9, 31, 18, 3, "#9b5834");
  round(c, -22, -10, 29, 16, 3, "#efdbaf");
  c.fillStyle = "#c27443";
  c.fillRect(-21, -3, 28, 4);
  round(c, 8, -8, 14, 16, 3, "#cc7c47");
  round(c, 12, -6, 6, 12, 2, "#294c48");
  c.fillStyle = "#b8dfce";
  c.fillRect(14, -5, 3, 10);
  round(c, 20, -5, 5, 10, 2, "#b66639");
  c.fillStyle = "#f9edbd";
  c.fillRect(24, -5, 2, 3);
  c.fillRect(24, 3, 2, 3);
  c.font = "800 7px DM";
  c.textAlign = "center";
  c.fillStyle = "#567057";
  c.fillText("BH", -8, -4);
  for (let i = 0; i < cargo; i++) {
    c.fillStyle = "#fff1bd";
    c.fillRect(-16 + i * 7, 3, 4, 2);
  }
}
export function truckPortrait(canvas) {
  const c = canvas.getContext("2d");
  c.clearRect(0, 0, canvas.width, canvas.height);
  c.save();
  c.translate(canvas.width / 2, canvas.height / 2);
  c.scale(2.1, 2.1);
  c.rotate(-0.15);
  paintTruck(c, 3);
  c.restore();
}
export function drawRival(renderer, s) {
  const r = s.rival;
  if (!r || r.depot === null) return;
  const c = renderer.ctx, k = renderer.view.scale;
  if (r.plan) {
    path(c, r.plan.points);
    c.strokeStyle = "#fff4d6b0";
    c.lineWidth = 15;
    c.stroke();
    c.strokeStyle = "#b77b448c";
    c.lineWidth = 4;
    c.setLineDash([7, 10]);
    c.stroke();
    c.setLineDash([]);
    for (const q of [0.2, 0.8]) {
      const p = along(r.plan, q);
      c.save();
      c.translate(p.x, p.y);
      c.strokeStyle = "#97734c";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(0, 4);
      c.lineTo(0, -13);
      c.stroke();
      polygon(c, [[0, -13], [11, -9], [0, -5]], "#d89755");
      c.restore();
    }
  }
  for (const town of r.towns) {
    const p = roadPoint(s.towns[town.id]);
    if (k < 0.35) continue;
    c.save();
    c.translate(p.x, p.y);
    ellipse(c, 3, 5, 28, 12, "#5a583c30");
    polygon(c, [[-21, -24], [13, -29], [26, -20], [-8, -15]], "#ca8b54");
    polygon(c, [[-21, -24], [-8, -15], [-8, 4], [-21, -5]], "#ac9b74");
    polygon(c, [[-8, -15], [26, -20], [26, -1], [-8, 4]], "#ead6a6");
    c.fillStyle = "#657663";
    c.fillRect(1, -10, 17, 11);
    round(c, -10, -26, 37, 9, 2, "#fff0ce");
    renderer.text(town.id === r.depot ? "BH · DEPOT" : "HAULAGE", 8, -19, "800 5px DM", "#95532f");
    c.strokeStyle = "#7b6847";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-27, 0);
    c.lineTo(-27, -26);
    c.stroke();
    polygon(c, [[-26, -26], [-11, -22], [-26, -17]], "#cb8046");
    c.restore();
  }
  for (const crossing of roadCrossings(s)) {
    if (k < 0.3) continue;
    const gate = r.gates.find((g) => g.key === crossing.key);
    c.save();
    c.translate(crossing.x, crossing.y);
    c.rotate(crossing.angle);
    c.strokeStyle = "#f3dfaf";
    c.lineWidth = 3;
    for (const y of [-15, 15]) {
      c.beginPath();
      c.moveTo(-13, y);
      c.lineTo(13, y);
      c.stroke();
    }
    for (const x of [-24, 24]) {
      round(c, x - 4, -18, 8, 13, 2, "#3b5346");
      ellipse(c, x, -13, 2.3, 2.3, gate?.kind === "road" ? "#df6e4a" : "#98c683");
      c.strokeStyle = "#f6e5ba";
      c.lineWidth = 2.5;
      c.beginPath();
      c.moveTo(x - 5, 12);
      c.lineTo(x + 5, 22);
      c.moveTo(x + 5, 12);
      c.lineTo(x - 5, 22);
      c.stroke();
    }
    c.restore();
  }
}
export function drawTruck(renderer, s, t) {
  const p = truckPosition(s, t), c = renderer.ctx;
  c.save();
  c.translate(p.x, p.y);
  c.rotate(p.angle);
  paintTruck(c, t.cargo.length);
  if (t.queue > 0.5) {
    c.rotate(-p.angle);
    round(c, -6, -25, 12, 12, 3, "#fff0c9");
    renderer.text("Ⅱ", 0, -16, "800 8px DM", "#ab613c");
  }
  c.restore();
}
export function drawTownShare(renderer, s, t) {
  const local = rivalTown(s, t.id);
  if (!local || renderer.view.scale < 0.46) return;
  const c = renderer.ctx, y = t.buildings.length ? 96 : 76, x = t.x - 34;
  c.save();
  round(c, x - 3, t.y + y - 3, 74, 17, 5, "#fff3dbe8");
  round(c, x, t.y + y, 68, 4, 2, "#c98149");
  round(c, x, t.y + y, 68 * (1 - local.share), 4, 2, "#39755c");
  renderer.text(`${Math.round((1 - local.share) * 100)}% rail`, t.x, t.y + y + 12, "700 7px DM", "#3d624b");
  c.restore();
}
export function rivalStatus(s) {
  const r = s.rival;
  if (!r) return "";
  if (r.depot === null) return "Rival joins after 6 towns & 20 deliveries";
  if (r.plan) return `Road to ${NAMES[r.plan.b]} · ${Math.ceil(r.plan.remaining)}s`;
  return `${r.roads.length} haulage road${r.roads.length === 1 ? "" : "s"} · ${r.won} pledges won`;
}
export function rivalMarkup(s) {
  const r = s.rival;
  if (!r) return "";
  const pledge = r.pledge;
  return `<section class="rival-desk" aria-label="Rival company"><div class="rival-letterhead"><canvas width="140" height="64" data-rival-art aria-hidden="true"></canvas><div><span class="eyebrow">YOUR OPTIONAL RIVAL</span><h3>${COMPANY}</h3><span>Little lorries. Big ambitions.</span></div></div><p class="rival-notice">${r.depot === null ? "The company arrives once you have 6 towns, 20 deliveries and four weeks of railway experience. Build a strong network first." : r.plan ? `<b>Survey notice · ${Math.ceil(r.plan.remaining)}s</b><br>${NAMES[r.plan.a]} ↔ ${NAMES[r.plan.b]}. ${recoveringCopy(s)}<button data-rival-focus>Show planned road ↗</button>` : `${r.roads.length} roads · ${r.trucks.length} trucks. Expansion is announced a full week ahead.<button data-rival-depot>Visit the haulage depot ↗</button>`}</p>${r.depot !== null ? `<div class="rival-totals"><span><b>${r.diverted}</b>orders accepted by trucks</span><span><b>${r.won}</b>service pledges won</span></div>` : ""}${pledge ? `<article class="rival-pledge"><span class="eyebrow">${NAMES[pledge.town].toUpperCase()} · SERVICE PLEDGE</span><b>${pledge.reward ? "✓ Local loyalty earned" : `${pledge.progress} / 8 prompt deliveries`}</b><p>${pledge.reward ? "45 coins and 3 rails awarded. Keep serving this town to retain its customers." : "Deliver on time to or from this town. Earn 45 coins, 3 rails and a loyalty boost. No expiry or penalty."}</p><button data-rival-manage="${pledge.town}">Improve this station →</button></article>` : ""}${r.towns.length ? `<div class="rival-customers"><h4>Win customers with good service</h4><p>Preference for routes both companies serve. Rail preference never falls below 50%; accepted parcels stay yours.</p>${r.towns.map((t) => {
    const offer = serviceOffer(s, t.id), rail = Math.round((1 - t.share) * 100);
    return `<button class="rival-town" data-rival-town="${t.id}"><span><b>${NAMES[t.id]}</b><strong>${rail}% rail</strong></span><i><i style="width:${rail}%"></i></i><small>${offer.reason}</small></button>`;
  }).join("")}</div>` : ""}<p class="rival-rules">Trucks take future orders only where their roads connect both towns. Fewer orders also means smaller queues. Rival expansion and customer losses ease during weather recovery. New roads fund crossings over your existing rails; a new rail crossing costs 12 coins. Overpasses and tunnels avoid road queues.</p></section>`;
}
function recoveringCopy(s) {
  return s.weather.damage.length || s.weather.event?.stage === "active" ? "Construction waits while railway repair crews work." : "The dotted route is reserved for review; no railway will be removed.";
}
