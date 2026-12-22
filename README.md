# Loomi Crafts

Online shop for Loomi Crafts, built with React, Vite, TypeScript, Tailwind CSS and shadcn/ui, with Supabase for the database, auth and edge functions, and Stripe for checkout.

## Run locally

Requires Node.js and npm.

```sh
npm install
npm run dev      # dev server on http://localhost:8080
npm run build    # production build in dist/
npm test         # run tests
```

## Environment variables

Create a `.env` file in the project root (it is gitignored):

```
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
VITE_SUPABASE_PROJECT_ID=
VITE_PAYMENTS_CLIENT_TOKEN=   # Stripe publishable key, pk_test_... or pk_live_...
```

Edge functions in `supabase/functions/` read their secrets (for example `RESEND_API_KEY`) from the Supabase project's secrets, not from this file.
