# EduDev Live — Live Tutoring & Interactive LMS Platform

EduDev Live is a modern, responsive EdTech web application featuring a pastel startup homepage, an interactive live classroom preview, curriculum tracks, and three synchronized LMS portals (**Student**, **Parent Tracker**, and **Tutor / Admin**).

> **Prototype Simulation Note:** YouTube IFrame live playback, Stripe Checkout & billing invoices, user authentication, and PDF workbook file storage are simulated locally using React state and browser `localStorage` so the entire LMS works immediately offline or on Vercel without external API keys.

## Prerequisites

- **Node.js 18+** (Node 20 LTS or 22 LTS recommended)
- **npm 9+**

## Install & Run Locally

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000` (with `--host=0.0.0.0` enabled).

### Additional Scripts

- `npm start` — Alias for `vite --port=3000 --host=0.0.0.0`
- `npm run build` — Runs `tsc && vite build` and outputs production files to `dist/`
- `npm run preview` — Previews the production build locally on port `3000`
- `npm run lint` — Runs TypeScript type checking (`tsc --noEmit`)

## Project Structure

```text
public/
  favicon.svg                 # App favicon
  images/                     # Local SVG illustrations, avatars, and store badges
src/
  components/                 # Reusable UI modules (Header, LivePreviewCard, PortalLayout, QuizRunner, Modals)
  data/                       # Typed mock datasets (courses.ts, lmsData.ts)
  hooks/                      # Shared localStorage-persisted state (useAppState.tsx)
  pages/                      # Route screens (HomePage, CourseDetailPage, StudentPortalPage, ParentPortalPage, TutorPortalPage)
  types/                      # Shared TypeScript interfaces (lms.ts)
  utils/                      # Client-side file download helpers
  config.ts                   # Centralized copy & environment config
  index.css                   # Tailwind CSS v4 import & pastel mesh background
  App.tsx                     # React Router routes & global modals
  main.tsx                    # React entry point
vercel.json                   # SPA rewrite rule so direct route refreshes work on Vercel
```

## How to Customize

- **Add a Page:** Create a new component in `src/pages/`, import it in `src/App.tsx`, and add a `<Route path="/your-route" element={<YourPage />} />`.
- **Add a Component:** Create a single-responsibility file inside `src/components/` and import it using `@/components/...`.
- **Add / Update / Remove Dependencies:**
  - Install: `npm install <package-name>`
  - Update: `npm update <package-name>`
  - Remove: `npm uninstall <package-name>`
- **Add Images:** Place lowercase, hyphenated image files inside `public/images/` (for example `public/images/course-cover.svg`) and reference them with root-relative paths (`<img src="/images/course-cover.svg" alt="..." />`).

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel** using the default **Vite** framework preset (`npm run build`, output directory `dist`).
3. `vercel.json` is already included so refreshing `/student`, `/parent`, `/tutor`, or `/courses/:slug` routes rewrites cleanly to `/index.html`.
