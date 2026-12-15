# Connection to Unrealistic Engine

Crate Smash is the web-3D delivery target of the Unrealistic Engine ecosystem (author: Lewis James Seals Jr., LEWIS Seals Publishing L3C).

Related repos (ljrseals-dev):
- `game-engine-file-links` - curated catalog of open-source tools
- `Unrealistic-Engine` - header-only C++17 runtime
- `game-engine-files` - engine source files
- `procedural-anim` - foot IK, springs, noise, squash/stretch

## Pipeline

Blender (+ MCP for Blender) -> glTF/GLB -> glTF-Transform -> three-mesh-bvh / Rapier -> procedural-anim -> pmndrs/postprocessing -> this repo (delivery)

## Where each piece plugs in

| Stage | Hook in this repo |
|---|---|
| GLB assets | Replace crate `BoxGeometry` / ball in `index.html` with `GLTFLoader` meshes; keep Rapier colliders |
| Collision | Swap cuboid colliders for trimesh colliders or three-mesh-bvh raycasts |
| Animation | Drive meshes from procedural-anim output each frame |
| Post FX | Add pmndrs/postprocessing composer around `ren.render` |
| Tests | `tests/` Playwright specs read `window.__game` |

Only add a tool when a feature needs it; the base stays Three.js + Rapier.
