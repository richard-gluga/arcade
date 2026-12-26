import * as A from "./ambition.js";
import { CUP_RULES, DISTRICT_RULES, cupOpponent, foodAvailable, levelForXP } from "./progress.js";
import { MODULES, INGREDIENTS, REGIONAL_RECIPES, DISTRICT_NAMES, DISTRICT_DESCRIPTIONS } from "./ambition-data.js";
import { SPOTS, cityEvents, money } from "./data.js";
import { BOSSES } from "./bosses.js";
import { foodSVG } from "./art.js";
import { esc } from "./business-ui.js";
const off = (x) => x ? "disabled" : "";
const trophy = `<svg class="cup-art" viewBox="0 0 120 140" aria-hidden="true"><path d="M31 20H12v22c0 23 16 34 30 34M89 20h19v22c0 23-16 34-30 34" fill="none" stroke="#c08a49" stroke-width="9"/><path d="M28 10h64v36c0 27-15 44-32 44S28 73 28 46Z" fill="#edc77f"/><path d="M37 16h12v38c0 12 3 20 6 24-12-3-18-14-18-30Z" fill="#fff0b6"/><path d="M56 86h8v28h22v15H34v-15h22Z" fill="#d5a75a"/><path d="m60 29 6 12 13 2-10 9 3 14-12-7-12 7 3-14-10-9 13-2Z" fill="#a67642"/><path d="M27 129h66v8H27Z" fill="#31565a"/></svg>`;
const bar = (value, max) => `<progress max="${max}" value="${Math.min(value, max)}"></progress>`;
export function ambitionLinks(s) {
  const c = s.ambition.cup, day = A.cupDay(s) + 1;
  return `<button class="season-link" data-ambition-tab="prix">${trophy}<span><small>THE MORROW BAY GRAND PRIX · ${CUP_RULES[c.tier].name.toUpperCase()}</small><strong>Make this your week.</strong><em>Day ${day} / 7 · ${A.qualification(s)} / ${CUP_RULES[c.tier].qualify} qualifying points</em></span><b>↗</b></button><div class="ambition-links"><button data-ambition-tab="rig">Equipment builds →</button><button data-ambition-tab="recipes">Regional cookbook →</button><button data-ambition-tab="districts">Your neighbourhoods →</button></div>`;
}
export function ambitionHTML(s, tab = "prix") {
  const a = s.ambition, canPlan = A.planning(s), tabs = [["prix", "Grand Prix"], ["rig", "Loadout"], ["recipes", "Cookbook"], ["districts", "Neighbourhoods"]];
  let html = `<nav class="ambition-tabs" aria-label="Career goals">${tabs.map(([id, title]) => `<button data-ambition-tab="${id}" aria-current="${id === tab ? "page" : "false"}">${title}</button>`).join("")}</nav>`;
  if (tab === "prix") {
    const c = a.cup, day = A.cupDay(s), rule = CUP_RULES[c.tier], points = A.qualification(s), lock = A.finaleLock(s), rival = BOSSES[[0, 1,
 3][c.tier]];
    html += `<div class="prix-hero">${trophy}<div><span class="eyebrow">${rule.name.toUpperCase()} CIRCUIT · WEEK ${Math.floor((s.day - 1) / 7) + 1}</span><h3>Seven days.<br>One big stage.</h3><p>Every ordinary meal earns a qualifying point. Perfect plates earn another. Choose a featured event, then cook there for one more.</p><strong>${points} / ${rule.qualify} qualifying points</strong>${bar(points,
 rule.qualify)}</div></div><div class="prix-calendar" aria-label="Championship week">${c.scores.map((n, i) => `<div class="${i === day ? "today" : ""} ${i < day ? "past" : ""}"><small>DAY ${i + 1}</small><b>${i === 6 ? "♛" : n}</b><span>${i === 6 ? "Finale" : i > day ? "Next" : i === day ? "Today" : "points"}</span></div>`).join("")}</div><p class="ambition-note">Up to 40 points per day. Qualify during days 1–6, then bring your cart or truck to Festival Green on day 7. Catering, rival duels and overtime keep their own scoring.</p>`;
    if (day < 6) html += `<h3 class="ambition-heading">Choose today’s route.</h3><div class="ambition-grid">${cityEvents(s.day).map((e) => `<article class="ambition-card ${c.entries[day] === e.spot ? "chosen" : ""}"><small>FEATURED EVENT · +1 POINT PER PLATE</small><h4>${SPOTS[e.spot].name}</h4><p>${e.name || e.title || SPOTS[e.spot].blurb}</p><div class="ambition-actions"><button class="primary" data-ambition="qualifier" data-id="${e.spot}" ${off(!canPlan || c.entries[day] === e.spot)}>${c.entries[day] === e.spot ? "Entered ✓" : "Enter this event"}</button><button class="secondary" data-travel="${e.spot}" ${off(s.phase === "closed" || A.special(s))}>Drive there ↗</button></div></article>`).join("")}</div>`;
    html += `<article class="finale-invitation"><div><span class="eyebrow">DAY 7 · FESTIVAL GREEN · 90 SECONDS</span><h3>${rule.name} Grand Prix finale</h3><p>Outcook ${rival.name} in a judged festival service. Quick and perfect plates, plus every third order in a streak, score extra. A mistake costs points; your food sales stay yours.</p><b>${money(rule.cash)} + ${rule.xp} XP · ${MODULES[6 + c.tier].name}</b><small>${lock || "You qualified. The stage is yours."}</small></div><div class="ambition-actions"><button class="primary" data-ambition="finale" ${off(!!lock)}>Enter the finale</button><button class="secondary" data-travel="14" ${off(s.phase === "closed" || A.special(s))}>Visit Festival Green ↗</button></div></article><div class="trophy-shelf">${CUP_RULES.map((r,
 i) => `<div class="${c.wins[i] ? "earned" : ""}">${trophy}<b>${r.name}</b><small>${c.wins[i]} trophies</small></div>`).join("")}</div>`;
    if (c.previous) html += `<p class="ambition-note">Previous circuit: ${CUP_RULES[c.previous.tier].name} · ${c.previous.status === "won" ? "Champion!" : c.previous.status === "missed" ? "Finale not entered. A fresh week is waiting." : c.previous.status + ". Every service was practice."} ${c.previous.reward ? money(c.previous.reward) + " awarded." : ""}</p>`;
    html += `<article class="encore-explainer"><b>Still hungry for one more rush?</b><p>After an ordinary shift, try a 30-second encore. Serve 3, then 4, then 5 guests without losing two. Each win adds $60, $120 or $240 to your unbanked bonus. Bank between rounds, or risk that bonus on the next. Your normal sales and XP always stay yours.</p></article>`;
  }
  if (tab === "rig") {
    const r = a.rig, builds = A.buildNames(s), g = A.gear(s);
    html += `<div class="ambition-intro"><span class="eyebrow">YOUR KITCHEN, YOUR WAY</span><h3>Build a rhythm that feels like you.</h3><p>A cart holds one module; a food truck holds three. Change equipment before opening. Pair matching modules for a powerful kitchen style.</p></div><div class="rig-slots">${r.slots.map((id,
 slot) => `<label class="rig-slot ${slot > 0 && !s.upgrades.truck ? "locked" : ""}"><small>SLOT ${slot + 1}${slot > 0 && !s.upgrades.truck ? " · FOOD TRUCK" : ""}</small><b>${id < 0 ? "＋" : MODULES[id].icon}</b><select aria-label="Equipment slot ${slot + 1}" data-rig-slot="${slot}" ${off(!canPlan || slot > 0 && !s.upgrades.truck)}><option value="-1">Empty slot</option>${MODULES.map((m,
 i) => r.owned & 1 << i ? `<option value="${i}" ${id === i ? "selected" : ""}>${m.name}</option>` : "").join("")}</select></label>`).join("")}</div><div class="build-banner"><span>${builds.length ? "ACTIVE COMBINATION" : "FIND YOUR COMBINATION"}</span><strong>${builds.join(" + ") || "Street Express · Golden Table · Seaside Social"}</strong><small>${g.street ? "Faster street food, bigger crowds and quick-service tips." : g.gourmet ? "Premium prices and a $6 bonus for every perfect plate." : g.seaside ? "More lemonade orders, $6 extra per drink and 5-second deliveries." : "Fit Turbo press + Pickup hatch, Copper pans + Chef’s pass, or Lemonade tap + Picnic cooler."}</small></div><div class="ambition-grid modules-grid">${MODULES.map((m,
 i) => `<article class="ambition-card module-card"><span class="module-symbol">${m.icon}</span><small>${i >= 6 ? CUP_RULES[i - 6].name.toUpperCase() + " CHAMPION REWARD" : "CHEF LEVEL " + m.level}</small><h4>${m.name}</h4><p>${m.description}</p><button class="${r.owned & 1 << i ? "secondary" : "primary"}" data-ambition="module" data-id="${i}" ${off(!canPlan || i >= 6 || r.owned & 1 << i || s.cash < m.cost || levelForXP(s.training.xp) < m.level || i >= 4 && !s.upgrades.truck)}>${r.owned & 1 << i ? "Owned ✓" : i >= 6 ? "Win the " + CUP_RULES[i - 6].name + " finale" : i >= 4 && !s.upgrades.truck ? "Food truck required" : money(m.cost) + " · Purchase"}</button></article>`).join("")}</div>`;
  }
  if (tab === "recipes") {
    const p = a.pantry, known = REGIONAL_RECIPES.filter((_, i) => p.recipes & 1 << i).length, owned = INGREDIENTS.flatMap((v, i) => p.ingredients & 1 << i ? [{
 ...v, id: i }] : []);
    html += `<div class="ambition-intro"><span class="eyebrow">A COOKBOOK WRITTEN BY THE CITY</span><h3>Take home a little flavour.</h3><p>Complete local food challenges to earn six permanent ingredients. Pair two in your test kitchen to discover nine regional dishes. Each discovery awards $50 and 30 XP once.</p><strong>${known} / 9 discoveries · ${owned.length} / 6 ingredients</strong></div><div class="ingredient-grid">${INGREDIENTS.map((r,
 i) => `<article class="ingredient-card ${p.ingredients & 1 << i ? "earned" : ""}" style="--ingredient:${r.colour}"><b>${r.symbol}</b><h4>${r.name}</h4><p>${r.hint}</p>${bar(p.progress[i],
 r.target)}<small>${p.progress[i]} / ${r.target} · ordinary services</small><button class="secondary" data-travel="${r.spot}" ${off(s.phase === "closed" || A.special(s))}>${SPOTS[r.spot].name} ↗</button></article>`).join("")}</div><form id="recipe-lab" class="recipe-lab"><div><span class="eyebrow">THE TEST KITCHEN</span><h3>What belongs together?</h3><p>Read the recipe clues below. Ingredients are never consumed, even when an experiment misses.</p></div><div class="pair-inputs">${["First ingredient",
 "Second ingredient"].map((label, j) => `<label>${label}<select name="ingredient-${j}" ${off(!canPlan || owned.length < 2)}>${owned.map((r, i) => `<option value="${r.id}" ${i === j ? "selected" : ""}>${r.name}</option>`).join("")}</select></label>`).join("")}</div><button type="submit" class="primary" ${off(!canPlan || owned.length < 2)}>Try this pairing ✦</button></form><div class="ambition-grid recipe-collection">${REGIONAL_RECIPES.map((r,
 i) => {
      const found = !!(p.recipes & 1 << i), featured = p.featured === i, available = foodAvailable(s, r.food);
      return `<article class="ambition-card ${found ? "discovered" : "undiscovered"}">${foodSVG(r.food, r.toppings)}<small>RECIPE ${String(i + 1).padStart(2,
 "0")} · ${found ? "DISCOVERED" : "FOLLOW THE FLAVOURS"}</small><h4>${found ? r.name : "A recipe waiting to happen"}</h4><p>${r.hint}</p>${found ? `<p>Base price ${money(r.price)} · +$5 local tip at ${r.favourites.map((id) => SPOTS[id].name).join(", ")}.</p><button class="${featured ? "secondary" : "primary"}" data-ambition="feature" data-id="${featured ? -1 : i}" ${off(!canPlan || !available)}>${featured ? "Featured ✓ · Remove" : available ? "Feature this dish" : "Unlock its kitchen station first"}</button>` : ""}</article>`;
    }).join("")}</div><p class="ambition-note">Your featured dish appears every third ordinary order when its food is on your brand menu. Signature dishes, office orders and friends keep their own requests.</p>`;
  }
  if (tab === "districts") {
    const evolved = a.districts.filter((d) => d.level > 0).length;
    html += `<div class="ambition-intro"><span class="eyebrow">LEAVE A PLACE BETTER THAN YOU FOUND IT</span><h3>Your city remembers.</h3><p>Good services grow each neighbourhood through three permanent stages. Claim a completed project to reveal its new scenery, earn a reward and draw more local customers.</p><strong>${evolved} / 32 neighbourhoods growing</strong></div><div class="district-growth-list">${SPOTS.map((spot,
 i) => {
      const d = a.districts[i], rule = DISTRICT_RULES[d.level], ready = A.districtReady(s, i);
      return `<article class="district-growth ${ready ? "ready" : ""}"><div class="growth-seal">${["·", "❧", "⌂", "✦"][d.level]}<small>${d.level}/3</small></div><div><small>${spot.name.toUpperCase()}</small><h4>${DISTRICT_NAMES[d.level]}</h4><p>${DISTRICT_DESCRIPTIONS[d.level]}</p>${A.streetParty(s,
 i) ? '<b class="party-note">Street party today · 25% more customers!</b>' : ""}${rule ? `<div class="growth-targets"><span>${d.served}/${rule.served} plates</span>${rule.quick ? `<span>${d.quick}/${rule.quick} quick</span>` : ""}${rule.perfect ? `<span>${d.perfect}/${rule.perfect} perfect</span>` : ""}<span>${d.days}/${rule.days} different days</span></div>${bar(d.served,
 rule.served)}<button class="primary" data-ambition="district" data-id="${i}" ${off(!ready)}>${ready ? "Celebrate stage " + (d.level + 1) : "Keep cooking here"} · ${money(rule.cash)} + ${rule.xp} XP</button>` : "<b>Fully flourishing. Your weekly party lives here.</b>"}<button class="text-button" data-travel="${i}" ${off(s.phase === "closed" || A.special(s))}>Visit this neighbourhood ↗</button></div></article>`;
    }).join("")}</div>`;
  }
  return `<div class="ambition-book">${html}<footer class="ambition-footer"><span>${esc(s.venture.brand.name)}</span><b>${money(s.cash)} in the dream fund</b></footer>${s.phase === "closed" ? '<button class="secondary" data-action="receipt">Return to today’s receipt & overtime →</button>' : ""}</div>`;
}
export function ambitionHUD(s, el) {
  const f = A.activeFinale(s), e = A.activeEncore(s);
  delete el.dataset.duel;
  if (e) {
    el.innerHTML = `<div class="ambition-live encore-live"><div><small>ENCORE ${e.round} · ${Math.ceil(e.time)}s</small><b>${e.served}/${e.round + 2} served</b></div><div><small>UNBANKED</small><b>${money(e.pot)}</b></div><div><small>DEPARTURES</small><b>${e.lost}/2</b></div></div>`;
    return;
  }
  if (f) {
    const c = s.ambition.cup;
    el.innerHTML = `<div class="ambition-live"><div><small>YOUR SCORE</small><b>${f.score}</b></div><button data-ambition-tab="prix"><small>${CUP_RULES[c.tier].name.toUpperCase()} GRAND PRIX</small><b>${Math.max(0,
 Math.ceil(90 - s.clock))}s</b></button><div><small>${BOSSES[[0, 1, 3][c.tier]].name.toUpperCase()}</small><b>${cupOpponent(c.tier, s.clock,
 s.mode)}</b></div></div>`;
  }
}
export function ambitionReceipt(s) {
  const a = s.ambition, c = a.cup, e = a.encore;
  let html = "";
  if (c.finale) {
    const f = c.finale;
    html += `<div class="prix-result ${f.status === "won" ? "victory" : ""}">${trophy}<div><span class="eyebrow">${CUP_RULES[c.tier].name.toUpperCase()} GRAND PRIX</span><h3>${f.status === "won" ? "The city is cheering for you." : f.status === "draw" ? "A festival dead heat." : "Your next chapter starts here."}</h3><p>${f.score} points · rival ${cupOpponent(c.tier,
 s.clock, s.mode)}</p><b>${f.status === "won" ? `${money(f.reward)} + ${f.xp} XP · ${MODULES[6 + c.tier].name} unlocked` : "Your sales and experience stay yours. A fresh championship starts tomorrow."}</b></div></div>`;
  }
  if (["offer", "won"].includes(e.status)) html += `<article class="encore-offer"><span class="eyebrow">${e.status === "won" ? "RUSH COMPLETE · " + money(e.pot) + " UNBANKED" : "THE GRILL IS STILL WARM"}</span><h3>${e.round === 3 ? "What a finish. Bank it." : "One more rush?"}</h3><p>${e.round === 3 ? "Three encores conquered. Your bonus is ready to bank." : `Serve ${e.round + 3} guests in 30 seconds. Lose two customers or miss the target, and your unbanked bonus is gone. Your normal sales, cash and XP stay yours.`}</p><div class="encore-bonus"><span>Bank now <b>${money(e.pot)}</b></span>${e.round < 3 ? `<span>Win the next rush <b>${money(e.pot + 60 * 2 ** e.round)}</b></span>` : ""}</div><div class="ambition-actions"><button class="secondary" data-ambition="bank">${e.pot ? "Bank " + money(e.pot) : "Call it a day"}</button>${e.round < 3 ? `<button class="primary" data-ambition="encore">Take the ${e.round + 1 === 1 ? "first" : "next"} encore →</button>` : ""}</div><small>8 fresh ingredients arrive for each encore. Continuing to tomorrow banks any completed bonus.</small></article>`;
  if (e.status === "failed") html += `<article class="encore-settled"><b>The encore got away.</b><p>The unbanked bonus is lost. Every normal food sale and XP reward remains yours.</p></article>`;
  if (e.status === "banked" && e.banked) html += `<article class="encore-settled"><b>${money(e.banked)} encore bonus safely banked.</b><p>Your whole day’s work stays in the dream fund.</p></article>`;
  if (!c.finale && A.cupDay(s) < 6) html += `<div class="qualification-receipt"><b>+${c.scores[A.cupDay(s)]} Grand Prix qualifying points today</b><span>${A.qualification(s)} / ${CUP_RULES[c.tier].qualify} this week · day ${A.cupDay(s) + 1}/7</span><button class="text-button" data-ambition-tab="prix">Plan your championship route →</button></div>`;
  return html;
}
