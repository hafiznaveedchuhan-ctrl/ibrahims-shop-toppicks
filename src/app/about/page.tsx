import Link from 'next/link'

export const metadata = {
  title: 'About Hafiz Naveed Uddin | Ibrahim’s Top Picks',
  description: 'Meet the Karachi-based founder behind Ibrahim’s Top Picks and Shopify Studio.',
  alternates: { canonical: '/about/' },
}

export default function About() {
  return (
    <section className="brand-frame brand-section brand-page brand-prose">
      <h1>Meet Hafiz Naveed Uddin</h1>
      <p>I’m the founder of Ibrahim’s Top Picks, an independent shop and studio based in Karachi, Pakistan. I build digital templates for everyday tasks, publish planners and logbooks, and help businesses set up or improve Shopify stores.</p>
      <p>My work brings together full-stack development and AI automation. I apply that experience to how I build and organize the shop’s digital tools and studio projects.</p>
      <Link className="brand-button" href="/contact/">Get in touch</Link>
    </section>
  )
}
