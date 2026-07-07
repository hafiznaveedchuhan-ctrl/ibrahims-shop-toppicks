---
id: 0005
title: fix-chatbot-fte-websearch
stage: green
date: 2026-06-08
surface: cli
model: claude-opus-4-8
feature: 001-site-enhancement-360
branch: no-git
user: hafiznaveedchuhan
command: sp.implement
labels: [green, chatbot, anthropic, web-search, bugfix]
links:
  spec: specs/001-site-enhancement-360/spec.md
  ticket: none
  adr: none
  pr: none
files:
  - src/app/api/chat/route.ts
tests:
  - npm run build (clean-path copy) — PASS
---

## Prompt

Chat widget bot ("Ibrahim") was working before but now repeats one canned line for every
question. Owner wants a proper 24/7 FTE assistant: authentic product-grounded replies +
fallback, web search + own tools for off-catalog questions, and context memory/history. Owner
pasted a Claude API key (LEAKED — must rotate).

## Response snapshot

Root cause: not the model IDs — both `claude-haiku-4-5-20251001` / `claude-sonnet-4-20250514`
are still valid. The bot was hitting its fallback/catch path for EVERY message → the
`ANTHROPIC_API_KEY` on Vercel was missing/expired/out-of-credit (route.ts:250 sends "Tell me
what you need…" when key absent; the catch at 272 sends "Sorry, I had a small hiccup…" when the
API call throws). Hence the repeated line. Fix = set a VALID key on Vercel (owner supplied a new
one — which is now leaked and MUST be rotated first).

Upgraded `src/app/api/chat/route.ts` (verified via claude-api skill, SDK 0.100.1):
- Models → current IDs `claude-haiku-4-5` (cheap 24/7 primary) + `claude-sonnet-4-6` (smarter
  fallback).
- Added server-side **web_search** tool (`web_search_20250305`, `max_uses: 3`) so Ibrahim can
  answer off-catalog / current questions with cited results; system prompt instructs
  "catalog first, search only when it clearly helps, never invent."
- Prompt-cached the large system prompt (`cache_control: ephemeral`) to cut 24/7 token cost.
- Memory window 8 → 16 messages; max_tokens 400 → 600 for fuller FTE answers.
- Added explicit "you are a 24/7 full-time assistant — always reply, stay consistent with
  history" guidance. Honesty rules + price rule + rate-limit + origin allowlist all kept.

TS gotcha fixed: web_search tool `name` had to be the literal `'web_search' as const` (not
widened `string`). Build GREEN after fix.

## Outcome

- ✅ Impact: bot becomes a product-grounded + web-capable 24/7 assistant once a valid key is set.
- 🧪 Tests: npm run build PASS (clean-path copy); /api/chat compiles with tools + caching.
- 📁 Files: src/app/api/chat/route.ts.
- 🔁 Next prompts: owner must (1) ROTATE the leaked key, (2) set new ANTHROPIC_API_KEY in Vercel
  env + redeploy, (3) ensure account has credit.
- 🧠 Reflection: within-session memory works (client sends history). True cross-session memory
  needs storage (none in project) — future upgrade (Anthropic Memory tool / a DB).

## Evaluation notes (flywheel)

- Failure modes observed: web_search tool `name` literal type error — fixed with `as const`.
- Graders run and results (PASS/FAIL): build PASS.
- Prompt variant (if applicable): none
- Next experiment: handle `pause_turn` if web_search ever exhausts the server loop (rare at
  max_uses 3); consider Anthropic Memory tool for persistent per-user memory.
