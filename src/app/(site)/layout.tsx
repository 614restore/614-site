import type { Metadata } from 'next'
import SiteDocument from '@/components/SiteDocument'
import { DEFAULT_SHARE_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo'

// Defaults for every page. Each page sets its own title, description, canonical URL and share card (see lib/seo).
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: '614 Restore | Columbus, Ohio Roofing & Restoration',
  description:
    'Columbus, Ohio\'s trusted roofing, siding, gutters, and storm restoration company. Fully licensed & insured. Call (614) 808-8899 for a free estimate.',
  openGraph: { siteName: SITE_NAME, locale: 'en_US', type: 'website', images: [DEFAULT_SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', images: [DEFAULT_SHARE_IMAGE.url] },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="en">{children}</SiteDocument>
}
