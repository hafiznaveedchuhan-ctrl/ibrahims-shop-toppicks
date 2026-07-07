// Feature flags for deferred dynamic features (ADR-0006 / Feature 004).
// These are OFF for the static Cloudflare Pages launch. Re-enable in a later
// feature once /api/chat and /api/subscribe run on Cloudflare Pages Functions.
export const CHAT_ENABLED = false
export const SUBSCRIBE_ENABLED = false
