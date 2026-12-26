// A slow, minor-key salon waltz. The bass and upper line move independently.
const bars = [
  [38,53,57,62], [33,52,57,61], [38,53,57,64], [36,52,55,60],
  [34,50,53,57], [31,50,55,58], [33,52,55,61], [33,52,57,61],
  [38,53,57,62], [41,53,57,60], [36,52,55,58], [41,53,57,60],
  [34,53,57,62], [31,50,55,58], [33,52,55,61], [38,53,57,62],
];
const melody = [69,67,65,64,62,65,64,61,62,69,72,69,70,67,64,62,74,73,72,69,70,69,67,64,65,64,62,60,62,58,61,62];
const storageKey = 'last-encore:mix:v1';
export const prefs = { mute:false, music:48, effects:68 };
try {
  const p = JSON.parse(localStorage.getItem(storageKey));
  if (p?.mute === true) prefs.mute = true;
  for (const k of ['music','effects']) if (Number.isInteger(p?.[k]) && p[k]>=0 && p[k]<=100) prefs[k]=p[k];
} catch {}
let ctx, music, effects, timer, beat = 0, next = 0, stopped = true, overlay = false, duck = false;
let chapter = 0;
export function setChapter(n) {
  if (chapter===n) return;
  chapter=n;
  beat=0;
}
// Transpose and re-orchestrate the theme as the investigation moves through the night.
const arrangements = [[0,.374],[-2,.343],[3,.445],[-5,.284],[5,.334],[0,.415]];
const voices = new Set();
function voice(bus, midi, offset, duration, level, bowed = false) {
  if (!ctx || stopped || voices.size >= 32 || !bus) return;
  const t = ctx.currentTime + offset, freq = 440 * 2 ** ((midi - 69) / 12);
  const osc = ctx.createOscillator(), env = ctx.createGain();
  voices.add(osc);
  osc.frequency.value = freq;
  osc.type = bowed ? 'triangle' : 'sine';
  env.gain.setValueAtTime(.00001, t);
  env.gain.exponentialRampToValueAtTime(level, t + (bowed ? .38 : .011));
  env.gain.exponentialRampToValueAtTime(.00001, t + duration);
  osc.connect(env).connect(bus);
  osc.onended = () => { voices.delete(osc); osc.disconnect(); env.disconnect(); };
  osc.start(t); osc.stop(t + duration + .01);
}
function piano(bus, midi, offset, volume) {
  voice(bus, midi, offset, 2.75, volume);
  voice(bus, midi+12.04, offset, 1.25, volume*.29);
  voice(bus, midi+19, offset, .6, volume*.11);
}
function schedule() {
  if (stopped || !prefs.music) return;
  if (next < ctx.currentTime) next = ctx.currentTime;
  while (next < ctx.currentTime + .18) {
    const [transpose,tempo]=arrangements[chapter];
    const bar = Math.floor(beat/6), pulse = beat%6, chord = bars[bar%16].map(n=>n+transpose);
    const offset = next - ctx.currentTime + .015;
    if (pulse === 0) {
      piano(music,chord[0],offset,.16);
      voice(music,chord[1]-12,offset,3.6,.06,true);
      if (bar%4!==3) piano(music,melody[bar]+transpose,offset+.05,.105);
      if (chapter===2 || chapter===5) voice(music,chord[3],offset,3.9,.044,true);
    } else if (pulse===2 || pulse===4) {
      piano(music,chord[pulse===2?1:2],offset,.085);
      if ((bar+pulse)%3) piano(music,chord[3],offset+.045,.062);
    } else if (pulse===5 && bar%4!==2) {
      piano(music,melody[(bar+1)%32]+transpose+(bar%2 ? 2 : -1),offset,.05);
    }
    if (chapter===3 && pulse%2) voice(music,chord[0]+12,offset,.19,.078);
    if (chapter===4 && pulse===1) piano(music,chord[2]+12,offset,.05);
    next += tempo + (pulse === 5 ? .04 : 0);
    beat = (beat + 1) % 192;
  }
}
export function soundState(blocked=overlay, quiet=duck) {
  overlay = blocked; duck = quiet;
  if (!ctx) return;
  const inactive = overlay || document.hidden || !document.hasFocus() || prefs.mute;
  music.gain.setTargetAtTime((duck ? .22 : .85) * prefs.music/100,ctx.currentTime,.055);
  effects.gain.setTargetAtTime(prefs.effects/100,ctx.currentTime,.012);
  if (inactive === stopped) return;
  stopped = inactive;
  if (stopped) {
    clearInterval(timer);
    void ctx.suspend().catch(()=>{});
  } else {
    void ctx.resume().catch(()=>{});
    schedule();
    timer = setInterval(schedule,100);
  }
}
export function unlock() {
  try {
    if (!ctx) {
      ctx = new AudioContext();
      music = ctx.createGain(); effects = ctx.createGain();
      music.connect(ctx.destination); effects.connect(ctx.destination);
    }
    soundState();
    if (!stopped && ctx.state === 'suspended') void ctx.resume().catch(()=>{});
  } catch { /* Sound is optional. */ }
}
export function adjust(key, value) {
  prefs[key] = value;
  try { localStorage.setItem(storageKey, JSON.stringify(prefs)); } catch {}
  soundState();
}
const cues = {
  objection:[38,45,53,61], page:[55,62], move:[43,50,55], clue:[74,81,86], lie:[57,60,64,69],
  miss:[46,45], win:[50,57,62,65,69,74,77,81], lock:[32,52], tick:[74], splash:[80,75,82],
};
export function sound(key) {
  if (stopped || !prefs.effects) return;
  const short = key==='tick' || key==='page' || key==='lock';
  (cues[key] || []).forEach((n,i)=>voice(effects,n,i*(short?.035:.096),short?.15:1.65,short?.09:.13));
}
export function playNotes(letters, rate=1) {
  if (stopped || !prefs.effects) return;
  [...letters].forEach((n,i)=>piano(effects,60+[0,2,4,5,7,9,11]['CDEFGAB'.indexOf(n)]+12*Math.log2(rate),i*.36/rate,.21));
}
