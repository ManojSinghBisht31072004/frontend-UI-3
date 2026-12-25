# CareTrack

A calm, responsive care coordination platform built with **Vite + React + TypeScript + Tailwind CSS**. Includes a public marketing landing page, a decluttered clinical overview dashboard with Recharts visualizations, a unified activity timeline, a bedside daily update logger (with Desktop and Mobile preview layouts), care team directory, documents, photo gallery, and persistent local settings.

## Prerequisites

- **Node.js 18+** (LTS recommended)
- **npm 9+**

## Local Development

```bash
npm install
npm run dev
```

The development server runs at **http://localhost:3000**.

Other scripts:

- `npm start` — Alias for starting the dev server on port 3000
- `npm run lint` — Runs TypeScript type checking (`tsc --noEmit`)
- `npm run build` — Type-checks and builds the production bundle into `dist/`
- `npm run preview` — Serves the production build locally on port 3000

## Folder Structure

```text
public/
  favicon.svg
  images/                  # Static image assets served from /images/...
src/
  config.ts                # Brand copy, default user, and image paths
  index.css                # Tailwind v4 theme tokens and base styles
  main.tsx                 # App entry point
  App.tsx                  # Top-level view switching and shared modals
  types/care.ts            # TypeScript domain interfaces
  data/                    # Mock datasets separated from UI components
    residents.ts
    activities.ts
    vitals.ts
    team.ts
    documents.ts
  utils/
    storage.ts             # localStorage helpers and default settings
    formatters.ts          # Status colors, time formatting, CSV export
  hooks/
    useCareStore.ts        # Persistent state store for updates and settings
  components/              # Small, reusable UI components
  pages/                   # One file per primary screen
vercel.json                # SPA rewrite configuration for Vercel
```

## Common Tasks

- **Add a new page:** Create a component inside `src/pages/`, add its section key to `AppSection` in `src/types/care.ts`, register it in `NAV_ITEMS` in `src/components/AppShell.tsx`, and render it in `src/App.tsx`.
- **Add a component:** Create a focused file in `src/components/` and import it with a relative path.
- **Add or update dependencies:** Run `npm install <package>` or `npm uninstall <package>`. Note that `esbuild: ^0.28.0` is pinned in `devDependencies`.
- **Add images:** Place lowercase, hyphenated image files inside `public/images/` (for example `public/images/new-photo.jpg`) and reference them with root-relative URLs (`/images/new-photo.jpg`). Never prefix with `/public` or use `./images/`.

## Image Asset Checklist

All seven images are included inside `public/images/`:

- `/images/hero-caretrack-panoramic.jpg`
- `/images/hero-care-consultation.jpg`
- `/images/courtyard-mobility-walk.jpg`
- `/images/healthy-breakfast-care.jpg`
- `/images/senior-painting-studio.jpg`
- `/images/avatar-arthur-pendelton.jpg`
- `/images/avatar-sarah-jenkins.jpg`

## Environment Variables

Copy `.env.example` to `.env` only if you connect external APIs later. Client-side variables in Vite must be prefixed with `VITE_`. No API key is required to run CareTrack locally.

## Deploying to Vercel

1. Push this project to a GitHub, GitLab, or Bitbucket repository.
2. Import the repository in **Vercel**.
3. Keep the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy**. `vercel.json` is already included for clean client-side route handling.
