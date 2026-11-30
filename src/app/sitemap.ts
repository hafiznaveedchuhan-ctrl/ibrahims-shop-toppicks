import { MetadataRoute } from 'next'
import { products } from '@/lib/data'
import { blogPosts } from '@/lib/blog'
import etsy from '@/data/etsyProducts.json'
import books from '@/data/amazonBooks.json'

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ibrahimtoppicks.com'
  // next.config.mjs sets trailingSlash:true — every URL here must match that
  // exactly, or Google Search Console flags the whole sitemap as "Page with
  // redirect" (a no-slash URL 308s to the slash version) and won't index from it.
  const static_pages = ['', '/products', '/blog', '/lookbook', '/reviews', '/about', '/contact', '/digital-store', '/etsy', '/books', '/ecosystem', '/shopify-studio', '/promotions', '/shop-now', '/privacy', '/terms', '/affiliate-disclosure'].map(p => ({
    url: p === '' ? `${base}/` : `${base}${p}/`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.8,
  }))
  const product_pages = products.map(p => ({
    url: `${base}/products/${p.productId}/`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9,
  }))
  const blog_pages = blogPosts.map(p => ({
    url: `${base}/blog/${p.slug}/`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.7,
  }))
  const etsy_pages = etsy.products.map(p => ({
    url: `${base}/etsy/${p.slug}/`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9,
  }))
  const book_pages = books.books.map(b => ({
    url: `${base}/books/${b.slug}/`, lastModified: new Date(), changeFrequency: 'weekly' as const, priority: 0.9,
  }))
  return [...static_pages, ...etsy_pages, ...book_pages, ...product_pages, ...blog_pages]
}
