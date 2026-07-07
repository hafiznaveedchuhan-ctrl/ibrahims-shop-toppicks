# Feature 003 — Tasks

Dependency-ordered. Each task has a file path + verify step.

## Phase 1 — Data
- [ ] **T1** `src/lib/studio.ts` — typed content (services/portfolio/pricing/process/whyMe/contact/
  meta) + own-service price-exception comment. **Verify**: `tsc --noEmit` clean.

## Phase 2 — SEO helper
- [ ] **T2** `src/lib/seo.ts` — add `professionalServiceLd()`. **Verify**: returns valid
  `@type: ProfessionalService` object; typecheck.

## Phase 3 — Page
- [ ] **T3** `src/app/shopify-studio/page.tsx` — metadata + canonical + JSON-LD (ProfessionalService +
  Breadcrumb) + render client. **Verify**: route builds.
- [ ] **T4** `src/app/shopify-studio/ShopifyStudioClient.tsx` — full stylish UI (hero, services,
  portfolio, why-me, pricing, process, contact); hover/glow; `accessibleText()`; external CTAs
  `rel="noopener noreferrer" target="_blank"`; "open chat" CTA. **Verify**: renders; no price for
  AliExpress; external rel correct.

## Phase 4 — Cross-linking
- [ ] **T5** `Navbar.tsx` — add `['Shopify Studio','/shopify-studio']` to `moreLinks` + mobile
  `mainLinks`. **Verify**: link visible desktop (More) + mobile.
- [ ] **T6** `Footer.tsx` — add Shopify Studio to Navigation. **Verify**: link visible in footer.
- [ ] **T7** `sitemap.ts` — add `'/shopify-studio'`. **Verify**: appears in `/sitemap.xml`.
- [ ] **T8** home `page.tsx` — add CTA/section to `/shopify-studio`. **Verify**: link on home.
- [ ] **T9** `ChatWidget.tsx` — add `/shopify-studio` quick-link. **Verify**: chip in widget.

## Phase 5 — Chatbot knowledge
- [ ] **T10** `api/chat/route.ts` — add "Shopify Studio Services" block + routing rule to
  `SYSTEM_PROMPT`. **Verify**: prompt contains services + `/shopify-studio` link; build ok.

## Phase 6 — Tests & governance
- [ ] **T11** `e2e/smoke.spec.ts` — `/shopify-studio` 200 + render. **Verify**: test passes.
- [ ] **T12** `history/adr/0005-shopify-studio-services-page.md`. **Verify**: ADR present.
- [ ] **T13** PHR under `history/prompts/003-shopify-studio/`. **Verify**: PHR present.
- [ ] **T14** `CLAUDE.md` §3/§11/§12. **Verify**: route + done-item documented.

## Phase 7 — Build, verify, review, ship
- [ ] **T15** `npm run build` in space-free copy. **Verify**: passes; `/shopify-studio` static `●`.
- [ ] **T16** Playwright desktop+mobile: screenshot, no console errors, rel/JSON-LD/cross-links.
- [ ] **T17** `/code-review` high; fix all findings. **Verify**: review clean (10/10).
- [ ] **T18** Commit (owner email) → reconcile `master`→`main` → push → gated pipeline green →
  verify-live `/shopify-studio`. **Verify**: Actions deploy READY (`source=cli`); live renders.
