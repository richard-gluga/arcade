import { projects, projectReady } from './vault.js'
import { par, hulls, missions, weapons, fits, factors } from './data.js'
export const initial = () => ({
  version: 1,
  rev: 0,
  credits: 350,
  xp: 0,
  plans: 0,
  records: { highScore: 0 },
  wins: [],
  ciphers: [],
  research: [],
  protocol: -1,
  bay: [0, 1, 2],
  owned: [0, 1, 2],
  gear: [0, 1, 2, 3, 8],
  parts: [0, 4, 8],
  trees: [0, 0, 0],
  kits: hulls.map((h) => ({ guns: [...h.guns], active: [...h.active], parts: [0, 4, 8], paint: 0 })),
  mastery: weapons.map(() => 0),
  mods: weapons.map(() => []),
  aces: [0, 0, 0],
  history: [],
  maps: missions.map(() => ({ seen: [], medals: [], best: 0 })),
  prefs: {
    tips: true,
    radio: true,
    large: false,
    intro: true,
    tank: false,
    assist: true,
    sound: true,
    music: true,
    shake: true,
    layout: 0,
    quality: 2,
  },
})
const int = (n, limit = 1e9) => Number.isSafeInteger(n) && n >= 0 && n <= limit
const list = (a, n, f) => Array.isArray(a) && a.length === n && a.every(f)
const ids = (a, n) =>
  Array.isArray(a) && a.length <= n && new Set(a).size === a.length && a.every((i) => int(i, n - 1))
// Validate old records before expanding them. Keep the SDK schema and the
// original item IDs so upgrades work for guest and signed-in pilots alike.
export function upgrade(s) {
  if (s.maps.length !== 16) return s
  const expanded = initial()
  for (const key of ['kits', 'maps', 'mods', 'mastery']) expanded[key].splice(0, s[key].length, ...s[key])
  return {
    ...s,
    kits: expanded.kits,
    maps: expanded.maps,
    mods: expanded.mods,
    mastery: expanded.mastery,
    research: [],
    ciphers: [],
    protocol: -1,
  }
}
export function validate(s) {
  try {
    const old = s?.maps?.length === 16,
      vehicles = old ? 7 : hulls.length,
      arms = old ? 14 : weapons.length
    return (
      s?.version === 1 &&
      [s.rev, s.credits, s.xp, s.plans, s.records.highScore].every((x) => int(x)) &&
      ids(s.wins, old ? 15 : missions.length) &&
      !s.wins.includes(15) &&
      (old ||
        (ids(s.ciphers, 3) &&
          ids(s.research, projects.length) &&
          (s.protocol === -1 ||
            (s.research.includes(s.protocol) && projects[s.protocol].weapon === undefined)))) &&
      ids(s.owned, vehicles) &&
      ids(s.gear, arms) &&
      ids(s.parts, 12) &&
      ids(s.bay, vehicles) &&
      s.bay.length === 3 &&
      s.bay.every((i) => s.owned.includes(i)) &&
      list(s.trees, 3, (x) => int(x, 4)) &&
      list(s.aces, 3, (x) => int(x, arms + 1)) &&
      list(
        s.kits,
        vehicles,
        (k, i) =>
          ids(k.parts, 12) &&
          k.parts.length === 3 &&
          k.parts.every((v, j) => Math.floor(v / 4) === j) &&
          int(k.paint, 4) &&
          ids(k.active, 11) &&
          k.active.length === 2 &&
          k.guns.every((w) => Number.isInteger(w) && w < arms) &&
          fits(i, k),
      ) &&
      list(s.mastery, arms, (x) => int(x)) &&
      list(s.mods, arms, (a) => ids(a, 4) && a.length <= 2) &&
      list(s.maps, old ? 16 : missions.length, (m) => int(m.best) && ids(m.medals, 3) && ids(m.seen, 512)) &&
      Array.isArray(s.history) &&
      s.history.length <= 3 &&
      s.history.every((a) => list(a, 6, (x) => int(x))) &&
      ['tank', 'assist', 'sound', 'music', 'shake'].every((k) => typeof s.prefs[k] === 'boolean') &&
      ['tips', 'radio', 'large', 'intro'].every(
        (k) => s.prefs[k] === undefined || typeof s.prefs[k] === 'boolean',
      ) &&
      int(s.prefs.quality, 2) &&
      int(s.prefs.layout, 1) &&
      JSON.stringify(s).length < 49152
    )
  } catch {
    return false
  }
}
const union = (a, b) => [...new Set([...a, ...b])]
export function merge(a, b) {
  if (!validate(a)) return validate(b) ? upgrade(b) : initial()
  if (!validate(b)) return upgrade(a)
  a = upgrade(a)
  b = upgrade(b)
  const s = structuredClone(a.rev > b.rev ? a : b)
  for (let key of ['wins', 'owned', 'gear', 'parts', 'ciphers', 'research']) s[key] = union(a[key], b[key])
  s.xp = Math.max(a.xp, b.xp)
  s.records.highScore = Math.max(a.records.highScore, b.records.highScore)
  s.mastery = s.mastery.map((_, i) => Math.max(a.mastery[i], b.mastery[i]))
  s.aces = s.aces.map((v, i) => (a.aces[i] === 15 || b.aces[i] === 15 ? 15 : v))
  s.maps = s.maps.map((m, i) => {
    const x = a.maps[i],
      y = b.maps[i]
    return {
      seen: union(x.seen, y.seen),
      medals: union(x.medals, y.medals),
      best: x.best && y.best ? Math.min(x.best, y.best) : x.best || y.best,
    }
  })
  return s
}
export function settle(s, g, won) {
  if (g.result) return g.result
  let map = s.maps[g.id],
    multi = 1 + g.mods.reduce((n, i) => n + factors[i], 0) + (g.id === 15 ? (g.wave - 1) * 0.25 : 0)
  const medals = [g.time <= par[g.id], g.hacks >= 2, g.light].flatMap((m, i) => (m && won ? [i] : []))
  const fresh = medals.filter((i) => !map.medals.includes(i))
  const credits = Math.round((g.cash * (won ? 1 : 0.7) + (won ? 400 : 0)) * multi)
  const firstSite = won && g.site && !s.wins.includes(g.id)
  const plans = Math.ceil((g.plans + (won ? 1 : 0) + fresh.length + (firstSite ? 2 : 0)) * multi)
  const rewards = []
  if (g.foundCipher && !s.ciphers.includes(g.f)) {
    s.ciphers.push(g.f)
    rewards.push('Vault cipher recovered')
  }
  if (firstSite && g.mode === 'recover') {
    const id = 7 + g.f
    s.owned = union(s.owned, [id])
    s.gear = union(s.gear, hulls[id].guns)
    rewards.push(hulls[id].name + ' unlocked in Strike bay')
  }
  const ready = projects.map((_, i) => projectReady(s, i))
  const score = Math.min(
    1e9,
    Math.round((credits + g.xp + plans * 250 + (won ? Math.max(0, 600 - g.time) * 3 : 0)) * multi),
  )
  s.credits += credits
  s.plans += plans
  s.xp += g.xp
  s.records.highScore = Math.max(score, s.records.highScore)
  s.mastery = s.mastery.map((m, i) => m + g.usage[i])
  s.gear = union(s.gear, g.loot)
  map.seen = union(map.seen, [...g.seen])
  if (won) {
    map.medals = union(map.medals, medals)
    if (g.id !== 15) s.wins = union(s.wins, [g.id])
    if (!map.best || map.best > g.time) map.best = Math.ceil(g.time)
  }
  projects.forEach((p, i) => {
    if (!ready[i] && projectReady(s, i)) rewards.push('Research available · ' + p.name)
  })
  if (won && [0, 5, 10].includes(g.id)) rewards.push('Black Sites · New assignment available')
  const favorite = g.usage.indexOf(Math.max(...g.usage))
  s.history = [[g.f, ...g.profile.map(Math.round), favorite], ...s.history.slice(0, 2)]
  if (g.ace && (g.ace.dead || g.ace.alert))
    s.aces[g.f] = g.ace.dead ? 15 : favorite + (favorite >= 14 ? 2 : 1)
  return (g.result = { won, score, credits, plans, xp: g.xp, medals, fresh, rewards })
}
