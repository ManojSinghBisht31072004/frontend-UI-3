# MockTest Pro

A modern online mock test preparation platform featuring Student, Teacher, and Administrator portals built with Vite, React, TypeScript, and Tailwind CSS.

> **Demo Environment Note**: This frontend application ships with realistic sample data stored locally in `localStorage` and a Demo Role Switcher so you can explore the Student, Teacher, and Administrator workflows immediately without configuring a database or payment gateway.

---

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+**

---

## Quick Start (Local Development)

```bash
npm install
npm run dev
```

The development server starts on **http://localhost:3000** (`--port=3000 --host=0.0.0.0`).

### Available Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start Vite dev server on port 3000 |
| `npm start` | Alias for `npm run dev` |
| `npm run build` | Type-check (`tsc --noEmit`) and build production bundle into `dist/` |
| `npm run preview` | Preview the production `dist/` build locally on port 3000 |
| `npm run lint` | Run TypeScript static type validation (`tsc --noEmit`) |

---

## Project Folder Structure

```text
├── public/
│   ├── favicon.svg
│   └── images/               # Root-relative static SVG diagrams & avatars (/images/*)
├── src/
│   ├── components/           # Reusable UI cards, charts, tabs, modals, workspace layout
│   ├── context/              # Centralized AppContext state & localStorage persistence
│   ├── data/                 # Structured sample curriculum, questions, tests, billing data
│   ├── pages/
│   │   ├── LandingPage.tsx   # Public conversion landing page with interactive preview
│   │   ├── student/          # Dashboard, Subject Explorer, History, Billing, Settings
│   │   ├── exam/             # Test Instructions, Live Timed Exam, Results & Explanations
│   │   ├── teacher/          # Teacher Overview, Question Bank, CSV Importer, Analytics
│   │   └── admin/            # Admin Overview, Dynamic Curriculum, Users, Plans, Audit Log
│   ├── types/                # Shared TypeScript interfaces
│   ├── utils/                # Exam shuffling/scoring & CSV parser/validator
│   ├── config.ts             # Brand copy, palette tokens, and configuration constants
│   ├── index.css             # Tailwind CSS entry & theme tokens
│   └── main.tsx              # Application bootstrap
├── vercel.json               # Client-side SPA routing rewrites for Vercel
├── vite.config.ts            # Vite config with @ alias mapped to ./src
└── package.json              # Pinned dependencies (including esbuild ^0.28.0)
```

---

## How to Customize & Extend

### Adding a New Page or Component
1. Create a new page in `src/pages/<role>/MyPage.tsx` wrapped in `<WorkspaceLayout>`.
2. Register the route inside `src/App.tsx`.
3. Add a navigation link in `ROLE_NAV_ITEMS` inside `src/components/WorkspaceLayout.tsx` (or add a horizontal sub-tab using `<WorkspaceTabs />`).

### Adding / Updating / Removing Dependencies
- Install a package: `npm install <package-name>`
- Remove a package: `npm uninstall <package-name>`
- Keep `esbuild: ^0.28.0` in `devDependencies` as pinned.

### Adding Images
1. Place static images inside `public/images/` using lowercase hyphenated filenames (e.g., `public/images/biology-diagram.svg`).
2. Reference them using root-relative URLs: `<img src="/images/biology-diagram.svg" alt="..." />`.

---

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in **Vercel**.
3. Keep the default Vite framework preset:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
4. `vercel.json` is already included so deep-linked React Router routes (e.g., `/student/practice`, `/teacher/questions`, `/admin/curriculum`) resolve cleanly on page refresh.

---

## Static Asset Checklist (`/public`)

- `/public/favicon.svg`
- `/public/images/brand-mark.svg`
- `/public/images/avatar-student.svg`
- `/public/images/avatar-teacher.svg`
- `/public/images/avatar-admin.svg`
- `/public/images/question-circuit.svg`
- `/public/images/question-optics.svg`
- `/public/images/question-cell.svg`
- `/public/images/question-parabola.svg`
- `/public/images/preview-cell-diagram.svg`

---

## Production Flask + PostgreSQL Blueprint Reference

When transitioning from this frontend prototype to a full-stack Python/Flask backend:
- **Blueprints**: `auth`, `student`, `teacher`, `admin`, `tests`, `questions`, `payments`, `reports`
- **Core SQLAlchemy Models**: `User`, `Role`, `Subject`, `Chapter`, `Topic`, `Question`, `AnswerOption`, `Test`, `TestAttempt`, `StudentAnswer`, `SubscriptionPlan`, `Purchase`, `WebhookEvent`, `AuditLog`
- **Security Posture**:
  - Argon2id/bcrypt password hashing, HttpOnly + Secure + SameSite session cookies, CSRF protection
  - Server-side RBAC decorators + student ownership checks + teacher subject-level scoping
  - Stripe Checkout in Test Mode with `Stripe-Signature` verification and idempotent `WebhookEvent` deduplication before granting entitlements
- **Recommended `pytest` Suite**: Auth & RBAC authorization tests, question & CSV validation tests, randomized scoring/timer tests, and signed Stripe webhook idempotency tests.
