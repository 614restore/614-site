import type { Metadata } from 'next'

export const SITE_URL = 'https://614restore.com'
export const SITE_NAME = '614 Restore'
// 1200 × 655, close to the 1.91:1 that link previews use.
export const DEFAULT_SHARE_IMAGE = { url: '/images/hero-roof.jpg', width: 1200, height: 655, alt: 'A roof replaced by 614 Restore in Columbus, Ohio' }

type ShareImage = { url: string; width?: number; height?: number; alt?: string }

/** Title, description, canonical URL, Open Graph and Twitter card for one page. Next merges metadata shallowly, so each page sets all of it. */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
  shareTitle = title,
  shareDescription = description,
  locale = 'en_US',
  languages,
}: {
  title: string
  description: string
  path: string
  image?: ShareImage
  shareTitle?: string
  shareDescription?: string
  locale?: 'en_US' | 'es_MX'
  /** hreflang alternates for a page that has a translation, e.g. { en: '/x', es: '/es/x' }. */
  languages?: { en: string; es: string }
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path, ...(languages && { languages: { ...languages, 'x-default': languages.en } }) },
    openGraph: {
      title: shareTitle,
      description: shareDescription,
      url: path,
      siteName: SITE_NAME,
      locale,
      ...(languages && { alternateLocale: locale === 'en_US' ? 'es_MX' : 'en_US' }),
      type: 'website',
      images: [image],
    },
    twitter: { card: 'summary_large_image', title: shareTitle, description: shareDescription, images: [image.url] },
  }
}

/** Renders a JSON-LD object for a <script type="application/ld+json">. Escapes "<" so the text can't close the tag. */
export function jsonLd(data: object): string {
  return JSON.stringify(data).replace(/</g, '\\u003c')
}

// Off the Page on the App Store (id6834362817). Used for the Smart App Banner and the share card on its pages.
export const OFF_THE_PAGE_APP_ID = '6834362817'
export const OFF_THE_PAGE_SHARE_IMAGE = { url: '/software/offthepage/share-image', width: 1200, height: 630, alt: 'Off the Page for iPhone and iPad' }

// The Off the Page pages that have a Spanish version: English path → Spanish path.
export const OFF_THE_PAGE_ES_PATHS = {
  '/software/offthepage': '/es/software/offthepage',
  '/software/offthepage/privacy': '/es/software/offthepage/privacy',
  '/software/offthepage/results': '/es/software/offthepage/results',
} as const
export type OffThePageEnPath = keyof typeof OFF_THE_PAGE_ES_PATHS

/** The hreflang pair for an Off the Page page, from its English path. */
export function offThePageLanguages(en: OffThePageEnPath) {
  return { en, es: OFF_THE_PAGE_ES_PATHS[en] }
}
