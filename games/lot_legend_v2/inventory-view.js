import { CARS, cash } from "./content.js";
import { lineupFor, tomorrowDelivery, featuredBonus } from "./inventory.js";
import { baseCarCommission } from "./characters.js";
import { carSVG } from "./renderer.js";
const strengths = (car) => Object.entries(car.stats).sort((a, b) => b[1] - a[1]).slice(0, 2).map(([key, n]) => `${key} ${n}/5`).join(" · ");
export function inventoryMarkup(s) {
  const current = lineupFor(s), next = tomorrowDelivery(s), changed = next?.lineup.filter((id) => !current.includes(id)).length ?? 0;
  return `<div class="delivery-banner"><span class="eyebrow">THE TRANSPORTER HAS LEFT THE CHAT</span><h3>New shift. New metal.</h3><p>Six models per shift, drawn from eighteen. Deliveries arrive at 9 AM; stock stays put until someone sells it. Unsold cars rotate back through the warehouse.</p><strong>${s.daily.stock.reduce((n, v) => n + v, 0)} cars left today · ${changed} different models tomorrow</strong></div><h3 class="section-heading">On the lot today</h3><div class="inventory-grid">${current.map((id) => {
    const c = CARS[id], count = s.daily.stock[id], reserved = s.dialog?.car === id && !s.expansion.deal.special && !["result", "return"].includes(s.dialog.stage);
    return `<article class="inventory-card ${count ? "" : "stock-empty"}" data-stock="${c.id}"><div class="stock-art">${carSVG(c)}<span>${count ? count + " IN STOCK" : "SOLD OUT"}</span></div><h3>${c.name}</h3><small>${c.type}</small><p>${c.tag}</p><strong>${cash(c.price)} <span>+${cash(baseCarCommission(s, c) + featuredBonus(s, id))} commission</span></strong><small>${strengths(c)}</small>${featuredBonus(s, id) ? '<b class="stock-featured">Boss’s pick · $200 bonus included</b>' : ""}${reserved ? '<b class="stock-reserved">One held for your current deal</b>' : ""}</article>`;
  }).join("")}</div>${next ? `<h3 class="section-heading">Tomorrow’s delivery · ${changed} new temptations</h3><p class="menu-footer">Compare prices before arranging a follow-up. Your customer remembers the old offer, but returning customers choose from the new lot. The one-off trade-in has its own offer and deadline.</p><div class="delivery-list">${next.lineup.map((id) => {
    const c = CARS[id], old = current[id % 6];
    return `<article data-delivery="${c.id}">${carSVG(c)}<div><strong>${c.name} <span>${current.includes(id) ? "RESTOCK" : "INCOMING"}</span></strong><small>${cash(c.price)} · ${next.stock[id]} arriving · ${strengths(c)}</small>${old !== id ? `<small>Replaces ${CARS[old].name}</small>` : ""}</div></article>`;
  }).join("")}</div>` : '<p class="menu-footer">The final shipment of your career. Gary has accidentally ordered a farewell balloon.</p>'}`;
}
