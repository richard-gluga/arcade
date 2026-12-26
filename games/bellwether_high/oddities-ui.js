import * as o from "./oddities.js";
const b = (label, id, choice = "", disabled = false) => `<button class="action" data-action="odd-do" data-id="${id}" data-choice="${choice}" ${disabled ? "disabled" : ""}>${label}</button>`;
const walk = (s, id, label = "Walk there") => o.oddSpots(s).some((p) => p.odd === id) ? `<button class="action" data-action="odd-route" data-id="${id}">${label} ↗</button>` : "";
export const link = () => '<button class="action" data-action="open" data-id="oddities">Unexpected affairs · goose court, paper you & a tiny city</button>';
const lamps = (s) => `<p class="notice" aria-live="polite">Tram lamps: ${[0, 1, 2].map((i) => `${i + 1}: ${s.oddities.city.relays & 1 << i ? "ON" : "OFF"}`).join(" · ")}<br>Target: 1 ON · 2 OFF · 3 ON</p>`;
function caseNotes(s) {
  return o.EVIDENCE.map((p, i) => `<article class="card"><h3>${p.name}${s.oddities.court.evidence & 1 << i ? " ✓" : ""}</h3><p>${s.oddities.court.evidence & 1 << i ? p.text : ["East of the fountain, beside the science path.",
 "South of the goose, on the path toward the bus stop.", "Beside the path west of the gym entrance."][i]}</p>${walk(s, p.id)}</article>`).join("");
}
export function object(s, id) {
  const { court: q, copy: c, city: t } = s.oddities;
  let html = "";
  const e = o.EVIDENCE.find((p) => p.id === id);
  if (e) {
    const i = o.EVIDENCE.indexOf(e);
    html = `<p class="lede">${e.name}</p>${q.evidence & 1 << i ? `<p>${e.text}</p>` : b("Record the evidence", id)}${walk(s, "court", "Return to court")}`;
  }
  if (id === "court") html = `<p class="lede">The People v. A Student Who Was Just Walking</p><p>A goose has charged you with loitering in its future parking space. The jury is three pigeons in one coat. No fines, no deadline, and you can retry every question.</p>${q.verdict ? `<p class="notice">${q.verdict === 1 ? "Judge Honk now runs a pedestrian crossing patrol." : "The bench now hosts the picnic conciliation service."} Your lifetime local bus pass is active. Campus ↔ Old Town rides are free.</p>` : q.evidence !== 7 ? "<p>Find all three clues around the courtyard before the hearing.</p>" + caseNotes(s) : q.round < 3 ? `<h3>Hearing ${q.round + 1}/3</h3><p>${o.HEARING[q.round].question}</p><p>3 minutes · 1 energy per argument. Evidence stays in your case notes.</p>${o.HEARING[q.round].options.map((label,
 i) => b(label, "plead", i)).join("")}<details><summary>Read collected evidence</summary>${o.EVIDENCE.map((e2) => `<p>${e2.text}</p>`).join("")}</details>` : `<p>The case is dismissed. What should the court do with its free time?</p><p>10 minutes · 2 energy · 120 school spirit and a permanent bus pass.</p>${b("Start a pedestrian crossing patrol",
 "verdict", 1)}${b("Open a picnic conciliation service", "verdict", 2)}`}`;
  if (id === "copier") html = `<p class="lede">The forbidden button says “COPY / PASTE PERSONALITY”.</p>${c.phase === 0 ? `<p>A note reads: “One extracurricular per duplicate. No exam impersonation. Paper people have feelings.” Printing takes 10 minutes and 5 energy.</p>${b("Print a curious double · library visit",
 "print", 1)}${b("Print a creative double · art visit", "print", 2)}` : c.phase === 1 ? c.day !== s.day ? `<p>Your double became a worksheet overnight. Their plans are still saved. Reprint the same person to continue; nothing is lost.</p>${b("Reprint your double · 10 min / 5 energy",
 "print", c.task)}` : `<p>Your double is heading ${o.copyDestination(s).name}. Meet them ${o.copyReady(s) ? "now" : `in ${Math.ceil(c.minute + 30 - s.minute)} game minutes`}. Close this panel to let time pass, or do something else. They will wait until bedtime.</p>${walk(s,
 "double", "Meet your double")}` : c.phase === 2 ? `<p>“I want a life of my own,” your double says. “Also, please stop calling me toner waste.” How will you help?</p>${b("Help them become an origami artist",
 "release", 1)}${b("Make room for an equal study buddy", "release", 2)}` : `<p>Your double has found their own rhythm. Visit their corner in your apartment for a daily ${c.ending === 1 ? "origami" : "study"} session.</p>`}`;
  if (id === "double") html = `<p class="lede">“What if I am only good at copying?”</p><p>Your double’s first ${c.task === 1 ? "library reading" : "art class"} did not go to plan. They need a friend, not a better toner cartridge. Spend 15 minutes and 4 energy together.</p>${b("Let them make their own mistakes",
 "meet", 1)}${b("Ask the double to give YOU advice", "meet", 2)}`;
  if (id === "paperhome") html = `<p class="lede">${c.ending === 1 ? "A tiny paper bird has sent an enormous idea." : "Your paper study buddy has sharpened two pencils."}</p><p>25 minutes · 5 energy · +3 ${c.ending === 1 ? "creativity" : "knowledge"} · +8 mood. Once per day.</p>${b(c.lastPractice === s.day ? "Tomorrow’s session is already pencilled in" : "Spend a little time together",
 "practice", "", c.lastPractice === s.day)}`;
  if (id === "hatch") html = `<p class="lede">“PLEASE DO NOT SHAKE THE MUNICIPALITY.”</p><p>A tiny hatch beside the vending machine has a doorbell and an unusually ambitious planning application. You can return at any time through the southwest chute. Your belongings stay with you.</p>${b(t.visited ? "Visit Crumborough again" : "Ring the tiny doorbell",
 "enter")}`;
  if (id === "exit") html = '<p class="lede">The return chute promises normal proportions and only moderate existential confusion.</p>' + b("Return to campus",
 "exit");
  if (id === "mayor") html = `<p class="lede">“Welcome to Crumborough. We have three districts and one enormous electrical problem.”</p>${!t.powered ? `<p>Walk to the bakery, museum and paperclip works. Each lever flips different lamps. The tram needs <strong>ON · OFF · ON</strong>. Levers are free to retry.</p>${lamps(s)}${b("Start the paperclip tram",
 "power")}` : !t.charter ? `<p>The tram works! There is room for one community project in the square.</p>${b("Plant a sardine-tin roof garden",
 "charter", 1)}${b("Build a matchbox concert hall", "charter", 2)}` : `<p>${t.charter === 1 ? "The roof garden is growing." : "The matchbox band is rehearsing."} The town has a daily errand for its tallest neighbour.</p>${delivery(s)}${b("Deliver today’s parcel · 15 min / 3 energy",
 "deliver", "", t.parcelDay !== s.day || t.lastDelivery === s.day)}`}`;
  if (id.startsWith("relay")) {
    const i = o.RELAYS.findIndex((p) => p.id === id), r = o.RELAYS[i];
    if (r) html = `<p class="lede">${r.name}</p><p>${r.hint} The diagram uses words and numbers as well as coloured lights.</p>${lamps(s)}${!t.powered ? b("Pull this lever",
 "relay", i) : "<p>The tram is running; its relays are locked safely in place.</p>"}${t.charter ? delivery(s) + b("Collect today’s parcel", "parcel",
 i, i !== o.errand(s) || t.parcelDay === s.day || t.lastDelivery === s.day) : ""}`;
  }
  return html + link();
}
function delivery(s) {
  const t = s.oddities.city, r = o.RELAYS[o.errand(s)];
  return `<p class="notice">${t.lastDelivery === s.day ? "Today’s delivery is done. Return tomorrow for another." : t.parcelDay === s.day ? "Parcel collected. Bring it to Mayor Bottlecap at the tram station." : `Today: collect ${r.parcel} at the ${r.name.replace(" relay",
 "")}, then bring it to Mayor Bottlecap. Reward: $8, 12 spirit, 10 mood. Overnight parcels are returned automatically.`}</p>`;
}
export function journal(s) {
  const { court: q, copy: c, city: t } = s.oddities;
  return `<p class="lede">Three extremely unofficial extracurriculars.</p><p>Walk up to each object and press E or tap Interact. This notebook keeps your progress; there are no quest deadlines.</p><div class="grid"><article class="card"><span class="tag">THE PEOPLE v. HONK</span><h3>Goose traffic court</h3><p>${q.verdict ? "Case closed. Your lifetime local bus pass is active." : `${[0,
 1, 2].filter((i) => q.evidence & 1 << i).length}/3 evidence · ${q.round}/3 arguments heard. Find the tiny court east of the courtyard goose.`}</p>${walk(s,
 "court", "Visit the court")}</article><article class="card"><span class="tag">A COPY WITH ORIGINAL IDEAS</span><h3>Your photocopied double</h3><p>${c.phase === 0 ? "Find the forbidden copier inside the Science Wing." : c.phase === 1 ? c.day !== s.day ? "Reprint your double at the Science Wing to resume." : `Meet your double ${o.copyDestination(s).name} ${o.copyReady(s) ? "now" : `in ${Math.ceil(c.minute + 30 - s.minute)} game minutes`}.` : c.phase === 2 ? "Return to the copier to help your double choose their future." : "Visit your apartment for a daily session with your paper friend."}</p>${walk(s,
 "copier", "Visit the copier")}${walk(s, "double", "Meet your double")}${walk(s, "paperhome", "Visit your paper friend")}</article><article class="card"><span class="tag">SMALL CITY, LARGE PROBLEMS</span><h3>Crumborough</h3><p>${t.charter ? "An honorary citizen, full-sized." : t.powered ? "The tram runs again. Help the mayor choose a community project." : t.visited ? "Restore the tram: district levers must light lamps ON · OFF · ON." : "A hatch beside the vending machine east of the gym has a surprisingly tiny doorbell."}</p>${walk(s,
 "hatch", "Find the hatch")}${s.room === "crumborough" ? localMap(s) : ""}${t.charter ? delivery(s) : ""}</article></div>${q.verdict ? "" : `<h3>Goose court case notes</h3><div class="grid">${caseNotes(s)}</div>`}`;
}
export const localMap = (s) => o.oddSpots(s).map((p) => walk(s, p.odd, p.name)).join("");
