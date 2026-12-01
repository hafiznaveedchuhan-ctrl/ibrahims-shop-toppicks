import Link from 'next/link'
import { channels } from '@/lib/channels'

export default function ChannelDirectory() {
  return (
    <div className="brand-directory">
      {channels.map(({ name, href, description }) => (
        <Link key={href} href={href} className="brand-channel">
          <h2>{name}</h2>
          <p>{description}</p>
          <span>Explore {name}</span>
        </Link>
      ))}
    </div>
  )
}
