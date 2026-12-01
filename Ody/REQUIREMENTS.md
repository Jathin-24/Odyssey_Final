# Requirements — Beyond the Horizon 3D Experience

## Product vision
A minimal, warm, adventurous website for a two-day student hackathon that simulates a founder's journey. The visitor should feel as if they are following a ship across an ocean, facing real startup-style hurdles and eventually reaching a horizon.

## Required design and behaviour
- Keep the visual language clean and less generic: airy sea blues, off-white, deep marine navy, sand and restrained sunset orange.
- Preserve the attractive ocean loading concept but slow it down; the ship travels across moving waves while clouds drift overhead and the progress bar fills.
- Use the supplied `ship.glb` as the actual vessel.
- Use real-time Three.js rendering, not a static background illustration, for the main voyage.
- Scrolling through the pinned voyage section drives the ship position, chapter, environment and camera angle. The camera follows the vessel with eased interpolation and a changing angle around the two hurdle rounds.
- Build eight milestones: departure / team formation, customer discovery, Day 1 hurdle / storm, Day 2 building, Day 2 hurdle / sea creature, final pitch / Horizon Point.
- Keep only the current chapter prominent in the interface. Keep copy concise.
- Include 3D islands with terrain, plants, trees/palms, rocks and a beacon/final landmark.
- Add moving clouds, birds, underwater life, subtle ocean swell and surface ripples.
- Day 1 hurdle must visually feel like a storm; Day 2 hurdle must show a sea creature/monster and a deep-water environment.
- Add a brighter Day 2 and a warm ending.
- Provide a responsive page, FAQ-like information kept concise, event CTA and demo registration.
- Registration must clearly say it is a demo and not send data to a server.

## Implementation decisions
- HTML/CSS/JavaScript with Vite and Three.js.
- GLB model loaded with Three.js `GLTFLoader`.
- Main ocean is a subdivided plane with animated vertex displacement.
- Islands, palms, clouds, birds, fish, kelp, storm and sea creature are procedural meshes created in code.
- Scroll progress is mapped to eight chapters. Camera positions and target are eased rather than snapped.
- Rendering pixel ratio is capped for performance and reduced-motion preference is respected where practical.

## Demo assumptions
Times, venue, event details and registration copy are illustrative. Replace them with confirmed organiser details before public release.

## Out of scope
- Real registration backend, database, authentication, email confirmations or admin panel.
- Photogrammetry-quality island assets or a scanned sea-monster model.
- Real weather or location integrations.
- Live scoring, judge portal, team matching or payment.

## Acceptance checklist
- [x] Supplied ship GLB included and loaded as the 3D vessel.
- [x] Slower loading animation with ship, waves, and drifting clouds.
- [x] Scroll-driven pinned 3D voyage with eased camera chase.
- [x] Distinct island landmarks and smooth travel between them.
- [x] Day 1 storm hurdle with lightning.
- [x] Day 2 sea-creature hurdle in deep water.
- [x] Birds, fish, underwater plants, palms and clouds.
- [x] Day 2 light shift and warm final section.
- [x] Concise copy and responsive styling.
- [x] Demo registration clearly communicates local-only storage.
