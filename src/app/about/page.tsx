import Link from 'next/link'
import PageHero from '@/components/PageHero'
import books from '@/data/amazonBooks.json'
import etsy from '@/data/etsyProducts.json'

export const metadata = {
  title: 'About Hafiz Naveed Uddin | Ibrahim’s Top Picks',
  description: 'Meet the Karachi-based founder behind Ibrahim’s Top Picks: paperback planners on Amazon, spreadsheet and printable templates on Etsy and Gumroad, and Shopify Studio.',
  alternates: { canonical: '/about/' },
}

export default function About() {
  const stats: [string, string][] = [[String(books.books.length), 'paperback books on Amazon'], [String(etsy.products.length), 'digital templates on Etsy'], ['10+', 'Amazon stores worldwide']]
  return (
    <>
      <PageHero eyebrow="About" title="Meet Hafiz Naveed Uddin" intro="Founder of Ibrahim’s Top Picks, an independent shop and studio based in Karachi, Pakistan." />
      <div className="brand-frame lux-body">
        <div className="lux-grid">{stats.map(([n, l]) => <div className="lux-tile" key={l}><span className="lux-price lux-price-lg">{n}</span><p>{l}</p></div>)}</div>
        <section className="lux-section lux-panel lux-prose">
          <p>I build digital templates for everyday tasks, publish paperback planners and log books, and help businesses set up or improve Shopify stores.</p>
          <p>My work brings together full-stack development and AI automation. I use AI tools to help draft layouts, formulas and wording, then I review, edit and test every page and spreadsheet myself before it is listed.</p>
          <p>Every product on this site has its own page with real photos of the pages inside, so you can see exactly what you get before you buy on Amazon, Etsy or Gumroad.</p>
          <div className="lux-actions">
            <Link className="lux-btn lux-btn-gold" href="/books/">Browse the books</Link>
            <Link className="lux-btn lux-btn-dark" href="/etsy/">Browse the templates</Link>
            <Link className="lux-btn lux-btn-dark" href="/contact/">Get in touch</Link>
          </div>
        </section>
      </div>
    </>
  )
}
