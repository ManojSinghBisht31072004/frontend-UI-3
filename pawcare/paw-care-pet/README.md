# PAWCARE — Pet Care & Veterinary Website Prototype

A portable Vite + React + TypeScript + Tailwind CSS web application for **PAWCARE**, featuring a warm, editorial public veterinary website connected to a frontend-only clinic administration dashboard via shared `localStorage` state.

> **Demo Notice:** This is a frontend prototype. All appointment requests, team updates, service edits, and contact messages are stored locally in your browser (`localStorage`). No production database or real email/SMS notifications are connected.

---

## Prerequisites

- **Node.js 18+** (Node 20 or 22 recommended)
- **npm 9+**

---

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser. The Vite dev server runs on port **3000** with host enabled (`0.0.0.0`).

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Vite dev server on port 3000 |
| `npm start` | Alias for `npm run dev` |
| `npm run build` | Type-check (`tsc`) and build production output into `/dist` |
| `npm run preview` | Preview the production build locally on port 3000 |
| `npm run lint` | Run TypeScript type checking (`tsc --noEmit`) |

---

## Project Structure

```text
public/
  favicon.svg                 # Site favicon
  images/                     # All static images & SVG assets (root-relative /images/...)
src/
  main.tsx                    # App entry point
  App.tsx                     # React Router routes and shared layouts
  index.css                   # Tailwind v4 import, @theme palette & typography tokens
  config.ts                   # Centralized brand name, navigation links, time slots, storage key
  types/
    index.ts                  # Shared TypeScript interfaces
  data/
    services.ts               # Default services catalog
    vets.ts                   # Fictional sample veterinarian profiles
    appointments.ts           # Realistic demo appointment requests
    content.ts                # Default homepage copy, placeholder testimonials, FAQs
  utils/
    storage.ts                # Safe localStorage helpers
    format.ts                 # Date formatting, validation, CSV export helpers
  hooks/
    usePawcareStore.tsx       # Shared React Context + localStorage state store
  components/
    PawcareLogo.tsx           # Brand mark and wordmark
    Navbar.tsx                # Sticky 3-zone header + mobile drawer
    Footer.tsx                # Footer with contact details, map preview, Admin Demo link
    ServiceCard.tsx           # Service listing card
    VetCard.tsx               # Veterinarian card
    VetProfileModal.tsx       # Detailed veterinarian profile modal
    AppointmentForm.tsx       # Validated booking request form & confirmation screen
    FaqAccordion.tsx          # Interactive FAQ accordion
    ImageFrame.tsx            # Resilient image frame with fallback
    SectionHeading.tsx        # Shared display heading block
    AdminLayout.tsx           # Streamlined 5-item sidebar + horizontal tabs layout
    StatusBadge.tsx           # Accessible status label
    Toast.tsx                 # Non-intrusive notification banner
    admin/                    # Admin panel views (Overview, Appointments, Care & Team, Content, Settings)
  pages/
    HomePage.tsx              # Primary landing page
    AboutPage.tsx             # Clinic story & philosophy
    ServicesPage.tsx          # Filterable services catalog
    ServiceDetailPage.tsx     # Full service detail view
    VetsPage.tsx              # Full veterinary team page
    ContactPage.tsx           # Location, hours, map placeholder, contact form
    BookAppointmentPage.tsx   # Dedicated appointment request page
    AdminDashboardPage.tsx    # Clinic administration dashboard
vercel.json                   # SPA rewrite rule for React Router on Vercel
tailwind.config.js            # Portable Tailwind theme reference
postcss.config.js             # PostCSS config
tsconfig.node.json            # Vite config TypeScript settings
.env.example                  # Optional Vite environment variables
```

---

## How to Customize

### Adding or Editing a Page
1. Create a file inside `src/pages/`, e.g. `src/pages/WellnessGuidePage.tsx`.
2. Register its `<Route>` in `src/App.tsx`.
3. If it belongs in the header or footer navigation, add it to `BRAND_CONFIG.navLinks` in `src/config.ts`.

### Adding or Editing a Component
Create a small, focused `.tsx` file under `src/components/` and import it using the `@/` alias (e.g. `import { MyCard } from '@/components/MyCard'`).

### Adding, Updating, or Removing Dependencies
```bash
npm install <package-name>
npm install -D <dev-package-name>
npm uninstall <package-name>
```
> **Note:** `esbuild` is explicitly pinned to `^0.28.0` under `devDependencies` in `package.json`.

### Replacing Images & Static Assets
All images live in `public/images/` and are referenced with root-relative paths (`/images/...`), never relative filesystem paths or `public/` prefixes. Use lowercase filenames with hyphens.

| Path | Usage |
| --- | --- |
| `public/favicon.svg` | Browser tab icon |
| `public/images/hero-vet-dog.png` | Hero photo, Veterinary Consultation card |
| `public/images/vet-cat-checkup.png` | Preventive Healthcare card, About page, testimonial avatar |
| `public/images/pet-grooming.png` | Pet Grooming card, About page, testimonial avatar |
| `public/images/intro-dog-cat.png` | Introduction section, Pet Wellness card, testimonial avatar |
| `public/images/service-vaccination.jpg` | Vaccination Services photo |
| `public/images/service-dental.jpg` | Dental Care photo |
| `public/images/vet-sarah-jenkins.jpg` | Dr. Sarah Jenkins portrait |
| `public/images/vet-marcus-vance.jpg` | Dr. Marcus Vance portrait |
| `public/images/vet-elena-rostova.jpg` | Dr. Elena Rostova portrait |
| `public/images/vet-kenji-tanaka.jpg` | Dr. Kenji Tanaka portrait |
| `public/images/clinic-map.svg` | Illustrative clinic location map placeholder |

### Environment Variables
Copy `.env.example` to `.env.local` if you want to override optional public variables. Every client-side variable must start with `VITE_`.

---

## Deploying to Vercel

1. Push the repository to GitHub (or import the folder via Vercel CLI).
2. In Vercel, keep the default **Vite** framework preset:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. `vercel.json` is already included so refreshing deep links like `/services/pet-grooming` or `/admin` works seamlessly.
4. Deploy.

---

## Connected Demo Workflow

1. Browse **Home**, **Services**, and **Our Vets**.
2. Click **Book an Appointment** (or click through from any service or vet profile to pre-fill the form).
3. Submit an appointment request and view the confirmation screen.
4. Click **View in Admin Demo** (or **Admin Demo** in the footer) to inspect, filter, approve, complete, or annotate your request inside the dashboard.
5. Edit services, team profiles, homepage copy, or clinic contact details inside the dashboard and navigate back to `/` to see live updates.
