import Navbar from '@/components/Navbar'
import Offers from '@/components/Offers'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'End-of-Year Screen & Window Tint Offer | 614 Restore',
  description:
    'Same-day window screen replacements, screen tune-ups, and window tint upgrades in Columbus, Ohio. Pick up & reinstall included. Call (614) 808-8899.',
  path: '/offers',
})

export default function OffersPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Offers />
      <CTABanner />
      <Footer />
    </main>
  )
}
