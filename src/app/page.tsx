'use client'
import { useState } from 'react'
import Link from 'next/link'
import { Star, ShoppingCart, ExternalLink, TrendingUp, Shield, Truck, Users, ChevronRight, Sparkles, Heart, Zap, ArrowRight, Eye } from 'lucide-react'
import { products, SOCIAL_LINKS } from '@/lib/data'
import { digitalProducts } from '@/lib/digital'
import { accessibleText } from '@/lib/colors'
import { track } from '@/lib/analytics'
import NewsletterSignup from '@/components/NewsletterSignup'
import StudioPromo from '@/components/StudioPromo'
import EtsyPromo from '@/components/EtsyPromo'

export default function Home() {
  return (
    <div className="min-h-screen" style={{background: 'linear-gradient(135deg, #f0f9ff 0%, #fdf4ff 50%, #fff7ed 100%)'}}>

      {/* ── HERO ── */}
      <section className="relative pt-32 pb-20 text-center overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{background:'linear-gradient(135deg,#7c3aed,#f43f5e)'}}/>
        <div className="absolute top-40 right-10 w-72 h-72 rounded-full opacity-20 blur-3xl" style={{background:'linear-gradient(135deg,#2563eb,#0d9488)'}}/>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-96 rounded-full opacity-15 blur-3xl" style={{background:'linear-gradient(135deg,#f59e0b,#f43f5e)'}}/>

        <div className="relative max-w-5xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold mb-6 shadow-sm" style={{background:'linear-gradient(135deg,#7c3aed22,#f43f5e22)',color:'#7c3aed',border:'1px solid #7c3aed33'}}>
            <Sparkles className="w-4 h-4" />
            Verified AliExpress Products · Worldwide Delivery
          </div>

          <h1 className="hero-title mb-4" style={{color:'#0f172a'}}>
            <span style={{background:'linear-gradient(135deg,#7c3aed,#f43f5e)',WebkitBackgroundClip:'text',WebkitTextFillColor:'transparent',backgroundClip:'text'}}>Premium Products</span>
            <br />
            <span style={{color:'#0f172a'}}>That Actually Change Your Life</span>
          </h1>

          <p className="text-lg sm:text-xl mb-4 max-w-3xl mx-auto" style={{color:'#475569'}}>
            Stop scrolling. Start living better. Every product here solves a real problem — backed by thousands of verified buyers from
          </p>
          <p className="text-base sm:text-lg font-bold mb-10" style={{color:'#0f172a'}}>
            🇺🇸 USA · 🇬🇧 UK · 🇩🇪 Germany · 🇧🇷 Brazil · 🇰🇷 Korea · 🇨🇦 Canada · 🌍 All Over the World
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products/" className="btn-primary inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg">
              <Eye className="w-5 h-5" />
              View All Products
            </a>
            <a href="/shop-now/" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-lg"
              style={{background:'white',color:'#0f172a',border:'2px solid #e2e8f0',boxShadow:'0 4px 15px rgba(0,0,0,0.08)'}}>
              Quick Shop All Links
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-12 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {icon:<Users className="w-6 h-6"/>, value:"4.9★",  label:"Avg AliExpress Rating", color:"#7c3aed"},
            {icon:<Shield className="w-6 h-6"/>, value:"100%", label:"Verified AliExpress Suppliers", color:"#059669"},
            {icon:<Truck className="w-6 h-6"/>,  value:"Free", label:"Shipping Worldwide", color:"#2563eb"},
            {icon:<TrendingUp className="w-6 h-6"/>, value:"Top", label:"Handpicked Products", color:"#f59e0b"},
          ].map((s,i) => (
            <div key={i} className="stat-card">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-3" style={{background:s.color+'18',color:s.color}}>
                {s.icon}
              </div>
              <div className="text-2xl font-bold mb-1" style={{color:accessibleText(s.color, true)}}>{s.value}</div>
              <div className="text-sm" style={{color:'#64748b'}}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── PRODUCTS ── */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">🔥 Trending Worldwide 2026</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4 mb-4" style={{color:'#0f172a'}}>Products — Real Problems. Real Solutions.</h2>
            <p style={{color:'#64748b'}}>Every product is handpicked for buyers in USA · UK · Germany · Brazil · Korea · Canada · France · Italy · Australia & 🌍 All Over the World</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* View All CTA */}
          <div className="text-center mt-12">
            <a href="/products/" className="inline-flex items-center gap-3 px-10 py-4 rounded-2xl font-bold text-lg text-white"
              style={{background:'linear-gradient(135deg,#7c3aed,#f43f5e)',boxShadow:'0 8px 30px rgba(124,58,237,0.3)'}}>
              <Eye className="w-5 h-5" />
              Read Full Details — All Products
              <ArrowRight className="w-5 h-5" />
            </a>
            <p className="mt-3 text-sm" style={{color:'#64748b'}}>Each product page has full description, use cases & benefits</p>
          </div>
        </div>
      </section>

      {/* ── WHY TRUST US ── */}
      <section className="py-14 px-6" style={{background:'linear-gradient(135deg,#7c3aed,#f43f5e)'}}>
        <div className="max-w-5xl mx-auto text-center text-white">
          <h2 className="text-2xl sm:text-3xl font-bold mb-10">Why Shoppers Choose IBRAHIM’S SHOP</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-10">
            {[
              {icon:<Shield className="w-8 h-8"/>, title:"AliExpress Buyer Protection", desc:"Money-back guarantee on every order. 100% secure checkout. No risk."},
              {icon:<Truck className="w-8 h-8"/>,  title:"Ships to 200+ Countries", desc:"USA, UK, Germany, Brazil, Korea & everywhere else. FREE shipping."},
              {icon:<Zap className="w-8 h-8"/>,    title:"Factory Prices — No Middleman", desc:"Direct from verified manufacturers. Save 60–80% vs retail brands."},
            ].map((f,i) => (
              <div key={i} className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-2xl flex items-center justify-center" style={{background:'rgba(255,255,255,0.2)'}}>
                  {f.icon}
                </div>
                <h3 className="text-lg font-bold">{f.title}</h3>
                <p className="text-sm opacity-80">{f.desc}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {["🇺🇸 USA","🇬🇧 UK","🇩🇪 Germany","🇧🇷 Brazil","🇰🇷 Korea","🇨🇦 Canada","🇫🇷 France","🇮🇹 Italy","🇦🇺 Australia","🇵🇱 Poland","🇵🇰 Pakistan","🌍 Worldwide"].map((c,i)=>(
              <span key={i} className="px-4 py-2 rounded-full text-sm font-semibold" style={{background:'rgba(255,255,255,0.2)',border:'1px solid rgba(255,255,255,0.4)'}}>
                {c}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 px-6" style={{background:'linear-gradient(135deg,#f0f9ff,#fdf4ff)'}}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <span className="section-label">🛡️ Shop With Confidence</span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-4" style={{color:'#0f172a'}}>Why Buyers Trust These Picks</h2>
            <p className="mt-2" style={{color:'#64748b'}}>Every product links to its AliExpress listing — read thousands of real verified buyer reviews & live ratings before you buy.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {icon:'🛡️', t:'AliExpress Buyer Protection', d:'Full refund if your item doesn’t arrive or doesn’t match the description. Every order is protected.'},
              {icon:'⭐', t:'Real Verified Reviews', d:'Each product page links to its AliExpress listing with thousands of genuine buyer reviews and live ratings.'},
              {icon:'🔒', t:'Secure Worldwide Checkout', d:'Trusted payment options and tracked shipping to USA, UK, Germany, Brazil, Korea, Canada & beyond.'},
            ].map((c,i) => (
              <div key={i} className="product-card p-6 text-center">
                <div className="text-4xl mb-3">{c.icon}</div>
                <h3 className="font-bold text-lg mb-2" style={{color:'#0f172a'}}>{c.t}</h3>
                <p className="text-sm" style={{color:'#475569'}}>{c.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DIGITAL SYSTEMS (own higher-margin products) ── */}
      <section className="py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <span className="font-outfit text-xs uppercase tracking-widest" style={{color:'#7c3aed'}}>Digital Store</span>
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-slate-800 mt-2">Ready-to-Use Digital Systems</h2>
            <p className="font-outfit text-slate-500 mt-3 max-w-2xl mx-auto">Instant-download playbooks &amp; toolkits — the systems behind the results. Delivered securely via Gumroad.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {digitalProducts.map(d => (
              <a key={d.link} href={d.link} target="_blank" rel="noopener noreferrer"
                onClick={() => track('digital_purchase_click', { product: d.shortName, source: 'home' })}
                className="group rounded-2xl p-5 bg-white border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all flex flex-col"
                style={{ borderTopColor: d.accent, borderTopWidth: 3 }}>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-3xl">{d.emoji}</span>
                  <span className="text-[10px] font-outfit font-semibold px-2 py-1 rounded-full" style={{background:`${d.accent}15`, color:accessibleText(d.accent)}}>{d.badge}</span>
                </div>
                <h3 className="font-playfair text-base font-bold text-slate-800 leading-snug">{d.shortName}</h3>
                <p className="font-outfit text-xs text-slate-500 mt-1 mb-4 flex-1">{d.tagline}</p>
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-playfair text-xl font-bold" style={{color:accessibleText(d.accent, true)}}>${d.price}</span>
                  <span className="font-outfit text-xs text-slate-500 line-through">${d.originalPrice}</span>
                </div>
                <span className="font-outfit text-sm font-semibold flex items-center gap-1.5 group-hover:gap-2.5 transition-all" style={{color:accessibleText(d.accent)}}>
                  Get instant access <ArrowRight className="w-4 h-4" />
                </span>
              </a>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/digital-store/" className="font-outfit text-sm font-semibold text-slate-600 hover:text-slate-900 inline-flex items-center gap-1.5">
              See full details <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ── SHOPIFY STUDIO (own services) ── */}
      <StudioPromo />

      {/* ── ETSY SHOP (digital printables & trackers) ── */}
      <EtsyPromo />

      <section className="py-16 px-6">
        <NewsletterSignup />
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-16 sm:py-20 px-6 text-center" style={{background:'linear-gradient(135deg,#0f172a,#1e1b4b)'}}>
        <div className="max-w-3xl mx-auto">
          <span className="text-4xl mb-4 block">🛒</span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Ready to Change Your Life?</h2>
          <p className="text-lg mb-2" style={{color:'#94a3b8'}}>premium products. Verified suppliers. Ships free worldwide.</p>
          <p className="text-sm mb-8" style={{color:'#cbd5e1'}}>Curated for shoppers across USA, UK, Germany, Brazil & Korea</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/products/" className="btn-primary inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-lg">
              <Eye className="w-5 h-5" />
              See All Products
              <ChevronRight className="w-5 h-5" />
            </a>
            <a href="/shop-now/" className="inline-flex items-center gap-2 px-10 py-4 rounded-2xl font-bold text-lg"
              style={{background:'rgba(255,255,255,0.1)',color:'white',border:'2px solid rgba(255,255,255,0.2)'}}>
              Quick Shop All Links
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
          <p className="mt-6 text-xs" style={{color:'#cbd5e1'}}>*Affiliate disclosure: We earn commission from qualifying AliExpress purchases. Your price stays exactly the same.</p>
        </div>
      </section>

    </div>
  )
}

function ProductCard({ product: p }: { product: typeof products[0] }) {
  // First sentence of description as hook
  const hook = p.description.split('.')[0] + '.'
  // AA-compliant variant of the accent for text-on-light spots (a11y; accent stays bright for fills)
  const accentText = accessibleText(p.accent)

  return (
    <div className="product-card overflow-hidden group flex flex-col">

      {/* Image */}
      <div className="relative h-52 overflow-hidden rounded-t-2xl" style={{background:'#f1f5f9'}}>
        <img loading="lazy" decoding="async"
          src={p.images[0]}
          alt={p.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => { (e.target as HTMLImageElement).src = p.fallback }}
        />
        <div className={`absolute top-3 left-3 badge-${p.badgeColor} text-xs font-bold px-3 py-1 rounded-full shadow-md`}>
          {p.badge}
        </div>
        <div className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center" style={{background:'white',boxShadow:'0 2px 10px rgba(0,0,0,0.15)'}}>
          <Heart className="w-4 h-4" style={{color:p.accent}} />
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-1">

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          {[...Array(5)].map((_,i) => (
            <Star key={i} className="w-3 h-3" fill={i<Math.floor(p.rating)?p.accent:"none"} style={{color:p.accent}}/>
          ))}
          <span className="text-xs ml-1" style={{color:'#64748b'}}>{p.rating} on AliExpress</span>
        </div>

        {/* Name */}
        <h3 className="font-bold text-base mb-1" style={{color:'#0f172a'}}>{p.shortName}</h3>

        {/* Tagline — emotional hook */}
        <p className="text-xs font-semibold mb-2" style={{color:accentText}}>{p.tagline}</p>

        {/* Description hook — first sentence */}
        <p className="text-xs mb-3 leading-relaxed line-clamp-2" style={{color:'#64748b'}}>{hook}</p>

        {/* Price + Sold */}
        <div className="flex items-center justify-between mb-3 mt-auto">
          <span className="text-sm font-bold" style={{color:accentText}}>See price on AliExpress →</span>
          <span className="text-xs" style={{color:'#64748b'}}>{p.soldCount}</span>
        </div>

        {/* Buttons */}
        <a href={p.affiliateLink} target="_blank" rel="sponsored nofollow noopener noreferrer"
          className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm text-white transition-all duration-300 hover:opacity-90 hover:-translate-y-0.5 mb-2"
          style={{background:`linear-gradient(135deg,${p.accent},#7c3aed)`}}>
          <ShoppingCart className="w-4 h-4" />
          Buy on AliExpress
        </a>

        <a href={`/products/${p.productId}`} className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-medium transition-all hover:opacity-80"
          style={{background:p.accentLight, color:accentText, border:`1px solid ${p.accent}33`}}>
          <Eye className="w-3 h-3" />
          Full Details & Benefits
        </a>

      </div>
    </div>
  )
}
