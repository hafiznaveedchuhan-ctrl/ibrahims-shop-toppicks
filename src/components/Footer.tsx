import Link from 'next/link'
import { channels } from '@/lib/channels'

export default function Footer() {
  return (
    <footer className="brand-footer">
      <div className="brand-frame brand-footer-grid">
        <div>
          <Link href="/" className="brand-wordmark"><img src="/images/brand-logo.png" width="42" height="42" alt="" /><span>Ibrahim’s <strong>Top Picks</strong></span></Link>
          <p>Independent shop and Shopify studio based in Karachi, Pakistan.</p>
        </div>
        <nav aria-label="Explore"><h2>Shop &amp; studio</h2>{channels.map(({ name, href }) => <Link key={href} href={href}>{name}</Link>)}</nav>
        <nav aria-label="Company">
          <h2>Company</h2><Link href="/">Home</Link><Link href="/about/">About</Link><Link href="/contact/">Contact</Link>
          <Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link>
        </nav>
      </div>
    </footer>
  )
}
