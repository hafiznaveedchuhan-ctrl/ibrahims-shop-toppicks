import Link from 'next/link'
import { Store, Sparkles, ArrowRight, ExternalLink } from 'lucide-react'
import { ETSY_SHOP } from '@/lib/etsy-data'

/**
 * Home/section promo for the owner's Etsy shop (instant-download printables & trackers).
 * Internal CTA -> /etsy (SEO-friendly showcase); secondary CTA -> live Etsy shop (new tab).
 */
const highlights = ['Health Trackers', 'Pet Trackers', 'Planners', 'Wall Art', 'Templates']

export default function EtsyPromo() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="relative overflow-hidden rounded-3xl p-8 md:p-10"
          style={{ background: 'linear-gradient(135deg,#F1641E,#ff8a4c 55%,#ffb37a)', boxShadow: '0 20px 50px rgba(241,100,30,0.28)' }}>
          <div className="absolute -bottom-12 -left-10 w-64 h-64 rounded-full opacity-25 blur-3xl" style={{ background: '#ffffff' }} />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-3 text-white/90">
                <Sparkles className="w-3.5 h-3.5" /> New — Digital Downloads
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-white leading-snug">Etsy Shop — Printables &amp; Trackers</h2>
              <p className="font-outfit text-sm md:text-base mt-2 text-white/90">
                Instant-download digital products that solve real problems — condition-specific health &amp; pet trackers,
                planners, wall art, Canva templates and party printables. Made once, print forever.
              </p>
              <div className="flex flex-wrap gap-2 mt-4">
                {highlights.map(h => (
                  <span key={h} className="text-xs font-semibold px-3 py-1.5 rounded-full bg-white/20 text-white border border-white/25">{h}</span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 w-full md:w-auto">
              <Link href="/etsy/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold whitespace-nowrap transition-all hover:gap-3 bg-white"
                style={{ color: '#F1641E', boxShadow: '0 10px 30px rgba(0,0,0,0.15)' }}>
                Explore our Etsy shop <ArrowRight className="w-5 h-5" />
              </Link>
              <a href={ETSY_SHOP} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold whitespace-nowrap text-white/90 transition-colors">
                <Store className="w-3.5 h-3.5" /> Visit on Etsy <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
