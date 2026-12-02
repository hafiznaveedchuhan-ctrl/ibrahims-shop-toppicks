import Link from 'next/link'
import { channels } from '@/lib/channels'

export default function Footer() {
  return (
    <footer className="brand-footer">
      <div className="brand-frame brand-footer-grid">
        <div><Link href="/" className="brand-wordmark">Ibrahim’s <span>Top Picks</span></Link></div>
        <nav aria-label="Explore">{channels.map(({ name, href }) => <Link key={href} href={href}>{name}</Link>)}</nav>
        <nav aria-label="Company">
          <Link href="/about/">About</Link><Link href="/contact/">Contact</Link>
          <Link href="/privacy/">Privacy</Link><Link href="/terms/">Terms</Link>
        </nav>
      </div>
    </footer>
  )
}
