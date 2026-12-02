import type { Metadata } from 'next'
import Link from 'next/link'
import ChannelDirectory from '@/components/ChannelDirectory'

export const metadata: Metadata = { alternates: { canonical: '/' } }

export default function Home() {
  return (
    <>
      <section className="brand-hero">
        <div className="brand-frame brand-hero-inner">
          <div>
            <h1>Practical tools for work and everyday life.</h1>
            <p>Discover templates, creator toolkits and published planners. If you’re building an online store, explore our Shopify Studio services.</p>
            <div className="brand-actions">
              <Link className="brand-button" href="/etsy/">Browse templates</Link>
              <Link className="brand-button secondary" href="/shopify-studio/">Explore Shopify Studio</Link>
            </div>
          </div>
          <img src="/images/founder-poster.jpg" alt="Hafiz Naveed Uddin, founder of Ibrahim’s Top Picks" width="420" height="480" fetchPriority="high" />
        </div>
      </section>
      <section className="brand-frame brand-section" aria-labelledby="explore">
        <h2 id="explore">Find what you need</h2>
        <ChannelDirectory />
      </section>
      <section className="brand-frame brand-section brand-note">
        <h2>Meet Hafiz Naveed Uddin</h2>
        <p>Ibrahim’s Top Picks is an independent shop and studio based in Karachi, Pakistan.</p>
        <Link href="/about/">Read about the founder</Link>
      </section>
    </>
  )
}
