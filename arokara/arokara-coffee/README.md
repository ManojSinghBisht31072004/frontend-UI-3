# Arokara Coffee — Website Prototype

A responsive frontend website prototype for **Arokara Coffee**, a green coffee bean processing and export business based in Kainantu, Eastern Highlands, Papua New Guinea.

## Prerequisites

- **Node.js 18+** (or newer LTS)
- **npm** (included with Node.js)

## Getting Started

```bash
# Install dependencies
npm install

# Start the development server on http://localhost:3000
npm run dev
```

Additional scripts:

```bash
# Alias for dev server
npm start

# Type-check and build for production into /dist
npm run build

# Preview the production build locally
npm run preview

# Run TypeScript check
npm run lint
```

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Site favicon
│   └── images/                  # Local photography assets served from /images/*
├── src/
│   ├── components/              # Reusable UI components (header, footer, map, cards, form)
│   ├── data/                    # Editable business copy, specifications, and site config
│   ├── pages/                   # Route screens (Home, About, Our Coffee, Processing, Export, Contact)
│   ├── types/                   # Shared TypeScript interfaces
│   ├── App.tsx                  # React Router configuration and page shell
│   ├── index.css                # Tailwind CSS v4 theme tokens and base styles
│   └── main.tsx                 # Application entry point
├── index.html                   # HTML entry point
├── vercel.json                  # SPA route rewrite config for Vercel
└── vite.config.ts               # Vite configuration
```

## Editing Business Information

All placeholder contact details, coffee specifications, processing notes, export documentation placeholders, and copy live inside `src/data/` and `src/config.ts`. Replace bracketed placeholders (for example `[Insert business email]`) with confirmed company details before publishing.

> **Prototype Note:** The international buyer enquiry form validates inputs and displays a confirmation summary entirely in the browser. It does **not** transmit enquiries to a live email server or CRM.

## Image Assets

All imagery is stored locally inside `public/images/` and referenced with root-relative paths (`/images/<filename>`):

- `public/images/hero-highlands-kainantu.jpg`
- `public/images/editorial-cherry-harvest.jpg`
- `public/images/processing-wet-mill.jpg`
- `public/images/green-coffee-beans.jpg`
- `public/images/jute-export-sacks.jpg`
- `public/images/eastern-highlands-valley.jpg`
- `public/images/png-origin-map.jpg`

To replace an image, swap the file using the exact lowercase hyphenated filename (Vercel is case-sensitive).

## Deploying to Vercel

1. Push this project to a Git repository or import it directly in Vercel.
2. Keep the default Vite settings:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included so client-side routes work on page refresh.
