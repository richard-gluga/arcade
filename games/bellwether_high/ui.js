import * as directionUI from "./direction-ui.js";
import * as oddUI from "./oddities-ui.js";
import * as curioUI from "./curios-ui.js";
import * as sagaUI from "./saga-ui.js";
import * as weatherUI from "./weather-ui.js";
import * as fieldUI from "./exploration-ui.js";
import { AREAS } from "./exploration.js";
import { drawExploration } from "./exploration-art.js";
import * as cityUI from "./leisure-ui.js";
import { termFestivals } from "./leisure.js";
import { drawCampus } from "./campus-art.js";
import { drawCity } from "./leisure-art.js";
import * as schoolUI from "./campus-ui.js";
import { memory } from "./campus.js";
import { CAST, ITEMS, PROJECTS, LESSONS, EVENTS, GOSSIP, DAYS, REQUESTS } from "./content.js";
import { date, clock, weather, projectProgress, readyProject, friendCount, request, totals, talkReason } from "./core.js";
import { WORLD, BUILDINGS, PLACES, TREES, place, mapPlaces } from "./world.js";
import { tree } from "./environment.js";
import { portrait } from "./art.js";
const paths = { storm: "M5 13a4 4 0 0 1 0-8 7 7 0 0 1 13-1 4 4 0 0 1 1 9M13 11l-5 7h5l-2 5 7-9h-5", wind: "M2 8h13c6 0 4-7 0-5M2 12h17c5 0 5 7 0 7M2 16h8c4 0 3 5 0 4",
 fog: "M5 10a4 4 0 0 1 0-6 7 7 0 0 1 13 0 4 4 0 0 1 1 6M2 14h20M4 18h16M7 22h10", heat: "M9 3v12a4 4 0 1 0 6 0V3a3 3 0 0 0-6 0M12 8v11M2 6h3m14 0h3M3 2l2 2m14 0 2-2",
 moon: "M20 14A9 9 0 0 1 10 3a9 9 0 1 0 10 11Z", school: "M3 10 12 3l9 7M5 10v11h14V10M9 21v-6h6v6M10 8h4M7 12h1m8 0h1", book: "M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3ZM12 6v15M6 8h3m6 0h3M6 12h3m6 0h3",
 bag: "M6 8V6a6 6 0 0 1 12 0v2M5 7h14l2 14H3ZM9 11v2m6-2v2", heart: "M12 21 3 12C-2 5 7 0 12 7c5-7 14-2 9 5Z", map: "m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2ZM9 3v16M15 5v16",
 pause: "M8 4v16M16 4v16", sun: "M12 3V1m0 22v-2M3 12H1m22 0h-2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2M17 12a5 5 0 1 1-10 0 5 5 0 0 1 10 0", rain: "M5 14a4 4 0 0 1 0-8 7 7 0 0 1 13-1 4 4 0 0 1 1 9ZM6 18l-1 3m7-3-1 3m7-3-1 3",
 snow: "M12 2v20M3 7l18 10M3 17 21 7M9 4l3 3 3-3M9 20l3-3 3 3", overcast: "M6 18a5 5 0 0 1-1-10 7 7 0 0 1 13-1 5 5 0 0 1 1 11Z", bolt: "m13 2-9 12h7l-1 8 10-13h-8Z",
 sandwich: "M3 18 12 5l9 13ZM5 14h14M8 11h8", bowl: "M3 12h18c0 11-18 11-18 0ZM7 8c4-3-2-4 2-6m5 6c4-3-2-4 2-6", coin: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M15 7h-4a3 3 0 0 0 0 6h2a2 2 0 0 1 0 4H9m3-12v14",
 calendar: "M4 5h16v16H4ZM8 2v6m8-6v6M4 10h16M8 14h2m4 0h2m-8 4h2m4 0h2", home: "m2 11 10-8 10 8M5 9v12h14V9M10 21v-7h4v7", tea: "M4 7h12v10a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4ZM16 9h3a3 3 0 0 1 0 6h-3M7 4V2m5 2V1",
 cookie: "M21 12a9 9 0 1 1-9-9c0 5 4 9 9 9ZM8 8h1m-3 6h1m6 2h1", flower: "M12 14v8m0-4 5-3M12 7c-6-10-13 2-4 4-8 5 4 13 4 3 5 9 13-2 4-3 9-4 1-14-4-4Z",
 seeds: "M6 5h12l2 16H4ZM8 3h8M12 18v-5m0 2c-6 0-6-7 0-3 6-4 6 3 0 3", radish: "M12 9C1 5 4 18 12 22c8-4 11-17 0-13ZM12 9V2m0 5L7 3m5 4 5-4",
 fish: "M18 12c-6-10-14-8-16 0 2 8 10 10 16 0Zm0 0 5-5v10ZM6 10h1", pin: "M17 8a5 5 0 1 1-10 0 5 5 0 0 1 10 0M12 13v9", music: "M9 17V5l11-3v13M9 8l11-3M9 17c0 5-7 5-7 1s7-4 7-1m11-2c0 5-7 5-7 1s7-4 7-1",
 ball: "M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M3 12h18M12 3v18M6 5c7 6 7 8 0 14M18 5c-7 6-7 8 0 14", flask: "M9 2h6M10 2v7L3 20h18L14 9V2M6 15h12",
 leaf: "M21 3C4-1-5 21 9 20c10 0 12-10 12-17ZM4 22 16 9", game: "M6 6h12l4 12c-2 5-6-2-7-2H9c-1 0-5 7-7 2ZM8 9v6m-3-3h6m5-1h1m1 3h1", bus: "M4 4h16v15H4ZM4 12h16M8 4v8m8 7v3M8 19v3M7 15h1m8 0h1" };
export const icon = (id) => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[id] || paths.book}"/></svg>`;
export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const button = (label, action, id = "", extra = "") => `<button class="action" data-action="${action}" data-id="${id}" ${extra}>${label}</button>`;
const hearts = (p) => "♥".repeat(Math.floor(p / 20)) + "♡".repeat(10 - Math.floor(p / 20));
const bar = (label, value, max) => `<div class="progress-line"><span>${label}<b>${Math.floor(value)} / ${max}</b></span><div class="meter"><i style="width:${Math.min(100,
 value / max * 100)}%"></i></div></div>`;
export function planner(s, tab = "today", townTab = "outings", focus = "") {
  const tabs = `<div class="tabs">${["today", "projects", "life", "adventures", "campus", "town", "explore", "curiosities", "oddities", "weather",
 "mysteries", "timetable", "you"].map((t) => `<button class="tab ${tab === t ? "selected" : ""}" data-action="planner-tab" data-id="${t}">${t === "life" ? "A bigger life" : t === "you" ? "Your little life" : t === "town" ? "City life" : t[0].toUpperCase() + t.slice(1)}</button>`).join("")}</div>`;
  if (tab === "today") return tabs + directionUI.today(s, focus);
  if (tab === "oddities") return tabs + oddUI.journal(s);
  if (tab === "curiosities") return tabs + curioUI.journal(s);
  if (tab === "life") return tabs + sagaUI.view(s);
  if (tab === "weather") return tabs + weatherUI.view(s);
  if (tab === "explore") return tabs + fieldUI.notebook(s);
  if (tab === "adventures") return tabs + schoolUI.adventures(s);
  if (tab === "campus") return tabs + schoolUI.campusView(s);
  if (tab === "mysteries") return tabs + schoolUI.mysteries(s);
  if (tab === "timetable") return tabs + schedule(s) + `<p class="notice">Classes run Monday–Friday. You can arrive 25 minutes early. Being late still counts if you get there before the lesson ends. Missed lessons do not end your story.</p>`;
  if (tab === "town") return tabs + cityUI.town(s, townTab);
  if (tab === "you") return tabs + `<p class="lede">A person, not a productivity spreadsheet. But here are some numbers anyway.</p><div class="grid"><div class="card"><h3>Growing into yourself</h3>${bar("Knowledge",
 s.knowledge, 100)}${bar("Creativity", s.creativity, 100)}${bar("Fitness", s.fitness, 100)}${bar("Mood", s.mood, 100)}</div><div class="card"><h3>The things that count</h3><div class="row">School spirit <b>${s.merit}</b></div><div class="row">Friends <b>${friendCount(s)} / 8</b></div><div class="row">Projects finished <b>${s.done.length} / 10</b></div><div class="row">Classes attended <b>${s.stats.classes}</b></div><div class="row">Terms lived <b>${s.term}</b></div></div></div><p class="notice">There is no game over for a bad day. Your grades, friendships and projects grow over time. Shared leaderboards record school spirit, friends and finished projects for signed-in players.</p>${button("School spirit rankings",
 "rankings")}`;
  const r = request(s);
  return tabs + `<div class="notice"><b>Your next milestone</b><p>${s.done.includes("orientation") ? "Every project connects your everyday actions to a bigger result. Follow one to put its next step on your HUD." : "Start with “New kid, new orbit”: meet 3 classmates and attend 1 lesson. Its $30 reward can help fund your first club."}</p><button class="action" data-action="planner-tab" data-id="today">What can I do today?</button><button class="action" data-action="guide-open">Open the first-day guide</button></div><p class="lede">Little things today. Bigger things, eventually.</p><div class="card"><span class="tag">TODAY’S SMALL FAVOUR · ${CAST.find((n) => n.id === r.who).name.toUpperCase()}</span><h3>One ${ITEMS[r.item].name.toLowerCase()}, please</h3><p>${r.text}</p><div class="row"><small>Reward: $${r.reward} + friendship</small>${button(s.daily.includes("request") ? "Delivered ✓" : "Deliver at noticeboard",
 "route", "board", s.daily.includes("request") ? "disabled" : "")}</div></div><div class="grid" style="margin-top:16px">${PROJECTS.map((p) => `<article class="card ${s.done.includes(p.id) ? "complete" : ""}"><span class="tag">${p.tag}</span><h3>${p.name}${s.done.includes(p.id) ? " ✓" : ""}</h3><p>${p.text}</p>${projectProgress(s,
 p).map((t) => bar(t.key, t.value, t.target)).join("")}<p>Reward: ${p.merit} spirit${p.reward ? " · $" + p.reward : ""}${p.cost ? " · costs $" + p.cost : ""}.</p>${directionUI.projectAdvice(s,
 p, focus)}<button data-action="project" data-id="${p.id}" ${!readyProject(s, p) ? "disabled" : ""}>${s.done.includes(p.id) ? "A good thing, done" : readyProject(s,
 p) ? `Finish project · +${p.merit} spirit` : "A little more to go"}</button></article>`).join("")}</div>`;
}
export function schedule(s) {
  return `<div class="schedule">${LESSONS.map((l, i) => `<div class="row"><span><b>${l.subject}</b><br><small>${clock(l.start)} – ${clock(l.end)} · ${place(l.room).name}</small></span>${button(s.lesson[i] === s.day ? "Attended ✓" : "Find classroom",
 "route", l.room, s.lesson[i] === s.day ? "disabled" : "")}</div>`).join("")}</div>`;
}
export function calendar(s) {
  const d = date(s), festivals = termFestivals(s);
  return `${weatherUI.brief(s)}<button class="action" data-action="open" data-id="weather">Forecast & little surprises</button><p class="lede">${d.season}, Year ${d.year}. Twenty-eight days of almost having a plan.</p><div class="calendar">${DAYS.map((n) => `<span class="day-name">${n.slice(0,
 3)}</span>`).join("")}${Array.from({ length: 28 }, (_, i) => `<div class="day ${i + 1 === d.day ? "today" : i + 1 < d.day ? "past" : ""} ${i % 7 > 4 ? "weekend" : ""}" ${i + 1 === d.day ? 'aria-current="date"' : ""}><b>${i + 1}</b>${EVENTS[i + 1] ? `<small>✦ ${EVENTS[i + 1].name}</small>` : festivals.find((e) => e.day === i + 1) ? `<small class="city-event">✧ ${festivals.find((e) => e.day === i + 1).name}</small>` : i % 7 > 4 ? "<small>Take a breath</small>" : ""}</div>`).join("")}</div><div class="notice" style="margin-top:18px">${Object.entries(EVENTS).map(([day,
 e]) => `<div class="row"><b>Day ${day}</b><span>${e.text} <small>4 pm onward.</small></span></div>`).join("")}</div>${festivals.map((e) => cityUI.festivalCard(s,
 e)).join("")}${schoolUI.commitments(s)}${schedule(s)}`;
}
export function bag(s, shop = false) {
  const entries = Object.entries(ITEMS).filter(([id]) => shop || s.inventory[id]);
  return `<p class="lede">${shop ? "Small comforts. Sensible seeds. Questionable impulse buys." : "Everything you need. And several things you thought you needed."}</p><div class="row"><span>Pocket money</span><b>$${s.cash}</b></div><div class="grid">${entries.map(([id,
 item]) => `<div class="card"><div class="inventory-item"><span class="item-art">${icon(item.icon)}</span><div><h3>${item.name} <small>×${s.inventory[id]}</small></h3><p>${item.description}</p></div></div>${item.energy ? `<div class="stat-line">${["energy",
 "hunger", "mood"].filter((k) => item[k]).map((k) => `<span class="pill">+${Math.round(Math.min(item[k], 100 - s[k]) * 10) / 10} ${k} now</span>`).join("")}</div><p>Uses one item. Needs stop at 100.</p>` : ""}${shop ? button(`Buy · $${item.price}`,
 "buy", id, s.cash < item.price ? "disabled" : "") : item.energy ? button("Enjoy a little snack", "eat", id) : ""}${shop && ["radish", "fish",
 "flower"].includes(id) ? button(`Sell one · $${item.price}`, "sell", id, !s.inventory[id] ? "disabled" : "") : ""}</div>`).join("")}</div>${!entries.length ? '<p class="notice">An empty bag is full of possibilities. Visit Bits & Bobs in Old Town.</p>' : ""}${!shop ? '<p class="notice">Out of snacks or money? Home, the main hall and the library have free food shelves when hunger is below 45.</p>' : ""}${shop ? weatherUI.kitCard(s) + cityUI.localOptions(s) : button("Make food & gifts",
 "town-open", "recipes")}`;
}
export function friends(s) {
  return `<p class="lede">A familiar face can change a whole day.</p><div class="grid">${CAST.map((n) => {
    const f = s.friends.find((f2) => f2.id === n.id);
    return `<div class="card"><div class="friend-card"><img src="${portrait(n)}" alt="${n.name}"><div><h3>${n.name}${f.crush ? " ♥" : ""}</h3><small>${n.role}</small><div class="hearts" aria-label="${Math.floor(f.points / 20)} of 10 hearts">${hearts(f.points)}</div></div></div><p>Loves ${ITEMS[n.like].name.toLowerCase()}. ${f.points >= 60 && !f.scene ? "Something is on their mind." : f.scene ? "You know a little of their story." : "A conversation each day goes a long way."}</p>${button("Find " + n.name,
 "find-friend", n.id)}</div>`;
  }).join("")}</div>`;
}
export function dialogue(s, id) {
  const n = CAST.find((n2) => n2.id === id), f = s.friends.find((f2) => f2.id === id), nextHeart = Math.min(200, (Math.floor(f.points / 20) + 1) * 20);
  const choices = [["chat", f.talked === s.day ? "Chat again · free" : "Say hello · 10 min", f.talked === s.day ? "Daily bonus collected. No extra points or time cost." : "+10 friendship · +5 spirit · a little mood boost"],
 ["gift", `Give ${ITEMS[n.like].name.toLowerCase()}`, `Uses 1 from your bag (${s.inventory[n.like]} owned) · +16 friendship`], ["hang", "Hang out · 50 min",
 "8 energy · +14 friendship · +8 spirit · mood boost"], ["scene", "Ask what is on their mind", "A personal moment · +35 spirit · once per friend"],
 ["crush", f.crush ? "Stay close friends" : "Ask to go to the dance", "Your choice changes the relationship. No cost."]];
  return `<div class="dialogue"><img src="${portrait(n)}" alt="${n.name}"><div><small>${n.role}</small><blockquote>“${esc(memory(s, id) || n.lines[(s.day + CAST.indexOf(n)) % n.lines.length])}”</blockquote></div></div><div class="friend-progress"><div class="row"><b>${f.points} / 200 friendship</b><span>${f.points >= 200 ? "A lasting bond" : `${nextHeart - f.points} to the next heart`}</span></div>${bar("Friendship",
 f.points, 200)}<div class="hearts" aria-label="${f.points / 20} of 10 hearts">${hearts(f.points)}</div><small>20 = adventures, companions & club recruitment · 40 = friends · 60 = a personal moment · 120 = dance invitation</small></div><div class="dialogue-actions">${choices.map(([choice,
 label, detail]) => {
    const reason = talkReason(s, id, choice);
    return `<div class="social-choice">${button(`<strong>${esc(label)}</strong><span>${esc(detail)}</span>`, "talk", choice, reason ? `disabled aria-describedby="reason-${choice}"` : "")}${reason ? `<p id="reason-${choice}" class="unavailable">${esc(reason)}</p>` : ""}</div>`;
  }).join("")}</div><p class="notice">Choose an action to see the reply and exactly what changed below. Daily bonuses reset after sleeping. You can always keep a friendship platonic.</p>${schoolUI.storyCard(s,
 id, true)}`;
}
export function gardenView(s) {
  return `<p class="lede">Put down roots. Water them. Be surprised when it works.</p><div class="stat-line"><span class="pill">${s.inventory.seeds} seed packets</span><span class="pill">${s.inventory.radish} radishes</span><span class="pill">${s.school.builds.greenhouse ? "Greenhouse waters every night" : "Rain waters every plot"}</span></div><div class="grid garden">${s.plots.map((p,
 i) => `<div class="card garden-plot"><span class="tag">PLOT ${i + 1}</span><div class="sprout">${icon(p.growth === 3 ? "radish" : p.planted ? "leaf" : "seeds")}</div><h3>${!p.planted ? "A little possibility" : p.growth >= 3 ? "Ready to harvest" : `Growing · ${p.growth}/3 nights`}</h3><p>${!p.planted ? "A seed, some water, a bit of patience." : p.watered === s.day ? "Watered today. Looking optimistic." : s.school.builds.greenhouse ? "The greenhouse waters overnight." : "Needs a drink before bedtime."}</p>${button(!p.planted ? "Plant & water · 10 min" : p.growth === 3 ? "Harvest radish" : p.watered === s.day ? "Watered ✓" : "Water · 5 min",
 "garden", i, p.planted && p.growth < 3 && p.watered === s.day ? "disabled" : "")}</div>`).join("")}</div>${s.done.includes("roof") ? '<p class="notice">The rooftop is open. A place you made together, with a view of the life you are building.</p>' : '<p class="notice">The roof above the garden is waiting for its second life. Find “A roof of our own” in your planner.</p>'}${EVENTS[date(s).day]?.place === "garden" ? eventCard(s) : ""}${schoolUI.localStories(s)}${button("Improve the campus / rooftop gatherings",
 "school-tab", "campus")}${cityUI.localOptions(s)}`;
}
export function activities(s) {
  const id = s.room;
  if (AREAS[id]) return fieldUI.areaView(s, id);
  const lesson = LESSONS.findIndex((l, i) => l.room === id && !date(s).weekend && s.minute >= l.start - 25 && s.minute < l.end && s.lesson[i] !== s.day);
  const available = { home: [["study", "Homework", "45 min · −10 energy · +6 knowledge"], ["chore", "Do the dishes", "30 min · −8 energy · +$10"],
 ["cook", "Cook a proper meal", "20 min · one radish or fish · restores hunger"], ["rest", "Take a breather", "30 min · +22 energy"]], hall: [],
 library: [["study", "Study quietly", "45 min · −10 energy · +6 knowledge"], ["research", "Research the goose story", "45 min · −8 energy · +5 knowledge"]],
 lab: [["lab", "Help with the robot", "60 min · −12 energy · +6 knowledge"]], studio: [["art", "Make something", "45 min · −8 energy · +7 creativity"],
 ["rehearse", "Band rehearsal", "60 min · −12 energy · +7 creativity"]], gym: [["workout", "Training session", "40 min · −12 energy · +7 fitness"]],
 cafe: [["shift", "Work a café shift", "90 min · −18 energy · +$24"]] };
  let html = `<p class="lede">${{ home: "There is an art to being a person. Start with clean dishes.", hall: "Welcome to the institution. Please retain your personality.",
 library: "Quiet on the outside. Entire worlds on the inside.", lab: "Curiosity, safety goggles, and a very forgiving fire alarm.", studio: "Make something only you could make.",
 gym: "Show up. Have a go. Hydrate dramatically.", cafe: "A warm cup and a fresh start. Refills cost extra.", arcade: "One more go. A universally dangerous sentence." }[id] || "Take your time."}</p>`;
  if (lesson >= 0) html += `<div class="card"><span class="tag">IN SESSION</span><h3>${LESSONS[lesson].subject}</h3><p>Ends at ${clock(LESSONS[lesson].end)}. A small question, a little learning.</p>${button("Take a seat",
 "lesson", lesson)}</div>`;
  html += `<div class="grid" style="margin-top:14px">${(available[id] || []).map(([key, title, info]) => `<div class="card"><h3>${title}</h3><p>${info}</p>${button(title,
 "activity", key)}</div>`).join("")}</div>`;
  if (["home", "hall", "library"].includes(id)) html += `<div class="card care-shelf"><h3>The no-questions food shelf</h3><p>Free when hunger is below 45. 15 min · restores hunger to 65 · up to +12 energy. No item or money required.</p>${button(s.hunger < 45 ? "Have a free meal" : "Fed for now · here when you need it",
 "pantry", "", s.hunger >= 45 ? "disabled" : "")}</div>`;
  if (id === "hall") html += schedule(s) + `<p class="notice">${GOSSIP[(s.day - 1) % 7]}</p>${button("Open the project planner", "open", "planner")}`;
  if (id === "gym") html += `<div class="card" style="margin-top:14px"><h3>A little court time</h3><p>Stop the marker in the green zone. 20 minutes, 8 energy.</p>${button("Shoot some hoops",
 "mini", "basket")}</div>`;
  if (id === "arcade") html += `<div class="card"><h3>Pixel Panic</h3><p>Hit the green zone. It is all timing, like most of life. 20 minutes, ${s.school.stories[7].step === 3 && s.school.stories[7].choice === 1 ? "free plays with Pip" : "$2"}.</p>${button(s.school.stories[7].step === 3 && s.school.stories[7].choice === 1 ? "Pip’s guest pass · free" : "Insert coin · $2",
 "mini", "arcade")}</div>`;
  if (id === "cafe") html += `<div class="row">${button("Something to eat", "open-shop")}${button("Sit for a while", "activity", "rest")}</div>`;
  if (id === "home") html += `<div class="card" style="margin-top:14px"><h3>Make yourself at home</h3><p>Each room upgrade has a lasting benefit.</p>${[["desk",
 "Good desk · +2 knowledge each morning", 60], ["bed", "A better bed · wake fully rested", 90], ["plants", "Houseplants · +8 morning mood", 45]].map(([id2,
 name, cost]) => button(s.upgrades.includes(id2) ? `${name} ✓` : `${name} · $${cost}`, "upgrade", id2, s.upgrades.includes(id2) ? "disabled" : "")).join("")}</div><div class="row">${button("Sleep until morning",
 "sleep")}${button("Go to your wardrobe", "outfit")}</div>`;
  const event = EVENTS[date(s).day];
  if (event?.place === id) html += eventCard(s);
  html += schoolUI.practiceCards(s) + schoolUI.localStories(s);
  if (id === "studio") html += button("Decorate the clubhouse / campus", "school-tab", "campus");
  return html + cityUI.localOptions(s);
}
export function eventCard(s) {
  const e = EVENTS[date(s).day];
  if (!e) return "";
  const done = s.events.includes(s.day), open = s.minute >= 960 && !done;
  return `<div class="notice"><b>Today: ${e.name}</b><p>${e.text} Starts at 4 pm. Choose one role; both make a memory.</p>${button(done ? "Took part ✓" : "Present / participate · 90 min · 12 energy · $30 + 100 spirit",
 "event", "exhibit", !open || totals(s)[e.stat] < e.need ? "disabled" : "")}${button("Help welcome everyone · 45 min · 4 energy · $8 + 25 spirit",
 "event", "help", !open ? "disabled" : "")}<small>Helping has no skill or friendship requirement.</small></div>`;
}
export function settings(sound) {
  return `<p class="lede">A little atmosphere, at your own volume.</p><button class="action ${sound.muted ? "muted-label" : ""}" data-action="mute">${sound.muted ? "Sound muted · turn it on" : "Sound on · mute everything"}</button>${[["music",
 "Music"], ["effects", "Sound effects"]].map(([key, label]) => `<div class="setting"><label for="${key}-volume">${label}<output id="${key}-value">${Math.round(sound[key] * 100)}%</output></label><input id="${key}-volume" data-volume="${key}" type="range" min="0" max="100" value="${Math.round(sound[key] * 100)}"></div>`).join("")}<p class="notice">An original little piano-and-plucked-strings soundtrack changes with the evening. Audio starts after your first interaction and rests in menus or while you are away. Musical clues play brief notes when you tap them. These preferences stay on this device.</p><div class="row">${button("Try a sound",
 "sound-test")}${button("Fill the screen", "fullscreen")}</div>${button("How to play", "open", "help")}`;
}
export function help() {
  return `<button class="primary" data-action="guide-open">Guided introduction <span>→</span></button><p class="lede">You do not need to do everything today.</p><div class="controls"><div><kbd>WASD / ↑↓←→</kbd> Walk around</div><div><kbd>Click / tap</kbd> Walk to a spot</div><div><kbd>E / Space</kbd> Talk, enter, interact</div><div><kbd>Shift</kbd> Run (uses energy)</div><div><kbd>Q</kbd> Quest book · track a goal and follow its compass</div><div><kbd>J / B / F / M / C</kbd> Planner, bag, friends, map, calendar</div><div><kbd>L / V / K / O</kbd> Bigger life / weather / curiosities / oddities</div><div><kbd>Esc</kbd> Close menu / pause</div></div><p class="notice">On a phone, use the movement stick and E button. Walk up to doors, people or objects until an interaction appears. Cars and furnishings are solid: walk around them or click a clear spot to find a path. Drivers yield to pedestrians. Use E beside a bench for a 30-minute break. Open Q for your quest book. A tracked quest shows its next step, progress and compass; the gold map marker points to the next door or objective. M opens Area, Campus & town and World maps. Movement stops automatic walking while the compass keeps guiding you.</p><div class="grid"><div class="card"><h3>Your ordinary magic</h3><p>Meet classmates, take lessons, earn pocket money, make art, fish, grow radishes and build a home. Your planner holds projects, eight branching adventures, school antics, campus improvements and city mysteries. City life add${
""}s clubs, small jobs, recipes, a photo album, neighbourhood stories and a passport to fill. Press O for goose traffic court, your photocopied double and a city inside a vending machine. Press K for hidden curiosities, musical clues and the Lost & Found trail. Press L for school years, clubs, hidden-city expeditions, family life and weekend adventures. Explore holds the field notebook for the enlarged campus, hidden discoveries and shortcuts. The weather icon opens forecasts, an all-weather kit and optional surprise encounters.</p></div><div class="card"><h3>Make tomorrow easier</h3><p>Eat from your backpack. Rest in Willow Park. Change at your home wardrobe; Second Bell Threads in Old Town and Lantern Label in Lantern Quarter sell outfits and accessories. Sleep at home to grow watered crops and start a new day. Staying out until midnight costs you a late morning and some energy.</p></div><div class="card"><h3>A year of little things</h3><p>Four seasons, 28 days each. Classes run on weekdays; school events happen every seventh day after 4 pm, with additional city festivals on days 5, 12 and 24. Check the calendar for venues and times. End-of-term reports celebrate your progress. Completed capstones let you preview an optional jump to the next school year from home or the school office. You keep your progress and can keep exploring after graduation. The world waits when you close the game.</p></div><div class="card"><h3>Friends, not checkboxes</h3><p>Talk daily, remember a fa${
""}vourite gift and hang out after school. Three hearts unlock a personal conversation. Six hearts let you ask someone to the dance — or stay friends.</p></div></div>`;
}
export function mapView(s) {
  return `<p class="lede">A familiar place begins with a little wandering.</p><canvas id="map-canvas" class="map-view" width="1920" height="1365" aria-label="Campus and town map. Select a destination using the buttons below."></canvas><div class="map-legend">${mapPlaces(s).map((p) => button(p.name,
 "route", p.id)).join("")}</div><p class="notice">Choose a destination to walk there. Movement cancels your route. The bus stop connects campus and Old Town for ${s.oddities.court.verdict ? "free with your goose court pass" : "$2"}. The east path and southern orchard lead to the new grounds. Unfound secrets stay off this map.</p>`;
}
export function drawMap(canvas, s, renderer, npcs) {
  if (!canvas) return;
  const c = canvas.getContext("2d"), w = 960, h = 960 * WORLD.h / WORLD.w, scale = w / WORLD.w;
  c.setTransform(canvas.width / w, 0, 0, canvas.height / h, 0, 0);
  c.imageSmoothingEnabled = true;
  c.imageSmoothingQuality = "high";
  c.drawImage(renderer.ground, 0, 0, w, h);
  c.save();
  c.scale(scale, scale);
  drawCampus(c, s);
  drawCity(c, s, 0);
  drawExploration(c, s);
  for (const [i, t] of TREES.entries()) tree(c, t.x, t.y, t.size, date(s).season, i % 3);
  c.restore();
  for (const p2 of mapPlaces(s)) {
    const x = p2.x * scale, y = p2.y * scale;
    c.fillStyle = p2.hidden ? "#dfbf81" : "#fdf0d8";
    c.strokeStyle = "#52705a";
    c.lineWidth = 1.5;
    c.beginPath();
    c.arc(x, y, p2.hidden ? 4 : 6, 0, 7);
    c.fill();
    c.stroke();
    if (p2.hidden) continue;
    const label = p2.id === "hall" ? "Bellwether High" : p2.id === "home" ? "Home" : p2.name.split(" ").slice(0, 2).join(" ");
    c.font = "bold 9px sans-serif";
    c.textAlign = "center";
    c.lineWidth = 3;
    c.strokeStyle = "#f7e9c6";
    c.strokeText(label, x, y + 16);
    c.fillStyle = "#48674f";
    c.fillText(label, x, y + 16);
  }
  for (const n of npcs) {
    c.fillStyle = n.color;
    c.fillRect(n.x * scale - 2, n.y * scale - 2, 4, 4);
  }
  const p = s.room ? place(s.room) : s;
  c.fillStyle = "#d87856";
  c.strokeStyle = "#fff4dc";
  c.lineWidth = 2;
  c.beginPath();
  c.arc(p.x * scale, p.y * scale, 7, 0, 7);
  c.fill();
  c.stroke();
}
