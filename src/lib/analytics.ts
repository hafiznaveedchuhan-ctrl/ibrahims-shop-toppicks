// Safe GA4 event helper (FR-009..FR-013).
// Calls window.gtag if present; otherwise no-ops. MUST never throw — analytics
// being blocked (ad-blockers) or unavailable must not break a click/UX.

type EventParams = Record<string, unknown>

export function track(name: string, params?: EventParams): void {
  if (typeof window === 'undefined') return
  try {
    const w = window as unknown as { gtag?: (...args: unknown[]) => void }
    w.gtag?.('event', name, params ?? {})
  } catch {
    /* no-op: analytics must never break the user experience */
  }
}
