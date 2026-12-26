# Open Slop Arcade — Public Game SDK (`sdk/`)

`sdk/arcade-sdk.js` is the zero-dependency, MIT-licensed public library for browser-playable games (`engine.type: "web-static"`) in `games/<id>/`.

It works **100% offline** in local development (`python3 -m http.server 8000` -> `http://127.0.0.1:8000/games/<id>/`) and inside the storefront's strict `connect-src 'none'` iframe sandbox, while allowing an optional host storefront to bridge **Cloud Saves**, **Top-100 Leaderboards**, and **opt-out-capable anonymous gameplay events** safely.

## 1. Quick Start (`games/<id>/src/main.js`)

Import `../../sdk/arcade-sdk.js` using a relative module import (which resolves cleanly both in local repo-root servers and inside the storefront sandbox):

```js
import {
  createGameSaves,
  createGameScores,
  createGameAnalytics,
} from '../../sdk/arcade-sdk.js';

function validState(s) {
  return (
    Boolean(s) &&
    typeof s === 'object' &&
    !Array.isArray(s) &&
    s.version === 1 &&
    Number.isSafeInteger(s.records?.highScore) &&
    s.records.highScore >= 0 &&
    s.records.highScore <= 9999999
  );
}

function mergeSaves(cloud, local) {
  return {
    ...cloud,
    records: {
      highScore: Math.max(cloud.records?.highScore ?? 0, local.records?.highScore ?? 0),
    },
  };
}

let state = { version: 1, level: 1, records: { highScore: 0 } };
let playing = false;

const analytics = createGameAnalytics({
  gameId: 'my_game_slug',
  mode: () => 'arcade',
  isPlaying: () => playing,
});

const saves = createGameSaves({
  gameId: 'my_game_slug',
  slotId: 'progress',
  schemaVersion: 1,
  validate: validState,
  merge: mergeSaves,
  onIdentity({ loading, snapshot }) {
    if (!loading && snapshot) state = snapshot;
  },
  onApply(snapshot) {
    if (snapshot) state = snapshot;
  },
});

const scores = createGameScores({
  saves,
  isPlaying: () => playing,
  sample: () => ({ highScore: state.records.highScore }),
});

await saves.open(state);
analytics.loaded();

// During gameplay:
// analytics.start('arcade');
// analytics.track('game_action', { action: 'level_clear', value: state.level });
// await saves.stage(state); // saves locally + queues cloud sync & score checkpoint
// analytics.end('won', state.records.highScore);
```

## 2. Declare Capabilities in `games/<id>/manifest.json`

Declare your game's save slots, leaderboards, and allowed event enums in `manifest.json` so the storefront backend validates and provisions them automatically:

```json
"cloud": {
  "saves": {
    "slots": ["progress"],
    "max_bytes": 32768
  },
  "leaderboards": [
    {
      "id": "high_score",
      "label": "High Score",
      "field": "highScore",
      "max_value": 9999999,
      "unit": "points",
      "primary": true
    }
  ],
  "events": {
    "run_type": "game",
    "modes": ["arcade", "endless"],
    "actions": ["level_clear", "upgrade", "boss_defeat"]
  }
}
```

## 3. Security & Abuse-Prevention Guarantees

Public game code runs in an untrusted cookie-less origin (`connect-src 'none'`) and **cannot** abuse backend services:

1. **Zero Network or Token Exposure:** Games never receive Firebase Auth JWTs, App Check tokens, user IDs, email addresses, or friend lists, and `fetch()` / `WebSocket` / `window.parent` are blocked both statically and by browser `Content-Security-Policy`.
2. **Host-Pinned Identity:** The storefront host pins every message to the mounted iframe's `manifest.id`—a game can never read, overwrite, or submit scores to another game's `gameId` or leaderboard.
3. **Hard Size, Depth & Rate Limits:** Manifest-declared save slots are capped at `<= 4` slots and `<= 65,536` bytes (`64 KiB`), validated as finite canonical JSON (`depth <= 12`, `array <= 512`, `keys <= 128`, no `__proto__`), and throttled by both client and server token-bucket rate limiters.
4. **Closed-Enum Event Schema:** `analytics.track()` rejects free-form text, URLs, emails, and nested objects; only exact `modes` and `actions` declared in `manifest.json` are accepted.
