import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { notFound } from 'next/navigation'
import { blogPosts, getPost } from '@/lib/blog'

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) return {}
  const description = post.slug === 'pcos-tracker-printable'
    ? 'Set up a printable PCOS symptom journal to organise dates, symptoms, medication notes and questions for your next healthcare appointment.'
    : post.intro
  return {
    title: `${post.title} | Ibrahim’s Top Picks`,
    description,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { title: post.title, description, type: 'article' as const },
  }
}

export default function Article({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()
  const related = blogPosts.filter(entry => entry.topic === post.topic && entry.slug !== post.slug).slice(0, 3)
  return (
    <>
      <PageHero crumbs={[{ name: 'Home', href: '/' }, { name: 'Guides', href: '/blog/' }, { name: post.title }]} eyebrow={post.topic} title={post.title} intro={post.intro} />
      <div className="brand-frame lux-body">
        <article className="lux-panel lux-prose">
          <h2>What to do</h2>
          <ol className="lux-steps">{post.steps.map(step => <li key={step}>{step}</li>)}</ol>
          <div className="lux-actions"><Link className="lux-btn lux-btn-gold" href={post.destination.href}>{post.destination.label}</Link></div>
        </article>
        {related.length > 0 && <section className="lux-section">
          <div className="lux-section-head"><p className="lux-eyebrow">Keep reading</p><h2>Related guides</h2></div>
          <div className="lux-grid">{related.map(entry => <Link className="lux-tile" key={entry.slug} href={`/blog/${entry.slug}/`}><h3>{entry.title}</h3><p>{entry.intro}</p></Link>)}</div>
        </section>}
      </div>
    </>
  )
}
