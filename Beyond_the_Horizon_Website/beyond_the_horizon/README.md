# Beyond the Horizon — Ocean Hackathon Website

A responsive, ocean-themed event website for a two-day founder simulation. Built with plain HTML, CSS, and JavaScript; no framework or build step is required.

## Run locally

1. Extract the ZIP.
2. Open `index.html` in a modern browser.
3. For a local development server (recommended), open a terminal in this folder and run:
   - Python: `python -m http.server 8000`
   - Then visit `http://localhost:8000`

The fonts are loaded from Google Fonts when internet access is available. The site itself does not require a backend.

## Included interactions

- Animated ship loading screen with progress bar.
- Wave-sweep navigation transition for internal links.
- Responsive desktop/mobile navigation.
- Day/night ocean theme toggle.
- Seven-landmark voyage map with animated ship position, stage navigation, and Day 1 / Day 2 controls.
- Surprise-crisis feature panel.
- FAQ accordion.
- Demo registration modal with required fields and client-side validation.
- Registration entries stored in `sessionStorage` only. They are not transmitted to any server.
- Reduced-motion accessibility support.

## Important demo limitations

- Event details, schedule, venue, prize/certificate claims, and registration flow are placeholders.
- The islands and ship are custom SVG/CSS illustrations, not photorealistic 3D assets. This keeps the project lightweight, reliable, and easy to customise. The page uses motion and layered gradients for depth.
- The site does not include authentication, a database, email confirmation, admin dashboard, payment, or a real registration API.
- The timeline's sample schedule is illustrative. Confirm the actual event schedule before publishing.
- For production registration, add a backend/API, server-side validation, privacy notice, consent language, spam protection, and a secure database.

## Main files

- `index.html` — semantic page structure and demo content.
- `styles.css` — visual design, responsive rules, transitions, and animation.
- `script.js` — navigation, timeline, theme, and demo form interactions.
- `REQUIREMENTS.md` — full requirements captured from the brief and implementation decisions.

## Customisation checklist before publishing

- Replace demo venue, dates, eligibility, team size, timings, prizes, organiser contacts, and FAQs.
- Connect registration to an approved backend or form provider.
- Replace demo brand mark with the official logo if available.
- Verify contrast, keyboard focus, browser support, and mobile layout on target devices.
- Add official privacy policy, terms, and organiser contact details.
