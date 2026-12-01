import Link from 'next/link'
import { channels } from '@/lib/channels'

export default function Navbar() {
  return (
    <header className="brand-header">
      <div className="brand-frame brand-nav">
        <Link href="/" className="brand-wordmark">Ibrahim’s <span>Top Picks</span></Link>
        <nav aria-label="Main navigation">
          {[...channels, { name: 'Guides', href: '/blog/' }, { name: 'Contact', href: '/contact/' }].map(({ name, href }) =>
            <Link key={href} href={href}>{name}</Link>
          )}
        </nav>
      </div>
    </header>
  )
}
