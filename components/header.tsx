'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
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

  return (
    <header className="sticky top-0 z-50 w-full bg-white/85 backdrop-blur-md border-b border-brand-100 shadow-[0_1px_3px_rgba(22,38,63,0.04)]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 hover:opacity-90 transition-opacity"
          title="Aquafier - Water Treatment Solutions"
        >
          <Image
            src="/logo-icon.png"
            alt="Aquafier Logo"
            width={48}
            height={60}
            className="h-12 w-auto"
            priority
          />
          <span className="flex flex-col leading-none">
            <span className="text-xl font-extrabold tracking-tight text-brand-700">AQUAFIER</span>
            <span className="text-[10px] font-medium tracking-[0.18em] text-brand-400 uppercase">
              Trusted Water Solution
            </span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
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
            className="brand-gradient px-6 py-2.5 text-sm font-semibold text-white rounded-lg shadow-sm shadow-brand-600/20 transition-all hover:shadow-md hover:shadow-brand-600/30"
          >
            Contact Us
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-brand-700 hover:text-brand-500 transition-colors"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-20 left-0 right-0 bg-white border-t border-brand-100 md:hidden shadow-lg">
            <div className="px-4 py-4 space-y-1">
              {navLinks.slice(0, -1).map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-slate-700 hover:text-brand-600 font-medium transition-colors py-2.5"
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/contact"
                className="block brand-gradient px-6 py-2.5 text-white rounded-lg font-semibold text-center mt-3"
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
