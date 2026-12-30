const keys = {
  arrowup: 'up', arrowdown: 'down', arrowleft: 'left', arrowright: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right',
  ' ': 'pick', enter: 'pick', p: 'pause', escape: 'pause', m: 'mute',
};

export function controls(act) {
  document.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === 'Tab') {
      document.querySelector('.focus')?.classList.remove('focus');
      return;
    }
    const action = keys[event.key.toLowerCase()];
    if (!action) return;
    event.preventDefault();
    if (!event.repeat) act(action);
  });

  if (!navigator.getGamepads) return;
  let previous = new Set();
  function sample() {
    const held = new Set();
    let connected = false;
    try {
      for (const pad of navigator.getGamepads()) {
        if (!pad || pad.mapping !== 'standard') continue;
        connected = true;
        const pressed = n => pad.buttons[n]?.pressed;
        if (pressed(9)) held.add('pause');
        if (pressed(8)) held.add('mute');
        if (pressed(12) || pad.axes[1] < -.5) held.add('up');
        if (pressed(13) || pad.axes[1] > .5) held.add('down');
        if (pressed(14) || pad.axes[0] < -.5) held.add('left');
        if (pressed(15) || pad.axes[0] > .5) held.add('right');
        if ([0,1,2,3].some(pressed)) held.add('pick');
      }
    } catch { return; } // The browser can deny gamepad access in an iframe.
    const action = [...held].find(name => !previous.has(name));
    previous = held;
    if (action && document.hasFocus() && !document.hidden) act(action);
    if (connected) requestAnimationFrame(sample);
    else polling = false;
  }
  let polling = false;
  function connect() {
    if (polling) return;
    polling = true;
    sample();
  }
  window.addEventListener('gamepadconnected',connect);
  connect();
}
