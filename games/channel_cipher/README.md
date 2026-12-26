# The Channel Cipher

Adventure · Travel mystery — 27 stops · 108 spots · 8 puzzles.

Explore 27 landmarks across Paris, the Eurostar, London and Oxford using realistic public transport maps, fares and times. Examine 108 spots, solve 8 puzzles and ace authentic trivia.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.channel_cipher.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/channel_cipher/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/channel_cipher
```
