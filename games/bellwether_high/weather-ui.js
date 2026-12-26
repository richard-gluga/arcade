import { ZONES } from "./saga-content.js";
import { CONDITIONS, weather, forecast, encounters, available, SURPRISES, rainbow, meteors } from "./weather.js";
import { reason } from "./surprises.js";
import { place } from "./world.js";
import { clock, date } from "./core.js";
import { icon, esc } from "./ui.js";
const route = (id) => `<button class="action" data-action="route" data-id="${id}">Find ${esc(place(id).name)} ↗</button>`;
export function local(s) {
  const e = available(s).find((e2) => s.room === e2.place || !s.room && Math.hypot(s.x - place(e2.place).x, s.y - place(e2.place).y) < 120);
  return e ? `<div class="notice"><b>${e.name}</b><p>Something unexpected is happening here.</p><button class="action" data-action="open" data-id="weather">Join this little surprise ↗</button></div>` : "";
}
export function brief(s) {
  const now = CONDITIONS[weather(s)];
  return `<div class="weather-brief">${icon(now.icon)}<span><b>${now.name}</b><br><small>${forecast(s).map((f) => `${f.period}: ${CONDITIONS[f.type].name.toLowerCase()}`).join(" · ")}</small></span></div>`;
}
export function kitCard(s) {
  return `<article class="card"><span class="tag">PACK FOR ANYTHING</span><h3>${s.atmosphere.kit ? "All-weather kit packed ✓" : "A little preparation · $18"}</h3><p>Reusable umbrella, scarf and water bottle. Prevents the extra outdoor energy, hunger and mood costs of weather. Yours for the whole school year and beyond.</p>${s.atmosphere.kit ? "" : s.room === "shop" ? `<button class="action" data-action="weather-kit" ${s.cash < 18 ? "disabled" : ""}>Buy the all-weather kit · $18</button>` : route("shop")}</article>`;
}
export function view(s) {
  const current = CONDITIONS[weather(s)], a = s.atmosphere;
  const cards = encounters(s).filter((e) => s.minute >= e.start).map((e) => {
    const expired = s.minute > e.end, done = e.choice > 0;
    return `<article class="card ${done ? "complete" : ""}"><span class="tag">${e.choice === 3 ? "LEFT FOR ANOTHER STUDENT" : done ? "A MOMENT TO KEEP" : expired ? "THE MOMENT HAS PASSED" : "HAPPENING TODAY"} · ${clock(e.start)}–${clock(e.end)}</span><h3>${e.name}${done ? " ✓" : ""}</h3><p>${e.intro}</p><small>${esc(place(e.place).name)}</small>${!done && !expired ? `<div class="weather-options">${e.options.map((o,
 i) => {
      const why = reason(s, e, i + 1);
      return `<div><button class="action" data-action="surprise" data-id="${e.slot}" data-choice="${i + 1}" ${why ? "disabled" : ""}>${o.label}</button><small>${o.time} min · ${o.energy} energy${o.cash ? ` · $${o.cash}` : ""}${o.item ? ` · 1 ${o.item}` : ""} · ${Object.entries(o.rewards).map(([k,
 v]) => `+${v} ${k === "merit" ? "spirit" : k}`).join(", ")}${o.give ? ` · +${o.amount} ${o.give}` : ""}${o.boost ? " · 90 min second wind" : ""}${why ? `<br>${esc(why)}` : ""}</small></div>`;
    }).join("")}</div><div class="row">${route(e.place)}<button class="action" data-action="surprise" data-id="${e.slot}" data-choice="3">Let this one pass</button></div>` : ""}</article>`;
  });
  return `${brief(s)}<p class="lede">${current.note}</p>${s.room && !ZONES[s.room]?.outdoor ? '<p class="notice">You are sheltered indoors. Weather has no extra effect on your needs here.</p>' : ""}${a.boostUntil > s.minute && a.day === s.day ? `<p class="notice">Second wind · 15% faster walking until ${clock(a.boostUntil)}.</p>` : ""}${rainbow(s) ? '<p class="notice">A rainbow is stretching over campus. The sky has decided to show off.</p>' : ""}${meteors(s) ? '<p class="notice">Keep an eye on the clear sky tonight. A few meteors are passing through.</p>' : ""}<div class="forecast-grid">${[0,
 1, 2].filter((n) => s.day + n <= 9999).map((n) => `<article class="card"><span class="tag">${n === 0 ? "TODAY" : n === 1 ? "TOMORROW" : `${date({
 ...s, day: s.day + n }).season.toUpperCase()} ${date({ ...s, day: s.day + n }).day}`}</span>${forecast(s, s.day + n).map((f) => `<div class="forecast-period">${icon(CONDITIONS[f.type].icon)}<span><small>${f.period}</small><b>${CONDITIONS[f.type].name}</b></span></div>`).join("")}</article>`).join("")}</div><p class="notice">Forecast changes at noon and 6 pm. Rain, snow or a storm at any point today waters the garden overnight. The weather kit prevents extra outdoor costs; it does not change the sky.</p>${kitCard(s)}<h3>Little surprises</h3><p>Campus word travels at 10:30 am and 4:30 pm. Some days stay quiet. Encounters last until 10:30 pm, are optional, and never cost you anything unless you choose to join in.</p><div class="grid">${cards.join("") || '<p class="notice">Nothing to report yet. Leave a little room in your day.</p>'}</div><h3>A scrapbook of the unexpected · ${a.memories.length} / ${Object.keys(SURPRISES).length}</h3><p>${a.helped} little adventures joined.</p><div class="surprise-memories">${a.memories.map((id) => `<span class="pill">${SURPRISES[id].name}</span>`).join("") || "<small>Your first unexpected adventure will go here.</small>"}</div>`;
}
