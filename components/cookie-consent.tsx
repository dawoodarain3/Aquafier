'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Cookie } from 'lucide-react'

// Legal pages must stay readable, so the blocking modal is hidden on them
// (the modal links to the Privacy Policy, so it must not block it).
const EXEMPT_PATHS = ['/privacy-policy', '/cookie-policy', '/terms-of-service']

export function CookieConsent() {
  const [showConsent, setShowConsent] = useState(false)
  const pathname = usePathname()

  const visible = showConsent && !EXEMPT_PATHS.includes(pathname)

  useEffect(() => {
    const hasConsent = localStorage.getItem('cookieConsent')
    if (!hasConsent) {
      setShowConsent(true)
    }
  }, [])

  // Lock background scroll only while the modal is actually visible
  useEffect(() => {
    if (visible) {
      const original = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = original
      }
    }
  }, [visible])

  const handleChoice = (value: 'all' | 'essential') => {
    localStorage.setItem('cookieConsent', value)
    setShowConsent(false)
  }

  if (!visible) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cookie-title"
      aria-describedby="cookie-desc"
    >
      <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl ring-1 ring-slate-200 overflow-hidden">
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3 mb-4">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
              <Cookie size={22} />
            </span>
            <h2 id="cookie-title" className="text-lg font-semibold text-slate-900">
              We value your privacy
            </h2>
          </div>

          <p id="cookie-desc" className="text-sm leading-relaxed text-slate-600">
            We use cookies to keep the site working, understand how it&apos;s used, and improve
            your experience. Choose how you&apos;d like to continue. Read more in our{' '}
            <Link href="/privacy-policy" className="font-medium text-brand-600 underline hover:text-brand-700">
              Privacy Policy
            </Link>
            .
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <button
              onClick={() => handleChoice('all')}
              className="brand-gradient w-full rounded-lg px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:shadow-md"
            >
              Accept all cookies
            </button>
            <button
              onClick={() => handleChoice('essential')}
              className="w-full rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50"
            >
              Essential cookies only
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
