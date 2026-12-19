# 4th Watch Productions

A portable **Vite + React 18 + TypeScript + Tailwind CSS** website prototype for **4th Watch Productions**, structured cleanly for effortless local editing, Vercel deployment, and future migration to **WordPress** custom post types.

## Prerequisites

- **Node.js 18+** (Node 20 or 22 recommended)
- **npm 9+**

## Install & Run Locally

```bash
npm install
npm run dev
```

The development server starts at `http://localhost:3000` (with `--host 0.0.0.0` enabled).

### Additional Scripts

```bash
npm start      # Same as npm run dev (port 3000)
npm run build  # Type-checks with tsc and builds production output into /dist
npm run preview # Previews the production build locally on port 3000
npm run lint   # Runs TypeScript type checking (tsc --noEmit)
```

## Environment Variables

Copy `.env.example` to `.env` if you want to customize public runtime variables (all client variables must begin with `VITE_`):

- `VITE_SITE_URL` — Canonical public site URL
- `VITE_WP_API_URL` — Optional WordPress REST API endpoint for future headless CMS hookup
- `VITE_CONTACT_EMAIL` — Contact address shown in the footer and inquiry confirmation

## Project Folder Structure

```
public/
  favicon.svg
  images/                # All local static images & SVG plates (lowercase-hyphen names)
src/
  main.tsx               # App entry point (loads local @fontsource fonts)
  App.tsx                # React Router routes and persistent Header/Footer shell
  config.ts              # Centralized brand name, nav items, categories, and env reads
  index.css              # Tailwind layers, editorial scrims, and reduced-motion rules
  components/            # Small, single-purpose reusable UI components
  pages/                 # One file per route/screen
  data/                  # Editable mock content structured for WordPress CPT migration
  hooks/                 # Shared React hooks (title, scroll state, reveal observer)
  types/                 # Shared TypeScript interfaces
  utils/                 # Pure helpers (safe Vimeo/YouTube/MP4 embed parser)
```

## How to Customize Content

### Edit Text, Branding, or Colors
- **Colors & Fonts**: Edit `tailwind.config.js` (`obsidian`, `charcoal`, `ivory`, `paper`, `muted`, `bronze`).
- **Site Copy & Headlines**: Edit `src/data/siteContent.ts` and `src/config.ts`.
- **Projects, People, Collaborators, BTS**: Edit the files inside `src/data/`.

### Add a New Page or Component
1. Create a component in `src/components/MyComponent.tsx` or a screen in `src/pages/MyPage.tsx`.
2. Register the new route in `src/App.tsx` inside `<Routes>`.
3. Optionally add a link inside `APP_CONFIG.navItems` in `src/config.ts`.

### Add, Update, or Remove Dependencies
```bash
npm install package-name@exact-version
npm uninstall package-name
```
Keep `esbuild: ^0.28.0` in `devDependencies` inside `package.json`.

### Replace Images & Static Assets
Every image is referenced with a root-relative URL (`/images/filename.ext`) pointing to `public/images/`. To replace any placeholder plate with real photography, overwrite the matching file inside `public/images/` (or update the filename inside `src/data/*.ts`, keeping **lowercase hyphenated names** with no spaces because Vercel is case-sensitive).

### Image Asset Checklist (`/public/images/`)
- `/public/favicon.svg`
- `/public/images/hero-production-still.png`
- `/public/images/portrait-cinematographer.png`
- `/public/images/intro-studio-still.jpg`
- `/public/images/about-production-room.jpg`
- `/public/images/project-harbor-light.jpg`
- `/public/images/project-silent-glass.jpg`
- `/public/images/project-northern-wire.jpg`
- `/public/images/project-velvet-hour.jpg`
- `/public/images/project-iron-and-linen.svg`
- `/public/images/project-after-the-rain.svg`
- `/public/images/portrait-placeholder-1.svg`
- `/public/images/portrait-placeholder-2.svg`
- `/public/images/portrait-placeholder-3.svg`
- `/public/images/portrait-placeholder-4.svg`
- `/public/images/portrait-placeholder-5.svg`

## Deploying to Vercel

This repository is pre-configured with standard Vite defaults and `vercel.json` SPA rewrites so React Router routes (`/work`, `/work/:slug`, `/people/:slug`, `/cms-structure`) work on direct refresh.

1. Push the project folder to a Git repository (GitHub, GitLab, or Bitbucket).
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the default Vite settings:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. Add any optional `VITE_*` variables in Vercel Project Settings → Environment Variables.
5. Deploy.
