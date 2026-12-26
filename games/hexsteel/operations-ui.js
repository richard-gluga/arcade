import { UNITS, FACTIONS, callsign } from "./data.js";
import { createCampaign, manageVeteran, hireCost, repairCost, repairArmy, unlocked, dailySeed, MISSIONS, SPECIALTIES } from "./operations.js";
export function createOperationsUI({ progress, battle, faction, open, close, persist, paint, toast, launch, resume, settings }) {
  const $ = (id) => document.getElementById(id), bind = (selector, fn) => {
    for (const el of document.querySelectorAll(selector)) el.onclick = () => fn(el);
  };
  const restoreFocus = (selector) => {
    const el = selector && document.querySelector(selector);
    if (el && !el.disabled) el.focus({ preventScroll: true });
  };
  const readiness = (c) => {
    const selected = c.roster.filter((u) => u.deployed && u.hp > 0), injured = c.roster.filter((u) => u.hp < 100).length;
    return `<div class="army-readiness"><strong>${selected.length}/8</strong><p><b>Troops selected for deployment</b><br>${injured ? injured + " crews need repairs." : "All crews are at full strength."} ${c.active ? "Army changes unlock after this operation." : "Choose your force before deploying."}</p></div>`;
  };
  const stars = (mask) => [1, 2, 4].map((bit) => mask & bit ? "★" : "☆").join(" ");
  function showCampaign() {
    const c = progress().campaign;
    if (!c) {
      open("The Sundering campaign", `<div class="operation-intro"><span class="eyebrow">FIVE OPERATIONS · YOUR ARMY, YOUR ROUTE</span><h3>Carry your command beyond the crossing.</h3><p>Choose a branch after Ember Crossing: escort a crystal caravan or rescue two crews. Hold Last Light Bastion, then confront a walking citadel or a storm dragon.</p><p>Veterans retain XP, specializations and damage. Repair, recruit and select up to eight units between operations. Defeats provide recovery funds; your army is never permanently locked out.</p><button id="create-career" class="primary">Form the ${FACTIONS[faction()].short} army →</button></div>`,
 "campaign");
      $("create-career").onclick = () => {
        createCampaign(progress(), faction());
        void persist();
        showCampaign();
      };
      return;
    }
    open("The Sundering campaign", `<div class="operation-heading"><div><span class="eyebrow">${FACTIONS[c.team].name}</span><h3>${c.cleared.length} / 5 operations secured</h3></div><strong>${c.reserve.toLocaleString()}<small>RESERVE AETHER</small></strong></div>${readiness(c)}<div class="operation-tabs"><button id="open-barracks">Veteran army · ${c.roster.length}/16</button><button id="open-recruits">Recruit reserves</button>${c.active ? '<button id="resume-operation" class="primary">Resume active operation →</button>' : ""}</div><div class="campaign-route"><span>01 · Ember Crossing</span><b>↙ &nbsp; CHOOSE A ROUTE &nbsp; ↘</b><span>02 · Glass Road &nbsp; / &nbsp; 03 · Lanterns</span><b>↓</b><span>04 · Last Light → 05 · The Tempest</span></div><div class="operation-grid">${Object.entries(MISSIONS).map(([id,
 m], i) => {
      const available = unlocked(c, id), mask = c.medals.find((m2) => m2.mission === id)?.mask || 0;
      return `<article class="operation-card ${available ? "" : "locked"} ${c.cleared.includes(id) ? "completed" : ""}"><span class="operation-state">${c.active === id ? "In progress" : c.cleared.includes(id) ? "✓ Secured" : available ? "Ready for deployment" : "Locked"}</span><span class="eyebrow">OPERATION ${String(i + 1).padStart(2,
 "0")} · ${m.objective}</span><h3>${m.name}</h3><p>${m.brief}</p><div class="medal-stars" aria-label="${[1, 2, 4].filter((bit) => mask & bit).length} medals">${stars(mask)}</div><button data-mission="${id}" ${!available || c.active ? "disabled" : ""}>${c.cleared.includes(id) ? "Replay operation" : available ? "Review deployment" : "Locked · finish a preceding operation"}</button></article>`;
    }).join("")}</div><p class="operation-note">Either middle route unlocks Last Light. You may return for the other route and improve your medals. Each operation saves independently; replacing an unfinished battle requires confirmation.</p>`,
 "campaign");
    $("open-barracks").onclick = () => showArmy();
    $("open-recruits").onclick = () => showRecruit();
    if ($("resume-operation")) $("resume-operation").onclick = resume;
    bind("[data-mission]", (el) => showBriefing(el.dataset.mission));
  }
  function showBriefing(id) {
    const c = progress().campaign, m = MISSIONS[id], ready = c.roster.filter((u) => u.deployed && u.hp > 0);
    open(m.name, `<div class="operation-intro"><span class="eyebrow">${m.objective.toUpperCase()} · ${FACTIONS[c.team].short}</span><p>${m.brief}</p><p><b>${ready.length} / 8 troops selected.</b> Their current health and training carry into this battle. All ammunition and fuel are restored.</p><div class="deployment-line">${ready.map((u) => `<span>${callsign(u)}<small>${UNITS[u.type].names[c.team]} · ${u.hp} HP</small></span>`).join("")}</div><p>Medals: victory by day ${m.par}; no units lost; ${["convoy",
 "rescue"].includes(id) ? "each crew returns with at least 50 HP" : "spend no more than 12,000 aether"}.</p><div class="sticky-orders"><button id="launch-mission" class="primary" ${!ready.length ? "disabled" : ""}>Deploy this army →</button><button id="edit-army">Review veteran army</button><button id="back-campaign">Back to operations</button></div></div>`,
 "campaign");
    $("launch-mission").onclick = () => launch({ mode: "campaign", mission: id });
    $("edit-army").onclick = () => showArmy(id);
    $("back-campaign").onclick = showCampaign;
  }
  function showArmy(returnTo = null, keepScroll = false, focus = null) {
    const c = progress().campaign, scroll = keepScroll ? $("modal-content").scrollTop : 0, repairTotal = c.roster.reduce((n, u) => n + repairCost(u),
 0);
    open("Veteran army", `<div class="operation-heading"><div><span class="eyebrow">${FACTIONS[c.team].name}</span><h3>${c.roster.length} / 16 veteran crews</h3></div><strong>${c.reserve.toLocaleString()}<small>RESERVE AETHER</small></strong></div>${readiness(c)}<div class="operation-tabs"><button id="repair-army" ${c.active || !repairTotal || c.reserve < repairTotal ? "disabled" : ""}>Repair all crews · ${repairTotal.toLocaleString()} aether</button></div><p class="operation-note">Survivors retain HP and XP. Repair injured crews and select up to eight to deploy. Training opens at 30 XP; your first choice is free. ${c.active ? "Army changes unlock when the active operation ends." : ""}</p><div class="veteran-grid">${c.roster.map((u) => `<article class="veteran-card ${u.deployed ? "deployed" : ""} ${u.hp < 50 ? "injured" : ""}"><canvas width="220" height="180" data-unit="${u.type}" data-team="${c.team}" aria-hidden="true"></canvas><div><span class="eyebrow">${callsign(u)} · ${!u.hp ? "INJURED" : u.hp < 50 ? "WOUNDED" : u.deployed ? "DEPLOYING" : "IN RESERVE"}</span><h3>${UNITS[u.type].names[c.team]}</h3><div class="army-health" role="meter" aria-label="${callsign(u)} health" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${u.hp}"><i style="width:${u.hp}%"></i></div><p>${u.hp} HP · ${u.xp} XP · ${"★".repeat(Math.min(3,
 Math.floor(u.xp / 50))) || "Recruit"}</p><p class="${u.xp >= 30 && u.specialty === "none" ? "training-ready" : ""}">${u.xp >= 30 && u.specialty === "none" ? "✦ Specialization available · first choice free" : u.xp < 30 ? `${30 - u.xp} XP to unlock training` : SPECIALTIES[u.specialty].description}</p></div><div class="veteran-actions"><button data-veteran="${u.id}" data-action="deploy" ${c.active || !u.hp || !u.deployed && c.roster.filter((v) => v.deployed).length >= 8 ? "disabled" : ""} aria-pressed="${u.deployed}">${u.deployed ? "Selected ✓" : "Select for deployment"}</button><button data-veteran="${u.id}" data-action="repair" ${c.active || u.hp === 100 || c.reserve < repairCost(u) ? "disabled" : ""}>Repair · ${repairCost(u).toLocaleString()}</button></div><div class="specialty-options">${["bulwark",
 "breaker", "pathfinder"].map((id) => `<button data-veteran="${u.id}" data-action="${id}" class="${u.specialty === id ? "chosen" : ""}" title="${SPECIALTIES[id].description} ${u.specialty === "none" ? "First choice free." : "Changing costs 1,500 aether."}" aria-pressed="${u.specialty === id}" ${c.active || u.xp < 30 || u.specialty === id || u.specialty !== "none" && c.reserve < 1500 ? "disabled" : ""}>${SPECIALTIES[id].name}</button>`).join("")}</div><p class="veteran-note">${u.specialty === "none" ? "First specialization is free at 30 XP." : "Change specialization · 1,500 aether."}</p></article>`).join("")}</div><div class="sticky-orders"><button id="army-back">${returnTo ? "Back to deployment" : "Back to operations"}</button><button id="army-hire">Recruit reserves</button></div>`,
 "barracks");
    paint();
    $("modal-content").scrollTop = scroll;
    restoreFocus(focus);
    $("repair-army").onclick = () => {
      const r = repairArmy(c);
      if (r.ok) {
        void persist();
        toast(`Army refitted · ${r.cost.toLocaleString()} aether.`);
        showArmy(returnTo, true);
      }
    };
    bind("[data-veteran]", (el) => {
      const result = manageVeteran(c, el.dataset.action, Number(el.dataset.veteran));
      if (!result.ok) toast("Check your reserve funds, health and eight-unit deployment limit.");
      else void persist();
      showArmy(returnTo, true, `[data-veteran="${el.dataset.veteran}"][data-action="deploy"]`);
    });
    $("army-back").onclick = () => returnTo ? showBriefing(returnTo) : showCampaign();
    $("army-hire").onclick = () => showRecruit(returnTo);
  }
  function showRecruit(returnTo = null, keepScroll = false, focus = null) {
    const c = progress().campaign, scroll = keepScroll ? $("modal-content").scrollTop : 0;
    open("Recruit reserves", `<div class="operation-heading"><h3>${c.roster.length} / 16 roster places</h3><strong>${c.reserve.toLocaleString()}<small>RESERVE AETHER</small></strong></div><p class="operation-note">Recruits join the persistent army. Naval units deploy offshore. Your battle treasury and campaign reserve are separate.</p><div class="roster">${Object.entries(UNITS).map(([type,
 d]) => `<article class="roster-card"><canvas width="220" height="180" data-unit="${type}" data-team="${c.team}" aria-hidden="true"></canvas><h3>${d.names[c.team]}</h3><p>${d.role}</p><button data-hire="${type}" ${c.active || c.roster.length >= 16 || c.reserve < hireCost(type) ? "disabled" : ""}>Recruit · ${hireCost(type).toLocaleString()}</button></article>`).join("")}</div><div class="sticky-orders"><button id="recruit-back">Back to veteran army</button></div>`,
 "barracks");
    paint();
    $("modal-content").scrollTop = scroll;
    restoreFocus(focus);
    bind("[data-hire]", (el) => {
      if (manageVeteran(c, "hire", el.dataset.hire).ok) {
        void persist();
        toast("Recruit added to your army.");
        showRecruit(returnTo, true, `[data-hire="${el.dataset.hire}"]`);
      }
    });
    $("recruit-back").onclick = () => showArmy(returnTo);
  }
  function showWarfront() {
    const w = progress().warfront, today = dailySeed(), configuration = settings(), seed = 1 + Math.floor(Math.random() * 999999998);
    open("Warfront operations", `<div class="warfront-hero"><span class="eyebrow">NEW TERRAIN. NEW ORDERS. SAME SEED, SAME BATTLE.</span><h3>Find your next frontier.</h3><p>Reproducible 24 × 16 battlefields vary terrain, crystal seams and deployments. Face a relentless Hunter, a cautious Warden or an Artificer who builds defensive networks.</p><button id="launch-daily" class="primary">Today’s shared operation · ${today} →</button><small>Changes at midnight UTC. Covenant, standard difficulty and fog are fixed for the daily battle. Records are saved personal bests.</small></div><p class="operation-note"><b>Custom command:</b> ${FACTIONS[configuration.player].name} · ${configuration.difficulty === "relaxed" ? "Cadet" : "Field commander"} · Fog ${configuration.fog ? "on" : "off"}</p><div class="warfront-options"><label>Battle seed<input id="front-seed" type="number" min="1" max="4294967295" value="${seed}"></label><label>Enemy commander<select id="front-commander"><option value="hunter">Hunter · aggressive overclocking</option><option value="warden">Warden · protects damaged forces</option><option value="artificer">Artificer · shield and turret networks</option></select></label><label>Battle modifier<select id="front-modifier"><option value="clear">Clear skies</option><option value="storm">Rift storms · forecast lightning every third day</option><option value="scarcity">Lean supplies · half income and crystals</option><option value="veterans">Elite opposition · trained enemy army${
""}</option></select></label><button id="launch-front" class="primary">Launch seeded battle →</button></div><p class="operation-note">Choose your faction, fog and difficulty on the title screen for custom battles. Medal goals: win by day 14, lose no units, spend at most 12,000 aether.</p><h3>Recent personal operations</h3><div class="warfront-history">${w?.history.length ? w.history.map((r,
 i) => `<div><span>${r.daily ? "DAILY" : "SEED"} ${r.seed}<small>Day ${r.day} · ${r.score.toLocaleString()} merit · ${r.modifier} · ${r.commander}</small></span><b>${stars(r.medals)}</b><button data-replay="${i}" aria-label="Replay ${r.daily ? "daily operation" : "Warfront"} ${r.seed}">Replay</button></div>`).join("") : "<p>Your next victory starts this record.</p>"}</div>`,
 "warfront");
    bind("[data-replay]", (el) => {
      const r = w.history[Number(el.dataset.replay)];
      launch({ mode: r.daily ? "daily" : "warfront", seed: r.seed, player: r.player, fog: r.fog, difficulty: r.difficulty, modifier: r.modifier,
 commander: r.commander });
    });
    $("launch-daily").onclick = () => launch({ mode: "daily", seed: today });
    $("launch-front").onclick = () => {
      const seed2 = Number($("front-seed").value);
      if (!Number.isSafeInteger(seed2) || seed2 < 1 || seed2 > 4294967295) {
        toast("Choose a whole-number seed from 1 to 4,294,967,295.");
        $("front-seed").setAttribute("aria-invalid", "true");
        $("front-seed").focus();
        return;
      }
      launch({ mode: "warfront", seed: seed2, commander: $("front-commander").value, modifier: $("front-modifier").value });
    };
  }
  return { showCampaign, showArmy, showWarfront, showBriefing };
}
