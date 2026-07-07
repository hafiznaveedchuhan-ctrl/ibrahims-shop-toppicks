'use client'
import { useState } from 'react'
import Link from 'next/link'
import { ShoppingCart, Star, Shield, Truck, Globe, ArrowRight, Check, Sparkles, Tag, Heart, BadgePercent, Copy } from 'lucide-react'

const deals = [
  {
    id: 'necklace',
    emoji: '💎',
    badge: "🔥 Editor's Pick",
    name: 'Moissanite Tennis Necklace',
    tagline: 'The $30 Necklace Everyone Thinks Cost $3,000',
    hook: 'That timeless “old money” sparkle everyone is chasing — without the diamond price tag.',
    story: 'You have seen it everywhere: the single elegant line of stones resting at the collarbone. It is the secret behind the whole quiet-luxury look. The catch? A real diamond version costs thousands. This GRA-certified moissanite version gives you the exact same sparkle — set in genuine 925 sterling silver with an 18k white-gold finish — for a tiny fraction of the price.',
    description: 'Moissanite actually throws more fire and brilliance than a diamond, and only a jeweler with tools could ever tell the difference. Layer it, wear it to a wedding, or make it your everyday signature. Real silver. Real sparkle. Unreal price.',
    bullets: [
      'GRA-certified moissanite — verified quality',
      'Genuine 925 sterling silver, 18k white-gold finish',
      'Secure 3-claw setting, sparkles from every angle',
      'Free worldwide shipping',
    ],
    rating: 4.8, sold: '348+', discount: 57,
    link: 'https://s.click.aliexpress.com/e/_c3msdXsv',
    code: '3QP8N3Q3U6CF',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=80',
    fallback: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=900&q=80',
    accent: '#b8860b', accentSoft: 'rgba(184,134,11,0.14)',
    gradient: 'linear-gradient(135deg, #6d214f, #b8860b)',
    glow: 'rgba(184,134,11,0.3)',
  },
  {
    id: 'harness',
    emoji: '🐕',
    badge: '⭐ 4.9 Rated · 1,200+ Loved',
    name: 'No-Pull Dog Harness',
    tagline: 'The Harness That Finally Made Walks Enjoyable',
    hook: 'If your dog walks YOU instead of the other way around — the problem is the harness, not the dog.',
    story: 'Pulling is the number one frustration for dog parents, and most people blame their pup. The truth is a basic collar or back-clip harness actually triggers the urge to pull harder. This no-pull design uses a gentle front clip that calmly redirects your dog — no choking, no pain — turning chaotic walks into the peaceful time they were meant to be.',
    description: 'Thickly padded, breathable, and fully adjustable with bright reflective strips for safe early-morning and night walks. A sturdy top handle gives you instant control and helps your dog into the car or over rocks. Secure step-in design even the “Houdini” escape artists cannot back out of.',
    bullets: [
      'Front + back clip — train, then cruise',
      'Padded, breathable chest — comfy on long walks',
      '3M reflective strips for night-walk safety',
      'Sturdy control handle + free worldwide shipping',
    ],
    rating: 4.9, sold: '1,220+', discount: 54,
    link: 'https://s.click.aliexpress.com/e/_c4DDBnkp',
    code: 'RFMHFZOYWY6U',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=900&q=80',
    fallback: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=900&q=80',
    accent: '#c2410c', accentSoft: 'rgba(194,65,12,0.14)',
    gradient: 'linear-gradient(135deg, #c2410c, #f59e0b)',
    glow: 'rgba(194,65,12,0.3)',
  },
]

export default function PromotionsPage() {
  return (
    <main className="min-h-screen" style={{ background: 'linear-gradient(135deg, #0f0a1a 0%, #1a0a2e 50%, #0a1628 100%)' }}>

      {/* HERO */}
      <section className="relative overflow-hidden pt-32 pb-16 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-20 blur-3xl" style={{ background: 'radial-gradient(circle, #b8860b, transparent)' }} />
          <div className="absolute top-20 right-1/4 w-80 h-80 rounded-full opacity-15 blur-3xl" style={{ background: 'radial-gradient(circle, #f43f5e, transparent)' }} />
          <div className="absolute bottom-0 left-1/2 w-96 h-64 rounded-full opacity-10 blur-3xl" style={{ background: 'radial-gradient(circle, #10b981, transparent)' }} />
        </div>

        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full mb-8 text-sm font-semibold"
            style={{ background: 'rgba(244,63,94,0.18)', border: '1px solid rgba(244,63,94,0.4)', color: '#fda4af' }}>
            <BadgePercent className="w-4 h-4" />
            Limited-Time Mega Deals — Up to 57% OFF + Secret Codes
            <BadgePercent className="w-4 h-4" />
          </div>

          <h1 className="font-bold leading-tight mb-6 text-white" style={{ fontSize: 'clamp(38px, 6vw, 68px)', fontFamily: "'Space Grotesk', sans-serif" }}>
            Hand-Picked Deals,<br />
            <span style={{ background: 'linear-gradient(135deg, #f43f5e, #b8860b)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              Built to Be Loved.
            </span>
          </h1>

          <p className="text-xl leading-relaxed mx-auto mb-10 max-w-2xl" style={{ color: '#94a3b8' }}>
            We don’t list everything — only the few products worth your money.
            Verified suppliers, real reviews, and an <strong style={{ color: '#e2e8f0' }}>extra discount code</strong> on every single one.
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            {[
              { icon: <Star className="w-5 h-5" />, val: '4.8–4.9 ★', label: 'Verified Ratings', color: '#f59e0b' },
              { icon: <Globe className="w-5 h-5" />, val: 'Worldwide', label: 'Free Shipping', color: '#10b981' },
              { icon: <Tag className="w-5 h-5" />, val: 'Up to 57%', label: 'OFF + Code', color: '#f43f5e' },
              { icon: <Shield className="w-5 h-5" />, val: 'Trusted', label: 'AliExpress Buyer Protection', color: '#7c3aed' },
            ].map((s, i) => (
              <div key={i} className="text-center">
                <div className="flex items-center justify-center gap-1 font-bold text-xl mb-1" style={{ color: s.color }}>
                  {s.icon} {s.val}
                </div>
                <div className="text-xs" style={{ color: '#64748b' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DEALS */}
      <section className="max-w-7xl mx-auto px-6 pb-24 space-y-20">
        {deals.map((d, idx) => (
          <DealCard key={d.id} deal={d} reverse={idx % 2 === 1} />
        ))}
      </section>

      {/* WHY TRUST */}
      <section className="py-20 px-6" style={{ background: 'rgba(255,255,255,0.03)', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-6xl mb-6">🤝</div>
          <h2 className="font-bold text-3xl text-white mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Why These Deals Are Different
          </h2>
          <p className="text-lg mb-8" style={{ color: '#94a3b8' }}>
            Every product here is hand-checked for high ratings, real order history, and genuine quality —
            then paired with an exclusive code for extra savings. No filler. No junk. Just things actually worth buying.
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            {['Verified suppliers', 'Real reviews', 'Extra discount codes', 'Free worldwide shipping'].map((t, i) => (
              <div key={i} className="flex items-center gap-2 text-sm font-semibold" style={{ color: '#fda4af' }}>
                <Check className="w-4 h-4" /> {t}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CROSS CTA */}
      <section className="py-16 px-6 text-center" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <p className="text-[#94a3b8] mb-4">Looking for more hand-picked finds?</p>
        <Link href="/products"
          className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-bold text-white transition-all hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #7c3aed, #f43f5e)' }}>
          Browse All Products <ArrowRight className="w-5 h-5" />
        </Link>
      </section>
    </main>
  )
}

function DealCard({ deal: d, reverse }: { deal: (typeof deals)[number], reverse: boolean }) {
  const [imgError, setImgError] = useState(false)
  const [copied, setCopied] = useState(false)

  const copyCode = () => {
    navigator.clipboard?.writeText(d.code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div id={d.id} className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>

      {/* IMAGE SIDE */}
      <div className="relative group">
        <div className="absolute -inset-4 rounded-3xl opacity-30 blur-2xl transition-opacity group-hover:opacity-50" style={{ background: d.glow }} />
        <div className="relative rounded-3xl overflow-hidden border" style={{ borderColor: `${d.accent}40` }}>
          <img loading="lazy" decoding="async"
            src={imgError ? d.fallback : d.image}
            alt={d.name}
            onError={() => setImgError(true)}
            className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
            style={{ aspectRatio: '4/5', background: '#160d22' }}
          />
          <div className="absolute top-4 left-4 px-4 py-2 rounded-full text-sm font-bold text-white" style={{ background: d.gradient }}>
            {d.badge}
          </div>
          <div className="absolute top-4 right-4 px-3 py-2 rounded-full text-sm font-extrabold text-white flex items-center gap-1" style={{ background: 'rgba(244,63,94,0.95)' }}>
            <Tag className="w-3.5 h-3.5" /> {d.discount}% OFF
          </div>
        </div>
      </div>

      {/* CONTENT SIDE */}
      <div>
        <div className="text-5xl mb-3">{d.emoji}</div>
        <h2 className="font-bold text-white mb-2" style={{ fontSize: 'clamp(26px, 3.5vw, 38px)', lineHeight: 1.15, fontFamily: "'Space Grotesk', sans-serif" }}>
          {d.name}
        </h2>
        <p className="text-xl font-semibold mb-4" style={{ color: d.accent }}>{d.tagline}</p>

        <p className="text-lg italic mb-4" style={{ color: '#cbd5e1' }}>“{d.hook}”</p>
        <p className="leading-relaxed mb-3" style={{ color: '#94a3b8' }}>{d.story}</p>
        <p className="leading-relaxed mb-6" style={{ color: '#94a3b8' }}>{d.description}</p>

        <div className="space-y-2 mb-6">
          {d.bullets.map((b: string, i: number) => (
            <div key={i} className="flex items-start gap-2">
              <Check className="w-5 h-5 mt-0.5 flex-shrink-0" style={{ color: d.accent }} />
              <span style={{ color: '#cbd5e1' }}>{b}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-5 mb-6">
          <div className="flex items-center gap-1 font-bold" style={{ color: '#f59e0b' }}>
            <Star className="w-5 h-5 fill-current" /> {d.rating}
          </div>
          <div className="text-sm" style={{ color: '#94a3b8' }}>{d.sold} sold</div>
          <div className="flex items-center gap-1 text-sm" style={{ color: '#10b981' }}>
            <Truck className="w-4 h-4" /> Free shipping
          </div>
        </div>

        {/* DISCOUNT CODE */}
        <div className="rounded-2xl p-4 mb-6 flex items-center justify-between gap-3" style={{ background: d.accentSoft, border: `1px dashed ${d.accent}` }}>
          <div>
            <div className="text-xs uppercase tracking-wide font-semibold mb-1" style={{ color: d.accent }}>Extra discount code</div>
            <div className="font-mono font-bold text-lg text-white tracking-wider">{d.code}</div>
            <div className="text-xs" style={{ color: '#94a3b8' }}>Apply at checkout for extra savings</div>
          </div>
          <button onClick={copyCode}
            className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl font-semibold text-sm text-white transition-all hover:scale-105"
            style={{ background: d.gradient }}>
            {copied ? <><Check className="w-4 h-4" /> Copied</> : <><Copy className="w-4 h-4" /> Copy</>}
          </button>
        </div>

        {/* CTA */}
        <a href={d.link} target="_blank" rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-2xl font-bold text-white text-lg transition-all hover:scale-105"
          style={{ background: d.gradient, boxShadow: `0 10px 30px ${d.glow}` }}>
          <ShoppingCart className="w-5 h-5" /> Shop This Deal <ArrowRight className="w-5 h-5" />
        </a>
        <p className="text-xs mt-3 flex items-center gap-1.5" style={{ color: '#64748b' }}>
          <Shield className="w-3.5 h-3.5" /> Secured by AliExpress Buyer Protection · ships worldwide
        </p>
      </div>
    </div>
  )
}
