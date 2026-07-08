# Implementation Plan: 005 - Catalog Refresh & Trending Products

**Date**: 2026-07-08 · **Spec**: specs/005-catalog-refresh-trending-products/spec.md
**Governed by**: `.specify/memory/constitution.md`

## Summary
Data-only catalog change in `src/lib/data.ts` + image assets in `public/images/`. No component,
routing or architecture changes. Static export + Cloudflare Pages auto-deploy (ADR-0006).

## Technical Context
- **Data**: `src/lib/data.ts` exports `products` (active) and `archivedProducts` (hidden).
- **Type**: `Product = (typeof products)[number]` - new objects match the existing shape exactly.
- **Images**: local JPEGs in `public/images/` (converted from AliExpress photos, ~600px).
- **Rendering**: existing homepage grid, `/products`, `/products/[id]`, footer, sitemap all map
  over `products` - new items appear everywhere automatically.
- **Deploy**: push to `main` -> GitHub Actions quality gate -> Cloudflare Pages build+deploy.

## Approach & Decisions
1. **Archive, don't delete** seasonal items -> reversible next season.
2. **Promo products -> normal** objects; strip promo-code UI + expired copy from promotions page.
3. **Images**: verify each primary image visually (montage), swap weak ones for real photos;
   remove all Unsplash fallbacks.
4. **New products**: 6 objects (id 22-27) with strong, benefit-led copy; ratings/orders match the
   verified AliExpress listings; affiliate deep-links; 5 real images each.

## Constitution Check
- V. Build & Deploy Integrity Gate -> CI lint+typecheck+build before deploy. PASS.
- VI. Verify-Live -> post-deploy live product-page check. PASS (planned).
- VII. Spec-Driven -> this plan + spec + tasks. PASS.

## Risks & Mitigations
- Malformed object -> breaks TS build. Mitigation: brace/field/quote sanity check + CI typecheck.
- Low-res source images -> mitigated by upscaling to ~600px; owner can supply higher-res later.

## Rollback
Revert the data.ts commit; archived products and prior images remain in git history.
