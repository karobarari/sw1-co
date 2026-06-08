# SW1 & Co — Front-End Demo

A front-end-only demo of the SW1 & Co fragrance brand site, built with **Next.js (App Router) + TypeScript + Tailwind CSS v4**. All product and journal content is mock data (`src/data/`), so there's no backend yet — the cart and checkout are simulated. This is the design/UX foundation that later plugs into Shopify for real commerce.

## Quick start

You need **Node.js 18.18+** (Node 20+ recommended). Check with `node -v`.

```bash
npm install      # install dependencies
npm run dev      # start the dev server
```

Then open **http://localhost:3000**.

Other commands:

```bash
npm run build    # production build
npm run start    # run the production build locally
```

## What's included

- **Home** (`/`) — hero, value props, featured collection, philosophy, journal teaser, newsletter
- **Shop** (`/shop`) — product grid
- **Product** (`/products/[handle]`) — gallery, size + quantity selector, add-to-bag, scent notes
- **About** (`/about`)
- **Journal** (`/journal` and `/journal/[slug]`)
- **Cart** — slide-in drawer with quantity controls (demo only; "Checkout" is a placeholder)

## Project structure

```
src/
  app/            # routes (App Router) + global styles
  components/
    layout/       # Header, Footer, AnnouncementBar
    home/         # Hero, ValueProps, FeaturedProducts, StoryTeaser, JournalTeaser
    product/      # ProductCard, AddToCart, Bottle (CSS placeholder visual)
    cart/         # CartProvider (state) + CartDrawer (UI)
    ui/           # Container, Reveal, Newsletter
  data/           # products.ts, journal.ts  ← mock data, swap for Shopify later
  lib/            # types.ts  ← shared domain types
```

## Design notes

- **Fonts:** Bodoni Moda (display serif) + Jost (sans), loaded via `next/font/google`.
- **Colours:** defined as Tailwind v4 tokens in `src/app/globals.css` (`@theme` block) — update the bottle tones / brand colours there once Steph's colour scheme is confirmed.
- **Bottles:** rendered in CSS (`Bottle.tsx`) as placeholders. Replace with real product photography when available — most likely a `next/image` swap inside `Bottle.tsx` / `ProductCard.tsx`.

## Next steps toward production

1. Drop in real product photos and copy.
2. Apply Steph's confirmed colour scheme in the `@theme` tokens.
3. Wire the data layer (`src/data/`) to the Shopify Storefront API.
4. Connect the newsletter form to Klaviyo/Mailchimp.
5. Deploy to Vercel.
