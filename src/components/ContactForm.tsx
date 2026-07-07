'use client'
import { useState } from 'react'
import { Send, Check, Loader2, User, Mail, MessageSquare, Sparkles } from 'lucide-react'

const ACCESS_KEY = '8a078339-b94a-4774-84b3-dceb6484ec03'

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error'>('idle')
  const [msg, setMsg] = useState('')
  const set = (k: string, v: string) => setForm(f => ({ ...f, [k]: v }))

  const submit = async () => {
    if (!form.name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email) || form.message.trim().length < 5) {
      setStatus('error'); setMsg('Please add your name, a valid email and a short message.'); return
    }
    setStatus('loading')
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: 'New message from IBRAHIM’S SHOP contact form',
          from_name: 'IBRAHIM’S SHOP',
          name: form.name, email: form.email, message: form.message,
        }),
      })
      const data = await res.json()
      if (data.success) { setStatus('done'); setForm({ name: '', email: '', message: '' }) }
      else { setStatus('error'); setMsg('Something went wrong — please try WhatsApp or email.') }
    } catch { setStatus('error'); setMsg('Network error — please try again or use WhatsApp.') }
  }

  return (
    <div className="relative rounded-3xl p-[1.5px] overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #7c3aed, #db2777 40%, #7c3aed)' }}>
      {/* soft glow */}
      <div className="absolute -top-24 -right-16 w-56 h-56 rounded-full blur-3xl pointer-events-none" style={{ background: 'rgba(124,58,237,0.18)' }} />
      <div className="relative rounded-[22px] p-8 bg-white/90 backdrop-blur-xl">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-11 h-11 rounded-2xl flex items-center justify-center shadow-lg shrink-0"
            style={{ background: 'linear-gradient(135deg, #7c3aed, #db2777)', boxShadow: '0 8px 20px rgba(124,58,237,0.35)' }}>
            <MessageSquare className="w-5 h-5 text-white" />
          </div>
          <div>
            <h2 className="font-playfair text-2xl font-bold text-slate-900 leading-none">Send Us a Message</h2>
            <p className="font-outfit text-xs text-slate-500 mt-1.5">Goes straight to our inbox · reply within 24h</p>
          </div>
        </div>

        {status === 'done' ? (
          <div className="flex flex-col items-center text-center py-10 animate-[fadeIn_0.4s_ease]">
            <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#db2777)', boxShadow: '0 10px 30px rgba(124,58,237,0.4)' }}>
              <Check className="w-8 h-8 text-white" strokeWidth={3} />
            </div>
            <p className="font-playfair text-xl font-bold text-slate-900">Message sent! 🎉</p>
            <p className="font-outfit text-sm text-slate-500 mt-1 max-w-xs">Thanks for reaching out — we’ll get back to you within 24 hours.</p>
            <button onClick={() => setStatus('idle')} className="mt-5 text-sm font-semibold text-violet-600 hover:text-violet-700 transition-colors">Send another →</button>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            {/* Name */}
            <div className="relative group">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-violet-500 transition-colors z-10" />
              <input value={form.name} onChange={e => set('name', e.target.value)} placeholder=" " id="cf-name"
                className="peer w-full pl-11 pr-4 pt-6 pb-2 rounded-2xl bg-slate-50/80 border border-slate-200 text-slate-800 font-outfit text-sm
                  focus:outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10 transition-all duration-300" />
              <label htmlFor="cf-name" className="absolute left-11 font-outfit pointer-events-none transition-all duration-200 text-violet-600 text-xs top-2
                peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400
                peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-violet-600">Your name</label>
            </div>
            {/* Email */}
            <div className="relative group">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-violet-500 transition-colors z-10" />
              <input type="email" value={form.email} onChange={e => set('email', e.target.value)} placeholder=" " id="cf-email"
                className="peer w-full pl-11 pr-4 pt-6 pb-2 rounded-2xl bg-slate-50/80 border border-slate-200 text-slate-800 font-outfit text-sm
                  focus:outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10 transition-all duration-300" />
              <label htmlFor="cf-email" className="absolute left-11 font-outfit pointer-events-none transition-all duration-200 text-violet-600 text-xs top-2
                peer-placeholder-shown:top-1/2 peer-placeholder-shown:-translate-y-1/2 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400
                peer-focus:top-2 peer-focus:translate-y-0 peer-focus:text-xs peer-focus:text-violet-600">Your email</label>
            </div>
            {/* Message */}
            <div className="relative group">
              <textarea value={form.message} onChange={e => set('message', e.target.value)} placeholder=" " id="cf-msg" rows={5}
                className="peer w-full px-4 pt-7 pb-3 rounded-2xl bg-slate-50/80 border border-slate-200 text-slate-800 font-outfit text-sm resize-none
                  focus:outline-none focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-500/10 transition-all duration-300" />
              <label htmlFor="cf-msg" className="absolute left-4 font-outfit pointer-events-none transition-all duration-200 text-violet-600 text-xs top-3
                peer-placeholder-shown:top-5 peer-placeholder-shown:text-sm peer-placeholder-shown:text-slate-400
                peer-focus:top-3 peer-focus:text-xs peer-focus:text-violet-600">Your message…</label>
              <span className="absolute right-3 bottom-3 text-[10px] text-slate-400 font-outfit">{form.message.length}/600</span>
            </div>

            {status === 'error' && <p className="text-rose-500 text-xs font-outfit -mt-1 animate-[fadeIn_0.3s_ease]">{msg}</p>}

            {/* Button */}
            <button onClick={submit} disabled={status === 'loading'}
              className="group relative w-full overflow-hidden rounded-2xl py-4 text-white font-outfit font-bold text-sm flex items-center justify-center gap-2
                transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-70 disabled:cursor-not-allowed"
              style={{ background: 'linear-gradient(135deg,#7c3aed,#db2777 60%,#9d174d)', boxShadow: '0 10px 24px rgba(124,58,237,0.35)' }}>
              {/* shine sweep on hover */}
              <span className="absolute top-0 -left-1/3 h-full w-1/3 bg-white/25 skew-x-[-20deg] -translate-x-full group-hover:translate-x-[450%] transition-transform duration-700 ease-out" />
              {status === 'loading'
                ? <><Loader2 className="w-4 h-4 animate-spin" /> Sending…</>
                : <><Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" /> Send Message</>}
            </button>
            <p className="text-center text-[11px] text-slate-400 font-outfit flex items-center justify-center gap-1">
              <Sparkles className="w-3 h-3 text-violet-400" /> Prefer chat? WhatsApp on the left replies fastest.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
