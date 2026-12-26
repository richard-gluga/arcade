# Worked Art Direction Study: Starbreaker (`games/starbreaker`)

Summary of visual architecture lessons from `dev_notes/STARBREAKER_ART_DIRECTION.md`:

1. **Corridor Composition (`1280 × 960` + `16:9` Expansion):**
   - Two `180 px` side instrument rails leave a `920 px` central flight corridor at `1280 × 960`.
   - Hero landmarks (such as Sector 01's orbital elevator) sit inside that `920 px` corridor rather than hiding behind side HUD panels.
   - Midtones stay calm behind enemy projectiles; dedicated `1536 × 1024` backdrop paintings provide extra horizontal coverage when `window/stretch/aspect="expand"` opens to `1920 × 1080` on docked TVs.
2. **Silhouette Separation at Gameplay Scale (`~90 px`):**
   - Player fighters differentiate by planform alone: Valkyrie (forward-swept wings), Phantom (delta wing), Hyperion (heavy twin booms), reserving fine panel rivets for the Hangar close-up.
   - Enemy archetypes separate by silhouette and telegraph: Scouts (split intake), Gunships (broad rotors), Snipers (long charging barrel).
   - Weapon systems separate by timing and geometry: short Vulcan pulses, sustained Prism beam, paired curling Helix, brief Tesla arc.
3. **Graceful Degradation Under Adaptive Scaling:**
   - When `Viewport.scaling_3d_scale` drops from `100%` down to `60%` (`768 × 576` 3D buffer), reduced tiers retain a smaller subset of parallax structures, baked/painted aircraft highlights, and **100% native-resolution (`1280 × 960`) projectiles, reticles, and HUD text**.
