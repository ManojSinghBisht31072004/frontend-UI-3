# CAEVULA — Florence & Milan

Quiet luxury fashion and leather goods e-commerce UI/UX prototype crafted with **Vite**, **React**, **TypeScript**, **React Router**, and **Tailwind CSS**.

## Prerequisites

- **Node.js 18+** (`node -v`)
- **npm 9+** (`npm -v`)

## Local Development

```bash
npm install
npm run dev
```

The development server starts on `http://localhost:3000`.

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite development server on port `3000` (`--host=0.0.0.0`) |
| `npm start` | Alias for `npm run dev` |
| `npm run build` | Type-check (`tsc --noEmit`) and build production assets to `dist/` |
| `npm run preview` | Preview the production `dist/` bundle locally on port `3000` |
| `npm run lint` | Run TypeScript type-checking without emitting files |

## Project Structure

```text
public/
  favicon.svg           # CAEVULA monogram favicon
  images/               # All static photography & SVG studio plates (/images/*)
src/
  config.ts             # Brand constants, palette, shipping rules, nav links
  index.css             # Tailwind CSS v4 theme tokens and editorial font setup
  main.tsx              # Application entry point
  App.tsx               # React Router configuration for all 17 screens
  types/index.ts        # Shared TypeScript interfaces
  utils/format.ts       # Currency, date, and order reference formatters
  context/
    StoreContext.tsx    # Persisted localStorage state (bag, wishlist, orders, addresses)
  data/
    products.ts         # Curated product catalog
    collections.ts      # Seasonal and archive collections
    lookbook.ts         # Editorial lookbook plates
    orders.ts           # Sample profile, saved addresses, and order history
    sizeGuide.ts        # Ready-to-wear, footwear, and belt measurements
  components/           # Reusable UI building blocks (Header, Footer, ProductCard, etc.)
  pages/                # All 17 CAEVULA storefront & client concierge screens
```

## How to Customize

- **Add a Page**: Create a component in `src/pages/` and register its `<Route />` inside `src/App.tsx`.
- **Add a Component**: Place small, focused UI components inside `src/components/` and import them via `@/src/components/...`.
- **Manage Dependencies**:
  - Install: `npm install <package>`
  - Update: `npm update <package>`
  - Remove: `npm uninstall <package>`
- **Add Images**: Save lowercase, hyphenated image files into `public/images/` (e.g. `public/images/tote-detail.png`) and reference them using root-relative URLs (`<img src="/images/tote-detail.png" />`).

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in **Vercel** using the default **Vite** framework preset (`npm run build`, output directory `dist`).
3. `vercel.json` is preconfigured with SPA rewrites so all React Router routes resolve cleanly on page refresh.
