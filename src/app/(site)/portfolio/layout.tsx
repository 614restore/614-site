import { pageMetadata } from '@/lib/seo'

// The portfolio page is a client component, so its metadata lives here.
export const metadata = pageMetadata({
  title: 'Project Gallery | 614 Restore',
  description:
    'Roof replacements, storm damage repairs, siding, gutters and drone roof inspections by 614 Restore across Columbus and Central Ohio.',
  path: '/portfolio',
})

export default function PortfolioLayout({ children }: { children: React.ReactNode }) {
  return children
}
