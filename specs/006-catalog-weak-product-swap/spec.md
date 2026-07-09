# Spec 006 — Catalog Weak-Product Swap & Link Refresh

## Goal
Keep the catalog strong and honest for the July–October 2026 window: drop the one genuinely weak
product, replace it with a well-timed high-trust product, and refresh the other five with verified
listings and fresh affiliate links.

## Scope (data-only; no structural/design changes)
- `src/lib/data.ts` — 6 product entries.
- `src/lib/blog.ts`, `src/components/ChatWidget.tsx`, `src/app/lookbook/page.tsx` — stray references.
- `public/images/GALAXY-1.jpg`, `GALAXY-2.jpg` — placeholder imagery for the new product.

## Requirements
1. Drop LIGE Smart Fitness Band; add Astronaut Galaxy Star Projector (`galaxy-star-projector`,
   4.7★ / 837 reviews / 5,000+ sold, link `_c354MfrH`).
2. Refresh affiliate links:
   - posture-corrector → `_c333ZcCF`
   - aroma-diffuser → `_c3U5WBi7`
   - mini-projector → `_c33wm9ET`
   - diamond-french-nails → `_c3Fekib1`
3. Retool `ems-face-roller` to 7-Color LED + EMS device (4.9★ / 2,283 / 10,000+), link `_c3qiqhlZ`.
4. Remove Germany from EMS + Galaxy targetAudience (Portals restriction).
5. No route 404s; all internal `/products/*` links resolve; 24 active products retained.

## Acceptance
- 6 new affiliate links present, 6 old links absent (verified).
- No remaining `smart-fitness-band` / `LIGE` references in `src/`.
- Braces/brackets balanced; CI (lint + typecheck + static export) green.
- Live deploy on `ibrahimtoppicks.com` shows the Galaxy Projector and updated EMS product.
