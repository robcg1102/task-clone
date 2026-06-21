# BoardFlow — Kanban Task Manager

A fully functional Trello-style kanban board built with React 19, TypeScript, and a feature-based architecture. Built as a portfolio piece demonstrating production-grade frontend engineering practices: typed end-to-end, tested, accessible, and organized for scale.

> No backend required — the app runs entirely on a simulated API layer with realistic network latency, persisted to `localStorage`.

---

## Features

- **Dashboard** — view, create, rename, and delete boards. Each board card shows live column and task counts.
- **Kanban board** — four fixed columns (To Do, In Progress, Review, Done) per board.
- **Tasks** — full CRUD with title, description, priority, assignee, and custom colored labels.
- **Drag & drop** — reorder tasks within a column or move them across columns, powered by `dnd-kit`, with optimistic UI updates.
- **Dark mode** — persisted theme preference, respects system preference on first load.
- **Realistic async UX** — every mock "API" call has randomized 500ms–2000ms latency, with loading, error, empty, and success states for each surface.
- **Skeleton loaders** — shimmer placeholders instead of spinners on first load.
- **Responsive, mobile-first UI** — usable from a phone screen through a desktop layout.

## Tech stack

| Concern               | Choice                                     |
| ---------------------- | ------------------------------------------- |
| UI library              | React 19                                    |
| Language                 | TypeScript (strict mode)                     |
| Build tool                | Vite                                          |
| Routing                    | React Router DOM (lazy-loaded pages)           |
| Global state                 | Zustand (+ `persist` middleware)                 |
| Drag & drop                    | dnd-kit (`core`, `sortable`, `utilities`)          |
| Styling                          | Tailwind CSS                                        |
| Testing                            | Vitest + React Testing Library                        |
| Linting / formatting                  | ESLint (flat config) + Prettier                          |

No backend, no database — all data is served through a mock service layer described below.

## Getting started

**Requirements:** Node.js 20+ and npm.

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open the app
# http://localhost:5173
```

The app seeds itself with three sample boards,  and persists all changes to `localStorage`. To reset to the original seed data, clear your browser's local storage for the site.

## Available scripts

| Script                    | Description                                  |
| --------------------------- | ----------------------------------------------|
| `npm run dev`                  | Start the Vite dev server                        |
| `npm run build`                    | Type-check and build for production                  |
| `npm run preview`                      | Preview the production build locally                     |
| `npm run lint`                          | Run ESLint                                                |
| `npm run typecheck`                       | Run `tsc` in no-emit mode                                  |
| `npm run test`                              | Run the test suite once                                      |
| `npm run test:watch`                          | Run tests in watch mode                                        |
| `npm run test:coverage`                         | Run tests with a coverage report                                 |
| `npm run format`                                  | Format the codebase with Prettier                                  |
| `npm run format:check`                              | Check formatting without writing changes                              |
