'use client'
import { useState } from 'react'
import {
  Store, Truck, ArrowLeftRight, Palette, Zap, Sparkles, BadgeCheck, Layers, Bot, Globe,
  ArrowRight, Check, MessageCircle, Mail, Linkedin, Briefcase, MapPin, Star, ShieldCheck, ExternalLink,
} from 'lucide-react'
import { accessibleText } from '@/lib/colors'
import { track } from '@/lib/analytics'
import {
  STUDIO, STUDIO_CONTACT, STUDIO_STATS, services, portfolio, whyMe, pricingTiers, processSteps,
} from '@/lib/studio'

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  Store, Truck, ArrowLeftRight, Palette, Zap, Sparkles, BadgeCheck, Layers, Bot, Globe,
}

const BRAND = 'linear-gradient(135deg,#7c3aed,#f43f5e,#f59e0b)'

function openChat() {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('ibrahim:open-chat'))
}

export default function ShopifyStudioClient() {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg,#f0f9ff 0%,#fdf4ff 50%,#fff7ed 100%)' }}>
      <Hero />
      <Services />
      <Portfolio />
      <WhyMe />
      <Pricing />
      <FiverrOrder />
      <Process />
      <Contact />
    </div>
  )
}

/* ─────────────────────────── HERO ─────────────────────────── */
function Hero() {
  return (
    <section className="relative overflow-hidden text-center px-6 pt-32 pb-24"
      style={{ background: 'linear-gradient(135deg,#0f0a1a 0%,#1a0a2e 50%,#0a1628 100%)' }}>
      <div className="absolute top-16 left-10 w-72 h-72 rounded-full opacity-30 blur-3xl" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }} />
      <div className="absolute bottom-0 right-10 w-80 h-80 rounded-full opacity-20 blur-3xl" style={{ background: 'linear-gradient(135deg,#f59e0b,#f43f5e)' }} />
      <div className="relative max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold mb-6"
          style={{ background: 'rgba(124,58,237,0.18)', border: '1px solid rgba(168,85,247,0.4)', color: '#c4b5fd' }}>
          <ShieldCheck className="w-3.5 h-3.5" /> Shopify Partner · {STUDIO.location} · {STUDIO.serving}
        </span>
        <h1 className="font-playfair text-4xl md:text-6xl font-bold text-white leading-tight">
          I Build Shopify Stores That Sell —{' '}
          <span style={{ background: BRAND, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Powered by AI
          </span>
        </h1>
        <p className="font-outfit text-base md:text-lg mt-6 max-w-2xl mx-auto" style={{ color: '#cbd5e1' }}>
          {STUDIO.person} · {STUDIO.brand} · {STUDIO.blurb}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <a href={STUDIO_CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
            onClick={() => track('studio_contact_click', { channel: 'whatsapp', source: 'hero' })}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all hover:scale-105"
            style={{ background: BRAND, boxShadow: '0 10px 30px rgba(124,58,237,0.45)' }}>
            <MessageCircle className="w-5 h-5" /> Get a Free Store Audit <ArrowRight className="w-5 h-5" />
          </a>
          <a href={STUDIO_CONTACT.fiverr} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all hover:scale-105"
            style={{ background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 10px 30px rgba(16,185,129,0.4)' }}>
            <Store className="w-5 h-5" /> Order on Fiverr <ArrowRight className="w-5 h-5" />
          </a>
          <a href="#pricing"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-lg transition-all hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.08)', color: 'white', border: '2px solid rgba(255,255,255,0.2)' }}>
            View Pricing
          </a>
          <a href={STUDIO.liveSite} target="_blank" rel="noopener noreferrer"
            onClick={() => track('studio_livesite_click', { source: 'hero' })}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg transition-all hover:scale-105"
            style={{ color: '#c4b5fd', border: '2px solid rgba(168,85,247,0.4)' }}>
            View Live Site <ExternalLink className="w-4 h-4" />
          </a>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-14 max-w-2xl mx-auto">
          {STUDIO_STATS.map((s) => (
            <div key={s.label} className="rounded-2xl py-4 px-2" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <div className="font-playfair text-2xl font-bold" style={{ background: BRAND, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>{s.value}</div>
              <div className="font-outfit text-xs mt-1" style={{ color: '#94a3b8' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── SERVICES ─────────────────────────── */
function Services() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="What I Build" title="Shopify Solutions for Every Business"
          sub="From simple starter stores to headless AI-powered builds — complete Shopify development with a proven process." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((svc) => {
            const Icon = ICONS[svc.icon] || Store
            return (
              <div key={svc.name} className="relative group">
                <div className="absolute -inset-2 rounded-3xl opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-30" style={{ background: svc.accent }} />
                <div className="relative h-full flex flex-col rounded-3xl p-6 bg-white border border-slate-100 shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl"
                  style={{ borderTopColor: svc.accent, borderTopWidth: 3 }}>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: `${svc.accent}15`, color: svc.accent }}>
                      <Icon className="w-6 h-6" />
                    </span>
                    {svc.badge && (
                      <span className="text-[10px] font-outfit font-bold px-2.5 py-1 rounded-full" style={{ background: `${svc.accent}15`, color: accessibleText(svc.accent) }}>{svc.badge}</span>
                    )}
                  </div>
                  <h3 className="font-playfair text-lg font-bold text-slate-800">{svc.name}</h3>
                  <p className="font-outfit text-xs font-semibold mt-0.5" style={{ color: accessibleText(svc.accent) }}>{svc.tagline}</p>
                  <p className="font-outfit text-sm text-slate-500 mt-3">{svc.description}</p>
                  <ul className="mt-4 space-y-2 flex-1">
                    {svc.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 font-outfit text-sm text-slate-600">
                        <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: svc.accent }} /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="flex items-center justify-between mt-5 pt-4 border-t border-slate-100">
                    <div>
                      <span className="font-outfit text-xs text-slate-400">From</span>
                      <span className="font-playfair text-xl font-bold ml-1" style={{ color: accessibleText(svc.accent, true) }}>${svc.priceFrom}</span>
                      <span className="font-outfit text-xs text-slate-400 ml-2">{svc.eta}</span>
                    </div>
                    <a href={STUDIO_CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
                      onClick={() => track('studio_quote_click', { service: svc.name })}
                      className="font-outfit text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: accessibleText(svc.accent) }}>
                      Quote <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── PORTFOLIO ─────────────────────────── */
function Portfolio() {
  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(135deg,#faf5ff,#fff1f2)' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="Recent Work" title="Stores I’ve Built"
          sub="Demo stores shown below — real client projects will be added post-launch. Each represents a production-quality build." />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-7 mt-12">
          {portfolio.map((p) => (
            <PortfolioCard key={p.name} item={p} />
          ))}
        </div>
        <div className="text-center mt-10">
          <a href={STUDIO.liveSite} target="_blank" rel="noopener noreferrer"
            onClick={() => track('studio_livesite_click', { source: 'portfolio' })}
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white transition-all hover:scale-105"
            style={{ background: BRAND, boxShadow: '0 10px 30px rgba(124,58,237,0.35)' }}>
            View the Full Live Portfolio <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

function PortfolioCard({ item }: { item: (typeof portfolio)[0] }) {
  const [imgError, setImgError] = useState(false)
  return (
    <div className="relative group">
      <div className="absolute -inset-3 rounded-3xl opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-40" style={{ background: item.accent }} />
      <div className="relative rounded-3xl overflow-hidden border bg-white shadow-sm transition-all duration-300 group-hover:-translate-y-1 group-hover:shadow-xl" style={{ borderColor: `${item.accent}30` }}>
        <div className="relative overflow-hidden" style={{ aspectRatio: '16/10', background: '#160d22' }}>
          {!imgError ? (
            <img loading="lazy" decoding="async" src={item.image} alt={item.name}
              onError={() => setImgError(true)}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
          ) : (
            <div className="w-full h-full" style={{ background: `linear-gradient(135deg,${item.accent},#1a0a2e)` }} />
          )}
          <span className="absolute top-3 left-3 text-[10px] font-outfit font-bold uppercase tracking-wider px-2.5 py-1 rounded-full text-white" style={{ background: item.accent }}>{item.category}</span>
        </div>
        <div className="p-6">
          <h3 className="font-playfair text-lg font-bold text-slate-800">{item.name}</h3>
          <p className="font-outfit text-sm text-slate-500 mt-2">{item.blurb}</p>
          <div className="flex flex-wrap gap-2 mt-4">
            {item.tags.map((t) => (
              <span key={t} className="text-[11px] font-outfit font-medium px-2.5 py-1 rounded-lg" style={{ background: `${item.accent}12`, color: accessibleText(item.accent) }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── WHY ME ─────────────────────────── */
function WhyMe() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="Why Choose Me" title="An Expert Who Delivers — Not Just Promises"
          sub="Shopify Partner with full-stack skills, agentic AI capabilities, and a process built for Pakistan and international markets." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {whyMe.map((w) => {
            const Icon = ICONS[w.icon] || BadgeCheck
            return (
              <div key={w.title} className="rounded-2xl p-6 bg-white border border-slate-100 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg text-center">
                <span className="inline-flex w-12 h-12 rounded-2xl items-center justify-center mb-4" style={{ background: 'rgba(124,58,237,0.1)', color: '#7c3aed' }}>
                  <Icon className="w-6 h-6" />
                </span>
                <h3 className="font-playfair text-base font-bold text-slate-800">{w.title}</h3>
                <p className="font-outfit text-sm text-slate-500 mt-2">{w.desc}</p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── PRICING ─────────────────────────── */
function FiverrOrder() {
  return (
    <section className="py-20 px-6" style={{ background: 'linear-gradient(135deg,#052e26,#064e3b)' }}>
      <div className="max-w-4xl mx-auto text-center">
        <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-5" style={{ background: 'rgba(16,185,129,0.15)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,0.35)' }}>
          <Store className="w-4 h-4" /> Order safely on Fiverr
        </span>
        <h2 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-4">Ready to Order? It&apos;s Simple &amp; 100% Safe</h2>
        <p className="text-base md:text-lg mb-10 max-w-2xl mx-auto" style={{ color: '#a7f3d0' }}>
          I take every order through Fiverr, so your payment is protected by Fiverr&apos;s secure escrow — you only pay when you&apos;re happy with the work.
        </p>
        <div className="grid sm:grid-cols-3 gap-5 mb-10 text-left">
          {[['1','Pick your package','Starter $35 · Business $99 · Complete $199'],['2','Share your details','Store name, brand & products — I guide you'],['3','I build & deliver','Your store, on time, revisions included']].map(([n,t,d]) => (
            <div key={n} className="rounded-2xl p-6" style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}>
              <span className="inline-flex w-10 h-10 rounded-full items-center justify-center font-bold text-white mb-3" style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}>{n}</span>
              <h3 className="font-bold text-white mb-1">{t}</h3>
              <p className="text-sm" style={{ color: '#a7f3d0' }}>{d}</p>
            </div>
          ))}
        </div>
        <a href={STUDIO_CONTACT.fiverr} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 10px 30px rgba(16,185,129,0.4)' }}>
          <Store className="w-5 h-5" /> Order on Fiverr <ArrowRight className="w-5 h-5" />
        </a>
        <p className="mt-4 text-sm flex flex-wrap items-center justify-center gap-4" style={{ color: '#6ee7b7' }}>
          <span className="inline-flex items-center gap-1.5"><BadgeCheck className="w-4 h-4" /> Buyer protection</span>
          <span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" /> On-time delivery</span>
          <span className="inline-flex items-center gap-1.5"><Shield className="w-4 h-4" /> Secure escrow</span>
        </p>
      </div>
    </section>
  )
}

function Pricing() {
  return (
    <section id="pricing" className="py-20 px-6" style={{ background: 'linear-gradient(135deg,#faf5ff,#fff1f2)' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHead eyebrow="Transparent Pricing" title="Simple, Honest Pricing"
          sub="50% upfront to start, 50% on delivery. No hidden fees. Shopify plan from $29/mo — I help you choose the right plan." />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 mt-12 items-start">
          {pricingTiers.map((tier) => (
            <div key={tier.name} className="relative group">
              {tier.popular && (
                <div className="absolute -inset-2 rounded-3xl opacity-40 blur-2xl" style={{ background: tier.accent }} />
              )}
              <div className={`relative h-full flex flex-col rounded-3xl p-7 bg-white border shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${tier.popular ? 'lg:scale-105' : ''}`}
                style={{ borderColor: tier.popular ? tier.accent : '#e2e8f0', borderWidth: tier.popular ? 2 : 1 }}>
                {tier.popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 text-[11px] font-outfit font-bold px-3 py-1 rounded-full text-white" style={{ background: tier.accent }}>
                    <Star className="w-3 h-3 fill-current" /> Most Popular
                  </span>
                )}
                <h3 className="font-playfair text-lg font-bold text-slate-800">{tier.name}</h3>
                <div className="font-playfair text-4xl font-bold mt-2" style={{ color: accessibleText(tier.accent, true) }}>{tier.price}</div>
                <p className="font-outfit text-xs text-slate-500 mt-2">{tier.summary}</p>
                <ul className="mt-5 space-y-2.5 flex-1">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 font-outfit text-sm text-slate-600">
                      <Check className="w-4 h-4 mt-0.5 flex-shrink-0" style={{ color: tier.accent }} /> {f}
                    </li>
                  ))}
                </ul>
                <a href={STUDIO_CONTACT.whatsapp} target="_blank" rel="noopener noreferrer"
                  onClick={() => track('studio_quote_click', { tier: tier.name })}
                  className="mt-6 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-white transition-all hover:scale-105"
                  style={{ background: tier.popular ? BRAND : tier.accent, boxShadow: `0 8px 24px ${tier.accent}40` }}>
                  Get Started <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center font-outfit text-sm text-slate-500 mt-8">
          Not sure which plan is right?{' '}
          <a href={STUDIO_CONTACT.whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold" style={{ color: '#7c3aed' }}>Get a free consultation →</a>
        </p>
      </div>
    </section>
  )
}

/* ─────────────────────────── PROCESS ─────────────────────────── */
function Process() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHead eyebrow="How I Work" title="A Process That Eliminates Surprises"
          sub="Every project follows the same clear 5-step process — defined milestones, no ambiguity, no surprises." />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 mt-12">
          {processSteps.map((s) => (
            <div key={s.step} className="relative rounded-2xl p-5 bg-white border border-slate-100 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="inline-flex w-9 h-9 rounded-xl items-center justify-center font-playfair font-bold text-white mb-3" style={{ background: BRAND }}>{s.step}</span>
              <h3 className="font-playfair text-base font-bold text-slate-800">{s.title}</h3>
              <p className="font-outfit text-xs text-slate-500 mt-1.5">{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── CONTACT ─────────────────────────── */
function Contact() {
  const channels = [
    { icon: MessageCircle, label: 'WhatsApp', sub: 'Fastest response', href: STUDIO_CONTACT.whatsapp, accent: '#10b981', external: true },
    { icon: Mail, label: 'Email', sub: STUDIO_CONTACT.email, href: `mailto:${STUDIO_CONTACT.email}`, accent: '#f43f5e', external: false },
    { icon: Linkedin, label: 'LinkedIn', sub: 'Connect & message', href: STUDIO_CONTACT.linkedin, accent: '#0ea5e9', external: true },
    { icon: Briefcase, label: 'Upwork', sub: 'Hire via platform', href: STUDIO_CONTACT.upwork, accent: '#7c3aed', external: true },
    { icon: Store, label: 'Fiverr', sub: 'Order your store now', href: STUDIO_CONTACT.fiverr, accent: '#10b981', external: true },
  ]
  return (
    <section className="py-20 px-6 text-center" style={{ background: 'linear-gradient(135deg,#0f0a1a,#1a0a2e)' }}>
      <div className="max-w-4xl mx-auto">
        <span className="inline-flex items-center gap-1.5 font-outfit text-xs uppercase tracking-widest mb-3" style={{ color: '#c4b5fd' }}>
          <MapPin className="w-3.5 h-3.5" /> Let’s Talk
        </span>
        <h2 className="font-playfair text-3xl md:text-5xl font-bold text-white">Let’s Build Your Store Together</h2>
        <p className="font-outfit mt-4 max-w-xl mx-auto" style={{ color: '#cbd5e1' }}>
          Tell me your idea, target market, and budget. I’ll reply with an honest plan and timeline.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10">
          {channels.map((c) => (
            <a key={c.label} href={c.href} {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              onClick={() => track('studio_contact_click', { channel: c.label.toLowerCase(), source: 'contact' })}
              className="group rounded-2xl p-5 transition-all hover:-translate-y-1" style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)' }}>
              <span className="inline-flex w-11 h-11 rounded-2xl items-center justify-center mb-3" style={{ background: `${c.accent}22`, color: c.accent }}>
                <c.icon className="w-5 h-5" />
              </span>
              <div className="font-outfit font-bold text-white text-sm">{c.label}</div>
              <div className="font-outfit text-xs mt-0.5 break-words" style={{ color: '#94a3b8' }}>{c.sub}</div>
            </a>
          ))}
        </div>
        <div className="mt-10 flex flex-col items-center gap-4">
          <button onClick={openChat}
            className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all hover:scale-105"
            style={{ background: BRAND, boxShadow: '0 10px 30px rgba(124,58,237,0.45)' }}>
            <Bot className="w-5 h-5" /> Chat with AI Assistant — Instant answers, 24/7
          </button>
          <a href={STUDIO.liveSite} target="_blank" rel="noopener noreferrer"
            onClick={() => track('studio_livesite_click', { source: 'contact' })}
            className="inline-flex items-center gap-1.5 font-outfit text-sm font-semibold transition-colors" style={{ color: '#c4b5fd' }}>
            Or visit the full live portfolio site <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── shared ─────────────────────────── */
function SectionHead({ eyebrow, title, sub }: { eyebrow: string; title: string; sub: string }) {
  return (
    <div className="text-center max-w-2xl mx-auto">
      <span className="font-outfit text-xs uppercase tracking-widest font-semibold" style={{ color: '#7c3aed' }}>{eyebrow}</span>
      <h2 className="font-playfair text-3xl md:text-4xl font-bold text-slate-800 mt-2">{title}</h2>
      <p className="font-outfit text-slate-500 mt-3">{sub}</p>
    </div>
  )
}
