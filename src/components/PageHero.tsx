import Link from 'next/link'

type Crumb = { name: string; href?: string }

export default function PageHero({ eyebrow, title, intro, crumbs, children }: {
  eyebrow?: string
  title: string
  intro?: string
  crumbs?: Crumb[]
  children?: React.ReactNode
}) {
  return (
    <header className="lux-hero">
      <div className="lux-hero-glow" aria-hidden="true" />
      <div className="brand-frame lux-hero-inner">
        {crumbs && crumbs.length > 0 && (
          <nav className="lux-crumbs" aria-label="Breadcrumb">
            {crumbs.map((c, i) => (
              <span key={c.name}>
                {c.href ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                {i < crumbs.length - 1 && <span className="lux-crumb-sep" aria-hidden="true">/</span>}
              </span>
            ))}
          </nav>
        )}
        {eyebrow && <p className="lux-eyebrow">{eyebrow}</p>}
        <h1>{title}</h1>
        {intro && <p className="lux-hero-intro">{intro}</p>}
        {children}
      </div>
    </header>
  )
}
