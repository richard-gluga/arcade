# Starfall: Void Raiders

Starfall: Void Raiders — zero-install open-source browser game on Open Slop Arcade.

Starfall: Void Raiders — zero-install open-source browser game on Open Slop Arcade.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Procedural Canvas/WebGL visuals and vector HUD styled for responsive 4:3 and 16:9 displays.
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.starfall.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/starfall/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/starfall
```

---

# Starfall: Void Raiders

An original Asteroids-inspired space roguelite. Its twelve-wave expedition crosses a broken moon belt, a solar foundry with telegraphed eruptions, and a gravity-warped violet abyss. Every fourth wave ends with a three-phase boss. Endless cycles through the regions with increasing threats, bounded at 99 waves.

Procedural Canvas artwork includes textured, cratered asteroids with directional lighting, metallic ships, ringed planets, nebulae, plasma trails, shockwaves and destructible boss cores. Web Audio synthesizes three original adaptive soundtracks (112, 124 and 132 BPM), percussion and combat sounds; it starts after a player gesture. Assets are local, with bundled licensed fonts.

Left/right arrows (A/D) rotate the ship; up/down arrows (W/S) apply forward/reverse acceleration along its heading. Rotation changes orientation without redirecting velocity. With no passive drag or speed clamp, releasing thrust preserves momentum; counter-thrust slows or reverses it. All four edges and corners wrap without changing velocity or heading, with matching ship artwork drawn across the seam. The void well still exerts its visible gravitational acceleration. Dash adds a forward impulse, and cannon shots inherit the ship's velocity. Reverse thrust lights the forward maneuvering jets.

Automatic fire shoots along the ship's heading and never steers. Space/left click fires manually; Settings can disable automatic fire. Shift/right click dashes with brief immunity; E discharges a rechargeable nova. Q catches a nearby asteroid as an orbiting bullet shield; Q again launches it through enemies. Esc/P pauses; F or the fullscreen button toggles browser fullscreen. The touch stick uses left/right to turn and up/down for forward/reverse thrust, with automatic forward fire and three ability buttons. Controllers use the left stick or D-pad for the same flight controls, RT to fire, A/LB to dash, B/RB for nova, X for the gravity sling and Start to pause. Focus loss pauses; reduced motion removes shake and decorative drift. Music, effects and automatic fire have separate saved preferences. Legacy `classic` preferences no longer override the corrected control mapping.

The control correction reuses existing lifecycle, settings and successful ability analytics. No new events are useful: input presses, thrust, wrapping and frame-level movement are deliberately not tracked.

The arena fills the dynamic viewport in both the hangar and combat, without page scrolling. Menus and HUD float over the scene, respect safe areas, and adapt to portrait or landscape. Resizing preserves the current run, relocates entities once, and retains circular hitboxes and uniform artwork scale. Only long dialogs scroll internally.

Three freely available ships have distinct weapons and capsule bonuses: Wayfarer has 5 hull, heavy plasma, long-range gravity throws and a five-shot prism capsule; Wraith has 4 hull, fast pulse cannons, a firing dash decoy and 18-second overdrive; Bulwark has 6 hull, twin cannons, two escort drones and five-hit shield capsules. Each flight starts with a capsule suited to its ship. Fresh flights randomize routes; Daily Seed uses the UTC date. Result screens copy a shareable seed/ship/mode URL or retry that seed. Only validated numeric seeds and fixed ship/mode IDs are accepted; seeds and URLs never enter analytics. Seeded non-boss waves feature salvage races, crystal chain reactions, timed bounty hunters or teleport gates with overdrive. Completing each optional objective grants points, repair, a shield and nova energy. Failed bonuses do not block wave progression.

Six capsules supply triple fire, rapid fire, homing missiles, a three-hit shield, repairs and nova charge. Eight stackable run upgrades appear as up to three choices after each wave. Every new wave repairs one hull. Fast kill chains multiply points up to ×8; a low-hull pilot always receives a repair option.





Research & shop is available from the hangar, results and cleared-wave dock. New pilots receive 240 salvage credits and 2 research data. Each cleared wave grants `90 + 15 × min(wave, 24)` credits and 1 data; every fourth wave adds 120 credits and grants 3 data instead. Rewards settle with the dock checkpoint exactly once. Lost flights retain all banked currency, researched blueprints and purchased equipment. There are no real-money purchases.

Three prerequisite chains contain nine technologies:

- Arsenal: Plasma forge → Pulse accelerator → Prism array.
- Survival: Titanium frame → Aegis reserve → Nova capacitor.
- Flight systems: Vector engines → Recovery field → Ship mastery.

Research costs 1, 2 and 4 data by tier. Blueprint research is separate from equipment purchases. Each module has two or three ranks; a rank costs its base price multiplied by the new rank. Purchased ranks equip all three ships at departure. Mastery improves the selected ship's gravity throw, dash echo or escort fire rate. Purchasing while an older flight is saved leaves its loadout intact until the next dock. The shop shows rank, price, prerequisite and insufficient-funds states; both menus pause gameplay and foreground analytics time.

Enemy scaling is locked at each wave's start from installed equipment plus run upgrades. Unspent credits, research alone and repair picks add no threat. Each power point adds 2.5% armor (maximum +150%), 0.45% firing tempo (maximum +28%), and 0.4% raider/projectile speed (maximum +25%); every 12 points adds a contact, capped at four. Boss and bounty-hunter armor also scale. Enemy damage per hit, laser warnings and solar eruption warning times do not increase. Weapons grow faster than armor so upgrades retain an advantage. The HUD shows threat and the workshop previews it. Normal sector/wave progression still applies. Shared/daily seeds reproduce routes, while pilots bring their own equipment.

Verification covers old-save migration, economy bounds/prerequisites, conflict coherence, equipment effects on all three ships, monotonic/capped scaling, collision damage and warning time preservation, dock reload/payout deduplication, keyboard/touch workshop purchases, desktop/phone layout and demo cloud persistence/reset/account switching. An aiming simulation with damage immunity completed all twelve waves for stock and fully equipped versions of every ship; this checks combat progression, not human difficulty or competitive fairness.
