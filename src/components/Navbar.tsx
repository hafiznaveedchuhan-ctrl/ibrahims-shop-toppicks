'use client'
import { useState, useEffect } from 'react'
import Link from 'next/link'
import { ShoppingCart, Menu, X, Package, Tag, Store } from 'lucide-react'
import { SOCIAL_LINKS } from '@/lib/data'

/* Brand mark — circular logo photo with a spinning brand-gradient ring, also used as favicon/og. */
function IbrahimLogo() {
  return (
    <span className="ib-logo relative inline-flex w-10 h-10 shrink-0 rounded-full transition-transform duration-300 hover:scale-105" aria-hidden="true">
      <span className="ib-logo-ring absolute inset-0 rounded-full" style={{ background: 'conic-gradient(from 0deg, #7c3aed, #f43f5e, #f59e0b, #7c3aed)' }} />
      <img src="/images/brand-logo.png" alt="" className="absolute inset-[3px] w-[calc(100%-6px)] h-[calc(100%-6px)] rounded-full object-cover" />
    </span>
  )
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const mainLinks: [string, string][] = [
    ['Home', '/'],
    ['Products', '/products'],
    ['Etsy Digital Shop', '/etsy'],
    ['Etsy Physical Shop', '/etsy-physical'],
    ['Lookbook', '/lookbook'],
    ['Reviews', '/reviews'],
    ['Blog', '/blog'],
    ['Shopify Studio', '/shopify-studio'],
    ['Ecosystem', '/ecosystem'],
    ['About', '/about'],
    ['Contact', '/contact'],
  ]

  const primaryLinks: [string, string][] = [
    ['Home', '/'],
    ['Products', '/products'],
    ['Blog', '/blog'],
    ['Contact', '/contact'],
  ]
  const moreLinks: [string, string][] = [
    ['Lookbook', '/lookbook'],
    ['Reviews', '/reviews'],
    ['Shopify Studio', '/shopify-studio'],
    ['Ecosystem', '/ecosystem'],
    ['About', '/about'],
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'navbar-colorful py-2.5' : 'py-4'}`}
      style={!isScrolled ? {background: 'rgba(255,255,255,0.85)', backdropFilter: 'blur(20px)'} : {}}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">

        {/* ── ROW 1: logo · main links · actions ── */}
        <div className="flex items-center justify-between gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 min-w-0 shrink">
            <IbrahimLogo />
            <span className="font-bold text-base sm:text-lg tracking-tight truncate" style={{color: '#0f172a'}}>
              IBRAHIM’S <span className="ib-word-grad">SHOP</span>
            </span>
          </Link>

          {/* Desktop main links */}
          <div className="hidden md:flex items-center gap-7">
            {primaryLinks.map(([label, href]) => (
              <Link key={href} href={href} className="text-sm font-medium transition-colors hover:text-purple-600" style={{color: '#475569'}}>
                {label}
              </Link>
            ))}
            <div className="relative group">
              <button className="flex items-center gap-1 text-sm font-medium transition-colors hover:text-purple-600" style={{color: '#475569'}}>
                More
                <svg className="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3 opacity-0 invisible translate-y-1 group-hover:opacity-100 group-hover:visible group-hover:translate-y-0 transition-all duration-200">
                <div className="bg-white rounded-xl shadow-xl border border-slate-100 py-2 min-w-[150px]">
                  {moreLinks.map(([label, href]) => (
                    <Link key={href} href={href} className="block px-4 py-2 text-sm font-medium hover:bg-slate-50 hover:text-purple-600 transition-colors" style={{color: '#475569'}}>
                      {label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right action buttons */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-2">
              <a href={SOCIAL_LINKS.tiktok} target="_blank" rel="noopener noreferrer" aria-label="TikTok" title="TikTok"
                className="w-9 h-9 rounded-full flex items-center justify-center text-slate-700 border border-slate-200 transition-all hover:scale-110 hover:text-white hover:bg-slate-900 hover:border-slate-900">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M16.5 3a5.6 5.6 0 0 0 3.9 4.6V10a8 8 0 0 1-3.9-1.1v5.6a5.5 5.5 0 1 1-5.5-5.5c.3 0 .6 0 .9.1v2.6a2.9 2.9 0 1 0 2 2.8V3h2.6z"/></svg>
              </a>
              <a href={SOCIAL_LINKS.pinterest} target="_blank" rel="noopener noreferrer" aria-label="Pinterest" title="Pinterest"
                className="w-9 h-9 rounded-full flex items-center justify-center text-rose-600 border border-rose-200 transition-all hover:scale-110 hover:text-white hover:bg-rose-600 hover:border-rose-600">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M12.3 2C6.8 2 4 5.7 4 9.1c0 2 .8 3.8 2.4 4.5.3.1.5 0 .5-.3l.2-.9c.1-.2 0-.3-.1-.5a3.3 3.3 0 0 1-.8-2.3 4.8 4.8 0 0 1 5-4.8c2.7 0 4.2 1.7 4.2 3.9 0 2.9-1.3 5.3-3.2 5.3-1 0-1.8-.9-1.6-1.9.3-1.3.9-2.6.9-3.5 0-.8-.4-1.5-1.3-1.5-1.1 0-1.9 1.1-1.9 2.5 0 .9.3 1.5.3 1.5l-1.3 5.4c-.4 1.6-.1 3.5 0 3.7 0 .1.2.2.3.1.1-.1 1.6-2 2.1-3.8l.8-3c.4.8 1.5 1.4 2.7 1.4 3.6 0 6-3.3 6-7.6C20.7 5.1 17.9 2 12.3 2z"/></svg>
              </a>
              <a href={SOCIAL_LINKS.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube" title="YouTube"
                className="w-9 h-9 rounded-full flex items-center justify-center text-red-600 border border-red-200 transition-all hover:scale-110 hover:text-white hover:bg-red-600 hover:border-red-600">
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M23 7.5a3 3 0 0 0-2.1-2.1C19 5 12 5 12 5s-7 0-8.9.4A3 3 0 0 0 1 7.5 31 31 0 0 0 .6 12 31 31 0 0 0 1 16.5a3 3 0 0 0 2.1 2.1C5 19 12 19 12 19s7 0 8.9-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 23.4 12 31 31 0 0 0 23 7.5zM9.8 15.3V8.7l5.7 3.3-5.7 3.3z"/></svg>
              </a>
            </div>
            <a href="/shop-now/"
              className="btn-primary text-sm font-semibold px-5 py-2.5 rounded-xl flex items-center gap-2">
              <ShoppingCart className="w-4 h-4" />
              Shop Now
            </a>
          </div>

          {/* Mobile menu button */}
          <button onClick={() => setMobileOpen(!mobileOpen)} className="md:hidden p-2 -mr-1 rounded-lg shrink-0" style={{color: '#0f172a'}}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-menu">
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* ── ROW 2: featured pills (desktop) ── */}
        <div className="hidden md:flex items-center justify-center gap-5 mt-3 pt-3"
          style={{ borderTop: '1px solid rgba(15,23,42,0.06)' }}>
          <Link href="/promotions/"
            className="text-sm font-bold flex items-center gap-1.5 px-4 py-1.5 rounded-xl transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, rgba(244,63,94,0.12), rgba(184,134,11,0.12))',
              color: '#e11d48',
              border: '1px solid rgba(244,63,94,0.3)',
            }}>
            <Tag className="w-3.5 h-3.5" />
            Promotions
          </Link>
          <Link href="/digital-store/"
            className="text-sm font-bold flex items-center gap-1.5 px-4 py-1.5 rounded-xl transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(244,63,94,0.1))',
              color: '#7c3aed',
              border: '1px solid rgba(124,58,237,0.25)',
            }}>
            <Package className="w-3.5 h-3.5" />
            Digital Store
          </Link>
          <Link href="/etsy/"
            className="text-sm font-bold flex items-center gap-1.5 px-4 py-1.5 rounded-xl transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, rgba(241,100,30,0.12), rgba(255,138,76,0.12))',
              color: '#F1641E',
              border: '1px solid rgba(241,100,30,0.3)',
            }}>
            <Store className="w-3.5 h-3.5" />
            Etsy Digital Shop
          </Link>
          <Link href="/etsy-physical/"
            className="text-sm font-bold flex items-center gap-1.5 px-4 py-1.5 rounded-xl transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg, rgba(124,58,237,0.12), rgba(244,63,94,0.12))',
              color: '#7c3aed',
              border: '1px solid rgba(124,58,237,0.3)',
            }}>
            <Package className="w-3.5 h-3.5" />
            Etsy Physical Shop
          </Link>
        </div>
      </div>

      {/* Mobile dropdown */}
      {mobileOpen && (
        <div id="mobile-menu" className="md:hidden px-6 py-4 flex flex-col gap-3" style={{background: 'white', borderTop: '1px solid #e2e8f0'}}>
          {mainLinks.map(([label, href]) => (
            <Link key={href} href={href} onClick={() => setMobileOpen(false)}
              className="text-sm font-medium py-2" style={{color: '#475569'}}>
              {label}
            </Link>
          ))}
          <Link href="/promotions/" onClick={() => setMobileOpen(false)}
            className="text-sm font-bold py-2.5 px-4 rounded-xl flex items-center gap-2"
            style={{ background: 'linear-gradient(135deg, rgba(244,63,94,0.08), rgba(184,134,11,0.08))', color: '#e11d48', border: '1px solid rgba(244,63,94,0.25)' }}>
            <Tag className="w-4 h-4" />
            Promotions 🔥
          </Link>
          <Link href="/digital-store/" onClick={() => setMobileOpen(false)}
            className="text-sm font-bold py-2.5 px-4 rounded-xl flex items-center gap-2"
            style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(244,63,94,0.08))', color: '#7c3aed', border: '1px solid rgba(124,58,237,0.2)' }}>
            <Package className="w-4 h-4" />
            Digital Store ✨
          </Link>
          <Link href="/etsy/" onClick={() => setMobileOpen(false)}
            className="text-sm font-bold py-2.5 px-4 rounded-xl flex items-center gap-2"
            style={{ background: 'linear-gradient(135deg, rgba(241,100,30,0.1), rgba(255,138,76,0.1))', color: '#F1641E', border: '1px solid rgba(241,100,30,0.25)' }}>
            <Store className="w-4 h-4" />
            Etsy Digital Shop
          </Link>
          <Link href="/etsy-physical/" onClick={() => setMobileOpen(false)}
            className="text-sm font-bold py-2.5 px-4 rounded-xl flex items-center gap-2"
            style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.1), rgba(244,63,94,0.1))', color: '#7c3aed', border: '1px solid rgba(124,58,237,0.25)' }}>
            <Package className="w-4 h-4" />
            Etsy Physical Shop
          </Link>
          <a href="/shop-now/" className="btn-primary text-sm font-semibold px-5 py-3 rounded-xl text-center flex items-center justify-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            Shop Now
          </a>
        </div>
      )}
    </nav>
  )
}
