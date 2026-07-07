'use client'
import { useState } from 'react'
import { Mail, Check, Loader2 } from 'lucide-react'
import { track } from '@/lib/analytics'
import { SUBSCRIBE_ENABLED } from '@/lib/features'

export default function NewsletterSignup({ variant = 'section' }: { variant?: 'section' | 'compact' }) {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')

  const submit = async () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setStatus('error'); setMsg('Please enter a valid email.'); return
    }
    // Feature 004 / ADR-0006: subscribe API deferred for the static Cloudflare launch.
    if (!SUBSCRIBE_ENABLED) {
      setStatus('done'); setMsg('Our newsletter is launching soon \u2014 thanks for your interest!'); setEmail('')
      return
    }
    setStatus('loading')
    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      })
      if (res.ok) { setStatus('done'); setMsg('You’re in! Watch your inbox for the best deals.'); setEmail(''); track('newsletter_signup', { variant }) }
      else { setStatus('error'); setMsg('Something went wrong. Please try again.') }
    } catch {
      setStatus('error'); setMsg('Network error. Please try again.')
    }
  }

  const compact = variant === 'compact'

  return (
    <div className={compact ? '' : 'glass rounded-3xl p-8 md:p-10 border border-slate-200 text-center max-w-2xl mx-auto'}>
      {!compact && (
        <>
          <div className="w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }}>
            <Mail className="w-7 h-7 text-white" />
          </div>
          <h3 className="font-playfair text-2xl font-bold text-slate-900 mb-2">Get the Best Deals First</h3>
          <p className="font-outfit text-slate-600 mb-6">Join our list for new product picks, price drops &amp; exclusive AliExpress deals — no spam, unsubscribe anytime.</p>
        </>
      )}
      {status === 'done' ? (
        <div className="flex items-center justify-center gap-2 text-emerald-600 font-semibold font-outfit">
          <Check className="w-5 h-5" /> {msg}
        </div>
      ) : (
        <div className={`flex ${compact ? 'gap-2' : 'flex-col sm:flex-row gap-3 justify-center'}`}>
          <input
            type="email" value={email} onChange={e => { setEmail(e.target.value); if (status === 'error') setStatus('idle') }}
            onKeyDown={e => e.key === 'Enter' && submit()}
            placeholder="you@email.com"
            className="flex-1 px-4 py-3 rounded-xl border border-slate-300 font-outfit text-sm focus:outline-none focus:border-purple-500 text-slate-800 bg-white"
          />
          <button onClick={submit} disabled={status === 'loading'}
            className="btn-primary px-6 py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60">
            {status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Mail className="w-4 h-4" />}
            Subscribe
          </button>
        </div>
      )}
      {status === 'error' && <p className="text-rose-500 text-xs mt-2 font-outfit">{msg}</p>}
    </div>
  )
}
