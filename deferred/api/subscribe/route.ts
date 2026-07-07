import { NextResponse } from 'next/server'

// Email capture endpoint.
// Out of the box this validates the email and accepts it.
// To actually STORE/SEND emails, set an env var on Vercel:
//   SUBSCRIBE_WEBHOOK = your endpoint (e.g. a Google Apps Script Web App,
//   a Formspree URL, a Zapier/Make webhook, or your email provider's API).
// Emails will be POSTed there as JSON: { email, source, ts }.

// --- Per-IP in-memory sliding-window rate limit (mirrors api/chat/route.ts).
// Best-effort across serverless instances; Upstash is the cross-instance upgrade (ADR-0002).
const RATE_LIMIT = 5 // submissions
const WINDOW_MS = 60_000 // per minute
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const arr = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS)
  arr.push(now)
  hits.set(ip, arr)
  // opportunistic cleanup
  if (hits.size > 5000) {
    Array.from(hits.entries()).forEach(([k, v]) => {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k)
    })
  }
  return arr.length > RATE_LIMIT
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'unknown'

    if (rateLimited(ip)) {
      return NextResponse.json({ ok: false, error: 'rate_limited' }, { status: 429 })
    }

    const { email } = await req.json()
    if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ ok: false, error: 'invalid_email' }, { status: 400 })
    }

    // Formspree endpoint — submissions are emailed to the shop owner's Gmail.
    const webhook = process.env.SUBSCRIBE_WEBHOOK || 'https://formspree.io/f/xdavowvz'
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ email, source: 'ibrahims-shop newsletter', ts: new Date().toISOString() }),
      })
      if (!res.ok) {
        // Log instead of swallowing silently (ADR-0002 / FR-017).
        console.error('[subscribe] webhook non-OK', res.status)
      }
    } catch (err) {
      console.error('[subscribe] webhook failed', err)
    }

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false, error: 'bad_request' }, { status: 400 })
  }
}
