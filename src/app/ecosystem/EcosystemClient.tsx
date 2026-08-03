import Link from 'next/link'
import { ShieldCheck, Globe2, Star, Truck, HeartPulse, Sparkles, Tv, Gem, TrendingUp, Store, Download, FileText, ArrowRight, Check, Play, BookOpen } from 'lucide-react'

const pillars = [
  {
    icon: ShieldCheck, accent: '#7c3aed', title: 'Trust & Global Infrastructure',
    points: [
      '4.9 average rating — every pick backed by thousands of verified buyer reviews',
      '100% verified suppliers — direct manufacturers, factory pricing, no middleman',
      'Worldwide delivery to 200+ countries (USA, UK, Germany, Canada, more)',
      'Full buyer protection — money-back guarantee & secure checkout',
    ],
  },
  {
    icon: HeartPulse, accent: '#ec4899', title: 'Health, Beauty & Wellness',
    points: [
      'LED + EMS face devices — salon-grade skin-lifting at home',
      'Smart posture correctors — fix the “9 hours at a desk” problem',
      'IPL hair removal — painless, salon results for less',
      'Korean beauty rituals — ice rollers & gua sha for the glass-skin look',
    ],
  },
  {
    icon: Tv, accent: '#0ea5e9', title: 'Smart Living & Aesthetic Trends',
    points: [
      '4K mini projectors — a 130-inch cinema for ~$60',
      'Aroma diffusers — ride the 2026 “signature scent” home trend',
      'Quiet-luxury jewelry — a $3,000 look for under $30',
      'Galaxy & RGB lighting — transform any room in minutes',
    ],
  },
  {
    icon: TrendingUp, accent: '#10b981', title: 'Digital Systems & Services',
    points: [
      'Pinterest-to-Profit System — turn pins into a real income stream',
      'AI Solopreneur Toolkit — same income, half the hours',
      'Etsy printables & trackers — instant-download digital products',
      'Shopify Studio — official partner store builds from $149',
    ],
  },
]

export default function EcosystemClient() {
  return (
    <main className="min-h-screen" style={{ background: 'linear-gradient(180deg,#f7f7fb 0%,#ffffff 45%)' }}>

      {/* Hero */}
      <section className="pt-28 pb-10 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-5"
            style={{ background: 'rgba(124,58,237,0.1)', color: '#7c3aed', border: '1px solid rgba(124,58,237,0.25)' }}>
            <Sparkles className="w-4 h-4" /> The 2026 Ecosystem
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-slate-900">
            What is <span className="ib-word-grad">Ibrahim’s Shop</span>?
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            One trusted place that hand-picks the best trending tech, beauty and lifestyle products —
            plus digital tools and services — so you skip the endless scrolling and buy with confidence.
          </p>
        </div>
      </section>

      {/* Videos — English + Urdu/Hindi */}
      <section className="px-6 pb-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-slate-900 mb-2">Watch the full story</h2>
          <p className="text-center text-slate-500 mb-8 max-w-xl mx-auto">A quick tour of the whole Ibrahim’s Shop ecosystem — pick your language.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { id: 'XN6GvgKmZcA', label: 'English', flag: '🇬🇧 🇺🇸' },
              { id: 'LxhtF0HfrbY', label: 'Urdu / Hindi', flag: '🇵🇰 🇮🇳' },
            ].map(v => (
              <div key={v.id}>
                <div className="flex items-center justify-center mb-3">
                  <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-bold"
                    style={{ background: 'rgba(124,58,237,0.1)', color: '#7c3aed', border: '1px solid rgba(124,58,237,0.25)' }}>
                    <Play className="w-3.5 h-3.5" /> {v.label} <span aria-hidden>{v.flag}</span>
                  </span>
                </div>
                <div className="relative w-full rounded-3xl overflow-hidden shadow-xl border border-slate-100 bg-black" style={{ paddingTop: '56.25%' }}>
                  <iframe className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${v.id}`}
                    title={`Ibrahim's Shop overview — ${v.label}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allowFullScreen />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="px-6 pb-8">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center text-slate-900 mb-2">Four pillars, one ecosystem</h2>
          <p className="text-center text-slate-500 mb-10 max-w-2xl mx-auto">Everything Ibrahim’s Shop offers, organised into what actually helps you.</p>
          <div className="grid md:grid-cols-2 gap-6">
            {pillars.map(p => {
              const Ico = p.icon
              return (
                <div key={p.title} className="bg-white rounded-2xl p-7 border border-slate-100 shadow-sm">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-flex w-12 h-12 rounded-xl items-center justify-center" style={{ background: `${p.accent}14` }}>
                      <Ico className="w-6 h-6" style={{ color: p.accent }} />
                    </span>
                    <h3 className="text-lg font-bold text-slate-900">{p.title}</h3>
                  </div>
                  <ul className="space-y-2.5">
                    {p.points.map(pt => (
                      <li key={pt} className="flex items-start gap-2.5 text-sm text-slate-600 leading-relaxed">
                        <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: p.accent }} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* How to use */}
      <section className="px-6 py-14">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center text-slate-900 mb-10">How to use Ibrahim’s Shop</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              ['1', 'Browse', 'Explore curated categories — tech, beauty, home, digital.'],
              ['2', 'Read reviews', 'Every pick has honest details, ratings and real buyer counts.'],
              ['3', 'Tap to buy', 'One click to the trusted store with buyer protection.'],
              ['4', 'Follow', 'Get daily fresh picks on Pinterest & YouTube.'],
            ].map(([n, t, d]) => (
              <div key={n} className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm text-center">
                <span className="inline-flex w-11 h-11 rounded-full items-center justify-center font-extrabold text-white mb-3"
                  style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }}>{n}</span>
                <h3 className="font-bold text-slate-900 mb-1">{t}</h3>
                <p className="text-sm text-slate-500 leading-relaxed">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources */}
      <section className="px-6 pb-16">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl md:text-3xl font-extrabold text-center text-slate-900 mb-8">Explore more</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <a href="/media/ibrahim-2026-ecosystem.pdf" target="_blank" rel="noopener noreferrer"
              className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center gap-4 transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="inline-flex w-12 h-12 rounded-xl items-center justify-center shrink-0" style={{ background: 'rgba(124,58,237,0.1)' }}>
                <Download className="w-6 h-6 text-purple-600" />
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900">2026 Ecosystem Deck</h3>
                <p className="text-sm text-slate-500">The full visual guide (PDF).</p>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-purple-600 transition-colors" />
            </a>
            <a href="/media/living-room-luxury-spa-2026.pdf" target="_blank" rel="noopener noreferrer"
              className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center gap-4 transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="inline-flex w-12 h-12 rounded-xl items-center justify-center shrink-0" style={{ background: 'rgba(236,72,153,0.1)' }}>
                <FileText className="w-6 h-6 text-pink-600" />
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900">Featured Article</h3>
                <p className="text-sm text-slate-500">Why Your Living Room Is the New Luxury Spa — 5 Trends of 2026.</p>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-pink-600 transition-colors" />
            </a>
            <a href="/media/ibrahim-2026-lookbook.pdf" target="_blank" rel="noopener noreferrer"
              className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm flex items-center gap-4 transition-all hover:-translate-y-1 hover:shadow-lg">
              <span className="inline-flex w-12 h-12 rounded-xl items-center justify-center shrink-0" style={{ background: 'rgba(245,158,11,0.12)' }}>
                <BookOpen className="w-6 h-6 text-amber-600" />
              </span>
              <div className="flex-1">
                <h3 className="font-bold text-slate-900">2026 Lookbook</h3>
                <p className="text-sm text-slate-500">The full visual product lookbook (PDF).</p>
              </div>
              <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-amber-600 transition-colors" />
            </a>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto text-center rounded-3xl p-10" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e,#f59e0b)' }}>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">Start with the best picks</h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">Browse hand-picked products, digital tools and trackers — all curated, all trusted.</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/products/" className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-xl font-bold shadow-lg transition-transform hover:scale-105 text-purple-700">
              <Star className="w-5 h-5" /> Explore Products
            </Link>
            <Link href="/etsy/" className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white border border-white/40 transition-colors hover:bg-white/10">
              <Store className="w-5 h-5" /> Etsy Digital Shop
            </Link>
          </div>
        </div>
      </section>
    </main>
  )
}
