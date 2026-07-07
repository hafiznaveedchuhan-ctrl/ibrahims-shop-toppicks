# Implementation Plan: 004 — Cloudflare Pages Migration (Static Export)

**Date**: 2026-07-07 · **Spec**: specs/004-cloudflare-migration/spec.md
**Governed by**: `.specify/memory/constitution.md`

## Summary

Ship IBRAHIM'S SHOP as a **fully static Next.js export** on **Cloudflare Pages**, from a
**new GitHub repo**, on a custom `.com`. Defer the two server API routes (chat, subscribe).

## Technical Context

- **Language/Version**: TypeScript 5, Next.js 14.2.3 (App Router), React 18
- **Build**: `next build` with `output: 'export'` → static `out/`
- **Host**: Cloudflare Pages (free, commercial-allowed, unlimited bandwidth)
- **Deploy**: GitHub → Cloudflare Pages Git integration (build cmd `npm run build`, output `out`)
- **Target Platform**: Static CDN (edge). No Node server at runtime.
- **Constraints**: No `/api/*` at runtime; images already `unoptimized`; no DB/localStorage.

## Constitution Check

- V. Build & Deploy Integrity Gate → keep lint + typecheck + build in CI before deploy. PASS (planned).
- VI. Verify-Live → post-deploy live-URL route checks. PASS (planned).
- VII. Spec-Driven → this plan + spec + tasks + ADR-0006 precede code. PASS.
- VIII. Browser-Verified → verify rendered pages/meta on live pages.dev/custom domain. PASS (planned).

## Approach & Decisions

1. **Static export** via `output: 'export'` (chosen over `@cloudflare/next-on-pages` adapter):
   simplest, fastest, no server functions, matches the owner's "defer chat/subscribe" directive.
2. **Defer API routes**: relocate `src/app/api/**` out of the build to `deferred/api/**`
   (kept in repo for later re-introduction per Feature 005). Prevents export build failure.
3. **Graceful degrade**: ChatWidget + subscribe form must not POST to missing routes; hide or
   set a "coming soon" disabled state behind a flag.
4. **Headers**: `next.config` `headers()` do not apply to static export; port security headers
   to a Cloudflare **`public/_headers`** file (X-Frame-Options, X-Content-Type-Options, etc.).
5. **SPA/route fallback**: add `public/_redirects` if needed for 404 handling; verify trailing
   slash behavior for static hosting.
6. **CI**: add a Cloudflare-oriented workflow (lint → typecheck → build) — deploy handled by
   Cloudflare Pages Git integration (not GitHub Actions), superseding ADR-0003's Vercel deploy job.

## Risks

- `next.config` `headers()`/`images.domains` warnings under export → move to `_headers` / confirm
  `unoptimized`. 
- Any component using server-only APIs → must be client/static safe (audit during build).
- pages.dev is itself a shared subdomain (same trust class as vercel.app) → **custom .com is the
  actual trust fix**; pages.dev is only an interim deploy target.

## Rollback

Vercel deployment remains untouched during migration; if Cloudflare build fails, no production
impact. Old repo/site stay live until custom domain is switched.
