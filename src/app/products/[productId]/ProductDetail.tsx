'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Star, Check, ShoppingCart, Shield, Truck, Award, ChevronLeft, ChevronRight, ArrowLeft, ExternalLink, ChevronDown, ChevronUp, Info } from 'lucide-react'
import type { Product } from '@/lib/data'
import { accessibleText } from '@/lib/colors'

declare global { interface Window { gtag?: (...a: unknown[]) => void } }

function trackAffiliateClick(productName: string, productId: string) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', 'affiliate_click', { product_name: productName, product_slug: productId, source: 'product_page' })
  }
}

function buildAffiliateUrl(baseUrl: string, productId: string) {
  if (!baseUrl) return baseUrl
  const sep = baseUrl.includes('?') ? '&' : '?'
  return `${baseUrl}${sep}sub=${productId}`
}

export default function ProductDetail({ product: p, allProducts }: { product: Product, allProducts: Product[] }) {
  const [activeImg, setActiveImg] = useState(0)
  const [imgError, setImgError] = useState<Record<number, boolean>>({})
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const accentMap: Record<string, string> = {
    rose: '#f43f5e', violet: '#7c3aed', emerald: '#10b981',
    amber: '#f59e0b', gold: '#d97706', dark: '#1e293b', blue: '#3b82f6'
  }
  const accent = p.accent || accentMap[p.badgeColor] || '#7c3aed'
  const affiliateUrl = buildAffiliateUrl(p.affiliateLink, p.productId)

  const related = allProducts.filter(rp => rp.category === p.category && rp.productId !== p.productId).slice(0, 3)

  const faqs = [
    { q: 'How long does shipping take?', a: 'Standard shipping to USA, UK, Canada takes 7–15 business days. Express options available at checkout. All orders tracked.' },
    { q: 'What if I have an issue with my order?', a: 'All orders are covered by AliExpress Buyer Protection. If the item doesn\'t arrive or differs from description, you\'re eligible for a full refund through AliExpress dispute resolution.' },
    { q: 'Who is this product best for?', a: `${p.targetAudience || 'Anyone looking for quality at an honest price. This pick is highly rated on AliExpress — check the live reviews before buying.'}` },
    { q: 'Do you earn a commission?', a: 'Yes — we earn a small affiliate commission from qualifying AliExpress purchases at no extra cost to you. This helps us keep curating and reviewing products.' },
    { q: 'Can I return the product?', a: 'Returns and refunds are handled directly through AliExpress Buyer Protection. Most sellers offer 15–30 day return windows for items not as described.' },
  ]

  return (
    <div className="min-h-screen" style={{ background: 'linear-gradient(135deg,#f0f9ff 0%,#fdf4ff 50%,#fff7ed 100%)' }}>

      {/* Affiliate Disclosure Banner */}
      <div className="w-full py-2 px-4 text-center text-xs" style={{ background: '#f8fafc', borderBottom: '1px solid #e2e8f0', color: '#64748b' }}>
        <Info className="w-3 h-3 inline mr-1 mb-0.5" />
        <strong>Affiliate disclosure:</strong> we earn a commission from qualifying AliExpress purchases at no extra cost to you.
      </div>

      {/* Breadcrumbs */}
      <div className="pt-20 pb-2 px-6 max-w-7xl mx-auto">
        <nav className="flex items-center gap-2 text-sm font-outfit text-slate-400">
          <Link href="/" className="hover:text-slate-600">Home</Link>
          <span>/</span>
          <Link href="/products/" className="hover:text-slate-600">Products</Link>
          <span>/</span>
          <span className="text-slate-600">{p.shortName || p.name}</span>
        </nav>
      </div>

      {/* Back nav */}
      <div className="pb-4 px-6 max-w-7xl mx-auto">
        <Link href="/products/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-600 transition-colors font-outfit text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to All Products
        </Link>
      </div>

      {/* Main Product Section */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

          {/* LEFT — Image Gallery */}
          <div className="lg:sticky lg:top-24">
            <div className="relative rounded-2xl overflow-hidden mb-4 border border-slate-200 shadow-xl"
              style={{ background: `${accent}12`, aspectRatio: '1/1' }}>
              <img decoding="async" src={imgError[activeImg] ? (p.fallback || '') : (p.images?.[activeImg] || p.fallback || '')}
                alt={`${p.name} — ${p.category}`}
                onError={() => setImgError(prev => ({ ...prev, [activeImg]: true }))}
                className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-white text-sm font-bold shadow-lg" style={{ background: accessibleText(accent) }}>
                {p.badge}
              </div>
              {p.images?.length > 1 && (
                <>
                  <button onClick={() => setActiveImg(i => Math.max(0, i - 1))}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/60 transition-all">
                    <ChevronLeft className="w-5 h-5 text-white" />
                  </button>
                  <button onClick={() => setActiveImg(i => Math.min(p.images.length - 1, i + 1))}
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/40 flex items-center justify-center hover:bg-black/60 transition-all">
                    <ChevronRight className="w-5 h-5 text-white" />
                  </button>
                </>
              )}
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {p.images?.map((img: string, i: number) => (
                <button key={i} onClick={() => setActiveImg(i)}
                  className={`w-16 h-16 rounded-xl overflow-hidden border-2 flex-shrink-0 transition-all ${i === activeImg ? 'border-violet-500' : 'border-slate-200 opacity-60 hover:opacity-100'}`}>
                  <img loading="lazy" decoding="async" src={imgError[i] ? p.fallback : img} alt={`${p.name} view ${i + 1}`}
                    onError={() => setImgError(prev => ({ ...prev, [i]: true }))}
                    className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-6">
              {[{ icon: <Shield className="w-5 h-5" />, text: 'Buyer Protection' },
                { icon: <Truck className="w-5 h-5" />, text: 'Free Worldwide' },
                { icon: <Award className="w-5 h-5" />, text: 'Verified Seller' }].map((b, i) => (
                <div key={i} className="text-center p-3 rounded-xl border border-slate-200 bg-white/60">
                  <div className="flex justify-center mb-1" style={{ color: accent }}>{b.icon}</div>
                  <p className="font-outfit text-xs text-slate-500">{b.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Product Info */}
          <div>
            <div className="font-outfit text-sm mb-2" style={{ color: accent }}>{p.emoji} {p.category}</div>
            <h1 className="font-playfair text-3xl lg:text-4xl font-bold text-slate-900 mb-3 leading-tight">{p.name}</h1>
            <p className="font-outfit text-lg text-slate-500 mb-4 leading-relaxed">{p.tagline}</p>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <Star key={s} className="w-5 h-5 fill-amber-400 text-amber-400" />)}</div>
              <span className="font-outfit font-bold text-slate-700">{p.rating}</span>
              <span className="font-outfit text-slate-400">· rating on AliExpress</span>
              <span className="font-outfit text-emerald-500 font-semibold">• {p.soldCount}</span>
            </div>

            {/* Price */}
            <div className="p-4 rounded-2xl mb-6 border" style={{ background: `${accent}10`, borderColor: `${accent}30` }}>
              <div className="flex items-center justify-between">
                <div>
                  <span className="font-playfair text-xl font-bold" style={{ color: accent }}>See price on AliExpress →</span>
                  <p className="font-outfit text-xs text-slate-400 mt-1">{p.priceNote}</p>
                </div>
                <div className="text-right">
                  <div className="font-outfit text-xs text-emerald-500 font-semibold">✓ In Stock</div>
                  <div className="font-outfit text-xs text-slate-400">Ships Worldwide</div>
                </div>
              </div>
            </div>

            {/* BUY BUTTON */}
            <a href={affiliateUrl} target="_blank" rel="nofollow sponsored noopener noreferrer"
              onClick={() => trackAffiliateClick(p.name, p.productId)}
              className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl text-white font-outfit font-bold text-xl mb-3 shadow-xl transition-all hover:scale-105 hover:shadow-2xl active:scale-95"
              style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, boxShadow: `0 8px 30px ${accent}50` }}>
              <ShoppingCart className="w-6 h-6" />
              BUY ON ALIEXPRESS
              <ExternalLink className="w-5 h-5" />
            </a>
            <a href={affiliateUrl} target="_blank" rel="nofollow sponsored noopener noreferrer"
              onClick={() => trackAffiliateClick(p.name, p.productId)}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border-2 font-outfit font-semibold text-base mb-8 transition-all hover:bg-slate-50"
              style={{ borderColor: accent, color: accent }}>
              View Full Product Details on AliExpress →
            </a>

            {/* Description */}
            <div className="mb-8">
              <h2 className="font-playfair text-xl font-bold text-slate-900 mb-3">About This Product</h2>
              <p className="font-outfit text-slate-500 leading-relaxed text-base">{p.description}</p>
            </div>

            {/* Features */}
            <div className="mb-8">
              <h2 className="font-playfair text-xl font-bold text-slate-900 mb-4">What You Get</h2>
              <ul className="space-y-3">
                {p.features?.map((f: string, i: number) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5" style={{ background: `${accent}20` }}>
                      <Check className="w-3 h-3" style={{ color: accent }} />
                    </span>
                    <span className="font-outfit text-slate-600 text-sm">{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Why Love */}
            <div className="p-5 rounded-2xl mb-8 border" style={{ background: `${accent}08`, borderColor: `${accent}20` }}>
              <h2 className="font-playfair text-xl font-bold text-slate-900 mb-4">Why Customers Love It</h2>
              <ul className="space-y-2">
                {p.benefits?.map((b: string, i: number) => (
                  <li key={i} className="flex items-start gap-2 font-outfit text-sm text-slate-600">
                    <span className="text-amber-400 mt-0.5">★</span> {b}
                  </li>
                ))}
              </ul>
            </div>

            {/* FAQ */}
            <div className="mb-8">
              <h2 className="font-playfair text-xl font-bold text-slate-900 mb-4">Frequently Asked Questions</h2>
              <div className="space-y-2">
                {faqs.map((faq, i) => (
                  <div key={i} className="border border-slate-200 rounded-xl overflow-hidden">
                    <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                      className="w-full flex items-center justify-between p-4 text-left font-outfit font-semibold text-slate-800 text-sm hover:bg-slate-50 transition-colors">
                      {faq.q}
                      {openFaq === i ? <ChevronUp className="w-4 h-4 text-slate-400 flex-shrink-0" /> : <ChevronDown className="w-4 h-4 text-slate-400 flex-shrink-0" />}
                    </button>
                    {openFaq === i && (
                      <div className="px-4 pb-4 font-outfit text-sm text-slate-500 leading-relaxed border-t border-slate-100 pt-3">
                        {faq.a}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom BUY CTA */}
            <a href={affiliateUrl} target="_blank" rel="nofollow sponsored noopener noreferrer"
              onClick={() => trackAffiliateClick(p.name, p.productId)}
              className="w-full flex items-center justify-center gap-3 py-5 rounded-2xl text-white font-outfit font-bold text-xl shadow-xl transition-all hover:scale-105"
              style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)`, boxShadow: `0 8px 30px ${accent}50` }}>
              <ShoppingCart className="w-6 h-6" />
              GET THIS DEAL ON ALIEXPRESS
              <ExternalLink className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-20">
          <h2 className="font-playfair text-2xl font-bold text-slate-900 mb-6">You May Also Like</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {related.map(rp => (
              <Link key={rp.id} href={`/products/${rp.productId}`}
                className="p-5 rounded-2xl border border-slate-200 bg-white/60 hover:bg-white hover:shadow-lg transition-all text-center group">
                <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">{rp.emoji}</div>
                <p className="font-outfit text-sm font-semibold text-slate-700">{rp.shortName}</p>
                <p className="font-outfit text-xs text-emerald-500 mt-1">{rp.rating}★ • {rp.soldCount}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 lg:hidden z-50" style={{ background: 'rgba(255,255,255,0.95)', backdropFilter: 'blur(8px)', borderTop: '1px solid #e2e8f0' }}>
        <a href={affiliateUrl} target="_blank" rel="nofollow sponsored noopener noreferrer"
          onClick={() => trackAffiliateClick(p.name, p.productId)}
          className="w-full flex items-center justify-center gap-2 py-4 rounded-2xl text-white font-outfit font-bold text-base"
          style={{ background: `linear-gradient(135deg, ${accent}, ${accent}cc)` }}>
          <ShoppingCart className="w-5 h-5" />
          Check Price & Buy on AliExpress
          <ExternalLink className="w-4 h-4" />
        </a>
      </div>
    </div>
  )
}
