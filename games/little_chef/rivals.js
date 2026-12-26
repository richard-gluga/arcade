import { BOSSES, bossPortrait } from "./bosses.js";
import { SPOTS, money } from "./data.js";
import { chefFor, chefPortrait } from "./chefs.js";
import { rivalScoreAt } from "./progress.js";
import { rivalLock, activeRival } from "./engine.js";
export const bossAt = (spot) => BOSSES.find((b) => b.spot === spot);
const badge = (s, b) => s.rivals.wins[b.index] ? "✦ CHAMPION" : rivalLock(s, b.index) ? "LEVEL " + b.level + " CHALLENGE" : "INVITATION OPEN";
export function rivalsHTML(s) {
  return `<div class="rival-intro"><span class="eyebrow">THE MORROW BAY CHEF CIRCUIT</span><p>Four kitchens. Four reputations to earn. Challenge the town’s best cooks, collect their trophies, and bring your own little dream into the spotlight.</p><small>One duel per day, in place of your normal shift. No entry fee. Your chef skills and special powers count.</small></div><div class="rival-grid">${BOSSES.map((b) => {

    const lock = rivalLock(s, b.index), wins = s.rivals.wins[b.index];
    return `<button class="rival-card ${wins ? "conquered" : ""} ${lock ? "locked" : ""}" data-rival="${b.index}" style="--rival:${b.color}"><div class="rival-stage"><span class="rival-number">0${b.index + 1}</span><img src="${bossPortrait(b.index)}" alt="${b.name}"/><span class="rival-seal">${wins ? "✦" : "VS"}</span></div><div class="rival-card-copy"><span class="eyebrow">${badge(s,
 b)}</span><h3>${b.name}</h3><strong>${b.title}</strong><p>${b.event}</p><small>${SPOTS[b.spot].name} · ${b.duration}s</small><div class="rival-card-footer"><span>${wins ? b.trophy : money(b.cash) + " + " + b.xp + " XP"}</span><span>${lock ? "View →" : wins ? "Rematch →" : "Meet rival →"}</span></div></div></button>`;
  }).join("")}</div>`;
}
export function invitationHTML(s, id) {
  const b = BOSSES[id], lock = rivalLock(s, id), at = s.location === b.spot && Math.hypot(s.x - SPOTS[b.spot].x, s.y - SPOTS[b.spot].y) < 115,
 ready = !lock && s.phase === "planning" && !s.started && s.rivals.attemptDay !== s.day, won = !!s.rivals.wins[id], target = rivalScoreAt(id,
 b.duration, s.mode);
  return `<div class="rival-invitation" style="--rival:${b.color}"><div class="rival-hero"><img src="${bossPortrait(id)}" alt="${b.name}"><div><span class="eyebrow">${b.title}</span><h3>${b.name}</h3><blockquote>${b.quote}</blockquote><span class="rival-venue">${SPOTS[b.spot].name} · ${b.duration} seconds</span></div></div><p>${b.story}</p><div class="duel-terms"><div><small>BEAT THE RIVAL</small><b>${target} points</b><span>Finish with more to win${s.mode === "relaxed" ? " · gentler rival pace" : ""}.</span></div><div><small>${won ? "REMATCH PRIZE" : "FIRST VICTORY"}</small><b>${money(won ? b.rematchCash : b.cash)} + ${won ? b.rematchXP : b.xp} XP</b><span>${won ? b.trophy + " already earned" : b.trophy + " trophy"}</span></div></div><div class="rival-rules"><h4>Your judging card</h4><p><b>10</b> per correct order · <b>+2</b> quick service · <b>+3</b> every third consecutive correct serve.</p><p class="signature-rule">✦ ${b.signature}</p><p><b>−${id === 2 ? 8 : 3}</b> wrong order · <b>−2</b> burnt batch · <b>−4</b> customer leaving. Ties are draws.</p><h4>${b.special}</h4><p>${b.strategy}</p><small>Your usual sales and XP are yours to keep, even if you lose. The prize goes into your dream fund. Kai’s Time Pocket pauses the duel clock and rival scoring while your kitchen keeps moving. Menus pause both kitchens.</small></div>${won ? `<p class="rival-record">✦ ${s.rivals.wins[id]} wins · Personal best ${s.rivals.bests[id]} points</p>` : ""}<div class="rival-cta">${lock ? `<p>${lock}<${
""}/p>` : !ready ? `<p>${activeRival(s) ? "Finish your current duel first." : s.rivals.attemptDay === s.day ? "You’ve taken today’s challenge. A fresh invitation awaits tomorrow." : "Visit before opening your next shift to compete."}</p>` : at ? `<button class="primary" data-enter-rival="${id}">Accept the challenge →</button>` : `<button class="primary" data-travel="${b.spot}">Travel to ${SPOTS[b.spot].name} →</button>`}<button class="secondary" data-panel="rivals">All four rivals</button></div></div>`;
}
export function updateDuelHUD(s, root) {
  const c = activeRival(s);
  if (!c) return;
  const b = BOSSES[c.boss], score = rivalScoreAt(c.boss, s.clock, s.mode), left = Math.ceil(b.duration - s.clock), move = c.boss === 0 && s.clock >= 25 && s.clock < 45 ? "REGULARS’ RALLY" : c.boss === 1 && (s.clock >= 30 && s.clock < 45 || s.clock >= 65 && s.clock < 80) ? "PLATFORM RUSH" : c.boss === 3 && s.clock >= 90 ? "GRAND FINALE" : c.boss === 2 ? "CRITIC’S EYE" : b.event,
 key = c.boss + "/" + s.chef;
  if (root.dataset.duel !== key || !root.querySelector('[data-duel="player"]')) {
    root.dataset.duel = key;
    root.innerHTML = `<div class="duel-player"><img src="${chefPortrait(s.chef)}" alt=""><div><small>${chefFor(s).name}</small><b data-duel="player"></b></div></div><div class="duel-clock"><span data-duel="move"></span><b><span data-duel="time"></span><small>s</small></b><small data-duel="lead"></small></div><button class="duel-opponent" data-rival="${c.boss}"><div><small>${b.name}</small><b data-duel="opponent"></b></div><img src="${bossPortrait(c.boss)}" alt=""></button>`;
  }
  for (const [field, value] of Object.entries({ player: c.score, opponent: score, move, time: left, lead: c.score > score ? "YOU LEAD" : c.score === score ? "ALL SQUARE" : "CHASE THE LEAD" })) root.querySelector(`[data-duel="${field}"]`).textContent = value;
  root.querySelector(".duel-clock").classList.toggle("final-seconds", left <= 15);
  root.querySelector(".duel-opponent").setAttribute("aria-label", `${b.name}: ${score} points. View challenge rules.`);
}
export function rivalResultHTML(s) {
  const c = s.rivals.current;
  if (!c) return "";
  const b = BOSSES[c.boss], won = c.status === "won", score = rivalScoreAt(c.boss, s.clock, s.mode);
  return `<div class="rival-result ${won ? "victory" : ""}" style="--rival:${b.color}"><div class="rival-result-heading"><img src="${bossPortrait(c.boss)}" alt="${b.name}"><div><span class="eyebrow">${b.event}</span><h3>${won ? c.first ? b.trophy + " earned!" : "A champion returns." : c.status === "draw" ? "Honours even." : c.status === "forfeit" ? "Back to the kitchen." : "The rematch starts tomorrow."}</h3><p>${won ? b.win : b.lose}</p></div></div><div class="duel-result-score"><span><small>${chefFor(s).name}</small>${c.score}</span><b>${won ? "VICTORY" : c.status === "draw" ? "DRAW" : c.status === "forfeit" ? "FORFEIT" : "DEFEAT"}</b><span><small>${b.name}</small>${score}</span></div>${won ? `<div class="rival-prize">✦ ${c.first ? "New trophy · " : ""}+${money(c.reward)} dream fund · +${c.xp} prize XP</div>` : '<p class="rival-record">Your food sales and earned XP stay with you. Train, upgrade and try again.</p>'}<div class="rival-review"><span>${c.quick} quick orders</span><span>${c.signatures} signature bonuses</span><span>${c.mistakes} wrong orders</span><span>${c.burns} burnt batches</span></div><button class="secondary" data-panel="rivals">The chef circuit · ${s.rivals.wins.filter(Boolean).length} / 4 trophies →</button></div>`;
}
