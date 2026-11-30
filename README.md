# Utila Island Cleanups

Official website for **Utila Island Cleanups** (a registered 501(c)(3) non-profit organization).  
🌱 Creating awareness one cleanup at a time.

**Live Site:** [www.utilaislandcleanups.org](https://www.utilaislandcleanups.org)

## Mission

We are committed to protecting the beaches, reefs, and communities of Utila, Honduras through weekly cleanups, marine conservation education, and responsible waste management.

## Features

- **Trilingual Content:** Instant language switching across **English**, **Spanish**, and **French**.
- **Real-Time Impact Tracking:** Live counters and a categorized Waste Breakdown table connected to Supabase, with support for manual cleanup count overrides.
- **Admin Portal (`/admin`):** Authenticated dashboard to log cleanups, update waste breakdown weights, override total cleanup counts, and manage homepage Instagram posts.
- **Partners & Sponsors (`/partners`):** Showcases Main Partners and Supporting Partners with external website links.
- **About Us (`/about`):** Highlights the organization's mission, core values, Founding Members, and Advisory Board of Directors.
- **Get Involved & Gallery (`/get-involved`, `/gallery`):** Weekly cleanup schedules, volunteer/donation pathways, trash journey map, and community photo galleries.

## Tech Stack

- **Framework:** [Astro](https://astro.build/) (static site generation with shared layout components)
- **Hosting:** [Vercel](https://vercel.com/) (auto-deployed on every push to `main`)
- **Backend & Auth:** [Supabase](https://supabase.com/) (`utila` schema for `cleanups`, `waste_breakdown`, `site_settings`, and `instagram_posts`)
- **Styling & Icons:** Custom responsive CSS (`public/style.css`) and Ionicons

## Local Development

```bash
npm install
npm run dev
```

## Deployment

The site is hosted on **Vercel** and auto-deploys on every push to `main`
(`npm run build` outputs the static site to `dist/`, which Vercel serves
directly). `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` are managed in
Vercel's Project Settings → Environment Variables; for local development,
set the same values in a `.env` file (see `src/scripts/supabase.js`, which
also accepts `PUBLIC_SUPABASE_URL`/`PUBLIC_SUPABASE_ANON_KEY` as a fallback).
