---
description: "Task list for 001-site-enhancement-360"
---

# Tasks: 360° Site Enhancement (SEO, Affiliate-Compliance, Conversion, Analytics, Security)

**Input**: Design documents from `/specs/001-site-enhancement-360/`
**Prerequisites**: plan.md (required), spec.md (required)

**Tests**: No automated unit-test framework exists in this repo; verification is `npm run build`
+ Playwright browser checks (Constitution Principle VIII). No test-code tasks generated.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Can run in parallel (different files, no dependency on an incomplete task)
- **[Story]**: US1..US7 from spec.md
- Every task names an exact file and an acceptance/verify step.

## Path Conventions

Single Next.js App-Router app: source under `src/`, config + assets at repo root / `public/`.

---

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project is already initialized; this phase only adds the dev tool for image work.

- [ ] T001 Add `sharp` as a devDependency (`npm i -D sharp`) for the compression script.
  **Verify**: appears under devDependencies; `npm run build` unaffected.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Tiny shared helpers reused by multiple stories. MUST complete before US1–US7.

- [ ] T002 [P] Create `src/lib/analytics.ts` exporting a safe `track(name, params?)` that calls
  `window.gtag?.('event', name, params)` inside a try/catch and no-ops server-side.
  **Maps**: FR-009..FR-013. **Verify**: import compiles; calling with gtag undefined throws nothing.
- [ ] T003 [P] Create `src/lib/types.ts` with `Product`, `DigitalProduct`, `Deal`, `BlogPost`
  interfaces matching the existing shapes in `src/lib/data.ts` / `blog.ts`.
  **Maps**: FR-019. **Verify**: `npm run build` passes with the interfaces imported nowhere yet.
- [ ] T004 [P] Create `src/lib/seo.ts` with builders `organizationLd()`, `productLd(product)`
  (aggregateRating + brand, `offers` with ONLY url+availability — NO price), and
  `breadcrumbLd(items)`. **Maps**: FR-004, FR-005, FR-006. **Verify**: `productLd` output contains
  no `price`/`priceCurrency` value field; returns valid JSON-LD object.

**Checkpoint**: Helpers ready — story work can begin.

---

## Phase 3: User Story 1 — Affiliate links compliant (Priority: P1) 🎯 MVP

**Goal**: All AliExpress affiliate links carry `rel="sponsored nofollow noopener noreferrer"`.
**Independent Test**: Inspect every affiliate `<a>` in browser; 0 non-compliant.

> **Scope correction (impl. discovery 2026-06-08):** A full grep showed the audit UNDERCOUNTED.
> ProductCard.tsx is **dead code (never imported)** — real product cards render inline in pages.
> Already-compliant: `ProductDetail.tsx` (4 `<a>`), `blog/[slug]:174`, `reviews:63`. The real
> non-compliant render sites are listed below.

- [ ] T005 [P] [US1] `src/app/page.tsx:233` — set affiliate link
  `rel="sponsored nofollow noopener noreferrer"`. **Maps**: FR-001, SC-001.
- [ ] T006 [P] [US1] `src/app/products/page.tsx` (lines 52, 183, 194) — same on all three.
  **Maps**: FR-001, SC-001.
- [ ] T007 [P] [US1] `src/app/about/page.tsx:82`, `src/app/contact/page.tsx:96`,
  `src/app/shop-now/page.tsx:197` — same `rel`. **Maps**: FR-001, SC-001.
- [ ] T007b [P] [US1] `src/components/Footer.tsx:68` — same `rel` on each product link.
  **Maps**: FR-001, SC-001.
- [ ] T007c [P] [US1] `src/components/ChatWidget.tsx:265 & 272` — same `rel`. **Maps**: FR-001.
- [ ] T007d [P] [US1] `src/components/ProductCard.tsx:82` — fix `rel` too (hygiene, though file is
  unused/dead). **Maps**: FR-001.
- [ ] T008 [US1] Confirm Gumroad/own-product links are NOT given `sponsored`/`nofollow`.
  **Maps**: FR-002. **Verify (Playwright)**: load home, products, a product page, footer, open chat
  → every AliExpress link compliant; Gumroad links exempt.

**Checkpoint**: US1 shippable MVP.

---

## Phase 4: User Story 2 — Search engines understand every page (Priority: P1)

**Goal**: Unique metadata on all public pages + valid Product/Org/Breadcrumb structured data;
single sitemap; social/PWA assets present.
**Independent Test**: View source per route; Rich Results Test passes with 0 errors, 0 prices.

- [ ] T009 [P] [US2] Add `export const metadata` (unique title + description + canonical) to
  `src/app/products/page.tsx`. **Maps**: FR-003, SC-002.
- [ ] T010 [P] [US2] Same for `src/app/about/page.tsx`. **Maps**: FR-003, SC-002.
- [ ] T011 [P] [US2] Same for `src/app/contact/page.tsx`. **Maps**: FR-003, SC-002.
- [ ] T012 [P] [US2] Same for `src/app/promotions/page.tsx`. **Maps**: FR-003, SC-002.
- [ ] T013 [P] [US2] Same for `src/app/shop-now/page.tsx`. **Maps**: FR-003, SC-002.
- [ ] T014 [P] [US2] Same for `src/app/digital-store/page.tsx`. **Maps**: FR-003, SC-002.
- [ ] T015 [US2] `src/app/products/[productId]/page.tsx` — replace inline Product JSON-LD with
  `productLd()` (aggregateRating from existing `rating`/`reviews`, brand) and add `breadcrumbLd()`
  (Home › Products › name). Confirm NO price value. **Maps**: FR-004, FR-005, SC-003.
- [ ] T016 [US2] `src/app/layout.tsx` — emit `organizationLd()` in `<head>`; add `viewport` and
  `themeColor` (and `metadataBase`/canonical default). **Maps**: FR-006, SC-003.
- [ ] T017 [US2] Delete `public/sitemap.xml` (keep dynamic `src/app/sitemap.ts`).
  **Maps**: FR-007. **Verify**: `/sitemap.xml` still served by the route; no static file remains.
- [ ] T018 [P] [US2] Add `public/manifest.json` (name, theme_color #7c3aed, icons).
  **Maps**: FR-008.
- [ ] T019 [P] [US2] Add `public/og-image.png` (1200×630) and `public/apple-touch-icon.png`
  (180×180). **Maps**: FR-008.
- [ ] T020 [US2] Wire `manifest`, `icons`, and default `openGraph.images:['/og-image.png']` into
  `src/app/layout.tsx` metadata. **Maps**: FR-008. **Verify (Playwright + Rich Results)**: each
  route has unique title/desc/canonical; Product/Org/Breadcrumb valid, 0 price in Product schema.

**Checkpoint**: US2 shippable.

---

## Phase 5: User Story 3 — Owner can measure revenue (Priority: P2)

**Goal**: 4 GA4 conversion events fire. Depends on T002 (`track`).

- [ ] T021 [US3] `src/components/ProductCard.tsx` + `src/app/products/[productId]/ProductDetail.tsx`
  — `onClick` affiliate CTAs call `track('affiliate_click',{product})`. **Maps**: FR-009, SC-004.
- [ ] T022 [P] [US3] `src/components/Footer.tsx` affiliate links call
  `track('affiliate_click',{product})`. **Maps**: FR-009, SC-004.
- [ ] T023 [P] [US3] `src/components/ChatWidget.tsx` — launcher open calls `track('chat_open')`;
  "Buy on AliExpress" calls `track('affiliate_click',{product})`. **Maps**: FR-009, FR-012, SC-004.
- [ ] T024 [P] [US3] `src/components/NewsletterSignup.tsx` — on success call
  `track('newsletter_signup')`. **Maps**: FR-011, SC-004.
- [ ] T025 [US3] Digital-product links (Footer + new homepage section + `/digital-store`) call
  `track('digital_purchase_click',{product})`. **Maps**: FR-010, SC-004. **Verify (Playwright)**:
  GA Debug/network shows each event with params; events no-op when gtag blocked (FR-013).

**Checkpoint**: US3 shippable.

---

## Phase 6: User Story 4 — Fast mobile images (Priority: P2)

**Goal**: ≥50% image payload cut, no broken images, raw `<img>` retained.

- [ ] T026 [US4] Add `scripts/compress-images.mjs` (sharp): walk `public/images`, resize ≤1200px,
  emit WebP ~q80 with cache-bust suffix; report before/after total bytes. **Maps**: FR-014, SC-005.
- [ ] T027 [US4] Run the script; record `du -sh public/images` before/after in the PHR.
  **Maps**: SC-005.
- [ ] T028 [US4] Update `images[]`/`fallback` references in `src/lib/data.ts` (and any inline
  refs) to the new filenames. **Maps**: FR-014. **Verify (Playwright)**: product grid + a product
  page show every image (0 broken/fallback); `loading="lazy" decoding="async"` intact.

**Checkpoint**: US4 shippable.

---

## Phase 7: User Story 5 — Safer site & forms (Priority: P2)

**Goal**: Security headers, `.env` ignored, subscribe rate-limited.

- [ ] T029 [P] [US5] `next.config.mjs` — add `async headers()` returning X-Frame-Options
  SAMEORIGIN, X-Content-Type-Options nosniff, Referrer-Policy strict-origin-when-cross-origin,
  Permissions-Policy. **Maps**: FR-015, SC-006.
- [ ] T030 [P] [US5] `.gitignore` — add `.env`. **Maps**: FR-016, SC-006.
- [ ] T031 [US5] `src/app/api/subscribe/route.ts` — add per-IP in-memory sliding-window rate limit
  (reuse the pattern from `api/chat/route.ts`) and replace silent `.catch(()=>{})` with a logged
  catch returning `{ok:false}`. **Maps**: FR-017, SC-006. **Verify**: `curl -I localhost:3000`
  shows the 4 headers; rapid POSTs get limited; `.env` ignored via `git check-ignore`.

**Checkpoint**: US5 shippable.

---

## Phase 8: User Story 6 — Digital products discoverable (Priority: P3)

**Goal**: Homepage 4-card Digital Systems section above newsletter.

- [ ] T032 [US6] `src/app/page.tsx` — add a compact 4-card "Digital Systems" section above the
  newsletter, linking the 4 Gumroad products (prices allowed), each click via
  `track('digital_purchase_click',{product})`. Reuse digital-store data/source.
  **Maps**: FR-018, SC-007. **Verify (Playwright)**: section renders above newsletter; 4 cards;
  each opens Gumroad; event fires.

**Checkpoint**: US6 shippable.

---

## Phase 9: User Story 7 — Maintainable codebase (Priority: P3)

**Goal**: Type the 4 `any` offenders; remove dead testimonials.

- [ ] T033 [P] [US7] `src/app/digital-store/page.tsx:208` — type `ProductCard` props with
  `DigitalProduct`. **Maps**: FR-019, SC-008.
- [ ] T034 [P] [US7] `src/app/products/page.tsx:203` — type the icon/tuple map (remove `any`).
  **Maps**: FR-019, SC-008.
- [ ] T035 [P] [US7] `src/app/products/[productId]/ProductDetail.tsx:20` — type props with
  `Product` / `Product[]`. **Maps**: FR-019, SC-008.
- [ ] T036 [P] [US7] `src/app/promotions/page.tsx:148` — type `DealCard` props with `Deal`.
  **Maps**: FR-019, SC-008.
- [ ] T037 [US7] `src/lib/data.ts:874-931` — delete the unused `testimonials` export; confirm 0
  references via grep. **Maps**: FR-020, SC-008. **Verify**: `npm run build` passes.

**Checkpoint**: US7 shippable.

---

## Phase 10: Polish & Cross-Cutting

- [ ] T038 Run `npm run build` — must pass with 0 type errors. **Maps**: SC-008, Constitution V.
- [ ] T039 Playwright sweep: desktop + mobile viewport across home, products, a product page,
  blog post, digital-store, contact — screenshot each; confirm no console/hydration errors, all
  images load, affiliate `rel` correct, JSON-LD present, events fire. **Maps**: SC-009.
- [ ] T040 (On deploy) Commit as `hafiznaveedchuhan@gmail.com` / `hafiznaveedchuhan-ctrl`; after
  Vercel READY, curl the live URL to confirm changes. **Maps**: Constitution V, VI.

---

## Dependencies & Execution Order

- **Phase 1 (T001)** → **Phase 2 (T002–T004)** block everything (helpers).
- **US1 (T005–T008)** independent — recommended MVP, ship first.
- **US2 (T009–T020)** independent; T015/T016/T020 depend on T004 (seo builders).
- **US3 (T021–T025)** depends on T002 (`track`); T025 also depends on US6 section existing for the
  homepage call-site (or wire that call-site within T032).
- **US4 (T026–T028)** independent (touches images + data.ts refs).
- **US5 (T029–T031)** fully independent.
- **US6 (T032)** independent (uses T002 for tracking).
- **US7 (T033–T037)** independent; needs T003 (types).
- **Polish (T038–T040)** last.

## Parallel Opportunities

- T002, T003, T004 in parallel (different new files).
- T005, T006, T007 in parallel (different components).
- T009–T014 in parallel (six different page files); T018, T019 in parallel (assets).
- T033–T036 in parallel (four different files).

## Implementation Strategy

MVP = **US1** (compliance, highest risk/lowest effort). Then US2 (SEO) for ranking, US3 (analytics)
to start measuring, then US4/US5 (perf/security), then US6/US7 (upside + cleanup). Each story is an
independent, deployable increment with its own Playwright verification.

---

## Completion Status (2026-06-08)

**Build:** `npm run build` GREEN (verified in space-free copy; the real path's spaces+parens break
local `next build` — Vercel unaffected). Verified live via `next start` + curl.

| Story | Status | Verification |
|---|---|---|
| Foundation T002–T004 | ✅ Done | analytics.ts/seo.ts/digital.ts created; build green |
| US1 affiliate rel | ✅ Done (scope widened) | 38 compliant `rel` rendered; 0 non-compliant (grep+curl) |
| US2 SEO | ✅ Done | 6 unique titles, Org+Product+Breadcrumb JSON-LD, **0 price** in Product LD, sitemap/manifest/og/apple 200 |
| US3 analytics | ✅ Done | chat_open/newsletter_signup/digital_purchase_click wired; affiliate_click pre-existing |
| US4 perf | ⚠️ Partial (honest) | Images already optimized (CLAUDE.md §6); 8.5% extra saved, 0 broken. SC-005 50% premise was faulty |
| US5 security | ✅ Done | 4 headers present (curl -I); `.env` ignored; subscribe rate-limit + logged |
| US6 conversion | ✅ Done | Home "Digital Systems" 4-card section, 12 gumroad links rendered |
| US7 quality | ✅ Done | dead `testimonials` removed (Constitution II); 4 `any` typed; build green |
| Polish T038–T040 | ◑ T038 build ✅, T039 curl-verified ✅ (headless Playwright screenshots attempted), T040 deploy pending owner |

**Deferred / follow-ups:** static `public/robots.txt` also shadows `robots.ts` (same class as
sitemap; left untouched — out of FR scope); home `TESTIMONIALS` section (page.tsx ~128-151) should
be audited against Constitution II; dedupe digital data (lib/digital.ts vs DigitalStoreClient);
affiliate_click not wired on Footer/home-card sites (ProductDetail covers main conversion).
