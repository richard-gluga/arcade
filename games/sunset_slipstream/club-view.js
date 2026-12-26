import { CARS, selectedBuild, vehicleSpec } from "./sunset-slipstream-garage.js";
import { TRACKS, standings, DRIVERS } from "./sunset-slipstream-tracks.js";
import { LICENSES, EVENTS, RIVALS, MEDALS, licenseReward, trialTargets, trialMedal, entryReason, fittedCost, licenseValue } from "./sunset-slipstream-club.js";
import { ghostSetupReason } from "./club.js";
import { carArt } from "./vehicle-art.js";
const cash = (n) => "$" + Math.floor(n).toLocaleString("en");
export const lapTime = (ms) => ms === null ? "—" : `${Math.floor(ms / 6e4)}:${(ms / 1e3 % 60).toFixed(3).padStart(6, "0")}`;
const badge = (n) => `<span class="medal-badge medal-${n}">${n ? "◆ " + MEDALS[n].toUpperCase() : "◇ UNRANKED"}</span>`;
const medalLine = (targets, unit) => `<div class="medal-targets">${targets.map((t, i) => `<span class="medal-${i + 1}">${["B", "S", "G"][i]} <b>${t.toFixed(1)} ${unit}</b></span>`).join("")}</div>`;
export function clubHTML(c, tab = "license") {
  const b = c.club, car = selectedBuild(c), active = b.run && !b.run.activity.settled;
  return `<div class="club-toolbar"><button id="club-career">← CAREER</button><button id="club-garage">GARAGE & SETUP ↗</button><strong>${cash(c.wallet)}</strong></div>
 <p class="club-intro">Find your next challenge. Earn your license, chase a ghost, settle a rivalry, or build for a new championship.</p>
 <nav class="club-tabs" aria-label="Motorsport Club section">${[["license", "LICENSE SCHOOL"], ["trial", "GHOST LAPS"], ["duel", "RIVALS"], ["event",
 "SPECIAL EVENTS"]].map(([id, label]) => `<button data-club-tab="${id}" aria-pressed="${tab === id}" class="${tab === id ? "selected" : ""}">${label}</button>`).join("")}</nav>
 ${active ? `<section class="club-resume"><div><span class="eyebrow">SAVED ${b.run.mode.toUpperCase()} RUN</span><strong>${activityName(b.run)}</strong></div><button id="club-resume">RESUME →</button><button id="club-retire">RETIRE</button></section>` : ""}
 <div class="club-summary"><span>LICENSE <b>${b.licenses.reduce((n, l) => n + l.medal, 0)} / 18</b></span><span>TIME ATTACK <b>${b.ghosts.reduce((n,
 g, i) => n + (g ? trialMedal(TRACKS[i], g.time) : 0), 0)} / ${TRACKS.length * 3}</b></span><span>EVENT TITLES <b>${b.eventTitles}</b></span></div>
 ${tab === "license" ? licensesHTML(c) : tab === "trial" ? trialsHTML(c) : tab === "duel" ? rivalsHTML(c) : eventsHTML(c)}
 <p class="club-footnote">${tab === "license" ? "Loaner cars and setups are supplied. Rewards pay only when you improve a medal." : `Selected: ${CARS[car.car].name} · ${vehicleSpec(car).mass} kg · ${cash(fittedCost(car))} fitted build. Your build is saved when the run starts.`}</p>`;
}
function licensesHTML(c) {
  return `<section class="license-rewards"><strong>YOUR LICENSE. YOUR NEXT CAR.</strong><span>All bronze → Zephyr R + Academy chevrons</span><span>All gold → Solstice R + Gold license livery</span><small>Already own a prize car? Its purchase price is refunded once.</small></section><div class="club-grid">${LICENSES.map((l) => {

    const r = c.club.licenses[l.id];
    return `<article class="club-card"><div class="club-card-top"><span class="eyebrow">TEST 0${l.id + 1} · LOANER</span>${badge(r.medal)}</div><h3>${l.name}</h3><p>${l.tip}</p><div class="club-objective">${l.goal}</div>${medalLine(l.targets,
 l.id === 4 ? "s slide" : l.id === 5 ? "boosts" : "s")}<small>${CARS[l.car].name} · ${TRACKS[l.track].name}</small><div class="club-card-bottom"><span>${r.best === null ? "First medal: " + cash(300) : "BEST " + r.best.toFixed(2) + " " + l.unit}<small>Gold total: ${cash(licenseReward(3))}</small></span><button data-club-launch="license" data-id="${l.id}">${r.medal ? "RETRY TEST" : "TAKE TEST"} →</button></div></article>`;
  }).join("")}</div>`;
}
function trialsHTML(c) {
  return `<p class="club-intro">One standing-start lap, no traffic. Your fastest run becomes a translucent ghost with live time gaps and sector splits. Each ghost remembers its exact car and setup.</p><div class="club-grid trial-grid">${TRACKS.map((t) => {

    const g = c.club.ghosts[t.id], reason = ghostSetupReason(c, t.id);
    return `<article class="club-card trial-card" style="--track:${t.accent}"><span class="eyebrow">CIRCUIT ${String(t.id + 1).padStart(2, "0")}</span><h3>${t.name}</h3><strong class="lap-best">${g ? lapTime(g.time) : "SET YOUR LAP"}</strong>${badge(g ? trialMedal(t,
 g.time) : 0)}${g ? `<div class="ghost-build">${carArt(g.build)}<span>${CARS[g.build.car].name}<small>${vehicleSpec(g.build).power} hp · ${vehicleSpec(g.build).mass} kg</small></span></div>` : `<p>${t.subtitle}</p>`}${medalLine(trialTargets(t),
 "s")}<button data-club-launch="trial" data-id="${t.id}">${g ? "RACE YOUR GHOST" : "START TIME TRIAL"} →</button>${g ? `<button class="ghost-setup" data-ghost-setup="${t.id}" ${reason ? "disabled" : ""}>LOAD GHOST SETUP</button><small>${reason || "Load its fitted parts and tuning into your owned car."}</small>` : ""}</article>`;
  }).join("")}</div>`;
}
function rivalsHTML(c) {
  return `<p class="club-intro">Career and special-event races build your head-to-head history. Challenge a rival here for a two-lap rematch and an extra driving objective.</p><div class="club-grid">${RIVALS.map((r,
 i) => {
    const record = c.club.rivals[i];
    return `<article class="club-card rival-card"><div class="rival-portrait rival-${i}" aria-hidden="true"><span>${r.name[0]}</span></div><div class="rival-name"><span class="eyebrow">${r.style}</span><h3>${r.name}</h3></div><blockquote>“${record.streak > 0 ? r.win : r.quote}”</blockquote><div class="rival-record"><span>WINS <b>${record.wins}</b></span><span>LOSSES <b>${record.losses}</b></span><span>STREAK <b>${record.streak}</b></span></div><div class="club-objective">${r.challenge}</div><small>${TRACKS[r.track].name} · 2 laps · ${cash(r.prize)} challenge prize</small><button data-club-launch="duel" data-id="${i}">${record.wins + record.losses ? "REMATCH" : "CHALLENGE"} ${r.name.toUpperCase()} →</button></article>`;
  }).join("")}</div>`;
}
function eventStandings(e) {
  return `<div class="event-standings"><span class="eyebrow">${EVENTS[e.id].name} · ${e.results.length}/3 ROUNDS</span><ol>${standings(e.results).map((d) => `<li class="${d.id === 0 ? "is-you" : ""}"><span>${DRIVERS[d.id]}</span><b>${d.points} PTS</b></li>`).join("")}</ol>${!e.paid ? '<button id="club-abandon-event">LEAVE CHAMPIONSHIP</button>' : "<strong>CHAMPIONSHIP COMPLETE</strong>"}</div>`;
}
function eventsHTML(c) {
  const current = c.club.event;
  return `${current ? eventStandings(current) : ""}<div class="club-grid">${EVENTS.map((e) => {
    const reason = entryReason(e.id, selectedBuild(c)), ongoing = current?.id === e.id && !current.paid;
    return `<article class="club-card event-card"><span class="eyebrow">${e.subtitle}</span><h3>${e.name}</h3><div class="event-rule">${e.rule}</div><ol class="event-routes">${e.tracks.map((id,
 i) => `<li><span>0${i + 1}</span>${TRACKS[id].name}<small>${e.laps} laps</small></li>`).join("")}</ol><p>Race podiums ${[1, 0.6, 0.3].map((n) => cash(e.prize * n)).join(" / ")}.<br>Championship podium bonus ${[1,
 0.6, 0.3].map((n) => cash(e.bonus * n)).join(" / ")}.</p><small>${c.club.eventBests[e.id] ? "BEST FINISH: " + c.club.eventBests[e.id] + " / 6" : "Your first trophy is waiting."}</small><button data-club-launch="event" data-id="${e.id}" ${reason ? "disabled" : ""}>${ongoing ? "RACE ROUND " + (current.results.length + 1) : "ENTER CHAMPIONSHIP"} →</button><small class="entry-reason ${reason ? "blocked" : "eligible"}">${reason || "YOUR BUILD IS ELIGIBLE"}</small></article>`;
  }).join("")}</div>`;
}
export const activityName = (r) => r.mode === "license" ? LICENSES[r.activity.id].name : r.mode === "trial" ? TRACKS[r.track].name + " time trial" : r.mode === "duel" ? "Rematch: " + RIVALS[r.activity.id].name : EVENTS[r.activity.id].name + " · round " + (r.activity.round + 1);
export function briefingHTML(mode, id, c) {
  const l = LICENSES[id], r = RIVALS[id], e = EVENTS[id];
  return `<p class="club-brief">${mode === "license" ? l.tip : mode === "duel" ? `“${r.quote}”<br><br><b>${r.challenge}.</b> Finish the two-lap race ahead of ${r.name} and meet the objective to earn ${cash(r.prize)}.` : mode === "trial" ? "A standing-start lap with no traffic. Beat your personal best, follow its ghost, and compare the sector splits. Nitro is allowed." : `${e.rule}. Three rounds of ${e.laps} laps each. Podium finishes pay cash; points carry through the championship.`}</p>${mode === "license" ? `<div class="club-objective">${l.goal}</div>${medalLine(l.targets,
 l.id === 4 ? "s slide" : l.id === 5 ? "boosts" : "s")}` : ""}<p class="club-footnote">${mode === "license" ? "LOANER: " + CARS[l.car].name : "YOUR CAR: " + CARS[selectedBuild(c).car].name} · Arrow keys / WASD or touch controls · Space / N₂O for boost</p><button id="club-go" class="primary">TO THE GRID <span>→</span></button><button id="club-cancel" class="text-button">BACK TO THE CLUB</button>`;
}
export function clubResultHTML(c, receipt = null) {
  const r = c.club.run, a = r.activity, success = r.status === "won", rival = r.mode === "duel" ? RIVALS[a.id] : null;
  const title = r.mode === "trial" ? success ? "LAP COMPLETE" : "LAP RETIRED" : r.mode === "license" ? a.medal ? MEDALS[a.medal].toUpperCase() + " LICENSE" : "KEEP PRACTICING" : r.mode === "duel" ? a.medal ? "RIVAL CHALLENGE WON" : r.order[0] === 0 ? "RACE WON · OBJECTIVE MISSED" : "RIVAL GETS THIS ONE" : r.status === "lost" ? "RETIRED" : `POSITION ${r.order.indexOf(0) + 1} / 6`;
  return `<div class="club-result-heading">${badge(a.medal)}<h3>${title}</h3><p>${activityName(r)}</p></div>${rival ? `<blockquote class="rival-quote">“${a.medal ? rival.win : rival.lose}” — ${rival.name}</blockquote>` : ""}<div class="result-stats"><div><span>RUN TIME</span><strong>${lapTime(Math.round((r.finish || r.elapsed) * 1e3))}</strong></div><div><span>PRIZE MONEY</span><strong>${cash(a.payout)}</strong></div></div>${r.mode === "license" ? `<div class="club-objective">${LICENSES[a.id].goal}</div><p class="club-feedback">${licenseFeedback(r)}</p><p>Personal best: ${c.club.licenses[a.id].best?.toFixed(2) || "—"} ${LICENSES[a.id].unit}. Medal improvements pay the difference; retries never pay the same medal twice.</p>` : r.mode === "trial" ? `<p class="club-feedback">${receipt?.newGhost ? "NEW PERSONAL BEST · GHOST SAVED" : "BEST " + lapTime(c.club.ghosts[r.track]?.time ?? null)}</p><div class="trial-splits">${[...a.splits,
 ...r.status === "won" ? [Math.round(r.finish * 1e3)] : []].map((t, i) => `<span>SECTOR ${i + 1} <b>${lapTime(t - (i ? a.splits[i - 1] : 0))}</b>${receipt?.sectorDeltas ? `<small>${receipt.sectorDeltas[i] > 0 ? "+" : ""}${(receipt.sectorDeltas[i] / 1e3).toFixed(3)}s vs previous best</small>` : ""}</span>`).join("")}</div>` : ""}${receipt?.prizeCars.length ? `<div class="license-rewards"><strong>PRIZE CAR AWARDED</strong>${receipt.prizeCars.map((id) => `<span>${CARS[id].name} · ready in your garage</span>`).join("")}</div>` : ""}${r.mode === "event" ? eventStandings(c.club.event) : ""}<p class="club-footnote">${r.skill.cleanPasses} clean passes · best chain ×${r.skill.bestChain} · ${r.skill.slings} slingshots · ${r.skill.hits} contacts</p><div class="club-result-actions"><button id="club-again" class="primary">${r.mode === "event" && !c.club.event.paid ? "NEXT ROUND" : "RACE AGAIN"} <span>→</span></button><button id="club-results-hub">MOTORSPORT CLUB</button><button id="club-results-garage">GARAGE & SETUP</button></div>`;
}
function licenseFeedback(r) {
  const a = r.activity, s = r.skill;
  if (a.id === 0) return r.status === "won" ? `Stopped in the box in ${r.elapsed.toFixed(2)} s.` : "Brake earlier and come to a complete stop inside the blue box.";
  if (a.id === 2) return `${s.gatesHit}/5 gates hit. Begin steering toward the next gate before it reaches the car.`;
  if (a.id === 3) return `${s.cleanPasses} clean passes · ${s.hits} contacts. Three clean passes and no contact are required.`;
  if (a.id === 4) return `${s.drift.toFixed(2)} seconds of controlled sliding. Stay on the asphalt above 105 km/h.`;
  if (a.id === 5) return `${s.slings} slingshot boosts. Charge behind a car, then pull out.`;
  return `${s.offroad.toFixed(2)} seconds off road · adjusted time ${licenseValue(a.id, r).toFixed(2)} s.`;
}
