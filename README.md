# Renegade Staging — Next.js

Next.js (App Router + TypeScript) replication of the Renegade Staging landing page at https://staging.thekeithhopkins.com.

## Current state: 404

The landing page is intentionally disabled: every route returns **HTTP 404** and renders the page in `app/not-found.tsx`.

The landing page implementation is preserved in git history (commit `b8e3c4c`) and its components remain in `components/`. To restore it, revert the commit that enabled the 404:

```bash
git revert <404-commit-hash>
```

`app/page.tsx` currently calls `notFound()`; `app/not-found.tsx` renders the 404 screen.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000 — you will see the 404 page.

## Production

```bash
npm run build
npm start
```

## Quote form

The quote form code and `/api/quote` endpoint remain in the project but are no longer reachable from the UI. The endpoint validates submissions and forwards them to the GoHighLevel webhook configured by `QUOTE_WEBHOOK_URL` (see `.env.example`).

## Structure

- `app/layout.tsx` — metadata, Inter font, global styles
- `app/page.tsx` — root route (returns 404)
- `app/not-found.tsx` — 404 page
- `app/globals.css` — page and 404 styles
- `app/api/quote/route.ts` — quote form submission endpoint
- `components/` — landing page sections, kept for restoration
- `public/images/` — hero, section, and logo images

## Deploying

The project can be deployed to Vercel or any Node.js host that supports Next.js.
