---
id: 0001
title: shopify-studio-services-page
stage: green
date: 2026-06-18
surface: cli
model: claude-opus-4-8
feature: 003-shopify-studio
branch: master
user: hafiznaveedchuhan-ctrl
command: implement
labels: [feature, page, chatbot, seo, services]
links:
  spec: specs/003-shopify-studio/spec.md
  ticket: n/a
  adr: history/adr/0005-shopify-studio-services-page.md
  pr: n/a
files:
  - src/lib/studio.ts
  - src/app/shopify-studio/page.tsx
  - src/app/shopify-studio/ShopifyStudioClient.tsx
  - src/lib/seo.ts
  - src/components/Navbar.tsx
  - src/components/Footer.tsx
  - src/components/ChatWidget.tsx
  - src/app/page.tsx
  - src/app/sitemap.ts
  - src/app/api/chat/route.ts
  - e2e/smoke.spec.ts
  - CLAUDE.md
tests:
  - e2e/smoke.spec.ts :: "shopify-studio renders services + ProfessionalService schema, external CTAs safe"
  - e2e/smoke.spec.ts :: "key public pages return 200" (+/shopify-studio)
---

## Prompt

Owner asked (Roman Urdu): study the project, then before finishing pending work do a NEW task so
everything ships together and CI/CD stays active — study the owner's Shopify services landing site
(protected Vercel preview), then build a new page in this project with a good name, very stylish/
hover/professional UI + images, recreate the Shopify services offering, link it everywhere other
pages are linked (navbar/footer/contact/blog/about/etc.), and insert it into the 24/7 chatbot.
Follow the spec-kit flow (plan → CLAUDE.md → PHR → ADR → spec → tasks → implement). Whole project
must ship via the CI/CD pipeline; final mandatory review targeting 10/10.

## Response snapshot

Built `/shopify-studio` ("Shopify Studio") natively: typed content module `src/lib/studio.ts`
(6 services, 4 demo portfolio items, 3 pricing tiers, 5-step process, why-me, contact); a server
`page.tsx` with canonical metadata + ProfessionalService/Breadcrumb JSON-LD; and a stylish
`ShopifyStudioClient.tsx` (hero, services grid, portfolio, why-me, pricing, process, contact) using
the existing hover/glow card pattern, brand gradient, Unsplash images, and `accessibleText()` for
AA. Added `professionalServiceLd()` to `seo.ts`. Cross-linked the page in Navbar (More + mobile),
Footer nav, sitemap, a home-page banner, and a ChatWidget quick-link; added a `ibrahim:open-chat`
event so the page can open the chat widget. Taught the chatbot via a "Shopify Studio Services" block
+ routing rule in the chat `SYSTEM_PROMPT`. Extended `e2e/smoke.spec.ts`. Service prices are shown
as the documented own-services exception (Constitution I = AliExpress only); external CTAs use
`rel="noopener noreferrer"` (non-affiliate).

## Outcome

- ✅ Impact: New high-intent services page + chatbot routing; existing traffic can convert to Shopify
  build leads. No new deps/DB; reuses established patterns.
- 🧪 Tests: smoke spec extended (studio 200 + ProfessionalService LD + safe external rel scoped to
  #main-content to exclude footer affiliate links). Build + Playwright verification in progress.
- 📁 Files: see front-matter (3 new, 9 modified incl. CLAUDE.md).
- 🔁 Next prompts: build (space-free copy) → Playwright verify → /code-review high → ship via CI/CD.
- 🧠 Reflection: scoping the external-rel assertion to #main-content was essential — the global
  footer renders AliExpress affiliate links (`sponsored`) on every page.

## Evaluation notes (flywheel)

- Failure modes observed: e2e false-positive risk from footer affiliate links (fixed via #main-content scope).
- Graders run and results (PASS/FAIL): pending (build + e2e + Lighthouse).
- Prompt variant (if applicable): n/a
- Next experiment (smallest change to try): confirm LinkedIn/Upwork URLs with owner; swap demo images for real screenshots.
