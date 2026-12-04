import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, FileDown, Mail, Mic, ShieldCheck } from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import AppStoreButton from '@/components/AppStoreButton'
import LanguageSwitch from '@/components/LanguageSwitch'
import { OFF_THE_PAGE_APP_ID, OFF_THE_PAGE_SHARE_IMAGE, SITE_URL, jsonLd, offThePageLanguages, pageMetadata } from '@/lib/seo'

// Spanish translation of /software/offthepage. Keep the copy and the price in step with the English page.
// The Daily Challenge game is English-only, so this page links to it instead of embedding it.
export const metadata: Metadata = {
  ...pageMetadata({
    title: 'Off the Page: lectura en voz alta, estudio y entrevistas | 614 Restore',
    description:
      'Off the Page para iPhone y iPad lee cualquier texto en voz alta, graba clases, convierte tus notas en guías de estudio, tarjetas con repetición espaciada y exámenes de práctica, organiza salas de estudio por FaceTime y te prepara para entrevistas. Prueba gratis de 3 días y luego un solo pago de US$4.99.',
    path: '/es/software/offthepage',
    image: OFF_THE_PAGE_SHARE_IMAGE,
    locale: 'es_MX',
    languages: offThePageLanguages('/software/offthepage'),
    shareTitle: 'Off the Page: Escúchalo. Estúdialo. Consigue el trabajo.',
    shareDescription:
      'Lectura en voz alta, grabación de clases, tarjetas, exámenes de práctica, salas de estudio por FaceTime y preparación para entrevistas en una sola app. Pagas una vez, sin suscripción.',
  }),
  itunes: { appId: OFF_THE_PAGE_APP_ID },
}

const appJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'Off the Page',
  inLanguage: 'es',
  description:
    'Lee cualquier texto en voz alta, graba clases, convierte tus notas en guías de estudio, tarjetas y exámenes de práctica, organiza salas de estudio por FaceTime y te prepara para entrevistas.',
  url: `${SITE_URL}/es/software/offthepage`,
  image: `${SITE_URL}/images/offthepage-logo.png`,
  screenshot: [`${SITE_URL}/images/offthepage/listen-01.jpg`, `${SITE_URL}/images/offthepage/interview-01.jpg`],
  operatingSystem: 'iOS',
  applicationCategory: 'EducationalApplication',
  installUrl: `https://apps.apple.com/us/app/off-the-page/id${OFF_THE_PAGE_APP_ID}`,
  offers: {
    '@type': 'Offer',
    price: '4.99',
    priceCurrency: 'USD',
    url: `https://apps.apple.com/us/app/off-the-page/id${OFF_THE_PAGE_APP_ID}`,
  },
  publisher: { '@id': `${SITE_URL}/#organization` },
}

const APP_STORE_URL = 'https://apps.apple.com/us/app/off-the-page/id6834362817?pt=82404571&ct=614restore-offthepage-page-es'
const SUPPORT_EMAIL = 'devmgr.app@gmail.com'
const PDF_URL = '/downloads/off-the-page-features.pdf'
const BADGE_LABEL = 'Descárgala en el'

const galleries = [
  {
    id: 'listen',
    title: 'Escucha y estudia',
    shots: [
      'Escucha cualquier texto: las palabras se iluminan mientras se leen en voz alta',
      'Graba la clase: una transcripción en vivo, con las partes importantes marcadas con estrella',
      'Notas de Zedd con un toque: conceptos clave, definiciones y preguntas de práctica',
      'Lee en voz alta, graba y practica: la pestaña Escuchar',
      'Tus notas, en voz alta: cada materia en su propia carpeta',
    ],
  },
  {
    id: 'study',
    title: 'Estudien juntos',
    shots: [
      'Las mismas tarjetas en todos los teléfonos por FaceTime',
      'Envía un examen de práctica a la sala y ve la puntuación de todos',
      'Tarjetas a partir de tus notas: las que fallas vuelven antes',
      'Tu propio diccionario de términos clave, con modo de cuestionario',
      'Guías de estudio, exámenes de práctica y tarjetas para toda la carpeta',
    ],
  },
  {
    id: 'interview',
    title: 'Práctica de entrevista',
    shots: [
      'Practica en voz alta y mírate en la cámara mientras respondes',
      'Cada respuesta calificada, con lo más importante que debes corregir',
      'Contacto visual, postura, ritmo y muletillas',
      'Pistas breves durante la entrevista real, a partir de tu currículum',
      'Revisa tus historias para la entrevista con IA',
      'Puntos clave y una lista de verificación durante una llamada en vivo',
    ],
  },
]

const featureGroups = [
  {
    title: 'Escucha cualquier cosa',
    items: [
      'Pega o escribe cualquier texto y escúchalo con una voz natural, con cada palabra iluminada mientras se lee',
      'Desde cualquier app: selecciona el texto, toca Compartir y luego Off the Page; además, una extensión de Safari',
      'Navegador integrado con Vista de lectura, y libros EPUB por capítulo',
      'Las voces funcionan en tu iPhone, así que sirve sin conexión',
    ],
  },
  {
    title: 'Graba a tu profesor',
    items: [
      'Una transcripción en vivo en tu teléfono mientras transcurre la clase',
      'Marca con estrella los momentos importantes; cada estrella cita lo que se estaba diciendo',
      'Una transcripción más limpia al terminar, y luego Apuntes de clase con un toque',
      'Se guarda en la carpeta de cualquier materia',
    ],
  },
  {
    title: 'Herramientas de estudio',
    items: [
      'Notas de Zedd: una carpeta de notas se convierte en una guía de estudio con preguntas de práctica',
      'Exámenes de práctica con temporizador, calificación al instante y explicaciones',
      'Zedd te vuelve a mostrar las tarjetas que estás a punto de olvidar (repetición espaciada), además de un diccionario de tus términos clave',
      'Las fotos y los escaneos de pizarrones, diapositivas y páginas se convierten en notas',
    ],
  },
  {
    title: 'Sala de estudio por FaceTime',
    items: [
      'Hasta 32 personas ven las mismas tarjetas en vivo',
      'Los juegos Carrera de BUZZ y Quien tiene las tarjetas, y avisos de “Estoy listo”',
      'Envía un examen de práctica a la sala y ve las puntuaciones de todos',
      'Grupos pequeños y páginas compartidas',
    ],
  },
  {
    title: 'Preparación para entrevistas y tu carrera',
    items: [
      'Entrevistas de práctica en voz alta para cualquier puesto, contigo en la cámara',
      'Cada respuesta calificada: estructura, detalles concretos, duración, muletillas y seguridad',
      'Lenguaje corporal: contacto visual, postura, ritmo y gestos, medidos en el teléfono',
      'Entrevista en vivo: durante una llamada real de Zoom, Teams o Meet, respuestas sugeridas completas o pistas breves a partir de tu currículum',
    ],
  },
  {
    title: 'Zedd, tu ayudante',
    items: [
      'Un extraterrestre de caricatura que se asoma por debajo de la página y te muestra el camino',
      'Botón de Ayuda con preguntas frecuentes, búsqueda y Llévame ahí',
      'Te guía para configurar la IA',
      'Amable, o De otro planeta si te gusta que te critiquen sin piedad',
    ],
  },
]

const advantages = [
  ['Un solo precio', 'US$4.99 una sola vez después de una prueba gratis de 3 días. Sin suscripción y sin cobros automáticos.'],
  ['Recuerda por ti', 'Zedd te vuelve a mostrar las tarjetas que estás a punto de olvidar. Las que fallas vuelven antes; las que te sabes esperan días.'],
  ['Privada por diseño', 'Sin cuenta, sin rastreo y sin servidor de Off the Page. De forma predeterminada, la IA funciona en tu dispositivo.'],
  ['Funciona sin conexión', 'Las voces, las transcripciones y la IA en el dispositivo funcionan sin internet.'],
  ['Todo se conecta', 'Una grabación se convierte en notas, una guía de estudio, tarjetas, un examen y un juego en grupo.'],
  ['IA honesta', 'La ayuda para entrevistas nunca inventa experiencia; lo que falta aparece en blanco o como “no está en tu currículum”.'],
  ['Accesible', 'Resaltado de lectura, voces y velocidad, y texto que se ajusta en los tamaños más grandes.'],
]

const faqs = [
  {
    q: '¿Cuánto cuesta?',
    a: 'Off the Page se descarga gratis e incluye una prueba gratis de 3 días con todas las funciones. Después, un desbloqueo De por vida de un solo pago te deja conservar todo por US$4.99. No hay suscripción y no se cobra nada automáticamente.',
  },
  {
    q: '¿Usa repetición espaciada?',
    a: 'Sí. Zedd te vuelve a mostrar las tarjetas que estás a punto de olvidar. Después de cada tarjeta, toca Otra vez, Bien o Fácil: una tarjeta que fallas vuelve en más o menos un minuto, y una que te sabes vuelve después de un día, luego de tres días y luego con intervalos más largos. La pestaña Estudiar muestra cuántas tarjetas te tocan hoy, y Repasar reúne las tarjetas pendientes de todos los mazos.',
  },
  {
    q: 'La compré en otro dispositivo. ¿Cómo la recupero?',
    a: 'Abre Ajustes en la app y toca Restaurar compra. Las compras van con tu cuenta de Apple.',
  },
  {
    q: '¿Dónde se guardan mis notas?',
    a: 'En una carpeta "Off the Page" en tu dispositivo, que también puedes ver en la app Archivos. Si activas Sincronizar con iCloud en Ajustes, la carpeta pasa a tu propio iCloud Drive para que aparezca en tus otros dispositivos.',
  },
  {
    q: '¿Cómo consigo una voz más natural?',
    a: 'En la app, ve a Ajustes › Voz y descarga una voz Premium. Las voces Premium son gratis, son de Apple y funcionan por completo en tu dispositivo.',
  },
  {
    q: '¿Por qué no funcionan las herramientas de estudio con IA en mi teléfono?',
    a: 'Las herramientas de estudio en el dispositivo usan Apple Intelligence, que necesita iOS 26 en un iPhone o iPad compatible con Apple Intelligence activado. En otros dispositivos puedes activar la IA en la nube en Ajustes › Herramientas de estudio y usar tu propia clave de un proveedor como Groq (tiene un plan gratuito). Zedd puede guiarte paso a paso.',
  },
  {
    q: '¿Cómo uso Off the Page en otras apps?',
    a: 'Selecciona el texto, toca Compartir y elige Off the Page. En Safari, activa la extensión de Off the Page (en la app, Ajustes › Usar Off the Page en Safari te muestra cómo).',
  },
  {
    q: '¿Cómo funciona la Sala de estudio?',
    a: 'Inicia una llamada de FaceTime y luego toca Estudiar juntos en un mazo de tarjetas. Todos los que estén en la llamada y tengan Off the Page entran a la misma sala de estudio. Los amigos que todavía no tienen la app reciben un enlace al App Store.',
  },
  {
    q: '¿Cómo funciona Entrevista en vivo?',
    a: 'Haz tu entrevista en una computadora u otro dispositivo y deja Off the Page abierta a tu lado. Escucha, detecta cada pregunta y te muestra una respuesta sugerida completa a partir de tu currículum o pistas breves, lo que prefieras. Antes, agrega tu currículum y la descripción del puesto en Tu preparación.',
  },
]

export default function OffThePagePageEs() {
  return (
    <main className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(appJsonLd) }} />
      <Navbar />

      <section className="pt-32 pb-16 bg-gradient-to-br from-[#1b1030] via-[#3a1660] to-[#5c1352] text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1.2fr_1fr] gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="mb-6"><LanguageSwitch current="es" en="/software/offthepage" es="/es/software/offthepage" className="text-white/80" /></div>
            <img
              src="/images/offthepage-logo.png"
              alt="Off the Page"
              className="w-20 h-20 rounded-[22%] mx-auto lg:mx-0 mb-6 shadow-lg"
            />
            <h1 className="text-4xl sm:text-5xl font-heading font-bold mb-4">
              Escúchalo. Estúdialo. <span className="text-[#ff5fd2]">Consigue el trabajo.</span>
            </h1>
            <p className="text-[#e6dcff] font-medium mb-4">Off the Page para iPhone y iPad</p>
            <p className="text-white/80 text-lg max-w-xl mx-auto lg:mx-0 mb-8">
              La app de lectura en voz alta, la grabadora de clases, la app de tarjetas y cuestionarios, la herramienta
              para estudiar en grupo y el entrenador de entrevistas que de otro modo tendrías por separado, en una sola
              app. Privada por diseño, con Zedd el extraterrestre como guía.
            </p>
            <div className="flex flex-wrap gap-4 justify-center lg:justify-start items-center">
              <AppStoreButton
                href={APP_STORE_URL}
                app="Off the Page"
                placement="hero-es"
                label={BADGE_LABEL}
                className="!bg-white !text-steel-900 hover:!bg-steel-100"
              />
              <a
                href={PDF_URL}
                target="_blank"
                rel="noopener"
                hrefLang="en"
                className="inline-flex items-center gap-2 border border-white/40 hover:bg-white/10 font-semibold px-5 py-3 rounded-xl transition-colors"
              >
                <FileDown className="w-5 h-5" />
                Funciones (PDF, en inglés)
              </a>
            </div>
            <p className="text-white/60 text-sm mt-3">Descarga gratis · Prueba gratis de 3 días · US$4.99 una sola vez · Sin suscripción</p>
          </div>
          <div className="flex justify-center gap-4">
            <img
              src="/images/offthepage/listen-01.jpg"
              alt="Texto leído en voz alta con cada palabra iluminada"
              className="w-44 sm:w-52 rounded-2xl shadow-2xl"
            />
            <img
              src="/images/offthepage/interview-01.jpg"
              alt="Entrevista de práctica con la imagen de tu cámara"
              className="w-44 sm:w-52 rounded-2xl shadow-2xl mt-10 hidden sm:block"
            />
          </div>
        </div>
      </section>

      <section id="daily-challenge" className="py-14 text-white bg-gradient-to-b from-[#0d0a12] via-[#1b1030] to-[#291247]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
          <p className="inline-flex items-center gap-2 text-[#d6fa29] font-semibold mb-3"><Mic className="w-5 h-5" aria-hidden /> Reto del Día</p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold">Menos de un minuto. Dilo en voz alta.</h2>
          <p className="mt-4 text-white/80">
            Un nuevo reto para hablar cada día: véndelo, explícalo o responde la pregunta de entrevista, en voz alta, y Zedd te
            califica. Gratis en tu navegador. Por ahora, el reto en la web es en inglés.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/software/offthepage#daily-challenge" hrefLang="en" className="px-5 py-3 rounded-xl bg-[#d6fa29] text-[#1b1030] font-semibold">
              Jugar el Reto del Día (en inglés)
            </Link>
            <Link href="/es/software/offthepage/results" className="px-5 py-3 rounded-xl border border-white/40 font-semibold hover:bg-white/10">
              Puntuación más alta de hoy
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {galleries.map((gallery) => (
            <div key={gallery.id}>
              <h2 className="text-2xl font-heading font-bold text-steel-900 mb-6">{gallery.title}</h2>
              <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4">
                {gallery.shots.map((alt, i) => (
                  <img
                    key={alt}
                    src={`/images/offthepage/${gallery.id}-0${i + 1}.jpg`}
                    alt={alt}
                    title={alt}
                    loading="lazy"
                    className="w-52 sm:w-60 flex-shrink-0 snap-start rounded-2xl shadow-lg"
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-16 bg-steel-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-heading font-bold text-steel-900 mb-8">Qué hace</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureGroups.map((group) => (
              <div key={group.title} className="bg-white rounded-2xl border border-steel-100 p-6">
                <h3 className="text-lg font-heading font-bold text-steel-900 mb-3">{group.title}</h3>
                <ul className="space-y-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-steel-600 text-sm">
                      <ArrowRight className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-[1fr_auto] gap-12 items-center">
          <div>
            <h2 className="text-2xl font-heading font-bold text-steel-900 mb-2">Por qué Off the Page</h2>
            <p className="text-steel-500 mb-8">La mayoría de los estudiantes necesitaría varias suscripciones mensuales para tener todo esto.</p>
            <div className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {advantages.map(([title, text]) => (
                <div key={title} className="flex items-start gap-3">
                  <Check className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                  <p className="text-steel-600 text-sm">
                    <span className="font-semibold text-steel-900">{title}.</span> {text}
                  </p>
                </div>
              ))}
            </div>
            <a
              href={PDF_URL}
              target="_blank"
              rel="noopener"
              hrefLang="en"
              className="inline-flex items-center gap-2 text-red-600 font-semibold mt-8 hover:gap-3 transition-all"
            >
              <FileDown className="w-5 h-5" />
              Descarga todas las funciones y ventajas (PDF, en inglés) →
            </a>
          </div>
          <div className="flex flex-col items-center">
            <video
              src="/videos/offthepage-preview.mp4"
              poster="/images/offthepage/preview-poster.jpg"
              controls
              playsInline
              preload="none"
              className="w-60 rounded-2xl shadow-lg bg-black"
            />
            <p className="text-steel-400 text-xs mt-2">Novedades: Entrevista en vivo y Práctica de entrevista</p>
          </div>
        </div>
      </section>

      <section className="py-14 bg-gradient-to-br from-[#1b1030] via-[#3a1660] to-[#5c1352] text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center gap-8 text-center sm:text-left">
          <img
            src="/images/offthepage/zedd.png"
            alt="Zedd, el ayudante de Off the Page"
            className="w-28 h-28 rounded-full border-4 border-[#c8f02a] bg-white/10"
          />
          <div className="flex-1">
            <h2 className="text-2xl font-heading font-bold mb-2">Prueba todo gratis durante 3 días</h2>
            <p className="text-white/80 mb-5">Luego consérvala para siempre por US$4.99. Sin crear una cuenta.</p>
            <AppStoreButton
              href={APP_STORE_URL}
              app="Off the Page"
              placement="footer-cta-es"
              label={BADGE_LABEL}
              className="!bg-white !text-steel-900 hover:!bg-steel-100"
            />
            <div className="mt-4">
              <a
                href="https://www.indieappcircle.com/apps/j572xkpxwspqs5hh0k7p0rnbm18kbd3h?utm_source=badge&ref=EODhKi"
                target="_blank"
                rel="noopener"
                className="inline-block"
              >
                <img
                  src="https://www.indieappcircle.com/badge/j572xkpxwspqs5hh0k7p0rnbm18kbd3h.svg?theme=light"
                  alt="Danos tu opinión en IndieAppCircle"
                  width={216}
                  height={54}
                  style={{ border: 0 }}
                />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="support" className="py-16 scroll-mt-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-heading font-bold text-steel-900 mb-6">Preguntas frecuentes</h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <details key={faq.q} className="group bg-white rounded-xl border border-steel-100 p-5">
                <summary className="font-semibold text-steel-900 cursor-pointer list-none flex justify-between items-center">
                  {faq.q}
                  <span className="text-red-600 group-open:rotate-45 transition-transform text-xl leading-none">+</span>
                </summary>
                <p className="text-steel-600 mt-3 leading-relaxed">{faq.a}</p>
              </details>
            ))}
          </div>

          <h3 className="text-xl font-heading font-bold text-steel-900 mt-12 mb-2">Soporte</h3>
          <p className="text-steel-500 mb-6">
            ¿Tienes una pregunta, un error o una idea? Escríbenos y te responderemos. En la app, Ajustes › Soporte ›
            Contactar con soporte agrega la versión de tu app por ti.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a
              href={`mailto:${SUPPORT_EMAIL}?subject=Soporte%20de%20Off%20the%20Page`}
              className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
            >
              <Mail className="w-5 h-5" />
              {SUPPORT_EMAIL}
            </a>
            <Link
              href="/es/software/offthepage/privacy"
              className="inline-flex items-center gap-2 text-red-600 font-semibold hover:gap-3 transition-all"
            >
              <ShieldCheck className="w-5 h-5" />
              Política de privacidad →
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
