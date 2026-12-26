import { baseCarCommission } from "./characters.js";
import { cash, NAMES, RIVALS } from "./content.js";
import { TOOLS, PARTNERS, SPECIALS, ARCS, arcFor, arcGoal, partyFor, toolUnlocked, specialCar, selectedCar, quoteTotal, rivalIntent, lotTimeAvailable,
 toolEffect, assistanceBonus, committeeEvidence, partySatisfied, storyChecks, specialDeadline, wagerRace, warmLeadInterest } from "./expansion.js";
import { carSVG, portraitSVG } from "./renderer.js";
const button = (id, label, detail = "", disabled = false) => `<button class="business-action" data-business="${id}" ${disabled ? "disabled" : ""}><strong>${label}</strong>${detail ? `<small>${detail}</small>` : ""}</button>`;
const action = (id, label, detail = "", disabled = false) => `<button class="deal-action" data-deal-action="${id}" ${disabled ? "disabled" : ""}>${label}${detail ? `<small>${detail}</small>` : ""}</button>`;
export function businessArt(kind) {
  return `<svg class="business-art" viewBox="0 0 600 140" aria-hidden="true"><defs><pattern id="case-grain" width="16" height="16" patternUnits="userSpaceOnUse"><path d="M0 0h16v16" stroke="#fff2cd" opacity=".08" fill="none"/></pattern></defs><rect width="600" height="140" rx="14" fill="#315c4d"/><rect width="600" height="140" fill="url(#case-grain)"/><circle cx="527" cy="30" r="73" fill="#fff0c015"/>${kind === "kit" ? '<rect x="30" y="26" width="190" height="99" rx="12" fill="#be8a58" stroke="#edcd90" stroke-width="3"/><path d="M92 26V15h65v11M30 65h190" fill="none" stroke="#edcd90" stroke-width="5"/><rect x="48" y="75" width="44" height="36" rx="3" fill="#3b5848"/><rect x="110" y="74" width="27" height="36" rx="3" fill="#f5e3b9"/><circle cx="177" cy="91" r="17" fill="#edc16e"/><path d="M177 80v12l8 4" fill="none" stroke="#715d39" stroke-width="3"/>' : kind === "crew" ? '<path d="M32 120q0-48 38-48t38 48m20 0q0-60 38-60t38 60" fill="#b69c85"/><circle cx="70" cy="47" r="25" fill="#e0b48f"/><circle cx="166" cy="37" r="25" fill="#c99473"/><path d="m56 79 14 17 14-17m68-10 14 17 14-17" fill="#fff1d0"/><path d="M72 96v24m96-34v34" stroke="#e5ab5f" stroke-width="8"/>' : kind === "lot" ? '<path d="m27 92 28-15 32-39h89l39 40 25 14v27H27Z" fill="#dcb988" stroke="#fff1c9" stroke-width="3"/><path d="m94 46-25 31h126l-28-31Z" fill="#4e7e79"/><circle cx="69" cy="116" r="19" fill="#213d34"/><circle cx="191" cy="116" r="19" fill="#213d34"/><path d="M56 51h-22m172-14 20-14" stroke="#f6dc94' +
'" stroke-width="4"/>' : '<rect x="36" y="20" width="174" height="105" rx="8" fill="#f1dba7"/><path d="M36 49h174" stroke="#b48050" stroke-width="2"/><text x="123" y="41" text-anchor="middle" font-family="sans-serif" font-size="15" fill="#4a6149">SUNSET MOTOR SERIAL</text><path d="m63 77 11 10 19-23m-30 40 11 10 19-23M112 77h74m-74 26h49" stroke="#7e9b74" stroke-width="5" fill="none"/>'}<text x="275" y="57" font-family="Georgia,serif" font-style="italic" font-size="25" fill="#fff0c8">${{
 kit: "Pack a personality.", crew: "Friends. With margins.", lot: "One previous story.", story: "Previously, at Sunset…" }[kind]}</text><text x="275" y="85" font-family="sans-serif" font-size="11" fill="#c2d1af">${{
 kit: "THREE SLOTS. QUESTIONABLE ADVANTAGES.", crew: "THE WHITEBOARD HAS FEELINGS.", lot: "THE PAPERWORK HAS A PLOT TWIST.", story: "EIGHT SHIFTS. ONE PUBLIC FINALE." }[kind]}</text></svg>`;
}
export function businessMarkup(s, tab = "kit") {
  const e = s.expansion, q = e.special, story = e.story, v = SPECIALS[q.id], tabs = `<nav class="business-tabs" aria-label="Workday tools">${[["kit",
 "Briefcase"], ["crew", "Crew"], ["lot", "One-off car"], ["story", "This month"]].map(([id, label]) => `<button data-business-tab="${id}" class="${tab === id ? "selected" : ""}" aria-pressed="${tab === id}">${label}</button>`).join("")}</nav>`;
  let body = "";
  if (tab === "kit") body = `<p class="business-intro">Choose up to three tools before your first conversation. Each works once per shift. ${e.kit.locked ? "Case locked for today. Repack tomorrow." : "The clock waits while you pack."}</p>${toolMilestone(s)}<div class="briefcase-slots">${[0,
 1, 2].map((i) => {
    const t = TOOLS.find((t2) => t2.id === e.kit.slots[i]);
    return `<div class="case-slot ${t ? "filled" : ""}"><b>${t?.icon || "＋"}</b><span>${t?.name || "Empty slot"}</span>${t && e.kit.spent.includes(t.id) ? "<em>USED TODAY</em>" : ""}</div>`;
  }).join("")}</div><div class="business-grid">${TOOLS.map((t) => {
    const packed = e.kit.slots.includes(t.id), open = toolUnlocked(s, t);
    return `<article class="tool-card ${packed ? "packed" : ""}"><span class="tool-icon">${t.icon}</span><h3>${t.name}</h3><p>${t.line}</p><blockquote>${t.quip}</blockquote>${button("pack:" + t.id,
 packed ? "✓ Packed · unpack" : open ? "Pack this" : "Unlock at " + t.need + " sales", t.id === "stamp" && !open ? "Or win Employee of the Month" : "",
 !open || e.kit.locked || !!s.dialog || !packed && e.kit.slots.length >= 3)}</article>`;
  }).join("")}</div>`;
  if (tab === "crew") body = `<p class="business-intro">Hand a buyer to Deb to earn a favour. Ask Gary to help close for a share. Intercept a rival’s lead and they remember. After-work choices can prepare tomorrow.</p><div class="crew-cards">${s.rivals.map((r) => `<article class="crew-card"><span class="crew-face">${portraitSVG({
 type: [4, 6, 7][r.id], name: r.id + 4, skin: r.id })}</span><div><h3>${RIVALS[r.id].name}</h3><p>${rivalIntent(s, r)}</p><small>${["Status and high commission. A grudge makes him chase prospects near you.",
 "Repeat buyers and strong fits. Reliable, patient and annoyingly competent.", "Nearest quick sale. Faster negotiations; happy to split your commission."][r.id]}</small><div class="crew-bond">${e.office.bonds[r.id] < 0 ? "⚡ Grudge" : e.office.bonds[r.id] > 0 ? "♡ Friendly" : "○ Professional"} · ${e.office.bonds[r.id]}<span>Favours ${"●".repeat(e.office.favors[r.id])}${"○".repeat(3 - e.office.favors[r.id])}</span></div></div></article>`).join("")}</div>${wagerMarkup(s)}${nightMarkup(s)}<p class="menu-footer">Friendly Deb and Gary add up to six more commitment when helping; Deb’s warm leads start at ${warmLeadInterest(s)}%. At +2 friendship, Chad gives nearby prospects more space. Gary’s assisted sale counts as your car; his cash share helps his commission tie-break. Handed-over buyers count for Deb. Favours cap at three.</p>`;
  if (tab === "lot") body = `<div class="special-display ${q.sold ? "gone" : ""}">${carSVG(specialCar(s))}<span class="special-tag">${q.sold === 1 ? "SOLD BY YOU" : q.sold === 2 ? "CHAD GOT THERE FIRST" : q.offer === 3 ? "OWNER WALKED AWAY" : q.offer ? "READY TO PITCH" : "TRADE-IN OFFER"}</span></div><h3 class="special-name">${v.name}</h3><p class="business-intro">${v.story}</p>${tradeDeadlineMarkup(s)}<div class="special-numbers"><span>Retail<strong>${cash(v.price)}</strong></span><span>Your base commission<strong>${cash(baseCarCommission(s,
 specialCar(s)))}</strong></span><span>Condition<strong>${q.inspected ? q.condition === 0 ? "Clean" : q.repaired ? "Repaired" : "Needs attention" : "Uninspected"}</strong></span></div><div class="special-condition">${q.inspected ? q.repaired ? "✓ Repaired. The service department has removed the punchline." : q.condition === 0 ? v.good : v.bad : "Inspect for 12 shift minutes to reveal the condition. A hidden fault lowers safety, can spoil a demonstration and returns as a complaint."}</div><div class="business-grid">${button("lot:inspect",
 "Inspect the trade-in", "12 min · find out what “character” means", q.inspected || !!q.sold || q.offer === 3 || s.status !== "playing" || !!s.dialog || !lotTimeAvailable(s,
 "inspect"))}${button("lot:fair", "Offer book value", "8 min · owner accepts · dealership pays", q.offer !== 0 || s.status !== "playing" || !!s.dialog || !lotTimeAvailable(s,
 "fair"))}${button("lot:firm", "Try a cheeky lowball", "8 min · 60% accepted · +$250 margin; otherwise owner leaves", q.offer !== 0 || s.status !== "playing" || !!s.dialog || !lotTimeAvailable(s,
 "firm"))}${button("lot:repair", "Send it to service", "25 min · $200 less commission · fixes the fault", !q.inspected || q.condition !== 1 || q.repaired || ![1,
 2].includes(q.offer) || !!q.sold || s.status !== "playing" || !!s.dialog || !lotTimeAvailable(s, "repair"))}${button("lot:reserve", q.hold ? "✓ Deb is holding the keys" : "Ask Deb to hold it",
 "5 min · one Deb favour · keeps Chad away", q.hold || ![1, 2].includes(q.offer) || !!q.sold || !e.office.favors[1] || s.status !== "playing" || !!s.dialog || !lotTimeAvailable(s,
 "reserve"))}${button("lot:pass", "Pass on this one", "2 min · there will be another story tomorrow", q.offer !== 0 || s.status !== "playing" || !!s.dialog || !lotTimeAvailable(s,
 "pass"))}</div><p class="menu-footer">One car, one sale. Accepted trade-ins appear at the delivery bay and in car choices. Trade-in offers close at 3 PM. Chad sells accepted, unreserved stock unless you are already pitching it. Inspection and service protect it while you work. Start offers or inspection early enough to finish before 3 PM; service must finish before 5 PM. Normal stock remains available.</p>`;
  if (tab === "story") {
    const arc = arcFor(s), breadth = story.models.toString(2).split("1").length - 1;
    body = `<span class="eyebrow">MONTH ${s.month} · EPISODE ${story.kind + 1} OF 3</span><h3 class="episode-title">${arc.name}</h3><p class="episode-beat">“${arc.beats[s.day - 1]}”</p><p class="business-intro">${arc.goal}</p><div class="episode-goals"><div><strong>${story.points} / ${arcGoal(s)}</strong><span>${story.kind === 2 ? "Sales & resolved committees" : "Goodwill points"}</span></div>${story.kind === 1 ? `<div><strong>${breadth} / 3</strong><span>Different models sold</span></div>` : ""}<div><strong>${story.finale === 1 ? "✓ Closed" : story.finale === 2 ? "Missed" : s.day === 8 ? s.customers.some((c) => c.id === story.customer && ["browsing",
 "talking"].includes(c.status)) ? "On the floor" : "Missed" : "Shift 8"}</strong><span>Final customer</span></div><div><strong>${cash(arc.prize)}</strong><span>Finale bonus</span></div></div>${storyChecklist(s)}<div class="episode-timeline">${arc.beats.map((b,
 i) => `<div class="${i + 1 === s.day ? "today" : i + 1 < s.day ? "past" : ""}"><b>${i + 1}</b><span>${i + 1 === s.day ? b : i === 7 ? "The finale" : i + 1 < s.day ? "In the rear-view mirror" : "Next shift"}</span></div>`).join("")}</div>${story.settled ? `<div class="episode-outcome"><h3>${story.reward ? "The episode is yours." : "A spectacularly mixed ending."}</h3><p>${story.reward ? cash(story.reward) + " paid once. Title earned: " + arc.honour : "No finale bonus: " + storyChecks(s).filter((c) => !c.done).map((c) => c.label).join("; ") + ". The next month is a new story; your career carries on."}</p></div>` : ""}<p class="menu-footer">Goodwill needs a suitable, sound car within the original budget, without premium air. Transparency also requires no sales theatre and subtracts a point for pressure. Fleet also credits genuinely useful extras on suitable deals. Repairs also count. Fleet needs three models; Chad’s finale also requires beating his monthly sales (commission breaks ties). Only actual sales count as cars. Episodes rotate with gradually higher goals.</p>${story.history.length ? `<div class="episode-history"><h3>Your questionable honours</h3>${story.history.map((h) => `<p>${h.won ? "★" : "○"} Month ${h.month} · ${h.won ? ARCS[h.kind].honour : ARCS[h.kind].name + " · survived"}</p>`).join("")}<small>Happiness remains 42/100. The title is not a treatment.</small></div>` : ""}`;
  }
  return tabs + businessArt(tab) + body;
}
export function nightMarkup(s) {
  const o = s.expansion.office;
  if (s.status !== "report") return `<p class="crew-note">${o.referral ? "Deb has a warm referral for tomorrow. " : ""}${o.wager ? "Your $200 wager is live. Beat Chad’s daily sales for a $400 payout." : "Pick one after-work move once the shift ends."}</p>`;
  return `<section class="office-night"><span class="eyebrow">ONE AFTER-WORK MOVE · OPTIONAL</span><h3>Put something on tomorrow’s tab.</h3>${o.night ? `<p>${{
 deb: "Deb: “Coffee and a warm referral. Don’t make me regret knowing you.”", gary: "Gary: “That drink bought a favour. We are a very liquid friendship.”",
 wager: "Chad: “$200 says I outsell you tomorrow.” Beat his daily sales for $400 back.", reconcile: "Chad accepts the apology. His handshake is 40% less competitive." }[o.night]}</p>` : `<div class="business-grid">${button("night:deb",
 "Coffee with Deb", "$75 · +1 friendship, one favour + tomorrow’s warmer lead", s.wallet < 75)}${button("night:gary", "Gary’s next round", "$50 · +1 friendship and one favour · stronger, cheaper assistance",
 s.wallet < 50 || o.favors[2] === 3 && o.bonds[2] === 3)}${button("night:wager", "Bet against Chad", "$200 stake · beat his sales next shift for $400",
 s.wallet < 200)}${button("night:reconcile", "Deflate Chad’s grudge", "Free · +1 friendship · at +2 he gives nearby leads space", o.bonds[0] === 3)}</div>`}${o.wagerResult ? `<small>Last wager: ${o.wagerResult === 400 ? "won · $400 included in earnings" : "lost · Chad has been asked to stop counting the money aloud"}.</small>` : ""}</section>`;
}
export function committeeMarkup(s, c, expanded = true) {
  const p = partyFor(s, c);
  if (!p) return "";
  const partner = PARTNERS[p.role];
  return `<details ${expanded ? "open" : ""} class="buying-committee ${p.resolved ? "resolved" : ""}" aria-label="Buying committee"><summary><span class="companion-portrait">${portraitSVG({
 type: [1, 6, 5, 4][p.role], name: c.name + 1, skin: (c.skin + 1) % 5 }, p.resolved ? "keen" : "wary")}</span><strong>${partner.name} <em>${p.resolved ? "✓ On board" : p.counter ? "Counteroffer" : "Has a say"}</em></strong><span class="committee-chevron">▾</span></summary><div class="committee-detail"><p>${p.resolved ? "“That settles my concern. Now stop adding things.”" : p.counter ? partner.counter : p.revealed ? partner.request : partner.line}</p>${p.revealed && !p.resolved ? `<small class="committee-evidence ${partySatisfied(s,
 c) ? "ready" : ""}">${committeeEvidence(s, c)}</small>` : ""}<div>${!p.revealed ? action("committee:ask", "Ask what matters", "4 min") : !p.resolved && !p.tried && s.dialog.car >= 0 ? action("committee:prove",
 "Demonstrate the answer", partySatisfied(s, c) ? "8 min · meets the concern · +10 commitment" : "8 min · does not meet concern · −5 commitment") : ""}</div></div></details>`;
}
export function dealToolsMarkup(s, c) {
  const d = s.dialog, x = s.expansion.deal;
  if (!x || ["result", "return", "drive", "manager"].includes(d.stage)) return "";
  const tools = TOOLS.filter((t) => s.expansion.kit.slots.includes(t.id));
  return `<details class="deal-tools"><summary>▣ Your briefcase & connections <span>${s.expansion.kit.slots.length - s.expansion.kit.spent.length} tools left</span></summary><div class="deal-tools-grid">${tools.map((t) => action("tool:" + t.id,
 t.icon + " " + t.name, s.expansion.kit.spent.includes(t.id) ? "Used today · restocked next shift" : toolPreview(s, c, t), d.car < 0 || s.expansion.kit.spent.includes(t.id) || t.id === "stamp" && !s.expansion.office.favors[2])).join("")}${action("crew:gary",
 "Call in Gary", `7 min · +${assistanceBonus(s, "gary")} commitment · ${s.expansion.office.favors[2] ? 15 : 25}% commission share`, d.car < 0 || !!x.assist)}${action("crew:deb",
 "Ask Deb for evidence", `8 min · +${assistanceBonus(s, "deb")} · one favour · answers safety/mechanic concern`, d.car < 0 || !s.expansion.office.favors[1] || x.evidence)}${action("crew:handoff",
 "Hand this buyer to Deb", "4 min · earn one favour; the sale will be hers", !!s.rivals[1].target || s.expansion.office.favors[1] >= 3 || !!c.memory)}${x.special ? action("special:demo",
 "Show the one-off feature", "8 min · +14 if sound/repaired; −8 if faulty", x.demonstrated) : ""}</div></details>${["pitch", "objection", "extras"].includes(d.stage) ? `<div class="deal-shortcuts">${action("early-close",
 "Ask for the sale now", `${Math.round(c.commitment)}% commitment · 8 min · skip remaining pitches`, c.commitment < 55 || x.early)}${["pitch",
 "objection"].includes(d.stage) ? action("switch-car", "Try a different car", "5 min · once per customer", x.switched) : ""}</div>` : ""}`;
}
export function expansionRecap(s) {
  const e = s.expansion, st = e.story;
  return `${st.reward ? `<div class="story-honour"><span>★ ${cash(st.reward)} FINALE BONUS</span><strong>${arcFor(s).honour}</strong><p>${["The small print is legible. Gary has called this a hostile working environment.",
 "Your invoice reached the procurement committee. Deb says it has a better career than Gary.", "Chad’s billboard now reads “Near-record attempt”. The printer charged by the excuse."][st.kind]}</p><small>Your business card grew. Happiness remains 42/100.</small></div>` : ""}<section class="expansion-recap"><button data-open-business="story"><strong>${arcFor(s).name}</strong><span>${st.points}/${arcGoal(s)} progress${st.settled ? " · " + (st.reward ? cash(st.reward) + " finale bonus" : "episode complete") : " · finale on shift 8"} ↗</span></button>${e.special.sold === 1 ? `<p>✦ You found a home for ${SPECIALS[e.special.id].name}.</p>` : ""}${e.office.wagerResult ? `<p>${e.office.wagerResult === 400 ? "★ $400 wager payout included. Chad requests a recount." : "Chad won the wager. He calls it passive income."}</p>` : ""}</section>`;
}
function toolMilestone(s) {
  const next = TOOLS.find((t) => !toolUnlocked(s, t));
  return `<p class="tool-milestone">${next ? `Next: ${next.icon} ${next.name} · ${Math.max(0, next.need - s.totalSales)} more career sales${next.id === "stamp" ? " or an Employee of the Month award" : ""}.` : "All six tools unlocked. Three slots. An entire personality disorder."}</p>`;
}
export function toolPreview(s, c, t) {
  const n = toolEffect(s, c, t.id);
  return `${n < 0 ? "⚠ Poor match" : n >= 14 ? "★ Strong match" : "Useful here"} · ${n > 0 ? "+" : ""}${n} commitment · ${t.minutes} min${t.id === "mats" ? " · $90 commission" : t.id === "calculator" ? " · reveals concern" : t.id === "warranty" ? " · settles mechanic" : t.id === "stamp" ? " · one Gary favour" : ""}${["watch",
 "photo", "stamp"].includes(t.id) ? " · sales theatre" : ""}`;
}
function tradeDeadlineMarkup(s) {
  const q = s.expansion.special;
  if (q.sold || q.offer === 3) return "";
  return `<div class="trade-deadline ${!q.hold && specialDeadline(s) <= 30 ? "urgent" : ""}"><strong>${q.hold ? "✓ Deb has your keys" : s.expansion.deal?.special ? "✓ Reserved for this conversation" : specialDeadline(s) + " shift min until 3 PM"}</strong><span>${q.hold ? "“Chad can look. He cannot touch.”" : q.offer ? "Pitch it or spend a Deb favour to reserve it." : lotTimeAvailable(s,
 "fair") ? "Agree a deal before the owner leaves." : "Not enough time for an 8-minute offer. Another trade-in arrives tomorrow."}</span></div>`;
}
function storyChecklist(s) {
  const st = s.expansion.story, c = s.status === "playing" && s.time < 210 ? s.customers.find((c2) => c2.id === st.customer && c2.status === "browsing") : null;
  return `<div class="story-checklist">${storyChecks(s).map((g) => `<p class="${g.done ? "done" : ""}"><b>${g.done ? "✓" : "○"}</b><span>${g.label}</span></p>`).join("")}${c ? `<button class="primary" data-customer="${c.id}">Meet the final buyer ↗</button>` : s.day < 8 ? "<small>Goodwill warms their opening commitment. Their appointment includes 45 shift minutes of coffee protection.</small>" : ""}</div>`;
}
export function wagerMarkup(s) {
  if (!s.expansion.office.wager) return "";
  const race = wagerRace(s);
  return `<div class="wager-race"><span>CHAD’S $200 CHALLENGE</span><strong>You ${race.you} : ${race.chad} Chad</strong><p>${race.you > race.chad ? "“This is a statistically inconvenient afternoon.” — Chad" : race.you === race.chad ? "Tied. One more sale could buy $400 worth of smugness." : "Chad is ahead. His finger guns are now fully automatic."}</p><small>Beat his daily car count for $400. Ties do not win.</small></div>`;
}
