import Link from 'next/link'
import { blogPosts } from '@/lib/blog'

export const metadata = {
  title: 'Practical guides | Ibrahim’s Top Picks',
  description: 'Guides to printable trackers, creator workflows, Shopify and South Asian craft and cooking.',
  alternates: { canonical: '/blog/' },
}

const topics = Array.from(new Set(blogPosts.map(post => post.topic)))

export default function BlogPage() {
  return (
    <section className="brand-frame brand-section brand-page">
      <h1>Practical guides</h1>
      <p className="brand-intro">Find a starting point for organizing a routine, planning content or briefing a Shopify project.</p>
      <nav className="brand-index" aria-label="Guide topics">{topics.map(topic => <a key={topic} href={`#${topic.split(' ')[0]}`}>{topic}</a>)}</nav>
      {topics.map(topic => (
        <section className="catalog-group" key={topic} id={topic.split(' ')[0]}>
          <h2>{topic}</h2>
          <div className="catalog-grid">{blogPosts.filter(post => post.topic === topic).map(post => (
            <article className="catalog-card" key={post.slug}>
              <Link href={`/blog/${post.slug}/`}><div className="catalog-copy"><h3>{post.title}</h3><p>{post.intro}</p><span className="brand-inline">Read the guide</span></div></Link>
            </article>
          ))}</div>
        </section>
      ))}
    </section>
  )
}
