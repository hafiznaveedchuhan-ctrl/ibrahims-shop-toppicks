# Tasks: 004 — Cloudflare Pages Migration (Static Export)

Legend: [ ] todo · [x] done · (P#) priority

## Phase A — Spec & Governance
- [x] (P1) spec.md, plan.md, tasks.md written
- [x] (P1) ADR-0006 authored (static-export → Cloudflare Pages)
- [ ] (P1) CLAUDE.md deployment section updated to Cloudflare

## Phase B — Static Export Code Changes
- [ ] (P1) next.config: add `output: 'export'`; keep `images.unoptimized`; drop non-export `headers()`
- [ ] (P1) Defer API routes: move `src/app/api/**` → `deferred/api/**` (out of build)
- [ ] (P1) ChatWidget: gate behind flag / graceful "coming soon"; remove POST to /api/chat
- [ ] (P1) Subscribe form: disable/hide; remove POST to /api/subscribe
- [ ] (P2) public/_headers: security headers (XFO, XCTO, Referrer-Policy, Permissions-Policy)
- [ ] (P2) public/_redirects + trailingSlash review for static 404s

## Phase C — Build & Verify (local)
- [ ] (P1) `npm ci` in space-free copy
- [ ] (P1) `npm run build` → static `out/` with all product + blog pages
- [ ] (P1) Grep out/ for compliance: no AliExpress price in DOM, affiliate rel present
- [ ] (P2) Spot-check generated HTML for a product page + home + digital-store

## Phase D — Repo, Deploy, Verify-Live
- [ ] (P1) Create new GitHub repo (owner PAT) + initial push
- [ ] (P1) Connect repo to Cloudflare Pages (build `npm run build`, output `out`)
- [ ] (P1) Deploy → obtain pages.dev URL
- [ ] (P1) Attach custom .com + Pinterest claim + Rich Pins (when domain purchased)
- [ ] (P1) Verify-Live: key routes 200, rendered content, meta tags
