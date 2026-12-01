import type { Metadata } from 'next'
import Link from 'next/link'
import { BookOpen, LayoutGrid, Store, Workflow } from 'lucide-react'
import ChannelDirectory from '@/components/ChannelDirectory'

export const metadata: Metadata = { alternates: { canonical: '/' } }

const selections = [
  {
    href: '/etsy/budget-planner-2027/', title: '2027 Budget Planner', market: 'Etsy spreadsheet',
    image: '/images/etsy/budget-planner-hero.webp',
    alt: 'Budget planner spreadsheet showing the yearly dashboard with example entries',
  },
  {
    href: '/books/budget-planner-2027-book/', title: 'Budget Planner Paperback', market: 'Print edition',
    image: '/books/budget-planner-2027-book/cover.webp', alt: 'Purple cover of the 2027 Budget Planner paperback',
  },
  {
    href: '/digital-store/', title: 'Pinterest to Profit System', market: 'Gumroad toolkit',
    image: '/images/DIGITAL-P2P-COVER.jpg', alt: 'Pinterest to Profit toolkit cover and sample templates',
  },
]

const shortcuts = [
  { href: '/etsy/', title: 'Templates', Icon: LayoutGrid },
  { href: '/digital-store/', title: 'Digital tools', Icon: Workflow },
  { href: '/books/', title: 'Print books', Icon: BookOpen },
  { href: '/shopify-studio/', title: 'Shopify services', Icon: Store },
]

export default function Home() {
  return (
    <>
      <section className="storefront-hero">
        <div className="brand-frame storefront-hero-inner">
          <div className="storefront-pitch">
            <p className="storefront-kicker">The independent shop &amp; studio</p>
            <h1>Make a plan.<br /><em>Make it happen.</em></h1>
            <p className="storefront-intro">Find practical spreadsheets, printables and books for everyday work. Building an online shop? Our Shopify Studio can help.</p>
            <div className="brand-actions">
              <Link className="brand-button" href="/etsy/">Browse templates</Link>
              <Link className="brand-button secondary" href="/about/">Meet the founder</Link>
            </div>
          </div>
          <div className="storefront-showcase" aria-label="Featured products">
            {selections.map((item, index) => (
              <Link className={index === 0 ? 'showcase-card showcase-lead' : 'showcase-card'} key={item.href} href={item.href}>
                <div className="showcase-image"><img src={item.image} alt={item.alt} width="570" height="420" fetchPriority={index === 0 ? 'high' : undefined} /></div>
                <div className="showcase-copy"><span>{item.market}</span><strong>{item.title}</strong></div>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <div className="storefront-shortcuts">
        <nav className="brand-frame" aria-label="Shop departments">
          {shortcuts.map(({ href, title, Icon }) => <Link href={href} key={href}><Icon aria-hidden="true" size={20} />{title}</Link>)}
        </nav>
      </div>
      <section className="brand-frame brand-section" aria-labelledby="explore">
        <h2 id="explore">Explore the shop &amp; studio</h2>
        <ChannelDirectory />
      </section>
      <section className="founder-band">
        <div className="brand-frame founder-band-inner">
          <img src="/images/founder-poster.jpg" alt="Hafiz Naveed Uddin working at his desk" width="1000" height="1415" loading="lazy" />
          <div>
            <p className="storefront-kicker">About the founder</p>
            <h2>Meet Hafiz Naveed Uddin</h2>
            <p>Ibrahim’s Top Picks brings together the planning tools, books and ecommerce services I build from my studio in Karachi.</p>
            <Link className="brand-button" href="/about/">Read my story</Link>
          </div>
        </div>
      </section>
    </>
  )
}
