# POLYTRACK — Polymer Inventory Management System

Emerald Luxe enterprise SaaS application built with Vite, React, TypeScript, Tailwind CSS, Recharts, and self-hosted Manrope / IBM Plex Mono typography.

## Prerequisites
- Node.js 18+
- npm 9+

## Local Development
```bash
npm install
npm run dev
```
The app starts on `http://localhost:3000`.

## Available Scripts
- `npm run dev` — Start Vite dev server on port 3000 with host enabled
- `npm start` — Alias for `npm run dev`
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview the production build on port 3000
- `npm run lint` — Type-check with TypeScript

## Folder Structure
```text
public/
  favicon.svg
  images/
    polytrack-logo.svg
    polytrack-mark.svg
    avatar-executive.svg
src/
  components/       # Reusable layout, charts, modals, badges, India network map
  context/          # Central state store with atomic stock bucket logic
  data/             # Grounded BRD mock datasets (warehouses, grades, ops, demand)
  pages/            # One file per screen/module
  types/            # TypeScript domain interfaces
  utils/            # BRD stock formulas, bag conversions, exports
  config.ts         # Palette tokens, thresholds, brand copy
  index.css         # Tailwind v4 theme and self-hosted fonts
  App.tsx           # Client router & shell
  main.tsx          # Entry point
```

## Image Checklist (all local in `/public`)
- `/public/favicon.svg` — Browser favicon
- `/public/images/polytrack-logo.svg` — Full POLYTRACK wordmark
- `/public/images/polytrack-mark.svg` — Compact hexagonal emblem
- `/public/images/avatar-executive.svg` — Default profile avatar

## Deploying to Vercel
1. Push this repository to GitHub/GitLab.
2. Import the project in Vercel using the default **Vite** preset.
3. Build command: `npm run build` | Output directory: `dist`.
4. `vercel.json` is pre-configured with SPA rewrites so refreshing nested routes works seamlessly.
