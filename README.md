# Sacrament Meeting Planner

A Next.js (App Router) app for viewing, navigating and printing sacrament meeting programs. Built with TypeScript and Tailwind CSS for WDD 430 by Pascal Okezie.

## Features

- Typed meeting data (`lib/types.ts`) stored in a Neon Postgres database (`lib/meetings-db.ts`)
- Meeting search with a debounced input and URL-based pagination (5 meetings per page)
- Route groups: `(public)` for member pages and `(admin)` for bishopric pages
- Meeting list, meeting detail and a `/meetings/current` route that redirects to the most recent Sunday's meeting
- Print-friendly program view
- API routes for meetings with an optional date filter
- Create, edit and delete meetings with Server Actions (`lib/actions.ts`), validated on the server with Zod
- Accessible forms: labelled fields, field-level errors announced to screen readers, and a pending state while saving
- Bishopric sign-in and sign-out with Auth.js. Managing meetings needs a session, and the rest of the site is public
- Site-wide metadata, a title and description for each page, and an Open Graph image
- Error boundaries for the meetings routes and a not-found page for missing meetings

## Routes

| Route | Description |
| --- | --- |
| `/` | Home |
| `/meetings` | All meetings, newest first. Supports `?query=` and `?page=` |
| `/meetings/[id]` | Program for one meeting, with a print button |
| `/meetings/current` | Redirects to the most recent Sunday's meeting |
| `/login` | Bishopric sign-in |
| `/meetings/new` | Create a meeting. Requires sign-in |
| `/meetings/[id]/edit` | Edit a meeting. Requires sign-in. Shows a not-found page for an unknown id |
| `/api/meetings` | Meetings as JSON. Optional `?date=YYYY-MM-DD` filter, or `?query=` and `?page=` |
| `/api/meetings/[id]` | One meeting as JSON. Returns 400 for a non-numeric id and 404 when not found |

## Authentication

Sign-in uses Auth.js (`auth.config.ts`, `auth.ts`, `proxy.ts`) with bishopric accounts stored in a `users` table. `proxy.ts` redirects signed-out visitors from the create and edit pages to `/login`, and the Server Actions check the session again before writing to the database.

Set `AUTH_SECRET` in `.env.local` and in the Vercel project, then create a bishopric account or reset its password with:

```bash
npm run create-bishopric
```

## Run locally

The app reads `DATABASE_URL` from `.env.local`. With the Vercel project linked, pull it with:

```bash
npx vercel env pull .env.local
```

Then:

```bash
npm install
npm run dev
```

Then open http://localhost:3000.
