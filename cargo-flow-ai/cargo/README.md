# CargoFlow AI — Intelligent Logistics Automation

A modern enterprise SaaS prototype demonstrating AI-powered logistics document processing, shipment visibility, workflow orchestration, and operations intelligence.

> **Demo Mode Notice:** This project ships with realistic sample logistics data and a simulated extraction/assistant engine persisted in `localStorage`. All service modules in `src/services/` are structured with clean interfaces so you can connect a real Python FastAPI OCR service, OpenAI API, n8n webhooks, PostgreSQL, or carrier APIs.

## Prerequisites

- **Node.js 18+** (Node 20 LTS recommended)
- **npm 9+**

## Quick Start

```bash
npm install
npm run dev
```

The app runs at `http://localhost:3000`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts Vite development server on `0.0.0.0:3000` |
| `npm start` | Alias for starting the development server |
| `npm run build` | Runs TypeScript check (`tsc`) and builds production assets into `dist/` |
| `npm run preview` | Previews the production build locally on port `3000` |
| `npm run lint` | Runs TypeScript type checking (`tsc --noEmit`) |

## Project Structure

```text
public/
  favicon.svg              # App favicon
  images/                  # Local SVG & static image assets
src/
  config.ts                # Brand config, palette tokens, and VITE_* env mappings
  types/                   # TypeScript interfaces for documents, shipments, workflows, logs
  data/                    # Realistic sample demo datasets
  services/                # Modular service layer (localStorage + API-ready boundaries)
  context/                 # App state & toast notification provider
  components/              # Reusable UI components & layout shell
  pages/                   # Screen components (Overview, Documents, Shipments, Automation, Workflows, Assistant, Activity, Settings)
```

## How to Extend

- **Add a new page:** Create a component in `src/pages/`, add its route in `src/App.tsx`, and register it in the navigation config inside `src/components/Layout.tsx`.
- **Add or update dependencies:** Run `npm install <package-name>` (or `npm uninstall <package-name>`).
- **Add images:** Place static image files in `public/images/` using lowercase hyphenated filenames and reference them with root-relative paths (`/images/your-file.svg`).
- **Connect real backends:** Replace the simulated implementations inside `src/services/` (`documentService.ts`, `assistantService.ts`, `workflowService.ts`, etc.) with `fetch` calls using variables from `.env.example`.

## Environment Variables

Copy `.env.example` to `.env.local` if connecting external backends:

- `VITE_PYTHON_OCR_API_URL` — Base URL for a FastAPI/OCR extraction backend
- `VITE_N8N_WEBHOOK_BASE_URL` — Base URL for n8n workflow webhooks
- `VITE_LOGISTICS_API_URL` — External carrier/TMS tracking API endpoint
- `VITE_APP_MODE` — `demo` or `production`

## Deploying to Vercel

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel using the **Vite** framework preset (`npm run build`, output directory `dist`).
3. `vercel.json` is already included with SPA fallback rewrites so direct route refreshes work seamlessly.
