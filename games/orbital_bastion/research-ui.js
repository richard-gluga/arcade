import { BRANCHES, TECH, TECHNOLOGIES, technologyState, researchRate } from "./orbital-research.js";
import { weaponIcon, weaponPortrait } from "./renderer.js";
export const duration = (ms) => {
  const seconds = Math.ceil(ms / 1e3);
  return seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${String(seconds % 60).padStart(2, "0")}s`;
};
const TIER_NAMES = ["Foundation", "Discovery", "Development", "Specialization", "Mastery", "Apex", "Transcendence", "Capital systems", "Titan",
 "Stellar", "Dawnstar"];
const STATE_LABELS = { complete: "Acquired", active: "Researching", available: "Ready", locked: "Locked" };
function treeLayout(nodes, width, compact) {
  const gutter = 24, gap = 18, columns = Math.max(1, Math.min(3, Math.floor((width - gutter * 2 + gap) / 210)));
  const nodeWidth = Math.min(256, Math.floor((width - gutter * 2 - gap * (columns - 1)) / columns));
  const nodeHeight = columns === 1 || compact ? 126 : 174, positions = /* @__PURE__ */ new Map(), tiers = [];
  let y = 18;
  for (const col of [...new Set(nodes.map((t) => t.col))].sort((a, b) => a - b)) {
    const items = nodes.filter((t) => t.col === col).sort((a, b) => a.row - b.row), tier = { col, y, rows: Math.ceil(items.length / columns) };
    for (let row = 0; row < tier.rows; row++) {
      const group = items.slice(row * columns, (row + 1) * columns), start = (width - group.length * nodeWidth - (group.length - 1) * gap) / 2;
      group.forEach((t, i) => positions.set(t.id, { x: start + i * (nodeWidth + gap), y: y + 34 + row * (nodeHeight + 32), row, tier }));
    }
    tier.bottom = y + 34 + tier.rows * (nodeHeight + 32) - 32;
    tiers.push(tier);
    y = tier.bottom + 48;
  }
  return { width, height: y - 40, nodeWidth, nodeHeight, columns, compact, positions, tiers };
}
let disposePrevious = () => {
};
export function createResearchView(container, { getRun, onOrder, onClose, initial }) {
  disposePrevious();
  let branch = TECH[initial]?.branch || "ballistics", selected = initial || getRun().research.active?.id || "magnetics", zoom = 1, layout;
  if (TECH[selected]) branch = TECH[selected].branch;
  container.innerHTML = `<div class="research-shell"><div class="lab-overview"><div><span class="lab-orbit">${weaponIcon("lab")}</span><span><b>ASTRA RESEARCH DIVISION</b><small id="lab-count"></small></span></div><div class="lab-active" id="lab-active"></div></div><nav class="research-branches" aria-label="Technology branches"></nav><div class="research-view-switch" role="group" aria-label="Research view"><button id="research-map-view" aria-pressed="true">Technology tree</button><button id="research-detail-view" aria-pressed="false">Selected technology</button></div><div class="research-workbench"><section class="research-map-panel" aria-label="Technology tree"><div class="map-toolbar"><span id="map-title"></span><label class="tier-jump"><span>JUMP TO TIER</span><select id="tree-tier" aria-label="Jump to research tier"></select></label></div><div class="tree-tools"><span class="tree-direction">↓ ADVANCE THROUGH THE TIERS</span><div><button id="tree-selected" aria-label="Find selected technology" title="Find selected technology">◎</button><button id="tree-out" aria-label="Zoom research tree out">−</button><span id="tree-zoom"></span><button id="tree-in" aria-label="Zoom research tree in">+</button><button id="tree-fit" title="Fit tree to width">FIT WIDTH</button></div></div><div class="tree-viewport" tabindex="0" aria-label="Technology tree, from foundation at the top to advanced research below. Scroll down to explore; Tab selects technology nodes."><div class="tree-scaled"><${
""}div class="tree-canvas"></div></div></div><div class="tree-legend"><span><i class="complete"></i>ACQUIRED</span><span><i class="active"></i>RESEARCHING</span><span><i class="available"></i>READY</span><span><i></i>LOCKED</span></div></section><aside class="research-detail" aria-label="Selected technology"></aside></div><div class="lab-footnote"><span>START ANYTIME · ADVANCES IN COMBAT</span><button id="research-return">RETURN TO STATION ↗</button></div></div>`;
  const $ = (s) => container.querySelector(s), viewport = $(".tree-viewport"), canvas = $(".tree-canvas"), scaled = $(".tree-scaled");
  function pane(value) {
    $(".research-shell").dataset.pane = value;
    $("#research-map-view").setAttribute("aria-pressed", String(value === "map"));
    $("#research-detail-view").setAttribute("aria-pressed", String(value === "detail"));
  }
  $("#research-map-view").onclick = () => {
    pane("map");
    center(selected);
  };
  $("#research-detail-view").onclick = () => pane("detail");
  function setZoom(value) {
    zoom = Math.max(0.85, Math.min(1.45, value));
    canvas.style.transform = `scale(${zoom})`;
    scaled.style.width = layout.width * zoom + "px";
    scaled.style.height = layout.height * zoom + "px";
    $("#tree-zoom").textContent = Math.round(zoom * 100) + "%";
    $("#tree-out").disabled = zoom <= 0.85;
    $("#tree-in").disabled = zoom >= 1.45;
  }
  function center(id) {
    const p = layout.positions.get(id);
    if (!p) return;
    viewport.scrollTo({ left: Math.max(0, (p.x + layout.nodeWidth / 2) * zoom - viewport.clientWidth / 2), top: Math.max(0, (p.y + layout.nodeHeight / 2) * zoom - viewport.clientHeight / 2) });
    updateTier();
  }
  function detail() {
    const run = getRun(), t = TECH[selected], state = technologyState(run, t.id), b = BRANCHES[t.branch], job = run.research.active, active = state === "active",
 progress = active ? Math.round((1 - job.remaining / t.duration) * 100) : state === "complete" ? 100 : 0, dock = run.status === "dock", canOrder = dock || run.status === "battle",
 canStart = canOrder && state === "available" && !job && run.credits >= t.cost;
    $(".research-detail").style.setProperty("--branch", b.color);
    $(".research-detail").innerHTML = `<div class="detail-heading" tabindex="-1"><span class="detail-icon">${t.weapon ? weaponPortrait(t.weapon) : weaponIcon(t.icon)}</span><div><span class="eyebrow">${t.weapon ? t.colossal ? "CAPITAL WEAPON BLUEPRINT" : "TURRET BLUEPRINT" : t.support ? "BATTLE SUMMON" : t.requires.some((id) => TECH[id].branch !== t.branch) ? "CROSS-BRANCH SYSTEM" : t.advanced ? "SPECIALIST UPGRADE" : "STATION UPGRADE"} · TIER ${t.col}</span><h3>${t.name}</h3></div></div><p class="tech-description">${t.description}</p><div class="tech-costs"><span><small>RESEARCH COST</small><b>◈ ${t.cost}</b></span><span><small>${active ? "TIME REMAINING" : "COMBAT TIME"}</small><b>${duration((active ? job.remaining : t.duration) / researchRate(run))}</b></span></div>${active ? `<div class="research-progress"><i style="width:${progress}%"></i></div><p class="tiny">${progress}% complete · progress is saved. Close this window and ${dock ? "launch a wave" : "resume combat"} to continue.</p>` : ""}${t.requires.length ? `<div class="prerequisites"><span class="eyebrow">REQUIRES ALL</span>${t.requires.map((id) => `<button data-prerequisite="${id}" class="${run.research.completed.includes(id) ? "met" : ""}"><span>${run.research.completed.includes(id) ? "✓" : "◇"}</span>${TECH[id].name}${TECH[id].branch !== t.branch ? `<small>${BRANCHES[TECH[id].branch].name}</small>` : ""}<span>↗</span></button>`).join("")}</div>` : '<p class="tiny">Foundation technology. Start here to open this br' +
'anch.</p>'}<div class="research-order">${state === "complete" ? '<div class="researched-stamp">✓ TECHNOLOGY ACQUIRED</div><p class="tiny">Turrets can be mounted at the dock. Combat upgrades activate when the next wave starts.</p>' : active ? `<button id="cancel-research" ${canOrder ? "" : "disabled"}>CANCEL & REFUND ◈ ${t.cost}</button><p class="tiny">Cancellation refunds the cost and discards elapsed research.</p>` : `<button class="primary" id="begin-research" ${canStart ? "" : "disabled"}>RESEARCH TECHNOLOGY <span>→</span></button><p class="tiny">${state === "locked" ? "Follow the connections and complete every prerequisite." : !canOrder ? "Resume your defense to start research." : job ? "Your laboratory is working on another project." : run.credits < t.cost ? `Need ${t.cost - run.credits} more credits.` : "Start at the dock or during a wave. One active project; combat and research pause in this window. 2× combat also accelerates research."}</p>`}</div>`;
    $("#begin-research")?.addEventListener("click", () => {
      onOrder({ kind: "research", id: t.id });
      render();
      $(".research-detail").scrollTop = 0;
      $("#cancel-research")?.focus({ preventScroll: true });
    });
    $("#cancel-research")?.addEventListener("click", () => {
      onOrder({ kind: "cancel-research", id: t.id });
      render();
      $(".research-detail").scrollTop = 0;
      $("#begin-research")?.focus({ preventScroll: true });
    });
    for (const button of container.querySelectorAll("[data-prerequisite]")) button.onclick = () => select(button.dataset.prerequisite, true);
  }
  function select(id, scroll = false) {
    selected = id;
    branch = TECH[id].branch;
    render();
    pane("detail");
    $(".research-detail").scrollTop = 0;
    if (innerWidth <= 720) $(".detail-heading").focus({ preventScroll: true });
    else canvas.querySelector(`[data-tech="${id}"]`)?.focus({ preventScroll: true });
    if (scroll) center(id);
  }
  function render() {
    const run = getRun(), b = BRANCHES[branch], job = run.research.active;
    $(".research-shell").style.setProperty("--branch", b.color);
    $("#lab-count").textContent = `${run.research.completed.length} / ${TECHNOLOGIES.length} acquired · ◈ ${run.credits.toLocaleString("en")} available · ${researchRate(run).toFixed(2)}× lab speed`;
    $("#lab-active").innerHTML = job ? `<span class="research-beacon"></span><span><small>ACTIVE PROJECT</small><b>${TECH[job.id].name}</b></span><strong>${duration(job.remaining / researchRate(run))}</strong>` : '<span class="research-beacon idle"></span><span><small>LABORATORY READY</small><b>Choose your next breakthrough</b></span>';
    $(".research-branches").innerHTML = Object.entries(BRANCHES).map(([id, b2]) => `<button style="--branch:${b2.color}" data-branch="${id}" class="${id === branch ? "selected" : ""}" aria-pressed="${id === branch}">${weaponIcon(b2.icon)}<span><b>${b2.name}</b><small>${TECHNOLOGIES.filter((t) => t.branch === id && run.research.completed.includes(t.id)).length} / ${TECHNOLOGIES.filter((t) => t.branch === id).length} ACQUIRED</small></span><span class="branch-arrow">↗</span></button>`).join("");
    for (const button of container.querySelectorAll("[data-branch]")) button.onclick = () => {
      branch = button.dataset.branch;
      selected = TECHNOLOGIES.find((t) => t.branch === branch && technologyState(run, t.id) === "active")?.id || TECHNOLOGIES.find((t) => t.branch === branch && technologyState(run,
 t.id) === "available")?.id || TECHNOLOGIES.find((t) => t.branch === branch).id;
      render();
      pane("map");
      center(selected);
      container.querySelector(`[data-branch="${branch}"]`).focus({ preventScroll: true });
    };
    $("#map-title").innerHTML = `<b>${b.name}</b><span>SELECT A TECHNOLOGY TO TRACE ITS PREREQUISITES</span>`;
    drawTree();
    detail();
  }
  function drawTree() {
    const run = getRun(), job = run.research.active, nodes = TECHNOLOGIES.filter((t) => t.branch === branch).sort((a, b) => a.col - b.col || a.row - b.row);
    layout = treeLayout(nodes, Math.max(220, viewport.clientWidth || layout?.width || 320), viewport.clientHeight ? viewport.clientHeight < 240 : layout?.compact || false);
    const { width, height, nodeWidth, nodeHeight, positions, tiers } = layout;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
    canvas.style.setProperty("--node-width", nodeWidth + "px");
    canvas.style.setProperty("--node-height", nodeHeight + "px");
    canvas.dataset.columns = layout.columns;
    canvas.dataset.compact = layout.compact;
    const route = /* @__PURE__ */ new Set();
    function trace(id) {
      if (route.has(id)) return;
      route.add(id);
      for (const parent of TECH[id].requires) trace(parent);
    }
    trace(selected);
    const links = nodes.flatMap((t) => t.requires.filter((id) => TECH[id].branch === branch).map((id, i) => {
      const from = positions.get(id), to = positions.get(t.id), x1 = from.x + nodeWidth / 2, y1 = from.y + nodeHeight, x2 = to.x + nodeWidth / 2,
 y2 = to.y;
      const direct = from.row === from.tier.rows - 1 && to.row === 0 && tiers.indexOf(to.tier) === tiers.indexOf(from.tier) + 1;
      const rail = x1 + x2 < width ? 8 + i * 5 : width - 8 - i * 5;
      const d = direct ? `M${x1} ${y1} C${x1} ${y1 + 36} ${x2} ${y2 - 36} ${x2} ${y2}` : `M${x1} ${y1} V${y1 + 14} H${rail} V${y2 - 14} H${x2} V${y2}`;
      const state = `${run.research.completed.includes(id) ? "powered" : ""} ${route.has(t.id) && route.has(id) ? "highlight" : ""}`;
      return `<g class="${state}" data-from="${id}" data-to="${t.id}"><path d="${d}"/><circle cx="${x1}" cy="${y1}" r="3"/><path class="connection-arrow" d="M${x2 - 4} ${y2 - 6} L${x2} ${y2 - 1} L${x2 + 4} ${y2 - 6}"/></g>`;
    }));
    canvas.innerHTML = `<div class="tree-tiers">${tiers.map((t) => `<div class="tree-tier" data-tier="${t.col}" style="top:${t.y}px"><span>${String(t.col).padStart(2,
 "0")}</span><b>${TIER_NAMES[t.col]}</b><i></i></div>`).join("")}</div><svg class="tree-links" viewBox="0 0 ${width} ${height}" aria-hidden="true">${links.join("")}</svg>${nodes.map((t) => {

      const p = positions.get(t.id), state = technologyState(run, t.id), active = state === "active", pct = active ? Math.round((1 - job.remaining / t.duration) * 100) : 0,
 cross = t.requires.some((id) => TECH[id].branch !== branch);
      return `<button class="tech-node ${t.advanced || t.thermal || t.support || t.colossal ? "specialist" : ""} ${state} ${selected === t.id ? "selected" : route.has(t.id) ? "prerequisite-node" : ""}" style="left:${p.x}px;top:${p.y}px" data-tech="${t.id}" aria-pressed="${selected === t.id}" aria-label="${t.name}, tier ${t.col}, ${state}, ${t.cost} credits, ${duration(t.duration / researchRate(run))}${cross ? ", requires another branch" : ""}"><span class="node-icon" aria-hidden="true">${t.weapon ? weaponPortrait(t.weapon) : weaponIcon(t.icon)}</span><span class="node-copy"><span class="node-state"><i aria-hidden="true">${state === "complete" ? "✓" : active ? "◉" : state === "locked" ? "◇" : "+"}</i>${STATE_LABELS[state]}${cross ? '<em title="Requires another branch" aria-hidden="true">⤨</em>' : ""}</span><b>${t.name}</b><small>${state === "complete" ? "TECHNOLOGY ACQUIRED" : active ? `${pct}% · ${duration(job.remaining / researchRate(run))}` : `◈ ${t.cost}<span>${duration(t.duration / researchRate(run))}</span>`}</small></span>${active ? `<i class="node-progress" style="width:${pct}%"></i>` : ""}</button>`;
    }).join("")}`;
    $("#tree-tier").innerHTML = tiers.map((t) => `<option value="${t.col}">${t.col} · ${TIER_NAMES[t.col]}</option>`).join("");
    for (const button of canvas.querySelectorAll("[data-tech]")) button.onclick = () => select(button.dataset.tech);
    setZoom(zoom);
    updateTier();
  }
  function updateTier() {
    if (!layout || !viewport.isConnected) return;
    const atEnd = viewport.clientHeight > 0 && viewport.scrollTop + viewport.clientHeight >= layout.height * zoom - 2;
    const current = atEnd ? layout.tiers.at(-1) : layout.tiers.filter((t) => t.y * zoom <= viewport.scrollTop + 50).at(-1) || layout.tiers[0];
    $("#tree-tier").value = current.col;
  }
  function zoomTo(value) {
    const x = (viewport.scrollLeft + viewport.clientWidth / 2) / zoom, y = (viewport.scrollTop + viewport.clientHeight / 2) / zoom;
    setZoom(value);
    viewport.scrollTo(x * zoom - viewport.clientWidth / 2, y * zoom - viewport.clientHeight / 2);
  }
  $("#tree-out").onclick = () => zoomTo(zoom - 0.15);
  $("#tree-in").onclick = () => zoomTo(zoom + 0.15);
  $("#tree-fit").onclick = () => {
    setZoom(1);
    center(selected);
  };
  $("#tree-selected").onclick = () => center(selected);
  $("#tree-tier").onchange = (e) => {
    const tier = layout.tiers.find((t) => String(t.col) === e.target.value);
    if (tier) viewport.scrollTo({ left: 0, top: Math.max(0, (tier.y - 10) * zoom) });
  };
  viewport.addEventListener("scroll", updateTier, { passive: true });
  $("#research-return").onclick = onClose;
  let drag = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "touch" || e.target.closest("button")) return;
    drag = { x: e.clientX, y: e.clientY, left: viewport.scrollLeft, top: viewport.scrollTop };
    viewport.setPointerCapture(e.pointerId);
  });
  viewport.addEventListener("pointermove", (e) => {
    if (drag) {
      viewport.scrollLeft = drag.left + drag.x - e.clientX;
      viewport.scrollTop = drag.top + drag.y - e.clientY;
    }
  });
  for (const event of ["pointerup", "pointercancel"]) viewport.addEventListener(event, () => drag = null);
  render();
  pane(initial ? "detail" : "map");
  requestAnimationFrame(() => center(selected));
  const observer = new ResizeObserver(() => {
    if (!viewport.isConnected) {
      dispose();
      return;
    }
    if (viewport.clientWidth && (Math.abs(viewport.clientWidth - layout.width) > 1 || viewport.clientHeight < 240 !== layout.compact)) {
      const focused = canvas.contains(document.activeElement) ? document.activeElement.dataset.tech : null;
      drawTree();
      center(selected);
      if (focused) canvas.querySelector(`[data-tech="${focused}"]`)?.focus({ preventScroll: true });
    }
  });
  const dialog = viewport.closest("dialog");
  function dispose() {
    observer.disconnect();
    dialog?.removeEventListener("close", dispose);
  }
  observer.observe(viewport);
  dialog?.addEventListener("close", dispose, { once: true });
  disposePrevious = dispose;
  return { refresh: render, destroy: dispose };
}
