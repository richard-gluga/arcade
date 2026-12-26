# The Last Encore

Adventure · Murder mystery — 6 chapters · 13 scenes · 55 clues.

Four guests heard Sir Victor play after he died. Follow the trail from Blackthorn Manor to a midnight train and a shuttered theatre.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.last_encore.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/last_encore/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/last_encore
```
