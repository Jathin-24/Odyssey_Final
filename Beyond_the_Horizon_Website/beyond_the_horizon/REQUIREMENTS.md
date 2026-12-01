# Beyond the Horizon — Website Requirements & Product Brief

## 1. Event concept

**Event name:** Beyond the Horizon  
**Format:** Two-day student hackathon / founder simulation  
**Core metaphor:** Sailing through an ocean toward a new horizon. Participants are a crew navigating uncertainty, limited resources, customer discovery, prototyping, business decisions, crisis rounds, and pitching.

The experience should feel adventurous and warm, but remain clean, legible, and easy to use. The visual system uses an airy white-and-blue ocean palette, warm sand/amber accents, deep navy typography, and a clear editorial layout.

## 2. Visual and interaction requirements

### Loading screen
- Full-screen opening screen with a small sailing ship travelling over animated ocean waves.
- Progress indicator follows the ship's travel.
- Loading screen dismisses after the animation and on a safety timeout.

### Page navigation
- Internal navigation uses an ocean/water sweep that rises from the bottom and moves upward, then reveals the destination section.
- Used for key links such as the journey, challenge, event details, registration, and home.
- Transition is brief so it feels polished without making navigation tedious.

### Main experience
- Hero section introduces the two-day founder journey.
- Supporting sections explain the event, the challenge, the itinerary, event details, FAQs, and registration.
- Responsive desktop and mobile layout.
- Warm, adventurous language with founder/startup context.
- Clear calls to action and a visible event identity.

### Journey timeline
- Ocean map with seven landmarks/islands.
- Each island is a milestone in the founder simulation.
- A small ship changes position when the selected stage changes.
- Only the selected stage is prominent; previous/future landmarks are subdued to preserve focus.
- Day 1 and Day 2 controls group the milestones.
- Arrow controls and stage selection are available; the map also responds to wheel input while in view.
- Sample route:
  1. Harbour of Intent — crew formation and mission
  2. Signal Island — customer discovery
  3. Decision Reef — problem validation and trade-offs
  4. Stormwatch Cove — crisis simulation
  5. Builder's Bay — prototyping
  6. Trade-Wind Pass — business model and pitch preparation
  7. Horizon Point — final pitch and reflection

### Day / night treatment
- A manual theme toggle changes the whole site between daytime and nighttime ocean palettes.
- Timeline progress uses a night palette around the late Day 1 / early Day 2 transition to suggest the end of Day 1 and the return to a new morning.
- The site uses CSS lighting, colour transitions, and layered ocean gradients rather than heavy 3D rendering.

### Registration
- Registration CTA opens a modal form.
- Fields: name, college email, institution, role, and demo acknowledgement.
- Client-side required-field/email validation.
- Demo submission stores entries in the current browser session only and displays a confirmation message.
- No data is sent to a server. This must be clearly communicated in the UI.

### Standard event website content
- Event overview and format
- Timeline / agenda
- Event details: format, timing, venue, team expectations
- FAQs
- Registration CTA
- Footer navigation and event label

## 3. Technical decisions

- HTML5, CSS3, vanilla JavaScript.
- No build tools, framework, or package installation required.
- SVG and CSS illustrations used for the ship/islands to keep the project lightweight and self-contained.
- Responsive layout and reduced-motion preference support.
- Google Fonts are optional external assets; a system fallback is defined.
- No backend or external APIs.

## 4. Demo content and assumptions

The user asked for demo data where event information is not final. These values are illustrative:
- Times and agenda
- Venue and campus information
- Team size
- Event duration details
- Awards/certificates
- Registration content and role options

Before launch, the organiser must replace all placeholders with confirmed information.

## 5. Out of scope for this prototype

- Real 3D model rendering / WebGL
- Backend registration and database
- Login / participant accounts
- Email verification and confirmations
- Admin dashboard and export
- Live scoring, judge portal, team management
- Real map/location integration
- Analytics tracking
- Payment processing

## 6. Production readiness checklist

1. Confirm the event schedule and venue.
2. Replace the demo logo/brand mark with official assets.
3. Connect registration to a backend with server-side validation.
4. Add privacy policy, terms, consent and retention rules.
5. Add spam protection and rate limiting.
6. Test keyboard navigation, modal focus management, contrast, and reduced motion.
7. Test current Chrome, Firefox, Safari, Edge, Android, and iOS.
8. Test layout at narrow mobile widths and on slow connections.
9. Compress and optimise any future photographic/3D assets.
10. Add organiser contact and support links.

## 7. Acceptance criteria

- [x] The loading ship visibly travels across the screen over animated waves.
- [x] Main internal navigation plays a water-rise transition.
- [x] The visual style is oceanic, clean, warm, and adventurous.
- [x] The website is responsive.
- [x] A two-day journey is represented by island milestones.
- [x] The ship moves when the user changes the active milestone.
- [x] Previous and future milestones are visually subdued.
- [x] Day/night theme toggle works.
- [x] Registration modal opens, validates required fields, and gives demo feedback.
- [x] Standard event information, FAQs, and footer are present.
- [x] Demo-only limitations are documented.
