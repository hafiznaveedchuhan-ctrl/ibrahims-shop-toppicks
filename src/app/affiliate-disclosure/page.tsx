import { SOCIAL_LINKS } from '@/lib/data'

export const metadata = { title: 'Affiliate Disclosure | IBRAHIM’S SHOP', description: 'How IBRAHIM’S SHOP earns commissions through affiliate links.' }

export default function DisclosurePage() {
  return (
    <div className="min-h-screen" style={{background:'linear-gradient(135deg,#f8fafc,#fdf4ff 60%,#fff7ed)'}}>
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20 font-outfit text-slate-700 leading-relaxed">
        <h1 className="font-playfair text-4xl font-bold text-slate-900 mb-2">Affiliate Disclosure</h1>
        <p className="text-sm text-slate-500 mb-8">Last updated: June 2026</p>

        <p className="mb-4">We believe in full transparency, as required by the U.S. FTC and the U.K. ASA.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">How we earn</h2>
        <p className="mb-4">IBRAHIM’S SHOP participates in the AliExpress Affiliate Programme. When you click a link on our site and make a purchase on AliExpress, we may earn a small commission — <strong>at no extra cost to you</strong>. The price you pay is exactly the same.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Our promise</h2>
        <p className="mb-4">Earning a commission never changes our opinion. We curate products that we believe offer good value, and we encourage you to read the genuine, verified buyer reviews and live ratings on each product’s AliExpress page before deciding.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">About ratings & figures</h2>
        <p className="mb-4">Any star ratings or popularity figures shown on this site are indicative of the AliExpress listing at the time we curated it and may change. Always check the live rating and reviews on AliExpress.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Questions</h2>
        <p className="mb-4">Email <a className="text-purple-600 font-semibold" href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a>.</p>
      </div>
    </div>
  )
}
