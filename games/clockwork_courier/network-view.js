import { rivalMarkup } from "./rival-view.js";
import { roadCrossings } from "./roadways.js";
import { network, pathReserved } from "./network.js";
import { survey, terrainFactor, structurePrice } from "./land.js";
import { performance, CONTRACTS } from "./operations.js";
import { NAMES } from "./core.js";
import { TRAIN_TYPES } from "./fleet.js";
export function networkMarkup(s, id = null, kind = "local", tab = "railway") {
  const g = network(s), m = s.metrics, p = performance(s), contract = m.contract, e = s.tracks.find((e2) => e2.id === id) || s.tracks[0], type = TRAIN_TYPES[kind],
 queued = s.trains.filter((t) => t.queue > 0.1).length;
  const stats = `<div class="network-stats"><span><b>${p.onTime}%</b>on time</span><span><b>${p.load}%</b>load efficiency</span><span><b>${p.empty}%</b>empty running</span><span><b>${queued}</b>engines queued</span></div>`;
  const engineering = e ? (() => {
    const land = survey(e), seconds = e.length / type.speed / (e.fast ? 1.65 : 1) / terrainFactor(e, kind), roadCount = roadCrossings(s).filter((c) => c.edge === e.id).length,
 switches = g.junctions.filter((j) => j.links.some((l) => l.edge === e.id)).length, occupied = pathReserved(s, e.id);
    return `<label>Inspect a railway<select id="network-edge">${s.tracks.map((track) => `<option value="${track.id}" ${track.id === e.id ? "selected" : ""}>${NAMES[track.a]} ↔ ${NAMES[track.b]}</option>`).join("")}</select></label><label>Engine comparison<select id="network-kind">${Object.entries(TRAIN_TYPES).map(([id2,
 t]) => `<option value="${id2}" ${id2 === kind ? "selected" : ""}>${t.name}</option>`).join("")}</select></label><div class="route-facts"><strong>${Math.round(e.length)} m · ${land.label} · ${e.structure}</strong><span>~${seconds.toFixed(1)}s travel · ${switches} switches${roadCount ? " · " + roadCount + " road crossings" : ""} · ${e.fast ? "two directions can pass" : "single track"}</span><small>Travel estimates exclude queues and station stops. Crossing lights grant one movement at a time.</small></div><div class="network-projects"><button data-network-build="bypass" ${e.fast ? "disabled" : ""}><b>Express track</b><span>${e.fast ? "Already upgraded" : `~${(seconds / 1.65).toFixed(1)}s · ${s.bypasses ? "use kit" : "55 coins"}`}</span></button>${["overpass",
 "tunnel"].map((project) => `<button data-network-build="${project}" ${e.structure === project || occupied ? "disabled" : ""}><b>${project === "overpass" ? "Overpass" : "Tunnel"}</b><span>${e.structure === project ? "Already built" : `${structurePrice(e,
 project)} coins · ~${(seconds * terrainFactor(e, kind)).toFixed(1)}s`}</span></button>`).join("")}</div><small>${occupied ? "Wait for the reserved delivery to arrive before rebuilding its level. Express upgrades can be fitted now." : "Choose a project to preview its full cost and connection changes on the map."}</small>`;
  })() : "<p>Draw your first railway to compare travel times and upgrades.</p>";
  return `<div class="network-heading"><div><p class="eyebrow">THE DISPATCH DESK · CLOCK PAUSED</p><h2>Make every mile count.</h2></div><button id="network-close" aria-label="Close network view">×</button></div>${s.rival ? `<div class="network-tabs" role="group" aria-label="Network view"><button data-network-tab="railway" class="${tab === "railway" ? "selected" : ""}" aria-pressed="${tab === "railway"}">Railway engineering</button><button data-network-tab="rival" class="${tab === "rival" ? "selected" : ""}" aria-pressed="${tab === "rival"}">Rival company</button></div>` : ""}<div class="network-content">${tab === "rival" && s.rival ? rivalMarkup(s) : `${stats}<div class="network-legend"><span>● Clear</span><span>● In service</span><span>● Queue / closure</span></div><label class="lens-option"><input id="network-lens" type="checkbox" checked> Keep traffic overlay on the map</label><article class="efficiency-goal"><span class="eyebrow">THIS WEEK’S EFFICIENCY CONTRACT</span><h3>${CONTRACTS[contract.kind].name}</h3><p>${CONTRACTS[contract.kind].description}</p><strong>${contract.reward ? "✓ Medal earned" : !contract.eligible ? "Budget or fleet limit exceeded · new contract next week" : `${contract.progress} / ${contract.target} deliveries`}</strong><small>Reward: 35 coins + 3 rails + an efficiency medal. ${m.medals} medals earned.</small></article>${engineering}<div class="network-economy"><strong>${m.expert ? "Expert economy" : "Standard economy"}</strong><p>${m.expert ? "Fuel c" +
"osts 0.4 / 0.5 / 0.6 coins per 100 m for Local / Courier / Freight. Weekly upkeep: one coin per engine plus track maintenance. Fees stop at zero; trains keep serving." : "No running fees. Expert economy can be chosen before starting a new railway."}</p><span>${m.costs} running costs · ${m.spent} construction spending · ${p.wait}s waiting at signals</span></div><p class="network-help">Hills slow Freight most. Wetlands increase building costs and flood exposure. Tunnels bypass terrain and weather; overpasses bypass terrain and flooding. Both separate crossings, so trains cannot change tracks between levels. Parcel targets include station waiting; disruption pauses their delivery clocks.</p>`}</div><div class="network-footer"><button id="network-done" class="primary">Back to the railway →</button></div>`;
}
export function engineeringPortrait(canvas, kind) {
  const c = canvas.getContext("2d");
  c.clearRect(0, 0, canvas.width, canvas.height);
  c.save();
  c.translate(90, 60);
  c.strokeStyle = "#7d8c62";
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(-70, 28);
  c.lineTo(70, -18);
  c.stroke();
  if (kind === "tunnel") {
    c.fillStyle = "#93aa7a";
    c.beginPath();
    c.ellipse(0, -6, 64, 40, 0, Math.PI, Math.PI * 2);
    c.fill();
    c.fillStyle = "#d6c09a";
    c.fillRect(-29, -25, 58, 53);
    c.fillStyle = "#304c3e";
    c.beginPath();
    c.roundRect(-21, -18, 42, 46, 18);
    c.fill();
  } else {
    c.strokeStyle = "#727e62";
    c.lineWidth = 9;
    for (const x of [-40, 40]) {
      c.beginPath();
      c.moveTo(x, -10);
      c.lineTo(x, 29);
      c.stroke();
    }
    c.strokeStyle = "#eed9a8";
    c.lineWidth = 24;
    c.beginPath();
    c.moveTo(-70, -7);
    c.lineTo(70, -7);
    c.stroke();
  }
  c.strokeStyle = "#576451";
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(-73, kind === "tunnel" ? 33 : -7);
  c.lineTo(73, kind === "tunnel" ? 33 : -7);
  c.stroke();
  c.strokeStyle = "#f6e9ba";
  c.lineWidth = 2;
  c.stroke();
  c.restore();
}
