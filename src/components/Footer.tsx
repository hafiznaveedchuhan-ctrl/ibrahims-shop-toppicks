import Link from 'next/link'
import { Sparkles, Mail, MessageCircle, ExternalLink, Package, Tag, Store } from 'lucide-react'
import { SOCIAL_LINKS, products } from '@/lib/data'
import NewsletterSignup from '@/components/NewsletterSignup'

export default function Footer() {
  return (
    <footer className="relative bg-[#020817] border-t border-slate-800/60">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-slate-100" />
              </div>
              <span className="font-playfair font-bold text-slate-100">IBRAHIM’S SHOP</span>
            </Link>
            <p className="font-outfit text-sm text-slate-300 leading-relaxed mb-5">
              premium AliExpress products + 4 AI-powered digital downloads for USA, UK, Germany, Brazil, Korea, Canada & worldwide.
            </p>
            <div className="flex gap-2 flex-wrap">
              {[
                { label:'TT', href:SOCIAL_LINKS.tiktok, title:'TikTok' },
                { label:'RD', href:SOCIAL_LINKS.reddit, title:'Reddit' },
                { label:'PT', href:SOCIAL_LINKS.pinterest, title:'Pinterest' },
                { label:'YT', href:SOCIAL_LINKS.youtube, title:'YouTube' },
                { label:'LT', href:"/shop-now/", title:'Linktree' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" title={s.title}
                  className="w-9 h-9 rounded-lg glass border border-slate-300 hover:border-emerald-500 hover:text-emerald-700 flex items-center justify-center text-slate-700 text-xs font-bold transition-all hover-scale">
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-space font-semibold text-slate-100 mb-4 text-sm uppercase tracking-wider">Navigation</h3>
            {['/', '/products', '/reviews', '/blog', '/about', '/contact'].map((href, i) => (
              <Link key={href} href={href}
                className="block font-outfit text-sm text-slate-300 hover:text-emerald-400 transition-colors py-2.5 hover:translate-x-1 transform duration-200">
                {['Home','Products','Reviews','Blog','About','Contact'][i]}
              </Link>
            ))}
            {/* ── NEW: Promotions in footer nav ── */}
            <Link href="/promotions/"
              className="flex items-center gap-1.5 font-outfit text-sm font-bold py-2.5 hover:translate-x-1 transform duration-200 transition-all mt-1"
              style={{ color: '#fb7185' }}>
              <Tag className="w-3.5 h-3.5" />
              Promotions 🔥
            </Link>
            {/* ── NEW: Digital Store in footer nav ── */}
            <Link href="/digital-store/"
              className="flex items-center gap-1.5 font-outfit text-sm font-bold py-2.5 hover:translate-x-1 transform duration-200 transition-all mt-1"
              style={{ color: '#a78bfa' }}>
              <Package className="w-3.5 h-3.5" />
              Digital Store ✨
            </Link>
            {/* ── NEW: Etsy Digital + Physical shops in footer nav ── */}
            <a href="https://www.etsy.com/shop/Ibrahimtoppicks" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-outfit text-sm font-bold py-2.5 hover:translate-x-1 transform duration-200 transition-all mt-1"
              style={{ color: '#F1641E' }}>
              <Store className="w-3.5 h-3.5" />
              Etsy Digital Shop 🛒
            </a>
            <Link href="/etsy-physical/"
              className="flex items-center gap-1.5 font-outfit text-sm font-bold py-2.5 hover:translate-x-1 transform duration-200 transition-all mt-1"
              style={{ color: '#c084fc' }}>
              <Package className="w-3.5 h-3.5" />
              Etsy Physical Shop 🎨
            </Link>
            <Link href="/etsy-physical/#spider-cot"
              className="flex items-center gap-1.5 font-outfit text-sm font-bold py-2.5 hover:translate-x-1 transform duration-200 transition-all"
              style={{ color: '#fb7185' }}>
              <Package className="w-3.5 h-3.5" />
              🕷️ Spider Web Crochet Set
            </Link>
            {/* ── NEW: Shopify Studio (own services) in footer nav ── */}
            <Link href="/shopify-studio/"
              className="flex items-center gap-1.5 font-outfit text-sm font-bold py-2.5 hover:translate-x-1 transform duration-200 transition-all mt-1"
              style={{ color: '#34d399' }}>
              <Store className="w-3.5 h-3.5" />
              Shopify Studio 🛍️
            </Link>
            <a href="http://www.fiverr.com/s/qDEV065" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-outfit text-sm font-bold py-2.5 hover:translate-x-1 transform duration-200 transition-all"
              style={{ color: '#10b981' }}>
              <Store className="w-3.5 h-3.5" />
              Order on Fiverr 🚀
            </a>
          </div>

          {/* AliExpress Products */}
          <div>
            <h3 className="font-space font-semibold text-slate-100 mb-4 text-sm uppercase tracking-wider">AliExpress Products</h3>
            {products.map(p => (
              <a key={p.id} href={p.affiliateLink} target="_blank" rel="sponsored nofollow noopener noreferrer"
                className="flex items-center gap-1.5 font-outfit text-sm text-slate-300 hover:text-emerald-400 transition-colors py-2.5 group hover:translate-x-1 transform duration-200">
                <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                {p.shortName}
              </a>
            ))}
            {/* ── NEW: Digital Store products in footer ── */}
            <div className="mt-4 pt-3 border-t border-slate-800">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Digital Downloads</div>
              {[
                { name: 'Pinterest to Profit', link: 'https://naveedster65.gumroad.com/l/dcmqsv' },
                { name: 'AI Solopreneur Toolkit', link: 'https://naveedster65.gumroad.com/l/ruzolg' },
                { name: 'AI Automation Playbook', link: 'https://naveedster65.gumroad.com/l/hlzlnf' },
                { name: 'Fat Loss System', link: 'https://naveedster65.gumroad.com/l/ufumk' },
              ].map(dp => (
                <a key={dp.name} href={dp.link} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-outfit text-sm transition-colors py-2.5 group hover:translate-x-1 transform duration-200"
                  style={{ color: '#a78bfa' }}>
                  <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0" />
                  {dp.name}
                </a>
              ))}
            </div>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="font-space font-semibold text-slate-100 mb-4 text-sm uppercase tracking-wider">Follow Us</h3>
            <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-outfit text-sm py-2.5 hover:translate-x-1 transform duration-200">
              🎵 TikTok — @hafiznaveedchuhan
            </a>
            <a href={SOCIAL_LINKS.reddit} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-outfit text-sm py-2.5 hover:translate-x-1 transform duration-200">
              🟠 Reddit — TheDealsDetective
            </a>
            <a href={SOCIAL_LINKS.pinterest} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-outfit text-sm py-2.5 hover:translate-x-1 transform duration-200">
              📌 Pinterest — TheDealsDetective
            </a>
            <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-outfit text-sm py-2.5 hover:translate-x-1 transform duration-200">
              ▶️ YouTube — @HAFIZNAVEEDCHUHAN
            </a>
            <a href={`mailto:${SOCIAL_LINKS.email}`}
              className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-outfit text-sm py-2.5 hover:translate-x-1 transform duration-200">
              <Mail className="w-3.5 h-3.5 flex-shrink-0" /> {SOCIAL_LINKS.email}
            </a>
            <a href={SOCIAL_LINKS.whatsapp} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-slate-300 hover:text-emerald-400 transition-colors font-outfit text-sm py-2.5 hover:translate-x-1 transform duration-200">
              <MessageCircle className="w-3.5 h-3.5 flex-shrink-0" /> WhatsApp Chat
            </a>
            <div className="mt-4 pt-4 border-t border-slate-800">
              <p className="font-outfit text-xs text-slate-300 mb-2">Serving</p>
              <div className="flex gap-2 flex-wrap">
                {['🇬🇧 UK','🇺🇸 USA','🇨🇦 Canada'].map(c => (
                  <span key={c} className="px-2 py-2.5 rounded-lg glass border border-slate-300 text-xs font-outfit text-slate-700">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-slate-800/60">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="font-playfair text-lg font-bold text-slate-300 mb-1">Get the best deals first</h3>
            <p className="font-outfit text-xs text-slate-300 mb-4">New product picks, price drops &amp; exclusive AliExpress deals. No spam — unsubscribe anytime.</p>
            <NewsletterSignup variant="compact" />
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-800/60 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[['Privacy Policy','/privacy'],['Terms of Service','/terms'],['Affiliate Disclosure','/affiliate-disclosure']].map(([l,h]) => (
              <Link key={h} href={h} className="font-outfit text-xs text-slate-300 hover:text-emerald-400 transition-colors">{l}</Link>
            ))}
          </div>
          <div className="flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="font-outfit text-slate-300 text-xs">© 2026 IBRAHIM’S SHOP. All rights reserved.</p>
            <p className="font-outfit text-slate-300 text-xs text-center max-w-md">
              📋 Affiliate Disclosure: IBRAHIM’S SHOP participates in the AliExpress Affiliate Programme and earns a small commission from qualifying purchases at no extra cost to you. Star ratings shown are indicative of AliExpress listings and may change — please verify live reviews and ratings on AliExpress before buying.
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
