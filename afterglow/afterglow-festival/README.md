# AFTERGLOW FESTIVAL — Website Prototype

A mobile-first, multi-day, multi-stage music festival website prototype built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **React Router**, and **Lucide React**.

> **Note:** All festival dates, artists, stages, venues, ticket quantities, and prices in this repository are **fictional demonstration data**. Local scheduling (`My Night`) persists in the browser via `localStorage` on the current device only—it is not yet connected to WordPress, WooCommerce, or any backend database.

## Prerequisites

- **Node.js 18+** (recommended 20 LTS or newer)
- **npm 9+**

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

- `npm run dev` — Start the local Vite development server on port `3000` (`0.0.0.0`)
- `npm start` — Alias for `vite` dev server
- `npm run build` — Run TypeScript type checks and build production assets to `/dist`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Type-check the project with `tsc --noEmit`

## Project Structure

```text
public/
  favicon.svg
  images/                    # All static festival photography (root-relative /images/...)
src/
  config.ts                  # Brand copy, dates, countdown target, and theme constants
  types/festival.ts          # WordPress / ACF-ready TypeScript interfaces
  data/                      # Fictional sample data split by domain (days, stages, artists, schedule, tickets, info)
  hooks/                     # Custom hooks (countdown timer, localStorage My Night schedule)
  utils/                     # Time formatting, conflict/overlap detection helpers
  components/                # Reusable UI modules (Header, MobileBottomNav, ArtistCard, ArtistCarousel, VenueMap, etc.)
  pages/                     # Route screens (Home, Lineup, ArtistDetail, MyNight, Tickets, Info)
  App.tsx                    # React Router route definitions and My Night provider
  main.tsx                   # App entry point
  index.css                  # Tailwind v4 theme tokens and base styles
```

## WordPress + Elementor Pro Readiness

The TypeScript data structures map directly to a clean WordPress + ACF + WooCommerce architecture:

- `src/data/days.ts` → Taxonomy (`festival_day`)
- `src/data/stages.ts` → Custom Post Type (`stage`)
- `src/data/artists.ts` → Custom Post Type (`artist`)
- `src/data/schedule.ts` → Custom Post Type / ACF relationship (`performance`)
- `src/data/tickets.ts` → WooCommerce Products (`product`)
- `src/data/info.ts` → Pages / Options / FAQ CPT

## Adding or Updating Images

Place all image files inside `public/images/` using lowercase hyphenated filenames (case-sensitive on Vercel). Reference them with root-relative URLs such as `/images/hero-main-stage.jpg`.

Required image assets in `public/images/`:
- `/images/hero-main-stage.jpg`
- `/images/artist-dj-zenith.jpg`
- `/images/artist-luna-rae.jpg`
- `/images/artist-the-voyager.jpg`
- `/images/artist-neon-horizon.jpg`
- `/images/festival-crowd-editorial.jpg`

## Deploying to Vercel

1. Push this repository to GitHub/GitLab/Bitbucket (or import the folder via Vercel CLI).
2. Vercel detects Vite automatically (`npm run build` → `dist`).
3. `vercel.json` is pre-configured so React Router sub-routes (`/lineup`, `/my-night`, `/tickets`, `/artists/:slug`, `/info`) work on direct page refresh.
