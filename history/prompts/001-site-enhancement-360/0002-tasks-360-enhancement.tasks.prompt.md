---
id: 0002
title: tasks-360-enhancement
stage: tasks
date: 2026-06-08
surface: cli
model: claude-opus-4-8
feature: 001-site-enhancement-360
branch: no-git
user: hafiznaveedchuhan
command: sp.tasks
labels: [tasks, planning]
links:
  spec: specs/001-site-enhancement-360/spec.md
  ticket: none
  adr: none
  pr: none
files:
  - specs/001-site-enhancement-360/plan.md
  - specs/001-site-enhancement-360/tasks.md
tests:
  - none
---

## Prompt

Generate tasks.md for feature 001-site-enhancement-360 from spec.md and plan.md, grouped by
implementation phases: Foundation (analytics/types/seo helpers) blocking; P1 affiliate rel; P1
SEO (metadata, Product/Breadcrumb/Org JSON-LD no price, viewport/theme, delete static sitemap,
add manifest/og-image/apple-touch-icon); P2 analytics (4 GA4 events); P2 performance (image
compression); P2 security (headers, .env gitignore, subscribe rate-limit); P3 conversion
(homepage digital section); P3 code quality (type 4 any offenders, delete dead testimonials);
Polish (build + Playwright sweep + live verify). Each task names file + verify step; mark
parallel; map to FR/SC.

## Response snapshot

Wrote tasks.md: 40 tasks (T001–T040) across 10 phases. Setup (T001 add sharp dev dep);
Foundational (T002 analytics track(), T003 types.ts, T004 seo.ts builders — all [P]); US1
compliance T005–T008; US2 SEO T009–T020 (6 parallel metadata tasks + Product/Org/Breadcrumb +
sitemap delete + PWA assets); US3 analytics T021–T025; US4 perf T026–T028; US5 security
T029–T031; US6 conversion T032; US7 code-quality T033–T037; Polish T038–T040 (build, Playwright
desktop+mobile sweep, deploy+live verify). Every task carries exact file path, acceptance/verify
step, and FR/SC mapping. Dependencies + parallel-opportunity + MVP strategy (US1 first) sections
included.

Inline consistency check (spec↔plan↔tasks): all 20 FRs covered by ≥1 task; all 9 SCs have a
verifying task; Constitution Principle I (no price) guarded explicitly in T004 + T015; no orphan
tasks; no task references an out-of-scope item (next/image, Upstash, Sentry, CSP-enforce). PASS.

## Outcome

- ✅ Impact: Executable, governed backlog ready for sp.implement. 40 atomic tasks, MVP = US1.
- 🧪 Tests: none (no test framework); verification is build + Playwright per task.
- 📁 Files: plan.md (filled), tasks.md (created) under specs/001-site-enhancement-360/.
- 🔁 Next prompts: sp.adr (4 decisions) → sp.implement.
- 🧠 Reflection: T025 digital-tracking lightly coupled to US6 homepage call-site; noted in deps so
  implementer wires that call-site within T032.

## Evaluation notes (flywheel)

- Failure modes observed: none.
- Graders run and results (PASS/FAIL): coverage check PASS (FR→task, SC→verify all mapped).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): record ADRs before implement so the no-price offers
  shape and header choices are locked decisions.
