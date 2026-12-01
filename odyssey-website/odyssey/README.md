# Odyssey: Beyond the Horizon (E-Cell, KITS Guntur)

Next.js 14 site with a live WebGL ocean (React Three Fiber), GSAP ScrollTrigger and Lenis smooth scroll, plus admin-configurable registration backed by Supabase.

## Deploy on Vercel
1. Create a free Supabase project. In its SQL editor, run `supabase.sql`.
2. In Supabase, copy the project URL and the `service_role` key (Project Settings, API).
3. Push this folder to GitHub (or run `vercel` in it) and import it in Vercel.
4. Add environment variables: `SUPABASE_URL`, `SUPABASE_SERVICE_KEY`, `ADMIN_PASSWORD` (see `.env.example`).
5. Deploy. Open `/admin`, sign in, set the form and turn registration on.

## Run locally
`npm install`, copy `.env.example` to `.env.local`, then `npm run dev`.
Without Supabase keys the site still runs; registration shows "opening soon".

## Edit content
Rounds and FAQ live in `lib/data.js`. Dates, venue and investors are placeholders in `app/page.js`.
