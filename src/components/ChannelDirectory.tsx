import Link from 'next/link'
import { BookOpen, LayoutGrid, Store, Workflow } from 'lucide-react'
import { channels } from '@/lib/channels'

const icons = { '/etsy/': LayoutGrid, '/digital-store/': Workflow, '/books/': BookOpen, '/shopify-studio/': Store } as const

export default function ChannelDirectory() {
  return (
    <div className="brand-directory">
      {channels.map(({ name, href, description }) => {
        const Icon = icons[href as keyof typeof icons]
        return (
          <Link key={href} href={href} className="brand-channel">
            <span className="channel-icon"><Icon size={25} aria-hidden="true" /></span>
            <h3>{name}</h3>
            <p>{description}</p>
            <span className="channel-cta">Explore {name}</span>
          </Link>
        )
      })}
    </div>
  )
}
