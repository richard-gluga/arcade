import { COLONY_SITES, foundingBlock } from "./colonies.js";
import { EXPEDITIONS } from "./contract.js";
import { chips, pips, note } from "./journal-ui.js";
const button = (action, text, disabled = false, primary = false) => `<button class="${primary ? "primary" : "secondary"}" data-colony-action="${action}" ${disabled ? "disabled" : ""}>${text}</button>`;
const meter = (name, n) => `<label class="colony-meter">${name}<b>${Math.ceil(n)}%</b><progress max="100" value="${n}" aria-label="${name}"></progress></label>`;
const status = (p) => ({ empty: "A fresh clearing", settling: "Little pioneers", established: "Thriving home", evacuated: "Bees safely home" })[p.phase];
export function coloniesPage(s, i = 0, confirm = false) {
  const site = COLONY_SITES[i], p = s.colonies.sites[i], r = s.run, active = r?.phase === "active", at = !!r && Math.hypot(r.x - site.x, r.z - site.z) < 4,
 home = !!r && Math.hypot(r.x + 5, r.z - 2) < 4, block = foundingBlock(s, i), occupied = ["settling", "established"].includes(p.phase), known = s.world.returned.includes(site.flower);
  let detail = "";
  if (!occupied) detail = `${chips([["⬡", site.honey, "honey"], ["✿", site.seeds, "seeds"], ["◷", Math.ceil(site.seconds / 60), "minutes minimum"]])}${!known ? `<p class="action-reason">First discover ${EXPEDITIONS[site.flower].flower.toLowerCase()} and bring its map home.</p>` : ""}${button("found",
 p.phase === "evacuated" ? "Rebuild this colony" : "Found this colony", !!block, true)}${block ? `<small class="action-reason">${block}</small>` : ""}<p class="colony-stakes">Supplies are spent immediately. Bring 3 deliveries of 4 nectar, keep food and shelter healthy, and guard against raids.</p>`;
  if (p.phase === "settling") detail = `<div class="colony-meters">${meter("Food", p.food)}${meter("Shelter", p.health)}${meter("Settling", p.age / site.seconds * 100)}</div>${pips(p.deliveries,
 3, "Nectar deliveries")}<p class="colony-raid ${p.raid <= 25 ? "urgent" : ""}">${p.raid <= 25 ? "⚠ Wasps approaching" : "◇ Next wasp raid"} · ${Math.ceil(p.raid)}s</p><div class="life-actions">${button("supply",
 `Deliver 4 nectar · carrying ${r?.bag || 0}`, !active || !at || r.bag < 4 || p.food > 75 && p.health > 80 && p.deliveries === 3, true)}${button("guard",
 `Guard · ${r?.role === "fighter" ? 15 : 30} energy`, !active || !at || p.raid > 25 || r.energy < (r.role === "fighter" ? 15 : 30))}${button("provision",
 "Emergency supplies · 20 honey", !active || !at || s.honey < 20 || p.food > 75 && p.health > 80)}${button("rest", "Rest · 10 colony food", !active || !at || p.food < 10)}</div><p class="colony-stakes">Gather nearby: the flower bed is 8 m east of this hive. All classes can carry its nectar. Rain, storms and cold nights use food faster.</p>${p.health < 40 ? '<p class="action-reason">Shelter needs repairs: deliver nectar or honey to resume settling.</p>' : ""}`;
  if (p.phase === "established") detail = `${chips([["♥", 12, "neighbours"], ["⬡", p.surplus + "/40", "surplus"], ["⌂", "Free", "rest"]])}<p>Your colony supplies itself now. Collect 1 honey every 12 active seconds, up to 40. Follow the pollen route between here and your home hive.</p><div class="life-actions">${button("collect",
 "Collect surplus honey", !active || !at || !p.surplus, true)}${button("rest", "Rest with your neighbours", !active || !at)}${button("travel",
 home ? "Follow pollen route here" : "Follow pollen route home", !active || !home && !at)}</div>`;
  return `${chips([["⬡", s.honey, "honey"], ["✿", s.life.seeds, "seeds"], ["⚑", s.colonies.sites.filter((c) => c.phase === "established").length + "/4",
 "colonies"]])}<div class="colony-choices">${COLONY_SITES.map((q, k) => `<button class="choice-card ${k === i ? "chosen" : ""}" data-colony-pick="${k}" aria-pressed="${k === i}"><span class="settlement-art phase-${s.colonies.sites[k].phase}" style="--colony-color:#${q.color.toString(16)}" aria-hidden="true">⌂<i>♥</i></span><strong>${q.name}</strong><small>${status(s.colonies.sites[k])} · ${["Gentle",
 "Wet", "Wild", "Hardy"][k]}</small></button>`).join("")}</div><article class="life-card selected-detail"><small>${status(p).toUpperCase()}</small><h3>${site.name}</h3><p>${site.description}</p>${detail}${!at ? button("route",
 "Fly to this clearing ↗", !active, !occupied) : ""}${occupied ? note("If the colony struggles", "Empty food damages shelter. A missed raid costs 20 food and 35 shelter. At zero shelter, everyone evacuates safely, but the founding supplies are lost. Nectar deliveries restore 35 food and 20 shelter. Settling pauses below 40 shelter. Two young colonies can be supported at once.") : ""}${note("The expansion trade-off",
 "Honey and seeds spent here cannot buy home upgrades or snacks. A young colony starts with 55 food, needs three nectar deliveries, and faces repeated wasp raids. Once established, it becomes independent and earns a one-time 150 hive spirit, 80 XP and 8 growth. Rebuilding cannot repeat that reward. All colony clocks stop in menus, inside your home hive, and while away.")}${occupied ? confirm ? `<div class="colony-evacuate"><p>Bring every bee home? This colony and its stored supplies will be lost. Rebuilding costs ${site.honey} honey and ${site.seeds} seeds.</p>${button("evacuate",
 "Evacuate colony")}${button("cancel", "Keep this home", false, true)}</div>` : `<details class="journal-note"><summary>Bring the pioneers home</summary>${button("confirm",
 "Review evacuation", !active)}</details>` : ""}</article><button id="colonies-done" class="menu-return">Back to the meadow ↗</button>`;
}
