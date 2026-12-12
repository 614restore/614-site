import { Fan, Sun, CheckCircle2, Phone } from 'lucide-react'
import Link from 'next/link'

const screenHighlights = [
  'Same-day replacement — pick up & reinstall included',
  'Starting at $35/ea on 9+ screens (volume pricing)',
  'Fiberglass, aluminum, solar & pet-resistant mesh',
]

const tintHighlights = [
  'Solar/UV heat-reducing film',
  'Privacy & reflective one-way tint',
  'Blackout tint & light blocking',
]

export default function WindowServicesPromo() {
  return (
    <section className="py-24 bg-black relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-1.5 bg-red-600" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-red-500 font-semibold text-sm uppercase tracking-[0.15em] mb-3">
            Window Services
          </span>
          <h2 className="text-4xl sm:text-5xl font-heading font-bold text-white mb-4">
            Screen Replacement &amp; <span className="text-red-500">Window Tint</span>
          </h2>
          <p className="text-steel-300 text-lg max-w-2xl mx-auto">
            Beyond roofing, siding, and gutters, we keep your windows looking and performing their best —
            same-day screen replacement and tint upgrades, priced by size.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div className="bg-steel-950 border border-red-600/40 rounded-2xl shadow-lg p-8">
            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-5">
              <Fan className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-white mb-4">Screen Replacement</h3>
            <ul className="space-y-3 mb-6">
              {screenHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel-300">
                  <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/offers"
              className="inline-flex items-center gap-1 text-red-500 font-semibold hover:gap-2 transition-all"
            >
              See full pricing &amp; book →
            </Link>
          </div>

          <div className="bg-steel-950 border border-red-600/40 rounded-2xl shadow-lg p-8">
            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-5">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-2xl font-heading font-bold text-white mb-4">
              Window Tint <span className="text-steel-400 text-base font-normal">(priced by size)</span>
            </h3>
            <ul className="space-y-3 mb-6">
              {tintHighlights.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel-300">
                  <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <Link
              href="/offers"
              className="inline-flex items-center gap-1 text-red-500 font-semibold hover:gap-2 transition-all"
            >
              See full pricing &amp; book →
            </Link>
          </div>
        </div>

        <div className="text-center">
          <a
            href="tel:6148088899"
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-2xl hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Call (614) 808-8899
          </a>
        </div>
      </div>
    </section>
  )
}
