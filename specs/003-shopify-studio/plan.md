# Feature 003 — Plan

**Spec**: `./spec.md` · **Constitution**: `.specify/memory/constitution.md` · **Date**: 2026-06-18

## Technical Approach

Follow the existing **server-page + `*Client.tsx`** pattern (mirrors `/digital-store`) and the
**content-as-typed-config** convention (mirrors `src/lib/digital.ts`). No new dependencies, no DB,
no new external services. Reuse `accessibleText()` (AA colors), the hover/glow card pattern, the
brand palette, and the existing chat/SEO infrastructure.

### New files
- `src/lib/studio.ts` — typed content module:
  - `STUDIO` (brand, tagline, location), `STUDIO_CONTACT` (whatsapp, email, linkedin, upwork).
  - `services[6]` `{ name, icon, tagline, description, features[], priceFrom, eta, accent, badge? }`.
  - `portfolio[4]` `{ name, blurb, tags[], category, image, accent }`.
  - `pricingTiers[3]` `{ name, price, summary, features[], popular?, cta }`.
  - `processSteps[5]` `{ step, title, desc }`.
  - `whyMe[4]` `{ title, desc, icon }`.
  - Header comment: own-services price exception (Constitution I applies to AliExpress only).
- `src/app/shopify-studio/page.tsx` — `metadata` + canonical; renders `ProfessionalService` +
  `BreadcrumbList` JSON-LD; returns `<ShopifyStudioClient/>`.
- `src/app/shopify-studio/ShopifyStudioClient.tsx` — `'use client'`; the full landing UI.

### Modified files
- `src/lib/seo.ts` — add `professionalServiceLd()` builder.
- `src/components/Navbar.tsx` — add to `moreLinks` + mobile `mainLinks`.
- `src/components/Footer.tsx` — add to Navigation links.
- `src/app/sitemap.ts` — add `'/shopify-studio'`.
- `src/app/page.tsx` — add a tasteful CTA/section linking to `/shopify-studio`.
- `src/app/api/chat/route.ts` — add "Shopify Studio Services" block + routing rule to `SYSTEM_PROMPT`.
- `src/components/ChatWidget.tsx` — add `/shopify-studio` quick-link.
- `e2e/smoke.spec.ts` — add `/shopify-studio` 200 + render assertion.
- `CLAUDE.md` — §3, §11, §12 updates.

## Constitution Compliance Check

- **I**: Only own-service prices shown (exception, documented in `studio.ts` + ADR-0005). No
  AliExpress price/product on this page. ✅
- **II**: Portfolio = demo builds, labelled; no fake client quotes. ✅
- **III**: External CTAs use `rel="noopener noreferrer"`; not affiliate links → no `sponsored
  nofollow`. ✅
- **IV**: Honest copy, no guarantees. ✅
- **V/VI**: Build passes; ship via gated pipeline; verify live. ✅
- **VII/VIII**: Spec/plan/tasks/ADR/PHR + Playwright verification. ✅

No deviations requiring justification.

## Risks / Mitigations
- *Path-with-spaces local build failure* → build in `/tmp` space-free copy before pushing; CI clean.
- *Unsplash image hotlink reliability* → each `<img>` has `onError` fallback (existing pattern).
- *Chatbot over-recommending the service* → routing rule scoped to store-build/Shopify intents only.

## Rollout
Implement → local build (space-free) → Playwright verify → `/code-review` (high) fix → commit (owner
email) → reconcile `master`→`main` → push → gated pipeline deploys all pending work + 003 → verify-live.
