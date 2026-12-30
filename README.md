# GoSylhet

Vehicle rental for Sylhet. React + Vite + Tailwind + Supabase (PostgreSQL) + React Router + TanStack Query + Google Maps.

## Included now
Registration and login (customer / provider), vehicle catalog, search and filtering, vehicle details, vehicle management (provider CRUD), booking management (customer + provider), rental dates, pickup location with Google Map pin, automatic cost calculation, double-booking protection.

## Setup
1. Create a Supabase project, then run `supabase/schema.sql`, then `supabase/fix.sql`, in the SQL Editor. (Existing project: run only `fix.sql`.)
2. (Dev only) Authentication → Providers → Email → turn off "Confirm email" for faster testing.
3. `cp .env.example .env` and fill in the three keys. Enable "Maps JavaScript API" in Google Cloud.
4. `npm install && npm run dev`

## Deploy to Vercel
Push to GitHub, import in Vercel, add the three `VITE_*` env vars. `vercel.json` handles React Router refreshes.
Add your Vercel domain to the Google Maps key's HTTP referrer restrictions.

## Next
Admin dashboard, payments, reviews, notifications, driver booking, airport pickup, destination guides, image upload via Supabase Storage.
