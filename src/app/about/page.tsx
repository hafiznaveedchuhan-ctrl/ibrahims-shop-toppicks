import Link from 'next/link'
import { Star, TrendingUp, Award, Users, Store, Package, Rocket, ShoppingCart, ArrowRight, Sparkles } from 'lucide-react'
import StudioPromo from '@/components/StudioPromo'

export const metadata = {
  title: 'About — IBRAHIM’S SHOP | Affiliate, Etsy, Digital Store & Shopify Studio',
  description: 'One founder, four honest businesses — curated AliExpress finds, instant-download Etsy printables, a Gumroad digital store and Shopify Studio store-builds. Meet Hafiz Naveed Uddin.',
  alternates: { canonical: '/about' },
}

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

export default function AboutPage() {
  return (
    <div className="min-h-screen" style={{background: "linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fff7ed 100%)"}}>
      <section className="relative pt-32 pb-20 text-center overflow-hidden">
        <div className="absolute inset-0 bg-dots opacity-50" />
        <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-violet-500/6 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-8">
          <span className="text-6xl block mb-6 animate-float">🌿</span>
          <h1 className="font-playfair text-5xl font-bold text-slate-800 mb-4">
            About <span className="shimmer-green">IBRAHIM’S SHOP</span>
          </h1>
          <div className="divider divider-violet mx-auto mb-6" />
          <p className="font-outfit text-xl text-slate-500 leading-relaxed max-w-2xl mx-auto">
            One founder, four honest businesses — curated AliExpress finds, instant-download Etsy printables,
            a Gumroad digital store, and Shopify stores built for real customers worldwide.
          </p>
        </div>
      </section>

      {/* PLATFORM OVERVIEW */}
      <section className="max-w-6xl mx-auto px-8 py-8">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="font-outfit text-xs text-violet-400 uppercase tracking-widest mb-3 block">What We Do</span>
          <h2 className="font-playfair text-4xl font-bold text-slate-800 mb-5">
            One Shop, <span className="shimmer-gold">Four Ways to Get Value</span>
          </h2>
          <p className="font-outfit text-slate-500 leading-relaxed">
            IBRAHIM’S SHOP isn’t one store — it’s an ecosystem. Whether you want an honestly-reviewed AliExpress find,
            an instant-download printable, a done-for-you creator toolkit, or a Shopify store built from scratch,
            it’s all built and run by one person, held to the same standard of honesty.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {BUSINESS_LINES.map(b => (
            <div key={b.name} className="glass rounded-3xl p-8 border border-slate-200 hover-lift hover-glow-green transition-all group">
              <div className={`w-12 h-12 rounded-2xl ${b.bg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                <b.icon className="w-6 h-6" style={{ color: b.accent }} />
              </div>
              <h3 className="font-playfair text-xl font-bold text-slate-800 mb-2">{b.name}</h3>
              <p className="font-outfit text-sm text-slate-500 leading-relaxed mb-4">{b.desc}</p>
              <Link href={b.href} className="inline-flex items-center gap-1.5 font-outfit text-sm font-bold transition-colors hover:opacity-75" style={{ color: b.accent }}>
                {b.cta} <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-slate-900/40">
        <div className="max-w-4xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[{ v:'8K+', l:'Customers', icon: Users },{ v:'4', l:'Business Lines', icon: TrendingUp },{ v:'4.9★', l:'Avg Rating', icon: Star },{ v:'100%', l:'Verified', icon: Award }].map(({ v, l, icon: Icon }) => (
              <div key={l} className="glass rounded-2xl p-6 border border-slate-200 hover-lift hover-glow-green transition-all">
                <Icon className="w-6 h-6 text-emerald-400 mx-auto mb-3" />
                <p className="font-playfair text-3xl font-bold shimmer-gold">{v}</p>
                <p className="font-outfit text-xs text-slate-500 mt-1">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FOUNDER BIO */}
      <section className="py-20 max-w-6xl mx-auto px-8">
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold bg-white shadow-sm" style={{ color: '#7c3aed', border: '2px dashed rgba(124,58,237,0.35)' }}>
            <Sparkles className="w-4 h-4" /> Meet the Founder
          </span>
        </div>
        <div className="grid md:grid-cols-[380px_1fr] gap-10 lg:gap-16 items-start">
          <div className="relative mx-auto md:mx-0 max-w-[380px]">
            <div className="absolute -inset-3 rounded-[2rem] opacity-40 blur-2xl" style={{ background: 'linear-gradient(135deg,#7c3aed,#3b82f6)' }} />
            <img src="/images/founder-poster.jpg" alt="Hafiz Naveed Uddin — Agentic AI Developer, Cloud Architect and founder of IBRAHIM’S SHOP"
              className="relative w-full h-auto rounded-[1.75rem] shadow-2xl object-contain bg-slate-900"
              loading="eager" decoding="async" />
          </div>
          <div>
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
          </div>
        </div>
      </section>

      <StudioPromo />
    </div>
  )
}
