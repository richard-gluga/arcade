import {matches} from './reading.js?v=2';

const Recognition = null;
export const supported = false;
const language = navigator.languages?.find(l => /^en-/i.test(l)) || 'en-AU';
let onDevice = false;
let allowHint = true;

// Offline sandbox defaults to built-in Picture Play mode (zero microphone or cloud speech).
export async function checkDeviceSpeech() {
  return false;
}

// A session owns exactly one attempt. Invalidate it before abort() because
// some browsers dispatch an error, an end, or a late result after abort.
export class Listener {
  stop() {
    const session = this.session;
    this.session = null;
    if (session) {
      clearTimeout(session.timer);
      try { session.api.abort(); } catch {}
    }
  }

  start(target, onEvent) {
    this.stop();
    let api;
    try { api = new Recognition(); } catch { onEvent('unavailable'); return; }
    const session = {api};
    this.session = session;
    const finish = event => {
      if (this.session !== session) return;
      this.stop();
      onEvent(event);
    };
    const timeout = (delay, event) => {
      clearTimeout(session.timer);
      session.timer = setTimeout(() => finish(event), delay);
    };
    const live = () => {
      if (this.session !== session || session.capturing || session.ended) return;
      session.capturing = true;
      timeout(14000, 'unavailable');
      onEvent('live');
    };
    const hearing = () => {
      if (this.session !== session || session.ended || session.speaking) return;
      session.heard = session.speaking = true;
      session.capturing = true;
      timeout(10000, 'unavailable');
      onEvent('hearing');
    };
    const checking = () => {
      if (this.session !== session || session.ended) return;
      session.speaking = false;
      onEvent('checking');
    };
    const retryWithoutHint = () => {
      allowHint = false;
      this.stop();
      onEvent('starting');
      this.start(target, onEvent);
    };
    let hinted = false;
    try {
      api.lang = language;
      if (onDevice) {
        api.processLocally = true;
        // Give a local model a modest vocabulary hint. Older engines
        // can expose the property but reject it when recognition starts.
        if (allowHint && 'phrases' in api && window.SpeechRecognitionPhrase) {
          try {
            api.phrases = [new window.SpeechRecognitionPhrase(target, 2)];
            hinted = true;
          } catch { allowHint = false; }
        }
      }
      api.continuous = false;
      api.interimResults = true;
      api.maxAlternatives = 6;
      // Starting the service can precede actual microphone capture.
      if (!('onaudiostart' in api)) api.onstart = live;
      api.onaudiostart = live;
      api.onspeechstart = hearing;
      api.onspeechend = checking;
      api.onaudioend = () => {
        if (this.session !== session) return;
        checking();
        session.ended = true;
      };
      api.onresult = e => {
        if (this.session !== session) return;
        for (let i = e.resultIndex ?? 0; i < e.results.length; i++) {
          const result = e.results[i];
          if (result.isFinal === false) {
            if (!session.heard) hearing();
            continue;
          }
          // Never retain a transcript or pass it to the game/platform.
          finish(Array.from(result).some(alt => matches(target, alt.transcript)) ? 'correct' : 'again');
          return;
        }
      };
      api.onnomatch = () => finish('again');
      api.onerror = e => {
        if (this.session !== session) return;
        if (hinted && e.error === 'phrases-not-supported') return retryWithoutHint();
        finish(['no-speech', 'aborted'].includes(e.error) ? 'quiet' : 'unavailable');
      };
      api.onend = () => finish(session.heard ? 'again' : 'quiet');
      timeout(12000, 'unavailable');
      api.start();
    } catch {
      if (this.session !== session) return;
      if (hinted) retryWithoutHint();
      else finish('unavailable');
    }
  }
}
