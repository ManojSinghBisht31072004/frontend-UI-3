# Veloce Mobile Detail

A conversion-focused, luxury mobile car detailing website built as a clean, portable Vite + React + TypeScript + Tailwind CSS project ready for local development and one-click Vercel deployment.

## Prerequisites

- **Node.js 18+** (LTS recommended)
- **npm 9+** (bundled with Node.js)

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

The development server starts on **http://localhost:3000** (`host: 0.0.0.0`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start Vite development server on port 3000 |
| `npm start` | Alias for `vite --port=3000 --host=0.0.0.0` |
| `npm run build` | Type-check with `tsc` and generate production bundle in `dist/` |
| `npm run preview` | Preview the production `dist/` build locally on port 3000 |
| `npm run lint` | Run TypeScript static verification (`tsc --noEmit`) |

## Project Structure

```text
├── public/
│   ├── favicon.svg               # Browser icon
│   └── images/                   # All static photography & SVG logo (root-relative /images/...)
├── src/
│   ├── components/               # Small, reusable UI sections & widgets
│   ├── data/                     # Editable business data (services, pricing, FAQ, gallery, reviews)
│   ├── hooks/                    # Custom React hooks
│   ├── pages/                    # Route screens (Home, Services, Pricing, About, Contact, Book)
│   ├── types/                    # Shared TypeScript interfaces
│   ├── utils/                    # Validation & formatting helpers
│   ├── config.ts                 # Centralized brand name, phone, email, hours & disclaimers
│   ├── App.tsx                   # React Router layout & routes
│   ├── index.css                 # Tailwind CSS import & design tokens
│   └── main.tsx                  # React entry point
├── index.html                    # Root HTML with metadata & Google Fonts
├── vercel.json                   # SPA rewrite rule so direct route refreshes work on Vercel
├── vite.config.ts                # Vite configuration (@ -> ./src, port 3000, host 0.0.0.0)
└── .env.example                  # Documented optional VITE_ environment variables
```

## Customizing Content & Pricing

1. **Brand, Contact Info & Hours**: Edit `src/config.ts`.
2. **Services & Sample Starting Prices**: Edit `src/data/services.ts`.
3. **Pricing Packages & Vehicle Size Surcharges**: Edit `src/data/pricing.ts`.
4. **Customer Testimonials**: Replace the clearly labeled placeholder entries in `src/data/testimonials.ts` with verified client reviews.
5. **FAQ & Process Steps**: Edit `src/data/faq.ts` and `src/data/highlights.ts`.

## Adding a New Page or Component

1. Create a reusable component in `src/components/MySection.tsx`.
2. Create a page component in `src/pages/MyPage.tsx`.
3. Register the route inside `src/App.tsx`:
   ```tsx
   <Route path="/my-page" element={<MyPage />} />
   ```
4. Add a link to the route in `src/components/Navbar.tsx` or `src/components/Footer.tsx`.

## Managing Dependencies

- **Add a package**: `npm install <package-name>`
- **Add a dev package**: `npm install -D <package-name>`
- **Update packages**: `npm update`
- **Remove a package**: `npm uninstall <package-name>`

> Note: `esbuild` is pinned to `^0.28.0` in `devDependencies` as required.

## Adding or Replacing Images

1. Place all image files inside `public/images/` using lowercase hyphenated filenames (e.g., `public/images/porsche-ceramic.jpg`).
2. Reference images using root-relative URLs (never `./images/...` or `/public/images/...`):
   ```tsx
   <img src="/images/porsche-ceramic.jpg" alt="Ceramic coated coupe" />
   ```
3. Ensure exact filename capitalization matches your code—Vercel hosting is case-sensitive.

### Included Image Assets (`public/images/`)

- `/favicon.svg`
- `/images/logo.svg`
- `/images/hero-bmw-driveway.png`
- `/images/bmw-hero-splash.jpg`
- `/images/bmw-exterior-front.jpg`
- `/images/bmw-interior-cabin.jpg`
- `/images/bmw-full-detail.jpg`
- `/images/bmw-wheel-maintenance.jpg`
- `/images/bmw-cta-night.jpg`
- `/images/service-paint-correction.png`
- `/images/service-ceramic.png`

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket (or import the extracted ZIP with Vercel CLI: `npx vercel`).
2. In Vercel project settings, keep the default Vite preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add optional `VITE_*` environment variables from `.env.example` in **Settings → Environment Variables**.
4. `vercel.json` is pre-configured with SPA rewrites so refreshing `/services`, `/pricing`, `/book`, etc. works cleanly.
5. **Booking Backend Note**: The booking and contact forms validate inputs and generate instant confirmation summaries on the frontend. To send live SMS/email notifications or sync appointments to Google Calendar, connect a backend webhook or scheduling API via `VITE_BOOKING_API_URL`.
