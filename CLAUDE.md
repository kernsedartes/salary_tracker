# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

### Frontend (`/frontend`)
```bash
npm run dev       # Start Vite dev server (http://localhost:5173)
npm run build     # Type-check + build production bundle
npm run lint      # ESLint check
npm run preview   # Preview production build
```

### Backend (`/backend`)
```bash
npm run dev       # tsx watch mode (http://localhost:3001)
npm run build     # Compile TypeScript to dist/
npm run start     # Run compiled production server
```

Both servers must run simultaneously for the app to work.

## Architecture

This is a full-stack expense tracker with a React SPA frontend and a Node/Express backend backed by PostgreSQL.

### Frontend (`/frontend/src`)

**State management — Redux Toolkit** with three slices:
- `expensesSlice` — async thunks (`fetchExpenses`, `addExpense`, `deleteExpense`) that call the API; holds the expense list + loading/error states
- `settingsSlice` — currency (`EUR/USD/RUB`) and theme (`dark/light`); persisted to `localStorage` via `store.subscribe()`
- `uiSlice` — modal open/close state (`showForm`)

**Routing — React Router v7** (`BrowserRouter`): `/`, `/expenses`, `/statistics`, `/settings`

**Styling — SCSS Modules + CSS custom properties**
- Theme switching works by setting `document.documentElement.dataset.theme` to `"dark"` or `"light"`
- Global CSS variables are defined in `index.scss`; SCSS variables/mixins live in `styles/_variables.scss` and `styles/_mixins.scss`
- Responsive breakpoints: `$bp-tablet: 1024px`, `$bp-mobile: 768px`
- `Sidebar` is shown on desktop; `BottomNav` is shown on tablet/mobile

**API layer** — thin fetch wrapper in `api/expenses.ts` targeting `http://localhost:3001/api/expenses`

### Backend (`/backend/src`)

- `index.ts` — Express 5 server, CORS allowed for `http://localhost:5173`, creates the `expenses` table on startup if it doesn't exist
- `db.ts` — `pg.Pool` connection, reads `DATABASE_URL` from `.env`
- `routes/expenses.ts` — three endpoints:
  - `GET /api/expenses` — all expenses ordered by `created_at DESC`
  - `POST /api/expenses` — create expense
  - `DELETE /api/expenses/:id` — delete expense

### Types (`/frontend/src/types/index.ts`)
- `Category`: `'food' | 'transport' | 'entertainment' | 'health' | 'shopping' | 'other'`
- `Expense`: `{ id, amount, category, description, date }`
- `Currency`: `'EUR' | 'USD' | 'RUB'`
- `Theme`: `'dark' | 'light'`

### Environment

Backend reads from `backend/.env`:
```
PORT=3001
DATABASE_URL=postgresql://postgres:password@localhost:5432/salary_tracker
```
