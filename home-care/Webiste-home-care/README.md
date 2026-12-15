# GraceWell Home Care Website

A portable Vite + React 18 + TypeScript + Tailwind CSS website for **GraceWell Home Care**, serving Tulsa, Oklahoma and surrounding communities.

## Prerequisites

- **Node.js 18+** (Node 20 or 22 recommended)
- **npm 9+**

## Quick Start

1. Install dependencies:
   ```bash
   npm install
   ```
2. (Optional) Copy environment variables if you have verified contact details or a form endpoint:
   ```bash
   cp .env.example .env
   ```
3. Start the local development server on port `3000`:
   ```bash
   npm run dev
   ```
   (`npm start` also runs Vite on port `3000` with host `0.0.0.0`.)

## Available Scripts

- `npm run dev` — Starts Vite dev server at `http://localhost:3000`
- `npm start` — Alias for `vite`
- `npm run build` — Runs TypeScript type-checking (`tsc`) and builds production assets into `dist/`
- `npm run preview` — Serves the production `dist/` build locally on port `3000`
- `npm run lint` — Runs ESLint across all TypeScript and TSX files

## Folder Structure

- `public/` — Static assets served directly from `/` (favicon, `robots.txt`, `sitemap.xml`, and `public/images/`)
- `src/config.ts` — Centralized business name, Tulsa service area, and optional `VITE_*` contact/endpoint variables
- `src/data/` — Structured care services (`services.ts`) and homepage/company copy (`siteContent.ts`)
- `src/components/` — Reusable UI components (`Navbar`, `Footer`, `ServiceCard`, `AssessmentForm`, `ContactForm`, etc.)
- `src/pages/` — Full page views mapped in `src/App.tsx`
- `src/hooks/` — Document metadata (`useDocumentMeta.ts`) and route scroll behavior (`useScrollToTop.ts`)
- `src/utils/` — Form validation rules (`validation.ts`)
- `src/types/` — Shared TypeScript interfaces

## How to Customize

### Add a New Page
1. Create a new page file in `src/pages/YourPage.tsx`.
2. Add a `<Route path="/your-route" element={<YourPage />} />` entry inside `src/App.tsx`.
3. Add navigation links in `src/components/Navbar.tsx` or `src/components/Footer.tsx`, and update `public/sitemap.xml`.

### Add a New Component
1. Create `src/components/YourComponent.tsx` exporting a functional React component.
2. Import it using the `@/` alias (e.g., `import { YourComponent } from '@/components/YourComponent';`).

### Manage Dependencies
- Add a package: `npm install <package-name>`
- Update a package: `npm update <package-name>`
- Remove a package: `npm uninstall <package-name>`

### Add or Replace Images
1. Place lowercase, hyphenated image files inside `public/images/` (e.g., `public/images/hero-caregiver-senior.jpg`).
2. Reference them using root-relative URLs such as `/images/hero-caregiver-senior.jpg` (never include `public/` in the URL).
3. Update the matching `image` path in `src/data/services.ts` or page components (`HomePage.tsx`, `AboutPage.tsx`, `WhyGraceWellPage.tsx`).

## Connecting Forms & Verified Contact Info

Set these variables in `.env` (or Vercel Project Environment Variables):
- `VITE_BUSINESS_PHONE` — Verified business phone for click-to-call `tel:` links
- `VITE_BUSINESS_PHONE_DISPLAY` — Formatted display number (e.g. `(918) 555-0100`)
- `VITE_BUSINESS_EMAIL` — Verified contact email
- `VITE_BUSINESS_ADDRESS` — Verified Tulsa office address
- `VITE_FORM_ENDPOINT` — Backend or form-relay POST URL (e.g., Formspree or your API)

## Deploy to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in Vercel using the default **Vite** preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already configured with SPA rewrites so React Router paths work cleanly on refresh.
4. Add any `VITE_*` environment variables in Vercel Project Settings before deploying.
