import Link from 'next/link'
import { Sparkles, ArrowRight, ExternalLink } from 'lucide-react'
import { STUDIO, STUDIO_CONTACT } from '@/lib/studio'

/**
 * Reusable "Need your own Shopify store?" promo banner for the owner's Shopify Studio services.
 * Used on home, contact, blog, and about. Internal CTA → /shopify-studio (SEO-friendly);
 * secondary CTA → the owner's original live Shopify site (external, opens in a new tab).
 */
export default function StudioPromo() {
  return (
    <section className="py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="group relative overflow-hidden rounded-3xl p-8 md:p-10"
          style={{ background: 'linear-gradient(135deg,#0f0a1a,#1a0a2e 55%,#0a1628)', boxShadow: '0 20px 50px rgba(124,58,237,0.25)' }}>
          <div className="absolute -top-10 -right-10 w-64 h-64 rounded-full opacity-30 blur-3xl" style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e)' }} />
          <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest mb-3" style={{ color: '#c4b5fd' }}>
                <Sparkles className="w-3.5 h-3.5" /> Need your own store?
              </span>
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-white leading-snug">Shopify Studio — I Build Stores That Sell</h2>
              <p className="font-outfit text-sm md:text-base mt-2 max-w-xl" style={{ color: '#cbd5e1' }}>
                Official Shopify Partner. COD/dropshipping, WooCommerce migration, headless Next.js & Claude-powered AI features — from $35.
              </p>
            </div>
            <div className="flex flex-col gap-3 w-full md:w-auto">
              <Link href="/shopify-studio/"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl font-bold text-white whitespace-nowrap transition-all hover:gap-3"
                style={{ background: 'linear-gradient(135deg,#7c3aed,#f43f5e,#f59e0b)', boxShadow: '0 10px 30px rgba(124,58,237,0.45)' }}>
                Explore Shopify Studio <ArrowRight className="w-5 h-5" />
              </Link>
              <a href={STUDIO_CONTACT.fiverr} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-2xl font-bold text-white whitespace-nowrap transition-all hover:gap-3"
                style={{ background: 'linear-gradient(135deg,#10b981,#059669)', boxShadow: '0 10px 30px rgba(16,185,129,0.4)' }}>
                Order on Fiverr <ArrowRight className="w-5 h-5" />
              </a>
              <a href={STUDIO.liveSite} target="_blank" rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 text-sm font-semibold whitespace-nowrap transition-colors" style={{ color: '#c4b5fd' }}>
                View live portfolio site <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
