import type { Metadata, Viewport } from 'next'
import Script from 'next/script'
import './globals.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { SOCIAL_LINKS } from '@/lib/data'
import { organizationLd, SITE } from '@/lib/seo'

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: 'Ibrahim’s Top Picks | Templates, Books & Shopify Studio',
  description: 'Browse digital templates, creator toolkits, published books and Shopify services from Ibrahim’s Top Picks.',
  manifest: '/manifest.json',
  icons: { apple: '/apple-touch-icon.png' },
  openGraph: {
    title: 'Ibrahim’s Top Picks | Templates, Books & Shopify Studio',
    description: 'Browse digital templates, creator toolkits, published books and Shopify services from Ibrahim’s Top Picks.',
    url: SITE,
    siteName: 'Ibrahim’s Top Picks',
    type: 'website',
    images: ['/og-top-picks.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Ibrahim’s Top Picks | Templates, Books & Shopify Studio',
    description: 'Browse digital templates, creator toolkits, published books and Shopify services from Ibrahim’s Top Picks.',
    images: ['/og-top-picks.png'],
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
  SOCIAL_LINKS.instagram,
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
        `}  </Script>
        <Navbar />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
