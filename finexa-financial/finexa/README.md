# Finexa — Financial Operations Platform

A portable **Vite + React 18 + TypeScript + Tailwind CSS** interactive prototype for financial operations teams, including executive dashboards, multi-rail transaction management, payment & transfer workflows, customer profiles, RBAC governance, and a documented **Vue 3 + Pinia** production architecture blueprint.

## Prerequisites

- **Node.js 18+** (LTS recommended)
- **npm 9+**

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000` (with host `0.0.0.0` enabled).

### Additional Scripts

- `npm start` — Alias for `vite` dev server on port 3000
- `npm run build` — Runs `tsc && vite build` and outputs production assets to `/dist`
- `npm run preview` — Serves the production build locally on port 3000
- `npm run lint` — Runs TypeScript type-checking (`tsc --noEmit`)

## Project Structure

```text
public/
  favicon.svg                 # Application icon
  images/                     # Static SVG assets referenced via /images/...
src/
  config.ts                   # Centralized colors, env vars, and role descriptions
  main.tsx                    # React 18 entry mount
  App.tsx                     # React Router routes
  index.css                   # Tailwind CSS layers and tabular-nums utility
  components/
    charts/                   # Interactive SVG sparklines, volume chart, and donut
    layout/                   # Streamlined 5-item sidebar AppShell + mobile bottom bar
    transactions/             # Transaction detail side drawer
    ui/                       # Reusable Button, Modal, Pagination, SectionTabs, StatusBadge
  data/                       # Typed fictional datasets (mockFinanceData.ts)
  hooks/                      # Centralized state context (useFinexaStore.tsx)
  pages/                      # Screen modules (Landing, Auth, Overview, MoneyMovement, etc.)
  types/                      # Domain TypeScript interfaces
  utils/                      # Currency, number, and CSV export formatters
```

## How to Add a Page or Component

1. Create a reusable UI component in `src/components/ui/MyComponent.tsx`.
2. Create a page module in `src/pages/MyPage.tsx` and register its `<Route>` in `src/App.tsx`.
3. Add a navigation link in `src/components/layout/AppShell.tsx` or a horizontal tab inside an existing parent section via `<SectionTabs />`.

## Managing Dependencies

- **Add a package:** `npm install <package-name>`
- **Update a package:** `npm update <package-name>`
- **Remove a package:** `npm uninstall <package-name>`
- Note: `esbuild` (`^0.28.0`) is pinned explicitly under `devDependencies` in `package.json`.

## Adding Images & Static Assets

1. Place all images inside `public/images/` using lowercase hyphenated filenames (e.g., `public/images/partner-logo.svg`).
2. Reference assets in JSX using root-relative URLs: `<img src="/images/partner-logo.svg" alt="Partner" />`.
3. Never include `public/` or `./` in the `src` path.

## Environment Variables

Copy `.env.example` to `.env` if you want to override public client variables (`VITE_*` prefix only):

```bash
cp .env.example .env
```

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in **Vercel** using the default **Vite** framework preset (`npm run build`, output directory `dist`).
3. `vercel.json` is included so React Router client-side routes rewrite cleanly to `/index.html` on page refresh.
