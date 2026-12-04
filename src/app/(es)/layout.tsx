import type { Metadata } from 'next'
import SiteDocument from '@/components/SiteDocument'
import { OFF_THE_PAGE_SHARE_IMAGE, SITE_NAME, SITE_URL } from '@/lib/seo'

// Root layout for the Spanish pages (/es/…), so their <html> says lang="es". Each page sets its own metadata.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: 'Off the Page | 614 Restore',
  openGraph: { siteName: SITE_NAME, locale: 'es_MX', type: 'website', images: [OFF_THE_PAGE_SHARE_IMAGE] },
  twitter: { card: 'summary_large_image', images: [OFF_THE_PAGE_SHARE_IMAGE.url] },
}

export default function SpanishRootLayout({ children }: { children: React.ReactNode }) {
  return <SiteDocument lang="es">{children}</SiteDocument>
}
