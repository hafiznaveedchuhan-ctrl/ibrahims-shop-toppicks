---
id: 0001
title: reverse-engineer-sdd-ri-artifacts
stage: general
date: 2026-06-09
surface: cli
model: claude-opus-4-8
feature: none
branch: master
user: hafiznaveedchuhan-ctrl
command: /sp.reverse-engineer
labels: [reverse-engineering, documentation, sdd-ri]
links:
  spec: docs/reverse-engineered/spec.md
  ticket: none
  adr: history/adr/0001..0004
  pr: none
files:
  - docs/reverse-engineered/spec.md
  - docs/reverse-engineered/plan.md
  - docs/reverse-engineered/tasks.md
  - docs/reverse-engineered/intelligence-object.md
tests:
  - e2e/smoke.spec.ts (referenced as acceptance criteria; not re-run for this doc task)
---

## Prompt

/sp.reverse-engineer — Execute the comprehensive codebase reverse-engineering workflow
(Archaeological Software Architect): reconnaissance → six analysis dimensions → synthesis, and
produce spec.md, plan.md, tasks.md, and intelligence-object.md that capture the intent, architecture,
task breakdown, and reusable intelligence of this codebase, grounded in file:line evidence and
enabling regeneration/improvement.

## Response snapshot

Reverse-engineered IBRAHIM'S SHOP (Next.js 14 App Router affiliate site; 27 tsx / 10 ts files;
15 public routes + 2 API routes; no database). Ran a fast reconnaissance pass (structure, routes,
package.json deps, next.config headers, chat-route hardening + models, seo.ts no-price invariant,
data.ts shape, governance dirs) to ground claims, then wrote four artifacts to
`docs/reverse-engineered/`:

- **spec.md** — problem/intent, 9 functional requirements (catalog, detail, blog, AI chat, newsletter,
  contact, digital store, funnels, legal), NFRs (perf/a11y/security/reliability/observability/compliance),
  constraints, non-goals, gaps G1–G6, success criteria + acceptance tests mirroring smoke.spec.ts.
- **plan.md** — static-first JAMstack architecture, 3 layers (pages/islands, typed lib data, serverless
  API), patterns (compliance-as-invariant, server-components+islands, graceful fallback), tech-stack
  rationale, module breakdown, regeneration strategy.
- **tasks.md** — 8 dependency-ordered phases with file paths + verify steps to rebuild from scratch.
- **intelligence-object.md** — 5 reusable skills (compliance-as-invariant, honest LLM grounding, public
  LLM cost/abuse hardening, derived AA color system, gated single-deployer CI) + ADR-0001..0004 summaries
  + lessons learned + reusability assessment.

Adapted the (backend-oriented) skill template to this project's reality: no DB/JWT/ORM; the dominant
forces are SEO/GEO, a11y, and compliance encoded as code invariants.

## Outcome

- ✅ Impact: Four SDD-RI artifacts created under docs/reverse-engineered/, regeneration-ready and
  evidence-grounded; complements existing .specify/ governance and ADRs.
- 🧪 Tests: none run (documentation task); e2e/smoke.spec.ts cited as the acceptance-criteria source.
- 📁 Files: 4 new docs + this PHR.
- 🔁 Next prompts: optionally promote intelligence-object skills into .specify/ skills; address gaps
  G1–G6; rotate exposed Vercel token (G6).
- 🧠 Reflection: encoding compliance as code invariants (no-price helper, affiliate rel, AA colors) is
  the codebase's strongest reusable idea and the spine of the spec.

## Evaluation notes (flywheel)

- Failure modes observed: template assumes a DB/JWT backend; required adaptation to a no-DB static site.
- Graders run and results (PASS/FAIL): N/A (doc task).
- Prompt variant (if applicable): none.
- Next experiment (smallest change to try): add a build-time assert that every blog `pid` resolves to a
  real `productId` (cross-reference integrity noted in intelligence-object.md).
