# ADR-0003: Gated CI/CD Pipeline + Deploy Model

> **Scope**: How code reaches production for IBRAHIM'S SHOP.

- **Status:** Accepted
- **Date:** 2026-06-08
- **Feature:** 002-cicd-ui-logo
- **Context:** Before this initiative there was **no quality gate** — Vercel's git
  integration auto-deployed every push to `main` with no lint, no typecheck, no tests.
  A broken commit would ship straight to production. The owner asked for a "proper gated
  CI/CD pipeline." Additionally, the project had **no ESLint config at all** (`next lint`
  would drop into an interactive setup prompt and therefore hang/fail in CI).

## Decision

Add a **GitHub Actions** pipeline (`.github/workflows/ci.yml`) that runs on every
`pull_request` and push to `main`, with three jobs:

1. `quality` — `npm ci` → `next lint` → `tsc --noEmit` → `next build`.
2. `e2e` — install Playwright chromium → `next build` → `playwright test` (Playwright
   `webServer` runs `next start`); smoke suite in `e2e/smoke.spec.ts`.
3. `deploy` — `needs: [quality, e2e]`, only on push to `main`: `vercel pull/build/deploy
   --prebuilt --prod` using `VERCEL_TOKEN` / `VERCEL_ORG_ID` / `VERCEL_PROJECT_ID` secrets.

To make `next lint` non-interactive, add `.eslintrc.json` (`extends:
next/core-web-vitals`) and disable `@next/next/no-img-element` (raw `<img>` is intentional
per ADR-0001). **Vercel git auto-deploy must be disabled** so Actions is the single
deployer (otherwise both fire).

**Break-glass / manual deploy:** a direct `vercel deploy --prod` from a clean-path copy
(token-authenticated) is an accepted out-of-band path when a push credential isn't
available. It builds on Vercel's clean infra (sidesteps the local spaces-in-path
`next build` bug). **Caveat:** a direct deploy makes **live diverge from the GitHub repo**
until the same changeset is pushed — a subsequent git-triggered deploy would revert it.

## Consequences

### Positive
- Broken code (lint/type/build/e2e failure) can no longer reach production via the normal path.
- ESLint now actually runs (caught 4 real `react/no-unescaped-entities` errors).
- e2e smoke suite encodes compliance invariants (affiliate `rel`, no-price JSON-LD, headers).

### Negative
- Requires one-time owner setup: 3 GitHub secrets + turning off Vercel git auto-deploy.
- The break-glass direct deploy creates a live/repo divergence risk that must be reconciled
  by pushing the same changeset.
- In-repo build still fails locally due to spaces/parens in the working path (build in a
  space-free copy; Vercel/CI unaffected).

## Alternatives Considered
- **Keep Vercel git auto-deploy, add Actions for checks only** (no deploy job): simpler, but
  leaves a window where a green-checks PR could still be deployed by Vercel before merge, and
  splits ownership of "who deploys." Rejected for a single-deployer model.
- **Husky/lint-staged pre-commit only**: local-only, bypassable, no e2e — insufficient as a gate.

## References
- Feature Spec: specs/002-cicd-ui-logo/spec.md
- Plan: specs/002-cicd-ui-logo/plan.md
- Files: `.github/workflows/ci.yml`, `playwright.config.ts`, `e2e/smoke.spec.ts`, `.eslintrc.json`
- Related ADRs: ADR-0001 (raw `<img>` → no-img-element disabled), ADR-0002
