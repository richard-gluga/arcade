import { roadAt } from "./core.js";
export const PREF_KEY = "sunset-slipstream:controls:v1";
export const ACTIONS = { throttle: "Accelerate", brake: "Brake", left: "Steer left", right: "Steer right", boost: "Nitro", pause: "Pause", restart: "Restart trial",
 mute: "Mute" };
export const DEFAULT_KEYS = { throttle: ["ArrowUp", "KeyW"], brake: ["ArrowDown", "KeyS"], left: ["ArrowLeft", "KeyA"], right: ["ArrowRight",
 "KeyD"], boost: ["Space"], pause: ["KeyP"], restart: ["KeyR"], mute: ["KeyM"] };
export const defaults = () => ({ keys: structuredClone(DEFAULT_KEYS), sensitivity: 1, deadzone: 0.15, steeringAssist: false, brakeAssist: false,
 autoThrottle: false, reducedMotion: globalThis.matchMedia?.("(prefers-reduced-motion: reduce)").matches || false, hud: 1, touchSize: 1, touchLayout: "standard",
 highContrast: false, intros: true });
const clamp = (n, a, b) => Math.max(a, Math.min(b, n));
export const validKey = (k) => typeof k === "string" && /^(Key[A-Z]|Digit[0-9]|Arrow(Up|Down|Left|Right)|Space|Shift(Left|Right)|Control(Left|Right))$/.test(k);
export const keyName = (k) => k === "Space" ? "SPACE" : k.replace("Arrow", "").replace("Key", "").replace("Digit", "").replace("Left", " L").replace("Right",
 " R").toUpperCase();
export function normalizePrefs(raw) {
  const p = defaults();
  if (!raw || typeof raw !== "object") return p;
  for (const k of ["steeringAssist", "brakeAssist", "autoThrottle", "reducedMotion", "highContrast", "intros"]) if (typeof raw[k] === "boolean") p[k] = raw[k];
  for (const [k, a, b] of [["sensitivity", 0.5, 1.5], ["deadzone", 0.05, 0.4], ["hud", 1, 1.3], ["touchSize", 0.85, 1.15]]) if (Number.isFinite(raw[k])) p[k] = clamp(raw[k],
 a, b);
  if (["standard", "left-handed"].includes(raw.touchLayout)) p.touchLayout = raw.touchLayout;
  if (raw.keys && Object.keys(ACTIONS).every((k) => Array.isArray(raw.keys[k]) && raw.keys[k].length <= 2 && raw.keys[k].every(validKey)) && new Set(Object.values(raw.keys).flat()).size === Object.values(raw.keys).flat().length) p.keys = structuredClone(raw.keys);
  return p;
}
export function bindKey(p, action, code) {
  if (!Object.hasOwn(ACTIONS, action) || !validKey(code)) return false;
  for (const k of Object.keys(ACTIONS)) p.keys[k] = p.keys[k].filter((v) => v !== code);
  p.keys[action] = [code];
  return true;
}
export function gamepadInput(pad, deadzone = 0.15) {
  const value = (i) => clamp(Number(pad?.buttons?.[i]?.value) || 0, 0, 1), axis = clamp(Number(pad?.axes?.[0]) || 0, -1, 1), steer = Math.abs(axis) <= deadzone ? 0 : Math.sign(axis) * (Math.abs(axis) - deadzone) / (1 - deadzone);
  return { steer: steer || value(15) - value(14), throttle: value(7), brake: value(6), boost: value(0) > 0.4 };
}
export function assistedInput(raw, p, run) {
  const input = { ...raw, steer: clamp(raw.steer * p.sensitivity, -1, 1) };
  if (!run || run.status !== "racing") return input;
  if (p.autoThrottle && !input.brake) input.throttle = Math.max(Number(input.throttle), 1);
  if (p.steeringAssist) {
    const bend = roadAt(run.distance + 1100, run.track ?? null).curve, correction = bend * Math.pow(run.speed / 9800, 2) * 0.24 - clamp(run.x,
 -1.5, 1.5) * 0.32;
    input.steer = clamp(input.steer + correction, -1, 1);
  }
  if (p.brakeAssist) {
    const bend = Math.max(...[2500, 5e3, 8e3].map((z) => Math.abs(roadAt(run.distance + z, run.track ?? null).curve)));
    if (bend > 0.65 && run.speed > 10500 / (1 + bend * 0.28)) {
      input.brake = Math.max(Number(input.brake), 0.7);
      input.throttle = 0;
      input.boost = false;
    }
  }
  return input;
}
export class DriverControls {
  constructor() {
    try {
      this.prefs = normalizePrefs(JSON.parse(localStorage.getItem(PREF_KEY)));
    } catch {
      this.prefs = defaults();
    }
    this.pad = null;
    this.previous = [];
    this.connected = false;
    this.capture = null;
  }
  save() {
    try {
      localStorage.setItem(PREF_KEY, JSON.stringify(this.prefs));
    } catch {
    }
    this.apply();
  }
  apply() {
    const p = this.prefs, style = document.documentElement.style;
    style.setProperty("--hud-scale", p.hud);
    style.setProperty("--touch-scale", p.touchSize);
    document.body.classList.toggle("reduce-motion", p.reducedMotion);
    document.body.classList.toggle("high-contrast", p.highContrast);
    document.body.classList.toggle("left-handed", p.touchLayout === "left-handed");
  }
  action(code) {
    return Object.keys(ACTIONS).find((k) => this.prefs.keys[k].includes(code));
  }
  poll() {
    let pads = [];
    try {
      pads = navigator.getGamepads?.() || [];
    } catch {
    }
    const pad = Array.from(pads).find((p) => p?.connected && p.mapping === "standard");
    const lost = this.connected && !pad;
    this.pad = pad || null;
    this.connected = !!pad;
    const current = pad ? pad.buttons.map((b) => b.pressed || b.value > 0.5) : [], pressed = current.map((v, i) => v && !this.previous[i]);
    this.previous = current;
    return { pressed, lost, input: gamepadInput(pad, this.prefs.deadzone) };
  }
  read(keys, pointers, pad, run) {
    const held = (k) => this.prefs.keys[k].some((code) => keys.has(code)) || [...pointers.values()].includes(k);
    return assistedInput({ steer: (held("right") ? 1 : 0) - (held("left") ? 1 : 0) || pad.steer, throttle: Math.max(held("throttle") ? 1 : 0,
 pad.throttle), brake: Math.max(held("brake") ? 1 : 0, pad.brake), boost: held("boost") || pad.boost }, this.prefs, run);
  }
  html() {
    const p = this.prefs;
    return `<p class="garage-note">Keyboard, standard Xbox / PlayStation controllers and touch. Escape always pauses. Controller: left stick / D-pad steer, RT / R2 gas, LT / L2 brake, A / Cross nitro, Start menu, Y / Triangle restart. In menus use D-pad, A / Cross to select, B / Circle to go back.</p><p id="controller-status" role="status">${this.connected ? "CONTROLLER CONNECTED" : "Press a controller button to connect. Click or tap once to enable audio."}</p><div class="binding-grid">${Object.entries(ACTIONS).map(([key,
 label]) => `<button data-bind="${key}"><span>${label}</span><b>${p.keys[key].map(keyName).join(" / ") || "UNBOUND"}</b></button>`).join("")}</div><p id="binding-status" role="status">Choose an action, then press a key. Escape cancels.</p><div class="settings">${[["sensitivity",
 "Steering sensitivity", 0.5, 1.5, 0.05], ["deadzone", "Controller stick deadzone", 0.05, 0.4, 0.05], ["hud", "HUD text size", 1, 1.3, 0.1],
 ["touchSize", "Touch button size", 0.85, 1.15, 0.05]].map(([key, label, min, max, step]) => `<label>${label}<output id="pref-value-${key}">${Math.round(p[key] * 100)}%</output><input data-pref="${key}" aria-label="${label}" type="range" min="${min}" max="${max}" step="${step}" value="${p[key]}"></label>`).join("")}<label>Touch layout<select data-pref="touchLayout"><option value="standard" ${p.touchLayout === "standard" ? "selected" : ""}>Steering left</option><option value="left-handed" ${p.touchLayout === "left-handed" ? "selected" : ""}>Steering right</option></select></label>${[["steeringAssist",
 "Steering assistance"], ["brakeAssist", "Corner braking assistance"], ["autoThrottle", "Automatic acceleration"], ["reducedMotion", "Reduced motion"],
 ["highContrast", "High-contrast HUD"], ["intros", "Race introductions"]].map(([key, label]) => `<label>${label}<input type="checkbox" data-pref="${key}" ${p[key] ? "checked" : ""}></label>`).join("")}</div><p class="garage-note">Assists help with driving inputs; your car and saved setup stay the same. All cues also use text and symbols. Preferences stay on this device.</p><button id="controls-reset">RESTORE DEFAULT CONTROLS</button><button id="controls-back" class="primary">DONE <span>→</span></button>`;
  }
}
