// Keystone — Calm Acoustic-Ambient Web Audio Soundtrack & Multi-Layered Tactile SFX Engine

const AUDIO_KEY = 'keystone:audio:v1';

// 4-Section, 16-Chord Meditative Progression (Cmaj9 -> Am9 -> Fmaj7 -> G6 -> Em9 -> Asus2 -> Dm9 -> G13...)
// Frequencies in Hz: [BassRoot, WarmPad1, WarmPad2, Melody/Arp1, Melody/Arp2, HighBell]
const CALM_PROGRESSION = [
  // Section A: Morning Meadow
  [130.81, 261.63, 329.63, 392.00, 493.88, 587.33], // Cmaj9
  [110.00, 220.00, 261.63, 329.63, 392.00, 493.88], // Am9
  [87.31,  174.61, 261.63, 329.63, 392.00, 523.25], // Fmaj9
  [98.00,  196.00, 246.94, 329.63, 392.00, 587.33], // G6/9
  // Section B: Sunlit Water
  [82.41,  164.81, 246.94, 329.63, 392.00, 587.33], // Em9
  [110.00, 220.00, 246.94, 329.63, 440.00, 659.25], // Asus2
  [73.42,  220.00, 261.63, 349.23, 440.00, 523.25], // Dm9
  [98.00,  196.00, 293.66, 349.23, 440.00, 587.33], // G9sus4
  // Section C: Evening Timber
  [87.31,  220.00, 261.63, 349.23, 440.00, 659.25], // Fmaj13
  [82.41,  196.00, 246.94, 329.63, 392.00, 493.88], // Em7
  [73.42,  174.61, 261.63, 329.63, 440.00, 523.25], // Dm11
  [130.81, 261.63, 329.63, 392.00, 523.25, 659.25], // Cmaj7
  // Section D: Starlight Observatory
  [110.00, 220.00, 293.66, 392.00, 493.88, 659.25], // Am11
  [87.31,  174.61, 261.63, 329.63, 440.00, 587.33], // F6/9
  [98.00,  196.00, 246.94, 293.66, 440.00, 587.33], // G6/9
  [130.81, 261.63, 293.66, 392.00, 493.88, 587.33], // Cmaj9
];

const PENTATONIC_RATIOS = [1, 1.122, 1.26, 1.498, 1.682];

export class KeystoneAudio {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.compressor = null;
    this.musicGain = null;
    this.musicFilter = null;
    this.reverbNode = null;
    this.reverbSend = null;
    this.sfxGain = null;
    this.noiseBuffer = null;

    this.unlocked = false;
    this.active = false;
    this.track = 'title';
    this.stepIndex = 0;
    this.nextNoteTime = 0;
    this.loopTimer = null;
    this.activeVoices = 0;
    this.placeCombo = 0;
    this.lastPlaceTime = 0;
    this.lastSfxAt = new Map();

    this.prefs = {
      muted: false,
      music: 0.65,
      sfx: 0.78,
    };
    this._loadPrefs();
  }

  _loadPrefs() {
    try {
      const raw = localStorage.getItem(AUDIO_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (typeof parsed?.muted === 'boolean') this.prefs.muted = parsed.muted;
        if (Number.isFinite(parsed?.music)) this.prefs.music = Math.max(0, Math.min(1, parsed.music));
        if (Number.isFinite(parsed?.sfx)) this.prefs.sfx = Math.max(0, Math.min(1, parsed.sfx));
      }
    } catch {
      // Keep defaults
    }
  }

  savePrefs() {
    try {
      localStorage.setItem(AUDIO_KEY, JSON.stringify(this.prefs));
    } catch {
      // Ignore storage error
    }
    this._applyGains();
  }

  _buildAudioGraph(ctx) {
    // Gentle master dynamics limiter so layered chords & SFX never clip
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -10;
    comp.knee.value = 14;
    comp.ratio.value = 3.5;
    comp.attack.value = 0.008;
    comp.release.value = 0.18;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.85;

    // Warm low-pass filter on music bus for soothing felt-piano / acoustic guitar tone
    const musicFilter = ctx.createBiquadFilter();
    musicFilter.type = 'lowpass';
    musicFilter.frequency.value = 2300;
    musicFilter.Q.value = 0.55;

    const musicGain = ctx.createGain();
    musicGain.gain.value = 0.45;

    const sfxGain = ctx.createGain();
    sfxGain.gain.value = 0.72;

    // Velvet 2.0-second stereo room reverb impulse for lush ambient tail
    const sampleRate = ctx.sampleRate;
    const revLen = Math.floor(sampleRate * 2.0);
    const impulse = ctx.createBuffer(2, revLen, sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const data = impulse.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < revLen; i++) {
        const t = i / revLen;
        const env = Math.pow(1 - t, 2.8) * (i < 400 ? i / 400 : 1);
        const white = (Math.random() * 2 - 1) * env * 0.36;
        // One-pole low-pass dampens high frequencies like warm wooden concert walls
        lp = lp * 0.76 + white * 0.24;
        data[i] = lp;
      }
    }
    const reverbNode = ctx.createConvolver();
    reverbNode.buffer = impulse;

    const reverbSend = ctx.createGain();
    reverbSend.gain.value = 0.34;

    // Pink-ish noise buffer for organic wood, stone, water, pneumatic & brush SFX
    const noiseLen = Math.floor(sampleRate * 1.2);
    const noiseBuf = ctx.createBuffer(1, noiseLen, sampleRate);
    const nData = noiseBuf.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0;
    for (let i = 0; i < noiseLen; i++) {
      const w = Math.random() * 2 - 1;
      b0 = 0.99765 * b0 + w * 0.099046;
      b1 = 0.96300 * b1 + w * 0.2965164;
      b2 = 0.57000 * b2 + w * 1.0526913;
      nData[i] = Math.max(-0.95, Math.min(0.95, (b0 + b1 + b2 + w * 0.1848) * 0.18));
    }

    musicFilter.connect(musicGain);
    musicFilter.connect(reverbSend);
    reverbSend.connect(reverbNode);
    reverbNode.connect(musicGain);

    musicGain.connect(masterGain);
    sfxGain.connect(masterGain);
    // Subtle room send from SFX too so wooden knocks feel placed inside the 3D valley!
    const sfxRevSend = ctx.createGain();
    sfxRevSend.gain.value = 0.12;
    sfxGain.connect(sfxRevSend);
    sfxRevSend.connect(reverbNode);

    masterGain.connect(comp);
    comp.connect(ctx.destination);

    return { comp, masterGain, musicFilter, musicGain, reverbNode, reverbSend, sfxGain, noiseBuf };
  }

  unlock() {
    if (!this.ctx) {
      const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
      if (!AC) return false;
      try {
        this.ctx = new AC();
        const graph = this._buildAudioGraph(this.ctx);
        this.compressor = graph.comp;
        this.masterGain = graph.masterGain;
        this.musicFilter = graph.musicFilter;
        this.musicGain = graph.musicGain;
        this.reverbNode = graph.reverbNode;
        this.reverbSend = graph.reverbSend;
        this.sfxGain = graph.sfxGain;
        this.noiseBuffer = graph.noiseBuf;
        this._applyGains();
      } catch {
        this.ctx = null;
        return false;
      }
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this.unlocked = true;
    this._syncLoop();
    return true;
  }

  _applyGains() {
    if (!this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const masterTarget = this.prefs.muted || !this.active ? 0.0001 : 0.88;
    this.masterGain.gain.setTargetAtTime(masterTarget, now, 0.045);
    this.musicGain.gain.setTargetAtTime(Math.max(0.0001, this.prefs.music * 0.56), now, 0.06);
    this.sfxGain.gain.setTargetAtTime(Math.max(0.0001, this.prefs.sfx * 0.82), now, 0.03);
  }

  setMuted(muted) {
    this.prefs.muted = !!muted;
    this.savePrefs();
    this._syncLoop();
  }

  toggleMute() {
    this.setMuted(!this.prefs.muted);
    return this.prefs.muted;
  }

  setMusicVolume(v) {
    this.prefs.music = Math.max(0, Math.min(1, Number(v) || 0));
    this.savePrefs();
    this._syncLoop();
  }

  setSfxVolume(v) {
    this.prefs.sfx = Math.max(0, Math.min(1, Number(v) || 0));
    this.savePrefs();
  }

  setTrack(track) {
    this.track = track;
  }

  update(shouldPlay) {
    this.active = !!shouldPlay;
    this._applyGains();
    this._syncLoop();
  }

  _syncLoop() {
    const wantLoop = this.unlocked && this.active && !this.prefs.muted && this.prefs.music > 0.01;
    if (wantLoop && !this.loopTimer) {
      this.nextNoteTime = this.ctx.currentTime + 0.05;
      this._schedulerTick();
      this.loopTimer = setInterval(() => this._schedulerTick(), 120);
    } else if (!wantLoop && this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  // Sample-accurate Web Audio lookahead scheduler (smooth, relaxing 70 BPM = 0.428s per eighth-note)
  _schedulerTick() {
    if (!this.ctx || !this.active || this.prefs.muted) return;
    const now = this.ctx.currentTime;
    if (this.nextNoteTime < now - 0.1) {
      this.nextNoteTime = now + 0.04;
    }
    const stepDur = 0.43; // ~70 BPM gentle eighth-notes
    while (this.nextNoteTime < now + 0.28) {
      this._scheduleCalmStep(this.stepIndex, this.nextNoteTime, stepDur);
      this.stepIndex = (this.stepIndex + 1) % (CALM_PROGRESSION.length * 8);
      this.nextNoteTime += stepDur;
    }
  }

  // Warm Felt-Piano / Acoustic Nylon Pluck voice
  _playMusicTone(ctx, dest, freq, startTime, attack, decay, peakGain, type = 'triangle', detune = 0) {
    if (ctx === this.ctx && this.activeVoices >= 20) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (detune) osc.detune.setValueAtTime(detune, startTime);

    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + attack + decay);

    osc.connect(g);
    g.connect(dest);

    if (ctx === this.ctx) {
      this.activeVoices++;
      osc.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        osc.disconnect();
        g.disconnect();
      };
    }
    osc.start(startTime);
    osc.stop(startTime + attack + decay + 0.04);
  }

  _playNoiseBurst(ctx, dest, noiseBuf, startTime, dur, filterType, freqStart, freqEnd, qVal, peakGain) {
    if (!noiseBuf || (ctx === this.ctx && this.activeVoices >= 20)) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const maxOffset = Math.max(0, noiseBuf.duration - dur - 0.05);
    const offset = maxOffset > 0 ? Math.random() * maxOffset : 0;

    const flt = ctx.createBiquadFilter();
    flt.type = filterType;
    flt.Q.setValueAtTime(qVal, startTime);
    flt.frequency.setValueAtTime(freqStart, startTime);
    if (freqEnd !== freqStart) {
      flt.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), startTime + dur);
    }

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, startTime);
    g.gain.linearRampToValueAtTime(peakGain, startTime + Math.min(0.012, dur * 0.2));
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);

    src.connect(flt);
    flt.connect(g);
    g.connect(dest);

    if (ctx === this.ctx) {
      this.activeVoices++;
      src.onended = () => {
        this.activeVoices = Math.max(0, this.activeVoices - 1);
        src.disconnect();
        flt.disconnect();
        g.disconnect();
      };
    }
    src.start(startTime, offset, dur + 0.03);
  }

  _scheduleCalmStep(stepIdx, t, stepDur, targetCtx = this.ctx, targetDest = this.musicFilter, noiseBuf = this.noiseBuffer) {
    const bar = Math.floor(stepIdx / 8) % CALM_PROGRESSION.length;
    const sub = stepIdx % 8;
    const chord = CALM_PROGRESSION[bar];
    const [bass, pad1, pad2, arp1, arp2, bell] = chord;

    // 1. Slow breathing Felt-Piano & Ambient Warm Pad on beat 0 of every bar
    if (sub === 0) {
      // Deep warm upright/felt bass root
      this._playMusicTone(targetCtx, targetDest, bass, t, 0.06, stepDur * 7.2, 0.22, 'sine');
      // Velvet stereo-detuned Rhodes pad swell
      this._playMusicTone(targetCtx, targetDest, pad1, t, 0.45, stepDur * 6.8, 0.085, 'triangle', -5);
      this._playMusicTone(targetCtx, targetDest, pad2, t, 0.55, stepDur * 6.8, 0.075, 'sine', 5);
    }

    // 2. Gentle fingerstyle acoustic / kalimba arpeggio with spacious rests
    const pattern = [
      { note: arp1, gain: 0.11, dur: 1.45 },
      null,
      { note: pad2, gain: 0.085, dur: 1.15 },
      { note: arp2, gain: 0.105, dur: 1.4 },
      null,
      { note: arp1, gain: 0.09, dur: 1.2 },
      { note: bell, gain: bar % 2 === 1 ? 0.065 : 0, dur: 1.9 },
      null,
    ];
    const p = pattern[sub];
    if (p && p.gain > 0) {
      const humanJitter = sub % 2 === 1 ? 0.014 : 0; // gentle human swing
      this._playMusicTone(targetCtx, targetDest, p.note, t + humanJitter, 0.016, p.dur, p.gain, 'triangle');
      // Soft fundamental body warmth
      this._playMusicTone(targetCtx, targetDest, p.note, t + humanJitter, 0.012, p.dur * 0.65, p.gain * 0.55, 'sine');
    }

    // 3. During live physics simulation, add a calm, soft brushed-shaker & warm mid-bar bass pulse
    if (this.track === 'sim') {
      if (sub === 4) {
        this._playMusicTone(targetCtx, targetDest, bass * 1.5, t, 0.03, stepDur * 2.6, 0.12, 'sine');
      }
      if (sub % 2 === 0 && noiseBuf) {
        this._playNoiseBurst(targetCtx, targetDest, noiseBuf, t, 0.075, 'bandpass', 3200, 2600, 1.8, 0.045);
      }
    }
  }

  // =========================================================================
  // TACTILE, ORGANIC MULTI-LAYERED SOUND EFFECTS
  // =========================================================================

  playSfx(kind, matId = 'wood') {
    if (!this.ctx || !this.unlocked || !this.active || this.prefs.muted || this.prefs.sfx <= 0.01) {
      return;
    }
    const nowMs = performance.now();
    const minGap = kind === 'place' ? 40 : kind === 'creak' ? 1300 : kind === 'break' ? 70 : 55;
    if (nowMs - (this.lastSfxAt.get(kind) || 0) < minGap) return;
    this.lastSfxAt.set(kind, nowMs);

    this._triggerSfxOnContext(this.ctx, this.sfxGain, this.noiseBuffer, this.ctx.currentTime, kind, matId, nowMs);
  }

  _triggerSfxOnContext(ctx, dest, noiseBuf, t, kind, matId = 'wood', nowMs = 0) {
    if (kind === 'place') {
      if (nowMs - this.lastPlaceTime < 900) {
        this.placeCombo = (this.placeCombo + 1) % PENTATONIC_RATIOS.length;
      } else {
        this.placeCombo = 0;
      }
      this.lastPlaceTime = nowMs;
      const mul = PENTATONIC_RATIOS[this.placeCombo];

      if (matId === 'stone' || matId === 'concrete') {
        // Deep earthen masonry block thud + subtle mineral dust slide
        this._playMusicTone(ctx, dest, 128 * (0.96 + mul * 0.06), t, 0.005, 0.14, 0.34, 'sine');
        this._playMusicTone(ctx, dest, 196 * (0.96 + mul * 0.06), t, 0.004, 0.09, 0.18, 'triangle');
        this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.085, 'bandpass', 950, 420, 1.4, 0.22);
      } else if (matId === 'steel' || matId === 'carbon') {
        // Clean muted architectural chime + soft rivet click
        this._playMusicTone(ctx, dest, 440 * mul, t, 0.004, 0.18, 0.20, 'sine');
        this._playMusicTone(ctx, dest, 880 * mul, t, 0.003, 0.11, 0.11, 'triangle');
        this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.035, 'highpass', 2400, 1800, 1.2, 0.14);
      } else if (matId === 'cable') {
        // Warm plucked acoustic tension wire
        this._playMusicTone(ctx, dest, 330 * mul, t, 0.005, 0.24, 0.20, 'triangle');
        this._playMusicTone(ctx, dest, 660 * mul, t, 0.004, 0.16, 0.10, 'sine');
      } else if (matId === 'hydraulic' || matId === 'damper') {
        // Smooth pneumatic air cushion + precision latch
        this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.13, 'bandpass', 1800, 750, 2.0, 0.20);
        this._playMusicTone(ctx, dest, 310 * mul, t + 0.015, 0.006, 0.13, 0.18, 'sine');
      } else {
        // Cozy hollow cedar marimba / woodblock knock (Townscaper-inspired pentatonic lift!)
        this._playMusicTone(ctx, dest, 261.63 * mul, t, 0.004, 0.13, 0.30, 'sine');
        this._playMusicTone(ctx, dest, 523.25 * mul, t, 0.003, 0.075, 0.15, 'triangle');
        this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.032, 'bandpass', 1400, 800, 2.2, 0.16);
      }
    } else if (kind === 'erase') {
      // Soft wooden brush pop
      this._playMusicTone(ctx, dest, 260, t, 0.005, 0.09, 0.20, 'sine');
      this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.05, 'lowpass', 1200, 450, 1.0, 0.14);
    } else if (kind === 'undo') {
      this._playMusicTone(ctx, dest, 392.0, t, 0.005, 0.10, 0.16, 'triangle');
      this._playMusicTone(ctx, dest, 329.63, t + 0.055, 0.005, 0.12, 0.16, 'sine');
    } else if (kind === 'redo') {
      this._playMusicTone(ctx, dest, 329.63, t, 0.005, 0.10, 0.16, 'sine');
      this._playMusicTone(ctx, dest, 392.0, t + 0.055, 0.005, 0.12, 0.16, 'triangle');
    } else if (kind === 'ui') {
      this._playMusicTone(ctx, dest, 523.25, t, 0.003, 0.055, 0.11, 'sine');
    } else if (kind === 'hinge') {
      this._playMusicTone(ctx, dest, 540, t, 0.003, 0.08, 0.18, 'triangle');
      this._playMusicTone(ctx, dest, 720, t + 0.04, 0.003, 0.09, 0.16, 'sine');
    } else if (kind === 'creak') {
      // Subtle atmospheric timber/steel strain creak when peak stress > 78%
      this._playMusicTone(ctx, dest, 142, t, 0.08, 0.34, 0.15, 'triangle', -18);
      this._playNoiseBurst(ctx, dest, noiseBuf, t + 0.02, 0.26, 'bandpass', 620, 380, 4.5, 0.14);
    } else if (kind === 'break') {
      if (matId === 'stone' || matId === 'concrete') {
        // Masonry crumble
        this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.28, 'lowpass', 950, 180, 1.2, 0.34);
        this._playMusicTone(ctx, dest, 88, t, 0.006, 0.24, 0.32, 'sine');
      } else if (matId === 'cable' || matId === 'steel' || matId === 'carbon') {
        // Metallic snap + wire whip
        this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.16, 'bandpass', 2600, 620, 2.4, 0.28);
        this._playMusicTone(ctx, dest, 195, t, 0.004, 0.22, 0.24, 'triangle', -35);
      } else {
        // Organic fibrous timber snap
        this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.19, 'bandpass', 1650, 420, 1.8, 0.32);
        this._playMusicTone(ctx, dest, 135, t, 0.004, 0.18, 0.28, 'triangle');
      }
    } else if (kind === 'splash') {
      // Lush water splash & rising droplet
      this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.36, 'bandpass', 1200, 320, 1.3, 0.28);
      this._playMusicTone(ctx, dest, 280, t + 0.04, 0.01, 0.16, 0.14, 'sine');
      this._playMusicTone(ctx, dest, 420, t + 0.11, 0.01, 0.14, 0.11, 'sine');
    } else if (kind === 'impact' || kind === 'rumble') {
      this._playMusicTone(ctx, dest, 78, t, 0.008, 0.28, 0.32, 'sine');
      this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.22, 'lowpass', 520, 140, 1.1, 0.24);
    } else if (kind === 'phase') {
      // Hydraulic pneumatic glide + soft chime
      this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.22, 'bandpass', 1400, 680, 2.0, 0.16);
      this._playMusicTone(ctx, dest, 440, t + 0.02, 0.01, 0.22, 0.15, 'sine');
      this._playMusicTone(ctx, dest, 554.37, t + 0.08, 0.01, 0.26, 0.14, 'triangle');
    } else if (kind === 'checkpoint') {
      this._playMusicTone(ctx, dest, 523.25, t, 0.008, 0.24, 0.20, 'sine');
      this._playMusicTone(ctx, dest, 783.99, t + 0.07, 0.008, 0.30, 0.20, 'triangle');
    } else if (kind === 'victory' || kind === 'unlock') {
      // Warm harp & celesta Cmaj9 arpeggio bloom
      const notes = [261.63, 329.63, 392.0, 493.88, 587.33, 783.99];
      notes.forEach((n, idx) => {
        const nt = t + idx * 0.075;
        this._playMusicTone(ctx, dest, n, nt, 0.012, 0.65, 0.19, 'triangle');
        this._playMusicTone(ctx, dest, n, nt, 0.01, 0.5, 0.12, 'sine');
      });
    } else if (kind === 'detonate') {
      // Punchy controlled demolition bolt snap + warm sub-bass thump
      this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.34, 'lowpass', 1800, 140, 1.4, 0.38);
      this._playMusicTone(ctx, dest, 68, t, 0.004, 0.34, 0.36, 'sine');
      this._playMusicTone(ctx, dest, 148, t, 0.003, 0.14, 0.24, 'triangle');
    } else if (kind === 'winch') {
      // Brass ratchet click
      this._playMusicTone(ctx, dest, 620, t, 0.002, 0.05, 0.16, 'triangle');
      this._playMusicTone(ctx, dest, 780, t + 0.035, 0.002, 0.06, 0.14, 'sine');
    } else if (kind === 'slowmo') {
      // Cinematic Bullet-Time low felt-string drop
      this._playMusicTone(ctx, dest, 110, t, 0.02, 0.55, 0.24, 'sine', -24);
      this._playNoiseBurst(ctx, dest, noiseBuf, t, 0.32, 'lowpass', 720, 180, 1.8, 0.18);
    } else if (kind === 'stamp') {
      this._playMusicTone(ctx, dest, 440, t, 0.004, 0.12, 0.18, 'triangle');
      this._playMusicTone(ctx, dest, 659.25, t + 0.05, 0.004, 0.18, 0.18, 'sine');
    } else if (kind === 'fail') {
      // Gentle, sympathetic muted Rhodes downward interval (calm, never harsh)
      this._playMusicTone(ctx, dest, 293.66, t, 0.015, 0.34, 0.18, 'sine');
      this._playMusicTone(ctx, dest, 220.0, t + 0.13, 0.015, 0.44, 0.18, 'triangle');
    }
  }

  // Offline render helper to mathematically verify audible, non-clipping music & SFX output
  async renderDiagnosticSample(durationSec = 2.0) {
    const OfflineAC = globalThis.OfflineAudioContext || globalThis.webkitOfflineAudioContext;
    if (!OfflineAC) return null;
    const sampleRate = 22050;
    const offCtx = new OfflineAC(2, Math.floor(sampleRate * durationSec), sampleRate);
    const graph = this._buildAudioGraph(offCtx);
    this._scheduleCalmStep(0, 0.02, 0.43, offCtx, graph.musicFilter, graph.noiseBuf);
    this._scheduleCalmStep(1, 0.45, 0.43, offCtx, graph.musicFilter, graph.noiseBuf);
    this._scheduleCalmStep(2, 0.88, 0.43, offCtx, graph.musicFilter, graph.noiseBuf);
    this._triggerSfxOnContext(offCtx, graph.sfxGain, graph.noiseBuf, 0.25, 'place', 'wood', 1000);
    this._triggerSfxOnContext(offCtx, graph.sfxGain, graph.noiseBuf, 0.65, 'place', 'stone', 1400);
    this._triggerSfxOnContext(offCtx, graph.sfxGain, graph.noiseBuf, 1.10, 'splash', 'cable', 1900);
    const rendered = await offCtx.startRendering();
    const ch0 = rendered.getChannelData(0);
    let sumSq = 0;
    let peak = 0;
    for (let i = 0; i < ch0.length; i++) {
      const a = Math.abs(ch0[i]);
      if (a > peak) peak = a;
      sumSq += a * a;
    }
    const rms = Math.sqrt(sumSq / ch0.length);
    return { rms, peak, duration: rendered.duration };
  }
}
