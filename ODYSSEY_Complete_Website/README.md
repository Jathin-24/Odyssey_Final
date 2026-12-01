# ODYSSEY — Ocean Expedition Event Website

A responsive, single-page event website concept for KITS E-Cell. Built with semantic HTML, CSS, and vanilla JavaScript; no build step or framework installation is required.

## Run locally
1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. For the most realistic local preview, run a simple local server from this folder:
   - Python: `python -m http.server 8000`
   - Then open `http://localhost:8000`

## Before publishing (required organizer setup)
The design and front-end are complete, but no live registration endpoint, official event date, final schedule, speaker list, or college logo was supplied. Those are not invented in this project.

1. Open `script.js`.
2. Find:
   `const registrationUrl = window.ODYSSEY_REGISTRATION_URL || '';`
3. Replace the empty string with the official registration form URL, for example:
   `const registrationUrl = window.ODYSSEY_REGISTRATION_URL || 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/viewform';`
4. Update the date and event information in `index.html` once officially confirmed.
5. Replace the compass symbol with the approved KITS E-Cell / college logo if the organizers have one.
6. Test the registration link on mobile and desktop before sharing the website.

## Features
- Ocean-inspired midnight blue and cyan visual system
- Responsive mobile-first layout and navigation
- Hero section with CSS ocean/horizon artwork
- Subtle animated particles (automatically omitted for reduced-motion preferences)
- Scroll reveals and expedition route progress
- Five-stop entrepreneurship journey map
- Challenge cards and registration call to action
- Sticky mobile registration CTA
- Semantic landmarks, keyboard focus states, skip link, and reduced-motion support
- SEO description and Open Graph metadata
- No external JavaScript libraries or API keys required

## Files
- `index.html` — page content and metadata
- `styles.css` — visual system, responsive layouts, animations
- `script.js` — navigation, reveal effects, ambient particles, registration link setup
- `assets/compass.svg` — custom compass emblem / favicon

## Deployment
Upload the contents of this folder to a static host such as Netlify, Vercel, or GitHub Pages. No build command is required. Use `index.html` as the entry point.

## Important
This is a complete front-end website, but registration is intentionally not represented as live until the organizers provide the official form URL. The event date is marked “To be announced” because no confirmed date was available. The event flow copy is illustrative and should be aligned with the approved final schedule.
