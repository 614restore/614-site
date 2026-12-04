import Link from 'next/link'
import { Trophy } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AppStoreButton from '@/components/AppStoreButton'
import LanguageSwitch from '@/components/LanguageSwitch'
import { TRACKS, TRACK_TITLES } from '@/lib/offthepage/daily'
import { highScore } from '@/lib/offthepage/scores'
import { OFF_THE_PAGE_APP_ID, OFF_THE_PAGE_SHARE_IMAGE, offThePageLanguages, pageMetadata } from '@/lib/seo'

// Spanish translation of /software/offthepage/results. Same scores, refreshed every minute.
export const revalidate = 60

export const metadata = {
  ...pageMetadata({
    title: 'Puntuación más alta de hoy | Reto del Día de Off the Page',
    description: 'La puntuación más alta del Reto del Día de Off the Page publicada hoy en Sell It, Explain It e Interview It. Publica la tuya desde la app para iPhone.',
    path: '/es/software/offthepage/results',
    image: OFF_THE_PAGE_SHARE_IMAGE,
    locale: 'es_MX',
    languages: offThePageLanguages('/software/offthepage/results'),
  }),
  itunes: { appId: OFF_THE_PAGE_APP_ID },
}

const APP_STORE_URL = 'https://apps.apple.com/us/app/off-the-page/id6834362817?pt=82404571&ct=614restore-offthepage-results-es'

/** Today and yesterday in US Eastern time, as YYYY-MM-DD, as on the English page. */
function recentDates(now = new Date()): string[] {
  const day = (offset: number) =>
    new Date(now.getTime() - offset * 86_400_000).toLocaleDateString('en-CA', { timeZone: 'America/New_York' })
  return [day(0), day(1)]
}

/** "4 dic 2026". */
function formatDateEs(date: string): string {
  const [y, m, d] = date.split('-').map(Number)
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString('es-MX', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

export default async function ResultsPageEs() {
  const dates = recentDates()
  const days = await Promise.all(
    dates.map(async (date) => ({
      date,
      tracks: await Promise.all(TRACKS.map(async (track) => ({ track, high: await highScore(date, track) }))),
    })),
  )

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <section className="pt-32 pb-12 bg-gradient-to-br from-[#1b1030] via-[#3a1660] to-[#5c1352] text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <LanguageSwitch current="es" en="/software/offthepage/results" es="/es/software/offthepage/results" className="mb-4 text-white/80" />
          <p className="inline-flex items-center gap-2 text-[#d6fa29] font-semibold mb-3"><Trophy className="w-5 h-5" aria-hidden /> Reto del Día de Off the Page</p>
          <h1 className="text-4xl sm:text-5xl font-heading font-bold">Puntuación más alta de hoy</h1>
          <p className="mt-4 text-white/80">
            La mejor puntuación publicada hoy desde la app para iPhone en cada categoría. Los jugadores deciden si publican, y solo se muestran una puntuación y un nombre corto opcional.
          </p>
        </div>
      </section>

      {days.map((day, index) => (
        <section key={day.date} className={index === 0 ? 'py-12' : 'pb-12'}>
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-heading font-bold mb-4">{index === 0 ? 'Hoy' : 'Ayer'} · {formatDateEs(day.date)}</h2>
            <div className="grid sm:grid-cols-3 gap-4">
              {day.tracks.map(({ track, high }) => (
                <div key={track} className="rounded-2xl border border-steel-200 p-5">
                  <p className="text-sm font-semibold text-steel-500">{TRACK_TITLES[track]}</p>
                  {high ? (
                    <>
                      <p className="mt-2 text-5xl font-heading font-bold text-[#3a1660]" aria-label={`Puntuación más alta: ${high.score}`}>{high.score}</p>
                      <p className="mt-1 text-steel-600">{high.nick || 'Anónimo'}</p>
                    </>
                  ) : (
                    <p className="mt-3 text-steel-500">Nadie ha publicado todavía. Sé el primero.</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="py-12 bg-steel-50">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl font-heading font-bold">Publica la tuya</h2>
          <p className="mt-3 text-steel-600">
            Termina el reto de hoy en la app Off the Page y elige Publicar. Puedes compartir solo tu puntuación, o tu puntuación con tus intentos y el comentario de Zedd.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <AppStoreButton href={APP_STORE_URL} app="Off the Page" placement="high-score-es" label="Descárgala en el" />
            <Link href="/software/offthepage#daily-challenge" hrefLang="en" className="px-5 py-3 rounded-xl border border-steel-300 font-semibold">Juega en tu navegador (en inglés)</Link>
          </div>
          <p className="mt-6 text-sm text-steel-500">
            Las puntuaciones las publican los jugadores desde sus propios teléfonos y no se verifican. <Link href="/es/software/offthepage/privacy#high-score" className="underline">Cómo funciona la publicación</Link>.
          </p>
        </div>
      </section>
      <Footer />
    </main>
  )
}
