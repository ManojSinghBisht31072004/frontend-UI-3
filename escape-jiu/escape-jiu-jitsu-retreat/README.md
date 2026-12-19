# Escape Jiu Jitsu Retreat Co.

A luxury editorial travel and lifestyle website for **Escape Jiu Jitsu Retreat Co.**, spotlighting the inaugural retreat at **Hotel Komune, Keramas, Bali, Indonesia — November 2027**.

## Prerequisites

- Node.js 18+
- npm 9+

## Local Development

```bash
npm install
npm run dev
```

The development server runs at `http://localhost:3000` (`--host=0.0.0.0`).

## Scripts

- `npm run dev` — Start the Vite development server on port 3000
- `npm run start` — Alias for starting the local development server
- `npm run build` — Compile the production bundle into `dist/`
- `npm run preview` — Preview the production build locally
- `npm run lint` — Run TypeScript type checking (`tsc --noEmit`)

## Project Structure

```text
public/
  favicon.svg                 Brand monogram favicon
  assets/aistudio/            Local photographic assets referenced via root-relative URLs
src/
  config/siteConfig.ts        Brand details, inaugural retreat metadata, and WeTravel config
  data/retreatData.ts         Destinations, four pillars, editable packages, inclusions, gallery
  data/programData.ts         Provisional 7-day itinerary, host placeholders, FAQ entries
  hooks/useReveal.ts          Scroll-reveal hook honoring prefers-reduced-motion
  components/                 Reusable editorial UI modules (Navbar, Footer, FaqAccordion, etc.)
  pages/                      Dedicated route views (Home, Bali Retreat, Experience, Packages,
                              Itinerary, Hosts, FAQ, Waitlist, Booking, Contact, Legal)
  types/retreat.ts            Shared TypeScript interfaces
```

## Connecting WeTravel Checkout

1. Publish your official Bali November 2027 trip on WeTravel.
2. Add your live trip URL to `VITE_WETRAVEL_BOOKING_URL` in `.env` (or `siteConfig.wetravel.bookingUrl` inside `src/config/siteConfig.ts`).
3. Set `siteConfig.wetravel.isLiveConnected = true` to enable the external checkout link in `src/components/WeTravelBookingWidget.tsx`, or insert your official WeTravel embed snippet into `#wetravel-booking-embed`.

## Editing Retreat Content

- **Packages & Pricing Placeholders**: Edit `packageOptions` in `src/data/retreatData.ts`.
- **Itinerary Schedule**: Edit `itineraryDays` in `src/data/programData.ts`.
- **Hosts & Instructors**: Replace placeholder profiles in `hostProfiles` (`src/data/programData.ts`).
- **FAQs**: Edit `faqItems` in `src/data/programData.ts`.
- **Adding Future Destinations**: Append new destinations to `destinations` in `src/data/retreatData.ts`.

## Deploying to Vercel

`vercel.json` is preconfigured with SPA rewrites so all React Router paths resolve correctly on refresh. Deploy using default Vite settings:

- Build Command: `npm run build`
- Output Directory: `dist`

## Asset Checklist

Local images referenced by the application:
- `/public/assets/aistudio/image_e89e7137.png` — Oceanfront pool & Keramas surf break (Hero, Explore, Gallery)
- `/public/assets/aistudio/image_0112f695.png` — Sunset oceanfront infinity pool & palms (Bali Retreat, Connect, Ultimate package, Final CTA)
- `/public/assets/aistudio/image_5bab20db.png` — Minimalist luxury suite with arched windows (Recover, Premium package, Gallery)
- `/public/assets/aistudio/image_bde1a45c.png` — Sunlit Jiu-Jitsu training round (Introduction, Train pillar, Gallery)
- `/public/favicon.svg` — Minimalist monogram favicon
