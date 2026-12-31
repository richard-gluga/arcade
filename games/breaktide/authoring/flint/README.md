# Flint · Blender source and sprite export

Open Slop Arcade · Breaktide 0.9.1 · MIT

**Open [Flint.blend](Flint.blend) to edit the fighter.** The Practice sprites come from this file. The game loads only the sprite sheets and frame data. The project contains geometry, material colors, bone weights, an orthographic game camera, the 31-bone Flint armature and 31 named actions at 60 frames per second. No linked models, textures, paid plug-ins or external asset libraries are required.

## Change an animation

1. Open the scene in Blender 4.3.2. Select Flint in the Outliner, enter Pose Mode and show overlays. Use the Dope Sheet's Action Editor to choose an action. Set the playback range from frame 1 through the end of that action. The Guard loop is selected on open.
2. Each action has its own location, rotation and scale keys for every bone on every frame, including the resting bones. For a large change, remove the interior keys in the affected range or use proportional editing in the Graph Editor. For a small correction, edit a pose and insert location, rotation and scale keys. When adding a new channel, key its neutral value on either side of a local correction. A single key on an empty curve affects the entire action. Keep the armature and mesh objects at their original transforms.
3. Keep action names, lengths and the shield icon that retains each unused action. Tick zero in the game is frame 1 in Blender. For example, the first active tick of Heavy is 11, so the fist connects on Blender frame 12. Impact holds the same contact while hair and tails finish moving. Update both actions together when changing the silhouette.
4. Save a new scene before experimenting. Set `FLINT_SCENE` to its absolute path for a test bake. Inspect the new outlines, foot position and contact points in the actual game before replacing the master.

| Actions | Purpose |
| --- | --- |
| Guard, Footwork, Duck, Dash, Retreat | Ready loop, ground steps, crouch and bursts |
| AdvanceIn, RetreatIn, Plant | First four ticks into the walk cycle in either direction, then eight groups of four drawings for returning to guard |
| Jump, Land, Block, Reel, Fall, Stand | Air movement, landing, defense and recovery |
| Jab, Cross, Heavy, LowKick, BodyKick, HighKick, Throw | Standing attacks |
| LowPunch, Sweep, AirFist, Dive | Shared crouching and airborne attacks, retimed by strength |
| Sun, Mast, Cinder, Horizon | Sun Cannon, Burning Mast, Cinder Heel and Red Horizon |
| Impact, KickImpact | Follow-through during hit stop on the two standing heavy attacks |

The camera looks along +Y. +X faces the opponent and +Z is up. The origin is on the floor. One model unit corresponds to one world pixel in the game. Use the game camera for sprite approvals. The workbench viewport shows the mesh and material colors. The sprite exporter draws its own lighting and ink.

## Render the saved scene to sprites

Run the following commands from this folder on Linux with Bash, a C++17 compiler and Blender 4.3.2. Set `BLENDER` or `CXX` if either executable is outside the search path. Blender provides Python and NumPy.

```sh
# Preview individual zero-based frames. The optional last field rotates the view in degrees.
FLINT_OUT="$PWD/../preview" ./rebake.sh Guard:0 Heavy:5 Heavy:11 Heavy:11:90

# Bake the saved scene into a separate directory for comparison.
FLINT_OUT="$PWD/../candidate" ./rebake.sh

# Within the Breaktide checkout, refresh the generated pages and frame table.
./rebake.sh
cd ../..
./run.sh --headless --import
./run.sh --headless --audio-driver Dummy --script tests/check.gd
./run.sh -- --flint --quality=full
```

A standalone copy of the authoring tools should always set `FLINT_OUT` to a dedicated output folder. A full bake replaces `frames.gd` and the numbered `flint_*.png` files there and retires surplus generated pages. The script compiles [ink.cpp](ink.cpp) in a temporary folder, loads the existing scene, samples the evaluated mesh and exports it via [bake.py](bake.py). It never saves over the Blender project. Automatic frame packing can move frames between pages, so always keep the complete set and frame table together.

The ink pass uses orthographic depth, surface normals, a palette derived from Blender material colors and a 3 × 3 sample grid. It trims transparent borders and retains a three-pixel gutter in the atlas. The output scale is 7/8. Each row in `frames.gd` holds the page index, crop x/y/width/height, origin x/y in the crop, then five pairs of projected coordinates for pelvis, lead boot, rear boot, lead glove and rear glove. When replacing geometry, preserve the rest bones and camera. The anchors in [bake.py](bake.py) depend on the original rest-space points. The game uses those points for the shadows and strike effects.

## Rebuild a fresh rig only if needed

[model.py](model.py) constructs the rest mesh and assigns the weights. [motion.py](motion.py) describes the authored weight transfers, hand and foot targets, bend directions and secondary motion. [rig.py](rig.py) creates an entirely new Blender file from those sources. For a broad change to the source movement, generate a separate candidate and compare it to your saved master.

```sh
blender -b -t 6 --python-exit-code 1 -P rig.py -- "$PWD/../Flint-candidate.blend"
FLINT_SCENE="$PWD/../Flint-candidate.blend" FLINT_OUT="$PWD/../preview" ./rebake.sh Heavy:11
```

This reconstruction cannot recover later manual edits to the master. Keep the edited Blender project under version control. The `.gdignore` one level up keeps these source assets outside the Godot import process.
