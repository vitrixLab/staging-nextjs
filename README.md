# Renegade Staging — Next.js

Next.js (App Router + TypeScript) replication of the Renegade Staging landing page at https://staging.thekeithhopkins.com.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production

```bash
npm run build
npm start
```

## Quote form

The quote form posts to `/api/quote` (`app/api/quote/route.ts`), which validates the fields and forwards them to the GoHighLevel webhook. To change the destination, set `QUOTE_WEBHOOK_URL` in `.env.local` (see `.env.example`).

## Structure

- `app/layout.tsx` — metadata, Inter font, global styles
- `app/page.tsx` — landing page composition
- `app/globals.css` — page styles
- `app/api/quote/route.ts` — quote form submission endpoint
- `components/` — Header, Hero, OfferBar, WorkSection, QuoteSection, Footer, StickyQuote
- `public/images/` — hero, section, and logo images

## Deploying

The project can be deployed to Vercel or any Node.js host that supports Next.js. Set `QUOTE_WEBHOOK_URL` in the host's environment variables if a different webhook should receive submissions.
