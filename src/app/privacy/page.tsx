import { SOCIAL_LINKS } from '@/lib/data'

export const metadata = { title: 'Privacy Policy | IBRAHIM’S SHOP', description: 'How IBRAHIM’S SHOP collects, uses and protects your information.' }

export default function PrivacyPage() {
  return (
    <div className="min-h-screen" style={{background:'linear-gradient(135deg,#f8fafc,#fdf4ff 60%,#fff7ed)'}}>
      <div className="max-w-3xl mx-auto px-6 pt-32 pb-20 font-outfit text-slate-700 leading-relaxed">
        <h1 className="font-playfair text-4xl font-bold text-slate-900 mb-2">Privacy Policy</h1>
        <p className="text-sm text-slate-500 mb-8">Last updated: November 2026</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Who we are</h2>
        <p className="mb-4">IBRAHIM’S SHOP is an affiliate website that curates and reviews products available on AliExpress. We do not sell products directly; purchases happen on AliExpress.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Information we collect</h2>
        <p className="mb-4">We collect only what we need: (1) your email address, if you choose to subscribe to our newsletter; and (2) anonymous usage data through analytics (such as pages visited and general location), used to improve the site. We do not collect payment information — all payments are handled by AliExpress.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">How we use it</h2>
        <p className="mb-4">Emails are used only to send product picks, deals and updates. Analytics data helps us understand what visitors find useful. We never sell your personal data to anyone.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Cookies & analytics</h2>
        <p className="mb-4">We use Google Analytics, which sets cookies to measure traffic anonymously. You can disable cookies in your browser at any time without affecting your ability to browse the site.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Third-party links</h2>
        <p className="mb-4">Our pages link to AliExpress and other third-party sites. When you click out, their own privacy policies apply. We are not responsible for the content or practices of those sites.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">YouTube API Services</h2>
        <p className="mb-4">Our internal tool &ldquo;IBRAHIM TOP PICKS Shorts Uploader&rdquo; uses YouTube API Services to upload short product videos to our own YouTube channel, IBRAHIM TOP PICKS. It is used only by the channel owner and is not offered to other users. By using it, the channel owner agrees to the <a className="text-purple-600 font-semibold" href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">YouTube Terms of Service</a>, and Google&rsquo;s handling of data is described in the <a className="text-purple-600 font-semibold" href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a>.</p>
        <p className="mb-4"><strong>What the tool accesses:</strong> with the owner&rsquo;s permission (Google OAuth), it can upload videos to the owner&rsquo;s channel and read basic channel and video information (channel name and ID, video ID, title and privacy status) to confirm each upload. It does not read, download or store videos, comments or personal data of other YouTube users.</p>
        <p className="mb-4"><strong>How the data is used and stored:</strong> the returned video ID and status are kept in a private upload log on the owner&rsquo;s computer, together with the OAuth token needed to upload. This data is not sold, shared with or disclosed to any third party, and no cookies or tracking are placed on any device through this tool. Stored data is deleted when it is no longer needed, and at the latest within 30 days after access is revoked.</p>
        <p className="mb-4"><strong>Revoking access:</strong> the channel owner can remove the tool&rsquo;s access at any time on the <a className="text-purple-600 font-semibold" href="https://security.google.com/settings/security/permissions" target="_blank" rel="noopener noreferrer">Google security settings page</a>. Questions about this section can be sent to the contact email below.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Your rights</h2>
        <p className="mb-4">You can unsubscribe from our emails at any time using the link in any message, or request that we delete your email from our list by contacting us.</p>

        <h2 className="font-playfair text-xl font-bold text-slate-900 mt-8 mb-2">Contact</h2>
        <p className="mb-4">Questions about this policy? Email us at <a className="text-purple-600 font-semibold" href={`mailto:${SOCIAL_LINKS.email}`}>{SOCIAL_LINKS.email}</a>.</p>
      </div>
    </div>
  )
}
