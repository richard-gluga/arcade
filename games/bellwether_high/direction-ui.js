import { recommendations, projectStep, progressRatio, beforeSleep, careerStep } from "./direction.js";
import { PROJECTS } from "./content.js";
import { date } from "./core.js";
import { grade, YEARS, yearDestination, yearAdvanceReason } from "./saga.js";
import { esc } from "./ui.js";
export const taskButton = (t) => t ? `<button class="action" data-action="${t.action}" data-id="${esc(t.id)}">${esc(t.label)} ↗</button>` : "";
export function card(t) {
  return `<article class="card direction-card" data-goal="${esc(t.key)}"><span class="tag">${t.waiting ? "GROWING · TRY SOMETHING ELSE TODAY" : {
 care: "TAKE CARE", commitment: "SOMEONE IS WAITING", project: "A STEP TOWARD YOUR GOAL", event: "ON TODAY", career: "YOUR SCHOOL STORY", explore: "SOMETHING TO DISCOVER",
 people: "YOUR PEOPLE", ready: "READY TO COLLECT" }[t.group] || "MAKE TIME FOR THIS"}</span><h3>${esc(t.title)}</h3><p>${esc(t.text)}</p>${taskButton(t)}</article>`;
}
export function today(s, focus = "") {
  const tasks = recommendations(s, focus), c = s.saga.career;
  const selected = tasks.slice(0, 3);
  for (const group of ["career", "people", "explore"]) {
    const t = tasks.find((t2) => t2.group === group && !selected.includes(t2));
    if (t) selected.push(t);
  }
  for (const t of tasks) {
    if (selected.length >= 6) break;
    if (!selected.includes(t)) selected.push(t);
  }
  return `<section class="day-plan"><span class="tag">${date(s).weekday.toUpperCase()} · YOUR PACE</span><h3>One thing to try today.</h3><p>Pick a small win, a person or a little mystery. These suggestions change with your day.</p><details class="chapter-details"><summary>Your school story · ${c.projects.filter(Boolean).length}/4 capstones</summary><div class="chapter-track">${YEARS.map((name,
 i) => `<span class="${c.projects[i] ? "complete" : i === grade(s) - 1 ? "current" : ""}"><small>${c.projects[i] ? "✓" : i + 1}</small>${name}</span>`).join("")}</div><p class="pace-note">Three elective credits + a capstone complete a chapter. You can then skip ahead at home or the school office, or enjoy every day.</p></details></section>${focus ? `<div class="notice">Following “${esc(PROJECTS.find((p) => p.id === focus)?.name || "your project")}” in your quest book. This device remembers your choice for this story. <button class="action" data-action="unfollow-project">Choose suggestions automatically</button></div>` : ""}<div class="grid today-grid">${selected.map(card).join("")}</div><details class="more-possibilities"><summary>More possibilities · ${Math.max(0,
 tasks.length - selected.length)}</summary><div class="grid">${tasks.filter((t) => !selected.includes(t)).map(card).join("")}</div></details><div class="notice"><b>Why grow?</b><p>Knowledge opens inventions, hidden machinery and study futures. Creativity opens crafts, performances and an arts future. Fitness at 25 / 60 reduces running energy use by 25% / 50%. Friendship at 20 opens adventures and companions; 40 counts toward projects. Your permanent places, perks and story choices are the real rewards.</p><button class="action" data-action="planner-tab" data-id="projects">Choose a longer project</button><button class="action" data-action="guide-open">Learn the basics</button></div>`;
}
export function projectAdvice(s, p, focus = "") {
  if (s.done.includes(p.id)) return '<p class="project-next">Part of your story. Your rewards and unlocks are already yours.</p>';
  const t = projectStep(s, p);
  return `<div class="project-next"><b>${Math.round(progressRatio(s, p) * 100)}% of requirements met</b><p>${esc(t.text)}</p>${t.action === "project" ? "" : taskButton(t)}<button class="action" data-action="follow-project" data-id="${p.id}">${focus === p.id ? "Following this project ✓" : "Follow this project"}</button></div>`;
}
export function sleepNotes(s) {
  const notes = beforeSleep(s);
  return notes.length ? `<details class="sleep-notes" open><summary>Before you turn in</summary><ul>${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul><button class="action" data-action="planner-tab" data-id="today">Check today’s plan</button></details>` : "";
}
export function morning(s) {
  let t = recommendations(s).find((t2) => t2.group !== "commitment") || careerStep(s);
  if (t.action === "project") t = { ...t, action: "planner-tab", id: "projects", label: "Collect in Projects" };
  return `<section class="morning-plan"><h3>One thing to look forward to</h3>${card(t)}<button class="action" data-action="planner-tab" data-id="today">See today’s possibilities</button></section>`;
}
export function yearCard(s) {
  const y = grade(s) - 1;
  if (!s.saga.career.projects.slice(0, y + 1).every(Boolean) || s.day >= 448 || s.saga.career.ending) return "";
  const why = yearAdvanceReason(s);
  return `<article class="card year-turn"><span class="tag">YOU HAVE EARNED A NEW CHAPTER</span><h3>${y === 3 ? "Graduation is waiting" : "Ready for " + YEARS[y + 1] + " year?"}</h3><p>Keep playing at your own pace, or move the calendar to day ${yearDestination(s)}. Your unfinished projects and discoveries remain available.</p><p>${esc(why || "You are ready. Preview the calendar change before choosing.")}</p><button class="action" data-action="year-preview" ${why ? "disabled" : ""}>Preview turning the page</button></article>`;
}
export function yearPreview(s) {
  const target = yearDestination(s), why = yearAdvanceReason(s);
  return `<p class="lede">From day ${s.day} to day ${target} · ${grade(s) < 4 ? YEARS[grade(s)] + " year" : "graduation day"}.</p><p>You keep your money, inventory, friends, projects, clubs and discoveries. Crops and recovery receive one normal night. Waiting projects become ready, and the season’s calendar moves forward.</p><p class="notice">Skipped days grant no wages, class credit or repeated daily rewards. Seasonal events repeat next year. Outstanding promises and your paper double’s appointment must be handled first.</p>${why ? `<p class="notice">${esc(why)}</p>` : ""}<div class="row"><button class="action" data-action="saga-tab" data-id="years">Keep enjoying this year</button><button class="primary" data-action="year-advance" ${why ? "disabled" : ""}>Turn the page →</button></div>`;
}
