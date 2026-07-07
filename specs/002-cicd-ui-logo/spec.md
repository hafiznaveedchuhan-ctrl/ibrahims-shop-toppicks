# Feature Specification: Gated CI/CD + UI Accessibility/Polish (100/100) + Logo & Favicon

**Feature Branch**: `002-cicd-ui-logo`
**Created**: 2026-06-08
**Status**: Implemented (live-verified)
**Input**: Owner ask — "puri app CI/CD pipeline proper ho; UI/frontend 100/100; logo acha banao." Reach measurable 100s on accessibility/SEO/best-practices, add a real quality gate before production, and a crisp brand mark + favicon.

## User Scenarios & Testing *(mandatory)*

Users: the **shopper** (UX/a11y), the **site owner** (no broken deploys, professional brand), and **search engines / assistive tech** (SEO + accessibility).

### User Story 1 — Broken code can't reach production (Priority: P1)

A gated pipeline runs lint + typecheck + build + e2e on every change; production only deploys when all gates pass.

**Why this priority**: Today any push auto-deploys with zero checks — one bad commit ships live. Highest operational risk.

**Independent Test**: Open a PR with a type error → `quality` job fails → no deploy. Push a clean commit to `main` → all gates green → `deploy` job ships to Vercel.

**Acceptance Scenarios**:
1. **Given** a PR, **When** lint/typecheck/build/e2e run, **Then** a failure in any blocks merge/deploy.
2. **Given** `next lint` in CI (non-interactive), **When** it runs, **Then** it executes against `.eslintrc.json` (no setup prompt) and reports real errors.
3. **Given** a push to `main` with all gates green, **When** the `deploy` job runs, **Then** Vercel production is updated by Actions (not by Vercel git auto-deploy).
4. **Given** the e2e smoke suite, **When** it runs, **Then** it asserts compliance invariants (affiliate `rel`, no-price Product JSON-LD, security headers, chat widget opens, favicon/PWA assets 200).

### User Story 2 — The site is accessible and scores 100 on a11y/SEO/best-practices (Priority: P1)

Every interactive control has an accessible name; text meets WCAG-AA contrast; tap targets are sized; favicon present.

**Why this priority**: Accessibility is correctness + SEO + reputation; measurable and owner-requested.

**Independent Test**: Run Lighthouse (mobile + desktop) on the live home page → Accessibility / Best-Practices / SEO = 100; `color-contrast`, `button-name`, `tap-targets` PASS.

**Acceptance Scenarios**:
1. **Given** any accent-coloured text on a light surface, **When** measured, **Then** contrast ≥ 4.5:1 (≥3:1 large).
2. **Given** the dark footer, **When** measured, **Then** its text is light-on-dark and passes (no dark-on-dark).
3. **Given** the mobile menu button, **When** inspected, **Then** it has an accessible name + `aria-expanded`/`aria-controls`.
4. **Given** mobile, **When** tap-targets are measured, **Then** footer links are adequately sized/spaced.

### User Story 3 — Professional brand mark + favicon (Priority: P2)

A crisp SVG "IS" Badge in the navbar, a real favicon, and matching OG/apple-touch assets.

**Acceptance Scenarios**:
1. **Given** the navbar, **When** rendered, **Then** the Badge SVG shows at a fixed 40px (no layout shift).
2. **Given** a browser tab, **When** the site loads, **Then** `/icon.svg` is served as favicon (200).
3. **Given** a social share, **When** scraped, **Then** `og-image.png` + `apple-touch-icon.png` reflect the brand.

### Constitution guardrails (re-affirmed, MUST hold)
- No AliExpress prices rendered; no fabricated social proof; FTC `rel="sponsored nofollow noopener noreferrer"`; child-safe.
- En route this initiative **removed** two live violations: "Join 50,000+ happy customers" (fabricated) and the "19" product count (§8).

## Requirements *(mandatory)*

- **FR-001** Gated GitHub Actions pipeline: `quality` (lint, typecheck, build) + `e2e` (Playwright) + `deploy` (needs both).
- **FR-002** `.eslintrc.json` so `next lint` is non-interactive; raw-`<img>` rule disabled (ADR-0001).
- **FR-003** Playwright config + `e2e/smoke.spec.ts` encoding compliance + asset invariants.
- **FR-004** Single-deployer model: Vercel git auto-deploy disabled; Actions deploys (ADR-0003).
- **FR-005** `accessibleText()` helper for AA accent text on light surfaces.
- **FR-006** Footer dark-surface contrast fix (footer-scoped CSS overriding the global slate hack).
- **FR-007** Mobile-menu button accessible name + ARIA state.
- **FR-008** Footer tap-target sizing (mobile).
- **FR-009** Logo Badge SVG in navbar (fixed 40px); coin CSS removed.
- **FR-010** `src/app/icon.svg` favicon + regenerated `og-image.png`/`apple-touch-icon.png`.

## Success Criteria *(mandatory)*

- **SC-001** Live home Lighthouse (desktop): Accessibility = 100, Best-Practices = 100, SEO = 100. ✅ (verified 2026-06-08)
- **SC-002** `color-contrast`, `button-name`, `tap-targets` audits PASS. ✅
- **SC-003** Local gates all green: `next lint`, `tsc --noEmit`, `next build`, `playwright test` (14/14). ✅
- **SC-004** Favicon (`/icon.svg`) + OG/apple assets served (200). ✅
- **SC-005** Zero fabricated-proof / price / count violations on the live home page. ✅
- **SC-006** Performance: capped by ADR-0001 (raw `<img>`); live desktop ≈ 84, local desktop ≈ 98 — out of scope to push to 100 without revisiting ADR-0001.
