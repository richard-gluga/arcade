import { CLOTHES, SLOTS, SHOP_SPOTS, clothing, previewLook } from "./clothing.js";
import { person } from "./characters.js";
import { rect, ellipse, gradient } from "./paint.js";
import { esc } from "./ui.js";
export function wardrobeView(s, { shop = null, slot = "outfit", selected = s.wardrobe[slot], mode = "owned", direction = "down" } = {}) {
  const p = clothing(selected), owned = selected === "none" || s.wardrobe.owned.includes(selected), worn = s.wardrobe[slot] === selected, stock = shop && mode === "shop";
  const items = CLOTHES.filter((p2) => p2.slot === slot && (stock ? p2.shop === shop : s.wardrobe.owned.includes(p2.id)));
  if (slot !== "outfit" && !stock) items.unshift({ id: "none", name: "No " + SLOTS[slot].toLowerCase(), slot });
  return `<p class="lede">${shop ? esc(SHOP_SPOTS[shop].text) : "A place for everything you feel like being today."}</p><div class="fitting-preview" tabindex="-1" role="group" aria-labelledby="fitting-name"><canvas id="outfit-preview" width="480" height="300" aria-label="Preview of your selected outfit and accessories"></canvas><div class="fitting-detail"><span class="tag">${worn ? "CURRENTLY WEARING" : "PREVIEW · NOT WORN YET"}</span><h3 id="fitting-name">${esc(p?.name || "Put this accessory away")}</h3><p>Mix outfits, headwear, glasses, neckwear and bags. Changing is free.</p><button class="action" data-action="clothes-turn">Turn around <span>${{
 down: "Front", left: "Left", up: "Back", right: "Right" }[direction]} ↻</span></button>${owned ? `<button class="primary" data-action="clothes-wear" data-id="${selected}" ${worn ? "disabled" : ""}>${worn ? "Wearing this" : selected === "none" ? "Remove accessory" : "Wear this"} <span>✓</span></button>` : `<button class="primary" data-action="clothes-buy" data-id="${selected}" ${!shop || p?.shop !== shop || s.cash < p.price ? "disabled" : ""}>Buy · $${p?.price} <span>${s.cash < (p?.price || 0) ? "Need $" + (p.price - s.cash) + " more" : "Keep forever"}</span></button><small>Buying adds it to your wardrobe. Wear it when you choose.</small>`}</div></div>${shop ? `<nav class="tabs" aria-label="Clothing collection">${[["shop",
 "Shop stock"], ["owned", "My wardrobe"]].map(([id, name]) => `<button class="tab ${mode === id ? "selected" : ""}" data-action="clothes-mode" data-id="${id}" aria-pressed="${mode === id}">${name}</button>`).join("")}</nav>` : ""}<nav class="tabs clothing-tabs" aria-label="Clothing categories">${Object.entries(SLOTS).map(([id,
 name]) => `<button class="tab ${slot === id ? "selected" : ""}" data-action="clothes-slot" data-id="${id}" aria-pressed="${slot === id}">${name}</button>`).join("")}</nav><div class="clothing-grid">${items.map((item) => `<button class="clothing-card ${selected === item.id ? "selected" : ""}" data-action="clothes-preview" data-id="${item.id}" aria-pressed="${selected === item.id}"><canvas width="120" height="140" data-clothing-thumb="${item.id}" aria-hidden="true"></canvas><strong>${esc(item.name)}</strong><small>${s.wardrobe[slot] === item.id ? "Wearing ✓" : s.wardrobe.owned.includes(item.id) || item.id === "none" ? "Owned · free to wear" : "$" + item.price}</small></button>`).join("")}</div><p class="notice">${stock ? "Try as many looks as you like. A preview never spends money or changes your saved outfit." : "Everything here is already yours. Your clothes and accessories stay with your story."} Clothes are cosmetic; your skills and friendships stay the same.</p><div class="row"><button class="action" data-action="clothes-route" data-id="threads">Find Second Bell Threads</button><button class="action" data-action="clothes-route" data-id="boutique">Find Lantern Label</button></div>`;
}
export function drawWardrobe(root, s, view) {
  const paint = (canvas, id, large) => {
    if (!canvas) return;
    const c = canvas.getContext("2d"), w = canvas.width, h = canvas.height;
    c.clearRect(0, 0, w, h);
    rect(c, 0, 0, w, h, gradient(c, 0, 0, w, h, "#e8dfcd", "#b8cdc0"), large ? 20 : 12);
    if (large) {
      rect(c, 45, 18, w - 90, h - 40, null, 25, "#f9f0db", 3);
      ellipse(c, w / 2, h - 20, 65, 12, "#547b6d22");
    }
    person(c, w / 2, h - 18, previewLook(s, view.slot, id), 0, view.direction, large ? 4.1 : 2.1);
  };
  paint(root.querySelector("#outfit-preview"), view.selected, true);
  for (const canvas of root.querySelectorAll("[data-clothing-thumb]")) paint(canvas, canvas.dataset.clothingThumb, false);
}
