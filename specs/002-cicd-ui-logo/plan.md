# Implementation Plan: 002-cicd-ui-logo

**Spec**: specs/002-cicd-ui-logo/spec.md · **ADRs**: 0003 (CI/CD + deploy), 0004 (logo + a11y colour)
**Constitution**: v1.0.0 binds (no prices, no fabricated proof, FTC `rel`, build-gate, verify-live).

## Technical approach

### Workstream A — Gated CI/CD (ADR-0003)
- `package.json`: add `typecheck` (`tsc --noEmit`) + `test:e2e` (`playwright test`); add `@playwright/test`.
- `.eslintrc.json`: `extends next/core-web-vitals`; `@next/next/no-img-element: off` (ADR-0001).
- `playwright.config.ts`: `webServer` runs `next start`; chromium + mobile projects; CI reporters.
- `e2e/smoke.spec.ts`: home renders / no app console errors; affiliate `rel`; Product JSON-LD no-price; security headers; chat widget opens; key pages 200; favicon/PWA assets 200.
- `.github/workflows/ci.yml`: `quality` + `e2e` + `deploy (needs both, push:main)`.
- Owner one-time: 3 Vercel secrets + disable Vercel git auto-deploy.

### Workstream B — A11y / UI 100 (ADR-0004)
- `src/lib/colors.ts`: `accessibleText()` (hue-preserving AA darkening; margin for accentLight tint).
- `src/app/page.tsx`: apply `accessibleText` to product-card + digital-card accent text; fix stat/CTA hexes.
- `src/app/globals.css`: footer-scoped rule restoring light slate inside `<footer>` (beats the global `!important` hack); coin CSS removed.
- `src/components/Footer.tsx`: light text on dark; glass chips dark-on-white; tap-target padding `py-2.5`.
- `src/components/Navbar.tsx`: mobile-menu `aria-label`/`aria-expanded`/`aria-controls` + `id="mobile-menu"`.
- `src/app/promotions/PromotionsClient.tsx`: bypass slate hack with arbitrary `text-[#94a3b8]`.
- `src/app/digital-store/DigitalStoreClient.tsx`: fix 4 `react/no-unescaped-entities` lint errors.

### Workstream C — Logo / favicon (ADR-0004)
- `src/components/Navbar.tsx`: SVG "IS" Badge (fixed 40px), coin removed.
- `src/app/icon.svg`: favicon; `scripts/gen-brand-assets.mjs`: regenerate og/apple from Badge.

## Constitution compliance check
- No prices / no fabricated proof: **strengthened** — removed "50,000+" + "19" live violations.
- FTC `rel`, security headers, no-price JSON-LD: **asserted by `e2e/smoke.spec.ts`** (now enforced in CI).
- Build-gate: now CI-enforced (was local-only). Verify-live: done via live Lighthouse + curl.

## Known constraints / risks
- Local `next build` fails on the spaces/parens working path → build in a space-free copy; Vercel/CI clean.
- Global slate `!important` hack remains (ADR-0004 negative) — dark surfaces opt out; full removal deferred.
- Performance capped by ADR-0001 (raw `<img>`); 100 not targeted.
- **Deploy divergence**: this changeset went live via a direct `vercel deploy` (break-glass, ADR-0003);
  it MUST be pushed to GitHub `main` to reconcile live with repo and activate the CI pipeline.
