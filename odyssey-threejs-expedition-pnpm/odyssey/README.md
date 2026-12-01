# Odyssey: Beyond the Horizon — Blue Abyss Edition

A front-end-only, ocean-exploration event experience for E-Cell, KITS Guntur. The concept treats Odyssey as a founder's voyage: leaving shore, finding a crew, navigating uncertainty, facing a storm, and arriving beyond the horizon.

## Experience and design
- Deep-blue ocean palette with luminous cyan, underwater depth, sunlight shafts, bubbles, a whale, submarine silhouette, island landmarks, route markers and a sailing ship.
- True Three.js / React Three Fiber expedition with a scroll-controlled 3D ocean, sailing vessel, crew-recruitment beats, underwater exploration, and sunrise finale.
- CC0 sailing-cruiser glTF model loads from its published CDN; a detailed procedural 3D ship is used as a graceful fallback if the model cannot be reached.
- Scroll-triggered reveals, parallax, animated sea life, responsive navigation, progress indicator and a sunrise-style finale.
- Event story, venture pillars, timeline, evaluation criteria, FAQ and institutional logos.
- No admin panel, registration flow, database or backend functionality.

## Run locally (pnpm)
Requires Node.js 18.17 or newer and pnpm 9.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000. For a production build run `pnpm build`.

## Main files
- `app/page.js` — event content and page structure.
- `components/OceanVoyage.jsx` — Three.js ocean scene, GLTF loading, crew, sea life, scroll chapters and sunrise finale.
- `app/globals.css` — ocean visual system, responsive layout and cinematic expedition styling.
- `components/Motion.jsx` — GSAP scroll reveals and parallax.
- `lib/data.js` — event timeline and FAQ content.
- `public/logos/` — supplied KITS, E-Cell and Odyssey logos.

Event dates, venue and panel details remain placeholders until confirmed by organizers.

## 3D asset
The scene loads a CC0 sailing-cruiser GLB from `https://cdn.3dassets.dev/assets/18729/v1/model.glb` (3DAssets.dev, public-domain/CC0 asset). An internet connection is required for that model; the scene includes a locally authored procedural ship fallback.
