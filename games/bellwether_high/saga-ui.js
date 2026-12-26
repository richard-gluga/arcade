import { yearCard } from "./direction-ui.js";
import { oddSpots } from "./oddities-content.js";
import { curioSpots } from "./curios-content.js";
import * as saga from "./saga.js";
import { CAST } from "./content.js";
import { place } from "./world.js";
import { clock, date } from "./core.js";
import { esc, icon } from "./ui.js";
const button = (label, action, id = "", extra = "") => `<button class="action" data-action="${action}" data-id="${id}" ${extra}>${label}</button>`;
const route = (id) => button(`Find ${esc(place(id)?.name || id)} ↗`, "route", id);
const tabNames = { years: "School years", clubs: "Your clubs", hidden: "Hidden city", people: "People & home", trips: "Weekend world" };
export function view(s, tab = "years", club = "band") {
  return `<div class="tabs">${Object.entries(tabNames).map(([id, label]) => `<button class="tab ${id === tab ? "selected" : ""}" data-action="saga-tab" data-id="${id}">${label}</button>`).join("")}</div>` + ({
 years: () => years(s), clubs: () => clubs(s, club), hidden: () => hidden(s), people: () => people(s), trips: () => trips(s) }[tab] || (() => years(s)))();
}
export function brief(s) {
  const c = s.saga.career;
  return `<div class="saga-banner"><span>${icon("school")}</span><div><small>YOUR FOUR-YEAR STORY</small><h3>${saga.yearName(s)} · ${c.projects.filter(Boolean).length}/4 capstones</h3><p>Clubs, friendships and discoveries become part of who you are.</p></div></div>`;
}
export function years(s) {
  const c = s.saga.career;
  return brief(s) + `<p class="lede">Four years. Plenty of ways to become yourself.</p><p>Each school year has four seasons of 28 days. Finish a capstone to optionally turn the page early at home or the school office. Electives and capstones remain available if you need to catch up. Your story continues after graduation.</p>${yearCard(s)}<div class="grid">${saga.CAPSTONES.map((p,
 i) => {
    const unlocked = i < saga.grade(s), e = saga.ELECTIVES[c.electives[i] - 1], why = saga.capstoneReason(s, i);
    return `<article class="card ${c.projects[i] ? "complete" : ""}"><span class="tag">YEAR ${i + 1} · ${saga.YEARS[i]}</span><h3>${p.name}</h3><p>${p.need}</p><p>${e ? `Elective: <b>${e.name}</b> · ${c.credits[i]} credits` : "Enrol at the main hall in one elective for this year."}</p>${!unlocked ? '<p class="notice">This chapter opens when its school year begins.</p>' : !e ? saga.ELECTIVES.map((e2,
 j) => button(`${e2.name} · ${e2.text}`, "saga-elective", i, `data-choice="${j + 1}" ${saga.at(s, "hall") ? "" : "disabled"}`)).join("") : button(`Focused session · 40 min · 8 energy · +5 ${e.stat}`,
 "saga-study", i, c.lastStudy === s.day || !saga.at(s, e.room) ? "disabled" : "") + route(e.room)}${unlocked ? `<p class="notice">${c.projects[i] ? p.outcomes[c.projects[i] - 1] : why || "Ready to present. Choose what this year leaves behind."}</p>${c.projects[i] ? "" : p.choices.map((label,
 j) => button(label + " · 60 min · 10 energy", "saga-capstone", i, `data-choice="${j + 1}" ${why ? "disabled" : ""}`)).join("")}` : ""}</article>`;
  }).join("")}</div>${route("hall")}<div class="grid"><article class="card"><h3>Real-world internships</h3><p>From sophomore year, visit Lantern Quarter even on weekdays. A 60-minute placement earns $32, knowledge and your mentor’s trust.</p><p>${c.internships} placements completed.</p>${button("Plan a trip downtown",
 "saga-tab", "trips")}</article><article class="card"><h3>Senior celebrations</h3><p>A once-only senior-year evening at the main hall. 60 min · 5 energy. Friends and optional crushes share the memory.</p>${c.prom ? '<p class="notice">A celebration you will remember.</p>' : [1,
 2].map((n) => button(n === 1 ? "Go to the senior dance" : "Host the quiet after-party", "saga-prom", n, saga.grade(s) < 4 ? "disabled" : "")).join("")}</article></div><article class="card"><h3>Your graduation</h3><p>Finish all four capstones, then turn the page to graduation day (448), or arrive there naturally. Return to the main hall. Your classmates’ ambitions, clubs and discoveries stay with you.</p>${c.ending ? `<p class="lede">${saga.ENDINGS[c.ending - 1]}</p><p>The city remains yours to explore.</p>` : saga.ENDINGS.map((e,
 i) => button(e, "saga-graduate", i + 1, s.day < 448 || !c.projects.every(Boolean) ? "disabled" : "")).join("")}<small>Study: 60 knowledge. Arts: 60 creativity. Community: a club with 30 reputation. Exploring is always a valid future.</small></article>`;
}
export function clubs(s, id = "band") {
  if (!saga.CLUBS[id]) id = "band";
  const c = saga.CLUBS[id], b = s.saga.clubs[id], here = s.room === "clubhouse", options = CAST.filter((n) => s.friends.find((f) => f.id === n.id).points >= 20);
  return `<p class="lede">Build something together. Give it a budget, a home and a future.</p>${button("Visit the Student Union", "saga-union")} ${route("union")}<div class="tabs">${Object.entries(saga.CLUBS).map(([id2,
 c2]) => button(c2.name, "saga-club", id2)).join("")}</div><article class="card"><span class="tag">${b.founded ? `LEVEL ${saga.clubLevel(b)} · ${b.xp} XP · ${b.reputation} REPUTATION` : "A CLUB WAITING TO HAPPEN"}</span><h3>${c.name}</h3><p>${c.text}</p>${!b.founded ? `<p>Founding: $20 pocket money · 20 min · 3 energy. Receive a $40 club grant. Pick a permanent headquarters style.</p>${button("Warm wood & plants",
 "saga-found", id, `data-choice="1" ${!here || s.cash < 20 ? "disabled" : ""}`)}${button("Posters & coloured lights", "saga-found", id, `data-choice="2" ${!here || s.cash < 20 ? "disabled" : ""}`)}` : `<div class="stat-line"><span class="pill">Club budget $${b.budget}</span><span class="pill">Your pocket money $${s.cash}</span><span class="pill">${b.built ? c.project : "A venue in the making"}</span></div><h4>Your team</h4><p>20 friendship to recruit. Leaders improve event reputation; treasurers reduce meeting costs; makers improve meeting XP. Roles can be reassigned freely.</p><div class="club-roster">${["Leader",
 "Treasurer", "Maker"].map((role, i) => `<div><label>${role}<select id="club-role-${i}" aria-label="${role} recruit">${options.map((n) => `<option value="${n.id}" ${b.members[i] === n.id ? "selected" : ""}>${n.name}</option>`).join("")}</select></label><small>Current: ${CAST.find((n) => n.id === b.members[i])?.name || "Open seat"}</small>${button("Assign role",
 "saga-recruit", id, `data-role="${i}" ${!here || !options.length ? "disabled" : ""}`)}</div>`).join("")}</div><div class="row">${[10, 25, 50].map((n) => button(`Donate $${n}`,
 "saga-fund", id, `data-amount="${n}" ${!here || s.cash < n ? "disabled" : ""}`)).join("")}</div>${button(`Team meeting · 35 min · 6 energy · $${b.members[1] === "none" ? 10 : 6} club budget`,
 "saga-meeting", id, !here || b.lastMeet === s.day ? "disabled" : "")}${button("Play the club activity", "saga-challenge", c.kind, `data-club="${id}" ${!here ? "disabled" : ""}`)}<h4>${c.project}</h4>${!b.plan ? `<p>30 XP, two teammates, $60 club budget, 30 min and 8 energy. Construction takes two days.</p>${c.plans.map((label,
 i) => button(label, "saga-plan", id, `data-choice="${i + 1}" ${!here ? "disabled" : ""}`)).join("")}` : !b.built ? `<p>${c.plans[b.plan - 1]} · opens on day ${b.ready}.</p>${button("Open the finished project",
 "saga-finish-club", id, !here || s.day < b.ready ? "disabled" : "")}` : `<p>${c.plans[b.plan - 1]} is part of campus now.</p>${button("Host a public event · 60 min · 10 energy · $15 club budget",
 "saga-host", id, !here ? "disabled" : "")}<small>Every seven days. Earn club funds, reputation, XP and $10 pocket money.</small>`}`}</article>`;
}
export function hidden(s) {
  const h = s.saga.hidden;
  return `<p class="lede">An entire city hiding underneath the one you know.</p><p>Start at the library’s old stairs. Read physical clues, work the mechanisms, bring a friend, and follow the connected routes. Doors stay unlocked once restored.</p>${route("oldstairs")}<div class="stat-line"><span class="pill">${h.solved.length}/5 mechanisms</span><span class="pill">${h.relics.length}/4 keepsakes</span></div><div class="grid">${saga.HIDDEN.map((id,
 i) => `<article class="card"><span class="tag">${h.visited.includes(id) ? "EXPLORED" : "A RUMOUR"}</span><h3>${h.visited.includes(id) ? saga.ZONES[id].name : ["Warm pipes beneath the library",
 "A station missing from every timetable", "A ribbon of forgotten rooftops", "A sleeping shopping centre", "An elevator that listens to the sky"][i]}</h3><p>${h.visited.includes(id) ? saga.ZONES[id].subtitle : "Follow the passages and clues to find your way here."}</p></article>`).join("")}</div><h3>Your notes</h3>${h.notes.map((id) => `<article class="card"><p>${saga.NOTES[id]}</p></article>`).join("") || '<p class="notice">Read a note in the world to keep it here.</p>'}<p class="notice">Jun can help with the station relay; 20 knowledge works too. The mirror needs clear afternoon light. The mall elevator first opens during a thunderstorm. Check Weather to plan your return.</p>${button("Check the forecast",
 "open", "weather")}<p>Kept: ${h.relics.join(", ") || "room for a few unusual treasures"}.</p>`;
}
export function inviteCard(s) {
  const v = s.saga.social.invite;
  if (!v.status) return "";
  const n = CAST[v.from - 1], e = saga.INVITATIONS[v.kind], due = date({ ...s, day: v.due });
  return `<article class="card"><span class="tag">${n.name.toUpperCase()} SENT AN INVITATION</span><h3>${e.name}</h3><p>${e.text}</p><p>${place(e.place).name} · ${due.season} ${due.day}, Year ${due.year} (day ${v.due}) deadline.</p>${v.status === 1 ? button("Promise to join",
 "saga-invite", "accept") + button("Decline kindly", "saga-invite", "decline") : v.status === 2 ? `<p>Promise made. Join from day ${v.issued + 1} through day ${v.due}. 40 min · 4 energy.</p>${button("Make an adventure of it",
 "saga-invite", "join", 'data-choice="1"')}${button("Stay and really talk", "saga-invite", "join", 'data-choice="2"')}` : v.status === 3 ? '<p class="notice">A promise kept. Your friend remembers.</p>' : v.status === 4 ? button("Make an honest apology · 20 min",
 "saga-invite", "repair") : '<p class="notice">You left room for another day.</p>'}${[1, 2, 4].includes(v.status) ? route(e.place) : ""}</article>`;
}
export function people(s) {
  const f = s.saga.social;
  return `<p class="lede">People have lives of their own. Make room for each other.</p><p>Friends pursue ambitions as days pass. Supporting them and working together accelerates their progress. Friends with 20 friendship may initiate invitations each week.</p>${inviteCard(s)}<div class="stat-line"><span class="pill">${f.kept} promises kept</span><span class="pill">Home trust ${f.affinity.family}</span><span class="pill">Mentor trust ${f.affinity.mentor}</span><span class="pill">Rival respect ${f.affinity.rival}</span></div><div class="grid">${Object.entries(saga.SOCIAL).map(([id,
 p]) => {
    const q = f.stories[id], why = saga.socialReason(s, id);
    return `<article class="card"><span class="tag">${q.step}/3 SHARED CHAPTERS</span><h3>${p.name}</h3><p>${p.intro}</p>${q.step ? `<details><summary>Your shared history</summary><ul>${q.choices.slice(0,
 q.step).map((choice, i) => `<li>${p.stages[i][choice]}</li>`).join("")}</ul></details>` : ""}${route(p.place)}${button("Catch up · 15 min",
 "saga-chat", id)}${q.step < 3 ? `<h4>${p.stages[q.step][0]}</h4><p>${why || "30 min · 3 energy · a lasting choice"}</p>${p.stages[q.step].slice(1).map((text,
 i) => {
      const reason = saga.socialChoiceReason(s, id, i + 1);
      return button(text, "saga-social", id, `data-choice="${i + 1}" ${reason ? "disabled" : ""}`) + (reason && reason !== why ? `<small>${esc(reason)}</small>` : "");
    }).join("")}` : '<p class="notice">A relationship with history. Keep making time for it.</p>'}</article>`;
  }).join("")}</div><h3>Friends with their own futures</h3><p>Bring a companion on regional expeditions to see them beside you and get more forgiving challenges.</p>${button("Travel on my own",
 "saga-companion", "none")}<div class="grid">${CAST.map((n) => {
    const g = f.goals.find((g2) => g2.id === n.id), friend = s.friends.find((p) => p.id === n.id);
    return `<article class="card"><h3>${n.name} ${f.companion === n.id ? "· coming with you" : ""}</h3><p>${saga.AMBITIONS[n.id]}</p><div class="progress-line"><span>Ambition <b>${g.progress}/100</b></span><div class="meter"><i style="width:${g.progress}%"></i></div></div><p>${g.claimed}/3 shared milestones · ${friend.points} friendship</p>${button("Invite along",
 "saga-companion", n.id, friend.points < 20 ? "disabled" : "")}${button("Help their ambition · 25 min · 4 energy", "saga-support", n.id, friend.points < 20 || g.last === s.day ? "disabled" : "")}${button("Celebrate a milestone",
 "saga-celebrate", n.id, g.claimed >= 3 || g.progress < (g.claimed + 1) * 30 ? "disabled" : "")}</article>`;
  }).join("")}</div>`;
}
export function trips(s) {
  return `<p class="lede">There is a whole weekend outside the school gates.</p><p>Take the campus bus on weekends or Friday after 3 pm. Outbound service ends at 6 pm; the return bus leaves at 8 pm. A free family lift is always available if you miss it. Sophomores can also travel downtown for weekday internships.</p>${route("bus")}<div class="grid">${saga.DESTINATIONS.map((id) => {

    const z = saga.ZONES[id], why = saga.travelReason(s, id);
    return `<article class="card"><span class="tag">${s.saga.trips.visits.includes(id) ? "A PLACE YOU KNOW" : "SOMETHING NEW"}</span><h3>${z.name}</h3><p>${z.subtitle}</p><p>45 min · 2 energy · $${z.fare} fare. ${s.saga.trips.postcards.includes(id) ? "Postcard collected ✓" : ""}</p>${button("Take the bus",
 "saga-travel", id, why ? "disabled" : "")}<small>${why || "Ready to depart."}</small></article>`;
  }).join("")}</div><h3>Master something just because it is fun</h3><div class="grid">${Object.entries(saga.CHALLENGES).map(([id, a]) => {
    const g = s.saga.trips.games[id];
    return `<article class="card"><h3>${a.name}</h3><p>${saga.ZONES[a.place].name}</p><div class="stat-line"><span class="pill">${g.xp} XP</span><span class="pill">Best ${g.best}%</span><span class="pill">${["No medal yet",
 "Bronze medal", "Silver medal", "Gold medal"][g.medal]}</span><span class="pill">Gear ${g.gear}/2</span></div><p>One practice daily. Tournaments unlock at 40 XP. Retry missed targets; win one prize per week. Free rehearsal is unlimited and changes no resources or progress. Score 70% for bronze, 85% for silver, 95% for gold.</p>${button("Activity & equipment",
 "saga-challenge", id)}</article>`;
  }).join("")}</div>`;
}
export function challenge(s, id, club = "") {
  const a = saga.CHALLENGES[id], g = s.saga.trips.games[id];
  if (!a) return "";
  return `<p class="lede">${a.name}</p><p>${a.instructions}</p><p class="notice">Real controls, ${a.duration} seconds of active play. Pauses when you leave the window or open Account. Scored activities spend time and energy at entry. Free rehearsals spend neither. Leaving early grants no reward; a missed tournament can be retried.</p><div class="stat-line"><span class="pill">${g.xp} mastery XP</span><span class="pill">Best ${g.best}%</span><span class="pill">${["No medal",
 "Bronze", "Silver", "Gold"][g.medal]}</span><span class="pill">${s.saga.social.companion === "none" ? "Solo" : "Companion support"}</span></div>${["rehearsal",
 "practice", "tournament"].map((mode) => {
    const why = saga.challengeReason(s, id, mode, club);
    return `<div class="card">${button(mode === "rehearsal" ? "Free rehearsal · no cost or rewards" : mode === "practice" ? "Practice · 30 min · 8 energy" : "Tournament · 45 min · 8 energy · $5",
 "saga-play", id, `data-mode="${mode}" data-club="${club}" ${why ? "disabled" : ""}`)}<small>${why || (club ? "Club practice also earns club XP and funds." : "Ready when you are.")}</small></div>`;
  }).join("")}<h3>${a.gear} · ${g.gear}/2</h3><p>Level 1 needs 40 XP and $25. Level 2 needs 80 XP and $45. Equipment makes this activity more forgiving.</p>${button("Upgrade equipment",
 "saga-equipment", id, g.gear >= 2 ? "disabled" : "")}`;
}
export function spot(s, p) {
  if (p.action === "club") return clubs(s, p.value);
  if (p.action === "challenge") return challenge(s, p.value);
  if (p.action === "social") return people(s);
  if (p.action === "transit") return `<p class="lede">${s.minute >= 1200 ? "The last bus has left. Your evening has options." : "Next stop: a little more world."}</p>${button("Bus back to campus · 35 min · free",
 "saga-return", "", s.minute >= 1200 ? "disabled" : "")}${s.minute >= 1200 ? button("Call home for a free lift · up to 60 min", "saga-return",
 "lift") + button("Find the night crew", "saga-walk", "night") : ""}${trips(s)}`;
  if (p.action === "return") return button("Return to campus", "saga-return");
  if (p.action === "note") return `<p class="lede">${esc(saga.NOTES[p.value])}</p>${button("Keep this clue in my journal", "saga-note", p.value)}`;
  if (p.action === "passage") {
    const why = saga.passageReason(s, p.value);
    return `<p class="lede">${p.name}</p><p>${why || "An eight-minute passage to another layer of the city."}</p>${button("Follow the passage",
 "saga-passage", p.value, why ? "disabled" : "")}${p.value === "stormfloor" ? button("Check the forecast", "open", "weather") : ""}`;
  }
  if (p.action === "valve") return `<p class="lede">${p.name}: ${s.saga.hidden.valves & 1 << p.value ? "open" : "closed"}.</p><p>The pipes hum behind the wall. The nearby diagram describes their route.</p>${button("Turn the valve",
 "saga-valve", p.value)}`;
  if (p.action === "mechanism") {
    const m = saga.MECHANISMS[p.value], why = saga.mechanismReason(s, p.value);
    return `<p class="lede">${m.question}</p><p>${why || "15 min · 3 energy. A wrong answer never locks the route."}</p>${m.options.map((label,
 i) => button(label, "saga-mechanism", p.value, `data-choice="${i}" ${why ? "disabled" : ""}`)).join("")}${button("Read my hidden-city notes",
 "saga-tab", "hidden")}`;
  }
  if (p.action === "relic") return `<p class="lede">A curious little keepsake.</p>${button("Keep it in the field journal", "saga-relic", p.value)}`;
  if (p.action === "postcard") return `<p class="lede">A view worth keeping.</p>${button("Make a postcard · 10 min", "saga-postcard", p.value)}`;
  if (p.action === "rest") return button("Take a proper break · 30 min · +22 energy", "saga-rest");
  if (p.action === "intern") return `<p class="lede">Real work, a patient mentor, and a name badge spelled almost correctly.</p>${button("Internship · 60 min · 10 energy · earns $32",
 "saga-intern")}`;
  if (p.action === "parcel") return button("Collect the night crew’s parcel", "saga-night", "parcel");
  if (p.action === "night") {
    const step = s.saga.trips.nightSteps[saga.DESTINATIONS.indexOf(s.room)];
    return `<p class="lede">After the last bus, a different little town wakes up.</p><p>${s.minute < 1200 ? "The night crew arrives at 8 pm." : "The night crew has a spare guest bunk, a pot of soup, and a small problem involving biscuits."}</p>${step === 0 ? button("Offer to find the missing parcel",
 "saga-night", "help", s.minute < 1200 ? "disabled" : "") : step === 1 ? button("Find the parcel shelter", "saga-walk", "parcel") : step === 2 ? button("Deliver the parcel · supper & $18",
 "saga-night", "deliver") : '<p class="notice">You helped the night crew. This place remembers you.</p>'}${button("Stay in the guest bunk until morning · free",
 "saga-night", "camp", s.minute < 1200 ? "disabled" : "")}${button("Walk to the transit sign for a lift home", "saga-walk", "transit")}`;
  }
  return "";
}
export function local(s) {
  let links = "";
  if (["hall", "lab", "studio"].includes(s.room)) links += button("School years & electives", "saga-tab", "years");
  if (s.room === "studio") links += button("Enter the Student Union", "saga-union");
  if (["home", "hall"].includes(s.room) || saga.at(s, "field")) links += button("Family, mentors & people", "saga-tab", "people");
  return links ? `<div class="saga-local">${links}</div>` : "";
}
export function map(s) {
  const z = saga.ZONES[s.room];
  return `<p class="lede">${z.name}</p><p>${z.subtitle}. Tap a location or open ground to walk there.</p><canvas id="region-map" width="1024" height="768" aria-label="Local area map"></canvas><div class="map-legend">${[...z.spots,
 ...oddSpots(s), ...curioSpots(s).filter((p) => p.curio === "exit" || p.curio === "door" && s.curios.found.includes("canopy") || s.curios.clues.includes(p.curio))].filter((p) => p.action !== "parcel" || s.saga.trips.nightSteps[saga.DESTINATIONS.indexOf(s.room)] === 1).map((p) => button(p.name,
 p.type === "oddity" ? "odd-route" : p.type === "curiosity" ? "curio-route" : "saga-walk", p.odd || p.curio || p.id)).join("")}</div>`;
}
