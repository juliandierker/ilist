# iList — List app (movies, shows, recipes, books)

A small list app to save **movies**, **shows**, **recipes**, and **books** you get recommended so you can find them later.

## Stack

- **React 18** + **TypeScript** + **Tailwind CSS**
- **React Router** — layouts, nested routes
- **Vite** — dev server and build
- **Express** — API server
- **PostgreSQL** — persistence

## Prerequisites

- Node.js 18+
- PostgreSQL (local or remote)

## Database setup

1. Create a database (e.g. `ilist`):

   ```bash
   createdb ilist
   ```

2. Copy env and set your connection string:

   ```bash
   cp .env.example .env
   ```

   Edit `.env` and set `DATABASE_URL`, for example:

   ```
   DATABASE_URL=postgresql://localhost:5432/ilist
   ```

   For a local default user with no password:

   ```
   DATABASE_URL=postgresql://localhost:5432/ilist
   ```

   The API server creates the `list_items` table on startup if it doesn’t exist.

## Run the app

Use two terminals:

**Terminal 1 — API (PostgreSQL):**

```bash
npm run dev:server
```

Runs the API at [http://localhost:3001](http://localhost:3001).

**Terminal 2 — Frontend:**

```bash
npm run dev
```

Runs the app at [http://localhost:3000](http://localhost:3000). In dev, Vite proxies `/api` to the API server.

## Scripts

- `npm run dev` — start Vite dev server (frontend)
- `npm run dev:server` — start API server (PostgreSQL)
- `npm run build` — production build (frontend)
- `npm run serve` — preview production build
- `npm run start` — run API server only

## Project structure

- `server/` — Express API and PostgreSQL
  - `server/index.js` — routes: GET/POST `/api/items`, DELETE `/api/items/:id`
  - `server/db.js` — pg pool and table init
- `src/` — React app
  - `src/App.tsx` — layout and routes (Home, Movies, Shows, Recipes, Books)
  - `src/api.ts` — API client
  - `src/pages/Home.tsx` — list overview
  - `src/pages/ListPage.tsx` — add/list/remove items per type

## API

- `GET /api/items?type=movie` — list items (optional `type`: movie, show, recipe, book)
- `POST /api/items` — body: `{ type, title, notes? }`
- `DELETE /api/items/:id` — delete item
