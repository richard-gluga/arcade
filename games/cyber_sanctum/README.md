# Cyber Sanctum

Action RPG · Cyberpunk dungeon loot — 5 classes · Sanctum Town · Infinite vaults.

Choose a Technomancer, Chrome Ronin, Aegis Paladin, Hex-Slinger or Necro-Rigger. Rest, shop and temper cyber-relics in Sanctum Town, then walk into infinite procedural vaults for six-tier loot and escalating abyssal bosses.

---

## Visual Direction & Sandbox Verification

- **Visual & HUD Layout:** Responsive browser viewport supporting both `1280 × 960` (`4:3`) and `1280 × 720` / `1920 × 1080` (`16:9`) desktop and mobile layouts without document scrollbars, keeping gameplay cues and HUD legible throughout active play. Artwork generation prompts documented in [ARTWORK.md](ARTWORK.md).
- **Zero-Telemetry Offline Sandbox:** Runs 100% offline inside a strict `connect-src 'none'` sandbox with local progress saved under `arcade.cyber_sanctum.*` and zero external requests or trackers.

```bash
# Run syntax, offline hygiene, and deterministic unit tests
./games/cyber_sanctum/tests/check.sh

# Play locally at http://127.0.0.1:8080
python3 -m http.server 8080 --directory games/cyber_sanctum
```

---

# Cyber Sanctum

A cyberpunk-arcane action RPG dungeon crawler with a walkable **Sanctum Town** hub, **five distinct operative classes**, **infinite procedurally generated dungeon floors**, and **six-tier loot progression** (`Common`, `Augmented`, `Rare`, `Epic`, `Legendary`, and `Mythic`).


## Five Cyberpunk-Arcane Classes

| Class | Archetype | Primary Attack & Passive | Active Skills (`Q`/`1`, `Space`/`2`, `E`/`3`) |
| --- | --- | --- | --- |
| **Technomancer** | Astral Hacker & Spell-Artillery | **Arc-Sigil Bolt** · *Arcane Overclock* (`+15%` cooldown haste & Flux siphon on crits) | **Plasma Supernova**, **Phase Blink**, **Singularity Rift** |
| **Chrome Ronin** | Cyber-Samurai Blademaster | **Monowire Katana** · *Sandevistan Edge* (`+12%` crit & `+10%` move speed) | **Iaido Flash-Dash**, **Blade Tempest**, **Dragon Overdrive** |
| **Aegis Paladin** | Solar Crusader Exo-Templar | **Solar Maul Sweep** · *Sanctified Plating* (`20%` damage mitigation & passive regen) | **Judgement Slam**, **Sanctum Barrier**, **Orbital Sun-Smite** |
| **Hex-Slinger** | Occult Gunslinger | **Hex-Smart Twin Irons** · *Cursed Ricochet* (twin bolts & `+15%` loot rarity find) | **Fan the Runes**, **Vault & Cryo-Mines**, **Ghost-Rail Execution** |
| **Necro-Rigger** | Cyber-Necromancer & Drone Commander | **Soul-Code Lance** · *Graveyard Mesh* (autonomous Wraith-Drone escort & life-leech) | **Assemble Wraith-Drones**, **Nanite Plague Swarm**, **Protocol: Overload** |

## Sanctum Town & Infinite Abyssal Vaults

- **Sanctum Plaza (Town Hub)**: Walk between **Vesper's Bio-Sanctum** (free full HP/Flux restoration, Nano-Stims, Aether Cells, and 3-floor Sanctum Blessings), **Kael's Chrome Armory** (level-scaled cyber-arcane weapons/armor/implants/relics, stock refresh, bulk salvage, and `+1..+10` gear tempering), the **Operative Vault** (character attributes, 6 equipment slots, 16-slot backpack), the **Astral Waypoint Matrix** (permanent fast travel unlocked every 3rd floor), and your active **Rift Portal** pad.
- **Seamless Dungeon Entry**: Walk East down the illuminated Sanctum Causeway onto the **Abyssal Breach** to descend into Floor 1 (or warp directly via unlocked Astral Waypoints).
- **Infinite Procedural Scaling (`Floors 1..9999`)**: Rooms, corridors, shrines, chests, breakable Aether Casks, and enemy packs generate deterministically from per-floor seeds across four rotating biomes (*Neon Reliquary*, *Cryo-Data Crypt*, *Astral Reactor*, *Obsidian Under-Spire*). Monster health, damage, elite affixes (*Blazing*, *Cryo-Locked*, *Vampiric*, *Phase-Haste*, *Arc-Shielded*), XP rewards, credit drops, item levels (`ilvl`), and rarity weights all scale upward with floor depth. Every 5th floor spawns an **Abyssal Floor Boss** guarding the deeper breach.

## Real-Time 3D WebGL2 PBR Dark Gothic-Cyberpunk Presentation

- **Three.js WebGL2 PBR Engine (`src/renderer3d.js` → `dist/renderer3d.js`)**: Asymmetric three-quarter isometric 3D camera, `PMREMGenerator(RoomEnvironment)` metallic IBL reflections, `PCFSoftShadowMap` directional shadows, `ACESFilmicToneMapping`, and `EffectComposer` (`UnrealBloomPass` + `OutputPass` + `FXAAShader`), with automatic graceful fallback to `dist/render-flat.js` (`Canvas2D`) if WebGL2 is unavailable.
- **Seamless World-UV PBR Floors & Cutaway Gothic Architecture (`src/textures3d.js`, `src/world3d.js`)**: Multi-stone cathedral paving, polished brass-inlaid obsidian, and 4 rotating dungeon biome materials (`map`, `bumpMap`, wet-puddle `roughnessMap`, `emissiveMap`), 3-layer instanced pointed-arch Gothic walls with chiseled slate capstones and smooth real-time Diablo front-wall cutaway, fluted brazier pillars, and multi-tongue 3D fire plumes.
- **Sculpted Articulated 3D Heroes, Bosses & Gothic HUD (`src/models3d.js`, `dist/ui-icons.js`, `ART_DIRECTION.md`)**: Live 3D Sanctuary Stage character selection, anatomical `LatheGeometry` / `ExtrudeGeometry` 3D operatives, summons, NPCs, monsters, and towering winged Abyssal Floor Bosses, volumetric 3D rune AoEs and Diablo rarity loot beams, sloshing liquid Life/Flux globes, 23 custom SVG skill/weapon/potion icons, and painted RPG item/portrait art (`assets/art/items_portraits.webp`).

## Audio, Controls, Cloud Saves & Telemetry

- **Controls**: `WASD` / Arrow keys / click-to-walk / virtual thumbstick to move; Left-click or `J` for primary attack; `Q`/`1`, `Space`/`2`, `E`/`3` for class skills; `F`/`4` and `G`/`5` for Healing & Flux potions; `R` (or tap prompt) to interact/loot; `T` for Town Portal; `I`/`C` for Hero & Gear; `V` for Waypoints; `M` to mute; `Esc` for Sanctum Command menu.
- **Procedural Audio**: Three original multi-voice Web Audio compositions (*Neon Reliquary*, *Sanctum of Neon Embers*, *Descent into the Black ICE*) and 20+ synthesized combat, forge, shrine, portal, and loot cues. Master mute and separate Music/Effects levels persist in `cyber-sanctum:audio:v1`, unlock on gesture, and suspend automatically when hidden, unfocused, paused, or behind shared overlays.

## Verification
