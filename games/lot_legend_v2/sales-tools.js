import { baseCarCommission } from "./characters.js";
import { familyOf, featuredBonus, featuredCar } from "./inventory.js";
import { CARS, TYPES, EXTRAS, EVENTS, DAYS, DAY_SECONDS } from "./content.js";
export const carFit = (c, car) => Math.round((car.stats[TYPES[c.type].need] * 0.7 + car.stats[TYPES[c.type].second] * 0.3) * 20);
export const COFFEE_MINUTES = 45, COFFEE_COST = 5, BINGO_PRIZE = 750;
export const coffeeActive = (s, c) => c.status === "browsing" && c.coffeeUntil > s.time;
export const coffeeLeft = (s, c) => Math.max(0, Math.ceil((c.coffeeUntil - s.time) / DAY_SECONDS * 480 - 1e-7));
export function recommendation(s, c) {
  return CARS.map((car, i) => ({ car: i, fit: carFit(c, car), commission: baseCarCommission(s, car) + featuredBonus(s, i) })).filter((o) => s.daily.stock[o.car] > 0 && CARS[o.car].price <= c.budget).sort((a,
 b) => b.fit - a.fit || b.commission - a.commission)[0] || null;
}
export function plannedCustomers(s, sort = "urgent") {
  return s.customers.filter((c) => c.status === "browsing").sort((a, b) => {
    if (sort === "commission") return (recommendation(s, b)?.commission ?? 0) - (recommendation(s, a)?.commission ?? 0) || a.id - b.id;
    if (sort === "fit") return (recommendation(s, b)?.fit ?? 0) - (recommendation(s, a)?.fit ?? 0) || a.id - b.id;
    return Number(coffeeActive(s, a)) - Number(coffeeActive(s, b)) || a.patience - b.patience || a.id - b.id;
  });
}
const tasks = {
  variety: { title: "Two-car personality", line: "Sell two different models. Become versatile on company time.", goal: 2, count: (s) => new Set(s.daily.deals.map((d) => d.car)).size },
  useful: { title: "An extra with a purpose", line: "Sell an extra that matches a buyer’s priorities. Legal has framed the receipt.", goal: 1,
 count: (s) => s.daily.deals.filter((d) => d.extra >= 0 && EXTRAS[d.extra].need.some((n) => [TYPES[d.type].need, TYPES[d.type].second].includes(n))).length },
  budget: { title: "An affordable plot twist", line: "Sell a car with 70%+ fit at or below the buyer’s original budget.", goal: 1, count: (s) => s.daily.deals.filter((d) => d.fit >= 70 && d.price <= d.budget).length },
  featured: { title: "Move the boss’s favourite", line: "Sell today’s featured car. Apparently the balloons chose it.", goal: 1, count: (s) => s.daily.deals.filter((d) => d.car === featuredCar(s)).length },
  family: { title: "Room for actual humans", line: "Sell a family or work vehicle. Cupholders do not count as seats.", goal: 1, count: (s) => s.daily.deals.filter((d) => [1,
 4].includes(familyOf(d.car))).length },
  extra: { title: "Would you like fries with that?", line: "Sell any optional extra. Fries remain unavailable.", goal: 1, count: (s) => s.daily.deals.filter((d) => d.extra >= 0).length },
  big: { title: "A comma in your commission", line: "Earn at least $1,200 commission on one car. Practise your humble face.", goal: 1, count: (s) => s.daily.deals.filter((d) => d.earned >= 1200).length },
  green: { title: "Virtue signalling, literally", line: "Sell today’s eco model. The brochure is now a moral high ground.", goal: 1, count: (s) => s.daily.deals.filter((d) => familyOf(d.car) === 2).length },
  honest: { title: "The fern’s day off", line: "Close a sale without any pressure tactics. We checked: it is possible.", goal: 1, count: (s) => s.daily.deals.filter((d) => d.tactics.length === 0).length },
  late: { title: "The microwave can wait", line: "Close a sale at 2 PM or later. Dinner is already disappointed.", goal: 1, count: (s) => s.daily.deals.filter((d) => d.minute >= 300).length },
  sporty: { title: "Midlife delivery service", line: "Sell a sports or luxury model. Hair transplant sold separately.", goal: 1, count: (s) => s.daily.deals.filter((d) => [3,
 5].includes(familyOf(d.car))).length },
  buyers: { title: "Know your audience. Both of them.", line: "Sell to two different buyer types. Reuse the handshake, not the pitch.", goal: 2,
 count: (s) => new Set(s.daily.deals.map((d) => d.type)).size }
};
const boards = [["variety", "useful", "budget"], ["featured", "family", "extra"], ["big", "budget", "variety"], ["green", "honest", "useful"],
 ["family", "late", "budget"], ["sporty", "extra", "buyers"], ["variety", "honest", "buyers"], ["featured", "big", "extra"]];
export function bingoTasks(s) {
  return boards[((s.month - 1) * DAYS + s.day - 1) % boards.length].map((id) => {
    const t = tasks[id], count = Math.min(t.goal, t.count(s));
    return { id, title: t.title, line: t.line, goal: t.goal, count, done: count >= t.goal };
  });
}
export const bingoComplete = (s) => bingoTasks(s).every((t) => t.done);
const roads = [
  [
    { id: "school", stat: "safety", title: "The school-zone shuffle", line: "Let the safety systems do the showing off." },
    { id: "ramp", stat: "performance", title: "The on-ramp audition", line: "Demonstrate acceleration. Obey the speed limit; it has witnesses." },
    { id: "coast", stat: "economy", title: "The fuel-economy crawl", line: "Watch the fuel gauge move less than Chad’s conscience." }
  ],
  [
    { id: "boot", stat: "space", title: "The imaginary flat-pack challenge", line: "Show the boot. Mime a wardrobe. Commit to the bit." },
    { id: "valet", stat: "luxury", title: "The hotel valet loop", line: "Demonstrate the interior. Briefly become the sort of person who has a valet." },
    { id: "park", stat: "green", title: "The scenic green detour", line: "Let the emissions credentials speak. Please do not rev at a tree." }
  ]
];
export function driveChoices(round) {
  return roads[round] || [
    { id: "straight", title: "“Here’s what it does well. And what it doesn’t.”", line: "A strong fit earns +8 commitment; an honest mismatch earns +3." },
    { id: "boast", title: "“The valet thought you owned the hotel.”", line: "Status buyers love a capable luxury or performance car (+12). Other buyers or weak cars see through it (−10)." },
    { id: "radio", title: "[Turn up the radio until the questions stop.]", line: "Just-looking buyers enjoy the vibe (+5). Everyone else notices (−8)." }
  ];
}
export function driveEffect(c, car, round, id) {
  const choice = driveChoices(round).find((o) => o.id === id);
  if (!choice) return null;
  const t = TYPES[c.type];
  if (choice.stat) {
    const grade = car.stats[choice.stat], priority = t.need === choice.stat ? 6 : t.second === choice.stat ? 3 : 0, amount = grade * 2 - 5 + priority;
    return { amount, line: grade <= 2 ? "“You called that a feature. I believe the technical term is a situation.”" : priority ? "“That’s actually what I needed to see. I hate how well this is working.”" : "“Nice demonstration. Now, about the thing I actually came in for…”" };
  }
  if (id === "straight") return { amount: carFit(c, car) >= 70 ? 8 : 3, line: "“An honest limitation? From a dealership? I’m writing down the date.”" };
  if (id === "boast") {
    const good = [2, 4].includes(c.type) && Math.max(car.stats.performance, car.stats.luxury) >= 4;
    return { amount: good ? 12 : -10, line: good ? "“Did they really? Let’s do another lap past reception.”" : "“The valet was a parking meter. I was there.”" };
  }
  return { amount: c.type === 7 ? 5 : -8, line: c.type === 7 ? "“Okay, this is my song. The car is becoming a music accessory.”" : "“The bass is impressive. My question about the car remains impressively unanswered.”" };
}
export const driveHeading = (round) => ["01 · PICK YOUR PROVING GROUND", "02 · MAKE IT PERSONAL", "03 · THE RIDE BACK"][round];
export function driveArt(car, round) {
  return `<svg class="drive-art" viewBox="0 0 600 210" role="img" aria-label="${car.name} on the Sunset Motors test route"><defs><linearGradient id="road-sky" x2="0" y2="1"><stop stop-color="#aacbc3"/><stop offset="1" stop-color="#f3e3bc"/></linearGradient></defs><rect width="600" height="210" rx="12" fill="url(#road-sky)"/><circle cx="485" cy="43" r="25" fill="#f7d58a"/><path d="M0 118L90 60 175 100 264 53 350 116 460 84 600 111V210H0" fill="#91ac88"/><g fill="#5e8875"><path d="M25 128V60L6 85H16L0 108H25M548 133V52L525 83H536L517 112H548"/><path d="M370 127V70L350 97H360L345 119H370"/></g><g transform="translate(72 76)"><rect width="104" height="48" rx="4" fill="#f3ecd3"/><rect x="7" y="6" width="90" height="35" rx="3" fill="#3c6758"/><text x="52" y="21" text-anchor="middle" fill="#f8e7b9" font-size="10" font-family="sans-serif">${["NO PRESSURE",
 "ALMOST SOLD", "BACK TO THE LOT"][round]}</text><text x="52" y="33" text-anchor="middle" fill="#d9d5ae" font-size="7" font-family="sans-serif">${["EXCEPT THE TARGETS",
 "PLEASE ACT NATURAL", "THE FERN MISSES YOU"][round]}</text><path d="M15 48V63M89 48V63" stroke="#6e725e" stroke-width="5"/></g><path d="M0 137H600V210H0" fill="#616f69"/><path d="M0 144H600M0 202H600" stroke="#d6d6b5" stroke-width="3"/><path class="road-stripes" d="M-80 175H680" stroke="#eee2b5" stroke-width="3" stroke-dasharray="35 30"/><g class="drive-car" transform="translate(265 127)"><ellipse cx="54" cy="61" rx="78" ry="9" fill="#30483e55"/><path d="M-13 29L9 24 30 3H88L113 23 135 30V54H-13Z" fill="${car.color}" stroke="#315b4d" stroke-width="2"/><path d="M21 24L38 7H59V24ZM65 7H84L105 24H65Z" fill="#4c7779"/><path d="M41 8L28 22M89 12L99 22" stroke="#bbd8ca" stroke-width="3"/><rect x="-9" y="34" width="11" height="6" rx="2" fill="#e8a56b"/><rect x="122" y="32" width="12" height="7" rx="2" fill="#fff0b6"/><path d="M5 45H120" stroke="#fff4cd88" stroke-width="3"/><circle cx="19" cy="53" r="15" fill="#2f4942"/><circle cx="105" cy="53" r="15" fill="#2f4942"/><circle cx="19" cy="53" r="7" fill="#a7b9aa"/><circle cx="105" cy="53" r="7" fill="#a7b9aa"/><path d="M67 28h10" stroke="#486959" stroke-width="3"/></g></svg>`;
}
