import Link from 'next/link'
import PageHero from './PageHero'
import ProductCard from './ProductCard'

type Image = { src: string; alt: string }
type Related = { href: string; image?: string; alt?: string; title: string; price?: number; badge?: string }

const demos: Record<string, { video: string; reel: string; heading: string; duration: string }> = {
  '2027 Budget Planner Spreadsheet': { video: '0odhZl4XPCQ', reel: 'Dhadc6ksRiS', heading: 'Compare planned and actual spending', duration: '1:23' },
  '2027 Savings Challenge Book': { video: '7yvv4cnzpds', reel: 'DhaeWpExD-J', heading: 'Compare the 52-week and 100-envelope challenges', duration: '1:18' },
  'Job Application Tracker': { video: 'STawNoIPziI', reel: 'DhaZLd-sW6N', heading: 'Keep track of applications and follow-ups', duration: '1:17' },
  'Wedding Planner Spreadsheet': { video: 'rb2MdPgcFX4', reel: 'DhabmdvP_Cl', heading: 'Connect your guest list, RSVPs and budget', duration: '1:23' },
  'Debt Payoff Tracker (Snowball & Avalanche)': { video: '532Cla_qIPs', reel: 'DhaZ1W-pYiQ', heading: 'Compare snowball and avalanche payoff dates', duration: '1:22' },
}

export default function ProductDetail(p: {
  crumbs: { name: string; href?: string }[]
  eyebrow: string
  title: string
  subtitle?: string
  summary: string
  price: number
  priceNote: string
  buyUrl: string
  buyLabel: string
  trust: string[]
  facts: [string, string][]
  bestFor?: string
  inside: string[]
  note?: string
  images: Image[]
  faqs?: { q: string; a: string }[]
  stores?: { name: string; href: string }[]
  related: Related[]
  relatedTitle: string
  relatedCta: string
  allHref: string
  allLabel: string
  jsonLd: object[]
}) {
  const [cover, ...rest] = p.images
  const demo = demos[p.title]
  return (
    <>
      {p.jsonLd.map((ld, i) => <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />)}
      <PageHero crumbs={p.crumbs} eyebrow={p.eyebrow} title={p.title} intro={p.subtitle} />
      <div className="brand-frame lux-body">
        <div className="lux-product">
          <div className="lux-gallery">
            {cover && <a className="lux-gallery-main" href={cover.src}><img src={cover.src} alt={cover.alt} width="800" height="800" fetchPriority="high" /></a>}
            {rest.length > 0 && <div className="lux-thumbs">
              {rest.slice(0, 8).map(img => <a key={img.src} href={img.src} aria-label={`Open image: ${img.alt}`}><img src={img.src} alt={img.alt} loading="lazy" width="240" height="240" /></a>)}
            </div>}
          </div>
          <aside className="lux-buy" aria-label="Buy this product">
            <p className="lux-buy-summary">{p.summary}</p>
            <div className="lux-buy-price"><span className="lux-price lux-price-lg">${p.price.toFixed(2)}</span><span className="lux-buy-cur">USD</span></div>
            <p className="lux-small">{p.priceNote}</p>
            <a className="lux-btn lux-btn-gold" href={p.buyUrl} rel="noopener" target="_blank">{p.buyLabel} <span aria-hidden="true">↗</span></a>
            <ul className="lux-trust">{p.trust.map(t => <li key={t}>{t}</li>)}</ul>
            <dl className="lux-facts">{p.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            {p.stores && <div className="lux-stores">
              <p className="lux-small"><strong>Order from your country:</strong></p>
              <div className="lux-chips">{p.stores.map(s => <a key={s.name} href={s.href} rel="noopener" target="_blank">{s.name}</a>)}</div>
            </div>}
          </aside>
        </div>

        {demo && <section className="lux-section" aria-label="Product walkthrough">
          <div className="lux-section-head"><p className="lux-eyebrow">Watch the demo · English</p><h2>{demo.heading}</h2></div>
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "1rem" }}>
            <a className="lux-btn lux-btn-gold" href={"https://www.youtube.com/watch?v=" + demo.video} target="_blank" rel="noopener noreferrer">Watch on YouTube · {demo.duration} ↗</a>
            <a className="lux-link" href={"https://www.instagram.com/hafiznaveedchuhan/reel/" + demo.reel + "/"} target="_blank" rel="noopener noreferrer">Watch the Instagram Reel ↗</a>
          </div>
          <p style={{ marginTop: "1rem" }}>For more planner demos, <a className="lux-link" href="https://www.youtube.com/@IbrahimsTopPicks?sub_confirmation=1" target="_blank" rel="noopener noreferrer">subscribe on YouTube</a> or <a className="lux-link" href="https://www.instagram.com/hafiznaveedchuhan/" target="_blank" rel="noopener noreferrer">follow on Instagram</a>.</p>
        </section>}

        <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Inside</p><h2>What you get</h2></div>
          <ul className="lux-checks">{p.inside.map(line => <li key={line} className={line.trim().endsWith(':') ? 'lux-sub' : undefined}>{line}</li>)}</ul>
          {p.note && <p className="lux-note">{p.note}</p>}
        </section>

        {p.bestFor && <section className="lux-section lux-for">
          <p className="lux-eyebrow">Made for</p>
          <p className="lux-for-text">{p.bestFor}</p>
        </section>}

        {rest.length > 0 && <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Preview</p><h2>Take a look inside</h2></div>
          <div className="lux-previews">{rest.map(img => <figure key={img.src}><a href={img.src}><img src={img.src} alt={img.alt} loading="lazy" width="640" height="480" /></a><figcaption>{img.alt}</figcaption></figure>)}</div>
        </section>}

        {p.faqs && p.faqs.length > 0 && <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Questions</p><h2>Frequently asked questions</h2></div>
          <div className="lux-faq">{p.faqs.map(f => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
        </section>}

        <section className="lux-cta-band">
          <div>
            <h2>{p.title}</h2>
            <p><span className="lux-price">${p.price.toFixed(2)}</span> · {p.priceNote}</p>
          </div>
          <a className="lux-btn lux-btn-gold" href={p.buyUrl} rel="noopener" target="_blank">{p.buyLabel} <span aria-hidden="true">↗</span></a>
        </section>

        {p.related.length > 0 && <section className="lux-section">
          <div className="lux-section-head lux-head-row"><div><p className="lux-eyebrow">More picks</p><h2>{p.relatedTitle}</h2></div><Link className="lux-link" href={p.allHref}>{p.allLabel} →</Link></div>
          <div className="lux-grid">{p.related.map(r => <ProductCard key={r.href} href={r.href} image={r.image} alt={r.alt} title={r.title} price={r.price} badge={r.badge} cta={p.relatedCta} />)}</div>
        </section>}
      </div>
    </>
  )
}
