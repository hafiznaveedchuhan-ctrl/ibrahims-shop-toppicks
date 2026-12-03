'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

const links = [
  ['Home', '/'], ['About', '/about/'], ['Etsy', '/etsy/'], ['Gumroad', '/digital-store/'],
  ['Books', '/books/'], ['Shopify Studio', '/shopify-studio/'], ['Guides', '/blog/'], ['Contact', '/contact/'],
]

export default function Navbar() {
  const pathname = usePathname().replace(/\/$/, '') || '/'
  return (
    <header className="brand-header">
      <div className="brand-frame brand-nav">
        <Link href="/" className="brand-wordmark">
          <img src="/images/brand-logo.png" width="42" height="42" alt="" />
          <span>Ibrahim’s <strong>Top Picks</strong></span>
        </Link>
        <nav aria-label="Main navigation">
          {links.map(([label, href]) => {
            const target = href.replace(/\/$/, '') || '/'
            const active = pathname === target || target !== '/' && pathname.startsWith(target + '/')
            return <Link key={href} href={href} aria-current={active ? 'page' : undefined}>{label}</Link>
          })}
        </nav>
      </div>
    </header>
  )
}
