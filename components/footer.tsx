import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About Us' },
    { href: '/products', label: 'Products' },
    { href: '/services', label: 'Services' },
    { href: '/contact', label: 'Contact' },
  ]
  const productLinks = ['Water Filters', 'Purification Systems', 'Treatment Units', 'RO Systems']
  const legalLinks = [
    { href: '/privacy-policy', label: 'Privacy Policy' },
    { href: '/terms-of-service', label: 'Terms of Service' },
    { href: '/cookie-policy', label: 'Cookie Policy' },
  ]

  return (
    <footer className="brand-gradient-deep text-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14 md:py-16">
        <div className="grid gap-10 lg:grid-cols-5">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5" title="Aquafier">
              <Image src="/logo-icon.png" alt="Aquafier Logo" width={44} height={55} className="h-11 w-auto brightness-0 invert" />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-white">AQUAFIER</span>
                <span className="text-[10px] font-medium tracking-[0.18em] text-brand-300 uppercase">Trusted Water Solution</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-brand-200 max-w-sm">
              Your trusted partner in water treatment and purification solutions. Professional service with
              cutting edge technology for clean, safe water, serving all over Lahore.
            </p>
            <div className="mt-6 space-y-3">
              <a href="mailto:aquafiersolution@gmail.com" className="flex items-center gap-3 text-sm text-brand-100 transition-colors hover:text-white">
                <Mail size={18} className="flex-shrink-0 text-brand-300" />
                <span className="break-all">aquafiersolution@gmail.com</span>
              </a>
              <a href="tel:+923392004842" className="flex items-center gap-3 text-sm text-brand-100 transition-colors hover:text-white">
                <Phone size={18} className="flex-shrink-0 text-brand-300" />
                +92 339 2004842
              </a>
              <div className="flex items-start gap-3 text-sm text-brand-100">
                <MapPin size={18} className="flex-shrink-0 mt-0.5 text-brand-300" />
                <span>Multan Road, Lahore, Pakistan</span>
              </div>
            </div>
          </div>

          {/* Link columns — 2-up on phones, 3-up on larger screens */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-3">
            <div>
              <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
              <ul className="space-y-2.5 text-sm">
                {quickLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-brand-200 transition-colors hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Products</h4>
              <ul className="space-y-2.5 text-sm">
                {productLinks.map((p) => (
                  <li key={p}>
                    <Link href="/products" className="text-brand-200 transition-colors hover:text-white">{p}</Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-white">Legal</h4>
              <ul className="space-y-2.5 text-sm">
                {legalLinks.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-brand-200 transition-colors hover:text-white">{l.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="mt-10 border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-center text-sm text-brand-300 sm:text-left">
            <p>&copy; {currentYear} Aquafier. All rights reserved.</p>
            <p className="break-words">Trusted Water Solution, www.aquafiersolution.com</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
