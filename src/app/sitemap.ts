import type { MetadataRoute } from 'next'
import { SITE_URL } from '@/lib/seo'

// Every public page. Add new pages here.
const PAGES: { path: string; changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly'; priority: number }[] = [
  { path: '/', changeFrequency: 'monthly', priority: 1 },
  { path: '/services', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/portfolio', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/about', changeFrequency: 'yearly', priority: 0.6 },
  { path: '/contact', changeFrequency: 'yearly', priority: 0.8 },
  { path: '/software', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/software/offthepage', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/software/offthepage/results', changeFrequency: 'daily', priority: 0.5 },
  { path: '/software/offthepage/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/es/software/offthepage', changeFrequency: 'weekly', priority: 0.8 },
  { path: '/es/software/offthepage/results', changeFrequency: 'daily', priority: 0.4 },
  { path: '/es/software/offthepage/privacy', changeFrequency: 'yearly', priority: 0.3 },
  { path: '/software/milesmgr', changeFrequency: 'monthly', priority: 0.7 },
]

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.map(({ path, changeFrequency, priority }) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    changeFrequency,
    priority,
  }))
}
