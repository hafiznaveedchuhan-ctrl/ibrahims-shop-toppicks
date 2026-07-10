# Spec 007 — Etsy Showcase Page

## Goal
A stylish, conversion-focused /etsy page on ibrahimtoppicks.com that showcases the full Etsy
digital line (trackers + planners + printables) with strong copy and placeholder links until
listings are live.

## Scope
- `src/lib/etsy-data.ts` — catalog (name, tagline, description, price, category, icon, accent, badge, optional link).
- `src/app/etsy/page.tsx` + `EtsyClient.tsx` — hero, category filter, product grid, CTA.
- `src/components/Navbar.tsx` — "Etsy Shop" link (desktop + mobile + main list).
- `src/app/sitemap.ts` — add /etsy.

## Requirements
1. Showcase 16 items in 5 categories: Health Trackers, Pet Trackers, Finance Trackers,
   Planners & Journals, Printables & Templates.
2. Each card: icon, category, name, tagline, description, price, badge; "Get it" if `link` set,
   else "Coming soon".
3. Etsy-orange theme (#F1641E); consistent with site design; mobile responsive.
4. Static-export safe (no server data, no browser storage); icons via safe dynamic lucide lookup.
5. No route 404s; nav + sitemap updated.

## Acceptance
- /etsy builds and renders in static export; CI (lint + typecheck + build) green.
- Nav shows "Etsy Shop"; all 16 items render; "Coming soon" chips present (links added later).
- Braces balanced; no NUL bytes; no parser-breaking characters.
