# CLAUDE.md — Ibrahim's Top Picks (ibrahimtoppicks.com)

Static Next.js 14 (App Router, `output: 'export'`) site deployed by Cloudflare Pages from `main` (serves `out/`).

## What the site is
The shop site of Ibrahim's Top Picks (founder Hafiz Naveed Uddin, Karachi). It sells nothing directly:
- `/books/` and `/books/<slug>/`: paperback planners, log books and journals sold on Amazon (data: `src/data/amazonBooks.json`, images: `public/books/<slug>/`).
- `/etsy/` and `/etsy/<slug>/`: spreadsheet and printable templates sold on Etsy (data: `src/data/etsyProducts.json`).
- `/digital-store/`: the same templates on Gumroad (naveedster65.gumroad.com), plus 2 bundles.
- `/shopify-studio/`: Shopify services. `/blog/`: short guides (`src/lib/blog.ts`).

Every product has its own landing page. Use these URLs in YouTube, Pinterest and Instagram descriptions.

## Rules for content
- Prices shown are the regular prices (Amazon list price; Etsy price before any shop sale). Keep them in sync with the live listings.
- No "bestseller", "#1", "free", "new"; no health, money or religious-ruling claims. Health items say they are not medical advice; money items say they are not financial advice; the Ramadan planner says it is an organizing tool.
- Never invent reviews, ratings or sales numbers.

## Design
Home page uses the `brand-*` classes. Every other page uses `PageHero` + `lux-*` classes (bottom of `src/app/globals.css`), `ProductCard` and `ProductDetail` in `src/components/`.

## Checks
`npm ci && npx next build` (must pass), then check that internal links in `out/` resolve.
