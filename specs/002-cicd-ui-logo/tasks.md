# Tasks: 002-cicd-ui-logo

Status legend: [x] done · [ ] pending. Verified via local gates + live Lighthouse on 2026-06-08.

## Workstream A — Gated CI/CD
- [x] T001 `package.json`: add `typecheck`, `test:e2e` scripts + `@playwright/test` devDep. *(verify: `npm run typecheck` exits 0)*
- [x] T002 `.eslintrc.json`: `next/core-web-vitals`, disable `no-img-element`. *(verify: `npm run lint` → "No ESLint warnings or errors")*
- [x] T003 Fix 4 `react/no-unescaped-entities` in `DigitalStoreClient.tsx`. *(verify: lint clean)*
- [x] T004 `playwright.config.ts` (webServer + chromium/mobile projects). *(verify: `npx playwright test` boots)*
- [x] T005 `e2e/smoke.spec.ts` (7 tests: render/no-console-errors, affiliate rel, Product JSON-LD no-price, security headers, chat opens, key pages 200, favicon/PWA assets). *(verify: 14/14 pass = 7×2 projects)*
- [x] T006 `.github/workflows/ci.yml`: `quality` + `e2e` + `deploy(needs both)`. *(verify: YAML valid; jobs declared)*
- [ ] T007 **OWNER**: add GitHub secrets `VERCEL_TOKEN`, `VERCEL_ORG_ID=team_ObHCLkRMAM0aQlNWRRZj2ClI`, `VERCEL_PROJECT_ID=prj_bwC9rfob2WcsX4L2nzqle0W7akMt`.
- [ ] T008 **OWNER**: disable Vercel git auto-deploy (Settings → Git → Ignored Build Step `exit 0`) so Actions is sole deployer.

## Workstream B — A11y / UI 100
- [x] T009 `src/lib/colors.ts` `accessibleText()`. *(verify: returns ≥4.5:1 on white)*
- [x] T010 `page.tsx`: accent text via `accessibleText`; stat/CTA/digital hex fixes. *(verify: Lighthouse color-contrast PASS)*
- [x] T011 `globals.css`: footer-scoped slate restore; remove coin CSS. *(verify: footer brand computes #f1f5f9)*
- [x] T012 `Footer.tsx`: light-on-dark text, dark-on-white glass chips, `py-2.5` tap targets. *(verify: contrast + tap-targets PASS)*
- [x] T013 `Navbar.tsx`: mobile-menu aria-label/expanded/controls + `#mobile-menu`. *(verify: button-name PASS)*
- [x] T014 `PromotionsClient.tsx`: arbitrary `text-[#94a3b8]` to bypass slate hack. *(verify: no dark-on-dark)*
- [x] T015 Remove live Constitution violations: "50,000+ customers", "19" count. *(verify: absent in live HTML)*

## Workstream C — Logo / favicon
- [x] T016 `Navbar.tsx`: SVG "IS" Badge (fixed 40px); coin removed. *(verify: navbar height stable)*
- [x] T017 `src/app/icon.svg` favicon. *(verify: `/icon.svg` → 200)*
- [x] T018 `scripts/gen-brand-assets.mjs`: regenerate `og-image.png` + `apple-touch-icon.png`. *(verify: assets 200)*

## Gates & verification
- [x] T019 Local gates green: lint, typecheck, build, `playwright test` 14/14.
- [x] T020 Live deploy (break-glass `vercel deploy --prod`) + live Lighthouse: a11y/BP/SEO = 100 (desktop). *(verify: live.json)*
- [ ] T021 **OWNER**: push 002 changeset to GitHub `main` to reconcile live↔repo and activate CI (then T007/T008).
- [ ] T022 (optional) Per-page Lighthouse on /products, /blog, /contact (shared Navbar+Footer fixes already applied).
