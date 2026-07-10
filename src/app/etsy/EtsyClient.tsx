'use client'
import { useState } from 'react'
import * as Lucide from 'lucide-react'
import { ArrowRight, Download, Star, Check, Clock, Store } from 'lucide-react'
import { etsyItems, ETSY_CATEGORIES, ETSY_SHOP } from '@/lib/etsy-data'

const ETSY_ORANGE = '#F1641E'

function Icon({ name, color }: { name: string; color: string }) {
  const Cmp = (Lucide as Record<string, any>)[name] ?? Lucide.Sparkles
  return <Cmp className="w-6 h-6" style={{ color }} strokeWidth={2} />
}

export default function EtsyClient() {
  const [active, setActive] = useState<string>('All')
  const cats = ['All', ...ETSY_CATEGORIES]
  const shown = active === 'All' ? etsyItems : etsyItems.filter(i => i.category === active)

  return (
    <main className="min-h-screen" style={{ background: 'linear-gradient(180deg,#fff7f2 0%,#ffffff 40%)' }}>

      {/* Hero */}
      <section className="pt-28 pb-12 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-bold mb-5"
            style={{ background: 'rgba(241,100,30,0.12)', color: ETSY_ORANGE, border: '1px solid rgba(241,100,30,0.3)' }}>
            <Store className="w-4 h-4" /> Coming soon on Etsy
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4" style={{ color: '#1f1f1f' }}>
            Instant-Download <span style={{ color: ETSY_ORANGE }}>Printables &amp; Trackers</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-7">
            Beautifully simple digital downloads that solve real problems — health &amp; pet trackers,
            planners, printables and templates. Made once, yours forever, ready to print in minutes.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <a href={ETSY_SHOP} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white shadow-lg transition-transform hover:scale-105"
              style={{ background: ETSY_ORANGE }}>
              <Store className="w-5 h-5" /> Visit our Etsy shop <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 mt-6 text-sm text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Download className="w-4 h-4" style={{ color: ETSY_ORANGE }} /> Instant download</span>
            <span className="inline-flex items-center gap-1.5"><Check className="w-4 h-4" style={{ color: ETSY_ORANGE }} /> Print unlimited</span>
            <span className="inline-flex items-center gap-1.5"><Star className="w-4 h-4" style={{ color: ETSY_ORANGE }} /> Made with care</span>
          </div>
        </div>
      </section>

      {/* Category filter */}
      <section className="px-6">
        <div className="max-w-6xl mx-auto flex flex-wrap justify-center gap-2.5 mb-10">
          {cats.map(c => (
            <button key={c} onClick={() => setActive(c)}
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all"
              style={active === c
                ? { background: ETSY_ORANGE, color: '#fff' }
                : { background: '#fff', color: '#555', border: '1px solid #eee' }}>
              {c}
            </button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 pb-20">
        <div className="max-w-6xl mx-auto grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {shown.map(item => (
            <div key={item.id}
              className="group bg-white rounded-2xl p-6 flex flex-col border border-slate-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <div className="flex items-start justify-between mb-4">
                <span className="inline-flex w-12 h-12 rounded-xl items-center justify-center"
                  style={{ background: `${item.accent}14` }}>
                  <Icon name={item.icon} color={item.accent} />
                </span>
                {item.badge && (
                  <span className="text-xs font-bold px-2.5 py-1 rounded-full"
                    style={{ background: `${item.accent}14`, color: item.accent }}>{item.badge}</span>
                )}
              </div>
              <span className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: item.accent }}>
                {item.category}
              </span>
              <h3 className="text-lg font-bold text-slate-900 leading-snug mb-1">{item.name}</h3>
              <p className="text-sm font-medium text-slate-500 mb-3">{item.tagline}</p>
              <p className="text-sm text-slate-600 leading-relaxed mb-5 flex-1">{item.description}</p>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <span className="text-base font-extrabold" style={{ color: '#1f1f1f' }}>{item.price}</span>
                {item.link ? (
                  <a href={item.link} target="_blank" rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-white px-4 py-2 rounded-lg transition-transform hover:scale-105"
                    style={{ background: item.accent }}>
                    Get it <ArrowRight className="w-4 h-4" />
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold px-4 py-2 rounded-lg"
                    style={{ background: '#f6f6f6', color: '#999' }}>
                    <Clock className="w-4 h-4" /> Coming soon
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto text-center rounded-3xl p-10"
          style={{ background: 'linear-gradient(135deg,#F1641E,#ff8a4c)' }}>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3">Launching on Etsy soon</h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            New trackers and printables drop every week. Follow along and be first to grab them the day they go live.
          </p>
          <a href={ETSY_SHOP} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-white px-6 py-3 rounded-xl font-bold shadow-lg transition-transform hover:scale-105"
            style={{ color: ETSY_ORANGE }}>
            <Store className="w-5 h-5" /> Follow our Etsy shop
          </a>
        </div>
      </section>
    </main>
  )
}
