import { Phone, Fan, Sun, Users, CheckCircle2 } from 'lucide-react'

const tuneUpItems = [
  'New mesh & spline replacement',
  'New tension clips & pull tabs installed',
  'Deep frame wash & on-site reinstall',
  'Standard window sizes (up to 36" x 48")',
]

const tintItems = [
  'Solar/UV heat-reducing film',
  'Privacy & reflective one-way tint',
  'Blackout tint & light blocking',
  'Stained-glass style privacy film',
]

const pricingTiers = [
  { range: '1–3 Screens', price: '$49 / ea', save: 'Save $26 / screen', highlight: false },
  { range: '4–8 Screens', price: '$39 / ea', save: 'Save $36 / screen', highlight: false },
  { range: '9+ Screens', price: '$35 / ea', save: 'Save $40 / screen', highlight: true },
]

export default function Offers() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-steel-900 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-400 via-red-600 to-red-400" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-red-600 text-white font-bold text-xs uppercase tracking-[0.1em] px-4 py-1.5 rounded-full mb-5">
            End-of-Year Special Offer
          </span>
          <h1 className="text-4xl sm:text-6xl font-heading font-bold text-white mb-5">
            Screen Tune-Up &amp; <span className="text-red-500">Window Tint Upgrade</span>
          </h1>
          <p className="text-steel-300 text-lg max-w-2xl mx-auto mb-8">
            Same-day window screen replacements, tune-ups, and tint upgrades from 614 Restore.
            Pick up and reinstall included.
          </p>
          <a
            href="tel:6148088899"
            className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-2xl hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Call (614) 808-8899
          </a>
        </div>
      </section>

      {/* Screen tune-up + tint packages */}
      <section className="py-20 bg-steel-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-5">
              <Fan className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-steel-900 mb-4">
              Complete Screen Tune-Up Package
            </h2>
            <ul className="space-y-3">
              {tuneUpItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel-600">
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white rounded-2xl shadow-lg p-8">
            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-5">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-steel-900 mb-4">
              Window Tint Upgrades <span className="text-steel-400 text-base font-normal">(priced by size)</span>
            </h2>
            <ul className="space-y-3">
              {tintItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel-600">
                  <CheckCircle2 className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Same-day screen replacement pricing */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-steel-900 mb-3">
              Same-Day Window Screen Replacements
            </h2>
            <p className="text-steel-500">
              Regular price $75/screen &middot; Standard windows up to 36&quot; x 48&quot; &middot; Pick up &amp; reinstall included
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-lg">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-steel-900 text-white">
                  <th className="px-6 py-4 text-left font-heading">Screens Replaced</th>
                  <th className="px-6 py-4 text-left font-heading">Price Per Screen</th>
                  <th className="px-6 py-4 text-left font-heading">You Save</th>
                </tr>
              </thead>
              <tbody>
                {pricingTiers.map((tier) => (
                  <tr
                    key={tier.range}
                    className={tier.highlight ? 'bg-red-50 font-bold' : 'bg-white border-b border-steel-100'}
                  >
                    <td className="px-6 py-4 text-steel-900">
                      {tier.range}
                      {tier.highlight && (
                        <span className="ml-2 inline-block bg-red-600 text-white text-xs uppercase tracking-wide px-2 py-0.5 rounded-full align-middle">
                          Best Value
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-steel-900">{tier.price}</td>
                    <td className="px-6 py-4 text-steel-900">{tier.save}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-8 space-y-2 text-steel-600 text-sm max-w-2xl mx-auto">
            <li>• Re-screen only (standard single &amp; double-hung windows)</li>
            <li>• Full frame + mesh replacement &amp; sliding patio screen doors (priced by size)</li>
            <li>• Mesh options: fiberglass, aluminum, solar &amp; pet-resistant</li>
            <li>• 3-screen minimum</li>
          </ul>
        </div>
      </section>

      {/* Referral program */}
      <section className="py-16 bg-steel-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mx-auto mb-5">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3">
            Neighbor Referral Program
          </h2>
          <p className="text-steel-300">
            Love your new screens or window tint? Refer a neighbor to 614 Restore and get rewarded when they book!
          </p>
        </div>
      </section>
    </>
  )
}
