import { B as BoxGeometry, V as Vector3, G as Group, M as MeshPhysicalMaterial, S as Shape, P as Path, E as ExtrudeGeometry, a as SphereGeometry,
 b as MeshBasicMaterial, A as AdditiveBlending, D as DoubleSide, c as PlaneGeometry, C as ConeGeometry, d as MeshStandardMaterial, e as Mesh,
 f as Vector2, L as LatheGeometry, g as CylinderGeometry, T as TorusGeometry, h as BufferGeometry, i as BufferAttribute, j as MathUtils, F as Float32BufferAttribute,
 k as TubeGeometry, l as CatmullRomCurve3, m as CanvasTexture, n as SRGBColorSpace, o as Matrix4, R as RingGeometry, O as OrthographicCamera,
 p as Scene, q as Color, r as Fog, H as HemisphereLight, s as DirectionalLight, I as InstancedMesh, t as Object3D, u as IcosahedronGeometry,
 v as OctahedronGeometry, w as SpriteMaterial, x as Sprite, y as DynamicDrawUsage, Q as Quaternion, z as Euler, J as ShapeGeometry, K as ShaderMaterial,
 N as NormalBlending, U as Points, W as BackSide, X as PointLight, Y as MeshLambertMaterial, Z as FrontSide, _ as RepeatWrapping, $ as CircleGeometry,
 a0 as InstancedBufferGeometry, a1 as InstancedBufferAttribute, a2 as FogExp2, a3 as PointsMaterial, a4 as DataTexture, a5 as RGBAFormat, a6 as LineSegments,
 a7 as WireframeGeometry, a8 as LineBasicMaterial, a9 as NoColorSpace, aa as LinearFilter, ab as LinearMipmapLinearFilter, ac as WebGLRenderTarget,
 ad as HalfFloatType, ae as RawShaderMaterial, af as UniformsUtils, ag as WebGLRenderer, ah as PCFSoftShadowMap, ai as ACESFilmicToneMapping,
 aj as PMREMGenerator, ak as ShadowMaterial } from "./three-BljjUxrF.js";
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
function createGameAnalytics() {
  return {
    ready: Promise.resolve(null),
    loaded() {
    },
    track: () => false,
    start: () => false,
    end: () => false,
    setMode() {
    },
    showSettings() {
    }
  };
}
const emptyRow = () => ({
  generation: 0,
  snapshot: null,
  baseline: null,
  dirty: false,
  flight: null,
  conflict: null,
  backup: null,
  guestDecision: false
});
function cloneData(val) {
  return val === void 0 || val === null ? val : structuredClone(val);
}
function accounts() {
  return {
    ready: async () => {
    },
    currentUser: () => null,
    subscribe(fn) {
      queueMicrotask(() => fn(null));
      return () => {
      };
    },
    persistence: () => "local",
    leaderboardSummary: async () => ({ games: [] }),
    leaderboard: async () => ({ board: null, rows: [] })
  };
}
class SaveClient {
  constructor({
    gameId,
    slotId = "progress",
    schemaVersion = 1,
    validate = () => true,
    merge,
    onStatus = () => {
    },
    onIdentity = () => {
    },
    onApply = () => {
    }
  } = {}) {
    this.gameId = gameId || "game";
    this.slug = String(this.gameId).replace(/-/g, "_");
    this.slotId = slotId;
    this.schemaVersion = schemaVersion;
    this.validate = validate;
    this.merge = merge;
    this.onStatus = onStatus;
    this.onIdentity = onIdentity;
    this.onApply = onApply;
    this.auth = accounts();
    this.uid = null;
    this.epoch = 1;
    this.ready = false;
    this.blocked = false;
    this.durable = true;
    this.disposed = false;
    this.serial = Promise.resolve(true);
    this.row = emptyRow();
    this.guest = emptyRow();
    this.listeners = /* @__PURE__ */ new Set();
    this.storageKey = `arcade.${this.slug}.${this.slotId}`;
  }
  current(epoch = this.epoch, uid = this.uid) {
    return !this.disposed && epoch === this.epoch && uid === this.uid;
  }
  subscribe(listener) {
    this.listeners.add(listener);
    if (this.state) listener(this.state);
    return () => this.listeners.delete(listener);
  }
  emitStatus(kind, extra = {}) {
    this.state = {
      kind,
      uid: null,
      durable: this.durable,
      sessionOnly: !this.durable,
      revision: this.row.generation || 1,
      allTime: {},
      ...extra
    };
    this.onStatus(this.state);
    for (const fn of this.listeners) fn(this.state);
  }
  readLocalSnapshot() {
    const candidateKeys = [
      this.storageKey,
      `more-ai-slop:guest:${this.gameId}:${this.slotId}`,
      `${this.gameId}:offline-guest:v1`,
      `${this.gameId}:guest:v1`
    ];
    for (const k of candidateKeys) {
      try {
        const raw = globalThis.localStorage?.getItem(k);
        if (!raw) continue;
        const parsed = JSON.parse(raw);
        const snap = parsed && typeof parsed === "object" && "snapshot" in parsed && "generation" in parsed ? parsed.snapshot : parsed;
        if (snap !== null && snap !== void 0 && this.validate(snap)) {
          return snap;
        }
      } catch {
      }
    }
    return null;
  }
  writeLocalSnapshot(snap) {
    try {
      const serialized = JSON.stringify(snap);
      globalThis.localStorage?.setItem(this.storageKey, serialized);
      globalThis.dispatchEvent?.(
        new CustomEvent("arcade:save", { detail: { key: this.storageKey, payload: serialized } })
      );
      this.durable = true;
    } catch {
      this.durable = false;
    }
  }
  async open(guestSeed = null) {
    this.emitStatus("loading");
    this.onIdentity({ uid: null, loading: true, snapshot: null });
    let snap = this.readLocalSnapshot();
    if (!snap && guestSeed && this.validate(guestSeed)) {
      snap = cloneData(guestSeed);
      this.writeLocalSnapshot(snap);
    }
    this.row = { ...emptyRow(), snapshot: cloneData(snap), generation: snap ? 1 : 0 };
    this.guest = cloneData(this.row);
    this.ready = true;
    this.onIdentity({ uid: null, loading: false, snapshot: cloneData(snap) });
    this.emitStatus(this.durable ? "local" : "session-only");
    if (typeof globalThis.addEventListener === "function") {
      globalThis.addEventListener("arcade:load-save", (ev) => {
        if (this.disposed) return;
        try {
          const incoming = typeof ev.detail?.payload === "string" ? JSON.parse(ev.detail.payload) : ev.detail?.payload;
          if (!incoming || !this.validate(incoming)) return;
          const merged = this.row.snapshot && this.merge ? this.merge(cloneData(this.row.snapshot), incoming) : incoming;
          if (!this.validate(merged)) return;
          this.row.snapshot = cloneData(merged);
          this.row.generation += 1;
          this.writeLocalSnapshot(merged);
          this.onApply(cloneData(merged));
          this.emitStatus("local");
        } catch {
        }
      });
    }
    return this;
  }
  stage(snapshot) {
    if (!this.ready || this.blocked || this.disposed) return Promise.resolve(false);
    if (!this.validate(snapshot)) {
      return Promise.reject(new Error("Invalid game save snapshot."));
    }
    const nextSnap = cloneData(snapshot);
    const work = async () => {
      if (this.disposed) return false;
      this.row.snapshot = nextSnap;
      this.row.generation += 1;
      this.guest = cloneData(this.row);
      this.writeLocalSnapshot(nextSnap);
      this.emitStatus(this.durable ? "local" : "session-only");
      return true;
    };
    this.serial = this.serial.catch(() => {
    }).then(work);
    return this.serial;
  }
  async flush() {
    await this.serial;
    return true;
  }
  async reset() {
    await this.serial;
    this.row = emptyRow();
    this.guest = emptyRow();
    try {
      globalThis.localStorage?.removeItem(this.storageKey);
    } catch {
    }
    this.onApply(null);
    this.emitStatus(this.durable ? "local" : "session-only");
    return true;
  }
  dispose() {
    this.disposed = true;
  }
}
function createGameSaves(options) {
  return new SaveClient(options);
}
class ScoreClient {
  subscribe(fn) {
    fn({ kind: "guest" });
    return () => {
    };
  }
  async checkpoint() {
  }
  async flush() {
  }
  dispose() {
  }
}
function createGameScores() {
  return new ScoreClient();
}
function mountGameMenu({ container } = {}) {
  if (container && container.id && container.id !== "body" && container !== globalThis.document?.body) {
    container.hidden = true;
  }
  const fallback = globalThis.document?.getElementById?.("account-fallback");
  if (fallback) fallback.hidden = true;
  return {
    open() {
    },
    close() {
    },
    openSocial() {
    },
    expand() {
    },
    collapse() {
    },
    isOpen: false,
    isExpanded: false,
    destroy() {
    }
  };
}
function createProgressStorage({ gameId, keys }) {
  const slug = String(gameId).replace(/-/g, "_");
  const allowed = new Set(keys || []);
  const mem = /* @__PURE__ */ new Map();
  const ns = (k) => `arcade.${slug}.${k}`;
  const check = (k) => {
    if (!allowed.has(k)) throw new Error(`Key '${k}' outside progress storage adapter.`);
  };
  return {
    getItem(k) {
      check(k);
      try {
        return globalThis.localStorage ? globalThis.localStorage.getItem(ns(k)) ?? globalThis.localStorage.getItem(k) : mem.get(k) ?? null;
      } catch {
        return mem.get(k) ?? null;
      }
    },
    setItem(k, v) {
      check(k);
      const s = String(v);
      mem.set(k, s);
      try {
        globalThis.localStorage?.setItem(ns(k), s);
        globalThis.dispatchEvent?.(new CustomEvent("arcade:save", { detail: { key: ns(k), payload: s } }));
      } catch {
      }
    },
    removeItem(k) {
      check(k);
      mem.delete(k);
      try {
        globalThis.localStorage?.removeItem(ns(k));
        globalThis.localStorage?.removeItem(k);
      } catch {
      }
    },
    reset() {
      for (const k of allowed) this.removeItem(k);
    },
    dispose() {
    }
  };
}
let progress;
function useProgressStorage(value) {
  progress = value;
}
function gameStorage() {
  return progress ?? globalThis.localStorage;
}
const CUSTOM_PARTS = {
  decal: [{ id: "stock", name: "Factory graphics", required: 0, color: "#e9dac1", pattern: 0 }, { id: "stripes", name: "Grand Prix stripes",
 required: 1500, color: "#e6f1ec", pattern: 6 }, { id: "flames", name: "Afterburner flames", required: 4500, color: "#ffd263", pattern: 7 },
 { id: "lightning", name: "Voltage bolts", required: 14e3, color: "#93f3ff", pattern: 8 }],
  wheels: [{ id: "stock", name: "Factory alloys", required: 0, color: "#bdcbd1" }, { id: "bronze", name: "Forged bronze", required: 1200, color: "#d3a05b" },
 { id: "turbine", name: "Turbo discs", required: 7e3, color: "#d4e4ed" }, { id: "neon", name: "Neon magnesium", required: 14e3, color: "#91f6df" }],
  exhaust: [{ id: "stock", name: "Ice blue", required: 0, color: "#79dfff" }, { id: "ember", name: "Ember trail", required: 800, color: "#ff9a43" },
 { id: "violet", name: "Ultraviolet", required: 3e3, color: "#ca85ff" }, { id: "solar", name: "Solar flare", required: 12e3, color: "#fff19b" }],
  spoiler: [{ id: "stock", name: "Factory aero", required: 0, color: "#98aab8" }, { id: "ducktail", name: "Street ducktail", required: 2e3, color: "#cbbfaa" },
 { id: "gt", name: "GT carbon wing", required: 6500, color: "#b0cdd4" }, { id: "splitwing", name: "Starlight twin wing", required: 18e3, color: "#8bf0dc" }]
};
const CUSTOM_LABELS = { decal: "BODY GRAPHICS", wheels: "WHEELS / FAN FINISH", exhaust: "BOOST EXHAUST", spoiler: "REAR AERO" };
const stockCustom = () => Object.fromEntries(Object.keys(CUSTOM_PARTS).map((k) => [k, "stock"]));
const customPart = (slot, id2) => CUSTOM_PARTS[slot]?.find((p) => p.id === id2) ?? null;
const customOwned = (save2, slot, id2) => {
  const part = customPart(slot, id2);
  return !!part && part.required <= (save2.style?.score || 0);
};
function readCustom(raw, save2) {
  return Object.fromEntries(Object.keys(CUSTOM_PARTS).map((k) => [k, customOwned(save2, k, raw?.[k]) ? raw[k] : "stock"]));
}
function equipCustom(save2, look) {
  if (!look || Object.keys(CUSTOM_PARTS).some((slot) => !customOwned(save2, slot, look[slot]))) return { ok: false, reason: "Earn the required career style before equipping this look." };
  save2.custom = { ...look };
  if (look.decal !== "stock") save2.livery = "stock";
  return { ok: true };
}
function customUnlocks(before, after) {
  return Object.entries(CUSTOM_PARTS).flatMap(([slot, parts]) => parts.filter((p) => p.required > before && p.required <= after).map((p) => ({
 ...p, slot })));
}
const RACE_PRIZES = [2e3, 1400, 1e3, 800];
const SHOWDOWN_PRIZES = [2800, 1e3];
const EVENT_PAYOUT_MULTIPLIER = 0.8;
const PLANET_PRIZE_MULTIPLIERS = [1, 1.3, 1.7, 2.2, 2.8, 3.4];
const UPGRADE_COST_MULTIPLIERS = [2.5, 2.75, 3, 3.25, 3.5, 4];
const upgradePrices = (prices) => prices.map((price, stage) => Math.ceil(price * UPGRADE_COST_MULTIPLIERS[stage] / 50) * 50);
const COMBAT_HIT_REWARD = 50;
const COMBAT_BONUS_CAP = 500;
const combatReward = (hits) => Math.min(COMBAT_BONUS_CAP, Math.max(0, hits) * COMBAT_HIT_REWARD);
const STYLE_CASH_CAP = 350;
const STYLE_POINTS_PER_DOLLAR = 24;
const SIDE_GIG_REWARDS = { overtakes: 200, corners: 200, cleanLaps: 250, draftSeconds: 200, rival: 350, soloCleanLap: 225, soloSkill: 200 };
const MOVES = { drift: { name: "DRIFT", points: 60 }, super: { name: "SUPER DRIFT", points: 90 }, slingshot: { name: "SLINGSHOT", points: 80 },
 pass: { name: "OVERTAKE", points: 80 }, jump: { name: "JUMP LANDING", points: 110 }, corner: { name: "CLEAN CORNER", points: 40 } };
const COMBO_WINDOW = 6;
const COMBO_SCORE_CAP = 12e3;
class RockstarCombo {
  constructor(race2) {
    this.race = race2;
    this.pending = 0;
    this.age = 0;
    this.chain = 0;
    this.multiplier = 1;
    this.remaining = 0;
    this.banked = 0;
    this.best = 0;
    this.bestChain = 0;
    this.chains = 0;
    this.moves = 0;
    this.breaks = 0;
    this.notice = "";
    this.noticeTime = 0;
    this.lastMove = null;
    this.types = /* @__PURE__ */ new Set();
    this.recent = /* @__PURE__ */ new Map();
    this.highWater = race2.player.total;
    this.badTime = 0;
    this.done = false;
  }
  get cash() {
    return Math.min(STYLE_CASH_CAP, Math.floor(this.banked / STYLE_POINTS_PER_DOLLAR));
  }
  offer(type) {
    const move = MOVES[type], r = this.race, p = r.player;
    if (!move || this.done || !r.active || r.finished || r.paused || r.countdown > 0 || p.respawn > 0 || p.eliminated || p.offroad || p.speed < 12) return false;
    const forward = p.vx * r.track.at(p.t).tx + p.vz * r.track.at(p.t).tz;
    if (forward < 7 || p.total < this.highWater - 2e-3) return false;
    const group = type === "super" ? "drift" : type, last = this.recent.get(group), distance2 = p.total * r.track.length;
    if (last && (r.time - last.time < 2 || distance2 - last.distance < 18)) return false;
    if (this.lastMove && distance2 - this.lastMove.distance < 3 && type === this.lastMove.type) return false;
    this.recent.set(group, { time: r.time, distance: distance2 });
    this.highWater = Math.max(this.highWater, p.total);
    this.types.add(group);
    this.chain++;
    this.moves++;
    this.multiplier = Math.min(5, 1 + Math.floor((this.chain - 1) / 2));
    const variety = this.types.size >= 3 ? 20 : 0;
    this.pending = Math.min(COMBO_SCORE_CAP - this.banked, this.pending + (move.points + variety) * this.multiplier);
    this.remaining = Math.min(COMBO_WINDOW, 15 - this.age);
    this.lastMove = { type, distance: distance2, name: move.name };
    this.notice = move.name + (variety ? " · VARIETY +20" : "");
    this.noticeTime = 1.5;
    r.audio.fx("comboStep", this.multiplier);
    return true;
  }
  update(dt) {
    const r = this.race, p = r.player;
    if (this.done || r.finished || r.paused || r.countdown > 0) return;
    this.noticeTime = Math.max(0, this.noticeTime - dt);
    this.highWater = Math.max(this.highWater, p.total);
    const road = r.track.at(p.t), forward = p.vx * road.tx + p.vz * road.tz;
    this.badTime = p.offroad || forward < -2 || p.respawn > 0 || p.pitTime > 0 ? this.badTime + dt : 0;
    if (this.badTime > 0.25) {
      this.break(p.offroad ? "OFF ROAD" : p.respawn > 0 ? "WRECKED" : "LOST YOUR LINE");
      return;
    }
    if (this.pending <= 0) return;
    this.age += dt;
    this.remaining = Math.max(0, Math.min(this.remaining - dt, 15 - this.age));
    if (this.remaining === 0) {
      if (forward > 7 && p.speed > 10) this.bank();
      else this.break("KEEP IT MOVING");
    }
  }
  bank() {
    if (this.pending <= 0) return;
    const points = this.pending;
    this.banked = Math.min(COMBO_SCORE_CAP, this.banked + points);
    this.best = Math.max(this.best, points);
    this.bestChain = Math.max(this.bestChain, this.chain);
    this.chains++;
    this.notice = `${this.chain >= 5 ? "ROCKSTAR! · " : ""}+${points} STYLE BANKED`;
    this.noticeTime = 2.5;
    this.race.audio.fx("comboBank");
    this.clear();
  }
  break(reason = "CONTACT") {
    if (this.done || this.pending <= 0) return;
    this.breaks++;
    this.notice = `CHAIN LOST · ${reason}`;
    this.noticeTime = 2;
    this.race.audio.fx("comboBreak");
    this.clear();
  }
  clear() {
    this.pending = 0;
    this.age = 0;
    this.chain = 0;
    this.multiplier = 1;
    this.remaining = 0;
    this.types.clear();
  }
  finish(success = true) {
    if (this.done) return this.result();
    if (success) this.bank();
    else this.break("EVENT ENDED");
    this.done = true;
    return this.result();
  }
  result() {
    return { score: this.banked, cash: this.cash, best: this.best, bestChain: this.bestChain, chains: this.chains, moves: this.moves, breaks: this.breaks };
  }
}
function readStyle(raw) {
  const count2 = (n2) => Number.isSafeInteger(n2) && n2 >= 0 ? n2 : 0;
  return { score: count2(raw?.score), best: Math.min(COMBO_SCORE_CAP, count2(raw?.best)), bestChain: Math.min(1e3, count2(raw?.bestChain)), chains: count2(raw?.chains),
 lastRun: typeof raw?.lastRun === "string" ? raw.lastRun.slice(0, 80) : null };
}
function bankStyle(save2, result) {
  const style = result.combo;
  if (!style || !result.runId) return false;
  save2.style ??= readStyle();
  if (save2.style.lastRun === result.runId) return false;
  save2.style.lastRun = result.runId;
  save2.style.score += Math.max(0, Math.min(COMBO_SCORE_CAP, Math.floor(style.score) || 0));
  save2.style.best = Math.max(save2.style.best, Math.min(COMBO_SCORE_CAP, style.best || 0));
  save2.style.bestChain = Math.max(save2.style.bestChain, Math.min(1e3, style.bestChain || 0));
  save2.style.chains += Math.min(200, Math.max(0, Math.floor(style.chains) || 0));
  return true;
}
const DRIVERS = [
  { id: "roxy", name: "ROXY REDD", planet: "aurelia", role: "THE DUST RAISER", color: "#ff9762", perk: "DUSTBORN", bonus: "+18% dirt speed",
 stat: "offroad", multiplier: 1.18, quote: "The road ends? Good. I was getting bored.", description: "Keep more speed on the shoulders. Turn a wide corner into a comeback." },
  { id: "kira", name: "KIRA FROST", planet: "nivalis", role: "THE ICE IN YOUR VEINS", color: "#80e8ff", perk: "COLD PRECISION", bonus: "+15% road grip",
 stat: "grip", multiplier: 1.15, quote: "Stay cool. Let everyone else lose it.", description: "A more planted car through fast bends, with tighter control of every slide." },
  { id: "moss", name: "MOSS", planet: "verdant", role: "THE WILD CARD", color: "#94f1af", perk: "GROWTH SPURT", bonus: "+12% acceleration", stat: "acceleration",
 multiplier: 1.12, quote: "Last one there is compost.", description: "Launch harder from the grid and pull away faster out of slow corners." },
  { id: "cinder", name: "CINDER", planet: "pyrax", role: "THE LATE BRAKER", color: "#ff9b58", perk: "HOT STOP", bonus: "+15% braking power",
 stat: "brakes", multiplier: 1.15, quote: "I brake for corners. Occasionally.", description: "Shed speed faster before tight turns. Go deeper, then make the apex." },
  { id: "jett", name: "JETT VOLT", planet: "neonova", role: "THE AFTERHOURS ACE", color: "#c29dff", perk: "SECOND WIND", bonus: "+20% nitro recovery",
 stat: "nitroRegen", multiplier: 1.2, quote: "One more boost. One more bad idea.", description: "Your nitro refills faster between boosts. Save it for the next straight." }
];
const getDriver = (id2) => DRIVERS.find((driver) => driver.id === id2) ?? null;
function applyDriverBonus(stats, id2) {
  const driver = getDriver(id2);
  if (!driver) return stats;
  const result = { ...stats, [driver.stat]: stats[driver.stat] * driver.multiplier };
  result.offroad = Math.min(1, result.offroad);
  return result;
}
const STARTERS = [
  { id: "hellcat", label: "THE ALL-ROUNDER", description: "V8 muscle. Steady handling. The toughest of the three.", strength: "Balanced & durable",
 tradeoff: "Slower off the line" },
  { id: "buggy", label: "THE TRAILBLAZER", description: "Light, lively and happy in the dirt. Take the scenic line.", strength: "Fast starts & dirt speed",
 tradeoff: "Light armor" },
  { id: "bike", label: "THE DAREDEVIL", description: "A tiny attack bike with savage acceleration and rear mines.", strength: "Quick launch & tiny profile",
 tradeoff: "Fragile: 55 base armor" }
];
function hasCareer(save2) {
  return save2.races > 0 || save2.wins > 0 || save2.cash > 0 || save2.bestLap > 0 || save2.challengeStars > 0 || save2.ownedVehicles.some((id2) => id2 !== "hellcat") || Object.values(save2.upgrades).some((level) => level > 0) || Object.values(save2.campaign.planets).some((planet) => planet.races > 0 || planet.points > 0);
}
const PAINTS = ["#ff6332", "#59cfcb", "#cf91ed", "#efd069", "#e3e3d6"];
const MAX_UPGRADE_LEVEL = 6;
const base$2 = {
  topSpeed: 29,
  acceleration: 13.5,
  steering: 1.95,
  grip: 7,
  offroad: 0.57,
  armor: 100,
  nitro: 100,
  nitroRegen: 6,
  nitroDrain: 27,
  boost: 1.45,
  damage: 34,
  ammo: 6,
  maxAmmo: 12,
  fireInterval: 0.8,
  brakes: 29,
  mass: 1,
  radius: 1.5,
  enginePitch: 1,
  impactRetention: 0.6,
  driftGrip: 1,
  coastSlide: false
};
const WEAPONS = {
  flame: { name: "HELLFIRE", icon: "♨", color: "#ff873c", range: 14, arc: 0.52, description: "A short, wide flame burst. Catch several rivals in the cone; hits refill nitro." },
  scatter: { name: "SCRAPSHOT", icon: "⋔", color: "#ffc65b", range: 30, arc: 0.55, description: "Five scrap shells fan outward. Wide coverage, strongest at close range." },
  mine: { name: "STINGER MINES", icon: "✳", color: "#ffa958", range: 22, arc: Math.PI, description: "Drop a proximity mine behind you. Arms in 0.65s; explodes on a pursuing rival." },
  cannon: { name: "SIEGE CANNON", icon: "●", color: "#ffc966", range: 48, arc: 0.22, description: "A heavy, unguided shell with a six-metre blast. Lead your target; reload slowly." },
  stomp: { name: "SEISMIC STOMP", icon: "◎", color: "#bcff75", range: 11, arc: Math.PI, description: "An all-direction shockwave damages and shoves nearby racers away." },
  harpoon: { name: "CHAIN HARPOON", icon: "↣", color: "#ffb27a", range: 36, arc: 0.3, description: "A straight harpoon slows the victim and gives your truck a short surge of speed." },
  lance: { name: "ION LANCE", icon: "ϟ", color: "#ed8dff", range: 56, arc: 0.11, description: "An instant, narrow energy beam pierces every rival in its path. Aim precisely." },
  emp: { name: "BLACKOUT EMP", icon: "⌁", color: "#8aaaff", range: 23, arc: 0.65, description: "A forward EMP fan damages rivals and jams their weapons and boost for two seconds." },
  arc: { name: "ARC CONDUCTOR", icon: "↯", color: "#6ef4ff", range: 22, arc: 0.85, description: "Lightning locks onto a rival ahead, then jumps to nearby racers at half damage." },
  disc: { name: "LIGHT DISC", icon: "◈", color: "#53f5ef", range: 44, arc: 0.16, description: "Launch a spinning energy disc straight ahead. It pierces racers in its path, hitting each once. Lead moving targets." }
};
function vehicle(id2, name, type, price, description, ability, weapon, stats) {
  return { id: id2, name, type, price, description, ability, weapon: WEAPONS[weapon], weaponId: weapon, specialty: ability.name, stats: { ...base$2,
 ...stats }, silhouette: "M8 35 22 24 39 17 62 17 78 29 96 35 96 43 8 43Z" };
}
const VEHICLES = [
  vehicle(
    "hellcat",
    "HELLCAT",
    "FLAME MUSCLE",
    0,
    "A supercharged street bruiser built for close combat. Get alongside, light them up, then spend the stolen heat on a boost.",
    { id: "heat", name: "FEED THE FIRE", description: "Every damaging weapon hit restores 9 nitro. Balanced handling; limited flame range." },
    "flame",
    {}
  ),
  vehicle(
    "buggy",
    "DUST DEVIL",
    "DESERT BUGGY",
    8e3,
    "An exposed roll cage, long-travel suspension and a scrap cannon. The dirt shoulder is your overtaking lane.",
    { id: "desert", name: "DUSTBORN CHASSIS", description: "Full speed on dirt and immunity to deep sand. Light armor leaves you exposed." },
    "scatter",
    { topSpeed: 28, acceleration: 17, steering: 2.25, grip: 8, offroad: 1, armor: 80, mass: 0.75, radius: 1.4, enginePitch: 1.16, damage: 29,
 fireInterval: 1.05 }
  ),
  vehicle(
    "bike",
    "NEEDLE",
    "ATTACK MOTORBIKE",
    12e3,
    "Two wheels, a crouched rider and almost no armor. Thread a gap, rocket away, then leave a nasty surprise for your pursuers.",
    { id: "needle", name: "THREAD THE NEEDLE", description: "Smallest collision profile, rapid acceleration and sharp brakes. Only 55 base armor." },
    "mine",
    { topSpeed: 32, acceleration: 22, steering: 2.45, grip: 9, offroad: 0.68, armor: 55, mass: 0.42, radius: 0.9, enginePitch: 1.65, brakes: 40,
 damage: 36, fireInterval: 1.15 }
  ),
  vehicle(
    "tank",
    "BASTION",
    "SIEGE TANK",
    28e3,
    "Twin continuous tracks, layered armor and a proper turret. Slow but planted, with explosive shells that punish tightly packed rivals.",
    { id: "tracks", name: "ARMORED TRACKS", description: "Spikes cannot hurt or slow you. Collision damage is halved. Toughest armor; modest top speed." },
    "cannon",
    { topSpeed: 26, acceleration: 10.5, steering: 1.75, grip: 11, offroad: 0.85, armor: 240, mass: 2.8, radius: 1.9, enginePitch: 0.55, impactRetention: 0.85,
 damage: 47, fireInterval: 1.7 }
  ),
  vehicle(
    "monster",
    "BEHEMOTH",
    "MONSTER TRUCK",
    36e3,
    "Towering tires and a reinforced suspension turn the shoulder into a second road. Break up the pack with a ground-shaking stomp.",
    { id: "crusher", name: "CRUSH & LAND", description: "Crush spikes, keep full dirt speed, and gain 24 extra nitro on jump landings." },
    "stomp",
    { topSpeed: 28, acceleration: 12.2, steering: 1.8, grip: 8, offroad: 1, armor: 180, mass: 2.1, radius: 1.95, enginePitch: 0.65, impactRetention: 0.82,
 damage: 28, fireInterval: 1.4 }
  ),
  vehicle(
    "wartruck",
    "DREADNAUGHT",
    "WASTELAND WAR RIG",
    45e3,
    "Six wheels, twin stacks and a serrated plow. A slow launch gives way to a brutal charge; the harpoon helps you wind it back up.",
    { id: "ram", name: "ROLLING THUNDER", description: "Above 132 km/h, frontal rams shove rivals and retain speed. Plow through spikes, mines and sand while charged." },
    "harpoon",
    { topSpeed: 34, acceleration: 8.6, steering: 1.7, grip: 9, offroad: 0.86, armor: 195, mass: 3.4, radius: 2, enginePitch: 0.48, impactRetention: 0.8,
 damage: 26, fireInterval: 1.5 }
  ),
  vehicle(
    "jet",
    "AFTERBURNER",
    "ANTI-GRAVITY JET",
    54e3,
    "A needle cockpit between twin thrust nacelles. Ferocious straight-line speed and long, floating slides reward early turn-in and a decisive brake.",
    { id: "antigrav", name: "INERTIAL FLIGHT", description: "Glide over oil, ice, sand, spikes and pits. Momentum keeps sliding after release; brake to plant the nose." },
    "lance",
    { topSpeed: 39, acceleration: 17, steering: 1.85, grip: 4, driftGrip: 0.32, coastSlide: true, offroad: 1, armor: 75, nitro: 135, boost: 1.5,
 mass: 0.65, radius: 1.55, enginePitch: 1.6, brakes: 31, damage: 37, fireInterval: 1.45 }
  ),
  vehicle(
    "interceptor",
    "BLACKOUT",
    "EMP INTERCEPTOR",
    62e3,
    "Active aero, a pursuit lightbar and electromagnetic projectors. Out-corner the pack and switch off their escape route.",
    { id: "reactive", name: "FRONTAL REACTIVE ARMOR", description: "Weapon damage from attackers ahead is reduced by 35%. Rear attacks bypass it. High road grip." },
    "emp",
    { topSpeed: 34, acceleration: 16, steering: 2.3, grip: 11, offroad: 0.55, armor: 115, nitro: 120, brakes: 38, mass: 1.05, enginePitch: 1.35,
 damage: 20, fireInterval: 1.4 }
  ),
  vehicle(
    "hover",
    "PHANTOM",
    "LIFT-FAN HOVERCRAFT",
    72e3,
    "Four ducted lift fans and twin turbines float a stable armored cockpit above the chaos. Chain lightning punishes rivals travelling together.",
    { id: "cushion", name: "GROUND EFFECT", description: "Ignore oil, ice, sand, spikes and pits. Mines and weapons still hurt. Stable grip and generous boost reserve." },
    "arc",
    { topSpeed: 30, acceleration: 14, steering: 2.1, grip: 8.5, offroad: 1, armor: 110, nitro: 170, nitroRegen: 9, boost: 1.5, mass: 0.8, radius: 1.7,
 enginePitch: 1.5, damage: 30, fireInterval: 1.25 }
  ),
  vehicle(
    "vector",
    "VECTOR",
    "AXIOM LIGHT CYCLE",
    84e3,
    "Forged inside Axiom’s grid: an enclosed obsidian monocoque, luminous hubless wheels and twin energy rails. Precision drifts feed the capacitor; the light disc cuts a path ahead.",
    { id: "capacitor", name: "DRIFT CAPACITOR", description: "Clean drift exits restore twice the usual nitro. Razor-sharp road grip and acceleration; light armor and poor dirt speed." },
    "disc",
    { topSpeed: 36, acceleration: 21, steering: 2.5, grip: 10, offroad: 0.5, armor: 70, nitro: 130, nitroRegen: 7, boost: 1.48, mass: 0.55, radius: 1.05,
 enginePitch: 1.75, brakes: 39, damage: 32, fireInterval: 1.2 }
  )
];
const VEHICLE_BY_ID = Object.fromEntries(VEHICLES.map((v) => [v.id, v]));
const LEGACY_VEHICLES = { hatch: { id: "bike", price: 2400, replacementPrice: 2400 }, coupe: { id: "jet", price: 3600, replacementPrice: 10500 },
 trophy: { id: "wartruck", price: 4800, replacementPrice: 9500 }, rail: { id: "bike", price: 6e3, replacementPrice: 2400 }, van: { id: "tank",
 price: 7500, replacementPrice: 6500 }, dragster: { id: "jet", price: 10500, replacementPrice: 10500 } };
const canonicalVehicleId = (id2) => Object.hasOwn(LEGACY_VEHICLES, id2) ? LEGACY_VEHICLES[id2].id : id2;
function getVehicle(id2) {
  const key = canonicalVehicleId(id2);
  return Object.hasOwn(VEHICLE_BY_ID, key) ? VEHICLE_BY_ID[key] : VEHICLES[0];
}
const UPGRADE_INFO = {
  engine: { name: "POWER UNIT", icon: "ϟ", category: "performance", description: "Higher top speed and more pulling power on every straight.",
 prices: upgradePrices([1e3, 2200, 3800, 5400, 7200, 9500]) },
  tires: { name: "TRACTION SYSTEM", icon: "◎", category: "performance", description: "Sharper steering and stronger grip for tires, tracks and flight stabilizers.",
 prices: upgradePrices([800, 1700, 3e3, 4300, 5700, 7500]) },
  armor: { name: "BATTLE ARMOR", icon: "⬡", category: "combat", description: "Reinforced plating adds protection without changing your car’s weight.",
 prices: upgradePrices([700, 1500, 2600, 3800, 5200, 7e3]) },
  nitro: { name: "NITRO SYSTEM", icon: "➤", category: "boost", description: "Larger tanks and faster recovery keep the boost flowing.", prices: upgradePrices([900,
 1900, 3200, 4600, 6200, 8200]) },
  gearbox: { name: "RACE GEARBOX", icon: "⚙", category: "performance", description: "Shorter shifts and closer ratios launch you harder out of corners.",
 prices: upgradePrices([650, 1300, 2300, 3500, 4900, 6600]) },
  brakes: { name: "CERAMIC BRAKES", icon: "◉", category: "performance", description: "More stopping power. Brake later and hold your racing line.",
 prices: upgradePrices([500, 1100, 1900, 2900, 4100, 5600]) },
  rockets: { name: "WEAPON CORE", icon: "↗", category: "combat", description: "More damage for your signature weapon. Faster shells and stronger bonus seekers.",
 prices: upgradePrices([850, 1700, 2900, 4200, 5700, 7500]) },
  magazine: { name: "AMMO FEED", icon: "▥", category: "combat", description: "More starting charges, a larger magazine, and a faster firing cycle.",
 prices: upgradePrices([600, 1200, 2100, 3200, 4500, 6100]) },
  cooling: { name: "BOOST COOLING", icon: "❄", category: "boost", description: "More efficient injection stretches each bottle and raises boost speed.",
 prices: upgradePrices([750, 1500, 2500, 3700, 5100, 6800]) },
  repair: { name: "FIELD REPAIRS", icon: "✚", category: "combat", description: "Regenerate armor after five seconds without a hit. Rebuild faster after wrecks.",
 prices: upgradePrices([950, 1900, 3100, 4500, 6100, 8e3]) }
};
function stockUpgrades() {
  return Object.fromEntries(Object.keys(UPGRADE_INFO).map((key) => [key, 0]));
}
function vehicleStats(id2 = "hellcat", upgrades2 = {}, driverId = null) {
  const s = getVehicle(id2).stats;
  const u = stockUpgrades();
  for (const key of Object.keys(u)) u[key] = Math.max(0, Math.min(MAX_UPGRADE_LEVEL, Number.isFinite(upgrades2[key]) ? Math.floor(upgrades2[key]) : 0));
  const engine = [0, 3, 6, 9, 10.5, 12, 13.5][u.engine];
  return applyDriverBonus({
    ...s,
    topSpeed: s.topSpeed + engine,
    acceleration: (s.acceleration + u.engine * 1.4) * (1 + u.gearbox * 0.09),
    steering: s.steering + u.tires * 0.11,
    grip: s.grip + u.tires * 1.5,
    dirtGrip: 3.5 + u.tires * 0.4 + (s.offroad - 0.57) * 5,
    offroad: Math.min(1, s.offroad + u.tires * 0.07),
    armor: s.armor + u.armor * 35,
    nitro: s.nitro + u.nitro * 30,
    nitroRegen: s.nitroRegen + u.nitro * 2 + u.cooling * 0.8,
    nitroDrain: s.nitroDrain * (1 - u.cooling * 0.04),
    boost: s.boost + u.cooling * 0.012,
    brakes: s.brakes + u.brakes * 4,
    damage: s.damage + u.rockets * 8,
    rocketSpeed: 48 + u.rockets * 3,
    homing: 1.3 + u.rockets * 0.16,
    ammo: s.ammo + u.magazine * 2,
    maxAmmo: s.maxAmmo + u.magazine * 3,
    fireInterval: s.fireInterval * (1 - u.magazine * 0.065),
    lapAmmo: 3 + Math.floor(u.magazine / 2),
    repairRate: u.repair * 0.8,
    respawnTime: 2 - u.repair * 0.16
  }, driverId);
}
const n = (value, digits = 0) => Number(value.toFixed(digits)).toString();
function upgradeEffect(key, id2, upgrades2, driverId = null) {
  const s = vehicleStats(id2, upgrades2, driverId);
  return {
    engine: `${n(s.topSpeed * 6)} KM/H top speed`,
    tires: `${n(s.grip, 1)} grip · ${n(s.offroad * 100)}% dirt speed`,
    armor: `${n(s.armor)} armor`,
    nitro: `${n(s.nitro)} capacity · ${n(s.nitroRegen, 1)}/s refill`,
    gearbox: `${n(s.acceleration, 1)} acceleration`,
    brakes: `${n(s.brakes)} braking power`,
    rockets: `${n(s.damage)} damage · ${getVehicle(id2).weapon.name}`,
    magazine: `${s.ammo} charges · ${n(s.fireInterval, 2)}s fire cycle`,
    cooling: `${n(s.nitro / s.nitroDrain, 1)}s boost · ${n(s.topSpeed * s.boost * 6)} KM/H`,
    repair: `${n(s.repairRate, 1)} armor/s · ${n(s.respawnTime, 2)}s rebuild`
  }[key];
}
const clamp$4 = (n2, a, b) => Math.max(a, Math.min(b, n2));
const angleDiff$5 = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const RIVALS = {
  1: { name: "DUSTY", role: "THE PRECISION DRIVER", style: "Clean lines. Late passes.", color: "#75b8bc" },
  2: { name: "VIPER", role: "THE AMBUSHER", style: "Drafts, passes, then fires.", color: "#b99ddd" },
  3: { name: "ROADKILL", role: "THE ENFORCER", style: "Claims a lane. Makes you go around.", color: "#d4c66c" }
};
const COSMETICS = [
  { id: "stock", name: "Factory", color: "#87969d", required: 0 },
  { id: "cyan", name: "Afterglow", color: "#61f5ea", required: 3 },
  { id: "violet", name: "Ultraviolet", color: "#c38aff", required: 9 },
  { id: "gold", name: "Headliner", color: "#ffd36c", required: 18 }
];
function createChallenges(races = 0) {
  const rival = 1 + races % 3;
  const skills = [
    { id: "corners", label: "Take 4 clean corners", target: 4, reward: SIDE_GIG_REWARDS.corners },
    { id: "cleanLaps", label: "Finish a clean lap", target: 1, reward: SIDE_GIG_REWARDS.cleanLaps },
    { id: "draftSeconds", label: "Draft for 4 seconds", target: 4, reward: SIDE_GIG_REWARDS.draftSeconds }
  ];
  return [
    { id: "overtakes", label: "Make 2 overtakes", target: 2, reward: SIDE_GIG_REWARDS.overtakes },
    { ...skills[races % skills.length] },
    { id: "rival", label: `Beat ${RIVALS[rival].name}`, target: 1, reward: SIDE_GIG_REWARDS.rival, rival }
  ].map((c) => ({ ...c, progress: 0, complete: false }));
}
function initEngagement(car) {
  car.draftCharge = 0;
  car.draftTarget = null;
  car.draftReady = 0;
  car.draftReadyTarget = null;
  car.slingshot = 0;
  car.jump = null;
  car.jumpHeight = 0;
  car.jumpCooldown = 0;
  car.engagement = {
    highWater: car.total,
    cleanDistance: 0,
    cornerDistance: 0,
    cornerTurn: 0,
    lastTangent: null,
    lapClean: true,
    dirtTime: 0,
    corners: 0,
    cleanLaps: 0,
    overtakes: 0,
    draftSeconds: 0,
    jumps: 0,
    cleanRuns: 0,
    passes: {},
    cornerKeys: {},
    pendingCorner: null,
    event: null,
    eventClock: 0,
    notice: null,
    noticeClock: 0
  };
}
function interruptClean(car, reason = "CONTACT") {
  if (reason !== null) car.combo?.break(reason);
  const s = car.engagement;
  if (!s) return;
  s.cleanDistance = 0;
  s.cornerDistance = 0;
  s.cornerTurn = 0;
  s.lapClean = false;
  s.lastTangent = null;
  s.pendingCorner = null;
  car.draftCharge = 0;
  car.draftReady = 0;
  car.slingshot = 0;
}
function awardDriving(car, label, nitro, emit) {
  car.nitro = Math.min(car.maxNitro, car.nitro + nitro);
  car.engagement.event = label;
  car.engagement.eventClock = 2.2;
  emit?.(label);
}
function tickDraft(car, racers, track, dt, emit) {
  car.slingshot = Math.max(0, car.slingshot - dt);
  car.draftReady = Math.max(0, car.draftReady - dt);
  let target = null, best = 28;
  if (car.speed > 12 && !car.offroad && car.respawn <= 0 && !car.finished && !car.jump) {
    for (const other of racers) {
      if (other === car || other.respawn > 0 || other.finished || other.jump || other.speed < 10) continue;
      const dx = car.x - other.x, dz = car.z - other.z, behind = -(dx * Math.sin(other.angle) + dz * Math.cos(other.angle));
      const side = Math.abs(dx * Math.cos(other.angle) - dz * Math.sin(other.angle));
      const gap = (other.total - car.total) * track.length;
      if (behind > 4 && behind < best && side < 2.7 + behind * 0.045 && gap > 2 && gap < 34 && Math.abs(angleDiff$5(car.angle, other.angle)) < 0.5) {

        target = other;
        best = behind;
      }
    }
  }
  const wasReady = car.draftCharge >= 1;
  if (target) {
    car.draftCharge = Math.min(1, car.draftCharge + dt / 1.15);
    car.draftTarget = target.id;
    if (car.engagement) car.engagement.draftSeconds += dt;
    if (car.draftCharge >= 1) {
      car.draftReady = 1.1;
      car.draftReadyTarget = target.id;
      if (!wasReady) emit?.("DRAFT READY · PULL OUT TO PASS");
    }
  } else {
    const previous = racers.find((c) => c.id === car.draftReadyTarget);
    const dx = previous ? car.x - previous.x : 0, dz = previous ? car.z - previous.z : 0;
    const pulledOut = previous && previous.respawn <= 0 && !previous.finished && Math.hypot(dx, dz) < 33 && Math.abs(dx * Math.cos(previous.angle) - dz * Math.sin(previous.angle)) > 3 && Math.abs(angleDiff$5(car.angle,
 previous.angle)) < 0.85;
    if (car.draftReady > 0 && pulledOut && car.speed > 12 && !car.offroad && car.respawn <= 0 && !car.finished) {
      car.slingshot = 1.15;
      car.draftReady = 0;
      car.draftCharge = 0;
      emit?.("SLINGSHOT!");
    } else car.draftCharge = Math.max(0, car.draftCharge - dt * 0.9);
    car.draftTarget = null;
  }
}
function tickDriving(car, racers, track, dt, emit) {
  const s = car.engagement;
  if (!s) return;
  s.eventClock = Math.max(0, s.eventClock - dt);
  s.noticeClock = Math.max(0, s.noticeClock - dt);
  if (car.respawn > 0 || car.finished) return;
  const advance = Math.max(0, car.total - s.highWater) * track.length;
  s.highWater = Math.max(s.highWater, car.total);
  const near = track.at(car.t), tangent = Math.atan2(near.tx, near.tz), forward = car.vx * near.tx + car.vz * near.tz;
  s.dirtTime = car.offroad ? s.dirtTime + dt : 0;
  if (s.dirtTime > 0.2) s.lapClean = false;
  const clean = advance > 0 && advance < 5 && forward > 10 && car.speed > 12 && !car.offroad && !car.jump;
  if (clean) {
    s.cleanDistance += advance;
    s.cornerDistance += advance;
    if (s.lastTangent !== null) s.cornerTurn += Math.min(0.15, Math.abs(angleDiff$5(tangent, s.lastTangent)));
    for (const [index, corner] of (track.cleanCorners || []).entries()) {
      const distance2 = (car.t - corner.t) * track.length, key = Math.floor(car.total) + ":" + index;
      if (distance2 >= -15 && distance2 <= -7 && !s.cornerKeys[key]) s.pendingCorner = { key, index };
      if (distance2 >= 11 && distance2 <= 18 && s.pendingCorner?.key === key && !s.cornerKeys[key]) {
        s.cornerKeys[key] = true;
        s.pendingCorner = null;
        s.corners++;
        awardDriving(car, "CLEAN CORNER · +10 NITRO", 10, emit);
      }
    }
    if (s.cleanDistance >= 160) {
      s.cleanDistance -= 160;
      s.cleanRuns++;
      awardDriving(car, "CLEAN RUN · +8 NITRO", 8, emit);
    }
  } else if (car.offroad || forward < -2) {
    s.cleanDistance = 0;
    s.cornerTurn = 0;
    s.cornerDistance = 0;
    s.pendingCorner = null;
  }
  if (clean) s.lastTangent = tangent;
  else if (car.offroad || forward < 10 || car.jump) s.lastTangent = null;
  for (const rival of racers) {
    if (rival === car) continue;
    const gap = (rival.total - car.total) * track.length;
    const pass2 = s.passes[rival.id] ||= { armed: false, last: -Infinity };
    if (gap > 5 && gap < 45 && rival.respawn <= 0 && !rival.finished) pass2.armed = true;
    if (pass2.armed && gap < -3) {
      pass2.armed = false;
      if (clean && car.total - pass2.last > 0.18 && rival.respawn <= 0 && !rival.finished && Math.hypot(car.x - rival.x, car.z - rival.z) < 35) {

        pass2.last = car.total;
        s.overtakes++;
        awardDriving(car, `PASSED ${rival.name} · +8 NITRO`, 8, emit);
      }
    }
  }
}
function updateChallenges(challenges, car, standings = null) {
  const newly = [];
  for (const c of challenges) {
    c.progress = c.id === "rival" ? standings && standings.findIndex((p) => p.id === car.id) < standings.findIndex((p) => p.id === c.rival) ? 1 : 0 : Math.min(c.target,
 car.engagement[c.id] || 0);
    if (!c.complete && c.progress >= c.target) {
      c.complete = true;
      newly.push(c);
    }
  }
  return newly;
}
function bankChallenges(save2, challenges) {
  const before = save2.challengeStars || 0;
  save2.challengeStars = before + challenges.filter((c) => c.complete).length;
  save2.cosmetic ||= "stock";
  const unlocked = COSMETICS.filter((c) => c.required > before && c.required <= save2.challengeStars);
  if (unlocked.length) save2.cosmetic = unlocked.at(-1).id;
  return unlocked;
}
function rivalTactics(car, racers, track, time2) {
  const here = track.at(car.t), ahead = track.at(car.t + 22 / track.length);
  const bend = angleDiff$5(Math.atan2(ahead.tx, ahead.tz), Math.atan2(here.tx, here.tz));
  const ownLane = (car.x - here.x) * here.nx + (car.z - here.z) * here.nz;
  const aheadCars = racers.filter((e) => e !== car && e.respawn <= 0 && (e.total - car.total) * track.length > 0 && (e.total - car.total) * track.length < 25);
  const leader = aheadCars.sort((a, b) => a.total - b.total)[0];
  const threat = racers.find((e) => e !== car && e.respawn <= 0 && (car.total - e.total) * track.length > 4 && (car.total - e.total) * track.length < 22);
  let lane = 0, state = "RACING LINE";
  if (car.id === 1) {
    lane = -Math.sign(bend) * Math.min(track.width * 0.16, Math.abs(bend) * 6);
    state = "APEX HUNTER";
  }
  if (car.id === 2) {
    lane = track.width * 0.08;
    state = "STALKING";
  }
  if (car.id === 3) {
    lane = track.width * 0.08;
    state = "HOLDING LINE";
  }
  if (time2 >= (car.laneDecisionAt || 0)) {
    if (leader && Math.abs(bend) < 0.8) {
      const q = track.at(leader.t), otherLane = (leader.x - q.x) * q.nx + (leader.z - q.z) * q.nz;
      if (car.id === 2 && car.draftCharge < 0.95 && (leader.total - car.total) * track.length > 8) {
        lane = otherLane;
        state = "DRAFTING";
      } else {
        lane = otherLane + (otherLane > 0 ? -1 : 1) * 6;
        state = "OVERTAKING";
      }
    } else if (car.id === 3 && threat && Math.abs(bend) < 0.6) {
      const q = track.at(threat.t);
      lane = (threat.x - q.x) * q.nx + (threat.z - q.z) * q.nz;
      state = "DEFENDING";
    }
    car.targetLane = clamp$4(lane, -track.width * 0.29, track.width * 0.29);
    car.intent = state;
    car.tactic = state;
    car.laneDecisionAt = time2 + 1.05;
  }
  return { lane: car.targetLane ?? ownLane, bend, leader };
}
const RACE_POINTS = [25, 18, 12, 8];
const PLANETS = [
  { id: "aurelia", name: "AURELIA", subtitle: "THE RUST FRONTIER", theme: "desert", accent: "#ff9762", secondary: "#f5d49c", description: "Sun-scorched canyons. Giant wind farms. A frontier built on horsepower and bad decisions.",
 unlockPoints: 75, minimumRaces: 3, prizeMultiplier: PLANET_PRIZE_MULTIPLIERS[0], temperature: "38°C", weather: "DRY HEAT", music: 0, coordinates: "SECTOR 01 / SOLAR RIM",
 tracks: ["redrock", "dust-devil", "rustwater"] },
  { id: "nivalis", name: "NIVALIS", subtitle: "BEYOND THE DEEP FREEZE", theme: "ice", accent: "#80e8ff", secondary: "#bdb8ff", description: "Carve through blue glaciers, chase the aurora, and light up the silent polar night.",
 unlockPoints: 90, minimumRaces: 3, prizeMultiplier: PLANET_PRIZE_MULTIPLIERS[1], temperature: "−24°C", weather: "POLAR DRIFT", music: 1, coordinates: "SECTOR 02 / FROST BELT",
 tracks: ["frostbite", "aurora", "whiteout"] },
  { id: "verdant", name: "VERDANT", subtitle: "THE LIVING AFTERDARK", theme: "jungle", accent: "#94f1af", secondary: "#e59dff", description: "An alien rainforest that never sleeps. Glowing canopies hide lagoons and forgotten temples.",
 unlockPoints: 105, minimumRaces: 3, prizeMultiplier: PLANET_PRIZE_MULTIPLIERS[2], temperature: "29°C", weather: "LUMINOUS MIST", music: 2, coordinates: "SECTOR 03 / EMERALD REACH",
 tracks: ["glowroot", "serpent", "thorns"] },
  { id: "pyrax", name: "PYRAX", subtitle: "BORN IN THE FURNACE", theme: "lava", accent: "#ff794d", secondary: "#ffd65b", description: "Black glass and rivers of fire. Race the caldera, the ironworks, and the edge of an open rift.",
 unlockPoints: 120, minimumRaces: 3, prizeMultiplier: PLANET_PRIZE_MULTIPLIERS[3], temperature: "112°C", weather: "EMBER FALL", music: 3, coordinates: "SECTOR 04 / INFERNO CHAIN",
 tracks: ["crucible", "furnace", "obsidian"] },
  { id: "neonova", name: "NEONOVA", subtitle: "THE CITY AT THE END OF SPACE", theme: "city", accent: "#82caff", secondary: "#ff80cf", description: "Wet streets beneath impossible towers. Chase the skyline to the edge of the digital frontier.",
 unlockPoints: 150, minimumRaces: 3, prizeMultiplier: PLANET_PRIZE_MULTIPLIERS[4], temperature: "18°C", weather: "ELECTRIC RAIN", music: 4, coordinates: "SECTOR 05 / MIDNIGHT CORE",
 tracks: ["switchback", "harbor", "zenith"] },
  { id: "axiom", name: "AXIOM", subtitle: "ENTER THE INFINITE GRID", theme: "digital", accent: "#53f5ef", secondary: "#bf86ff", description: "A world written in light. Race luminous circuits through floating data monoliths, impossible geometry and the pulse of a living machine.",
 unlockPoints: 175, minimumRaces: 3, prizeMultiplier: PLANET_PRIZE_MULTIPLIERS[5], temperature: "0 / 1", weather: "DATA STREAM", music: 5, coordinates: "SECTOR 06 / SYNTHETIC HORIZON",
 tracks: ["gridfall", "cipher", "mainframe"] }
];
const CIRCUIT_SCALE = 1.8;
const LAYOUT_VERSION = 3;
const circuit = (id2, planet, name, shortName, tagline, description, points, options = {}) => ({
  id: id2,
  planet,
  name,
  shortName,
  tagline,
  description,
  laps: 3,
  boosts: [0.12, 0.38, 0.71],
  grip: 1,
  seed: 51,
  difficulty: "INTERMEDIATE",
  variant: 0,
  ...options,
  points: points.map(([x, z]) => [x * CIRCUIT_SCALE, z * CIRCUIT_SCALE]),
  width: (options.width ?? 13.6) * 2
});
const CIRCUITS = [
  circuit(
    "redrock",
    "aurelia",
    "REDROCK RACEWAY",
    "REDROCK",
    "DUST & THUNDER",
    "The original canyon circuit. Sweeping bends wrap around weathered red mesas, with a tight final-sector chicane.",
    [[-48, 32], [-65, 18], [-68, -5], [-59, -27], [-36, -36], [-13, -30], [1, -16], [20, -20], [39, -35], [60, -30], [70, -10], [63, 10], [43,
 15], [30, 28], [20, 46], [-2, 51], [-24, 43], [-34, 29]],
    { seed: 7331, landmark: "Sandstone amphitheater", weather: "SUNLIT CANYONS" }
  ),
  circuit(
    "dust-devil",
    "aurelia",
    "DUST DEVIL DOWNS",
    "DUST DEVIL",
    "CHASE THE WIND",
    "A fast desert oval broken by a sweeping infield detour. Turbine blades cast moving shadows over the dunes.",
    [[-72, 30], [-96, 10], [-96, -17], [-76, -38], [-42, -47], [1, -48], [43, -46], [80, -37], [102, -14], [103, 12], [81, 35], [47, 43], [15,
 40], [-8, 19], [-31, 24], [-47, 44]],
    { seed: 192, variant: 1, width: 14.6, boosts: [0.08, 0.32, 0.59, 0.86], landmark: "Horizon wind farm", difficulty: "FAST & FLOWING", weather: "DUNE WINDS" }
  ),
  circuit(
    "rustwater",
    "aurelia",
    "RUSTWATER RUN",
    "RUSTWATER",
    "RUST NEVER SLEEPS",
    "Follow the old aqueduct past pumping stations and a monumental stone arch. Two long straights reward a well-timed boost.",
    [[-65, 34], [-88, 12], [-85, -15], [-62, -24], [-40, -8], [-18, -17], [-3, -46], [22, -62], [48, -46], [53, -20], [36, 3], [51, 20], [81,
 25], [89, 48], [63, 65], [34, 57], [9, 34], [-20, 40], [-46, 55]],
    { seed: 387, variant: 2, boosts: [0.17, 0.48, 0.79], landmark: "The abandoned aqueduct", difficulty: "TECHNICAL", weather: "GOLDEN HOUR" }
  ),
  circuit(
    "frostbite",
    "nivalis",
    "FROSTBITE FJORD",
    "FROSTBITE",
    "BREAK THE ICE",
    "A glacial ribbon around a deep blue frozen fjord. Broad turns give way to a narrow double bend beneath the ice arch.",
    [[-58, 37], [-77, 13], [-75, -14], [-55, -36], [-24, -42], [1, -30], [17, -44], [43, -48], [69, -29], [79, -1], [64, 21], [35, 20], [18,
 39], [-7, 54], [-32, 48]],
    { seed: 827, variant: 0, grip: 0.9, landmark: "The blue ice arch", weather: "GLACIAL SUN", difficulty: "SLIPPERY SWEEPS" }
  ),
  circuit(
    "aurora",
    "nivalis",
    "AURORA PASS",
    "AURORA",
    "RACE THE NORTHERN LIGHTS",
    "Long gliding bends curl around crystalline needles. The aurora moves overhead as the circuit turns into a midnight sprint.",
    [[-76, -8], [-69, -34], [-37, -52], [0, -57], [46, -52], [71, -39], [68, -17], [41, -10], [8, -17], [-24, -18], [-43, -4], [-34, 15], [-7,
 20], [32, 16], [65, 26], [77, 45], [57, 63], [22, 63], [-12, 58], [-48, 46], [-73, 22]],
    { seed: 913, variant: 1, grip: 0.88, boosts: [0.13, 0.38, 0.81], landmark: "Aurora curtains & crystal garden", weather: "POLAR NIGHT", difficulty: "GLIDING CORNERS" }
  ),
  circuit(
    "whiteout",
    "nivalis",
    "WHITEOUT STATION",
    "WHITEOUT",
    "NO SIGNAL. FULL THROTTLE.",
    "A polar research outpost with a radar array, ice-cut walls, and a long return straight. Keep your line through drifting snow.",
    [[-70, 35], [-75, 10], [-63, -30], [-28, -62], [5, -61], [41, -36], [76, 4], [73, 32], [43, 55], [11, 42], [-17, 28], [-41, 46]],
    { seed: 1021, variant: 2, width: 14.2, grip: 0.93, boosts: [0.22, 0.5, 0.77], landmark: "Polar observatory", weather: "SNOW FLURRIES", difficulty: "PRECISION LINES" }
  ),
  circuit(
    "glowroot",
    "verdant",
    "GLOWROOT GROVE",
    "GLOWROOT",
    "THE FOREST IS AWAKE",
    "Weave between luminous mushroom groves and towering fern fronds. Open sweepers make room for close racing under the canopy.",
    [[-57, 41], [-78, 25], [-80, 1], [-61, -19], [-36, -15], [-25, -39], [-4, -57], [23, -55], [39, -30], [34, -5], [59, 1], [80, 23], [76, 49],
 [48, 63], [25, 43], [5, 23], [-15, 33], [-32, 55]],
    { seed: 1428, variant: 0, grip: 0.98, landmark: "The luminous canopy", weather: "SPORE DRIFT", difficulty: "CANOPY SWEEPERS" }
  ),
  circuit(
    "serpent",
    "verdant",
    "SERPENT LAGOON",
    "SERPENT",
    "FOLLOW THE CURRENT",
    "Two turquoise lagoons and a serpentine eastern sector. Giant roots frame the water while luminous lilies mark the shoreline.",
    [[-81, 31], [-99, 6], [-86, -22], [-61, -38], [-39, -28], [-25, -1], [-1, 1], [10, -26], [34, -48], [60, -41], [78, -18], [99, 1], [94, 26],
 [65, 41], [38, 25], [15, 39], [-11, 54], [-42, 46], [-62, 44]],
    { seed: 1697, variant: 1, boosts: [0.07, 0.31, 0.65], grip: 0.95, landmark: "Twin luminous lagoons", weather: "TROPICAL TWILIGHT", difficulty: "SERPENTINE" }
  ),
  circuit(
    "thorns",
    "verdant",
    "TEMPLE OF THORNS",
    "THORNS",
    "WAKE THE ANCIENTS",
    "A winding pilgrimage around an overgrown alien sanctuary. The final straight runs beneath a monumental carved gateway.",
    [[-63, 40], [-86, 14], [-83, -18], [-60, -46], [-20, -62], [23, -57], [62, -35], [79, -3], [65, 21], [41, 13], [24, -6], [2, -4], [-3, 20],
 [20, 47], [6, 66], [-19, 63], [-43, 40]],
    { seed: 1851, variant: 2, boosts: [0.16, 0.46, 0.86], landmark: "The singing stone sanctuary", weather: "BIOLUMINESCENT MIST", difficulty: "ANCIENT CHICANES" }
  ),
  circuit(
    "crucible",
    "pyrax",
    "CINDER CRUCIBLE",
    "CRUCIBLE",
    "WIDE OPEN. WHITE HOT.",
    "A fast caldera loop around an active volcanic crater. Lava channels and cooling basalt light the inside of every bend.",
    [[-73, 29], [-86, 1], [-78, -31], [-50, -53], [-13, -65], [26, -60], [60, -42], [82, -14], [84, 20], [65, 47], [32, 65], [-7, 71], [-42,
 57]],
    { seed: 2109, variant: 0, width: 14.5, boosts: [0.12, 0.39, 0.65, 0.89], landmark: "The active caldera", weather: "FIRE & ASH", difficulty: "CALDERA SPEEDWAY" }
  ),
  circuit(
    "furnace",
    "pyrax",
    "FURNACE RUN",
    "FURNACE",
    "HEAVY METAL COUNTRY",
    "An industrial gauntlet through smelters, pipe racks, and cooling stacks. Short braking zones separate the factory straights.",
    [[-66, 48], [-87, 30], [-89, -3], [-71, -28], [-39, -29], [-21, -14], [-2, -29], [-2, -54], [25, -68], [55, -60], [64, -34], [61, -9], [86,
 10], [85, 41], [62, 58], [35, 45], [15, 27], [-11, 38], [-35, 61]],
    { seed: 2304, variant: 1, boosts: [0.19, 0.5, 0.8], landmark: "The ironworks", weather: "INDUSTRIAL DUSK", difficulty: "BRAKE & ATTACK" }
  ),
  circuit(
    "obsidian",
    "pyrax",
    "OBSIDIAN RIFT",
    "OBSIDIAN",
    "DRIVE THE FAULT LINE",
    "Sharp black-glass spires rise from a glowing rift. An elongated western loop opens into a demanding three-corner finale.",
    [[-68, 62], [-85, 37], [-70, 12], [-44, 3], [-31, -24], [-49, -51], [-36, -76], [-8, -85], [18, -68], [31, -38], [60, -23], [77, 0], [65,
 25], [39, 30], [20, 13], [2, 20], [-7, 50], [-30, 76], [-53, 82]],
    { seed: 2491, variant: 2, width: 13.8, boosts: [0.11, 0.38, 0.75], landmark: "The glass fault", weather: "EMBER STORM", difficulty: "RIFT CHICANES" }
  ),
  circuit(
    "switchback",
    "neonova",
    "NEON SWITCHBACK",
    "SWITCHBACK",
    "THE STREETS ARE ELECTRIC",
    "Rain-polished asphalt, animated billboards, and a skyline of light. Thread the commercial district and its sweeping double apex.",
    [[-68, 48], [-86, 26], [-87, -10], [-66, -31], [-36, -31], [-21, -10], [3, -9], [17, -31], [19, -55], [44, -64], [71, -46], [75, -18], [58,
 3], [76, 25], [72, 51], [48, 65], [20, 53], [-3, 33], [-30, 49]],
    { seed: 2716, variant: 0, grip: 0.96, landmark: "The hologram district", weather: "MIDNIGHT RAIN", difficulty: "URBAN SWITCHBACKS" }
  ),
  circuit(
    "harbor",
    "neonova",
    "VOLT HARBOR",
    "VOLT HARBOR",
    "CARGO: PURE ADRENALINE",
    "Boost beside an electric-blue harbor, beneath cargo cranes and orbital freight towers. An open back straight rewards raw power.",
    [[-89, 34], [-100, 8], [-84, -19], [-53, -34], [-16, -39], [26, -42], [65, -31], [93, -8], [103, 18], [90, 45], [61, 56], [27, 48], [4, 28],
 [-22, 29], [-51, 48], [-75, 50]],
    { seed: 2904, variant: 1, width: 14.5, boosts: [0.15, 0.34, 0.58, 0.84], landmark: "Orbital freight port", weather: "HARBOR HAZE", difficulty: "DOCKSIDE SPRINT" }
  ),
  circuit(
    "zenith",
    "neonova",
    "ZENITH CIRCUIT",
    "ZENITH",
    "CHASE THE SKYLINE",
    "A championship circuit beneath the city’s energy spire. Wide corners, quick direction changes, and a spectacular run to the line.",
    [[-64, 53], [-89, 33], [-87, 6], [-64, -10], [-57, -40], [-35, -65], [-10, -60], [7, -31], [32, -33], [51, -59], [77, -47], [90, -22], [75,
 3], [49, 8], [48, 32], [72, 52], [64, 77], [38, 84], [12, 59], [-14, 43], [-39, 62]],
    { seed: 3141, variant: 2, width: 14, boosts: [0.12, 0.4, 0.72], landmark: "The Zenith energy spire", weather: "ELECTRIC BLUE HOUR", difficulty: "CHAMPIONSHIP FINALE" }
  ),
  circuit(
    "gridfall",
    "axiom",
    "GRIDFALL SPEEDWAY",
    "GRIDFALL",
    "BOOT UP. BREAK AWAY.",
    "An illuminated ribbon around a suspended processor core. Long acceleration lanes lead through cyan portals over an endless circuit-board floor.",
    [[-86, 42], [-106, 12], [-97, -24], [-70, -49], [-28, -61], [18, -58], [59, -43], [91, -17], [103, 16], [85, 47], [52, 65], [16, 57], [-7,
 33], [-36, 31], [-59, 51]],
    { seed: 3319, variant: 0, width: 14.8, boosts: [0.1, 0.32, 0.6, 0.85], landmark: "The suspended processor core", weather: "CYAN DATA STREAM",
 difficulty: "LIGHTSPEED SWEEPS" }
  ),
  circuit(
    "cipher",
    "axiom",
    "CIPHER LOOP",
    "CIPHER",
    "DECODE THE PERFECT LINE",
    "Weave between violet memory banks and holographic signal gates. Two flowing lobes meet in a demanding sequence of direction changes.",
    [[-91, 38], [-109, 9], [-98, -25], [-71, -48], [-40, -42], [-17, -12], [10, -14], [32, -43], [66, -57], [96, -36], [108, -3], [85, 20], [57,
 18], [33, 43], [7, 64], [-27, 55], [-51, 30], [-70, 46]],
    { seed: 3547, variant: 1, width: 13.8, boosts: [0.16, 0.46, 0.78], landmark: "The holographic memory vault", weather: "VIOLET SIGNAL DRIFT",
 difficulty: "PRECISION DECODE" }
  ),
  circuit(
    "mainframe",
    "axiom",
    "MAINFRAME NEXUS",
    "MAINFRAME",
    "BECOME THE SIGNAL",
    "The final run around Axiom’s orbital reactor. Sweep past floating server stacks, cross the laser gates, and claim the crown at the heart of the grid.",
    [[-73, 61], [-101, 32], [-106, -7], [-87, -42], [-49, -68], [-12, -61], [5, -32], [37, -33], [62, -60], [94, -42], [109, -11], [92, 20],
 [62, 29], [44, 58], [11, 81], [-25, 68], [-43, 43]],
    { seed: 3793, variant: 2, width: 14.2, boosts: [0.12, 0.39, 0.7], landmark: "The orbital nexus reactor", weather: "REACTOR PULSE", difficulty: "SYNTHETIC FINALE" }
  )
];
const PLANET_BY_ID = Object.fromEntries(PLANETS.map((p) => [p.id, p]));
const CIRCUIT_BY_ID = Object.fromEntries(CIRCUITS.map((t) => [t.id, t]));
const getCircuit = (id2) => Object.hasOwn(CIRCUIT_BY_ID, id2) ? CIRCUIT_BY_ID[id2] : CIRCUITS[0];
const getPlanet = (id2) => Object.hasOwn(PLANET_BY_ID, id2) ? PLANET_BY_ID[id2] : PLANETS[0];
const count$2 = (n2) => Number.isSafeInteger(n2) ? Math.max(0, n2) : 0;
const time$1 = (n2) => Number.isFinite(n2) && n2 > 0 ? n2 : null;
function emptyCampaign() {
  return { layoutVersion: LAYOUT_VERSION, previousLayoutTimes: {}, selectedTrack: "redrock", planets: Object.fromEntries(PLANETS.map((p) => [p.id,
 { points: 0, races: 0, wins: 0 }])), tracks: Object.fromEntries(CIRCUITS.map((t) => [t.id, { races: 0, wins: 0, points: 0, bestPlace: null,
 bestLap: null, bestTime: null }])) };
}
function planetCleared(campaign, id2) {
  const p = getPlanet(id2), s = campaign.planets[p.id];
  return s.points >= p.unlockPoints && s.races >= p.minimumRaces;
}
function planetUnlocked(campaign, id2) {
  const index = PLANETS.findIndex((p) => p.id === id2);
  if (index < 0) return false;
  return PLANETS.slice(0, index).every((p) => planetCleared(campaign, p.id));
}
function tourComplete(campaign) {
  return PLANETS.every((p) => planetCleared(campaign, p.id));
}
function readCampaign(raw, legacy = {}) {
  const c = emptyCampaign();
  if (raw && typeof raw === "object") {
    for (const p of PLANETS) {
      const r = raw.planets?.[p.id];
      if (!r) continue;
      const races = count$2(r.races);
      c.planets[p.id] = { races, wins: Math.min(races, count$2(r.wins)), points: Math.min(races * 25, count$2(r.points)) };
    }
    for (const track of CIRCUITS) {
      const r = raw.tracks?.[track.id];
      if (!r) continue;
      const races = count$2(r.races);
      c.tracks[track.id] = { races, wins: Math.min(races, count$2(r.wins)), points: Math.min(races * 25, count$2(r.points)), bestPlace: Number.isInteger(r.bestPlace) && r.bestPlace >= 1 && r.bestPlace <= 4 ? r.bestPlace : null,
 bestLap: time$1(r.bestLap), bestTime: time$1(r.bestTime) };
    }
    if (Object.hasOwn(CIRCUIT_BY_ID, raw.selectedTrack) && planetUnlocked(c, CIRCUIT_BY_ID[raw.selectedTrack].planet)) c.selectedTrack = raw.selectedTrack;
  } else {
    const races = count$2(legacy.races), wins = Math.min(races, count$2(legacy.wins)), points = wins * 25 + (races - wins) * 8;
    c.planets.aurelia = { races, wins, points };
    c.tracks.redrock = { races, wins, points, bestPlace: wins ? 1 : null, bestLap: time$1(legacy.bestLap), bestTime: null };
  }
  for (const track of CIRCUITS) {
    const previous = raw?.previousLayoutTimes?.[track.id];
    if (previous && (time$1(previous.bestLap) || time$1(previous.bestTime))) c.previousLayoutTimes[track.id] = { bestLap: time$1(previous.bestLap),
 bestTime: time$1(previous.bestTime) };
    if (raw?.layoutVersion !== LAYOUT_VERSION) {
      const record = c.tracks[track.id];
      if (record.bestLap || record.bestTime) c.previousLayoutTimes[track.id] = { bestLap: record.bestLap, bestTime: record.bestTime };
      record.bestLap = null;
      record.bestTime = null;
    }
  }
  return c;
}
function selectCircuit(save2, id2) {
  if (!Object.hasOwn(CIRCUIT_BY_ID, id2)) return { ok: false, reason: "Unknown circuit." };
  const track = CIRCUIT_BY_ID[id2], planet = getPlanet(track.planet);
  if (!planetUnlocked(save2.campaign, planet.id)) {
    const previous = PLANETS[PLANETS.indexOf(planet) - 1];
    return { ok: false, reason: `Earn ${previous.unlockPoints} points and finish ${previous.minimumRaces} races on ${previous.name} to unlock ${planet.name}.` };
  }
  save2.campaign.selectedTrack = id2;
  return { ok: true, track, planet };
}
function recordCampaignRace(campaign, result) {
  if (!Object.hasOwn(CIRCUIT_BY_ID, result.trackId) || !Number.isInteger(result.position) || result.position < 1 || result.position > 4) return null;
  const track = getCircuit(result.trackId), planet = getPlanet(track.planet);
  if (!planetUnlocked(campaign, planet.id)) return null;
  const before = new Set(PLANETS.filter((p2) => planetUnlocked(campaign, p2.id)).map((p2) => p2.id)), wasComplete = tourComplete(campaign), points = RACE_POINTS[result.position - 1];
  const p = campaign.planets[planet.id], t = campaign.tracks[track.id];
  for (const stats of [p, t]) {
    stats.races++;
    stats.points += points;
    if (result.position === 1) stats.wins++;
  }
  t.bestPlace = t.bestPlace === null ? result.position : Math.min(t.bestPlace, result.position);
  if (time$1(result.bestLap)) t.bestLap = t.bestLap === null ? result.bestLap : Math.min(t.bestLap, result.bestLap);
  if (time$1(result.time)) t.bestTime = t.bestTime === null ? result.time : Math.min(t.bestTime, result.time);
  return { points, planet: planet.id, planetPoints: p.points, races: p.races, unlocked: PLANETS.filter((p2) => !before.has(p2.id) && planetUnlocked(campaign,
 p2.id)).map((p2) => p2.id), completed: !wasComplete && tourComplete(campaign) };
}
const names = ["DUST & THUNDER CUP", "NORTHERN LIGHTS CUP", "WILD GROWTH CUP", "HEAVY METAL CUP", "AFTERHOURS GRAND PRIX", "INFINITE GRID CUP"];
const CUPS = PLANETS.map((p, i) => ({ id: p.id, planet: p.id, name: names[i], tracks: [...p.tracks], accent: p.accent }));
const CUP_POINTS = [10, 6, 4, 2];
const getCup = (id2) => CUPS.find((c) => c.id === id2) ?? null;
const count$1 = (n2) => Number.isSafeInteger(n2) && n2 >= 0 ? n2 : 0;
const runId = () => globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
const validOrder = (order) => Array.isArray(order) && order.length === 4 && new Set(order).size === 4 && order.every((id2) => Number.isInteger(id2) && id2 >= 0 && id2 < 4);
function readMeeting(raw, completed = false) {
  const cup = getCup(raw?.cupId);
  if (!cup || typeof raw.id !== "string" || !raw.id || raw.id.length > 80 || !Array.isArray(raw.results) || raw.results.length > (completed ? 3 : 2) || completed && raw.results.length !== 3) return null;
  const results = [];
  for (const [round, result] of raw.results.entries()) {
    if (result?.trackId !== cup.tracks[round] || !validOrder(result.order) || typeof result.runId !== "string" || !result.runId || result.runId.length > 80 || results.some((r) => r.runId === result.runId) || !Number.isFinite(result.time) || result.time <= 0) return null;
    results.push({ trackId: result.trackId, order: [...result.order], runId: result.runId, time: result.time });
  }
  return { id: raw.id, cupId: cup.id, results };
}
function readChampionship(raw, campaign) {
  const state = { active: null, last: null, records: Object.fromEntries(CUPS.map((c) => [c.id, { entries: 0, completions: 0, wins: 0, bestPoints: 0 }])) };
  for (const cup of CUPS) {
    const r = raw?.records?.[cup.id], entries = count$1(r?.entries), completions = Math.min(entries, count$1(r?.completions));
    state.records[cup.id] = { entries, completions, wins: Math.min(completions, count$1(r?.wins)), bestPoints: Math.min(30, count$1(r?.bestPoints)) };
  }
  const active = readMeeting(raw?.active);
  if (active && planetUnlocked(campaign, active.cupId)) state.active = active;
  state.last = readMeeting(raw?.last, true);
  return state;
}
function cupStandings(meeting2) {
  const rows = Array.from({ length: 4 }, (_, id2) => ({ id: id2, points: 0, places: [0, 0, 0, 0], rounds: [] }));
  for (const round of meeting2?.results ?? []) for (const [place2, id2] of round.order.entries()) {
    rows[id2].points += CUP_POINTS[place2];
    rows[id2].places[place2]++;
    rows[id2].rounds.push(place2 + 1);
  }
  return rows.sort((a, b) => b.points - a.points || b.places[0] - a.places[0] || b.places[1] - a.places[1] || b.places[2] - a.places[2] || (a.rounds.at(-1) ?? a.id) - (b.rounds.at(-1) ?? b.id) || a.id - b.id);
}
function cupBonus(cupId, position) {
  const cup = getCup(cupId);
  return cup ? Math.round(RACE_PRIZES[position - 1] * getPlanet(cup.planet).prizeMultiplier) : 0;
}
function beginCup(save2, id2) {
  const cup = getCup(id2);
  if (!cup || !planetUnlocked(save2.campaign, cup.planet)) return { ok: false, reason: "Unlock this planet in the tour first." };
  save2.championship ??= readChampionship(null, save2.campaign);
  if (save2.championship.active) return { ok: false, reason: "Resume or abandon your current cup before entering another." };
  const meeting2 = { id: runId(), cupId: cup.id, results: [] };
  save2.championship.active = meeting2;
  save2.championship.records[cup.id].entries++;
  return { ok: true, meeting: meeting2, cup };
}
function activeCupRound(save2) {
  const meeting2 = save2.championship?.active, cup = getCup(meeting2?.cupId);
  if (!cup) return null;
  const round = meeting2.results.length;
  return { cup, meeting: meeting2, round, trackId: cup.tracks[round], cupRunId: meeting2.id };
}
function validCupEntry(save2, cupRunId, round, trackId) {
  if (!cupRunId) return round === null || round === void 0;
  const current = activeCupRound(save2);
  return !!current && current.cupRunId === cupRunId && current.round === round && current.trackId === trackId;
}
function abandonCup(save2) {
  if (!save2.championship?.active) return false;
  save2.championship.active = null;
  return true;
}
function recordCupRound(save2, result) {
  const state = save2.championship, current = activeCupRound(save2);
  if (state?.last?.results.some((r) => r.runId === result.runId) || current?.meeting.results.some((r) => r.runId === result.runId)) return {
 duplicate: true };
  if (!current || result.mode !== "race" || !validCupEntry(save2, result.cupRunId, result.cupRound, result.trackId) || !result.runId || !Number.isFinite(result.time) || result.time <= 0) return null;
  const order = result.standings?.map((c) => c.id);
  if (!validOrder(order) || order.indexOf(0) + 1 !== result.position) return null;
  current.meeting.results.push({ trackId: result.trackId, order, runId: result.runId, time: result.time });
  const standings = cupStandings(current.meeting), complete = current.meeting.results.length === 3, position = standings.findIndex((c) => c.id === 0) + 1;
  if (complete) {
    const record = state.records[current.cup.id];
    record.completions++;
    if (position === 1) record.wins++;
    record.bestPoints = Math.max(record.bestPoints, standings.find((c) => c.id === 0).points);
    state.last = current.meeting;
    state.active = null;
  }
  return { cup: current.cup, meeting: current.meeting, standings, position, complete, bonus: complete ? cupBonus(current.cup.id, position) : 0,
 round: current.meeting.results.length };
}
const LEAGUES = {
  aurelia: { name: "CLUB RACERS", recommended: "Stock–stage 1", engine: 0, tires: 1, gearbox: 1, brakes: 1, armor: 0, nitro: 0, cooling: 0, rockets: 0,
 magazine: 0, repair: 0, corner: 0.97, reserve: 0.62, shotInterval: 5.4 },
  nivalis: { name: "REGIONAL PROS", recommended: "Stage 1–2", engine: 1, tires: 2, gearbox: 1, brakes: 2, armor: 1, nitro: 1, cooling: 1, rockets: 1,
 magazine: 0, repair: 0, corner: 0.985, reserve: 0.57, shotInterval: 4.9 },
  verdant: { name: "TOUR CONTENDERS", recommended: "Stage 2–3", engine: 2, tires: 3, gearbox: 2, brakes: 3, armor: 2, nitro: 2, cooling: 2, rockets: 1,
 magazine: 1, repair: 1, corner: 1, reserve: 0.52, shotInterval: 4.5 },
  pyrax: { name: "ELITE GRID", recommended: "Stage 3–4", engine: 3, tires: 4, gearbox: 3, brakes: 4, armor: 3, nitro: 3, cooling: 3, rockets: 2,
 magazine: 1, repair: 1, corner: 1.015, reserve: 0.47, shotInterval: 4.1 },
  neonova: { name: "CHAMPIONSHIP GRID", recommended: "Stage 5–6", engine: 5, tires: 5, gearbox: 4, brakes: 5, armor: 4, nitro: 4, cooling: 4,
 rockets: 3, magazine: 2, repair: 2, corner: 1.03, reserve: 0.42, shotInterval: 3.7 },
  axiom: { name: "SYNTHETIC MASTERS", recommended: "Stage 6", engine: 6, tires: 6, gearbox: 5, brakes: 6, armor: 5, nitro: 5, cooling: 5, rockets: 3,
 magazine: 3, repair: 2, corner: 1.035, reserve: 0.4, shotInterval: 3.5 }
};
const MODES = {
  easy: { pace: 0.88, corner: 0.92, reserve: 0.14, shots: 1.3 },
  normal: { pace: 1, corner: 1, reserve: 0, shots: 1 },
  hard: { pace: 1.04, corner: 1.035, reserve: -0.12, shots: 0.82 }
};
function rivalSetup(planetId, driver, difficulty = "normal") {
  const league = LEAGUES[planetId] || LEAGUES.aurelia, mode = MODES[difficulty] || MODES.normal;
  const upgrades2 = Object.fromEntries(Object.keys(stockUpgrades()).map((key) => [key, league[key]]));
  if (driver === 3) {
    upgrades2.armor = Math.min(6, upgrades2.armor + 1);
    upgrades2.magazine = Math.min(6, upgrades2.magazine + 1);
  }
  return {
    upgrades: upgrades2,
    pace: mode.pace * [1, 1.015, 1, 0.97][driver],
    corner: league.corner * mode.corner,
    boostReserve: league.reserve + mode.reserve,
    shotInterval: league.shotInterval * mode.shots * (driver === 2 ? 0.78 : driver === 3 ? 0.88 : 1.12)
  };
}
const clamp$3 = (v, min, max) => Math.max(min, Math.min(max, v));
const angleDiff$4 = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
function steerWheel(current, target, dt) {
  if (target === 0) return 0;
  if (current * target < 0) current = 0;
  const step = 12 * dt;
  return current + clamp$3(target - current, -step, step);
}
const HEADING_COUNT = 36;
const HEADING_STEP = Math.PI * 2 / HEADING_COUNT;
function snapHeading(angle) {
  const index = (Math.round(angle / HEADING_STEP) % HEADING_COUNT + HEADING_COUNT) % HEADING_COUNT;
  return (index >= HEADING_COUNT / 2 ? index - HEADING_COUNT : index) * HEADING_STEP;
}
function resetSteering(car) {
  car.angle = snapHeading(car.angle);
  car.steerHeld = 0;
  car.steerClock = 0;
  car.turnSteps = 0;
  car.turnDirection = 0;
  car.turnIdle = 0;
  car.visualAngle = car.angle;
  car.visualSteer = 0;
  car.yawRate = 0;
}
function stepHeading(car, input, dt) {
  car.angle = snapHeading(car.angle);
  car.steerClock = Math.max(0, (car.steerClock || 0) - dt);
  const cadence = clamp$3(0.22 * 1.95 / car.stats.steering, 0.15, 0.26) * (HEADING_STEP / (Math.PI / 8));
  const automatic = Number.isFinite(input.targetAngle);
  const error = automatic ? angleDiff$4(input.targetAngle, car.angle) : 0;
  const tap = automatic ? 0 : Math.sign(input.steerTap || 0);
  const steer = automatic ? Math.abs(error) > HEADING_STEP * 0.58 ? Math.sign(error) : 0 : tap || Math.sign(input.steer);
  const pressed = !automatic && (tap !== 0 || steer !== 0 && steer !== car.steerHeld);
  const turn = steer !== 0 && (pressed || car.steerClock <= 1e-6);
  car.turnIdle = steer === 0 ? (car.turnIdle || 0) + dt : 0;
  if (car.turnIdle > 0.18 || steer !== 0 && steer !== car.turnDirection) {
    car.turnSteps = 0;
    car.turnDirection = steer;
  }
  if (turn) {
    const direction = steer * (car.speed < -0.5 && !automatic ? -1 : 1);
    car.angle = snapHeading(car.angle + direction * HEADING_STEP);
    car.turnSteps = (car.turnSteps || 0) + 1;
    car.turnDirection = steer;
    car.steerClock = pressed ? Math.max(0.24, cadence) : cadence;
    car.yawRate = direction * HEADING_STEP / cadence;
  } else car.yawRate *= Math.exp(-dt * 14);
  car.steerHeld = automatic ? steer : Math.sign(input.steer);
  car.visualSteer = steerWheel(car.visualSteer, steer, dt);
  return steer;
}
function applyTraction(car, roadGrip, drifting, dt, slick = false) {
  const fx = Math.sin(car.angle), fz = Math.cos(car.angle);
  const sideways = car.vx * fz - car.vz * fx;
  const grip = Math.max(slick ? 0.35 : 3.2, (car.stats.grip * 1.5 + 4) * roadGrip * 0.26) * (car.stats.driftGrip ?? 1);
  const lateral = drifting || car.knockTime > 0 ? clamp$3(sideways * Math.exp(-grip * dt), -Math.max(12, Math.abs(car.speed) * 0.85), Math.max(12,
 Math.abs(car.speed) * 0.85)) : 0;
  car.vx = fx * car.speed + fz * lateral;
  car.vz = fz * car.speed - fx * lateral;
}
const curvatureCache = /* @__PURE__ */ new WeakMap();
function curvatureAt(track, t) {
  let values = curvatureCache.get(track);
  if (!values) {
    values = track.samples.map((p) => {
      const a = track.at(p.t - 3 / track.length), b = track.at(p.t + 3 / track.length);
      return Math.abs(angleDiff$4(Math.atan2(b.tx, b.tz), Math.atan2(a.tx, a.tz))) / 6;
    });
    curvatureCache.set(track, values);
  }
  const index = (Math.round(t * values.length) % values.length + values.length) % values.length;
  return values[index];
}
function cornerSpeedLimit(track, car) {
  const traction = (25 + car.stats.grip * 2.5) * track.grip;
  const deceleration = car.stats.brakes * 0.62;
  let limit = Infinity;
  for (const distance2 of [0, 6, 12, 20, 30, 44, 60]) {
    const bend = Math.max(1e-4, curvatureAt(track, car.t + distance2 / track.length));
    const corner = Math.min(Math.sqrt(traction / bend), car.stats.steering * 0.72 / bend);
    limit = Math.min(limit, Math.sqrt(corner * corner + 2 * deceleration * Math.max(0, distance2 - 4)));
  }
  return limit;
}
function clearDrift(car) {
  car.drifting = false;
  car.driftCharge = 0;
  car.driftDistance = 0;
  car.driftTier = 0;
}
function updateDrift(car, input, nearest, dt) {
  const forward = car.vx * nearest.tx + car.vz * nearest.tz;
  const clean = !car.offroad && car.respawn <= 0 && car.speed > 11 && input.brake === 0 && forward > 5;
  if (!clean) {
    clearDrift(car);
    return 0;
  }
  if (car.drifting && !input.drift) {
    const tier = car.driftCharge >= 1.4 ? 2 : car.driftCharge >= 0.65 ? 1 : 0;
    const reward = car.driftDistance >= 8 ? tier : 0;
    clearDrift(car);
    return reward;
  }
  car.drifting = !!input.drift && car.driftBoost <= 0;
  if (!car.drifting) {
    clearDrift(car);
    return 0;
  }
  if (Math.abs(car.slip) > 0.12) {
    car.driftCharge = Math.min(1.4, car.driftCharge + dt);
    car.driftDistance += forward * dt;
  } else car.driftCharge = Math.max(0, car.driftCharge - dt * 0.15);
  car.driftTier = car.driftCharge >= 1.4 ? 2 : car.driftCharge >= 0.65 ? 1 : 0;
  return 0;
}
const RACE_FORMATS = [
  { id: "race", name: "TOUR RACE", label: "THE CLASSIC", icon: "⚑", laps: 3, racers: 4, weapons: true, description: "Three laps. Four drivers. Finish for tour points and upgrade cash." },
  { id: "elimination", name: "LAST CAR STANDING", label: "ELIMINATION", icon: "ϟ", laps: Infinity, racers: 4, weapons: true, description: "Every 25 seconds, the last car is eliminated. Survive three cuts to win. Weapons are live." },
  { id: "sprint", name: "BEAT THE CLOCK", label: "CHECKPOINT SPRINT", icon: "◷", laps: 2, racers: 1, weapons: false, description: "Two laps. Eight checkpoints. Each gate adds time. Keep the clock alive to reach the finish." },
  { id: "time-attack", name: "THE PERFECT RUN", label: "TIME ATTACK", icon: "◎", laps: 3, racers: 1, weapons: false, description: "Three solo laps with no weapons or mystery items. Chase a medal and your best time." }
];
const getFormat = (id2) => RACE_FORMATS.find((f) => f.id === id2) ?? null;
const budgetCache = /* @__PURE__ */ new WeakMap();
function sectorBudgets(track) {
  if (budgetCache.has(track)) return budgetCache.get(track);
  const setup = rivalSetup(track.planet, 1, "normal"), car = { stats: vehicleStats(["pyrax", "neonova", "axiom"].includes(track.planet) ? "interceptor" : "hellcat",
 setup.upgrades), t: 0 };
  const budgets = [0, 0, 0, 0], steps = 160;
  for (let i = 0; i < steps; i++) {
    car.t = (i + 0.5) / steps;
    const speed = Math.min(car.stats.topSpeed * 0.9, cornerSpeedLimit(track, car) * 0.9);
    budgets[Math.floor(i / (steps / 4))] += track.length / steps / Math.max(8, speed);
  }
  const result = budgets.map((time2) => Math.round(time2 * 10) / 10);
  budgetCache.set(track, result);
  return result;
}
function formatChallenges(format, races) {
  if (format.racers > 1) return null;
  return [{ id: "corners", label: "Take 4 clean corners", target: 4, reward: SIDE_GIG_REWARDS.corners }, { id: "cleanLaps", label: "Finish a clean lap",
 target: 1, reward: SIDE_GIG_REWARDS.soloCleanLap }, { id: races % 2 ? "jumps" : "cleanRuns", label: races % 2 ? "Land a jump" : "Bank 2 clean runs",
 target: races % 2 ? 1 : 2, reward: SIDE_GIG_REWARDS.soloSkill }].map((c) => ({ ...c, progress: 0, complete: false }));
}
class RaceFormatRules {
  constructor(race2) {
    this.race = race2;
    this.format = race2.format;
    this.eliminated = [];
    this.nextCut = 25;
    this.warning = 0;
    this.budgets = sectorBudgets(race2.track);
    this.gates = 0;
    this.remaining = this.budgets[0] + 4;
    this.success = null;
    this.par = this.budgets.reduce((sum, n2) => sum + n2, 0) * this.format.laps + 4;
    this.art = this.format.id === "sprint" ? race2.world.createFormatMarkers?.(this) : null;
  }
  update(dt) {
    const r = this.race;
    if (r.finished || r.paused || r.countdown > 0) return;
    if (this.format.id === "elimination") {
      const remaining = this.nextCut - r.time;
      if (remaining <= 5 && this.warning !== this.eliminated.length + 1) {
        this.warning = this.eliminated.length + 1;
        r.audio.fx("stormWarning");
        r.callbacks.message?.("ELIMINATION IN 5 · LAST PLACE IS OUT", 2.5);
      }
      if (r.time >= this.nextCut) {
        const active = r.standings().filter((c) => !c.eliminated), out = active.at(-1);
        out.eliminated = true;
        out.eliminatedAt = r.time;
        out.respawn = Infinity;
        out.mesh.visible = false;
        out.boosting = false;
        out.speed = 0;
        this.eliminated.push(out.id);
        this.nextCut += 25;
        r.world.burst(out.x, out.z, 18, 1, 1.3);
        r.audio.fx("explosion");
        r.callbacks.message?.(`${out.name} ELIMINATED · ${active.length - 1} STILL RACING`, 2.5);
        if (out.id === 0 || active.length === 2) {
          this.success = out.id !== 0;
          r.finish();
        }
      }
    }
    if (this.format.id === "sprint") {
      this.remaining -= dt;
      while (this.gates < 8 && r.player.total >= (this.gates + 1) / 4) {
        this.gates++;
        if (this.gates < 8) {
          const extra = this.budgets[this.gates % 4];
          this.remaining += extra;
          r.audio.fx("lap");
          r.callbacks.message?.(`CHECKPOINT ${this.gates}/8 · +${extra.toFixed(1)} SECONDS`, 1.8);
          this.art?.place();
        }
      }
      if (this.gates === 8) {
        this.success = true;
        r.finish();
      } else if (this.remaining <= 0) {
        this.remaining = 0;
        this.success = false;
        r.finish();
      }
    }
  }
  result(position) {
    const r = this.race, id2 = this.format.id, success = id2 === "sprint" ? this.success === true : id2 === "elimination" ? position === 1 : true;
    const medal = id2 === "elimination" ? position === 1 ? "gold" : position === 2 ? "silver" : position === 3 ? "bronze" : null : !success ? null : r.time <= this.par * 0.83 ? "gold" : r.time <= this.par * 0.96 ? "silver" : "bronze";
    return { format: id2, success, medal, par: Number.isFinite(this.par) ? this.par : null, gates: this.gates, remaining: Math.max(0, this.remaining),
 eliminated: [...this.eliminated] };
  }
  dispose() {
    this.art?.dispose();
    this.art = null;
  }
}
function eventPurse(format, planet, position, event) {
  let amount;
  if (format === "elimination") amount = [1900, 1350, 950, 750][position - 1];
  if (format === "sprint") amount = event.success ? { gold: 2100, silver: 1800, bronze: 1500 }[event.medal] : 150 + Math.min(7, event.gates) * 100;
  if (format === "time-attack") amount = { gold: 1800, silver: 1400, bronze: 1e3 }[event.medal];
  return Math.round((amount ?? 0) * EVENT_PAYOUT_MULTIPLIER * getPlanet(planet).prizeMultiplier);
}
const count = (n2) => Number.isSafeInteger(n2) && n2 >= 0 ? n2 : 0;
const validTime$1 = (n2) => Number.isFinite(n2) && n2 > 0 ? n2 : null;
function readEventRecords(raw) {
  const result = {};
  for (const track of CIRCUITS) for (const format of RACE_FORMATS.slice(1)) {
    const key = `${format.id}:${track.id}`, record = raw?.[key];
    if (!record) continue;
    const races = count(record.races);
    result[key] = { races, wins: Math.min(races, count(record.wins)), bestTime: validTime$1(record.bestTime), bestPlace: Number.isInteger(record.bestPlace) && record.bestPlace >= 1 && record.bestPlace <= 4 ? record.bestPlace : null,
 bestGates: Math.min(8, count(record.bestGates)), medal: ["gold", "silver", "bronze"].includes(record.medal) ? record.medal : null, lastRun: typeof record.lastRun === "string" ? record.lastRun.slice(0,
 80) : null };
  }
  return result;
}
function recordEventResult(save2, result) {
  const format = getFormat(result.mode), track = CIRCUITS.find((c) => c.id === result.trackId), event = result.event;
  if (!format || format.id === "race" || !track || !planetUnlocked(save2.campaign, track.planet) || !result.runId || !validTime$1(result.time) || !event || typeof event.success !== "boolean" || event.format !== format.id || !Number.isInteger(result.position) || result.position < 1 || result.position > (format.id === "sprint" ? 2 : format.racers)) return null;
  save2.eventRecords ??= {};
  const key = `${format.id}:${track.id}`;
  const record = save2.eventRecords[key] ??= { races: 0, wins: 0, bestTime: null, bestPlace: null, bestGates: 0, medal: null, lastRun: null };
  if (record.lastRun === result.runId) return { duplicate: true };
  const previousBest = record.bestTime;
  record.lastRun = result.runId;
  record.races++;
  if (event.success && result.position === 1) record.wins++;
  record.bestPlace = record.bestPlace === null ? result.position : Math.min(record.bestPlace, result.position);
  record.bestGates = Math.max(record.bestGates, Math.min(8, count(event.gates)));
  if (event.success) record.bestTime = record.bestTime === null ? result.time : Math.min(record.bestTime, result.time);
  const medals = ["bronze", "silver", "gold"];
  if (medals.includes(event.medal) && medals.indexOf(event.medal) > medals.indexOf(record.medal)) record.medal = event.medal;
  return { record, previousBest, newBest: event.success && (previousBest === null || result.time < previousBest) };
}
const CHAMPIONS = [
  {
    id: "sable",
    planet: "aurelia",
    name: "SABLE VOSS",
    title: "THE DUST QUEEN",
    vehicle: "buggy",
    carName: "DUNE REAPER",
    track: "dust-devil",
    color: "#e5b14e",
    accent: "#ffe099",
    livery: "dune-crown",
    liveryName: "Dune Crown",
    pattern: 1,
    quote: "You’re on my turf, hotshot. Follow my dust, if you can.",
    style: "Cuts tight inside lines and charges the dirt shoulders in a lightweight buggy.",
    tip: "Keep your grip through the bends. Her light armor makes a well-aimed attack count.",
    recommended: "Engine & tires 1–2",
    specialty: "DUNE RUNNER",
    pace: 1.02,
    corner: 1,
    extra: { engine: 2, tires: 1 },
    behavior: "inside"
  },
  {
    id: "kelvin",
    planet: "nivalis",
    name: "ZERO KELVIN",
    title: "THE PERFECT LINE",
    vehicle: "hover",
    carName: "ABSOLUTE ZERO",
    track: "aurora",
    color: "#e8f4f8",
    accent: "#73dcff",
    livery: "frost-vector",
    liveryName: "Frost Vector",
    pattern: 2,
    quote: "Every corner has one perfect line. You are about to see it.",
    style: "A precision hovercraft specialist who brakes late and sweeps from the outside into each apex.",
    tip: "Pressure him on the straights. His clinical cornering leaves little room for a late pass.",
    recommended: "Engine & tires 2–3",
    specialty: "APEX LOCK",
    pace: 1.015,
    corner: 1.035,
    extra: { engine: 1, tires: 1, brakes: 1 },
    behavior: "apex"
  },
  {
    id: "bloomfang",
    planet: "verdant",
    name: "BLOOMFANG",
    title: "KING OF THE CANOPY",
    vehicle: "monster",
    carName: "ROOT RIOT",
    track: "serpent",
    color: "#487948",
    accent: "#f092df",
    livery: "wild-bloom",
    liveryName: "Wild Bloom",
    pattern: 3,
    quote: "Welcome to my jungle. Try not to become part of the scenery.",
    style: "A towering monster truck that hunts jump cuts and shrugs off rough shoulders.",
    tip: "Watch for the gold ramp approach. Take a clean road line while he commits to the jump.",
    recommended: "Stage 3–4 all-round tune",
    specialty: "CANOPY POUNCE",
    pace: 1.035,
    corner: 1,
    extra: { engine: 2, gearbox: 1, nitro: 1 },
    behavior: "jump"
  },
  {
    id: "brimstone",
    planet: "pyrax",
    name: "BARON BRIMSTONE",
    title: "THE IRON INFERNO",
    vehicle: "tank",
    carName: "HELL’S BELLS",
    track: "furnace",
    color: "#39282a",
    accent: "#ff955c",
    livery: "molten-metal",
    liveryName: "Molten Metal",
    pattern: 4,
    quote: "Hear that engine? That is your warning. Welcome to the furnace.",
    style: "An armored bruiser with a three-rocket salvo. A visible lock-on warns you before he fires.",
    tip: "Move across his firing line when the warning appears. His armor comes at the cost of agility.",
    recommended: "Fast chassis · engine & tires 4–5",
    specialty: "FURNACE SALVO",
    pace: 1.025,
    corner: 1,
    extra: { engine: 1, armor: 1, rockets: 1, magazine: 1 },
    behavior: "salvo"
  },
  {
    id: "vesper",
    planet: "neonova",
    name: "VESPER",
    title: "QUEEN OF MIDNIGHT",
    vehicle: "interceptor",
    carName: "AFTER HOURS",
    track: "zenith",
    color: "#51325e",
    accent: "#96e8f1",
    livery: "midnight-circuit",
    liveryName: "Midnight Circuit",
    pattern: 5,
    quote: "The city never sleeps. Neither does the champion. Keep up.",
    style: "Stays in your slipstream, then spends her nitro on a decisive passing burst.",
    tip: "Break the draft before it charges. Save a little boost to answer her move.",
    recommended: "Performance car · stage 5–6 tune",
    specialty: "MIDNIGHT SLINGSHOT",
    pace: 1.025,
    corner: 1.025,
    extra: { engine: 1, tires: 1, cooling: 1 },
    behavior: "draft"
  }
];
const getChampion = (id2) => CHAMPIONS.find((c) => c.id === id2) ?? null;
const planetChampion = (id2) => CHAMPIONS.find((c) => c.planet === id2) ?? null;
function championAvailable(save2, id2) {
  const c = getChampion(id2);
  return !!c && planetUnlocked(save2.campaign, c.planet) && (save2.campaign.planets[c.planet]?.races ?? 0) >= 3;
}
function readChampions(raw) {
  return Object.fromEntries(CHAMPIONS.map((c) => {
    const value = raw?.[c.id], count2 = (n2) => Number.isSafeInteger(n2) ? Math.max(0, n2) : 0, attempts = count2(value?.attempts);
    return [c.id, { attempts, wins: Math.min(attempts, count2(value?.wins)), bestTime: Number.isFinite(value?.bestTime) && value.bestTime > 0 ? value.bestTime : null,
 lastRun: typeof value?.lastRun === "string" ? value.lastRun.slice(0, 80) : null }];
  }));
}
function championLiveryOwned(save2, id2) {
  return id2 === "stock" || CHAMPIONS.some((c) => c.livery === id2 && (save2.champions?.[c.id]?.wins ?? 0) > 0);
}
function recordShowdown(save2, result) {
  const c = getChampion(result.championId);
  if (result.mode !== "showdown" || !c || result.trackId !== c.track || !championAvailable(save2, c.id) || ![1, 2].includes(result.position) || !Number.isFinite(result.time) || result.time <= 0 || !result.runId) return null;
  save2.champions ??= readChampions();
  const record = save2.champions[c.id];
  if (record.lastRun === result.runId) return { duplicate: true };
  const won = result.position === 1, firstWin = won && record.wins === 0;
  record.attempts++;
  record.lastRun = result.runId;
  if (won) {
    record.wins++;
    record.bestTime = record.bestTime === null ? result.time : Math.min(record.bestTime, result.time);
  }
  if (firstWin) save2.livery = c.livery;
  return { champion: c, won, firstWin, record };
}
function showdownPrize(championId, position) {
  const c = getChampion(championId);
  return c ? Math.round(SHOWDOWN_PRIZES[position === 1 ? 0 : 1] * getPlanet(c.planet).prizeMultiplier) : 0;
}
function championSetup(champion, difficulty) {
  const setup = rivalSetup(champion.planet, 1, difficulty);
  setup.upgrades = { ...setup.upgrades };
  for (const [key, value] of Object.entries(champion.extra)) setup.upgrades[key] = Math.min(6, setup.upgrades[key] + value);
  setup.pace *= champion.pace;
  setup.corner *= champion.corner;
  setup.boostReserve = Math.max(0.28, setup.boostReserve - (champion.behavior === "draft" ? 0.18 : 0.06));
  if (champion.behavior === "salvo") setup.shotInterval = 10;
  return setup;
}
const clamp$2 = (x, a, b) => Math.max(a, Math.min(b, x));
const angleDiff$3 = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
function championTactics(car, racers, track, time2) {
  const c = car.champion, here = track.at(car.t), ahead = track.at(car.t + 22 / track.length);
  const bend = angleDiff$3(Math.atan2(ahead.tx, ahead.tz), Math.atan2(here.tx, here.tz));
  const inside = -Math.sign(bend), opponent = racers.find((r) => r !== car && !r.finished && r.respawn <= 0);
  let lane = inside * Math.min(track.width * 0.16, Math.abs(bend) * 6), target = null, state = "HOLDING PACE";
  if (c.behavior === "inside") {
    lane = inside * Math.min(track.width * 0.43, Math.abs(bend) * 18);
    state = Math.abs(bend) > 0.18 ? "DUNE RUNNER" : "HUNTING THE INSIDE";
  }
  if (c.behavior === "apex") {
    const close2 = track.at(car.t + 7 / track.length), nearBend = Math.abs(angleDiff$3(Math.atan2(close2.tx, close2.tz), Math.atan2(here.tx,
 here.tz)));
    lane = inside * track.width * (nearBend > 0.12 ? 0.24 : -0.16);
    state = nearBend > 0.12 ? "APEX LOCK" : "SETTING UP WIDE";
  }
  if (c.behavior === "jump" && car.jumpCooldown <= 0) {
    const cut = track.shortcuts.find((cut2) => {
      const distance2 = (cut2.t - car.t) * track.length;
      return distance2 > -2 && distance2 < 40;
    });
    if (cut) {
      const distance2 = (cut.t - car.t) * track.length, behind = distance2 > 13 ? 10 : -3;
      target = { x: cut.start.x - Math.sin(cut.angle) * behind, z: cut.start.z - Math.cos(cut.angle) * behind };
      state = "CANOPY POUNCE";
    } else state = "ROOT RIOT";
  }
  if (c.behavior === "draft" && opponent) {
    const gap = (opponent.total - car.total) * track.length;
    if (gap > 3 && gap < 35 && Math.abs(bend) < 0.65) {
      const other = track.at(opponent.t), otherLane = (opponent.x - other.x) * other.nx + (opponent.z - other.z) * other.nz;
      const charged = car.draftCharge > 0.92 || car.slingshot > 0;
      lane = otherLane + (charged ? otherLane > 0 ? -7 : 7 : 0);
      state = charged ? "MIDNIGHT SLINGSHOT" : "IN YOUR SLIPSTREAM";
    } else state = "NEON PURSUIT";
  }
  if (c.behavior === "salvo") state = car.salvoWarning > 0 ? "SALVO · CHANGE LINE" : car.salvoShots > 0 ? "FURNACE SALVO" : "ARMORED PURSUIT";
  if (time2 >= (car.laneDecisionAt || 0)) {
    car.targetLane = clamp$2(lane, -track.width * 0.43, track.width * 0.43);
    car.laneDecisionAt = time2 + 0.45;
  }
  car.intent = state;
  car.tactic = state;
  return { lane: car.targetLane ?? 0, target };
}
function championAttack(race2, car, dt) {
  if (car.champion?.behavior !== "salvo") return false;
  car.salvoClock = Math.max(0, (car.salvoClock ?? 6) - dt);
  const target = race2.player, dx = target.x - car.x, dz = target.z - car.z;
  const inLine = target.respawn <= 0 && Math.hypot(dx, dz) < 30 && Math.abs(angleDiff$3(Math.atan2(dx, dz), car.angle)) < 0.48;
  if (car.salvoWarning > 0) {
    car.salvoWarning -= dt;
    if (car.salvoWarning <= 0) {
      car.salvoShots = Math.min(3, car.ammo);
      car.salvoGap = 0;
    }
  } else if (car.salvoShots > 0) {
    car.salvoGap -= dt;
    if (car.salvoGap <= 0) {
      if (inLine && car.ammo > 0) {
        car.ammo--;
        race2.fire(car, { bonus: true });
      }
      car.salvoShots--;
      car.salvoGap = 0.32;
      car.salvoClock = 9;
    }
  } else if (car.salvoClock <= 0 && inLine && car.ammo > 0) {
    car.salvoWarning = 1.4;
    race2.callbacks.message?.("BRIMSTONE LOCK-ON · CHANGE YOUR LINE", 1.5);
    race2.audio.fx("stormWarning");
  }
  return true;
}
const SAVE_KEY = "riff-rally-save-v1";
function readSave(storage = gameStorage()) {
  const defaults = { version: 6, driverId: null, introComplete: false, challengeStars: 0, cosmetic: "stock", livery: "stock", champions: readChampions(),
 championship: readChampionship(null, emptyCampaign()), eventRecords: {}, style: readStyle(), custom: stockCustom(), campaign: emptyCampaign(),
 cash: 0, wins: 0, races: 0, bestLap: null, color: 0, ownedVehicles: ["hellcat"], selectedVehicle: "hellcat", upgrades: stockUpgrades(), settings: {
 muted: false, music: 0.36, sfx: 0.65, announcer: true, radio: true, cornerAssist: true, difficulty: "normal", coach: "auto" } };
  try {
    const raw = JSON.parse(storage?.getItem(SAVE_KEY));
    if (!raw || typeof raw !== "object") return defaults;
    for (const key of ["cash", "wins", "races"]) if (Number.isSafeInteger(raw[key])) defaults[key] = Math.max(0, raw[key]);
    if (Number.isFinite(raw.bestLap) && raw.bestLap > 0) defaults.bestLap = raw.bestLap;
    if (Number.isInteger(raw.color) && raw.color >= 0 && raw.color < PAINTS.length) defaults.color = raw.color;
    for (const key of Object.keys(defaults.upgrades)) if (Number.isInteger(raw.upgrades?.[key])) defaults.upgrades[key] = Math.max(0, Math.min(MAX_UPGRADE_LEVEL,
 raw.upgrades[key]));
    if (Array.isArray(raw.ownedVehicles)) {
      const owned = [];
      let exchangeCredit = 0;
      for (const id2 of new Set(raw.ownedVehicles)) {
        const current = canonicalVehicleId(id2);
        if (!Object.hasOwn(VEHICLE_BY_ID, current)) continue;
        if (raw.version !== 6 && Object.hasOwn(LEGACY_VEHICLES, id2)) {
          exchangeCredit += owned.includes(current) ? LEGACY_VEHICLES[id2].price : Math.max(0, LEGACY_VEHICLES[id2].price - LEGACY_VEHICLES[id2].replacementPrice);
        }
        owned.push(current);
      }
      defaults.cash = Math.min(Number.MAX_SAFE_INTEGER, defaults.cash + exchangeCredit);
      defaults.ownedVehicles = [.../* @__PURE__ */ new Set([...raw.version >= 5 ? [] : ["hellcat"], ...owned])];
      if (!defaults.ownedVehicles.length) defaults.ownedVehicles = ["hellcat"];
      defaults.selectedVehicle = defaults.ownedVehicles[0];
    }
    if (defaults.ownedVehicles.includes(canonicalVehicleId(raw.selectedVehicle))) defaults.selectedVehicle = canonicalVehicleId(raw.selectedVehicle);
    defaults.driverId = getDriver(raw.driverId)?.id ?? null;
    defaults.introComplete = raw.introComplete === true && defaults.driverId !== null;
    if (raw.settings) {
      for (const key of ["muted", "announcer", "radio", "cornerAssist"]) if (typeof raw.settings[key] === "boolean") defaults.settings[key] = raw.settings[key];
      for (const key of ["music", "sfx"]) if (Number.isFinite(raw.settings[key])) defaults.settings[key] = Math.max(0, Math.min(1, raw.settings[key]));
      if (["easy", "normal", "hard"].includes(raw.settings.difficulty)) defaults.settings.difficulty = raw.settings.difficulty;
    }
    if (["auto", "on", "off"].includes(raw.settings?.coach)) defaults.settings.coach = raw.settings.coach;
    if (Number.isSafeInteger(raw.challengeStars)) defaults.challengeStars = Math.max(0, raw.challengeStars);
    if (COSMETICS.some((c) => c.id === raw.cosmetic && c.required <= defaults.challengeStars)) defaults.cosmetic = raw.cosmetic;
    defaults.campaign = readCampaign(raw.campaign, defaults);
    defaults.style = readStyle(raw.style);
    defaults.custom = readCustom(raw.custom, defaults);
    defaults.champions = readChampions(raw.champions);
    defaults.championship = readChampionship(raw.championship, defaults.campaign);
    defaults.eventRecords = readEventRecords(raw.eventRecords);
    if (championLiveryOwned(defaults, raw.livery)) defaults.livery = raw.livery;
    return defaults;
  } catch {
    return defaults;
  }
}
function writeSave(save2) {
  try {
    gameStorage().setItem(SAVE_KEY, JSON.stringify(save2));
    return true;
  } catch {
    return false;
  }
}
function completeIntro(save2, driverId, vehicleId) {
  if (!getDriver(driverId)) return { ok: false, reason: "Choose a driver first." };
  if (save2.introComplete) return { ok: false, reason: "Your starting ride is already claimed." };
  const existing = hasCareer(save2);
  if (!existing && !STARTERS.some((car) => car.id === vehicleId)) return { ok: false, reason: "Choose one of the three starting cars." };
  if (!existing) {
    save2.ownedVehicles = [vehicleId];
    save2.selectedVehicle = vehicleId;
  }
  save2.driverId = driverId;
  save2.introComplete = true;
  return { ok: true, persisted: writeSave(save2) };
}
function selectDriver(save2, id2) {
  if (!save2.introComplete || !getDriver(id2)) return { ok: false, reason: "Choose your starting driver and car first." };
  save2.driverId = id2;
  return { ok: true, persisted: writeSave(save2) };
}
function buyUpgrade(save2, key) {
  if (!Object.hasOwn(UPGRADE_INFO, key)) return { ok: false, reason: "Unknown upgrade." };
  const info = UPGRADE_INFO[key], level = save2.upgrades[key];
  if (level >= info.prices.length) return { ok: false, reason: "Already fully upgraded." };
  const price = info.prices[level];
  if (save2.cash < price) return { ok: false, reason: `You need $${(price - save2.cash).toLocaleString()} more. Race to earn winnings.` };
  save2.cash -= price;
  save2.upgrades[key]++;
  const persisted = writeSave(save2);
  return { ok: true, persisted, name: info.name, level: level + 1 };
}
function buyVehicle(save2, id2) {
  if (!Object.hasOwn(VEHICLE_BY_ID, id2)) return { ok: false, reason: "Unknown vehicle." };
  const vehicle2 = VEHICLE_BY_ID[id2];
  if (save2.ownedVehicles.includes(id2)) return { ok: false, reason: "You already own this vehicle." };
  if (save2.cash < vehicle2.price) return { ok: false, reason: `You need $${(vehicle2.price - save2.cash).toLocaleString()} more for ${vehicle2.name}.` };
  save2.cash -= vehicle2.price;
  save2.ownedVehicles.push(id2);
  save2.selectedVehicle = id2;
  return { ok: true, persisted: writeSave(save2), name: vehicle2.name };
}
function selectVehicle(save2, id2) {
  if (!save2.ownedVehicles.includes(id2) || !Object.hasOwn(VEHICLE_BY_ID, id2)) return { ok: false, reason: "Buy this vehicle before taking it racing." };
  save2.selectedVehicle = id2;
  return { ok: true, persisted: writeSave(save2), name: VEHICLE_BY_ID[id2].name };
}
const planets = ["aurelia", "nivalis", "verdant", "pyrax", "neonova", "axiom"];
const tracks = ["redrock", "dust-devil", "rustwater", "frostbite", "aurora", "whiteout", "glowroot", "serpent", "thorns", "crucible", "furnace",
 "obsidian", "switchback", "harbor", "zenith", "gridfall", "cipher", "mainframe"];
const vehicles = ["hellcat", "buggy", "bike", "tank", "monster", "wartruck", "jet", "interceptor", "hover", "vector"];
const champs = ["sable", "kelvin", "bloomfang", "brimstone", "vesper"];
const upgrades = ["engine", "tires", "armor", "nitro", "gearbox", "brakes", "rockets", "magazine", "cooling", "repair"];
const object = (v) => !!v && typeof v === "object" && !Array.isArray(v);
const exact = (v, fields) => object(v) && Object.keys(v).length === fields.length && fields.every((k) => Object.hasOwn(v, k));
const int = (n2, min = 0, max = Number.MAX_SAFE_INTEGER) => Number.isSafeInteger(n2) && n2 >= min && n2 <= max;
const time = (n2) => n2 === null || Number.isFinite(n2) && n2 > 0 && n2 <= 604800;
const id = (n2) => n2 === null || typeof n2 === "string" && n2.length > 0 && n2.length <= 80;
const text = (n2) => typeof n2 === "string" && /^[a-z0-9-]{1,40}$/.test(n2);
const counts = (v, fields) => exact(v, fields) && fields.every((k) => int(v[k]));
const place = (n2) => n2 === null || int(n2, 1, 4);
const map = (v, ids, validate, required = true) => object(v) && Object.keys(v).every((k) => ids.includes(k) && validate(v[k])) && (!required || ids.every((k) => Object.hasOwn(v,
 k)));
function meeting(m, complete) {
  return m === null || exact(m, ["id", "cupId", "results"]) && id(m.id) && m.id !== null && planets.includes(m.cupId) && Array.isArray(m.results) && m.results.length <= (complete ? 3 : 2) && (!complete || m.results.length === 3) && m.results.every((r,
 i) => exact(r, ["trackId", "order", "runId", "time"]) && r.trackId === tracks[planets.indexOf(m.cupId) * 3 + i] && Array.isArray(r.order) && r.order.length === 4 && new Set(r.order).size === 4 && r.order.every((n2) => int(n2,
 0, 3)) && id(r.runId) && r.runId !== null && r.time !== null && time(r.time));
}
function validCareer(c) {
  if (!exact(c, ["version", "driverId", "introComplete", "challengeStars", "cosmetic", "livery", "champions", "championship", "eventRecords",
 "style", "custom", "campaign", "cash", "wins", "races", "bestLap", "color", "ownedVehicles", "selectedVehicle", "upgrades"]) || c.version !== 6) return false;
  if (!(c.driverId === null || ["roxy", "kira", "moss", "cinder", "jett"].includes(c.driverId)) || typeof c.introComplete !== "boolean" || c.introComplete && !c.driverId || !["cash",
 "wins", "races", "challengeStars"].every((k) => int(c[k])) || !time(c.bestLap) || !int(c.color, 0, 4) || !text(c.cosmetic) || !text(c.livery)) return false;
  if (!Array.isArray(c.ownedVehicles) || !c.ownedVehicles.length || c.ownedVehicles.length > vehicles.length || new Set(c.ownedVehicles).size !== c.ownedVehicles.length || !c.ownedVehicles.every((v) => vehicles.includes(v)) || !c.ownedVehicles.includes(c.selectedVehicle) || !map(c.upgrades,
 upgrades, (n2) => int(n2, 0, 6))) return false;
  if (!exact(c.style, ["score", "best", "bestChain", "chains", "lastRun"]) || !int(c.style.score) || !int(c.style.best, 0, 12e3) || !int(c.style.bestChain,
 0, 1e3) || !int(c.style.chains) || !id(c.style.lastRun)) return false;
  if (!exact(c.custom, ["decal", "wheels", "exhaust", "spoiler"]) || !Object.values(c.custom).every(text)) return false;
  if (!map(c.champions, champs, (r) => exact(r, ["attempts", "wins", "bestTime", "lastRun"]) && int(r.attempts) && int(r.wins, 0, r.attempts) && time(r.bestTime) && id(r.lastRun))) return false;
  const p = c.campaign;
  if (!exact(p, ["layoutVersion", "previousLayoutTimes", "selectedTrack", "planets", "tracks"]) || p.layoutVersion !== 3 || !tracks.includes(p.selectedTrack)) return false;
  if (!map(p.planets, planets, (r) => counts(r, ["points", "races", "wins"]))) return false;
  if (!map(p.tracks, tracks, (r) => exact(r, ["races", "wins", "points", "bestPlace", "bestLap", "bestTime"]) && ["races", "wins", "points"].every((k) => int(r[k])) && place(r.bestPlace) && time(r.bestLap) && time(r.bestTime))) return false;
  if (!map(p.previousLayoutTimes, tracks, (r) => exact(r, ["bestLap", "bestTime"]) && time(r.bestLap) && time(r.bestTime), false)) return false;
  const h = c.championship;
  if (!exact(h, ["active", "last", "records"]) || !meeting(h.active, false) || !meeting(h.last, true) || !map(h.records, planets, (r) => counts(r,
 ["entries", "completions", "wins", "bestPoints"]) && r.bestPoints <= 30)) return false;
  const events = tracks.flatMap((t) => ["time-attack", "sprint", "elimination"].map((m) => m + ":" + t));
  return map(c.eventRecords, events, (r) => exact(r, ["races", "wins", "bestTime", "bestPlace", "bestGates", "medal", "lastRun"]) && int(r.races) && int(r.wins) && time(r.bestTime) && place(r.bestPlace) && int(r.bestGates,
 0, 8) && (r.medal === null || ["gold", "silver", "bronze"].includes(r.medal)) && id(r.lastRun), false);
}
const validState$1 = (s) => exact(s, ["version", "career"]) && s.version === 1 && validCareer(s.career);
const riffRally = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  validCareer,
  validState: validState$1
}, Symbol.toStringTag, { value: "Module" }));
const { validState } = riffRally;
function toCloud(save2) {
  const career = structuredClone(save2);
  delete career.settings;
  const state = { version: 1, career };
  if (!validState(state)) throw new Error("This career needs a newer save format. Your device copy has been kept.");
  return state;
}
function fromCloud(state, settings) {
  if (!validState(state)) throw new Error("Unsupported cloud career.");
  return { ...structuredClone(state.career), settings: structuredClone(settings) };
}
function readGuest(storage) {
  const raw = storage.getItem("riff-rally-save-v1");
  if (raw) {
    const value = JSON.parse(raw);
    if (!Number.isInteger(value?.version) || value.version < 1 || value.version > 6) throw new Error("Unknown career version; device progress is untouched.");
  }
  return toCloud(readSave(storage));
}
const adapter = {
  schemaVersion: 1,
  validate: validState,
  fresh: () => toCloud(readSave({ getItem: () => null })),
  hasProgress: (s) => s.career.introComplete || s.career.races > 0 || s.career.cash > 0,
  summarize: (s) => `${s.career.races.toLocaleString()} races · $${s.career.cash.toLocaleString()} · ${s.career.ownedVehicles.length} vehicles · best combo ${s.career.style.best.toLocaleString()}`,
  // Currency, purchases and the campaign always come from one coherent save.
  // Compatible best combo records may be retained without restoring unlocks.
  mergeRecords(chosen, other) {
    const s = structuredClone(chosen);
    s.career.style.best = Math.max(chosen.career.style.best, other.career.style.best);
    return s;
  }
};
const airborne = (car) => ["cushion", "antigrav"].includes(getVehicle(car.vehicleId).ability.id);
const ramReady = (car) => getVehicle(car.vehicleId).ability.id === "ram" && car.speed >= 22;
function ignoresHazard(car, type) {
  const power = getVehicle(car.vehicleId).ability.id;
  return airborne(car) && ["oil", "ice", "sand", "spikes", "pit"].includes(type) || type === "spikes" && ["tracks", "crusher"].includes(power) || type === "sand" && power === "desert" || ramReady(car) && ["spikes",
 "mine", "sand"].includes(type);
}
function incomingDamage(car, amount, attacker, kind) {
  if (kind === "collision" && getVehicle(car.vehicleId).ability.id === "tracks") amount *= 0.5;
  if (kind === "weapon" && attacker && getVehicle(car.vehicleId).ability.id === "reactive") {
    const dx = attacker.x - car.x, dz = attacker.z - car.z, d = Math.hypot(dx, dz);
    if (d > 0 && (dx * Math.sin(car.angle) + dz * Math.cos(car.angle)) / d > 0.45) amount *= 0.65;
  }
  return amount;
}
function weaponHit(car) {
  if (getVehicle(car.vehicleId).ability.id === "heat") car.nitro = Math.min(car.maxNitro, car.nitro + 9);
}
function driftNitro(car, tier) {
  return tier * 7 * (getVehicle(car.vehicleId).ability.id === "capacitor" ? 2 : 1);
}
function powerStatus(car) {
  if (car.jamTime > 0) return "EMP JAMMED";
  const v = getVehicle(car.vehicleId);
  if (v.ability.id === "ram") return ramReady(car) ? "RAM READY" : "RAM AT 132 KM/H";
  if (v.ability.id === "antigrav") return "BRAKE TO PLANT";
  return v.specialty;
}
const _tempNormal = new Vector3();
function getUv(faceDirVector, normal, uvAxis, projectionAxis, radius, sideLength) {
  const totArcLength = 2 * Math.PI * radius / 4;
  const centerLength = Math.max(sideLength - 2 * radius, 0);
  const halfArc = Math.PI / 4;
  _tempNormal.copy(normal);
  _tempNormal[projectionAxis] = 0;
  _tempNormal.normalize();
  const arcUvRatio = 0.5 * totArcLength / (totArcLength + centerLength);
  const arcAngleRatio = 1 - _tempNormal.angleTo(faceDirVector) / halfArc;
  if (Math.sign(_tempNormal[uvAxis]) === 1) {
    return arcAngleRatio * arcUvRatio;
  } else {
    const lenUv = centerLength / (totArcLength + centerLength);
    return lenUv + arcUvRatio + arcUvRatio * (1 - arcAngleRatio);
  }
}
class RoundedBoxGeometry extends BoxGeometry {
  /**
   * Constructs a new rounded box geometry.
   *
   * @param {number} [width=1] - The width. That is, the length of the edges parallel to the X axis.
   * @param {number} [height=1] - The height. That is, the length of the edges parallel to the Y axis.
   * @param {number} [depth=1] - The depth. That is, the length of the edges parallel to the Z axis.
   * @param {number} [segments=2] - Number of segments that form the rounded corners.
   * @param {number} [radius=0.1] - The radius of the rounded corners.
   */
  constructor(width = 1, height = 1, depth = 1, segments = 2, radius = 0.1) {
    const totalSegments = segments * 2 + 1;
    radius = Math.min(width / 2, height / 2, depth / 2, radius);
    super(1, 1, 1, totalSegments, totalSegments, totalSegments);
    this.type = "RoundedBoxGeometry";
    this.parameters = {
      width,
      height,
      depth,
      segments,
      radius
    };
    if (totalSegments === 1) return;
    const geometry2 = this.toNonIndexed();
    this.index = null;
    this.attributes.position = geometry2.attributes.position;
    this.attributes.normal = geometry2.attributes.normal;
    this.attributes.uv = geometry2.attributes.uv;
    const position = new Vector3();
    const normal = new Vector3();
    const box2 = new Vector3(width, height, depth).divideScalar(2).subScalar(radius);
    const positions = this.attributes.position.array;
    const normals = this.attributes.normal.array;
    const uvs = this.attributes.uv.array;
    const faceTris = positions.length / 6;
    const faceDirVector = new Vector3();
    const halfSegmentSize = 0.5 / totalSegments;
    for (let i = 0, j = 0; i < positions.length; i += 3, j += 2) {
      position.fromArray(positions, i);
      normal.copy(position);
      normal.x -= Math.sign(normal.x) * halfSegmentSize;
      normal.y -= Math.sign(normal.y) * halfSegmentSize;
      normal.z -= Math.sign(normal.z) * halfSegmentSize;
      normal.normalize();
      positions[i + 0] = box2.x * Math.sign(position.x) + normal.x * radius;
      positions[i + 1] = box2.y * Math.sign(position.y) + normal.y * radius;
      positions[i + 2] = box2.z * Math.sign(position.z) + normal.z * radius;
      normals[i + 0] = normal.x;
      normals[i + 1] = normal.y;
      normals[i + 2] = normal.z;
      const side = Math.floor(i / faceTris);
      switch (side) {
        case 0:
          faceDirVector.set(1, 0, 0);
          uvs[j + 0] = getUv(faceDirVector, normal, "z", "y", radius, depth);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "z", radius, height);
          break;
        case 1:
          faceDirVector.set(-1, 0, 0);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "z", "y", radius, depth);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "z", radius, height);
          break;
        case 2:
          faceDirVector.set(0, 1, 0);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "x", "z", radius, width);
          uvs[j + 1] = getUv(faceDirVector, normal, "z", "x", radius, depth);
          break;
        case 3:
          faceDirVector.set(0, -1, 0);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "x", "z", radius, width);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "z", "x", radius, depth);
          break;
        case 4:
          faceDirVector.set(0, 0, 1);
          uvs[j + 0] = 1 - getUv(faceDirVector, normal, "x", "y", radius, width);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "x", radius, height);
          break;
        case 5:
          faceDirVector.set(0, 0, -1);
          uvs[j + 0] = getUv(faceDirVector, normal, "x", "y", radius, width);
          uvs[j + 1] = 1 - getUv(faceDirVector, normal, "y", "x", radius, height);
          break;
      }
    }
  }
  /**
   * Factory method for creating an instance of this class from the given
   * JSON object.
   *
   * @param {Object} data - A JSON object representing the serialized geometry.
   * @returns {RoundedBoxGeometry} A new instance.
   */
  static fromJSON(data) {
    return new RoundedBoxGeometry(
      data.width,
      data.height,
      data.depth,
      data.segments,
      data.radius
    );
  }
}
function createSpecialVehicle(id2, color, number, racing, { shellGeometry: shellGeometry2, batch: batch2, texture: texture2 }) {
  if (!["tank", "bike", "jet", "wartruck", "vector"].includes(id2)) return null;
  const root = new Group(), wheels = [], steering = [], flames = [], rotors = [], excluded = [], factoryWing = new Group(), factoryStripes = new Group(),
 weaponMount = new Group();
  root.add(factoryWing, factoryStripes, weaponMount);
  excluded.push(factoryWing, factoryStripes, weaponMount);
  const material = (color2, metalness = 0.55, roughness = 0.35, extra = {}) => new MeshStandardMaterial({ color: color2, metalness, roughness,
 ...extra });
  const paint = new MeshPhysicalMaterial({ color, metalness: 0.58, roughness: 0.27, clearcoat: 1, clearcoatRoughness: 0.17 });
  const dark = material("#16202a"), rubber = material("#10181e", 0.05, 0.85), steel = material("#758b99", 0.85, 0.34), rimMaterial = material("#c3d8df",
 0.86, 0.24), bronze = material("#c98c54", 0.78, 0.4), glass = new MeshPhysicalMaterial({ color: "#123f54", metalness: 0.72, roughness: 0.08,
 clearcoat: 1 }), cream = material("#e7dfc2", 0.25, 0.45);
  const glowColor = id2 === "vector" ? "#53f5ef" : id2 === "jet" ? "#e897ff" : id2 === "tank" ? "#ffd477" : id2 === "bike" ? "#ff905f" : "#ffb45b";
  const glow = material(glowColor, 0.3, 0.22, { emissive: glowColor, emissiveIntensity: 1 }), led = material("#d1f5ff", 0.2, 0.2, { emissive: "#a7e9ff",
 emissiveIntensity: 2.8 });
  const segments = racing ? 12 : 28;
  const mesh = (geo, mat, parent = root) => {
    const m = new Mesh(geo, mat);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const box2 = (w, h, d, mat, x = 0, y = 0, z = 0, parent = root, r = 0.09) => {
    const m = mesh(new RoundedBoxGeometry(w, h, d, racing ? 1 : 3, Math.min(r, w * 0.4, h * 0.4, d * 0.4)), mat, parent);
    m.position.set(x, y, z);
    return m;
  };
  const cylinder2 = (r, h, mat, x, y, z, axis = "y", parent = root) => {
    const m = mesh(new CylinderGeometry(r, r, h, segments), mat, parent);
    m.position.set(x, y, z);
    if (axis === "z") m.rotation.x = Math.PI / 2;
    if (axis === "x") m.rotation.z = Math.PI / 2;
    return m;
  };
  const tube = (a, b, r, mat, parent = root) => {
    const av = new Vector3(...a), bv = new Vector3(...b), delta = bv.clone().sub(av);
    const m = mesh(new CylinderGeometry(r, r, delta.length(), racing ? 6 : 12), mat, parent);
    m.position.copy(av).add(bv).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), delta.normalize());
    return m;
  };
  const torus = (r, t, mat, x, y, z, axis = "x", parent = root) => {
    const m = mesh(new TorusGeometry(r, t, racing ? 5 : 10, racing ? 20 : 40), mat, parent);
    m.position.set(x, y, z);
    if (axis === "x") m.rotation.y = Math.PI / 2;
    if (axis === "y") m.rotation.x = Math.PI / 2;
    return m;
  };
  const shell = (profiles, bottom, mat = paint, parent = root) => mesh(shellGeometry2(profiles, bottom, null, false, racing), mat, parent);
  function wheel(x, z, r, width2, front = false, y = r) {
    const mount = new Group();
    mount.position.set(x, y, z);
    root.add(mount);
    excluded.push(mount);
    if (front) steering.push(mount);
    const pivot = new Group();
    pivot.userData.radius = r;
    mount.add(pivot);
    wheels.push(pivot);
    const points = [[0.48, -0.5], [0.78, -0.52], [0.95, -0.4], [1, -0.2], [1, 0.2], [0.95, 0.4], [0.78, 0.52], [0.48, 0.5]].map(([a, b]) => new Vector2(a * r,
 b * width2));
    const tire = mesh(new LatheGeometry(points, racing ? 20 : 48), rubber, pivot);
    tire.rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) {
      const outer = side * width2 * 0.5;
      cylinder2(r * 0.54, 0.055, steel, outer, 0, 0, "x", pivot);
      torus(r * 0.57, r * 0.035, rimMaterial, outer + side * 0.04, 0, 0, "x", pivot);
      for (let k = 0; k < 6; k++) {
        const a = k * Math.PI / 3;
        tube([outer + side * 0.065, 0, 0], [outer + side * 0.065, Math.cos(a) * r * 0.51, Math.sin(a) * r * 0.51], r * 0.04, rimMaterial, pivot);
      }
      cylinder2(r * 0.15, 0.07, bronze, outer + side * 0.06, 0, 0, "x", pivot);
    }
    for (let k = 0; k < (racing ? 16 : 28); k++) {
      const a = k * Math.PI * 2 / (racing ? 16 : 28), t = box2(width2 * 0.85, 0.045, r * 0.12, dark, 0, Math.cos(a) * r, Math.sin(a) * r, pivot,
 0.01);
      t.rotation.x = a;
    }
    pivot.userData.rim = { outer: width2 * 0.5, side: 1, radius: r };
    batch2(pivot);
    return mount;
  }
  function exhaust(x, y, z, r = 0.2) {
    cylinder2(r, 0.45, steel, x, y, z, "z");
    cylinder2(r * 0.73, 0.46, dark, x, y, z - 0.04, "z");
    torus(r * 0.82, 0.035, glow, x, y, z - 0.29, "z");
    const m = mesh(new ConeGeometry(r * 0.8, 1.8, racing ? 8 : 16), new MeshBasicMaterial({ color: "#85ddff", transparent: true, opacity: 0.85,
 depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z - 1);
    m.visible = false;
    flames.push(m);
    excluded.push(m);
  }
  let length, width, deck, wing;
  if (id2 === "tank") {
    length = 5.3;
    width = 3.65;
    deck = 1.48;
    wing = 1.75;
    shell([[-2.6, 1.2, 1.22], [-1.8, 1.45, 1.5], [1.6, 1.45, 1.5], [2.6, 1.08, 1.04]], 0.72);
    for (const side of [-1, 1]) {
      const belt = new Shape();
      belt.moveTo(-1.78, 0.02);
      belt.lineTo(1.78, 0.02);
      belt.absarc(1.78, 0.65, 0.63, -Math.PI / 2, Math.PI / 2, false);
      belt.lineTo(-1.78, 1.28);
      belt.absarc(-1.78, 0.65, 0.63, Math.PI / 2, Math.PI * 1.5, false);
      const hole = new Path();
      hole.moveTo(-1.78, 0.22);
      hole.absarc(-1.78, 0.65, 0.43, -Math.PI / 2, -Math.PI * 1.5, true);
      hole.lineTo(1.78, 1.08);
      hole.absarc(1.78, 0.65, 0.43, Math.PI / 2, -Math.PI / 2, true);
      hole.lineTo(-1.78, 0.22);
      belt.holes.push(hole);
      const tread = mesh(new ExtrudeGeometry(belt, { depth: 0.72, bevelEnabled: true, bevelSegments: racing ? 1 : 3, bevelSize: 0.035, bevelThickness: 0.02,
 steps: 1, curveSegments: racing ? 8 : 20 }), rubber);
      tread.rotation.y = Math.PI / 2;
      tread.position.x = side * 1.56 - 0.36;
      for (const end of [-1, 1]) for (let i = 0; i < 7; i++) {
        const a = -Math.PI / 2 + i * Math.PI / 6, y = 0.65 + Math.sin(a) * 0.65, z = end * (1.78 + Math.cos(a) * 0.65), pad = box2(0.83, 0.08,
 0.13, steel, side * 1.56, y, z);
        pad.rotation.x = end * a + Math.PI / 2;
      }
      box2(0.81, 0.14, 4.25, steel, side * 1.56, 0.18, 0);
      for (const z of [-1.7, -0.85, 0, 0.85, 1.7]) wheel(side * 1.66, z, 0.45, 0.39, false, 0.62);
      for (let i = 0; i < 20; i++) {
        const z = -2.15 + i * 0.225;
        box2(0.88, 0.085, 0.09, steel, side * 1.57, 1.17, z);
        box2(0.88, 0.075, 0.085, dark, side * 1.57, 0.17, z);
      }
      box2(0.84, 0.17, 4.9, paint, side * 1.52, 1.34, 0);
      for (let i = 0; i < 5; i++) box2(0.18, 0.35, 0.7, paint, side * 1.98, 1.05, -1.65 + i * 0.84);
      for (let k = 0; k < 6; k++) box2(0.26, 0.14, 0.1, bronze, side * 1.38, 1.55, -1.8 + k * 0.3);
    }
    cylinder2(0.92, 0.18, steel, 0, 1.57, -0.2);
    shell([[-1.6, 0.64, 1.92], [-0.95, 1.05, 2.35], [0.7, 0.88, 2.23], [1.2, 0.48, 1.92]], 1.66, paint, weaponMount);
    cylinder2(0.31, 2.65, steel, 0, 2.04, 1.92, "z", weaponMount);
    cylinder2(0.4, 0.35, dark, 0, 2.04, 3.16, "z", weaponMount);
    cylinder2(0.24, 0.04, dark, 0, 2.04, 3.36, "z", weaponMount);
    torus(0.29, 0.023, bronze, 0, 2.04, 3.38, "z", weaponMount);
    cylinder2(0.39, 0.13, dark, -0.31, 2.4, -0.5);
    box2(0.49, 0.11, 0.23, led, 0.42, 2.37, 0.08);
    tube([0.7, 2.26, -0.85], [0.73, 3.25, -1], 0.019, steel);
    for (const side of [-1, 1]) {
      box2(0.3, 0.14, 0.13, led, side * 0.94, 1.21, 2.47);
      exhaust(side * 0.88, 1.02, -2.54, 0.17);
    }
  } else if (id2 === "bike") {
    length = 4.4;
    width = 1.15;
    deck = 1.48;
    wing = 1.72;
    wheel(0, -1.42, 0.77, 0.52);
    wheel(0, 1.53, 0.73, 0.39, true);
    for (const side of [-1, 1]) {
      tube([side * 0.21, 0.8, 1.5], [side * 0.32, 1.85, 0.76], 0.07, bronze);
      tube([side * 0.3, 0.76, -1.42], [side * 0.42, 1.12, -0.42], 0.075, steel);
      tube([side * 0.4, 1.45, -0.72], [side * 0.42, 0.8, 0], 0.055, paint);
      tube([side * 0.42, 0.8, 0], [side * 0.34, 1.56, 0.65], 0.055, paint);
      cylinder2(0.19, 0.75, steel, side * 0.45, 0.86, -0.02, "z");
      for (let i = 0; i < 7; i++) box2(0.085, 0.29, 0.048, dark, side * 0.55, 1.08, -0.34 + i * 0.09);
      tube([side * 0.19, 1.8, 0.76], [side * 0.59, 1.83, 0.52], 0.048, steel);
      box2(0.24, 0.1, 0.11, rubber, side * 0.6, 1.83, 0.52);
      exhaust(side * 0.5, 0.99, -1.64, 0.13);
      cylinder2(0.22, 0.72, dark, side * 0.48, 1.53, -1.04, "z");
      cylinder2(0.15, 0.035, glow, side * 0.48, 1.53, -1.43, "z");
    }
    shell([[-1.75, 0.28, 1.51], [-0.9, 0.52, 1.65], [0, 0.53, 1.6], [0.8, 0.41, 1.78], [1.37, 0.3, 1.42]], 1.23);
    box2(0.56, 0.12, 0.75, dark, 0, 1.7, -0.94);
    shell([[0.3, 0.27, 1.6], [0.52, 0.32, 2.02], [0.83, 0.29, 2.02], [1.17, 0.2, 1.51]], 1.52, glass);
    box2(0.52, 0.1, 0.09, led, 0, 1.53, 1.33);
    const torso = box2(0.64, 0.84, 0.42, dark, 0, 2.05, -0.35, root, 0.18);
    torso.rotation.x = 0.58;
    const helmet = mesh(new SphereGeometry(0.31, racing ? 14 : 28, racing ? 10 : 20), paint);
    helmet.scale.set(1, 1.13, 1);
    helmet.position.set(0, 2.53, 0.16);
    const visor = mesh(new SphereGeometry(0.319, racing ? 14 : 28, racing ? 7 : 12, 0.06, Math.PI - 0.12, Math.PI * 0.32, Math.PI * 0.29), glass);
    visor.scale.y = 1.13;
    visor.position.set(0, 2.53, 0.16);
    box2(0.38, 0.4, 0.05, bronze, 0, 2.12, -0.57, root, 0.03);
    for (const side of [-1, 1]) {
      tube([side * 0.29, 2.28, -0.1], [side * 0.46, 1.92, 0.48], 0.1, dark);
      tube([side * 0.25, 1.76, -0.86], [side * 0.55, 1.3, -0.27], 0.13, dark);
      tube([side * 0.55, 1.3, -0.27], [side * 0.49, 0.86, -0.62], 0.11, dark);
      box2(0.18, 0.16, 0.33, steel, side * 0.48, 0.81, -0.57);
    }
  } else if (id2 === "vector") {
    length = 5.7;
    width = 1.55;
    deck = 1.12;
    wing = 1.5;
    const obsidian = material("#080f20", 0.8, 0.22), violet = material("#b68aff", 0.3, 0.2, { emissive: "#955aff", emissiveIntensity: 1.3 });
    for (const [z, front] of [[-1.86, false], [1.86, true]]) {
      const mount = new Group();
      mount.position.set(0, 0.85, z);
      root.add(mount);
      excluded.push(mount);
      if (front) steering.push(mount);
      const pivot = new Group();
      pivot.userData.radius = 0.85;
      mount.add(pivot);
      wheels.push(pivot);
      torus(0.64, 0.21, obsidian, 0, 0, 0, "x", pivot);
      for (const side of [-1, 1]) {
        torus(0.68, 0.067, glow, side * 0.21, 0, 0, "x", pivot);
        torus(0.49, 0.025, led, side * 0.23, 0, 0, "x", pivot);
        for (let i = 0; i < 8; i++) {
          const a = i * Math.PI / 4, tick = box2(0.035, 0.045, 0.13, rimMaterial, side * 0.25, Math.cos(a) * 0.59, Math.sin(a) * 0.59, pivot,
 0.01);
          tick.rotation.x = a;
        }
        tube([side * 0.36, 0.85, z], [side * 0.55, 0.8, z * 0.38], 0.06, steel);
      }
      pivot.userData.rim = { outer: 0.25, side: 1, radius: 0.85 };
      batch2(pivot);
    }
    shell([[-2.8, 0.18, 0.77], [-2.25, 0.5, 1.03], [-1.15, 0.77, 1.24], [0.65, 0.68, 1.21], [2.05, 0.43, 1.08], [2.85, 0.07, 0.69]], 0.55, obsidian);
    shell([[-1.32, 0.34, 1.21], [-0.7, 0.42, 1.84], [0.24, 0.35, 1.88], [1.21, 0.14, 1.19]], 1.13, glass);
    shell([[-1.28, 0.16, 1.27], [-0.68, 0.2, 1.91], [0.2, 0.16, 1.94], [1.22, 0.045, 1.25]], 1.18, paint);
    for (const side of [-1, 1]) {
      const points = [[side * 0.17, 0.86, -2.62], [side * 0.65, 1.12, -1.13], [side * 0.67, 1.1, 0.42], [side * 0.39, 0.91, 2.1], [side * 0.08,
 0.77, 2.75]];
      for (let i = 1; i < points.length; i++) tube(points[i - 1], points[i], 0.036, glow);
      tube([side * 0.48, 0.58, -1.15], [side * 0.5, 0.58, 1.1], 0.05, glow);
      box2(0.09, 0.2, 1.22, paint, side * 0.71, 0.85, -0.12, root, 0.03);
      tube([side * 0.33, 1.22, -1.25], [side * 0.22, 1.8, -0.63], 0.028, violet);
      box2(0.11, 0.09, 1.32, glow, side * 0.39, 1.11, 0.67, weaponMount, 0.025);
      exhaust(side * 0.43, 0.83, -2.22, 0.13);
      const trail = mesh(new PlaneGeometry(0.09, 3.2), new MeshBasicMaterial({ color: "#53f5ef", transparent: true, opacity: 0.48, depthWrite: false,
 side: DoubleSide, blending: AdditiveBlending }));
      trail.rotation.x = -Math.PI / 2;
      trail.position.set(side * 0.4, 0.6, -3.7);
      trail.visible = false;
      flames.push(trail);
      excluded.push(trail);
    }
    torus(0.27, 0.045, glow, 0, 1.2, -0.94, "y", weaponMount);
    box2(0.45, 0.075, 0.1, led, 0, 0.96, 2.33, root, 0.02);
    box2(0.4, 0.06, 0.08, violet, 0, 0.85, -2.62, root, 0.02);
  } else if (id2 === "jet") {
    length = 6.3;
    width = 3.5;
    deck = 1.06;
    wing = 1.85;
    shell([[-2.85, 0.42, 0.94], [-1.2, 0.67, 1.19], [0.7, 0.52, 1.12], [2.3, 0.23, 0.85], [3.18, 0.055, 0.6]], 0.48);
    shell([[-1.5, 0.29, 1.18], [-0.55, 0.36, 1.64], [0.55, 0.25, 1.28], [1, 0.12, 1.06]], 1.02, glass);
    for (const side of [-1, 1]) {
      tube([side * 0.32, 0.65, -0.6], [side * 1.38, 0.65, -1.48], 0.14, steel);
      const pod = new Group();
      pod.position.x = side * 1.28;
      root.add(pod);
      shell([[-2.84, 0.4, 1.1], [-2.05, 0.56, 1.26], [0.3, 0.46, 0.92], [1.79, 0.08, 0.62]], 0.41, paint, pod);
      cylinder2(0.27, 0.08, dark, side * 1.28, 0.77, 0.56, "z");
      torus(0.285, 0.035, steel, side * 1.28, 0.77, 0.61, "z");
      torus(0.39, 0.075, steel, side * 1.28, 0.83, -2.81, "z");
      exhaust(side * 1.28, 0.83, -2.95, 0.39);
      for (let i = 0; i < 5; i++) box2(0.42, 0.045, 0.1, glow, side * 1.28, 0.44, -1.9 + i * 0.48);
      const finShape = new Shape();
      finShape.moveTo(-0.62, 0);
      finShape.lineTo(0.52, 0);
      finShape.lineTo(-0.08, 1.2);
      finShape.lineTo(-0.65, 0.78);
      finShape.closePath();
      const fin = mesh(new ExtrudeGeometry(finShape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.024, bevelThickness: 0.02, bevelSegments: racing ? 1 : 3,
 curveSegments: 3 }), paint, factoryWing);
      fin.rotation.y = Math.PI / 2;
      fin.rotation.z = side * 0.27;
      fin.position.set(side * 1.38, 1.12, -2.07);
      box2(0.08, 0.13, 1.4, glow, side * 0.35, 0.94, 1.33, weaponMount, 0.035);
      const blade = box2(1.05, 0.09, 0.67, dark, side * 0.83, 0.79, -2.62);
      blade.rotation.y = side * 0.2;
    }
    box2(0.085, 0.055, 2.7, cream, 0, 1.18, -0.77, factoryStripes, 0.02);
    box2(0.22, 0.07, 0.13, led, 0, 0.79, 2.79);
  } else {
    length = 6.4;
    width = 3.15;
    deck = 1.7;
    wing = 2.1;
    shell([[-3.1, 1.27, 1.46], [-2.5, 1.45, 1.69], [1.5, 1.44, 1.77], [2.5, 1.26, 1.41], [3.07, 1, 1.17]], 0.83);
    for (const side of [-1, 1]) for (const z of [-2.27, -0.95, 1.99]) wheel(side * 1.42, z, 0.84, 0.67, z > 0);
    shell([[-0.64, 1.08, 1.77], [-0.48, 1.05, 2.93], [0.52, 1.03, 2.93], [1.35, 1.02, 1.78]], 1.75, glass);
    box2(2.11, 0.15, 1.37, paint, 0, 3.03, 0.06);
    for (const side of [-1, 1]) {
      box2(0.15, 1.2, 0.19, paint, side * 1.05, 2.31, -0.42);
      tube([side * 1.03, 1.77, 1.32], [side * 1.03, 2.92, 0.52], 0.055, steel);
      box2(0.16, 0.85, 1.27, paint, side * 1.11, 2.09, -0.04);
      box2(0.06, 0.09, 0.35, bronze, side * 1.21, 2.32, -0.18);
      cylinder2(0.17, 2.14, steel, side * 1.31, 2.53, -0.95);
      cylinder2(0.12, 0.08, dark, side * 1.31, 3.63, -0.95);
      for (let j = 0; j < 4; j++) torus(0.185, 0.025, bronze, side * 1.31, 1.92 + j * 0.38, -0.95, "y");
      box2(0.14, 0.43, 2.07, dark, side * 1.34, 1.84, -1.96);
      exhaust(side * 0.94, 1.04, -3.17, 0.22);
      box2(0.32, 0.17, 0.13, led, side * 0.87, 1.7, 2.61);
    }
    cylinder2(0.54, 1.7, bronze, 0, 2.03, -2.14, "x");
    for (const x of [-0.57, 0.57]) torus(0.56, 0.045, steel, x, 2.03, -2.14);
    cylinder2(0.37, 0.6, steel, 0, 2.04, -0.92, "x", weaponMount);
    cylinder2(0.16, 2.15, dark, 0, 2.42, 0.55, "z", weaponMount);
    cylinder2(0.28, 0.25, bronze, 0, 2.42, 1.6, "z", weaponMount);
    const plow = box2(3.58, 0.85, 0.24, steel, 0, 0.84, 3.06, root, 0.04);
    plow.rotation.x = -0.45;
    for (let i = -4; i <= 4; i++) {
      box2(0.13, 0.7, 0.13, dark, i * 0.37, 0.91, 3.16, root, 0.02).rotation.x = -0.45;
      const tooth = mesh(new ConeGeometry(0.13, 0.46, 4), bronze);
      tooth.position.set(i * 0.39, 0.55, 3.33);
      tooth.rotation.x = Math.PI / 2;
    }
    for (let i = -2; i <= 2; i++) box2(0.22, 0.14, 0.14, led, i * 0.34, 3.2, 0.25);
  }
  const mark = texture2(256, 128, (ctx) => {
    ctx.fillStyle = "#e5debd";
    ctx.font = 'italic 800 72px "Barlow Condensed",sans-serif';
    ctx.textAlign = "center";
    ctx.fillText(number, 128, 77);
    ctx.font = "700 18px Barlow,sans-serif";
    ctx.fillText("RIFF / SPECIAL DIVISION", 128, 109);
  });
  const decalMat = new MeshBasicMaterial({ map: mark, transparent: true, depthWrite: false, side: DoubleSide });
  for (const side of [-1, 1]) {
    const m = mesh(new PlaneGeometry(id2 === "bike" ? 0.55 : 1.25, id2 === "bike" ? 0.28 : 0.63), decalMat);
    m.rotation.y = side * Math.PI / 2;
    m.position.set(side * (id2 === "tank" ? 1.46 : id2 === "jet" ? 0.54 : width * 0.36), deck - 0.02, id2 === "wartruck" ? 0 : -0.2);
    m.castShadow = false;
  }
  const shadowMap = texture2(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 10, w / 2, h / 2, 63);
    g.addColorStop(0, "#000b");
    g.addColorStop(1, "#0000");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  const shadow = mesh(new PlaneGeometry(width + 1.5, length + 1), new MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.025;
  shadow.castShadow = false;
  shadow.receiveShadow = false;
  const beamMap = texture2(64, 128, (ctx, w, h) => {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#bce9ff66");
    g.addColorStop(1, "#bce9ff00");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(w * 0.4, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.lineTo(w * 0.6, 0);
    ctx.fill();
  });
  const headlightBeam = new MeshBasicMaterial({ map: beamMap, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending });
  const beam = mesh(new PlaneGeometry(width * 1.5, 9), headlightBeam);
  beam.rotation.x = -Math.PI / 2;
  beam.rotation.z = Math.PI;
  beam.position.set(0, 0.045, length * 0.5 + 4.4);
  beam.castShadow = false;
  excluded.push(beam);
  batch2(factoryWing);
  batch2(factoryStripes);
  batch2(weaponMount);
  batch2(root, excluded);
  root.userData = { paint, rimMaterial, factoryRimColor: rimMaterial.color.clone(), factoryWing, factoryStripes, bodyDimensions: { length, width,
 deck, wing }, headlightBeam, wheels, flames, rotors, steering, weaponMount, weaponGlows: [], vehicleId: id2, wheelRadius: id2 === "bike" ? 0.75 : 0.84,
 hover: id2 === "jet", detailVersion: 3, racing };
  return root;
}
function mergeGeometries(geometries, useGroups = false) {
  const isIndexed = geometries[0].index !== null;
  const attributesUsed = new Set(Object.keys(geometries[0].attributes));
  const morphAttributesUsed = new Set(Object.keys(geometries[0].morphAttributes));
  const attributes = {};
  const morphAttributes = {};
  const morphTargetsRelative = geometries[0].morphTargetsRelative;
  const mergedGeometry = new BufferGeometry();
  let offset = 0;
  for (let i = 0; i < geometries.length; ++i) {
    const geometry2 = geometries[i];
    let attributesCount = 0;
    if (isIndexed !== (geometry2.index !== null)) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");
      return null;
    }
    for (const name in geometry2.attributes) {
      if (!attributesUsed.has(name)) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + '. All geometries must have compatible attributes; make sure "' + name + '" attribute exists among all geometries, or in none of them.');
        return null;
      }
      if (attributes[name] === void 0) attributes[name] = [];
      attributes[name].push(geometry2.attributes[name]);
      attributesCount++;
    }
    if (attributesCount !== attributesUsed.size) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". Make sure all geometries have the same number of attributes.");
      return null;
    }
    if (morphTargetsRelative !== geometry2.morphTargetsRelative) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". .morphTargetsRelative must be consistent throughout all geometries.");
      return null;
    }
    for (const name in geometry2.morphAttributes) {
      if (!morphAttributesUsed.has(name)) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ".  .morphAttributes must be consistent throughout all geometries.");
        return null;
      }
      if (morphAttributes[name] === void 0) morphAttributes[name] = [];
      morphAttributes[name].push(geometry2.morphAttributes[name]);
    }
    if (useGroups) {
      let count2;
      if (isIndexed) {
        count2 = geometry2.index.count;
      } else if (geometry2.attributes.position !== void 0) {
        count2 = geometry2.attributes.position.count;
      } else {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index " + i + ". The geometry must have either an index or a position attribute");
        return null;
      }
      mergedGeometry.addGroup(offset, count2, i);
      offset += count2;
    }
  }
  if (isIndexed) {
    let indexOffset = 0;
    const mergedIndex = [];
    for (let i = 0; i < geometries.length; ++i) {
      const index = geometries[i].index;
      for (let j = 0; j < index.count; ++j) {
        mergedIndex.push(index.getX(j) + indexOffset);
      }
      indexOffset += geometries[i].attributes.position.count;
    }
    mergedGeometry.setIndex(mergedIndex);
  }
  for (const name in attributes) {
    const mergedAttribute = mergeAttributes(attributes[name]);
    if (!mergedAttribute) {
      console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " attribute.");
      return null;
    }
    mergedGeometry.setAttribute(name, mergedAttribute);
  }
  for (const name in morphAttributes) {
    const numMorphTargets = morphAttributes[name][0].length;
    if (numMorphTargets === 0) break;
    mergedGeometry.morphAttributes = mergedGeometry.morphAttributes || {};
    mergedGeometry.morphAttributes[name] = [];
    for (let i = 0; i < numMorphTargets; ++i) {
      const morphAttributesToMerge = [];
      for (let j = 0; j < morphAttributes[name].length; ++j) {
        morphAttributesToMerge.push(morphAttributes[name][j][i]);
      }
      const mergedMorphAttribute = mergeAttributes(morphAttributesToMerge);
      if (!mergedMorphAttribute) {
        console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the " + name + " morphAttribute.");
        return null;
      }
      mergedGeometry.morphAttributes[name].push(mergedMorphAttribute);
    }
  }
  return mergedGeometry;
}
function mergeAttributes(attributes) {
  let TypedArray;
  let itemSize;
  let normalized;
  let gpuType = -1;
  let arrayLength = 0;
  for (let i = 0; i < attributes.length; ++i) {
    const attribute = attributes[i];
    if (TypedArray === void 0) TypedArray = attribute.array.constructor;
    if (TypedArray !== attribute.array.constructor) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.");
      return null;
    }
    if (itemSize === void 0) itemSize = attribute.itemSize;
    if (itemSize !== attribute.itemSize) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.");
      return null;
    }
    if (normalized === void 0) normalized = attribute.normalized;
    if (normalized !== attribute.normalized) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.");
      return null;
    }
    if (gpuType === -1) gpuType = attribute.gpuType;
    if (gpuType !== attribute.gpuType) {
      console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.");
      return null;
    }
    arrayLength += attribute.count * itemSize;
  }
  const array = new TypedArray(arrayLength);
  const result = new BufferAttribute(array, itemSize, normalized);
  let offset = 0;
  for (let i = 0; i < attributes.length; ++i) {
    const attribute = attributes[i];
    if (attribute.isInterleavedBufferAttribute) {
      const tupleOffset = offset / itemSize;
      for (let j = 0, l = attribute.count; j < l; j++) {
        for (let c = 0; c < itemSize; c++) {
          const value = attribute.getComponent(j, c);
          result.setComponent(j + tupleOffset, c, value);
        }
      }
    } else {
      array.set(attribute.array, offset);
    }
    offset += attribute.count * itemSize;
  }
  if (gpuType !== void 0) {
    result.gpuType = gpuType;
  }
  return result;
}
const V$2 = Vector3;
const CONFIG = {
  hellcat: { length: 4.65, width: 2.5, y: 0.59, deck: 1.39, wheel: 0.66, axle: 1.48, cabin: [-1.32, 0.75, 1.39, 2.11, 0.9], hood: 1, wing: 1.63,
 stripes: true, engine: true },
  buggy: { length: 3.9, width: 1.83, y: 0.65, deck: 1.16, wheel: 0.73, axle: 1.4, open: true, cage: 2.28, hood: 1.15, engineRear: true, offroad: true },
  hatch: { length: 3.88, width: 2.22, y: 0.56, deck: 1.35, wheel: 0.6, axle: 1.26, cabin: [-1.43, 0.79, 1.32, 2.12, 0.91], hood: 1.4, wing: 2.15,
 stripes: true, spots: true },
  coupe: { length: 4.8, width: 2.65, y: 0.43, deck: 1.26, wheel: 0.59, axle: 1.6, cabin: [-1.3, 0.76, 1.25, 1.86, 0.91], hood: 1, wing: 1.99,
 stripes: true, vents: true },
  trophy: { length: 4.95, width: 2.6, y: 0.9, deck: 1.84, wheel: 0.82, axle: 1.68, cabin: [-0.7, 1.23, 1.77, 2.6, 0.97], hood: 1.8, truck: true,
 offroad: true, spots: true },
  rail: { length: 4.8, width: 1.38, y: 0.54, deck: 1.03, wheel: 0.83, frontWheel: 0.52, axle: 1.78, open: true, cage: 2.24, hood: 2, engineRear: true,
 wing: 2.28, offroad: true },
  van: { length: 5.02, width: 2.8, y: 0.72, deck: 1.7, wheel: 0.73, axle: 1.66, van: true, cabin: [-2.12, 2, 1.42, 2.64, 1.24], hood: 2.1, armor: true },
  monster: { length: 4.75, width: 2.62, y: 1.58, deck: 2.43, wheel: 1.07, axle: 1.61, cabin: [-0.88, 1.01, 2.36, 3.12, 0.94], hood: 1.4, truck: true,
 offroad: true, engine: true, lift: true },
  dragster: { length: 6.08, width: 1.3, y: 0.42, deck: 0.94, wheel: 0.94, frontWheel: 0.43, axle: 2.13, open: true, cage: 1.79, hood: 2.4, wing: 2.4,
 engine: true, drag: true, stripes: true },
  interceptor: { length: 4.86, width: 2.75, y: 0.38, deck: 1.17, wheel: 0.56, axle: 1.62, cabin: [-1.4, 0.98, 1.15, 1.76, 0.85], hood: 1.2, wing: 1.73,
 vents: true, police: true },
  hover: { length: 4.95, width: 2.8, y: 0.47, deck: 1.26, wheel: 0.65, axle: 1.55, cabin: [-1.1, 1.12, 1.25, 1.91, 0.77], hood: 1.55, hover: true,
 wing: 2, vents: true }
};
function texture$1(width, height, draw) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  draw(c.getContext("2d"), width, height);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function batch(root, excluded = []) {
  root.updateMatrixWorld(true);
  const inverse = root.matrixWorld.clone().invert(), groups = /* @__PURE__ */ new Map();
  root.traverse((m) => {
    if (!m.isMesh) return;
    let p = m;
    while (p && p !== root) {
      if (excluded.includes(p)) return;
      p = p.parent;
    }
    if (!groups.has(m.material)) groups.set(m.material, []);
    groups.get(m.material).push(m);
  });
  for (const [mat, meshes] of groups) {
    if (meshes.length < 2) continue;
    const geometries = meshes.map((m) => {
      let g = m.geometry.clone();
      g.applyMatrix4(new Matrix4().multiplyMatrices(inverse, m.matrixWorld));
      if (g.index) {
        const indexed = g;
        g = g.toNonIndexed();
        indexed.dispose();
      }
      for (const key of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(key)) g.deleteAttribute(key);
      return g;
    });
    const geometry2 = mergeGeometries(geometries);
    if (!geometry2) continue;
    const mesh = new Mesh(geometry2, mat);
    mesh.castShadow = meshes.some((m) => m.castShadow);
    mesh.receiveShadow = meshes.some((m) => m.receiveShadow);
    root.add(mesh);
    for (const m of meshes) {
      m.geometry.dispose();
      m.removeFromParent();
    }
    geometries.forEach((g) => g.dispose());
  }
}
function shellGeometry(profiles, bottom, arch = null, roof = false, racing = false) {
  const count2 = racing ? 48 : 80, ring2 = 16, positions = [], uvs = [], indices = [];
  const start = profiles[0][0], end = profiles.at(-1)[0];
  for (let i = 0; i <= count2; i++) {
    const z = MathUtils.lerp(start, end, i / count2);
    let index = profiles.findIndex((p) => p[0] >= z);
    if (index < 1) index = 1;
    const a = profiles[index - 1], b = profiles[index], t = (z - a[0]) / (b[0] - a[0]);
    const smooth2 = t * t * (3 - 2 * t);
    const w = MathUtils.lerp(a[1], b[1], smooth2), top = MathUtils.lerp(a[2], b[2], smooth2);
    let low = bottom;
    if (arch) {
      for (const wheel of arch) {
        const dz = z - wheel.z;
        if (Math.abs(dz) < wheel.r) low = Math.max(low, Math.min(top - 0.055, wheel.y + Math.sqrt(wheel.r ** 2 - dz ** 2)));
      }
    }
    const depth = Math.max(0.04, top - low), shoulder = roof ? 0.73 : 0.94;
    const cross = [[-0.76, bottom], [-0.94, low], [-1, low + depth * 0.18], [-1, low + depth * 0.64], [-shoulder, top - 0.04], [-0.68, top + 4e-3],
 [-0.34, top + 0.022], [0, top + 0.03], [0.34, top + 0.022], [0.68, top + 4e-3], [shoulder, top - 0.04], [1, low + depth * 0.64], [1, low + depth * 0.18],
 [0.94, low], [0.76, bottom], [0, bottom]];
    for (let j = 0; j < ring2; j++) {
      positions.push(cross[j][0] * w, cross[j][1], z);
      uvs.push(j / (ring2 - 1), i / count2);
      if (i < count2) {
        const k = i * ring2 + j, n2 = i * ring2 + (j + 1) % ring2;
        indices.push(k, k + ring2, n2, n2, k + ring2, n2 + ring2);
      }
    }
  }
  for (const [i, reverse] of [[0, false], [count2, true]]) {
    const center = positions.length / 3;
    positions.push(0, bottom + (profiles[i === 0 ? 0 : profiles.length - 1][2] - bottom) * 0.5, i === 0 ? start : end);
    uvs.push(0.5, 0.5);
    for (let j = 0; j < ring2; j++) {
      const a = i * ring2 + j, b = i * ring2 + (j + 1) % ring2;
      indices.push(center, reverse ? b : a, reverse ? a : b);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
function createVehicle(id2 = "hellcat", color = "#ff6332", number = "01", racing = false) {
  id2 = canonicalVehicleId(id2);
  const special = createSpecialVehicle(id2, color, number, racing, { shellGeometry, batch, texture: texture$1 });
  if (special) return special;
  const c = CONFIG[id2] || CONFIG.hellcat, group = new Group(), wheels = [], flames = [], rotors = [], steering = [], excluded = [], factoryStripes = new Group(),
 factoryWing = new Group();
  group.add(factoryStripes, factoryWing);
  excluded.push(factoryStripes, factoryWing);
  const paint = new MeshPhysicalMaterial({ color, metalness: 0.58, roughness: 0.28, clearcoat: 1, clearcoatRoughness: 0.16, envMapIntensity: 1.05 });
  const material = (color2, roughness = 0.5, metalness = 0.15, options = {}) => new MeshStandardMaterial({ color: color2, roughness, metalness,
 ...options });
  const dark = material("#111a23", 0.39, 0.55), rubber = material("#14191e", 0.84, 0.03), chrome = material("#c5d1da", 0.23, 0.93), brushed = material("#6e818b",
 0.4, 0.85), cream = material("#ece1cb", 0.31, 0.3), red = material("#f54b26", 0.33, 0.3), carbon = material("#18252c", 0.58, 0.43);
  const rimMaterial = material(c.offroad ? "#cfa455" : "#c5d1da", 0.23, 0.88);
  const stripeMaterial = material("#e9dac1", 0.4, 0.3, { side: DoubleSide });
  const glass = new MeshPhysicalMaterial({ color: "#132e41", metalness: 0.6, roughness: 0.075, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.9 });
  const led = material("#d1f5ff", 0.16, 0.25, { emissive: "#98ddff", emissiveIntensity: 2.8 }), tail = material("#ff2818", 0.23, 0.25, { emissive: "#fa260e",
 emissiveIntensity: 2 }), teal = material("#45e2ec", 0.22, 0.3, { emissive: "#15aebb", emissiveIntensity: 1.8 }), gold = material("#cfa455",
 0.3, 0.78);
  const mesh = (geometry2, mat, parent = group) => {
    const m = new Mesh(geometry2, mat);
    m.castShadow = !racing || [paint, rubber, glass, dark, carbon].includes(mat);
    m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const rounded = (w, h, d, mat, x = 0, y = 0, z = 0, r = 0.075, parent = group) => {
    const m = mesh(new RoundedBoxGeometry(w, h, d, racing ? 1 : 3, Math.min(r, w * 0.48, h * 0.48, d * 0.48)), mat, parent);
    m.position.set(x, y, z);
    return m;
  };
  const block = (w, h, d, mat, x, y, z, parent = group) => {
    const m = mesh(new BoxGeometry(w, h, d), mat, parent);
    m.position.set(x, y, z);
    return m;
  };
  const cylinder2 = (r, h, mat, x, y, z, axis = "y", parent = group, r2 = r) => {
    const m = mesh(new CylinderGeometry(r, r2, h, racing ? r < 0.08 ? 8 : 16 : 24), mat, parent);
    m.position.set(x, y, z);
    if (axis === "x") m.rotation.z = Math.PI / 2;
    if (axis === "z") m.rotation.x = Math.PI / 2;
    return m;
  };
  const tube = (points, r, mat, parent = group) => mesh(new TubeGeometry(new CatmullRomCurve3(points.map((p) => new V$2(...p))), Math.max(10,
 points.length * 4), r, 8, false), mat, parent);
  const torus = (r, t, mat, x, y, z, axis = "z", parent = group) => {
    const m = mesh(new TorusGeometry(r, t, racing ? 5 : 8, racing ? 24 : 36), mat, parent);
    m.position.set(x, y, z);
    if (axis === "x") m.rotation.y = Math.PI / 2;
    if (axis === "y") m.rotation.x = Math.PI / 2;
    return m;
  };
  const bolts = (x, y, z, r = 0.035, parent = group) => cylinder2(r, 0.035, chrome, x, y, z, "x", parent);
  const half = c.length / 2, bodyWidth = c.width / 2;
  const wheelX = c.lift ? 1.66 : c.open ? id2 === "rail" ? 1.39 : id2 === "dragster" ? 1.32 : 1.18 : bodyWidth - 0.035;
  const rearWheelZ = c.drag ? -1.62 : -c.axle, frontWheelZ = c.drag ? 2.28 : c.axle;
  const wheelInfo = [{ z: rearWheelZ, r: c.wheel + 0.12, y: c.wheel }, { z: frontWheelZ, r: (c.frontWheel || c.wheel) + 0.105, y: c.frontWheel || c.wheel }];
  const profiles = c.open ? [[-half, bodyWidth * 0.55, c.deck - 0.08], [-half + 0.3, bodyWidth * 0.94, c.deck + 0.04], [-0.7, bodyWidth, c.deck + 0.08],
 [0.3, bodyWidth * 0.75, c.deck], [half - 0.35, bodyWidth * (c.drag ? 0.42 : 0.64), c.deck - 0.07], [half, bodyWidth * 0.35, c.deck - 0.12]] : [[-half,
 bodyWidth * 0.81, c.deck - 0.14], [-half + 0.25, bodyWidth * 0.96, c.deck - 0.02], [-c.axle, bodyWidth, c.deck + 0.035], [-0.4, bodyWidth * 0.96,
 c.deck + 0.01], [0.5, bodyWidth * 0.96, c.deck], [c.axle, bodyWidth, c.deck - 0.015], [half - 0.28, bodyWidth * 0.93, c.deck - 0.11], [half,
 bodyWidth * 0.77, c.deck - 0.21]];
  mesh(shellGeometry(profiles, c.y, c.open || c.lift || c.hover ? null : wheelInfo, false, racing), paint);
  rounded(c.width * 0.8, 0.17, c.length * 0.9, carbon, 0, c.y - 0.045, 0, 0.08);
  for (const side of [-1, 1]) {
    rounded(0.12, 0.14, c.length * 0.66, carbon, side * bodyWidth * 0.97, c.y + 0.04, 0, 0.055);
    if (!c.open) {
      rounded(0.04, 0.04, c.length * 0.5, chrome, side * bodyWidth * 0.985, c.y + 0.15, 0, 0.012);
    }
  }
  const grilleWidth = c.open ? c.width * 0.6 : c.width * 0.69, grilleY = c.deck - 0.34;
  rounded(grilleWidth, 0.29, 0.11, dark, 0, grilleY, half + 5e-3, 0.06);
  for (let i = -5; i <= 5; i++) rounded(0.025, 0.22, 0.055, brushed, i * grilleWidth / 12, grilleY, half + 0.067, 0.01);
  rounded(c.width * 0.93, 0.13, 0.26, carbon, 0, c.y + 0.09, half - 0.015, 0.045);
  rounded(c.width * 0.78, 0.11, 0.19, chrome, 0, c.y + 0.18, half + 0.04, 0.05);
  if (c.cabin) {
    const [back, front, baseY, topY, w] = c.cabin, roofBack = back + (c.van ? 0.13 : 0.35), roofFront = front - (c.van ? 0.32 : 0.55);
    const cabinProfiles = [[back, w * 0.9, baseY + 0.025], [roofBack, w, topY - 0.035], [roofFront, w * 0.97, topY], [front, w * 0.93, baseY + 0.08]];
    mesh(shellGeometry(cabinProfiles, baseY, null, true, racing), glass);
    const roof = rounded(w * 1.5, 0.085, Math.max(0.35, roofFront - roofBack + 0.18), paint, 0, topY + 0.035, (roofBack + roofFront) / 2, 0.14);
    for (const side of [-1, 1]) {
      const x = side * w;
      tube([[x * 0.9, baseY + 0.03, back], [x * 0.75, topY - 0.02, roofBack], [x * 0.73, topY, roofFront], [x * 0.91, baseY + 0.1, front]], 0.045,
 paint);
      tube([[x * 0.91, baseY + 0.075, back + 0.06], [x * 0.99, baseY + 0.045, (back + front) / 2], [x * 0.93, baseY + 0.1, front]], 0.022, chrome);
      tube([[side * bodyWidth * 0.975, c.y + 0.2, -0.63], [side * bodyWidth * 0.99, c.deck - 0.11, -0.64], [x * 0.94, baseY + 0.04, -0.65], [x * 0.78,
 topY - 0.015, -0.66]], 0.018, dark);
      rounded(0.045, 0.048, 0.29, chrome, side * bodyWidth * 0.975, c.deck - 0.13, -0.36, 0.02);
      tube([[x * 0.93, baseY + 0.09, front - 0.2], [x * 1.15, baseY + 0.15, front - 0.17]], 0.027, carbon);
      rounded(0.23, 0.13, 0.33, paint, x * 1.2, baseY + 0.19, front - 0.16, 0.07);
      rounded(0.028, 0.092, 0.23, chrome, x * 1.31, baseY + 0.2, front - 0.17, 0.035);
    }
    tube([[-w * 0.64, baseY + 0.12, front - 0.02], [-w * 0.23, baseY + 0.18, front - 0.08], [w * 0.1, baseY + 0.18, front - 0.08]], 0.014, dark);
    if (c.stripes) {
      for (const x of [-0.25, 0.25]) rounded(0.2, 0.012, roof.geometry.parameters.depth * 0.97, stripeMaterial, x, topY + 0.084, (roofBack + roofFront) / 2,
 8e-3, factoryStripes);
    }
    if (c.van) {
      rounded(c.width * 0.96, 1.05, c.length * 0.56, paint, 0, 2.13, -0.77, 0.18);
      for (const side of [-1, 1]) {
        rounded(0.038, 0.065, 2.4, cream, side * bodyWidth * 0.966, 2.23, -0.72, 0.017);
        for (let z = -1.7; z < -0.2; z += 0.3) rounded(0.045, 0.33, 0.032, brushed, side * bodyWidth * 0.984, 1.95, z, 0.01);
      }
    }
  }
  if (c.stripes && !c.open) {
    const hoodFront = half - 0.35, hoodBack = c.cabin ? c.cabin[1] + 0.05 : 0.6;
    for (const x of [-0.25, 0.25]) {
      const geometry2 = new PlaneGeometry(0.2, Math.max(0.15, hoodFront - hoodBack), 1, 16);
      const pos = geometry2.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const z = hoodBack + (pos.getY(i) + geometry2.parameters.height / 2);
        let j = profiles.findIndex((p) => p[0] >= z);
        if (j < 1) j = 1;
        const a = profiles[j - 1], b = profiles[j], t = (z - a[0]) / (b[0] - a[0]);
        pos.setXYZ(i, x + pos.getX(i), MathUtils.lerp(a[2], b[2], t * t * (3 - 2 * t)) + 0.035, z);
      }
      geometry2.computeVertexNormals();
      mesh(geometry2, stripeMaterial, factoryStripes);
    }
  }
  const tireLetter = texture$1(256, 256, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.translate(w / 2, h / 2);
    ctx.fillStyle = "#bac2bd";
    ctx.textAlign = "center";
    ctx.font = "700 14px Barlow,sans-serif";
    for (const [text2, offset] of [["RIFF RACING", -1.96], ["RADIAL • SPORT", 1.19]]) [...text2].forEach((letter, i) => {
      ctx.save();
      ctx.rotate(offset + i * 0.095);
      ctx.translate(0, -99);
      ctx.fillText(letter, 0, 0);
      ctx.restore();
    });
  });
  const tireTextMat = new MeshBasicMaterial({ map: tireLetter, transparent: true, depthWrite: false, side: DoubleSide });
  const makeWheel = (x, z, r, width, front) => {
    const mount = new Group();
    mount.position.set(x, r + 0.025, z);
    group.add(mount);
    excluded.push(mount);
    if (front) steering.push(mount);
    const pivot = new Group();
    pivot.userData.radius = r;
    mount.add(pivot);
    wheels.push(pivot);
    const points = [[0.47, -0.5], [0.71, -0.52], [0.89, -0.47], [0.985, -0.31], [1, -0.16], [1, 0.16], [0.985, 0.31], [0.89, 0.47], [0.71, 0.52],
 [0.47, 0.5]].map(([rr, yy]) => new Vector2(rr * r, yy * width));
    const tire = mesh(new LatheGeometry(points, racing ? 28 : 48), rubber, pivot);
    tire.rotation.z = Math.PI / 2;
    const side = x > 0 ? 1 : -1, outer = side * (width * 0.505);
    cylinder2(r * 0.6, width * 0.92, dark, 0, 0, 0, "x", pivot);
    cylinder2(r * 0.46, 0.045, brushed, outer - side * 0.11, 0, 0, "x", pivot);
    for (let i = 0; i < 14; i++) {
      const a = i * Math.PI * 2 / 14;
      cylinder2(0.025, 0.047, dark, outer - side * 0.078, Math.cos(a) * r * 0.38, Math.sin(a) * r * 0.38, "x", pivot);
    }
    rounded(0.14, r * 0.3, r * 0.19, red, outer - side * 0.065, r * 0.22, -r * 0.31, 0.04, pivot);
    torus(r * 0.59, r * 0.033, rimMaterial, outer, 0, 0, "x", pivot);
    torus(r * 0.52, r * 0.028, rimMaterial, outer + 5e-3 * side, 0, 0, "x", pivot);
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      const spoke = rounded(0.075, r * 0.54, r * 0.085, rimMaterial, outer, Math.cos(a) * r * 0.28, Math.sin(a) * r * 0.28, r * 0.028, pivot);
      spoke.rotation.x = a;
    }
    cylinder2(r * 0.15, 0.12, dark, outer, 0, 0, "x", pivot);
    cylinder2(r * 0.087, 0.125, chrome, outer, 0, 0, "x", pivot);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5;
      bolts(outer + side * 0.072, Math.cos(a) * r * 0.115, Math.sin(a) * r * 0.115, r * 0.025, pivot);
    }
    for (const lane of [-1, 1]) {
      for (let i = 0; i < (c.offroad ? 24 : 32); i++) {
        const a = i * Math.PI * 2 / (c.offroad ? 24 : 32);
        const tread = block(width * 0.37, c.offroad ? 0.045 : 0.018, r * (c.offroad ? 0.13 : 0.04), c.offroad ? dark : carbon, lane * width * 0.21,
 Math.cos(a) * r, Math.sin(a) * r, pivot);
        tread.rotation.x = a;
        tread.rotation.y = lane * 0.19;
      }
    }
    const lettering = mesh(new PlaneGeometry(r * 2.1, r * 2.1), tireTextMat, pivot);
    lettering.rotation.y = side * Math.PI / 2;
    lettering.position.x = outer + side * 0.02;
    lettering.castShadow = false;
    pivot.userData.rim = { outer, side, radius: r };
    batch(pivot);
    return mount;
  };
  if (!c.hover) {
    for (const side of [-1, 1]) for (const front of [false, true]) {
      const r = front ? c.frontWheel || c.wheel : c.wheel, z = front ? frontWheelZ : rearWheelZ, x = side * (front && c.drag ? 0.91 : wheelX),
 width = c.lift ? 0.85 : !front && c.open ? 0.76 : c.offroad ? 0.59 : 0.52;
      makeWheel(x, z, r, width, front);
      if (!c.open && !c.lift) {
        const shape = new Shape(), radius = r + 0.12, inner = r + 0.045;
        shape.absarc(0, 0, radius, 0, Math.PI, false);
        shape.lineTo(-inner, 0);
        shape.absarc(0, 0, inner, Math.PI, 0, true);
        shape.closePath();
        const arch = mesh(new ExtrudeGeometry(shape, { depth: 0.16, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 2,
 steps: 1, curveSegments: 22 }), paint);
        arch.rotation.y = Math.PI / 2;
        arch.position.set(side * (bodyWidth - 0.06) - 0.08, r + 0.02, z);
      }
      if (c.open || c.offroad || c.lift) {
        tube([[side * 0.52, c.y + 0.15, z - 0.25], [x * 0.9, r, z]], 0.055, brushed);
        tube([[side * 0.63, c.deck - 0.13, z + 0.13], [x * 0.92, r * 0.7, z]], 0.04, gold);
        const spring = [];
        for (let i = 0; i <= 48; i++) {
          const t = i / 48;
          spring.push([side * 0.95 + Math.cos(t * Math.PI * 12) * 0.06, c.y + 0.05 + t * 0.43, z + Math.sin(t * Math.PI * 12) * 0.06]);
        }
        tube(spring, 0.018, chrome);
      }
    }
  }
  const makeSeat = (x, y, z) => {
    rounded(0.48, 0.15, 0.62, carbon, x, y, z, 0.07);
    const back = rounded(0.49, 0.66, 0.17, dark, x, y + 0.35, z - 0.25, 0.1);
    back.rotation.x = -0.15;
    for (const dx of [-0.12, 0.12]) rounded(0.045, 0.49, 0.015, c.offroad ? red : cream, x + dx, y + 0.4, z - 0.15, 0.013);
    rounded(0.31, 0.2, 0.16, dark, x, y + 0.79, z - 0.29, 0.055);
  };
  if (c.open) {
    const cageWidth = c.width * 0.44, top = c.cage, front = c.drag ? -0.15 : 0.3, back = c.drag ? -1.6 : -1.18;
    for (const side of [-1, 1]) {
      const x = side * cageWidth;
      tube([[x, c.y + 0.06, front + 0.4], [x * 0.95, top - 0.22, front], [x * 0.78, top, front - 0.2], [x * 0.78, top, back + 0.16], [x, top - 0.24,
 back], [x, c.y + 0.06, back - 0.32]], 0.053, chrome);
      tube([[x, c.y + 0.05, front + 0.4], [x, c.y + 0.07, back - 0.4]], 0.055, carbon);
      tube([[x, c.y + 0.12, front + 0.3], [x, c.y + 0.6, back - 0.25]], 0.04, paint);
    }
    tube([[-cageWidth, top - 0.18, back], [0, top + 0.02, back + 0.1], [cageWidth, top - 0.18, back]], 0.05, chrome);
    tube([[-cageWidth * 0.8, top, front - 0.15], [cageWidth * 0.8, top, front - 0.15]], 0.052, chrome);
    if (id2 === "buggy") {
      makeSeat(-0.37, c.deck - 0.15, -0.56);
      makeSeat(0.37, c.deck - 0.15, -0.56);
    } else makeSeat(0, c.deck - 0.1, -0.78);
    rounded(c.width * 0.7, 0.14, 0.35, carbon, 0, c.deck + 0.3, 0.13, 0.07);
    torus(0.18, 0.022, chrome, id2 === "buggy" ? -0.37 : 0, c.deck + 0.45, -0.08, "z");
    if (id2 === "buggy") {
      tube([[-0.82, c.deck, -1.8], [-0.82, 3.25, -2]], 0.018, chrome);
      const flag = mesh(new PlaneGeometry(0.51, 0.26), red);
      flag.position.set(-0.56, 3.08, -2);
    }
  }
  const makeEngine = (z, y, w = 1) => {
    rounded(w, 0.35, 0.8, carbon, 0, y, z, 0.09);
    for (const side of [-1, 1]) {
      rounded(w * 0.33, 0.18, 0.84, brushed, side * w * 0.37, y + 0.2, z, 0.06);
      for (let i = 0; i < 4; i++) {
        tube([[side * w * 0.47, y + 0.07, z - 0.3 + i * 0.19], [side * (w * 0.66), y - 0.1, z - 0.36 + i * 0.2], [side * (w * 0.67), y - 0.34,
 z - 0.52 + i * 0.14]], 0.043, chrome);
      }
    }
    rounded(w * 0.52, 0.22, 0.67, chrome, 0, y + 0.34, z, 0.075);
    for (let i = -1; i <= 1; i++) {
      cylinder2(0.115, 0.2, chrome, i * 0.17, y + 0.53, z + 0.15);
      cylinder2(0.083, 0.012, dark, i * 0.17, y + 0.636, z + 0.15);
    }
    torus(0.13, 0.025, chrome, 0, y + 0.14, z + 0.44, "z");
  };
  if (c.engine) makeEngine(c.drag ? 0.33 : 1.14, c.deck + 0.13, c.lift ? 1.18 : 1.02);
  if (c.engineRear) makeEngine(-1.65, c.deck + 0.2, 1.14);
  if (c.truck) {
    rounded(c.width * 0.84, 0.12, 1.5, carbon, 0, c.deck + 0.04, -1.54, 0.1);
    for (const side of [-1, 1]) rounded(0.16, 0.34, 1.53, paint, side * c.width * 0.43, c.deck + 0.18, -1.54, 0.055);
    rounded(c.width * 0.86, 0.36, 0.16, paint, 0, c.deck + 0.17, -half + 0.2, 0.055);
    const spare = mesh(new TorusGeometry(0.43, 0.18, 12, 32), rubber);
    spare.rotation.x = Math.PI / 2;
    spare.position.set(0, c.deck + 0.19, -1.51);
    cylinder2(0.27, 0.07, chrome, 0, c.deck + 0.2, -1.51);
    for (const side of [-1, 1]) tube([[side * bodyWidth * 0.89, c.deck, -1], [side * bodyWidth * 0.8, c.deck + 0.78, -0.7], [side * bodyWidth * 0.8,
 c.deck + 0.83, -0.4]], 0.05, chrome);
  }
  if (c.wing) {
    const z = -half + 0.18, w = c.drag ? 2.85 : c.width + 0.2;
    for (const side of [-1, 1]) rounded(0.07, Math.max(0.15, c.wing - c.deck), 0.23, carbon, side * w * 0.29, (c.wing + c.deck) / 2, z, 0.03,
 factoryWing);
    const wing = rounded(w, 0.095, 0.62, carbon, 0, c.wing, z, 0.045, factoryWing);
    wing.rotation.x = -0.08;
    for (const side of [-1, 1]) rounded(0.06, 0.28, 0.65, paint, side * w / 2, c.wing + 0.06, z, 0.04, factoryWing);
  }
  for (const side of [-1, 1]) {
    const x = side * c.width * 0.34, y = c.deck - 0.12, z = half - 0.015;
    if (c.open || id2 === "hellcat" || c.spots) {
      const pairs = id2 === "hellcat" ? [-0.12, 0.12] : [0];
      for (const dx of pairs) {
        cylinder2(0.135, 0.1, dark, x + dx, y, z, "z");
        torus(0.109, 0.022, chrome, x + dx, y, z + 0.059, "z");
        cylinder2(0.087, 0.022, led, x + dx, y, z + 0.066, "z");
      }
    } else {
      rounded(c.width * 0.22, 0.085, 0.1, led, x, y, z, 0.035);
      rounded(c.width * 0.23, 0.14, 0.045, dark, x, y - 0.018, z - 0.044, 0.038);
    }
    for (let i = 0; i < 3; i++) rounded(0.07, 0.15, 0.052, tail, side * (c.width * 0.31 + i * 0.105), c.deck - 0.17, -half - 0.013, 0.018);
    const pipeX = side * (c.open ? 0.57 : 0.86), pipeY = c.y + 0.06;
    tube([[pipeX * 0.9, pipeY, -half + 0.35], [pipeX, pipeY, -half - 0.18]], 0.095, chrome);
    cylinder2(0.075, 0.012, dark, pipeX, pipeY, -half - 0.192, "z");
    const flame = mesh(new ConeGeometry(0.16, 1.65, 16), new MeshBasicMaterial({ color: "#79dfff", transparent: true, opacity: 0.85, depthWrite: false }));
    flame.rotation.x = -Math.PI / 2;
    flame.position.set(pipeX, pipeY, -half - 0.92);
    flame.visible = false;
    flames.push(flame);
    excluded.push(flame);
  }
  if (c.spots) {
    const y = c.truck ? c.cabin[3] + 0.16 : c.deck + 0.1, z = c.truck ? 0.48 : half + 0.11;
    rounded(c.width * 0.69, 0.15, 0.18, carbon, 0, y - 0.06, z, 0.04);
    for (const x of [-0.66, -0.22, 0.22, 0.66]) {
      cylinder2(0.15, 0.15, carbon, x, y, z, "z");
      cylinder2(0.119, 0.03, led, x, y, z + 0.085, "z");
    }
  }
  if (c.vents) {
    for (const side of [-1, 1]) for (let i = 0; i < 5; i++) rounded(0.31, 0.025, 0.052, dark, side * 0.86, c.deck + 0.014, -1.46 + i * 0.13,
 0.012);
  }
  if (c.armor) {
    rounded(c.width * 0.96, 0.28, 0.33, brushed, 0, c.y + 0.3, half + 0.07, 0.06);
    for (const side of [-1, 1]) {
      rounded(0.095, 0.67, 2.4, carbon, side * bodyWidth * 0.983, 1.91, -0.79, 0.045);
      for (let z = -1.82; z < 0.4; z += 0.32) bolts(side * (bodyWidth + 0.035), 2.18, z, 0.031);
    }
    for (const x of [-0.63, -0.21, 0.21, 0.63]) {
      cylinder2(0.165, 1.44, carbon, x, 2.94, -0.5, "z");
      torus(0.15, 0.025, chrome, x, 2.94, 0.23, "z");
      cylinder2(0.11, 0.09, red, x, 2.94, 0.26, "z");
    }
  }
  if (c.police) {
    rounded(1.24, 0.1, 0.22, carbon, 0, c.cabin[3] + 0.14, -0.1, 0.06);
    rounded(0.45, 0.075, 0.2, tail, -0.32, c.cabin[3] + 0.22, -0.1, 0.045);
    rounded(0.45, 0.075, 0.2, teal, 0.32, c.cabin[3] + 0.22, -0.1, 0.045);
  }
  if (c.hover) {
    for (const side of [-1, 1]) for (const end of [-1, 1]) {
      const x = side * 1.3, z = end * 1.51;
      cylinder2(0.69, 0.26, carbon, x, 0.55, z);
      torus(0.59, 0.095, paint, x, 0.68, z, "y");
      torus(0.66, 0.032, teal, x, 0.44, z, "y");
      const fan2 = new Group();
      fan2.position.set(x, 0.65, z);
      group.add(fan2);
      excluded.push(fan2);
      rotors.push(fan2);
      for (let i = 0; i < 9; i++) {
        const a = i * Math.PI * 2 / 9, blade = rounded(0.095, 0.035, 0.39, rimMaterial, Math.sin(a) * 0.29, 0, Math.cos(a) * 0.29, 0.027, fan2);
        blade.rotation.y = a + 0.32;
      }
      cylinder2(0.16, 0.08, chrome, 0, 0.04, 0, "y", fan2);
      batch(fan2);
    }
    for (const side of [-1, 1]) {
      cylinder2(0.42, 0.95, carbon, side * 0.74, 1.52, -1.62, "z");
      torus(0.4, 0.08, paint, side * 0.74, 1.52, -2.14, "z");
      torus(0.29, 0.035, teal, side * 0.74, 1.52, -2.24, "z");
      cylinder2(0.23, 0.05, dark, side * 0.74, 1.52, -2.19, "z");
      rounded(0.027, 0.045, 1.93, teal, side * bodyWidth * 0.965, 0.96, 0, 0.015);
    }
  }
  const weaponMount = new Group();
  group.add(weaponMount);
  excluded.push(weaponMount);
  if (id2 === "hellcat") for (const side of [-1, 1]) {
    cylinder2(0.17, 0.92, carbon, side * 0.7, c.deck + 0.18, half - 0.3, "z", weaponMount);
    torus(0.16, 0.035, red, side * 0.7, c.deck + 0.18, half + 0.18, "z", weaponMount);
    cylinder2(0.09, 0.045, gold, side * 0.7, c.deck + 0.18, half + 0.2, "z", weaponMount);
  }
  if (id2 === "buggy") {
    rounded(0.72, 0.13, 0.72, carbon, 0, c.cage + 0.08, -0.45, 0.04, weaponMount);
    for (const x of [-0.26, 0, 0.26]) {
      cylinder2(0.115, 1, brushed, x, c.cage + 0.26, -0.18, "z", weaponMount);
      torus(0.11, 0.024, gold, x, c.cage + 0.26, 0.33, "z", weaponMount);
    }
  }
  if (id2 === "hover") for (const side of [-1, 1]) {
    cylinder2(0.14, 0.65, brushed, side * 1.02, 1.77, 0.55, "y", weaponMount);
    torus(0.22, 0.04, teal, side * 1.02, 2.12, 0.55, "y", weaponMount);
    cylinder2(0.09, 0.13, teal, side * 1.02, 2.19, 0.55, "y", weaponMount);
  }
  if (id2 === "monster") {
    cylinder2(0.55, 0.3, carbon, 0, c.deck + 0.24, -1.43, "y", weaponMount);
    for (const y of [c.deck + 0.38, c.deck + 0.52]) torus(0.38, 0.055, gold, 0, y, -1.43, "y", weaponMount);
    cylinder2(0.18, 0.23, teal, 0, c.deck + 0.48, -1.43, "y", weaponMount);
  }
  if (id2 === "interceptor") for (const side of [-1, 1]) {
    rounded(0.29, 0.2, 1.07, carbon, side * 1.07, c.deck + 0.15, 1.05, 0.07, weaponMount);
    for (let i = 0; i < 4; i++) rounded(0.32, 0.085, 0.065, teal, side * 1.07, c.deck + 0.23, 0.73 + i * 0.21, 0.02, weaponMount);
  }
  batch(weaponMount);
  const beamMap = texture$1(128, 256, (ctx, w, h) => {
    for (let y = 0; y < h; y++) {
      const t = y / h, span = 5 + t * 55;
      const gradient = ctx.createLinearGradient(w / 2 - span, 0, w / 2 + span, 0);
      gradient.addColorStop(0, "rgba(185,226,255,0)");
      gradient.addColorStop(0.5, `rgba(185,226,255,${(1 - t) ** 1.8 * 0.48})`);
      gradient.addColorStop(1, "rgba(185,226,255,0)");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, y, w, 1);
    }
  });
  const headlightBeam = new MeshBasicMaterial({ map: beamMap, transparent: true, opacity: 0, depthWrite: false, blending: AdditiveBlending, toneMapped: false });
  for (const side of [-1, 1]) {
    const beam = mesh(new PlaneGeometry(3.3, 10), headlightBeam);
    beam.rotation.x = -Math.PI / 2;
    beam.rotation.z = Math.PI;
    beam.position.set(side * c.width * 0.34, 0.045, half + 4.9);
    beam.castShadow = false;
    beam.receiveShadow = false;
    excluded.push(beam);
  }
  const decal = texture$1(512, 256, (ctx, w, h) => {
    ctx.fillStyle = "#eae5d8";
    ctx.beginPath();
    ctx.roundRect(8, 9, 213, 235, 28);
    ctx.fill();
    ctx.fillStyle = "#14212a";
    ctx.textAlign = "center";
    ctx.font = 'italic 800 149px "Barlow Condensed",sans-serif';
    ctx.fillText(number, 113, 175);
    ctx.font = "700 21px Barlow,sans-serif";
    ctx.fillText("RIFF RALLY", 113, 216);
    ctx.fillStyle = "#eae5d8";
    ctx.textAlign = "left";
    ctx.font = 'italic 800 49px "Barlow Condensed",sans-serif';
    ctx.fillText("HELLFIRE", 248, 101);
    ctx.font = "700 18px Barlow,sans-serif";
    ctx.fillText("PERFORMANCE DIV.", 248, 129);
    ctx.fillRect(250, 153, 185, 4);
    ctx.fillRect(250, 166, 110, 3);
  });
  const decalMat = new MeshBasicMaterial({ map: decal, transparent: true, depthWrite: false, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -1 });
  for (const side of [-1, 1]) {
    const d = mesh(new PlaneGeometry(c.open ? 0.88 : 1.32, c.open ? 0.44 : 0.66), decalMat);
    d.rotation.y = side * Math.PI / 2;
    d.position.set(side * (bodyWidth * 0.988 + 0.016), c.van ? 1.94 : c.deck - 0.3, c.open ? 0.45 : -0.15);
    d.castShadow = false;
  }
  const contact = texture$1(128, 128, (ctx, w, h) => {
    const g = ctx.createRadialGradient(w / 2, h / 2, 9, w / 2, h / 2, w * 0.49);
    g.addColorStop(0, "rgba(0,0,0,.7)");
    g.addColorStop(0.5, "rgba(0,0,0,.38)");
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  });
  const shadow = mesh(new PlaneGeometry(c.width + 2, c.length + 1.5), new MeshBasicMaterial({ map: contact, transparent: true, depthWrite: false }));
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.016;
  shadow.castShadow = false;
  shadow.receiveShadow = false;
  batch(factoryStripes);
  batch(factoryWing);
  batch(group, excluded);
  group.userData = { weaponMount, weaponGlows: [], paint, rimMaterial, factoryRimColor: rimMaterial.color.clone(), factoryStripes, factoryWing,
 bodyDimensions: { length: c.length, width: c.width, deck: c.deck, wing: c.wing }, headlightBeam, wheels, flames, rotors, steering, vehicleId: id2,
 wheelRadius: c.wheel, hover: !!c.hover, detailVersion: 2, racing };
  return group;
}
const HIGHLIGHT_HZ = 10, MAX_HIGHLIGHT_FRAMES = 62;
const diff$1 = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
class HighlightRecorder {
  constructor(race2) {
    this.race = race2;
    this.frames = [];
    this.best = null;
    this.pending = null;
    this.nextAt = 0;
    this.done = false;
    this.cars = race2.racers.map((c) => ({ id: c.id, name: c.name, vehicleId: c.vehicleId, color: c.color, livery: c.mesh.userData.livery || "stock",
 custom: { ...c.mesh.userData.customLook }, cosmetic: c.mesh.userData.cosmetic || "stock" }));
  }
  update(force = false) {
    if (this.done) return;
    const r = this.race;
    if (!force && (r.paused || r.countdown > 0 || r.time + 1e-6 < this.nextAt)) return;
    if (this.frames.at(-1)?.t === r.time) return;
    const frame = { t: r.time, cars: r.racers.map((c) => [c.x, c.z, c.angle, c.jumpHeight || 0, Number(!c.eliminated && c.respawn <= 0), Number(c.boosting),
 c.speed || 0, c.visualSteer || 0, c.mesh.rotation.x, c.mesh.rotation.z]) };
    this.frames.push(frame);
    if (this.frames.length > MAX_HIGHLIGHT_FRAMES) this.frames.shift();
    this.nextAt = r.time + 1 / HIGHLIGHT_HZ;
    if (this.pending) {
      this.pending.frames.push(frame);
      if (r.time >= this.pending.until) this.completePending();
    }
  }
  offer(kind, title) {
    if (this.done || this.frames.length < 8) return;
    const rank = kind === "pass" ? this.race.standings()[0]?.id === 0 ? 4 : 3 : kind === "jump" ? 2 : 0;
    if (!rank || rank < (this.best?.rank || 0) || rank < (this.pending?.rank || 0)) return;
    this.pending = { kind, title, rank, until: this.race.time + 2.1, frames: this.frames.filter((f) => f.t >= this.race.time - 2.7) };
  }
  completePending() {
    if (!this.pending) return;
    const { until, ...clip } = this.pending;
    if (clip.frames.length >= 8 && clip.rank >= (this.best?.rank || 0)) this.best = clip;
    this.pending = null;
  }
  finish() {
    if (this.done) return this.clip;
    this.update(true);
    this.completePending();
    const r = this.race, p = r.player;
    const close2 = p.finished && !p.eliminated && r.racers.some((c) => c !== p && !c.eliminated && c.respawn <= 0 && Math.abs(c.total - p.total) * r.track.length < 12);
    const clip = close2 ? { kind: "finish", title: "DOWN TO THE WIRE", rank: 5, frames: this.frames.filter((f) => f.t >= r.time - 5) } : this.best || {
 kind: "finish", title: r.mode === "sprint" && r.formatRules?.success !== true ? "THE LAST PUSH" : p.eliminated ? "FIGHTING TO THE CUT" : "THE FINISHING RIFF",
 rank: 1, frames: this.frames.filter((f) => f.t >= r.time - 5) };
    this.done = true;
    this.clip = clip.frames.length >= 2 ? { ...clip, cars: this.cars, trackId: r.track.id, duration: clip.frames.at(-1).t - clip.frames[0].t } : null;
    return this.clip;
  }
}
function highlightFrame(clip, elapsed) {
  const frames = clip.frames, time2 = frames[0].t + Math.max(0, Math.min(clip.duration, elapsed));
  let lo = 0, hi = frames.length - 1;
  while (lo + 1 < hi) {
    const mid = lo + hi >> 1;
    if (frames[mid].t <= time2) lo = mid;
    else hi = mid;
  }
  const a = frames[lo], b = frames[hi], q = Math.max(0, Math.min(1, (time2 - a.t) / Math.max(1e-5, b.t - a.t)));
  return a.cars.map((car, i) => {
    const other = b.cars[i] || car;
    return { x: car[0] + (other[0] - car[0]) * q, z: car[1] + (other[1] - car[1]) * q, angle: car[2] + diff$1(other[2], car[2]) * q, y: car[3] + (other[3] - car[3]) * q,
 visible: !!(q < 0.5 ? car[4] : other[4]), boost: !!(q < 0.5 ? car[5] : other[5]), speed: (car[6] || 0) + ((other[6] || 0) - (car[6] || 0)) * q,
 steer: (car[7] || 0) + ((other[7] || 0) - (car[7] || 0)) * q, pitch: (car[8] || 0) + ((other[8] || 0) - (car[8] || 0)) * q, roll: (car[9] || 0) + ((other[9] || 0) - (car[9] || 0)) * q };
  });
}
function podiumOutcome(result) {
  const solo = result.mode === "sprint" || result.mode === "time-attack", success = result.event?.success !== false, won = success && (solo ? result.event?.medal === "gold" : result.position === 1);
  const placement = result.challenge ? "LOANER CHALLENGE COMPLETE" : solo ? success ? (result.event.medal || "finish").toUpperCase() + " MEDAL" : "TIME EXPIRED" : result.position === 1 ? "FIRST ACROSS THE LINE" : "POSITION " + result.position;
  return { won, placement, title: won ? "MAKE SOME<br><span>NOISE.</span>" : success && result.position <= 3 ? "STILL<br><span>ROCKIN’.</span>" : "DUST IT<br><span>OFF.</span>" };
}
function fallIntoAbyss(race2, car, gap = null) {
  if (car.pitTime > 0 || car.respawn > 0) return;
  const track = race2.track, jump2 = car.jump;
  const safeT = gap ? gap.startT - 30 / track.length : track.safeRespawnT?.(car.previousT) ?? car.previousT;
  const from = jump2?.t ?? car.t, retreat = ((from - safeT) % 1 + 1) % 1;
  car.total = Math.min(car.total, (jump2?.total ?? car.total) - (retreat < 0.3 ? retreat : 0));
  car.gapFall = { x: car.x, z: car.z, height: car.jumpHeight || 0, t: safeT };
  car.t = car.previousT = safeT;
  car.jump = null;
  car.pitTime = 1.35;
  car.speed = 0;
  car.vx = car.vz = 0;
  car.boosting = false;
  car.driftBoost = 0;
  clearDrift(car);
  interruptClean(car, "MISSED JUMP");
  race2.damage(car, 20);
  if (car.id === 0) {
    race2.audio.fx("pit");
    race2.callbacks.message?.("MISSED THE GAP · GET A FASTER RUN-UP", 2.2);
  }
}
function recoverAbyss(race2, car, dt) {
  car.pitTime = Math.max(0, car.pitTime - dt);
  const fall = car.gapFall, q = Math.min(1, (1.35 - car.pitTime) / 1.05);
  car.jumpHeight = fall.height - (race2.track.deckHeight + 6) * q * q;
  if (car.pitTime > 0) return;
  const p = race2.track.at(fall.t);
  Object.assign(car, { x: p.x, z: p.z, t: fall.t, previousT: fall.t, nearestIndex: Math.floor(fall.t * race2.track.sampleCount), angle: Math.atan2(p.tx,
 p.tz), jumpHeight: 0, gapFall: null, speed: 8, hazardGrace: 2, hitCooldown: 1.2, resetCooldown: 0, offroad: false });
  resetSteering(car);
  car.vx = Math.sin(car.angle) * 8;
  car.vz = Math.cos(car.angle) * 8;
  race2.syncMesh(car, 0);
}
function enterTrackGap(race2, car, before, after) {
  const gap = race2.track.gapAt?.(after.t);
  if (!gap) return false;
  const forward = car.vx * Math.sin(gap.angle) + car.vz * Math.cos(gap.angle);
  if (before.t <= gap.startT && before.t > gap.startT - 4 / race2.track.length && forward > 3 && Math.abs(after.lateral) < race2.track.width / 2 + 1) {

    car.jump = { kind: "gap", gap, x: car.x, z: car.z, t: car.t, total: car.total, time: 0, duration: Math.min(0.95, (gap.length + 9) / forward) };
    car.jumpHeight = gap.rampHeight;
    car.offroad = false;
    clearDrift(car);
    race2.drivingEvent(car, "JUMP THE BREACH!");
  } else fallIntoAbyss(race2, car, gap);
  return true;
}
function flyTrackGap(race2, car, dt) {
  const jump2 = car.jump;
  jump2.time = Math.min(jump2.duration, jump2.time + dt);
  const q = jump2.time / jump2.duration;
  car.x += car.vx * dt;
  car.z += car.vz * dt;
  car.jumpHeight = (1 - q) * jump2.gap.rampHeight + Math.sin(q * Math.PI) * 3.8;
  if (q < 1) return;
  const near = race2.track.nearest(car.x, car.z);
  if (race2.track.gapAt(near.t) || near.dist > race2.track.width / 2 + 0.5) {
    fallIntoAbyss(race2, car, jump2.gap);
    return;
  }
  car.jump = null;
  car.jumpHeight = 0;
  car.jumpCooldown = 1;
  car.engagement.jumps++;
  const crusher = getVehicle(car.vehicleId).ability.id === "crusher";
  awardDriving(car, `STUCK THE LANDING · +${crusher ? 36 : 12} NITRO`, crusher ? 36 : 12, (label) => race2.drivingEvent(car, label));
  race2.world.burst(car.x, car.z, 10, 0, 0.7);
}
function effectHeight(race2, point2) {
  if (Number.isFinite(point2.jumpHeight)) return Math.max(0, point2.jumpHeight);
  if (!race2.track?.rampHeight) return 0;
  const near = race2.track.nearest(point2.x, point2.z, point2.nearestIndex);
  point2.nearestIndex = near.index;
  return race2.track.rampHeight(near.t);
}
function seekerModel() {
  const group = new Group();
  group.name = "Homing rocket";
  const metal = new MeshStandardMaterial({ color: "#fff0cf", metalness: 0.4, roughness: 0.35 });
  const hot = new MeshBasicMaterial({ color: "#ff6a27" });
  const body = new Mesh(new CylinderGeometry(0.24, 0.27, 1.6, 12), metal);
  body.rotation.x = Math.PI / 2;
  group.add(body);
  const nose = new Mesh(new ConeGeometry(0.28, 0.65, 12), hot);
  nose.rotation.x = Math.PI / 2;
  nose.position.z = 1.08;
  group.add(nose);
  const fins = new BufferGeometry();
  fins.setAttribute("position", new Float32BufferAttribute([
    0,
    0,
    -0.2,
    0.62,
    0,
    -0.95,
    0,
    0,
    -0.78,
    0,
    0,
    -0.2,
    -0.62,
    0,
    -0.95,
    0,
    0,
    -0.78,
    0,
    0,
    -0.2,
    0,
    0.62,
    -0.95,
    0,
    0,
    -0.78,
    0,
    0,
    -0.2,
    0,
    -0.62,
    -0.95,
    0,
    0,
    -0.78
  ], 3));
  group.add(new Mesh(fins, new MeshBasicMaterial({ color: "#ff9e47", side: DoubleSide })));
  const exhaust = new Mesh(new ConeGeometry(0.39, 1.8, 10), new MeshBasicMaterial({ color: "#ffb43b", transparent: true, opacity: 0.85, depthWrite: false }));
  exhaust.rotation.x = -Math.PI / 2;
  exhaust.position.z = -1.6;
  group.add(exhaust);
  const core = new Mesh(new ConeGeometry(0.22, 1.2, 8), new MeshBasicMaterial({ color: "#fff6d4" }));
  core.rotation.x = -Math.PI / 2;
  core.position.z = -1.3;
  group.add(core);
  group.userData.exhaust = exhaust;
  return group;
}
function flameModel(range, arc) {
  const group = new Group();
  group.name = "Hellfire plume";
  const outer = new MeshBasicMaterial({ color: "#ff6a20", transparent: true, opacity: 0.7, depthWrite: false });
  const inner = new MeshBasicMaterial({ color: "#ffe7a6", transparent: true, opacity: 0.85, depthWrite: false });
  for (const side of [-1, 0, 1]) {
    const angle = side * arc * 0.55, length = range * (side === 0 ? 0.85 : 0.65);
    for (const [radius, scale, mat] of [[1.45, 1, outer], [0.55, 0.8, inner]]) {
      const plume = new Mesh(new ConeGeometry(radius, length * scale, 10), mat);
      plume.rotation.set(Math.PI / 2, 0, -angle);
      plume.position.set(Math.sin(angle) * (length / 2 + 1.6), 0, Math.cos(angle) * (length / 2 + 1.6));
      group.add(plume);
    }
  }
  return group;
}
const clamp$1 = MathUtils.clamp;
const diff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const valid = (owner, c) => c !== owner && !c.finished && !c.eliminated && c.respawn <= 0 && !(c.jumpHeight > 2) && !(c.pitTime > 0);
const distance$1 = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
function inCone(owner, c, range, arc) {
  const d = distance$1(owner, c);
  return d < range + c.stats.radius && (arc >= Math.PI || Math.abs(diff(Math.atan2(c.x - owner.x, c.z - owner.z), owner.angle)) < arc);
}
function weaponTarget(race2, car) {
  const v = getVehicle(car.vehicleId), w = v.weapon;
  return race2.racers.filter((c) => valid(car, c)).find((c) => v.weaponId === "mine" ? distance$1(car, c) < w.range && (c.x - car.x) * Math.sin(car.angle) + (c.z - car.z) * Math.cos(car.angle) < -2 : inCone(car,
 c, w.range, w.arc));
}
function dispose(mesh) {
  mesh.removeFromParent();
  const geometries = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set();
  mesh.traverse((m) => {
    if (m.geometry) geometries.add(m.geometry);
    if (m.material) materials.add(m.material);
  });
  for (const g of geometries) g.dispose();
  for (const m of materials) m.dispose();
}
function clearWeapons(race2) {
  for (const p of race2.rockets || []) dispose(p.mesh);
  for (const e of race2.weaponEffects || []) dispose(e.mesh);
  race2.rockets = [];
  race2.weaponEffects = [];
}
function basic(color, opacity = 1) {
  return new MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
}
function effect(race2, mesh, life = 0.22, expand = 0) {
  race2.weaponEffects ??= [];
  if (race2.weaponEffects.length >= 32) dispose(race2.weaponEffects.shift().mesh);
  mesh.traverse((m) => {
    if (m.material) m.userData.effectOpacity = m.material.opacity;
  });
  race2.world.scene.add(mesh);
  race2.weaponEffects.push({ mesh, life, duration: life, expand });
  return mesh;
}
function line(race2, points, color, width = 0.13, life = 0.22) {
  const group = new Group(), mat = basic(color, 0.9);
  for (let i = 1; i < points.length; i++) {
    const a = new Vector3(points[i - 1].x, 1.65 + effectHeight(race2, points[i - 1]), points[i - 1].z), b = new Vector3(points[i].x, 1.65 + effectHeight(race2,
 points[i]), points[i].z), delta = b.clone().sub(a);
    const m = new Mesh(new CylinderGeometry(width, width, delta.length(), 6), mat);
    m.position.copy(a).add(b).multiplyScalar(0.5);
    m.quaternion.setFromUnitVectors(new Vector3(0, 1, 0), delta.normalize());
    group.add(m);
  }
  effect(race2, group, life);
}
function ring(race2, car, color, radius) {
  const m = new Mesh(new RingGeometry(radius * 0.87, radius, 40), basic(color, 0.75));
  m.rotation.x = -Math.PI / 2;
  m.position.set(car.x, 0.3 + effectHeight(race2, car), car.z);
  m.scale.setScalar(0.2);
  return effect(race2, m, 0.4, 1);
}
function fan(race2, car, color, range, arc) {
  const pts = [0, 0, 0];
  for (let i = 0; i <= 20; i++) {
    const a = -arc + 2 * arc * i / 20;
    pts.push(Math.sin(a) * range, 0, Math.cos(a) * range);
  }
  const indices = [];
  for (let i = 1; i <= 20; i++) indices.push(0, i, i + 1);
  const geometry2 = new BufferGeometry();
  geometry2.setAttribute("position", new Float32BufferAttribute(pts, 3));
  geometry2.setIndex(indices);
  geometry2.computeVertexNormals();
  const mat = basic(color, 0.55);
  mat.side = DoubleSide;
  const m = new Mesh(geometry2, mat);
  m.position.set(car.x, 1.4 + effectHeight(race2, car), car.z);
  m.rotation.y = car.angle;
  effect(race2, m, 0.32);
}
function hit$1(race2, owner, car, damage, kind) {
  if (!race2.damage(car, damage, owner, "weapon")) return false;
  weaponHit(owner);
  if (kind === "harpoon") {
    car.slowTime = Math.max(car.slowTime || 0, 1.15);
    owner.surgeTime = 0.8;
    line(race2, [owner, car], "#ffd29c", 0.065, 0.4);
  }
  if (kind === "emp") {
    car.jamTime = Math.max(car.jamTime || 0, 2);
    car.boosting = false;
    if (car.id === 0) race2.callbacks.message?.("EMP! WEAPONS & BOOST JAMMED · 2s", 2);
  }
  if (kind === "stomp") {
    const d = Math.max(0.1, distance$1(owner, car)), dx = (car.x - owner.x) / d, dz = (car.z - owner.z) / d;
    car.vx += dx * 12;
    car.vz += dz * 12;
    car.speed *= 0.8;
    car.knockTime = 0.22;
  }
  return true;
}
function projectile(race2, owner, kind, offset = 0) {
  if (race2.rockets.length >= 64) dispose(race2.rockets.shift().mesh);
  const w = getVehicle(owner.vehicleId).weapon, angle = owner.angle + offset, mine = kind === "mine", seeker = kind === "seeker", disc = kind === "disc";
  const color = seeker ? "#ffc76d" : w.color, group = seeker ? seekerModel() : new Group();
  if (!seeker) {
    const mat = basic(color);
    const geometry2 = disc ? new TorusGeometry(0.72, 0.12, 6, 24) : mine ? new CylinderGeometry(0.6, 0.8, 0.28, 12) : kind === "shell" ? new SphereGeometry(0.38,
 12, 8) : new ConeGeometry(kind === "harpoon" ? 0.22 : 0.16, kind === "harpoon" ? 1.8 : 0.9, 8);
    const body = new Mesh(geometry2, mat);
    if (!mine) body.rotation.x = Math.PI / 2;
    group.add(body);
    if (disc) {
      const core = new Mesh(new CylinderGeometry(0.5, 0.5, 0.06, 6), basic("#d6ffff"));
      group.add(core);
      group.userData.disc = core;
    }
    const glow = new Mesh(new TorusGeometry(mine ? 0.92 : 0.24, 0.045, 5, 12), basic(color, 0.7));
    glow.rotation.x = mine ? Math.PI / 2 : 0;
    group.add(glow);
  }
  const offsetDistance = mine ? -3.2 : 2.1, x = owner.x + Math.sin(owner.angle) * offsetDistance, z = owner.z + Math.cos(owner.angle) * offsetDistance;
  const launchHeight = effectHeight(race2, owner);
  group.position.set(x, launchHeight + (mine ? 0.35 : 1.6), z);
  group.rotation.y = angle;
  race2.world.scene.add(group);
  const target = seeker ? race2.racers.filter((c) => valid(owner, c) && inCone(owner, c, 34, 0.65)).sort((a, b) => distance$1(owner, a) - distance$1(owner,
 b))[0] : null;
  const speed = mine ? 0 : Math.max(0, owner.speed) + owner.stats.rocketSpeed * (kind === "shell" ? 0.8 : kind === "harpoon" ? 1.4 : 1);
  race2.rockets.push({ mesh: group, kind, x, z, angle, launchHeight, nearestIndex: owner.nearestIndex, speed, damage: owner.stats.damage * (seeker ? 0.8 : kind === "scatter" ? 0.8 : 1),
 homing: seeker ? Math.max(2.2, owner.stats.homing) : 0, life: disc ? w.range / speed : mine ? 18 : kind === "scatter" ? 0.52 : kind === "shell" ? 1.15 : 0.85,
 armed: mine ? 0.65 : 0, owner, target, trail: 0, hitIds: disc ? /* @__PURE__ */ new Set() : null });
}
function fireWeapon(race2, car, { bonus = false } = {}) {
  if (!race2.format.weapons || car.finished || car.eliminated || car.respawn > 0 || race2.countdown > 0 || car.pitTime > 0 || car.jamTime > 0) return false;
  if (!bonus && car.shootCooldown > 0) return false;
  if (!bonus && car.ammo <= 0) {
    if (car.id === 0) race2.audio.fx("empty");
    car.shootCooldown = 0.35;
    return false;
  }
  if (!bonus) {
    car.ammo--;
    car.shootCooldown = car.stats.fireInterval;
  }
  if (car.id === 0) {
    race2.coach?.complete("rocket");
    race2.coach?.complete("rocket-pickup");
  }
  const v = getVehicle(car.vehicleId), kind = bonus ? "seeker" : v.weaponId, w = v.weapon;
  car.weaponFlash = 0.25;
  if (kind === "seeker") projectile(race2, car, kind);
  else if (["cannon", "harpoon", "mine", "disc"].includes(kind)) projectile(race2, car, kind === "cannon" ? "shell" : kind);
  else if (kind === "scatter") for (const offset of [-0.32, -0.16, 0, 0.16, 0.32]) projectile(race2, car, kind, offset);
  else if (kind === "arc") {
    let target = race2.racers.filter((c) => valid(car, c) && inCone(car, c, w.range, w.arc)).sort((a, b) => distance$1(car, a) - distance$1(car,
 b))[0];
    const used = /* @__PURE__ */ new Set([car]);
    let from = car, scale = 1;
    for (let i = 0; i < 3 && target; i++) {
      used.add(target);
      const mid = { x: (from.x + target.x) / 2 + 1.1, z: (from.z + target.z) / 2 - 0.8 };
      line(race2, [from, mid, target], w.color, 0.14, 0.3);
      hit$1(race2, car, target, car.stats.damage * scale, kind);
      from = target;
      scale = 0.5;
      target = race2.racers.filter((c) => !used.has(c) && valid(car, c) && distance$1(from, c) < 12).sort((a, b) => distance$1(from, a) - distance$1(from,
 b))[0];
    }
    if (used.size === 1) line(race2, [car, { x: car.x + Math.sin(car.angle) * w.range, z: car.z + Math.cos(car.angle) * w.range }], w.color,
 0.06);
  } else if (kind === "lance") {
    const end = { x: car.x + Math.sin(car.angle) * w.range, z: car.z + Math.cos(car.angle) * w.range };
    line(race2, [car, end], w.color, 0.22, 0.2);
    line(race2, [car, end], "#ffffff", 0.06, 0.24);
    for (const c of race2.racers) {
      if (!valid(car, c)) continue;
      const dx = c.x - car.x, dz = c.z - car.z, along = dx * Math.sin(car.angle) + dz * Math.cos(car.angle), side = Math.abs(dx * Math.cos(car.angle) - dz * Math.sin(car.angle));
      if (along > 0 && along < w.range && side < c.stats.radius + 0.35) hit$1(race2, car, c, car.stats.damage, kind);
    }
  } else if (kind === "flame") {
    const plume = flameModel(w.range, w.arc);
    plume.position.set(car.x, 1.65 + effectHeight(race2, car), car.z);
    plume.rotation.y = car.angle;
    effect(race2, plume, 0.4);
    for (const c of race2.racers) if (valid(car, c) && inCone(car, c, w.range, w.arc)) hit$1(race2, car, c, car.stats.damage, kind);
  } else {
    if (kind === "stomp") ring(race2, car, w.color, w.range);
    else fan(race2, car, w.color, w.range, w.arc);
    for (const c of race2.racers) if (valid(car, c) && inCone(car, c, w.range, w.arc)) hit$1(race2, car, c, car.stats.damage, kind);
  }
  if (car.id === 0 || distance$1(car, race2.player) < 40) race2.audio.fx("weapon-" + kind);
  return true;
}
function detonate(race2, p) {
  ring(race2, p, "#ffc16d", 6);
  race2.world.burst(p.x, p.z, 12, 1, 1.5);
  for (const c of race2.racers) if (valid(p.owner, c) && distance$1(p, c) < 6 + c.stats.radius) hit$1(race2, p.owner, c, p.damage * Math.max(0.55,
 1 - distance$1(p, c) / 14), "shell");
}
function updateWeapons(race2, dt) {
  for (let i = race2.rockets.length - 1; i >= 0; i--) {
    const p = race2.rockets[i];
    p.life -= dt;
    p.armed = Math.max(0, p.armed - dt);
    if (p.target && valid(p.owner, p.target)) p.angle += clamp$1(diff(Math.atan2(p.target.x - p.x, p.target.z - p.z), p.angle), -dt * p.homing,
 dt * p.homing);
    const ox = p.x, oz = p.z;
    p.x += Math.sin(p.angle) * p.speed * dt;
    p.z += Math.cos(p.angle) * p.speed * dt;
    const height = Math.max(p.launchHeight, effectHeight(race2, p));
    p.mesh.position.set(p.x, height + (p.kind === "mine" ? 0.35 : 1.6), p.z);
    p.mesh.rotation.y = p.angle;
    if (p.mesh.userData.exhaust) p.mesh.userData.exhaust.scale.y = 0.9 + Math.sin(p.life * 53) * 0.12;
    if (p.mesh.userData.disc) p.mesh.userData.disc.rotation.y += dt * 22;
    p.trail += dt;
    if (p.kind !== "mine" && p.trail > 0.04) {
      p.trail = 0;
      race2.world.burst(p.x, p.z, 1, p.kind === "seeker" ? 2 : 1, 0.3, p.mesh.position.y - 0.3);
    }
    let collided = false;
    if (p.armed === 0) for (const c of race2.racers) {
      if (!valid(p.owner, c) || p.hitIds?.has(c.id)) continue;
      const sx = p.x - ox, sz = p.z - oz, len = sx * sx + sz * sz, u = len ? clamp$1(((c.x - ox) * sx + (c.z - oz) * sz) / len, 0, 1) : 0;
      if (Math.hypot(c.x - ox - u * sx, c.z - oz - u * sz) > c.stats.radius + (p.kind === "mine" ? 1.5 : 0.65)) continue;
      if (p.kind === "mine" && ignoresHazard(c, "mine")) {
        race2.world.burst(p.x, p.z, 5, 1, 0.5);
      } else if (p.kind === "shell") detonate(race2, p);
      else hit$1(race2, p.owner, c, p.damage, p.kind);
      if (p.kind === "disc") {
        p.hitIds.add(c.id);
        continue;
      }
      collided = true;
      break;
    }
    if (p.life <= 0 && !collided && p.kind === "shell") detonate(race2, p);
    if (p.life <= 0 || collided) {
      dispose(p.mesh);
      race2.rockets.splice(i, 1);
    }
  }
  for (let i = (race2.weaponEffects?.length || 0) - 1; i >= 0; i--) {
    const e = race2.weaponEffects[i];
    e.life -= dt;
    if (e.life <= 0) {
      dispose(e.mesh);
      race2.weaponEffects.splice(i, 1);
      continue;
    }
    const fraction = e.life / e.duration;
    e.mesh.traverse((m) => {
      if (m.material) m.material.opacity = fraction * m.userData.effectOpacity;
    });
    if (e.expand) e.mesh.scale.setScalar(0.2 + (1 - fraction) * 0.8);
  }
}
const TRIAL_VERSION = 2;
const UPGRADE_KEYS = Object.keys(stockUpgrades());
const defaultTrialSeed = (track) => (track.seed ^ 23063) >>> 0;
const integer = (n2, min, max) => Number.isInteger(n2) && n2 >= min && n2 <= max;
function trialEntry(save2, track, seed = defaultTrialSeed(track)) {
  return { version: TRIAL_VERSION, layout: LAYOUT_VERSION, trackId: track.id, vehicleId: save2.selectedVehicle, driverId: save2.driverId ?? null,
 upgrades: Object.fromEntries(UPGRADE_KEYS.map((k) => [k, save2.upgrades[k] || 0])), seed: seed >>> 0, assist: save2.settings.cornerAssist !== false };
}
function validateTrial(raw) {
  if (raw?.version !== TRIAL_VERSION || raw?.layout !== LAYOUT_VERSION || !CIRCUITS.some((t) => t.id === raw.trackId) || !VEHICLES.some((v) => v.id === raw.vehicleId) || raw.driverId !== null && !DRIVERS.some((d) => d.id === raw.driverId) || !integer(raw.seed,
 0, 4294967295) || typeof raw.assist !== "boolean" || UPGRADE_KEYS.some((k) => !integer(raw.upgrades?.[k], 0, MAX_UPGRADE_LEVEL))) return null;
  return { version: TRIAL_VERSION, layout: LAYOUT_VERSION, trackId: raw.trackId, vehicleId: raw.vehicleId, driverId: raw.driverId, upgrades: Object.fromEntries(UPGRADE_KEYS.map((k) => [k,
 raw.upgrades[k]])), seed: raw.seed, assist: raw.assist };
}
function payload(entry, target = 0) {
  return [TRIAL_VERSION, LAYOUT_VERSION, CIRCUITS.findIndex((t) => t.id === entry.trackId), VEHICLES.findIndex((v) => v.id === entry.vehicleId),
 DRIVERS.findIndex((d) => d.id === entry.driverId), UPGRADE_KEYS.map((k) => entry.upgrades[k]), entry.seed, Number(entry.assist), target];
}
function checksum(text2) {
  let h = 2166136261;
  for (let i = 0; i < text2.length; i++) {
    h ^= text2.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(16).padStart(8, "0");
}
const trialSignature = (entry) => JSON.stringify(payload(entry));
const trialKey = (entry) => checksum(trialSignature(entry));
function encodeChallenge(raw, targetTime = null) {
  const entry = validateTrial(raw);
  if (!entry) throw new Error("Choose a valid time-trial build.");
  const target = Number.isFinite(targetTime) && targetTime > 0 && targetTime <= 360 ? Math.round(targetTime * 1e3) : 0;
  const text2 = JSON.stringify(payload(entry, target)), encoded = btoa(text2).replaceAll("+", "-").replaceAll("/", "_").replace(/=+$/, "");
  return `RIFF1-${encoded}.${checksum(text2)}`;
}
function decodeChallenge(input) {
  try {
    if (typeof input !== "string" || input.length > 1800) return { ok: false, reason: "Paste a Riff Rally challenge code or its share link." };
    let code = input.trim();
    if (/^https?:\/\//i.test(code)) code = new URL(code).searchParams.get("challenge") || "";
    const match = /^RIFF1-([A-Za-z0-9_-]{1,1000})\.([a-f0-9]{8})$/.exec(code);
    if (!match) return { ok: false, reason: "That does not look like a Riff Rally challenge code." };
    const text2 = atob(match[1].replaceAll("-", "+").replaceAll("_", "/"));
    if (checksum(text2) !== match[2]) return { ok: false, reason: "The code is incomplete or has a typo. Copy it again." };
    const p = JSON.parse(text2);
    if (!Array.isArray(p) || p.length !== 9) return { ok: false, reason: "This challenge is not supported." };
    if (p[0] !== TRIAL_VERSION || p[1] !== LAYOUT_VERSION) return { ok: false, reason: "This challenge uses an older track or handling version. Ask for a new code." };
    if (!integer(p[2], 0, CIRCUITS.length - 1) || !integer(p[3], 0, VEHICLES.length - 1) || !integer(p[4], -1, DRIVERS.length - 1) || !Array.isArray(p[5]) || p[5].length !== UPGRADE_KEYS.length || !integer(p[7],
 0, 1) || !integer(p[8], 0, 36e4)) return { ok: false, reason: "The challenge build is invalid." };
    const entry = validateTrial({ version: p[0], layout: p[1], trackId: CIRCUITS[p[2]].id, vehicleId: VEHICLES[p[3]].id, driverId: p[4] === -1 ? null : DRIVERS[p[4]].id,
 upgrades: Object.fromEntries(UPGRADE_KEYS.map((k, i) => [k, p[5][i]])), seed: p[6], assist: !!p[7] });
    return entry ? { ok: true, entry, targetTime: p[8] ? p[8] / 1e3 : null, code } : { ok: false, reason: "The challenge build is invalid." };
  } catch {
    return { ok: false, reason: "The challenge could not be read. Copy the full code and try again." };
  }
}
const GHOST_KEY = "riff-rally-ghosts-v1", MAX_GHOSTS = 6, MAX_GHOST_SECONDS = 360, MAX_GHOST_SAMPLES = 3602;
const ghostStorage = () => {
  try {
    return gameStorage();
  } catch {
    return null;
  }
};
const validTime = (n2) => Number.isFinite(n2) && n2 > 0 && n2 <= MAX_GHOST_SECONDS;
function readGhosts(storage = ghostStorage()) {
  try {
    const raw = JSON.parse(storage?.getItem(GHOST_KEY) || "[]");
    if (!Array.isArray(raw)) return [];
    const records = [];
    for (const r of raw.slice(0, MAX_GHOSTS)) {
      const entry = validateTrial(r?.entry);
      if (!entry || !validTime(r.time) || !Array.isArray(r.samples) || r.samples.length < 2 || r.samples.length > MAX_GHOST_SAMPLES) continue;
      let time2 = -1, progress2 = -1e5, bad = false;
      for (const s of r.samples) {
        if (!Array.isArray(s) || s.length !== 6 || s.some((n2) => !Number.isSafeInteger(n2)) || s[0] <= time2 || s[0] < 0 || s[0] > Math.ceil(r.time * 1e3) + 1 || Math.abs(s[1]) > 1e6 || Math.abs(s[2]) > 1e6 || Math.abs(s[3]) > 3142 || Math.abs(s[4]) > 2e4 || s[5] < progress2 || s[5] > 31e4) {

          bad = true;
          break;
        }
        time2 = s[0];
        progress2 = s[5];
      }
      if (bad || r.samples[0][0] !== 0 || time2 < r.time * 1e3 - 110 || progress2 < 299500) continue;
      if (records.some((old) => trialSignature(old.entry) === trialSignature(entry))) continue;
      records.push({ entry, time: r.time, samples: r.samples, recordedAt: Number.isFinite(r.recordedAt) ? r.recordedAt : 0 });
    }
    return records;
  } catch {
    return [];
  }
}
function bestGhost(entry, storage = ghostStorage()) {
  const signature = trialSignature(entry);
  return readGhosts(storage).find((r) => trialKey(r.entry) === trialKey(entry) && trialSignature(r.entry) === signature) ?? null;
}
function saveGhost(record, storage = ghostStorage()) {
  const entry = validateTrial(record?.entry);
  if (!entry || !validTime(record.time) || record.samples?.length < 2 || record.samples?.length > MAX_GHOST_SAMPLES) return { saved: false, reason: "Runs longer than six minutes are not stored as ghosts." };
  const rows = readGhosts(storage), signature = trialSignature(entry), previous = rows.find((r) => trialSignature(r.entry) === signature);
  if (previous && previous.time <= record.time) return { saved: false, newBest: false, previous: previous.time };
  const next = { entry, time: record.time, samples: record.samples, recordedAt: Date.now() };
  if (!readGhosts({ getItem: () => JSON.stringify([next]) }).length) return { saved: false, reason: "This run did not produce a complete ghost." };
  const records = [next, ...rows.filter((r) => trialSignature(r.entry) !== signature)].slice(0, MAX_GHOSTS);
  try {
    storage.setItem(GHOST_KEY, JSON.stringify(records));
    return { saved: true, newBest: true, previous: previous?.time ?? null };
  } catch {
    return { saved: false, reason: "Browser storage is full. The time still counts for this run." };
  }
}
function clearGhosts(storage = ghostStorage()) {
  try {
    storage.removeItem(GHOST_KEY);
    return true;
  } catch {
    return false;
  }
}
class GhostRecorder {
  constructor(entry, car) {
    this.entry = entry;
    this.samples = [];
    this.progress = car.total;
    this.nextAt = 0;
    this.overflow = false;
    this.record(0, car, true);
  }
  record(time2, car, force = false) {
    if (time2 > MAX_GHOST_SECONDS || this.samples.length >= MAX_GHOST_SAMPLES) {
      this.overflow = true;
      return;
    }
    if (!force && time2 + 1e-6 < this.nextAt) return;
    const ms = Math.round(time2 * 1e3);
    if (this.samples.length && ms <= this.samples.at(-1)[0]) return;
    this.progress = Math.max(this.progress, car.total);
    const angle = Math.atan2(Math.sin(car.angle), Math.cos(car.angle));
    this.samples.push([ms, Math.round(car.x * 100), Math.round(car.z * 100), Math.round(angle * 1e3), Math.round((car.jumpHeight || 0) * 100),
 Math.round(this.progress * 1e5)]);
    this.nextAt = time2 + 0.1;
  }
  finish(time2, car) {
    this.record(time2, car, true);
    return !this.overflow ? { entry: this.entry, time: time2, samples: this.samples } : null;
  }
}
function segment(samples, value, column) {
  let lo = 0, hi = samples.length - 1;
  while (lo + 1 < hi) {
    const mid = lo + hi >> 1;
    if (samples[mid][column] <= value) lo = mid;
    else hi = mid;
  }
  const a = samples[lo], b = samples[hi], span = b[column] - a[column];
  return { a, b, q: span > 0 ? Math.max(0, Math.min(1, (value - a[column]) / span)) : 0 };
}
function ghostPose(record, time2) {
  const { a, b, q } = segment(record.samples, time2 * 1e3, 0), angleDelta = Math.atan2(Math.sin((b[3] - a[3]) / 1e3), Math.cos((b[3] - a[3]) / 1e3));
  return { x: (a[1] + (b[1] - a[1]) * q) / 100, z: (a[2] + (b[2] - a[2]) * q) / 100, y: (a[4] + (b[4] - a[4]) * q) / 100, angle: a[3] / 1e3 + angleDelta * q };
}
function ghostDelta(record, time2, progress2) {
  if (progress2 < 0) return null;
  const { a, b, q } = segment(record.samples, progress2 * 1e5, 5);
  return time2 - (a[0] + (b[0] - a[0]) * q) / 1e3;
}
class GhostRun {
  constructor(race2) {
    this.race = race2;
    this.entry = race2.trial;
    this.best = bestGhost(this.entry);
    this.recorder = new GhostRecorder(this.entry, race2.player);
    this.mesh = this.best ? race2.world.createGhost?.(this.entry) : null;
    this.delta = null;
    this.done = false;
    this.outcome = null;
  }
  update() {
    if (this.done) return;
    const r = this.race;
    this.recorder.record(r.time, r.player);
    this.delta = this.best ? ghostDelta(this.best, r.time, r.player.total) : null;
  }
  render(time2) {
    if (!this.mesh || !this.best) return;
    this.mesh.visible = time2 <= this.best.time + 1;
    if (!this.mesh.visible) return;
    const p = ghostPose(this.best, time2);
    this.mesh.position.set(p.x, p.y + 0.16, p.z);
    this.mesh.rotation.y = p.angle;
  }
  finish() {
    if (this.done) return this.outcome;
    this.done = true;
    const r = this.race, record = this.recorder.finish(r.time, r.player);
    this.outcome = record ? saveGhost(record) : { saved: false, reason: "Runs longer than six minutes are not stored as ghosts." };
    this.outcome = { ...this.outcome, previous: this.best?.time ?? null, delta: this.best ? r.time - this.best.time : null };
    return this.outcome;
  }
  dispose() {
    if (this.mesh) this.race.world.disposeCar(this.mesh);
    this.mesh = null;
  }
}
function captureMotion(car, snap = false) {
  const p = car.mesh.position, angle = car.visualAngle;
  let state = car.renderMotion;
  if (!state) state = car.renderMotion = { x: p.x, y: p.y, z: p.z, angle };
  state.previousX = state.x;
  state.previousY = state.y;
  state.previousZ = state.z;
  state.previousAngle = state.angle;
  state.x = p.x;
  state.y = p.y;
  state.z = p.z;
  state.angle = angle;
  if (snap || Math.hypot(state.x - state.previousX, state.z - state.previousZ) > 8) {
    state.previousX = state.x;
    state.previousY = state.y;
    state.previousZ = state.z;
    state.previousAngle = state.angle;
  }
}
function interpolateMotion(car, alpha) {
  const s = car.renderMotion;
  if (!s) return;
  const t = Math.max(0, Math.min(1, alpha));
  car.mesh.position.set(s.previousX + (s.x - s.previousX) * t, s.previousY + (s.y - s.previousY) * t, s.previousZ + (s.z - s.previousZ) * t);
  const turn = Math.atan2(Math.sin(s.angle - s.previousAngle), Math.cos(s.angle - s.previousAngle));
  car.mesh.rotation.y = s.previousAngle + turn * t;
}
const LEGENDARY_ITEMS = {
  nova: { name: "NOVA DRIVE", color: "#fff0a2", icon: "nova", rare: true, description: "Five seconds of shielded overdrive. Repairs 25% armor. Keep steering!" },
  thunder: { name: "THUNDERCALL", color: "#cfb7ff", icon: "thunder", rare: true, description: "Lightning damages and slows every racer ahead after a warning. Shields block it." },
  phoenix: { name: "PHOENIX", color: "#ffb478", icon: "phoenix", rare: true, description: "Full repair and refills. For 12 seconds, survive one wreck without a rebuild." }
};
const LEGENDARY_IDS = Object.keys(LEGENDARY_ITEMS);
const rareReady = (box2, time2) => !box2.claimed && time2 >= box2.opensAt;
function rollLegendary(random, car, position) {
  const bag = position === 1 ? ["nova", "phoenix"] : ["nova", "thunder", "phoenix"];
  if (car.health < car.maxHealth * 0.4) bag.push("phoenix");
  return bag[Math.min(bag.length - 1, Math.floor(random() * bag.length))];
}
function createRareBoxes(track, layout, random) {
  const reserved = [...layout.boxes.map((p) => ({ ...p, radius: 8 })), ...layout.hazards.map((h) => ({ ...h, radius: h.radius + 5 }))];
  for (const p of [...track.supplies, ...track.boostPads]) {
    const c = track.at(p.t);
    reserved.push({ x: c.x + c.nx * p.lane, z: c.z + c.nz * p.lane, radius: 7 });
  }
  for (const cut of track.shortcuts) reserved.push({ ...cut.start, radius: 11 }, { ...cut.end, radius: 11 });
  const boxes = [];
  for (let index = 0; index < 2; index++) {
    for (let attempt = 0; attempt < 1e3; attempt++) {
      const t = attempt < 300 ? 0.2 + index * 0.37 + random() * 0.18 : 0.12 + random() * 0.74;
      const lane = (random() < 0.5 ? -1 : 1) * track.width * (0.27 + random() * 0.055), p = track.at(t);
      const box2 = { x: p.x + p.nx * lane, z: p.z + p.nz * lane, t, lane, angle: Math.atan2(p.tx, p.tz), id: `legendary-${index}`, opensAt: 12 + index * 12,
 claimed: false, announced: false };
      if (track.gapZone(t, 45, 25) || reserved.some((r) => Math.hypot(box2.x - r.x, box2.z - r.z) < r.radius)) continue;
      boxes.push(box2);
      reserved.push({ ...box2, radius: 45 });
      break;
    }
  }
  return boxes;
}
const ITEMS = {
  rockets: { name: "TRIPLE SEEKERS", color: "#ffab6b", icon: "rockets", description: "Three homing rockets. Face a rival and fire." },
  shield: { name: "AMP SHIELD", color: "#8fe4ff", icon: "shield", description: "Eight seconds of protection from weapons and hazards." },
  boost: { name: "OVERDRIVE", color: "#79ffe3", icon: "boost", description: "A two-second speed burst and a nitro refill." },
  repair: { name: "PIT CREW", color: "#afff91", icon: "repair", description: "Instantly restore 45% of your armor." },
  pulse: { name: "SHOCKWAVE", color: "#dfacff", icon: "pulse", description: "Damage and slow nearby rivals in every direction." },
  mine: { name: "BACKSTAGE MINE", color: "#ffc775", icon: "mine", description: "Drop a mine behind you. It arms after one second." },
  ...LEGENDARY_ITEMS
};
const COMMON_ITEM_IDS = Object.keys(ITEMS).filter((id2) => !ITEMS[id2].rare);
const HAZARDS = {
  spikes: { name: "SPIKES", color: "#ffc067", radius: 2.5, description: "Punctures armor and scrubs speed." },
  pit: { name: "SINKHOLE", color: "#ff885d", radius: 2.8, description: "Damages armor; a short recovery puts you back on the road." },
  mine: { name: "LAND MINE", color: "#ff6974", radius: 1.6, description: "Explodes on contact. Watch for its red beacon." },
  oil: { name: "OIL SLICK", color: "#be97ff", radius: 3.6, description: "Carries sideways momentum. Brake to regain control." },
  ice: { name: "BLACK ICE", color: "#8eeaff", radius: 3.8, description: "Slippery even after you release steering. Brake gently." },
  sand: { name: "DEEP SAND", color: "#e5be75", radius: 3.7, description: "Drags down speed. Keep clear to preserve momentum." }
};
function seededRandom(seed) {
  let s = seed >>> 0;
  return () => {
    s += 1831565813;
    let t = s;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const point = (track, t, lane) => {
  const p = track.at(t);
  return { t, lane, x: p.x + p.nx * lane, z: p.z + p.nz * lane, angle: Math.atan2(p.tx, p.tz) };
};
function createMayhemLayout(track, seed) {
  const random = seededRandom(seed), stage = Math.max(0, PLANETS.findIndex((p) => p.id === track.planet));
  const boxes = [], hazards = [], reserved = [];
  for (const s of track.supplies || []) reserved.push({ ...point(track, s.t, s.lane), radius: 5 });
  for (const s of track.boostPads || []) reserved.push({ ...point(track, s.t, s.lane), radius: 6 });
  for (const s of track.shortcuts || []) reserved.push({ ...s.start, radius: 9 }, { ...s.end, radius: 9 });
  for (let row = 0; row < 4; row++) {
    let t = 0.12 + row * 0.205;
    for (let attempt = 0; attempt < 400; attempt++) {
      const candidates = [-0.28, 0, 0.28].map((l) => point(track, t, track.width * l));
      if (!track.gapZone(t, 45, 25) && candidates.every((p) => reserved.every((r) => distance(p, r) > r.radius + 2))) {
        for (const p of candidates) {
          boxes.push({ ...p, id: boxes.length, cooldown: 0 });
          reserved.push({ ...p, radius: 6 });
        }
        break;
      }
      t = (t + 25e-4) % 1;
    }
  }
  const kinds = Object.keys(HAZARDS);
  for (let i = 0; i < 8 + stage * 2; i++) {
    const type = kinds[(i + Math.floor(seed % 6)) % kinds.length], radius = HAZARDS[type].radius;
    for (let attempt = 0; attempt < 160; attempt++) {
      const p = point(track, 0.09 + random() * 0.79, (random() - 0.5) * (track.width - 2 * radius - 5));
      if (track.gapZone(p.t, 45, 25) || reserved.some((r) => distance(p, r) < r.radius + radius + 3) || hazards.some((h) => distance(p, h) < h.radius + radius + 13)) continue;
      hazards.push({ ...p, id: `track-${i}`, type, radius, cooldown: 0, armed: 0, life: Infinity, hits: /* @__PURE__ */ new Map() });
      break;
    }
  }
  return { boxes, hazards };
}
function rollItem(random, car, position) {
  const bag = ["rockets", "shield", "boost", "repair", "pulse", "mine"];
  if (position >= 3) bag.push("boost", "shield");
  if (car.health < car.maxHealth * 0.5) bag.push("repair", "repair");
  return bag[Math.min(bag.length - 1, Math.floor(random() * bag.length))];
}
function sweptDistance(x, z, car, object2) {
  const dx = car.x - x, dz = car.z - z, length = dx * dx + dz * dz;
  const t = length ? Math.max(0, Math.min(1, ((object2.x - x) * dx + (object2.z - z) * dz) / length)) : 0;
  return Math.hypot(object2.x - x - dx * t, object2.z - z - dz * t);
}
class RaceMayhem {
  constructor(race2, seed, { items = true } = {}) {
    this.itemsEnabled = items;
    this.race = race2;
    this.seed = seed;
    this.random = seededRandom(seed ^ 128163600);
    Object.assign(this, createMayhemLayout(race2.track, seed));
    this.rareBoxes = items ? createRareBoxes(race2.track, this, seededRandom(seed ^ 77260819)) : [];
    if (!items) this.boxes = [];
    this.storms = [];
    this.pulses = [];
    this.serial = 0;
    for (const car of race2.racers) Object.assign(car, { item: null, itemRoll: 0, itemPending: null, itemAge: 0, itemActivation: null, shieldTime: 0,
 overdrive: 0, surface: null, surfaceTime: 0, slowTime: 0, pitTime: 0, volley: 0, volleyClock: 0, hazardGrace: 0, novaTime: 0, phoenixTime: 0,
 phoenixFlash: 0, stormWarning: 0 });
    this.art = race2.world.createMayhem?.(this);
  }
  dispose() {
    this.art?.dispose();
    this.art = null;
  }
  update(dt) {
    for (const box2 of this.boxes) box2.cooldown = Math.max(0, box2.cooldown - dt);
    for (const h of this.hazards) {
      h.cooldown = Math.max(0, h.cooldown - dt);
      h.armed = Math.max(0, h.armed - dt);
      h.life -= dt;
    }
    this.hazards = this.hazards.filter((h) => h.life > 0);
    for (const pulse of this.pulses) pulse.life -= dt;
    this.pulses = this.pulses.filter((p) => p.life > 0);
    for (const box2 of this.rareBoxes) if (!box2.announced && rareReady(box2, this.race.time)) {
      box2.announced = true;
      if (!this.race.finished) {
        this.race.audio.fx("rareSpawn");
        this.race.callbacks.message?.("LEGENDARY BOX LIVE · GOLD DIAMOND ON MAP", 2.6);
      }
    }
    for (const car of this.race.racers) {
      if (car.itemActivation) {
        car.itemActivation.life -= dt;
        if (car.itemActivation.life <= 0) car.itemActivation = null;
      }
      for (const key of ["shieldTime", "overdrive", "surfaceTime", "slowTime", "hazardGrace", "novaTime", "phoenixTime", "phoenixFlash", "stormWarning"]) car[key] = Math.max(0,
 car[key] - dt);
      if (car.surfaceTime === 0) car.surface = null;
      if (car.item) car.itemAge += dt;
      if (car.itemRoll > 0) {
        car.itemRoll = Math.max(0, car.itemRoll - dt);
        if (car.itemRoll === 0) {
          car.item = car.itemPending;
          car.itemPending = null;
          car.itemAge = 0;
          if (car.id === 0) {
            const item = ITEMS[car.item];
            this.race.audio.fx(item.rare ? "legendaryReady" : "itemReady");
            this.race.coach.offer(`item-${car.item}`, item.name, item.description, "E", "TAP ITEM", item.rare ? 5 : 4);
            if (item.rare) this.race.callbacks.message?.("★ " + item.name + " · E / TAP TO UNLEASH", 2.5);
          }
        }
      }
      if (car.respawn > 0 || car.finished) {
        car.volley = 0;
        continue;
      }
      if (car.volley > 0 && car.pitTime <= 0 && !car.jump) {
        car.volleyClock -= dt;
        if (car.volleyClock <= 0) {
          this.race.fire(car, { bonus: true });
          car.volley--;
          car.volleyClock = 0.7;
        }
      }
      if (car.id > 0 && car.stormWarning > 0 && ["shield", "nova"].includes(car.item)) this.use(car);
      if (car.id > 0 && car.item && car.itemAge > 1.4) this.aiUse(car);
    }
    this.updateStorms(dt);
  }
  collect(car, x = car.x, z = car.z) {
    if (!this.itemsEnabled) return false;
    if (car.respawn > 0 || car.jump || car.jumpHeight > 1 || car.pitTime > 0 || car.finished) return false;
    if (Math.hypot(car.x - x, car.z - z) > 12) {
      x = car.x;
      z = car.z;
    }
    const rare = !ITEMS[car.item || car.itemPending]?.rare && this.rareBoxes.find((b) => rareReady(b, this.race.time) && sweptDistance(x, z,
 car, b) < 3);
    if (rare) {
      if (car.id === 0) this.race.coach.complete(`item-${car.item || car.itemPending}`);
      rare.claimed = true;
      car.item = null;
      car.itemRoll = 1.1;
      car.itemPending = rollLegendary(this.random, car, this.race.standings().indexOf(car) + 1);
      car.itemActivation = { id: "mystery", life: 0.85, duration: 0.85 };
      this.race.world.burst(rare.x, rare.z, 28, 3, 1.3);
      this.pulses.push({ x: rare.x, z: rare.z, life: 0.55 });
      if (car.id === 0) {
        this.race.audio.fx("legendaryPickup");
        if (!this.race.finished) this.race.audio.say("legendary");
      }
      return true;
    }
    if (car.item || car.itemRoll > 0) return false;
    const box2 = this.boxes.find((b) => b.cooldown === 0 && sweptDistance(x, z, car, b) < 2.5);
    if (!box2) return false;
    box2.cooldown = 9;
    car.itemRoll = 0.8;
    car.itemPending = rollItem(this.random, car, this.race.standings().indexOf(car) + 1);
    car.itemActivation = { id: "mystery", life: 0.85, duration: 0.85 };
    this.race.world.burst(box2.x, box2.z, 12, 3, 0.8);
    if (car.id === 0) this.race.audio.fx("mystery");
    return true;
  }
  use(car) {
    if (!this.itemsEnabled) return false;
    const r = this.race, id2 = car.item;
    if (!ITEMS[id2] || !r.active || r.paused || r.countdown > 0 || car.finished || car.respawn > 0 || car.pitTime > 0 || car.jump) return false;
    const targets = id2 === "thunder" ? r.racers.filter((c) => c !== car && !c.finished && c.respawn <= 0 && c.total > car.total + 3e-3) : [];
    if (id2 === "thunder" && !targets.length) {
      if (car.id === 0) r.callbacks.message?.("THUNDERCALL · SAVE IT FOR RACERS AHEAD", 1.5);
      return false;
    }
    car.item = null;
    car.itemAge = 0;
    car.itemActivation = { id: id2, life: 1.1, duration: 1.1 };
    if (id2 === "nova") {
      car.novaTime = 5;
      car.overdrive = Math.max(car.overdrive, 5);
      car.shieldTime = Math.max(car.shieldTime, 5);
      car.surface = null;
      car.surfaceTime = 0;
      car.slowTime = 0;
      car.health = Math.min(car.maxHealth, car.health + car.maxHealth * 0.25);
    }
    if (id2 === "phoenix") {
      car.health = car.maxHealth;
      car.nitro = car.maxNitro;
      car.ammo = car.stats.maxAmmo;
      car.phoenixTime = 12;
      car.phoenixFlash = 1;
      car.surface = null;
      car.surfaceTime = 0;
      car.slowTime = 0;
    }
    if (id2 === "thunder") {
      this.storms.push({ owner: car, targets, warning: 1.25, flash: 0, struck: false });
      for (const target of targets) {
        target.stormWarning = 1.25;
        if (target.id === 0) {
          r.callbacks.message?.("LIGHTNING INCOMING · SHIELD UP!", 1.25);
          r.audio.fx("stormWarning");
        }
      }
    }
    if (id2 === "rockets") {
      car.volley += 3;
      car.volleyClock = 0;
    }
    if (id2 === "shield") {
      car.shieldTime = 8;
      car.surface = null;
      car.surfaceTime = 0;
      car.slowTime = 0;
    }
    if (id2 === "boost") {
      car.overdrive = Math.max(car.overdrive, 2);
      car.nitro = Math.min(car.maxNitro, car.nitro + 40);
    }
    if (id2 === "repair") car.health = Math.min(car.maxHealth, car.health + car.maxHealth * 0.45);
    if (id2 === "pulse") {
      this.pulses.push({ x: car.x, z: car.z, height: Math.max(0, car.jumpHeight || 0), life: 0.55 });
      for (const enemy of r.racers) if (enemy !== car && enemy.respawn <= 0 && !enemy.finished && enemy.jumpHeight < 1 && distance(enemy, car) < 16) {

        if (enemy.shieldTime <= 0) {
          r.damage(enemy, 18, car);
          enemy.slowTime = 1.2;
          enemy.speed *= 0.6;
        } else this.shieldHit(enemy);
      }
    }
    if (id2 === "mine") {
      const h = { id: `drop-${this.serial++}`, x: car.x - Math.sin(car.angle) * 4.8, z: car.z - Math.cos(car.angle) * 4.8, type: "mine", radius: 1.6,
 angle: car.angle, cooldown: 0, armed: 1, life: 25, owner: car, hits: /* @__PURE__ */ new Map() };
      h.lane = r.track.nearest(h.x, h.z).lateral;
      this.hazards.push(h);
      this.art?.addHazard(h);
      const drops = this.hazards.filter((h2) => h2.owner);
      if (drops.length > 8) drops[0].life = 0;
    }
    if (car.id === 0) {
      r.audio.fx(ITEMS[id2].rare ? id2 : id2 === "pulse" ? "shockwave" : id2 === "mine" ? "mineDrop" : "itemUse");
      r.callbacks.message?.((ITEMS[id2].rare ? "★ " : "") + ITEMS[id2].name + "!", 1.5);
      r.coach.complete(`item-${id2}`);
    }
    r.world.burst(car.x, car.z, 9, 3, 0.7, Math.max(0, car.jumpHeight || 0) + 1.2);
    return true;
  }
  updateStorms(dt) {
    for (const storm of this.storms) {
      if (storm.struck) {
        storm.flash -= dt;
        continue;
      }
      storm.warning = Math.max(0, storm.warning - dt);
      if (storm.warning > 0) continue;
      storm.struck = true;
      storm.flash = 0.6;
      for (const target of storm.targets) {
        if (target.finished || target.respawn > 0) continue;
        if (target.shieldTime > 0) {
          this.shieldHit(target);
          continue;
        }
        this.race.damage(target, Math.min(40, target.maxHealth * 0.28), storm.owner);
        if (target.shieldTime <= 0 && target.respawn <= 0) {
          target.slowTime = Math.max(target.slowTime, 2);
          target.speed *= 0.65;
        }
        this.race.world.burst(target.x, target.z, 15, 3, 1.1);
      }
      if (storm.owner.id === 0 || storm.targets.some((c) => c.id === 0)) {
        this.race.audio.fx("thunderStrike");
        this.race.world.shake = 0.7;
      }
    }
    this.storms = this.storms.filter((s) => !s.struck || s.flash > 0);
  }
  revive(car) {
    if (car.health > 0 || car.phoenixTime <= 0) return false;
    car.phoenixTime = 0;
    car.phoenixFlash = 1.5;
    car.health = car.maxHealth * 0.65;
    car.shieldTime = Math.max(car.shieldTime, 3);
    car.hitCooldown = 2;
    car.slowTime = 0;
    car.surface = null;
    car.surfaceTime = 0;
    this.race.world.burst(car.x, car.z, 30, 3, 1.5);
    this.pulses.push({ x: car.x, z: car.z, life: 0.55 });
    if (car.id === 0) {
      this.race.audio.fx("phoenixRise");
      if (!this.race.finished) this.race.audio.say("phoenix");
      this.race.callbacks.message?.("PHOENIX RISE! · BACK FROM THE BRINK", 2.5);
    }
    return true;
  }
  shieldHit(car) {
    if (this.race.time - (car.lastShieldFlash ?? -10) < 0.12) return;
    car.lastShieldFlash = this.race.time;
    if (car.id === 0 && this.race.time - (car.lastShieldSound ?? -10) > 0.5) {
      car.lastShieldSound = this.race.time;
      this.race.audio.fx("shield");
    }
    this.race.world.burst(car.x, car.z, 3, 3, 0.3);
  }
  aiUse(car) {
    const nearby = this.race.racers.filter((c) => c !== car && !c.finished && c.respawn <= 0);
    const ahead = nearby.some((c) => distance(car, c) < 30 && (c.x - car.x) * Math.sin(car.angle) + (c.z - car.z) * Math.cos(car.angle) > 4);
    const behind = nearby.some((c) => distance(car, c) < 25 && (c.x - car.x) * Math.sin(car.angle) + (c.z - car.z) * Math.cos(car.angle) < -3);
    const id2 = car.item;
    if (id2 === "nova" || id2 === "phoenix" || id2 === "thunder") {
      if (id2 === "nova" && car.speed > 10 || id2 === "phoenix" && (car.health < car.maxHealth * 0.85 || car.itemAge > 4) || id2 === "thunder") this.use(car);
      return;
    }
    if (id2 === "repair" && car.health < car.maxHealth * 0.75 || id2 === "rockets" && ahead || id2 === "pulse" && nearby.some((c) => distance(car,
 c) < 14) || id2 === "mine" && behind || id2 === "boost" && car.speed > 15 && car.assistBrake < 0.1 || id2 === "shield" && (nearby.some((c) => distance(car,
 c) < 20) || car.itemAge > 5) || car.itemAge > 13) this.use(car);
  }
  avoid(car, lane) {
    const r = this.race;
    const hazard = car.shieldTime > 0 ? null : this.hazards.find((h) => h.cooldown === 0 && h.life > 0 && h.armed === 0 && !ignoresHazard(car,
 h.type) && distance(car, h) < 23 && distance(car, h) > 5 && (h.x - car.x) * Math.sin(car.angle) + (h.z - car.z) * Math.cos(car.angle) > 2);
    if (!hazard) {
      if (!ITEMS[car.item || car.itemPending]?.rare) {
        const box2 = this.rareBoxes.find((b) => rareReady(b, r.time) && (b.t - car.t + 1) % 1 * r.track.length < Math.max(48, car.speed * 2));
        if (box2) return box2.lane;
      }
      return lane;
    }
    const side = hazard.lane >= 0 ? -1 : 1;
    return side * Math.min(r.track.width * 0.32, hazard.radius + 4);
  }
  contact(car, x, z) {
    if (car.respawn > 0 || car.finished || car.jump || car.jumpHeight > 1 || car.pitTime > 0 || car.hazardGrace > 0) return;
    if (Math.hypot(car.x - x, car.z - z) > 12) {
      x = car.x;
      z = car.z;
    }
    for (const h of this.hazards) {
      if (h.cooldown > 0 || h.armed > 0 || h.life <= 0 || sweptDistance(x, z, car, h) > h.radius + 0.85) continue;
      if (ignoresHazard(car, h.type)) {
        if (h.type === "mine") {
          h.cooldown = 12;
          if (h.owner) h.life = 0;
          this.race.world.burst(h.x, h.z, 6, 1, 0.6);
        }
        continue;
      }
      if (car.shieldTime > 0) {
        if (h.type === "mine") {
          h.cooldown = 12;
          if (h.owner) h.life = 0;
        }
        continue;
      }
      if (["oil", "ice", "sand"].includes(h.type)) {
        car.surface = h.type;
        car.surfaceTime = h.type === "oil" ? 0.65 : h.type === "ice" ? 0.5 : 0.18;
      }
      if ((h.hits.get(car.id) || 0) > this.race.time) continue;
      h.hits.set(car.id, this.race.time + 3);
      clearDrift(car);
      interruptClean(car, "HAZARD");
      if (h.type === "spikes") {
        this.race.damage(car, 14);
        car.speed *= 0.78;
        car.slowTime = 0.6;
      }
      if (h.type === "mine") {
        h.cooldown = 12;
        if (h.owner) h.life = 0;
        this.race.damage(car, 28, h.owner || null);
        car.speed *= 0.65;
        this.race.world.burst(h.x, h.z, 14, 1, 1.4);
      }
      if (h.type === "pit") {
        this.race.damage(car, 20);
        car.pitTime = 0.85;
        car.pitRecovery = { t: car.t, lane: h.lane >= 0 ? -this.race.track.width * 0.28 : this.race.track.width * 0.28 };
        car.speed = 0;
        car.vx = 0;
        car.vz = 0;
      }
      if (car.id === 0) {
        const slippery = h.type === "oil" || h.type === "ice";
        this.race.audio.fx(h.type === "mine" ? "explosion" : h.type === "pit" ? "pit" : h.type === "spikes" ? "crash" : "surface");
        this.race.callbacks.message?.(HAZARDS[h.type].name + "!", 1.3);
        this.race.coach.offer("hazard-" + h.type, HAZARDS[h.type].name, HAZARDS[h.type].description, slippery ? "S · BRAKE" : "A / D · STEER CLEAR",
 slippery ? "▰ BRAKE" : "◀ / ▶ STEER CLEAR", 2);
      }
      if (car.pitTime > 0 || car.respawn > 0) break;
    }
  }
  recoverPit(car, dt) {
    car.pitTime = Math.max(0, car.pitTime - dt);
    car.jumpHeight = -Math.sin((1 - car.pitTime / 0.85) * Math.PI) * 1.4;
    if (car.pitTime === 0) {
      const p = point(this.race.track, car.pitRecovery.t, car.pitRecovery.lane);
      car.x = p.x;
      car.z = p.z;
      car.angle = p.angle;
      car.jumpHeight = 0;
      car.speed = 5;
      resetSteering(car);
      car.vx = Math.sin(car.angle) * 5;
      car.vz = Math.cos(car.angle) * 5;
      car.hazardGrace = 2;
      car.hitCooldown = 1;
      car.pitRecovery = null;
      this.race.syncMesh(car, 0);
    }
  }
  render() {
    this.art?.update(this.race.time);
  }
}
class RaceCoach {
  constructor(save2) {
    this.save = save2;
    this.current = null;
    this.queue = [];
    this.seen = /* @__PURE__ */ new Set();
    this.clock = 0;
  }
  get enabled() {
    return this.save.settings.coach === "on" || this.save.settings.coach !== "off" && (this.save.races || 0) < 3;
  }
  offer(id2, title, body, key, touch, priority = 0) {
    if (!this.enabled || this.seen.has(id2)) return;
    this.seen.add(id2);
    const lesson = { id: id2, title, body, key, touch, priority, remaining: 7 };
    if (!this.current || priority > this.current.priority) {
      if (this.current) this.queue.unshift(this.current);
      this.current = lesson;
    } else this.queue.push(lesson);
  }
  complete(id2) {
    this.queue = this.queue.filter((l) => l.id !== id2);
    if (this.current?.id === id2) this.current = null;
  }
  update(dt, race2) {
    if (!this.enabled || race2.finished) {
      this.current = null;
      this.queue = [];
      return;
    }
    this.clock += dt;
    const p = race2.player, gap = race2.track.upcomingGap?.(p.t, 65);
    if (gap) this.offer("abyss-jump", "BROKEN ROAD AHEAD", `Line up with the amber arrows and carry ${gap.minSpeed * 6}+ KM/H over the lip. The ramp launches automatically. Keep your momentum; a slow approach falls short.`,
 "W · SHIFT", "▲ GAS · ϟ BOOST", 4);
    if (p.jump?.kind === "gap") this.complete("abyss-jump");
    if (this.clock < 1) this.offer("drive", "LET’S MAKE SOME NOISE", "Hold gas. Tap a direction for a small turn; hold it to drift.", "W + A / D",
 "▲ + ◀ / ▶");
    if (p.speed > 8) this.complete("drive");
    if (this.clock > 5 && p.speed > 12 && p.nitro > 30) this.offer("nitro", "SAVE IT FOR THE STRAIGHT", "Hold boost while accelerating. Release before a tight corner.",
 "SHIFT", "ϟ NITRO");
    if (p.boosting) this.complete("nitro");
    if (this.clock > 12 && p.ammo > 0 && race2.racers.some((c) => c !== p && Math.hypot(c.x - p.x, c.z - p.z) < 28)) this.offer("rocket", getVehicle(p.vehicleId).weapon.name,
 getVehicle(p.vehicleId).weapon.description + " Orange pickups reload.", "SPACE", "➤ FIRE");
    if (p.driftTier > 0) this.offer("drift", "CASH OUT YOUR SLIDE", "Release steering (and X if held) to launch your drift boost.", "RELEASE A / D",
 "RELEASE ◀ / ▶", 1);
    if (p.driftBoost > 0) this.complete("drift");
    if (this.clock > 18 && p.turnSteps > 2) this.offer("extend-drift", "A LITTLE MORE SIDEWAYS", "Steering already drifts. Hold the slide button only when you want to extend it after releasing steering.",
 "X", "HOLD");
    if (race2.keys.has("KeyX")) this.complete("extend-drift");
    if (p.wrongWayTime > 0.7 || p.stuckTime > 0.3) this.offer("reset", "NEED A HAND?", "Reset onto the road, facing the right way.", "R", "RESET",
 3);
    if (this.clock > 25) this.offer("pause", "YOUR PIT CREW IS ALWAYS HERE", "Pause for controls, settings or a restart. Coach runs for your first three finishes.",
 "ESC / P", "Ⅱ PAUSE");
    if (this.current) {
      this.current.remaining -= dt;
      if (this.current.remaining <= 0) this.current = null;
    }
    if (!this.current) this.current = this.queue.shift() || null;
  }
}
const intro$1 = { "priority": 10, "cooldown": 0, "lines": ["Engines ready. Let's make some noise!", "Welcome to the grid. Buckle up!"] };
const go = { "priority": 10, "cooldown": 0, "lines": ["Green light! Let it rip!", "And we're off!"] };
const lap = { "priority": 8, "cooldown": 20, "lines": ["Lap two. This one's heating up!", "One down. Keep that engine singing!"] };
const finalLap = { "priority": 9, "cooldown": 30, "lines": ["Final lap! Leave it all on the track!", "Last lap. Make this one count!"] };
const win = { "priority": 12, "cooldown": 0, "lines": ["First place! What a ride!", "Checkered flag! You nailed it!"] };
const finish$1 = { "priority": 12, "cooldown": 0, "lines": ["That's the race! Payday!", "Across the line! Cash in, gear up."] };
const lead = { "priority": 6, "cooldown": 26, "lines": ["You've taken the lead! Keep it together!", "First place! Now make them chase you!",
 "Out in front! Beautiful move!"] };
const lostLead = { "priority": 5, "cooldown": 30, "lines": ["They've snatched the lead! Stay on them!", "You've got company. Take that lead back!"] };
const pass = { "priority": 4, "cooldown": 22, "lines": ["That's a clean pass!", "Another one in the rearview!", "Right through the gap! Nice driving!"] };
const hit = { "priority": 4, "cooldown": 24, "lines": ["Oh, that's a direct hit!", "That's going to leave a mark!", "Right on target!"] };
const wreck = { "priority": 9, "cooldown": 18, "lines": ["Ouch! Shake it off. You're still in this!", "That's a wreck! We'll get you rolling!"] };
const rivalWreck = { "priority": 6, "cooldown": 24, "lines": ["One rival down! Keep moving!", "Boom! That's one way to get past!"] };
const armor = { "priority": 6, "cooldown": 40, "lines": ["You're running on fumes and hope. Find a repair!", "Armor's looking rough. Grab some repairs!"] };
const drift = { "priority": 3, "cooldown": 32, "lines": ["Oh, sweet slide!", "Sideways, and still flying!", "Now that's how you take a corner!"] };
const slingshot = { "priority": 4, "cooldown": 30, "lines": ["Slingshot! See you later!", "Out of the slipstream, and gone!"] };
const jump = { "priority": 4, "cooldown": 35, "lines": ["We've got liftoff!", "Taking the scenic route. Through the air!"] };
const legendary = { "priority": 6, "cooldown": 35, "lines": ["Oh, you struck gold! This could change everything!", "Legendary gear! Now we're talking!"] };
const phoenix = { "priority": 8, "cooldown": 25, "lines": ["Back from the brink! Unbelievable!", "Still alive! That Phoenix just saved your race!"] };
const battle = { "priority": 2, "cooldown": 36, "lines": ["They're trading paint out there!", "This is turning into a proper brawl!", "Nobody's giving an inch!"] };
const leading = { "priority": 2, "cooldown": 42, "lines": ["Clear track ahead. Bring it home!", "Setting the pace. Keep it smooth!"] };
const chase = { "priority": 2, "cooldown": 42, "lines": ["Still plenty of fight left. Reel them in!", "Stay in the hunt. One good move changes everything!"] };
const close = { "priority": 7, "cooldown": 45, "lines": ["It's going down to the wire!", "The finish is right there! Give it everything!"] };
const lines = {
  intro: intro$1,
  go,
  lap,
  finalLap,
  win,
  finish: finish$1,
  lead,
  lostLead,
  pass,
  hit,
  wreck,
  rivalWreck,
  armor,
  drift,
  slingshot,
  jump,
  legendary,
  phoenix,
  battle,
  leading,
  chase,
  close
};
const file$3 = "audio/announcer-c96b13e15ba7.mp3";
const clips$3 = { "intro": [{ "id": "intro-0", "text": "Engines ready. Let's make some noise!", "offset": 0, "duration": 2.304 }, { "id": "intro-1",
 "text": "Welcome to the grid. Buckle up!", "offset": 2.504, "duration": 1.8986666666666667 }], "go": [{ "id": "go-0", "text": "Green light! Let it rip!",
 "offset": 4.602666666666667, "duration": 1.3653333333333333 }, { "id": "go-1", "text": "And we're off!", "offset": 6.168, "duration": 0.896 }],
 "lap": [{ "id": "lap-0", "text": "Lap two. This one's heating up!", "offset": 7.264, "duration": 1.7706666666666666 }, { "id": "lap-1", "text": "One down. Keep that engine singing!",
 "offset": 9.234666666666667, "duration": 1.9413333333333334 }], "finalLap": [{ "id": "finalLap-0", "text": "Final lap! Leave it all on the track!",
 "offset": 11.376, "duration": 2.1973333333333334 }, { "id": "finalLap-1", "text": "Last lap. Make this one count!", "offset": 13.773333333333333,
 "duration": 1.9733333333333334 }], "win": [{ "id": "win-0", "text": "First place! What a ride!", "offset": 15.946666666666667, "duration": 1.5573333333333332 },
 { "id": "win-1", "text": "Checkered flag! You nailed it!", "offset": 17.704, "duration": 1.5235416666666666 }], "finish": [{ "id": "finish-0",
 "text": "That's the race! Payday!", "offset": 19.427541666666666, "duration": 1.3605 }, { "id": "finish-1", "text": "Across the line! Cash in, gear up.",
 "offset": 20.988041666666668, "duration": 2.083875 }], "lead": [{ "id": "lead-0", "text": "You've taken the lead! Keep it together!", "offset": 23.271916666666666,
 "duration": 2.1333333333333333 }, { "id": "lead-1", "text": "First place! Now make them chase you!", "offset": 25.60525, "duration": 2.026666666666667 },
 { "id": "lead-2", "text": "Out in front! Beautiful move!", "offset": 27.831916666666668, "duration": 1.8529166666666668 }], "lostLead": [{ "id": "lostLead-0",
 "text": "They've snatched the lead! Stay on them!", "offset": 29.884833333333333, "duration": 2.106333333333333 }, { "id": "lostLead-1", "text": "You've got company. Take that lead back!",
 "offset": 32.19116666666667, "duration": 2.1973333333333334 }], "pass": [{ "id": "pass-0", "text": "That's a clean pass!", "offset": 34.5885,
 "duration": 1.1733333333333333 }, { "id": "pass-1", "text": "Another one in the rearview!", "offset": 35.96183333333333, "duration": 1.5081666666666667 },
 { "id": "pass-2", "text": "Right through the gap! Nice driving!", "offset": 37.67, "duration": 2.048 }], "hit": [{ "id": "hit-0", "text": "Oh, that's a direct hit!",
 "offset": 39.918, "duration": 1.380125 }, { "id": "hit-1", "text": "That's going to leave a mark!", "offset": 41.498125, "duration": 1.4933333333333334 },
 { "id": "hit-2", "text": "Right on target!", "offset": 43.19145833333334, "duration": 1.164125 }], "wreck": [{ "id": "wreck-0", "text": "Ouch! Shake it off. You're still in this!",
 "offset": 44.55558333333333, "duration": 1.9750833333333333 }, { "id": "wreck-1", "text": "That's a wreck! We'll get you rolling!", "offset": 46.730666666666664,
 "duration": 1.7066666666666668 }], "rivalWreck": [{ "id": "rivalWreck-0", "text": "One rival down! Keep moving!", "offset": 48.63733333333333,
 "duration": 1.856 }, { "id": "rivalWreck-1", "text": "Boom! That's one way to get past!", "offset": 50.693333333333335, "duration": 1.8773333333333333 }],
 "armor": [{ "id": "armor-0", "text": "You're running on fumes and hope. Find a repair!", "offset": 52.77066666666666, "duration": 2.7946666666666666 },
 { "id": "armor-1", "text": "Armor's looking rough. Grab some repairs!", "offset": 55.76533333333333, "duration": 2.56 }], "drift": [{ "id": "drift-0",
 "text": "Oh, sweet slide!", "offset": 58.525333333333336, "duration": 1.1012083333333333 }, { "id": "drift-1", "text": "Sideways, and still flying!",
 "offset": 59.826541666666664, "duration": 1.6426666666666667 }, { "id": "drift-2", "text": "Now that's how you take a corner!", "offset": 61.66920833333333,
 "duration": 1.728 }], "slingshot": [{ "id": "slingshot-0", "text": "Slingshot! See you later!", "offset": 63.597208333333334, "duration": 1.5185 },
 { "id": "slingshot-1", "text": "Out of the slipstream, and gone!", "offset": 65.31570833333333, "duration": 1.5984166666666666 }], "jump": [{
 "id": "jump-0", "text": "We've got liftoff!", "offset": 67.114125, "duration": 1.088 }, { "id": "jump-1", "text": "Taking the scenic route. Through the air!",
 "offset": 68.402125, "duration": 2.24 }], "legendary": [{ "id": "legendary-0", "text": "Oh, you struck gold! This could change everything!",
 "offset": 70.842125, "duration": 2.8077916666666667 }, { "id": "legendary-1", "text": "Legendary gear! Now we're talking!", "offset": 73.84991666666667,
 "duration": 1.984 }], "phoenix": [{ "id": "phoenix-0", "text": "Back from the brink! Unbelievable!", "offset": 76.03391666666667, "duration": 1.8773333333333333 },
 { "id": "phoenix-1", "text": "Still alive! That Phoenix just saved your race!", "offset": 78.11125, "duration": 2.6026666666666665 }], "battle": [{
 "id": "battle-0", "text": "They're trading paint out there!", "offset": 80.91391666666667, "duration": 1.5786666666666667 }, { "id": "battle-1",
 "text": "This is turning into a proper brawl!", "offset": 82.69258333333333, "duration": 1.9626666666666666 }, { "id": "battle-2", "text": "Nobody's giving an inch!",
 "offset": 84.85525, "duration": 1.4506666666666668 }], "leading": [{ "id": "leading-0", "text": "Clear track ahead. Bring it home!", "offset": 86.50591666666666,
 "duration": 1.9120833333333334 }, { "id": "leading-1", "text": "Setting the pace. Keep it smooth!", "offset": 88.618, "duration": 1.92 }], "chase": [{
 "id": "chase-0", "text": "Still plenty of fight left. Reel them in!", "offset": 90.738, "duration": 2.453333333333333 }, { "id": "chase-1",
 "text": "Stay in the hunt. One good move changes everything!", "offset": 93.39133333333334, "duration": 3.050666666666667 }], "close": [{ "id": "close-0",
 "text": "It's going down to the wire!", "offset": 96.642, "duration": 1.6 }, { "id": "close-1", "text": "The finish is right there! Give it everything!",
 "offset": 98.442, "duration": 2.3466666666666667 }] };
const cues = {
  file: file$3,
  clips: clips$3
};
const ANNOUNCER_ASSET = cues.file;
class AnnouncerDirector {
  constructor(play, { now = () => performance.now() / 1e3, random = Math.random } = {}) {
    this.play = play;
    this.now = now;
    this.random = random;
    this.pending = [];
    this.current = null;
    this.lastPlayed = /* @__PURE__ */ new Map();
    this.lastVariant = /* @__PURE__ */ new Map();
    this.nextAt = 0;
    this.groups = { ...lines };
    this.clips = { ...cues.clips };
  }
  register(groups, clips2) {
    Object.assign(this.groups, groups);
    Object.assign(this.clips, clips2);
  }
  offer(event, { valid: valid2 = () => true, onEnd } = {}) {
    const group = this.groups[event], now = this.now();
    if (!group || !valid2() || now - (this.lastPlayed.get(event) ?? -Infinity) < group.cooldown) return false;
    if (this.current?.event === event || this.pending.some((c) => c.event === event)) return false;
    const priority = group.priority;
    if (priority >= 9) {
      this.pending = this.pending.filter((c) => c.priority >= priority && event !== "go" && priority !== 12);
      if (this.current && (priority > this.current.priority || event === "go" || priority === 12)) this.stop();
    }
    this.pending.push({ event, priority, valid: valid2, onEnd, expires: now + (event === "intro" ? 2 : event === "go" ? 1.5 : priority >= 8 ? 5 : 3) });
    this.pending.sort((a, b) => b.priority - a.priority);
    this.pending.length = Math.min(3, this.pending.length);
    this.update();
    return true;
  }
  update() {
    const now = this.now();
    this.pending = this.pending.filter((c) => c.expires > now && c.valid());
    if (this.current) return;
    const candidate = this.pending.find((c) => c.priority >= 8 || now >= this.nextAt);
    if (!candidate) return;
    const { event } = candidate, variants = this.clips[event];
    const choices = variants.filter((c) => c.id !== this.lastVariant.get(event));
    const clip = choices[Math.min(choices.length - 1, Math.floor(this.random() * choices.length))] || variants[0];
    const current = { ...candidate, clip };
    this.current = current;
    const stop = this.play(clip, () => {
      if (this.current === current) {
        this.current = null;
        candidate.onEnd?.();
      }
    });
    if (!stop) {
      this.current = null;
      return;
    }
    current.stop = stop;
    this.pending.splice(this.pending.indexOf(candidate), 1);
    this.lastPlayed.set(event, now);
    this.lastVariant.set(event, clip.id);
    this.nextAt = now + clip.duration + 10 + this.random() * 5;
  }
  stop() {
    const current = this.current;
    this.current = null;
    current?.stop?.();
  }
  cancel(predicate) {
    this.pending = this.pending.filter((c) => !predicate(c.event));
    if (this.current && predicate(this.current.event)) this.stop();
  }
  clear({ reset = false, keepFinish = false } = {}) {
    this.pending.length = 0;
    if (!keepFinish || this.current?.priority !== 12) this.stop();
    if (reset) {
      this.nextAt = 0;
      this.lastPlayed.clear();
    }
  }
}
class RaceCommentary {
  constructor(race2) {
    this.race = race2;
    this.clock = 0;
    this.position = 0;
    this.candidate = 0;
    this.held = 0;
    this.nextAtmosphere = 22;
    this.closeCalled = false;
  }
  update(dt) {
    const r = this.race, p = r.player;
    if (r.finished || r.countdown > 0 || r.paused) return;
    this.clock += dt;
    if (this.clock < 0.5) return;
    const elapsed = this.clock;
    this.clock = 0;
    const position = r.standings().indexOf(p) + 1;
    if (!this.position || r.time < 5) {
      this.position = position;
      this.candidate = position;
      this.held = 0;
    } else if (position !== this.candidate) {
      this.candidate = position;
      this.held = 0;
    } else {
      this.held += elapsed;
      if (this.held >= 1 && position !== this.position) {
        const previous = this.position;
        this.position = position;
        if (p.respawn <= 0 && p.speed > 8) {
          const event = position === 1 ? "lead" : previous === 1 ? "lostLead" : position < previous ? "pass" : null;
          const characterSpoke = r.personality?.positionChanged(previous, position);
          if (event && !characterSpoke) r.audio.say(event, { valid: () => !r.finished && p.respawn <= 0 && r.standings().indexOf(p) + 1 === position });
        }
      }
    }
    if (p.respawn > 0 || p.speed < 9) return;
    const battle2 = r.racers.some((c) => c !== p && !c.finished && c.respawn <= 0 && Math.abs(c.total - p.total) * r.track.length < 24);
    if (!this.closeCalled && p.total > 2.8 && battle2) {
      this.closeCalled = true;
      r.audio.say("close", { valid: () => !r.finished });
    }
    if (r.racers.length > 1 && r.time >= this.nextAtmosphere) {
      this.nextAtmosphere = r.time + 26;
      r.audio.say(p.health < p.maxHealth * 0.28 ? "armor" : battle2 ? "battle" : position === 1 ? "leading" : "chase", {
        valid: () => !r.finished && p.respawn <= 0 && p.speed > 9 && r.standings().indexOf(p) + 1 === position
      });
    }
  }
}
const roxy$1 = { "voices": { "af_heart": 1 }, "language": "en-us", "speed": 1.04, "events": { "pass": ["Mind the dust, sweetheart!", "That gap had my name on it."],
 "lead": ["Clear road. Let's make a mess!", "Now that's my kind of view."], "hurt": ["Hey! I just polished that!", "Still rolling. Still trouble."],
 "comeback": ["Miss me? I'm back!", "Told you I wasn't done."], "jump": ["Road's optional!", "Who needs a bridge?"], "win": ["That's how we do it in the dunes!",
 "Dust queen for a day. Drinks on me!"], "finish": ["Got paid. Got dusty. Good race.", "We'll get them next time. After a tune-up."], "reply": ["Save the talk. Catch the dust.",
 "Big words. Let's see your corners."] } };
const kira$1 = { "voices": { "bf_emma": 1 }, "language": "en-gb", "speed": 0.97, "events": { "pass": ["Thank you for the opening.", "A little precision goes a long way."],
 "lead": ["Out front. Keep it tidy.", "Lovely. Now hold that line."], "hurt": ["A scratch. Nothing more.", "Breathe. Find the next apex."], "comeback": ["Patience. Then the perfect pass.",
 "There. Back where we belong."], "jump": ["A calculated little detour.", "Landing zone acquired."], "win": ["Cool head. Clean finish.", "That was rather satisfying."],
 "finish": ["Useful data. Next time, faster.", "A few adjustments. Then we try again."], "reply": ["I'll let the lap time answer that.", "Less talking. More traction."] } };
const moss$1 = { "voices": { "am_puck": 1 }, "language": "en-us", "speed": 1.04, "events": { "pass": ["Coming through! Mind the leaves!", "You've just been outgrown!"],
 "lead": ["Look at us growing places!", "Clear skies and open road!"], "hurt": ["Ow! Watch the foliage!", "Still got all my roots. Mostly."],
 "comeback": ["You can't keep a good weed down!", "Back from the compost pile!"], "jump": ["I'm a flying houseplant!", "Photosynthesis at altitude!"],
 "win": ["Victory! Somebody water me!", "Top of the food chain, baby!"], "finish": ["Not bad for a shrub with pedals.", "A little fertilizer and we'll be flying."],
 "reply": ["Careful. I bite back.", "That's a lot of noise for future compost."] } };
const cinder$1 = { "voices": { "am_fenrir": 0.7, "am_michael": 0.3 }, "language": "en-us", "speed": 0.94, "events": { "pass": ["Make room. Coming in hot.",
 "Just warming up."], "lead": ["There's the heat I was looking for.", "Open road. Stoke the fire."], "hurt": ["You'll need more than that.",
 "Still burning. Keep driving."], "comeback": ["Thought the fire was out?", "Embers don't stay quiet for long."], "jump": ["Heavy metal. Briefly airborne.",
 "Coming down with some heat."], "win": ["Forged in fire. Finished in first.", "That'll keep the furnace fed."], "finish": ["Good scrap. Time to rebuild.",
 "Back to the forge. We've got work to do."], "reply": ["Save your breath. You'll need it.", "Let's see how you handle the heat."] } };
const jett$1 = { "voices": { "bm_george": 1 }, "language": "en-gb", "speed": 1.03, "events": { "pass": ["Fast lane. My lane.", "Blink, and I'm gone."],
 "lead": ["The skyline looks better from here.", "City lights. Clear track. Perfect."], "hurt": ["Rude. That paint was custom.", "Little dent. Big comeback pending."],
 "comeback": ["The encore starts now.", "Did you really think I'd missed the party?"], "jump": ["Taking the express route.", "A little air. A lot of style."],
 "win": ["The night is ours. Again.", "That's a finish worth staying up for."], "finish": ["One more tune-up. One more night.", "Still got style. Now let's buy some speed."],
 "reply": ["Your headlights look great in my mirror.", "Keep up. The party's moving."] } };
const sable$1 = { "voices": { "af_bella": 1 }, "language": "en-us", "speed": 1.02, "events": { "taunt": ["Still got sand in your gears, hotshot?",
 "This desert knows my name. What was yours again?"] } };
const kelvin$1 = { "voices": { "bm_lewis": 1 }, "language": "en-gb", "speed": 0.98, "events": { "taunt": ["You're fighting the corners. Let them come to you.",
 "Precision, challenger. Try it sometime."] } };
const bloomfang$1 = { "voices": { "am_santa": 1 }, "language": "en-us", "speed": 1.03, "events": { "taunt": ["Keep up, little seedling!", "The canopy has room for one king!"] } };
const brimstone$1 = { "voices": { "am_eric": 1 }, "language": "en-us", "speed": 0.93, "events": { "taunt": ["I can hear your engine worrying.",
 "Getting warm back there?"] } };
const vesper$1 = { "voices": { "bf_lily": 1 }, "language": "en-gb", "speed": 1, "events": { "taunt": ["Nice lights. Shame about the pace.", "The city's watching. Give them a race."] } };
const dusty = { "voices": { "am_adam": 1 }, "language": "en-us", "speed": 1, "events": { "taunt": ["Plenty of track. Still no room for you!",
 "That's my racing line, rookie!"] } };
const viper = { "voices": { "af_nicole": 1 }, "language": "en-us", "speed": 1.05, "events": { "taunt": ["Watch your mirrors. I'm always there.",
 "Leave a gap, and I'll take it."] } };
const roadkill = { "voices": { "am_liam": 1 }, "language": "en-us", "speed": 1.03, "events": { "taunt": ["That all you got? Let's hear that engine!",
 "We doing laps or taking a sightseeing trip?"] } };
const radioLines = {
  roxy: roxy$1,
  kira: kira$1,
  moss: moss$1,
  cinder: cinder$1,
  jett: jett$1,
  sable: sable$1,
  kelvin: kelvin$1,
  bloomfang: bloomfang$1,
  brimstone: brimstone$1,
  vesper: vesper$1,
  dusty,
  viper,
  roadkill
};
const file$2 = "audio/race-radio-b6a202968489.mp3";
const clips$2 = /* @__PURE__ */ JSON.parse(`{"roxy.pass.0":{"text":"Mind the dust, sweetheart!","offset":0,"duration":1.523375},"roxy.pass.1":{"text":"That gap had my name on it.","offset":1.723375,"duration":1.49625},"roxy.lead.0":{"text":"Clear road. Let's make a mess!","offset":3.419625,"duration":1.7493333333333334},"roxy.lead.1":{"text":"Now that's my kind of view.","offset":5.3689583333333335,"duration":1.5013333333333334},"roxy.hurt.0":{"text":"Hey! I just polished that!","offset":7.070291666666667,"duration":1.5146666666666666},"roxy.hurt.1":{"text":"Still rolling. Still trouble.","offset":8.784958333333334,"duration":1.7493333333333334},"roxy.comeback.0":{"text":"Miss me? I'm back!","offset":10.734291666666667,"duration":1.2650416666666666},"roxy.comeback.1":{"text":"Told you I wasn't done.","offset":12.199333333333334,"duration":1.2618333333333334},"roxy.jump.0":{"text":"Road's optional!","offset":13.661166666666666,"duration":1.0877916666666667},"roxy.jump.1":{"text":"Who needs a bridge?","offset":14.948958333333334,"duration":1.088},"roxy.win.0":{"text":"That's how we do it in the dunes!","offset":16.236958333333334,"duration":1.53325},"roxy.win.1":{"text":"Dust queen for a day. Drinks on me!","offset":17.970208333333332,"duration":2.1546666666666665},"roxy.finish.0":{"text":"Got paid. Got dusty. Good race.","offset":20.324875,"duration":2.0906666666666665},"roxy.finish.1":{"text":"We'll get them next time. After a tune-up.","offset":22.615541666666665,"duration":${
""}2.2613333333333334},"roxy.reply.0":{"text":"Save the talk. Catch the dust.","offset":25.076875,"duration":1.8133333333333332},"roxy.reply.1":{"text":"Big words. Let's see your corners.","offset":27.090208333333333,"duration":1.801375},"kira.pass.0":{"text":"Thank you for the opening.","offset":29.091583333333332,"duration":1.5573333333333332},"kira.pass.1":{"text":"A little precision goes a long way.","offset":30.848916666666668,"duration":2.112},"kira.lead.0":{"text":"Out front. Keep it tidy.","offset":33.160916666666665,"duration":1.664},"kira.lead.1":{"text":"Lovely. Now hold that line.","offset":35.02491666666667,"duration":1.8346666666666667},"kira.hurt.0":{"text":"A scratch. Nothing more.","offset":37.059583333333336,"duration":1.5573333333333332},"kira.hurt.1":{"text":"Breathe. Find the next apex.","offset":38.816916666666664,"duration":1.8773333333333333},"kira.comeback.0":{"text":"Patience. Then the perfect pass.","offset":40.89425,"duration":1.8986666666666667},"kira.comeback.1":{"text":"There. Back where we belong.","offset":42.992916666666666,"duration":1.5573333333333332},"kira.jump.0":{"text":"A calculated little detour.","offset":44.75025,"duration":1.8773333333333333},"kira.jump.1":{"text":"Landing zone acquired.","offset":46.82758333333334,"duration":1.5786666666666667},"kira.win.0":{"text":"Cool head. Clean finish.","offset":48.60625,"duration":1.5786666666666667},"kira.win.1":{"text":"That was rather satisfying.","offset":50.38491666666667,"duration":1.8${
""}133333333333332},"kira.finish.0":{"text":"Useful data. Next time, faster.","offset":52.39825,"duration":2.3253333333333335},"kira.finish.1":{"text":"A few adjustments. Then we try again.","offset":54.92358333333333,"duration":2.24},"kira.reply.0":{"text":"I'll let the lap time answer that.","offset":57.36358333333333,"duration":2.0693333333333332},"kira.reply.1":{"text":"Less talking. More traction.","offset":59.63291666666667,"duration":1.7066666666666668},"moss.pass.0":{"text":"Coming through! Mind the leaves!","offset":61.53958333333333,"duration":1.5195},"moss.pass.1":{"text":"You've just been outgrown!","offset":63.259083333333336,"duration":1.3013333333333332},"moss.lead.0":{"text":"Look at us growing places!","offset":64.76041666666667,"duration":1.4938333333333333},"moss.lead.1":{"text":"Clear skies and open road!","offset":66.45425,"duration":1.56575},"moss.hurt.0":{"text":"Ow! Watch the foliage!","offset":68.22,"duration":1.2373333333333334},"moss.hurt.1":{"text":"Still got all my roots. Mostly.","offset":69.65733333333333,"duration":1.9158333333333333},"moss.comeback.0":{"text":"You can't keep a good weed down!","offset":71.77316666666667,"duration":1.5930833333333334},"moss.comeback.1":{"text":"Back from the compost pile!","offset":73.56625,"duration":1.4655},"moss.jump.0":{"text":"I'm a flying houseplant!","offset":75.23175,"duration":1.3226666666666667},"moss.jump.1":{"text":"Photosynthesis at altitude!","offset":76.75441666666667,"duration":1.667916666666666${
""}7},"moss.win.0":{"text":"Victory! Somebody water me!","offset":78.62233333333333,"duration":1.5140833333333332},"moss.win.1":{"text":"Top of the food chain, baby!","offset":80.33641666666666,"duration":1.539125},"moss.finish.0":{"text":"Not bad for a shrub with pedals.","offset":82.07554166666667,"duration":1.7122083333333333},"moss.finish.1":{"text":"A little fertilizer and we'll be flying.","offset":83.98775,"duration":2.1852916666666666},"moss.reply.0":{"text":"Careful. I bite back.","offset":86.37304166666667,"duration":1.1733333333333333},"moss.reply.1":{"text":"That's a lot of noise for future compost.","offset":87.746375,"duration":2.2613333333333334},"cinder.pass.0":{"text":"Make room. Coming in hot.","offset":90.20770833333333,"duration":1.5786666666666667},"cinder.pass.1":{"text":"Just warming up.","offset":91.986375,"duration":1.1093333333333333},"cinder.lead.0":{"text":"There's the heat I was looking for.","offset":93.29570833333334,"duration":1.792},"cinder.lead.1":{"text":"Open road. Stoke the fire.","offset":95.28770833333333,"duration":1.8133333333333332},"cinder.hurt.0":{"text":"You'll need more than that.","offset":97.30104166666666,"duration":1.28},"cinder.hurt.1":{"text":"Still burning. Keep driving.","offset":98.78104166666667,"duration":1.6853333333333333},"cinder.comeback.0":{"text":"Thought the fire was out?","offset":100.666375,"duration":1.28},"cinder.comeback.1":{"text":"Embers don't stay quiet for long.","offset":102.146375,"duration":1.87733333${
""}33333333},"cinder.jump.0":{"text":"Heavy metal. Briefly airborne.","offset":104.22370833333333,"duration":1.8773333333333333},"cinder.jump.1":{"text":"Coming down with some heat.","offset":106.30104166666666,"duration":1.472},"cinder.win.0":{"text":"Forged in fire. Finished in first.","offset":107.97304166666666,"duration":2.2186666666666666},"cinder.win.1":{"text":"That'll keep the furnace fed.","offset":110.39170833333333,"duration":1.5573333333333332},"cinder.finish.0":{"text":"Good scrap. Time to rebuild.","offset":112.14904166666666,"duration":1.7493333333333334},"cinder.finish.1":{"text":"Back to the forge. We've got work to do.","offset":114.098375,"duration":2.2826666666666666},"cinder.reply.0":{"text":"Save your breath. You'll need it.","offset":116.58104166666666,"duration":1.5573333333333332},"cinder.reply.1":{"text":"Let's see how you handle the heat.","offset":118.338375,"duration":1.6853333333333333},"jett.pass.0":{"text":"Fast lane. My lane.","offset":120.22370833333333,"duration":1.8346666666666667},"jett.pass.1":{"text":"Blink, and I'm gone.","offset":122.258375,"duration":1.6213333333333333},"jett.lead.0":{"text":"The skyline looks better from here.","offset":124.07970833333333,"duration":2.368},"jett.lead.1":{"text":"City lights. Clear track. Perfect.","offset":126.64770833333333,"duration":2.624},"jett.hurt.0":{"text":"Rude. That paint was custom.","offset":129.47170833333334,"duration":1.9413333333333334},"jett.hurt.1":{"text":"Little dent. Big comebac${
""}k pending.","offset":131.61304166666667,"duration":2.3466666666666667},"jett.comeback.0":{"text":"The encore starts now.","offset":134.15970833333333,"duration":1.7493333333333334},"jett.comeback.1":{"text":"Did you really think I'd missed the party?","offset":136.10904166666666,"duration":2.6453333333333333},"jett.jump.0":{"text":"Taking the express route.","offset":138.954375,"duration":1.664},"jett.jump.1":{"text":"A little air. A lot of style.","offset":140.818375,"duration":2.0906666666666665},"jett.win.0":{"text":"The night is ours. Again.","offset":143.10904166666666,"duration":2.1546666666666665},"jett.win.1":{"text":"That's a finish worth staying up for.","offset":145.46370833333333,"duration":2.3466666666666667},"jett.finish.0":{"text":"One more tune-up. One more night.","offset":148.010375,"duration":2.4106666666666667},"jett.finish.1":{"text":"Still got style. Now let's buy some speed.","offset":150.62104166666666,"duration":2.965333333333333},"jett.reply.0":{"text":"Your headlights look great in my mirror.","offset":153.786375,"duration":2.6026666666666665},"jett.reply.1":{"text":"Keep up. The party's moving.","offset":156.58904166666667,"duration":2.005333333333333},"sable.taunt.0":{"text":"Still got sand in your gears, hotshot?","offset":158.794375,"duration":2.176},"sable.taunt.1":{"text":"This desert knows my name. What was yours again?","offset":161.170375,"duration":2.88},"kelvin.taunt.0":{"text":"You're fighting the corners. Let them come to you.","offs${
""}et":164.250375,"duration":2.88},"kelvin.taunt.1":{"text":"Precision, challenger. Try it sometime.","offset":167.330375,"duration":2.688},"bloomfang.taunt.0":{"text":"Keep up, little seedling!","offset":170.218375,"duration":1.4933333333333334},"bloomfang.taunt.1":{"text":"The canopy has room for one king!","offset":171.91170833333334,"duration":2.304},"brimstone.taunt.0":{"text":"I can hear your engine worrying.","offset":174.41570833333333,"duration":1.9145},"brimstone.taunt.1":{"text":"Getting warm back there?","offset":176.53020833333332,"duration":1.564125},"vesper.taunt.0":{"text":"Nice lights. Shame about the pace.","offset":178.29433333333333,"duration":2.0906666666666665},"vesper.taunt.1":{"text":"The city's watching. Give them a race.","offset":180.585,"duration":2.3893333333333335},"dusty.taunt.0":{"text":"Plenty of track. Still no room for you!","offset":183.17433333333332,"duration":2.1333333333333333},"dusty.taunt.1":{"text":"That's my racing line, rookie!","offset":185.50766666666667,"duration":1.6853333333333333},"viper.taunt.0":{"text":"Watch your mirrors. I'm always there.","offset":187.393,"duration":2.9226666666666667},"viper.taunt.1":{"text":"Leave a gap, and I'll take it.","offset":190.51566666666668,"duration":2.1535416666666665},"roadkill.taunt.0":{"text":"That all you got? Let's hear that engine!","offset":192.86920833333335,"duration":2.0929166666666665},"roadkill.taunt.1":{"text":"We doing laps or taking a sightseeing trip?","offset":195.162125,"d${
""}uration":2.453333333333333}}`);
const radioCues = {
  file: file$2,
  clips: clips$2
};
const RADIO_ASSET = radioCues.file;
function radioBank() {
  const groups = {}, clips2 = {}, priorities = { pass: 4, lead: 6, hurt: 5, comeback: 6, jump: 4, win: 12, finish: 12, taunt: 3, reply: 8 };
  for (const [actor, cast] of Object.entries(radioLines)) for (const [event, variants] of Object.entries(cast.events)) {
    const key = `radio:${actor}:${event}`;
    groups[key] = { priority: priorities[event], cooldown: event === "reply" ? 25 : event === "win" || event === "finish" ? 0 : event === "taunt" ? 45 : 30 };
    clips2[key] = variants.map((_, i) => {
      const id2 = `${actor}.${event}.${i}`;
      return { ...radioCues.clips[id2], id: id2, actor, event };
    });
  }
  return { groups, clips: clips2 };
}
class RacePersonality {
  constructor(race2) {
    this.race = race2;
    this.driver = getDriver(race2.trial ? race2.trial.driverId : race2.save.driverId);
    this.runId = race2.runId;
    this.setbackUntil = 0;
    this.nextExchange = 20 + (race2.seed ?? 0) % 9;
    this.replyAt = null;
    this.replyRival = null;
  }
  valid() {
    const r = this.race;
    return !!this.driver && r.runId === this.runId && !r.demo && !r.finished && !r.paused && r.countdown <= 0;
  }
  say(event, options = {}) {
    if (!this.valid()) return false;
    return this.race.audio.radioSay?.(this.driver.id, event, { ...options, valid: () => this.valid() && this.race.player.respawn <= 0 && (options.valid?.() ?? true) }) ?? false;
  }
  positionChanged(previous, position) {
    const r = this.race;
    if (!this.valid() || r.time < 6) return false;
    if (position > previous) {
      this.setbackUntil = r.time + 35;
      return this.say("hurt", { valid: () => r.standings().indexOf(r.player) + 1 >= position });
    }
    const comeback = r.time < this.setbackUntil && position <= 2;
    if (comeback) this.setbackUntil = 0;
    return this.say(comeback ? "comeback" : position === 1 ? "lead" : "pass", { valid: () => r.standings().indexOf(r.player) + 1 === position });
  }
  hurt(amount) {
    if (!this.valid() || amount < 8 || this.race.time < 6) return;
    this.setbackUntil = this.race.time + 35;
    if (this.race.player.health > 0) this.say("hurt", { valid: () => this.race.player.health > 0 });
  }
  cancelExchange() {
    this.replyAt = null;
    this.replyRival = null;
    this.replyEpoch = null;
  }
  closeTo(rival) {
    const r = this.race, p = r.player;
    return rival && !rival.finished && rival.respawn <= 0 && p.respawn <= 0 && p.speed > 10 && Math.hypot(rival.x - p.x, rival.z - p.z) < 32;
  }
  update() {
    if (!this.valid()) return;
    const r = this.race;
    if (this.replyAt !== null && this.replyEpoch !== r.audio.radioEpoch) this.cancelExchange();
    if (this.replyAt !== null && r.time >= this.replyAt) {
      const rival2 = this.replyRival;
      this.replyAt = null;
      this.replyRival = null;
      if (this.closeTo(rival2)) this.say("reply", { valid: () => this.closeTo(rival2) });
    }
    if (r.time < this.nextExchange) return;
    this.nextExchange = r.time + 5;
    const rival = r.racers.find((c) => c !== r.player && this.closeTo(c));
    if (!rival) return;
    const actor = rival.champion?.id ?? ["", "dusty", "viper", "roadkill"][rival.id];
    const accepted = r.audio.radioSay?.(actor, "taunt", { valid: () => this.valid() && this.closeTo(rival), onEnd: () => {
      if (this.valid() && this.closeTo(rival)) {
        this.replyAt = r.time + 0.7;
        this.replyRival = rival;
        this.replyEpoch = r.audio.radioEpoch;
      }
    } });
    if (accepted) this.nextExchange = r.time + 45;
  }
  finish(position) {
    const r = this.race;
    if (!this.driver) return false;
    return r.audio.radioSay?.(this.driver.id, position === 1 ? "win" : "finish", { valid: () => r.runId === this.runId && r.finished && !r.demo }) ?? false;
  }
}
const clamp = MathUtils.clamp;
const angleDiff$2 = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const PRIZES = RACE_PRIZES;
const DRIVER_NAMES = ["YOU", "DUSTY", "VIPER", "ROADKILL"];
const DRIVER_COLORS = ["#ff6332", "#75b8bc", "#b99ddd", "#d4c66c"];
function formatTime(value) {
  if (value === null || value === void 0) return "—";
  const minutes = Math.floor(value / 60);
  const seconds = Math.floor(value % 60);
  const hundredths = Math.floor(value % 1 * 100);
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(hundredths).padStart(2, "0")}`;
}
class Race {
  constructor(world2, audio2, save2, callbacks = {}) {
    this.world = world2;
    this.audio = audio2;
    this.save = save2;
    this.callbacks = callbacks;
    this.trial = null;
    this.challenge = false;
    this.format = getFormat("race");
    this.active = false;
    this.paused = false;
    this.demo = true;
    this.time = 0;
    this.racers = [];
    this.rockets = [];
    this.keys = /* @__PURE__ */ new Set();
    this.steerPresses = [];
    this.countdown = 0;
    this.finishOrder = [];
    this.createRacers(true);
  }
  createRacers(demo = false) {
    this.track = this.world.track;
    this.clearProjectiles();
    this.world.clearCars();
    this.racers = [];
    const champion = !demo ? this.champion : null;
    for (let i = 0; i < (demo ? 4 : champion ? 2 : this.format.racers); i++) {
      const solo = !demo && this.format.racers === 1, grid = champion || solo ? i : [2, 0, 1, 3][i];
      const t = demo ? i * 0.24 : 1 - (9 + Math.floor(grid / 2) * 7) / this.track.length, p = this.track.at(t), lane = demo || solo ? 0 : (grid % 2 === 0 ? -1 : 1) * this.track.width * 0.21;
      const stage = PLANETS.findIndex((p2) => p2.id === this.track.planet), lineups = [["hellcat", "buggy", "tank"], ["hover", "buggy", "tank"],
 ["jet", "bike", "monster"], ["interceptor", "tank", "wartruck"], ["interceptor", "hover", "jet"], ["vector", "interceptor", "jet"]];
      const vehicleId = i === 0 ? !demo && this.trial?.vehicleId || this.save.selectedVehicle : champion?.vehicle || lineups[stage][i - 1];
      const color = i === 0 ? PAINTS[this.save.color] : champion?.color || DRIVER_COLORS[i];
      const mesh = this.world.addCar(color, champion && i === 1 ? "★" : String(i + 1).padStart(2, "0"), vehicleId);
      const rival = i === 0 ? null : champion ? championSetup(champion, this.save.settings.difficulty) : rivalSetup(this.track.planet, i, this.save.settings.difficulty);
      const upgrades2 = i === 0 ? { ...!demo && this.trial?.upgrades || this.save.upgrades } : rival.upgrades;
      const stats = vehicleStats(vehicleId, upgrades2, i === 0 ? !demo && this.trial ? this.trial.driverId : this.save.driverId : null), maxHealth = stats.armor;
      const car = { id: i, vehicleId, jamTime: 0, surgeTime: 0, ramCooldown: 0, weaponFlash: 0, knockTime: 0, vehicleName: getVehicle(vehicleId).name,
 stats, lastHit: 0, name: DRIVER_NAMES[i], color: i === 0 ? PAINTS[this.save.color] : DRIVER_COLORS[i], mesh, x: p.x + p.nx * lane, z: p.z + p.nz * lane,
 angle: Math.atan2(p.tx, p.tz), speed: 0, vx: 0, vz: 0, t, total: demo ? t : t - 1, previousT: t, nearestIndex: Math.floor(t * this.track.sampleCount),
 lap: 1, lapStart: 0, bestLap: null, health: maxHealth, maxHealth, nitro: stats.nitro, maxNitro: stats.nitro, ammo: stats.ammo, shootCooldown: 0,
 hitCooldown: 0, respawn: 0, boosting: false, boostPad: 0, visualSteer: 0, slip: 0, yawRate: 0, accel: 0, assistBrake: 0, drifting: false, driftCharge: 0,
 driftDistance: 0, driftTier: 0, driftBoost: 0, upgrades: upgrades2, aiLane: lane * 0.65, aiShootTimer: 4 + i * 1.7, finished: false, finishTime: 0,
 damageDealt: 0, hits: 0, offroad: false, skidClock: 0, stuckTime: 0, wrongWayTime: 0, resetCooldown: 0 };
      if (!demo && !this.format.weapons) car.ammo = 0;
      car.rival = rival;
      car.rivalMode = this.save.settings.difficulty;
      car.aiBoosting = false;
      if (rival) car.aiShootTimer = 3 + i * 0.65;
      if (champion && i === 1) {
        car.champion = champion;
        car.name = champion.name;
        car.color = champion.color;
        car.salvoClock = 6;
        this.world.setLivery?.(mesh, champion.livery);
      }
      if (i === 0) {
        this.world.setLivery?.(mesh, this.save.livery || "stock");
        this.world.setCustomLook?.(mesh, this.save.custom, this.save.livery || "stock");
      }
      resetSteering(car);
      initEngagement(car);
      if (i === 0) this.world.setCosmetic?.(mesh, this.save.cosmetic || "stock");
      this.racers.push(car);
      this.syncMesh(car, 0);
    }
    this.player = this.racers[0];
  }
  start({ seed = null, championId = null, format = "race", cupRunId = null, cupRound = null, challenge = null, targetTime = null } = {}) {
    const loan = challenge ? validateTrial(challenge) : null;
    if (challenge && (!loan || loan.trackId !== this.world.track.id || format !== "time-attack" || cupRunId || championId)) return false;
    if (!loan && !planetUnlocked(this.save.campaign, this.world.track.planet)) {
      this.callbacks.message?.("Unlock this planet in the tour first.", 2);
      return false;
    }
    const rules = getFormat(format);
    if (!rules || !validCupEntry(this.save, cupRunId, cupRound, this.world.track.id) || cupRunId && (championId || format !== "race") || championId && format !== "race") return false;
    const champion = getChampion(championId);
    if (championId && (!champion || !championAvailable(this.save, championId) || champion.track !== this.world.track.id)) return false;
    seed = loan?.seed ?? (Number.isInteger(seed) ? seed >>> 0 : rules.weapons ? Math.floor(Math.random() * 4294967295) : defaultTrialSeed(this.world.track));
    this.ghost?.dispose();
    this.ghost = null;
    this.challenge = !!loan;
    this.trial = format === "time-attack" ? loan || trialEntry(this.save, this.world.track, seed) : null;
    this.trialTarget = Number.isFinite(targetTime) && targetTime > 0 && targetTime <= 360 ? targetTime : null;
    this.formatRules?.dispose();
    this.format = rules;
    this.cupRunId = cupRunId;
    this.cupRound = cupRound;
    this.champion = champion;
    this.mode = champion ? "showdown" : format;
    this.seed = seed;
    this.runId = globalThis.crypto?.randomUUID?.() ?? `${Date.now()}-${Math.random()}`;
    this.mayhem?.dispose();
    this.demo = false;
    this.active = true;
    this.paused = false;
    this.time = 0;
    this.countdown = 3.8;
    this.lastCount = 4;
    this.finishOrder = [];
    this.finished = false;
    this.releaseControls();
    this.createRacers();
    this.highlights = new HighlightRecorder(this);
    this.combo = new RockstarCombo(this);
    this.player.combo = this.combo;
    this.coach = new RaceCoach(this.save);
    this.mayhem = new RaceMayhem(this, seed, { items: this.format.weapons });
    this.formatRules = new RaceFormatRules(this);
    this.challenges = formatChallenges(this.format, this.save.races || 0) || createChallenges(this.save.races || 0);
    if (champion) {
      this.challenges[0].label = "Make an overtake";
      this.challenges[0].target = 1;
      Object.assign(this.challenges[2], { label: `Beat ${champion.name}`, rival: 1 });
    }
    for (const m of this.world.pickupMeshes) {
      m.userData.cooldown = 0;
      m.userData.formatHidden = !this.format.weapons && m.userData.type === "rocket";
      m.visible = !m.userData.formatHidden;
    }
    this.ghost = this.trial ? new GhostRun(this) : null;
    this.audio.beginRace?.();
    this.commentary = new RaceCommentary(this);
    this.personality = new RacePersonality(this);
    this.audio.setMode("race");
    this.callbacks.message?.(champion ? `${champion.name} · SHOWDOWN` : this.trial ? this.ghost.best ? "CHASE YOUR GHOST · SAME BUILD" : "SET YOUR FIRST GHOST" : this.track.name,
 2);
    this.audio.say("intro");
    return true;
  }
  toDemo() {
    this.highlights = null;
    this.ghost?.dispose();
    this.ghost = null;
    this.trial = null;
    this.challenge = false;
    this.formatRules?.dispose();
    this.formatRules = null;
    for (const m of this.world.pickupMeshes) {
      m.userData.formatHidden = false;
    }
    this.mayhem?.dispose();
    this.mayhem = null;
    this.active = false;
    this.demo = true;
    this.finished = false;
    this.paused = false;
    this.releaseControls();
    this.audio.setMode("home");
    this.createRacers(true);
  }
  clearProjectiles() {
    clearWeapons(this);
  }
  reset(car = this.player, penalty = false) {
    if (car.resetCooldown > 0) return;
    if (car.id === 0) this.coach?.complete("reset");
    const safeT = car.gapFall?.t ?? (this.track.safeRespawnT?.(car.t) ?? car.t);
    const retreat = ((car.t - safeT) % 1 + 1) % 1;
    if (retreat < 0.2) car.total -= retreat;
    car.t = car.previousT = safeT;
    car.gapFall = null;
    car.pitTime = 0;
    car.pitRecovery = null;
    car.surface = null;
    car.surfaceTime = 0;
    car.slowTime = 0;
    car.hazardGrace = 2;
    interruptClean(car, "RESET");
    car.jump = null;
    car.jumpHeight = 0;
    car.jumpCooldown = 3;
    if (car.id === 0) this.steerPresses.length = 0;
    const p = this.track.at(car.t);
    car.x = p.x;
    car.z = p.z;
    car.angle = Math.atan2(p.tx, p.tz);
    resetSteering(car);
    car.speed = 8;
    car.vx = Math.sin(car.angle) * 8;
    car.vz = Math.cos(car.angle) * 8;
    car.hitCooldown = 2;
    car.stuckTime = 0;
    car.wrongWayTime = 0;
    car.resetCooldown = 2;
    car.health = Math.max(car.health, car.maxHealth * 0.5);
    if (penalty) {
      car.speed = 0;
      car.vx = 0;
      car.vz = 0;
    }
    clearDrift(car);
    car.driftBoost = 0;
    car.visualSteer = 0;
    car.slip = 0;
    car.yawRate = 0;
    car.accel = 0;
    car.boostPad = 0;
    car.boosting = false;
    car.assistBrake = 0;
    if (car.id === 0) this.callbacks.message?.("BACK IN THE FIGHT", 1.6);
  }
  fire(car, options = {}) {
    return fireWeapon(this, car, options);
  }
  damage(car, amount, attacker = null, kind = "hazard") {
    amount = incomingDamage(car, amount, attacker, kind);
    if (car.shieldTime > 0) {
      this.mayhem?.shieldHit(car);
      return false;
    }
    if (car.hitCooldown > 0 || car.respawn > 0 || car.finished || car.eliminated) return false;
    clearDrift(car);
    interruptClean(car, "HIT");
    car.driftBoost = 0;
    car.health -= amount;
    car.lastHit = this.time;
    car.hitCooldown = 0.65;
    car.speed *= ramReady(car) && kind === "collision" ? 0.96 : car.stats.impactRetention;
    if (attacker && attacker !== car) {
      attacker.hits++;
      attacker.damageDealt += amount;
      if (attacker.id === 0) {
        const earned = this.challenge ? 0 : combatReward(attacker.hits) - combatReward(attacker.hits - 1);
        this.callbacks.message?.("DIRECT HIT!" + (earned ? ` +$${COMBAT_HIT_REWARD}` : ""), 1.6);
      }
    }
    if (!this.finished && attacker?.id === 0 && car.id !== 0 && amount >= 10 && car.health > 0) this.audio.say("hit");
    if (!this.finished && car.id === 0 && car.health > 0 && car.health < car.maxHealth * 0.28 && car.health + amount >= car.maxHealth * 0.28) this.audio.say("armor",
 { valid: () => !this.finished && car.respawn <= 0 && car.health < car.maxHealth * 0.28 });
    this.world.burst(car.x, car.z, 18, 1, 1.4);
    this.world.burst(car.x, car.z, 8, 2, 1.1);
    if (car.id === 0 || attacker?.id === 0) {
      this.audio.fx("explosion");
      this.world.shake = 1.2;
    }
    if (car.id === 0) {
      this.personality?.hurt(amount);
      this.callbacks.damage?.();
      if (car.health > 0 && car.health < 30) this.callbacks.message?.("ARMOR CRITICAL — FIND A GREEN PICKUP", 2.5);
    }
    if (car.health <= 0 && !this.mayhem?.revive(car)) {
      car.health = 0;
      car.respawn = car.stats.respawnTime;
      car.speed = 0;
      if (car.id !== 0 && attacker?.id === 0 && !this.finished) this.audio.say("rivalWreck");
      this.world.burst(car.x, car.z, 26, 1, 2.4);
      if (car.id === 0) {
        if (!this.finished) this.audio.say("wreck");
        this.callbacks.message?.("WRECKED! REBUILDING…", 2);
      }
    }
    return true;
  }
  update(dt) {
    if (this.paused) return;
    if (this.demo) {
      this.time += dt;
      for (const car of this.racers) {
        car.t = (car.t + dt * (0.026 + car.id * 1e-3)) % 1;
        const p2 = this.track.at(car.t);
        car.x = p2.x + p2.nx * (car.id % 2 === 0 ? 1.7 : -1.7);
        car.z = p2.z + p2.nz * (car.id % 2 === 0 ? 1.7 : -1.7);
        car.angle = Math.atan2(p2.tx, p2.tz);
        car.speed = 22;
        const gap = this.track.gapAt(car.t), q = gap ? (car.t - gap.startT) / (gap.endT - gap.startT) : 0;
        car.jumpHeight = gap ? (1 - q) * gap.rampHeight + Math.sin(q * Math.PI) * 3.8 : this.track.rampHeight(car.t);
        this.syncMesh(car, dt);
      }
      return;
    }
    if (!this.active) return;
    if (this.countdown > 0) {
      this.countdown -= dt;
      const num = Math.ceil(this.countdown);
      if (num !== this.lastCount) {
        this.lastCount = num;
        if (num > 0 && num <= 3) {
          this.audio.fx("count");
          this.callbacks.countdown?.(String(num));
        } else if (num === 0) {
          this.steerPresses.length = 0;
          this.audio.fx("go");
          this.audio.say("go");
          this.callbacks.countdown?.("GO!");
          this.callbacks.message?.("W / ↑ GAS · TAP A / D TO TURN", 3);
        }
      }
      for (const car of this.racers) this.syncMesh(car, dt);
      return;
    }
    this.time += dt;
    if (this.time > 0.9) this.callbacks.countdown?.("");
    this.mayhem?.update(dt);
    for (const car of this.racers) {
      if (car.eliminated) continue;
      for (const key of ["jamTime", "surgeTime", "ramCooldown", "weaponFlash", "knockTime"]) car[key] = Math.max(0, car[key] - dt);
      car.shootCooldown = Math.max(0, car.shootCooldown - dt);
      car.hitCooldown = Math.max(0, car.hitCooldown - dt);
      car.boostPad = Math.max(0, car.boostPad - dt);
      car.resetCooldown = Math.max(0, car.resetCooldown - dt);
      if (car.respawn > 0) {
        car.respawn -= dt;
        car.mesh.visible = Math.floor(car.respawn * 8) % 2 === 0;
        if (car.respawn <= 0) {
          car.health = car.maxHealth;
          car.mesh.visible = true;
          car.resetCooldown = 0;
          this.reset(car, true);
        }
        continue;
      }
      if (car.pitTime > 0) {
        if (car.gapFall) recoverAbyss(this, car, dt);
        else this.mayhem?.recoverPit(car, dt);
        this.syncMesh(car, dt);
        continue;
      }
      if (car.stats.repairRate > 0 && this.time - car.lastHit >= 5) car.health = Math.min(car.maxHealth, car.health + car.stats.repairRate * dt);
      const ai = car.id !== 0 || car.finished;
      tickDraft(car, this.racers, this.track, dt, (label) => this.drivingEvent(car, label));
      const input = ai ? this.aiInput(car) : this.playerInput(car);
      const previousX = car.x, previousZ = car.z;
      this.drive(car, input, dt);
      this.updateProgress(car);
      this.pickup(car);
      this.mayhem?.contact(car, previousX, previousZ);
      this.mayhem?.collect(car, previousX, previousZ);
      if (ai && !car.finished && !car.jump) {
        car.aiShootTimer -= dt;
        const attackWindow = car.id !== 2 || car.draftCharge > 0.55 || car.slingshot > 0 || car.intent === "OVERTAKING";
        const enemy = attackWindow && weaponTarget(this, car);
        if (enemy && car.aiShootTimer < 0.65) car.tactic = "LOCKING ON";
        if (!championAttack(this, car, dt) && car.aiShootTimer <= 0) {
          if (enemy) this.fire(car);
          car.aiShootTimer = car.rival?.shotInterval || 5;
        }
      }
      if (!ai && this.keys.has("Space")) this.fire(car);
      this.syncMesh(car, dt);
    }
    this.collisions(dt);
    this.updateRockets(dt);
    this.formatRules?.update(dt);
    this.highlights?.update();
    this.ghost?.update();
    this.combo?.update(dt);
    this.coach?.update(dt, this);
    this.commentary?.update(dt);
    this.personality?.update();
    if (!this.finished) {
      tickDriving(this.player, this.racers, this.track, dt, (label) => this.drivingEvent(this.player, label));
      for (const challenge of updateChallenges(this.challenges, this.player)) {
        const s = this.player.engagement;
        s.notice = `✓ ${challenge.label.toUpperCase()} · $${challenge.reward} AT FINISH`;
        s.noticeClock = 4;
        this.audio.fx("challenge");
      }
    }
    const p = this.player;
    this.audio.updateEngine(p.speed, p.engineLoad > 0.2, p.boosting, !this.finished && p.respawn <= 0, p.stats.enginePitch, airborne(p));
    this.audio.updateTires?.(p.speed, p.slip, p.drifting, !this.finished && p.respawn <= 0 && !p.offroad && !p.jump, airborne(p), p.turnSteps);
    const battle2 = this.racers.some((e) => e !== p && e.respawn <= 0 && Math.abs(e.total - p.total) * this.track.length < 30);
    this.audio.updateRace?.({ active: !this.finished && p.respawn <= 0, battle: battle2, finalLap: p.lap === this.format.laps, boost: p.boosting || p.slingshot > 0 },
 dt);
  }
  pressKey(code) {
    if (code === "KeyE" && this.format.weapons && !this.keys.has(code)) this.mayhem?.use(this.player);
    const direction = code === "KeyA" || code === "ArrowLeft" ? 1 : code === "KeyD" || code === "ArrowRight" ? -1 : 0;
    const alreadyHeld = direction > 0 ? this.keys.has("KeyA") || this.keys.has("ArrowLeft") : direction < 0 ? this.keys.has("KeyD") || this.keys.has("ArrowRight") : false;
    if (direction && !alreadyHeld) this.steerPresses.push(direction);
    this.keys.add(code);
  }
  releaseControls() {
    this.personality?.cancelExchange();
    this.keys.clear();
    this.steerPresses.length = 0;
    if (this.player) {
      this.player.steerHeld = 0;
      this.player.steerClock = 0;
      this.player.turnSteps = 0;
      this.player.turnDirection = 0;
      this.player.turnIdle = 0;
    }
  }
  playerInput(car) {
    let throttle = this.keys.has("KeyW") || this.keys.has("ArrowUp") ? 1 : 0, brake = this.keys.has("KeyS") || this.keys.has("ArrowDown") ? 1 : 0;
    const left = this.keys.has("KeyA") || this.keys.has("ArrowLeft"), right = this.keys.has("KeyD") || this.keys.has("ArrowRight");
    let steer = (left ? 1 : 0) - (right ? 1 : 0);
    if (left && right) this.steerPresses.length = 0;
    return { throttle, brake, steer, steerTap: this.steerPresses.shift() || 0, drift: this.keys.has("KeyX"), boost: this.keys.has("ShiftLeft") || this.keys.has("ShiftRight") };
  }
  drivingEvent(car, label) {
    if (car.id !== 0 || this.finished) return;
    const move = label.startsWith("PASSED") ? "pass" : label.startsWith("SLINGSHOT") ? "slingshot" : label.startsWith("STUCK THE LANDING") ? "jump" : label.startsWith("CLEAN CORNER") ? "corner" : null;
    if (move) this.combo?.offer(move);
    if (move === "pass" || move === "jump") this.highlights?.offer(move, move === "pass" ? label.split(" · ")[0] : "STUCK THE LANDING");
    if (label.startsWith("SLINGSHOT")) this.audio.say("slingshot");
    if (label.startsWith("JUMP") && !this.personality?.say("jump")) this.audio.say("jump");
    car.engagement.event = label;
    car.engagement.eventClock = 2.2;
    this.audio.fx(label.startsWith("PASSED") ? "overtake" : label.startsWith("SLINGSHOT") ? "slingshot" : label.startsWith("DRAFT") ? "draftReady" : label.startsWith("JUMP") ? "jump" : "clean");
    if (!label.startsWith("DRAFT")) this.world.burst(car.x, car.z, 7, 3, 0.6);
  }
  aiInput(car) {
    let shortcutTarget = null;
    if (car.id > 0) {
      const tactic = car.champion ? championTactics(car, this.racers, this.track, this.time) : rivalTactics(car, this.racers, this.track, this.time);
      const lane2 = this.mayhem?.avoid(car, tactic.lane) ?? tactic.lane;
      car.aiLane += clamp(lane2 - car.aiLane, -0.1, 0.1);
      shortcutTarget = tactic.target;
    }
    const gap = this.track.upcomingGap?.(car.t, 60);
    if (gap) {
      shortcutTarget = this.track.at(gap.endT + 10 / this.track.length);
      car.aiLane *= 0.94;
      car.tactic = "JUMP RUN-UP";
    }
    const look = 5.5 + Math.abs(car.speed) * 0.32;
    const target = shortcutTarget ? { ...shortcutTarget, nx: 0, nz: 0 } : this.track.at(car.t + look / this.track.length);
    const lane = car.aiLane;
    const targetAngle = Math.atan2(target.x + target.nx * lane - car.x, target.z + target.nz * lane - car.z);
    const error = angleDiff$2(targetAngle, car.angle);
    if (car.rival && car.rivalMode !== this.save.settings.difficulty) {
      car.rival = car.champion ? championSetup(car.champion, this.save.settings.difficulty) : rivalSetup(this.track.planet, car.id, this.save.settings.difficulty);
      car.rivalMode = this.save.settings.difficulty;
      car.aiBoosting = false;
    }
    const setup = car.rival || { pace: 1, corner: 1, boostReserve: 0.55 };
    const limit = gap ? Math.max(gap.minSpeed + 5, cornerSpeedLimit(this.track, car) * setup.corner) : cornerSpeedLimit(this.track, car) * setup.corner;
    const raceGap = car.total - this.player.total, catchup = car.rival ? clamp(1 - raceGap * 0.06, 0.985, 1.025) : 1;
    const cruise = car.stats.topSpeed * setup.pace * catchup;
    const boostSafe = !car.offroad && car.speed > 12 && Math.abs(error) < 0.3 && limit > cruise * 1.15;
    car.aiBoosting = boostSafe && (car.aiBoosting ? car.nitro > 8 : car.nitro > car.maxNitro * setup.boostReserve);
    const powered = car.aiBoosting || car.boostPad > 0 || car.driftBoost > 0 || car.slingshot > 0 || car.overdrive > 0;
    const targetSpeed = Math.min(limit, cruise * (powered ? car.stats.boost : 1));
    return { throttle: car.speed < targetSpeed ? 1 : 0.15, brake: car.speed > targetSpeed + 1 ? 0.5 : 0, steer: clamp(error * 2.8, -1, 1), targetAngle,
 boost: car.aiBoosting || !!(gap && car.speed < gap.minSpeed + 5 && car.nitro > 5) };
  }
  drive(car, input, dt) {
    car.jumpCooldown = Math.max(0, car.jumpCooldown - dt);
    if (car.gapFall) {
      recoverAbyss(this, car, dt);
      return;
    }
    if (car.jump) {
      if (car.jump.kind === "gap") flyTrackGap(this, car, dt);
      else this.flyShortcut(car, dt);
      return;
    }
    const previousSpeed = car.speed;
    car.driftBoost = Math.max(0, car.driftBoost - dt);
    const nearest = this.track.nearest(car.x, car.z, car.nearestIndex);
    car.nearestIndex = nearest.index;
    car.t = nearest.t;
    car.offroad = nearest.dist > this.track.width / 2;
    const top = car.stats.topSpeed, acceleration = car.stats.acceleration;
    const handbrake = !!input.drift && car.speed > 11 && input.brake === 0 && !car.offroad && car.driftBoost <= 0;
    const headingError = Math.abs(angleDiff$2(Math.atan2(nearest.tx, nearest.tz), car.angle));
    const assisted = !this.track.upcomingGap?.(car.t, 35) && car.id === 0 && (this.trial ? this.trial.assist : this.save.settings.cornerAssist !== false) && !handbrake && !car.offroad && headingError < 1.1 && car.speed > 8;
    const limit = assisted ? cornerSpeedLimit(this.track, car) : Infinity;
    car.assistBrake = assisted ? clamp((car.speed - limit) / 4, 0, 0.85) : 0;
    const throttle = input.throttle * (1 - car.assistBrake);
    car.engineLoad = throttle;
    const manualBoost = car.jamTime <= 0 && input.boost && car.nitro > 1 && car.speed > 6 && throttle > 0 && car.assistBrake < 0.2;
    const wasBoost = car.boosting;
    car.boosting = car.jamTime <= 0 && (manualBoost || car.boostPad > 0 || car.driftBoost > 0 || car.slingshot > 0 || car.overdrive > 0 || car.surgeTime > 0);
    if (manualBoost && car.boostPad <= 0 && car.driftBoost <= 0) car.nitro = Math.max(0, car.nitro - dt * car.stats.nitroDrain);
    else car.nitro = Math.min(car.maxNitro, car.nitro + dt * car.stats.nitroRegen);
    if (car.boosting && !wasBoost && car.id === 0) this.audio.fx("boost");
    if (manualBoost && car.id === 0) this.coach?.complete("nitro-pickup");
    if (throttle > 0) car.speed += acceleration * throttle * (car.boosting ? 1.45 : 1) * dt;
    else car.speed *= Math.exp(-dt * 0.37);
    if (input.brake) {
      if (car.speed > 1) car.speed = Math.max(0, car.speed - dt * car.stats.brakes * input.brake);
      else car.speed = Math.max(-9, car.speed - dt * 8 * input.brake);
    }
    car.speed = Math.max(-9, car.speed - car.assistBrake * car.stats.brakes * dt);
    const maximum = top * (car.boosting ? car.stats.boost : 1 + car.draftCharge * 0.06) * (car.offroad ? car.stats.offroad : 1) * (car.surface === "sand" ? 0.64 : 1) * (car.slowTime > 0 ? 0.62 : 1);
    if (car.speed > maximum) car.speed = MathUtils.lerp(car.speed, maximum, 1 - Math.exp(-dt * 6));
    car.speed = clamp(car.speed, -9, top * (car.stats.boost + 0.05));
    const steering = stepHeading(car, input, dt);
    const driftInput = { ...input, drift: !!input.drift || steering !== 0 };
    const sliding = driftInput.drift && car.speed > 11 && input.brake === 0 && !car.offroad && car.driftBoost <= 0;
    if (sliding) car.speed *= Math.exp(-dt * 0.12);
    const slick = car.surface === "oil" || car.surface === "ice";
    applyTraction(car, this.track.grip * (slick ? car.surface === "oil" ? 0.1 : 0.16 : 1), sliding || slick && !input.brake || car.stats.coastSlide && car.speed > 5 && !input.brake,
 dt, slick && !input.brake);
    car.slip = car.speed > 3 ? angleDiff$2(car.angle, Math.atan2(car.vx, car.vz)) : 0;
    car.accel = MathUtils.lerp(car.accel, (car.speed - previousSpeed) / dt, 1 - Math.exp(-dt * 7));
    car.x += car.vx * dt;
    car.z += car.vz * dt;
    const after = this.track.nearest(car.x, car.z, car.nearestIndex);
    if (enterTrackGap(this, car, nearest, after)) return;
    const edge = this.track.width / 2 + 1.05 - car.stats.radius * 0.35;
    if (Math.abs(after.lateral) > edge && after.dist < this.track.width / 2 + 8) {
      clearDrift(car);
      interruptClean(car, null);
      car.driftBoost = 0;
      const side = Math.sign(after.lateral), excess = Math.abs(after.lateral) - edge;
      car.x -= after.nx * side * excess;
      car.z -= after.nz * side * excess;
      const outward = (car.vx * after.nx + car.vz * after.nz) * side;
      if (outward > 0) {
        car.vx -= after.nx * side * outward * 1.2;
        car.vz -= after.nz * side * outward * 1.2;
        car.speed *= 0.985;
      }
      if (car.hitCooldown <= 0 && outward > 5) {
        this.damage(car, 6);
        if (car.id === 0) this.audio.fx("crash");
      }
    } else if (after.dist >= this.track.width / 2 + 8) {
      fallIntoAbyss(this, car);
      return;
    }
    car.jumpHeight = this.track.rampHeight?.(after.t) || 0;
    car.offroad = after.dist > this.track.width / 2;
    const driftTier = car.driftTier;
    const reward = updateDrift(car, driftInput, after, dt);
    if (car.driftTier > driftTier && car.id === 0) this.audio.fx("driftReady");
    if (reward) {
      car.driftBoost = reward === 2 ? 1.05 : 0.65;
      car.nitro = Math.min(car.maxNitro, car.nitro + driftNitro(car, reward));
      if (car.id === 0) {
        this.combo?.offer(reward === 2 ? "super" : "drift");
        this.audio.fx("drift");
        if (reward === 2 && !this.finished) this.audio.say("drift");
      }
    }
    if (after.dist > this.track.width / 2 + 13) {
      car.stuckTime += dt;
      if (car.stuckTime > 1.2) this.reset(car, true);
    } else car.stuckTime = 0;
    for (const pad of this.track.boostPads || this.track.boosts.map((t) => ({ t, lane: 0, width: this.track.boostWidth }))) {
      if (Math.abs(angleDiff$2(car.t * Math.PI * 2, pad.t * Math.PI * 2)) * this.track.length / (Math.PI * 2) < 3.5 && Math.abs(nearest.lateral - pad.lane) < pad.width / 2 && car.speed > 5 && car.boostPad <= 0) {

        car.boostPad = 0.9;
        if (car.id === 0) {
          this.audio.fx("boost");
          this.callbacks.message?.("FULL THROTTLE!", 1.1);
        }
      }
    }
    car.skidClock += dt;
    if (car.skidClock > 0.055) {
      car.skidClock = 0;
      if (Math.abs(car.slip) > 0.075 && car.speed > 13 && !car.offroad) {
        if (!airborne(car)) this.world.skid(car);
        if (car.drifting) this.world.burst(car.x - Math.sin(car.angle) * 2, car.z - Math.cos(car.angle) * 2, 1, car.driftTier > 0 ? 3 : 0, 0.45);
      }
      if (car.speed > 7 && (car.offroad || car.boosting)) {
        this.world.burst(car.x - Math.sin(car.angle) * 2, car.z - Math.cos(car.angle) * 2, 1, car.boosting ? 3 : 0, 0.7);
      }
    }
    this.tryShortcut(car);
    const direction = car.vx * nearest.tx + car.vz * nearest.tz;
    if (car.id === 0 && direction < -5 && car.speed > 5) {
      car.wrongWayTime += dt;
      if (car.wrongWayTime > 1.8) this.callbacks.message?.("WRONG WAY · R TO RESET", 0.3);
    } else car.wrongWayTime = 0;
  }
  tryShortcut(car) {
    if (car.jumpCooldown > 0 || car.speed < 20 || car.finished || car.respawn > 0 || car.drifting) return;
    for (const cut of this.track.shortcuts || []) {
      const dx = car.x - cut.start.x, dz = car.z - cut.start.z;
      const along = dx * Math.sin(cut.angle) + dz * Math.cos(cut.angle), side = dx * Math.cos(cut.angle) - dz * Math.sin(cut.angle);
      if (Math.abs(along) > 1.8 || Math.abs(side) > 2.3 || Math.abs(angleDiff$2(car.angle, cut.angle)) > 0.2) continue;
      car.jump = { cut, x: car.x, z: car.z, time: 0, duration: cut.distance / car.speed, total: car.total, t: car.t, span: cut.endT - car.t };
      car.jumpCooldown = 4;
      car.vx = Math.sin(cut.angle) * car.speed;
      car.vz = Math.cos(cut.angle) * car.speed;
      car.offroad = false;
      clearDrift(car);
      this.drivingEvent(car, "JUMP CUT!");
      break;
    }
  }
  flyShortcut(car, dt) {
    const jump2 = car.jump;
    jump2.time = Math.min(jump2.duration, jump2.time + dt);
    const q = jump2.time / jump2.duration, cut = jump2.cut;
    car.x = jump2.x + (cut.end.x - cut.start.x) * q;
    car.z = jump2.z + (cut.end.z - cut.start.z) * q;
    car.jumpHeight = Math.sin(q * Math.PI) * 4.5;
    car.t = jump2.t + jump2.span * q;
    car.total = jump2.total + jump2.span * q;
    car.previousT = car.t;
    car.nearestIndex = Math.floor(car.t * this.track.sampleCount);
    if (q >= 1) {
      const near = this.track.nearest(car.x, car.z);
      car.t = near.t;
      car.previousT = near.t;
      car.nearestIndex = near.index;
      car.jump = null;
      car.jumpHeight = 0;
      car.engagement.jumps++;
      car.engagement.highWater = car.total;
      if (getVehicle(car.vehicleId).ability.id === "crusher") car.nitro = Math.min(car.maxNitro, car.nitro + 24);
      awardDriving(car, `STUCK THE LANDING · +${getVehicle(car.vehicleId).ability.id === "crusher" ? 36 : 12} NITRO`, 12, (label) => this.drivingEvent(car,
 label));
      this.world.burst(car.x, car.z, 12, 0, 0.75);
    }
  }
  updateProgress(car) {
    if (car.gapFall || car.jump && car.jump.kind !== "gap") return;
    const near = this.track.nearest(car.x, car.z, car.nearestIndex);
    const t = near.t;
    let delta = t - car.previousT;
    if (delta < -0.5) delta += 1;
    if (delta > 0.5) delta -= 1;
    if (Math.abs(delta) < 0.06 && near.dist < this.track.width / 2 + 5) car.total += delta;
    car.previousT = t;
    car.t = t;
    car.nearestIndex = near.index;
    if (!car.finished && car.total >= car.lap) {
      const lapTime = this.time - car.lapStart;
      if (car.engagement.lapClean && lapTime > 10) {
        car.engagement.cleanLaps++;
        if (car.id === 0) awardDriving(car, "CLEAN LAP · +20 NITRO", 20, (label) => this.drivingEvent(car, label));
      }
      car.engagement.lapClean = true;
      car.lapStart = this.time;
      car.bestLap = car.bestLap === null ? lapTime : Math.min(car.bestLap, lapTime);
      if (car.lap >= this.format.laps) {
        car.finished = true;
        car.finishTime = this.time;
        this.finishOrder.push(car.id);
        if (car.id === 0 && this.mode !== "sprint") this.finish();
      } else {
        car.lap++;
        car.ammo = this.format.weapons ? Math.min(car.stats.maxAmmo, car.ammo + car.stats.lapAmmo) : 0;
        car.health = Math.min(car.maxHealth, car.health + 20);
        if (car.id === 0 && this.mode !== "elimination") {
          const final = car.lap === this.format.laps;
          this.audio.fx("lap");
          this.audio.say(final ? "finalLap" : "lap");
          this.callbacks.message?.(final ? "FINAL LAP · GIVE IT EVERYTHING" : this.format.weapons ? `LAP ${car.lap} · +${car.stats.lapAmmo} AMMO` : `LAP ${car.lap} · KEEP IT CLEAN`,
 2.5);
        }
      }
    }
  }
  pickup(car) {
    if (car.jump || car.pitTime > 0) return;
    for (const m of this.world.pickupMeshes) {
      if (!this.format.weapons && m.userData.type === "rocket" || m.userData.formatHidden || !m.visible || m.userData.cooldown > 0 || Math.hypot(car.x - m.position.x,
 car.z - m.position.z) > 2.7) continue;
      m.userData.cooldown = 8;
      m.visible = false;
      const type = m.userData.type;
      if (type === "rocket") car.ammo = Math.min(car.stats.maxAmmo, car.ammo + 3);
      if (type === "repair") car.health = Math.min(car.maxHealth, car.health + 35);
      if (type === "nitro") car.nitro = Math.min(car.maxNitro, car.nitro + 50);
      this.world.burst(car.x, car.z, 8, type === "nitro" ? 3 : 1, 0.7);
      if (car.id === 0) {
        this.audio.fx("pickup");
        if (type === "nitro") this.coach?.offer("nitro-pickup", "NITRO TOPPED UP", "Hold boost while accelerating on a straight. Save some for your next overtake.",
 "SHIFT", "ϟ NITRO", 2);
        if (type === "rocket") this.coach?.offer("rocket-pickup", "RELOADED", getVehicle(car.vehicleId).weapon.description, "SPACE", "➤ FIRE",
 2);
        this.callbacks.message?.({ rocket: "+3 WEAPON CHARGES", repair: "ARMOR REPAIRED", nitro: "+50 NITRO" }[type], 1.3);
      }
    }
  }
  collisions(dt) {
    for (let i = 0; i < this.racers.length; i++) for (let j = i + 1; j < this.racers.length; j++) {
      const a = this.racers[i], b = this.racers[j];
      if ([a, b].some((c) => c.eliminated || c.respawn > 0 || c.pitTime > 0 || c.jumpHeight > 1.5)) continue;
      const dx = b.x - a.x, dz = b.z - a.z, d = Math.hypot(dx, dz), radius = a.stats.radius + b.stats.radius;
      if (d <= 0 || d >= radius) continue;
      const nx = dx / d, nz = dz / d, push = radius - d, totalMass = a.stats.mass + b.stats.mass, shareA = b.stats.mass / totalMass, shareB = a.stats.mass / totalMass;
      a.x -= nx * push * shareA;
      a.z -= nz * push * shareA;
      b.x += nx * push * shareB;
      b.z += nz * push * shareB;
      const rv = (a.vx - b.vx) * nx + (a.vz - b.vz) * nz;
      interruptClean(a, rv > 5 ? "CONTACT" : null);
      interruptClean(b, rv > 5 ? "CONTACT" : null);
      if (rv <= 0) continue;
      const ramA = ramReady(a) && a.ramCooldown <= 0 && nx * Math.sin(a.angle) + nz * Math.cos(a.angle) > 0.65;
      const ramB = ramReady(b) && b.ramCooldown <= 0 && -nx * Math.sin(b.angle) - nz * Math.cos(b.angle) > 0.65;
      if (rv > 4 && (ramA || ramB)) {
        const truck = ramA ? a : b, victim = ramA ? b : a, sign = ramA ? 1 : -1;
        truck.ramCooldown = 1;
        if (this.damage(victim, 30 + truck.upgrades.armor * 2, truck, "collision")) {
          victim.vx += nx * sign * 14;
          victim.vz += nz * sign * 14;
          victim.knockTime = 0.25;
          truck.speed *= 0.96;
          truck.vx = Math.sin(truck.angle) * truck.speed;
          truck.vz = Math.cos(truck.angle) * truck.speed;
          this.world.burst(victim.x, victim.z, 12, 1, 0.8);
          if (truck.id === 0) this.callbacks.message?.("ROLLING THUNDER!", 1.3);
        }
      } else {
        a.vx -= nx * rv * shareA;
        a.vz -= nz * rv * shareA;
        b.vx += nx * rv * shareB;
        b.vz += nz * rv * shareB;
        a.speed *= 0.98;
        b.speed *= 0.98;
        if (rv > 9) {
          this.damage(a, 7, b, "collision");
          this.damage(b, 7, a, "collision");
        }
      }
    }
  }
  updateRockets(dt) {
    updateWeapons(this, dt);
  }
  interpolate(alpha) {
    for (const car of this.racers) interpolateMotion(car, alpha);
    this.mayhem?.render();
    this.ghost?.render(Math.max(0, this.time + (this.paused ? 0 : alpha - 1) / 60));
  }
  syncMesh(car, dt) {
    if (car.eliminated) {
      car.mesh.visible = false;
      return;
    }
    if (car.mesh.userData.cosmeticGlow) car.mesh.userData.cosmeticGlow.visible = car.mesh.userData.cosmetic !== "stock" && car.jumpHeight < 1;
    const wake = car.mesh.userData.wake;
    if (wake) {
      const drafting = this.player?.draftTarget === car.id;
      wake.visible = !this.demo && car.speed > 12 && car.id !== 0 && Math.hypot(car.x - (this.player?.x || 0), car.z - (this.player?.z || 0)) < 45;
      wake.material.opacity = drafting ? 0.55 : 0.14;
    }
    car.mesh.position.set(car.x, (car.jumpHeight || 0) + 0.1 + (airborne(car) ? 0.14 + Math.sin(this.time * 4) * 0.1 : Math.sin(this.time * 17 + car.id) * Math.abs(car.speed) * (car.offroad ? 7e-4 : 15e-5)),
 car.z);
    car.visualAngle = dt > 0 ? car.visualAngle + angleDiff$2(car.angle, car.visualAngle) * Math.min(1, dt * 32) : car.angle;
    car.mesh.rotation.y = car.visualAngle;
    car.mesh.rotation.z = MathUtils.lerp(car.mesh.rotation.z, clamp(-car.yawRate * Math.abs(car.speed) * (["bike", "vector"].includes(car.vehicleId) ? 9e-3 : 1e-3),
 ["bike", "vector"].includes(car.vehicleId) ? -0.32 : -0.055, ["bike", "vector"].includes(car.vehicleId) ? 0.32 : 0.055), 1 - Math.exp(-dt * 9));
    car.mesh.rotation.x = MathUtils.lerp(car.mesh.rotation.x, car.jump ? -0.13 * Math.cos(car.jump.time / car.jump.duration * Math.PI) : clamp(car.accel * 18e-4,
 -0.055, 0.035), 1 - Math.exp(-dt * 8));
    for (const axle of car.mesh.userData.steering || []) axle.rotation.y = MathUtils.lerp(axle.rotation.y, (car.visualSteer || 0) * 0.3, Math.min(1,
 dt * 10));
    for (const wheel of car.mesh.userData.wheels) wheel.rotation.x += car.speed * dt / (wheel.userData.radius || car.mesh.userData.wheelRadius || 0.7);
    for (const rotor of car.mesh.userData.rotors || []) rotor.rotation.y += dt * 18;
    if (car.mesh.userData.weaponMount) car.mesh.userData.weaponMount.position.z = -(car.weaponFlash || 0) * 0.9;
    for (const glow of car.mesh.userData.weaponGlows || []) glow.material.emissiveIntensity = car.weaponFlash > 0 ? 4 : 1;
    for (const flame of car.mesh.userData.flames) {
      flame.visible = car.boosting;
      flame.scale.y = 0.8 + Math.random() * 0.6;
    }
    if (car.hitCooldown > 0 && car.respawn <= 0) car.mesh.visible = Math.floor(car.hitCooldown * 13) % 2 === 0;
    else if (car.respawn <= 0) car.mesh.visible = true;
    captureMotion(car, dt === 0);
  }
  standings() {
    return [...this.racers].sort((a, b) => {
      if (a.eliminated || b.eliminated) {
        if (a.eliminated && b.eliminated) return b.eliminatedAt - a.eliminatedAt;
        return a.eliminated ? 1 : -1;
      }
      if (a.finished && b.finished) return a.finishTime - b.finishTime;
      if (a.finished) return -1;
      if (b.finished) return 1;
      return b.total - a.total;
    });
  }
  finish() {
    if (this.finished) return;
    this.finished = true;
    const standings = this.standings();
    const position = this.mode === "sprint" && this.formatRules.success !== true ? 2 : standings.findIndex((c) => c.id === 0) + 1;
    const event = this.formatRules?.result(position);
    let combo = this.combo?.finish(this.mode === "race" || this.mode === "showdown" || event.success);
    if (this.challenge && combo) combo = { ...combo, cash: 0 };
    const comboBonus = combo?.cash || 0, ghost = this.ghost?.finish(), highlight = this.highlights?.finish() || null;
    const combatBonus = this.challenge ? 0 : combatReward(this.player.hits), prize = this.challenge ? 0 : this.champion ? showdownPrize(this.champion.id,
 position) : this.mode !== "race" ? eventPurse(this.mode, this.track.planet, position, event) : Math.round(PRIZES[position - 1] * getPlanet(this.track.planet).prizeMultiplier);
    updateChallenges(this.challenges, this.player, standings);
    const challengeBonus = this.challenge ? 0 : this.challenges.filter((c) => c.complete).reduce((sum, c) => sum + c.reward, 0), reward = prize + combatBonus + challengeBonus + comboBonus;
    this.audio.fx("finish");
    if (!this.personality?.finish(position)) this.audio.say(position === 1 ? "win" : "finish");
    this.callbacks.finish?.({ runId: this.runId, mode: this.mode, event, cupRunId: this.cupRunId, cupRound: this.cupRound, combo, comboBonus,
 ghost, highlight, trial: this.trial, challenge: this.challenge, targetTime: this.trialTarget, vehicleId: this.player.vehicleId, driverId: this.trial ? this.trial.driverId : this.save.driverId,
 championId: this.champion?.id, trackId: this.track.id, planetId: this.track.planet, position, standings: standings.map((c) => ({ id: c.id, name: c.name,
 finished: c.finished, eliminated: !!c.eliminated, time: c.finishTime, total: c.total, color: c.color })), prize, combatBonus, challengeBonus,
 challenges: this.challenges.map((c) => ({ ...c })), driving: { ...this.player.engagement }, reward, time: this.time, bestLap: this.player.bestLap,
 hits: this.player.hits });
  }
}
const V$1 = Vector3;
const reduced = () => globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
function disposeStage(scene) {
  const geometries = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set(), textures = /* @__PURE__ */ new Set();
  scene.traverse((o) => {
    if (o.geometry) geometries.add(o.geometry);
    if (o.material) {
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        materials.add(m);
        if (m.map) textures.add(m.map);
      }
    }
    if (o.isInstancedMesh) o.dispose();
    o.shadow?.map?.dispose();
  });
  for (const g of geometries) g.dispose();
  for (const m of materials) m.dispose();
  for (const t of textures) t.dispose();
}
function trophy(color) {
  const root = new Group(), metal = new MeshStandardMaterial({ color, metalness: 0.72, roughness: 0.25 }), base2 = new MeshStandardMaterial({
 color: "#17232f", metalness: 0.4, roughness: 0.4 });
  const add = (geometry2, mat, x, y, z) => {
    const m = new Mesh(geometry2, mat);
    m.position.set(x, y, z);
    m.castShadow = true;
    root.add(m);
    return m;
  };
  add(new CylinderGeometry(0.65, 0.72, 0.17, 32), base2, 0, 0.085, 0);
  add(new CylinderGeometry(0.16, 0.26, 0.45, 24), metal, 0, 0.4, 0);
  add(new LatheGeometry([[0.16, 0], [0.28, 0.1], [0.49, 0.23], [0.61, 0.51], [0.64, 0.89], [0.58, 0.93], [0.56, 0.57], [0.41, 0.28], [0.13, 0.13]].map((p) => new Vector2(...p)),
 40), metal, 0, 0.6, 0);
  for (const side of [-1, 1]) {
    const handle = add(new TorusGeometry(0.37, 0.055, 8, 24, Math.PI * 1.6), metal, side * 0.65, 1.18, 0);
    handle.rotation.z = side > 0 ? -Math.PI * 0.8 : Math.PI * 0.2;
  }
  return root;
}
function makePodium(world2, result) {
  const planet = getPlanet(result.planetId), scene = new Scene();
  scene.background = new Color("#101b29");
  scene.environment = world2.environment;
  scene.environmentIntensity = 0.8;
  scene.fog = new Fog("#101b29", 20, 65);
  scene.add(new HemisphereLight("#d8f1ff", "#17232d", 1));
  for (const [color, intensity, position] of [["#fff2dc", 3, [-4, 9, 8]], [planet.accent, 2.1, [5, 4, -5]], ["#9acff7", 1.3, [7, 5, 3]]]) {
    const light = new DirectionalLight(color, intensity);
    light.position.set(...position);
    scene.add(light);
  }
  const key = scene.children.find((o) => o.isDirectionalLight);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  Object.assign(key.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 0.1, far: 35 });
  key.shadow.normalBias = 0.025;
  key.shadow.bias = -2e-4;
  const ground = new Mesh(new PlaneGeometry(90, 90), new MeshStandardMaterial({ color: "#152637", roughness: 0.65, metalness: 0.2 }));
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.05;
  ground.receiveShadow = true;
  scene.add(ground);
  const platform = new Mesh(new CylinderGeometry(4.2, 4.4, 0.4, 96), new MeshStandardMaterial({ color: "#233746", roughness: 0.45, metalness: 0.5 }));
  platform.position.y = 0.2;
  platform.receiveShadow = true;
  scene.add(platform);
  const ring2 = new Mesh(new TorusGeometry(4.22, 0.025, 6, 96), new MeshBasicMaterial({ color: planet.accent }));
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = 0.39;
  scene.add(ring2);
  const appearance = result.highlight?.cars.find((c) => c.id === 0), car = createVehicle(result.vehicleId || "hellcat", appearance?.color || "#ff6332",
 "01");
  world2.setCustomLook(car, appearance?.custom, appearance?.livery || "stock");
  world2.setCosmetic(car, appearance?.cosmetic || "stock");
  car.position.y = 0.42;
  car.rotation.y = -0.2;
  for (const flame of car.userData.flames) flame.visible = false;
  scene.add(car);
  let cup = null;
  const medal = result.mode === "sprint" || result.mode === "time-attack" ? result.event.medal : ["gold", "silver", "bronze"][result.position - 1];
  if (medal) {
    cup = trophy({ gold: "#e8bd67", silver: "#b7d6e5", bronze: "#bc8766" }[medal]);
    cup.position.set(3, 0.4, -0.8);
    cup.scale.setScalar(1.12);
    scene.add(cup);
  }
  const confetti = new InstancedMesh(new PlaneGeometry(0.09, 0.16), new MeshBasicMaterial({ color: planet.accent, side: DoubleSide }), podiumOutcome(result).won ? 48 : 0);
  confetti.frustumCulled = false;
  scene.add(confetti);
  return { scene, car, cup, confetti, camera: new OrthographicCamera(-9, 9, 6, -6, 0.1, 100), dummy: new Object3D() };
}
function highlightActions(result) {
  return result.highlight ? `<section class="highlight-ticket"><div><span>YOUR RACE HIGHLIGHT</span><h3>${result.highlight.title}</h3><p>${result.highlight.duration.toFixed(1)} seconds from your actual run.</p></div><button class="button button-secondary" data-action="highlight-replay">WATCH REPLAY ▶</button></section>` : "";
}
class FinishPresentation {
  constructor(world2, audio2, { openModal: openModal2, toast: toast2 }) {
    this.world = world2;
    this.audio = audio2;
    this.openModal = openModal2;
    this.toast = toast2;
    this.type = null;
    this.result = null;
    this.exportState = null;
  }
  show(result, html) {
    this.stop(true);
    this.result = result;
    this.html = html;
    this.audio.playFinishSting?.(podiumOutcome(result).won ? 1 : Math.max(2, result.position));
    if (reduced()) {
      this.openModal("results", html);
      return;
    }
    this.stage = makePodium(this.world, result);
    this.type = "podium";
    this.started = performance.now();
    this.world.finishView = this;
    document.body.dataset.finishView = "podium";
    const driver = getDriver(result.driverId), planet = getPlanet(result.planetId), { title, placement } = podiumOutcome(result);
    this.openModal("podium", `<div class="podium-show" style="--podium-accent:${planet.accent}"><div class="podium-top"><span>RIFF RALLY / ${planet.name}</span><button data-action="finish-results" aria-label="Skip podium">SKIP ↗</button></div><div class="podium-title"><span>${result.challenge ? "LOANER CHALLENGE" : result.mode === "showdown" ? "PLANET SHOWDOWN" : result.event?.format === "sprint" ? "CHECKPOINT SPRINT" : "THE CHECKERED FLAG"}</span><h2 id="modal-title">${title}</h2><p>${getCircuit(result.trackId).name}</p></div><div class="podium-driver">${driver ? `<img src="${"./"}intro/${driver.id}.webp" alt="" width="80" height="80"/>` : ""}<div><span>${placement}</span><h3>${driver?.name || "THE DRIVER"}</h3><p>${getVehicle(result.vehicleId || "hellcat").name}</p></div></div><div class="podium-bank"><span>${result.challenge ? "CHALLENGE TIME" : "WINNINGS BANKED"}</span><strong>${result.challenge ? formatTime(result.time) : "+$" + result.reward.toLocaleString()}</strong><button class="button button-primary" data-action="finish-results">SEE YOUR RESULTS →</button></div><div class="podium-progress"><i></i></div></div>`);
    this.timer = setTimeout(() => this.results(), 2400);
  }
  results() {
    if (!this.result) return;
    this.stop();
    this.openModal("results", this.html);
  }
  replay() {
    if (!this.result?.highlight) return false;
    this.stop();
    this.type = "replay";
    this.started = performance.now();
    this.elapsed = 0;
    this.duration = this.result.highlight.duration;
    this.playing = !reduced();
    this.world.finishView = this;
    document.body.dataset.finishView = "replay";
    this.savedCars = this.world.cars.map((mesh) => ({ mesh, position: mesh.position.clone(), rotation: mesh.rotation.clone(), visible: mesh.visible,
 flames: mesh.userData.flames.map((f) => f.visible), wheels: mesh.userData.wheels.map((o) => o.rotation.x), steering: (mesh.userData.steering || []).map((o) => o.rotation.y) }));
    this.ghost = this.world.scene.getObjectByName("Personal best ghost");
    this.ghostVisible = this.ghost?.visible;
    this.camera = new OrthographicCamera(-30, 30, 20, -20, 0.1, 650);
    this.openModal("replay", `<div class="replay-show"><div class="replay-heading"><span>RIFF RALLY / RACE REPLAY</span><h2 id="modal-title">${this.result.highlight.title}</h2><p>${getCircuit(this.result.trackId).name} · ${reduced() ? "PAUSED · PRESS PLAY" : ".75× SLOW MOTION"}</p></div><div class="replay-footer"><div class="replay-timeline"><i id="replay-progress"></i></div><div class="replay-actions"><button class="button button-secondary" data-action="highlight-play">PLAY AGAIN ▶</button><button class="button button-secondary" id="highlight-video" data-action="highlight-video" ${this.videoSupported() ? "" : "disabled"}>${this.videoSupported() ? "SAVE VIDEO ↓" : "VIDEO UNAVAILABLE"}</button><button class="button button-secondary" data-action="highlight-card">SAVE HIGHLIGHT IMAGE ↓</button><button class="button button-primary" data-action="finish-results">BACK TO RESULTS →</button></div><p id="replay-export-status" role="status">Share a short silent replay or a highlight image. Replays never change your race result.</p></div></div>`);
    this.render();
    this.started = performance.now();
    return true;
  }
  play(forExport = false) {
    if (this.type !== "replay" || this.exportState && !forExport) return;
    this.started = performance.now();
    this.elapsed = 0;
    this.playing = true;
  }
  render() {
    if (!this.type) return false;
    const w = this.world;
    if (this.type === "podium") {
      const { scene, camera, car, cup, confetti, dummy } = this.stage, t = (performance.now() - this.started) / 1e3, aspect = innerWidth / innerHeight,
 size = innerWidth < 700 ? 16.4 : 9;
      Object.assign(camera, { left: -size * aspect / 2, right: size * aspect / 2, top: size / 2, bottom: -size / 2 });
      camera.updateProjectionMatrix();
      const target = new V$1(innerWidth < 700 ? 0 : -2.15, innerWidth < 700 ? 1.7 : 1.05, 0);
      if (cup) cup.position.z = innerWidth < 700 ? 1.1 : -0.8;
      camera.position.copy(target).add(new V$1(10, 6.8, 13));
      camera.lookAt(target);
      car.rotation.y = -0.2 + Math.sin(t * 0.75) * 0.11;
      for (let i = 0; i < confetti.count; i++) {
        dummy.position.set(Math.sin(i * 2.39) * 6, 2 + ((i * 0.29 - t * 1.15) % 5 + 5) % 5, Math.cos(i * 1.71) * 5);
        dummy.rotation.set(t + i, t * 0.6 + i * 0.2, i);
        dummy.updateMatrix();
        confetti.setMatrixAt(i, dummy.matrix);
      }
      confetti.instanceMatrix.needsUpdate = true;
      w.presentation.render(scene, camera, { strength: 0.1 });
      return true;
    }
    if (this.playing) this.elapsed = Math.min(this.duration, (performance.now() - this.started) / 1e3 * 0.75);
    this.renderReplay(this.elapsed);
    const progress2 = document.getElementById("replay-progress");
    if (progress2) progress2.style.transform = `scaleX(${this.duration ? this.elapsed / this.duration : 1})`;
    if (this.exportState) this.paintExport(this.exportState.canvas);
    if (this.elapsed >= this.duration && this.playing) {
      this.playing = false;
      if (this.exportState) {
        const state = this.exportState;
        state.stopping = true;
        requestAnimationFrame(() => {
          if (this.exportState === state && state.recorder.state !== "inactive") state.recorder.stop();
        });
      }
    }
    return true;
  }
  renderReplay(elapsed, aspectOverride = null) {
    const w = this.world, poses = highlightFrame(this.result.highlight, elapsed);
    for (let i = 0; i < this.savedCars.length; i++) {
      const p2 = poses[i], mesh = this.savedCars[i].mesh;
      if (!p2) {
        mesh.visible = false;
        continue;
      }
      mesh.position.set(p2.x, p2.y + 0.1, p2.z);
      mesh.rotation.set(p2.pitch, p2.angle, p2.roll);
      mesh.visible = p2.visible;
      for (const wheel of mesh.userData.wheels) wheel.rotation.x = elapsed * p2.speed / (wheel.userData.radius || mesh.userData.wheelRadius || 0.7);
      for (const axle of mesh.userData.steering || []) axle.rotation.y = p2.steer * 0.3;
      for (const f of mesh.userData.flames) f.visible = p2.boost;
    }
    if (w.scene) {
      for (const child of w.scene.children) if (child.name === "Personal best ghost") child.visible = false;
    }
    const p = poses[0], size = aspectOverride ? 36 : innerWidth < 700 ? 43 : 36, aspect = aspectOverride || innerWidth / innerHeight, target = new V$1(p.x,
 p.y, p.z);
    Object.assign(this.camera, { left: -size * aspect / 2, right: size * aspect / 2, top: size / 2, bottom: -size / 2 });
    this.camera.updateProjectionMatrix();
    this.camera.position.copy(target).add(w.raceCameraOffset);
    this.camera.lookAt(target);
    w.cutaway.center.value.set(p.x, 1.8, p.z);
    w.cutaway.direction.value.copy(w.raceCameraOffset).normalize();
    w.updateSun(p);
    w.presentation.render(w.scene, this.camera, { strength: w.palette.glow });
  }
  videoSupported() {
    return !!(globalThis.MediaRecorder && HTMLCanvasElement.prototype.captureStream && ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/mp4"].some((t) => MediaRecorder.isTypeSupported(t)));
  }
  saveVideo() {
    if (this.type !== "replay" || this.exportState || !this.videoSupported()) return;
    const canvas = document.createElement("canvas"), width = innerWidth < 700 ? 540 : 960;
    canvas.width = width;
    canvas.height = Math.min(1280, Math.round(width * innerHeight / innerWidth / 2) * 2);
    let stream;
    const mimeType = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/mp4"].find((t) => MediaRecorder.isTypeSupported(t));
    let recorder;
    try {
      stream = canvas.captureStream(30);
      recorder = new MediaRecorder(stream, { mimeType, videoBitsPerSecond: 25e5 });
    } catch {
      stream?.getTracks().forEach((t) => t.stop());
      this.toast("Video export is unavailable here. Save a highlight image instead.");
      return;
    }
    const state = { canvas, stream, recorder, result: this.result, chunks: [], cancelled: false, priming: true };
    this.exportState = state;
    recorder.ondataavailable = (e) => {
      if (e.data.size) {
        state.chunks.push(e.data);
        if (state.priming && this.exportState === state && !state.cancelled) {
          state.priming = false;
          this.play(true);
        }
      }
    };
    recorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      if (this.exportState && this.exportState !== state) return;
      if (this.exportState === state) this.exportState = null;
      if (!state.cancelled && state.chunks.length) {
        this.download(new Blob(state.chunks, { type: mimeType }), mimeType.includes("mp4") ? "mp4" : "webm", state.result);
        const status = document.getElementById("replay-export-status");
        if (status) status.textContent = "Replay saved. Share the downloaded clip wherever you like.";
      }
      const button = document.getElementById("highlight-video");
      if (button) {
        button.disabled = false;
        button.textContent = "SAVE VIDEO ↓";
      }
      for (const action of ["highlight-play", "highlight-card"]) {
        const control = document.querySelector(`[data-action="${action}"]`);
        if (control) control.disabled = false;
      }
    };
    recorder.onerror = () => {
      state.cancelled = true;
      this.toast("Video export failed. Save a highlight image instead.");
      if (recorder.state !== "inactive") recorder.stop();
      else recorder.onstop();
    };
    this.elapsed = 0;
    this.playing = false;
    this.renderReplay(0);
    this.paintExport(canvas);
    recorder.start(200);
    this.started = performance.now();
    stream.getVideoTracks()[0].requestFrame?.();
    for (const action of ["highlight-play", "highlight-card"]) document.querySelector(`[data-action="${action}"]`).disabled = true;
    document.getElementById("highlight-video").disabled = true;
    document.getElementById("highlight-video").textContent = "RECORDING…";
    document.getElementById("replay-export-status").textContent = "Recording this short replay. Leave it playing until the download starts.";
  }
  paintExport(canvas) {
    const ctx = canvas.getContext("2d"), w = canvas.width, h = canvas.height;
    ctx.drawImage(this.world.renderer.domElement, 0, 0, w, h);
    const gradient = ctx.createLinearGradient(0, 0, 0, 110);
    gradient.addColorStop(0, "#071724ee");
    gradient.addColorStop(1, "#07172400");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, w, 110);
    ctx.fillStyle = "#ffe0a4";
    ctx.font = "700 15px Barlow";
    ctx.fillText("RIFF RALLY / YOUR RACE HIGHLIGHT", 22, 27);
    ctx.fillStyle = "#f1eee2";
    ctx.font = '800 29px "Barlow Condensed"';
    ctx.fillText(this.result.highlight.title, 22, 60);
    ctx.fillStyle = "#102331e8";
    ctx.fillRect(0, h - 49, w, 49);
    ctx.fillStyle = "#d4e3e5";
    ctx.font = "600 13px Barlow";
    ctx.fillText(`${getCircuit(this.result.trackId).name} · ${formatTime(this.result.time)} · PLACE ${this.result.position}`, 22, h - 20);
  }
  async saveImage() {
    if (this.type !== "replay" || this.exportState) return;
    const activeResult = this.result;
    this.renderReplay(this.duration * 0.55, 1200 / 750);
    const source = this.world.captureScene(this.world.scene, this.camera, 1200, 750, this.world.palette.glow), image = new Image();
    image.src = source;
    await image.decode();
    if (this.result !== activeResult) return;
    const canvas = document.createElement("canvas");
    canvas.width = 1200;
    canvas.height = 750;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#0e202d";
    ctx.fillRect(0, 0, 1200, 750);
    ctx.drawImage(image, 0, 0, 1200, 750);
    const shade = ctx.createLinearGradient(0, 0, 0, 180);
    shade.addColorStop(0, "#0c1b29");
    shade.addColorStop(1, "#0c1b2900");
    ctx.fillStyle = shade;
    ctx.fillRect(0, 0, 1200, 190);
    ctx.fillStyle = "#ffba78";
    ctx.font = "800 21px Barlow";
    ctx.fillText("RIFF RALLY / THE CHECKERED FLAG", 45, 48);
    ctx.fillStyle = "#f4e8d1";
    ctx.font = '800 italic 57px "Barlow Condensed"';
    ctx.fillText(activeResult.highlight.title, 45, 111);
    ctx.fillStyle = "#132b3bef";
    ctx.fillRect(0, 620, 1200, 130);
    ctx.fillStyle = "#acd8d8";
    ctx.font = "600 18px Barlow";
    ctx.fillText(getCircuit(activeResult.trackId).name, 45, 659);
    ctx.fillStyle = "#fff0cb";
    ctx.font = '700 32px "Barlow Condensed"';
    ctx.fillText(`${getDriver(activeResult.driverId)?.name || "YOU"} / ${getVehicle(activeResult.vehicleId || "hellcat").name}`, 45, 707);
    ctx.textAlign = "right";
    ctx.fillStyle = "#f8d595";
    ctx.font = '800 44px "Barlow Condensed"';
    ctx.fillText(`P${activeResult.position} · ${formatTime(activeResult.time)}`, 1155, 675);
    ctx.font = "600 17px Barlow";
    ctx.fillText(activeResult.challenge ? "LOANER CHALLENGE" : `+$${activeResult.reward.toLocaleString()} WINNINGS BANKED`, 1155, 712);
    canvas.toBlob((blob) => {
      if (blob && this.result === activeResult) this.download(blob, "png", activeResult);
    }, "image/png");
  }
  download(blob, extension, result = this.result) {
    if (!result) return;
    const url = URL.createObjectURL(blob), link = document.createElement("a");
    link.href = url;
    link.download = `riff-rally-${result.trackId}-highlight.${extension}`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 3e4);
  }
  stop(forget = false) {
    clearTimeout(this.timer);
    this.timer = null;
    if (this.exportState) {
      this.exportState.cancelled = true;
      if (this.exportState.recorder.state !== "inactive") this.exportState.recorder.stop();
      this.exportState.stream.getTracks().forEach((t) => t.stop());
      this.exportState = null;
    }
    if (this.stage) {
      this.world.disposeCar(this.stage.car);
      disposeStage(this.stage.scene);
      this.stage = null;
    }
    for (const state of this.savedCars || []) {
      state.mesh.position.copy(state.position);
      state.mesh.rotation.copy(state.rotation);
      state.mesh.visible = state.visible;
      state.mesh.userData.flames.forEach((f, i) => f.visible = state.flames[i]);
      state.mesh.userData.wheels.forEach((o, i) => o.rotation.x = state.wheels[i]);
      (state.mesh.userData.steering || []).forEach((o, i) => o.rotation.y = state.steering[i]);
    }
    this.savedCars = null;
    if (this.ghost) this.ghost.visible = this.ghostVisible;
    this.ghost = null;
    this.type = null;
    this.playing = false;
    this.world.finishView = null;
    delete document.body.dataset.finishView;
    this.audio.stopFinishSting?.();
    if (forget) {
      this.result = null;
      this.html = null;
    }
  }
}
function trialsMenu(view) {
  const { entry, imported, error, targetTime } = view, track = getCircuit(entry.trackId), planet = getPlanet(track.planet), vehicle2 = getVehicle(entry.vehicleId),
 driver = getDriver(entry.driverId), best = bestGhost(entry), code = encodeChallenge(entry, targetTime ?? best?.time), records = readGhosts();
  return `<section class="trial-club" style="--trial-accent:${planet.accent}"><span class="eyebrow">YOUR NEXT RIVAL IS YOU</span><h2 id="modal-title">TIME <span>TRIAL CLUB.</span></h2><p class="modal-intro">Three laps. One car. A ghost to chase.</p><div class="trial-build"><img src="${"./"}vehicles/${vehicle2.id}-0.webp" alt="${vehicle2.name}" width="640" height="400"/><div><span>${imported ? "LOANER CHALLENGE" : "YOUR CURRENT BUILD"} · ${planet.name}</span><h3>${track.name}</h3><b>${vehicle2.name} / ${driver?.name || "NO DRIVER BONUS"}</b><p>${driver?.bonus || "Base vehicle stats"} · Corner assist ${entry.assist ? "on" : "off"}</p></div></div><div class="trial-tune">${UPGRADE_KEYS.map((k) => `<span>${UPGRADE_INFO[k].name}<b>${entry.upgrades[k]} / 6</b></span>`).join("")}</div><div class="trial-targets"><div><span>BUILD PERSONAL BEST</span><b>${formatTime(best?.time)}</b><small>${best ? "GHOST READY · SAME BUILD & SEED" : "COMPLETE A RUN TO RECORD A GHOST"}</small></div><div><span>${targetTime ? "CHALLENGE TARGET" : "HAZARD SEED"}</span><b>${targetTime ? formatTime(targetTime) : entry.seed.toString(16).toUpperCase().padStart(8,
 "0")}</b><small>FIXED TRACK, DRIVER, TUNE & ASSIST</small></div></div><p class="trial-rules">${imported ? "The exact car and tune are loaned to you, even on locked worlds. Challenge runs save personal ghosts but earn no cash, style or tour progress. Your career build stays safe." : "Your fastest complete run becomes a translucent, non-colliding ghost. Changing the car, driver, tune, assist or hazard seed creates a separate comparison. Regular time attacks still pay event winnings."} The six most recently improved builds are stored locally.</p><button class="button button-primary trial-start" data-action="trial-start">${imported ? "RACE THIS CHALLENGE" : "CHASE YOUR GHOST"} ↗</button><section class="trial-share"><h3>PASS THE CHALLENGE.</h3><p>A code fixes the full build and layout. Your recorded target time travels with it; the ghost itself stays in your browser.</p><label for="trial-code-output">CHALLENGE CODE</label><textarea id="trial-code-output" data-code="${code}" rows="2" readonly spellcheck="false">${code}</textarea><div class="trial-share-actions"><button class="button button-secondary" data-action="trial-copy-code">COPY CODE</button><button class="button button-secondary" data-action="trial-copy-link">COPY SHARE LINK ↗</button></div></section><form id="trial-import-form"><label for="trial-import">GOT A CHALLENGE?</label><textarea id="trial-import" rows="2" placeholder="Paste a code or share link…" maxlength="1800" spellcheck="false" aria-describedby="trial-error"></${
""}textarea><p id="trial-error" role="status">${error || ""}</p><button type="submit" class="button button-secondary">PREVIEW CHALLENGE →</button></form><div class="modal-actions"><button class="button button-secondary" data-action="close-trials">BACK</button>${imported ? '<button class="button button-secondary" data-action="trials">USE MY CAREER BUILD</button>' : ""}<button class="trial-clear" data-action="trial-clear-confirm">CLEAR LOCAL GHOSTS (${records.length}/${MAX_GHOSTS})</button></div></section>`;
}
function ghostResults(result) {
  if (!result.trial) return "";
  const g = result.ghost || {}, target = result.targetTime, delta = g.delta;
  return `<section class="ghost-result"><span>${g.saved ? "NEW BUILD PERSONAL BEST" : g.reason ? "GHOST NOT SAVED" : "BUILD TIME TRIAL"}</span><h3>${g.saved ? g.previous === null ? "YOUR FIRST GHOST IS READY." : "YOUR GHOST JUST GOT FASTER." : delta !== null && delta !== void 0 ? `${Math.abs(delta).toFixed(2)}s ${delta < 0 ? "AHEAD OF" : "BEHIND"} YOUR GHOST` : "FIRST RUN ON THIS BUILD."}</h3><p>${g.reason || "Ghost comparisons use this exact car, driver, upgrades, braking assist and hazard seed."}</p>${target ? `<b>${result.time <= target ? "TARGET BEATEN" : "TARGET STILL STANDS"} · ${Math.abs(result.time - target).toFixed(2)}s ${result.time <= target ? "FASTER" : "TO FIND"}</b>` : ""}<button class="button button-secondary" data-action="trial-share-result">SHARE THIS RUN’S CHALLENGE ↗</button></section>`;
}
function customWorkshop(save2, draft = save2.custom || stockCustom(), previewLivery = save2.livery) {
  const score = save2.style?.score || 0, locked = Object.keys(CUSTOM_PARTS).map((slot) => customPart(slot, draft[slot])).filter((p) => p.required > score),
 needed = Math.max(0, ...locked.map((p) => p.required)) - score;
  const changed = Object.keys(CUSTOM_PARTS).some((k) => draft[k] !== save2.custom?.[k]) || previewLivery !== save2.livery;
  return `<div class="custom-workshop"><div class="custom-heading"><div><span class="eyebrow">YOUR FLEET. YOUR SIGNATURE.</span><h3>MAKE AN <span>ENTRANCE.</span></h3></div><b>${score.toLocaleString()}<small>CAREER STYLE</small></b></div><p class="custom-intro">Try every part in the showroom. Bank ROCKSTAR combos to earn them, then equip your look across the fleet. All parts are cosmetic.</p>${previewLivery !== "stock" ? '<p class="custom-crown">★ YOUR CHAMPION LIVERY IS ACTIVE. PREVIEW A GRAPHIC TO REPLACE IT.</p>' : ""}${Object.entries(CUSTOM_PARTS).map(([slot,
 parts]) => `<section class="custom-section"><h4>${CUSTOM_LABELS[slot]}<small>${parts.filter((p) => customOwned(save2, slot, p.id)).length} / ${parts.length} OWNED</small></h4><div class="custom-options">${parts.map((p) => {

    const owned = customOwned(save2, slot, p.id), selected = draft[slot] === p.id;
    return `<button data-custom-slot="${slot}" data-custom-id="${p.id}" aria-pressed="${selected}" aria-label="Preview ${p.name}${owned ? "" : ", unlock at " + p.required + " career style"}" class="${owned ? "owned" : "locked"}" style="--part-color:${p.color}"><i class="part-icon ${slot} ${p.id}">${slot === "decal" ? "ϟ" : slot === "wheels" ? "◉" : slot === "exhaust" ? "≋" : "↗"}</i><b>${p.name}</b><small>${owned ? selected ? "SELECTED" : "OWNED" : p.required.toLocaleString() + " STYLE"}</small></button>`;
  }).join("")}</div></section>`).join("")}<div class="custom-apply"><div><strong>${locked.length ? "PREVIEWING LOCKED PARTS" : changed ? "LOOK READY TO EQUIP" : "YOUR EQUIPPED LOOK"}</strong><small>${locked.length ? `Earn ${Math.max(0,
 needed).toLocaleString()} more career style for this look.` : "Preview changes save only when you equip. Champion liveries are below."}</small></div><button class="button button-primary" data-custom-equip ${locked.length || !changed ? "disabled" : ""}>EQUIP LOOK ↗</button><button class="custom-cancel" data-custom-cancel>RESET PREVIEW</button></div></div>`;
}
function customUnlockNotice(parts) {
  return parts.length ? `<div class="custom-unlocks"><span>NEW CUSTOM PARTS UNLOCKED</span><p>${parts.map((p) => p.name).join(" · ")}</p><small>Try them in the garage’s STYLE SHOP.</small></div>` : "";
}
const $$5 = (id2) => document.getElementById(id2);
function mountComboHUD() {
  const el = document.createElement("aside");
  el.id = "rockstar";
  el.className = "rockstar";
  el.setAttribute("aria-label", "Rockstar driving combo");
  el.innerHTML = '<div class="combo-top"><span id="combo-rank">ROCKSTAR</span><strong id="combo-multiplier">×1</strong><b id="combo-points">0</b></div><div class="combo-timer"><i id="combo-fill"></i></div><p id="combo-move">DRIFT · PASS · JUMP</p><small id="combo-bank">STYLE PAYS AT THE FINISH</small>';
  $$5("race-hud").append(el);
}
function updateComboHUD(race2) {
  const c = race2.combo;
  if (!c) return;
  const active = c.pending > 0, el = $$5("rockstar");
  el.dataset.state = active ? "active" : c.noticeTime > 0 && c.notice.startsWith("CHAIN LOST") ? "lost" : c.noticeTime > 0 ? "banked" : "idle";
  el.dataset.tier = c.multiplier;
  $$5("combo-rank").textContent = c.chain >= 9 ? "ROCKSTAR" : c.chain >= 5 ? "HEADLINER" : c.chain >= 3 ? "ON A ROLL" : "ROCKSTAR";
  $$5("combo-multiplier").textContent = "×" + c.multiplier;
  $$5("combo-points").textContent = String(c.pending || c.banked);
  $$5("combo-fill").style.transform = `scaleX(${c.remaining / COMBO_WINDOW})`;
  $$5("combo-move").textContent = c.noticeTime > 0 ? c.notice : active ? `LINK ANOTHER MOVE · ${c.remaining.toFixed(1)}s` : "DRIFT · PASS · JUMP";
  $$5("combo-bank").textContent = race2.challenge ? "LOANER RUN · STYLE NOT BANKED" : active ? `${c.chain} MOVES · KEEP DRIVING TO BANK` : `${c.banked.toLocaleString()} BANKED · +$${c.cash} AT FINISH`;
}
function comboResults(result, save2) {
  const c = result.combo;
  if (!c) return "";
  return `<section class="combo-result"><div><span>ROCKSTAR STYLE</span><strong>${c.score.toLocaleString()}</strong><b>+$${c.cash} BONUS</b></div><p>BEST CHAIN <b>${c.best.toLocaleString()} PTS / ${c.bestChain} MOVES</b> · ${c.chains} BANKED</p><small>${(save2.style?.score || 0).toLocaleString()} CAREER STYLE · EARN CUSTOM PARTS IN THE GARAGE</small></section>`;
}
function comboHelp() {
  return `<section class="racecraft-help"><h3>PLAY IT LIKE A ROCKSTAR</h3><p>Link drift boosts, slingshots, overtakes, jump landings and clean corners within six seconds. Every two extra moves increases your multiplier, up to ×5. Mixing three move types adds variety points. Keep driving cleanly until the timer empties to bank the chain. Long chains bank automatically after 15 seconds.</p><p>Hard contact, hazards, reversing and sustained dirt drop the current chain. Banked points stay safe for this race. Complete the event to collect up to $${STYLE_CASH_CAP} in style cash and career style toward custom parts. Restarting or quitting discards that run’s rewards.</p></section>`;
}
const angleDiff$1 = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
function buildTrackFeatures(track) {
  const turnAt = (t) => {
    const a = track.at(t - 0.025), b = track.at(t + 0.025);
    return angleDiff$1(Math.atan2(b.tx, b.tz), Math.atan2(a.tx, a.tz));
  };
  const candidates = [], corners = [];
  for (let t = 0.035; t < 0.965; t += 3 / track.length) {
    const a = track.at(t - 9 / track.length), b = track.at(t + 9 / track.length);
    const turn = Math.abs(angleDiff$1(Math.atan2(a.tx, a.tz), Math.atan2(b.tx, b.tz)));
    if (turn > 0.18) candidates.push({ t, turn });
  }
  candidates.sort((a, b) => b.turn - a.turn);
  for (const corner of candidates) if (corners.length < 8 && corners.every((c) => Math.abs(c.t - corner.t) * track.length > 65)) corners.push(corner);
  track.cleanCorners = corners.sort((a, b) => a.t - b.t);
  track.boostPads = track.boosts.map((t) => ({ t, lane: -Math.sign(turnAt(t) || 1) * track.width * 0.25, width: 6.5 }));
  track.supplies = Array.from({ length: 9 }, (_, i) => {
    const t = 0.07 + i * 0.108, type = ["rocket", "repair", "nitro"][i % 3], inside = -Math.sign(turnAt(t) || 1);
    return { t, type, lane: type === "repair" ? -inside * track.width * 0.3 : type === "nitro" ? inside * track.width * 0.24 : 0 };
  });
  let best = null;
  for (let t = 0.14; t < 0.82; t += 0.012) for (const span of [0.05, 0.065, 0.08]) {
    const a = track.at(t), b = track.at(t + span), turn = turnAt(t + span / 2);
    if (Math.abs(turn) < 0.45) continue;
    const side = -Math.sign(turn), lane = side * track.width * 0.25;
    const start = { x: a.x + a.nx * lane, z: a.z + a.nz * lane };
    const intended = { x: b.x + b.nx * lane, z: b.z + b.nz * lane };
    const distance2 = Math.hypot(intended.x - start.x, intended.z - start.z);
    if (distance2 < 20 || distance2 > 53) continue;
    const angle = snapHeading(Math.atan2(intended.x - start.x, intended.z - start.z));
    const end = { x: start.x + Math.sin(angle) * distance2, z: start.z + Math.cos(angle) * distance2 };
    const landing = track.nearest(end.x, end.z), middle = track.nearest((start.x + end.x) / 2, (start.z + end.z) / 2);
    const startError = Math.abs(angleDiff$1(angle, Math.atan2(a.tx, a.tz)));
    const endError = Math.abs(angleDiff$1(angle, Math.atan2(landing.tx, landing.tz)));
    const progress2 = landing.t - t, saved = progress2 * track.length - distance2;
    if (landing.dist > track.width / 2 - 3 || middle.dist > track.width / 2 + 5 || progress2 < 0.025 || progress2 > 0.12 || startError > 0.7 || endError > 0.8 || saved < 2) continue;
    const score = saved - startError * 2 - endError * 2;
    if (!best || score > best.score) best = { id: "jump-cut", start, end, t, endT: landing.t, span: progress2, angle, distance: distance2, lane,
 width: 6, score, saved };
  }
  track.shortcuts = best ? [best] : [];
}
const angleDiff = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const wrap = (t) => t >= 0 && t < 1 ? t : (t % 1 + 1) % 1;
function buildTrackGaps(track) {
  const stage = ["aurelia", "nivalis", "verdant", "pyrax", "neonova", "axiom"].indexOf(track.planet);
  track.deckHeight = 18 + stage * 2;
  const count2 = stage < 1 ? 1 : 2, steps = Math.ceil((14 + stage * 1.5) / track.length * track.sampleCount), candidates = [];
  for (let i = 100; i < track.sampleCount - 100 - steps; i += 3) {
    const startT = i / track.sampleCount, endT = (i + steps) / track.sampleCount;
    if (track.shortcuts.some((c) => startT < c.endT + 35 / track.length && endT > c.t - 35 / track.length)) continue;
    const a = track.at(startT), b = track.at(endT), angle = Math.atan2(b.x - a.x, b.z - a.z);
    let bend = 0;
    for (const off of [-35, -20, 0, 14 + stage * 1.5, 35, 50]) {
      const p = track.at(startT + off / track.length);
      bend += Math.abs(angleDiff(Math.atan2(p.tx, p.tz), angle));
    }
    candidates.push({ startT, endT, start: a, end: b, angle, length: steps * track.length / track.sampleCount, score: bend });
  }
  candidates.sort((a, b) => a.score - b.score);
  track.gaps = [];
  for (const candidate of candidates) {
    if (track.gaps.length === count2) break;
    if (track.gaps.some((g) => Math.abs(g.startT - candidate.startT) * track.length < 150)) continue;
    track.gaps.push({ ...candidate, id: `broken-span-${track.gaps.length + 1}`, rampLength: 9, rampHeight: 1.25, minSpeed: Math.ceil((candidate.length + 2) / 0.95) });
  }
  track.gaps.sort((a, b) => a.startT - b.startT);
  track.gapAt = (t) => track.gaps.find((g) => wrap(t) >= g.startT && wrap(t) < g.endT);
  track.gapZone = (t, before = 35, after = 18) => track.gaps.find((g) => wrap(t) >= g.startT - before / track.length && wrap(t) < g.endT + after / track.length);
  track.upcomingGap = (t, distance2 = 55) => track.gaps.find((g) => {
    const d = wrap(g.startT - wrap(t)) * track.length;
    return d < distance2;
  });
  track.rampHeight = (t) => {
    t = wrap(t);
    const g = track.gaps.find((g2) => t >= g2.startT - g2.rampLength / track.length && t <= g2.startT);
    return g ? g.rampHeight * Math.max(0, 1 - (g.startT - t) * track.length / g.rampLength) : 0;
  };
  track.safeRespawnT = (t) => {
    const g = track.gapZone(t, 10, 4);
    return g ? g.startT - 30 / track.length : wrap(t);
  };
  for (const item of [...track.supplies, ...track.boostPads]) for (let i = 0; i < 100 && track.gapZone(item.t, 35, 22); i++) item.t = wrap(item.t + 4 / track.length);
}
const cache = /* @__PURE__ */ new Map();
function createTrack(id2 = "redrock") {
  if (cache.has(id2)) return cache.get(id2);
  const definition = getCircuit(id2), curve = new CatmullRomCurve3(definition.points.map(([x, z]) => new Vector3(x, 0, z)), true, "centripetal");
  curve.arcLengthDivisions = 2400;
  curve.updateArcLengths();
  const length = curve.getLength(), sampleCount = 900;
  const samples = Array.from({ length: sampleCount }, (_, i) => {
    const t = i / sampleCount, p = curve.getPointAt(t), v = curve.getTangentAt(t).normalize();
    return { x: p.x, z: p.z, tx: v.x, tz: v.z, nx: -v.z, nz: v.x, t };
  });
  const bounds = { minX: Math.min(...samples.map((p) => p.x)), maxX: Math.max(...samples.map((p) => p.x)), minZ: Math.min(...samples.map((p) => p.z)),
 maxZ: Math.max(...samples.map((p) => p.z)) };
  bounds.centerX = (bounds.minX + bounds.maxX) / 2;
  bounds.centerZ = (bounds.minZ + bounds.maxZ) / 2;
  bounds.width = bounds.maxX - bounds.minX;
  bounds.depth = bounds.maxZ - bounds.minZ;
  const track = {
    ...definition,
    curve,
    length,
    sampleCount,
    samples,
    bounds,
    boostWidth: Math.min(13, definition.width - 5),
    at(t) {
      t = (t % 1 + 1) % 1;
      const f = t * sampleCount, i = Math.floor(f), a = samples[i], b = samples[(i + 1) % sampleCount], q = f - i, tx = MathUtils.lerp(a.tx,
 b.tx, q), tz = MathUtils.lerp(a.tz, b.tz, q);
      return { x: MathUtils.lerp(a.x, b.x, q), z: MathUtils.lerp(a.z, b.z, q), tx, tz, nx: -tz, nz: tx, t };
    },
    nearest(x, z, hint = -1) {
      let best = Infinity, index = 0;
      const start = hint < 0 ? 0 : hint - 55, end = hint < 0 ? sampleCount : hint + 56;
      for (let k = start; k < end; k++) {
        const i = (k % sampleCount + sampleCount) % sampleCount, p2 = samples[i], d = (p2.x - x) ** 2 + (p2.z - z) ** 2;
        if (d < best) {
          best = d;
          index = i;
        }
      }
      if (best > 625 && hint >= 0) return this.nearest(x, z);
      const p = samples[index];
      return { ...p, index, dist: Math.sqrt(best), lateral: (x - p.x) * p.nx + (z - p.z) * p.nz };
    },
    strip(inner, outer, y, ramps = true) {
      const vertices = [], uv = [], indices = [];
      for (let i = 0; i <= sampleCount; i++) {
        const p = samples[i % sampleCount], height = y + (ramps ? this.rampHeight(p.t) : 0);
        for (const off of [inner, outer]) {
          vertices.push(p.x + p.nx * off, height, p.z + p.nz * off);
          uv.push(i / sampleCount * length / 12, off === inner ? 0 : 1);
        }
        if (i < sampleCount && !this.gapAt((i + 0.5) / sampleCount)) {
          const k = i * 2;
          indices.push(k, k + 1, k + 2, k + 1, k + 3, k + 2);
        }
      }
      const g = new BufferGeometry();
      g.setAttribute("position", new Float32BufferAttribute(vertices, 3));
      g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
      g.setIndex(indices);
      g.computeVertexNormals();
      return g;
    }
  };
  buildTrackFeatures(track);
  buildTrackGaps(track);
  cache.set(id2, track);
  return track;
}
const money$2 = (n2) => "$" + n2.toLocaleString();
const base$1 = (path) => `${"./"}${path}`;
function cupTable(meeting2) {
  return `<div class="cup-scoreboard"><div class="cup-score-labels"><span>DRIVER</span><span>R1</span><span>R2</span><span>R3</span><span>PTS</span></div>${cupStandings(meeting2).map((row,
 i) => `<div class="cup-score-row ${row.id === 0 ? "you" : ""}"><b><i style="background:${DRIVER_COLORS[row.id]}"></i>${i + 1}. ${DRIVER_NAMES[row.id]}</b>${[0,
 1, 2].map((n2) => `<span>${row.rounds[n2] ?? "—"}</span>`).join("")}<strong>${row.points}</strong></div>`).join("")}</div>`;
}
function cupProgress(cup, meeting2) {
  return `<ol class="cup-route">${cup.tracks.map((id2, i) => `<li class="${i < meeting2.results.length ? "done" : i === meeting2.results.length ? "next" : ""}"><i>${i < meeting2.results.length ? "✓" : i + 1}</i><span>${getCircuit(id2).shortName}<small>${i < meeting2.results.length ? "FINISHED" : i === meeting2.results.length ? "NEXT ROUND" : "COMING UP"}</small></span></li>`).join("")}</ol>`;
}
function eventsMenu(save2, planetId, trackId) {
  const planet = getPlanet(planetId), cup = getCup(planet.id), track = getCircuit(trackId), open = planetUnlocked(save2.campaign, planet.id),
 active = activeCupRound(save2), record = save2.championship.records[cup.id];
  const budget = sectorBudgets(createTrack(track.id)).reduce((a, b) => a + b, 0), last = save2.championship.last;
  return `<div class="events-menu" style="--event-accent:${planet.accent}"><span class="eyebrow">MORE WAYS TO MAKE SOME NOISE</span><h2 id="modal-title">THE <span>ENCORE.</span></h2><p class="modal-intro">Enter a cup, survive the cut, or put down your cleanest lap.</p><nav class="event-worlds" aria-label="Event worlds">${PLANETS.map((p) => `<button data-event-planet="${p.id}" aria-pressed="${p.id === planet.id}"><img src="${base$1(`planets/${p.id}.webp`)}" alt="" width="42" height="42"/><span>${p.name}${planetUnlocked(save2.campaign,
 p.id) ? "" : " ◇"}</span></button>`).join("")}</nav>${active ? `<section class="cup-resume"><div><span>CUP IN PROGRESS</span><h3>${active.cup.name}</h3><p>Round ${active.round + 1} of 3 · ${getCircuit(active.trackId).name}</p></div><button class="button button-primary" data-action="cup-next">RESUME CUP ↗</button></section>` : ""}<section class="event-cup"><div class="cup-cover"><img src="${base$1(`planets/${planet.id}.webp`)}" alt="" width="200" height="200"/><span class="cup-emblem" aria-hidden="true"><svg width="95" height="110" viewBox="0 0 95 110" fill="none"><path d="M27 14h41v31c0 20-9 27-20.5 27S27 65 27 45Z" fill="#ffd68b"/><path d="M27 23H13v14c0 16 14 20 19 20M68 23h14v14c0 16-14 20-19 20" stroke="#f1b967" stroke-width="7"/><path d="M48 72v19M30 96h36" stroke="#ffd68b" stroke-width="9"/><path d="m48 27 4 9 10 1-8 7 2 10-8-5-9 5 2-10-7-7 10-1Z" fill="#c08743"/></svg></span></div><div class="cup-copy"><span class="eyebrow">THREE RACES · ONE CHAMPIONSHIP</span><h3>${cup.name}</h3><p>Race all three ${planet.name} circuits. Every finish earns winnings and tour points. Tune up between rounds, then chase the cup bonus.</p><div class="cup-ticket"><span>WINNER’S BONUS <b>${money$2(cupBonus(cup.id,
 1))}</b></span><span>YOUR RECORD <b>${record.wins} WINS / ${record.completions} CUPS</b></span></div><button class="button button-primary" data-enter-cup="${cup.id}" ${!open || active ? "disabled" : ""}>${!open ? "UNLOCK THIS WORLD" : active ? "FINISH YOUR CURRENT CUP" : "ENTER THE CUP ↗"}</button></div></section>${active?.cup.id === cup.id ? cupProgress(cup,
 active.meeting) + cupTable(active.meeting) : `<div class="cup-circuits">${cup.tracks.map((id2, i) => `<span>${i + 1} / ${getCircuit(id2).shortName}</span>`).join("")}</div>`}<p class="event-fineprint">Cup points: ${CUP_POINTS.join(" / ")}. Ties use most wins, then seconds, thirds and final-round placing. Every cup position earns a bonus. Progress saves after each round.</p><div class="event-track-picker"><div><span class="eyebrow">SINGLE EVENTS</span><h3>CHANGE THE RULES.</h3></div><label>YOUR CIRCUIT<select id="event-track">${planet.tracks.map((id2) => `<option value="${id2}" ${track.id === id2 ? "selected" : ""}>${getCircuit(id2).name}</option>`).join("")}</select></label></div><div class="event-cards">${RACE_FORMATS.slice(1).map((f) => {

    const best = save2.eventRecords?.[`${f.id}:${track.id}`];
    return `<article class="event-card"><i>${f.icon}</i><span>${f.label}</span><h3>${f.name}</h3><p>${f.description}</p><small>${f.id === "elimination" ? "25s PER CUT · EVERY POSITION PAYS" : f.id === "sprint" ? `GOLD ≤ ${formatTime((budget * 2 + 4) * 0.83)} · SILVER ≤ ${formatTime((budget * 2 + 4) * 0.96)}` : `GOLD ≤ ${formatTime((budget * 3 + 4) * 0.83)} · SILVER ≤ ${formatTime((budget * 3 + 4) * 0.96)}`}</small><div class="event-record">${best ? `${best.medal ? best.medal.toUpperCase() + " MEDAL · " : ""}${best.bestTime ? "BEST " + formatTime(best.bestTime) : best.bestGates + " / 8 GATES"}` : "YOUR FIRST MARK IS WAITING"}</div><button class="button button-secondary" data-start-format="${f.id}" data-event-track="${track.id}" ${open ? "" : "disabled"}>${open ? "START EVENT ↗" : "WORLD LOCKED"}</button></article>`;
  }).join("")}</div><p class="event-fineprint">${LEAGUES[planet.id].name} · Suggested tune: ${LEAGUES[planet.id].recommended}. Solo events use a repeatable hazard layout. Their medals and records are separate from the tour; cup rounds still earn tour points.</p>${last ? `<details class="last-cup"><summary>LAST CUP · ${getCup(last.cupId).name}</summary>${cupTable(last)}</details>` : ""}<div class="modal-actions"><button class="button button-primary" data-action="trials">GHOSTS & CHALLENGE CODES ↗</button><button class="button button-secondary" data-action="close-events">BACK</button><button class="button button-secondary" data-action="tour">EXPLORE THE TOUR ↗</button>${active ? '<button class="button button-secondary cup-abandon" data-action="cup-abandon-confirm">ABANDON CURRENT CUP</button>' : ""}</div></div>`;
}
function cupRoundResult(settlement) {
  const { cup, meeting: meeting2, complete, bonus, position } = settlement;
  return `<section class="cup-result" style="--event-accent:${cup.accent}"><span class="eyebrow">${complete ? "CHAMPIONSHIP COMPLETE" : `ROUND ${meeting2.results.length} / 3 BANKED`}</span><h3>${cup.name}</h3>${cupProgress(cup,
 meeting2)}${cupTable(meeting2)}<p>${complete ? `CUP POSITION ${position} · ${money$2(bonus)} CHAMPIONSHIP BONUS INCLUDED BELOW` : "Your cup is saved. Visit the garage or head straight to the next round."}</p></section>`;
}
function eventResultIntro(result, settlement) {
  const event = result.event, format = getFormat(result.mode), medal = event.medal;
  const titles = { elimination: result.position === 1 ? "LAST <span>STANDING.</span>" : "CAUGHT <span>OUT.</span>", sprint: event.success ? "CLOCK <span>CRUSHED.</span>" : "TIME’S <span>UP.</span>",
 "time-attack": settlement?.newBest ? settlement.previousBest === null ? "FIRST <span>MARK.</span>" : "PERSONAL <span>BEST.</span>" : "RUN <span>COMPLETE.</span>" };
  const description = result.mode === "elimination" ? result.position === 1 ? "You survived every cut. The road is yours." : `Eliminated in position ${result.position}. Your winnings are banked. Come back swinging.` : result.mode === "sprint" ? event.success ? `All eight gates cleared with ${event.remaining.toFixed(1)} seconds in hand.` : `${event.gates} of 8 checkpoints reached. Tune your car, save boost for the straights, and try again.` : "Three laps on your own terms. Carry that momentum into the next run.";
  return { title: titles[result.mode], description, html: `<section class="event-result"><span class="event-medal ${medal || "unfinished"}">${medal ? "★ " + medal.toUpperCase() + " MEDAL" : "◷ KEEP CHASING"}</span><h3>${format.label}</h3>${result.mode === "sprint" ? `<div class="sprint-gates" aria-label="${event.gates} of 8 gates reached">${Array.from({
 length: 8 }, (_, i) => `<i class="${i < event.gates ? "complete" : ""}">${i < event.gates ? "✓" : i + 1}</i>`).join("")}</div>` : result.mode === "time-attack" ? `<p>${settlement?.previousBest ? `${settlement.newBest ? "FASTER BY" : "OFF YOUR BEST BY"} ${Math.abs(result.time - settlement.previousBest).toFixed(2)}s` : "FIRST RECORDED RUN ON THIS CIRCUIT"}</p>` : `<p>${4 - event.eliminated.length} CAR${4 - event.eliminated.length === 1 ? "" : "S"} LEFT AT THE FLAG</p>`}<small>${settlement?.newBest ? "NEW CIRCUIT EVENT RECORD · " : ""}EVENT RECORDS SAVE SEPARATELY FROM THE TOUR</small></section>` };
}
const base = () => "./";
const regular = { dusty: { name: "DUSTY", color: "#ffd06d" }, viper: { name: "VIPER", color: "#b595f4" }, roadkill: { name: "ROADKILL", color: "#82cfaa" } };
function mountRaceRadio(audio2) {
  const root = document.createElement("aside");
  root.id = "race-radio";
  root.className = "race-radio hidden";
  root.setAttribute("role", "status");
  root.setAttribute("aria-live", "polite");
  root.setAttribute("aria-atomic", "true");
  document.body.append(root);
  audio2.onRadioLine = (clip) => {
    root.classList.toggle("hidden", !clip);
    if (!clip) {
      root.replaceChildren();
      delete root.dataset.speaker;
      return;
    }
    audio2.lastRadioClip = clip;
    const driver = getDriver(clip.actor), champion = getChampion(clip.actor), speaker = driver || champion || regular[clip.actor];
    if (!speaker) return;
    root.dataset.speaker = clip.actor;
    root.style.setProperty("--radio-accent", speaker.color);
    const face = driver ? `intro/${clip.actor}.webp` : champion ? `champions/${clip.actor}.webp` : null;
    root.innerHTML = `${face ? `<img src="${base() + face}" alt="" width="50" height="50"/>` : '<i class="radio-roundel" aria-hidden="true">♫</i>'}<div><span class="radio-caller">${speaker.name} <small>${driver ? "COCKPIT RADIO" : "RIVAL FREQUENCY"}</small></span><p></p></div><span class="radio-wave" aria-hidden="true"><i></i><i></i><i></i></span>`;
    root.querySelector("p").textContent = clip.text;
  };
}
const celebrations = { roxy: ["DUST & GLORY", "✦"], kira: ["ICE IN THE VEINS", "❄"], moss: ["FULL BLOOM", "❧"], cinder: ["FORGED IN FIRST", "◆"],
 jett: ["AFTERHOURS ENCORE", "ϟ"] };
function driverCelebration(id2, position, clip) {
  const driver = getDriver(id2);
  if (!driver) return "";
  const won = position === 1, [title, motif] = celebrations[id2], quote = clip?.actor === id2 && ["win", "finish"].includes(clip.event) ? clip.text : "";
  return `<section class="driver-celebration ${won ? "victory" : "finished"}" data-driver="${id2}" style="--driver-accent:${driver.color}"><div class="celebration-stage" aria-hidden="true"><i class="celebration-halo"></i>${Array.from({
 length: 5 }, (_, i) => `<b class="celebration-motif" style="--n:${i}">${motif}</b>`).join("")}<img src="${base()}intro/${id2}.webp" alt="" width="96" height="96"/></div><div><span>${won ? title : "THE ROAD GOES ON"}</span><h3>${driver.name}</h3><p>${quote || (won ? "A win for your homeworld. Make some noise." : "Winnings banked. Your next chapter starts in the garage.")}</p></div></section>`;
}
const sable = { "text": "You're on my turf, hotshot. Follow my dust, if you can.", "voices": { "af_bella": 1 }, "language": "en-us", "speed": 1.02 };
const kelvin = { "text": "Every corner has one perfect line. You are about to see it.", "voices": { "bm_lewis": 1 }, "language": "en-gb", "speed": 0.98 };
const bloomfang = { "text": "Welcome to my jungle. Try not to become part of the scenery.", "voices": { "am_santa": 1 }, "language": "en-us",
 "speed": 1.03 };
const brimstone = { "text": "Hear that engine? That is your warning. Welcome to the furnace.", "voices": { "am_eric": 1 }, "language": "en-us",
 "speed": 0.93 };
const vesper = { "text": "The city never sleeps. Neither does the champion. Keep up.", "voices": { "bf_lily": 1 }, "language": "en-gb", "speed": 1 };
const greetings$1 = {
  sable,
  kelvin,
  bloomfang,
  brimstone,
  vesper
};
const asset$1 = (path) => `${"./"}${path}`;
const money$1 = (n2) => "$" + n2.toLocaleString();
function championCard(save2, planetId, compact = false) {
  const c = planetChampion(planetId);
  if (!c) return "";
  const record = save2.champions?.[c.id], ready = championAvailable(save2, c.id);
  return `<button class="champion-card ${compact ? "compact" : ""}" data-champion="${c.id}" style="--champion:${c.accent}" aria-label="Meet ${c.name}, ${c.title}"><img src="${asset$1(`champions/${c.id}.webp`)}" width="96" height="96" alt="" loading="lazy"/><span><small>${record?.wins ? "★ CHAMPION DEFEATED" : "OPTIONAL WORLD SHOWDOWN"}</small><b>${c.name}</b><em>${ready ? "Meet your rival · Win " + c.liveryName : "Meet the champion · 3 tour finishes to challenge"}</em></span><i>↗</i></button>`;
}
function championBriefing(save2, c) {
  const ready = championAvailable(save2, c.id), planet = getPlanet(c.planet), record = save2.champions?.[c.id];
  const requirement = !planetUnlocked(save2.campaign, c.planet) ? `Open ${planet.name} in the tour to reach this showdown.` : `Finish ${Math.max(0,
 3 - save2.campaign.planets[c.planet].races)} more tour race${3 - save2.campaign.planets[c.planet].races === 1 ? "" : "s"} on ${planet.name} to earn your invitation.`;
  return `<article class="champion-briefing" style="--champion:${c.accent}"><div class="champion-art"><img src="${asset$1(`champions/${c.id}.webp`)}" width="640" height="640" alt="${c.name}, ${c.title.toLowerCase()}"/><div><span>${planet.name} CHAMPION</span><h2 id="modal-title">${c.name}</h2><p>${c.title}</p></div><button class="champion-replay" data-champion-voice="${c.id}" aria-label="Replay ${c.name}'s introduction">♫ HEAR THE CHAMPION</button></div><div class="champion-dossier"><span class="eyebrow">TWO DRIVERS. THREE LAPS. ONE CROWN.</span><blockquote>“${greetings$1[c.id].text}”</blockquote><div class="champion-machine"><img src="${asset$1(`champions/${c.id}-car.webp`)}" width="160" height="100" alt="${c.carName}, ${getVehicle(c.vehicle).name} with ${c.liveryName} paint"/><div><small>SIGNATURE MACHINE</small><h3>${c.carName}</h3><p>${getVehicle(c.vehicle).name} · ${c.specialty}</p></div></div><p class="champion-style">${c.style}</p><div class="champion-tip"><b>PIT INTEL</b><p>${c.tip}</p></div><dl class="showdown-specs"><div><dt>CIRCUIT</dt><dd>${getCircuit(c.track).name}</dd></div><div><dt>SUGGESTED BUILD</dt><dd>${c.recommended}</dd></div><div><dt>WIN / FINISH</dt><dd>${money$1(showdownPrize(c.id,
 1))} / ${money$1(showdownPrize(c.id, 2))}</dd></div><div><dt>YOUR RECORD</dt><dd>${record?.wins ? `${record.wins} WIN${record.wins === 1 ? "" : "S"} · ${formatTime(record.bestTime)}` : record?.attempts ? `${record.attempts} ATTEMPTS · THE CROWN AWAITS` : "FIRST MEETING"}</dd></div></dl><div class="champion-reward"><i style="--livery-base:${c.color};--livery-accent:${c.accent}" class="livery-chip pattern-${c.pattern}"></i><span>${record?.wins ? "★ IN YOUR GARAGE" : "FIRST VICTORY REWARD"}<b>${c.liveryName} livery</b><small>Fits every car in your fleet</small></span></div><p class="showdown-rules">${ready ? "Optional duel · No entry fee · Every finish pays<br>World unlocks continue through regular tour races." : requirement}</p><div class="modal-actions"><button class="button button-secondary" data-action="close-champion">BACK</button><button class="button button-primary" data-showdown="${c.id}" ${ready ? "" : "disabled"}>${ready ? record?.wins ? "REMATCH ↗" : "ACCEPT THE CHALLENGE ↗" : "INVITATION LOCKED"}</button></div></div></article>`;
}
function showdownResult(result, settlement) {
  const { champion: c, won, firstWin } = settlement;
  return `<section class="showdown-result" style="--champion:${c.accent}"><img src="${asset$1(`champions/${c.id}.webp`)}" width="96" height="96" alt="${c.name}"/><div><span>${won ? "★ CROWN CLAIMED" : "THE RIVALRY CONTINUES"}</span><h3>${won ? `YOU BEAT ${c.name}` : `${c.name} HOLDS THE CROWN`}</h3><p>${firstWin ? `${c.liveryName} is unlocked and equipped on your car.` : won ? "Another win for the record book. Your champion livery is in the garage." : `${money$1(result.reward)} earned. Tune your car, learn their line, and come back for the rematch.`}</p></div></section>`;
}
function liveryPicker(save2) {
  return `<details class="livery-picker"><summary>CHAMPION LIVERIES <span>${CHAMPIONS.filter((c) => championLiveryOwned(save2, c.livery)).length} / 5 WON</span></summary><div class="livery-options"><button data-livery="stock" aria-pressed="${(save2.livery || "stock") === "stock"}"><i class="livery-chip" style="--livery-base:#53646e;--livery-accent:#9eb0b8"></i><b>Factory</b><small>ALWAYS AVAILABLE</small></button>${CHAMPIONS.map((c) => `<button data-livery="${c.livery}" aria-pressed="${save2.livery === c.livery}" ${championLiveryOwned(save2,
 c.livery) ? "" : "disabled"} style="--champion:${c.accent}" aria-label="${c.liveryName}${championLiveryOwned(save2, c.livery) ? " livery" : ", beat " + c.name + " to unlock"}"><i class="livery-chip pattern-${c.pattern}" style="--livery-base:${c.color};--livery-accent:${c.accent}"></i><b>${c.liveryName}</b><small>${championLiveryOwned(save2,
 c.livery) ? save2.livery === c.livery ? "EQUIPPED" : "OWNED" : "BEAT " + c.name}</small></button>`).join("")}</div></details>`;
}
const roxy = { "text": "Hey, hotshot! Roxy Redd. Let's kick up some trouble.", "character": "Bright, brash American female voice", "voices": {
 "af_heart": 1 }, "language": "en-us", "speed": 1.04 };
const kira = { "text": "Kira Frost. Stay cool. I'll handle the corners.", "character": "Cool, precise British female voice", "voices": { "bf_emma": 1 },
 "language": "en-gb", "speed": 0.97 };
const moss = { "text": "Hey! I'm Moss. Last one there is compost!", "character": "Playful, light American male voice", "voices": { "am_puck": 1 },
 "language": "en-us", "speed": 1.04 };
const cinder = { "text": "Name's Cinder. Let's give them a warm welcome.", "character": "Low, warm, gravelly American male voice", "voices": {
 "am_fenrir": 0.7, "am_michael": 0.3 }, "language": "en-us", "speed": 0.94 };
const jett = { "text": "Jett Volt. Buckle up. The night is ours.", "character": "Smooth, confident British male voice", "voices": { "bm_george": 1 },
 "language": "en-gb", "speed": 1.03 };
const greetings = {
  roxy,
  kira,
  moss,
  cinder,
  jett
};
const asset = (path) => `${"./"}${path}`;
function driverBadge(save2) {
  const driver = getDriver(save2.driverId);
  return driver ? `<button class="driver-badge" data-action="driver" aria-label="Change driver: ${driver.name}"><img src="${asset(`intro/${driver.id}.webp`)}" alt="" width="42" height="42"/><span>${driver.name}<small>${driver.bonus} <b>· CHANGE DRIVER ↗</b></small></span></button>` : "";
}
class Intro {
  constructor(save2, audio2, { finish: finish2, toast: toast2, persist: persist2, updateAudio }) {
    Object.assign(this, { save: save2, audio: audio2, finish: finish2, toast: toast2, persist: persist2, updateAudio });
    this.root = document.createElement("section");
    this.root.id = "intro";
    this.root.className = "intro hidden";
    this.root.setAttribute("aria-label", "Welcome to Riff Rally");
    document.body.append(this.root);
    this.audio.onDriverGreeting = (id2) => {
      this.root.querySelectorAll("[data-driver]").forEach((card) => card.classList.toggle("is-speaking", card.dataset.driver === id2));
    };
    this.root.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (!button) return;
      event.stopPropagation();
      this.audio.init();
      this.audio.fx("click");
      if (button.dataset.driver) {
        this.driverId = button.dataset.driver;
        this.audio.setPlanet(getDriver(this.driverId).planet);
        this.render(`[data-driver="${this.driverId}"]`);
        this.audio.playDriverGreeting(this.driverId);
      }
      if (button.dataset.starter) {
        this.vehicleId = button.dataset.starter;
        this.render(`[data-starter="${this.vehicleId}"]`);
      }
      if (button.dataset.intro === "begin") {
        this.stage = "driver";
        this.audio.loadDriverVoices();
        this.render();
      }
      if (button.dataset.intro === "next") {
        this.audio.stopDriverGreeting();
        if (this.existing || this.editing) this.confirm();
        else {
          this.stage = "car";
          this.render();
        }
      }
      if (button.dataset.intro === "back") {
        this.audio.stopDriverGreeting();
        if (this.editing) this.close(false);
        else {
          this.stage = this.stage === "car" ? "driver" : "splash";
          this.render();
        }
      }
      if (button.dataset.intro === "launch") this.confirm();
      if (button.dataset.intro === "sound") this.toggleSound();
    });
    if (!save2.introComplete) this.open();
  }
  open(editing = false) {
    this.editing = editing;
    this.existing = hasCareer(this.save);
    this.driverId = this.save.driverId || DRIVERS[0].id;
    this.vehicleId = STARTERS.some((car) => car.id === this.save.selectedVehicle) ? this.save.selectedVehicle : "hellcat";
    this.active = true;
    this.stage = editing ? "driver" : "splash";
    this.root.classList.remove("hidden");
    document.getElementById("app").inert = true;
    document.body.classList.add("intro-open");
    this.render();
    if (editing) this.audio.loadDriverVoices();
  }
  close(launch) {
    this.audio.stopDriverGreeting();
    this.active = false;
    this.root.classList.add("hidden");
    this.root.innerHTML = "";
    document.getElementById("app").inert = false;
    document.body.classList.remove("intro-open");
    this.finish(launch);
  }
  confirm() {
    const result = this.editing ? selectDriver(this.save, this.driverId) : completeIntro(this.save, this.driverId, this.vehicleId);
    if (!result.ok) {
      this.toast(result.reason);
      return;
    }
    this.audio.fx("upgrade");
    this.close(!this.existing && !this.editing);
    if (!result.persisted) this.toast("Your crew is ready, but progress could not be saved. Keep this tab open.");
  }
  toggleSound() {
    this.audio.setMuted(!this.audio.muted);
    this.save.settings.muted = this.audio.muted;
    this.persist();
    this.updateAudio();
    const button = this.root.querySelector('[data-intro="sound"]');
    button.textContent = this.audio.muted ? "♫ SOUND OFF" : "♫ SOUND ON";
    button.setAttribute("aria-pressed", String(!this.audio.muted));
  }
  key(event) {
    if (event.code === "KeyM" && !event.repeat) {
      event.preventDefault();
      this.audio.init();
      this.toggleSound();
      return;
    }
    if (event.code === "Escape" && this.stage !== "splash") {
      event.preventDefault();
      this.root.querySelector('[data-intro="back"]').click();
      return;
    }
    const selected = document.activeElement?.matches("[data-driver],[data-starter]");
    if (selected && ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Home", "End"].includes(event.code)) {
      event.preventDefault();
      const choices = [...this.root.querySelectorAll("[data-driver],[data-starter]")], index = choices.indexOf(document.activeElement);
      const next = event.code === "Home" ? 0 : event.code === "End" ? choices.length - 1 : (index + (["ArrowLeft", "ArrowUp"].includes(event.code) ? -1 : 1) + choices.length) % choices.length;
      choices[next].click();
      document.activeElement?.scrollIntoView({ block: "nearest" });
    }
  }
  render(focusSelector) {
    const scroll = this.root.scrollTop;
    const driver = getDriver(this.driverId), planet = getPlanet(driver.planet);
    this.root.dataset.stage = this.stage;
    this.root.style.setProperty("--driver-accent", driver.color);
    this.root.innerHTML = `<div class="intro-shell">
      <header class="intro-header"><div class="intro-wordmark"><i>ϟ</i> RIFF<span>RALLY</span><small>INTERSTELLAR COMBAT RACING</small></div><button class="intro-sound" data-intro="sound" aria-pressed="${!this.audio.muted}">${this.audio.muted ? "♫ SOUND OFF" : "♫ SOUND ON"}</button></header>
      ${this.stage === "splash" ? this.splash() : `<div class="intro-setup">
        <div class="intro-stepbar"><button class="intro-back" data-intro="back">← ${this.editing ? "CANCEL" : "BACK"}</button><ol aria-label="Your race setup"><li ${this.stage === "driver" ? 'aria-current="step"' : ""}><b>01</b> YOUR DRIVER</li>${this.existing || this.editing ? "" : `<li ${this.stage === "car" ? 'aria-current="step"' : ""}><b>02</b> YOUR RIDE</li>`}<li><b>⚑</b> THE GALAXY</li></ol></div>
        ${this.stage === "driver" ? this.drivers(driver, planet) : this.cars(driver, planet)}
      </div>`}
    </div>`;
    this.root.scrollTop = focusSelector ? scroll : 0;
    this.root.querySelector(focusSelector || '[data-intro="begin"],.intro-heading')?.focus({ preventScroll: true });
  }
  splash() {
    return `<div class="intro-splash-art" aria-hidden="true"></div><div class="intro-speedlines" aria-hidden="true"></div>
    <main class="intro-splash-copy"><span class="intro-kicker"><i></i> THE GALAXY NEEDS A NEW HEADLINER</span>
      <h1>SMALL CAR.<br>BIG <em>RIFFS.</em><br>BAD IDEAS.</h1>
      <p>Six worlds. Four racers. One very loud way to the top.<br>Pick your misfit. Find your machine. Make some noise.</p>
      <button class="button button-primary intro-primary" data-intro="begin">START YOUR ENGINES <span>↗</span></button>
      <span class="intro-sound-hint">Sound kicks in when you start. Headphones encouraged.</span>
    </main>
    <div class="intro-tour-strip"><div><b>05</b><span>ALIEN WORLDS</span></div><div><b>15</b><span>WILD CIRCUITS</span></div><div><b>09</b><span>RIDES TO RULE</span></div><span class="intro-tour-note">RACE. WRECK. UPGRADE. REPEAT.</span></div>`;
  }
  drivers(driver, planet) {
    return `<div class="intro-title"><span class="intro-kicker">FIVE DRIVERS. FIVE WAYS TO WIN.</span><h1 class="intro-heading" tabindex="-1">WHO’S BEHIND <em>THE WHEEL?</em></h1><p>${this.editing ? "A new face. A new edge. Switch drivers for free between races." : this.existing ? "Welcome back. Your winnings and garage are safe. Pick a driver for your existing career." : "Every driver brings a little of their homeworld to the track. Pick your kind of trouble."}</p></div>
    <div class="driver-grid" role="group" aria-label="Choose your driver">${DRIVERS.map((d, i) => `<button class="driver-card" data-driver="${d.id}" aria-pressed="${driver.id === d.id}" style="--card-accent:${d.color}" aria-label="${d.name}, ${getPlanet(d.planet).name}, ${d.bonus}. Select and hear greeting."><div class="driver-portrait"><img src="${asset(`intro/${d.id}.webp`)}" alt="${d.name}, ${d.role.toLowerCase()}" width="512" height="512"/><span class="driver-number">0${i + 1}</span><span class="driver-selected" aria-hidden="true">✓</span><span class="driver-speaking" aria-hidden="true"><i></i><i></i><i></i></span></div><div class="driver-card-copy"><span class="driver-planet">${getPlanet(d.planet).name}</span><h2>${d.name}</h2><span class="driver-card-bonus">${d.bonus}</span></div></button>`).join("")}</div>
    <section class="driver-dossier" aria-live="polite" aria-atomic="true"><img src="${asset(`planets/${planet.id}.webp`)}" width="78" height="78" alt=""/><div class="driver-quote"><span>${driver.role} / ${planet.subtitle}</span><blockquote>“${greetings[driver.id].text}”</blockquote></div><div class="driver-perk"><span>✦ ${driver.perk} <b>${driver.bonus}</b></span><p>${driver.description}</p></div></section>
    <footer class="intro-next"><p>PASSIVE BONUS · EVERY CAR · EVERY WORLD<br><small>${driver.id === "roxy" ? "Dirt speed is capped at road speed. " : ""}Click a portrait to hear or replay its greeting. Your tour begins on Aurelia.</small></p><button class="button button-primary" data-intro="next">${this.editing ? "SAVE DRIVER" : this.existing ? "JOIN MY CREW" : "CHOOSE YOUR RIDE"} <span>→</span></button></footer>`;
  }
  cars(driver, planet) {
    return `<div class="intro-title"><span class="intro-kicker">YOUR FIRST RIDE IS ON THE HOUSE</span><h1 class="intro-heading" tabindex="-1">PICK YOUR <em>PARTNER IN CRIME.</em></h1><p>Three different personalities. Zero wrong answers. Win races to grow your garage.</p></div>
    <div class="starter-grid" role="group" aria-label="Choose your starting car">${STARTERS.map((starter) => {
      const car = getVehicle(starter.id), s = vehicleStats(car.id, {}, driver.id);
      return `<button class="starter-card" data-starter="${car.id}" aria-pressed="${this.vehicleId === car.id}" aria-label="Choose ${car.name}"><div class="starter-top"><span>${starter.label}</span><b>${this.vehicleId === car.id ? "✓ SELECTED" : "FREE STARTER"}</b></div><img class="starter-portrait" src="${asset(`vehicles/${car.id}-${this.save.color}.webp`)}" width="640" height="400" alt="${car.name} ${car.type.toLowerCase()}"/><div class="starter-copy"><h2>${car.name}</h2><p>${starter.description}</p><div class="starter-weapon"><b>${car.weapon.icon} ${car.weapon.name}</b><span>${car.weapon.description}</span></div><div class="starter-stats">${[["SPEED",
 `${Math.round(s.topSpeed * 6)} km/h`, s.topSpeed / 37], ["LAUNCH", s.acceleration.toFixed(1), s.acceleration / 22], ["GRIP", s.grip.toFixed(1),
 s.grip / 13], ["DIRT", `${Math.round(s.offroad * 100)}%`, s.offroad]].map(([label, value, fraction]) => `<div><span>${label}<b>${value}</b></span><i><em style="width:${Math.min(100,
 fraction * 100)}%"></em></i></div>`).join("")}</div><div class="starter-tradeoff"><span>+ ${starter.strength}</span><small>${starter.tradeoff}</small></div></div></button>`;
    }).join("")}</div>
    <div class="intro-grid-ticket"><img src="${asset(`intro/${driver.id}.webp`)}" alt="" width="48" height="48"/><div><span>${driver.name} <small>FROM ${planet.name}</small></span><b>${driver.bonus} · INCLUDED ABOVE</b></div><div class="intro-first-race"><span>FIRST STOP <b>REDROCK RACEWAY</b></span><small>3 laps · Every finish pays · Upgrade after the race</small></div></div>
    <footer class="intro-next"><p>${navigator.maxTouchPoints > 0 ? "TAP GAS TO GO · TAP ARROWS TO STEER" : "W / ↑ TO GO · A D / ← → TO STEER"}<br><small>Hold a turn to drift. ${navigator.maxTouchPoints > 0 ? "Tap ϟ for nitro and ➤ to fire." : "Shift for nitro. Space to fire."}</small></p><button class="button button-primary" data-intro="launch">LET’S MAKE SOME NOISE <span>↗</span></button></footer>`;
  }
}
class RareRewardArt {
  constructor(art, { batch: batch2, mat, basic: basic2, texture: texture2 }) {
    this.art = art;
    this.system = art.system;
    this.dummy = new Object3D();
    const label = texture2((ctx) => {
      const gradient = ctx.createLinearGradient(0, 0, 256, 256);
      gradient.addColorStop(0, "#fffac1");
      gradient.addColorStop(0.35, "#d88428");
      gradient.addColorStop(0.65, "#fff0a0");
      gradient.addColorStop(1, "#9f462e");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, 256, 256);
      ctx.fillStyle = "#242036";
      ctx.beginPath();
      ctx.roundRect(18, 18, 220, 220, 25);
      ctx.fill();
      ctx.strokeStyle = "#fff5a8";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = "#ffe4a1";
      ctx.shadowColor = "#ffb532";
      ctx.shadowBlur = 16;
      ctx.beginPath();
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5 - Math.PI / 2, r = i % 2 ? 33 : 73;
        ctx.lineTo(128 + Math.cos(a) * r, 126 + Math.sin(a) * r);
      }
      ctx.closePath();
      ctx.fill();
      ctx.shadowBlur = 0;
      ctx.font = "bold 18px sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("LEGENDARY", 128, 221);
      ctx.font = "13px sans-serif";
      ctx.fillText("★  ★  ★", 128, 43);
    });
    const shaft = texture2((ctx) => {
      const g = ctx.createLinearGradient(0, 256, 0, 0);
      g.addColorStop(0, "#ffe5a866");
      g.addColorStop(0.45, "#ffe5a82a");
      g.addColorStop(1, "#ffe5a800");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 256, 256);
    });
    const glow = (options) => basic2({ transparent: true, depthWrite: false, blending: AdditiveBlending, ...options });
    this.cores = batch2(new RoundedBoxGeometry(2.8, 2.8, 2.8, 2, 0.2), mat({ map: label, emissiveMap: label, emissive: "#ffe2a2", emissiveIntensity: 1.15,
 metalness: 0.65, roughness: 0.2 }), 2);
    this.cages = batch2(new IcosahedronGeometry(2.7, 0), glow({ color: "#ffd16e", wireframe: true, opacity: 0.85 }), 2);
    this.halos = batch2(new TorusGeometry(1, 0.022, 4, 48), glow({ color: "#ffe3a0", opacity: 0.8 }), 40);
    this.shafts = batch2(new CylinderGeometry(0.65, 2.5, 8, 24, 1, true), glow({ map: shaft, color: "#ffc764", side: DoubleSide }), 2);
    this.sparks = batch2(new OctahedronGeometry(0.13, 0), glow({ color: "#fff4ce", opacity: 0.9 }), 160);
    this.auras = batch2(new TorusGeometry(1, 0.065, 6, 48), glow({ color: "#fff4ce", opacity: 0.85 }), 16);
    this.targets = batch2(new TorusGeometry(2.8, 0.07, 4, 32), glow({ color: "#bb9aff", opacity: 0.9 }), 8);
    this.bolts = batch2(new CylinderGeometry(0.11, 0.16, 1, 5), glow({ color: "#e5dcff", opacity: 0.95 }), 64);
    this.nova = new Color("#a2fffc");
    this.phoenix = new Color("#ffc179");
    this.gold = new Color("#ffe2a2");
    this.from = new Vector3();
    this.to = new Vector3();
    this.axis = new Vector3(0, 1, 0);
  }
  update(time2) {
    const a = this.art, s = this.system;
    let cores = 0, cages = 0, halos = 0, shafts = 0, sparks = 0, auras = 0, targets = 0, bolts = 0;
    for (const [index, box2] of s.rareBoxes.entries()) {
      if (box2.claimed) continue;
      const live = rareReady(box2, time2), y = 2.55 + Math.sin(time2 * 2.2 + index) * 0.3;
      a.transform(this.halos, halos++, box2.x, 0.2, box2.z, 2.8, 2.8, 1, Math.PI / 2, time2 * 0.2);
      if (!live) continue;
      a.transform(this.cores, cores++, box2.x, y, box2.z, 1, 1, 1, 0.15, time2 * 0.55);
      a.transform(this.cages, cages++, box2.x, y, box2.z, 1, 1, 1, -time2 * 0.3, time2 * 0.22);
      a.transform(this.shafts, shafts++, box2.x, 4.15, box2.z);
      for (let j = 0; j < 2; j++) a.transform(this.halos, halos++, box2.x, y, box2.z, 3, 3, 3, Math.PI / 2 + (j ? -0.6 : 0.6), time2 * (j ? -0.8 : 0.8));
      for (let j = 0; j < 22; j++) {
        const phase = time2 * 0.65 + j * 2.399 + index, r = 2.8 + Math.sin(j * 3) * 0.55;
        const scale = 0.65 + j % 4 * 0.3;
        a.transform(this.sparks, sparks++, box2.x + Math.sin(phase) * r, 0.7 + (time2 * 0.8 + j * 0.31) % 5, box2.z + Math.cos(phase) * r, scale,
 scale, scale, time2, phase);
      }
    }
    for (const car of s.race.racers) {
      if (car.respawn > 0 || car.finished) continue;
      const nova = car.novaTime > 0, phoenix2 = car.phoenixTime > 0 || car.phoenixFlash > 0;
      if (!nova && !phoenix2) continue;
      const p = car.mesh.position, color = nova ? this.nova : this.phoenix;
      for (let j = 0; j < 2; j++) {
        const r = 2.5 + j * 0.65 + (car.phoenixFlash > 0 ? Math.sin(time2 * 8) * 0.35 : 0);
        this.auras.setColorAt(auras, color);
        a.transform(this.auras, auras++, p.x, p.y + 0.35 + j * 0.7, p.z, r, r, 1, Math.PI / 2 + (j ? 0.25 : 0), time2 * (j ? 1 : -1));
      }
      for (let j = 0; j < 12; j++) {
        const phase = time2 * 2 + j * Math.PI / 6, r = 2.5 + (nova ? 0.1 : Math.sin(phase * 2) * 0.7);
        a.transform(this.sparks, sparks++, p.x + Math.sin(phase) * r, p.y + 0.6 + j % 3 * 0.45, p.z + Math.cos(phase) * r, 1, 1.8, 1, 0, phase);
      }
    }
    for (const storm of s.storms) for (const car of storm.targets) {
      if (car.finished || car.respawn > 0) continue;
      const p = car.mesh.position;
      if (!storm.struck) {
        if (targets >= 8) continue;
        const scale = 0.7 + 0.3 * (storm.warning / 1.25);
        a.transform(this.targets, targets++, p.x, 0.22, p.z, scale, scale, 1, Math.PI / 2, time2 * 3);
        a.transform(this.halos, halos++, p.x, 9, p.z, 1.8, 1.8, 1, Math.PI / 2);
      } else {
        for (let j = 0; j < 7 && bolts < 64; j++) {
          const phase = Math.floor(time2 * 18), offset = (k) => k === 0 || k === 7 ? 0 : Math.sin(k * 7.13 + phase) * 0.9;
          this.from.set(p.x + offset(j), p.y + 10 - j * 1.3, p.z + offset(j + 2) * 0.4);
          this.to.set(p.x + offset(j + 1), p.y + 10 - (j + 1) * 1.3, p.z + offset(j + 3) * 0.4);
          const d = this.dummy;
          d.position.copy(this.from).add(this.to).multiplyScalar(0.5);
          this.to.sub(this.from);
          d.scale.set(1, this.to.length(), 1);
          d.quaternion.setFromUnitVectors(this.axis, this.to.normalize());
          d.updateMatrix();
          this.bolts.setMatrixAt(bolts++, d.matrix);
        }
        const r = 1 + (1 - storm.flash / 0.6) * 7;
        a.transform(this.halos, halos++, p.x, 0.3, p.z, r, r, 1, Math.PI / 2);
      }
    }
    for (const [mesh, count2] of [[this.cores, cores], [this.cages, cages], [this.halos, halos], [this.shafts, shafts], [this.sparks, sparks],
 [this.auras, auras], [this.targets, targets], [this.bolts, bolts]]) mesh.count = count2;
    if (this.auras.instanceColor) this.auras.instanceColor.needsUpdate = true;
  }
}
const paths = {
  mystery: "M9 9a3 3 0 1 1 5 2c-2 1-2 2-2 3m0 3v.1",
  rockets: "m12 3 3 5v8H9V8Zm-6 5 1.5 3v7h-3v-7Zm12 0 1.5 3v7h-3v-7ZM10 19l2 3 2-3M5 20v2m14-2v2",
  shield: "m12 3 8 3v6c0 4-5 7-8 9-3-2-8-5-8-9V6Zm-4 9 3 3 5-6",
  boost: "m14 2-9 12h6l-1 8L20 9h-7Z",
  repair: "M9 4h6v5h5v6h-5v5H9v-5H4V9h5Z",
  pulse: "M12 8v8m-4-4h8M6 6a8 8 0 0 0 0 12m12-12a8 8 0 0 1 0 12M3 3a12 12 0 0 0 0 18m18-18a12 12 0 0 1 0 18",
  mine: "M5 10h14l3 8H2ZM9 10V6h6v4m-3-8v2M3 5l2 2m16-2-2 2M9 14h6",
  nova: "m12 2 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-7 2 1 2m13-2-1 2M4 19l2-1m12 0 2 1",
  thunder: "m13 2-6 10h5l-1 10 7-12h-5ZM3 5v4m18-3v5M3 13v3",
  phoenix: "m12 21-3-8-7-5 2-6 4 7 4 3 4-3 4-7 2 6-7 5Zm-4-4-4-3m12 3 4-3M10 6l2-3 2 3"
};
function itemIcon(id2) {
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[id2] || paths.mystery}"/></svg>`;
}
function texture(draw) {
  const c = document.createElement("canvas");
  c.width = c.height = 256;
  draw(c.getContext("2d"));
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function patchTexture(type) {
  return texture((ctx) => {
    const color = HAZARDS[type].color;
    ctx.translate(128, 128);
    ctx.beginPath();
    for (let i = 0; i <= 60; i++) {
      const a = i / 60 * Math.PI * 2, r = 104 + Math.sin(i * 1.7) * 6 + Math.sin(i * 0.8) * 5;
      ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    ctx.closePath();
    const g = ctx.createRadialGradient(-18, -25, 4, 0, 0, 118);
    const colors = { oil: ["#151021", "#263149", "#846dc0"], ice: ["#c3edff", "#72b6cf", "#9bdff0"], sand: ["#b48b50", "#d6b26e", "#746349"],
 pit: ["#02060c", "#101018", "#71554b"], spikes: ["#263139", "#323e46", "#ffc86b"], mine: ["#332027", "#351a26", "#e06c64"] }[type];
    colors.forEach((c, i) => g.addColorStop(i / 2, c));
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = color + "b0";
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.save();
    ctx.clip();
    if (type === "oil") for (let i = 0; i < 8; i++) {
      ctx.beginPath();
      ctx.ellipse(-25 + i * 10, 12 - i * 9, 80 - i * 6, 28 - i * 2, -0.4, 0, Math.PI * 1.6);
      ctx.strokeStyle = ["#a987d866", "#48b9b755", "#cea06b44"][i % 3];
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    if (type === "ice") for (let i = 0; i < 11; i++) {
      const x = Math.sin(i * 3) * 110, y = Math.cos(i * 7) * 110;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 35, y + 23);
      ctx.lineTo(x + 5, y + 59);
      ctx.strokeStyle = "#e9faffb0";
      ctx.lineWidth = i % 3 === 0 ? 3 : 1;
      ctx.stroke();
    }
    if (type === "sand") for (let i = 0; i < 260; i++) {
      const x = Math.sin(i * 91) * 120, y = Math.cos(i * 43) * 120;
      ctx.fillStyle = i % 2 ? "#f3d89a66" : "#886e5144";
      ctx.fillRect(x, y, 2 + i % 3, 1);
    }
    if (type === "pit") {
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.ellipse(0, 0, 98 - i * 10, 94 - i * 10, 0, 0, Math.PI * 2);
        ctx.strokeStyle = i < 2 ? "#9b786b" : "#3a3033";
        ctx.lineWidth = 4 - i * 0.5;
        ctx.stroke();
      }
      ctx.fillStyle = "#050910";
      ctx.beginPath();
      ctx.ellipse(0, 2, 53, 50, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    if (["pit", "mine", "spikes"].includes(type)) {
      for (let i = 0; i < 16; i++) {
        const a = i * Math.PI / 8;
        ctx.save();
        ctx.rotate(a);
        ctx.fillStyle = i % 2 ? "#ffcb70" : "#1b242d";
        ctx.fillRect(-9, -121, 18, 9);
        ctx.restore();
      }
    }
  });
}
class MayhemArt {
  constructor(scene, system) {
    this.system = system;
    this.root = new Group();
    this.root.name = "Race items & hazards";
    scene.add(this.root);
    this.geometries = /* @__PURE__ */ new Set();
    this.materials = /* @__PURE__ */ new Set();
    this.textures = [];
    this.dummy = new Object3D();
    const mat = (options) => {
      const m = new MeshStandardMaterial(options);
      this.materials.add(m);
      return m;
    };
    const basic2 = (options) => {
      const m = new MeshBasicMaterial(options);
      this.materials.add(m);
      return m;
    };
    const batch2 = (g, m, n2) => {
      this.geometries.add(g);
      const mesh = new InstancedMesh(g, m, n2);
      mesh.instanceMatrix.setUsage(DynamicDrawUsage);
      mesh.frustumCulled = false;
      this.root.add(mesh);
      return mesh;
    };
    this.batch = batch2;
    const label = texture((ctx) => {
      ctx.fillStyle = "#44317a";
      ctx.fillRect(0, 0, 256, 256);
      const g = ctx.createLinearGradient(0, 0, 256, 256);
      g.addColorStop(0, "#71e3e7");
      g.addColorStop(0.5, "#6952c9");
      g.addColorStop(1, "#e398ff");
      ctx.fillStyle = g;
      ctx.fillRect(8, 8, 240, 240);
      ctx.fillStyle = "#172039";
      ctx.beginPath();
      ctx.roundRect(24, 24, 208, 208, 25);
      ctx.fill();
      ctx.strokeStyle = "#abfbeb";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.shadowColor = "#9dffff";
      ctx.shadowBlur = 17;
      ctx.font = "bold 164px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillStyle = "#effffb";
      ctx.fillText("?", 128, 135);
      ctx.shadowBlur = 0;
      for (const [x, y] of [[15, 15], [241, 15], [15, 241], [241, 241]]) {
        ctx.fillStyle = "#fff5c0";
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 7);
        ctx.fill();
      }
    });
    this.textures.push(label);
    this.boxes = batch2(new RoundedBoxGeometry(2.05, 2.05, 2.05, 2, 0.17), mat({ map: label, emissiveMap: label, emissive: "#b29aff", emissiveIntensity: 0.65,
 metalness: 0.45, roughness: 0.25 }), Math.max(1, system.boxes.length));
    this.rings = batch2(new TorusGeometry(1.75, 0.06, 4, 32), basic2({ color: "#a7fff1", transparent: true, opacity: 0.7 }), Math.max(1, system.boxes.length));
    this.patches = {};
    for (const type of Object.keys(HAZARDS)) {
      const map2 = patchTexture(type);
      this.textures.push(map2);
      this.patches[type] = batch2(new PlaneGeometry(1, 1), mat({ map: map2, transparent: true, alphaTest: 0.03, depthWrite: false, roughness: type === "oil" ? 0.22 : type === "ice" ? 0.16 : 0.86,
 metalness: type === "oil" ? 0.45 : 0.08 }), 32);
    }
    this.spikes = batch2(new ConeGeometry(0.25, 1, 4), mat({ color: "#c0d5da", metalness: 0.75, roughness: 0.3 }), 32 * 12);
    this.mines = batch2(new CylinderGeometry(0.7, 1, 0.4, 16), mat({ color: "#344650", metalness: 0.7, roughness: 0.35 }), 32);
    this.mineLights = batch2(new SphereGeometry(0.22, 8, 6), basic2({ color: "#ff3d5f" }), 32);
    this.shields = batch2(new SphereGeometry(3, 20, 12), basic2({ color: "#8fe4ff", transparent: true, opacity: 0.16, wireframe: true, depthWrite: false }),
 4);
    this.waves = batch2(new TorusGeometry(1, 0.018, 4, 48), basic2({ color: "#dfacff", transparent: true, opacity: 0.8, depthWrite: false }),
 8);
    this.rare = new RareRewardArt(this, { batch: batch2, mat, basic: basic2, texture: (draw) => {
      const t = texture(draw);
      this.textures.push(t);
      return t;
    } });
    this.activationTextures = /* @__PURE__ */ new Map();
    this.activations = new Group();
    this.activations.name = "Item activation icons";
    this.root.add(this.activations);
    for (let i = 0; i < system.race.racers.length; i++) {
      const material = new SpriteMaterial({ transparent: true, depthWrite: false });
      this.materials.add(material);
      const sprite = new Sprite(material);
      sprite.visible = false;
      this.activations.add(sprite);
    }
    this.update(0);
  }
  activationTexture(id2) {
    if (!this.activationTextures.has(id2)) {
      const color = ITEMS[id2]?.color || "#a7fff1", icon = ITEMS[id2]?.icon || "mystery";
      const map2 = texture((ctx) => {
        ctx.fillStyle = "#142135";
        ctx.beginPath();
        ctx.roundRect(24, 24, 208, 208, 54);
        ctx.fill();
        ctx.strokeStyle = color;
        ctx.lineWidth = 7;
        ctx.stroke();
        ctx.shadowColor = color;
        ctx.shadowBlur = 10;
        ctx.translate(50, 50);
        ctx.scale(6.5, 6.5);
        ctx.lineWidth = 1.8;
        ctx.lineCap = ctx.lineJoin = "round";
        ctx.stroke(new Path2D(paths[icon]));
      });
      this.textures.push(map2);
      this.activationTextures.set(id2, map2);
    }
    return this.activationTextures.get(id2);
  }
  addHazard() {
  }
  // Batches have capacity reserved for dynamic mines.
  transform(mesh, index, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0) {
    const d = this.dummy;
    d.position.set(x, y, z);
    d.scale.set(sx, sy, sz);
    d.rotation.set(rx, ry, 0);
    d.updateMatrix();
    mesh.setMatrixAt(index, d.matrix);
  }
  update(time2) {
    let i = 0;
    for (const b of this.system.boxes) {
      const ready = b.cooldown === 0, s = ready ? 1 : 0;
      this.transform(this.boxes, i, b.x, 2 + Math.sin(time2 * 2 + i) * 0.25, b.z, s, s, s, 0.1, time2 * 0.8 + i);
      this.transform(this.rings, i, b.x, 0.18, b.z, ready ? 1 : 0.5, ready ? 1 : 0.5, 1, Math.PI / 2);
      i++;
    }
    this.boxes.count = this.rings.count = i;
    const counts2 = Object.fromEntries(Object.keys(HAZARDS).map((k) => [k, 0]));
    let spikes = 0, mines = 0;
    for (const h of this.system.hazards) {
      if (h.life <= 0 || h.cooldown > 0) continue;
      const n2 = counts2[h.type]++;
      if (n2 >= 32) continue;
      this.transform(this.patches[h.type], n2, h.x, 0.16, h.z, h.radius * 2.2, h.radius * 2.2, 1, -Math.PI / 2);
      if (h.type === "spikes") for (let j = 0; j < 12; j++) {
        const a = j * Math.PI / 6, r = j % 2 ? 1.65 : 0.8;
        this.transform(this.spikes, spikes++, h.x + Math.cos(a) * r, 0.65, h.z + Math.sin(a) * r);
      }
      if (h.type === "mine") {
        this.transform(this.mines, mines, h.x, 0.38, h.z);
        const s = h.armed > 0 ? 0.4 : 0.85 + Math.sin(time2 * 8) * 0.15;
        this.transform(this.mineLights, mines++, h.x, 0.76, h.z, s, s, s);
      }
    }
    for (const type of Object.keys(this.patches)) this.patches[type].count = Math.min(32, counts2[type]);
    this.spikes.count = spikes;
    this.mines.count = this.mineLights.count = mines;
    let shields = 0;
    for (const car of this.system.race.racers) if (car.shieldTime > 0 && car.respawn <= 0) this.transform(this.shields, shields++, car.mesh.position.x,
 1.3 + car.mesh.position.y, car.mesh.position.z, 1, 0.65, 1, 0, time2 * 0.3);
    this.shields.count = shields;
    let waves = 0;
    for (const p of this.system.pulses) {
      if (waves >= 8) break;
      const s = (1 - p.life / 0.55) * 16;
      this.transform(this.waves, waves++, p.x, 0.65 + (p.height || 0), p.z, s, s, 1, Math.PI / 2);
    }
    this.waves.count = waves;
    for (const [i2, car] of this.system.race.racers.entries()) {
      const icon = this.activations.children[i2], activation = car.itemActivation;
      icon.visible = !!activation && car.respawn <= 0 && !car.finished && !car.eliminated && car.pitTime <= 0;
      if (!icon.visible) continue;
      const age = 1 - activation.life / activation.duration, pose = car.mesh.position;
      const right = this.system.race.world.camera?.matrixWorld.elements;
      icon.material.map = this.activationTexture(activation.id);
      icon.material.opacity = Math.min(1, activation.life / 0.2);
      icon.position.set(pose.x + (right?.[0] ?? 1) * 2.8, pose.y + 3.9 + age * 0.8, pose.z + (right?.[2] ?? 0) * 2.8);
      icon.scale.setScalar(2.7 + Math.min(1, age * 7) * 0.3);
    }
    this.rare.update(time2);
    for (const m of this.root.children) if (m.instanceMatrix) m.instanceMatrix.needsUpdate = true;
  }
  dispose() {
    if (this.disposed) return;
    this.disposed = true;
    this.root.removeFromParent();
    for (const g of this.geometries) g.dispose();
    for (const m of this.materials) m.dispose();
    for (const t of this.textures) t.dispose();
    for (const m of this.root.children) if (m.isInstancedMesh) m.dispose();
  }
}
const $$4 = (id2) => document.getElementById(id2);
const put = (id2, value) => {
  const el = $$4(id2);
  if (el.innerHTML !== value) el.innerHTML = value;
};
function mountMayhemHUD() {
  const root = document.createElement("div");
  root.className = "mayhem-hud";
  root.innerHTML = `<button id="item-slot" class="item-slot" data-action="use-item" aria-label="Use mystery item" data-state="empty"><span id="item-icon">${itemIcon("mystery")}</span><span class="item-copy"><small id="item-caption">MYSTERY BOX</small><b id="item-name">FIND A BOX</b><span id="item-key"><kbd>E</kbd> USE ITEM</span></span><i class="item-charge" id="item-charge"></i></button><div id="mayhem-status" class="mayhem-status" role="status"></div><aside id="race-coach" class="race-coach hidden" aria-label="Race coach"><span class="coach-heading">PIT RADIO <small>ROOKIE COACH</small><button data-action="dismiss-coach" aria-label="Dismiss driving tip">×</button></span><div role="status" aria-live="polite"><strong id="coach-title"></strong><p id="coach-body"></p><div class="coach-action"><kbd id="coach-key"></kbd><span>TRY IT NOW</span></div></div></aside><nav id="control-strip" class="control-strip" aria-label="Driving controls reminder"><span class="desktop-controls"><span><kbd>WASD / ↑↓←→</kbd> DRIVE</span><span><kbd>SPACE</kbd> FIRE</span><span><kbd>SHIFT</kbd> NITRO</span><span><kbd>E</kbd> ITEM</span><span><kbd>X</kbd> HOLD SLIDE</span><span><kbd>R</kbd> RESET</span><span><kbd>ESC / P</kbd> PAUSE</span><span><kbd>M</kbd> MUTE</span></span><span class="mobile-controls"><span>◀ ▶ STEER</span><span>▲ GAS</span><span>▰ BRAKE</span><span>➤ FIRE</span><span>ϟ NITRO</span><span>TAP ITEM</span><span>HOLD SLIDE</span><span>Ⅱ PAUSE</span><button data-action="reset-car">RESET</${
""}button></span></nav>`;
  $$4("race-hud").append(root);
}
function updateMayhemHUD(race2) {
  const p = race2.player, rolling = p.itemRoll > 0, rare = !!ITEMS[p.item || p.itemPending]?.rare, pool = rare ? LEGENDARY_IDS : COMMON_ITEM_IDS,
 id2 = rolling ? pool[Math.floor(p.itemRoll * 16) % pool.length] : p.item, item = ITEMS[id2];
  const slot = $$4("item-slot");
  slot.dataset.state = rolling ? "rolling" : item ? "ready" : "empty";
  slot.style.setProperty("--item-color", item?.color || "#a6bdbf");
  slot.dataset.rarity = rare ? "legendary" : "common";
  put("item-icon", itemIcon(item?.icon || "mystery"));
  put("item-name", rolling ? rare ? "PLATINUM…" : "TUNING IN…" : item?.name || "FIND A BOX");
  put("item-caption", rare ? "★ LEGENDARY" : rolling ? "MYSTERY FREQUENCY" : item ? "READY TO ROCK" : "MYSTERY BOX");
  put("item-key", rolling ? "???" : item ? '<span class="desktop-key"><kbd>E</kbd> USE ITEM</span><span class="touch-key">TAP TO USE ↗</span>' : "DRIVE THROUGH A ?");
  slot.setAttribute("aria-label", item && !rolling ? `Use ${item.name.toLowerCase()}: ${item.description}` : "Mystery item slot: drive through a question-mark box");
  slot.setAttribute("aria-disabled", String(!item || rolling || race2.paused || race2.countdown > 0 || p.respawn > 0 || p.pitTime > 0));
  $$4("item-charge").style.width = (rolling ? (1 - p.itemRoll / (rare ? 1.1 : 0.8)) * 100 : item ? 100 : 0) + "%";
  const status = p.pitTime > 0 ? "RECOVERING…" : p.stormWarning > 0 ? "⚡ LIGHTNING INCOMING" : p.novaTime > 0 ? `★ NOVA DRIVE · ${Math.ceil(p.novaTime)}s` : p.phoenixTime > 0 ? `★ PHOENIX · ${Math.ceil(p.phoenixTime)}s` : p.shieldTime > 0 ? `SHIELD · ${Math.ceil(p.shieldTime)}s` : p.overdrive > 0 ? "OVERDRIVE!" : p.surface ? HAZARDS[p.surface].name : p.slowTime > 0 ? "SLOWED · KEEP DRIVING" : "";
  put("mayhem-status", status);
  $$4("mayhem-status").dataset.warning = String(p.stormWarning > 0);
  const lesson = race2.coach?.enabled && !race2.finished ? race2.coach.current : null;
  $$4("race-coach").classList.toggle("hidden", !lesson || race2.paused);
  if (lesson) {
    put("coach-title", lesson.title);
    put("coach-body", lesson.body);
    put("coach-key", matchMedia("(pointer:coarse)").matches ? lesson.touch : lesson.key);
    $$4("race-coach").dataset.lesson = lesson.id;
  }
}
function mayhemHelp() {
  return `<section class="racecraft-help"><h3>MYSTERY FREQUENCIES</h3><p>Drive through a glowing ? box to roll one random item. Carry one at a time. Press E or tap the item card to use it. Boxes return after nine seconds. Rivals collect and use them too.</p><div class="item-guide">${Object.values(ITEMS).map((i) => `<div style="--item-color:${i.color}">${itemIcon(i.icon)}<span><b>${i.name}</b><p>${i.description}</p></span></div>`).join("")}</div><h3>GO LEGENDARY</h3><p>Two gold-star boxes charge up at 12 and 24 seconds. Watch for gold diamonds on the minimap. Each can be claimed only once per race, by anyone. Gold upgrades an ordinary held item; it never replaces a legendary. Nova Drive gives five seconds of shielded overdrive. Thundercall warns racers ahead before lightning strikes; shields block it. Phoenix fully repairs and reloads, then saves you from one wreck for 12 seconds. Use E or tap the card.</p><h3>BRIDGE THE ABYSS</h3><p>The road is suspended above hostile terrain. Guardrails protect both sides, except at broken spans. Amber arrows and speed signs mark each jump; accelerate straight over the ramp to launch automatically. Carry the posted speed to reach the bright landing edge. Going too slowly drops you into the abyss, costs armor and returns you to the approach. Hover vehicles need speed too. Later planets have longer gaps. Dashed amber marks on the minimap show where they are.</p><h3>READ THE ROAD</h3><p>Hazards move between races, with more on later planets. Sh${
""}ield protects against all six; gold jumps clear them. Every patch leaves a way around.</p><div class="hazard-guide">${Object.values(HAZARDS).map((h) => `<p><b style="color:${h.color}">${h.name}</b> · ${h.description}</p>`).join("")}</div><p>Pit Radio teaches the controls during your first three completed races. You can turn coaching on for every race, or switch it off, below. The controls strip stays on your HUD.</p></section>`;
}
const $$3 = (id2) => document.getElementById(id2);
function mountEngagementHUD() {
  const panel = document.createElement("div");
  panel.className = "racecraft";
  panel.id = "racecraft";
  panel.innerHTML = '<div id="craft-event">CHASE · DRAFT · PASS</div><div class="craft-meters"><div><span id="draft-label">SLIPSTREAM</span><i><b id="draft-fill"></b></i></div><div><span>CLEAN RUN</span><i><b id="clean-fill"></b></i></div></div>';
  $$3("race-hud").append(panel);
  const challenges = document.createElement("aside");
  challenges.className = "race-challenges" + (innerWidth > 700 ? " expanded" : "");
  challenges.id = "race-challenges";
  $$3("race-hud").append(challenges);
  challenges.addEventListener("click", (e) => {
    if (e.target.closest(".challenge-heading")) {
      challenges.classList.toggle("expanded");
      challenges.querySelector("button").setAttribute("aria-expanded", String(challenges.classList.contains("expanded")));
    }
  });
  const notice = document.createElement("div");
  notice.id = "challenge-notice";
  notice.className = "challenge-notice";
  notice.setAttribute("role", "status");
  $$3("race-hud").append(notice);
}
function updateEngagementHUD(race2) {
  const p = race2.player, s = p.engagement;
  if (!s) return;
  const gap = race2.track.upcomingGap(p.t, 50);
  const state = p.jump || gap ? "jump" : p.slingshot > 0 ? "sling" : p.draftReady > 0 ? "ready" : p.draftTarget !== null ? "draft" : "clean";
  $$3("racecraft").dataset.state = state;
  $$3("craft-event").textContent = p.gapFall ? "RECOVERING · BUILD SPEED" : p.jump ? p.jump.kind === "gap" ? "ABYSS JUMP · HOLD YOUR LINE" : "JUMP CUT · HOLD YOUR LINE" : gap ? `GAP AHEAD · ${gap.minSpeed * 6}+ KM/H` : p.slingshot > 0 ? "SLINGSHOT!" : p.draftReady > 0 ? "PULL OUT TO PASS" : s.eventClock > 0 ? s.event : p.draftTarget !== null ? "HOLD THE SLIPSTREAM" : "CLEAN CORNERS EARN NITRO";
  $$3("draft-label").textContent = p.draftReady > 0 ? "DRAFT READY" : p.draftTarget !== null ? `DRAFTING ${race2.racers[p.draftTarget].name}` : "SLIPSTREAM";
  $$3("draft-fill").style.width = Math.round(p.draftCharge * 100) + "%";
  $$3("clean-fill").style.width = Math.min(100, s.cleanDistance / 160 * 100) + "%";
  const challenges = race2.challenges || [], complete = challenges.filter((c) => c.complete).length;
  const next = challenges.find((c) => !c.complete) || challenges[0];
  const html = `<button class="challenge-heading" aria-expanded="${$$3("race-challenges").classList.contains("expanded")}" aria-label="Show or hide side gigs">SIDE GIGS · ${complete}/3 <span>BANK AT FINISH ⌄</span></button><div class="challenge-focus">${next ? next.label + " <b>" + Math.min(next.target,
 Math.floor(next.progress)) + " / " + next.target + "</b>" : ""}</div><div class="challenge-list">` + challenges.map((c) => `<div class="challenge-row ${c.complete ? "complete" : ""}"><i>${c.complete ? "✓" : "◇"}</i><span>${c.label}<small>${c.complete ? "EARNED" : Math.min(c.target,
 Math.floor(c.progress)) + " / " + c.target} · $${c.reward}</small></span></div>`).join("") + "</div>";
  if ($$3("race-challenges").innerHTML !== html) $$3("race-challenges").innerHTML = html;
  const notice = s.noticeClock > 0 ? s.notice : "";
  if ($$3("challenge-notice").textContent !== notice) $$3("challenge-notice").textContent = notice;
  $$3("challenge-notice").classList.toggle("visible", !!notice);
}
function challengeResults(result, unlocked, stars) {
  return `<section class="challenge-results"><div class="challenge-heading">SIDE GIGS <span>+$${result.challengeBonus || 0}</span></div>${(result.challenges || []).map((c) => `<div class="challenge-result ${c.complete ? "complete" : ""}"><span>${c.complete ? "✓" : "◇"} ${c.label}</span><b>${c.complete ? "+$" + c.reward : "NEXT TIME"}</b></div>`).join("")}<p>${result.driving?.corners || 0} CLEAN CORNERS · ${result.driving?.overtakes || 0} PASSES · ${result.driving?.jumps || 0} JUMPS</p><div class="cosmetic-progress">${unlocked.length ? `✦ ${unlocked.at(-1).name.toUpperCase()} UNDERGLOW UNLOCKED & EQUIPPED` : `${stars} GIGS COMPLETED · ${COSMETICS.find((c) => c.required > stars)?.name.toUpperCase() || "ALL UNDERGLOWS"} ${COSMETICS.find((c) => c.required > stars) ? "AT " + COSMETICS.find((c) => c.required > stars).required : "UNLOCKED"}`}</div></section>`;
}
function cosmeticPicker(save2) {
  return `<div class="cosmetic-picker"><span>EARNED UNDERGLOW <small>${save2.challengeStars || 0} SIDE GIGS</small></span><div>${COSMETICS.map((c) => `<button data-cosmetic="${c.id}" style="--glow:${c.color}" ${c.required > (save2.challengeStars || 0) ? "disabled" : ""} aria-pressed="${(save2.cosmetic || "stock") === c.id}" aria-label="${c.name} underglow${c.required > (save2.challengeStars || 0) ? ", unlock at " + c.required + " completed side gigs" : ""}"><i></i>${c.name}<small>${c.required > (save2.challengeStars || 0) ? c.required + " GIGS" : (save2.cosmetic || "stock") === c.id ? "EQUIPPED" : "OWNED"}</small></button>`).join("")}</div></div>`;
}
function engagementHelp() {
  return `<div class="racecraft-help"><h3>CHASE. DRAFT. PASS.</h3><p>Follow a rival’s blue slipstream for just over a second. When it glows, pull out for a free slingshot boost. Clean corners give 10 nitro, clean runs give 8, and a clean lap gives 20. Overtakes give 8. Dirt or contact breaks your current clean run.</p><p>Teal pads reward the inside line; green repair stations sit outside. Gold ramps cut across a bend: line up with the arrows at 120 km/h or faster and land for 12 nitro. Every ramp matches a fixed steering heading.</p><h3>KNOW YOUR RIVALS</h3><div class="rival-profiles">${Object.values(RIVALS).map((r) => `<div style="--rival:${r.color}"><b>${r.name}</b><small>${r.role}</small><p>${r.style}</p></div>`).join("")}</div><p>Three optional side gigs change between races. Finish the race to bank their cash and a star for each completed gig. At 3, 9 and 18 stars you unlock underglow for your entire fleet. Choose your glow in the garage.</p></div>`;
}
function createGhostCar(world2, entry) {
  const source = createVehicle(entry.vehicleId, "#7ee7e7", "00", true), parts = [];
  source.updateMatrixWorld(true);
  source.traverse((mesh) => {
    if (!mesh.isMesh || !mesh.visible || mesh.material.transparent) return;
    let g = mesh.geometry.clone();
    g.applyMatrix4(mesh.matrixWorld);
    if (g.index) {
      const indexed = g;
      g = g.toNonIndexed();
      indexed.dispose();
    }
    for (const key of Object.keys(g.attributes)) if (!["position", "normal"].includes(key)) g.deleteAttribute(key);
    parts.push(g);
  });
  const geometry2 = mergeGeometries(parts);
  for (const g of parts) g.dispose();
  world2.disposeCar(source);
  const root = new Group(), material = new MeshBasicMaterial({ color: "#8debea", transparent: true, opacity: 0.24, depthWrite: false, polygonOffset: true,
 polygonOffsetFactor: -1 });
  root.add(new Mesh(geometry2, material));
  root.name = "Personal best ghost";
  world2.scene.add(root);
  return root;
}
function applyLivery(car, id2 = "stock") {
  const paint = car.userData.paint;
  if (!paint) return;
  let uniforms = car.userData.liveryUniforms;
  if (!uniforms) {
    uniforms = { liveryMode: { value: 0 }, liveryTint: { value: new Color() } };
    car.userData.liveryUniforms = uniforms;
    paint.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = "varying vec3 liveryPosition;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nliveryPosition=position;");
      shader.fragmentShader = "varying vec3 liveryPosition; uniform float liveryMode; uniform vec3 liveryTint;\n" + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", `#include <color_fragment>
        vec3 lp=liveryPosition; float mark=0.0; float ink=0.0;
        if(liveryMode>.5&&liveryMode<1.5)mark=step(.62,fract(lp.z*.85+abs(lp.x)*.7));
        else if(liveryMode<2.5&&liveryMode>1.5)mark=step(.72,fract(lp.z*.64+lp.x*.9))+step(.93,fract(lp.z*.9-lp.x*.8));
        else if(liveryMode<3.5&&liveryMode>2.5)mark=smoothstep(.3,.4,sin(lp.z*5.0+sin(lp.x*5.0)*1.5))*smoothstep(.1,.4,cos(lp.x*6.0));
        else if(liveryMode<4.5&&liveryMode>3.5)mark=pow(max(0.0,1.0-abs(sin(lp.z*2.8+sin(lp.x*4.0)*.9))),6.0);
        else if(liveryMode>4.5&&liveryMode<5.5)mark=step(.85,fract(lp.z*1.5))+step(.93,fract(lp.x*2.8+floor(lp.z*1.5)*.2));
        else if(liveryMode>5.5&&liveryMode<6.5)mark=1.0-smoothstep(.11,.15,abs(abs(lp.x)-.26));
        else if(liveryMode>6.5&&liveryMode<7.5){
          float across=mix(lp.x,(lp.y-.9)*2.0,step(.7,abs(lp.x)));
          float base=clamp((lp.z+1.65)/3.8,0.0,1.0);
          float flame=base+sin(across*7.0+sin(lp.z*2.5)*1.3)*(1.0-base)*.62;
          ink=smoothstep(.40,.46,flame);mark=smoothstep(.48,.54,flame);
          diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.012,.022,.03),ink*.97);
        }
        else if(liveryMode>7.5){float zig=abs(fract(lp.z*.48)*2.0-1.0);mark=1.0-smoothstep(.06,.12,abs(abs(lp.x)-(.15+zig*.42)));}
        diffuseColor.rgb=mix(diffuseColor.rgb,liveryTint,clamp(mark,0.0,1.0)*.88);
      `);
      shader.fragmentShader = shader.fragmentShader.replace("#include <roughnessmap_fragment>", "#include <roughnessmap_fragment>\nif(liveryMode>5.5)roughnessFactor=mix(roughnessFactor,.68,max(mark,ink));");
      shader.fragmentShader = shader.fragmentShader.replace("#include <metalnessmap_fragment>", "#include <metalnessmap_fragment>\nif(liveryMode>5.5)metalnessFactor=mix(metalnessFactor,.06,max(mark,ink));");
    };
    paint.customProgramCacheKey = () => "riff-livery-v2";
    paint.needsUpdate = true;
  }
  const champion = CHAMPIONS.find((c) => c.livery === id2), decal = CUSTOM_PARTS.decal.find((p) => p.id === id2), pattern = champion?.pattern ?? decal?.pattern ?? 0;
  uniforms.liveryMode.value = pattern;
  uniforms.liveryTint.value.set(champion?.accent ?? decal?.color ?? "#ffffff");
  if (car.userData.factoryStripes) car.userData.factoryStripes.visible = pattern === 0;
  car.userData.livery = champion?.livery ?? decal?.id ?? "stock";
}
function clear(car) {
  const parts = car.userData.customMeshes;
  if (!parts) return;
  for (const mesh of parts.meshes) {
    mesh.removeFromParent();
    mesh.geometry.dispose();
  }
  for (const material of parts.materials) material.dispose();
  car.userData.customMeshes = null;
}
function addMerged(parent, geometries, material, store) {
  if (!geometries.length) return;
  const geometry2 = mergeGeometries(geometries);
  for (const g of geometries) g.dispose();
  const mesh = new Mesh(geometry2, material);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  store.meshes.push(mesh);
}
const transformed = (geometry2, x, y, z, rx = 0, ry = 0, rz = 0) => {
  const m = new Matrix4().compose(new Vector3(x, y, z), new Quaternion().setFromEuler(new Euler(rx, ry, rz)), new Vector3(1, 1, 1));
  geometry2.applyMatrix4(m);
  return geometry2;
};
const box = (w, h, d, x, y, z, rx = 0) => transformed(new RoundedBoxGeometry(w, h, d, 1, Math.min(0.06, w * 0.3, h * 0.3, d * 0.3)), x, y, z,
 rx);
function applyCustomLook(car, raw = stockCustom(), livery = "stock") {
  if (!car.userData.paint) return;
  const look = Object.fromEntries(Object.keys(stockCustom()).map((slot) => [slot, customPart(slot, raw?.[slot])?.id || "stock"]));
  applyLivery(car, livery !== "stock" ? livery : look.decal);
  const rim = customPart("wheels", look.wheels), material = car.userData.rimMaterial;
  if (material) {
    material.color.copy(look.wheels === "stock" ? car.userData.factoryRimColor : new Color(rim.color));
    material.emissive.set(look.wheels === "neon" ? rim.color : "#000000");
    material.emissiveIntensity = look.wheels === "neon" ? 0.35 : 0;
  }
  const exhaust = customPart("exhaust", look.exhaust);
  for (const flame of car.userData.flames || []) {
    flame.material.color.set(exhaust.color);
    if (!car.userData.racing) flame.visible = look.exhaust !== "stock";
  }
  const key = look.wheels + ":" + look.spoiler;
  if (car.userData.customGeometryKey !== key) {
    clear(car);
    const store = { meshes: [], materials: [] };
    car.userData.customMeshes = store;
    car.userData.customGeometryKey = key;
    if (look.wheels === "turbine") {
      const vents = new MeshStandardMaterial({ color: "#18232c", roughness: 0.45, metalness: 0.5 });
      store.materials.push(vents);
      for (const pivot of car.userData.wheels || []) {
        const { outer, side, radius: r } = pivot.userData.rim, x = outer + side * 0.045, metal = [], dark = [];
        metal.push(transformed(new CylinderGeometry(r * 0.505, r * 0.505, 0.035, 32), x, 0, 0, 0, 0, Math.PI / 2));
        metal.push(transformed(new TorusGeometry(r * 0.48, r * 0.018, 5, 32), x + side * 0.026, 0, 0, 0, Math.PI / 2));
        for (let i = 0; i < 10; i++) {
          const a = i * Math.PI / 5;
          dark.push(transformed(new BoxGeometry(7e-3, r * 0.22, r * 0.065), x + side * 0.021, Math.cos(a) * r * 0.33, Math.sin(a) * r * 0.33,
 a, 0, 0));
        }
        addMerged(pivot, metal, material, store);
        addMerged(pivot, dark, vents, store);
      }
    }
    if (car.userData.factoryWing) car.userData.factoryWing.visible = look.spoiler === "stock";
    if (look.spoiler !== "stock") {
      const { length, width, deck } = car.userData.bodyDimensions, z = -length / 2 + 0.1, carbon = new MeshStandardMaterial({ color: "#182832",
 metalness: 0.55, roughness: 0.36 }), trim = new MeshStandardMaterial({ color: look.spoiler === "splitwing" ? "#83e9d3" : "#b7c6c8", metalness: 0.7,
 roughness: 0.3 }), body = [], accents = [];
      store.materials.push(carbon, trim);
      if (look.spoiler === "ducktail") {
        body.push(box(width * 0.96, 0.11, 0.42, 0, deck + 0.16, z, -0.29));
        accents.push(box(width * 0.89, 0.024, 0.055, 0, deck + 0.235, z - 0.16));
      } else {
        const y = Math.max(deck + 0.65, car.userData.bodyDimensions.wing || 0), w = width * 1.08;
        for (const side of [-1, 1]) {
          body.push(box(0.07, y - deck, 0.25, side * w * 0.28, (y + deck) / 2, z));
          accents.push(box(0.055, 0.24, 0.62, side * w / 2, y + 0.05, z));
        }
        body.push(box(w, 0.09, 0.63, 0, y, z, -0.08));
        accents.push(box(w * 0.97, 0.023, 0.035, 0, y + 0.048, z - 0.26));
        if (look.spoiler === "splitwing") {
          body.push(box(w * 0.94, 0.075, 0.42, 0, y + 0.31, z + 0.07, -0.09));
          for (const side of [-1, 1]) accents.push(box(0.055, 0.38, 0.5, side * w * 0.47, y + 0.19, z + 0.04));
        }
      }
      addMerged(car, body, carbon, store);
      addMerged(car, accents, trim, store);
    }
  }
  car.userData.customLook = { ...look };
}
function addWake(car) {
  const vertices = [];
  for (const side of [-1, 1]) for (let i = 0; i < 10; i++) {
    const z = -3 - i * 2.2, x = side * (1.35 + i * 0.17), w = 0.055 + i * 8e-3;
    vertices.push(
      x - w,
      0.13,
      z,
      x + w,
      0.13,
      z,
      x + side * 0.15 + w,
      0.13,
      z - 1.6,
      x - w,
      0.13,
      z,
      x + side * 0.15 + w,
      0.13,
      z - 1.6,
      x + side * 0.15 - w,
      0.13,
      z - 1.6
    );
  }
  const geometry2 = new BufferGeometry();
  geometry2.setAttribute("position", new Float32BufferAttribute(vertices, 3));
  const wake = new Mesh(geometry2, new MeshBasicMaterial({ color: "#91edff", transparent: true, opacity: 0, depthWrite: false, side: DoubleSide }));
  wake.name = "slipstream";
  wake.visible = false;
  car.add(wake);
  car.userData.wake = wake;
}
function applyCosmetic(car, id2) {
  const cosmetic = COSMETICS.find((c) => c.id === id2) || COSMETICS[0];
  let glow = car.userData.cosmeticGlow;
  if (!glow) {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 64;
    const ctx = canvas.getContext("2d");
    const gradient = ctx.createRadialGradient(32, 32, 4, 32, 32, 32);
    gradient.addColorStop(0, "#ffffffff");
    gradient.addColorStop(0.45, "#ffffff70");
    gradient.addColorStop(1, "#ffffff00");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 64, 64);
    const map2 = new CanvasTexture(canvas);
    glow = new Mesh(new PlaneGeometry(6, 8), new MeshBasicMaterial({ map: map2, color: cosmetic.color, transparent: true, opacity: 0.62, depthWrite: false,
 blending: AdditiveBlending }));
    glow.rotation.x = -Math.PI / 2;
    glow.position.y = 0.06;
    glow.name = "earned-underglow";
    car.add(glow);
    car.userData.cosmeticGlow = glow;
  }
  glow.visible = id2 !== "stock";
  glow.material.color.set(cosmetic.color);
  car.userData.cosmetic = id2;
}
function buildDrivingFeatures(track, r) {
  const gold = r.material("jump-gold", "#f4c65e", { emissive: "#be6b1b", emissiveIntensity: 0.5, metalness: 0.4 });
  const dark = r.material("ramp-metal", "#243842", { metalness: 0.6, roughness: 0.55 });
  const white = r.material("route-arrow", "#abe7dc", { emissive: "#5da49d", emissiveIntensity: 0.2 });
  function arrow(x, z, angle, mat, scale = 1) {
    const g = new Group();
    g.position.set(x, 0.14, z);
    g.rotation.y = angle;
    const shape = new Shape();
    shape.moveTo(-0.9 * scale, -0.8 * scale);
    shape.lineTo(0, 0.45 * scale);
    shape.lineTo(0.9 * scale, -0.8 * scale);
    shape.lineTo(0.9 * scale, -0.2 * scale);
    shape.lineTo(0, 1.1 * scale);
    shape.lineTo(-0.9 * scale, -0.2 * scale);
    shape.closePath();
    const mesh = r.mesh(new ShapeGeometry(shape), mat, g);
    mesh.rotation.x = -Math.PI / 2;
    g.rotation.y = angle + Math.PI;
    mesh.castShadow = false;
    r.root.add(g);
  }
  for (const pad of track.boostPads) {
    const p = track.at(pad.t - 7 / track.length);
    arrow(p.x + p.nx * pad.lane, p.z + p.nz * pad.lane, snapHeading(Math.atan2(p.tx, p.tz)), white, 1.3);
  }
  for (const corner of track.cleanCorners) {
    for (const offset of [-12, 0, 12]) {
      const p = track.at(corner.t + offset / track.length);
      if (track.gapZone(p.t, 30, 8)) continue;
      arrow(p.x, p.z, snapHeading(Math.atan2(p.tx, p.tz)), white, 0.65);
    }
  }
  for (const supply of track.supplies) {
    if (supply.type !== "repair") continue;
    const p = track.at(supply.t), g = r.group("repair-lane");
    g.position.set(p.x + p.nx * supply.lane, 0.14, p.z + p.nz * supply.lane);
    g.rotation.y = Math.atan2(p.tx, p.tz);
    const sign = r.label("REPAIR", "OUTSIDE LINE", 5.5, 1.8, "#24433d", "#a1edb4", g);
    sign.rotation.x = -Math.PI / 2;
    sign.position.z = -3.8;
  }
  for (const cut of track.shortcuts) {
    for (const distance2 of [12, 16]) arrow(cut.start.x - Math.sin(cut.angle) * distance2, cut.start.z - Math.cos(cut.angle) * distance2, cut.angle,
 gold, 1);
    const ramp = r.group("jump-shortcut");
    ramp.position.set(cut.start.x, 0, cut.start.z);
    ramp.rotation.y = cut.angle;
    const positions = [-3, 0.1, -5, 3, 0.1, -5, -3, 1, 0, 3, 1, 0, -3, 0.1, 0, 3, 0.1, 0];
    const geometry2 = new BufferGeometry();
    geometry2.setAttribute("position", new Float32BufferAttribute(positions, 3));
    geometry2.setIndex([0, 2, 1, 1, 2, 3, 0, 4, 2, 1, 3, 5, 2, 4, 3, 3, 4, 5]);
    geometry2.computeVertexNormals();
    r.mesh(geometry2, dark, ramp);
    for (const side of [-1, 1]) {
      const rail = r.box(0.12, 0.12, 5, gold, side * 3, 0.6, -2.5, ramp, 0.04);
      rail.rotation.x = -Math.atan(0.9 / 5);
      r.cylinder(0.13, 0.18, 2, gold, side * 3.7, 1, 0, ramp, 12);
    }
    const sign = r.label("JUMP CUT", "120+ KM/H · LINE UP", 6.2, 1.7, "#243842", "#ffdc87", ramp);
    sign.rotation.x = -Math.PI / 2;
    sign.position.set(0, 0.16, -7);
    for (const fraction of [0.2, 0.4, 0.6, 0.8, 1]) arrow(cut.start.x + (cut.end.x - cut.start.x) * fraction, cut.start.z + (cut.end.z - cut.start.z) * fraction,
 cut.angle, gold, fraction === 1 ? 1.8 : 1);
    const landing = r.ring(3.4, 0.075, gold, cut.end.x, 0.15, cut.end.z);
    landing.castShadow = false;
  }
}
class RaceParticles {
  constructor(scene) {
    this.items = [];
    this.groups = ["#c4a47d", "#ffd292", "#504847", "#72eafa"].map((color, type) => {
      const geometry2 = new BufferGeometry();
      for (const [name, size] of [["position", 3], ["radius", 1], ["fade", 1]]) {
        geometry2.setAttribute(name, new BufferAttribute(new Float32Array(240 * size), size).setUsage(DynamicDrawUsage));
      }
      geometry2.setDrawRange(0, 0);
      const material = new ShaderMaterial({
        uniforms: { tint: { value: new Color(color) }, pixelScale: { value: 15 }, glow: { value: type === 1 || type === 3 ? 1 : 0 } },
        vertexShader: `attribute float radius; attribute float fade; uniform float pixelScale; varying float opacity;
          void main(){ opacity=fade; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); gl_PointSize=max(1.0,radius*pixelScale); }`,
        fragmentShader: `uniform vec3 tint; uniform float glow; varying float opacity;
          void main(){ float r=length(gl_PointCoord-0.5)*2.0; if(r>1.0)discard;
            float halo=pow(1.0-smoothstep(0.0,1.0,r),mix(1.6,2.8,glow));
            gl_FragColor=vec4(tint*(1.0+glow*(1.0-r)*1.4),halo*opacity);
            #include <tonemapping_fragment>
            #include <colorspace_fragment>
          }`,
        transparent: true,
        depthWrite: false,
        blending: type === 1 || type === 3 ? AdditiveBlending : NormalBlending
      });
      const points = new Points(geometry2, material);
      points.frustumCulled = false;
      points.renderOrder = type === 1 || type === 3 ? 3 : 2;
      scene.add(points);
      return { geometry: geometry2, material };
    });
  }
  burst(x, z, count2, type, power, height = 0) {
    for (let i = 0; i < count2 && this.items.length < 240; i++) {
      const max = (type === 0 || type === 2 ? 0.75 : 0.3) + Math.random() * 0.6;
      this.items.push({
        x,
        y: height + 0.3 + Math.random() * 0.8,
        floor: height + 0.17,
        z,
        vx: (Math.random() - 0.5) * power * 10,
        vz: (Math.random() - 0.5) * power * 10,
        vy: Math.random() * power * (type === 1 ? 8 : 2),
        life: max,
        max,
        scale: (0.5 + Math.random() * power) * (type === 0 || type === 2 ? 2.3 : 1.2),
        type
      });
    }
  }
  update(dt, pixelScale) {
    const counts2 = [0, 0, 0, 0];
    for (let i = this.items.length - 1; i >= 0; i--) {
      const p = this.items[i];
      p.life -= dt;
      if (p.life <= 0) {
        this.items.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.z += p.vz * dt;
      p.y = Math.max(p.floor, p.y + p.vy * dt);
      p.vy += (p.type === 1 ? -14 : 0.8) * dt;
      const f = p.life / p.max, g = this.groups[p.type].geometry, n2 = counts2[p.type]++;
      g.attributes.position.setXYZ(n2, p.x, p.y, p.z);
      g.attributes.radius.setX(n2, p.scale * (p.type === 0 || p.type === 2 ? 1.8 - f : 0.6 + f * 0.4));
      g.attributes.fade.setX(n2, f * (p.type === 0 ? 0.3 : p.type === 2 ? 0.48 : 0.95));
    }
    this.groups.forEach(({ geometry: geometry2, material }, i) => {
      geometry2.setDrawRange(0, counts2[i]);
      for (const attribute of Object.values(geometry2.attributes)) attribute.needsUpdate = true;
      material.uniforms.pixelScale.value = pixelScale;
    });
  }
}
function supplyBeacon(type, color) {
  const group = new Group(), glow = new MeshBasicMaterial({ color });
  const metal = new MeshStandardMaterial({ color: "#243941", roughness: 0.3, metalness: 0.75 });
  const plinth = new Mesh(new CylinderGeometry(0.83, 1.02, 0.19, 32), metal);
  plinth.position.y = -0.83;
  plinth.castShadow = true;
  group.add(plinth);
  for (const [radius, y] of [[0.88, -0.74], [0.69, 0.75]]) {
    const ring2 = new Mesh(new TorusGeometry(radius, 0.025, 8, 48), glow);
    ring2.rotation.x = Math.PI / 2;
    ring2.position.y = y;
    group.add(ring2);
  }
  const beam = new Mesh(new CylinderGeometry(0.68, 0.88, 1.5, 32, 1, true), new MeshBasicMaterial({ color, transparent: true, opacity: 0.065,
 depthWrite: false, side: DoubleSide }));
  group.add(beam);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 9;
  if (type === "repair") {
    ctx.fillRect(51, 24, 26, 80);
    ctx.fillRect(24, 51, 80, 26);
  }
  if (type === "nitro") {
    ctx.beginPath();
    ctx.moveTo(72, 16);
    ctx.lineTo(36, 68);
    ctx.lineTo(59, 68);
    ctx.lineTo(48, 114);
    ctx.lineTo(95, 52);
    ctx.lineTo(68, 52);
    ctx.closePath();
    ctx.fill();
  }
  if (type === "rocket") {
    ctx.beginPath();
    ctx.moveTo(64, 17);
    ctx.bezierCurveTo(41, 36, 45, 62, 46, 80);
    ctx.lineTo(32, 95);
    ctx.lineTo(52, 89);
    ctx.lineTo(64, 109);
    ctx.lineTo(76, 89);
    ctx.lineTo(96, 95);
    ctx.lineTo(82, 80);
    ctx.bezierCurveTo(83, 62, 87, 36, 64, 17);
    ctx.fill();
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(64, 48, 8, 0, Math.PI * 2);
    ctx.fill();
  }
  const texture2 = new CanvasTexture(canvas);
  texture2.colorSpace = SRGBColorSpace;
  const icon = new Sprite(new SpriteMaterial({ map: texture2, transparent: true, depthWrite: false }));
  icon.scale.set(1.5, 1.5, 1);
  group.add(icon);
  return group;
}
class RoomEnvironment extends Scene {
  constructor() {
    super();
    const geometry2 = new BoxGeometry();
    geometry2.deleteAttribute("uv");
    const roomMaterial = new MeshStandardMaterial({ side: BackSide });
    const boxMaterial = new MeshStandardMaterial();
    const mainLight = new PointLight(16777215, 900, 28, 2);
    mainLight.position.set(0.418, 16.199, 0.3);
    this.add(mainLight);
    const room = new Mesh(geometry2, roomMaterial);
    room.position.set(-0.757, 13.219, 0.717);
    room.scale.set(31.713, 28.305, 28.591);
    this.add(room);
    const boxes = new InstancedMesh(geometry2, boxMaterial, 6);
    const transform = new Object3D();
    transform.position.set(-10.906, 2.009, 1.846);
    transform.rotation.set(0, -0.195, 0);
    transform.scale.set(2.328, 7.905, 4.651);
    transform.updateMatrix();
    boxes.setMatrixAt(0, transform.matrix);
    transform.position.set(-5.607, -0.754, -0.758);
    transform.rotation.set(0, 0.994, 0);
    transform.scale.set(1.97, 1.534, 3.955);
    transform.updateMatrix();
    boxes.setMatrixAt(1, transform.matrix);
    transform.position.set(6.167, 0.857, 7.803);
    transform.rotation.set(0, 0.561, 0);
    transform.scale.set(3.927, 6.285, 3.687);
    transform.updateMatrix();
    boxes.setMatrixAt(2, transform.matrix);
    transform.position.set(-2.017, 0.018, 6.124);
    transform.rotation.set(0, 0.333, 0);
    transform.scale.set(2.002, 4.566, 2.064);
    transform.updateMatrix();
    boxes.setMatrixAt(3, transform.matrix);
    transform.position.set(2.291, -0.756, -2.621);
    transform.rotation.set(0, -0.286, 0);
    transform.scale.set(1.546, 1.552, 1.496);
    transform.updateMatrix();
    boxes.setMatrixAt(4, transform.matrix);
    transform.position.set(-2.193, -0.369, -5.547);
    transform.rotation.set(0, 0.516, 0);
    transform.scale.set(3.875, 3.487, 2.986);
    transform.updateMatrix();
    boxes.setMatrixAt(5, transform.matrix);
    this.add(boxes);
    const light1 = new Mesh(geometry2, createAreaLightMaterial(50));
    light1.position.set(-16.116, 14.37, 8.208);
    light1.scale.set(0.1, 2.428, 2.739);
    this.add(light1);
    const light2 = new Mesh(geometry2, createAreaLightMaterial(50));
    light2.position.set(-16.109, 18.021, -8.207);
    light2.scale.set(0.1, 2.425, 2.751);
    this.add(light2);
    const light3 = new Mesh(geometry2, createAreaLightMaterial(17));
    light3.position.set(14.904, 12.198, -1.832);
    light3.scale.set(0.15, 4.265, 6.331);
    this.add(light3);
    const light4 = new Mesh(geometry2, createAreaLightMaterial(43));
    light4.position.set(-0.462, 8.89, 14.52);
    light4.scale.set(4.38, 5.441, 0.088);
    this.add(light4);
    const light5 = new Mesh(geometry2, createAreaLightMaterial(20));
    light5.position.set(3.235, 11.486, -12.541);
    light5.scale.set(2.5, 2, 0.1);
    this.add(light5);
    const light6 = new Mesh(geometry2, createAreaLightMaterial(100));
    light6.position.set(0, 20, 0);
    light6.scale.set(1, 0.1, 1);
    this.add(light6);
  }
  /**
   * Frees internal resources. This method should be called
   * when the environment is no longer required.
   */
  dispose() {
    const resources = /* @__PURE__ */ new Set();
    this.traverse((object2) => {
      if (object2.isMesh) {
        resources.add(object2.geometry);
        resources.add(object2.material);
      }
    });
    for (const resource of resources) {
      resource.dispose();
    }
  }
}
function createAreaLightMaterial(intensity) {
  const material = new MeshLambertMaterial({
    color: 0,
    emissive: 16777215,
    emissiveIntensity: intensity
  });
  return material;
}
function buildCauseway(track, r, palette, planet) {
  const half = track.width / 2 + 1.45, depth = 3.4, verts = [], indices = [];
  for (const side of [-1, 1]) for (let i = 0; i < track.sampleCount; i++) {
    if (track.gapAt((i + 0.5) / track.sampleCount)) continue;
    const a = track.samples[i], b = track.samples[(i + 1) % track.sampleCount], n2 = verts.length / 3;
    for (const p of [a, b]) for (const y of [-depth, 0.015 + track.rampHeight(p.t)]) verts.push(p.x + p.nx * half * side, y, p.z + p.nz * half * side);
    indices.push(n2, n2 + 1, n2 + 2, n2 + 1, n2 + 3, n2 + 2);
  }
  const wallGeometry = new BufferGeometry();
  wallGeometry.setAttribute("position", new Float32BufferAttribute(verts, 3));
  wallGeometry.setIndex(indices);
  wallGeometry.computeVertexNormals();
  const concrete = r.material("deck-concrete", planet.theme === "digital" ? "#0b1a30" : planet.theme === "ice" ? "#526778" : "#4f5455", { roughness: 0.86,
 side: DoubleSide });
  r.mesh(wallGeometry, concrete);
  r.mesh(track.strip(-half, half, -depth, false), concrete);
  r.assets["raised-causeway"] = 1;
  const steel = r.material("deck-steel", "#293b44", { metalness: 0.62, roughness: 0.5 });
  const railMat = r.material("guardrail", palette.rail, { metalness: 0.62, roughness: 0.4 });
  const yellow = r.material("safety-amber", "#ffc767", { emissive: "#f69d37", emissiveIntensity: 0.23, metalness: 0.25 });
  const lamp = r.material("safety-beacon", "#ffc56a", { emissive: "#ff982e", emissiveIntensity: 2 });
  const transforms = { rails: [], posts: [], reflectors: [], columns: [], crossbeams: [], ribs: [] }, dummy = new Object3D();
  function instance(key, x, y, z, angle, sx = 1, sy = 1, sz = 1) {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, angle, 0);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    transforms[key].push(dummy.matrix.clone());
  }
  const count2 = Math.ceil(track.length / 3), step = track.length / count2;
  for (let i = 0; i < count2; i++) {
    const t = (i + 0.5) / count2;
    if (track.gapAt(t) || track.gapAt(t - 1.6 / track.length) || track.gapAt(t + 1.6 / track.length)) continue;
    const p = track.at(t), angle = Math.atan2(p.tx, p.tz), height = track.rampHeight(t);
    for (const side of [-1, 1]) {
      const x = p.x + p.nx * (half - 0.2) * side, z = p.z + p.nz * (half - 0.2) * side;
      instance("rails", x, height + 0.85, z, angle, 1, 1, step / 3 + 0.05);
      instance("posts", x, height + 0.52, z, angle);
      if (i % 3 === 0) instance("reflectors", x, height + 1.16, z, angle);
      if (i % 3 === 0) instance("ribs", x, -1.7, z, angle);
    }
    if (i % 9 === 0 && !track.gapZone(t, 5, 5)) {
      const h = track.deckHeight - depth;
      for (const side of [-1, 1]) instance("columns", p.x + p.nx * half * 0.65 * side, -depth - h / 2, p.z + p.nz * half * 0.65 * side, angle,
 1, h, 1);
      instance("crossbeams", p.x, -depth + 0.15, p.z, angle, half * 2, 1, 1);
    }
  }
  const specs = [["rails", new BoxGeometry(0.25, 0.55, 3), railMat], ["posts", new BoxGeometry(0.22, 1.15, 0.28), steel], ["reflectors", new BoxGeometry(0.28,
 0.12, 0.32), lamp], ["ribs", new BoxGeometry(0.2, 3.3, 0.26), steel], ["columns", new CylinderGeometry(0.7, 1.05, 1, 8), concrete], ["crossbeams",
 new BoxGeometry(1, 0.7, 1.3), steel]];
  for (const [key, geo, mat] of specs) {
    const mesh = new InstancedMesh(geo, mat, transforms[key].length);
    transforms[key].forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
    mesh.name = `causeway-${key}`;
    mesh.castShadow = key !== "reflectors";
    mesh.receiveShadow = true;
    mesh.computeBoundingSphere();
    r.root.add(mesh);
  }
  for (const gap of track.gaps) {
    const launch = r.group("broken-span");
    launch.position.set(gap.start.x, 0, gap.start.z);
    launch.rotation.y = gap.angle;
    for (const [point2, angle, h] of [[gap.start, gap.angle, gap.rampHeight], [gap.end, gap.angle, 0]]) {
      const g = new Group();
      g.position.set(point2.x, 0, point2.z);
      g.rotation.y = angle;
      r.root.add(g);
      r.box(track.width + 2.9, depth + h, 0.45, concrete, 0, (h - depth) / 2, 0, g, 0);
      for (const side of [-1, 1]) {
        r.box(0.45, 2.5, 0.45, steel, side * (half - 0.3), h + 1.1, 0, g, 0);
        r.box(0.58, 0.25, 0.58, lamp, side * (half - 0.3), h + 2.42, 0, g, 0.05);
        r.box(2, 1.5, 0.25, yellow, side * (half + 1), h + 0.45, 0, g, 0.05);
        for (let j = 0; j < 3; j++) {
          const stripe = r.box(0.2, 1.5, 0.27, steel, side * (half + 1) + j * 0.55 - 0.55, h + 0.45, 0.01, g, 0);
          stripe.rotation.z = -0.4;
        }
      }
      for (let j = 0; j < 9; j++) {
        const rebar = r.box(0.08, 0.08, 1.2 + j % 3 * 0.3, steel, (j / 8 - 0.5) * (track.width - 2), h - 0.35, 0.35, g, 0);
        rebar.rotation.x = (j % 3 - 1) * 0.18;
      }
    }
    for (const distance2 of [5, 11, 18, 26]) {
      const p = track.at(gap.startT - distance2 / track.length), g = new Group();
      g.position.set(p.x, 0.13 + track.rampHeight(p.t), p.z);
      g.rotation.y = Math.atan2(p.tx, p.tz) + Math.PI;
      r.root.add(g);
      for (const side of [-1, 1]) for (const lane of [-track.width * 0.3, 0, track.width * 0.3]) {
        const m = r.box(0.22, 0.025, 2.3, yellow, lane + side * 0.67, 0, 0, g, 0);
        m.rotation.y = side * 0.62;
      }
    }
    const warning = track.at(gap.startT - 19 / track.length), sign = r.label("GAP AHEAD", `${gap.minSpeed * 6}+ KM/H · HOLD YOUR LINE`, 10, 2.4,
 "#201b1b", "#ffd178");
    sign.position.set(warning.x + warning.nx * (half + 1), 3.5, warning.z + warning.nz * (half + 1));
    sign.rotation.y = Math.atan2(-warning.nx, -warning.nz);
    sign.material.side = FrontSide;
    const back = sign.clone();
    back.rotation.y += Math.PI;
    r.root.add(back);
    r.box(0.24, 3.4, 0.24, steel, sign.position.x, 1.7, sign.position.z, r.root, 0);
    const bracket = r.box(3, 0.3, 0.5, steel, warning.x + warning.nx * half, -0.15, warning.z + warning.nz * half, r.root, 0);
    bracket.rotation.y = Math.atan2(warning.tx, warning.tz);
    const pad = r.box(track.width - 2, 0.05, 0.55, lamp, gap.end.x, 0.14, gap.end.z, r.root, 0);
    pad.rotation.y = gap.angle;
  }
}
function buildHostileBelow(track, b, planet) {
  const dark = b.material("abyss", "#090e18", { roughness: 1, side: DoubleSide });
  const color = { desert: "#ab4723", ice: "#2386ab", jungle: "#73b43d", lava: "#ff501c", city: "#5262b5", digital: "#36ebdf" }[planet.theme];
  const glow = b.material("abyss-veins", color, { emissive: color, emissiveIntensity: planet.theme === "lava" ? 2 : 0.5, roughness: 0.55 });
  const rock = b.material("abyss-rim", { desert: "#533c36", ice: "#344d66", jungle: "#243d3b", lava: "#29252e", city: "#252e3f", digital: "#132a43" }[planet.theme]);
  for (const gap of track.gaps) {
    const p = track.at((gap.startT + gap.endT) / 2), g = b.group("abyss-fissure");
    g.position.set(p.x, 0.15, p.z);
    g.rotation.y = gap.angle;
    const shape = new Shape(), w = track.width * 1.8, l = gap.length * 0.6 + 7;
    for (let side = 0; side < 2; side++) for (let i = 0; i <= 14; i++) {
      const x = (side ? 1 : -1) * (w - i * w / 7), z = (side ? -1 : 1) * (l + (b.random() - 0.5) * 5);
      if (!side && !i) shape.moveTo(x, z);
      else shape.lineTo(x, z);
    }
    shape.closePath();
    const voidMesh = b.mesh(new ShapeGeometry(shape), dark, g);
    voidMesh.rotation.x = -Math.PI / 2;
    voidMesh.castShadow = false;
    for (let i = 0; i < 18; i++) {
      const x = (b.random() - 0.5) * w * 2, z = (i % 2 ? 1 : -1) * (l + 1 + b.random() * 3), h = 2 + b.random() * 5;
      const shard = b.mesh(planet.theme === "digital" ? new BoxGeometry(2, h, 2) : new ConeGeometry(1.5 + b.random() * 2, h, 5), rock, g);
      shard.position.set(x, h * 0.4, z);
      shard.rotation.z = (b.random() - 0.5) * 0.6;
      const vein = b.box(0.12, 0.025, 2 + b.random() * 5, glow, x, 0.02, z * 0.6, g, 0);
      vein.rotation.y = b.random() * 2;
    }
    const haze = b.glow(color, track.width * 1.9, 0, 0.8, 0, g, 0.18);
    haze.material.opacity = planet.theme === "lava" ? 0.32 : 0.16;
  }
}
function seedRandom(seed) {
  return () => {
    seed = seed * 1664525 + 1013904223 >>> 0;
    return seed / 4294967296;
  };
}
function canvasMap(width, height, draw) {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  draw(c.getContext("2d"), width, height);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  return t;
}
function createMesa(radius, height, seed = 1) {
  const rand = seedRandom(seed), segments = 48, layers = 26, positions = [], colors = [], uv = [], indices = [];
  const phase = rand() * 7, base2 = new Color("#a45436"), light = new Color("#d79564"), dark = new Color("#763c2a");
  const outline = Array.from({ length: segments }, (_, i) => {
    const a = i / segments * Math.PI * 2;
    return 1 + Math.sin(a * 3 + phase) * 0.085 + Math.cos(a * 7 - phase) * 0.048 + Math.sin(a * 13 + phase) * 0.019;
  });
  for (let j = 0; j <= layers; j++) {
    const t = j / layers;
    const shelf = 1 - t * 0.48 + Math.sin(t * Math.PI * 6 + 0.5) * 0.025;
    const band = Math.sin(t * 75 + Math.sin(t * 14) * 0.8);
    for (let i = 0; i < segments; i++) {
      const a = i / segments * Math.PI * 2, erosion = Math.sin(a * 15 + t * 6 + phase) * 0.024 + Math.cos(a * 8 - t * 9) * 0.018;
      const r = radius * shelf * (outline[i] + erosion);
      positions.push(Math.cos(a) * r, height * t + (j === 0 ? 0 : Math.sin(a * 5 + phase) * 0.17 + Math.sin(a * 11) * 0.06), Math.sin(a) * r * 0.8);
      const color = base2.clone().lerp(light, 0.22 + t * 0.39 + band * 0.12);
      if (band < -0.83) color.lerp(dark, 0.25);
      color.multiplyScalar(0.96 + rand() * 0.08);
      colors.push(color.r, color.g, color.b);
      uv.push(i / segments * 4, t * 4);
      if (j < layers) {
        const k = j * segments + i, n2 = j * segments + (i + 1) % segments;
        indices.push(k, k + segments, n2, n2, k + segments, n2 + segments);
      }
    }
  }
  const center = positions.length / 3;
  positions.push(0, height, 0);
  colors.push(light.r, light.g, light.b);
  uv.push(0.5, 0.5);
  for (let i = 0; i < segments; i++) indices.push(center, layers * segments + (i + 1) % segments, layers * segments + i);
  const geometry2 = new BufferGeometry();
  geometry2.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry2.setAttribute("color", new Float32BufferAttribute(colors, 3));
  geometry2.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  geometry2.setIndex(indices);
  geometry2.computeVertexNormals();
  return geometry2;
}
function rockTexture() {
  const rand = seedRandom(7654);
  const tex = canvasMap(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#b5aca0";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 1e4; i++) {
      const v = Math.floor(100 + rand() * 110);
      ctx.fillStyle = `rgba(${v},${v},${v},.17)`;
      ctx.fillRect(rand() * w, rand() * h, 1 + rand() * 3, 1 + rand() * 2);
    }
    for (let y = 0; y < h; y += 4) {
      ctx.strokeStyle = `rgba(39,33,29,${rand() * 0.14})`;
      ctx.lineWidth = 0.4 + rand();
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const yy = y + Math.sin(x * 0.06 + y) * 1.3;
        if (!x) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
  });
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}
function sandTexture() {
  const rand = seedRandom(53215);
  const tex = canvasMap(1024, 1024, (ctx, w, h) => {
    ctx.fillStyle = "#b99372";
    ctx.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 9) {
      ctx.strokeStyle = `rgba(245,214,172,${0.035 + rand() * 0.075})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 8) {
        const yy = y + Math.sin(x * 8e-3 + y * 0.014) * 9 + Math.cos(x * 0.019 - y * 0.01) * 2;
        if (x === 0) ctx.moveTo(x, yy);
        else ctx.lineTo(x, yy);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 6e4; i++) {
      const s = rand() > 0.995 ? 2.5 : rand() * 1.3;
      ctx.fillStyle = rand() > 0.5 ? "rgba(39,28,22,.1)" : "rgba(255,230,194,.13)";
      ctx.fillRect(rand() * w, rand() * h, s, s);
    }
  });
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.repeat.set(36, 36);
  tex.anisotropy = 8;
  return tex;
}
function asphaltTexture() {
  const rand = seedRandom(98651);
  const tex = canvasMap(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#343c43";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 4e4; i++) {
      const g = rand() > 0.5 ? 220 : 0;
      ctx.fillStyle = `rgba(${g},${g},${g},${rand() * 0.075})`;
      ctx.fillRect(rand() * w, rand() * h, 1 + rand(), 1 + rand());
    }
    for (const y of [h * 0.25, h * 0.7]) {
      const gradient = ctx.createLinearGradient(0, y - 27, 0, y + 27);
      gradient.addColorStop(0, "#090e1300");
      gradient.addColorStop(0.5, "#090e1333");
      gradient.addColorStop(1, "#090e1300");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, y - 27, w, 54);
    }
    for (let i = 0; i < 5; i++) {
      ctx.strokeStyle = "#1118216a";
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      let x = rand() * w, y = rand() * h;
      ctx.moveTo(x, y);
      for (let k = 0; k < 5; k++) {
        x += rand() * 26 - 13;
        y += rand() * 30;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  tex.wrapS = tex.wrapT = RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}
function createCactusGeometry() {
  const geos = [];
  const stem = (points, r) => new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), 18, r, 10, false);
  geos.push(stem([[0, 0, 0], [0, 1.1, 0], [0.03, 2.5, 0]], 0.22));
  geos.push(stem([[0, 0.85, 0], [-0.65, 0.85, 0], [-0.8, 1.04, 0], [-0.8, 1.76, 0]], 0.15));
  geos.push(stem([[0, 1.4, 0], [0.54, 1.4, 0], [0.68, 1.56, 0], [0.68, 2.08, 0]], 0.14));
  for (const [x, y, r] of [[0.03, 2.5, 0.22], [-0.8, 1.76, 0.15], [0.68, 2.08, 0.14]]) {
    const g = new SphereGeometry(r, 12, 8);
    g.translate(x, y, 0);
    geos.push(g);
  }
  return geos;
}
const randomSource = (seed) => () => {
  seed = seed * 1664525 + 1013904223 >>> 0;
  return seed / 4294967296;
};
class EnvironmentBuilder {
  constructor(track, root) {
    this.track = track;
    this.root = root;
    this.random = randomSource(track.seed);
    this.materials = /* @__PURE__ */ new Map();
    this.animations = [];
    this.excluded = [];
    this.assets = {};
    this.waterFootprints = [];
  }
  material(name, color, options = {}) {
    if (!this.materials.has(name)) this.materials.set(name, new MeshStandardMaterial({ color, roughness: 0.8, ...options }));
    return this.materials.get(name);
  }
  mesh(geometry2, material, parent = this.root) {
    const m = new Mesh(geometry2, material);
    m.castShadow = true;
    m.receiveShadow = true;
    parent.add(m);
    return m;
  }
  group(type, parent = this.root) {
    const g = new Group();
    g.name = type;
    parent.add(g);
    this.assets[type] = (this.assets[type] || 0) + 1;
    return g;
  }
  box(w, h, d, mat, x = 0, y = 0, z = 0, parent = this.root, r = 0.05) {
    const m = this.mesh(r ? new RoundedBoxGeometry(w, h, d, 2, Math.min(r, w / 3, h / 3, d / 3)) : new BoxGeometry(w, h, d), mat, parent);
    m.position.set(x, y, z);
    return m;
  }
  cylinder(top, bottom, h, mat, x = 0, y = 0, z = 0, parent = this.root, n2 = 24) {
    const m = this.mesh(new CylinderGeometry(top, bottom, h, n2), mat, parent);
    m.position.set(x, y, z);
    return m;
  }
  sphere(r, mat, x = 0, y = 0, z = 0, parent = this.root) {
    const m = this.mesh(new SphereGeometry(r, 24, 16), mat, parent);
    m.position.set(x, y, z);
    return m;
  }
  tube(points, r, mat, parent = this.root) {
    return this.mesh(new TubeGeometry(new CatmullRomCurve3(points.map((p) => new Vector3(...p))), Math.max(12, points.length * 5), r, 8, false),
 mat, parent);
  }
  ring(r, t, mat, x = 0, y = 0, z = 0, parent = this.root, axis = "y") {
    const m = this.mesh(new TorusGeometry(r, t, 8, 64), mat, parent);
    m.position.set(x, y, z);
    if (axis === "y") m.rotation.x = Math.PI / 2;
    if (axis === "x") m.rotation.y = Math.PI / 2;
    return m;
  }
  label(text2, sub, width, height, background, foreground, parent = this.root) {
    const texture2 = canvasMap(768, 256, (ctx, w, h) => {
      ctx.fillStyle = background;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = foreground + "55";
      ctx.lineWidth = 4;
      ctx.strokeRect(12, 12, w - 24, h - 24);
      ctx.fillStyle = foreground;
      ctx.textAlign = "center";
      ctx.font = '800 92px "Barlow Condensed",sans-serif';
      const scale = Math.min(1, (w - 55) / ctx.measureText(text2).width);
      ctx.save();
      ctx.translate(w / 2, 146);
      ctx.scale(scale, 1);
      ctx.fillText(text2, 0, 0);
      ctx.restore();
      ctx.font = "600 24px Barlow,sans-serif";
      ctx.fillText(sub, w / 2, 208);
    });
    const m = this.mesh(new PlaneGeometry(width, height), new MeshBasicMaterial({ map: texture2, side: DoubleSide }), parent);
    return m;
  }
  animate(group, fn) {
    this.excluded.push(group);
    this.animations.push(fn);
  }
  // Place scenery outside the driveable ribbon. Tall objects get a sightline margin.
  clear(x, z, r = 1, height = 0) {
    for (const cut of this.track.shortcuts || []) {
      const dx = cut.end.x - cut.start.x, dz = cut.end.z - cut.start.z, q = MathUtils.clamp(((x - cut.start.x) * dx + (z - cut.start.z) * dz) / (dx * dx + dz * dz),
 0, 1);
      if (Math.hypot(x - cut.start.x - dx * q, z - cut.start.z - dz * q) < r + 5) return false;
    }
    return this.track.nearest(x, z).dist > r + Math.max(this.track.width / 2 + 2.5, height * 0.66);
  }
  scatter(count2, padding, radius, height, fn) {
    const a = this.track.bounds, random = this.random;
    let found = 0;
    for (let tries = 0; tries < count2 * 80 && found < count2; tries++) {
      const x = a.minX - padding + random() * (a.width + padding * 2), z = a.minZ - padding + random() * (a.depth + padding * 2);
      if (this.clear(x, z, radius, height)) {
        fn(x, z, random(), found++);
      }
    }
  }
  // A landmark's footprint is chosen from real infield space, not placed on the road.
  infieldSpot(preferred = [0, 0], radius = 12) {
    const a = this.track.bounds;
    let best = null, score = -Infinity;
    for (let z = a.minZ + 16; z < a.maxZ - 16; z += 5) for (let x = a.minX + 16; x < a.maxX - 16; x += 5) {
      const d = this.track.nearest(x, z).dist;
      const value = Math.min(d, radius + 18) - Math.hypot(x - preferred[0], z - preferred[1]) * 0.16;
      if (d > radius + this.track.width / 2 + 2.5 && value > score) {
        best = [x, z];
        score = value;
      }
    }
    return best || [a.centerX, a.minZ - 40];
  }
  glow(color, size, x, y, z, parent = this.root, opacity = 0.45) {
    if (!this.glowMap) this.glowMap = canvasMap(64, 64, (ctx) => {
      const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "#ffffffff");
      g.addColorStop(0.18, "#ffffffa0");
      g.addColorStop(0.5, "#ffffff28");
      g.addColorStop(1, "#ffffff00");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    });
    const s = new Sprite(new SpriteMaterial({ map: this.glowMap, color, transparent: true, opacity, depthWrite: false, blending: AdditiveBlending }));
    s.scale.set(size, size, 1);
    s.position.set(x, y, z);
    parent.add(s);
    return s;
  }
}
function batchEnvironment(root, excluded = [], cellSize = 0) {
  root.updateMatrixWorld(true);
  const inverse = root.matrixWorld.clone().invert(), groups = /* @__PURE__ */ new Map();
  if (cellSize) {
    const instanced = [];
    root.traverse((o) => {
      if (o.isInstancedMesh) instanced.push(o);
    });
    const local = new Matrix4(), world2 = new Matrix4(), color = new Color();
    for (const source of instanced) {
      let animated = false;
      for (let p = source; p && p !== root; p = p.parent) if (excluded.includes(p)) animated = true;
      if (animated) continue;
      const cells = /* @__PURE__ */ new Map(), base2 = new Matrix4().multiplyMatrices(inverse, source.matrixWorld);
      for (let i = 0; i < source.count; i++) {
        source.getMatrixAt(i, local);
        world2.multiplyMatrices(base2, local);
        const e = world2.elements, key = `${Math.floor(e[12] / cellSize)},${Math.floor(e[14] / cellSize)}`;
        if (!cells.has(key)) cells.set(key, []);
        cells.get(key).push(i);
      }
      if (cells.size < 2) continue;
      for (const indices of cells.values()) {
        const mesh = new InstancedMesh(source.geometry, source.material, indices.length);
        mesh.name = "scenery-instances";
        mesh.castShadow = source.castShadow;
        mesh.receiveShadow = source.receiveShadow;
        indices.forEach((index, i) => {
          source.getMatrixAt(index, local);
          world2.multiplyMatrices(base2, local);
          mesh.setMatrixAt(i, world2);
          if (source.instanceColor) {
            source.getColorAt(index, color);
            mesh.setColorAt(i, color);
          }
        });
        mesh.computeBoundingSphere();
        root.add(mesh);
      }
      source.removeFromParent();
      source.dispose();
    }
  }
  root.traverse((m) => {
    if (!m.isMesh || m.isInstancedMesh || Array.isArray(m.material)) return;
    for (let p = m; p && p !== root; p = p.parent) if (excluded.includes(p)) return;
    const e = m.matrixWorld.elements, cell = cellSize ? `:${Math.floor(e[12] / cellSize)},${Math.floor(e[14] / cellSize)}` : "";
    const key = m.material.uuid + Object.keys(m.geometry.attributes).sort().join() + cell;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(m);
  });
  for (const meshes of groups.values()) {
    if (meshes.length < 2) continue;
    const geometries = meshes.map((m2) => {
      let g = m2.geometry.clone();
      g.applyMatrix4(new Matrix4().multiplyMatrices(inverse, m2.matrixWorld));
      if (g.index) {
        const old = g;
        g = g.toNonIndexed();
        old.dispose();
      }
      return g;
    });
    const merged = mergeGeometries(geometries);
    if (!merged) {
      geometries.forEach((g) => g.dispose());
      continue;
    }
    merged.computeBoundingSphere();
    const m = new Mesh(merged, meshes[0].material);
    m.name = cellSize ? "scenery-cell" : "static-batch";
    m.castShadow = meshes.some((m2) => m2.castShadow);
    m.receiveShadow = meshes.some((m2) => m2.receiveShadow);
    root.add(m);
    for (const g of new Set(meshes.map((m2) => m2.geometry))) g.dispose();
    for (const g of geometries) g.dispose();
    for (const m2 of meshes) m2.removeFromParent();
  }
  function prune(group) {
    for (const child of [...group.children]) {
      prune(child);
      if (child.isGroup && !child.children.length && !excluded.includes(child)) child.removeFromParent();
    }
  }
  prune(root);
  root.updateMatrixWorld(true);
  root.traverse((o) => {
    for (let p = o; p && p !== root; p = p.parent) if (excluded.includes(p)) return;
    o.matrixAutoUpdate = false;
    o.matrixWorldAutoUpdate = false;
  });
}
function disposeScene(root, keep = /* @__PURE__ */ new Set()) {
  const geometries = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set(), textures = /* @__PURE__ */ new Set();
  root.traverse((o) => {
    if (o.geometry) geometries.add(o.geometry);
    for (const mat of Array.isArray(o.material) ? o.material : [o.material]) if (mat && !keep.has(mat)) {
      materials.add(mat);
      for (const value of Object.values(mat)) if (value?.isTexture && !keep.has(value)) textures.add(value);
      for (const value of Object.values(mat.uniforms || {})) if (value?.value?.isTexture && !keep.has(value.value)) textures.add(value.value);
    }
    if (o.shadow) {
      o.shadow.map?.dispose();
      o.shadow.mapPass?.dispose();
    }
  });
  geometries.forEach((g) => g.dispose());
  materials.forEach((m) => m.dispose());
  textures.forEach((t) => t.dispose());
  root.clear();
}
function installSceneryCutaway(root) {
  const uniforms = { center: { value: new Vector3() }, direction: { value: new Vector3(100, 142, 116).normalize() }, enabled: { value: 0 } },
 materials = /* @__PURE__ */ new Set();
  root.traverse((o) => {
    if (o.isMesh && (o.material?.isMeshStandardMaterial || o.material?.isMeshBasicMaterial)) materials.add(o.material);
  });
  for (const material of materials) {
    material.onBeforeCompile = (shader) => {
      shader.uniforms.cutawayCenter = uniforms.center;
      shader.uniforms.cutawayDirection = uniforms.direction;
      shader.uniforms.cutawayEnabled = uniforms.enabled;
      shader.vertexShader = "varying vec3 sceneryPosition;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <project_vertex>", `#include <project_vertex>
        vec4 sceneryLocal=vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          sceneryLocal=instanceMatrix*sceneryLocal;
        #endif
        sceneryPosition=(modelMatrix*sceneryLocal).xyz;`);
      shader.fragmentShader = "varying vec3 sceneryPosition; uniform vec3 cutawayCenter; uniform vec3 cutawayDirection; uniform float cutawayEnabled;\n" + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace("#include <alphatest_fragment>", `#include <alphatest_fragment>
        if(cutawayEnabled>.5&&sceneryPosition.y>.8){vec3 delta=sceneryPosition-cutawayCenter;float along=dot(delta,cutawayDirection);
          if(along>2.5){float distanceToRay=length(delta-cutawayDirection*along);float fade=(1.0-smoothstep(2.6,5.6,distanceToRay))*.88;
            float dither=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);if(dither<fade)discard;}}
      `);
    };
    material.customProgramCacheKey = () => "isometric-scenery-cutaway-v1";
  }
  return uniforms;
}
function terrainTexture(theme, seed) {
  const random = randomSource(seed), colors = { ice: ["#b7d7e4", "#e3f3fa"], jungle: ["#163e37", "#48735d"], lava: ["#25252c", "#716169"], city: ["#151f30",
 "#36465a"] }[theme];
  const texture2 = canvasMap(512, 512, (ctx, w, h) => {
    ctx.fillStyle = colors[0];
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 18e3; i++) {
      ctx.globalAlpha = 0.04 + random() * 0.13;
      ctx.fillStyle = i % 2 ? colors[1] : "#070b12";
      const s = random() * 3 + 0.5;
      ctx.fillRect(random() * w, random() * h, s, s);
    }
    ctx.globalAlpha = 1;
    if (theme === "ice") {
      for (let i = 0; i < 28; i++) {
        ctx.strokeStyle = i % 2 ? "#ffffff18" : "#61899b26";
        ctx.lineWidth = random() * 2;
        ctx.beginPath();
        let x = random() * w, y = random() * h;
        ctx.moveTo(x, y);
        for (let k = 0; k < 7; k++) {
          x += random() * 55 - 25;
          y += random() * 50 - 20;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    if (theme === "jungle") {
      for (let i = 0; i < 180; i++) {
        ctx.fillStyle = i % 2 ? "#70a56613" : "#05292950";
        ctx.beginPath();
        ctx.ellipse(random() * w, random() * h, random() * 9 + 1, random() * 3 + 1, random() * 6, 0, 6.28);
        ctx.fill();
      }
    }
    if (theme === "lava") {
      for (let i = 0; i < 60; i++) {
        let x = random() * w, y = random() * h;
        ctx.strokeStyle = i % 5 === 0 ? "#c64e2c66" : "#090d15aa";
        ctx.lineWidth = i % 5 === 0 ? 1 : 2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let j = 0; j < 5; j++) {
          x += random() * 50 - 25;
          y += random() * 30;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    }
    if (theme === "city") {
      ctx.strokeStyle = "#8095bd25";
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, x);
        ctx.lineTo(w, x);
        ctx.stroke();
      }
      for (let i = 0; i < 30; i++) {
        ctx.fillStyle = "#1e526388";
        ctx.fillRect(random() * w, random() * h, 8, 1);
      }
    }
  });
  texture2.wrapS = texture2.wrapT = RepeatWrapping;
  texture2.repeat.set(42, 42);
  texture2.anisotropy = 8;
  return texture2;
}
function liquidSurface(b, x, z, rx, rz, kind = "water") {
  b.waterFootprints.push({ x, z, rx, rz });
  const lava = kind === "lava", material = new ShaderMaterial({
    uniforms: { time: { value: 0 }, hot: { value: lava ? 1 : 0 } },
    side: DoubleSide,
    vertexShader: `varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
    fragmentShader: `varying vec2 vUv;uniform float time;uniform float hot;
      float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
      float fbm(vec2 p){float n=0.;float a=.55;for(int i=0;i<4;i++){n+=noise(p)*a;p=p*2.13+3.17;a*=.47;}return n;}
      void main(){vec2 p=(vUv-.5)*2.0;float r=length(p);float n=fbm(p*4.5+vec2(time*.023,time*.017));
        float vein=1.0-smoothstep(.025,.12,abs(n-.48));float ripple=pow(.5+.5*sin(r*54.0-time*1.3+n*.5),12.0);
        vec3 water=mix(vec3(.025,.16,.2),vec3(.09,.47,.42),smoothstep(.0,1.0,r))+ripple*.05;
        water+=vec3(.1,.24,.23)*smoothstep(.89,1.0,r);
        vec3 lava=mix(vec3(.17,.025,.018),vec3(1.7,.32,.025),vein*.9+.05)+vec3(.8,.14,.01)*smoothstep(.9,1.0,r);
        gl_FragColor=vec4(mix(water,lava,hot),1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  });
  const m = b.mesh(new CircleGeometry(1, 96), material);
  m.rotation.x = -Math.PI / 2;
  m.position.set(x, 0.035, z);
  m.scale.set(rx, rz, 1);
  m.castShadow = false;
  b.animations.push((time2) => {
    material.uniforms.time.value = time2;
  });
  b.assets[kind + "-pool"] = (b.assets[kind + "-pool"] || 0) + 1;
  return m;
}
function buildDesert(b) {
  const texture2 = rockTexture(), rock = b.material("sandstone", "#ffffff", { vertexColors: true, map: texture2, bumpMap: texture2, bumpScale: 0.12 });
  const steel = b.material("desert-steel", "#687980", { metalness: 0.64, roughness: 0.5 }), rust = b.material("rust", "#8f4931", { metalness: 0.42 }),
 bone = b.material("bone", "#dcd3b2", { roughness: 0.65 }), dark = b.material("desert-dark", "#303b3e", { metalness: 0.5 }), green = b.material("sage",
 "#526e4f");
  const mesa = (x, z, r, h) => {
    const g = b.group("stratified-mesa");
    const m = b.mesh(createMesa(r, h, Math.floor(b.random() * 9e3)), rock, g);
    m.rotation.y = b.random() * 6.28;
    g.position.set(x, -0.2, z);
  };
  if (b.track.id === "redrock") for (const [x, z, r, h] of [[-33, -6, 13, 14], [-23, 7, 8, 8], [41, -9, 8, 10]]) mesa(x * CIRCUIT_SCALE, z * CIRCUIT_SCALE,
 r, h);
  b.scatter(20, 68, 17, 24, (x, z, q) => mesa(x, z, 11 + q * 9, 12 + q * 19));
  const parts = createCactusGeometry(), cactusGeo = mergeGeometries(parts.map((g) => g.toNonIndexed()));
  parts.forEach((g) => g.dispose());
  const cactus = new InstancedMesh(cactusGeo, green, 65), dummy = new Object3D();
  let n2 = 0;
  b.scatter(65, 24, 1, 4, (x, z, q) => {
    dummy.position.set(x, 0, z);
    dummy.rotation.set(0, q * 6.28, 0);
    dummy.scale.setScalar(0.55 + q * 0.95);
    dummy.updateMatrix();
    cactus.setMatrixAt(n2++, dummy.matrix);
  });
  cactus.count = n2;
  cactus.castShadow = true;
  b.root.add(cactus);
  b.assets.saguaro = n2;
  const stone = new InstancedMesh(new IcosahedronGeometry(1, 1), b.material("desert-stone", "#b5825a"), 220);
  n2 = 0;
  b.scatter(220, 45, 1, 1, (x, z, q) => {
    dummy.position.set(x, 0.2, z);
    dummy.scale.set(0.35 + q * 1.5, 0.25 + q * 0.9, 0.5 + q * 1.7);
    dummy.rotation.set(q, q * 6.28, q * 0.3);
    dummy.updateMatrix();
    stone.setMatrixAt(n2++, dummy.matrix);
    stone.setColorAt(n2 - 1, new Color().setHSL(0.052 + q * 0.035, 0.3, 0.37 + q * 0.15));
  });
  stone.count = n2;
  stone.castShadow = true;
  b.root.add(stone);
  const grassParts = [];
  for (let j = 0; j < 7; j++) {
    const g = new PlaneGeometry(0.11, 0.8 + j * 0.08, 1, 4), p = g.attributes.position;
    for (let k = 0; k < p.count; k++) {
      const y = p.getY(k) + 0.7;
      p.setXYZ(k, p.getX(k) + y * y * 0.25, y, 0);
    }
    g.rotateY(j * 6.28 / 7);
    grassParts.push(g);
  }
  const grassGeo = mergeGeometries(grassParts);
  grassParts.forEach((g) => g.dispose());
  const grass = new InstancedMesh(grassGeo, b.material("dry-grass", "#8b9470", { side: DoubleSide }), 180);
  n2 = 0;
  b.scatter(180, 30, 0.3, 1, (x, z, q) => {
    dummy.position.set(x, 0, z);
    dummy.scale.setScalar(0.45 + q * 0.7);
    dummy.rotation.set(0, q * 6.28, 0);
    dummy.updateMatrix();
    grass.setMatrixAt(n2++, dummy.matrix);
  });
  grass.count = n2;
  b.root.add(grass);
  function turbine(x, z, h = 21) {
    const g = b.group("wind-turbine");
    g.position.set(x, 0, z);
    b.cylinder(0.44, 0.85, h, bone, 0, h / 2, 0, g);
    b.cylinder(1.3, 1.6, 0.55, steel, 0, 0.28, 0, g);
    b.box(1.6, 1.45, 3.2, bone, 0, h, 0, g, 0.3);
    const rotor = new Group();
    rotor.position.set(0, h, 1.75);
    g.add(rotor);
    b.sphere(0.52, rust, 0, 0, 0, rotor);
    for (let i = 0; i < 3; i++) {
      const blade = new Group();
      blade.rotation.z = i * 6.28 / 3;
      rotor.add(blade);
      const shape = new Shape();
      shape.moveTo(-0.3, 0.3);
      shape.bezierCurveTo(-0.65, 2.2, -0.25, 5.9, 0.25, 7);
      shape.bezierCurveTo(0.7, 4, 0.7, 2.1, 0.3, 0.3);
      const m = b.mesh(new ExtrudeGeometry(shape, { depth: 0.13, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.05, bevelSegments: 2,
 steps: 1 }), bone, blade);
      m.rotation.y = 0.15;
    }
    b.animate(rotor, (time2) => {
      rotor.rotation.z = -time2 * 0.44;
    });
  }
  function pump(x, z, angle) {
    const g = b.group("pumpjack");
    g.position.set(x, 0, z);
    g.rotation.y = angle;
    b.box(6, 0.5, 5, dark, 0, 0.25, 0, g);
    for (const side of [-1, 1]) {
      b.tube([[side * 2, 0.5, 0], [side * 0.85, 6, 0]], 0.18, steel, g);
      b.tube([[side * 2, 0.5, 0], [side * 0.85, 5.8, 0]], 0.11, rust, g);
    }
    const beam = new Group();
    beam.position.set(0, 6, 0);
    g.add(beam);
    b.box(7, 0.55, 0.8, rust, 0, 0, 0, beam);
    b.box(1.1, 2, 1.3, bone, 3.2, -0.6, 0, beam, 0.3);
    b.cylinder(0.1, 0.1, 5, steel, 3.2, 2.1, 0, g);
    b.animate(beam, (time2) => {
      beam.rotation.z = Math.sin(time2 * 0.7) * 0.15;
    });
  }
  function tank(x, z, r = 4) {
    const g = b.group("water-tank");
    g.position.set(x, 0, z);
    b.cylinder(r, r, 7, rust, 0, 4, 0, g, 40);
    b.cylinder(r * 0.94, r, 1.2, bone, 0, 8.1, 0, g, 40);
    for (const y of [1.3, 3.1, 5.7, 7.4]) b.ring(r + 0.025, 0.08, steel, 0, y, 0, g);
    for (const dx of [-r * 0.7, r * 0.7]) for (const dz of [-r * 0.7, r * 0.7]) b.box(0.3, 1.1, 0.3, steel, dx, 0.5, dz, g);
    b.tube([[r, 1, 0], [r + 2, 1, 0], [r + 2, 3, 0], [r + 5, 3, 0]], 0.22, steel, g);
  }
  if (b.track.variant === 0) {
    const p = b.track.at(0.93);
    pump(p.x - p.nx * 26, p.z - p.nz * 26, 0.6);
    tank(p.x - p.nx * 36, p.z - p.nz * 36, 3.2);
    const [x, z] = b.infieldSpot([35, -7], 9);
    const g = b.group("canyon-monument");
    g.position.set(x, 0, z);
    for (let i = 0; i < 3; i++) b.mesh(createMesa(3.5 - i * 0.5, 12 + i * 3, 24 + i), rock, g).position.set(i * 5 - 5, 0, 0);
  }
  if (b.track.variant === 1) {
    for (const [t, off, h] of [[0.1, -31, 25], [0.22, -35, 28], [0.35, -35, 25], [0.53, -30, 22], [0.77, 26, 17]]) {
      const p = b.track.at(t);
      turbine(p.x + p.nx * off, p.z + p.nz * off, h);
    }
    const [x, z] = b.infieldSpot([-10, -10], 11);
    turbine(x, z, 17);
    const pad = b.group("solar-array");
    pad.position.set(x + 9, 0, z + 9);
    const solar = b.material("solar-cell", "#1f4255", { metalness: 0.75, roughness: 0.22 });
    for (let row = 0; row < 3; row++) for (let col = 0; col < 4; col++) {
      const g = new Group();
      g.position.set(col * 2.2, 1.5, row * 2.5);
      g.rotation.x = -0.35;
      pad.add(g);
      b.box(2, 0.12, 2, steel, 0, 0, 0, g);
      b.box(1.85, 0.025, 1.84, solar, 0, 0.08, 0, g);
      for (let q = 0; q < 3; q++) b.box(0.02, 0.03, 1.8, bone, (q - 1) * 0.55, 0.1, 0, g);
    }
  }
  if (b.track.variant === 2) {
    const p = b.track.at(0.48), arch = b.group("sandstone-arch");
    arch.scale.x = b.track.width / 13.6;
    arch.position.set(p.x, 0, p.z);
    arch.rotation.y = Math.atan2(p.tx, p.tz);
    const archStone = b.material("arch-stone", "#b87950", { map: texture2, bumpMap: texture2, bumpScale: 0.18 });
    b.tube([[-14, 0, 0], [-13, 10, 0], [-8, 17, 0], [0, 19, 0], [8, 17, 0], [13, 10, 0], [14, 0, 0]], 2.1, archStone, arch);
    const [x, z] = b.infieldSpot([0, -8], 12);
    tank(x, z, 5);
    tank(x + 10, z + 3, 3.5);
    pump(x - 9, z + 5, 1.2);
    const q = b.track.at(0.72), aqueduct = b.group("old-aqueduct");
    aqueduct.position.set(q.x - q.nx * 29, 0, q.z - q.nz * 29);
    aqueduct.rotation.y = Math.atan2(q.tx, q.tz);
    for (let i = -2; i <= 2; i++) {
      b.box(2.1, 11, 2.3, archStone, i * 9, 5.5, 0, aqueduct, 0.3);
      b.box(9.4, 1.5, 3, archStone, i * 9, 11, 0, aqueduct, 0.25);
    }
    b.tube([[-22, 12, 0], [0, 12, 0], [22, 12, 0]], 0.52, rust, aqueduct);
  }
}
function glacierGeometry(radius, height, seed) {
  const positions = [], colors = [], indices = [], uv = [], segments = 40, layers = 16;
  const low = new Color("#318ba6"), high = new Color("#d9f7fa");
  for (let j = 0; j <= layers; j++) for (let i = 0; i < segments; i++) {
    const a = i / segments * 6.28, t = j / layers, r = radius * (1 - 0.61 * t + Math.sin(t * 17 + seed) * 0.035) * (1 + 0.09 * Math.sin(a * 5 + seed) + 0.07 * Math.sin(a * 3 + seed * 2) + Math.sin(a * 13 + seed) * 0.035);
    const y = height * t * (0.86 + 0.15 * Math.sin(a * 3 + seed) + 0.035 * Math.cos(a * 9 + seed));
    positions.push(Math.cos(a) * r, y, Math.sin(a) * r * 0.82);
    uv.push(i / segments * 3, t * 2);
    const c = low.clone().lerp(high, Math.min(1, t * 0.85 + 0.13 + Math.sin(a * 4) * 0.065));
    if (t > 0.7) c.lerp(high, 0.6);
    colors.push(c.r, c.g, c.b);
    if (j < layers) {
      const k = j * segments + i, n2 = j * segments + (i + 1) % segments;
      indices.push(k, k + segments, n2, n2, k + segments, n2 + segments);
    }
  }
  const center = positions.length / 3;
  positions.push(0, height, 0);
  colors.push(high.r, high.g, high.b);
  uv.push(0.5, 0.5);
  for (let i = 0; i < segments; i++) indices.push(center, layers * segments + (i + 1) % segments, layers * segments + i);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("color", new Float32BufferAttribute(colors, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
function buildIce(b) {
  const iceMap = canvasMap(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#cbdfe7";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 180; i++) {
      ctx.strokeStyle = i % 6 ? "#eefbff20" : "#4e90af50";
      ctx.lineWidth = i % 6 ? 1 : 2;
      let x = b.random() * w, y = b.random() * h;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 7; k++) {
        x += b.random() * 12 - 6;
        y += 10 + b.random() * 20;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    for (let i = 0; i < 18e3; i++) {
      ctx.fillStyle = i % 2 ? "#ffffff0c" : "#2463890b";
      ctx.fillRect(b.random() * w, b.random() * h, 1, 1);
    }
  });
  iceMap.wrapS = iceMap.wrapT = RepeatWrapping;
  const ice = b.material("glacier", "#ffffff", { vertexColors: true, map: iceMap, bumpMap: iceMap, bumpScale: 0.16, roughness: 0.35, metalness: 0.18 }),
 snow = b.material("snow", "#d9e9ef", { roughness: 0.92 }), metal = b.material("polar-metal", "#647d91", { metalness: 0.75, roughness: 0.35 }),
 dark = b.material("polar-charcoal", "#203d51", { metalness: 0.5 }), orange = b.material("rescue-orange", "#d65c37", { metalness: 0.45 }), lamp = b.material("ice-light",
 "#a3edff", { emissive: "#70ccff", emissiveIntensity: 1.8, roughness: 0.22 });
  b.scatter(20, 65, 16, 25, (x, z, q) => {
    const g = b.group("blue-glacier");
    g.position.set(x, 0, z);
    g.rotation.y = q * 5;
    b.mesh(glacierGeometry(9 + q * 11, 14 + q * 19, q * 22), ice, g);
  });
  const crystal = b.material("blue-crystal", "#8bcede", { metalness: 0.28, roughness: 0.15, emissive: "#2e627c", emissiveIntensity: 0.3, flatShading: true });
  function crystals(x, z, scale = 1) {
    const g = b.group("ice-crystals");
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    for (let i = 0; i < 5; i++) {
      const h = 2.8 + b.random() * 4.6, r = 0.45 + b.random() * 0.65;
      const shape = new CylinderGeometry(0.03, r, h, 6, 1);
      const m = b.mesh(shape, crystal, g);
      m.position.set(Math.cos(i * 2.4) * 1.4, h / 2, Math.sin(i * 2.4) * 1.4);
      m.rotation.z = (b.random() - 0.5) * 0.3;
    }
  }
  b.scatter(34, 30, 2, 7, (x, z, q) => crystals(x, z, 0.5 + q * 0.8));
  function pine(x, z, h) {
    const g = b.group("snow-pine");
    g.position.set(x, 0, z);
    b.cylinder(0.18, 0.34, h * 0.75, dark, 0, h * 0.375, 0, g);
    for (let i = 0; i < 4; i++) {
      const y = h * (0.22 + i * 0.17), r = h * (0.28 - i * 0.05);
      const profile = [[0, 0], [r * 0.85, 0.08], [r, 0.21], [r * 0.81, 0.48], [r * 0.48, h * 0.2], [0.03, h * 0.37]].map((p) => new Vector2(...p));
      b.mesh(new LatheGeometry(profile, 18), i % 2 ? snow : metal, g).position.y = y;
    }
  }
  b.scatter(32, 29, 2, 7, (x, z, q) => pine(x, z, 4 + q * 4));
  const crackMap = canvasMap(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#3c8ca5";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 75; i++) {
      ctx.strokeStyle = i % 4 ? "#cff9ff25" : "#dffbff99";
      ctx.lineWidth = i % 4 ? 1 : 2;
      let x = b.random() * w, y = b.random() * h;
      ctx.beginPath();
      ctx.moveTo(x, y);
      for (let k = 0; k < 6; k++) {
        x += b.random() * 45 - 22;
        y += b.random() * 34 - 10;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
  });
  function lake(x, z, rx, rz) {
    b.waterFootprints.push({ x, z, rx, rz });
    const m = b.mesh(new CircleGeometry(1, 80), b.material("frozen-lake", "#a2d7e7", { map: crackMap, bumpMap: crackMap, bumpScale: 0.09, metalness: 0.5,
 roughness: 0.22 }));
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, 0.025, z);
    m.scale.set(rx, rz, 1);
    b.assets["frozen-lake"] = (b.assets["frozen-lake"] || 0) + 1;
  }
  function station(x, z) {
    const g = b.group("research-station");
    g.position.set(x, 0, z);
    b.box(14, 0.8, 10, metal, 0, 0.4, 0, g, 0.3);
    b.box(11, 4.3, 7, snow, 0, 3.1, 0, g, 0.7);
    b.box(11.2, 0.4, 7.4, metal, 0, 5.25, 0, g, 0.2);
    for (const side of [-1, 1]) {
      b.box(10, 0.7, 0.08, orange, 0, 2.1, side * 3.55, g);
      for (let i = -2; i <= 2; i++) b.box(1.25, 1.1, 0.12, lamp, i * 1.8, 3.7, side * 3.55, g, 0.1);
    }
    b.box(2, 2.8, 0.2, dark, 0, 2.3, 3.64, g);
    for (let i = 0; i < 4; i++) b.box(3, 0.25, 1, metal, 0, 0.9 - i * 0.22, 4.1 + i * 0.55, g);
    b.cylinder(0.13, 0.2, 5, metal, 3, 7.6, 0, g);
    b.ring(1.3, 0.07, orange, 3, 8.1, 0, g);
    b.sphere(0.2, lamp, 3, 10.1, 0, g);
  }
  function radar(x, z) {
    const g = b.group("radar-array");
    g.position.set(x, 0, z);
    b.cylinder(1.1, 1.6, 2, metal, 0, 1, 0, g);
    b.cylinder(0.4, 0.6, 7, snow, 0, 5, 0, g);
    const head = new Group();
    head.position.y = 9;
    g.add(head);
    const dish = b.mesh(new SphereGeometry(4.5, 32, 18, 0, 6.28, 0, 0.95), snow, head);
    dish.rotation.x = -1.9;
    const rim = b.ring(3.67, 0.1, orange, 0, 0, 0, head, "z");
    rim.position.set(0, -1.3, 2.35);
    for (const side of [-1, 1]) b.tube([[side * 3, -1, 2], [0, 1, 4.7]], 0.05, metal, head);
    b.sphere(0.2, lamp, 0, 1, 4.7, head);
    b.animate(head, (time2) => {
      head.rotation.y = time2 * 0.055;
    });
  }
  if (b.track.variant === 0) {
    const [x, z] = b.infieldSpot([-22, 0], 15);
    lake(x, z, 18, 12);
    crystals(x - 5, z - 3, 1.8);
    const p = b.track.at(0.62), g = b.group("ice-arch");
    g.scale.x = b.track.width / 13.6;
    g.position.set(p.x, 0, p.z);
    g.rotation.y = Math.atan2(p.tx, p.tz);
    b.tube([[-13, 0, 0], [-12, 10, 0], [-7, 15, 0], [0, 17, 0], [8, 15, 0], [13, 9, 0], [14, 0, 0]], 2.1, crystal, g);
    for (const side of [-1, 1]) crystals(p.x + p.nx * side * (b.track.width / 2 + 9), p.z + p.nz * side * (b.track.width / 2 + 9), 1.4);
  }
  if (b.track.variant === 1) {
    const [x, z] = b.infieldSpot([-15, -8], 12);
    lake(x, z, 15, 10);
    crystals(x, z, 2.4);
    for (let layer = 0; layer < 3; layer++) {
      const geometry2 = new PlaneGeometry(165, 28, 90, 12);
      const material = new ShaderMaterial({
        uniforms: { time: { value: 0 }, shift: { value: layer * 0.83 } },
        transparent: true,
        side: DoubleSide,
        depthWrite: false,
        blending: AdditiveBlending,
        vertexShader: `uniform float time;uniform float shift;varying vec2 vUv;void main(){vUv=uv;vec3 p=position;p.z+=sin(p.x*.06+time*.2+shift)*7.0;p.y+=sin(p.x*.055+shift)*4.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,
        fragmentShader: `uniform float time;uniform float shift;varying vec2 vUv;void main(){float curtain=pow(0.5+0.5*sin(vUv.x*97.0+sin(vUv.x*23.0+time*.15)*3.0),2.0);float fade=sin(vUv.y*3.14159)*smoothstep(0.0,.1,vUv.x)*smoothstep(1.0,.85,vUv.x);vec3 col=mix(vec3(.2,.95,.7),vec3(.45,.3,1.0),vUv.y);gl_FragColor=vec4(col,fade*(.13+curtain*.22));
#include <tonemapping_fragment>
#include <colorspace_fragment>}`
      });
      const curtain = new Mesh(geometry2, material);
      curtain.position.set(0, 33 + layer * 8, b.track.bounds.minZ - 28 - layer * 8);
      b.root.add(curtain);
      b.animations.push((time2) => {
        material.uniforms.time.value = time2;
      });
      b.assets.aurora = (b.assets.aurora || 0) + 1;
    }
  }
  if (b.track.variant === 2) {
    const [x, z] = b.infieldSpot([0, 0], 13);
    station(x, z);
    radar(x - 12, z - 7);
    const p = b.track.at(0.64);
    station(p.x - p.nx * 25, p.z - p.nz * 25);
    for (const t of [0.15, 0.4, 0.8]) {
      const q = b.track.at(t);
      radar(q.x - q.nx * 28, q.z - q.nz * 28);
    }
  }
}
function leafGeometry(length, width) {
  const positions = [], uv = [], indices = [], colors = [], dark = new Color("#144d46"), light = new Color("#80bf82");
  for (let i = 0; i <= 16; i++) for (let j = 0; j <= 4; j++) {
    const u = i / 16, v = j / 4 - 0.5, span = Math.pow(Math.sin(Math.PI * u), 0.65);
    positions.push(v * width * span, Math.sin(u * Math.PI) * length * 0.18 - Math.abs(v) * width * 0.15, -u * length);
    uv.push(j / 4, u);
    const c = dark.clone().lerp(light, u * 0.45 + (1 - Math.abs(v) * 2) * 0.3);
    colors.push(c.r, c.g, c.b);
    if (i < 16 && j < 4) {
      const k = i * 5 + j;
      indices.push(k, k + 5, k + 1, k + 1, k + 5, k + 6);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setAttribute("color", new Float32BufferAttribute(colors, 3));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
function buildJungle(b) {
  const bark = b.material("alien-bark", "#354b48", { roughness: 0.96 }), leaf = b.material("fern-leaf", "#ffffff", { vertexColors: true, side: DoubleSide,
 roughness: 0.64 }), moss2 = b.material("moss", "#48745a"), stone = b.material("temple-stone", "#61767a", { roughness: 0.86 });
  b.material("temple-recess", "#1b333b");
  const glow = b.material("temple-glyph", "#9ce7c4", { emissive: "#42d1a2", emissiveIntensity: 2 }), stem = b.material("fungal-stem", "#acc8b9",
 { roughness: 0.64 });
  const capMap = canvasMap(256, 256, (ctx, w, h) => {
    ctx.fillStyle = "#ad9cc0";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 65; i++) {
      ctx.fillStyle = i % 2 ? "#e3e6b9" : "#fdc4f2";
      ctx.beginPath();
      ctx.ellipse(b.random() * w, b.random() * h, 2 + b.random() * 6, 1 + b.random() * 4, 0, 0, 6.28);
      ctx.fill();
    }
  });
  const caps = ["#9874b5", "#547c9e", "#a86f94"].map((c, i) => b.material("cap-" + i, c, { map: capMap, emissive: i === 1 ? "#3ecac1" : "#ae55d0",
 emissiveMap: capMap, emissiveIntensity: 0.95, roughness: 0.47 }));
  const gills = b.material("luminous-gills", "#bce8cf", { emissive: "#64ccac", emissiveIntensity: 0.7 });
  function fern(x, z, scale = 1, parent = b.root) {
    const g = b.group("alien-fern", parent);
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    const geometry2 = leafGeometry(3.8, 1.45);
    for (let i = 0; i < 8; i++) {
      const m = b.mesh(geometry2, leaf, g);
      m.rotation.set(-0.15 - i % 2 * 0.25, i * 6.28 / 8, 0);
      m.position.y = 0.4;
    }
    b.sphere(0.24, moss2, 0, 0.4, 0, g);
    return g;
  }
  function mushroom(x, z, r, h, index = 0) {
    const g = b.group("luminous-mushroom");
    g.position.set(x, 0, z);
    b.tube([[0, 0, 0], [0.35, h * 0.45, 0.12], [0, h, 0]], Math.max(0.25, r * 0.13), stem, g);
    const profile = [[0, 0], [r * 0.55, 0.04], [r, 0.16], [r * 0.99, 0.35], [r * 0.8, r * 0.37], [r * 0.43, r * 0.62], [0, r * 0.68]].map((p) => new Vector2(...p));
    b.mesh(new LatheGeometry(profile, 40), caps[index % 3], g).position.y = h;
    b.ring(r * 0.91, 0.055, gills, 0, h + 0.14, 0, g);
    for (let i = 0; i < 14; i++) {
      const a = i * 6.28 / 14;
      b.tube([[Math.cos(a) * r * 0.18, h - 0.08, Math.sin(a) * r * 0.18], [Math.cos(a) * r * 0.66, h - 0.12, Math.sin(a) * r * 0.66], [Math.cos(a) * r * 0.94,
 h + 0.16, Math.sin(a) * r * 0.94]], 0.045, gills, g);
    }
    if (r > 3) b.glow(index % 2 ? "#78eee0" : "#c98cfc", r * 3, 0, h + 0.4, 0, g, 0.2);
    return g;
  }
  function tree(x, z, h) {
    const g = b.group("canopy-tree");
    g.position.set(x, 0, z);
    b.tube([[0, 0, 0], [-0.45, h * 0.35, 0.2], [0.3, h * 0.72, -0.3], [0, h, 0]], 0.7, bark, g);
    for (let i = 0; i < 5; i++) {
      const a = i * 6.28 / 5;
      b.tube([[Math.cos(a) * 3, 0, Math.sin(a) * 3], [Math.cos(a), 1.5, Math.sin(a)], [0, 4, 0]], 0.24, bark, g);
    }
    const geometry2 = leafGeometry(6.5, 2.8);
    for (let i = 0; i < 8; i++) {
      const m = b.mesh(geometry2, leaf, g);
      m.position.y = h;
      m.rotation.set(-0.15 + i % 3 * 0.12, i * 6.28 / 8, 0);
    }
    b.tube([[0, h, 0], [2, h - 2, 0.2], [2.5, h - 5, 0.8], [2, h - 6, 1]], 0.08, moss2, g);
  }
  b.scatter(120, 33, 2, 4, (x, z, q) => fern(x, z, 0.55 + q * 0.65));
  b.scatter(30, 43, 5, 13, (x, z, q) => tree(x, z, 7 + q * 7));
  b.scatter(20, 37, 4, 10, (x, z, q, i) => mushroom(x, z, 2.2 + q * 2.3, 4.5 + q * 3.3, i));
  const pebbles = b.material("jungle-boulders", "#526a65", { roughness: 0.95 });
  b.scatter(48, 25, 2, 2, (x, z, q) => {
    const m = b.mesh(new IcosahedronGeometry(1, 2), pebbles);
    m.position.set(x, 0.6, z);
    m.scale.set(1 + q * 2, 0.7 + q, 1 + q);
  });
  function temple(x, z, large = false) {
    const g = b.group("alien-sanctuary");
    g.position.set(x, 0, z);
    const size = large ? 1.4 : 1;
    g.scale.setScalar(size);
    for (let i = 0; i < 4; i++) b.box(16 - i * 2.5, 0.8, 12 - i * 1.8, stone, 0, i * 0.75 + 0.4, 0, g, 0.24);
    for (const side of [-1, 1]) {
      b.box(1.8, 8, 2.2, stone, side * 4, 6, 0, g, 0.3);
      b.box(2.5, 1.2, 3.1, moss2, side * 4, 10.15, 0, g, 0.28);
      b.box(0.18, 5, 0.08, glow, side * 4, 6, 0.99, g, 0.03);
      for (let i = 0; i < 5; i++) b.box(0.65, 0.15, 0.12, glow, side * 4, 4.3 + i * 0.85, 1.12, g, 0.015);
    }
    b.box(12, 1.7, 3.2, stone, 0, 10.7, 0, g, 0.4);
    b.box(10, 0.23, 3.5, moss2, 0, 11.6, 0, g, 0.1);
    const ring2 = b.ring(2, 0.18, glow, 0, 6.8, 0, g, "z");
    b.glow("#66e8c5", 9, 0, 7, 0, g, 0.18);
    b.animate(ring2, (time2) => {
      ring2.rotation.z = time2 * 0.12;
    });
    for (const side of [-1, 1]) b.tube([[side * 5, 11, 0], [side * 4.8, 8, 0.2], [side * 5.3, 5, 0.4], [side * 3.8, 3, 0.7]], 0.13, moss2, g);
  }
  if (b.track.variant === 0) {
    const [x, z] = b.infieldSpot([-10, 0], 12);
    for (const [dx, dz, r, h, i] of [[0, 0, 6, 10, 0], [-8, 4, 3.8, 6, 1], [7, 6, 3.4, 5, 2], [5, -7, 3.7, 7, 1]]) mushroom(x + dx, z + dz, r,
 h, i);
    fern(x - 4, z + 8, 1.5);
  }
  if (b.track.variant === 1) {
    const [x, z] = b.infieldSpot([-26, 4], 13);
    liquidSurface(b, x, z, 17, 12);
    const [x2, z2] = b.infieldSpot([48, 6], 11);
    liquidSurface(b, x2, z2, 13, 10);
    for (const [cx, cz, rx, rz] of [[x, z, 17, 12], [x2, z2, 13, 10]]) {
      for (let i = 0; i < 9; i++) {
        const a = i * 2.399, r = 0.4 + b.random() * 0.35, leafMesh = b.mesh(new CircleGeometry(1, 24, 0, 5.9), moss2);
        leafMesh.rotation.x = -Math.PI / 2;
        leafMesh.position.set(cx + Math.cos(a) * rx * r, 0.1, cz + Math.sin(a) * rz * r);
        leafMesh.scale.setScalar(0.75 + b.random() * 0.8);
        const bloom = b.sphere(0.21, glow, leafMesh.position.x, 0.27, leafMesh.position.z);
        bloom.scale.y = 0.55;
      }
      b.tube([[cx - rx - 3, 0, cz], [cx - rx, 6, cz], [cx - 5, 12, cz], [cx + 5, 12, cz], [cx + rx, 6, cz], [cx + rx + 3, 0, cz]], 0.85, bark);
    }
  }
  if (b.track.variant === 2) {
    const [x, z] = b.infieldSpot([0, 0], 12);
    temple(x, z, true);
    const p = b.track.at(0.925), g = b.group("overgrown-gateway");
    g.scale.x = b.track.width / 13.6;
    g.position.set(p.x, 0, p.z);
    g.rotation.y = Math.atan2(p.tx, p.tz);
    for (const side of [-1, 1]) {
      b.box(2.8, 12, 3.2, stone, side * 10, 6, 0, g, 0.45);
      b.box(3.8, 0.7, 4, moss2, side * 10, 12.2, 0, g, 0.2);
      b.box(0.3, 7, 0.1, glow, side * 10, 7, 1.65, g);
      b.tube([[side * 10, 12, 0], [side * 9.5, 8, 1], [side * 10.8, 4, 1], [side * 11.2, 0, 0]], 0.15, moss2, g);
    }
    b.box(24, 1.8, 4, stone, 0, 13, 0, g, 0.5);
    b.box(18, 0.25, 4.2, moss2, 0, 14, 0, g);
  }
}
function volcanicRidge(radius, height, phase) {
  const positions = [], uv = [], indices = [], segments = 48, layers = 20;
  for (let j = 0; j <= layers; j++) for (let i = 0; i < segments; i++) {
    const a = i / segments * Math.PI * 2, t = j / layers, rad = radius * (0.045 + Math.pow(1 - t, 1.15)) * (1 + Math.sin(a * 5 + phase) * 0.13 + Math.sin(a * 11 - phase) * 0.055);
    positions.push(Math.cos(a) * rad, height * t * (0.82 + Math.sin(a * 3 + phase) * 0.13 + Math.sin(a * 7) * 0.05), Math.sin(a) * rad * 0.82);
    uv.push(i / segments, t);
    if (j < layers) {
      const k = j * segments + i, n2 = j * segments + (i + 1) % segments;
      indices.push(k, k + segments, n2, n2, k + segments, n2 + segments);
    }
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(positions, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
function buildLava(b) {
  const basalt = b.material("basalt", "#393a43", { roughness: 0.85 }), dark = b.material("black-glass", "#141b27", { metalness: 0.62, roughness: 0.19 }),
 iron = b.material("foundry-iron", "#5c5b5e", { metalness: 0.82, roughness: 0.4 }), rust = b.material("furnace-rust", "#9c4431", { metalness: 0.65 }),
 hot = b.material("molten-metal", "#ff9b42", { emissive: "#ff530d", emissiveIntensity: 2.3, roughness: 0.3 }), warning = b.material("warning-gold",
 "#d99c42", { metalness: 0.45 });
  const random = b.random;
  function columns(x, z, scale = 1) {
    const g = b.group("basalt-columns");
    g.position.set(x, 0, z);
    g.scale.setScalar(scale);
    for (let i = 0; i < 9; i++) {
      const a = i * 2.399, r = Math.sqrt(i) * 1.5, h = 4 + random() * 8;
      b.cylinder(1.2, 1.4, h, i % 3 ? basalt : dark, Math.cos(a) * r, h / 2, Math.sin(a) * r, g, 6);
    }
  }
  b.scatter(19, 57, 8, 15, (x, z, q) => columns(x, z, 0.7 + q * 0.9));
  const rockMaterial = b.material("volcanic-ridge", "#4f383a", { roughness: 1 });
  b.scatter(13, 68, 17, 25, (x, z, q) => {
    const g = b.group("volcanic-ridge");
    g.position.set(x, -0.1, z);
    b.mesh(volcanicRidge(11 + q * 10, 19 + q * 26, q * 7), rockMaterial, g);
  });
  b.scatter(65, 27, 1, 2, (x, z, q) => {
    const m = b.mesh(new IcosahedronGeometry(0.65 + q, 1), basalt);
    m.position.set(x, 0.3, z);
    m.scale.y = 0.6 + q;
  });
  function vent(x, z) {
    const g = b.group("thermal-vent");
    g.position.set(x, 0, z);
    b.cylinder(1.25, 1.75, 1, basalt, 0, 0.4, 0, g, 12);
    b.cylinder(0.86, 1.06, 0.3, hot, 0, 0.93, 0, g, 24);
    b.glow("#ff6522", 8, 0, 1.4, 0, g, 0.36);
    for (let i = 0; i < 3; i++) {
      const flame = b.mesh(new SphereGeometry(0.45, 12, 10), hot, g);
      flame.position.set((i - 1) * 0.5, 1.3, 0);
      flame.scale.set(0.6, 1.5 + i * 0.3, 0.7);
      b.animate(flame, (time2) => {
        flame.scale.y = 1.3 + Math.sin(time2 * 2.5 + i) * 0.45;
      });
    }
  }
  for (const t of [0.06, 0.3, 0.58, 0.84]) {
    const p = b.track.at(t);
    vent(p.x - p.nx * 17, p.z - p.nz * 17);
  }
  function smelter(x, z) {
    const g = b.group("smelter");
    g.position.set(x, 0, z);
    b.cylinder(5.8, 6.8, 1.2, iron, 0, 0.6, 0, g, 32);
    b.cylinder(4.3, 5.5, 9, iron, 0, 5.7, 0, g, 32);
    b.cylinder(2.5, 4.3, 4, rust, 0, 12.2, 0, g, 32);
    for (const y of [2, 5, 8, 10]) b.ring(5.4 - (y - 2) * 0.13, 0.18, warning, 0, y, 0, g);
    for (let i = 0; i < 10; i++) {
      const a = i * 6.28 / 10;
      b.box(0.65, 4, 0.2, hot, Math.sin(a) * 4.65, 6, Math.cos(a) * 4.65, g).rotation.y = a;
    }
    for (const side of [-1, 1]) {
      b.tube([[side * 3, 12, 0], [side * 7, 12, 0], [side * 8, 8, 0], [side * 8, 0, 0]], 0.55, rust, g);
      b.cylinder(0.8, 1.25, 15, basalt, side * 9, 7.5, -4, g);
      b.ring(1.05, 0.15, hot, side * 9, 14.9, -4, g);
    }
    b.glow("#ff752d", 14, 0, 7, 0, g, 0.24);
  }
  function riftShard(x, z, h) {
    const g = b.group("obsidian-spire");
    g.position.set(x, 0, z);
    for (let i = 0; i < 4; i++) {
      const r = 1.2 + random(), height = h * (0.55 + random() * 0.45), m = b.mesh(new CylinderGeometry(0, r, height, 5), dark, g);
      m.position.set(Math.cos(i * 2.1) * 2.5, height / 2, Math.sin(i * 2.1) * 2.5);
      m.rotation.z = (random() - 0.5) * 0.28;
      b.tube([[m.position.x - 0.5, 0, m.position.z + 0.65], [m.position.x - 0.2, height * 0.4, m.position.z + 0.4], [m.position.x + 0.1, height * 0.8,
 m.position.z + 0.2]], 0.035, hot, g);
    }
  }
  if (b.track.variant === 0) {
    const [x, z] = b.infieldSpot([0, 0], 28), g = b.group("active-caldera");
    g.position.set(x, 0, z);
    const profile = [[9, 0], [9, 8], [10, 10], [12, 10.3], [14, 7.8], [17, 2], [19, 0]].reverse().map(([r, y]) => new Vector2(r * 1.45, y * 1.25));
    const volcano = new LatheGeometry(profile, 96), pos = volcano.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const a = Math.atan2(pos.getX(i), pos.getZ(i)), rough = 1 + Math.sin(a * 13) * 0.025 + Math.sin(a * 7) * 0.04;
      pos.setXYZ(i, pos.getX(i) * rough, pos.getY(i) * (1 + Math.sin(a * 7) * 0.035), pos.getZ(i) * rough);
    }
    volcano.computeVertexNormals();
    b.mesh(volcano, basalt, g);
    liquidSurface(b, x, z, 13.5, 13.5, "lava").position.y = 10.5;
    b.glow("#ff712d", 30, 0, 9, 0, g, 0.24);
    for (let i = 0; i < 5; i++) {
      const a = i * 6.28 / 5;
      b.tube([[Math.sin(a) * 14.5, 12, Math.cos(a) * 14.5], [Math.sin(a + 0.1) * 19, 9.5, Math.cos(a + 0.1) * 19], [Math.sin(a) * 25, 2.2, Math.cos(a) * 25]],
 0.22, hot, g);
    }
  }
  if (b.track.variant === 1) {
    const [x, z] = b.infieldSpot([-7, 0], 15);
    smelter(x, z);
    const p = b.track.at(0.44), g = b.group("foundry-pipe-rack");
    g.scale.x = b.track.width / 13.6;
    g.position.set(p.x, 0, p.z);
    g.rotation.y = Math.atan2(p.tx, p.tz);
    for (const side of [-1, 1]) {
      b.box(1.1, 11, 1.1, iron, side * 10, 5.5, 0, g);
      b.box(3, 0.6, 3, basalt, side * 10, 0.3, 0, g);
    }
    b.box(22, 0.8, 3.5, iron, 0, 11, 0, g);
    for (const zz of [-0.9, 0.9]) b.tube([[-17, 5, zz], [-13, 5, zz], [-12, 12.5, zz], [12, 12.5, zz], [13, 4, zz], [17, 4, zz]], 0.48, rust,
 g);
    const q = b.track.at(0.8);
    smelter(q.x - q.nx * 35, q.z - q.nz * 35);
  }
  if (b.track.variant === 2) {
    const [x, z] = b.infieldSpot([-17, -5], 13);
    liquidSurface(b, x, z, 17, 9, "lava");
    for (let i = 0; i < 7; i++) {
      const a = i * 2.399;
      riftShard(x + Math.cos(a) * 14, z + Math.sin(a) * 9, 13 + random() * 6);
    }
    const q = b.track.at(0.49);
    riftShard(q.x - q.nx * 30, q.z - q.nz * 30, 26);
  }
}
function digitalTexture(road = false) {
  const map2 = canvasMap(512, 512, (ctx, w, h) => {
    ctx.fillStyle = road ? "#162a3c" : "#060f22";
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = road ? "#245669" : "#17576a";
    ctx.lineWidth = 2;
    for (let p = 0; p <= 512; p += 128) {
      ctx.beginPath();
      ctx.moveTo(p, 0);
      ctx.lineTo(p, h);
      ctx.moveTo(0, p);
      ctx.lineTo(w, p);
      ctx.stroke();
    }
    ctx.strokeStyle = road ? "#418d9b" : "#34b7c2";
    ctx.lineWidth = 3;
    for (const [x, y] of [[32, 32], [288, 288]]) {
      ctx.beginPath();
      ctx.moveTo(x, y + 104);
      ctx.lineTo(x, y + 48);
      ctx.lineTo(x + 48, y);
      ctx.lineTo(x + 104, y);
      ctx.stroke();
      ctx.fillStyle = "#6ffff2";
      ctx.fillRect(x + 99, y - 4, 8, 8);
    }
    ctx.fillStyle = "#316b82";
    for (let x = 124; x < w; x += 128) for (let y = 124; y < h; y += 128) ctx.fillRect(x, y, 8, 8);
  });
  map2.wrapS = map2.wrapT = RepeatWrapping;
  map2.repeat.set(road ? 1 : 42, road ? 1 : 42);
  map2.anisotropy = 8;
  return map2;
}
function buildDigital(b) {
  const black = b.material("processor-obsidian", "#091322", { metalness: 0.72, roughness: 0.27 });
  const panel = b.material("processor-panel", "#153047", { metalness: 0.6, roughness: 0.35 });
  const cyan = b.material("grid-cyan", "#63fff0", { emissive: "#25e8e4", emissiveIntensity: 1.8, roughness: 0.25 });
  const violet = b.material("grid-violet", "#c4a1ff", { emissive: "#955aff", emissiveIntensity: 1.7, roughness: 0.25 });
  const white = b.material("grid-white", "#d7ffff", { emissive: "#9ef9ff", emissiveIntensity: 2 });
  const primary = b.track.variant === 1 ? violet : cyan;
  function frame(w, h, d, x2, y, z2, light, parent = b.root) {
    b.box(w, h, d, black, x2, y, z2, parent, 0);
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) b.box(0.1, h + 0.08, 0.1, light, x2 + sx * w / 2, y, z2 + sz * d / 2, parent, 0);
    for (const sy of [-1, 1]) {
      for (const sz of [-1, 1]) b.box(w, 0.1, 0.1, light, x2, y + sy * h / 2, z2 + sz * d / 2, parent, 0);
      for (const sx of [-1, 1]) b.box(0.1, 0.1, d, light, x2 + sx * w / 2, y + sy * h / 2, z2, parent, 0);
    }
  }
  b.scatter(34, 85, 7, 30, (x2, z2, q, i) => {
    const g = b.group("floating-data-tower");
    g.position.set(x2, 0, z2);
    const w = 4 + q * 4, h = 12 + q * 24, light = i % 4 === 0 ? violet : cyan;
    b.box(w + 2, 0.4, w + 2, panel, 0, 0.2, 0, g, 0);
    frame(w, h, w * 0.75, 0, h / 2 + 2.5, 0, light, g);
    b.box(w * 0.75, 0.16, w * 0.6, light, 0, 0.65, 0, g, 0);
    for (let j = 0; j < 6; j++) b.box(w * (j % 2 ? 0.5 : 0.75), 0.13, 0.05, light, 0, 4 + j * h / 7, w * 0.38, g, 0);
    frame(w * 0.65, 2.2, w * 0.5, 0, h + 5.2, 0, light, g);
  });
  b.scatter(30, 27, 2, 4, (x2, z2, q, i) => {
    const g = b.group("memory-node");
    g.position.set(x2, 0, z2);
    g.rotation.y = Math.PI / 4;
    frame(2 + q, 1.5 + q * 2, 2 + q, 0, 2 + q, 0, i % 3 ? cyan : violet, g);
    b.box(4, 0.12, 4, panel, 0, 0.2, 0, g, 0);
  });
  for (const [i, t] of [0.09, 0.36, 0.67, 0.89].entries()) {
    const p = b.track.at(t), g = b.group("signal-portal");
    g.position.set(p.x, b.track.deckHeight, p.z);
    g.rotation.y = Math.atan2(p.tx, p.tz);
    const half = b.track.width / 2 + 3, light = i % 2 ? violet : cyan;
    for (const side of [-1, 1]) {
      b.box(0.8, 10, 0.9, black, side * half, 5, 0, g, 0);
      b.box(0.18, 10, 0.15, light, side * (half - 0.5), 5, 0.5, g, 0);
      b.box(2, 0.3, 2, panel, side * half, 0.15, 0, g, 0);
    }
    b.box(half * 2 + 1, 0.6, 0.8, black, 0, 10, 0, g, 0);
    b.box(half * 2, 0.16, 0.16, light, 0, 9.6, 0.5, g, 0);
    b.label(["GRID // 06", "SYNC POINT", "SIGNAL LOCK", "AXIOM ONLINE"][i], "FOLLOW THE LIGHT", 11, 1.7, "#081829", i % 2 ? "#c4a1ff" : "#63fff0",
 g).position.set(0, 11.2, 0.5);
  }
  const [x, z] = b.infieldSpot([0, 0], 21), core = b.group(["processor-core", "memory-vault", "nexus-reactor"][b.track.variant]);
  core.position.set(x, 0, z);
  for (const [r, y] of [[15, 0.2], [11, 0.4], [7, 0.6]]) b.ring(r, 0.12, primary, 0, y, 0, core);
  b.cylinder(8, 10, 1, panel, 0, 0.7, 0, core, 8);
  if (b.track.variant === 0) {
    const cube = b.group("suspended-processor", core);
    cube.position.y = 13;
    cube.rotation.z = Math.PI / 4;
    frame(10, 10, 10, 0, 0, 0, cyan, cube);
    frame(5.7, 5.7, 5.7, 0, 0, 0, white, cube);
    b.animate(cube, (time2) => {
      cube.rotation.y = time2 * 0.13;
      cube.position.y = 13 + Math.sin(time2 * 0.7) * 0.6;
    });
    b.cylinder(0.3, 0.7, 10, cyan, 0, 6, 0, core, 8);
  } else if (b.track.variant === 1) {
    for (let i = 0; i < 5; i++) {
      const gate = b.group("holographic-memory", core);
      gate.rotation.y = i * Math.PI / 5;
      gate.position.y = 8 + i * 1.8;
      for (const side of [-1, 1]) b.box(0.15, 9, 0.15, violet, side * 7, 0, 0, gate, 0);
      for (const side of [-1, 1]) b.box(14, 0.15, 0.15, cyan, 0, side * 4.5, 0, gate, 0);
      b.animate(gate, (time2) => {
        gate.rotation.y = i * Math.PI / 5 + time2 * 0.09;
      });
    }
    b.sphere(3, white, 0, 12, 0, core);
  } else {
    const reactor = b.mesh(new OctahedronGeometry(5), panel, core);
    reactor.position.y = 17;
    for (let i = 0; i < 3; i++) {
      const ring2 = b.ring(8 + i * 1.7, 0.2, i === 1 ? violet : cyan, 0, 17, 0, core, "z");
      b.animate(ring2, (time2) => {
        ring2.rotation.x = i * 0.9 + time2 * 0.17;
        ring2.rotation.y = i + time2 * 0.12;
      });
    }
    b.cylinder(0.22, 0.45, 38, white, 0, 20, 0, core, 8);
    b.animate(reactor, (time2) => {
      reactor.rotation.y = time2 * 0.2;
    });
  }
  b.glow("#3af6ec", 20, 0, 12, 0, core, 0.2);
  b.scatter(12, 38, 1, 6, (x2, z2, q, i) => {
    const packet = b.group("data-packet");
    packet.position.set(x2, 5 + q * 6, z2);
    b.mesh(new OctahedronGeometry(0.6 + q * 0.5), i % 2 ? cyan : violet, packet);
    b.animate(packet, (time2) => {
      packet.rotation.y = time2 * 0.4;
      packet.position.y = 5 + q * 6 + Math.sin(time2 + q * 6) * 1.2;
    });
  });
}
function buildCity(b) {
  const steel = b.material("city-steel", "#34465c", { metalness: 0.85, roughness: 0.32 }), dark = b.material("city-dark", "#111d2f", { metalness: 0.68,
 roughness: 0.35 }), pale = b.material("city-silver", "#8a9cac", { metalness: 0.8, roughness: 0.28 }), cyan = b.material("cyan-led", "#7ae5f6",
 { emissive: "#26b9f4", emissiveIntensity: 2.4 }), pink = b.material("pink-led", "#ffa5de", { emissive: "#e640b6", emissiveIntensity: 1.8 }),
 gold = b.material("port-yellow", "#dab55f", { metalness: 0.45 });
  const windows = canvasMap(256, 512, (ctx, w, h) => {
    ctx.fillStyle = "#102135";
    ctx.fillRect(0, 0, w, h);
    for (let y = 7; y < h; y += 17) for (let x = 7; x < w; x += 17) {
      const q = b.random();
      ctx.fillStyle = q > 0.74 ? "#85c5c0" : q > 0.46 ? "#405d87" : q > 0.37 ? "#c7a898" : "#172839";
      ctx.fillRect(x, y, 8, 10);
      ctx.fillStyle = "#020b172a";
      ctx.fillRect(x + 4, y, 1, 10);
    }
    ctx.strokeStyle = "#55708577";
    ctx.lineWidth = 2;
    for (let y = 0; y < h; y += 85) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  });
  const glass = b.material("city-window-grid", "#bac7df", { map: windows, emissiveMap: windows, emissive: "#97c6e6", emissiveIntensity: 0.55,
 metalness: 0.65, roughness: 0.28 });
  function tower(x, z, height, width, index) {
    const g = b.group("illuminated-tower");
    g.position.set(x, 0, z);
    b.box(width + 2, 1.2, width + 1, dark, 0, 0.6, 0, g, 0.2);
    if (index % 4 === 2) {
      const body = b.cylinder(width * 0.49, width * 0.52, height, glass, 0, height / 2 + 1.2, 0, g, 40);
      body.scale.z = 0.85;
      for (const y of [height * 0.33, height * 0.66, height]) b.ring(width * 0.51, 0.055, cyan, 0, y + 1.2, 0, g);
    } else b.box(width, height, width * 0.8, glass, 0, height / 2 + 1.2, 0, g, 0.35);
    for (const side of [-1, 1]) {
      b.box(0.18, height, 0.22, steel, side * width * 0.48, height / 2 + 1.2, width * 0.4, g);
      b.box(width * 0.95, 0.14, 0.15, index % 2 ? cyan : pink, 0, height + 1.25, side * width * 0.4, g);
    }
    b.box(width * 0.7, 1.2, width * 0.6, steel, 0, height + 1.7, 0, g, 0.3);
    if (index % 3 === 0) {
      b.box(width * 0.56, height * 0.22, width * 0.5, glass, 0, height * 1.11 + 2.3, 0, g, 0.3);
      b.cylinder(0.1, 0.2, 4, pale, 0, height * 1.22 + 4.4, 0, g);
      b.sphere(0.2, pink, 0, height * 1.22 + 6.4, 0, g);
    } else if (index % 3 === 1) {
      b.ring(width * 0.3, 0.1, cyan, 0, height + 2.4, 0, g);
    }
  }
  b.scatter(40, 80, 8, 33, (x, z, q, i) => tower(x, z, 16 + q * 19, 5 + q * 5, i));
  b.scatter(24, 27, 4, 14, (x, z, q, i) => tower(x, z, 7 + q * 7, 3.5 + q * 3, i + 2));
  const service = b.material("service-street", "#253247", { roughness: 0.38, metalness: 0.35 });
  for (let i = -6; i <= 6; i++) {
    const a = b.mesh(new PlaneGeometry(3.6, 340), service);
    a.rotation.x = -Math.PI / 2;
    a.position.set(i * 25, -0.13, 0);
    a.castShadow = false;
    const c = b.mesh(new PlaneGeometry(340, 3.6), service);
    c.rotation.x = -Math.PI / 2;
    c.position.set(0, -0.125, i * 25);
    c.castShadow = false;
  }
  const puddle = b.material("rain-puddle", "#19374f", { roughness: 0.13, metalness: 0.68 });
  b.scatter(34, 26, 2, 0, (x, z, q) => {
    const m = b.mesh(new CircleGeometry(1, 40), puddle);
    m.position.set(x, -0.11, z);
    m.rotation.x = -Math.PI / 2;
    m.scale.set(1.5 + q * 2, 0.65 + q, 1);
    m.castShadow = false;
  });
  b.scatter(20, 22, 3, 7, (x, z, q, i) => {
    const g = b.group("street-kiosk");
    g.position.set(x, 0, z);
    b.box(5, 3.5, 3.5, dark, 0, 1.75, 0, g, 0.3);
    b.box(5.5, 0.35, 4, steel, 0, 3.6, 0, g, 0.1);
    b.box(4.6, 0.75, 0.08, i % 2 ? cyan : pink, 0, 2.7, 1.8, g);
    b.box(2, 1.6, 0.06, glass, -0.8, 1.3, 1.8, g);
    b.box(1, 0.12, 3.8, gold, 2, 0.08, 0, g);
  });
  function hologram(x, z, text2, sub, index = 0) {
    const g = b.group("holographic-billboard");
    g.position.set(x, 0, z);
    b.cylinder(0.26, 0.4, 8, steel, 0, 4, 0, g);
    b.box(13.3, 5.7, 0.45, dark, 0, 9.8, 0, g, 0.28);
    b.label(text2, sub, 12.6, 5.1, "#13253c", index ? "#ff9ee1" : "#8febff", g).position.set(0, 9.8, 0.25);
    for (const y of [7.05, 12.55]) b.box(13.1, 0.09, 0.1, index ? pink : cyan, 0, y, 0.29, g);
    b.glow(index ? "#fa76c9" : "#62bdfb", 12, 0, 9.8, 0, g, 0.15);
  }
  for (const [t, text2, sub] of [[0.13, "AFTER DARK", "DRIVE THE FUTURE"], [0.52, "RIFF // 05", "THE INTERSTELLAR TOUR"], [0.79, "NEONOVA", "MAKE YOUR OWN LIGHT"]]) {

    const p = b.track.at(t);
    hologram(p.x - p.nx * 20, p.z - p.nz * 20, text2, sub, t > 0.5 ? 1 : 0);
  }
  function crane(x, z, angle = 0) {
    const g = b.group("cargo-crane");
    g.position.set(x, 0, z);
    g.rotation.y = angle;
    for (const side of [-1, 1]) {
      b.box(1.2, 15, 1.2, steel, side * 5, 7.5, 0, g);
      b.box(3, 0.8, 4, dark, side * 5, 0.4, 0, g);
      b.tube([[side * 5, 1, 0], [side * 5, 14, 0], [side * -5, 1, 0]], 0.16, gold, g);
    }
    b.box(26, 1.3, 2, gold, 5, 15, 0, g);
    b.box(24, 0.1, 2.2, cyan, 5, 15.72, 0, g);
    b.box(3, 2.4, 3, glass, -2, 16.8, 0, g, 0.3);
    b.tube([[15, 15, 0], [15, 5, 0]], 0.035, pale, g);
    b.box(2, 0.35, 1, gold, 15, 5, 0, g);
  }
  function container(x, z, color, height = 0, parent = b.root) {
    const mat = b.material("container-" + color, color, { metalness: 0.45, roughness: 0.58 });
    const g = b.group("freight-container", parent);
    g.position.set(x, height, z);
    b.box(8, 3, 3.3, mat, 0, 1.5, 0, g, 0.1);
    for (let i = -7; i <= 7; i++) for (const side of [-1, 1]) b.box(0.1, 2.7, 0.08, steel, i * 0.5, 1.5, side * 1.69, g, 0);
    for (const side of [-1, 1]) b.box(0.1, 2.8, 3, steel, side * 4, 1.5, 0, g, 0);
  }
  if (b.track.variant === 0) {
    const [x, z] = b.infieldSpot([-12, -7], 12);
    tower(x, z, 22, 8, 1);
    const ring2 = b.ring(8.2, 0.17, pink, x, 15, z, b.root, "z");
    ring2.rotation.y = 0.65;
    b.animate(ring2, (time2) => {
      ring2.rotation.z = time2 * 0.035;
    });
    hologram(x + 11, z + 6, "NIGHT SHIFT", "ALL NIGHT. ALL OUT.", 1);
  }
  if (b.track.variant === 1) {
    const [x, z] = b.infieldSpot([-10, -5], 15);
    liquidSurface(b, x, z, 19, 12);
    crane(x - 12, z + 13, 0.1);
    crane(x + 12, z - 14, Math.PI);
    for (let i = 0; i < 5; i++) container(x - 13 + i * 6, z + 17, i % 2 ? "#a95180" : "#426b8b", 0);
    container(x - 1, z + 17, "#b49753", 3.1);
    const p = b.track.at(0.56);
    for (let i = 0; i < 6; i++) container(p.x - p.nx * (16 + Math.floor(i / 3) * 4) + p.tx * (i % 3) * 9, p.z - p.nz * (16 + Math.floor(i / 3) * 4) + p.tz * (i % 3) * 9,
 i % 2 ? "#436b8a" : "#8b496d");
  }
  if (b.track.variant === 2) {
    const [x, z] = b.infieldSpot([0, -3], 14), g = b.group("zenith-energy-spire");
    g.position.set(x, 0, z);
    b.cylinder(9, 11, 2, dark, 0, 1, 0, g, 64);
    b.cylinder(5, 8, 6, glass, 0, 5, 0, g, 64);
    b.cylinder(1.8, 5, 17, glass, 0, 16.5, 0, g, 48);
    b.cylinder(0.15, 1.7, 12, pale, 0, 31, 0, g, 32);
    for (const [r, y] of [[9, 2], [7, 8], [5, 14], [3.8, 20]]) {
      const ring2 = b.ring(r, 0.15, y % 4 ? cyan : pink, 0, y, 0, g);
      ring2.rotation.z = 0.15;
      b.animate(ring2, (time2) => {
        ring2.rotation.y = time2 * 0.13;
        ring2.rotation.z = Math.sin(time2 * 0.23 + y) * 0.12;
      });
    }
    b.glow("#7aaefe", 22, 0, 24, 0, g, 0.24);
    const beam = b.cylinder(0.12, 0.35, 32, cyan, 0, 42, 0, g, 16);
    beam.castShadow = false;
    const p = b.track.at(0.9), gate = b.group("championship-gate");
    gate.scale.x = b.track.width / 13.6;
    gate.position.set(p.x, 0, p.z);
    gate.rotation.y = Math.atan2(p.tx, p.tz);
    for (const side of [-1, 1]) {
      b.box(1.2, 12, 1.3, steel, side * 10, 6, 0, gate);
      b.box(0.2, 11, 0.2, cyan, side * 9.25, 6, 0.7, gate);
    }
    b.box(21, 1.2, 1.4, dark, 0, 12, 0, gate);
    b.label("THE FINAL FRONTIER", "ONE TOUR. ONE LEGEND.", 18, 2, "#132039", "#a2d9ff", gate).position.set(0, 11.8, 0.76);
  }
}
const WEATHER_EVENTS = {
  sandstorm: { theme: "desert", wind: 3.2, haze: 2.5, particles: 1.9, label: "SANDSTORM" },
  "dust-gust": { theme: "desert", wind: 2, haze: 1.4, particles: 1.3, label: "DUNE WINDS" },
  blizzard: { theme: "ice", wind: 3.5, haze: 2.2, particles: 1.5, label: "BLIZZARD" },
  "snow-flurry": { theme: "ice", wind: 1.6, haze: 1, particles: 1.1, label: "SNOW FLURRY" },
  "spore-bloom": { theme: "jungle", wind: 1.8, haze: 1.1, particles: 2, label: "SPORE BLOOM" },
  "mist-surge": { theme: "jungle", wind: 1.3, haze: 3, particles: 0.7, label: "CANOPY MIST" },
  "ash-squall": { theme: "lava", wind: 3.1, haze: 2.5, particles: 1.8, label: "ASH SQUALL" },
  "ember-surge": { theme: "lava", wind: 1.7, haze: 1.1, particles: 2, label: "EMBER SURGE" },
  "packet-surge": { theme: "digital", wind: 1.6, haze: 1.3, particles: 1.8, label: "PACKET SURGE" },
  "signal-drift": { theme: "digital", wind: 1.2, haze: 2, particles: 0.8, label: "SIGNAL DRIFT" },
  rainburst: { theme: "city", wind: 2.4, haze: 1.5, particles: 1.5, label: "RAIN BURST" },
  "sea-fog": { theme: "city", wind: 1.2, haze: 3, particles: 0.6, label: "HARBOR FOG" }
};
const smooth = (x) => {
  x = Math.max(0, Math.min(1, x));
  return x * x * (3 - 2 * x);
};
class WeatherEvents {
  constructor(theme, random = Math.random) {
    this.theme = theme;
    this.random = random;
    this.time = 0;
    this.strength = 0;
    this.weather = null;
    this.lastWeather = null;
    this.lastSky = null;
    this.untilWeather = this.between(5, 10);
    this.untilSky = this.between(3, 7);
    this.showerRemaining = 0;
    this.untilMeteor = 0;
  }
  between(min, max) {
    return min + this.random() * (max - min);
  }
  startWeather(kind) {
    const profile = WEATHER_EVENTS[kind];
    if (!profile || profile.theme !== this.theme) return false;
    this.weather = { ...profile, kind, age: 0, duration: this.between(13, 22), intensity: this.between(0.72, 1) };
    this.lastWeather = kind;
    this.strength = 0;
    return true;
  }
  update(dt) {
    if (!Number.isFinite(dt) || dt <= 0) return null;
    dt = Math.min(dt, 0.1);
    this.time += dt;
    if (this.weather) {
      const w = this.weather;
      w.age += dt;
      this.strength = smooth(w.age / 3) * smooth((w.duration - w.age) / 4) * w.intensity;
      if (w.age >= w.duration) {
        this.weather = null;
        this.strength = 0;
        this.untilWeather = this.between(11, 24);
      }
    } else if ((this.untilWeather -= dt) <= 0) {
      const choices = Object.keys(WEATHER_EVENTS).filter((k) => WEATHER_EVENTS[k].theme === this.theme && k !== this.lastWeather);
      this.startWeather(choices[Math.floor(this.random() * choices.length)]);
    }
    if (this.showerRemaining > 0) {
      if ((this.untilMeteor -= dt) <= 0) {
        this.showerRemaining--;
        this.untilMeteor = this.between(0.45, 1.1);
        return "meteor";
      }
    } else if ((this.untilSky -= dt) <= 0) {
      const kind = this.lastSky === "comet" ? "meteor" : this.lastSky === "meteor" ? "comet" : this.random() < 0.55 ? "meteor" : "comet";
      this.lastSky = kind;
      this.untilSky = this.between(12, 24);
      if (kind === "meteor") {
        this.showerRemaining = Math.floor(this.between(2, 5));
        this.untilMeteor = this.between(0.45, 1.1);
      }
      return kind;
    }
    return null;
  }
}
const CAPACITY = 8;
const output = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`;
function geometry() {
  const plane = new PlaneGeometry(1, 1), g = new InstancedBufferGeometry();
  g.index = plane.index.clone();
  for (const [name, attr] of Object.entries(plane.attributes)) g.setAttribute(name, attr.clone());
  plane.dispose();
  g.instanceCount = CAPACITY;
  for (const [name, size] of [["origin", 3], ["destination", 3], ["life", 4]]) {
    const attr = new InstancedBufferAttribute(new Float32Array(CAPACITY * size), size);
    attr.setUsage(DynamicDrawUsage);
    g.setAttribute(name, attr);
  }
  return g;
}
class SkyEvents {
  constructor(scene, track, random = Math.random, terrain = null) {
    this.track = track;
    this.random = random;
    this.terrain = terrain;
    this.slots = Array(CAPACITY).fill(null);
    this.group = new Group();
    this.group.name = "sky-events";
    scene.add(this.group);
    this.uniforms = { time: { value: 0 } };
    const g = geometry();
    const shared = `attribute vec3 origin, destination; attribute vec4 life;
      uniform float time; varying vec2 vUv; varying float alpha, comet;
      float age() { return (time-life.x)/max(.01,life.y); }`;
    this.trails = this.mesh("comets-and-meteors", g, `${shared}
      void main() {
        float t=age(); comet=life.z;
        alpha=step(.01,life.y)*smoothstep(0.0,.1,t)*(1.0-smoothstep(.8,1.0,t));
        vec3 p=mix(origin,destination,clamp(t,0.0,1.0));
        vec4 view=viewMatrix*vec4(p,1.0);
        vec2 velocity=(viewMatrix*vec4(destination-origin,0.0)).xy;
        vec2 direction=normalize(velocity+vec2(.0001)); vec2 side=vec2(-direction.y,direction.x);
        float length=mix(9.0,22.0,comet)*life.w;
        view.xy+=direction*(uv.x-.9)*length+side*position.y*mix(1.3,3.2,comet)*life.w;
        vUv=uv; gl_Position=projectionMatrix*view;
      }
    `, `uniform float time; varying vec2 vUv; varying float alpha,comet;
      void main() {
        float x=vUv.x, y=(vUv.y-.5)*2.0;
        float width=mix(.16,.08,comet)+(1.0-x)*mix(.15,.62,comet);
        float tail=exp(-y*y/(width*width))*pow(x,1.3)*(1.0-smoothstep(.86,.92,x));
        float ion=exp(-pow((y-(1.0-x)*.42)/.11,2.0))*x*(1.0-smoothstep(.83,.9,x))*comet;
        float core=exp(-pow((x-.9)*45.0,2.0)-pow(y*7.0,2.0));
        float flare=exp(-pow((x-.9)*15.0,2.0)-pow(y*3.0,2.0));
        vec3 tint=mix(vec3(1.7,.42,.09),vec3(.16,.8,1.6),comet);
        vec3 light=tint*(tail*.85+flare*.4)+vec3(.65,.38,1.2)*ion+vec3(2.5,2.2,1.65)*core;
        gl_FragColor=vec4(light,alpha*min(1.0,tail+ion+core+flare*.5));
        ${output}
      }
    `, true);
    this.rings = this.mesh("meteor-impact-rings", g, `${shared}
      varying float progress;
      void main() {
        progress=clamp((time-life.x-life.y)/2.4,0.0,1.0); comet=life.z;
        alpha=step(.01,life.y)*(1.0-comet)*step(life.x+life.y,time)*(1.0-progress);
        float radius=1.0+progress*8.0;
        vec3 p=destination+vec3(position.x,0.0,position.y)*radius*2.0;
        vUv=uv; gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0);
      }
    `, `varying vec2 vUv; varying float alpha,comet,progress;
      void main() {
        float r=length(vUv*2.0-1.0);
        float ring=exp(-pow((r-.78)*14.0,2.0));
        float core=exp(-r*r*18.0)*(1.0-progress);
        gl_FragColor=vec4(vec3(1.4,.5,.1),alpha*(ring*.42+core)); ${output}
      }
    `, true);
    this.rings.material.side = DoubleSide;
    this.plumes = this.mesh("meteor-impact-plumes", g, `${shared}
      varying float progress;
      void main() {
        progress=clamp((time-life.x-life.y)/2.4,0.0,1.0); comet=life.z;
        alpha=step(.01,life.y)*(1.0-comet)*step(life.x+life.y,time)*(1.0-progress);
        vec4 view=viewMatrix*vec4(destination+vec3(0.0,progress*3.5,0.0),1.0);
        view.xy+=position.xy*vec2(3.0+progress*8.0,2.0+progress*6.0);
        vUv=uv; gl_Position=projectionMatrix*view;
      }
    `, `varying vec2 vUv; varying float alpha,comet,progress;
      void main() {
        vec2 p=vUv*2.0-1.0; float r=dot(p,p);
        float cloud=max(0.0,1.0-r); cloud*=cloud*(.7+.3*sin(p.x*17.0+p.y*11.0+progress*7.0));
        gl_FragColor=vec4(mix(vec3(.9,.53,.22),vec3(.35,.3,.29),progress),cloud*alpha*.5); ${output}
      }
    `, false);
    this.group.visible = false;
  }
  mesh(name, geometry2, vertexShader, fragmentShader, additive) {
    const material = new ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: additive ? AdditiveBlending : NormalBlending
    });
    const mesh = new Mesh(geometry2, material);
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.renderOrder = 4;
    this.group.add(mesh);
    return mesh;
  }
  groundHeight(x, z) {
    const offset = -(this.track.deckHeight || 0);
    if (!this.terrain) return offset - 0.18;
    const { width, height, widthSegments: cols, heightSegments: rows } = this.terrain.parameters;
    const u = (x / width + 0.5) * cols, v = (z / height + 0.5) * rows;
    if (u < 0 || v < 0 || u >= cols || v >= rows) return offset - 0.18;
    const ix = Math.floor(u), iz = Math.floor(v), fx = u - ix, fz = v - iz, a = iz * (cols + 1) + ix;
    const p = this.terrain.attributes.position, ya = p.getY(a), yb = p.getY(a + cols + 1), yc = p.getY(a + cols + 2), yd = p.getY(a + 1);
    return offset + (fx + fz <= 1 ? ya + (yd - ya) * fx + (yb - ya) * fz : yc + (yb - yc) * (1 - fx) + (yd - yc) * (1 - fz));
  }
  spawn(kind, time2, focus, viewSize, aspect) {
    const index = this.slots.findIndex((slot) => !slot || time2 >= slot.expires);
    if (index < 0) return false;
    const random = this.random, comet = kind === "comet", span = Math.min(viewSize, 100), direction = random() < 0.5 ? 1 : -1;
    let start, end, duration;
    if (comet) {
      const half = span * Math.max(0.65, aspect) * 0.65, height = span * 0.36, depth = (random() - 0.5) * span * 0.22;
      start = [focus.x - 0.757 * half * direction - 0.653 * depth, height, focus.z + 0.653 * half * direction - 0.757 * depth];
      end = [focus.x + 0.757 * half * direction - 0.653 * depth, height * 0.82, focus.z - 0.653 * half * direction - 0.757 * depth];
      duration = 4.5 + random() * 2;
    } else {
      for (let attempt = 0; attempt < 20; attempt++) {
        const angle = random() * Math.PI * 2, radius = span * (0.4 + random() * 0.4);
        const x = focus.x + Math.cos(angle) * radius, z = focus.z + Math.sin(angle) * radius;
        if (this.track.nearest(x, z).dist > this.track.width / 2 + 10) {
          end = [x, this.groundHeight(x, z) + 0.22, z];
          break;
        }
      }
      if (!end) return false;
      start = [end[0] - direction * (16 + random() * 14), span * (0.75 + random() * 0.3), end[2] - 12 - random() * 12];
      duration = 1.1 + random() * 0.65;
    }
    const size = 0.8 + random() * 0.4, g = this.trails.geometry;
    g.attributes.origin.setXYZ(index, ...start);
    g.attributes.destination.setXYZ(index, ...end);
    g.attributes.life.setXYZW(index, time2, duration, comet ? 1 : 0, size);
    for (const name of ["origin", "destination", "life"]) g.attributes[name].needsUpdate = true;
    this.slots[index] = { kind, start, end, expires: time2 + duration + (comet ? 0 : 2.4) };
    this.group.visible = true;
    return true;
  }
  update(time2) {
    this.uniforms.time.value = time2;
    this.group.visible = this.slots.some((slot) => slot && time2 < slot.expires);
  }
}
const PROFILES = {
  desert: { kind: "sand", count: 560, color: "#f5d49e", mist: "#cfa979", opacity: 0.48, haze: 0.17, speed: -0.35, wind: [5.5, 1.7], size: 0.085 },
  ice: { kind: "snow", count: 1e3, color: "#e9f7ff", mist: "#c2deeb", opacity: 0.76, haze: 0.1, speed: -2.4, wind: [2.5, 0.9], size: 0.14 },
  jungle: { kind: "spore", count: 400, color: "#c6fba0", mist: "#63aa98", opacity: 0.76, haze: 0.1, speed: 0.65, wind: [0.45, 0.3], size: 0.19 },
  lava: { kind: "ember", count: 620, color: "#ffac54", mist: "#9b828e", opacity: 0.85, haze: 0.08, speed: 2.1, wind: [1.3, 0.6], size: 0.14 },
  digital: { kind: "data", count: 440, color: "#71fff0", mist: "#436e9e", opacity: 0.7, haze: 0.025, speed: 1.8, wind: [0.25, 0.15], size: 0.18 },
  city: { kind: "rain", count: 1400, color: "#b2d7f6", mist: "#6d99b3", opacity: 0.4, haze: 0.055, speed: -26, wind: [4, 1.6], size: 0.055 }
};
const fieldShader = `
  attribute vec4 seed;
  uniform float time, span, ceiling, fall, storm;
  uniform vec2 center, wind, drift;
  varying vec2 vUv;
  varying float fade, phase;
  vec3 field(float speed) {
    float t = time * (.75 + seed.w * .5);
    vec3 p = seed.xyz * vec3(span, ceiling, span);
    p.y = mod(p.y + t * speed + fall*(.75+seed.w*.5), ceiling);
    p.xz += wind * time + drift + vec2(sin(time*.31 + seed.w*6.28), cos(time*.23 + seed.w*6.28))*1.8;
    p.xz += wind * (sin(time*.19)*1.5 + sin(time*.071)*3.0);
    p.xz = mod(p.xz - center + span*.5, span) - span*.5 + center;
    vec2 edge = abs(p.xz - center) / (span*.5);
    fade = (1.0-smoothstep(.76, 1.0, max(edge.x, edge.y))) * smoothstep(0.0, 1.8, p.y) * (1.0-smoothstep(ceiling-4.0, ceiling, p.y));
    phase = seed.w*6.283;
    vUv = uv;
    return p;
  }
`;
const colorOutput = `
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;
function instances(count2, random) {
  const plane = new PlaneGeometry(1, 1);
  const geometry2 = new InstancedBufferGeometry();
  geometry2.index = plane.index.clone();
  for (const [name, attribute] of Object.entries(plane.attributes)) geometry2.setAttribute(name, attribute.clone());
  plane.dispose();
  const seeds = new Float32Array(count2 * 4);
  for (let i = 0; i < seeds.length; i++) seeds[i] = random();
  geometry2.setAttribute("seed", new InstancedBufferAttribute(seeds, 4));
  geometry2.instanceCount = count2;
  return geometry2;
}
class Atmosphere {
  constructor(scene, track, theme, random = Math.random, terrain = null) {
    const profile = { ...PROFILES[theme] };
    if (theme === "ice" && track.variant === 2) {
      profile.count = 1400;
      profile.wind = [4.5, 1.8];
    }
    this.profile = profile;
    this.scene = scene;
    this.fogDensity = scene.fog?.density;
    this.events = new WeatherEvents(theme, random);
    this.sky = new SkyEvents(scene, track, random, terrain);
    this.motionPreference = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion: reduce)") : null;
    this.group = new Group();
    this.group.name = "planet-atmosphere";
    scene.add(this.group);
    this.uniforms = {
      time: { value: 0 },
      span: { value: 360 },
      ceiling: { value: 26 },
      center: { value: new Vector2(track.bounds.centerX, track.bounds.centerZ) },
      wind: { value: new Vector2(...profile.wind) },
      drift: { value: new Vector2() },
      fall: { value: 0 },
      storm: { value: 0 }
    };
    this.random = randomSource(track.seed ^ 1464421956);
    const glowing = theme === "jungle" || theme === "lava" || theme === "digital";
    this.precipitation = this.addLayer(profile.kind, profile.count * 3, {
      ...this.uniforms,
      tint: { value: new Color(profile.color).multiplyScalar(glowing ? 1.6 : 1) },
      opacity: { value: profile.opacity },
      speed: { value: profile.speed },
      size: { value: profile.size },
      digital: { value: theme === "digital" ? 1 : 0 },
      rain: { value: theme === "city" ? 1 : 0 },
      glow: { value: glowing ? 1 : 0 }
    }, `${fieldShader}
      uniform float speed, size, rain;
      void main() {
        vec3 p = field(speed);
        vec4 view = viewMatrix * vec4(p, 1.0);
        float s = size * (.65 + seed.w*1.25);
        if (rain > .5) {
          vec2 direction = normalize((viewMatrix * vec4(wind.x*(1.0+storm*2.0), speed, wind.y*(1.0+storm*2.0), 0.0)).xy);
          vec2 side = vec2(direction.y, -direction.x);
          view.xy += side*position.x*s + direction*position.y*(.7 + seed.w*.85);
        } else {
          view.xy += position.xy*s;
        }
        gl_Position = projectionMatrix * view;
      }
    `, `
      uniform vec3 tint;
      uniform float time, opacity, rain, glow, digital;
      varying vec2 vUv;
      varying float fade, phase;
      void main() {
        vec2 p = vUv*2.0-1.0;
        float radius = digital > .5 ? max(abs(p.x),abs(p.y)) : length(p);
        float shape = rain > .5 ? (1.0-smoothstep(.2,1.0,abs(p.x)))*(1.0-p.y*p.y) : 1.0-smoothstep(.12,1.0,radius);
        float pulse = mix(1.0,.68+.32*sin(time*1.7+phase),glow);
        gl_FragColor = vec4(tint, shape*fade*opacity*pulse);
        ${colorOutput}
      }
    `, glowing);
    this.precipitation.geometry.instanceCount = profile.count;
    this.addMist();
    if (theme === "city") this.addRipples(track);
  }
  addLayer(name, count2, uniforms, vertexShader, fragmentShader, additive = false) {
    const geometry2 = instances(count2, this.random);
    const material = new ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader,
      transparent: true,
      depthWrite: false,
      blending: additive ? AdditiveBlending : NormalBlending
    });
    const mesh = new Mesh(geometry2, material);
    mesh.name = name;
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;
    this.group.add(mesh);
    return mesh;
  }
  addMist() {
    this.mist = this.addLayer("wind-wisps", 42, {
      ...this.uniforms,
      tint: { value: new Color(this.profile.mist) },
      opacity: { value: this.profile.haze }
    }, `${fieldShader}
      void main() {
        vec3 p = field(.15);
        p.y = .6 + seed.y*2.8;
        // Thin, low billboards leave the driving line clear.
        vec4 view = viewMatrix * vec4(p, 1.0);
        view.xy += position.xy * vec2((10.0+seed.w*16.0)*(1.0+storm*.8), (1.4+seed.w*2.0)*(1.0+storm*1.5));
        gl_Position = projectionMatrix * view;
        fade *= .7+.3*sin(time*.34+phase);
      }
    `, `
      uniform float time, opacity;
      uniform vec3 tint;
      varying vec2 vUv;
      varying float fade, phase;
      float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p) {
        vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);
      }
      void main() {
        vec2 p = vUv*2.0-1.0;
        float soft = max(0.0,1.0-dot(p,p));
        vec2 drift = vec2(time*.2+phase, -time*.07);
        float cloud = noise(vUv*vec2(5,3)+drift)*.65 + noise(vUv*vec2(13,7)+drift*1.3)*.35;
        gl_FragColor = vec4(tint, soft*soft*cloud*fade*opacity);
        ${colorOutput}
      }
    `);
  }
  addRipples(track) {
    const count2 = 420;
    const mesh = this.addLayer("rain-ripples", count2, {
      time: this.uniforms.time,
      tint: { value: new Color("#9edbf2") }
    }, `
      attribute vec4 seed;
      attribute vec3 anchor;
      uniform float time;
      varying vec2 vUv;
      varying float age;
      void main() {
        age = fract(time*(.75+seed.w*.5)+seed.y);
        float diameter = (.15+age*.85)*(.7+seed.z*.7);
        vec3 p = anchor + vec3(position.x*diameter, 0.0, position.y*diameter);
        vUv = uv;
        gl_Position = projectionMatrix*viewMatrix*vec4(p,1.0);
      }
    `, `
      uniform vec3 tint;
      varying vec2 vUv;
      varying float age;
      void main() {
        float r = length(vUv*2.0-1.0);
        float ring = smoothstep(.62,.78,r)*(1.0-smoothstep(.84,1.0,r));
        gl_FragColor = vec4(tint,ring*(1.0-age)*(1.0-age)*.23);
        ${colorOutput}
      }
    `);
    mesh.material.side = DoubleSide;
    mesh.renderOrder = 1;
    const anchors = new Float32Array(count2 * 3);
    for (let i = 0; i < count2; i++) {
      let t = (i + this.random()) / count2;
      if (track.gapAt(t)) t = track.gapAt(t).endT + 2 / track.length;
      const p = track.at(t), lane = (this.random() - 0.5) * (track.width - 2);
      anchors.set([p.x + p.nx * lane, 0.125 + track.rampHeight(t), p.z + p.nz * lane], i * 3);
    }
    mesh.geometry.setAttribute("anchor", new InstancedBufferAttribute(anchors, 3));
  }
  update(time2, focus, viewSize, aspect, racing = false, dt = 0) {
    this.uniforms.time.value = time2;
    this.uniforms.span.value = (racing ? 112 : Math.max(190, viewSize * 1.5)) * Math.max(1, aspect * 0.85);
    this.uniforms.center.value.set(focus.x + 9, focus.z + 11);
    const skyKind = this.events.update(dt), event = this.events.weather;
    const reduced2 = this.motionPreference?.matches;
    const strength = this.events.strength * (reduced2 ? 0.35 : 1);
    this.uniforms.storm.value = strength;
    const step = Number.isFinite(dt) ? Math.max(0, Math.min(0.1, dt)) : 0;
    const gust = (event?.wind ?? 0) * strength * step;
    this.uniforms.drift.value.x += this.profile.wind[0] * gust;
    this.uniforms.drift.value.y += this.profile.wind[1] * gust;
    this.uniforms.fall.value += this.profile.speed * strength * step * 0.3;
    this.precipitation.geometry.instanceCount = Math.round(this.profile.count * (1 + (event?.particles ?? 0) * strength));
    this.mist.material.uniforms.opacity.value = Math.min(0.48, this.profile.haze * (1 + (event?.haze ?? 0) * strength));
    if (this.fogDensity !== void 0) this.scene.fog.density = this.fogDensity * (1 + strength * 1.4);
    if (skyKind && !reduced2) this.sky.spawn(skyKind, this.events.time, focus, viewSize, aspect);
    this.sky.update(this.events.time);
    if (reduced2) this.sky.group.visible = false;
  }
}
function circuitPalette(track) {
  const theme = getPlanet(track.planet).theme;
  const palettes = {
    desert: { sky: "#c9ad91", fog: "#b3a193", sun: "#ffe0b4", hemi: "#c7d9ef", bounce: "#6e3e2f", sunPower: 2.8, ambient: 1.5, road: "#ffffff",
 curb: "#db5632", edge: "#f0debd", shoulder: "#9d7758", rail: "#8c9891", dust: "#c4a47d", env: 0.28 },
    ice: { sky: "#91b6ca", fog: "#a8cbd8", sun: "#d1efff", hemi: "#bde6ff", bounce: "#4e7f9b", sunPower: 2.25, ambient: 1.5, road: "#9aafbc",
 curb: "#4e9dae", edge: "#e0f5ff", shoulder: "#91b8c8", rail: "#9fc4d5", dust: "#d0edf9", env: 0.35 },
    jungle: { sky: "#173b40", fog: "#234d4d", sun: "#d5b4f1", hemi: "#8cd7cf", bounce: "#304632", sunPower: 2.05, ambient: 1.3, road: "#bacac8",
 curb: "#438c79", edge: "#c5d6c2", shoulder: "#315c51", rail: "#658d88", dust: "#86ac8b", env: 0.22 },
    lava: { sky: "#402a31", fog: "#65443e", sun: "#f4b17f", hemi: "#acabc4", bounce: "#873b29", sunPower: 2.3, ambient: 1.05, road: "#a9a4ae",
 curb: "#b87437", edge: "#e6c281", shoulder: "#4b3d3f", rail: "#8c776a", dust: "#75616b", env: 0.24 },
    digital: { sky: "#030b1b", fog: "#0b2135", sun: "#b6f9ff", hemi: "#8dddea", bounce: "#302951", sunPower: 1.8, ambient: 1.15, road: "#b4dce5",
 curb: "#153c55", edge: "#74fff1", shoulder: "#0a172c", rail: "#224355", dust: "#58dded", env: 0.4 },
    city: { sky: "#111f36", fog: "#21364d", sun: "#a1c9ff", hemi: "#8abde8", bounce: "#42345a", sunPower: 2.25, ambient: 1.3, road: "#9aaec7",
 curb: "#3985a6", edge: "#b6d4e3", shoulder: "#263b53", rail: "#678fa4", dust: "#8cb6ce", env: 0.35 }
  };
  const p = { ...palettes[theme] };
  if (track.id === "aurora") Object.assign(p, { sky: "#101b37", fog: "#1c334f", sun: "#85b7e4", hemi: "#9aafe3", sunPower: 1.5, ambient: 1, env: 0.27 });
  if (track.id === "rustwater") Object.assign(p, { sky: "#bb9789", fog: "#ba9c8a", sun: "#ffd7ab", sunPower: 2.35 });
  if (track.id === "serpent") Object.assign(p, { sky: "#305659", fog: "#36575b", sun: "#deb7b8", sunPower: 2.1 });
  if (track.id === "obsidian") Object.assign(p, { sky: "#241e31", fog: "#443144", sun: "#d8a4a4", sunPower: 1.95 });
  if (track.id === "zenith") Object.assign(p, { sky: "#27374f", fog: "#3c5470", sun: "#c5c6f8", sunPower: 2.2 });
  Object.assign(p, { glow: { desert: 0.035, ice: 0.08, jungle: 0.3, lava: 0.26, city: 0.35, digital: 0.42 }[theme], headlights: ["jungle", "city",
 "lava", "digital"].includes(theme) || track.id === "aurora" ? 0.2 : 0 });
  return p;
}
function buildCircuitScene(track, environment) {
  const planet = getPlanet(track.planet), palette = circuitPalette(track), scene = new Scene();
  scene.name = track.name;
  scene.background = new Color(palette.sky);
  scene.fog = new FogExp2(palette.fog, planet.theme === "desert" ? 14e-4 : 17e-4);
  scene.environment = environment;
  scene.environmentIntensity = palette.env;
  scene.add(new HemisphereLight(palette.hemi, palette.bounce, palette.ambient));
  const sun = new DirectionalLight(palette.sun, palette.sunPower);
  sun.position.set(-75, 130, 70);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -145, right: 145, top: 135, bottom: -135, near: 1, far: 350 });
  sun.shadow.bias = -4e-4;
  sun.shadow.normalBias = 0.1;
  scene.add(sun);
  scene.add(sun.target);
  if (["jungle", "city", "lava", "digital"].includes(planet.theme)) {
    const rim = new DirectionalLight(planet.secondary, 0.65);
    rim.position.set(60, 40, -65);
    scene.add(rim);
  }
  const scenery = new Group();
  scenery.name = "planet-scenery";
  scene.add(scenery);
  const b = new EnvironmentBuilder(track, scenery);
  const groundMap = planet.theme === "digital" ? digitalTexture() : planet.theme === "desert" ? sandTexture() : terrainTexture(planet.theme,
 track.seed);
  const groundMaterial = b.material("ground", { desert: "#947362", ice: "#708ea8", jungle: "#556c58", lava: "#807575", city: "#5b6680", digital: "#a0cbd9" }[planet.theme],
 { map: groundMap, ...planet.theme === "digital" ? { emissiveMap: groundMap, emissive: "#ffffff", emissiveIntensity: 0.8 } : {}, bumpMap: groundMap,
 bumpScale: planet.theme === "city" ? 0.025 : 0.085, roughness: planet.theme === "city" ? 0.4 : 0.95, metalness: planet.theme === "city" ? 0.32 : 0 });
  const ground = b.mesh(new PlaneGeometry(1300, 1300), groundMaterial);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.18;
  ground.castShadow = false;
  let terrainRelief;
  if (!["city", "digital"].includes(planet.theme)) {
    const relief = new PlaneGeometry(380, 330, 70, 60);
    relief.rotateX(-Math.PI / 2);
    const pos = relief.attributes.position, uv = relief.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i), d = track.nearest(x, z).dist;
      const rise = MathUtils.smoothstep(d, track.width / 2 + 4, track.width / 2 + 22), edge = 1 - MathUtils.smoothstep(Math.max(Math.abs(x) / 190,
 Math.abs(z) / 165), 0.77, 1);
      const wave = (Math.sin(x * 0.035 + z * 0.01) + Math.cos(z * 0.052 - x * 0.015) + 2) * 0.5;
      pos.setY(i, -0.16 + rise * edge * wave * (planet.theme === "desert" ? 1.6 : planet.theme === "jungle" ? 0.6 : 0.45));
      uv.setXY(i, (x + 650) / 1300, (650 - z) / 1300);
    }
    relief.computeVertexNormals();
    terrainRelief = relief;
    b.mesh(relief, groundMaterial).castShadow = false;
  }
  ({ desert: buildDesert, ice: buildIce, jungle: buildJungle, lava: buildLava, city: buildCity, digital: buildDigital })[planet.theme](b);
  if (terrainRelief && b.waterFootprints.length) {
    const pos = terrainRelief.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i);
      for (const lake of b.waterFootprints) {
        const d = Math.hypot((pos.getX(i) - lake.x) / lake.rx, (pos.getZ(i) - lake.z) / lake.rz);
        y = -0.18 + (y + 0.18) * MathUtils.smoothstep(d, 0.98, 1.24);
      }
      pos.setY(i, y);
    }
    terrainRelief.computeVertexNormals();
  }
  for (const obj of [...scenery.children]) if (["snow-pine", "alien-fern", "canopy-tree", "luminous-mushroom", "street-kiosk"].includes(obj.name) && b.waterFootprints.some((p) => Math.hypot((obj.position.x - p.x) / p.rx,
 (obj.position.z - p.z) / p.rz) < 0.9)) {
    obj.removeFromParent();
    b.assets[obj.name]--;
  }
  buildHostileBelow(track, b, planet);
  scenery.position.y = -track.deckHeight;
  batchEnvironment(scenery, b.excluded, 36);
  const infrastructure = new Group();
  infrastructure.name = "circuit-infrastructure";
  scene.add(infrastructure);
  const roadBuilder = new EnvironmentBuilder(track, infrastructure), r = roadBuilder, width = track.width;
  const roadMap = planet.theme === "digital" ? digitalTexture(true) : asphaltTexture();
  const roadMat = r.material("asphalt", palette.road, { map: roadMap, ...planet.theme === "digital" ? { emissiveMap: roadMap, emissive: "#72e7ec",
 emissiveIntensity: 0.48 } : {}, bumpMap: roadMap, bumpScale: 0.04, roughness: planet.theme === "city" ? 0.28 : planet.theme === "ice" ? 0.52 : 0.8,
 metalness: planet.theme === "city" ? 0.45 : 0.08, side: DoubleSide });
  r.mesh(track.strip(-width / 2 - 1.45, width / 2 + 1.45, 0.01), r.material("shoulder", palette.shoulder)).castShadow = false;
  r.mesh(track.strip(-width / 2, width / 2, 0.08), roadMat).castShadow = false;
  for (const side of [-1, 1]) {
    const g = track.strip(side * width / 2, side * (width / 2 + 0.8), 0.1), colors = [];
    for (let i = 0; i <= track.sampleCount; i++) {
      const c = new Color(Math.floor(i / 7) % 2 === 0 ? palette.edge : palette.curb);
      colors.push(c.r, c.g, c.b, c.r, c.g, c.b);
    }
    g.setAttribute("color", new Float32BufferAttribute(colors, 3));
    r.mesh(g, r.material("curbs", "#ffffff", { vertexColors: true, side: DoubleSide })).castShadow = false;
    r.mesh(track.strip(side * (width / 2 - 0.34), side * (width / 2 - 0.21), 0.092), r.material("edge-line", palette.edge, { side: DoubleSide })).castShadow = false;
  }
  const dummy = new Object3D(), markCount = Math.floor(track.length / 6), marks = new InstancedMesh(new PlaneGeometry(0.1, 1.5), r.material("lane-marking",
 palette.edge, { transparent: true, opacity: 0.42 }), markCount);
  for (let i = 0; i < markCount; i++) {
    const p = track.at(i / markCount);
    dummy.scale.setScalar(track.gapAt(p.t) ? 0 : 1);
    dummy.position.set(p.x, 0.1 + track.rampHeight(p.t), p.z);
    dummy.rotation.set(-Math.PI / 2, 0, -Math.atan2(p.tx, p.tz));
    dummy.updateMatrix();
    marks.setMatrixAt(i, dummy.matrix);
  }
  infrastructure.add(marks);
  buildCauseway(track, r, palette, planet);
  const glow = r.material("road-light", planet.accent, { emissive: planet.accent, emissiveIntensity: 1.4 });
  if (["jungle", "city", "lava", "digital"].includes(planet.theme)) for (const side of [-1, 1]) {
    const line2 = r.mesh(track.strip(side * (width / 2 + 0.95), side * (width / 2 + (planet.theme === "digital" ? 1.25 : 1.02)), 0.115), glow);
    line2.castShadow = false;
  }
  for (const pad of track.boostPads) {
    const p = track.at(pad.t), g = new Group();
    g.position.set(p.x + p.nx * pad.lane, 0.11, p.z + p.nz * pad.lane);
    g.rotation.y = Math.atan2(p.tx, p.tz);
    infrastructure.add(g);
    const canvas = document.createElement("canvas");
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#1f4e52";
    ctx.fillRect(0, 0, 128, 128);
    ctx.strokeStyle = "#9beddc";
    ctx.lineWidth = 10;
    for (let y = 20; y < 128; y += 40) {
      ctx.beginPath();
      ctx.moveTo(15, y + 20);
      ctx.lineTo(64, y - 5);
      ctx.lineTo(113, y + 20);
      ctx.stroke();
    }
    const map2 = new CanvasTexture(canvas);
    map2.colorSpace = SRGBColorSpace;
    const m = r.mesh(new PlaneGeometry(pad.width, 7), new MeshStandardMaterial({ map: map2, emissive: "#68b5a9", emissiveIntensity: 0.28, roughness: 0.65 }),
 g);
    m.rotation.x = -Math.PI / 2;
    m.castShadow = false;
  }
  const metal = r.material("gantry-metal", planet.theme === "desert" ? "#3c4c43" : "#3c5362", { metalness: 0.55, roughness: 0.5 }), foot = r.material("gantry-foot",
 palette.shoulder);
  for (const t of [0.05, 0.29, 0.49, 0.67, 0.84]) {
    const p = track.at(t), g = r.group("track-floodlight");
    g.position.set(p.x + p.nx * (width / 2 + 0.9), 0, p.z + p.nz * (width / 2 + 0.9));
    g.rotation.y = Math.atan2(-p.nx, -p.nz);
    r.cylinder(0.11, 0.19, 8, metal, 0, 4, 0, g, 16);
    r.tube([[0, 7.4, 0], [0, 8, 0.4], [0, 8, 1.7]], 0.11, metal, g);
    r.box(2.4, 0.28, 0.7, metal, 0, 7.95, 1.8, g);
    r.box(2.15, 0.04, 0.55, glow, 0, 7.79, 1.8, g, 0.025);
  }
  const start = track.at(0), gantry = r.group("starting-gantry");
  gantry.position.set(start.x, 0, start.z);
  gantry.rotation.y = Math.atan2(start.tx, start.tz);
  const checkerCanvas = document.createElement("canvas");
  checkerCanvas.width = 256;
  checkerCanvas.height = 64;
  const cx = checkerCanvas.getContext("2d");
  cx.fillStyle = palette.edge;
  cx.fillRect(0, 0, 256, 64);
  cx.fillStyle = "#202a36";
  for (let x = 0; x < 16; x++) for (let y = 0; y < 4; y++) if ((x + y) % 2 === 0) cx.fillRect(x * 16, y * 16, 16, 16);
  const checker = new CanvasTexture(checkerCanvas);
  checker.colorSpace = SRGBColorSpace;
  const finish2 = r.mesh(new PlaneGeometry(width, 2.4), new MeshStandardMaterial({ map: checker, roughness: 1 }), gantry);
  finish2.rotation.x = -Math.PI / 2;
  finish2.position.y = 0.113;
  finish2.castShadow = false;
  for (const side of [-1, 1]) {
    r.box(0.5, 8.5, 0.5, metal, side * (width / 2 + 1.5), 4.25, 0, gantry, 0.12);
    r.box(1.5, 0.35, 1.5, foot, side * (width / 2 + 1.5), 0.17, 0, gantry, 0.1);
    r.box(0.08, 6, 0.08, glow, side * (width / 2 + 1.2), 4, 0.3, gantry, 0.02);
  }
  r.box(width + 3.6, 1.8, 0.8, metal, 0, 8.1, 0, gantry, 0.12);
  const sign = r.label(track.shortName, planet.name + " / INTERSTELLAR TOUR", width + 2.8, 1.8, "#20313e", planet.accent, gantry);
  sign.position.set(0, 8.1, 0.42);
  const back = sign.clone();
  back.rotation.y = Math.PI;
  back.position.z = -0.42;
  gantry.add(back);
  for (const x of [-5, -2.5, 0, 2.5, 5]) r.sphere(0.19, glow, x, 6.95, 0.25, gantry);
  for (let row = 0; row < 3; row++) {
    const p = track.at(1 - (9 + row * 7) / track.length);
    for (const side of [-1, 1]) {
      const mark = r.mesh(new PlaneGeometry(2.8, 0.13), r.material("grid-paint", palette.edge));
      mark.rotation.x = -Math.PI / 2;
      mark.rotation.z = -Math.atan2(p.tx, p.tz);
      mark.position.set(p.x + p.nx * side * width * 0.21, 0.1, p.z + p.nz * side * width * 0.21);
      mark.castShadow = false;
    }
  }
  for (const [t, title, sub] of [[0.21, planet.name, track.tagline], [0.59, "RIFF RALLY", "THE INTERSTELLAR TOUR"], [0.88, track.shortName, "TURN IT UP. TEAR IT UP."]]) {

    const p = track.at(t), g = r.group("trackside-sign");
    g.position.set(p.x - p.nx * (width / 2 + 11), 0, p.z - p.nz * (width / 2 + 11));
    g.rotation.y = Math.atan2(p.nx, p.nz);
    for (const side of [-1, 1]) r.cylinder(0.14, 0.18, 6 + track.deckHeight, metal, side * 4, (6 - track.deckHeight) / 2, 0, g, 12);
    r.label(title, sub, 11, 3.4, "#203039", planet.accent, g).position.y = 6;
  }
  buildDrivingFeatures(track, r);
  batchEnvironment(infrastructure);
  const cutaway = installSceneryCutaway(scenery);
  const atmosphere = new Atmosphere(scene, track, planet.theme, Math.random, terrainRelief);
  return { scene, sun, palette, scenery, cutaway, atmosphere, assets: { ...b.assets, ...r.assets, [atmosphere.profile.kind]: atmosphere.profile.count },
 animations: [...b.animations, ...r.animations] };
}
const hash = (x, y, z, seed) => {
  let n2 = Math.imul(x, 374761393) ^ Math.imul(y, 668265263) ^ Math.imul(z, 2147483647) ^ seed;
  n2 = Math.imul(n2 ^ n2 >>> 13, 1274126177);
  return ((n2 ^ n2 >>> 16) >>> 0) / 4294967295;
};
function noise(x, y, z, seed) {
  const ix = Math.floor(x), iy = Math.floor(y), iz = Math.floor(z);
  let u = x - ix, v = y - iy, w = z - iz;
  u = u * u * (3 - 2 * u);
  v = v * v * (3 - 2 * v);
  w = w * w * (3 - 2 * w);
  const mix = (a, b, t) => a + (b - a) * t;
  return mix(mix(mix(hash(ix, iy, iz, seed), hash(ix + 1, iy, iz, seed), u), mix(hash(ix, iy + 1, iz, seed), hash(ix + 1, iy + 1, iz, seed),
 u), v), mix(mix(hash(ix, iy, iz + 1, seed), hash(ix + 1, iy, iz + 1, seed), u), mix(hash(ix, iy + 1, iz + 1, seed), hash(ix + 1, iy + 1, iz + 1,
 seed), u), v), w);
}
function fractal(x, y, z, seed) {
  let n2 = 0, a = 0.54, f = 1;
  for (let i = 0; i < 5; i++) {
    n2 += noise(x * f, y * f, z * f, seed + i * 17) * a;
    f *= 2.05;
    a *= 0.47;
  }
  return n2;
}
function planetMaps(planet) {
  const width = 768, height = 384, pixels = new Uint8Array(width * height * 4), emission = new Uint8Array(pixels.length), bump = new Uint8Array(pixels.length),
 clouds = new Uint8Array(pixels.length), seed = PLANETS.indexOf(planet) * 7919 + 317;
  const blend = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * Math.max(0, Math.min(1, t))));
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const u = x / width * Math.PI * 2, v = y / height * Math.PI, s = Math.sin(v), px = Math.cos(u) * s, py = Math.cos(v), pz = Math.sin(u) * s,
 n2 = fractal(px * 3 + 8, py * 3 + 5, pz * 3 + 2, seed), fine = noise(px * 38, py * 38, pz * 38, seed), edge = fractal(px * 6 - 3, py * 6 + 1,
 pz * 6 - 4, seed + 41);
    let color, light = [0, 0, 0];
    if (planet.theme === "desert") {
      color = blend([93, 45, 30], [229, 166, 96], n2 * 1.25);
      color = blend(color, [245, 205, 145], Math.max(0, n2 - 0.5) * 2);
      if (Math.abs(edge - 0.5) < 0.018) color = blend(color, [128, 62, 39], 0.4);
    }
    if (planet.theme === "ice") {
      const ice = n2 + Math.abs(py) * 0.27 > 0.53;
      color = ice ? blend([76, 158, 189], [229, 245, 250], n2 + Math.abs(py) * 0.6) : blend([19, 49, 88], [50, 112, 150], n2);
      if (ice && Math.abs(edge - 0.51) < 0.012) color = [116, 193, 219];
    }
    if (planet.theme === "jungle") {
      const land = n2 > 0.47;
      color = land ? blend([21, 63, 51], [109, 142, 76], (n2 - 0.43) * 3) : blend([9, 33, 51], [24, 93, 98], n2 * 1.4);
      if (land && fine > 0.7 && edge > 0.45) {
        light = [50, 148, 111];
        color = blend(color, [84, 182, 133], 0.5);
      }
      if (n2 > 0.57 && fine < 0.29) light = [116, 49, 136];
    }
    if (planet.theme === "lava") {
      const fire = Math.abs(edge - 0.48) < 0.022 || n2 < 0.35;
      color = fire ? blend([128, 29, 16], [249, 128, 30], fine) : blend([20, 23, 31], [79, 56, 53], n2);
      if (fire) light = blend([191, 38, 6], [255, 168, 36], fine);
    }
    if (planet.theme === "city") {
      const land = n2 > 0.46;
      color = land ? blend([23, 40, 64], [52, 68, 99], n2) : [12, 28, 54];
      const street = (x % 9 === 0 || y % 8 === 0) && fine > 0.43;
      if (land && (street || fine > 0.74)) {
        light = fine > 0.65 ? [124, 193, 235] : [231, 133, 181];
        color = blend(color, light, 0.22);
      }
    }
    if (planet.theme === "digital") {
      const gx = x % 48, gy = y % 32, tile = hash(Math.floor(x / 48), Math.floor(y / 32), 0, seed), grid = gx < 2 || gy < 2;
      const trace = gx === 12 && gy < 23 || gy === 22 && gx >= 12 && gx < 37, node = gx >= 33 && gx <= 38 && gy >= 19 && gy <= 24;
      color = blend([4, 12, 26], [19, 41, 58], tile);
      if (grid || trace || node) {
        light = tile > 0.76 ? [159, 89, 255] : [43, 238, 224];
        color = blend(color, light, node ? 0.85 : 0.4);
      }
    }
    const offset = (y * width + x) * 4;
    pixels.set([...color, 255], offset);
    emission.set([...light, 255], offset);
    const heightValue = Math.round(n2 * 255);
    bump.set([heightValue, heightValue, heightValue, 255], offset);
    const cloud = fractal(px * 5 + 2, py * 5 + 7, pz * 5 + 11, seed + 120);
    const alpha = planet.theme === "digital" ? 0 : Math.max(0, cloud - 0.56) * (planet.theme === "lava" ? 400 : 600);
    clouds.set([planet.theme === "lava" ? 165 : 211, planet.theme === "lava" ? 144 : 231, planet.theme === "lava" ? 151 : 244, Math.min(150,
 alpha)], offset);
  }
  const texture2 = (data, srgb = true) => {
    const t = new DataTexture(data, width, height, RGBAFormat);
    t.colorSpace = srgb ? SRGBColorSpace : NoColorSpace;
    t.wrapS = RepeatWrapping;
    t.magFilter = LinearFilter;
    t.minFilter = LinearMipmapLinearFilter;
    t.generateMipmaps = true;
    t.needsUpdate = true;
    return t;
  };
  return { map: texture2(pixels), emissiveMap: texture2(emission), bumpMap: texture2(bump, false), cloudMap: texture2(clouds) };
}
class TourScene {
  constructor() {
    this.scene = new Scene();
    this.scene.background = new Color("#07111f");
    this.camera = new OrthographicCamera(-15, 15, 9, -9, 0.1, 150);
    this.camera.position.set(0, 0, 24);
    this.camera.lookAt(0, 0, 0);
    this.planets = /* @__PURE__ */ new Map();
    this.active = null;
    this.scene.add(new HemisphereLight("#a8c8f4", "#10203e", 0.75));
    const sun = new DirectionalLight("#ffe5d2", 3);
    sun.position.set(-8, 5, 8);
    this.scene.add(sun);
    const rim = new DirectionalLight("#72aafa", 0.85);
    rim.position.set(5, -2, -3);
    this.scene.add(rim);
    const random = randomSource(98135), positions = [], colors = [];
    for (let i = 0; i < 1250; i++) {
      positions.push((random() - 0.5) * 75, (random() - 0.5) * 50, -25 - random() * 35);
      const c = new Color().setHSL(0.54 + random() * 0.17, 0.15 + random() * 0.4, 0.4 + random() * 0.5);
      colors.push(c.r, c.g, c.b);
    }
    const g = new BufferGeometry();
    g.setAttribute("position", new Float32BufferAttribute(positions, 3));
    g.setAttribute("color", new Float32BufferAttribute(colors, 3));
    this.stars = new Points(g, new PointsMaterial({ size: 0.035, vertexColors: true, transparent: true, opacity: 0.65, depthWrite: false }));
    this.scene.add(this.stars);
    this.select("aurelia");
  }
  select(id2) {
    if (this.active?.userData.id === id2) return;
    if (this.active) this.active.visible = false;
    if (!this.planets.has(id2)) {
      const planet = getPlanet(id2), maps = planetMaps(planet), g = new Group();
      g.userData.id = id2;
      g.rotation.z = -0.16;
      const globe = new Mesh(new SphereGeometry(4, 96, 64), new MeshStandardMaterial({ map: maps.map, bumpMap: maps.bumpMap, bumpScale: planet.theme === "ice" ? 0.055 : 0.09,
 emissiveMap: maps.emissiveMap, emissive: "#ffffff", emissiveIntensity: planet.theme === "lava" ? 1.1 : 0.6, roughness: 0.86, metalness: 0.03 }));
      globe.rotation.y = 0.4;
      g.add(globe);
      g.userData.globe = globe;
      const clouds = new Mesh(new SphereGeometry(4.045, 80, 48), new MeshStandardMaterial({ map: maps.cloudMap, transparent: true, opacity: 0.62,
 depthWrite: false, roughness: 1 }));
      g.add(clouds);
      g.userData.clouds = clouds;
      const atmosphere = new Mesh(new SphereGeometry(4.14, 64, 48), new ShaderMaterial({
        uniforms: { color: { value: new Color(planet.accent) } },
        transparent: true,
        side: BackSide,
        depthWrite: false,
        blending: AdditiveBlending,
        vertexShader: `varying vec3 n;varying vec3 v;void main(){vec4 p=modelViewMatrix*vec4(position,1.0);n=normalize(normalMatrix*normal);v=normalize(-p.xyz);gl_Position=projectionMatrix*p;}`,
        fragmentShader: `uniform vec3 color;varying vec3 n;varying vec3 v;void main(){float glow=pow(1.0-abs(dot(normalize(n),normalize(v))),3.6);gl_FragColor=vec4(color,glow*.38);}`
      }));
      g.add(atmosphere);
      if (["ice", "city"].includes(planet.theme)) {
        const ringMap = new DataTexture(new Uint8Array([130, 185, 214, 30, 190, 208, 225, 105, 123, 178, 206, 25, 220, 233, 246, 130, 91, 141,
 199, 45, 148, 194, 214, 85, 0, 0, 0, 0, 166, 211, 237, 60]), 8, 1, RGBAFormat);
        ringMap.needsUpdate = true;
        ringMap.colorSpace = SRGBColorSpace;
        const ring2 = new Mesh(new RingGeometry(4.8, 6.4, 180), new MeshBasicMaterial({ color: planet.accent, map: ringMap, transparent: true,
 opacity: 0.4, side: DoubleSide, depthWrite: false }));
        const uv = ring2.geometry.attributes.uv, pos = ring2.geometry.attributes.position;
        for (let i = 0; i < pos.count; i++) uv.setXY(i, (Math.hypot(pos.getX(i), pos.getY(i)) - 4.8) / 1.6, 0.5);
        ring2.rotation.x = 1.2;
        ring2.rotation.y = 0.23;
        ring2.rotation.z = 0.35;
        g.add(ring2);
      }
      if (planet.theme === "digital") {
        globe.material.bumpScale = 0;
        globe.material.metalness = 0.5;
        globe.material.roughness = 0.32;
        globe.material.emissiveIntensity = 1.25;
        const shell = new LineSegments(new WireframeGeometry(new IcosahedronGeometry(4.27, 1)), new LineBasicMaterial({ color: planet.accent,
 transparent: true, opacity: 0.23 }));
        globe.add(shell);
        for (const [radius, tilt, color] of [[5.1, 1.18, planet.accent], [5.7, 0.73, planet.secondary]]) {
          const ring2 = new Mesh(new TorusGeometry(radius, 0.035, 6, 128), new MeshBasicMaterial({ color }));
          ring2.rotation.set(tilt, 0.25, 0.2);
          g.add(ring2);
          for (let i = 0; i < 16; i++) {
            const node = new Mesh(new BoxGeometry(0.1, 0.22, 0.1), new MeshBasicMaterial({ color }));
            node.position.set(Math.cos(i * Math.PI / 8) * radius, Math.sin(i * Math.PI / 8) * radius, 0);
            ring2.add(node);
          }
        }
      }
      for (const [radius, angle, opacity] of [[5.7, 0.92, 0.13], [7, 1.16, 0.07]]) {
        const ring2 = new Mesh(new TorusGeometry(radius, 7e-3, 4, 160), new MeshBasicMaterial({ color: planet.accent, transparent: true, opacity }));
        ring2.rotation.x = angle;
        ring2.rotation.y = 0.18;
        g.add(ring2);
      }
      this.scene.add(g);
      this.planets.set(id2, g);
    }
    this.active = this.planets.get(id2);
    this.active.visible = true;
  }
  update(time2, width, height) {
    const mobile = width < 700, size = mobile ? 26 : 22, aspect = width / height;
    Object.assign(this.camera, { left: -size * aspect / 2, right: size * aspect / 2, top: size / 2, bottom: -size / 2 });
    this.camera.setViewOffset(width, height, mobile ? 0 : width * 0.245, mobile ? height * 0.05 : height * 0.105, width, height);
    this.camera.updateProjectionMatrix();
    this.active.userData.globe.rotation.y = 0.4 + time2 * 0.035;
    this.active.userData.clouds.rotation.y = 0.45 + time2 * 0.041;
    this.stars.rotation.z = Math.sin(time2 * 8e-3) * 0.02;
  }
}
const _camera = new OrthographicCamera(-1, 1, 1, -1, 0, 1);
class FullscreenTriangleGeometry extends BufferGeometry {
  constructor() {
    super();
    this.setAttribute("position", new Float32BufferAttribute([-1, 3, 0, -1, -1, 0, 3, -1, 0], 3));
    this.setAttribute("uv", new Float32BufferAttribute([0, 2, 0, 0, 2, 0], 2));
  }
}
const _geometry = new FullscreenTriangleGeometry();
class FullScreenQuad {
  /**
   * Constructs a new full screen quad.
   *
   * @param {?Material} material - The material to render te full screen quad with.
   */
  constructor(material) {
    this._mesh = new Mesh(_geometry, material);
  }
  /**
   * Frees the GPU-related resources allocated by this instance. Call this
   * method whenever the instance is no longer used in your app.
   */
  dispose() {
    this._mesh.geometry.dispose();
  }
  /**
   * Renders the full screen quad.
   *
   * @param {WebGLRenderer} renderer - The renderer.
   */
  render(renderer) {
    renderer.render(this._mesh, _camera);
  }
  /**
   * The quad's material.
   *
   * @type {?Material}
   */
  get material() {
    return this._mesh.material;
  }
  set material(value) {
    this._mesh.material = value;
  }
}
const OutputShader = {
  uniforms: {
    "tDiffuse": { value: null },
    "toneMappingExposure": { value: 1 }
  },
  vertexShader: (
    /* glsl */
    `
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`
  ),
  fragmentShader: (
    /* glsl */
    `

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`
  )
};
const antialiasShader = `
  uniform vec2 sceneStep;
  uniform float antialias;
  vec4 smoothScene(vec2 uv) {
    vec4 center=texture2D(tDiffuse,uv);
    if(antialias<.5)return center;
    vec3 nw=texture2D(tDiffuse,uv+vec2(-1.,-1.)*sceneStep).rgb;
    vec3 ne=texture2D(tDiffuse,uv+vec2(1.,-1.)*sceneStep).rgb;
    vec3 sw=texture2D(tDiffuse,uv+vec2(-1.,1.)*sceneStep).rgb;
    vec3 se=texture2D(tDiffuse,uv+vec2(1.,1.)*sceneStep).rgb;
    vec3 weights=vec3(.299,.587,.114);
    float a=dot(nw,weights),b=dot(ne,weights),c=dot(sw,weights),d=dot(se,weights),m=dot(center.rgb,weights);
    float low=min(m,min(min(a,b),min(c,d))),high=max(m,max(max(a,b),max(c,d)));
    if(high-low<max(.025,high*.16))return center;
    vec2 direction=vec2(-((a+b)-(c+d)),(a+c)-(b+d));
    float reduce=max((a+b+c+d)*.03125,.0078125);
    direction=clamp(direction/(min(abs(direction.x),abs(direction.y))+reduce),vec2(-6.),vec2(6.))*sceneStep;
    vec3 nearColor=(texture2D(tDiffuse,uv-direction/6.).rgb+texture2D(tDiffuse,uv+direction/6.).rgb)*.5;
    vec3 wideColor=nearColor*.5+(texture2D(tDiffuse,uv-direction*.5).rgb+texture2D(tDiffuse,uv+direction*.5).rgb)*.25;
    float l=dot(wideColor,weights);
    return vec4(l<low||l>high?nearColor:wideColor,center.a);
  }
`;
class Presentation {
  constructor(renderer) {
    this.renderer = renderer;
    this.sceneTarget = new WebGLRenderTarget(1, 1, { type: HalfFloatType });
    this.brightTarget = new WebGLRenderTarget(1, 1, { type: HalfFloatType, depthBuffer: false });
    this.blurTarget = this.brightTarget.clone();
    const vertexShader = "varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}";
    this.extract = new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { source: { value: null } }, vertexShader, fragmentShader: `varying vec2 vUv;uniform sampler2D source;void main(){vec3 c=texture2D(source,vUv).rgb;float l=max(max(c.r,c.g),c.b);gl_FragColor=vec4(c*smoothstep(1.1,2.1,l),1.);}` });
    this.blur = new ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: { source: { value: null }, stepSize: { value: new Vector2() } },
 vertexShader, fragmentShader: `varying vec2 vUv;uniform sampler2D source;uniform vec2 stepSize;void main(){vec3 c=texture2D(source,vUv).rgb*.227027;c+=(texture2D(source,vUv+stepSize*1.384615).rgb+texture2D(source,vUv-stepSize*1.384615).rgb)*.316216;c+=(texture2D(source,vUv+stepSize*3.230769).rgb+texture2D(source,vUv-stepSize*3.230769).rgb)*.070270;gl_FragColor=vec4(c,1.);}` });
    this.output = new RawShaderMaterial({
      depthTest: false,
      depthWrite: false,
      defines: { ACES_FILMIC_TONE_MAPPING: "", SRGB_TRANSFER: "" },
      uniforms: { ...UniformsUtils.clone(OutputShader.uniforms), bloom: { value: null }, bloomStep: { value: new Vector2() }, strength: { value: 0.12 },
 sceneStep: { value: new Vector2() }, antialias: { value: 1 } },
      vertexShader: OutputShader.vertexShader,
      fragmentShader: OutputShader.fragmentShader.replace("uniform sampler2D tDiffuse;", "uniform sampler2D tDiffuse;uniform sampler2D bloom;uniform vec2 bloomStep;uniform float strength;\n" + antialiasShader).replace("gl_FragColor = texture2D( tDiffuse, vUv );",
 `gl_FragColor=smoothScene(vUv);
        vec3 glow=texture2D(bloom,vUv).rgb*.227027;
        glow+=(texture2D(bloom,vUv+bloomStep*1.384615).rgb+texture2D(bloom,vUv-bloomStep*1.384615).rgb)*.316216;
        glow+=(texture2D(bloom,vUv+bloomStep*3.230769).rgb+texture2D(bloom,vUv-bloomStep*3.230769).rgb)*.070270;
        gl_FragColor.rgb+=glow*strength;`)
    });
    this.quad = new FullScreenQuad(this.output);
    this.width = 0;
    this.height = 0;
  }
  render(scene, camera, { width = this.renderer.domElement.width, height = this.renderer.domElement.height, target = null, strength = 0.12 } = {
}) {
    const r = this.renderer, previous = r.getRenderTarget();
    const sceneTarget = target ? this.captureTarget ||= new WebGLRenderTarget(1, 1, { type: HalfFloatType, samples: 4 }) : this.sceneTarget;
    sceneTarget.setSize(width, height);
    if (width !== this.width || height !== this.height) {
      this.width = width;
      this.height = height;
      this.sceneTarget.setSize(width, height);
      const w = Math.max(1, Math.ceil(width / 4)), h = Math.max(1, Math.ceil(height / 4));
      this.brightTarget.setSize(w, h);
      this.blurTarget.setSize(w, h);
      this.blur.uniforms.stepSize.value.set(1 / w, 0);
      this.output.uniforms.bloomStep.value.set(0, 1 / h);
    }
    try {
      r.setRenderTarget(sceneTarget);
      r.render(scene, camera);
      this.extract.uniforms.source.value = sceneTarget.texture;
      this.quad.material = this.extract;
      r.setRenderTarget(this.brightTarget);
      this.quad.render(r);
      this.blur.uniforms.source.value = this.brightTarget.texture;
      this.quad.material = this.blur;
      r.setRenderTarget(this.blurTarget);
      this.quad.render(r);
      this.output.uniforms.tDiffuse.value = sceneTarget.texture;
      this.output.uniforms.bloom.value = this.blurTarget.texture;
      this.output.uniforms.strength.value = strength;
      this.output.uniforms.toneMappingExposure.value = r.toneMappingExposure;
      this.output.uniforms.sceneStep.value.set(1 / width, 1 / height);
      this.output.uniforms.antialias.value = target ? 0 : 1;
      this.quad.material = this.output;
      r.setRenderTarget(target);
      this.quad.render(r);
    } finally {
      r.setRenderTarget(previous);
    }
  }
  dispose() {
    for (const t of [this.sceneTarget, this.brightTarget, this.blurTarget, this.captureTarget]) t?.dispose();
    for (const m of [this.extract, this.blur, this.output]) m.dispose();
    this.quad.dispose();
  }
}
class RenderQuality {
  constructor() {
    this.scale = 1;
    this.samples = [];
    this.windowTime = 0;
    this.goodTime = 0;
    this.cooldown = 3;
  }
  pixelRatio(width, height, deviceRatio = 1) {
    return Math.min(deviceRatio, 1.5, Math.sqrt(16e5 / Math.max(1, width * height))) * this.scale;
  }
  sample(seconds, active = true) {
    if (!active || !Number.isFinite(seconds) || seconds <= 0 || seconds > 1) {
      this.resetWindow();
      this.cooldown = 2;
      return false;
    }
    if (this.cooldown > 0) {
      this.cooldown -= seconds;
      return false;
    }
    this.samples.push(seconds);
    this.windowTime += seconds;
    if (this.windowTime < 1.5 || this.samples.length < 20) return false;
    const sorted = this.samples.slice().sort((a, b) => a - b);
    const median = sorted[Math.floor(sorted.length / 2)];
    const old = this.scale;
    if (median > 0.0205) {
      this.scale = Math.max(0.65, Math.round((this.scale - 0.1) * 100) / 100);
      this.goodTime = 0;
    } else if (median < 0.0175) {
      this.goodTime += this.windowTime;
      if (this.goodTime > 12) {
        this.scale = Math.min(1, this.scale + 0.05);
        this.goodTime = 0;
      }
    } else this.goodTime = 0;
    this.resetWindow();
    if (old !== this.scale) this.cooldown = 3;
    return old !== this.scale;
  }
  resetWindow() {
    this.samples.length = 0;
    this.windowTime = 0;
  }
}
class CheckpointArch {
  constructor(scene, rules) {
    this.rules = rules;
    this.root = new Group();
    this.root.name = "Next sprint checkpoint";
    scene.add(this.root);
    this.geometry = /* @__PURE__ */ new Set();
    this.materials = [];
    const material = (options) => {
      const m = new MeshBasicMaterial(options);
      this.materials.push(m);
      return m;
    };
    const mesh = (geometry2, mat) => {
      this.geometry.add(geometry2);
      const m = new Mesh(geometry2, mat);
      this.root.add(m);
      return m;
    };
    this.light = material({ color: "#8af5df" });
    const dark = material({ color: "#253d48" }), white = material({ color: "#effbea" }), width = rules.race.track.width;
    const pole = new CylinderGeometry(0.22, 0.32, 8, 8), foot = new CylinderGeometry(0.75, 0.9, 0.3, 12);
    for (const side of [-1, 1]) {
      mesh(pole, this.light).position.set(side * (width / 2 + 0.5), 4, 0);
      mesh(foot, dark).position.set(side * (width / 2 + 0.5), 0.2, 0);
    }
    mesh(new BoxGeometry(width + 1.4, 0.3, 0.35), this.light).position.y = 8;
    const stripe = new BoxGeometry(width / 20, 0.04, 0.7);
    for (let i = 0; i < 20; i++) mesh(stripe, i % 2 ? this.light : white).position.set((i - 9.5) * width / 20, 0.2, 0);
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 96;
    this.canvas = canvas;
    this.texture = new CanvasTexture(canvas);
    this.texture.colorSpace = SRGBColorSpace;
    this.labelMaterial = new SpriteMaterial({ map: this.texture, depthWrite: false });
    const label = new Sprite(this.labelMaterial);
    label.position.y = 9.5;
    label.scale.set(11, 2.06, 1);
    this.root.add(label);
    this.place();
  }
  place() {
    const { race: race2, gates } = this.rules;
    if (gates >= 8) {
      this.root.visible = false;
      return;
    }
    const p = race2.track.at((gates + 1) / 4);
    this.root.position.set(p.x, 0, p.z);
    this.root.rotation.y = Math.atan2(p.tx, p.tz);
    const final = gates === 7, color = final ? "#ffd481" : "#8af5df";
    this.light.color.set(color);
    const ctx = this.canvas.getContext("2d");
    ctx.clearRect(0, 0, 512, 96);
    ctx.fillStyle = "#122b35";
    ctx.beginPath();
    ctx.roundRect(1, 1, 510, 94, 12);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.font = '700 38px "Barlow Condensed", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(final ? "FINISH · KEEP IT FLAT" : `CHECKPOINT ${gates + 1} / 8`, 256, 48);
    this.texture.needsUpdate = true;
  }
  dispose() {
    this.root.removeFromParent();
    for (const g of this.geometry) g.dispose();
    for (const m of this.materials) m.dispose();
    this.texture.dispose();
    this.labelMaterial.dispose();
  }
}
const V = Vector3;
const mats = {};
function cylinder(r1, r2, h, mat, segments = 8) {
  const m = new Mesh(new CylinderGeometry(r1, r2, h, segments), mat);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}
function createCar(color = 16737074, number = "01", vehicleId = "hellcat", racing = false) {
  return createVehicle(vehicleId, color, number, racing);
}
class World {
  constructor(container, initialTrack = "redrock") {
    this.quality = new RenderQuality();
    this.renderer = new WebGLRenderer({ antialias: false, powerPreference: "high-performance" });
    this.renderer.setPixelRatio(this.quality.pixelRatio(innerWidth, innerHeight, window.devicePixelRatio));
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFSoftShadowMap;
    this.renderer.outputColorSpace = SRGBColorSpace;
    this.renderer.toneMapping = ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.08;
    this.renderer.info.autoReset = false;
    this.presentation = new Presentation(this.renderer);
    const pmrem = new PMREMGenerator(this.renderer), room = new RoomEnvironment();
    this.environmentTarget = pmrem.fromScene(room, 0.055);
    this.environment = this.environmentTarget.texture;
    room.dispose();
    pmrem.dispose();
    container.appendChild(this.renderer.domElement);
    this.camera = new OrthographicCamera(-100, 100, 70, -70, 0.1, 650);
    this.camera.position.set(110, 150, 150);
    this.camera.lookAt(0, 0, 0);
    this.raceCameraOffset = new V(1, Math.sqrt(2 / 3), 1).normalize().multiplyScalar(210);
    this.target = new V(0, 0, 0);
    this.drivingLead = new V();
    this.cameraSize = 141;
    this.firstFrame = true;
    this.shake = 0;
    this.mode = "home";
    this.particles = [];
    this.pickupMeshes = [];
    this.cars = [];
    this.makeGarage();
    this.loadCircuit(initialTrack);
    this.resize();
    window.addEventListener("resize", () => this.resize());
  }
  loadCircuit(id2) {
    if (this.track?.id === id2) return false;
    this.mayhemArt?.dispose();
    if (this.scene) {
      this.clearCars();
      disposeScene(this.scene, /* @__PURE__ */ new Set([this.environment]));
    }
    this.track = createTrack(id2);
    const built = buildCircuitScene(this.track, this.environment);
    this.scene = built.scene;
    this.scenery = built.scenery;
    this.palette = built.palette;
    this.assets = built.assets;
    this.animations = built.animations;
    this.cutaway = built.cutaway;
    this.atmosphere = built.atmosphere;
    this.sun = built.sun;
    this.shadowRadius = 0;
    this.raceGroup = new Group();
    this.scene.add(this.raceGroup);
    this.cars = [];
    this.pickupMeshes = [];
    this.makePickups();
    this.effects = new RaceParticles(this.scene);
    this.effects.groups[0].material.uniforms.tint.value.set(this.palette.dust);
    this.particles = this.effects.items;
    this.skids = this.makeSkids();
    this.firstFrame = true;
    this.cameraSize = 141;
    return true;
  }
  showPlanet(id2) {
    if (!this.atlas) this.atlas = new TourScene();
    this.atlas.select(id2);
  }
  createMayhem(system) {
    this.mayhemArt = new MayhemArt(this.scene, system);
    return this.mayhemArt;
  }
  resize() {
    this.renderer.setPixelRatio(this.quality.pixelRatio(innerWidth, innerHeight, window.devicePixelRatio));
    this.renderer.setSize(innerWidth, innerHeight);
    this.updateProjection();
  }
  sampleFrame(seconds, active) {
    if (this.quality.sample(seconds, active)) this.resize();
  }
  updateProjection() {
    const aspect = innerWidth / innerHeight;
    const size = this.cameraSize;
    this.camera.left = -size * aspect / 2;
    this.camera.right = size * aspect / 2;
    this.camera.top = size / 2;
    this.camera.bottom = -size / 2;
    this.camera.updateProjectionMatrix();
  }
  makePickups() {
    const colors = { rocket: "#ff965b", repair: "#94de93", nitro: "#61e3e5" };
    for (const { t, type, lane } of this.track.supplies) {
      const p = this.track.at(t), g = supplyBeacon(type, colors[type]);
      g.position.set(p.x + p.nx * lane, 1.6, p.z + p.nz * lane);
      g.userData = { type, t, cooldown: 0, baseY: 1.6 };
      this.scene.add(g);
      this.pickupMeshes.push(g);
    }
  }
  makeGarage() {
    this.garageScene = new Scene();
    this.garageScene.background = new Color("#101820");
    this.garageScene.fog = new Fog("#101820", 18, 65);
    this.garageScene.environment = this.environment;
    this.garageScene.environmentIntensity = 0.8;
    this.garageScene.add(new HemisphereLight("#cddfeb", "#172737", 0.65));
    const key = new DirectionalLight("#f5f4ef", 3.1);
    key.position.set(-3, 8, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.camera.left = -8;
    key.shadow.camera.right = 8;
    key.shadow.camera.top = 8;
    key.shadow.camera.bottom = -8;
    key.shadow.camera.near = 0.1;
    key.shadow.camera.far = 35;
    key.shadow.normalBias = 0.025;
    key.shadow.bias = -15e-5;
    key.shadow.radius = 3;
    this.garageScene.add(key);
    const fill = new DirectionalLight("#97c6f1", 1.35);
    fill.position.set(7, 4, 2);
    this.garageScene.add(fill);
    const rim = new DirectionalLight("#ff8e55", 2.2);
    rim.position.set(-5, 4, -7);
    this.garageScene.add(rim);
    const floor = new Mesh(new PlaneGeometry(100, 100), new MeshBasicMaterial({ color: "#101c26" }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -0.1;
    floor.receiveShadow = true;
    this.garageScene.add(floor);
    const disc = cylinder(4.4, 4.5, 0.25, new MeshStandardMaterial({ color: "#243744", roughness: 0.45, metalness: 0.67, envMap: this.environment,
 envMapIntensity: 0.08 }), 128);
    disc.position.y = 0.04;
    disc.receiveShadow = true;
    this.garageScene.add(disc);
    const surface = cylinder(4.32, 4.32, 0.025, new MeshStandardMaterial({ color: "#152833", roughness: 0.64, metalness: 0.3, envMap: this.environment,
 envMapIntensity: 0.06 }), 128);
    surface.position.y = 0.18;
    surface.receiveShadow = true;
    this.garageScene.add(surface);
    for (const [r, y, col, opacity] of [[4.38, 0.16, "#ff8955", 1], [4.49, -0.035, "#73d4f1", 0.45], [3.84, 0.2, "#697985", 0.3]]) {
      const ring2 = new Mesh(new TorusGeometry(r, 0.012, 6, 128), new MeshBasicMaterial({ color: col, transparent: true, opacity }));
      ring2.rotation.x = -Math.PI / 2;
      ring2.position.y = y;
      this.garageScene.add(ring2);
    }
    const ticks = new InstancedMesh(new PlaneGeometry(0.018, 0.1), new MeshBasicMaterial({ color: "#7a8f9a", transparent: true, opacity: 0.6 }),
 72), dummy = new Object3D();
    for (let i = 0; i < 72; i++) {
      const angle = i / 72 * Math.PI * 2;
      dummy.position.set(Math.sin(angle) * 4.1, 0.205, Math.cos(angle) * 4.1);
      dummy.rotation.set(-Math.PI / 2, 0, -angle);
      dummy.updateMatrix();
      ticks.setMatrixAt(i, dummy.matrix);
    }
    this.garageScene.add(ticks);
    this.garageCar = createCar();
    this.garageCar.position.y = 0.215;
    this.garageScene.add(this.garageCar);
    this.showroomAngle = -0.15;
    this.showroomIdle = 0;
    this.garageCamera = new OrthographicCamera(-13, 13, 9, -9, 0.1, 120);
    this.garageCamera.position.set(10, 6.3, 13);
    this.garageCamera.lookAt(0, 1.1, 0);
  }
  renderVehiclePortrait(id2, color, livery = "stock", look = null) {
    const scene = new Scene();
    scene.background = new Color("#15232d");
    scene.environment = this.environment;
    scene.environmentIntensity = 1.15;
    scene.add(new HemisphereLight("#deefff", "#28343c", 0.7));
    for (const [col, intensity, pos] of [["#fff4df", 3, [-3, 7, 7]], ["#78b9f0", 1.8, [6, 4, 0]], ["#ff9259", 2.7, [-5, 3, -6]]]) {
      const l = new DirectionalLight(col, intensity);
      l.position.set(...pos);
      scene.add(l);
    }
    const car = createCar(color, livery === "stock" ? "01" : "★", id2);
    if (look) applyCustomLook(car, look, livery);
    else if (livery !== "stock") applyLivery(car, livery);
    car.rotation.y = -0.16;
    scene.add(car);
    const floor = new Mesh(new PlaneGeometry(80, 80), new MeshBasicMaterial({ color: "#15232d" }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -5e-3;
    scene.add(floor);
    const size = id2 === "wartruck" ? 4.65 : 4.2;
    const camera = new OrthographicCamera(-size, size, size / 1.6, -size / 1.6, 0.1, 80);
    camera.position.set(8, 5.1, 11);
    camera.lookAt(0, id2 === "wartruck" ? 1.65 : id2 === "monster" || id2 === "buggy" ? 1.4 : 1.05, 0);
    const shadow = new Mesh(new PlaneGeometry(12, 12), new ShadowMaterial({ opacity: 0.26 }));
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 3e-3;
    shadow.receiveShadow = true;
    scene.add(shadow);
    const key = scene.children.find((o) => o.isDirectionalLight);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 0.1, far: 30 });
    key.shadow.normalBias = 0.02;
    key.shadow.bias = -2e-4;
    try {
      return this.captureScene(scene, camera, 960, 600, 0.085, 2);
    } finally {
      this.disposeCar(car);
      floor.geometry.dispose();
      floor.material.dispose();
      shadow.geometry.dispose();
      shadow.material.dispose();
      key.shadow.map?.dispose();
    }
  }
  captureScene(scene, camera, width, height, strength = 0.12, supersample = 1) {
    const rw = width * supersample, rh = height * supersample, target = new WebGLRenderTarget(rw, rh, { depthBuffer: false });
    try {
      this.presentation.render(scene, camera, { width: rw, height: rh, target, strength });
      const pixels = new Uint8Array(rw * rh * 4);
      this.renderer.readRenderTargetPixels(target, 0, 0, rw, rh, pixels);
      const source = document.createElement("canvas");
      source.width = rw;
      source.height = rh;
      const ctx = source.getContext("2d"), data = ctx.createImageData(rw, rh);
      for (let y = 0; y < rh; y++) data.data.set(pixels.subarray((rh - y - 1) * rw * 4, (rh - y) * rw * 4), y * rw * 4);
      ctx.putImageData(data, 0, 0);
      if (supersample === 1) return source.toDataURL("image/webp", 0.94);
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const out = canvas.getContext("2d");
      out.imageSmoothingQuality = "high";
      out.drawImage(source, 0, 0, width, height);
      return canvas.toDataURL("image/webp", 0.94);
    } finally {
      target.dispose();
    }
  }
  renderCircuitPortrait() {
    const b = this.track.bounds, size = Math.max(b.depth * 1.25, b.width * 0.65) + 25, aspect = 1.6, camera = new OrthographicCamera(-size * aspect / 2,
 size * aspect / 2, size / 2, -size / 2, 0.1, 650);
    const target = new V(b.centerX, 0, b.centerZ);
    camera.position.copy(target).add(new V(100, 142, 116).normalize().multiplyScalar(210));
    camera.lookAt(target);
    for (const animate of this.animations) animate(12);
    this.atmosphere.update(12, target, size, aspect);
    return this.captureScene(this.scene, camera, 1024, 640, this.palette.glow);
  }
  renderPlanetPortrait(id2) {
    this.showPlanet(id2);
    this.atlas.update(10, 640, 640);
    const camera = new OrthographicCamera(-7.1, 7.1, 7.1, -7.1, 0.1, 150);
    camera.position.set(0, 0, 24);
    camera.lookAt(0, 0, 0);
    return this.captureScene(this.atlas.scene, camera, 512, 512);
  }
  makeSkids() {
    const mesh = new InstancedMesh(new PlaneGeometry(0.34, 1.2), new MeshBasicMaterial({ color: "#111b1d", transparent: true, opacity: 0.2, depthWrite: false }),
 900);
    const dummy = new Object3D();
    dummy.scale.set(0, 0, 0);
    dummy.updateMatrix();
    for (let i = 0; i < 900; i++) mesh.setMatrixAt(i, dummy.matrix);
    mesh.instanceMatrix.setUsage(DynamicDrawUsage);
    this.scene.add(mesh);
    return { mesh, index: 0, dummy };
  }
  skid(car) {
    const { mesh, dummy } = this.skids;
    for (const side of [-1, 1]) {
      dummy.position.set(car.x + Math.cos(car.angle) * side * 1.1, 0.13, car.z - Math.sin(car.angle) * side * 1.1);
      dummy.rotation.set(-Math.PI / 2, 0, -car.angle);
      dummy.scale.set(1, 1, 1);
      dummy.updateMatrix();
      mesh.setMatrixAt(this.skids.index++ % 900, dummy.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  addCar(color, number, vehicleId = "hellcat") {
    const mesh = createCar(color, number, vehicleId, true);
    mesh.userData.headlightBeam.opacity = this.palette.headlights || 0;
    addWake(mesh);
    this.raceGroup.add(mesh);
    this.cars.push(mesh);
    return mesh;
  }
  createGhost(entry) {
    return createGhostCar(this, entry);
  }
  setCustomLook(car, look, livery) {
    applyCustomLook(car, look, livery);
  }
  setCosmetic(car, id2) {
    applyCosmetic(car, id2);
  }
  createFormatMarkers(rules) {
    return new CheckpointArch(this.scene, rules);
  }
  setLivery(car, id2) {
    applyLivery(car, id2);
  }
  disposeCar(car) {
    if (car.userData.disposed) return;
    car.userData.disposed = true;
    const cached = new Set(Object.values(mats)), geometries = /* @__PURE__ */ new Set(), materials = /* @__PURE__ */ new Set(), textures = /* @__PURE__ */ new Set();
    car.traverse((obj) => {
      if (obj.isMesh) {
        geometries.add(obj.geometry);
        if (!cached.has(obj.material)) {
          materials.add(obj.material);
          if (obj.material.map) textures.add(obj.material.map);
        }
      }
    });
    geometries.forEach((g) => g.dispose());
    materials.forEach((m) => m.dispose());
    textures.forEach((t) => t.dispose());
    car.removeFromParent();
  }
  clearCars() {
    for (const car of this.cars) this.disposeCar(car);
    this.cars = [];
  }
  previewVehicle(id2, color) {
    if (this.garageCar.userData.vehicleId === id2) {
      this.garageCar.userData.paint.color.set(color);
      return;
    }
    const rotation = this.garageCar.rotation.y;
    this.disposeCar(this.garageCar);
    this.garageCar = createCar(color, "01", id2);
    this.garageCar.position.y = 0.215;
    this.garageCar.rotation.y = rotation;
    this.garageScene.add(this.garageCar);
  }
  burst(x, z, count2 = 12, type = 0, power = 1, height = 0) {
    this.effects.burst(x, z, count2, type, power, height);
  }
  updateParticles(dt) {
    this.effects.update(dt, this.renderer.domElement.height / this.cameraSize);
  }
  setMode(mode) {
    this.mode = mode;
  }
  raceViewSize(speed = 0) {
    return (innerWidth < 700 ? 43 : 36) + MathUtils.clamp((Math.abs(speed) - 18) * 0.1, 0, 3);
  }
  updateSun(player) {
    const close2 = this.mode === "race" && player, radius = close2 ? 49 : Math.max(155, this.track.bounds.width * 0.65, this.track.bounds.depth * 0.75);
    if (radius !== this.shadowRadius) {
      Object.assign(this.sun.shadow.camera, { left: -radius, right: radius, top: radius, bottom: -radius });
      this.sun.shadow.camera.updateProjectionMatrix();
      this.shadowRadius = radius;
    }
    const x = close2 ? Math.round(player.x * 8) / 8 : this.track.bounds.centerX, z = close2 ? Math.round(player.z * 8) / 8 : this.track.bounds.centerZ;
    this.sun.position.set(x - 75, 130, z + 70);
    this.sun.target.position.set(x, 0, z);
    this.sun.target.updateMatrixWorld();
  }
  update(dt, time2, player) {
    this.renderer.info.reset();
    if (this.finishView?.render()) return;
    if (this.mode === "tour") {
      if (!this.atlas) this.showPlanet("aurelia");
      this.atlas.update(time2, innerWidth, innerHeight);
      this.presentation.render(this.atlas.scene, this.atlas.camera, { strength: 0.12 });
      return;
    }
    this.updateParticles(dt);
    for (const animate of this.animations) animate(time2);
    const focus = player?.mesh?.position;
    this.cutaway.enabled.value = this.mode === "race" && player ? 1 : 0;
    if (player) this.cutaway.center.value.set(focus?.x ?? player.x, 1.8, focus?.z ?? player.z);
    for (const m of this.pickupMeshes) {
      m.userData.cooldown = Math.max(0, m.userData.cooldown - dt);
      m.visible = !m.userData.formatHidden && m.userData.cooldown === 0;
      m.rotation.y = time2 * 1.2;
      m.position.y = 1.65 + Math.sin(time2 * 2 + m.userData.t * 20) * 0.25;
    }
    if (this.mode === "garage") {
      this.showroomIdle = Math.max(0, this.showroomIdle - dt);
      if (!this.showroomDragging && this.showroomIdle === 0) this.showroomAngle += dt * 0.08;
      this.garageCar.rotation.y = this.showroomAngle;
      for (const rotor of this.garageCar.userData.rotors || []) rotor.rotation.y = time2 * 12;
      this.garageCar.position.y = 0.215 + (this.garageCar.userData.hover ? Math.sin(time2 * 2) * 0.055 : 0);
      const aspect = innerWidth / innerHeight;
      const mobile = innerWidth < 700;
      const size2 = mobile ? 18 : 15;
      this.garageCar.scale.setScalar(mobile ? { monster: 0.8, buggy: 0.84, tank: 0.85, wartruck: 0.78, bike: 1, jet: 0.85, hover: 0.95 }[this.garageCar.userData.vehicleId] || 1 : 1);
      this.garageCamera.left = -size2 * aspect / 2;
      this.garageCamera.right = size2 * aspect / 2;
      this.garageCamera.top = size2 / 2;
      this.garageCamera.bottom = -size2 / 2;
      this.garageCamera.setViewOffset(innerWidth, innerHeight, mobile ? 0 : innerWidth * 0.23, mobile ? innerHeight * 0.12 + (document.getElementById("garage")?.scrollTop || 0) : innerHeight * (innerHeight < 720 ? 0.16 : 0.14),
 innerWidth, innerHeight);
      this.garageCamera.updateProjectionMatrix();
      this.presentation.render(this.garageScene, this.garageCamera, { strength: 0.085 });
      return;
    }
    let target, size;
    if (this.mode === "race" && player) {
      const speed = Math.hypot(player.vx, player.vz), look = Math.min(innerWidth < 700 ? 4 : 9, speed * 0.18);
      const lead2 = new V(speed > 1 ? player.vx / speed * look : 0, 0, speed > 1 ? player.vz / speed * look : 0);
      this.drivingLead.lerp(lead2, 1 - Math.exp(-dt * 3.5));
      target = new V(focus?.x ?? player.x, 0, focus?.z ?? player.z).add(this.drivingLead);
      size = this.raceViewSize(speed);
    } else {
      const bounds = this.track.bounds;
      size = Math.max(innerWidth < 700 ? 153 : 141, bounds.depth * 1.3);
      target = new V(bounds.centerX - 9, 0, bounds.centerZ);
      const aspect = innerWidth / innerHeight;
      target.add(new V(-0.8, 0, 0.6).multiplyScalar(aspect * size * 0.205));
    }
    const smooth2 = this.firstFrame ? 1 : this.mode === "race" ? 1 - Math.exp(-dt * (innerWidth < 700 ? 18 : 12)) : 1 - Math.exp(-dt * 2);
    this.firstFrame = false;
    this.target.lerp(target, smooth2);
    this.cameraSize = MathUtils.lerp(this.cameraSize, size, this.mode === "race" ? 1 - Math.exp(-dt * 2.5) : smooth2);
    this.updateProjection();
    const offset = this.mode === "race" ? this.raceCameraOffset : new V(100, 142, 116).normalize().multiplyScalar(210);
    this.camera.position.copy(this.target).add(offset);
    this.shake = Math.max(0, this.shake - dt * 3);
    this.camera.position.x += (Math.random() - 0.5) * this.shake;
    this.camera.position.z += (Math.random() - 0.5) * this.shake;
    this.camera.lookAt(this.target);
    this.cutaway.direction.value.copy(this.camera.position).sub(this.target).normalize();
    this.updateSun(player);
    this.atmosphere.update(this.atmosphere.uniforms.time.value + dt, this.target, this.cameraSize, innerWidth / innerHeight, this.mode === "race",
 dt);
    this.presentation.render(this.scene, this.camera, { strength: this.palette.glow });
  }
}
const file$1 = "audio/drivers-33ccfd3de6ef.mp3";
const clips$1 = { "roxy": { "text": "Hey, hotshot! Roxy Redd. Let's kick up some trouble.", "offset": 0, "duration": 3.136 }, "kira": { "text": "Kira Frost. Stay cool. I'll handle the corners.",
 "offset": 3.336, "duration": 2.965333333333333 }, "moss": { "text": "Hey! I'm Moss. Last one there is compost!", "offset": 6.501333333333333,
 "duration": 2.20875 }, "cinder": { "text": "Name's Cinder. Let's give them a warm welcome.", "offset": 8.910083333333333, "duration": 2.6666666666666665 },
 "jett": { "text": "Jett Volt. Buckle up. The night is ours.", "offset": 11.77675, "duration": 2.986666666666667 } };
const driverCues = {
  file: file$1,
  clips: clips$1
};
const file = "audio/champions-5604221ac62c.mp3";
const clips = { "sable": { "text": "You're on my turf, hotshot. Follow my dust, if you can.", "offset": 0, "duration": 3.2853333333333334 },
 "kelvin": { "text": "Every corner has one perfect line. You are about to see it.", "offset": 3.485333333333333, "duration": 3.6693333333333333 },
 "bloomfang": { "text": "Welcome to my jungle. Try not to become part of the scenery.", "offset": 7.354666666666667, "duration": 3.925333333333333 },
 "brimstone": { "text": "Hear that engine? That is your warning. Welcome to the furnace.", "offset": 11.48, "duration": 3.020583333333333 },
 "vesper": { "text": "The city never sleeps. Neither does the champion. Keep up.", "offset": 14.700583333333332, "duration": 3.4559166666666665 } };
const championCues = {
  file,
  clips
};
const SCORES = {
  aurelia: { tempo: 142, roots: [40, 40, 43, 38, 40, 40, 45, 47], riff: [0, -1, 0, 0, 7, -1, 0, -1, 0, 0, 10, -1, 7, -1, 3, -1], lead: [12, 15,
 19, 17], filter: 550 },
  nivalis: { tempo: 132, roots: [38, 38, 41, 36, 38, 43, 41, 45], riff: [0, -1, 7, -1, 0, 3, -1, 7, 0, -1, 12, -1, 7, -1, 3, -1], lead: [19,
 15, 12, 22], filter: 1800 },
  verdant: { tempo: 138, roots: [36, 39, 36, 43, 34, 39, 41, 43], riff: [0, 0, -1, 7, -1, 3, 0, -1, 0, -1, 7, 3, -1, 0, 7, -1], lead: [12, 19,
 15, 22], filter: 950 },
  pyrax: { tempo: 154, roots: [35, 35, 38, 35, 33, 35, 41, 38], riff: [0, 0, 0, -1, 0, 7, 0, -1, 0, 0, 3, 0, 7, -1, 3, -1], lead: [12, 13, 19,
 15], filter: 180 },
  axiom: { tempo: 160, roots: [33, 33, 40, 36, 33, 43, 40, 38], riff: [0, 12, 7, 12, 0, 12, 3, 7, 0, 12, 7, 15, 0, 7, 3, 12], lead: [12, 19,
 24, 27], filter: 2700 },
  neonova: { tempo: 148, roots: [40, 43, 38, 45, 40, 47, 43, 38], riff: [0, -1, 0, 7, -1, 0, 12, -1, 0, 3, -1, 7, 0, -1, 3, 7], lead: [12, 19,
 22, 24], filter: 2300 }
};
const midi = (n2) => 440 * 2 ** ((n2 - 69) / 12);
class AudioEngine {
  radioEpoch = 0;
  driverVoiceBuffer = null;
  driverVoiceLoad = null;
  driverVoiceSource = null;
  driverGreetingId = null;
  driverVoiceRequest = 0;
  constructor(settings = {}) {
    this.ctx = null;
    this.muted = !!settings.muted;
    this.musicVolume = settings.music ?? 0.36;
    this.sfxVolume = settings.sfx ?? 0.65;
    this.mode = "home";
    this.raceEnergy = 0;
    this.raceState = {};
    this.planetId = "aurelia";
    this.score = SCORES.aurelia;
    this.step = 0;
    this.nextStep = 0;
    this.tempo = 142;
    this.buffers = /* @__PURE__ */ new Map();
    this.ready = false;
    this._speechEnabled = settings.announcer ?? true;
    this._radioEnabled = settings.radio ?? true;
    this.ducking = false;
    this.voiceBuffer = null;
    this.voiceLoad = null;
    this.voiceSource = null;
    this.announcer = new AnnouncerDirector((clip, done) => this.playCommentary(clip, done), { now: () => this.ctx?.currentTime || 0 });
    const bank = radioBank();
    this.announcer.register(bank.groups, bank.clips);
  }
  async init() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") await this.ctx.resume();
      this.loadAnnouncer();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.muted ? 0 : 0.8;
    this.compressor = this.ctx.createDynamicsCompressor();
    this.compressor.threshold.value = -14;
    this.compressor.knee.value = 16;
    this.compressor.ratio.value = 5;
    this.compressor.attack.value = 5e-3;
    this.compressor.release.value = 0.2;
    this.master.connect(this.compressor);
    this.compressor.connect(this.ctx.destination);
    this.music = this.ctx.createGain();
    this.music.gain.value = this.musicVolume;
    this.music.connect(this.master);
    this.sfx = this.ctx.createGain();
    this.sfx.gain.value = this.sfxVolume;
    this.sfx.connect(this.master);
    this.voice = this.ctx.createGain();
    this.voice.gain.value = this.sfxVolume * 1.4;
    this.voice.connect(this.master);
    this.makeDrums();
    this.makeEngine();
    this.makeTires();
    this.makeAmbience();
    for (const note of [28, 31, 33, 35, 38, 40, 43, 45, 47, 50, 52]) {
      this.guitarBuffer(note);
      this.bassBuffer(note - 12);
    }
    this.nextStep = this.ctx.currentTime + 0.12;
    this.ready = true;
    this.timer = setInterval(() => this.schedule(), 25);
    this.loadAnnouncer();
    await this.ctx.resume();
  }
  makeBuffer(duration, fn) {
    const sr = this.ctx.sampleRate, b = this.ctx.createBuffer(1, Math.ceil(sr * duration), sr), d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = fn(i / sr, i, sr);
    return b;
  }
  makeDrums() {
    this.kick = this.makeBuffer(0.36, (t) => {
      const env = Math.exp(-t * 16), phase = 2 * Math.PI * (48 * t + 70 * 0.025 * (1 - Math.exp(-t / 0.025)));
      return Math.sin(phase) * env * 0.94 + (Math.random() * 2 - 1) * Math.exp(-t * 190) * 0.25;
    });
    let prev = 0;
    this.snare = this.makeBuffer(0.27, (t) => {
      const n2 = Math.random() * 2 - 1;
      const high = n2 - prev * 0.55;
      prev = n2;
      return high * Math.exp(-t * 20) * 0.66 + Math.sin(2 * Math.PI * 183 * t) * Math.exp(-t * 35) * 0.37;
    });
    let last = 0;
    this.hat = this.makeBuffer(0.08, (t) => {
      const n2 = Math.random() * 2 - 1;
      const h = n2 - last;
      last = n2;
      return h * Math.exp(-t * 65) * 0.22;
    });
    let l = 0;
    this.openhat = this.makeBuffer(0.25, (t) => {
      const n2 = Math.random() * 2 - 1;
      const h = n2 - l;
      l = n2;
      return h * Math.exp(-t * 15) * 0.14;
    });
    let a = 0;
    this.crash = this.makeBuffer(1.15, (t) => {
      const n2 = Math.random() * 2 - 1;
      const h = n2 - a * 0.8;
      a = n2;
      return h * Math.exp(-t * 4) * 0.27;
    });
  }
  guitarBuffer(note) {
    if (this.buffers.has("g" + note)) return this.buffers.get("g" + note);
    const freqs = [midi(note), midi(note + 7), midi(note + 12)];
    const b = this.makeBuffer(0.31, (t) => {
      const attack = Math.min(1, t / 25e-4), env = Math.exp(-t * 11) * attack;
      let sum = 0;
      for (let j = 0; j < 3; j++) {
        const f = freqs[j], phase = t * f;
        let wave = 0;
        for (let h = 1; h < 9; h++) wave += Math.sin(2 * Math.PI * phase * h + j * 0.1) / h;
        sum += wave * 0.21;
        sum += Math.sin(2 * Math.PI * t * f * 1.004) * 0.07;
      }
      const palm = Math.exp(-t * 4);
      return Math.tanh(sum * 4.2) * env * 0.54 * palm;
    });
    this.buffers.set("g" + note, b);
    return b;
  }
  bassBuffer(note) {
    if (this.buffers.has("b" + note)) return this.buffers.get("b" + note);
    const f = midi(note);
    const b = this.makeBuffer(0.25, (t) => {
      const env = Math.min(1, t / 6e-3) * Math.exp(-t * 10);
      return Math.tanh((Math.sin(2 * Math.PI * f * t) + 0.3 * Math.sin(2 * Math.PI * f * t * 2)) * 1.5) * env * 0.48;
    });
    this.buffers.set("b" + note, b);
    return b;
  }
  play(buffer, time2, volume = 1, pan = 0, bus = this.music, rate = 1) {
    if (!this.ctx) return;
    const src = this.ctx.createBufferSource();
    src.buffer = buffer;
    src.playbackRate.value = rate;
    const gain = this.ctx.createGain();
    gain.gain.value = volume;
    const panner = this.ctx.createStereoPanner();
    panner.pan.value = pan;
    src.connect(gain);
    gain.connect(panner);
    panner.connect(bus);
    src.start(time2);
    src.onended = () => {
      src.disconnect();
      gain.disconnect();
      panner.disconnect();
    };
    return src;
  }
  playFinishSting(position) {
    this.stopFinishSting();
    if (!this.ready || this.muted || this.musicVolume <= 0) return;
    const t = this.ctx.currentTime + 0.03, root = this.score.roots[0], notes = position === 1 ? [0, 0, 7, 10, 12, 7, 12] : [12, 10, 7, 5, 3,
 0, 0];
    this.finishUntil = t + 2.25;
    this.finishSources = [];
    for (let i = 0; i < notes.length; i++) {
      const at = t + i * 0.22, volume = i === 6 ? 0.7 : 0.48;
      for (const pan of [-0.65, 0.65]) this.finishSources.push(this.play(this.guitarBuffer(root + notes[i]), at, volume, pan, this.music, i === 6 ? 0.7 : 1));
      this.finishSources.push(this.play(this.bassBuffer(root - 12 + notes[i]), at, 0.5, 0, this.music));
    }
    this.finishSources.push(this.play(this.crash, t + 1.32, 0.5, 0, this.music, 0.8));
  }
  stopFinishSting() {
    for (const source of this.finishSources || []) {
      try {
        source?.stop();
      } catch {
      }
    }
    this.finishSources = [];
    this.finishUntil = 0;
  }
  schedule() {
    if (!this.ready || this.ctx.state !== "running") return;
    if (this.mode === "race" && !this.muted) this.announcer.update();
    if (this.nextStep < this.ctx.currentTime - 0.5) this.nextStep = this.ctx.currentTime + 0.05;
    while (this.nextStep < this.ctx.currentTime + 0.15) {
      this.musicStep(this.step, this.nextStep);
      this.step = (this.step + 1) % 256;
      this.nextStep += 60 / this.tempo / 4;
    }
  }
  musicStep(step, t) {
    if (t < (this.finishUntil || 0)) return;
    const bar = Math.floor(step / 16), s = step % 16;
    const roots = this.score.roots;
    const root = roots[bar % 8];
    const intensity = this.mode === "race" ? 0.78 + this.raceEnergy * 0.22 : 0.58;
    const riffs = [[0, -1, 0, 0, 7, -1, 0, -1, 0, 0, 10, -1, 7, -1, 3, -1], [0, -1, 0, 12, 0, -1, 7, -1, 0, -1, 0, 0, 3, -1, 7, -1]];
    const n2 = (bar % 2 ? this.score.riff : riffs[0])[s];
    if (n2 >= 0) {
      let note = root + (n2 === 12 ? 12 : n2 === 10 ? 3 : n2 === 7 ? 0 : n2);
      const volume = (s % 4 === 0 ? 0.55 : 0.39) * intensity;
      this.play(this.guitarBuffer(note), t, volume, -0.6);
      this.play(this.guitarBuffer(note), t + 0.012, volume * 0.85, 0.65, this.music, 0.997);
    }
    if (s % 2 === 0) this.play(this.bassBuffer(root - 12), t, 0.62, 0);
    if (this.planetId === "pyrax" && [2, 7, 11, 14].includes(s)) this.play(this.kick, t, 0.48 * intensity);
    if (this.planetId === "nivalis" && s % 4 === 2) this.tone(midi(root + 24 + this.score.lead[Math.floor(s / 4)] % 12), "sine", 0.4, 0.045 * intensity,
 t, this.music);
    if (this.planetId === "verdant" && [3, 7, 10, 15].includes(s)) this.tone(midi(root + 12 + s % 3 * 3), "triangle", 0.12, 0.07 * intensity,
 t, this.music);
    if (this.planetId === "axiom" && s % 2 === 0) this.tone(midi(root + this.score.lead[s / 2 % 4]), "square", 0.07, 0.025 * intensity, t, this.music);
    if (this.planetId === "neonova" && s % 2 === 1) this.tone(midi(root + this.score.lead[Math.floor(s / 4)]), "triangle", 0.1, 0.045 * intensity,
 t, this.music);
    if ([0, 6, 8, 10].includes(s) || bar % 4 === 3 && s === 14) this.play(this.kick, t, 0.86 * intensity);
    if (s === 4 || s === 12) this.play(this.snare, t, 0.66 * intensity, 0.08);
    if (bar % 4 === 3 && s >= 14) this.play(this.snare, t, 0.28 * intensity, s % 2 === 0 ? -0.3 : 0.3);
    if (s % 2 === 0) this.play(s === 14 ? this.openhat : this.hat, t, (s % 4 === 0 ? 0.65 : 0.42) * intensity, 0.35);
    if (bar % 4 === 0 && s === 0) this.play(this.crash, t, 0.55 * intensity, -0.4);
    if (this.mode === "race" && this.raceEnergy > 0.15) {
      const energy = this.raceEnergy;
      if ([2, 6, 10, 14].includes(s)) this.play(this.guitarBuffer(root + 12 + (s === 14 ? 7 : 0)), t, 0.19 * energy, s < 8 ? -0.35 : 0.35);
      if (s % 2 === 1) this.play(this.hat, t, 0.27 * energy, -0.25);
      if ([3, 11].includes(s)) this.play(this.kick, t, 0.38 * energy);
      if (this.raceState.finalLap && s >= 13) this.play(this.snare, t, 0.22 * energy, (s - 14) * 0.25);
    }
    if (bar % 8 >= 4 && s % 4 === 2) {
      const lead2 = this.score.lead[Math.floor(s / 4)];
      this.tone(midi(root + lead2), "triangle", 0.18, 0.07 * intensity, t, this.music);
    }
  }
  setPlanet(id2) {
    if (!SCORES[id2] || this.planetId === id2) return;
    this.planetId = id2;
    this.score = SCORES[id2];
    this.tempo = this.score.tempo;
    this.step = 0;
    if (this.ctx) {
      this.nextStep = this.ctx.currentTime + 0.1;
      this.ambienceFilter.frequency.setTargetAtTime(this.score.filter, this.ctx.currentTime, 0.8);
    }
  }
  makeAmbience() {
    let previous = 0;
    const noise2 = this.makeBuffer(3, () => {
      previous = (previous + (Math.random() * 2 - 1) * 0.08) / 1.035;
      return previous;
    });
    this.ambience = this.ctx.createBufferSource();
    this.ambience.buffer = noise2;
    this.ambience.loop = true;
    this.ambienceFilter = this.ctx.createBiquadFilter();
    this.ambienceFilter.type = "lowpass";
    this.ambienceFilter.frequency.value = this.score.filter;
    const gain = this.ctx.createGain();
    gain.gain.value = 0.14;
    this.ambience.connect(this.ambienceFilter);
    this.ambienceFilter.connect(gain);
    gain.connect(this.sfx);
    this.ambience.start();
  }
  makeEngine() {
    this.engineGain = this.ctx.createGain();
    this.engineGain.gain.value = 0;
    const filter = this.ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 500;
    filter.Q.value = 0.7;
    this.engine1 = this.ctx.createOscillator();
    this.engine1.type = "sawtooth";
    this.engine1.frequency.value = 38;
    this.engine2 = this.ctx.createOscillator();
    this.engine2.type = "triangle";
    this.engine2.frequency.value = 77;
    this.engine1.connect(filter);
    this.engine2.connect(filter);
    filter.connect(this.engineGain);
    this.engineGain.connect(this.sfx);
    this.engine1.start();
    this.engine2.start();
    this.engineFilter = filter;
  }
  makeTires() {
    this.tireNoise = this.ctx.createBufferSource();
    this.tireNoise.buffer = this.makeBuffer(2, () => Math.random() * 2 - 1);
    this.tireNoise.loop = true;
    this.tireFilter = this.ctx.createBiquadFilter();
    this.tireFilter.type = "bandpass";
    this.tireFilter.Q.value = 2.4;
    this.tireGain = this.ctx.createGain();
    this.tireGain.gain.value = 0;
    this.tireNoise.connect(this.tireFilter);
    this.tireFilter.connect(this.tireGain);
    this.tireGain.connect(this.sfx);
    this.tireNoise.start();
    this.tireSqueal = this.ctx.createOscillator();
    this.tireSqueal.type = "triangle";
    this.tireSqueal.frequency.value = 1100;
    const toneGain = this.ctx.createGain();
    toneGain.gain.value = 0.28;
    this.tireSqueal.connect(toneGain);
    toneGain.connect(this.tireGain);
    this.tireSqueal.start();
  }
  updateTires(speed, slip, drifting, active, hover = false, turnSteps = 0) {
    if (!this.ready) return;
    const t = this.ctx.currentTime;
    const load = Math.min(1, Math.max(0, Math.abs(slip) - 0.045) * 4) * Math.min(1, Math.max(0, speed - 8) / 12);
    const screech = active && drifting && turnSteps > 1 && speed > 11;
    this.tireGain.gain.setTargetAtTime(screech ? load * (hover ? 0.09 : 0.3) : 0, t, screech ? 0.035 : 0.08);
    this.tireFilter.frequency.setTargetAtTime((hover ? 450 : 1250) + Math.abs(speed) * 13 + load * 600, t, 0.1);
    this.tireSqueal.frequency.setTargetAtTime((hover ? 480 : 950) + Math.abs(speed) * 9 + load * 240 + Math.sin(t * 39) * 24, t, 0.06);
  }
  updateEngine(speed, throttle, boost, active, pitchScale = 1, hover = false) {
    if (!this.ready) return;
    if (!active) this.updateTires(0, 0, false, false);
    const t = this.ctx.currentTime;
    const rpm = 34 + Math.abs(speed) * 2.3;
    const gear = Math.floor(Math.abs(speed) / 13);
    const pitch = (rpm - gear * 14) * pitchScale;
    this.engine1.type = hover ? "sine" : "sawtooth";
    this.engine1.frequency.setTargetAtTime(pitch, t, 0.09);
    this.engine2.frequency.setTargetAtTime(pitch * 2.018, t, 0.09);
    this.engineFilter.frequency.setTargetAtTime(200 + Math.abs(speed) * 11 + (boost ? 450 : 0), t, 0.1);
    this.engineGain.gain.setTargetAtTime(active ? throttle ? 0.095 : 0.048 : 0, t, 0.1);
  }
  tone(freq, type, duration, volume, start = this.ctx?.currentTime, bus = this.sfx, endFreq) {
    if (!this.ctx) return;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, start);
    if (endFreq) o.frequency.exponentialRampToValueAtTime(endFreq, start + duration);
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(volume, start + 5e-3);
    g.gain.exponentialRampToValueAtTime(1e-3, start + duration);
    o.connect(g);
    g.connect(bus);
    o.start(start);
    o.stop(start + duration + 0.01);
    o.onended = () => {
      o.disconnect();
      g.disconnect();
    };
  }
  fx(name, tier = 1) {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    const root = this.score.roots[Math.floor(this.step / 16) % 8] + 36;
    if (name === "comboStep") this.tone(midi(root + 7 + Math.min(5, tier) * 2), "triangle", 0.11, 0.045, t);
    if (name === "comboBank") {
      [0, 7, 12].forEach((n2, i) => this.tone(midi(root + n2), "sine", 0.2, 0.065, t + i * 0.05));
    }
    if (name === "comboBreak") this.tone(midi(root - 12), "triangle", 0.13, 0.04, t, this.sfx, midi(root - 19));
    if (name === "rareSpawn") {
      [0, 12].forEach((n2, i) => this.tone(midi(79 + n2), "sine", 0.4, 0.065, t + i * 0.13));
    }
    if (name === "legendaryPickup") {
      [0, 7, 12, 16, 19, 24].forEach((n2, i) => this.tone(midi(67 + n2), "triangle", 0.3, 0.09, t + i * 0.1));
      this.play(this.openhat, t, 0.3, 0, this.sfx);
    }
    if (name === "legendaryReady") {
      [0, 4, 7, 12].forEach((n2, i) => this.tone(midi(72 + n2), "triangle", 0.55, 0.09, t + i * 0.075));
      this.play(this.crash, t + 0.15, 0.24, 0, this.sfx, 0.8);
    }
    if (name === "nova") {
      this.tone(110, "sawtooth", 0.65, 0.11, t, this.sfx, 660);
      [0, 7, 12].forEach((n2) => this.tone(midi(76 + n2), "sine", 0.5, 0.055, t + 0.15));
    }
    if (name === "phoenix" || name === "phoenixRise") {
      [0, 7, 12, 19].forEach((n2, i) => this.tone(midi(65 + n2), "triangle", 0.6, 0.1, t + i * 0.08));
    }
    if (name === "thunder" || name === "stormWarning") {
      this.tone(660, "square", 0.1, 0.07);
      this.tone(880, "square", 0.1, 0.07, t + 0.2);
    }
    if (name === "thunderStrike") {
      this.play(this.crash, t, 0.6, 0, this.sfx, 0.45);
      this.play(this.kick, t, 0.8, 0, this.sfx, 0.5);
      this.tone(95, "sawtooth", 0.65, 0.14, t, this.sfx, 24);
    }
    if (name === "mystery") {
      [0, 7, 3, 10, 5, 12].forEach((n2, i) => this.tone(midi(72 + n2), "triangle", 0.09, 0.07, t + i * 0.095));
    }
    if (name === "itemReady") {
      [0, 7, 12].forEach((n2, i) => this.tone(midi(79 + n2), "sine", 0.24, 0.09, t + i * 0.055));
    }
    if (name === "itemUse") {
      this.tone(350, "triangle", 0.3, 0.12, t, this.sfx, 950);
      this.tone(700, "sine", 0.2, 0.06, t + 0.07);
    }
    if (name === "shield") {
      this.tone(1150, "sine", 0.14, 0.1, t, this.sfx, 480);
    }
    if (name === "shockwave") {
      this.tone(180, "sawtooth", 0.5, 0.13, t, this.sfx, 35);
      this.play(this.crash, t, 0.35, 0, this.sfx, 0.7);
    }
    if (name === "mineDrop") {
      this.tone(160, "square", 0.12, 0.09);
      this.tone(620, "sine", 0.08, 0.07, t + 0.14);
    }
    if (name === "pit") {
      this.tone(240, "triangle", 0.45, 0.11, t, this.sfx, 45);
    }
    if (name === "surface") {
      this.play(this.openhat, t, 0.18, 0, this.sfx, 0.45);
      this.tone(320, "sine", 0.16, 0.04, t, this.sfx, 130);
    }
    if (name === "clean") {
      [0, 7].forEach((n2, i) => this.tone(midi(root + n2), "sine", 0.16, 0.075, t + i * 0.07));
    }
    if (name === "overtake") {
      [0, 4, 7].forEach((n2, i) => this.tone(midi(root + n2), "triangle", 0.22, 0.11, t + i * 0.06));
    }
    if (name === "draftReady") {
      this.tone(midi(root + 12), "sine", 0.25, 0.09);
    }
    if (name === "slingshot") {
      this.tone(130, "triangle", 0.45, 0.13, t, this.sfx, 650);
      this.play(this.openhat, t, 0.45, 0, this.sfx);
    }
    if (name === "jump") {
      this.tone(200, "triangle", 0.3, 0.1, t, this.sfx, 480);
    }
    if (name === "challenge") {
      [0, 7, 12, 16].forEach((n2, i) => this.tone(midi(root + n2), "triangle", 0.28, 0.11, t + i * 0.09));
    }
    if (name === "click") {
      this.tone(720, "sine", 0.07, 0.13);
    }
    if (name === "count") {
      this.tone(510, "square", 0.13, 0.12);
    }
    if (name === "go") {
      this.tone(1020, "square", 0.45, 0.15);
      this.play(this.crash, t, 0.6, 0, this.sfx);
    }
    if (name === "weapon-flame") {
      this.play(this.openhat, t, 0.65, 0, this.sfx, 0.4);
      this.tone(95, "sawtooth", 0.32, 0.09, t, this.sfx, 42);
    }
    if (name === "weapon-scatter") {
      [0, 0.038, 0.076].forEach((d) => this.play(this.snare, t + d, 0.36, 0, this.sfx, 0.85));
      this.tone(110, "square", 0.15, 0.08, t, this.sfx, 45);
    }
    if (name === "weapon-cannon") {
      this.play(this.kick, t, 0.95, 0, this.sfx, 0.48);
      this.play(this.crash, t, 0.38, 0, this.sfx, 0.5);
      this.tone(105, "triangle", 0.5, 0.15, t, this.sfx, 24);
    }
    if (name === "weapon-mine") {
      this.tone(145, "square", 0.1, 0.09, t);
      this.tone(740, "sine", 0.08, 0.07, t + 0.12);
    }
    if (name === "weapon-stomp") {
      this.tone(85, "sine", 0.55, 0.18, t, this.sfx, 27);
      this.play(this.crash, t, 0.45, 0, this.sfx, 0.4);
    }
    if (name === "weapon-harpoon") {
      this.play(this.snare, t, 0.5, 0, this.sfx, 0.58);
      this.tone(380, "sawtooth", 0.25, 0.09, t, this.sfx, 80);
    }
    if (name === "weapon-lance") {
      this.tone(1550, "sawtooth", 0.2, 0.085, t, this.sfx, 220);
      this.tone(2350, "sine", 0.16, 0.055, t + 0.02, this.sfx, 430);
    }
    if (name === "weapon-emp") {
      this.tone(480, "sine", 0.4, 0.12, t, this.sfx, 70);
      this.tone(487, "triangle", 0.32, 0.06, t, this.sfx, 75);
    }
    if (name === "weapon-disc") {
      this.tone(1900, "sine", 0.24, 0.1, t, this.sfx, 350);
      this.tone(950, "triangle", 0.18, 0.07, t + 0.035, this.sfx, 210);
    }
    if (name === "weapon-arc") {
      [0, 0.06, 0.13].forEach((d) => this.tone(1200 - d * 3e3, "square", 0.07, 0.045, t + d, this.sfx, 230));
      this.play(this.openhat, t, 0.22, 0, this.sfx, 1.7);
    }
    if (name === "weapon-seeker" || name === "rocket") {
      this.tone(460, "sawtooth", 0.26, 0.16, t, this.sfx, 70);
      this.play(this.openhat, t, 0.9, 0, this.sfx, 0.5);
    }
    if (name === "explosion") {
      this.play(this.kick, t, 1.1, 0, this.sfx, 0.55);
      this.play(this.snare, t, 0.8, 0, this.sfx, 0.55);
      this.tone(70, "sawtooth", 0.5, 0.22, t, this.sfx, 22);
    }
    if (name === "crash") {
      this.play(this.snare, t, 0.43, 0, this.sfx, 0.67);
      this.play(this.kick, t, 0.4, 0, this.sfx, 0.8);
    }
    if (name === "pickup" || name === "upgrade") {
      [0, 4, 7, 12].forEach((n2, i) => this.tone(midi(72 + n2), "sine", 0.15, 0.1, t + i * 0.065));
    }
    if (name === "driftReady") {
      this.tone(880, "sine", 0.12, 0.08);
    }
    if (name === "drift") {
      [0, 7, 12].forEach((n2, i) => this.tone(midi(76 + n2), "triangle", 0.16, 0.1, t + i * 0.055));
    }
    if (name === "boost") {
      this.play(this.crash, t, 0.22, 0, this.sfx, 0.7);
      this.tone(100, "sawtooth", 0.5, 0.08, t, this.sfx, 370);
    }
    if (name === "lap") {
      [0, 7, 12].forEach((n2, i) => this.tone(midi(69 + n2), "triangle", 0.35, 0.13, t + i * 0.13));
    }
    if (name === "finish") {
      [0, 4, 7, 12, 16, 19].forEach((n2, i) => this.tone(midi(60 + n2), "triangle", 0.5, 0.18, t + i * 0.13));
      this.play(this.crash, t, 0.7, 0, this.sfx);
    }
    if (name === "empty") {
      this.tone(140, "square", 0.06, 0.07);
    }
  }
  get speechEnabled() {
    return this._speechEnabled;
  }
  loadDriverVoices() {
    if (!this.ready) return Promise.resolve(null);
    if (this.driverVoiceBuffer) return Promise.resolve(this.driverVoiceBuffer);
    if (this.driverVoiceLoad) return this.driverVoiceLoad;
    const base2 = "./";
    this.driverVoiceLoad = fetch(base2 + driverCues.file).then((response) => {
      if (!response.ok) throw new Error("Driver voices unavailable");
      return response.arrayBuffer();
    }).then((bytes) => this.ctx.decodeAudioData(bytes)).then((buffer) => {
      this.driverVoiceBuffer = buffer;
      return buffer;
    }).catch(() => {
      this.driverVoiceLoad = null;
      return null;
    });
    return this.driverVoiceLoad;
  }
  loadChampionVoices() {
    if (!this.ready) return Promise.resolve(null);
    if (this.championVoiceBuffer) return Promise.resolve(this.championVoiceBuffer);
    if (this.championVoiceLoad) return this.championVoiceLoad;
    const base2 = "./";
    this.championVoiceLoad = fetch(base2 + championCues.file).then((response) => {
      if (!response.ok) throw new Error("Champion voices unavailable");
      return response.arrayBuffer();
    }).then((bytes) => this.ctx.decodeAudioData(bytes)).then((buffer) => {
      this.championVoiceBuffer = buffer;
      return buffer;
    }).catch(() => {
      this.championVoiceLoad = null;
      return null;
    });
    return this.championVoiceLoad;
  }
  playDriverGreeting(id2) {
    return this.playMenuVoice(id2, driverCues.clips, () => this.loadDriverVoices());
  }
  playChampionGreeting(id2) {
    return this.playMenuVoice(id2, championCues.clips, () => this.loadChampionVoices());
  }
  async playMenuVoice(id2, clips2, load) {
    this.stopDriverGreeting();
    if (!Object.hasOwn(clips2, id2) || !this.ready || this.muted || this.sfxVolume <= 0 || this.mode !== "home") return false;
    const request = this.driverVoiceRequest, clip = clips2[id2];
    const buffer = await load();
    if (request !== this.driverVoiceRequest || !buffer || this.muted || this.sfxVolume <= 0 || this.mode !== "home" || typeof document !== "undefined" && document.hidden) return false;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.voice);
    this.driverVoiceSource = source;
    this.driverGreetingId = id2;
    this.duckMusic(true);
    source.onended = () => {
      source.disconnect();
      if (this.driverVoiceSource === source) {
        this.driverVoiceSource = null;
        this.driverGreetingId = null;
        this.duckMusic(!!this.voiceSource);
        this.onDriverGreeting?.(null);
      }
    };
    source.start(this.ctx.currentTime, clip.offset, clip.duration);
    this.onDriverGreeting?.(id2);
    return true;
  }
  stopDriverGreeting() {
    this.driverVoiceRequest++;
    const source = this.driverVoiceSource;
    if (!source) return;
    this.driverVoiceSource = null;
    this.driverGreetingId = null;
    source.onended = null;
    source.stop();
    source.disconnect();
    this.duckMusic(!!this.voiceSource);
    this.onDriverGreeting?.(null);
  }
  set speechEnabled(value) {
    this._speechEnabled = !!value;
    if (!value) this.announcer?.cancel((event) => !event.startsWith("radio:"));
    else if (this.ready) this.loadAnnouncer();
  }
  get radioEnabled() {
    return this._radioEnabled;
  }
  set radioEnabled(value) {
    this._radioEnabled = !!value;
    if (!value) {
      this.radioEpoch++;
      this.announcer.cancel((event) => event.startsWith("radio:"));
    }
  }
  loadRadio() {
    if (!this.ready || !this.radioEnabled) return Promise.resolve(null);
    if (this.radioBuffer) return Promise.resolve(this.radioBuffer);
    if (this.radioLoad) return this.radioLoad;
    this.radioLoad = fetch("./" + RADIO_ASSET).then((response) => {
      if (!response.ok) throw new Error("Race radio unavailable");
      return response.arrayBuffer();
    }).then((bytes) => this.ctx.decodeAudioData(bytes)).then((buffer) => {
      this.radioBuffer = buffer;
      return buffer;
    }).catch(() => {
      this.radioLoad = null;
      return null;
    });
    return this.radioLoad;
  }
  radioSay(actor, event, options) {
    if (!this.radioEnabled || this.muted || this.sfxVolume <= 0 || this.mode !== "race") return false;
    this.loadRadio();
    return this.announcer.offer(`radio:${actor}:${event}`, options);
  }
  loadAnnouncer() {
    if (!this.ready || !this.speechEnabled || this.voiceLoad || this.voiceBuffer) return this.voiceLoad;
    const base2 = "./";
    this.voiceLoad = fetch(base2 + ANNOUNCER_ASSET).then((response) => {
      if (!response.ok) throw new Error("Announcer audio unavailable");
      return response.arrayBuffer();
    }).then((bytes) => this.ctx.decodeAudioData(bytes)).then((buffer) => {
      this.voiceBuffer = buffer;
      return buffer;
    }).catch(() => {
      this.voiceLoad = null;
      return null;
    });
    return this.voiceLoad;
  }
  duckMusic(active) {
    this.ducking = active;
    if (this.music) this.music.gain.setTargetAtTime(this.musicVolume * (active ? 0.3 : 1), this.ctx.currentTime, active ? 0.07 : 0.3);
  }
  playCommentary(clip, done) {
    const buffer = clip.actor ? this.radioBuffer : this.voiceBuffer, enabled = clip.actor ? this.radioEnabled : this.speechEnabled;
    if (!buffer || !enabled || this.muted || this.sfxVolume <= 0 || this.mode !== "race") return false;
    const source = this.ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(this.voice);
    this.voiceSource = source;
    this.duckMusic(true);
    this.onRadioLine?.(clip.actor ? clip : null);
    let ended = false;
    const finish2 = () => {
      if (ended) return;
      ended = true;
      source.disconnect();
      if (this.voiceSource === source) {
        this.voiceSource = null;
        this.duckMusic(false);
        this.onRadioLine?.(null);
      }
      done();
    };
    source.onended = finish2;
    source.start(this.ctx.currentTime, clip.offset, clip.duration);
    return () => {
      source.stop();
      finish2();
    };
  }
  beginRace() {
    this.radioEpoch++;
    this.lastRadioClip = null;
    this.stopDriverGreeting();
    this.announcer.clear({ reset: true });
    this.onRadioLine?.(null);
    this.loadRadio();
  }
  say(event, options) {
    if (!this.speechEnabled || this.muted || this.sfxVolume <= 0 || this.mode !== "race") return false;
    return this.announcer.offer(event, options);
  }
  updateRace(state, dt) {
    this.raceState = state;
    const target = state.active ? Math.min(1, (state.battle ? 0.65 : 0) + (state.finalLap ? 0.65 : 0) + (state.boost ? 0.25 : 0)) : 0;
    this.raceEnergy += (target - this.raceEnergy) * (1 - Math.exp(-dt * 2));
  }
  setMode(mode) {
    this.stopDriverGreeting();
    this.mode = mode;
    if (mode !== "race") {
      this.radioEpoch++;
      this.raceState = {};
      this.raceEnergy = 0;
      this.announcer.clear({ keepFinish: mode === "results" });
    }
  }
  setMuted(value) {
    this.muted = value;
    if (this.master) this.master.gain.setTargetAtTime(value ? 0 : 0.8, this.ctx.currentTime, 0.05);
    if (value) {
      this.radioEpoch++;
      this.stopDriverGreeting();
      this.announcer.clear();
    }
  }
  setVolume(bus, value) {
    if (bus === "music") {
      this.musicVolume = value;
      if (this.music) this.music.gain.setTargetAtTime(value * (this.ducking ? 0.3 : 1), this.ctx.currentTime, 0.05);
    } else {
      this.sfxVolume = value;
      if (this.sfx) this.sfx.gain.value = value;
      if (this.voice) this.voice.gain.setTargetAtTime(value * 1.4, this.ctx.currentTime, 0.05);
      if (value <= 0) {
        this.radioEpoch++;
        this.stopDriverGreeting();
        this.announcer.clear();
      }
    }
  }
}
const $$2 = (id2) => document.getElementById(id2);
const money = (value) => "$" + value.toLocaleString();
const paintNames = ["Inferno orange", "Glacier teal", "Voltage purple", "Gold rush", "Bone white"];
class Garage {
  constructor(save2, world2, audio2, { toast: toast2, updateWallet: updateWallet2 }) {
    this.save = save2;
    this.world = world2;
    this.audio = audio2;
    this.toast = toast2;
    this.updateWallet = updateWallet2;
    this.customDraft = { ...save2.custom || stockCustom() };
    this.previewLivery = save2.livery;
    this.tab = "upgrades";
    this.filters = { upgrades: "all", vehicles: "all" };
    this.previewId = save2.selectedVehicle;
    $$2("garage").addEventListener("click", (event) => {
      const custom = event.target.closest("[data-custom-slot]");
      if (custom) {
        this.customDraft[custom.dataset.customSlot] = custom.dataset.customId;
        if (custom.dataset.customSlot === "decal") this.previewLivery = "stock";
        this.render();
        this.audio.fx("click");
        return;
      }
      if (event.target.closest("[data-custom-cancel]")) {
        this.resetCustomPreview();
        this.render();
        return;
      }
      if (event.target.closest("[data-custom-equip]")) {
        const result = equipCustom(this.save, this.customDraft);
        if (!result.ok) {
          this.toast(result.reason);
          return;
        }
        if (this.previewLivery === "stock") this.save.livery = "stock";
        const saved = writeSave(this.save);
        this.resetCustomPreview();
        this.render();
        this.audio.fx("upgrade");
        this.toast(saved ? "Signature look equipped across your fleet." : "Look equipped, but this browser could not save progress.");
        return;
      }
      const livery = event.target.closest("[data-livery]");
      if (livery) {
        if (championLiveryOwned(this.save, livery.dataset.livery)) {
          this.save.livery = livery.dataset.livery;
          this.save.custom.decal = "stock";
          this.resetCustomPreview();
          const saved = writeSave(this.save);
          this.render();
          $$2("garage-cosmetics").querySelector("details").open = true;
          this.audio.fx("upgrade");
          if (!saved) this.toast("Your livery is equipped, but progress could not be saved.");
        }
        return;
      }
      const glow = event.target.closest("[data-cosmetic]");
      if (glow) {
        const c = COSMETICS.find((c2) => c2.id === glow.dataset.cosmetic);
        if (c && c.required <= (this.save.challengeStars || 0)) {
          this.save.cosmetic = c.id;
          const saved = writeSave(this.save);
          this.render();
          this.audio.fx("upgrade");
          this.toast(saved ? c.name + " underglow equipped." : c.name + " equipped, but progress could not be saved.");
        }
        return;
      }
      const tab = event.target.closest("[data-garage-tab]");
      if (tab) {
        this.setTab(tab.dataset.garageTab);
        return;
      }
      const filter = event.target.closest("[data-shop-filter]");
      if (filter) {
        this.filters[this.tab] = filter.dataset.shopFilter;
        this.render();
        $$2("garage-scroll").scrollTop = 0;
        return;
      }
      const preview = event.target.closest("[data-preview-vehicle]");
      if (preview) {
        this.previewId = preview.dataset.previewVehicle;
        this.render();
        this.audio.fx("click");
        if (innerWidth <= 700) $$2("garage").scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      const buy = event.target.closest("[data-buy-vehicle]");
      if (buy) {
        this.transaction(buyVehicle(this.save, buy.dataset.buyVehicle), "ADDED TO YOUR FLEET");
        return;
      }
      const equip = event.target.closest("[data-select-vehicle]");
      if (equip) this.transaction(selectVehicle(this.save, equip.dataset.selectVehicle), "READY TO RACE");
    });
    const inspection = $$2("showroom-inspect");
    inspection.addEventListener("pointerdown", (event) => {
      if (event.target.closest("button")) return;
      inspection.setPointerCapture(event.pointerId);
      this.world.showroomDragging = true;
      this.dragX = event.clientX;
      inspection.classList.add("dragging");
    });
    inspection.addEventListener("pointermove", (event) => {
      if (!this.world.showroomDragging) return;
      this.world.showroomAngle += (event.clientX - this.dragX) * 9e-3;
      this.dragX = event.clientX;
      this.world.showroomIdle = 6;
    });
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) inspection.addEventListener(type, () => {
      this.world.showroomDragging = false;
      this.world.showroomIdle = 6;
      inspection.classList.remove("dragging");
    });
    inspection.querySelectorAll("[data-turn]").forEach((button) => button.addEventListener("click", () => {
      this.world.showroomAngle += Number(button.dataset.turn) * 0.45;
      this.world.showroomIdle = 6;
    }));
    document.querySelector(".garage-tabs").addEventListener("keydown", (event) => {
      if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) {
        event.preventDefault();
        const tabs = ["upgrades", "custom", "vehicles"], index = tabs.indexOf(this.tab);
        this.setTab(tabs[event.key === "Home" ? 0 : event.key === "End" ? 2 : (index + (event.key === "ArrowRight" ? 1 : 2)) % 3]);
        $$2(`garage-tab-${this.tab}`).focus();
      }
    });
  }
  resetCustomPreview() {
    this.customDraft = { ...this.save.custom || stockCustom() };
    this.previewLivery = this.save.livery;
  }
  open() {
    this.previewId = this.save.selectedVehicle;
    this.resetCustomPreview();
    this.render();
  }
  setTab(tab) {
    this.tab = tab;
    this.resetCustomPreview();
    if (tab !== "vehicles") this.previewId = this.save.selectedVehicle;
    this.render();
    $$2("garage-scroll").scrollTop = 0;
    this.audio.fx("click");
  }
  transaction(result, verb) {
    if (!result.ok) {
      this.audio.fx("empty");
      this.toast(result.reason);
      return;
    }
    this.audio.fx("upgrade");
    this.toast(`${result.name} ${verb.toLowerCase()}. Your upgrades are already fitted.`);
    if (!result.persisted) this.toast("Purchase installed, but this browser could not save progress.");
    this.updateWallet();
    this.render();
  }
  render() {
    const scroll = $$2("garage-scroll").scrollTop;
    document.querySelectorAll("[data-garage-tab]").forEach((button) => {
      const selected = button.dataset.garageTab === this.tab;
      button.setAttribute("aria-selected", String(selected));
      button.tabIndex = selected ? 0 : -1;
    });
    $$2("custom-workshop").classList.toggle("hidden", this.tab !== "custom");
    $$2("shop-filters").classList.toggle("hidden", this.tab === "custom");
    $$2("shop-count").classList.toggle("hidden", this.tab === "custom");
    $$2("shop-note").classList.toggle("hidden", this.tab === "custom");
    $$2("upgrade-grid").classList.toggle("hidden", this.tab !== "upgrades");
    $$2("vehicle-grid").classList.toggle("hidden", this.tab !== "vehicles");
    const options = this.tab === "upgrades" ? [["all", "ALL"], ["performance", "PERFORMANCE"], ["combat", "COMBAT"], ["boost", "BOOST"]] : [["all",
 "ALL RIDES"], ["owned", "MY FLEET"], ["sale", "FOR SALE"]];
    $$2("shop-filters").innerHTML = options.map(([key, label]) => `<button data-shop-filter="${key}" aria-pressed="${this.filters[this.tab] === key}">${label}</button>`).join("");
    $$2("shop-note").textContent = this.tab === "upgrades" ? "ONE PURCHASE. YOUR ENTIRE FLEET. SIX STAGES PER UPGRADE." : `${VEHICLES.length} MACHINES. ${VEHICLES.length} WEAPONS. EVERY POWER HAS A TRADEOFF.`;
    this.renderVehicleInfo();
    if (this.tab === "custom") $$2("custom-workshop").innerHTML = customWorkshop(this.save, this.customDraft, this.previewLivery);
    $$2("garage-cosmetics").innerHTML = cosmeticPicker(this.save) + liveryPicker(this.save);
    if (this.tab === "upgrades") this.renderUpgrades();
    else if (this.tab === "vehicles") this.renderVehicles();
    const cup = activeCupRound(this.save);
    $$2("garage-race-button").dataset.action = cup ? "cup-next" : "race";
    $$2("garage-race-button").innerHTML = cup ? `CONTINUE CUP · ROUND ${cup.round + 1} <span>↗</span>` : `RACE ${getVehicle(this.save.selectedVehicle).name} <span>↗</span>`;
    $$2("garage-save-note").innerHTML = `<span class="status-dot"></span> ${this.save.ownedVehicles.length} / ${VEHICLES.length} RIDES OWNED · SAVED AUTOMATICALLY`;
    $$2("garage-scroll").scrollTop = scroll;
  }
  renderVehicleInfo() {
    const vehicle2 = getVehicle(this.previewId), stats = vehicleStats(vehicle2.id, this.save.upgrades, this.save.driverId), owned = this.save.ownedVehicles.includes(vehicle2.id),
 selected = this.save.selectedVehicle === vehicle2.id;
    const attributes = [["TOP SPEED", Math.round(stats.topSpeed * 6) + " KM/H", stats.topSpeed / 52], ["ACCELERATION", stats.acceleration.toFixed(1),
 stats.acceleration / 45], ["ARMOR", String(stats.armor), stats.armor / 410], ["DIRT SPEED", Math.round(stats.offroad * 100) + "%", stats.offroad]];
    $$2("garage-car-info").innerHTML = `<div class="vehicle-info-top"><span class="eyebrow">${vehicle2.type}</span><span class="vehicle-status ${selected ? "equipped" : ""}">${selected ? "YOUR RACER" : owned ? "IN YOUR FLEET" : "SHOWROOM PREVIEW"}</span></div><h2>${vehicle2.name}</h2><p class="vehicle-description">${vehicle2.description}</p><div class="vehicle-attributes">${attributes.map(([name,
 value, fraction]) => `<div><span>${name}<b>${value}</b></span><i><em style="width:${Math.min(100, fraction * 100)}%"></em></i></div>`).join("")}</div><div class="vehicle-signatures"><span>✦ ${vehicle2.specialty}</span><span><kbd>SPACE</kbd> ${vehicle2.weapon.icon} ${vehicle2.weapon.name}</span></div><details class="vehicle-fieldguide"><summary>POWERS & WEAPON · HOW TO PLAY</summary><p><b>${vehicle2.ability.name}.</b> ${vehicle2.ability.description}</p><p><b>${vehicle2.weapon.name}.</b> ${vehicle2.weapon.description}</p><small>Upgrades and your driver bonus apply to every machine.</small></details><div class="vehicle-purchase">${!owned ? `<button class="button button-primary vehicle-buy ${this.save.cash < vehicle2.price ? "unaffordable" : ""}" data-buy-vehicle="${vehicle2.id}" aria-label="Buy and equip ${vehicle2.name} for ${money(vehicle2.price)}"><span>BUY & EQUIP ↗</span><b>${money(vehicle2.price)}</b></button>` : selected ? '<button class="button vehicle-equipped" disabled>✓ SELECTED FOR YOUR NEXT RACE</button>' : `<button class="button button-primary vehicle-buy" data-select-vehicle="${vehicle2.id}">SELECT VEHICLE <span>→</span></button>`}</div><div class="paint-row"><span>FREE PAINT</span><div class="paint-swatches" aria-label="Car paint">${PAINTS.map((color,
 i) => `<button style="--paint:${color}" data-color="${i}" class="${this.save.color === i ? "selected" : ""}" aria-label="${paintNames[i]} paint"></button>`).join("")}</div><span class="fleet-upgrade-hint">${Object.values(this.save.upgrades).reduce((a,
 b) => a + b, 0)} UPGRADES FITTED</span></div>`;
    this.world.previewVehicle(vehicle2.id, PAINTS[this.save.color]);
    this.world.setCosmetic(this.world.garageCar, this.save.cosmetic || "stock");
    this.world.setLivery(this.world.garageCar, this.save.livery || "stock");
    this.world.setCustomLook(this.world.garageCar, this.tab === "custom" ? this.customDraft : this.save.custom, this.tab === "custom" ? this.previewLivery : this.save.livery);
  }
  renderUpgrades() {
    const filter = this.filters.upgrades, entries = Object.entries(UPGRADE_INFO).filter(([, info]) => filter === "all" || info.category === filter);
    $$2("shop-count").textContent = `${entries.length} UPGRADES`;
    $$2("upgrade-grid").innerHTML = entries.map(([key, info]) => {
      const level = this.save.upgrades[key], max = level >= info.prices.length, price = info.prices[level], next = { ...this.save.upgrades, [key]: level + 1 };
      return `<article class="upgrade-card" data-upgrade-card="${key}"><div class="upgrade-card-top"><span class="upgrade-icon">${info.icon}</span><span class="upgrade-level">${String(level).padStart(2,
 "0")} / ${String(info.prices.length).padStart(2, "0")}</span></div><h3>${info.name}</h3><p>${info.description}</p><div class="level-bars" aria-label="Level ${level} of ${info.prices.length}">${info.prices.map((_,
 i) => `<i class="${level > i ? "owned" : ""}"></i>`).join("")}</div><div class="upgrade-effect"><span>NOW <b>${upgradeEffect(key, this.save.selectedVehicle,
 this.save.upgrades, this.save.driverId)}</b></span><span class="${max ? "is-max" : ""}">${max ? "MAX" : "NEXT"} <b>${max ? "Fully tuned. Make it count." : upgradeEffect(key,
 this.save.selectedVehicle, next, this.save.driverId)}</b></span></div><button class="upgrade-buy" data-upgrade="${key}" ${max ? "disabled" : ""} aria-label="${max ? `${info.name} fully upgraded` : `Upgrade ${info.name} to stage ${level + 1} for ${money(price)}`}">${max ? "FULLY UPGRADED" : this.save.cash >= price ? "BUY STAGE " + (level + 1) + " ↗" : "EARN IT ON THE TRACK"}<span>${max ? "✓" : money(price)}</span></button></article>`;
    }).join("");
  }
  renderVehicles() {
    const filter = this.filters.vehicles, vehicles2 = VEHICLES.filter((vehicle2) => filter === "all" || filter === "owned" === this.save.ownedVehicles.includes(vehicle2.id));
    $$2("shop-count").textContent = `${vehicles2.length} RIDES`;
    $$2("vehicle-grid").innerHTML = vehicles2.map((vehicle2) => {
      const owned = this.save.ownedVehicles.includes(vehicle2.id), selected = this.save.selectedVehicle === vehicle2.id, preview = this.previewId === vehicle2.id;
      return `<button class="vehicle-card ${preview ? "previewed" : ""}" data-preview-vehicle="${vehicle2.id}" aria-pressed="${preview}" aria-label="Preview ${vehicle2.name}, ${vehicle2.type}, ${owned ? "owned" : money(vehicle2.price)}"><div class="vehicle-card-top"><span>${String(VEHICLES.indexOf(vehicle2) + 1).padStart(2,
 "0")} / ${vehicle2.type}</span><b class="${selected ? "equipped" : ""}">${selected ? "RACING" : owned ? "OWNED" : money(vehicle2.price)}</b></div><div class="vehicle-portrait"><img src="${"./"}vehicles/${vehicle2.id}-${this.save.color}.webp" width="640" height="400" alt="${vehicle2.name} in ${paintNames[this.save.color]}" loading="${VEHICLES.indexOf(vehicle2) < 4 ? "eager" : "lazy"}" decoding="async"/><span class="portrait-inspect">INSPECT RIDE <i>↗</i></span></div><h3>${vehicle2.name}<span>↗</span></h3><p>${vehicle2.specialty}</p><div class="vehicle-card-weapon"><span>${vehicle2.weapon.icon}</span> ${vehicle2.weapon.name}</div><div class="vehicle-card-stats"><span>${Math.round(vehicle2.stats.topSpeed * 6)}<small>KM/H</small></span><span>${vehicle2.stats.armor}<small>ARMOR</small></span><span>${Math.round(vehicle2.stats.offroad * 100)}%<small>DIRT SPEED</small></span></div></button>`;
    }).join("") || '<div class="fleet-complete"><span>✦</span><h3>THE WHOLE COLLECTION.</h3><p>Every ride is yours. Head to My Fleet to choose your next racer.</p></div>';
  }
}
const $$1 = (id2) => document.getElementById(id2);
function trackOutline(id2) {
  const track = createTrack(id2), bounds = track.bounds, scale = Math.min(91 / bounds.width, 59 / bounds.depth), path = track.samples.filter((_,
 i) => i % 5 === 0).map((p, i) => `${i ? "L" : "M"}${(50 + (p.x - bounds.centerX) * scale).toFixed(1)},${(35 + (p.z - bounds.centerZ) * scale).toFixed(1)}`).join("") + "Z";
  return `<svg viewBox="0 0 100 70" fill="none" aria-hidden="true"><path d="${path}" stroke="currentColor" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
class TourMenu {
  constructor(save2, world2, { chooseCircuit: chooseCircuit2 }) {
    this.save = save2;
    this.world = world2;
    this.chooseCircuit = chooseCircuit2;
    this.planetId = getCircuit(save2.campaign.selectedTrack).planet;
    this.trackId = save2.campaign.selectedTrack;
    $$1("tour").addEventListener("click", (event) => {
      const planet = event.target.closest("[data-tour-planet]");
      if (planet) {
        this.browsePlanet(planet.dataset.tourPlanet);
        return;
      }
      const track = event.target.closest("[data-tour-track]");
      if (track) {
        this.trackId = track.dataset.tourTrack;
        this.render();
        return;
      }
      if (event.target.closest("#tour-launch")) this.chooseCircuit(this.trackId, true);
      if (event.target.closest("#tour-preview-course")) this.chooseCircuit(this.trackId, false);
    });
    $$1("planet-route").addEventListener("keydown", (event) => {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const index = PLANETS.findIndex((p) => p.id === this.planetId), next = event.key === "Home" ? 0 : event.key === "End" ? PLANETS.length - 1 : (index + (event.key === "ArrowLeft" ? -1 : 1) + PLANETS.length) % PLANETS.length;
      this.browsePlanet(PLANETS[next].id);
      document.querySelector(`[data-tour-planet="${this.planetId}"]`).focus();
    });
  }
  open(id2) {
    this.planetId = id2 || getCircuit(this.save.campaign.selectedTrack).planet;
    this.trackId = getCircuit(this.save.campaign.selectedTrack).planet === this.planetId ? this.save.campaign.selectedTrack : getPlanet(this.planetId).tracks[0];
    this.render();
    $$1("tour").scrollTop = 0;
  }
  browsePlanet(id2) {
    if (!PLANETS.some((p) => p.id === id2)) return;
    this.planetId = id2;
    this.trackId = getPlanet(id2).tracks.includes(this.save.campaign.selectedTrack) ? this.save.campaign.selectedTrack : getPlanet(id2).tracks[0];
    this.render();
  }
  render() {
    const planet = getPlanet(this.planetId), campaign = this.save.campaign, stats = campaign.planets[planet.id], index = PLANETS.indexOf(planet),
 unlocked = planetUnlocked(campaign, planet.id), cleared = unlocked && planetCleared(campaign, planet.id), previous = PLANETS[index - 1], next = PLANETS[index + 1],
 selected = getCircuit(this.trackId), total = PLANETS.reduce((sum, p) => sum + campaign.planets[p.id].points, 0);
    $$1("tour").style.setProperty("--planet-accent", planet.accent);
    $$1("tour").style.setProperty("--planet-secondary", planet.secondary);
    this.world.showPlanet(planet.id);
    $$1("tour-total").innerHTML = `<b>${total}</b> TOUR POINTS <span>${tourComplete(campaign) ? "CHAMPION" : PLANETS.filter((p) => planetUnlocked(campaign,
 p.id)).length + " / " + PLANETS.length + " WORLDS OPEN"}</span>`;
    const progress2 = Math.min(100, stats.points / planet.unlockPoints * 100), requirement = unlocked ? cleared ? next ? `${next.name} is unlocked. Keep racing here or set a new course.` : "Every world conquered. The interstellar crown is yours." : `Earn ${planet.unlockPoints} points and finish ${planet.minimumRaces} races to ${next ? "unlock " + next.name : "win the Interstellar Tour"}.` : `Earn ${previous.unlockPoints} points and finish ${previous.minimumRaces} races on ${previous.name}.`;
    $$1("planet-summary").innerHTML = `<div class="planet-kicker"><span>WORLD ${String(index + 1).padStart(2, "0")} / ${String(PLANETS.length).padStart(2,
 "0")}</span><span class="planet-state ${unlocked ? "" : "locked"}">${cleared ? "✦ WORLD CONQUERED" : unlocked ? "● OPEN FOR RACING" : "◇ UNDISCOVERED"}</span></div><h2>${planet.name}<span>.</span></h2><p class="planet-tagline">${planet.subtitle}</p><p class="planet-description">${planet.description}</p><div class="planet-progress"><div><span>${unlocked ? "RACE POINTS" : previous.name + " POINTS"}</span><b>${unlocked ? stats.points : campaign.planets[previous.id].points}<small> / ${unlocked ? planet.unlockPoints : previous.unlockPoints}</small></b></div><div class="tour-progress-bar"><i style="width:${unlocked ? progress2 : Math.min(100,
 campaign.planets[previous.id].points / previous.unlockPoints * 100)}%"></i></div><p>${requirement}</p><span class="planet-finishes">${unlocked ? Math.min(stats.races,
 planet.minimumRaces) : Math.min(campaign.planets[previous.id].races, previous.minimumRaces)} / ${unlocked ? planet.minimumRaces : previous.minimumRaces} REQUIRED FINISHES</span></div>`;
    $$1("tour-panel-title").textContent = planet.name + " / CHOOSE YOUR CIRCUIT";
    $$1("tour-conditions").textContent = planet.weather + " · " + planet.temperature;
    $$1("circuit-list").innerHTML = championCard(this.save, planet.id) + planet.tracks.map((id2, i) => {
      const track = getCircuit(id2), record = campaign.tracks[id2], length = createTrack(id2).length, previousLap = campaign.previousLayoutTimes?.[id2]?.bestLap,
 active = id2 === selected.id;
      return `<button class="tour-circuit ${active ? "selected" : ""}" data-tour-track="${id2}" aria-pressed="${active}" aria-label="Preview ${track.name}${unlocked ? "" : ", locked planet"}"><div class="circuit-image"><img src="${"./"}circuits/${id2}.webp" width="1024" height="640" alt="${track.landmark} at ${track.name}" decoding="async"/><span class="circuit-image-number">0${i + 1}</span><span class="circuit-medal ${record.bestPlace === 1 ? "gold" : ""}">${record.bestPlace === 1 ? "★ GOLD" : record.bestPlace ? "P" + record.bestPlace + " BEST" : unlocked ? "UNRACED" : "◇ LOCKED"}</span></div><div class="circuit-details"><div class="circuit-title-line"><h3>${track.name}</h3><span>${active ? "●" : "↗"}</span></div><p>${track.description}</p><div class="circuit-specs"><span>${(length * 4e-3).toFixed(2)} KM<small>CIRCUIT</small></span><span>03<small>LAPS</small></span><span>${formatTime(record.bestLap)}<small>BEST LAP</small></span>${trackOutline(id2)}</div>${previousLap ? `<p class="circuit-previous-best">Short course record: ${formatTime(previousLap)}</p>` : ""}</div></button>`;
    }).join("");
    $$1("tour-launch").disabled = !unlocked;
    $$1("tour-launch").innerHTML = unlocked ? `RACE ${selected.shortName} <span>↗</span>` : `${planet.name} LOCKED <span>◇</span>`;
    $$1("tour-preview-course").disabled = !unlocked;
    $$1("tour-unlock-note").textContent = unlocked ? `${LEAGUES[planet.id].name} · ENGINE & TIRES: ${LEAGUES[planet.id].recommended.toUpperCase()} · $${Math.round(PRIZES[3] * planet.prizeMultiplier).toLocaleString()} MINIMUM / $${Math.round(PRIZES[0] * planet.prizeMultiplier).toLocaleString()} TO WIN` : `${previous.name}: ${campaign.planets[previous.id].points} / ${previous.unlockPoints} POINTS · ${Math.min(campaign.planets[previous.id].races,
 previous.minimumRaces)} / ${previous.minimumRaces} FINISHES`;
    $$1("planet-route").innerHTML = PLANETS.map((p, i) => {
      const open = planetUnlocked(campaign, p.id), done = open && planetCleared(campaign, p.id), active = p.id === planet.id;
      return `<button class="planet-stop ${active ? "active" : ""} ${open ? "" : "locked"}" data-tour-planet="${p.id}" aria-pressed="${active}" aria-label="Explore ${p.name}, ${done ? "conquered" : open ? "unlocked" : "locked"}" style="--stop-accent:${p.accent}"><span class="planet-stop-number">0${i + 1}</span><img src="${"./"}planets/${p.id}.webp" width="128" height="128" alt=""/><span><b>${p.name}</b><small>${done ? "✦ CONQUERED" : open ? "OPEN FOR RACING" : "◇ LOCKED"}</small></span><i>${done ? "✓" : active ? "●" : "·"}</i></button>`;
    }).join("");
    $$1("tour-scoring").textContent = `FINISH POINTS · ${RACE_POINTS.map((n2, i) => `${i + 1}${["ST", "ND", "RD", "TH"][i]} +${n2}`).join(" / ")}`;
  }
}
const $ = (id2) => document.getElementById(id2);
const arcadeProgress = createProgressStorage({ gameId: "riff-rally", keys: ["riff-rally-save-v1", "riff-rally-ghosts-v1"] });
useProgressStorage(arcadeProgress);
const save = readSave();
try {
  const preferences = JSON.parse(localStorage.getItem("riff-rally-device-settings"));
  if (preferences) save.settings = readSave({ getItem: () => JSON.stringify({ version: 6, settings: preferences }) }).settings;
} catch {
}
let saves = null, arcadeMenu = null, cloudLoading = true, resetting = false;
mountEngagementHUD();
mountComboHUD();
mountMayhemHUD();
const audio = new AudioEngine(save.settings);
mountRaceRadio(audio);
let world, race, garage, tour, intro, finishShow, pendingPlanet = null, screen = "home", modalType = null, modalReturn = null, messageTimer = 0,
 toastTimer = 0, finishTimer = null, lastFocus = null;
let lastRaceOptions = {}, eventsPlanet = null, eventsTrack = null, trialView = null, lastTrialResult = null, initialChallengeCode = new URLSearchParams(location.search).get("challenge");
const playerProjection = new Vector3();
const analytics = createGameAnalytics();
function toast(text2) {
  $("toast").textContent = text2;
  $("toast").classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("toast").classList.remove("visible"), 3200);
}
function persist() {
  if (!writeSave(save)) toast("Progress could not be saved in this browser. Keep this tab open.");
}
function updateWallet() {
  document.querySelectorAll("[data-wallet]").forEach((el) => el.textContent = save.cash.toLocaleString());
}
function updateAudioButton() {
  $("audio-icon").textContent = audio.muted ? "♪̸" : "♪";
  $("audio-button").setAttribute("aria-label", audio.muted ? "Enable audio" : "Mute audio");
  $("audio-button").setAttribute("aria-pressed", String(!audio.muted));
}
function showScreen(next) {
  screen = next;
  document.body.dataset.screen = next;
  for (const id2 of ["home", "garage", "tour", "race-hud"]) $(id2).classList.toggle("hidden", id2 !== (next === "race" ? "race-hud" : next));
  $("header").classList.toggle("hidden", next === "race");
  document.querySelectorAll(".nav-link").forEach((el) => el.classList.toggle("active", el.dataset.action === (next === "home" ? "home" : next === "tour" ? "tour" : "garage")));
  world.setMode(next);
  if (next === "garage") garage.open();
  if (next === "home") {
    renderHome();
    $("home-driver").innerHTML = driverBadge(save);
  }
  updateWallet();
}
function openModal(type, html) {
  lastFocus = document.activeElement;
  modalType = type;
  $("modal-content").innerHTML = html;
  $("modal").dataset.type = type;
  $("modal").classList.remove("hidden");
  $("modal-content").scrollTop = 0;
  requestAnimationFrame(() => $("modal-content").querySelector("button,select,input")?.focus({ preventScroll: true }));
}
function closeModal() {
  audio.stopDriverGreeting();
  modalType = null;
  $("modal").classList.add("hidden");
  $("modal-content").innerHTML = "";
  lastFocus?.focus?.();
}
function message(text2, duration = 2) {
  $("race-message").textContent = text2;
  $("race-message").style.opacity = 1;
  messageTimer = duration;
}
function startRace(options = {}) {
  if (cloudLoading || resetting) return;
  if (intro?.active) return;
  finishShow?.stop(true);
  if (finishTimer) {
    clearTimeout(finishTimer);
    finishTimer = null;
  }
  closeModal();
  audio.init();
  if (!race.start(options)) {
    toast("This entry is no longer available. Choose it again from the paddock.");
    return;
  }
  analytics.start(race.champion ? "showdown" : race.format.id);
  lastRaceOptions = { ...options };
  document.body.dataset.raceFormat = race.format.id;
  document.body.dataset.racePractice = String(race.challenge);
  showScreen("race");
  $("hud-track-name").textContent = race.challenge ? "LOANER CHALLENGE" : race.champion ? "SHOWDOWN / " + race.champion.name : race.cupRunId ? `CUP R${race.cupRound + 1} / ${world.track.shortName}` : race.format.id === "race" ? world.track.name : race.format.label;
  $("hud-planet-name").textContent = getPlanet(world.track.planet).name;
  $("countdown").classList.add("hidden");
  messageTimer = 2;
  updateHUD();
  world.target.set(race.player.x, 0, race.player.z);
  world.cameraSize = world.raceViewSize();
  world.drivingLead.set(0, 0, 0);
}
function showChampion(id2) {
  const c = getChampion(id2);
  if (!c || screen === "race") return;
  audio.init();
  audio.setMode("home");
  openModal("champion", championBriefing(save, c));
  audio.playChampionGreeting(id2);
}
function startShowdown(id2) {
  const c = getChampion(id2);
  if (!c || !championAvailable(save, id2)) {
    toast("Complete three tour races on this planet to unlock its showdown.");
    return false;
  }
  const selected = selectCircuit(save, c.track);
  if (!selected.ok) {
    toast(selected.reason);
    return false;
  }
  world.loadCircuit(c.track);
  audio.setPlanet(c.planet);
  persist();
  startRace({ championId: id2 });
  return true;
}
function restoreCareerCircuit() {
  if (race.challenge && world.track.id !== save.campaign.selectedTrack) {
    world.loadCircuit(save.campaign.selectedTrack);
    audio.setPlanet(world.track.planet);
  }
}
function showTrials(code = null) {
  if (screen === "race") goHome();
  audio.setMode("home");
  trialView = { entry: trialEntry(save, world.track), imported: false, targetTime: null, error: null };
  if (code) {
    const parsed = decodeChallenge(code);
    if (parsed.ok) Object.assign(trialView, { entry: parsed.entry, imported: true, targetTime: parsed.targetTime });
    else trialView.error = parsed.reason;
  }
  openModal("trials", trialsMenu(trialView));
}
function startChallenge(entry, targetTime = null) {
  const valid2 = validateTrial(entry);
  if (!valid2) {
    toast("This challenge build is invalid.");
    return false;
  }
  world.loadCircuit(valid2.trackId);
  audio.setPlanet(world.track.planet);
  startRace({ format: "time-attack", challenge: valid2, targetTime });
  return true;
}
async function copyTrial(link = false) {
  const code = $("trial-code-output")?.dataset.code;
  if (!code) return;
  const url = new URL("./", location.origin);
  url.searchParams.set("challenge", code);
  const text2 = link ? url.href : code;
  try {
    await navigator.clipboard.writeText(text2);
    toast(link ? "Challenge link copied. Send it to a rival." : "Challenge code copied.");
  } catch {
    const out = $("trial-code-output");
    if (out) {
      out.value = text2;
      out.focus();
      out.select();
      toast("Copy the selected text to share your challenge.");
    }
  }
}
function showEvents(planetId = eventsPlanet || world.track.planet, trackId = null) {
  if (screen === "race") goHome();
  audio.setMode("home");
  eventsPlanet = getPlanet(planetId).id;
  const planet = getPlanet(eventsPlanet);
  eventsTrack = planet.tracks.includes(trackId) ? trackId : planet.tracks.includes(eventsTrack) ? eventsTrack : planet.tracks[0];
  openModal("events", eventsMenu(save, eventsPlanet, eventsTrack));
}
function startEvent(format, trackId = eventsTrack) {
  if (!getFormat(format) || format === "race") return false;
  const selected = selectCircuit(save, trackId);
  if (!selected.ok) {
    toast(selected.reason);
    return false;
  }
  world.loadCircuit(trackId);
  audio.setPlanet(selected.planet.id);
  persist();
  startRace({ format });
  return true;
}
function startCupRound() {
  const entry = activeCupRound(save);
  if (!entry) {
    showEvents();
    return false;
  }
  const selected = selectCircuit(save, entry.trackId);
  if (!selected.ok) {
    toast(selected.reason);
    return false;
  }
  world.loadCircuit(entry.trackId);
  audio.setPlanet(entry.cup.planet);
  persist();
  startRace({ cupRunId: entry.cupRunId, cupRound: entry.round });
  return true;
}
function enterCup(id2) {
  const result = beginCup(save, id2);
  if (!result.ok) {
    toast(result.reason);
    return false;
  }
  persist();
  return startCupRound();
}
function goHome() {
  finishShow?.stop(true);
  if (finishTimer) {
    clearTimeout(finishTimer);
    finishTimer = null;
  }
  closeModal();
  restoreCareerCircuit();
  race.toDemo();
  audio.updateEngine(0, false, false, false);
  showScreen("home");
}
function goGarage() {
  finishShow?.stop(true);
  if (finishTimer) {
    clearTimeout(finishTimer);
    finishTimer = null;
  }
  closeModal();
  restoreCareerCircuit();
  if (screen === "race") race.toDemo();
  audio.setMode("home");
  audio.updateEngine(0, false, false, false);
  showScreen("garage");
}
function goTour(id2) {
  finishShow?.stop(true);
  if (finishTimer) {
    clearTimeout(finishTimer);
    finishTimer = null;
  }
  closeModal();
  restoreCareerCircuit();
  if (screen === "race") race.toDemo();
  audio.setMode("home");
  audio.updateEngine(0, false, false, false);
  showScreen("tour");
  tour.open(id2 || pendingPlanet);
  pendingPlanet = null;
}
function chooseCircuit(id2, raceNow = false) {
  const result = selectCircuit(save, id2);
  if (!result.ok) {
    toast(result.reason);
    return false;
  }
  world.loadCircuit(id2);
  audio.setPlanet?.(result.planet.id);
  persist();
  if (raceNow) startRace();
  else {
    race.toDemo();
    showScreen("home");
    toast(`${result.track.name} selected. Your next race is ready.`);
  }
  return true;
}
function renderHome() {
  const track = world.track, planet = getPlanet(track.planet), stats = save.campaign.planets[planet.id];
  $("home-champion").innerHTML = championCard(save, planet.id, true);
  $("home-planet-label").textContent = "LIVE FROM " + planet.name;
  $("home-coordinates").textContent = planet.coordinates;
  $("home-circuit-card").innerHTML = `<div class="circuit-top"><span class="eyebrow">${planet.name} / CIRCUIT 0${planet.tracks.indexOf(track.id) + 1}</span><span class="tag">${track.tagline}</span></div><h2>${track.name}</h2><div class="circuit-bottom"><span><i class="circuit-weather">${planet.theme === "ice" ? "❄" : planet.theme === "lava" ? "♨" : planet.theme === "city" ? "ϟ" : "✳"}</i> ${planet.temperature}<b>${track.weather}</b></span><span class="difficulty-dots"><i></i><i></i><i></i><i class="dim"></i><i class="dim"></i><b>${track.difficulty}</b></span><span class="circuit-prize">$${Math.round(PRIZES[0] * planet.prizeMultiplier).toLocaleString()}<b>WINNER’S PURSE</b></span></div><button class="circuit-change" data-action="tour"><span>${stats.points} TOUR POINTS <small>· ${PLANETS.length} WORLDS / ${CIRCUITS.length} CIRCUITS</small></span>CHANGE CIRCUIT ↗</button>`;
}
function renderGarage() {
  garage.render();
}
function settingsHtml() {
  return `<div class="settings-row"><label for="race-coach-setting">Pit Radio coaching<small>Short tips when you collect an item or try a special control.</small></label><select id="race-coach-setting"><option value="auto" ${save.settings.coach === "auto" ? "selected" : ""}>First three races</option><option value="on" ${save.settings.coach === "on" ? "selected" : ""}>Every race</option><option value="off" ${save.settings.coach === "off" ? "selected" : ""}>Off</option></select></div><div class="settings-row"><label for="corner-assist">Corner braking assist<small>Helps slow for tight bends. You do the steering.</small></label><input id="corner-assist" type="checkbox" ${(screen === "race" && race.trial ? race.trial.assist : save.settings.cornerAssist) ? "checked" : ""} ${screen === "race" && race.trial ? 'disabled title="Fixed for this time trial"' : ""} /></div><div class="settings-row"><label for="difficulty">Rival difficulty<small>Each planet brings a stronger grid. Upgrades give you a lasting edge.</small></label><select id="difficulty"><option value="easy" ${save.settings.difficulty === "easy" ? "selected" : ""}>Sunday drive</option><option value="normal" ${save.settings.difficulty === "normal" ? "selected" : ""}>Full throttle</option><option value="hard" ${save.settings.difficulty === "hard" ? "selected" : ""}>Road warrior</option></select></div><div class="settings-row"><label for="music-volume">Music volume</label><input id="music-volume" type="range" min="0" max="100" v${
""}alue="${Math.round(audio.musicVolume * 100)}" /></div><div class="settings-row"><label for="sfx-volume">Engines & effects</label><input id="sfx-volume" type="range" min="0" max="100" value="${Math.round(audio.sfxVolume * 100)}" /></div><div class="settings-row"><label for="driver-radio">Driver & rival voices<small>Occasional reactions and rival exchanges, with subtitles.</small></label><input id="driver-radio" type="checkbox" ${audio.radioEnabled ? "checked" : ""} /></div><div class="settings-row"><label for="announcer">Race announcer<small>Deep male commentary on the action. Volume follows engines & effects.</small></label><input id="announcer" type="checkbox" ${audio.speechEnabled ? "checked" : ""} style="accent-color:var(--orange)" /></div>`;
}
function showHelp() {
  modalReturn = screen === "race" ? "pause" : "home";
  if (screen === "race") {
    audio.setMode("home");
    race.paused = true;
    race.releaseControls();
    clearDrift(race.player);
    audio.updateEngine(0, false, false, false);
  }
  openModal("help", `<span class="eyebrow">A LITTLE KNOW-HOW. A LOT OF HORSEPOWER.</span><h2 id="modal-title">RULE THE <span>ROAD.</span></h2><p class="modal-intro">${screen === "race" && race.format.id !== "race" ? race.format.description : "Three laps. Four drivers. One very loud winner."}</p><div class="howto-grid"><div><div class="keys"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span style="font-size:9px;color:#899b8e">or arrows</span></div><h3>FEEL THE ROAD</h3><p>Hold W to accelerate. Tap A / D or an arrow to turn one notch. Hold to keep turning. Release to hold your heading. The hover jet keeps its sideways momentum; tap S to plant it. There are 36 directions, 10° apart. S brakes and reverses. Steering at speed drifts automatically.</p></div><div><div class="keys"><kbd>SPACE</kbd></div><h3>SEND A MESSAGE</h3><p>Fire your vehicle’s signature weapon. Flames and EMP cover a forward fan, the bike drops rear mines, and the monster truck stomps in all directions. Check the dealer for each weapon’s range and power. Each hit earns a $${COMBAT_HIT_REWARD} combat bonus, up to $${COMBAT_BONUS_CAP.toLocaleString()} per race.</p></div><div><div class="keys"><kbd>SHIFT</kbd></div><h3>TURN IT TO ELEVEN</h3><p>Hold for nitro. It refills over time. Teal chevrons on the road give you a free speed boost.</p></div><div><div class="keys"><kbd>A</kbd><kbd>D</kbd><span style="font-size:9px;color:#899b8e">auto drift</span></div><h3>SLIDE. CHARGE. LAUNCH.</h3><p>Hold a turn to slide and ${
""}charge the meter. Release steering to grip the road and collect an exit boost. Tires screech after the second turn notch. X optionally holds a slide longer; release it too to cash out. Dirt, braking and impacts cancel the charge.</p></div><div><div class="keys"><kbd>R</kbd><kbd>ESC</kbd><kbd>M</kbd></div><h3>KEEP IT TOGETHER</h3><p>R resets your car. Esc pauses. M mutes. Orange pickups reload, green repairs, and teal refills nitro.</p></div></div><p class="help-note">Every finish pays: ${PRIZES.map((prize) => "$" + prize.toLocaleString()).join(" / ")} on Aurelia, with larger purses on later worlds. Bank a few finishes for your first upgrades; save for a new chassis or a higher tuning stage. Finish races for 25 / 18 / 12 / 8 tour points. Earn enough points and finish at least three races on a planet to unlock the next world. Each of the ${PLANETS.length} planets has three unique circuits. Points open worlds; cash buys upgrades. Collect ${VEHICLES.length} radically different vehicles in the dealer, or tune ten upgrade systems through six stages. Upgrades transfer to every vehicle you own. Your progress saves automatically.${navigator.maxTouchPoints > 0 ? "<br>On touchscreens, use the on-screen driving buttons." : ""}</p>${engagementHelp()}${comboHelp()}${mayhemHelp()}<div style="margin-top:18px">${settingsHtml()}</div><div class="modal-actions"><button class="button button-secondary" data-action="close-help">GOT IT</button><button class="button button-primary" data-action="${screen === "r" +
"ace" ? "resume" : "race"}">${screen === "race" ? "BACK TO THE RACE" : "LET’S RACE"} ↗</button></div>`);
}
function pause() {
  if (screen !== "race" || race.finished) return;
  if (race.paused) {
    resume();
    return;
  }
  race.paused = true;
  race.releaseControls();
  clearDrift(race.player);
  audio.setMode("home");
  audio.updateEngine(0, false, false, false);
  showPause();
}
function showPause() {
  openModal("pause", `<span class="eyebrow">TAKE A BREATHER</span><h2 id="modal-title">PIT <span>STOP.</span></h2><p class="modal-intro">${race.format.racers === 1 ? "Your run is paused. The clock will wait." : "The road will still be there. So will your rivals."}</p><div class="pause-options"><button class="button button-primary" data-action="resume">BACK TO THE NOISE ↗</button><button class="button button-secondary" data-action="howto">CONTROLS & SETTINGS</button><button class="button button-secondary" data-action="restart">RESTART RACE</button><button class="button button-secondary" data-action="quit">BACK TO THE PADDOCK</button></div>`);
}
function resume() {
  closeModal();
  race.releaseControls();
  race.paused = false;
  audio.setMode("race");
  audio.init();
}
function finish(result) {
  const showdown = result.mode === "showdown" ? recordShowdown(save, result) : null;
  if (result.mode === "showdown" && (!showdown || showdown.duplicate)) return;
  const cup = result.cupRunId ? recordCupRound(save, result) : null;
  if (result.cupRunId && (!cup || cup.duplicate)) return;
  if (result.challenge && (!validateTrial(result.trial) || result.mode !== "time-attack")) return;
  const special = result.mode !== "race" && result.mode !== "showdown", event = result.challenge ? { newBest: result.ghost?.newBest, previousBest: result.ghost?.previous ?? null } : special ? recordEventResult(save,
 result) : null;
  if (special && (!event || event.duplicate)) return;
  analytics.end(result.position === 1 ? "won" : "completed", Math.round(result.combo?.best || 0));
  const progress2 = result.mode === "race" ? recordCampaignRace(save.campaign, result) : null;
  if (progress2?.unlocked.length) pendingPlanet = progress2.unlocked[0];
  const unlockedCosmetics = result.challenge ? [] : bankChallenges(save, result.challenges || []), cupReward = cup?.bonus || 0;
  const beforeStyle = save.style?.score || 0;
  if (!result.challenge) bankStyle(save, result);
  const newParts = customUnlocks(beforeStyle, save.style?.score || 0);
  result.reward += cupReward;
  if (result.trial) lastTrialResult = result;
  if (!result.challenge) {
    save.cash += result.reward;
    save.races++;
    if (result.position === 1) save.wins++;
    if (result.bestLap !== null && (save.bestLap === null || result.bestLap < save.bestLap)) save.bestLap = result.bestLap;
  }
  persist();
  void saves?.scores?.checkpoint({ immediate: true });
  updateWallet();
  const eventIntro = result.challenge ? { title: "CHALLENGE <span>COMPLETE.</span>", description: "Your exact build and target are ready for a rematch.",
 html: "" } : special ? eventResultIntro(result, event) : null;
  message(result.challenge ? "CHALLENGE COMPLETE · COMPARE YOUR TIME" : showdown ? showdown.won ? "CHAMPION DEFEATED!" : "SHOWDOWN COMPLETE · THE RIVALRY CONTINUES" : special ? result.event.success ? "EVENT COMPLETE · " + result.event.medal.toUpperCase() + " MEDAL" : result.mode === "sprint" ? "TIME’S UP · YOUR WINNINGS ARE BANKED" : "ELIMINATED · YOUR WINNINGS ARE BANKED" : cup?.complete ? "CHAMPIONSHIP COMPLETE · CUP POSITION " + cup.position : progress2?.completed ? "INTERSTELLAR CHAMPION!" : progress2?.unlocked.length ? "NEW WORLD UNLOCKED: " + getPlanet(progress2.unlocked[0]).name : result.position === 1 ? "VICTORY! +25 TOUR POINTS" : "RACE COMPLETE · +" + (progress2?.points || 0) + " TOUR POINTS",
 3);
  finishTimer = setTimeout(() => {
    race.paused = true;
    race.releaseControls();
    clearDrift(race.player);
    audio.updateEngine(0, false, false, false);
    audio.setMode("results");
    const titles = ["PURE <span>THUNDER.</span>", "SO <span>CLOSE.</span>", "STILL <span>ROCKIN’.</span>", "DUST IT <span>OFF.</span>"];
    finishShow.show(result, `<span class="eyebrow">${getCircuit(result.trackId).name} / ${special ? getFormat(result.mode).label : `RACE ${String(save.races).padStart(2,
 "0")}`} COMPLETE</span><h2 id="modal-title">${eventIntro?.title || titles[result.position - 1]}</h2><p class="modal-intro">${eventIntro?.description || (showdown ? showdown.won ? "The crown is yours. Wear it on the road." : "The champion held on. Your winnings will help fund the rematch." : ["You took the crown. Now make your ride worthy of it.",
 "A podium finish. A little more horsepower could change everything.", "On the podium. In the money. Back for more.", "You made it through. Bank the winnings and build toward your next upgrade."][result.position - 1])}</p>${driverCelebration(result.driverId ?? save.driverId,
 result.position, audio.lastRadioClip)}${showdown ? showdownResult(result, showdown) : ""}${eventIntro?.html || ""}${ghostResults(result)}<div class="race-stats"><span>TIME <b>${formatTime(result.time)}</b></span><span>BEST LAP <b>${formatTime(result.bestLap)}</b></span><span>HITS <b>${result.hits}</b></span></div>${result.standings.length > 1 ? `<div class="result-list">${result.standings.map((c,
 i) => `<div class="result-row ${c.id === 0 ? "player" : ""}"><strong>${String(i + 1).padStart(2, "0")}</strong><i style="width:7px;height:7px;background:${c.color};border-radius:50%"></i><span>${c.id === 0 ? "YOU / " + getVehicle(result.vehicleId || save.selectedVehicle).name : c.name}${c.eliminated ? " · OUT" : ""}</span><span>$${(showdown ? showdownPrize(result.championId,
 i + 1) : special ? eventPurse(result.mode, result.planetId, i + 1, result.event) : Math.round(PRIZES[i] * getPlanet(result.planetId).prizeMultiplier)).toLocaleString()}</span></div>`).join("")}</div>` : ""}${cup ? cupRoundResult(cup) : ""}${result.challenge ? '<div class="trial-practice"><b>LOANER CHALLENGE COMPLETE</b>Your ghost is recorded separately. This practice run awards no cash, career style or tour points.</div>' : `<div class="reward-block"><span>PURSE + COMBAT + SIDE GIGS + STYLE${cupReward ? " + CUP BONUS" : ""}<br><small style="display:block;margin-top:6px;color:#82977e">$${result.prize.toLocaleString()} + $${result.combatBonus.toLocaleString()} + $${(result.challengeBonus || 0).toLocaleString()} + $${(result.comboBonus || 0).toLocaleString()}${cupReward ? " + $" + cupReward.toLocaleString() : ""}</small></span><strong>+$${result.reward.toLocaleString()}</strong></div>${comboResults(result,
 save)}${customUnlockNotice(newParts)}${challengeResults(result, unlockedCosmetics, save.challengeStars)}`}
${campaignResultHtml(result, progress2)}${highlightActions(result)}<div class="modal-actions result-actions"><button class="button button-secondary" data-action="${cup ? cup.complete ? "events" : "cup-next" : "race"}">${cup ? cup.complete ? "MORE EVENTS" : "NEXT CUP ROUND" : showdown ? "REMATCH" : "RACE AGAIN"} ↗</button><button class="button button-primary" data-action="garage">HIT THE GARAGE →</button><button class="button button-secondary" data-action="${special ? "events" : "tour"}">${special ? "MORE EVENTS" : progress2?.unlocked.length ? "EXPLORE " + getPlanet(progress2.unlocked[0]).name : "CHOOSE CIRCUIT"} ↗</button></div>`);
  }, 1800);
}
function campaignResultHtml(result, progress2) {
  if (!progress2) return "";
  const planet = getPlanet(progress2.planet), stats = save.campaign.planets[planet.id], unlocked = progress2.unlocked[0] ? getPlanet(progress2.unlocked[0]) : null;
  return `<section class="result-tour" style="--planet-accent:${planet.accent}"><div><span>${planet.name} RACE POINTS</span><strong>+${progress2.points}</strong></div><p>${stats.points} / ${planet.unlockPoints} POINTS · ${Math.min(stats.races,
 planet.minimumRaces)} / ${planet.minimumRaces} REQUIRED FINISHES</p><div class="tour-progress-bar"><i style="width:${Math.min(100, stats.points / planet.unlockPoints * 100)}%"></i></div>${unlocked ? `<div class="unlock-celebration"><img src="${"./"}planets/${unlocked.id}.webp" alt=""/><span>NEW WORLD UNLOCKED<b>${unlocked.name}</b><small>Three new circuits. A whole new frontier.</small></span></div>` : progress2.completed ? '<div class="champion-celebration">✦ INTERSTELLAR CHAMPION <small>All worlds conquered. The galaxy knows your name.</small></div>' : ""}</section>`;
}
function updateHUD() {
  const p = race.player;
  if (!p) return;
  const rules = race.formatRules, format = race.format.id, sprint = format === "sprint", elimination = format === "elimination", alive = race.racers.filter((c) => !c.eliminated).length;
  $("lap-label").textContent = sprint ? "GATES" : elimination ? "ALIVE" : "LAP";
  $("time-label").textContent = sprint ? "TIME LEFT" : elimination ? "NEXT CUT" : "RACE TIME";
  const lap2 = `${String(sprint ? rules.gates : elimination ? alive : Math.min(3, p.lap)).padStart(2, "0")}<span>/${sprint ? "08" : elimination ? "04" : "03"}</span>`;
  if ($("lap-value").innerHTML !== lap2) $("lap-value").innerHTML = lap2;
  $("time-value").textContent = formatTime(sprint ? rules.remaining : elimination ? Math.max(0, rules.nextCut - race.time) : race.time);
  $("best-lap").textContent = sprint ? `${rules.gates < 7 ? "NEXT +" + rules.budgets[(rules.gates + 1) % 4].toFixed(1) + "s" : "FINAL GATE"} · ${formatTime(race.time)}` : elimination ? "LAST PLACE IS OUT" : format === "time-attack" ? race.ghost?.best ? `${race.ghost.delta === null ? "CHASE YOUR GHOST" : (race.ghost.delta <= 0 ? "−" : "+") + Math.abs(race.ghost.delta).toFixed(2) + "s VS GHOST"}` : race.trialTarget ? "TARGET " + formatTime(race.trialTarget) : "FIRST RUN · SET YOUR GHOST" : "BEST " + formatTime(p.bestLap ?? save.campaign.tracks[world.track.id].bestLap);
  const timer = $("time-value").parentElement;
  timer.classList.toggle("event-danger", sprint && rules.remaining < 5 || elimination && race.standings().filter((c) => !c.eliminated).at(-1) === p);
  timer.classList.toggle("event-safe", sprint && rules.remaining >= 5);
  timer.classList.toggle("ghost-ahead", format === "time-attack" && race.ghost?.delta < 0);
  timer.classList.toggle("ghost-behind", format === "time-attack" && race.ghost?.delta > 0);
  $("speed-value").textContent = String(Math.round(Math.abs(p.speed) * 6));
  $("health-number").textContent = Math.ceil(p.health / p.maxHealth * 100) + "%";
  $("health-bar").style.width = p.health / p.maxHealth * 100 + "%";
  $("health-bar").style.background = p.health / p.maxHealth < 0.3 ? "#ff3f3f" : "#ff683d";
  $("rocket-count").textContent = p.ammo;
  const loadout = getVehicle(p.vehicleId), weapon = loadout.weapon, enabled = race.format.weapons;
  $("weapon-name").textContent = weapon.name;
  $("weapon-icon").textContent = weapon.icon;
  $("vehicle-power").textContent = powerStatus(p);
  $("weapon-status").textContent = !enabled ? "WEAPONS OFF" : p.jamTime > 0 ? "JAMMED" : p.ammo === 0 ? "FIND ORANGE AMMO" : p.shootCooldown > 0 ? "RELOAD " + p.shootCooldown.toFixed(1) + "s" : "READY";
  $("weapon-status").dataset.ready = String(enabled && p.jamTime <= 0 && p.ammo > 0 && p.shootCooldown <= 0);
  const fireButton = document.querySelector('[data-key="Space"]');
  fireButton.textContent = weapon.icon;
  fireButton.setAttribute("aria-label", "Fire " + weapon.name);
  fireButton.title = weapon.description;
  $("nitro-bar").style.width = p.nitro / p.maxNitro * 100 + "%";
  $("rpm-bar").style.width = Math.max(5, Math.min(100, Math.abs(p.speed) / 43 * 100)) + "%";
  $("sector").textContent = String(Math.min(3, Math.floor(p.t * 3) + 1)).padStart(2, "0");
  const feedback = $("driving-feedback");
  const charged = p.driftTier > 0;
  feedback.dataset.state = p.driftBoost > 0 ? "boost" : p.drifting ? charged ? "ready" : "drift" : p.assistBrake > 0.12 ? "braking" : "idle";
  $("drift-fill").style.width = Math.min(100, p.driftCharge / 1.4 * 100) + "%";
  $("driving-label").textContent = p.driftBoost > 0 ? "DRIFT BOOST" : p.drifting ? charged ? p.driftTier === 2 ? "SUPER CHARGED · RELEASE" : "CHARGED · RELEASE" : "HOLD THE SLIDE" : p.assistBrake > 0.12 ? "CORNER ASSIST · BRAKING" : "TAP TO TURN · HOLD TO DRIFT";
  $("steering-wheel").style.transform = `rotate(${-(p.visualSteer || 0) * 110}deg)`;
  const standings = race.standings();
  const leaders = standings.map((car, i) => `<div class="leader-row ${car.id === 0 ? "player" : ""}"><span class="place">${i + 1}</span><i class="driver-color" style="background:${car.color}"></i><span>${car.name}</span><span class="driver-status">${car.eliminated ? "OUT" : car.finished ? "FIN" : car.id === 0 ? getVehicle(p.vehicleId).name : car.respawn > 0 ? "WRECKED" : car.tactic || "RACING LINE"}</span></div>`).join("");
  if ($("leaderboard").innerHTML !== leaders) $("leaderboard").innerHTML = leaders;
  updateEngagementHUD(race);
  updateComboHUD(race);
  updateMayhemHUD(race);
  drawMinimap();
}
const mini = $("minimap").getContext("2d"), minimapBase = document.createElement("canvas");
minimapBase.width = 240;
minimapBase.height = 180;
let minimapTrack = null, minimapScale = 1;
function drawMinimap() {
  const track = world.track, bounds = track.bounds;
  if (minimapTrack !== track) {
    minimapTrack = track;
    minimapScale = Math.min(216 / bounds.width, 156 / bounds.depth);
    const base2 = minimapBase.getContext("2d"), map2 = (p2) => ({ x: 120 + (p2.x - bounds.centerX) * minimapScale, y: 90 + (p2.z - bounds.centerZ) * minimapScale });
    base2.clearRect(0, 0, 240, 180);
    base2.lineJoin = "round";
    base2.beginPath();
    track.samples.forEach((p2, i) => {
      const m2 = map2(p2);
      if (i === 0) base2.moveTo(m2.x, m2.y);
      else base2.lineTo(m2.x, m2.y);
    });
    base2.closePath();
    base2.strokeStyle = "#081b1f80";
    base2.lineWidth = 15;
    base2.stroke();
    base2.strokeStyle = "#c9ccac75";
    base2.lineWidth = 8;
    base2.stroke();
    base2.strokeStyle = "#394945";
    base2.lineWidth = 4;
    base2.stroke();
    for (const cut of track.shortcuts || []) {
      const a = map2(cut.start), b = map2(cut.end);
      base2.beginPath();
      base2.moveTo(a.x, a.y);
      base2.lineTo(b.x, b.y);
      base2.strokeStyle = "#f1c56e";
      base2.lineWidth = 2;
      base2.stroke();
    }
    for (const gap of track.gaps) {
      const a = map2(gap.start), b = map2(gap.end);
      base2.beginPath();
      base2.moveTo(a.x, a.y);
      base2.lineTo(b.x, b.y);
      base2.strokeStyle = "#131a20";
      base2.lineWidth = 9;
      base2.stroke();
      base2.setLineDash([2, 2]);
      base2.strokeStyle = "#ffbc65";
      base2.lineWidth = 3;
      base2.stroke();
      base2.setLineDash([]);
    }
    const p = track.at(0), m = map2(p);
    base2.save();
    base2.translate(m.x, m.y);
    base2.rotate(-Math.atan2(p.tx, p.tz));
    base2.fillStyle = "#ede8cb";
    base2.fillRect(-7, -2, 14, 4);
    base2.restore();
  }
  mini.clearRect(0, 0, 240, 180);
  mini.drawImage(minimapBase, 0, 0);
  for (const box2 of race.mayhem?.rareBoxes || []) {
    if (box2.claimed) continue;
    const x = 120 + (box2.x - bounds.centerX) * minimapScale, y = 90 + (box2.z - bounds.centerZ) * minimapScale;
    mini.beginPath();
    mini.moveTo(x, y - 5);
    mini.lineTo(x + 4, y);
    mini.lineTo(x, y + 5);
    mini.lineTo(x - 4, y);
    mini.closePath();
    mini.fillStyle = rareReady(box2, race.time) ? "#ffe29d" : "#6a624b";
    mini.fill();
    mini.strokeStyle = "#221b30";
    mini.lineWidth = 1.5;
    mini.stroke();
  }
  if (race.ghost?.mesh?.visible) {
    const p = race.ghost.mesh.position;
    mini.beginPath();
    mini.arc(120 + (p.x - bounds.centerX) * minimapScale, 90 + (p.z - bounds.centerZ) * minimapScale, 4, 0, Math.PI * 2);
    mini.strokeStyle = "#8debea";
    mini.lineWidth = 2;
    mini.stroke();
  }
  if (race.format.id === "sprint" && race.formatRules.gates < 8) {
    const gate = track.at((race.formatRules.gates + 1) / 4);
    mini.strokeStyle = "#99ffe0";
    mini.lineWidth = 2;
    mini.strokeRect(115 + (gate.x - bounds.centerX) * minimapScale, 85 + (gate.z - bounds.centerZ) * minimapScale, 10, 10);
  }
  for (let i = race.racers.length - 1; i >= 0; i--) {
    const car = race.racers[i];
    if (car.eliminated) continue;
    const x = 120 + (car.x - bounds.centerX) * minimapScale, y = 90 + (car.z - bounds.centerZ) * minimapScale;
    if (car.id === 0) {
      mini.beginPath();
      mini.arc(x, y, 7, 0, Math.PI * 2);
      mini.fillStyle = "#ff6d4240";
      mini.fill();
    }
    mini.beginPath();
    mini.arc(x, y, car.id === 0 ? 4 : 3.5, 0, Math.PI * 2);
    mini.fillStyle = car.color;
    mini.fill();
    mini.strokeStyle = car.id === 0 ? "#fff2d7" : "#283530";
    mini.lineWidth = 1.5;
    mini.stroke();
  }
}
function handleAction(action) {
  audio.init();
  audio.fx("click");
  if (action === "use-item") race.mayhem?.use(race.player);
  if (action === "dismiss-coach") race.coach?.complete(race.coach.current?.id);
  if (action === "reset-car" && screen === "race" && !race.paused && !race.finished && race.countdown <= 0) race.reset();
  if (action === "finish-results") finishShow.results();
  if (action === "highlight-replay") finishShow.replay();
  if (action === "highlight-play") finishShow.play();
  if (action === "highlight-video") finishShow.saveVideo();
  if (action === "highlight-card") finishShow.saveImage().catch(() => toast("Could not save the image. Please try again."));
  if (action === "race") startRace(modalType === "results" ? lastRaceOptions : {});
  if (action === "home") goHome();
  if (action === "garage") goGarage();
  if (action === "tour") goTour();
  if (action === "driver") {
    intro.open(true);
    audio.updateEngine(0, false, false, false);
  }
  if (action === "howto") showHelp();
  if (action === "close-help") {
    if (modalReturn === "pause") showPause();
    else closeModal();
  }
  if (action === "pause") pause();
  if (action === "resume") resume();
  if (action === "restart") startRace(lastRaceOptions);
  if (action === "close-champion" || action === "close-events") closeModal();
  if (action === "events") showEvents();
  if (action === "trials") showTrials();
  if (action === "close-trials") closeModal();
  if (action === "trial-start") {
    if (trialView.imported) startChallenge(trialView.entry, trialView.targetTime);
    else startEvent("time-attack", trialView.entry.trackId);
  }
  if (action === "trial-copy-code") copyTrial(false);
  if (action === "trial-copy-link") copyTrial(true);
  if (action === "trial-share-result" && lastTrialResult) showTrials(encodeChallenge(lastTrialResult.trial, lastTrialResult.time));
  if (action === "trial-clear-confirm") openModal("clear-ghosts", '<span class="eyebrow">LOCAL GHOST STORAGE</span><h2 id="modal-title">CLEAR THE <span>GHOSTS?</span></h2><p class="modal-intro">This removes the six saved ghost recordings from this browser. Your career, winnings, upgrades and circuit event records remain saved.</p><div class="modal-actions"><button class="button button-primary" data-action="trials">KEEP GHOSTS</button><button class="button button-secondary" data-action="trial-clear">CLEAR GHOSTS</button></div>');
  if (action === "trial-clear") {
    toast(clearGhosts() ? "Local ghosts cleared." : "This browser could not clear its ghosts.");
    showTrials();
  }
  if (action === "cup-next") startCupRound();
  if (action === "cup-abandon-confirm") openModal("abandon-cup", '<span class="eyebrow">LEAVE THE CHAMPIONSHIP?</span><h2 id="modal-title">HANG UP <span>THE KEYS?</span></h2><p class="modal-intro">Winnings and tour points already earned are yours to keep. You will lose this cup’s standings and its completion bonus.</p><div class="modal-actions"><button class="button button-primary" data-action="events">KEEP RACING</button><button class="button button-secondary" data-action="cup-abandon">ABANDON CUP</button></div>');
  if (action === "cup-abandon") {
    abandonCup(save);
    persist();
    showEvents();
  }
  if (action === "quit") goHome();
  if (action === "audio") {
    audio.setMuted(!audio.muted);
    save.settings.muted = audio.muted;
    persist();
    updateAudioButton();
    toast(audio.muted ? "Audio muted · M to turn it up" : "Sound on. Turn it up.");
  }
  if (action === "fullscreen") {
    if (document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(() => toast("Fullscreen is unavailable in this browser."));
  }
}
document.addEventListener("click", (event) => {
  const eventWorld = event.target.closest("[data-event-planet]");
  if (eventWorld) {
    showEvents(eventWorld.dataset.eventPlanet);
    return;
  }
  const cup = event.target.closest("[data-enter-cup]");
  if (cup && !cup.disabled) {
    enterCup(cup.dataset.enterCup);
    return;
  }
  const format = event.target.closest("[data-start-format]");
  if (format && !format.disabled) {
    startEvent(format.dataset.startFormat, format.dataset.eventTrack);
    return;
  }
  const champion = event.target.closest("[data-champion]");
  if (champion) {
    showChampion(champion.dataset.champion);
    return;
  }
  const greeting = event.target.closest("[data-champion-voice]");
  if (greeting) {
    audio.init();
    audio.playChampionGreeting(greeting.dataset.championVoice);
    return;
  }
  const showdown = event.target.closest("[data-showdown]");
  if (showdown) {
    startShowdown(showdown.dataset.showdown);
    return;
  }
  const action = event.target.closest("[data-action]");
  if (action) {
    handleAction(action.dataset.action);
    return;
  }
  const upgrade = event.target.closest("[data-upgrade]");
  if (upgrade) {
    const result = buyUpgrade(save, upgrade.dataset.upgrade);
    if (result.ok) {
      audio.fx("upgrade");
      toast(`${result.name} upgraded to stage ${result.level}. Make some trouble.`);
      if (!result.persisted) toast("Upgrade installed, but this browser could not save progress.");
      updateWallet();
      renderGarage();
    } else {
      audio.fx("empty");
      toast(result.reason);
    }
    return;
  }
  const swatch = event.target.closest("[data-color]");
  if (swatch) {
    save.color = Number(swatch.dataset.color);
    world.garageCar.userData.paint.color.set(PAINTS[save.color]);
    race.player.mesh.userData.paint.color.set(PAINTS[save.color]);
    persist();
    renderGarage();
    audio.fx("click");
  }
});
document.addEventListener("submit", (event) => {
  if (event.target.id !== "trial-import-form") return;
  event.preventDefault();
  const input = $("trial-import").value, parsed = decodeChallenge(input);
  if (parsed.ok) {
    trialView = { entry: parsed.entry, imported: true, targetTime: parsed.targetTime, error: null };
    openModal("trials", trialsMenu(trialView));
  } else {
    $("trial-error").textContent = parsed.reason;
    $("trial-import").focus();
  }
});
document.addEventListener("input", (event) => {
  const el = event.target;
  if (el.id === "music-volume") {
    save.settings.music = Number(el.value) / 100;
    audio.setVolume("music", save.settings.music);
    persist();
  }
  if (el.id === "sfx-volume") {
    save.settings.sfx = Number(el.value) / 100;
    audio.setVolume("sfx", save.settings.sfx);
    persist();
  }
});
document.addEventListener("change", (event) => {
  const el = event.target;
  if (el.id === "event-track") {
    showEvents(eventsPlanet, el.value);
    $("event-track").focus();
  }
  if (el.id === "race-coach-setting") {
    save.settings.coach = el.value;
    persist();
  }
  if (el.id === "corner-assist") {
    save.settings.cornerAssist = el.checked;
    persist();
  }
  if (el.id === "difficulty") {
    save.settings.difficulty = el.value;
    persist();
  }
  if (el.id === "driver-radio") {
    save.settings.radio = el.checked;
    audio.radioEnabled = el.checked;
    persist();
  }
  if (el.id === "announcer") {
    save.settings.announcer = el.checked;
    audio.speechEnabled = el.checked;
    persist();
  }
});
window.addEventListener("keydown", (event) => {
  if (arcadeMenu?.isOpen || cloudLoading || resetting) return;
  if (intro?.active) {
    intro.key(event);
    return;
  }
  if (["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
    if (event.code === "Escape" && ["trials", "clear-ghosts", "events"].includes(modalType)) closeModal();
    return;
  }
  if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space", "ShiftLeft", "ShiftRight", "KeyX", "KeyE"].includes(event.code)) event.preventDefault();
  if (modalType && event.code === "Tab") {
    const focusables = [...$("modal-content").querySelectorAll("button:not(:disabled),input,select")];
    const first = focusables[0], last = focusables.at(-1);
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last?.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first?.focus();
    }
    return;
  }
  if (event.repeat) {
    if (screen === "race" && !race.paused) race.pressKey(event.code);
    return;
  }
  if (event.code === "KeyM") {
    handleAction("audio");
    return;
  }
  if (event.code === "Escape" || event.code === "KeyP") {
    if (["podium", "replay"].includes(modalType)) finishShow.results();
    else if (["champion", "events", "abandon-cup", "trials", "clear-ghosts"].includes(modalType)) closeModal();
    else if (modalType === "help") {
      if (modalReturn === "pause") showPause();
      else closeModal();
    } else if (screen === "race" && !race.finished) pause();
    else if (screen === "tour") goHome();
    return;
  }
  if (event.code === "Enter" && screen === "home" && !modalType && document.activeElement?.tagName !== "BUTTON") {
    startRace();
    return;
  }
  if (screen === "race" && !race.paused && !race.finished) {
    race.pressKey(event.code);
    if (event.code === "KeyR" && race.countdown <= 0) race.reset();
  }
});
window.addEventListener("keyup", (event) => race?.keys.delete(event.code));
window.addEventListener("blur", () => {
  audio.stopDriverGreeting();
  race?.releaseControls();
  if (screen === "race" && !race.paused && !race.finished) pause();
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    if (finishShow?.exportState) {
      finishShow.results();
      toast("Video export cancelled when the tab was hidden. You can replay it again.");
    }
    audio.stopDriverGreeting();
    race?.releaseControls();
    if (screen === "race" && !race.paused && !race.finished) pause();
  }
});
for (const button of document.querySelectorAll("[data-key]")) {
  button.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    button.setPointerCapture(event.pointerId);
    race.pressKey(button.dataset.key);
    audio.init();
  });
  for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) button.addEventListener(type, (event) => {
    event.preventDefault();
    race.keys.delete(button.dataset.key);
  });
}
async function boot() {
  try {
    let frame = function(now) {
      requestAnimationFrame(frame);
      const rawElapsed = (now - previous) / 1e3, elapsed = Math.max(0, Math.min(rawElapsed, 0.1));
      previous = now;
      accumulator += elapsed;
      total += elapsed;
      if (intro.active) {
        accumulator = 0;
        return;
      }
      world.sampleFrame(rawElapsed, !document.hidden && !race.paused && (screen !== "race" || race.countdown <= 0));
      while (accumulator >= 1 / 60) {
        race.update(1 / 60);
        accumulator -= 1 / 60;
      }
      race.interpolate(race.paused ? 1 : accumulator * 60);
      if (messageTimer > 0 && !race.paused) {
        messageTimer -= elapsed;
        if (messageTimer <= 0) $("race-message").style.opacity = 0;
      }
      if (screen === "race") {
        hudClock += elapsed;
        if (hudClock > 0.09) {
          hudClock = 0;
          updateHUD();
        }
      }
      world.update(race.paused ? 0 : elapsed, total, race.player);
      if (screen === "race") {
        const p = race.player;
        playerProjection.copy(p.mesh.position);
        playerProjection.y += 5.1;
        playerProjection.project(world.camera);
        playerMarker.style.transform = `translate3d(${(playerProjection.x + 1) * innerWidth / 2}px,${(-playerProjection.y + 1) * innerHeight / 2}px,0) translate(-50%,-100%)`;
        playerMarker.style.opacity = p.respawn > 0 ? "0" : "1";
        $("race-hud").classList.toggle("boosting", p.boosting && !race.paused);
      }
    };
    await openCloud();
    await Promise.race([document.fonts.ready, new Promise((resolve) => setTimeout(resolve, 1800))]);
    world = new World($("world"), save.campaign.selectedTrack);
    garage = new Garage(save, world, audio, { toast, updateWallet });
    race = new Race(world, audio, save, { message, countdown: (value) => {
      if (value) {
        $("countdown").textContent = value;
        $("countdown").classList.remove("hidden");
      } else $("countdown").classList.add("hidden");
    }, finish, damage: () => {
      const hud = $("race-hud");
      hud.classList.remove("damage-flash");
      void hud.offsetWidth;
      hud.classList.add("damage-flash");
    } });
    finishShow = new FinishPresentation(world, audio, { openModal, toast });
    tour = new TourMenu(save, world, { chooseCircuit });
    audio.setPlanet?.(getCircuit(save.campaign.selectedTrack).planet);
    showScreen("home");
    updateAudioButton();
    intro = new Intro(save, audio, { toast, persist, updateAudio: updateAudioButton, finish: (launch) => {
      audio.setPlanet(world.track.planet);
      if (initialChallengeCode) {
        const code = initialChallengeCode;
        initialChallengeCode = null;
        goHome();
        showTrials(code);
        return;
      }
      if (launch) {
        startRace();
        $("race-hud").tabIndex = -1;
        $("race-hud").focus({ preventScroll: true });
      } else {
        goHome();
        $("home").querySelector('[data-action="race"]').focus({ preventScroll: true });
      }
    } });
    analytics.loaded();
    if (new URLSearchParams(location.search).has("test")) window.__RIFF__ = { world, race, save, audio, get saves() {
      return saves;
    }, finishShow, garage, tour, intro, drivers: DRIVERS, getDriver, champions: CHAMPIONS, showChampion, startShowdown, showEvents, startEvent,
 showTrials, startChallenge, enterCup, startCupRound, planets: PLANETS, circuits: CIRCUITS, chooseCircuit, goTour, planetUnlocked, tourComplete,
 vehicles: VEHICLES, vehicleStats, startRace, goHome, goGarage, updateHUD, buyUpgrade: (key) => {
      const result = buyUpgrade(save, key);
      updateWallet();
      renderGarage();
      return result;
    }, get screen() {
      return screen;
    }, get modal() {
      return modalType;
    } };
    if (initialChallengeCode && !intro.active) {
      const code = initialChallengeCode;
      initialChallengeCode = null;
      showTrials(code);
    }
    const playerMarker = $("player-marker");
    playerMarker.style.left = "0";
    playerMarker.style.top = "0";
    let previous = performance.now(), accumulator = 0, hudClock = 0, total = 0;
    requestAnimationFrame(frame);
    setTimeout(() => {
      $("loading").style.opacity = "0";
      setTimeout(() => $("loading").classList.add("hidden"), 550);
    }, 250);
  } catch (error) {
    console.error(error);
    $("loading").innerHTML = '<div class="loading-logo">RIFF<span>RALLY</span></div><p style="padding:30px;text-align:center;max-width:500px;line-height:1.7">The engine couldn’t start. This game needs a browser with WebGL enabled.<br>Try a recent version of Chrome, Edge, Firefox, or Safari.</p><button class="button button-primary" onclick="location.reload()">TRY AGAIN</button>';
  }
}
boot();
async function openCloud() {
  const suspend = () => {
    race?.releaseControls();
    if (screen === "race" && !race.paused && !race.finished) pause();
  };
  const apply = (state) => {
    suspend();
    const next = fromCloud(state ?? adapter.fresh(), save.settings);
    for (const key of Object.keys(save)) delete save[key];
    Object.assign(save, next);
    if (world) {
      cloudLoading = true;
      location.reload();
    }
  };
  try {
    const seed = readGuest(arcadeProgress);
    saves = createGameSaves({
      gameId: "riff-rally",
      schemaVersion: 1,
      validate: adapter.validate,
      merge: adapter.mergeRecords,
      onIdentity({ loading, snapshot }) {
        cloudLoading = loading;
        if (loading) suspend();
        else apply(snapshot);
      },
      onApply: apply
    });
    createGameScores({ saves, sample: () => cloudLoading || resetting ? null : { combo: Math.max(save.style?.best || 0, race && !race.demo && !race.challenge ? race.combo?.best || 0 : 0) },
 isPlaying: () => screen === "race" && !race.paused && !race.finished && !cloudLoading });
    await saves.open(adapter.hasProgress(seed) ? seed : null);
    const ghostKey = () => saves.uid ? `riff-rally-ghosts-v1:account:${saves.uid}` : null;
    const ghostStorage2 = () => saves.auth.persistence() === "local" ? localStorage : sessionStorage;
    useProgressStorage({
      getItem(key) {
        if (key === "riff-rally-save-v1") return JSON.stringify(save);
        if (key === "riff-rally-ghosts-v1") return ghostKey() ? ghostStorage2().getItem(ghostKey()) : arcadeProgress.getItem(key);
        throw new Error("Unknown game key.");
      },
      setItem(key, value) {
        if (cloudLoading || resetting) throw new Error("Progress writes are paused.");
        if (key === "riff-rally-save-v1") {
          const next = JSON.parse(value);
          localStorage.setItem("riff-rally-device-settings", JSON.stringify(next.settings));
          void saves.stage(toCloud(next)).catch(() => toast("Progress could not be saved. Keep this tab open."));
        } else if (key === "riff-rally-ghosts-v1") {
          if (ghostKey()) ghostStorage2().setItem(ghostKey(), value);
          else arcadeProgress.setItem(key, value);
        } else throw new Error("Unknown game key.");
      },
      removeItem(key) {
        if (key !== "riff-rally-ghosts-v1") throw new Error("Use the confirmed reset.");
        if (ghostKey()) ghostStorage2().removeItem(ghostKey());
        else arcadeProgress.removeItem(key);
      }
    });
  } catch (error) {
    if (new URLSearchParams(location.search).has("test")) window.__CLOUD_ERROR__ = error.message;
    if (saves) saves.dispose();
    saves = null;
    cloudLoading = false;
    toast("Cloud saves unavailable. Playing with device progress.");
  }
  arcadeMenu = mountGameMenu({
    accountApi: saves?.auth
  });
}
