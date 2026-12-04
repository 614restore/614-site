import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import { pageMetadata } from '@/lib/seo'

export const metadata = pageMetadata({
  title: '614 Restore | Columbus, Ohio Roofing & Restoration',
  description:
    'Columbus, Ohio\'s trusted roofing, siding, gutters, and storm restoration company. Fully licensed & insured. Call (614) 808-8899 for a free estimate.',
  path: '/',
  shareDescription:
    'Residential & commercial roofing, siding, gutters, and full storm restoration in Columbus, OH. Free estimates. Call (614) 808-8899.',
})

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <Hero />
      <CTABanner />
      <Footer />
    </main>
  )
}