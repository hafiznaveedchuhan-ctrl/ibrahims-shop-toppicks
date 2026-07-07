---
id: 0001
title: specify-360-enhancement
stage: spec
date: 2026-06-08
surface: cli
model: claude-opus-4-8
feature: 001-site-enhancement-360
branch: no-git
user: hafiznaveedchuhan
command: sp.specify
labels: [spec, seo, affiliate, analytics, security, conversion]
links:
  spec: specs/001-site-enhancement-360/spec.md
  ticket: none
  adr: none
  pr: none
files:
  - specs/001-site-enhancement-360/spec.md
  - specs/001-site-enhancement-360/checklists/requirements.md
tests:
  - none
---

## Prompt

360-degree SEO, Affiliate-Compliance, Conversion, Analytics & Security enhancement for
IBRAHIM'S SHOP (Next.js 14 AliExpress affiliate site). Audit-driven. Scope: affiliate rel
compliance (ProductCard/Footer/ChatWidget); per-page metadata for 5+ pages; Product JSON-LD
with aggregateRating+brand+Breadcrumb but NO price; Organization JSON-LD + viewport/theme-color;
remove static sitemap; add manifest/og-image/apple-touch-icon; GA4 events (affiliate_click,
digital_purchase_click, newsletter_signup, chat_open); image re-compression (raw <img>, no
next/image); security headers + .env gitignore + subscribe rate-limit; homepage digital-products
section; type-safety refactor; delete dead testimonials. Out of scope: next/image, Upstash,
Sentry, CSP enforcement. Every criterion Playwright-verifiable.

## Response snapshot

Created feature 001-site-enhancement-360 (no-git, branch creation skipped). Authored spec.md
with 7 prioritized user stories (P1 affiliate compliance, P1 SEO/structured-data, P2 analytics,
P2 performance, P2 security, P3 digital-products conversion, P3 code quality), each with
Given/When/Then acceptance scenarios. 20 functional requirements (FR-001..FR-020) mapped to the
audit backlog, an explicit Out-of-scope block, Key Entities (Product/DigitalProduct/Deal/
BlogPost), 6 edge cases (fallback image, canonical, no-price offers, limiter restart, gtag
blocked), and 9 measurable success criteria (SC-001..SC-009) with %/count targets. Added
requirements.md quality checklist — all items pass; noted that technical anchors (rel/JSON-LD/
events) are intentional since they are the user/regulator-facing acceptance surface.
Constitution Principle I encoded as FR-005 (no price in Product schema).

## Outcome

- ✅ Impact: Audit backlog converted into a governed, testable spec. Ready for plan.
- 🧪 Tests: none yet (spec stage). All acceptance criteria are browser-verifiable.
- 📁 Files: spec.md, checklists/requirements.md created under specs/001-site-enhancement-360/.
- 🔁 Next prompts: plan step → sp.tasks → sp.analyze.
- 🧠 Reflection: No [NEEDS CLARIFICATION] needed — owner's prompt was already fully scoped with
  locked decisions, so informed defaults sufficed.

## Evaluation notes (flywheel)

- Failure modes observed: none (script handled no-git gracefully).
- Graders run and results (PASS/FAIL): self-checklist PASS (no markers, measurable SC, bounded
  scope).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): in plan, ensure Constitution Check explicitly cites
  FR-005 no-price so Product-schema task can't regress.
