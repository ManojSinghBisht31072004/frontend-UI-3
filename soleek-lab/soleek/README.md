# Soleek Lab — Company Website

A portable Vite + React 18 + TypeScript + Tailwind CSS application for **Soleek Lab**, built with React Router, Lucide React icons, and self-hosted `@fontsource` typography.

---

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+** (bundled with Node.js)

---

## Quick Start

Install dependencies and launch the local development server on port `3000`:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

---

## Available Scripts

| Command           | Description                                                |
| ----------------- | ---------------------------------------------------------- |
| `npm run dev`     | Start Vite dev server on `0.0.0.0:3000`                    |
| `npm start`       | Alias for `vite --port 3000 --host 0.0.0.0`                |
| `npm run build`   | Type-check (`tsc`) and build production bundle into `dist` |
| `npm run preview` | Preview the production `dist/` build locally on port `3000`|
| `npm run lint`    | Run TypeScript compiler checks (`tsc --noEmit`)            |

---

## Project Structure

```text
├── public/
│   ├── favicon.svg              # Browser tab icon
│   └── images/                  # Static images served at /images/*
│       ├── hero-studio.png
│       ├── work-operations.png
│       ├── work-cloud.png
│       ├── work-mobile.png
│       └── about-detail.png
├── src/
│   ├── components/              # Reusable UI components (Navbar, Footer, Cards, Forms)
│   ├── data/                    # Structured data modules (services, case studies, company)
│   ├── hooks/                   # Custom React hooks (scroll reveal, parallax, document title)
│   ├── pages/                   # Route-level page components
│   ├── types/                   # Shared TypeScript interfaces
│   ├── utils/                   # Validation and helper functions
│   ├── config.ts                # Brand copy, editable placeholders, and asset paths
│   ├── index.css                # CSS variables, typography rules, and animations
│   ├── App.tsx                  # Route definitions and layout shell
│   └── main.tsx                 # React 18 entry point and @fontsource imports
├── .env.example                 # Example environment variables (VITE_*)
├── index.html                   # HTML root document
├── package.json                 # Dependencies and scripts (includes esbuild ^0.28.0)
├── tailwind.config.js           # Tailwind theme tokens
├── postcss.config.js            # PostCSS configuration
├── tsconfig.json                # TypeScript config (@/* alias -> src/*)
├── tsconfig.node.json           # TypeScript config for Vite config
├── vercel.json                  # SPA rewrite rules for React Router
└── vite.config.ts               # Vite configuration
```

---

## Customizing Content & Theme

- **Brand text, contact placeholders, and partner logo slots**: Edit `src/config.ts`.
- **Theme colors & typography**: Update CSS variables in `src/index.css` and token mappings in `tailwind.config.js`.
- **Services & Case Studies**: Edit `src/data/services.ts` and `src/data/caseStudies.ts`.

---

## Adding a New Component or Page

1. **Add a component**: Create `src/components/MyComponent.tsx` and import it using `@/components/MyComponent`.
2. **Add a page**:
   - Create `src/pages/MyPage.tsx`.
   - Register a `<Route path="/my-page" element={<MyPage />} />` in `src/App.tsx`.
   - Add navigation links in `src/components/Navbar.tsx` or `src/components/Footer.tsx`.

---

## Managing Dependencies

- **Add a package**:
  ```bash
  npm install <package-name>
  ```
- **Update a package**:
  ```bash
  npm update <package-name>
  ```
- **Remove a package**:
  ```bash
  npm uninstall <package-name>
  ```

> Keep `esbuild: ^0.28.0` in `devDependencies` inside `package.json`.

---

## Adding Images & Static Assets

1. Place image files inside `public/images/` using **lowercase hyphenated names** (for example, `public/images/team-photo.png`).
2. Reference them using root-relative URLs in JSX or `src/config.ts`:
   ```tsx
   <img src="/images/team-photo.png" alt="Description" />
   ```
   Never prefix paths with `./`, `../`, or `/public/`.

---

## Environment Variables

Copy `.env.example` to `.env` if you want to customize runtime variables:

```bash
cp .env.example .env
```

All client-side variables must be prefixed with `VITE_` and read via `import.meta.env.VITE_*`.
- `VITE_CONTACT_API_URL`: Optional webhook or API endpoint for the contact form (`src/components/ContactForm.tsx`).
- `VITE_SITE_URL`: Public URL for canonical metadata.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel**.
3. Keep the default **Vite** preset settings:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. `vercel.json` is included so client-side React Router routes (e.g., `/services/web-development`, `/contact`) rewrite cleanly to `/index.html` on direct load or page refresh.
