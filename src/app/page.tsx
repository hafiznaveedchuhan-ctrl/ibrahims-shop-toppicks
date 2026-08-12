'use client'
import Link from 'next/link'
import {
  ExternalLink, ArrowRight, Sparkles, ShieldCheck, Code2, Cloud, Store, Package,
  Rocket, ShoppingCart, Palette, Play, Tag, BookOpen, Star, Camera, ChevronRight,
} from 'lucide-react'
import NewsletterSignup from '@/components/NewsletterSignup'

/* ------------------------------------------------------------------ *
 * HOME = the hub. A strong brand intro + the founder story, then one
 * clear section per channel (strong content → redirect link).
 * The global <Footer/> lives in layout.tsx and is intentionally left
 * untouched.
 * ------------------------------------------------------------------ */

type Channel = {
  key: string
  tag: string
  title: string
  intro: string
  bullets: string[]
  href: string
  cta: string
  accent: string
  accentSoft: string
  icon: React.ReactNode
  image?: string
  imageAlt?: string
  youtube?: string
}

const CHANNELS: Channel[] = [
  {
    key: 'etsy-physical',
    tag: 'Etsy · Handmade',
    title: 'Handmade Pakistani Heritage Crafts',
    intro:
      'Hand-painted Truck Art desk sets, mirror-work cushion covers, Sindhi Ajrak scarves and hand-stitched Ralli quilts — each piece made by our own family artisans in Karachi using craft traditions passed down for generations. These are not factory products. They are living folk art you can use every day.',
    bullets: [
      'Hand-painted Truck Art desk sets',
      'Shisha mirror-work & Ajrak block-print',
      'Sindhi Ralli patchwork quilts',
      'FREE worldwide DHL shipping · duties pre-paid · 30-day returns',
    ],
    href: '/etsy-physical/',
    cta: 'Explore the Physical Shop',
    accent: '#d97706',
    accentSoft: 'rgba(217,119,6,0.10)',
    icon: <Palette className="w-6 h-6" />,
    image: '/presentations/preview-truck-art.png',
    imageAlt: 'Hand-painted Pakistani Truck Art desk gift set',
  },
  {
    key: 'etsy-digital',
    tag: 'Etsy · Instant Download',
    title: 'Instant-Download Printables & Trackers',
    intro:
      'Health & symptom trackers (PCOS, migraine, chronic illness, ADHD), habit and meal planners, and authentic South Asian recipe books — built around real problems. Every file is clean, tested and pretty enough that you will actually use it. Buy once, print forever, nothing is posted.',
    bullets: [
      'PCOS, migraine, chronic-illness & ADHD trackers',
      'Planners, journals & recipe books',
      '4 print sizes · multiple colours · instant download',
      'Made, tested and shipped by me — no filler',
    ],
    href: '/etsy/',
    cta: 'Explore the Digital Shop',
    accent: '#7c3aed',
    accentSoft: 'rgba(124,58,237,0.10)',
    icon: <Store className="w-6 h-6" />,
    youtube: 'sMZjewLZIds',
  },
  {
    key: 'digital-store',
    tag: 'Gumroad · Digital',
    title: 'Ready-to-Use Digital Systems',
    intro:
      'AI prompt packs, automation playbooks, Canva templates and creator toolkits — the systems behind the results, for creators, coaches and solopreneurs. Instant access, delivered securely via Gumroad.',
    bullets: [
      'AI Solopreneur & Automation toolkits',
      'Pinterest-to-Profit & growth playbooks',
      'Instant access · delivered via Gumroad',
    ],
    href: '/digital-store/',
    cta: 'Visit the Digital Store',
    accent: '#c026d3',
    accentSoft: 'rgba(192,38,211,0.10)',
    icon: <Package className="w-6 h-6" />,
  },
  {
    key: 'shopify-studio',
    tag: 'Service · Shopify',
    title: 'Shopify Stores That Sell — Built With AI',
    intro:
      'I design and build launch-ready, pixel-perfect Shopify stores for real businesses — clean migrations, custom themes and conversion-focused builds. Powered by agentic AI and cloud-native engineering, delivered end to end by one architect.',
    bullets: [
      'Custom, conversion-focused Shopify builds',
      'Zero-downtime migrations (WooCommerce → Shopify)',
      'SEO-safe URLs, pixels & analytics set up',
      'Private staging link · revisions included',
    ],
    href: '/shopify-studio/',
    cta: 'See Shopify Studio',
    accent: '#0d9488',
    accentSoft: 'rgba(13,148,136,0.10)',
    icon: <Rocket className="w-6 h-6" />,
  },
  {
    key: 'aliexpress',
    tag: 'Affiliate · AliExpress',
    title: 'Hand-Picked AliExpress Finds',
    intro:
      'Honestly-researched, highly-rated AliExpress products — verified sellers, fair and transparent prices, free worldwide shipping. No fabricated reviews, no filler; just real finds that solve real problems, each linking to its live listing so you can check the ratings yourself.',
    bullets: [
      'Verified AliExpress suppliers only',
      'Every listing links to live, real reviews',
      'Free worldwide shipping · buyer protection',
    ],
    href: '/products/',
    cta: 'Browse All Products',
    accent: '#2563eb',
    accentSoft: 'rgba(37,99,235,0.10)',
    icon: <ShoppingCart className="w-6 h-6" />,
    image: '/images/MASK-NEW2.jpg',
    imageAlt: 'Hand-picked AliExpress product — LED light therapy face mask',
  },
]

const MORE_LINKS = [
  { label: 'Promotions', desc: 'Live deals & price drops', href: '/promotions/', icon: <Tag className="w-5 h-5" />, accent: '#f43f5e' },
  { label: 'Lookbook', desc: 'The full 2026 collection', href: '/lookbook/', icon: <Camera className="w-5 h-5" />, accent: '#7c3aed' },
  { label: 'Reviews', desc: 'What real buyers say', href: '/reviews/', icon: <Star className="w-5 h-5" />, accent: '#f59e0b' },
  { label: 'Blog', desc: 'Guides & buyer tips', href: '/blog/', icon: <BookOpen className="w-5 h-5" />, accent: '#0d9488' },
]

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg,#f0f9ff 0%,#fdf4ff 50%,#fff7ed 100%)' }}>

      {/* ─────────────────────────── HERO ─────────────────────────── */}
      <section className="relative pt-32 pb-16 text-center overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }} />
        <div className="absolute top-40 right-10 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{ background: 'linear-gradient(135deg,#2563eb,#0d9488)' }} />
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-15 blur-3xl" style={{ background: 'linear-gradient(135deg,#f59e0b,#f43f5e)' }} />

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm" style={{ background: 'linear-gradient(135deg,#7c3aed22,#f43f5e22)', color: '#7c3aed', border: '1px solid #7c3aed33' }}>
            <Sparkles className="w-4 h-4" />
            One founder · Five honest businesses · Zero shortcuts
          </div>

          <h1 className="hero-title mb-5" style={{ color: '#0f172a' }}>
            <span style={{ color: '#0f172a' }}>Not just a shop —</span>
            <br />
            <span style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>a hand-built ecommerce ecosystem</span>
          </h1>

          <p className="text-lg sm:text-xl mb-4 max-w-3xl mx-auto" style={{ color: '#475569' }}>
            Handmade Pakistani heritage crafts, instant-download Etsy printables, a Gumroad digital store,
            done-for-you Shopify builds, and honestly-researched AliExpress finds — every part designed,
            coded and shipped by one person.
          </p>
          <p className="text-base sm:text-lg font-bold mb-9" style={{ color: '#0f172a' }}>
            🇺🇸 USA · 🇬🇧 UK · 🇩🇪 Germany · 🇧🇷 Brazil · 🇰🇷 Korea · 🇨🇦 Canada · 🌍 Worldwide
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#channels" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg">
              <Sparkles className="w-5 h-5" />
              Explore Everything We Do
            </a>
            <a href="#founder" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg"
              style={{ background: 'white', color: '#0f172a', border: '2px solid #e2e8f0', boxShadow: '0 4px 15px rgba(0,0,0,0.08)' }}>
              Meet the Founder
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-9 text-xs sm:text-sm" style={{ color: '#64748b' }}>
            <span className="inline-flex items-center gap-1.5"><ShieldCheck className="w-4 h-4" style={{ color: '#059669' }} /> Verified suppliers only</span>
            <span className="inline-flex items-center gap-1.5"><Code2 className="w-4 h-4" style={{ color: '#2563eb' }} /> Engineered, not dropshipped</span>
            <span className="inline-flex items-center gap-1.5"><Cloud className="w-4 h-4" style={{ color: '#7c3aed' }} /> Cloud-native & AI-built</span>
          </div>
        </div>
      </section>

      {/* ─────────────────────── WHY IBRAHIM'S SHOP ─────────────────────── */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { icon: <Sparkles className="w-6 h-6" />, t: 'What you get', d: 'Five value lines under one roof — crafts, printables, digital systems, store builds and honest AliExpress picks.', c: '#7c3aed' },
            { icon: <ShieldCheck className="w-6 h-6" />, t: 'Why it’s different', d: 'No dropshipping, no filler, no fabricated reviews. Real products, real code, real hours put into getting it right.', c: '#059669' },
            { icon: <Store className="w-6 h-6" />, t: 'Why buy here', d: 'Free worldwide shipping on handmade, instant delivery on digital, and a founder who replies within 24 hours.', c: '#2563eb' },
          ].map((s, i) => (
            <div key={i} className="product-card p-6 text-center">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{ background: s.c + '18', color: s.c }}>{s.icon}</div>
              <h3 className="font-bold text-lg mb-2" style={{ color: '#0f172a' }}>{s.t}</h3>
              <p className="text-sm leading-relaxed" style={{ color: '#475569' }}>{s.d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ─────────────────────────── FOUNDER ─────────────────────────── */}
      <section id="founder" className="py-16 px-6 scroll-mt-24" style={{ background: 'linear-gradient(180deg,#0b1224,#070b18)' }}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-[360px_1fr] gap-10 lg:gap-14 items-center text-white">
          <div className="relative mx-auto md:mx-0 max-w-[360px]">
            <div className="absolute -inset-5 rounded-[2.5rem] blur-3xl opacity-60" style={{ background: 'radial-gradient(circle,#3b82f6,#7c3aed,transparent 70%)' }} />
            <div className="relative rounded-[1.9rem] p-[3px] shadow-2xl" style={{ background: 'linear-gradient(135deg,#3b82f6,#7c3aed)' }}>
              <img src="/images/founder-poster.jpg" alt="Hafiz Naveed Uddin — founder of IBRAHIM’S SHOP"
                className="relative z-10 w-full h-auto rounded-[1.7rem] object-cover bg-[#070b18]" loading="eager" decoding="async" />
            </div>
            <span className="absolute z-20 -bottom-4 -right-3 inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold text-white shadow-2xl" style={{ background: 'linear-gradient(135deg,#3b82f6,#7c3aed)' }}>
              <Sparkles className="w-3.5 h-3.5" /> Founder & Architect
            </span>
          </div>

          <div>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-semibold mb-5 backdrop-blur-md" style={{ background: 'rgba(124,58,237,0.14)', border: '1px solid rgba(167,139,250,0.35)', color: '#ddd6fe' }}>
              <Sparkles className="w-4 h-4" /> Meet the Founder
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mb-1">Hafiz Naveed Uddin</h2>
            <p className="text-sm sm:text-base font-semibold mb-5 ab-grad-text">
              Agentic AI Developer &amp; Architect · Full-Stack Engineer · Cloud &amp; DevOps Architect · Cybersecurity Specialist
            </p>
            <div className="space-y-4 leading-relaxed text-sm sm:text-[15px]" style={{ color: '#cbd5e1' }}>
              <p>
                By trade I build autonomous AI systems, production web apps and cloud infrastructure.
                IBRAHIM&apos;S SHOP is where that same craft went into building an entire ecommerce ecosystem —
                not just running one store, but architecting five: this website, the Etsy crafts &amp; printables shops,
                the Gumroad digital store and Shopify Studio — end to end, by myself.
              </p>
              <p>
                <strong className="text-white">As an AI Native Cloud Architect</strong>, I don&apos;t just use AI tools — I
                design the systems around them: agentic workflows (MCP), cloud-native pipelines (AWS, GCP, Docker,
                Kubernetes) and the automation that lets one person run five real businesses without cutting corners.
                Every product page, every file and every deployment here was engineered, tested and shipped by me.
              </p>
              <p>
                That&apos;s the standard behind everything: no dropshipping, no filler, no fabricated reviews — real
                products, real code, and real hours put into getting it right.
              </p>
            </div>
            <div className="flex flex-wrap gap-2 mt-6">
              {['Agentic AI (MCP)', 'Full-Stack — Next.js & Python', 'Cloud & DevOps — AWS, GCP, K8s', 'Cybersecurity — SOC & SIEM'].map(skill => (
                <span key={skill} className="px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: 'rgba(96,165,250,0.1)', color: '#bfdbfe', border: '1px solid rgba(96,165,250,0.28)' }}>{skill}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─────────────────────────── CHANNELS ─────────────────────────── */}
      <section id="channels" className="py-16 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14 max-w-2xl mx-auto">
            <span className="section-label">🧭 Everything Under One Roof</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-3" style={{ color: '#0f172a' }}>Five Ways to Shop &amp; Work With Me</h2>
            <p style={{ color: '#64748b' }}>Read what each one is about, then jump straight to it. Every link opens its own full page.</p>
          </div>

          <div className="space-y-10">
            {CHANNELS.map((c, i) => (
              <ChannelBlock key={c.key} channel={c} flip={i % 2 === 1} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── MORE LINKS ─────────────────────────── */}
      <section className="py-14 px-6" style={{ background: 'linear-gradient(135deg,#f0f9ff,#fdf4ff)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="section-label">📚 More From Ibrahim’s Shop</span>
            <h2 className="text-2xl sm:text-3xl font-bold mt-4" style={{ color: '#0f172a' }}>Explore Deals, Reviews &amp; Guides</h2>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {MORE_LINKS.map(m => (
              <Link key={m.href} href={m.href} className="group product-card p-6 flex flex-col items-start transition-all hover:-translate-y-1">
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-3" style={{ background: m.accent + '18', color: m.accent }}>{m.icon}</div>
                <h3 className="font-bold text-base mb-1" style={{ color: '#0f172a' }}>{m.label}</h3>
                <p className="text-xs mb-3 flex-1" style={{ color: '#64748b' }}>{m.desc}</p>
                <span className="text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: m.accent }}>
                  Open <ChevronRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────────── NEWSLETTER ─────────────────────────── */}
      <section className="py-16 px-6">
        <NewsletterSignup />
      </section>

      {/* ─────────────────────────── FINAL CTA ─────────────────────────── */}
      <section className="py-16 sm:py-20 px-6 text-center" style={{ background: 'linear-gradient(135deg,#0f172a,#1e1b4b)' }}>
        <div className="max-w-3xl mx-auto">
          <span className="text-4xl mb-4 block">🛒</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">One Shop. Five Ways to Get Value.</h2>
          <p className="text-lg mb-2" style={{ color: '#94a3b8' }}>Handmade crafts, instant printables, digital systems, Shopify builds &amp; honest AliExpress picks.</p>
          <p className="text-sm mb-8" style={{ color: '#cbd5e1' }}>Curated for shoppers across USA, UK, Germany, Brazil, Korea, Canada &amp; worldwide.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#channels" className="btn-primary inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-lg">
              <Sparkles className="w-5 h-5" />
              Explore Everything
            </a>
            <a href="/shop-now/" className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-lg"
              style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '2px solid rgba(255,255,255,0.2)' }}>
              Quick Shop All Links
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <p className="mt-6 text-xs" style={{ color: '#cbd5e1' }}>*Affiliate disclosure: we earn commission from qualifying AliExpress purchases. Your price stays exactly the same.</p>
        </div>
      </section>

    </div>
  )
}

/* ------------------------------------------------------------------ */
function ChannelBlock({ channel: c, flip, index }: { channel: Channel; flip: boolean; index: number }) {
  return (
    <div className="product-card overflow-hidden">
      <div className={`grid md:grid-cols-2 gap-0 items-stretch ${flip ? 'md:[direction:rtl]' : ''}`}>

        {/* Media side */}
        <div className="relative min-h-[240px] md:min-h-[340px] [direction:ltr]" style={{ background: `linear-gradient(135deg,${c.accent}14,${c.accent}05)` }}>
          {c.youtube ? (
            <iframe
              className="absolute inset-0 w-full h-full"
              src={`https://www.youtube.com/embed/${c.youtube}`}
              title={`${c.title} — video`}
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          ) : c.image ? (
            <img src={c.image} alt={c.imageAlt || c.title} loading="lazy" decoding="async"
              className="absolute inset-0 w-full h-full object-cover" />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center [direction:ltr]">
              <div className="w-28 h-28 rounded-3xl flex items-center justify-center" style={{ background: `${c.accent}1a`, border: `1px solid ${c.accent}33`, color: c.accent }}>
                <span className="[&>svg]:w-14 [&>svg]:h-14">{c.icon}</span>
              </div>
            </div>
          )}
          <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold text-white shadow-md [direction:ltr]" style={{ background: c.accent }}>
            {c.icon && <span className="w-3.5 h-3.5 flex items-center justify-center">{c.youtube ? <Play className="w-3.5 h-3.5" /> : c.icon}</span>}
            {c.tag}
          </span>
        </div>

        {/* Content side */}
        <div className="p-7 sm:p-9 flex flex-col [direction:ltr]">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0" style={{ background: c.accentSoft, color: c.accent }}>{c.icon}</div>
            <span className="text-6xl font-black leading-none select-none" style={{ color: c.accentSoft, fontFamily: "'Space Grotesk',sans-serif" }}>{`0${index + 1}`}</span>
          </div>
          <h3 className="text-2xl font-bold mb-3 leading-snug" style={{ color: '#0f172a' }}>{c.title}</h3>
          <p className="text-sm sm:text-[15px] leading-relaxed mb-4" style={{ color: '#475569' }}>{c.intro}</p>
          <ul className="space-y-2 mb-6">
            {c.bullets.map((b, i) => (
              <li key={i} className="flex items-start gap-2 text-sm" style={{ color: '#334155' }}>
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: c.accent }} />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <Link href={c.href} className="mt-auto self-start inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white transition-all hover:-translate-y-0.5"
            style={{ background: `linear-gradient(135deg,${c.accent},#7c3aed)`, boxShadow: `0 8px 24px ${c.accent}44` }}>
            {c.cta} <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}
