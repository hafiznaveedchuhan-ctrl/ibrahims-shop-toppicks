import Link from 'next/link'
import { notFound } from 'next/navigation'
import data from '@/data/etsyProducts.json'

// One page per Etsy product, built at export time. Facts come from the Etsy API export, so the price and the
// Etsy link are always the real ones. No ratings are shown or marked up (we only state what is true).
type P = (typeof data.products)[number]
const BASE = 'https://ibrahimtoppicks.com'
const money = (n: number) => `$${n.toFixed(2)}`
const get = (slug: string): P | undefined => data.products.find((p) => p.slug === slug)

export function generateStaticParams() {
  return data.products.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const p = get(params.slug)
  if (!p) return {}
  const desc = `${p.summary.slice(0, 150)}${p.summary.length > 150 ? '…' : ''}`
  return {
    metadataBase: new URL(BASE),
    title: `${p.name} – ${p.kind === 'print' ? 'Printable PDF' : p.kind === 'canva' ? 'Canva Templates' : 'Google Sheets & Excel'} | Ibrahim’s Top Picks`,
    description: desc,
    alternates: { canonical: `/etsy/${p.slug}/` },
    openGraph: { title: p.name, description: desc, url: `/etsy/${p.slug}/`, type: 'website', images: [{ url: p.images[0].src }] },
    twitter: { card: 'summary_large_image', title: p.name, description: desc, images: [p.images[0].src] },
  }
}

export default function Page({ params }: { params: { slug: string } }) {
  const p = get(params.slug)
  if (!p) notFound()
  const price = p.salePrice ?? p.price
  const ld = [
    {
      '@context': 'https://schema.org', '@type': 'Product', name: p.name, description: p.summary,
      image: p.images.map((i) => i.src), sku: String(p.id), brand: { '@type': 'Brand', name: 'Ibrahim’s Top Picks' },
      audience: { '@type': 'Audience', audienceType: p.bestFor },
      additionalProperty: [
        { '@type': 'PropertyValue', name: 'Format', value: p.format },
        { '@type': 'PropertyValue', name: 'Works with', value: p.worksWith },
        { '@type': 'PropertyValue', name: 'Inside', value: p.count },
        { '@type': 'PropertyValue', name: 'Delivery', value: 'Instant digital download from Etsy' },
      ],
      offers: { '@type': 'Offer', url: p.url, price: price.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock',
        seller: { '@type': 'Organization', name: 'Ibrahimtoppicks on Etsy' } },
    },
    {
      '@context': 'https://schema.org', '@type': 'FAQPage',
      mainEntity: p.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    },
    {
      '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Etsy shop', item: `${BASE}/etsy/` },
        { '@type': 'ListItem', position: 2, name: p.name, item: `${BASE}/etsy/${p.slug}/` },
      ],
    },
  ]
  const related = p.related.map(get).filter(Boolean) as P[]
  const how = p.kind === 'print'
    ? ['Buy on Etsy and download the PDF from Purchases.', 'Print in A4 or US Letter, or open it in a note-taking app on a tablet.', 'Fill in the pages; reprint them as often as you like.']
    : p.kind === 'canva'
      ? ['Buy on Etsy and open the PDF with your template links.', 'Click a link to copy the designs into your free Canva account.', 'Change text, colours and photos, then post.']
      : ['Buy on Etsy and download the .xlsx file from Purchases.', 'Upload it to Google Drive and open with free Google Sheets, or open it in Excel.', 'Type your own numbers; the dashboard fills itself in.']

  return (
    <main className="mx-auto max-w-5xl px-4 pt-40 pb-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <nav className="mb-4 text-sm text-gray-500"><Link href="/etsy/" className="hover:underline">Etsy shop</Link> / {p.name}</nav>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="grid gap-3">
          {p.images.slice(0, 4).map((im, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={im.src} src={im.src} alt={im.alt || p.name} loading={i ? 'lazy' : 'eager'} width={570} height={428}
              className="w-full rounded-xl border border-gray-200" />
          ))}
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900">{p.name}</h1>
          <p className="mt-2 text-sm text-gray-500">{p.count} · instant download from Etsy</p>
          <p className="mt-4 text-gray-700">{p.summary}</p>
          <p className="mt-5 text-lg">
            {p.salePrice ? (
              <><span className="font-bold text-gray-900">{money(p.salePrice)}</span>{' '}
                <span className="text-gray-400 line-through">{money(p.price)}</span>{' '}
                <span className="text-sm text-gray-500">on Etsy (shop sale)</span></>
            ) : <span className="font-bold text-gray-900">{money(p.price)} on Etsy</span>}
          </p>
          <a href={p.url} target="_blank" rel="noopener"
            className="mt-4 inline-block w-full rounded-full bg-[#F1641E] px-6 py-3 text-center font-semibold text-white hover:bg-[#d9530f]">
            Buy on Etsy
          </a>
          <p className="mt-2 text-xs text-gray-500">Secure checkout on Etsy. Files are ready at once under Purchases.</p>

          <section className="mt-8">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">Quick facts</h2>
            <table className="w-full text-left text-sm text-gray-700">
              <tbody className="divide-y divide-gray-200">
                {[['What it is', p.name], ['Best for', p.bestFor], ['Works with', p.worksWith], ['Format', p.format],
                  ['Inside', p.count], ['Price', `${money(price)} on Etsy`], ['Delivery', 'Instant download, nothing is shipped']].map(([k, v]) => (
                  <tr key={k}><th className="w-32 py-2 pr-3 align-top font-semibold text-gray-900">{k}</th><td className="py-2">{v}</td></tr>
                ))}
              </tbody>
            </table>
          </section>

          {p.inside.length ? (
            <section className="mt-8">
              <h2 className="mb-2 text-xl font-semibold text-gray-900">What’s inside</h2>
              <ul className="list-disc space-y-1 pl-5 text-gray-700">{p.inside.map((x) => <li key={x}>{x}</li>)}</ul>
            </section>
          ) : null}

          <section className="mt-8">
            <h2 className="mb-2 text-xl font-semibold text-gray-900">How to use it</h2>
            <ol className="list-decimal space-y-1 pl-5 text-gray-700">{how.map((x) => <li key={x}>{x}</li>)}</ol>
          </section>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900">Questions</h2>
        <div className="divide-y divide-gray-200 rounded-xl border border-gray-200">
          {p.faqs.map((f) => (
            <div key={f.q} className="p-4">
              <h3 className="font-semibold text-gray-900">{f.q}</h3>
              <p className="mt-1 text-gray-700">{f.a}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 rounded-xl bg-gray-50 p-5 text-sm text-gray-700">
        <h2 className="mb-1 font-semibold text-gray-900">How it’s made</h2>
        <p>{p.howMade || 'Designed by our small family shop with the help of AI tools for drafting layouts and wording. Every file is reviewed, edited and tested by us before it is listed.'}</p>
        {p.health ? <p className="mt-2">This is an organising tool, not medical advice. Always follow your doctor’s guidance.</p> : null}
      </section>

      {related.length ? (
        <section className="mt-12">
          <h2 className="mb-4 text-2xl font-semibold text-gray-900">You may also like</h2>
          <div className="grid gap-4 sm:grid-cols-3">
            {related.map((r) => (
              <Link key={r.slug} href={`/etsy/${r.slug}/`} className="overflow-hidden rounded-xl border border-gray-200 bg-white hover:shadow-md">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={r.images[0].src} alt={r.images[0].alt || r.name} loading="lazy" width={570} height={428} className="aspect-[4/3] w-full object-cover" />
                <p className="p-3 text-sm font-semibold text-gray-900">{r.name}</p>
              </Link>
            ))}
          </div>
        </section>
      ) : null}
    </main>
  )
}
