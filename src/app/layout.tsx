import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import ChatWidget from '@/components/ChatWidget'
import { SOCIAL_LINKS } from '@/lib/data'
import { organizationLd, SITE } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'IBRAHIM’S SHOP — Best AliExpress Products 2026',
  description: 'Hand-picked AliExpress products highly rated on AliExpress: LED Face Mask, EMS Roller, Holographic Bag, Essential Oils, Gothic Eyeshadow, Diamond Nails & more. Ships to USA, UK, Canada, Germany, Australia & 200+ countries.',
  keywords: 'AliExpress deals, LED face mask, massage gun, press on nails, holographic bag, EMS roller, essential oil, gothic eyeshadow',
  alternates: { canonical: '/' },
  manifest: '/manifest.json',
  icons: { apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'IBRAHIM’S SHOP — Best AliExpress Products 2026',
    description: 'Hand-picked AliExpress products highly rated on AliExpress. Free worldwide shipping.',
    url: SITE,
    siteName: 'IBRAHIM’S SHOP',
    type: 'website',
    images: ['/og-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'IBRAHIM’S SHOP — Best AliExpress Products 2026',
    description: 'Hand-picked AliExpress products. Free worldwide shipping.',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
  verification: {
    other: { 'p:domain_verify': '424fbd919caa8b2dfe49f256c26bd8b4' },
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#7c3aed',
}

const orgLd = organizationLd([
  SOCIAL_LINKS.tiktok,
  SOCIAL_LINKS.pinterest,
  SOCIAL_LINKS.youtube,
  SOCIAL_LINKS.reddit,
])

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Faster font fetch (LCP) */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Organization structured data (FR-006) */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        {/* Accessibility: skip to main content */}
        <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:top-3 focus:left-3 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-white focus:text-slate-900 focus:shadow-lg focus:ring-2 focus:ring-purple-500">Skip to content</a>
        {/* GA4 Analytics */}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-DL1K0613EJ" strategy="afterInteractive" />
        <Script id="ga4-init" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}  
          gtag('js', new Date());
          gtag('config', 'G-DL1K0613EJ');
        `}  </Script>      {/* MailerLite Universal — Email Signup Popup (account: 2592072) */}
        <Script id="mailerlite-universal" strategy="afterInteractive">{`
          (function(w,d,e,u,f,l,n){w[f]=w[f]||function(){(w[f].q=w[f].q||[])
          .push(arguments);},l=d.createElement(e),l.async=1,l.src=u,
          n=d.getElementsByTagName(e)[0],n.parentNode.insertBefore(l,n);})
          (window,document,'script','https://assets.mailerlite.com/js/universal.js','ml');
          ml('account', '2592072');
        `}</Script>  
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  )
}
