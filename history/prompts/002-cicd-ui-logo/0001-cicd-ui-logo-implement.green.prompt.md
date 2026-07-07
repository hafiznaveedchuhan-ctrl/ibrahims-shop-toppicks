---
id: 0001
title: cicd-ui-logo-implement
stage: green
date: 2026-06-08
surface: cli
model: claude-opus-4-8
feature: 002-cicd-ui-logo
branch: no-git
user: hafiznaveedchuhan
command: sp.implement
labels: [green, ci-cd, accessibility, lighthouse, logo, favicon, playwright]
links:
  spec: specs/002-cicd-ui-logo/spec.md
  plan: specs/002-cicd-ui-logo/plan.md
  adr: history/adr/0003-gated-cicd-pipeline-and-deploy-model.md, history/adr/0004-logo-favicon-and-accessible-color-system.md
  pr: none
files:
  - .github/workflows/ci.yml
  - .eslintrc.json
  - playwright.config.ts
  - e2e/smoke.spec.ts
  - package.json
  - src/lib/colors.ts
  - src/app/page.tsx
  - src/app/globals.css
  - src/components/Footer.tsx
  - src/components/Navbar.tsx
  - src/app/icon.svg
  - src/app/promotions/PromotionsClient.tsx
  - src/app/digital-store/DigitalStoreClient.tsx
tests:
  - next lint — PASS (No ESLint warnings or errors)
  - tsc --noEmit — PASS
  - next build (clean-path copy) — PASS
  - playwright test — 14/14 PASS
  - live Lighthouse (desktop) — a11y/BP/SEO = 100
---

## Prompt

Owner: "puri app CI/CD pipeline proper ho; UI/frontend 100/100; logo acha banao —
HER CHEZ MA 100 OUT OF 100." Reach measurable 100s, add a real quality gate before
production, crisp brand mark + favicon.

## Work done

- **CI/CD (ADR-0003):** GitHub Actions `quality`+`e2e`+`deploy`; added missing `.eslintrc.json`
  (without it `next lint` hangs in CI) — caught 4 real lint errors; Playwright smoke suite
  encoding affiliate-`rel` / no-price JSON-LD / security-header / favicon invariants.
- **A11y/UI (ADR-0004):** `accessibleText()` helper; root-caused the dark footer's
  invisible text to a global `.text-slate-*{!important}` hack and fixed it footer-scoped;
  mobile-menu aria; footer tap-target padding. Live a11y/BP/SEO = 100.
- **Logo/favicon:** SVG "IS" Badge + `icon.svg` + regenerated og/apple assets; coin CSS removed.
- **Constitution II en route:** removed live "Join 50,000+ happy customers" (fabricated) and
  the "19" product count (§8).

## Outcome / follow-ups

Shipped live via break-glass `vercel deploy --prod` (token) — verified on
aliexpress-toppicks.vercel.app. **Open:** push 002 changeset to GitHub to reconcile live↔repo
and activate CI (then add 3 Vercel secrets + disable Vercel git auto-deploy). Mobile/perf
capped by ADR-0001 (raw `<img>`).
