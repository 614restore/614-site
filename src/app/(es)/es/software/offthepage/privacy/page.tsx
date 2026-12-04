import Link from 'next/link'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import LanguageSwitch from '@/components/LanguageSwitch'
import { OFF_THE_PAGE_APP_ID, OFF_THE_PAGE_SHARE_IMAGE, offThePageLanguages, pageMetadata } from '@/lib/seo'

// Spanish translation of /software/offthepage/privacy. Keep the two in step: same promises, same sections, same date.
export const metadata = {
  ...pageMetadata({
    title: 'Política de privacidad de Off the Page | 614 Restore',
    description: 'Cómo maneja Off the Page tu información: sin cuenta, sin rastreo, y tus archivos se quedan en tu dispositivo o en tu propio iCloud.',
    path: '/es/software/offthepage/privacy',
    image: OFF_THE_PAGE_SHARE_IMAGE,
    locale: 'es_MX',
    languages: offThePageLanguages('/software/offthepage/privacy'),
  }),
  itunes: { appId: OFF_THE_PAGE_APP_ID },
}

const SUPPORT_EMAIL = 'devmgr.app@gmail.com'

const sections: { id?: string; title: string; body: string[] }[] = [
  {
    title: 'En resumen',
    body: [
      'Off the Page no recopila tu información personal. No hay que crear una cuenta, no hay publicidad, no hay analíticas y no hay rastreo. No tenemos servidores que reciban tus notas, grabaciones o archivos. La única excepción es opcional: si decides publicar tu puntuación del Reto del Día en la Puntuación más alta de hoy, esa puntuación se envía a este sitio web, como se explica abajo.',
    ],
  },
  {
    id: 'high-score',
    title: 'Publicar en la Puntuación más alta de hoy (la app para iPhone)',
    body: [
      'Después de un Reto del Día, la app te pregunta si quieres publicar tu resultado. No se envía nada a menos que decidas publicarlo. Si lo haces, la app envía solo: la categoría (Sell It, Explain It o Interview It), la fecha, tu puntuación de 0 a 100, un nombre corto o iniciales opcionales que tú mismo escribes y un código aleatorio que la app crea por su cuenta. El código aleatorio no es tu Apple ID, el identificador de tu dispositivo ni tu identificador de publicidad, y no está vinculado a tu nombre; solo guardamos una versión codificada de forma irreversible, para que el mismo teléfono pueda publicar una vez al día en cada categoría. Nunca recibimos tu audio, lo que dijiste, tu currículum ni ningún archivo.',
      'La página de la Puntuación más alta de hoy (614restore.com/es/software/offthepage/results) muestra las puntuaciones publicadas ese día en cada categoría, de la más alta a la más baja (hasta 10 por categoría), cada una con el nombre corto si el jugador lo escribió. No se muestra nada más sobre ningún jugador. Los nombres tienen un máximo de 12 caracteres y se revisan para detectar palabras no permitidas; si un nombre no está permitido, la puntuación aparece como Anónimo. Las puntuaciones las publican los jugadores desde sus propios teléfonos y no se verifican.',
      'También puedes compartir un enlace a tu resultado. Ese enlace lleva solo lo que decidiste incluir: tu puntuación, la categoría y el día y, si eliges esa opción, cuántos intentos hiciste y el comentario de una línea de Zedd. El enlace funciona dondequiera que lo envíes. No lo guardamos, más allá de los registros normales del servidor web.',
      'Las puntuaciones publicadas se eliminan después de unos tres días, no se usan para publicidad y no se venden. Para que eliminemos una puntuación o un nombre publicados, escribe a ' + SUPPORT_EMAIL + ' con la categoría, la fecha y la puntuación.',
    ],
  },
  {
    title: 'Este sitio web',
    body: [
      'Todo lo que aparece arriba y abajo se refiere a la app. Este sitio web (614restore.com, incluidas las páginas de Off the Page) es diferente: usa Google Analytics y el Meta Pixel para contar visitas y medir nuestros anuncios. Pueden guardar cookies en tu navegador y recibir información estándar, como las páginas que ves, el tipo de navegador y tu dirección IP, de acuerdo con las políticas de privacidad de Google y de Meta. Puedes bloquear o borrar estas cookies en los ajustes de tu navegador. Nada de esto está en la app.',
    ],
  },
  {
    id: 'daily-challenge',
    title: 'El Reto del Día en este sitio web',
    body: [
      'El Reto del Día en 614restore.com/software/offthepage usa el reconocimiento de voz de tu propio navegador para convertir en palabras lo que dices. Nunca recibimos tu audio. Según tu navegador, su reconocimiento de voz puede funcionar en tu dispositivo o a través del servicio de voz de la empresa que hace tu navegador (por ejemplo, Google en Chrome o Apple en Safari), de acuerdo con sus políticas de privacidad.',
      'Sin una clave de IA, tu respuesta se califica directamente en tu navegador con revisiones de palabras, y tus palabras no se envían a ningún lado.',
      'Si agregas tu propia clave de IA (por ejemplo, una clave gratuita de Groq o de Google Gemini), tu navegador envía las palabras que dijiste, la consigna del día y el estilo de comentarios que elegiste directamente a ese proveedor para que las califique, de acuerdo con los términos de ese proveedor. Por ejemplo, Google puede usar lo que se envía con una clave gratuita de Gemini para mejorar sus productos. Nunca recibimos tu clave ni tus palabras.',
      'Tu clave (solo si marcas Recordar en este dispositivo), el estilo de comentarios, tu racha y las puntuaciones de hoy se guardan solo en el almacenamiento local de tu navegador, que puedes borrar cuando quieras. El Reto del Día no pide nombre, cuenta ni correo electrónico, y no guarda cookies propias.',
    ],
  },
  {
    title: 'Tu biblioteca',
    body: [
      'Los textos, fotos, escaneos, libros, grabaciones, resaltados, tarjetas y exámenes que guardas se almacenan en una carpeta "Off the Page" en tu dispositivo. Si activas Sincronizar con iCloud, esa carpeta se guarda en tu propia cuenta de iCloud Drive, de acuerdo con la política de privacidad de Apple. En ningún caso podemos verla.',
      'La app solo lee archivos dentro de su propia carpeta. El contenido entra solo cuando tú lo envías: el menú Compartir, la extensión de Safari, el navegador de la app, el selector de fotos, el escáner de documentos, una grabación que haces o un archivo que abres con la app.',
    ],
  },
  {
    title: 'Micrófono, reconocimiento de voz, cámara y fotos',
    body: [
      'El micrófono se usa solo cuando grabas una clase. Las transcripciones se hacen en tu dispositivo; el audio no se sube.',
      'La cámara se usa solo cuando escaneas un documento. Las fotos entran solo a través del selector de fotos de Apple, donde eliges cada foto; la app no tiene acceso al resto de tu fototeca. El texto de las fotos y los escaneos se lee en tu dispositivo.',
    ],
  },
  {
    title: 'Voces y herramientas de estudio con IA',
    body: [
      'Las voces de lectura en voz alta funcionan en tu dispositivo.',
      'De forma predeterminada, las guías de estudio, las tarjetas, los exámenes de práctica, los cuestionarios y "Preguntar a la IA" usan Apple Intelligence en tu dispositivo, y nada sale de él.',
      'La IA en la nube es opcional y está desactivada a menos que la actives en Ajustes › Herramientas de estudio y agregues tu propia clave de un proveedor que elijas (Groq, Anthropic, OpenAI o Google). Cuando usas una herramienta de estudio con la IA en la nube activada, el texto que estás estudiando se envía directamente desde tu dispositivo a ese proveedor para generar el resultado, de acuerdo con la política de privacidad de ese proveedor. No pasa por nosotros. Tu clave se guarda en el Llavero de tu dispositivo.',
    ],
  },
  {
    title: 'Navegador de la app y extensión de Safari',
    body: [
      'La pestaña Explorar es un navegador web. Los sitios que visitas reciben la misma información que recibirían de cualquier navegador y pueden usar cookies, que se guardan en tu dispositivo; puedes borrarlas en Ajustes › Navegador. La extensión de Safari lee una página solo cuando la tocas.',
    ],
  },
  {
    title: 'Estudiar juntos (SharePlay)',
    body: [
      'Las salas de estudio usan SharePlay de Apple en una llamada de FaceTime. Tu nombre para el marcador y los mazos, páginas y respuestas que decides compartir se envían a las personas de la sala a través de la conexión de SharePlay de Apple, cifrada de extremo a extremo. Nosotros no los recibimos.',
      'Los exámenes que le envías a un amigo y los resultados que te devuelve son archivos que tú mismo compartes por Mensajes, AirDrop o Mail.',
    ],
  },
  {
    title: 'Compras',
    body: [
      'Apple gestiona la prueba gratis y el desbloqueo De por vida a través del App Store. No recibimos tu información de pago.',
    ],
  },
  {
    title: 'Cómo contactarnos',
    body: [
      'Si nos escribes un correo, recibimos tu dirección de correo y lo que incluyas, y lo usamos solo para responderte. Los correos que se envían desde el botón Contactar con soporte de la app incluyen la versión de la app y el modelo de tu dispositivo para ayudarnos a resolver problemas.',
    ],
  },
  {
    title: 'Niños',
    body: [
      'Off the Page no recopila a sabiendas información personal de nadie, incluidos los niños.',
    ],
  },
  {
    title: 'Cambios',
    body: [
      'Si esta política cambia, actualizaremos esta página y la fecha de abajo.',
    ],
  },
]

export default function OffThePagePrivacyEs() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <article className="pt-32 pb-20">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link href="/es/software/offthepage" className="text-red-600 text-sm font-semibold">
              ← Off the Page
            </Link>
            <LanguageSwitch current="es" en="/software/offthepage/privacy" es="/es/software/offthepage/privacy" className="text-steel-500" />
          </div>
          <h1 className="text-4xl font-heading font-bold text-steel-900 mt-4 mb-2">Política de privacidad de Off the Page</h1>
          <p className="text-steel-500 mb-10">Última actualización: 4 de diciembre de 2026</p>

          {sections.map((section) => (
            <section key={section.title} id={section.id} className="mb-8 scroll-mt-28">
              <h2 className="text-xl font-heading font-bold text-steel-900 mb-3">{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph} className="text-steel-600 leading-relaxed mb-3">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <p className="text-steel-600 leading-relaxed">
            ¿Tienes preguntas sobre privacidad? Escribe a{' '}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="text-red-600 font-semibold">
              {SUPPORT_EMAIL}
            </a>
            .
          </p>
        </div>
      </article>
      <Footer />
    </main>
  )
}
