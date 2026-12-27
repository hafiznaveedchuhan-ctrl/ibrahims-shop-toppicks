import type { Metadata } from 'next'
import Link from 'next/link'
import ChannelDirectory from '@/components/ChannelDirectory'

export const metadata: Metadata = {
  title: 'Budget Planners, Printable Trackers & Creator Toolkits',
  description: 'Try a free monthly budget in USD, GBP or EUR. Explore Etsy spreadsheets, Gumroad toolkits and Amazon KDP planners with English video walkthroughs.',
  alternates: { canonical: '/' },
}

export default function Home() {
  return (
    <>
      <section className="brand-hero">
        <div className="brand-frame brand-hero-inner">
          <div>
            <h1>Practical tools for work and everyday life.</h1>
            <p>Explore Etsy templates, Gumroad toolkits and Amazon KDP planners. Try a free monthly budget in USD, GBP or EUR.</p>
            <div className="brand-actions">
              <Link className="brand-button" href="/etsy/">Browse templates</Link>
              <a className="brand-button secondary" href="/budget-lite">Try the free budget planner</a>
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
        <h2>See the planners in action</h2>
        <p>Preview the pages and spreadsheets before you choose. Watch English walkthroughs or follow us for quick planning tips.</p>
        <div className="brand-actions">
          <a className="brand-button" href="https://www.youtube.com/@IbrahimsTopPicks/playlists">YouTube playlists</a>
          <a className="brand-button secondary" href="https://www.instagram.com/hafiznaveedchuhan/reels/">Instagram Reels</a>
        </div>
      </section>
      <section className="brand-frame brand-section brand-note">
        <h2>Meet Hafiz Naveed Uddin</h2>
        <p>Ibrahim’s Top Picks is an independent shop and studio based in Karachi, Pakistan.</p>
        <Link href="/about/">Read about the founder</Link>
      </section>
    </>
  )
}

