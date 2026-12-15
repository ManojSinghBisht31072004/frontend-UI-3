# Crestline — US Real Estate Investment Platform

A portable, modern Vite + React + TypeScript + Tailwind CSS real estate investment SaaS prototype for US residential investors. Built with React Router, Recharts, Lucide React, modular data provider adapters, and a Vercel-ready deployment setup.

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+**

## Quick Start

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000` (with `host: 0.0.0.0` enabled).

### Other Scripts

- `npm start` — Alias for `vite --port=3000 --host=0.0.0.0`
- `npm run build` — Runs `tsc && vite build` and outputs the production bundle to `/dist`
- `npm run preview` — Serves the built `/dist` bundle locally on port `3000`
- `npm run lint` — Runs `tsc --noEmit` to validate TypeScript types

## Project Structure

```text
api/
  ai-analysis.ts              Optional Vercel serverless endpoint for Gemini LLM underwriting memos
public/
  favicon.svg                 App favicon
  images/                     Static SVG property & logo assets referenced as /images/<file>.svg
src/
  config.ts                   Centralized branding, notices, and color constants
  index.css                   Tailwind CSS entry and theme tokens
  main.tsx                    Application bootstrap
  App.tsx                     React Router public and protected route definitions
  components/                 Reusable UI components (Navbar, Footer, PropertyCard, DashboardLayout)
  data/                       Illustrative sample US property and market trend datasets
  hooks/                      AuthProvider and PortfolioProvider context hooks
  pages/                      Public landing, auth, discovery, and dashboard pages
  services/                   Modular adapters for Property, Valuation, Market, AI, and Auth layers
  types/                      Shared TypeScript domain models
  utils/                      Transparent investment underwriting and renovation math
```

## How to Add a Page or Component

1. **Add a reusable component**: Create a file under `src/components/MyComponent.tsx` and import it via `@/components/MyComponent`.
2. **Add a new page**: Create a screen file under `src/pages/MyPage.tsx` (or `src/pages/dashboard/MyWorkspacePage.tsx`), then register its `<Route path="..." element={<MyPage />} />` in `src/App.tsx`. Wrap workspace routes with `<ProtectedRoute>` to require an active investor session.

## Managing Dependencies

- **Add a package**: `npm install <package-name>` (or `npm install -D <package-name>` for dev tools)
- **Update a package**: `npm update <package-name>`
- **Remove a package**: `npm uninstall <package-name>`

> Note: `esbuild` is pinned to `^0.28.0` in `devDependencies`.

## Adding Images

Place all static image assets (`.svg`, `.png`, `.jpg`, `.webp`) inside `public/images/` using lowercase hyphenated filenames (for example `public/images/property-miami-condo.jpg`). Reference them in JSX using root-relative URLs:

```tsx
<img src="/images/property-miami-condo.jpg" alt="Miami condo exterior" />
```

Never reference `public/` in the `src` URL path.

## Connecting Live Providers & Auth

The prototype ships with clearly marked sample US data and a local browser session mode so it runs immediately after `npm install`:

- **Property Listings & Foreclosures**: Swap `SamplePropertyDataProvider` in `src/services/propertyProvider.ts` for your ATTOM, Bridge, or MLS proxy endpoint.
- **Valuations & Rental Comps**: Update `src/services/valuationProvider.ts`.
- **Market & Census Insights**: Update `src/services/marketDataProvider.ts`.
- **Authentication & PostgreSQL/Supabase**: Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (see `.env.example`) and replace local storage calls in `src/services/authService.ts` with the Supabase client.
- **AI Deal & Renovation Memos**: Deploy to Vercel (or another Node host) with `GEMINI_API_KEY` set in server environment variables so `api/ai-analysis.ts` generates live LLM commentary.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel using the **Vite** framework preset (`npm run build`, output directory `dist`).
3. `vercel.json` is already included so deep React Router links (`/properties`, `/app/analysis`, etc.) resolve cleanly on page refresh.
4. Optionally add `GEMINI_API_KEY` and any `VITE_*` variables in **Project Settings → Environment Variables**.
