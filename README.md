# Digit Events — Event Management Platform (Frontend)

A frontend application for browsing events, registering for them, and (for
admins) managing events and attendee registrations. Built for the Digit
Frontend Technical Assessment against the provided Event Management API.

## Tech Stack

- React 19 + TypeScript, built with Vite
- React Router v7 for routing
- Zustand (with `persist`) for auth/session state
- Tailwind CSS + shadcn/ui (base-ui) components
- react-hook-form + zod for client-side form validation
- react-hot-toast for feedback/notifications

## Setup Instructions

### Prerequisites

- Node.js 18+ and npm

### Install dependencies

```bash
npm install
```

### Environment variables

Create a `.env` file in the project root (or edit the existing one):

```bash
VITE_API_URL=https://events-management-api-847aeb3c849e.hosted.ghaymah.systems
```

This is the only environment variable the app needs. Vite only exposes
variables prefixed with `VITE_` to client code, and the app reads it via
`import.meta.env.VITE_API_URL` in `src/api.ts` (with the URL above as a
fallback if the variable is unset).

## API Configuration

All API calls go through a single client (`src/api.ts`), which builds
requests against `VITE_API_URL` and attaches `Authorization: Bearer <token>`
automatically once a user is logged in (token comes from Zustand's persisted
auth store). To point the app at a different API instance, just change
`VITE_API_URL` and restart the dev server (Vite only reads `.env` at
startup).

## Application Startup

```bash
npm run dev
```

This starts the Vite dev server (default: http://localhost:5173). Log in
with an existing account, or register a new one — new accounts are created
with the `USER` role. To test admin-only screens (Admin Dashboard, event
attendee management, event creation/deletion), use an account with the
`ADMIN` role on the API side (the API docs mention a seeded default admin
account for the provided environment).

## Build & Deployment

Production build:

```bash
npm run build
```

This runs a TypeScript project build (`tsc -b`) followed by `vite build`,
producing static assets in `dist/`. Preview the production build locally
with:

```bash
npm run preview
```

The `dist/` folder can be deployed to any static host (Vercel, Netlify,
Cloudflare Pages, AWS Amplify, S3 + CloudFront, etc.) — set `VITE_API_URL`
as a build-time environment variable on whichever platform is used, since
Vite inlines it into the build at build time, not at runtime.

**Deployed URL:** _not deployed — add the link here once hosted._

## Assumptions, Limitations and Trade-offs

This section documents the deliberate decisions, known gaps, and shortcuts
in this submission, as requested by the assessment.

### Framework deviation (important)

The assessment specifies **Next.js as the mandatory framework**. This
project is built with **Vite + React Router** instead, by explicit choice.
This is a conscious deviation from the stated requirement, not an
oversight — flagging it here so it's not mistaken for one. Everything else
in this document (routing, data fetching, auth, forms) follows the same
patterns a Next.js App Router version would use (client components with
hooks, a thin fetch client, route-level guards), so migrating the page
components to Next.js routes would be a mostly mechanical exercise if
required, but it has not been done for this submission.

### API quirks discovered and worked around

While integrating against the real API (as opposed to just the docs), a
few mismatches between the documentation and the live responses were found
and handled explicitly in code (see inline comments in `src/api.ts` and
`src/lib/jwt.ts`):

- `POST /auth/login` returns only `{ message, access_token }` — no `user`
  object, and there's no `/auth/me` endpoint. The app decodes the JWT
  payload client-side (`src/lib/jwt.ts`) to recover `id`/`email`/`role`
  after login, since that's the only place this information exists.
- `GET /registrations/event/{eventId}` (the attendees list) returns the
  array under an `attendees` key, unlike every other paginated endpoint in
  this API, which uses `items`. The client types and parsing account for
  this specifically.
- `POST /auth/register`'s response uses snake_case field names
  (`first_name`, `last_name`) while the rest of the API uses camelCase —
  normalized on the client where consumed.

### Known limitations

- No automated tests (unit or e2e) were added given the assessment's time
  frame; manual verification was used throughout.
- The admin "Create Event" and event filter forms use plain `useState` +
  inline checks rather than react-hook-form/zod (unlike the public
  registration form), so their inline validation messaging is less rich.
  Given more time, these would be unified on the same
  react-hook-form/zod pattern for consistency.
- No optional enhancements (localization/RTL, bundle-size tooling, or a
  live deployment) were pursued — the assessment marks these as optional
  and explicitly recommends prioritizing the core spec.
- Login/registration UI includes a "Continue with Google" button and a
  "Forgot password" link that are visual only (not wired to real flows),
  since the API does not expose OAuth or password-reset endpoints.

### What would be improved with more time

- Migrate to Next.js to satisfy the mandatory framework requirement.
- Add automated tests around the auth flow (JWT decoding, role detection)
  and the admin CRUD flows, since those are the areas most likely to
  silently regress.
- Add a dedicated toast/inline message when the API's actual response
  shape drifts from what the client expects, rather than only guarding
  against it at the couple of spots discovered so far.
- Deploy the app and link the live instance here.
