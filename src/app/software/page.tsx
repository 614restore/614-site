import Navbar from '@/components/Navbar'
import Software from '@/components/Software'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Our Software | 614 Restore',
  description: 'QuoteMGR, PiMetric, TrussCTR, MilesMGR and Off the Page (both on the App Store) — software built in-house by 614 Restore to serve homeowners and contractors better.',
  path: '/software',
})

export default function SoftwarePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Software />
      <CTABanner />
      <Footer />
    </main>
  )
}