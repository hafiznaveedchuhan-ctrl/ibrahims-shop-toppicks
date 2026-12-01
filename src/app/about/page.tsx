import Link from 'next/link'
import ChannelDirectory from '@/components/ChannelDirectory'

export const metadata = {
  title: 'About Hafiz Naveed Uddin | Ibrahim’s Top Picks',
  description: 'Meet the Karachi-based founder behind Ibrahim’s Top Picks and Shopify Studio.',
  alternates: { canonical: '/about/' },
}

export default function About() {
  return (
    <>
      <section className="about-hero">
        <div className="brand-frame about-hero-inner">
          <div>
            <p className="storefront-kicker">Founder · Karachi, Pakistan</p>
            <h1>I’m Hafiz Naveed Uddin.</h1>
            <p>I build practical digital products and help small businesses build Shopify stores they can run.</p>
            <div className="brand-actions"><Link className="brand-button" href="/contact/">Get in touch</Link><Link className="brand-button secondary" href="/shopify-studio/">Explore Shopify Studio</Link></div>
          </div>
          <figure className="about-portrait">
            <img src="/images/founder-poster.jpg" alt="Hafiz Naveed Uddin working at his desk" width="1000" height="1415" fetchPriority="high" />
            <figcaption>Hafiz Naveed Uddin · Founder of Ibrahim’s Top Picks</figcaption>
          </figure>
        </div>
      </section>
      <section className="brand-frame brand-section about-story" aria-labelledby="about-story">
        <h2 id="about-story">Why I built this shop</h2>
        <div>
          <p>I work in full-stack development and AI automation. Ibrahim’s Top Picks is where I put those skills to work on everyday problems, such as keeping track of a budget, organizing a project or preparing a store for launch.</p>
          <p>The shop brings my spreadsheets, printables and paperback planners together. Through Shopify Studio, I also help businesses plan storefronts, improve themes and prepare for migrations.</p>
        </div>
      </section>
      <section className="brand-frame brand-section" aria-labelledby="about-work">
        <h2 id="about-work">Explore my work</h2>
        <ChannelDirectory />
      </section>
    </>
  )
}
