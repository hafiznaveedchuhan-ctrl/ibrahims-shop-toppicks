import { SOCIAL_LINKS } from '@/lib/data'

export const metadata = { alternates: { canonical: "/terms/" }, title: 'Terms of Service | IBRAHIM’S SHOP', description: 'The terms for using the IBRAHIM’S SHOP website.' }

export default function TermsPage() {
  return (
    <div className="min-h-screen" style={{background:'linear-gradient(135deg,#f8fafc,#fdf4ff 60%,#fff7ed)'}}>
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20 font-outfit text-slate-700 leading-relaxed">
        <h1 className="font-playfair text-4xl font-bold text-slate-900 mb-2">Terms of Service</h1>
        <p className="text-sm text-slate-500 mb-8">Last updated: June 2026</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Acceptance</h2>
        <p className="mb-4">By using IBRAHIM’S SHOP you agree to these terms. If you do not agree, please do not use the site.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">What this site is</h2>
        <p className="mb-4">This site introduces our products and services. For purchases made on a marketplace, its checkout, delivery and support terms apply.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Pricing & availability</h2>
        <p className="mb-4">Check the current price, availability and purchase terms on the marketplace listing before buying.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">No guarantees</h2>
        <p className="mb-4">Our reviews and recommendations are opinions provided for information only. We make no guarantee about any product’s performance or results. Your purchase decision and any transaction is between you and the seller on the marketplace.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Intellectual property</h2>
        <p className="mb-4">The site’s original text and branding belong to IBRAHIM’S SHOP. Product images and trademarks belong to their respective owners.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Contact</h2>
        <p className="mb-4">Email <a className="text-purple-600 font-semibold" href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a> with any questions.</p>
      </div>
    </div>
  )
}
