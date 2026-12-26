import { BADGE_IDS, LIVERY_BADGES, calendarDate } from "./progress.js";
import { DAILY_RULES, LIVERY_ART, ruleForSeed, dailyRule } from "./fleet.js";
export const utcDay = (date = /* @__PURE__ */ new Date()) => Number(date.toISOString().slice(0, 10).replaceAll("-", ""));
export function weekKey(date = /* @__PURE__ */ new Date()) {
  const d = new Date(date);
  d.setUTCDate(d.getUTCDate() - (d.getUTCDay() + 6) % 7);
  return utcDay(d);
}
const dateObject = (key) => /* @__PURE__ */ new Date(`${String(key).slice(0, 4)}-${String(key).slice(4, 6)}-${String(key).slice(6, 8)}T00:00:00Z`);
export const dateLabel = (key) => calendarDate(key) ? dateObject(key).toLocaleDateString(void 0, { month: "short", day: "numeric", year: "numeric",
 timeZone: "UTC" }) : "Classic route";
const WEEKLY = [
  { name: "Neighbourhood Post", kind: "local", target: 60, description: "Deliver 60 parcels with Local engines." },
  { name: "Express Week", kind: "courier", target: 80, description: "Deliver 80 parcels with Courier engines." },
  { name: "Heavy Haul", kind: "freight", target: 100, description: "Deliver 100 parcels with Freight engines." },
  { name: "Valley Service", kind: null, target: 150, description: "Deliver 150 parcels with any engines." }
];
export function weeklyGoal(date = /* @__PURE__ */ new Date()) {
  const key = weekKey(date);
  return { ...WEEKLY[Math.floor(dateObject(key).getTime() / 6048e5) % 4], key };
}
export const BADGES = {
  efficient: { name: "Master Dispatcher", icon: "⌘", description: "Earn an efficiency medal from the Network view’s weekly contract." },
  first_post: { name: "First Post", icon: "✉", description: "Deliver 25 parcels in a railway.", reward: "Coastal Blue livery" },
  century: { name: "Century Service", icon: "100", description: "Deliver 100 parcels in a railway." },
  county: { name: "County Connection", icon: "⌘", description: "Grow a railway to 12 stations." },
  city: { name: "City Lights", icon: "▥", description: "Expand a town to level 4.", reward: "Golden Railway livery" },
  mixed_fleet: { name: "All Aboard", icon: "III", description: "Run Local, Courier and Freight engines together." },
  express_network: { name: "Fast Connections", icon: "⇄", description: "Build five express railways in one network." },
  daily_dispatch: { name: "Daily Dispatch", icon: "☀", description: "Meet a dated Daily Route’s delivery target.", reward: "Midnight Mail livery" },
  weekly_dispatch: { name: "Week Well Spent", icon: "★", description: "Complete a calendar-week objective.", reward: "Festival Green livery" },
  regular: { name: "Seasoned Conductor", icon: "IV", description: "Earn stamps on four different daily routes. No consecutive days needed." }
};
const retain = (values, max) => [...new Set(values)].sort((a, b) => a - b).slice(-max);
export function settleJournal(profile, run, events = [], date = /* @__PURE__ */ new Date()) {
  const j = profile.journal, before = new Set(j.badges), goal = weeklyGoal(date);
  let daily = false, weekly = false;
  const arrivals = events.filter((e) => e.type === "arrival");
  if (arrivals.length && goal.key >= j.weekly.key) {
    if (j.weekly.key !== goal.key) j.weekly = { key: goal.key, progress: 0 };
    for (const e of arrivals) if (!goal.kind || e.kind === goal.kind) j.weekly.progress = Math.min(goal.target, j.weekly.progress + e.count);
    if (j.weekly.progress >= goal.target && !j.weeks.includes(goal.key)) {
      j.weeks = retain([...j.weeks, goal.key], 52);
      weekly = true;
    }
  }
  if (run?.mode === "daily" && calendarDate(run.seed) && run.delivered >= dailyRule(run).goal && !j.days.includes(run.seed) && (j.days.length < 128 || run.seed > Math.min(...j.days))) {

    j.days = retain([...j.days, run.seed], 128);
    daily = true;
  }
  const delivered = Math.max(run?.delivered || 0, ...["standard", "daily", "calm"].map((k) => profile.records[k]));
  const earned = { efficient: (run?.metrics?.medals || 0) > 0, first_post: delivered >= 25, century: delivered >= 100, county: run?.towns.length >= 12,
 city: run?.towns.some((t) => t.level >= 4), mixed_fleet: new Set(run?.trains.map((t) => t.kind || "local")).size >= 3, express_network: run?.tracks.filter((e) => e.fast).length >= 5,
 daily_dispatch: j.days.length > 0, weekly_dispatch: j.weeks.length > 0, regular: j.days.length >= 4 };
  j.badges = BADGE_IDS.filter((id) => before.has(id) || earned[id]);
  return { badges: j.badges.filter((id) => !before.has(id)), daily, weekly };
}
export const liveryUnlocked = (journal, id) => Object.hasOwn(LIVERY_BADGES, id) && (!LIVERY_BADGES[id] || journal.badges.includes(LIVERY_BADGES[id]));
export function chooseLivery(profile, id) {
  if (!liveryUnlocked(profile.journal, id)) return false;
  profile.journal.livery = id;
  return true;
}
export function journalMarkup(profile, run, tab = "dispatches", date = /* @__PURE__ */ new Date()) {
  const j = profile.journal, today = utcDay(date), rule = DAILY_RULES[ruleForSeed(today)], goal = weeklyGoal(date), weekly = j.weekly.key === goal.key ? j.weekly.progress : 0,
 done = j.weeks.includes(goal.key), dailyDone = j.days.includes(today), current = run || profile.run;
  const dispatches = `<div class="dispatch-cards"><article class="dispatch-card daily-card"><span class="eyebrow">TODAY’S ROUTE · ${dateLabel(today)} UTC</span><h3>${rule.name}</h3><p>${rule.description}</p><strong>${dailyDone ? "✓ Dispatch stamp earned" : `Deliver ${rule.goal} parcels for a dispatch stamp`}</strong><small>First stamp unlocks Midnight Mail. Fresh rules every UTC day.</small><button id="journal-daily" class="primary">${current?.mode === "daily" && current.phase !== "ended" ? "Resume saved daily route" : "Play today’s route"} →</button></article><article class="dispatch-card weekly-card"><span class="eyebrow">THIS CALENDAR WEEK · FROM ${dateLabel(goal.key)} UTC</span><h3>${goal.name}</h3><p>${goal.description} Every game mode counts.</p><div class="journal-progress"><i style="width:${Math.min(100,
 weekly / goal.target * 100)}%"></i></div><strong>${done ? "✓ Weekly stamp earned" : `${weekly} / ${goal.target} deliveries`}</strong><small>First weekly stamp unlocks Festival Green. A new objective arrives each Monday.</small></article></div>${current?.mode === "daily" && current.phase !== "ended" ? `<div class="journal-note"><b>Your saved Daily Route · ${dateLabel(current.seed)}</b><span>${dailyRule(current).name} · ${Math.min(current.delivered,
 dailyRule(current).goal)} / ${dailyRule(current).goal} deliveries. Resume keeps its original rules and date, even after midnight.</span></div>` : ""}<p class="journal-note">Earn rewards at your own pace. Badges and liveries stay across new railways; missing a day never removes them. Starting a new railway asks before replacing your current one.</p><div class="stamp-history"><b>Recent dispatch stamps</b><span>${j.days.length ? j.days.slice(-8).reverse().map((day) => `<span class="date-stamp">✉ ${dateLabel(day)}</span>`).join("") : "Your first completed Daily Route earns a dated stamp here."}</span><small>${j.weeks.length} recent weekly stamps collected.</small></div>`;
  const badges = `<p class="journal-intro">${j.badges.length} / ${BADGE_IDS.length} badges earned. Your collection carries across railways.</p><div class="badge-grid">${Object.entries(BADGES).map(([id,
 b]) => `<article class="badge-card ${j.badges.includes(id) ? "earned" : "locked"}"><span class="badge-seal">${b.icon}</span><div><h3>${b.name}</h3><p>${b.description}</p>${b.reward ? `<small>Unlocks ${b.reward}</small>` : ""}<b>${j.badges.includes(id) ? "✓ Earned" : "In progress"}</b></div></article>`).join("")}</div>`;
  const liveries = `<p class="journal-intro">Give your fleet a new coat of paint. Liveries change appearance; every train keeps its strengths.</p><div class="livery-grid">${Object.entries(LIVERY_ART).map(([id,
 l]) => {
    const unlocked = liveryUnlocked(j, id), equipped = j.livery === id;
    return `<article class="livery-card ${unlocked ? "" : "locked"}"><canvas width="270" height="115" data-livery-art="${id}" aria-hidden="true"></canvas><h3>${l.name}</h3><p>${l.description}</p><button data-livery="${id}" ${!unlocked || equipped ? "disabled" : ""}>${equipped ? "✓ Equipped" : unlocked ? "Paint my fleet" : "Locked"}</button></article>`;
  }).join("")}</div>`;
  return `<div class="journal-heading"><div><p class="eyebrow">THE CONDUCTOR’S COLLECTION</p><h2 id="dialog-title">Your dispatch journal.</h2></div><button id="journal-close" aria-label="Close dispatch journal">×</button></div><div class="journal-tabs" role="group" aria-label="Journal section">${[["dispatches",
 "Dispatches"], ["badges", "Badges"], ["liveries", "Liveries"]].map(([id, name]) => `<button data-journal-tab="${id}" class="${tab === id ? "selected" : ""}" aria-pressed="${tab === id}">${name}</button>`).join("")}</div><div class="journal-content">${tab === "dispatches" ? dispatches : tab === "badges" ? badges : liveries}</div><div class="journal-footer"><span>Your collection saves with your railway.</span><button id="journal-done" class="primary">Back to the railway →</button></div>`;
}
