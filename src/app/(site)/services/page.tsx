import Navbar from '@/components/Navbar'
import Services from '@/components/Services'
import WindowServicesPromo from '@/components/WindowServicesPromo'
import Process from '@/components/Process'
import WhyUs from '@/components/WhyUs'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: 'Services | 614 Restore',
  description: 'Residential roofing, commercial roofing, siding, gutters, storm damage restoration, window screen replacement, window tint, and insurance claims assistance in Columbus, Ohio.',
  path: '/services',
})

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Services />
      <WindowServicesPromo />
      <Process />
      <WhyUs />
      <CTABanner />
      <Footer />
    </main>
  )
}