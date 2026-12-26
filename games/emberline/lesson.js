import { beginAim, fire } from './lockshot.js';
import { emptyState } from './progress.js';
import { embark, departure, tick, send, cast, settle, purchase, upgradePrice, catalog } from './train.js';
import { useSkill, power } from './crew.js';
import { switchLine, routes, speedName } from './railway.js';

const steps = ['focus', 'dodge', 'fire', 'repair', 'shield', 'burst', 'station', 'route', 'signal'];
const option = (label, detail, key, icon) => ({ label, detail, key, icon });
const throttle = (gear, detail) => option(speedName(gear), detail, gear === 1 ? 'W' : 'S');

function practiceTrain(state) {
  const f = departure(state, { practice: true });
  f.next = f.storm = f.signAt = f.leakAt = Infinity;
  return f;
}
function target(type, x, y) {
  return {
    type,
    x,
    y,
    age: 0,
    hp: 12,
    max: 12,
    i: 0,
    side: Math.sign(x),
    slow: 0,
    burn: 0,
    flash: 0,
    attack: 0,
  };
}

// This manifest never enters the save, score or crossing lifecycle. Only run
// the simulation between an accepted action and its visible consequence.
export class Lesson {
  constructor() {
    this.state = emptyState();
    embark(this.state, 42);
    this.f = practiceTrain(this.state);
    this.f.foes.push(target(2, 84, 0.47));
    this.f.spawn = 1;
    this.f.total = 4;
    this.index = 0;
    this.busy = false;
  }
  get step() {
    return steps[this.index] ?? 'done';
  }
  get count() {
    return steps.length;
  }
  get page() {
    const f = this.f;
    const steam = Math.floor(f.steam) + ' flux';
    switch (this.step) {
      case 'focus':
        return {
          title: 'Protect the engine',
          text: 'Cars fire automatically. Tap the bomber for a Lockshot. You can also drag across three foes.',
          hint: 'Practice is unscored',
          options: [option('Fire Lockshot', '', 'Q', 'scope')],
        };
      case 'dodge':
        return {
          title: 'Dodge lightning',
          text: 'The red stripe marks a strike. Shift out of Cruise to move the rear car clear.',
          hint: 'Throttle  ·  Cruise',
          options: [throttle(-1, 'Faster repairs'), throttle(1, 'Extra points')],
        };
      case 'fire':
        return {
          title: 'Put out the fire',
          text: 'Tap the burning car on the left. Your engineer walks over and starts work automatically.',
          hint: 'Lightning dodged  ·  +6 scrap',
          options: [option('Send engineer', 'Aegis', '', 'fire')],
        };
      case 'repair':
        return {
          title: 'Repair the hull',
          text: 'Fire out! Your engineer repairs over time. Use Rebuild for an instant fix.',
          hint: 'Engineer skill  ·  ' + steam,
          options: [option('Rebuild', '30 flux', 'E', 'tools')],
        };
      case 'shield':
        return {
          title: 'Raise the shield',
          text: 'Each car has its own power. Use Barrier on the Aegis to shield the train.',
          hint: 'Car power  ·  ' + steam,
          options: [option('Barrier', '40 flux', 'R', 'shield')],
        };
      case 'burst':
        return {
          title: 'Clear the swarm',
          text: 'Flux Burst hits every foe and briefly blocks attacks. It recharges on its own.',
          hint: Math.ceil(f.shield) + ' shield  ·  Flux refills as you drive',
          options: [option('Flux Burst', '', 'F', 'burst')],
        };
      case 'station':
        return {
          title: 'Spend your scrap',
          text: 'Wave clear! At the station, add a second Vulcan or upgrade the first.',
          hint: 'Station  ·  ' + this.state.run.scrap + ' scrap',
          options: [
            option('Add car', catalog[1][1] + ' scrap', '', 'coin'),
            option('Upgrade', upgradePrice(f.r.cars[1]) + ' scrap', '', 'tools'),
          ],
        };
      case 'route':
        return {
          title: 'Choose a route',
          text: 'At a junction, pick a track for the next wave. Match its speed signal to earn a bonus.',
          hint: (f.r.cars.length > 3 ? 'Car added' : 'Vulcan rank 2') + '  ·  ' + f.r.scrap + ' scrap left',
          options: routes
            .slice(0, 2)
            .map(([name, , gear, reward]) => option(name, speedName(gear) + ' · ' + reward)),
        };
      case 'signal': {
        const [name, sign, gear, reward] = routes[f.branch];
        return {
          title: sign,
          text: 'Set the throttle to ' + speedName(gear) + '. Keep it there until the signal clears.',
          hint: name + '  ·  ' + reward,
          options: [throttle(gear, 'Hold speed')],
        };
      }
      case 'done':
        return {
          title: 'Ready to ride',
          text: 'Scrap lasts one crossing. Cinders buy permanent Workshop upgrades. Replay practice anytime in the Field guide.',
          hint: 'Signal matched  ·  ' + routes[f.branch][3] + ' in practice',
          options: [],
        };
    }
  }

  get feedback() {
    return {
      focus: 'Lockshot fired',
      dodge: speedName(this.f.gear) + '  ·  Moving clear',
      fire: 'Engineer on the job',
      repair: 'Hull restored',
      shield: 'Shield raised',
      burst: 'Swarm cleared',
      station: this.f.r.cars.length > 3 ? 'New car coupled' : 'Vulcan upgraded',
      route: 'Next stop  ·  ' + routes[this.f.branch][0],
      signal: 'Holding ' + speedName(this.f.gear),
    }[this.step];
  }
  act(i) {
    if (this.busy || !this.page.options[i]) return false;
    const f = this.f;
    switch (this.step) {
      case 'focus':
        beginAim(f, f.foes[0], 'key');
        fire(f);
        break;
      case 'dodge':
        f.gear = i ? 1 : -1;
        break;
      case 'fire':
        send(f, 2);
        break;
      case 'repair':
        useSkill(f);
        break;
      case 'shield':
        power(f);
        break;
      case 'burst':
        cast(f);
        break;
      case 'station':
        purchase(this.state, i ? 'upgrade' : 'couple', 1);
        this.f = practiceTrain(this.state);
        break;
      case 'route':
        switchLine(this.state.run, i);
        this.state.run.stage = 'fight';
        this.f = practiceTrain(this.state);
        break;
      case 'signal':
        f.gear = f.checkpoint.target;
        break;
    }
    this.busy = true;
    this.elapsed = 0;
    return true;
  }

  advance(dt) {
    if (!this.busy) return;
    const f = this.f;
    this.elapsed += dt;
    const frames = Math.ceil(dt * 60);
    for (let n = 0; n < frames; n++) tick(f, this.state, dt / frames);
    if (
      this.elapsed < (this.step === 'dodge' ? 1.6 : 0.85) ||
      f.foes.length ||
      f.bolt ||
      f.systems[2].heat ||
      f.checkpoint
    )
      return;
    this.index++;
    this.busy = false;
    switch (this.step) {
      case 'dodge':
        f.storm = 0;
        tick(f, this.state, 1 / 60);
        f.storm = Infinity;
        f.bolt.left = 1.15;
        break;
      case 'fire':
        f.r.cars[2].hp = 40;
        f.systems[2].heat = 1;
        break;
      case 'burst':
        f.foes.push(target(0, -76, 0.44), target(1, 16, 0.57), target(2, 97, 0.35));
        f.spawn = f.total;
        break;
      case 'station':
        settle(this.state, f);
        break;
      case 'signal':
        // Approach from one gear away, so W and S work exactly as in a wave.
        f.gear = f.velocity = 1 - routes[f.branch][2];
        f.signAt = 0;
        tick(f, this.state, 1 / 60);
        f.checkpoint.duration = f.checkpoint.left = 1.65;
        break;
    }
  }
}
