import Link from 'next/link'
import { notFound } from 'next/navigation'
import { blogPosts, getPost } from '@/lib/blog'

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) return {}
  return {
    title: `${post.title} | Ibrahim’s Top Picks`,
    description: post.intro,
    alternates: { canonical: `/blog/${post.slug}/` },
    openGraph: { title: post.title, description: post.intro, type: 'article' as const },
  }
}

export default function Article({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  if (!post) notFound()
  const related = blogPosts.filter(entry => entry.topic === post.topic && entry.slug !== post.slug).slice(0, 3)
  return (
    <article className="brand-frame brand-section brand-page brand-prose">
      <Link className="brand-inline" href="/blog/">All guides</Link>
      <p>{post.topic}</p>
      <h1>{post.title}</h1>
      <p>{post.intro}</p>
      <div className="catalog-detail-body">
        <section><h2>What to do</h2><ol>{post.steps.map(step => <li key={step}>{step}</li>)}</ol></section>
        <section><Link className="brand-button" href={post.destination.href}>{post.destination.label}</Link></section>
        {related.length > 0 && <section><h2>Related guides</h2><ul>{related.map(entry => <li key={entry.slug}><Link className="brand-inline" href={`/blog/${entry.slug}/`}>{entry.title}</Link></li>)}</ul></section>}
      </div>
    </article>
  )
}
