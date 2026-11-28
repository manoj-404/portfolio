# Personal Portfolio

A full-stack personal portfolio website — React/Vite frontend, Express API, and Supabase PostgreSQL database. All sections implemented, all tests passing.

## Stack

| Layer | Technologies |
|---|---|
| **Client** | React 18, Vite, Tailwind CSS, Lucide React, Framer Motion |
| **Server** | Node.js, Express 4, REST API |
| **Database** | Supabase PostgreSQL |
| **Testing** | Vitest, React Testing Library, Supertest |
| **E2E** | Playwright |

## Project Structure

```text
portfolio/
  client/
    src/
      data/           # Local config — projects, skills, profile
      __tests__/      # Frontend unit tests (Vitest + RTL)
      App.jsx         # Main app — all 8 sections
      index.css       # Custom component styles + Tailwind
      main.jsx
    e2e/
      portfolio.spec.js  # Playwright E2E tests (19 tests)
    .env.example
    index.html
    package.json
    playwright.config.js
    tailwind.config.js
    vite.config.js

  server/
    src/
      config/         # env.js (validation), supabase.js (client)
      controllers/    # contactController.js
      middleware/     # validate.js, rateLimiter.js, errorHandler.js
      routes/         # contact.js
      services/       # contact.service.js (DB writes)
      __tests__/      # Backend tests (Vitest + Supertest, 12 tests)
      app.js          # Express app (no listen)
      server.js       # HTTP entry point
    database/
      schema.sql      # contact_messages DDL + RLS
    .env.example
    package.json
    vitest.config.js

  README.md
  .gitignore
```

## Prerequisites

- Node.js 20+
- npm
- A [Supabase](https://supabase.com) project

## Setup

### 1. Install dependencies

```powershell
cd portfolio/client
npm install

cd ../server
npm install
```

### 2. Create environment files

```powershell
# From portfolio/
Copy-Item client\.env.example client\.env
Copy-Item server\.env.example server\.env
```

### 3. Fill in Supabase credentials

Open `server/.env` and replace the placeholder values:

```env
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_SERVICE_ROLE_KEY=eyJhbGci...
```

Get these from your Supabase dashboard: **Settings → API → Project API Keys** (`service_role`).

> [!CAUTION]
> Never add `SUPABASE_SERVICE_ROLE_KEY` to the client `.env` or commit `.env` files to Git.

### 4. Run the database schema

In your Supabase dashboard: **SQL Editor → New Query**, paste the contents of `server/database/schema.sql`, and click **Run**.

This creates the `contact_messages` table with RLS enabled and writes locked to the service role only.

### 5. Update CLIENT_ORIGIN if needed

Vite starts on port 5173 by default. If that port is taken it will increment (5174, 5175, …). Check which port Vite actually uses and set it in `server/.env`:

```env
CLIENT_ORIGIN=http://localhost:5173   # or 5174, 5175, etc.
```

## Running the Apps

```powershell
# Terminal 1 — Backend (http://localhost:5000)
cd portfolio/server
npm run dev

# Terminal 2 — Frontend (http://localhost:5173)
cd portfolio/client
npm run dev
```

## Environment Variables

### Client (`client/.env`)

| Variable | Purpose |
|---|---|
| `VITE_API_BASE_URL` | Base URL of the Express API — `http://localhost:5000/api` |

### Server (`server/.env`)

| Variable | Purpose |
|---|---|
| `PORT` | HTTP port for the Express server (default: `5000`) |
| `NODE_ENV` | Runtime environment (`development` / `production`) |
| `CLIENT_ORIGIN` | Allowed CORS origin — must match the actual Vite port |
| `SUPABASE_URL` | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | Server-only key for database writes |

## Testing

```powershell
# Backend — 12 tests (Vitest + Supertest)
cd portfolio/server
npm test

# Frontend unit — 8 tests (Vitest + RTL)
cd portfolio/client
npm run test:run

# E2E — 19 tests (Playwright)
cd portfolio/client
npx playwright test e2e/portfolio.spec.js
```

## API Reference

### `GET /api/health`

Returns server status.

```json
{ "status": "ok", "timestamp": "2024-01-01T00:00:00.000Z" }
```

### `POST /api/contact`

Saves a contact form message to Supabase.

**Request body:**

| Field | Type | Rules |
|---|---|---|
| `name` | string | Required, 2–100 chars after trim |
| `email` | string | Required, valid format, max 254 chars |
| `subject` | string | Required, 3–150 chars after trim |
| `message` | string | Required, 10–5000 chars after trim |

**Responses:**

| Code | Meaning |
|---|---|
| `201` | Message saved — returns `{ id, createdAt, message }` |
| `400` | Validation failed — returns `{ errors: { field: "reason" } }` |
| `413` | Request body exceeds 10 kb |
| `429` | Rate limit exceeded (5 requests per 15 minutes per IP) |
| `500` | Server error — generic message, details logged server-side only |

## Notes

- No mock APIs or fake backend behavior are used anywhere.
- Projects and skills are stored in `client/src/data/portfolio.js` — no extra database tables.
- The `service_role` key is used only on the server; it is never exposed to the client.
- To personalise the portfolio, update the `TODO` comments in `client/src/data/portfolio.js` with your real email, GitHub, LinkedIn, and project URLs.
