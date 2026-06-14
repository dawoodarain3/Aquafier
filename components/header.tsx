'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/products', label: 'Products' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
  ]

  // Close the mobile menu on Escape and when the viewport grows to desktop
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setIsOpen(false)
    const onResize = () => window.innerWidth >= 1024 && setIsOpen(false)
    window.addEventListener('keydown', onKey)
    window.addEventListener('resize', onResize)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-brand-100 shadow-[0_1px_3px_rgba(22,38,63,0.04)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-3">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 sm:gap-2.5 hover:opacity-90 transition-opacity min-w-0"
          title="Aquafier - Water Treatment Solutions"
          onClick={() => setIsOpen(false)}
        >
          <Image
            src="/logo-icon.png"
            alt="Aquafier Logo"
            width={48}
            height={60}
            className="h-9 w-auto sm:h-12"
            priority
          />
          <span className="flex flex-col leading-none min-w-0">
            <span className="text-base sm:text-xl font-extrabold tracking-tight text-brand-700">AQUAFIER</span>
            <span className="hidden sm:block text-[10px] font-medium tracking-[0.18em] text-brand-400 uppercase truncate">
              Trusted Water Solution
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-6 xl:gap-8">
          {navLinks.slice(0, -1).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="relative text-sm font-medium tracking-wide text-slate-700 transition-colors hover:text-brand-600 after:absolute after:-bottom-1.5 after:left-0 after:h-0.5 after:w-0 after:rounded-full after:bg-brand-500 after:transition-all hover:after:w-full"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/contact"
            className="brand-gradient inline-flex items-center justify-center rounded-lg px-5 xl:px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden flex-shrink-0 -mr-1 p-1 text-brand-700 hover:text-brand-500 transition-colors"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          aria-controls="mobile-menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            id="mobile-menu"
            className="absolute top-16 sm:top-20 left-0 right-0 max-h-[calc(100vh-4rem)] sm:max-h-[calc(100vh-5rem)] overflow-y-auto bg-white border-t border-brand-100 lg:hidden shadow-lg animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <div className="px-4 sm:px-6 py-4 space-y-1">
              {navLinks.slice(0, -1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block rounded-lg px-2 text-slate-700 hover:bg-brand-50 hover:text-brand-600 font-medium transition-colors py-3"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block brand-gradient px-6 py-3 text-white rounded-lg font-semibold text-center mt-3"
                onClick={() => setIsOpen(false)}
              >
                Contact Us
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
