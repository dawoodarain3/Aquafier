import Link from 'next/link'
import { Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate-50 border-t border-slate-200 text-slate-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <h3 className="font-bold text-lg mb-2 text-slate-900">Aquafier</h3>
            <p className="text-teal-600 text-sm font-medium mb-4">Trusted Water Solution</p>
            <p className="text-slate-500 text-sm mb-6 leading-relaxed max-w-sm">
              Your trusted partner in water treatment and purification solutions. Professional service with cutting-edge technology for clean, safe water.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-teal-600" />
                <a href="mailto:aquafiersolution@gmail.com" className="text-slate-600 hover:text-teal-600 transition-colors text-sm">
                  aquafiersolution@gmail.com
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-teal-600" />
                <a href="tel:+923392004842" className="text-slate-600 hover:text-teal-600 transition-colors text-sm">
                  +92-339-2004842
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-teal-600 flex-shrink-0 mt-1" />
                <p className="text-slate-600 text-sm">
                  Multan Road, Lahore, Pakistan
                </p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4 text-slate-900">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-slate-500 hover:text-teal-600 transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold mb-4 text-slate-900">Products</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Water Filters
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Purification Systems
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Treatment Units
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-slate-500 hover:text-teal-600 transition-colors">
                  RO Systems
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4 text-slate-900">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/privacy-policy" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <a href="#" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="text-slate-500 hover:text-teal-600 transition-colors">
                  Cookie Policy
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-200 pt-8">
          <div className="flex flex-col sm:flex-row justify-between items-center text-sm text-slate-500 gap-4">
            <p>&copy; {currentYear} Aquafier. All rights reserved.</p>
            <p>Trusted Water Solution - www.aquafiersolution.com</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
