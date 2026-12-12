'use client'
import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'
import Link from 'next/link'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Offers', href: '/offers', badge: true },
    { label: 'Services', href: '/services' },
    { label: 'Portfolio', href: '/portfolio' },
    { label: 'About', href: '/about' },
    { label: 'Why Us', href: '/services#why-us' },
    { label: 'Software', href: '/software' },
    { label: 'Contact', href: '/contact' },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-steel-900/95 backdrop-blur-md shadow-2xl py-2'
          : 'bg-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/images/logo.png"
              alt="614 Restore"
              className="h-14 w-14 object-contain drop-shadow-lg group-hover:scale-105 transition-transform"
            />
            <div className="hidden sm:block">
              <span className="text-xl font-heading font-bold text-white tracking-wide whitespace-nowrap">
                614 <span className="text-red-500">Restore</span>
              </span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative px-3 xl:px-4 py-2 text-sm font-medium whitespace-nowrap text-steel-300 hover:text-white hover:bg-white/10 rounded-lg transition-all duration-200"
              >
                {link.label}
                {link.badge && (
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
                )}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="tel:6148088899"
              className="flex items-center gap-2 whitespace-nowrap bg-red-600 hover:bg-red-700 text-white px-4 xl:px-5 py-2.5 rounded-lg font-semibold text-sm transition-all shadow-lg hover:scale-105"
            >
              <Phone className="w-4 h-4" />
              (614) 808-8899
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white p-2 rounded-lg hover:bg-white/10"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-steel-900/98 backdrop-blur-lg border-t border-white/10 mt-2">
          <div className="px-4 py-6 space-y-2">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 px-4 py-3 text-steel-300 hover:text-white hover:bg-white/10 rounded-lg font-medium transition"
              >
                {link.label}
                {link.badge && <span className="w-2 h-2 bg-red-500 rounded-full" />}
              </Link>
            ))}
            <a
              href="tel:6148088899"
              className="flex items-center justify-center gap-2 bg-red-600 text-white px-5 py-3 rounded-lg font-semibold mt-4"
            >
              <Phone className="w-4 h-4" />
              (614) 808-8899
            </a>
          </div>
        </div>
      )}
    </nav>
  )
}