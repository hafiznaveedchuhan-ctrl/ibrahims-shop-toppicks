import Link from 'next/link'
import data from '@/data/etsyProducts.json'

// Etsy digital shop hub. Data comes from the Etsy API (etsy-mcp: marketing/website/build_site_data.py),
// so names, prices and links always match Etsy. Every "Buy on Etsy" goes to that exact Etsy listing.
type P = (typeof data.products)[number]

const SHOP = 'https://www.etsy.com/shop/Ibrahimtoppicks?utm_source=ibrahimtoppicks&utm_medium=website&utm_campaign=etsy_hub'
const DESC =
  'Google Sheets templates and printable trackers from Ibrahim’s Top Picks on Etsy: budget, debt, Christmas gift tracker, wedding, inventory, client CRM, student, job search and health trackers. Instant download, A4 + US Letter, works in free Google Sheets and Excel.'

export const metadata = {
  metadataBase: new URL('https://ibrahimtoppicks.com'),
  title: 'Google Sheets Templates & Printable Trackers (Etsy Shop) | Ibrahim’s Top Picks',
  description: DESC,
  alternates: { canonical: '/etsy/' },
  openGraph: { title: 'Google Sheets Templates & Printable Trackers on Etsy', description: DESC, url: '/etsy/', type: 'website' },
  twitter: { card: 'summary_large_image', title: 'Google Sheets Templates & Printable Trackers on Etsy', description: DESC },
}

const money = (n: number) => `$${n.toFixed(2)}`

function Card({ p }: { p: P }) {
  const img = p.images[0]
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/etsy/${p.slug}/`} className="block">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={img.src} alt={img.alt || p.name} loading="lazy" width={570} height={428} className="aspect-[4/3] w-full object-cover" />
      </Link>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <h3 className="text-base font-semibold leading-snug text-gray-900">
          <Link href={`/etsy/${p.slug}/`} className="hover:underline">{p.name}</Link>
        </h3>
        <p className="text-sm text-gray-600">{p.count}</p>
        <p className="text-sm">
          {p.salePrice ? (
            <><span className="font-semibold text-gray-900">{money(p.salePrice)}</span>{' '}
              <span className="text-gray-400 line-through">{money(p.price)}</span>{' '}
              <span className="text-xs text-gray-500">on Etsy, sale price</span></>
          ) : (<span className="font-semibold text-gray-900">{money(p.price)} on Etsy</span>)}
        </p>
        <div className="mt-auto flex gap-2 pt-2">
          <a href={p.url} target="_blank" rel="noopener" className="flex-1 rounded-full bg-[#F1641E] px-4 py-2 text-center text-sm font-semibold text-white hover:bg-[#d9530f]">
            Buy on Etsy
          </a>
          <Link href={`/etsy/${p.slug}/`} className="rounded-full border border-gray-300 px-4 py-2 text-sm font-semibold text-gray-800 hover:bg-gray-50">
            Details
          </Link>
        </div>
      </div>
    </article>
  )
}

export default function Page() {
  const org = {
    '@context': 'https://schema.org', '@type': 'Organization', name: 'Ibrahim’s Top Picks',
    alternateName: ['Ibrahimtoppicks', 'IBRAHIM’S SHOP'], url: 'https://ibrahimtoppicks.com/etsy/',
    description: 'Small family shop from Karachi selling Google Sheets templates and printable trackers on Etsy.',
    sameAs: ['https://www.etsy.com/shop/Ibrahimtoppicks', 'https://www.pinterest.com/hafiznaveedc/',
      'https://www.youtube.com/channel/UCc6_jZ9XNgOqTsuc5suuQLw'],
  }
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Ibrahim’s Top Picks Etsy digital products',
    itemListElement: data.products.map((p, i) => ({
      '@type': 'ListItem', position: i + 1, url: `https://ibrahimtoppicks.com/etsy/${p.slug}/`, name: p.name,
    })),
  }
  return (
    <main className="mx-auto max-w-6xl px-4 pt-40 pb-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org) }} />
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">Google Sheets Templates &amp; Printable Trackers</h1>
        <p className="mx-auto mt-3 max-w-2xl text-gray-600">
          {data.products.length} instant-download tools from our Etsy shop. Spreadsheets work in free Google Sheets and Excel;
          printables come in A4 and US Letter. Every button below opens the exact product on Etsy.
        </p>
        {data.sale ? (
          <p className="mx-auto mt-4 inline-block rounded-full bg-orange-50 px-4 py-1 text-sm font-semibold text-[#c2410c]">
            Shop-wide sale on Etsy now: {Math.round(data.sale * 100)}% off
          </p>
        ) : null}
        <nav className="mt-6 flex flex-wrap justify-center gap-2 text-sm">
          {data.groups.map((g) => (
            <a key={g.id} href={`#${g.id}`} className="rounded-full border border-gray-300 px-3 py-1 text-gray-700 hover:bg-gray-50">{g.name}</a>
          ))}
        </nav>
      </header>

      {data.groups.map((g) => {
        const items = data.products.filter((p) => p.group === g.id)
        if (!items.length) return null
        return (
          <section key={g.id} id={g.id} className="mb-12 scroll-mt-24">
            <h2 className="mb-4 text-2xl font-bold text-gray-900">{g.name}</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((p) => <Card key={p.slug} p={p} />)}
            </div>
          </section>
        )
      })}

      <section className="rounded-2xl bg-gray-50 p-6 text-sm text-gray-700">
        <h2 className="mb-2 text-lg font-semibold text-gray-900">How it works</h2>
        <ol className="list-decimal space-y-1 pl-5">
          <li>Pick a product and tap “Buy on Etsy”. Checkout is on Etsy.</li>
          <li>Your files are ready at once under Purchases in your Etsy account. Nothing is shipped.</li>
          <li>Open spreadsheets in free Google Sheets or Excel, or print the PDFs at home.</li>
        </ol>
        <p className="mt-3">
          Made by our small family shop with the help of AI tools for drafting layouts, formulas and wording; every file is
          reviewed and tested by us. Health trackers are organising tools, not medical advice.
        </p>
        <a href={SHOP} target="_blank" rel="noopener" className="mt-4 inline-block font-semibold text-[#c2410c] hover:underline">
          See the whole shop on Etsy →
        </a>
      </section>
    </main>
  )
}
