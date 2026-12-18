# MedSync Health

A portable **Vite + React + TypeScript + Tailwind CSS** healthcare website, interactive patient portal, and API integration monitoring prototype.

> **Important Prototype & Compliance Notice:** This application is a frontend prototype using fictional sample data. It does **not** connect to live EHR systems, real OAuth 2.0 identity providers, or live Stripe billing, and it must not be used to store or transmit real Protected Health Information (PHI). Production deployment requires an independent security and HIPAA compliance review plus signed Business Associate Agreements (BAAs) with applicable vendors.

## Prerequisites

- **Node.js** 18+ (Node 20 LTS recommended)
- **npm** 9+

## Quick Start

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000` (`--host=0.0.0.0`).

## Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm run start` | Alias for `vite --port=3000 --host=0.0.0.0` |
| `npm run build` | Type-check with `tsc` and build production bundle to `dist/` |
| `npm run preview` | Preview production build locally on port 3000 |
| `npm run lint` | Run TypeScript type check (`tsc --noEmit`) |

## Project Structure

```text
public/
  favicon.svg           # Browser favicon
  images/               # Static SVG portraits, consultation visual, and diagrams
src/
  config.ts             # Centralized brand copy, routes, and theme tokens
  types/                # TypeScript interfaces for doctors, bookings, records, logs
  data/                 # Fictional sample clinical, billing, and API telemetry data
  context/              # Shared interactive state (bookings, payments, sync logs, auth role)
  components/           # Reusable UI components and layout shells
  pages/                # Route screens for Homepage, Patient Portal, Admin Console, Architecture
  App.tsx               # React Router route configuration
  main.tsx              # Entry point and bundled font imports
  index.css             # Tailwind CSS v4 entry and custom theme variables
```

## How to Customize

- **Add a page**: Create a new component in `src/pages/`, then register its `<Route>` in `src/App.tsx`.
- **Add a component**: Place reusable UI elements in `src/components/` and export typed props.
- **Update sample data or copy**: Edit `src/data/*.ts` or `src/config.ts`.
- **Add images**: Save lowercase, hyphenated assets in `public/images/` and reference them with root-relative paths such as `/images/doctor-sarah-lin.svg`.
- **Manage dependencies**: Use `npm install <package>` or `npm uninstall <package>`.

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel using the default **Vite** preset (`Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is included so client-side React Router routes rewrite cleanly to `/index.html`.
