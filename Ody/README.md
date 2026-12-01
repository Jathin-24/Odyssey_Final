# Beyond the Horizon — 3D Voyage Website

This is the upgraded scroll-driven Three.js version. It uses the **actual `ship.glb` model supplied in the uploaded project archive**.

## Run it

Requires Node.js 20.19+ or 22.12+ (Vite 7/8 compatibility requirement may change with the installed Vite version).

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

To create a production build:

```bash
npm run build
npm run preview
```

Do not open `index.html` directly as a `file://` URL. The browser needs Vite to serve the GLB model and JavaScript modules.

## What's changed

- The voyage is a pinned, scroll-driven Three.js scene. Scrolling advances the ship through eight landmarks and smoothly interpolates the chase camera. The opening now uses a deliberately eased approach so the ship stays prominent in the foreground while the first island remains legible behind it during the aerial-to-water descent.
- Uses the supplied `public/models/ship.glb`, not an emoji or replacement ship model.
- Procedural 3D islands with sand, rock, grass, palm trunks and fronds.
- Vertex-displaced animated ocean, moving surface ripples, sea fog, clouds, birds, fish, and underwater plants.
- Day 1 hurdle: storm clouds and intermittent lightning.
- Day 2 hurdle: a stylised original deep-sea leviathan/sea monster.
- A fresh Day 2 lighting shift and a final Horizon Point.
- Longer ship loading animation, cloud details, ocean-sweep anchor transition, concise event copy, and demo registration form.
- Responsive layout and reduced-motion support. The opening camera framing adapts for narrow mobile screens, with a wider aerial lens transitioning to a lower water-level composition.

## Files

- `index.html` — page structure and copy
- `src/main.js` — Three.js world, GLB loader, scroll progress, camera choreography, and interactions
- `src/style.css` — visual system, responsive layout, loading animation, hurdle cards, and transitions
- `public/models/ship.glb` — the supplied ship model

## Notes

- This is a visual front-end demo. The registration form stores data in `sessionStorage` for the current browser session only; it does not contact a server.
- Schedule, event information, and wording are demo content.
- The islands, storm clouds, and sea creature are procedural Three.js meshes rather than imported GLB assets. The ship is the supplied GLB.
- The 3D experience requires WebGL and a modern browser. On low-power devices, renderer pixel ratio is capped to reduce GPU load.
- Three.js is installed through npm. Internet is needed for npm install and for the optional Google Fonts.

## Visual direction update

The experience uses the supplied Goonies reference as inspiration for cinematic scroll-led storytelling: a high aerial opening that descends toward the ship, a winding route through scattered islands, and staged arrivals. The implementation is an original founder-voyage theme rather than a recreation of the reference site. The journey now has eight landmarks across two days.
