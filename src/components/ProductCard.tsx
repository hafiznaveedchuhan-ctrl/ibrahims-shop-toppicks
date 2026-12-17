import Link from 'next/link'

export default function ProductCard({ href, image, alt, badge, title, meta, price, cta }: {
  href: string
  image?: string
  alt?: string
  badge?: string
  title: string
  meta?: string
  price?: number
  cta: string
}) {
  return (
    <article className="lux-card">
      <Link href={href} className="lux-card-link">
        <div className="lux-card-media">
          {image && <img src={image} alt={alt || title} width="640" height="480" loading="lazy" />}
          {badge && <span className="lux-badge">{badge}</span>}
        </div>
        <div className="lux-card-body">
          <h3>{title}</h3>
          {meta && <p className="lux-card-meta">{meta}</p>}
          <div className="lux-card-foot">
            {typeof price === 'number' && <span className="lux-price">${price.toFixed(2)}</span>}
            <span className="lux-card-cta">{cta} <span aria-hidden="true">→</span></span>
          </div>
        </div>
      </Link>
    </article>
  )
}
