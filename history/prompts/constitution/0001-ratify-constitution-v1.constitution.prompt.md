---
id: 0001
title: ratify-constitution-v1
stage: constitution
date: 2026-06-08
surface: cli
model: claude-opus-4-8
feature: none
branch: no-git
user: hafiznaveedchuhan
command: sp.constitution
labels: [constitution, governance, compliance]
links:
  spec: none
  ticket: none
  adr: none
  pr: none
files:
  - .specify/memory/constitution.md
  - CLAUDE.md
tests:
  - none
---

## Prompt

Fill the empty .specify/memory/constitution.md for IBRAHIM'S SHOP (AliExpress affiliate
site, Next.js 14). Encode these non-negotiable principles derived from CLAUDE.md section 7
and the project's working conventions: (1) No AliExpress prices ever rendered — only Gumroad
digital product prices allowed; (2) No fabricated social proof — ratings shown as "{rating}
on AliExpress" with indicative disclaimer, no fake testimonials/review counts/first-person
tested claims; (3) FTC/ASA honest affiliate disclosure + all affiliate links must use
rel="sponsored nofollow noopener noreferrer"; (4) Child-safe honest marketing — no
medical/results guarantees; (5) Build must pass (npm run build) before commit AND Vercel
commit-author email must be hafiznaveedchuhan@gmail.com (the BLOCKED-deploy gate); (6) Verify
live after deploy — push alone is not done; (7) Spec-driven development — no
feature/enhancement without spec + tasks; (8) Browser-verified — UI/SEO changes confirmed
with Playwright. Version 1.0.0. Keep it the governing document for all spec/plan/tasks/ADR work.

## Response snapshot

Authored constitution v1.0.0 (file was previously empty, 0 lines). Encoded all 8 requested
principles as testable MUST/MUST NOT clauses with rationale: I Honest Pricing, II No
Fabricated Social Proof, III Affiliate Transparency & Link Hygiene (rel="sponsored nofollow
noopener noreferrer"), IV Child-Safe Marketing, V Build & Deploy Integrity Gate (build pass +
Vercel commit-email gate), VI Verify-Live, VII Spec-Driven Development, VIII Browser-Verified
UI/SEO. Added Additional Constraints (locked: raw <img> + re-compress, NO next/image
migration; env-only secrets; chat API hardening), Development Workflow & Quality Gates, and
Governance (semver amendment policy). Prepended Sync Impact Report; cross-checked plan-template
Constitution Check gate. CLAUDE.md augmented with §13 governance map referencing the .specify
spec-kit flow.

## Outcome

- ✅ Impact: Project now has a supreme governing document; all subsequent spec/plan/tasks/ADR
  work is bound to 8 testable principles. Unblocks Phase 2 (spec).
- 🧪 Tests: none (governance doc; no code). Build unaffected.
- 📁 Files: .specify/memory/constitution.md (created v1.0.0), CLAUDE.md (§10 + §13 added).
- 🔁 Next prompts: sp.specify for "360 SEO + Affiliate-Compliance + Conversion + Security".
- 🧠 Reflection: Constitution codifies CLAUDE.md §7 verbatim-in-spirit so audit fixes have a
  compliance backstop (esp. price rule guarding Product-schema offers).

## Evaluation notes (flywheel)

- Failure modes observed: initial Write blocked (file must be Read first) — resolved.
- Graders run and results (PASS/FAIL): manual review PASS (no bracket tokens, ISO dates,
  MUST/SHOULD language, version line matches Sync Report).
- Prompt variant (if applicable): none
- Next experiment (smallest change to try): keep Product-schema ADR explicit about the
  no-price offers shape so implementation can't regress Principle I.
