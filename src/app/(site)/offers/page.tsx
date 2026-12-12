import Navbar from '@/components/Navbar'
import Offers from '@/components/Offers'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Special Offers & Storm Damage Claims | 614 Restore',
  description:
    'End-of-year screen tune-up & window tint deals, plus storm damage inspections and insurance claims assistance for your roof, siding, and gutters in Columbus, Ohio. Call (614) 808-8899.',
  path: '/offers',
})

export default function OffersPage() {
  return (
    <main className="min-h-screen bg-black">
      <Navbar />
      <Offers />
      <CTABanner />
      <Footer />
    </main>
  )
}
