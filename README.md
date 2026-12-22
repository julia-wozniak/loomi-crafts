# Loomi Crafts

![Loomi Crafts homepage](docs/preview.webp)

Online shop for handmade beeswax candles and gypsum decor, made and sold by
Loomi Crafts: https://loomicrafts.com

The site is in Polish. It started as a Lovable prototype and was moved into
this repository, redesigned and rebuilt with Claude Code.

## What is on the site

- A homepage that starts with the products, then categories, pairings and the
  story behind the craft.
- A shop with products grouped into families, a variant picker, pairing
  suggestions and filters that live in the URL.
- Cart with free-shipping progress, checkout and customer accounts. Customers
  pay by BLIK or bank transfer.
- Custom orders, contact form, blog, guides (candle care, why beeswax), FAQ,
  delivery, returns, terms, privacy and cookie policy, and a Polish 404 page.
- The "wax and stone" visual system: its own palette, Newsreader and Hanken
  Grotesk, brand line illustrations, and scene photos made from real product
  photos.

## Stack

React, Vite, TypeScript, Tailwind CSS and shadcn/ui, with Supabase for the
database, auth and edge functions (`create-order`, `create-checkout`,
`payments-webhook`, `send-contact-email`). Payment details live in
`src/config/payment.ts`. Deployed on Vercel from `main` (see `vercel.json`).

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev      # dev server on http://localhost:8080
npm run build    # production build in dist/
npm test         # run tests
```

`npm run dev` and `npm run build` first regenerate `public/sitemap.xml` with
`scripts/generate-sitemap.ts`.

## Environment variables

Create a `.env` file in the project root (it is gitignored):

```
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_PROJECT_ID=
```

Edge functions in `supabase/functions/` read their secrets (for example
`RESEND_API_KEY`) from the Supabase project's secrets, not from this file.

## Scripts

- `scripts/photos/`: makes product scene photos with Gemini from real product
  photos (see its README; needs `GEMINI_API_KEY`, and each image costs money).
- `scripts/catalog-update/`: builds the catalogue SQL update and a review
  report from `products.py`.
- `scripts/sql/`: the SQL updates applied to the catalogue.
