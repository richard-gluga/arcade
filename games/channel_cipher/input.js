// Standard pad buttons use physical positions, independent of the controller's labels.
export function connectPad({ stage, available, unlock }) {
  let previous = [],
    repeat = 0;
  function press(i) {
    const focus = document.activeElement;
    if (stage.active) {
      const action = [
        'Enter',
        'Back',
        'h',
        'r',
        '-',
        '=',
        '-',
        '=',
        '',
        'Escape',
        '',
        '',
        'ArrowUp',
        'ArrowDown',
        'ArrowLeft',
        'ArrowRight',
      ][i];
      if (action === 'Back') return document.getElementById('leave').click();
      if (action)
        stage.key({ key: action, target: document.getElementById('playfield'), preventDefault() {} });
      return;
    }
    const dialog = document.querySelector('dialog[open]');
    const home = document.querySelector('#home:not([hidden])');
    const area = dialog || home || document.getElementById('shell');
    const options = Array.from(area.querySelectorAll('button:not(:disabled),input,a')).filter(
      (el) => el.getClientRects().length,
    );
    if (!options.length) return;
    if (i === 1) {
      if (dialog) document.getElementById('modalCloseBtn').click();
      else if (!document.getElementById('mapView').hidden) document.getElementById('toggleViewBtn').click();
      else if (!home) document.getElementById('hudMenuBtn').click();
    } else if (i === 0) {
      const defaultAction = dialog
        ? options[0]
        : home
          ? home.querySelector('.home-actions button:not([hidden])')
          : document.getElementById('dockTaskBtn');
      (options.includes(focus) ? focus : defaultAction)?.click();
    } else if (!dialog && !home && [2, 3, 9].includes(i)) {
      document.getElementById({ 2: 'toggleViewBtn', 3: 'dockTaskBtn', 9: 'hudMenuBtn' }[i]).click();
    } else if (i >= 12) {
      const delta = i === 12 || i === 14 ? -1 : 1;
      if (i >= 14 && focus.type === 'range') {
        focus.value = Number(focus.value) + delta * 5;
        focus.dispatchEvent(new Event('input', { bubbles: true }));
        return;
      }
      const index = options.indexOf(focus);
      const next = options[(index + delta + options.length) % options.length];
      next.focus({ preventScroll: true });
      next.scrollIntoView({ block: 'nearest', inline: 'center' });
    }
  }
  let running = false;
  function poll(t) {
    let pad;
    try {
      pad = Array.from(navigator.getGamepads()).find((p) => p?.mapping === 'standard');
    } catch {}
    if (!pad) {
      running = false;
      previous = [];
      return;
    }
    requestAnimationFrame(poll);
    const down = pad.buttons.map((b) => b.pressed);
    down[12] ||= pad.axes[1] < -0.45;
    down[13] ||= pad.axes[1] > 0.45;
    down[14] ||= pad.axes[0] < -0.45;
    down[15] ||= pad.axes[0] > 0.45;
    if (!document.hidden && document.hasFocus() && available()) {
      down.forEach((held, i) => {
        if (held && (!previous[i] || (i >= 12 && t > repeat))) {
          unlock();
          press(i);
          repeat = t + (previous[i] ? 110 : 320);
        }
      });
    }
    previous = down;
  }
  function start() {
    if (!running && navigator.getGamepads) {
      running = true;
      requestAnimationFrame(poll);
    }
  }
  window.addEventListener('gamepadconnected', start);
  start();
}
