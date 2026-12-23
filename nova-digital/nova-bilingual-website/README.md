# NOVA DIGITAL — Bilingual Business Website (EN / AR)

A modern, responsive corporate website prototype demonstrating seamless English (`LTR`) and Arabic (`RTL`) layout mirroring, native typography, bidirectional text isolation, and multilingual routing.

Built as a portable **Vite + React + TypeScript + Tailwind CSS** project ready for local editing and zero-config Vercel deployment.

> **Prototype Note:** All company details, contact addresses, and project examples are fictional demonstration content. No external APIs or credentials are required.

---

## Prerequisites

- **Node.js** 18 or newer (`node -v`)
- **npm** 9 or newer (`npm -v`)

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the development server on http://localhost:3000
npm run dev
```

Other available scripts:

```bash
npm start         # Alias for npm run dev (host 0.0.0.0, port 3000)
npm run build     # Type-check with tsc and build production bundle into /dist
npm run preview   # Serve the production /dist build locally on port 3000
npm run lint      # Run TypeScript type checking (tsc --noEmit)
```

---

## Environment Variables

Copy `.env.example` to `.env.local` if you want to customize the canonical site URL used in `hreflang` tags:

```env
VITE_SITE_URL="https://nova-digital.example.com"
```

All browser-accessible environment variables must start with `VITE_` and are read via `import.meta.env.VITE_*`.

---

## Project Structure

```text
public/
  favicon.svg
  images/
    logo-mark.svg
    logo-mark-light.svg
    hero-workspace.jpg
    about-team.jpg
    project-corporate-web.jpg
    project-business-app.jpg
    project-ecommerce.jpg
src/
  main.tsx              # Application entry point
  App.tsx               # Router and multilingual route structure (/en, /ar)
  index.css             # Local fonts, Tailwind theme tokens, RTL/LTR typography rules
  config.ts             # Centralized brand settings, asset paths, and contact details
  types/
    language.ts         # TypeScript types for translations, services, and projects
  data/
    translations.ts     # Complete English & Arabic dictionaries
    services.ts         # Service definitions and deliverables (EN/AR)
    projects.ts         # Sample project categories and details (EN/AR)
  hooks/
    useLanguage.tsx     # React Context syncing dir/lang, SEO metadata, and scroll position
  utils/
    seo.ts              # Dynamic document title, meta tags, OpenGraph, and hreflang updates
    validation.ts       # Localized contact form validation rules
  components/           # Reusable UI sections and helpers
  pages/                # One file per route screen
vercel.json             # SPA rewrite rule so nested React Router routes work on refresh
```

---

## How Bilingual RTL / LTR Switching Works

- Toggling **EN | العربية** updates `document.documentElement.lang` (`en` / `ar`) and `document.documentElement.dir` (`ltr` / `rtl`) immediately without reloading the page.
- Layouts rely on CSS logical properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`, `inset-inline-start`) so alignment, grids, navigation, forms, and footer columns mirror automatically.
- Directional arrow icons flip via `DirectionalArrow.tsx`, while non-directional icons (`Mail`, `Phone`, `MapPin`, social icons) remain upright.
- Mixed-language values (phone numbers, email addresses, English product names inside Arabic prose) use `<bdi dir="ltr">` and `dir="auto"` to prevent punctuation and numbers from shifting.
- Local fonts (**Plus Jakarta Sans** for English and **IBM Plex Sans Arabic** for Arabic) are bundled via `@fontsource` with zero CDN dependency.

---

## Adding a Page or Component

1. **Component:** Create `src/components/MyComponent.tsx` and read localized text from `useLanguage()`.
2. **Page:** Create `src/pages/MyPage.tsx`, add matching copy to `src/data/translations.ts`, and register the route in `src/App.tsx` under `/`, `/en`, and `/ar`.

---

## Managing Dependencies

```bash
npm install package-name          # Add a runtime package
npm install -D package-name       # Add a dev dependency
npm update package-name           # Update a package
npm uninstall package-name        # Remove a package
```

> Note: Keep `"esbuild": "^0.28.0"` explicitly pinned in `package.json` under `devDependencies`.

---

## Images & Static Assets Checklist

All images live in `/public` and are referenced using root-relative URLs (`/images/...`). Filenames are lowercase with hyphens for case-sensitive Vercel compatibility:

- `public/favicon.svg`
- `public/images/logo-mark.svg`
- `public/images/logo-mark-light.svg`
- `public/images/hero-workspace.jpg`
- `public/images/about-team.jpg`
- `public/images/project-corporate-web.jpg`
- `public/images/project-business-app.jpg`
- `public/images/project-ecommerce.jpg`

To add a new image, place it in `public/images/your-image-name.jpg` and reference it in code as `/images/your-image-name.jpg` (never include `public/` in the URL).

---

## Deploying to Vercel

1. Push this project to a Git repository (GitHub, GitLab, or Bitbucket).
2. Import the repository in **Vercel**.
3. Keep the default **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Optionally add `VITE_SITE_URL` under **Environment Variables** in Vercel Project Settings.
5. `vercel.json` is already included to rewrite all routes to `/index.html`, ensuring `/about`, `/services`, `/projects/...`, `/en/...`, and `/ar/...` work correctly on page refresh.
