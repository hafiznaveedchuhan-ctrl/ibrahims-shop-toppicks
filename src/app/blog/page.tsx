import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { blogPosts } from '@/lib/blog'

export const metadata = {
  title: 'Practical guides | Ibrahim’s Top Picks',
  description: 'Guides to printable trackers, creator workflows, Shopify and South Asian craft and cooking.',
  alternates: { canonical: '/blog/' },
}

const topics = Array.from(new Set(blogPosts.map(post => post.topic)))
const anchor = (t: string) => t.split(' ')[0]

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Guides" title="Practical guides" intro="Short, step-by-step guides for organizing a routine, planning content or briefing a Shopify project.">
        <nav className="lux-chips lux-chips-dark" aria-label="Guide topics">{topics.map(topic => <a key={topic} href={`#${anchor(topic)}`}>{topic}</a>)}</nav>
      </PageHero>
      <div className="brand-frame lux-body">
        {topics.map(topic => (
          <section className="lux-section" key={topic} id={anchor(topic)}>
            <div className="lux-section-head"><p className="lux-eyebrow">Topic</p><h2>{topic}</h2></div>
            <div className="lux-grid">{blogPosts.filter(post => post.topic === topic).map(post => (
              <Link className="lux-tile" key={post.slug} href={`/blog/${post.slug}/`}><h3>{post.title}</h3><p>{post.intro}</p><span className="lux-link">Read the guide →</span></Link>
            ))}</div>
          </section>
        ))}
      </div>
    </>
  )
}
