# Dino Camp Roster

A **monorepo** for the Dino Camp Roster app: React frontend, Express API, and PostgreSQL database scripts.

---

## What’s in this repo

| Folder       | Description                                      |
|-------------|---------------------------------------------------|
| **frontend/** | Vite + React + TypeScript app (run from this folder) |
| **backend/**  | Express API server (talks to PostgreSQL)          |
| **db/**       | PostgreSQL schema and seed data                  |

---

## Prerequisites

- **Node.js** and **npm**
- **PostgreSQL** (for the backend and database scripts)

---

## Quick start

Do these in order: database first, then backend, then frontend.

### 1. Database (PostgreSQL)

Create a database (e.g. `dinocamp`), then run the schema and seed:

```sh
# Create the tables
psql -d dinocamp -f db/schema.sql

# Load sample data (users + campers)
psql -d dinocamp -f db/seed.sql
```

Using a connection URL:

```sh
psql "$DATABASE_URL" -f db/schema.sql
psql "$DATABASE_URL" -f db/seed.sql
```

### 2. Backend

The API expects a PostgreSQL database named `dinocamp` (or whatever you set in `DATABASE_URL`).

```sh
cd backend
cp .env.example .env   # or create .env if the example doesn't exist
# Edit .env and set DATABASE_URL (e.g. postgresql://user:pass@localhost:5432/dinocamp)
npm install
npm run dev
```

### 3. Frontend

```sh
cd frontend
npm install
npm run dev
```

Then open the URL shown in the terminal (usually `http://localhost:5173`).

---

## Summary

- **Database:** `db/schema.sql` creates `users` and `campers`; `db/seed.sql` inserts sample rows.
- **Backend:** Express server; configure `DATABASE_URL` in `.env`.
- **Frontend:** Vite dev server; run from the `frontend/` directory.
