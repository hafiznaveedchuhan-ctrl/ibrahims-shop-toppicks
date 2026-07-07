import { notFound } from 'next/navigation'
import { Metadata } from 'next'
import { products } from '@/lib/data'
import { productLd, breadcrumbLd, SITE } from '@/lib/seo'
import ProductDetail from './ProductDetail'

// Pre-render every product page at build time (SSG), matching /blog/[slug].
// Without this the route renders dynamically (ƒ) per request. See docs/reverse-engineered Gap G7.
export function generateStaticParams() {
  return products.map(p => ({ productId: p.productId }))
}

export async function generateMetadata({ params }: { params: { productId: string } }): Promise<Metadata> {
  const p = products.find(x => x.productId === params.productId)
  if (!p) return {}
  return {
    title: `${p.name} 2026 — ${p.tagline?.split('—')[0]?.trim() || p.category} | IBRAHIM’S SHOP`,
    description: `${p.description?.substring(0, 150)}... Ships free worldwide. Rated ${p.rating}★ on AliExpress (indicative — verify on AliExpress).`,
    alternates: { canonical: `${SITE}/products/${p.productId}` },
    openGraph: {
      title: `${p.name} | IBRAHIM’S SHOP`,
      description: p.tagline || '',
      images: p.images?.[0] ? [{ url: p.images[0] }] : [],
    },
  }
}

export default function ProductPage({ params }: { params: { productId: string } }) {
  const product = products.find(p => p.productId === params.productId)
  if (!product) return notFound()
  // Product schema (aggregateRating + brand, NO price) and breadcrumb — built via lib/seo.
  const ld = productLd(product)
  const crumbs = breadcrumbLd([
    { name: 'Home', url: SITE },
    { name: 'Products', url: `${SITE}/products` },
    { name: product.name, url: `${SITE}/products/${product.productId}` },
  ])
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <ProductDetail product={product} allProducts={products} />
    </>
  )
}
