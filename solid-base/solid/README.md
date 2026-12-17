# Solid Base Renovation

A portable Vite + React + TypeScript + Tailwind CSS website for **Solid Base Renovation**, serving St. Catharines and the Niagara Region, Ontario.

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm** (included with Node.js)

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000` with host binding enabled (`0.0.0.0`).

## Available Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm start` — Alias for `vite --port=3000 --host=0.0.0.0`
- `npm run build` — Run TypeScript type checking (`tsc`) and build the production bundle into `dist/`
- `npm run preview` — Preview the production build locally on port 3000
- `npm run lint` — Run TypeScript type check (`tsc --noEmit`)

## Environment Variables

Copy `.env.example` to `.env` when connecting live business contact details or an estimate intake webhook:

```env
VITE_ESTIMATE_ENDPOINT=""
VITE_CONTACT_PHONE=""
VITE_CONTACT_EMAIL=""
```

All client environment variables must begin with `VITE_` and are read via `import.meta.env.VITE_*`.

## Project Folder Structure

```text
public/
  favicon.svg               # Architectural house-outline favicon
  images/                   # Static photography served at /images/*
src/
  main.tsx                  # App entry point & bundled @fontsource fonts
  App.tsx                   # React Router routes and shared layout shell
  index.css                 # Tailwind CSS theme tokens and reveal animations
  config.ts                 # Brand copy, placeholders, trust strip, and env config
  components/               # Reusable UI components (Header, Hero, Footer, etc.)
  pages/                    # Individual route views (Home, About, Services, etc.)
  data/                     # Structured content modules (services, projects, testimonials)
  hooks/                    # Custom React hooks (scroll reveal)
  types/                    # Shared TypeScript interfaces
  utils/                    # Form validation and formatting utilities
```

## Updating Content & Placeholders

1. **Contact Info & Trust Indicators:** Edit `src/config.ts` or set `VITE_CONTACT_PHONE` and `VITE_CONTACT_EMAIL` in `.env`.
2. **Services:** Edit `src/data/services.ts`.
3. **Portfolio Projects:** Replace sample entries in `src/data/projects.ts` with verified project photos and details.
4. **Client Reviews:** Replace placeholder entries in `src/data/testimonials.ts` with verified homeowner testimonials.

## Adding a Page or Component

- **New Component:** Add a `.tsx` file under `src/components/` and import it with `@/components/<Name>`.
- **New Page:** Create a `.tsx` file under `src/pages/` and register its `<Route path="..." element={<NewPage />} />` in `src/App.tsx`.

## Managing Dependencies

- **Add a package:** `npm install <package-name>`
- **Update a package:** `npm update <package-name>`
- **Remove a package:** `npm uninstall <package-name>`

## Adding Images

Place optimized lowercase hyphenated image files (`.jpg`, `.png`, `.webp`, `.svg`) inside `public/images/` and reference them with root-relative paths:

```tsx
<img src="/images/your-photo.jpg" alt="Descriptive alt text" />
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or import the folder via Vercel CLI).
2. Vercel detects **Vite** automatically:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is included so React Router sub-routes (`/services`, `/projects`, `/estimate`, etc.) resolve cleanly on direct navigation and page refreshes.
