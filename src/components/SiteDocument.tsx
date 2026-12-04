import { Inter, Oswald } from 'next/font/google'
import Script from 'next/script'
import '@/app/globals.css'
import { SITE_NAME, SITE_URL, jsonLd } from '@/lib/seo'

const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
})

const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE_URL}/#organization`,
  name: SITE_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/brand-icon.png`,
  email: 'info@614restore.com',
  telephone: '+1-614-808-8899',
  address: { '@type': 'PostalAddress', addressLocality: 'Columbus', addressRegion: 'OH', addressCountry: 'US' },
  areaServed: 'Columbus, Ohio and Central Ohio',
}

/** The <html> document shared by the English and Spanish root layouts: fonts, the organization's JSON-LD and the site-wide scripts. */
export default function SiteDocument({ lang, children }: { lang: 'en' | 'es'; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <body className={`${inter.variable} ${oswald.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(organization) }} />
        {children}
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-P4QL8DF64Q" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-P4QL8DF64Q');`}
        </Script>
        <Script id="meta-pixel" strategy="afterInteractive">
          {`!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '1832240871127078');
fbq('trackSingle', '1832240871127078', 'PageView');`}
        </Script>
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: 'none' }}
            src="https://www.facebook.com/tr?id=1832240871127078&ev=PageView&noscript=1"
            alt=""
          />
        </noscript>
      </body>
    </html>
  )
}
