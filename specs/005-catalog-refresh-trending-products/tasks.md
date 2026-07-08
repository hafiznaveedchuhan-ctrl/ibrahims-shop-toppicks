# Tasks: 005 - Catalog Refresh & Trending Products

Legend: [x] done · [ ] todo · (P#) priority

## Phase A - Cleanup
- [x] (P1) Hide 3 seasonal products (Father's Day + 2x 4th July) -> archivedProducts
- [x] (P1) Convert 2 promo products (Necklace, Dog Harness) to normal catalog
- [x] (P1) Remove expired promo codes + "Secret Codes/June" copy from promotions page

## Phase B - Image Quality
- [x] (P1) Audit all primary images (montage review)
- [x] (P1) Replace weak/misleading images (concert, cinema, blurry, stock) with real photos
- [x] (P2) Replace all Unsplash fallbacks with local images (0 stock left in active catalog)

## Phase C - New Products
- [x] (P1) Convert saved AliExpress photos -> 5 local JPEGs per product (public/images)
- [x] (P1) Add 6 product objects (id 22-27) with strong copy + affiliate links + images
- [x] (P1) Sanity check: brace balance, required fields, links present, 27 productIds

## Phase D - Ship & Verify
- [x] (P1) Commit + push -> GitHub Actions CI (lint+typecheck+static build)
- [ ] (P1) CI green
- [ ] (P1) Cloudflare auto-deploy live
- [ ] (P1) Verify-Live: new product page 200 + renders image/copy/affiliate CTA
- [x] (P1) Spec + plan + tasks (this feature) authored
- [ ] (P2) CLAUDE.md product-count note updated
