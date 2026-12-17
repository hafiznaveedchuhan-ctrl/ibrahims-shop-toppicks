import books from '@/data/amazonBooks.json'
import etsy from '@/data/etsyProducts.json'
import { SITE, abs } from './seo'

export const AMAZON_STORES = [
  ['USA', 'com'], ['UK', 'co.uk'], ['Canada', 'ca'], ['Germany', 'de'], ['France', 'fr'],
  ['Italy', 'it'], ['Spain', 'es'], ['Netherlands', 'nl'], ['Australia', 'com.au'], ['Japan', 'co.jp'],
] as const

export const storeLinks = (asin: string) =>
  AMAZON_STORES.map(([name, tld]) => ({ name, href: `https://www.amazon.${tld}/dp/${asin}` }))

export const BOOK_KIND: Record<string, string> = {
  health: 'Health log', money: 'Money planner', school: 'Student planner', faith: 'Ramadan planner', kids: 'Kids activity', journal: 'Daily journal',
}
export const bookBadge = (kind: string) => BOOK_KIND[kind] || 'Paperback'

export const ETSY_KIND: Record<string, string> = { sheet: 'Spreadsheet', print: 'Printable', canva: 'Canva templates' }
export const etsyBadge = (kind: string) => ETSY_KIND[kind] || 'Digital download'

export function productLd(o: { name: string; description: string; image?: string; url: string; price: number; sku: string; category: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: o.name,
    description: o.description,
    image: abs(o.image),
    sku: o.sku,
    category: o.category,
    brand: { '@type': 'Brand', name: "Ibrahim's Top Picks" },
    url: o.url,
    offers: { '@type': 'Offer', price: o.price.toFixed(2), priceCurrency: 'USD', availability: 'https://schema.org/InStock', url: o.url },
  }
}

export function crumbLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: SITE + it.path })),
  }
}

export { books, etsy }
