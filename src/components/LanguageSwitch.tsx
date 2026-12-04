import Link from 'next/link'
import { Globe } from 'lucide-react'

/** English / Español links between a page and its translation. The current language is shown, not linked. */
export default function LanguageSwitch({ current, en, es, className = '' }: { current: 'en' | 'es'; en: string; es: string; className?: string }) {
  const item = (lang: 'en' | 'es', href: string, label: string) =>
    lang === current ? (
      <span aria-current="page" className="font-semibold">{label}</span>
    ) : (
      <Link href={href} hrefLang={lang} lang={lang} className="underline underline-offset-2 opacity-80 hover:opacity-100">
        {label}
      </Link>
    )
  return (
    <nav aria-label={current === 'es' ? 'Idioma' : 'Language'} className={`inline-flex items-center gap-2 text-sm ${className}`}>
      <Globe className="w-4 h-4" aria-hidden />
      {item('en', en, 'English')}
      <span aria-hidden>/</span>
      {item('es', es, 'Español')}
    </nav>
  )
}
