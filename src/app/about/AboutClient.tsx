'use client'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import Link from 'next/link'
import { Star, TrendingUp, Award, Users, Store, Package, Rocket, ShoppingCart, ArrowRight, Sparkles, ChevronDown, ShieldCheck, Code2, Cloud } from 'lucide-react'
import StudioPromo from '@/components/StudioPromo'

const BUSINESS_LINES = [
  {
    icon: ShoppingCart, name: 'AliExpress Affiliate', accent: '#a78bfa', ring: 'rgba(167,139,250,0.5)',
    desc: 'Honest, hand-picked AliExpress finds — real product research, no fabricated reviews, just verified sellers and fair, transparent prices.',
    href: '/products/', cta: 'Browse products',
  },
  {
    icon: Store, name: 'Etsy Digital Printables', accent: '#fb923c', ring: 'rgba(251,146,60,0.5)',
    desc: 'Instant-download health trackers, planners and templates — designed, coded and shipped by me. Made once, yours to print forever.',
    href: '/etsy/', cta: 'Visit the Etsy shop',
  },
  {
    icon: Package, name: 'Gumroad Digital Store', accent: '#c084fc', ring: 'rgba(192,132,252,0.5)',
    desc: 'Systems and toolkits for creators, coaches and solopreneurs — AI prompt packs, Canva templates and planners, instant access.',
    href: '/digital-store/', cta: 'Explore the digital store',
  },
  {
    icon: Rocket, name: 'Shopify Studio', accent: '#34d399', ring: 'rgba(52,211,153,0.5)',
    desc: 'I build Shopify stores that sell — powered by AI. Launch-ready, pixel-perfect stores built for real businesses.',
    href: '/shopify-studio/', cta: 'See Shopify Studio',
  },
]

const TECH_STACK = ['Agentic AI', 'MCP', 'Next.js', 'TypeScript', 'Python', 'AWS', 'GCP', 'Docker', 'Kubernetes', 'Cloud-Native', 'DevOps', 'Cybersecurity', 'SOC & SIEM']

function Reveal({ children, className = '', delay = 0, dir = 'up' }: { children: ReactNode; className?: string; delay?: number; dir?: 'up' | 'left' | 'right' }) {
  const ref = useRef<HTMLDivElement>(null)
  const [, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    let done = false
    let timer: ReturnType<typeof setTimeout>
    let obs: IntersectionObserver | undefined
    const reveal = () => {
      if (done) return
      done = true
      el.classList.add('reveal-in')
      setShown(true)
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
      clearTimeout(timer)
    }
    const check = () => {
      if (done) return
      const r = el.getBoundingClientRect()
      if (r.top < window.innerHeight * 0.92 && r.bottom > 0) reveal()
    }
    check()
    window.addEventListener('scroll', check, { passive: true })
    window.addEventListener('resize', check)
    if ('IntersectionObserver' in window) {
      obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) check() }, { threshold: 0.1 })
      obs.observe(el)
    }
    // Timer-based safety net: fires regardless of scroll or frame compositing, so
    // content can never get stuck invisible even if scroll/IO events never arrive.
    timer = setTimeout(reveal, delay + 1100)
    return () => {
      window.removeEventListener('scroll', check)
      window.removeEventListener('resize', check)
      obs?.disconnect()
      clearTimeout(timer)
    }
  }, [delay])
  const base = dir === 'left' ? 'reveal-left' : dir === 'right' ? 'reveal-right' : 'reveal'
  return (
    <div ref={ref} className={`${base} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

export default function AboutClient() {
  return (
    <div className="relative min-h-screen text-white overflow-hidden" style={{ background: 'linear-gradient(180deg,#070b18 0%,#0b1224 45%,#080d1c 100%)' }}>

      {/* Living background: animated mesh blobs + panning grid */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 about-grid-pan opacity-[0.35]" style={{ maskImage: 'radial-gradient(ellipse 80% 60% at 50% 30%, #000 30%, transparent 75%)' }} />
        <div className="about-blob-1 absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(circle,#2563eb,transparent 70%)' }} />
        <div className="about-blob-2 absolute top-[24%] -right-40 w-[520px] h-[520px] rounded-full blur-3xl opacity-30" style={{ background: 'radial-gradient(circle,#7c3aed,transparent 70%)' }} />
        <div className="about-blob-3 absolute bottom-[-12%] left-[26%] w-[480px] h-[480px] rounded-full blur-3xl opacity-25" style={{ background: 'radial-gradient(circle,#06b6d4,transparent 70%)' }} />
      </div>

      {/* ===== HERO with background video ===== */}
      <section className="relative min-h-[92vh] flex items-center justify-center px-6 pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-[1]">
          <video className="ab-kenburns absolute inset-0 w-full h-full object-cover" autoPlay muted loop playsInline preload="auto">
            <source src="/media/etsy-hero-bg.mp4" type="video/mp4" />
          </video>
          {/* Dark premium overlay (also hides any baked-in caption in the source clip) */}
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 90% 80% at 50% 40%, rgba(7,11,24,0.72) 0%, rgba(7,11,24,0.9) 70%, #070b18 100%)' }} />
          <div className="absolute inset-x-0 top-0 h-40" style={{ background: 'linear-gradient(180deg,#070b18,transparent)' }} />
          <div className="absolute inset-x-0 bottom-0 h-40" style={{ background: 'linear-gradient(0deg,#070b18,transparent)' }} />
        </div>

        <div className="relative max-w-4xl mx-auto text-center">
          <Reveal>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold mb-7 backdrop-blur-md"
              style={{ background: 'rgba(59,130,246,0.12)', border: '1px solid rgba(96,165,250,0.35)', color: '#bfdbfe' }}>
              <Sparkles className="w-4 h-4" /> One founder · Four honest businesses · Zero shortcuts
            </span>
          </Reveal>
          <Reveal delay={90}>
            <h1 className="font-bold leading-[1.05] mb-6 tracking-tight" style={{ fontSize: 'clamp(2.6rem,7vw,5rem)', fontFamily: "'Space Grotesk','Outfit',sans-serif" }}>
              Not just a shop.<br />
              <span className="ab-grad-text">An ecosystem, built by hand.</span>
            </h1>
          </Reveal>
          <Reveal delay={170}>
            <p className="text-base sm:text-xl leading-relaxed max-w-2xl mx-auto mb-9" style={{ color: '#cbd5e1' }}>
              Curated AliExpress finds, instant-download Etsy printables, a Gumroad digital store, and Shopify stores
              built for real customers worldwide — every part designed, coded and shipped by one person.
            </p>
          </Reveal>
          <Reveal delay={250}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <a href="#founder" className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white transition-all hover:-translate-y-0.5"
                style={{ background: 'linear-gradient(135deg,#3b82f6,#6366f1)', boxShadow: '0 10px 34px rgba(59,130,246,0.45)' }}>
                Meet the founder <ChevronDown className="w-5 h-5 group-hover:translate-y-0.5 transition-transform" />
              </a>
              <Link href="/products/" className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold transition-all hover:-translate-y-0.5 backdrop-blur-md"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', color: '#e2e8f0' }}>
                Browse the shop <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={330}>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-10 text-xs sm:text-sm" style={{ color: '#94a3b8' }}>
              <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" style={{ color: '#34d399' }} /> Verified suppliers only</span>
              <span className="inline-flex items-center gap-1.5"><Code2 className="w-4 h-4" style={{ color: '#60a5fa' }} /> Engineered, not dropshipped</span>
              <span className="inline-flex items-center gap-1.5"><Cloud className="w-4 h-4" style={{ color: '#a78bfa' }} /> Cloud-native & AI-built</span>
            </div>
          </Reveal>
        </div>

        <a href="#what-we-do" aria-label="Scroll down" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1" style={{ color: '#64748b' }}>
          <span className="text-[11px] uppercase tracking-widest">Scroll</span>
          <ChevronDown className="ab-scroll-dot w-5 h-5" />
        </a>
      </section>

      {/* ===== WHAT WE DO ===== */}
      <section id="what-we-do" className="relative max-w-6xl mx-auto px-6 py-20 scroll-mt-24">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <span className="font-semibold text-xs uppercase tracking-[0.2em] mb-3 block" style={{ color: '#60a5fa' }}>What We Do</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4" style={{ fontFamily: "'Space Grotesk','Outfit',sans-serif" }}>
            One shop, <span className="ab-grad-text">four ways to get value</span>
          </h2>
          <p className="leading-relaxed" style={{ color: '#94a3b8' }}>
            Whether you want an honestly-reviewed AliExpress find, an instant-download printable, a done-for-you creator
            toolkit, or a Shopify store built from scratch — it&apos;s all built and run by one person, held to the same
            standard of honesty.
          </p>
        </Reveal>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {BUSINESS_LINES.map((b, i) => (
            <Reveal key={b.name} delay={i * 90}>
              <div className="ab-card group relative h-full rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1.5"
                style={{ background: 'rgba(255,255,255,0.035)', border: '1px solid rgba(255,255,255,0.09)', backdropFilter: 'blur(14px)' }}>
                <div className="ab-glow-pulse absolute -right-12 -top-12 w-40 h-40 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ background: b.accent }} />
                <span className="absolute top-6 right-7 text-6xl font-black leading-none select-none" style={{ color: 'rgba(255,255,255,0.05)', fontFamily: "'Space Grotesk',sans-serif" }}>{`0${i + 1}`}</span>
                <div className="relative w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                  style={{ background: `${b.accent}1f`, border: `1px solid ${b.ring}` }}>
                  <b.icon className="w-7 h-7" style={{ color: b.accent }} />
                </div>
                <h3 className="relative text-xl font-bold mb-2" style={{ fontFamily: "'Space Grotesk','Outfit',sans-serif" }}>{b.name}</h3>
                <p className="relative text-sm leading-relaxed mb-5" style={{ color: '#94a3b8' }}>{b.desc}</p>
                <Link href={b.href} className="relative inline-flex items-center gap-1.5 text-sm font-bold transition-all group-hover:gap-2.5" style={{ color: b.accent }}>
                  {b.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="relative py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 rounded-3xl p-6 sm:p-8"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(14px)' }}>
            {[{ v:'8K+', l:'Customers', icon: Users, c:'#60a5fa' },{ v:'4', l:'Business Lines', icon: TrendingUp, c:'#34d399' },{ v:'4.9★', l:'Avg Rating', icon: Star, c:'#fbbf24' },{ v:'100%', l:'Verified', icon: Award, c:'#a78bfa' }].map(({ v, l, icon: Icon, c }, i) => (
              <Reveal key={l} delay={i * 70} className="text-center">
                <Icon className="w-6 h-6 mx-auto mb-2" style={{ color: c }} />
                <p className="text-3xl sm:text-4xl font-black" style={{ fontFamily: "'Space Grotesk',sans-serif", color: c }}>{v}</p>
                <p className="text-xs mt-1" style={{ color: '#94a3b8' }}>{l}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FOUNDER ===== */}
      <section id="founder" className="relative py-24 max-w-6xl mx-auto px-6 scroll-mt-24">
        <Reveal className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold backdrop-blur-md"
            style={{ background: 'rgba(124,58,237,0.14)', border: '1px solid rgba(167,139,250,0.35)', color: '#ddd6fe' }}>
            <Sparkles className="w-4 h-4" /> Meet the Founder
          </span>
        </Reveal>
        <div className="grid md:grid-cols-[400px_1fr] gap-12 lg:gap-16 items-center">
          <Reveal dir="left">
            <div className="relative mx-auto md:mx-0 max-w-[400px] group">
              <div className="ab-glow-pulse absolute -inset-6 rounded-[2.5rem] blur-3xl opacity-60" style={{ background: 'radial-gradient(circle,#3b82f6,#7c3aed,transparent 70%)' }} />
              <div className="ab-ring relative rounded-[1.9rem] p-[3px] shadow-2xl">
                <img src="/images/founder-poster.jpg" alt="Hafiz Naveed Uddin — Agentic AI Developer, Cloud Architect and founder of IBRAHIM’S SHOP"
                  className="relative z-10 w-full h-auto rounded-[1.7rem] object-contain bg-[#070b18] transition-transform duration-500 group-hover:scale-[1.015]"
                  loading="eager" decoding="async" />
              </div>
              <span className="absolute z-20 -bottom-4 -right-3 sm:-right-5 inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-white shadow-2xl"
                style={{ background: 'linear-gradient(135deg,#3b82f6,#7c3aed)' }}>
                <Sparkles className="w-3.5 h-3.5" /> Founder &amp; Architect
              </span>
            </div>
          </Reveal>
          <Reveal dir="right" delay={120}>
            <h2 className="text-3xl sm:text-4xl font-bold mb-1" style={{ fontFamily: "'Space Grotesk','Outfit',sans-serif" }}>Hafiz Naveed Uddin</h2>
            <p className="text-sm sm:text-base font-semibold mb-6 ab-grad-text">
              Agentic AI Developer &amp; Architect · Full-Stack Engineer · Cloud &amp; DevOps Architect · Cybersecurity Specialist · AI Native Cloud Architect · Cloud AI Engineer
            </p>
            <div className="space-y-4 leading-relaxed text-sm sm:text-[15px]" style={{ color: '#cbd5e1' }}>
              <p>
                By trade I build autonomous AI systems, production web apps and cloud infrastructure. IBRAHIM&apos;S SHOP is
                where that same craft went into building an entire ecommerce ecosystem — not just running one store,
                but architecting four: this website, the Etsy shop, the Gumroad digital store and Shopify Studio — end to end,
                by myself.
              </p>
              <p>
                <strong className="text-white">As an AI Native Cloud Architect</strong>, I don&apos;t just use AI tools — I
                design the systems around them: agentic workflows (MCP), cloud-native deployment pipelines (AWS, GCP,
                Docker, Kubernetes), and the automation that lets one person run four real businesses without cutting
                corners on quality. Every line of code, every product page, every deployment on this site was engineered,
                tested and shipped by me.
              </p>
              <p>
                That&apos;s the standard behind everything here: no dropshipping, no filler, no fabricated reviews — real
                products, real code, and real hours put into getting it right.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-7">
              {['Agentic AI (MCP)', 'Full-Stack — Next.js & Python', 'Cloud & DevOps — AWS, GCP, Docker, K8s', 'Cybersecurity — SOC & SIEM'].map(skill => (
                <span key={skill} className="px-3 py-1.5 rounded-full text-xs font-semibold transition-all hover:-translate-y-0.5"
                  style={{ background: 'rgba(96,165,250,0.1)', color: '#bfdbfe', border: '1px solid rgba(96,165,250,0.28)' }}>
                  {skill}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ===== TECH MARQUEE ===== */}
      <section className="relative py-8 overflow-hidden">
        <div className="ab-marquee relative" style={{ maskImage: 'linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)' }}>
          <div className="ab-marquee-track gap-4">
            {[...TECH_STACK, ...TECH_STACK].map((t, i) => (
              <span key={i} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.09)', color: '#cbd5e1' }}>
                <span className="w-1.5 h-1.5 rounded-full" style={{ background: '#60a5fa' }} /> {t}
              </span>
            ))}
          </div>
        </div>
      </section>

      <div className="relative">
        <StudioPromo />
      </div>
    </div>
  )
}
