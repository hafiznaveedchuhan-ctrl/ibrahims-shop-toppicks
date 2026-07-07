---
id: 0003
title: adr-image-and-hardening
stage: misc
date: 2026-06-08
surface: cli
model: claude-opus-4-8
feature: 001-site-enhancement-360
branch: no-git
user: hafiznaveedchuhan
command: sp.adr
labels: [adr, architecture, decisions]
links:
  spec: specs/001-site-enhancement-360/spec.md
  ticket: none
  adr: history/adr/0001, history/adr/0002
  pr: none
files:
  - history/adr/0001-image-optimization-via-re-compression-not-next-image.md
  - history/adr/0002-hardening-and-compliance-safe-structured-data.md
tests:
  - none
---

## Prompt

Record key architecture decisions for 001-site-enhancement-360: raw <img> + re-compress (reject
next/image); security headers via next.config.headers (not middleware); in-memory rate-limit now
(Upstash deferred); Product schema without price (Constitution I) — offers only url/availability.

## Response snapshot

Per adr-template guidance (cluster related decisions, don't make one ADR per tiny choice),
recorded TWO cluster ADRs, both Accepted:
- ADR-0001 Image Optimization via Re-Compression, Not next/image — keep raw <img> + dev-only sharp
  script, unoptimized stays; alternatives (next/image migration, CDN proxy) rejected with reasons.
- ADR-0002 Hardening & Compliance-Safe Structured Data — three coupled decisions: headers via
  next.config.headers (CSP deferred/Report-Only), in-memory sliding-window limiter reused from
  chat route for /api/subscribe (Upstash deferred), and Product JSON-LD whose offers carries only
  url+availability (NO price) per Constitution Principle I.

## Outcome

- ✅ Impact: Locked the contested decisions so implementation can't regress (esp. no-price offers).
- 🧪 Tests: none (decision records).
- 📁 Files: history/adr/0001, history/adr/0002.
- 🔁 Next prompts: sp.implement — start with npm install (node_modules was missing), then US1.
- 🧠 Reflection: Grouped 4 raw decisions into 2 coherent clusters to match ADR significance bar.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): significance checklist PASS for both (long-term impact,
  alternatives weighed, cross-cutting).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): keep seo.ts as the single no-price enforcement point.
