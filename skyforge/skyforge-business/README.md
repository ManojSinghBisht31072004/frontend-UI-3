# SKYFORGE — Corporate Website Prototype

A modern, responsive corporate website built with React, TypeScript, Vite, Tailwind CSS, React Router, Framer Motion, and Lucide React.

> **Important:** All company details, service descriptions, contact placeholders, and demonstration projects are editable sample content. Replace placeholder text inside `src/config.ts` and `src/data/siteData.ts` before publishing.

## Prerequisites

- Node.js 18+
- npm 9+

## Install & Run Locally

```bash
npm install
npm run dev
```

The development server runs on `http://localhost:3000` (with host `0.0.0.0` enabled).

Other available scripts:

```bash
npm start      # Runs Vite dev server on port 3000
npm run lint   # Runs TypeScript type-checking (tsc --noEmit)
npm run build  # Type-checks and builds production assets to dist/
npm run preview # Serves the production dist/ build locally
```

## Project Structure

```text
public/
  favicon.svg                 # SKYFORGE geometric cube favicon
  images/
    hero-cube.jpg             # Hero 3D geometric metallic cube visual
    about-team.jpg            # About section team collaboration photo
    project-systems.jpg       # Demonstration project 1 image
    project-collaboration.jpg # Demonstration project 2 image
    project-engineering.jpg   # Demonstration project 3 image
src/
  config.ts                   # Brand name, contact placeholders, colors, image paths
  types/index.ts              # Shared TypeScript interfaces
  data/siteData.ts            # Navigation, hero, about, services, approach, demo projects
  components/                 # Reusable UI components, modals, forms, motion primitives
  pages/                      # HomePage, AboutPage, ServicesPage, ApproachPage, ContactPage
  App.tsx                     # Router and persistent layout shell
  main.tsx                    # React entry point
  index.css                   # Tailwind CSS v4 theme and bundled @fontsource fonts
vercel.json                   # SPA fallback rewrites for React Router on Vercel
```

## Editing Content & Assets

- **Brand details & contact info:** Edit `src/config.ts`.
- **Services, principles, approach steps, demo projects:** Edit `src/data/siteData.ts`.
- **Adding or replacing images:** Place lowercase, hyphenated image files inside `public/images/` and reference them with root-relative paths such as `/images/my-image.jpg`.
- **Adding a page:** Create a file inside `src/pages/`, register its route inside `src/App.tsx`, and add it to `NAV_LINKS` inside `src/data/siteData.ts`.
- **Managing dependencies:** Use `npm install <package>` or `npm uninstall <package>`. Keep `esbuild: ^0.28.0` in `devDependencies`.

## Deploying to Vercel

1. Push the project repository to GitHub, GitLab, or Bitbucket.
2. Import the repository into Vercel using the default **Vite** framework preset.
3. Build command: `npm run build` · Output directory: `dist`.
4. `vercel.json` is included so deep links like `/about`, `/services`, `/approach`, and `/contact` resolve properly on refresh.

## Static Asset Checklist

All referenced assets already exist inside `public/`:

- `public/favicon.svg`
- `public/images/hero-cube.jpg`
- `public/images/about-team.jpg`
- `public/images/project-systems.jpg`
- `public/images/project-collaboration.jpg`
- `public/images/project-engineering.jpg`
