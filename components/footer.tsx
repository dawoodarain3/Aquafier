import Link from 'next/link'
import Image from 'next/image'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="brand-gradient-deep text-brand-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-10">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5" title="Aquafier">
              <Image src="/logo-icon.png" alt="Aquafier Logo" width={44} height={55} className="h-11 w-auto brightness-0 invert" />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-extrabold tracking-tight text-white">AQUAFIER</span>
                <span className="text-[10px] font-medium tracking-[0.18em] text-brand-300 uppercase">Trusted Water Solution</span>
              </span>
            </Link>
            <p className="mt-5 text-sm leading-relaxed text-brand-200 max-w-sm">
              Your trusted partner in water treatment and purification solutions. Professional service with
              cutting-edge technology for clean, safe water — serving all over Lahore.
            </p>
            <div className="mt-6 space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-brand-300" />
                <a href="mailto:aquafiersolution@gmail.com" className="text-sm text-brand-100 transition-colors hover:text-white">
                  aquafiersolution@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-brand-300" />
                <a href="tel:+923392004842" className="text-sm text-brand-100 transition-colors hover:text-white">
                  +92-339-2004842
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-brand-300 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-brand-100">Multan Road, Lahore, Pakistan</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: '/', label: 'Home' },
                { href: '/about', label: 'About Us' },
                { href: '/products', label: 'Products' },
                { href: '/services', label: 'Services' },
                { href: '/contact', label: 'Contact' },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-brand-200 transition-colors hover:text-white">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Products</h4>
            <ul className="space-y-2.5 text-sm">
              {['Water Filters', 'Purification Systems', 'Treatment Units', 'RO Systems'].map((p) => (
                <li key={p}>
                  <Link href="/products" className="text-brand-200 transition-colors hover:text-white">{p}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-white">Legal</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link href="/privacy-policy" className="text-brand-200 transition-colors hover:text-white">Privacy Policy</Link></li>
              <li><a href="#" className="text-brand-200 transition-colors hover:text-white">Terms of Service</a></li>
              <li><a href="#" className="text-brand-200 transition-colors hover:text-white">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-brand-300 gap-3">
            <p>&copy; {currentYear} Aquafier. All rights reserved.</p>
            <p>Trusted Water Solution — www.aquafiersolution.com</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
