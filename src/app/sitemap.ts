import { MetadataRoute } from 'next'
import { blogPosts } from '@/lib/blog'
import etsy from '@/data/etsyProducts.json'
import books from '@/data/amazonBooks.json'


export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://ibrahimtoppicks.com'
  // next.config.mjs sets trailingSlash:true — every URL here must match that
  // exactly, or Google Search Console flags the whole sitemap as "Page with
  // redirect" (a no-slash URL 308s to the slash version) and won't index from it.
  const static_pages = ['', '/blog', '/about', '/contact', '/digital-store', '/etsy', '/books', '/ecosystem', '/shopify-studio', '/shop-now', '/privacy', '/terms'].map(p => ({
    url: p === '' ? `${base}/` : `${base}${p}/`, changeFrequency: 'weekly' as const, priority: p === '' ? 1 : 0.8,
  }))
  const blog_pages = blogPosts.map(p => ({
    url: `${base}/blog/${p.slug}/`, changeFrequency: 'weekly' as const, priority: 0.7,
  }))
  const etsy_pages = etsy.products.map(p => ({
    url: `${base}/etsy/${p.slug}/`, changeFrequency: 'weekly' as const, priority: 0.9,
  }))
  const book_pages = books.books.map(b => ({
    url: `${base}/books/${b.slug}/`, changeFrequency: 'weekly' as const, priority: 0.9,
  }))
  return [
    // Budget Lite is a standalone static page served without a trailing slash.
    { url: base + "/budget-lite", changeFrequency: "monthly", priority: 0.9 },
    ...static_pages, ...etsy_pages, ...book_pages, ...blog_pages]
}

