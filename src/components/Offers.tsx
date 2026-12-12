import { Phone, Fan, Sun, Users, CheckCircle2, CloudLightning, ShieldCheck, Clock } from 'lucide-react'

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

const claimSteps = [
  'Free storm damage inspection — roof, siding & gutters',
  'We document everything your insurance adjuster needs',
  'We guide you through the entire claims process, start to finish',
  'Insurers don’t always pay what they owe — we make sure yours does',
]

export default function Offers() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-16 bg-red-600 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-black" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block bg-black text-white font-bold text-xs uppercase tracking-[0.1em] px-4 py-1.5 rounded-full mb-5">
            End-of-Year Special Offer
          </span>
          <h1 className="text-4xl sm:text-6xl font-heading font-bold text-white mb-5">
            Screen Tune-Up &amp; <span className="text-black">Window Tint Upgrade</span>
          </h1>
          <p className="text-red-50 text-lg max-w-2xl mx-auto mb-8">
            Same-day window screen replacements, tune-ups, and tint upgrades from 614 Restore.
            Pick up and reinstall included.
          </p>
          <a
            href="tel:6148088899"
            className="inline-flex items-center justify-center gap-2 bg-black hover:bg-steel-900 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-2xl hover:scale-105"
          >
            <Phone className="w-5 h-5" />
            Call (614) 808-8899
          </a>
        </div>
      </section>

      {/* Screen tune-up + tint packages */}
      <section className="py-20 bg-black">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-8">
          <div className="bg-steel-950 border border-red-600/40 rounded-2xl shadow-lg p-8">
            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-5">
              <Fan className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-white mb-4">
              Complete Screen Tune-Up Package
            </h2>
            <ul className="space-y-3">
              {tuneUpItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel-300">
                  <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-steel-950 border border-red-600/40 rounded-2xl shadow-lg p-8">
            <div className="w-12 h-12 bg-red-600 rounded-xl flex items-center justify-center mb-5">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-2xl font-heading font-bold text-white mb-4">
              Window Tint Upgrades <span className="text-steel-400 text-base font-normal">(priced by size)</span>
            </h2>
            <ul className="space-y-3">
              {tintItems.map((item) => (
                <li key={item} className="flex items-start gap-3 text-steel-300">
                  <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Same-day screen replacement pricing */}
      <section
        className="py-20 relative overflow-hidden"
        style={{ background: 'linear-gradient(160deg, #7f1d1d 0%, #b91c1c 45%, #14532d 100%)' }}
      >
        <div
          className="absolute inset-0 opacity-[0.08] pointer-events-none"
          style={{ backgroundImage: 'radial-gradient(circle, #ffffff 1.5px, transparent 1.5px)', backgroundSize: '26px 26px' }}
        />
        <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-amber-300 via-emerald-400 to-amber-300" />
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-block text-amber-200 font-semibold text-sm uppercase tracking-[0.15em] mb-3">
              🎄 Holiday Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-heading font-bold text-white mb-3">
              Same-Day Window Screen Replacements
            </h2>
            <p className="text-red-50">
              Regular price $75/screen &middot; Standard windows up to 36&quot; x 48&quot; &middot; Pick up &amp; reinstall included
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl shadow-lg ring-1 ring-amber-300/30">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-black text-white">
                  <th className="px-6 py-4 text-left font-heading">Screens Replaced</th>
                  <th className="px-6 py-4 text-left font-heading">Price Per Screen</th>
                  <th className="px-6 py-4 text-left font-heading">You Save</th>
                </tr>
              </thead>
              <tbody>
                {pricingTiers.map((tier) => (
                  <tr
                    key={tier.range}
                    className={tier.highlight ? 'bg-emerald-900 font-bold' : 'bg-steel-950 border-b border-amber-300/20'}
                  >
                    <td className="px-6 py-4 text-white">
                      {tier.range}
                      {tier.highlight && (
                        <span className="ml-2 inline-block bg-amber-400 text-steel-950 text-xs uppercase tracking-wide px-2 py-0.5 rounded-full align-middle">
                          🎄 Best Value
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 text-white">{tier.price}</td>
                    <td className="px-6 py-4 text-white">{tier.save}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <ul className="mt-8 space-y-2 text-red-50 text-sm max-w-2xl mx-auto">
            <li>• Re-screen only (standard single &amp; double-hung windows)</li>
            <li>• Full frame + mesh replacement &amp; sliding patio screen doors (priced by size)</li>
            <li>• Mesh options: fiberglass, aluminum, solar &amp; pet-resistant</li>
            <li>• 3-screen minimum</li>
          </ul>
        </div>
      </section>

      {/* Storm damage + insurance claims urgency */}
      <section className="py-20 bg-black relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1.5 bg-red-600" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="inline-flex items-center gap-2 bg-red-600 text-white font-bold text-xs uppercase tracking-[0.1em] px-4 py-1.5 rounded-full mb-5">
              <Clock className="w-3.5 h-3.5" />
              Limited Time to Claim
            </span>
            <h2 className="text-3xl sm:text-5xl font-heading font-bold text-white mb-5">
              Hit by a Storm This <span className="text-red-500">Spring or Summer?</span>
            </h2>
            <p className="text-steel-300 text-lg max-w-2xl mx-auto">
              You have a limited window to file a claim for storm damage to your roof, siding, or gutters.
              Don&apos;t wait until it&apos;s too late and find out you should have acted sooner — damage that
              hasn&apos;t shown itself yet can turn into a much bigger, more expensive problem.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 mb-10">
            <div className="bg-steel-950 border border-red-600/40 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shrink-0">
                <CloudLightning className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-heading font-bold mb-1">Storm Damage Inspection</h3>
                <p className="text-steel-400 text-sm">
                  Hail, wind, and storm damage to your roof, siding, and gutters — found and documented before it gets worse.
                </p>
              </div>
            </div>
            <div className="bg-steel-950 border border-red-600/40 rounded-2xl p-6 flex items-start gap-4">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shrink-0">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-white font-heading font-bold mb-1">Insurance Claims Assistance</h3>
                <p className="text-steel-400 text-sm">
                  We guide you through the entire insurance process — from inspection to final payment —
                  and make sure your insurer pays what they owe you.
                </p>
              </div>
            </div>
          </div>

          <ul className="space-y-3 mb-10 max-w-xl mx-auto">
            {claimSteps.map((item) => (
              <li key={item} className="flex items-start gap-3 text-steel-300">
                <CheckCircle2 className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="text-center">
            <a
              href="tel:6148088899"
              className="inline-flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all shadow-2xl hover:scale-105"
            >
              <Phone className="w-5 h-5" />
              Call Now Before Your Claim Window Closes
            </a>
          </div>
        </div>
      </section>

      {/* Referral program */}
      <section className="py-16 bg-red-600">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mx-auto mb-5">
            <Users className="w-6 h-6 text-white" />
          </div>
          <h2 className="text-2xl sm:text-3xl font-heading font-bold text-white mb-3">
            Neighbor Referral Program
          </h2>
          <p className="text-red-50">
            Love your new screens or window tint? Refer a neighbor to 614 Restore and get rewarded when they book!
          </p>
        </div>
      </section>
    </>
  )
}
