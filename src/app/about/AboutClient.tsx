'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { Star, TrendingUp, Award, Users, Store, Package, Rocket, ShoppingCart, ArrowRight, Sparkles } from 'lucide-react'
import StudioPromo from '@/components/StudioPromo'

const BUSINESS_LINES = [
  {
    icon: ShoppingCart, name: 'AliExpress Affiliate', accent: '#8b5cf6', bg: 'bg-violet-500/10',
    desc: 'Honest, hand-picked AliExpress finds — real product research, no fabricated reviews, just verified sellers and fair, transparent prices.',
    href: '/products/', cta: 'Browse products',
  },
  {
    icon: Store, name: 'Etsy Digital Printables', accent: '#F1641E', bg: 'bg-orange-500/10',
    desc: 'Instant-download health trackers, planners and templates — designed, coded and shipped by me. Made once, yours to print forever.',
    href: '/etsy/', cta: 'Visit the Etsy shop',
  },
  {
    icon: Package, name: 'Gumroad Digital Store', accent: '#7c3aed', bg: 'bg-purple-500/10',
    desc: 'Systems and toolkits for creators, coaches and solopreneurs — AI prompt packs, Canva templates and planners, instant access.',
    href: '/digital-store/', cta: 'Explore the digital store',
  },
  {
    icon: Rocket, name: 'Shopify Studio', accent: '#10b981', bg: 'bg-emerald-500/10',
    desc: 'I build Shopify stores that sell — powered by AI. Launch-ready, pixel-perfect stores built for real businesses.',
    href: '/shopify-studio/', cta: 'See Shopify Studio',
  },
]

function Reveal({ children, className = '', delay = 0, dir = 'up' }: { children: ReactNode; className?: string; delay?: number; dir?: 'up' | 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let done = false
    // Scroll/resize-based check is the primary trigger (works everywhere, including
    // automation contexts where IntersectionObserver callbacks can be unreliable);
    // IntersectionObserver is layered on top as a supplementary, more efficient trigger.
    const check = () => {
      if (done) return
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) {
        done = true
        setShown(true)
        window.removeEventListener('scroll', check)
        window.removeEventListener('resize', check)
      }
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    let obs: IntersectionObserver | undefined
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) check() }, { threshold: 0.1 })
      obs.observe(el)
    }
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
      obs?.disconnect()
    }
  }, [])
  const base = dir === 'left' ? 'reveal-left' : dir === 'right' ? 'reveal-right' : 'reveal'
  return (
    <div ref={ref} className={`${base} ${shown ? 'reveal-in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function AboutClient() {
  return (
    <div className="relative min-h-screen overflow-hidden" style={{ background: 'linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fff7ed 100%)' }}>

      {/* Animated living background — drifting gradient blobs + panning grid */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 about-grid-pan opacity-60" />
        <div className="about-blob-1 absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-3xl opacity-30"
          style={{ background: 'radial-gradient(circle, #7c3aed, transparent 70%)' }} />
        <div className="about-blob-2 absolute top-[18%] -right-32 w-[460px] h-[460px] rounded-full blur-3xl opacity-25"
          style={{ background: 'radial-gradient(circle, #f43f5e, transparent 70%)' }} />
        <div className="about-blob-3 absolute bottom-[-10%] left-[28%] w-[420px] h-[420px] rounded-full blur-3xl opacity-20"
          style={{ background: 'radial-gradient(circle, #f59e0b, transparent 70%)' }} />
      </div>

      {/* HERO */}
      <section className="relative pt-32 pb-20 text-center overflow-hidden">
        <div className="relative max-w-4xl mx-auto px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-6 bg-white/80 shadow-sm"
              style={{ color: '#7c3aed', border: '2px dashed rgba(124,58,237,0.35)' }}>
              <Sparkles className="w-4 h-4" /> One founder, four honest businesses
            </span>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-playfair text-5xl sm:text-6xl font-bold text-slate-800 mb-4 leading-tight">
              About <span className="shimmer-green">IBRAHIM’S SHOP</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <div className="divider divider-violet mx-auto mb-6" />
            <p className="font-outfit text-lg sm:text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
              Curated AliExpress finds, instant-download Etsy printables, a Gumroad digital store, and Shopify stores
              built for real customers worldwide — all built and run by one person.
            </p>
          </Reveal>
        </div>
      </section>

      {/* PLATFORM OVERVIEW */}
      <section className="relative max-w-6xl mx-auto px-8 py-8">
        <Reveal className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-outfit text-xs text-violet-400 uppercase tracking-widest mb-3 block">What We Do</span>
          <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-5">
            One Shop, <span className="shimmer-gold">Four Ways to Get Value</span>
          </h2>
          <p className="font-outfit text-slate-500 leading-relaxed">
            IBRAHIM’S SHOP isn’t one store — it’s an ecosystem. Whether you want an honestly-reviewed AliExpress find,
            an instant-download printable, a done-for-you creator toolkit, or a Shopify store built from scratch,
            it’s all built and run by one person, held to the same standard of honesty.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {BUSINESS_LINES.map((b, i) => (
            <Reveal key={b.name} delay={i * 100}>
              <div className="relative rounded-3xl p-8 border border-slate-200 bg-white/85 backdrop-blur-xl hover-lift transition-all group overflow-hidden"
                style={{ boxShadow: '0 4px 24px rgba(15,23,42,0.06)' }}>
                <div className="absolute -right-10 -top-10 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 blur-2xl transition-opacity duration-500"
                  style={{ background: b.accent }} />
                <div className={`relative w-12 h-12 rounded-2xl ${b.bg} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300`}>
                  <b.icon className="w-6 h-6" style={{ color: b.accent }} />
                </div>
                <h3 className="relative font-playfair text-xl font-bold text-slate-800 mb-2">{b.name}</h3>
                <p className="relative font-outfit text-sm text-slate-500 leading-relaxed mb-4">{b.desc}</p>
                <Link href={b.href} className="relative inline-flex items-center gap-1.5 font-outfit text-sm font-bold transition-all group-hover:gap-2.5" style={{ color: b.accent }}>
                  {b.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* STATS */}
      <section className="relative py-16 bg-slate-900/40">
        <div className="max-w-4xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[{ v:'8K+', l:'Customers', icon: Users },{ v:'4', l:'Business Lines', icon: TrendingUp },{ v:'4.9★', l:'Avg Rating', icon: Star },{ v:'100%', l:'Verified', icon: Award }].map(({ v, l, icon: Icon }, i) => (
              <Reveal key={l} delay={i * 80}>
                <div className="glass rounded-2xl p-6 border border-slate-200 hover-lift hover-glow-green transition-all">
                  <Icon className="w-6 h-6 text-emerald-400 mx-auto mb-3" />
                  <p className="font-playfair text-3xl font-bold shimmer-gold">{v}</p>
                  <p className="font-outfit text-xs text-slate-500 mt-1">{l}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER BIO */}
      <section className="relative py-20 max-w-6xl mx-auto px-8">
        <Reveal className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-white shadow-sm" style={{ color: '#7c3aed', border: '2px dashed rgba(124,58,237,0.35)' }}>
            <Sparkles className="w-4 h-4" /> Meet the Founder
          </span>
        </Reveal>
        <div className="grid md:grid-cols-[380px_1fr] gap-10 lg:gap-16 items-start">
          <Reveal dir="left">
            <div className="relative mx-auto md:mx-0 max-w-[380px] group">
              <div className="absolute -inset-4 rounded-[2.25rem] opacity-50 blur-2xl transition-opacity duration-500 group-hover:opacity-80 about-blob-3"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6,#f43f5e)' }} />
              <div className="relative rounded-[1.75rem] p-[3px]" style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6,#f43f5e,#f59e0b)' }}>
                <img src="/images/founder-poster.jpg" alt="Hafiz Naveed Uddin — Agentic AI Developer, Cloud Architect and founder of IBRAHIM’S SHOP"
                  className="relative w-full h-auto rounded-[1.6rem] shadow-2xl object-contain bg-slate-900 transition-transform duration-500 group-hover:scale-[1.015]"
                  loading="eager" decoding="async" />
              </div>
              <span className="absolute -bottom-4 -right-4 sm:-right-6 inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-white shadow-xl animate-float"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }}>
                <Sparkles className="w-3.5 h-3.5" /> Founder &amp; Architect
              </span>
            </div>
          </Reveal>
          <Reveal dir="right" delay={120}>
            <h2 className="font-playfair text-3xl sm:text-4xl font-bold text-slate-800 mb-1">Hafiz Naveed Uddin</h2>
            <p className="font-outfit text-base sm:text-lg font-semibold mb-5" style={{ color: '#7c3aed' }}>
              Agentic AI Developer &amp; Architect · Full-Stack Engineer · Cloud &amp; DevOps Architect · Cybersecurity Specialist · AI Native Cloud Architect · Cloud AI Engineer
            </p>
            <div className="space-y-4 font-outfit text-slate-500 leading-relaxed text-sm">
              <p>
                By trade I build autonomous AI systems, production web apps and cloud infrastructure. IBRAHIM’S SHOP is
                where that same craft went into building an entire ecommerce ecosystem — not just running one store,
                but architecting four: this website, the Etsy shop, the Gumroad digital store and Shopify Studio — end to end,
                by myself.
              </p>
              <p>
                <strong className="text-slate-700">As an AI Native Cloud Architect</strong>, I don’t just use AI tools — I
                design the systems around them: agentic workflows (MCP), cloud-native deployment pipelines (AWS, GCP,
                Docker, Kubernetes), and the automation that lets one person run four real businesses without cutting
                corners on quality. Every line of code, every product page, every deployment on this site was engineered,
                tested and shipped by me.
              </p>
              <p>
                That’s the standard behind everything here: no dropshipping, no filler, no fabricated reviews — real
                products, real code, and real hours put into getting it right.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {['Agentic AI (MCP)', 'Full-Stack — Next.js & Python', 'Cloud & DevOps — AWS, GCP, Docker, K8s', 'Cybersecurity — SOC & SIEM'].map(skill => (
                <span key={skill}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:-translate-y-0.5 hover:shadow-md cursor-default"
                  style={{ background: 'rgba(124,58,237,0.08)', color: '#6d28d9', border: '1px solid rgba(124,58,237,0.3)' }}>
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <StudioPromo />
    </div>
  )
}
