# FLOWBRIDGE

FLOWBRIDGE is a portable Vite + React + TypeScript prototype for a European digital application service platform. It demonstrates customer application intake, submission status tracking, a streamlined user dashboard, an operations admin console, PayPal and Wise payment-flow previews, an authorized external integration mapping preview, and GDPR/privacy request workflows.

> **Prototype notice:** All external integration transfers, payment outcomes, and legal texts use mock frontend data for demonstration only. No external website automation or real payment processing is performed.

## Prerequisites

- Node.js 18 or newer
- npm 9 or newer

## Quick Start

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000` with host binding enabled.

## Available Scripts

- `npm run dev` — Start the Vite dev server on port 3000 (`0.0.0.0`)
- `npm start` — Alias for starting the local dev server on port 3000
- `npm run build` — Type-check with `tsc` and build production assets to `dist/`
- `npm run preview` — Preview the production `dist/` bundle locally
- `npm run lint` — Run TypeScript validation without emitting files

## Project Structure

```text
public/
  favicon.svg              # Site favicon
  images/                  # Local SVG logo mark, partner marks, and illustrations
src/
  config.ts                # Brand copy, environment readers, and asset paths
  types/                   # Shared TypeScript interfaces and enums
  data/                    # Realistic mock records, FAQs, legal copy, and mappings
  context/                 # Shared application state across public, user, and admin views
  components/              # Reusable UI components (header, footer, modals, tables, charts)
  pages/                   # Screen components for each route
  utils/                   # Formatting, validation, and status helpers
  App.tsx                  # React Router configuration
  main.tsx                 # Entry point
  index.css                # Tailwind theme tokens and bundled local fonts
```

## Adding a Page or Component

1. Create a new file under `src/components/` or `src/pages/`.
2. Export a typed functional component.
3. For a page, register its `<Route>` inside `src/App.tsx`.
4. Add navigation links in `src/components/PublicHeader.tsx`, `src/components/AdminLayout.tsx`, or `src/components/UserLayout.tsx`.

## Managing Dependencies

- Add a package: `npm install <package-name>`
- Update a package: `npm install <package-name>@<version>`
- Remove a package: `npm uninstall <package-name>`

## Adding Static Images

Store every image inside `public/images/` using lowercase hyphenated filenames (for example `public/images/hero-office.svg`) and reference it with a root-relative URL (`/images/hero-office.svg`). Never use `../public` or external hotlinked URLs.

## Environment Variables

Copy `.env.example` to `.env` if you want to override optional client-safe `VITE_*` variables. Do not place private secrets or API keys in `VITE_*` variables.

## Deploying to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel using the default **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is already included to rewrite client-side React Router paths to `/index.html`.
