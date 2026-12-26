# Main Character

Kawaii life sim · Social feeds & conformity — Anime-chibi art · Gacha closet · FeedCraft · Live DMs.

Grow from Age 0 to 90 in a cel-shaded anime-chibi world of fairy-lit bedrooms, Aura streaks, group-chat DMs, and blind-box fashion capsules. Balance studying for scholarships and top careers against short-term friendships, cash, and clout across FeedCraft social posting, Mirror Check runway dress-up, and Notification Storm fever sessions.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.main_character.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/main_character/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/main_character
```

---

# Main Character

A modern 3D life simulation set in the social-media era. Begin life at Age 0 in a sunlit nursery and grow year by year (every 3 turns = +1 year) through childhood, high school cliques, young-adult rent & career crossroads, midlife status races, and golden-year reflections.

## Highlights

- **Real Modern Trade-Offs (Ages 0 → 90+):** Every turn choice carries realistic short-term vs. long-term consequences. Grinding honors & exam cramming boosts long-term Intelligence, earns university scholarships, and unlocks 2.5× adult career salaries—at the real short-term cost of lower happiness, fewer friends, and `$0` part-time job cash.
- **Conformity vs. Authenticity & Inner Circle:** Six named relationships (**Parents & Family**, authentic bestie **Maya**, trendsetter clique leader **Chloe**, study partner **Dev**, romantic interest **Alex**, and executive mentor **Sloane**) react dynamically to how you dress, post, study, and navigate peer-pressure dilemmas.
- **Three Engaging Embedded Mini-Games:**
  1. **FeedCraft (Social Media Studio, Age 11+):** Read the shifting annual algorithm trend, pick your subject, live-rendered photo filter, and caption tone, then time the **Live Feed Traffic Wave** for viral likes, comments, followers, and creator sponsorships—or risk getting ratio'd!
  2. **Mirror Check (Split-Runway 3D Dress-Up, Age 5+):** Rotate your live 3D character on an illuminated boutique turntable across 25 visible garments (`head`, `top`, `bottom`, `shoes`). Balance **Comfort** (health, happiness & Maya's bond) against **Fashion & Polish** (Chloe's clique approval & Sloane's executive respect).
  3. **Notification Storm (Deep Focus vs. FOMO, Age 8+):** Catch falling Insight Orbs across three lanes to build a `×4` Flow Multiplier while deciding in real time whether to **Reply** to buzzing friend pings or hit **Do Not Disturb** for peak mastery.
- **Three.js WebGL2 PBR 3D Living Dioramas & Multi-Era Soundtrack:** Seven evolving 3D rooms (`nursery` → `golden`) with age-morphing character proportions, visible clothing geometry, Canvas2D fallback (`render-flat.js`), and four procedural Web Audio arrangements (`nursery`, `youth`, `career`, `golden`) with independent device volume controls (`main-character:audio:v1`).

## Local Preview & Verification

- Checks & tests:

## Platform Contracts & Publication Notes

- `dist/progress.js` mirrors `functions/src/contracts/main-character.js` byte-for-byte (`maxBytes: 65536`, `maxArrayLength: 256`, zero nested arrays).
- Four automatic signed-in leaderboards (`main-character-score-v1` primary, `followers`, `earned`, `years`) checkpoint automatically via `createGameScores` independently of analytics consent (`sandbox` mode is excluded from competitive record folding).
- Bounded `life_action` analytics (`stage_reach`, `post_publish`, `outfit_step_out`, `focus_complete`, `career_join`, `dilemma_resolve`) never transmits post captions, NPC names, wallet balances, outfit arrays, seeds, or identities.
- Before production Hosting publication, deploy the updated Functions save/leaderboard contracts and cut clean-checkout immutable Saves/Analytics SDK releases so production bundles include the new `main-character` registry entries.
